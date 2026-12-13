// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", v = h.reactiveElementPolyfillSupport, y = (e, t) => e, b = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, x = (e, t) => !l(e, t), S = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: x
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var C = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = S) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? S;
	}
	static _$Ei() {
		if (this.hasOwnProperty(y("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(y("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(y("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? b : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? b : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? x)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[y("elementProperties")] = /* @__PURE__ */ new Map(), C[y("finalized")] = /* @__PURE__ */ new Map(), v?.({ ReactiveElement: C }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var w = globalThis, T = (e) => e, E = w.trustedTypes, D = E ? E.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, O = "$lit$", k = `lit$${Math.random().toFixed(9).slice(2)}$`, A = "?" + k, j = `<${A}>`, M = document, N = () => M.createComment(""), P = (e) => e === null || typeof e != "object" && typeof e != "function", ee = Array.isArray, te = (e) => ee(e) || typeof e?.[Symbol.iterator] == "function", ne = "[ 	\n\f\r]", re = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ie = /-->/g, ae = />/g, oe = RegExp(`>|${ne}(?:([^\\s"'>=/]+)(${ne}*=${ne}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), se = /'/g, ce = /"/g, le = /^(?:script|style|textarea|title)$/i, ue = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), F = ue(1), I = ue(2), de = Symbol.for("lit-noChange"), L = Symbol.for("lit-nothing"), fe = /* @__PURE__ */ new WeakMap(), pe = M.createTreeWalker(M, 129);
function me(e, t) {
	if (!ee(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return D === void 0 ? t : D.createHTML(t);
}
var he = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = re;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === re ? c[1] === "!--" ? o = ie : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = oe) : (le.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = oe) : o = ae : o === oe ? c[0] === ">" ? (o = i ?? re, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? oe : c[3] === "\"" ? ce : se) : o === ce || o === se ? o = oe : o === ie || o === ae ? o = re : (o = oe, i = void 0);
		let d = o === oe && e[t + 1].startsWith("/>") ? " " : "";
		a += o === re ? n + j : l >= 0 ? (r.push(s), n.slice(0, l) + O + n.slice(l) + k + d) : n + k + (l === -2 ? t : d);
	}
	return [me(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, ge = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = he(t, n);
		if (this.el = e.createElement(l, r), pe.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = pe.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(O)) {
					let t = u[o++], n = i.getAttribute(e).split(k), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? R : r[1] === "?" ? xe : r[1] === "@" ? Se : be
					}), i.removeAttribute(e);
				} else e.startsWith(k) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (le.test(i.tagName)) {
					let e = i.textContent.split(k), t = e.length - 1;
					if (t > 0) {
						i.textContent = E ? E.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], N()), pe.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], N());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === A) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(k, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += k.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = M.createElement("template");
		return n.innerHTML = e, n;
	}
};
function _e(e, t, n = e, r) {
	if (t === de) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = P(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = _e(e, i._$AS(e, t.values), i, r)), t;
}
var ve = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? M).importNode(t, !0);
		pe.currentNode = r;
		let i = pe.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new ye(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Ce(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = pe.nextNode(), a++);
		}
		return pe.currentNode = M, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, ye = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = L, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = _e(this, e, t), P(e) ? e === L || e == null || e === "" ? (this._$AH !== L && this._$AR(), this._$AH = L) : e !== this._$AH && e !== de && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? te(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== L && P(this._$AH) ? this._$AA.nextSibling.data = e : this.T(M.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = ge.createElement(me(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new ve(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = fe.get(e.strings);
		return t === void 0 && fe.set(e.strings, t = new ge(e)), t;
	}
	k(t) {
		ee(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(N()), this.O(N()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = T(e).nextSibling;
			T(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, be = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = L, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = L;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = _e(this, e, t, 0), a = !P(e) || e !== this._$AH && e !== de, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = _e(this, r[n + o], t, o), s === de && (s = this._$AH[o]), a ||= !P(s) || s !== this._$AH[o], s === L ? e = L : e !== L && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === L ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, R = class extends be {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === L ? void 0 : e;
	}
}, xe = class extends be {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== L);
	}
}, Se = class extends be {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = _e(this, e, t, 0) ?? L) === de) return;
		let n = this._$AH, r = e === L && n !== L || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== L && (n === L || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Ce = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		_e(this, e);
	}
};
(0, w.litHtmlPolyfillSupport)?.(ge, ye), (w.litHtmlVersions ??= []).push("3.3.3");
var z = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new ye(t.insertBefore(N(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, we = globalThis, B = class extends C {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = z(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return de;
	}
};
B._$litElement$ = !0, B.finalized = !0, we.litElementHydrateSupport?.({ LitElement: B }), (0, we.litElementPolyfillSupport)?.({ LitElement: B }), (we.litElementVersions ??= []).push("4.2.2");
// src/clock.ts
var Te = { now: () => /* @__PURE__ */ new Date() }, Ee = 864e5, De = /^(\d{4})-(\d{2})-(\d{2})$/;
function Oe(e, t, n) {
	return Me(Math.floor(Date.UTC(e, t - 1, n) / Ee));
}
function ke(e) {
	return typeof e != "string" || !De.exec(e) ? !1 : Me(je(e)) === e;
}
function Ae(e) {
	let t = De.exec(e);
	if (!t) throw Error(`"${e}" is not a date in the form YYYY-MM-DD.`);
	return {
		year: Number(t[1]),
		month: Number(t[2]),
		day: Number(t[3])
	};
}
function je(e) {
	let { year: t, month: n, day: r } = Ae(e);
	return Math.floor(Date.UTC(t, n - 1, r) / Ee);
}
function Me(e) {
	let t = /* @__PURE__ */ new Date(e * Ee);
	return `${String(t.getUTCFullYear()).padStart(4, "0")}-${Ve(t.getUTCMonth() + 1)}-${Ve(t.getUTCDate())}`;
}
function Ne(e, t) {
	return Me(je(e) + t);
}
function Pe(e, t) {
	return je(t) - je(e);
}
function Fe(e) {
	return ((je(e) + 4) % 7 + 7) % 7;
}
function Ie(e) {
	return Ne(e, -((Fe(e) + 6) % 7));
}
function Le(e, t) {
	return Ne(e, (t - Fe(e) + 7) % 7);
}
function Re(e, t, n, r) {
	if (r > 0) return Ne(Le(Oe(e, t, 1), n), 7 * (r - 1));
	let i = Oe(e, t + 1, 0);
	return Ne(i, -((Fe(i) - n + 7) % 7));
}
function ze(e) {
	return Oe(e.getFullYear(), e.getMonth() + 1, e.getDate());
}
function Be(e) {
	return e.getHours() * 60 + e.getMinutes();
}
function Ve(e) {
	return String(e).padStart(2, "0");
}
// src/holidays.ts
var He = 1, Ue = 4, We = {
	new_years_day: {
		name: "New Year's Day",
		date: (e) => Oe(e, 1, 1),
		fixed: !0
	},
	mlk_day: {
		name: "Martin Luther King Jr. Day",
		date: (e) => Re(e, 1, He, 3)
	},
	washingtons_birthday: {
		name: "Washington's Birthday",
		date: (e) => Re(e, 2, He, 3)
	},
	patriots_day: {
		name: "Patriots' Day",
		date: (e) => Re(e, 4, He, 3)
	},
	memorial_day: {
		name: "Memorial Day",
		date: (e) => Re(e, 5, He, -1)
	},
	juneteenth: {
		name: "Juneteenth",
		date: (e) => Oe(e, 6, 19),
		fixed: !0
	},
	independence_day: {
		name: "Independence Day",
		date: (e) => Oe(e, 7, 4),
		fixed: !0
	},
	labor_day: {
		name: "Labor Day",
		date: (e) => Re(e, 9, He, 1)
	},
	columbus_day: {
		name: "Columbus Day",
		date: (e) => Re(e, 10, He, 2)
	},
	veterans_day: {
		name: "Veterans Day",
		date: (e) => Oe(e, 11, 11),
		fixed: !0
	},
	thanksgiving: {
		name: "Thanksgiving Day",
		date: (e) => Re(e, 11, Ue, 4)
	},
	day_after_thanksgiving: {
		name: "Day after Thanksgiving",
		date: (e) => Ne(Re(e, 11, Ue, 4), 1)
	},
	christmas_eve: {
		name: "Christmas Eve",
		date: (e) => Oe(e, 12, 24)
	},
	christmas_day: {
		name: "Christmas Day",
		date: (e) => Oe(e, 12, 25),
		fixed: !0
	},
	new_years_eve: {
		name: "New Year's Eve",
		date: (e) => Oe(e, 12, 31)
	}
}, Ge = [
	"new_years_day",
	"mlk_day",
	"washingtons_birthday",
	"memorial_day",
	"juneteenth",
	"independence_day",
	"labor_day",
	"columbus_day",
	"veterans_day",
	"thanksgiving",
	"christmas_day"
], Ke = {
	us: Ge,
	us_ma: [
		...Ge.slice(0, 3),
		"patriots_day",
		...Ge.slice(3)
	],
	none: []
};
function qe(e) {
	return typeof e == "string" && e in We;
}
function Je(e, t, n) {
	let r = Ae(t).year, i = Ae(n).year, a = [];
	for (let o = r; o <= i + 1; o++) for (let r of Xe(e, o)) r.date >= t && r.date <= n && a.push(r);
	for (let r of e.extra) r.date >= t && r.date <= n && a.push(r);
	return a.sort((e, t) => e.date < t.date ? -1 : +(e.date > t.date));
}
var Ye = /* @__PURE__ */ new Map();
function Xe(e, t) {
	let n = `${t}|${e.observed}|${e.keys.join(",")}`, r = Ye.get(n);
	if (r) return r;
	let i = [];
	for (let n of e.keys) {
		let r = We[n], a = r.date(t);
		if (i.push({
			date: a,
			name: r.name,
			key: n
		}), e.observed && r.fixed) {
			let e = Fe(a);
			e === 6 && i.push({
				date: Ne(a, -1),
				name: r.name,
				key: n,
				observed: !0
			}), e === 0 && i.push({
				date: Ne(a, 1),
				name: r.name,
				key: n,
				observed: !0
			});
		}
	}
	return Ye.set(n, i), i;
}
// src/config.ts
var Ze = [
	"sunday",
	"monday",
	"tuesday",
	"wednesday",
	"thursday",
	"friday",
	"saturday"
], Qe = [
	"bags",
	"cart",
	"crate"
], $e = [
	"week",
	"day",
	"none"
], et = [
	"collapsed",
	"open",
	"hidden"
], tt = ["3d", "drawn"], nt = {
	day: "monday",
	out_by: "07:00",
	streams: [{
		name: "Trash",
		kind: "cart"
	}, {
		name: "Recycling",
		kind: "cart"
	}],
	holidays: "us"
};
function rt(e) {
	if (!e || typeof e != "object") throw Error("The card needs a config.");
	let t = Ze.indexOf((e.day ?? "monday").toLowerCase());
	if (t < 0) throw Error(`day must be one of ${Ze.join(", ")}.`);
	let n = (e.streams?.length ? e.streams : [{ name: "Trash" }]).map(at), r = ot(e.holidays), i = e.calendar ?? "collapsed";
	if (!et.includes(i)) throw Error(`calendar must be one of ${et.join(", ")}.`);
	let a = e.scene ?? "3d";
	if (!tt.includes(a)) throw Error(`scene must be one of ${tt.join(", ")}.`);
	let o = e.weather_entity?.trim() || void 0;
	if (o && o !== "none" && !/^weather\.\w+$/.test(o)) throw Error("weather_entity must be a weather entity, such as weather.home, or none.");
	let s = e.mark_out_entity?.trim() || void 0;
	if (s && !/^input_boolean\.\w+$/.test(s)) throw Error("mark_out_entity must be an input_boolean helper, such as input_boolean.trash_out.");
	let c = e.upcoming ?? 5;
	if (!Number.isInteger(c) || c < 0 || c > 12) throw Error("upcoming must be a whole number from 0 to 12.");
	return {
		title: e.title?.trim() || void 0,
		rules: {
			day: t,
			outBy: it(e.out_by ?? "07:00", "out_by"),
			remindAt: it(e.remind_at ?? "17:00", "remind_at"),
			delay: r.delay,
			holidays: {
				keys: r.keys,
				extra: r.extra,
				observed: r.observed
			},
			streams: n.map((e) => ({
				every: e.every,
				starting: e.starting
			}))
		},
		streams: n,
		animation: e.animation !== !1,
		scene: a,
		weatherEntity: o,
		markOut: e.mark_out === !0,
		markOutEntity: s,
		calendar: i,
		upcoming: c,
		note: e.note?.trim() || void 0,
		links: (e.links ?? []).filter((e) => e && typeof e.url == "string" && /^https?:\/\//.test(e.url))
	};
}
function it(e, t) {
	let n = /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(String(e).trim()), r = n ? Number(n[1]) : NaN, i = n ? Number(n[2]) : NaN;
	if (!(r >= 0 && r < 24 && i >= 0 && i < 60)) throw Error(`${t} must be a 24-hour time such as 07:00.`);
	return r * 60 + i;
}
function at(e, t) {
	if (!e || typeof e.name != "string" || !e.name.trim()) throw Error(`Stream ${t + 1} needs a name.`);
	let n = e.name.trim(), r = e.kind ?? ct(n);
	if (!Qe.includes(r)) throw Error(`${n}: kind must be one of ${Qe.join(", ")}.`);
	let i = e.every ?? 1;
	if (!Number.isInteger(i) || i < 1 || i > 8) throw Error(`${n}: every must be a whole number of weeks from 1 to 8.`);
	if (i > 1 && !ke(e.starting)) throw Error(`${n}: with every: ${i}, set starting to the date of one of its pickups, such as 2027-01-08.`);
	return {
		name: n,
		kind: r,
		color: e.color?.trim() || ut(n, r),
		symbol: e.symbol ?? lt(n),
		every: i,
		starting: i > 1 ? e.starting : void 0
	};
}
function ot(e) {
	let t = typeof e == "string" ? { preset: e } : e ?? {}, n = t.preset ?? "us";
	if (!(n in Ke)) throw Error(`holidays preset must be one of ${Object.keys(Ke).join(", ")}.`);
	let r = t.delay ?? "week";
	if (!$e.includes(r)) throw Error(`holidays delay must be one of ${$e.join(", ")}.`);
	for (let e of t.skip ?? []) if (!qe(e)) throw Error(`Unknown holiday "${e}" in skip. ${st()}`);
	let i = Ke[n].filter((e) => !t.skip?.includes(e)), a = [];
	for (let e of t.add ?? []) if (typeof e == "string") {
		if (!qe(e)) throw Error(`Unknown holiday "${e}" in add. ${st()}`);
		i.includes(e) || i.push(e);
	} else if (e && ke(e.date)) a.push({
		date: e.date,
		name: e.name?.trim() || "Holiday"
	});
	else throw Error("Each added holiday needs a date in the form YYYY-MM-DD and a name.");
	return {
		keys: i,
		extra: a,
		delay: r,
		observed: t.observed === !0
	};
}
function st() {
	return `Known holidays: ${Object.keys(We).join(", ")}.`;
}
function ct(e) {
	return /bag/i.test(e) ? "bags" : "cart";
}
function lt(e) {
	return /recycl/i.test(e) ? "recycle" : /compost|yard|organic|food|green|garden/i.test(e) ? "leaf" : "none";
}
function ut(e, t) {
	return /recycl/i.test(e) ? "#1e88e5" : /compost|yard|organic|food|green|garden/i.test(e) ? "#43a047" : t === "bags" ? "#37474f" : "#546e7a";
}
// package.json
var dt = "0.01", ft = "trash-pickup-card", pt = "trash-pickup-card-editor", mt = dt, ht = class {
	language;
	hour12;
	cache = /* @__PURE__ */ new Map();
	constructor(e) {
		this.language = e?.locale?.language ?? e?.language ?? navigator.language ?? "en";
		let t = e?.locale?.time_format;
		this.hour12 = t === "12" || t !== "24" && void 0;
	}
	longDate(e) {
		return this.date(e, {
			weekday: "long",
			month: "long",
			day: "numeric"
		});
	}
	shortDate(e) {
		return this.date(e, {
			weekday: "short",
			month: "short",
			day: "numeric"
		});
	}
	weekdayName(e) {
		return this.date(e, { weekday: "long" });
	}
	weekdayShort(e) {
		return this.date(e, { weekday: "short" });
	}
	monthShort(e) {
		return this.date(e, { month: "short" });
	}
	monthYear(e) {
		return this.date(e, {
			month: "long",
			year: "numeric"
		});
	}
	time(e) {
		let t = new Date(Date.UTC(2e3, 0, 1, Math.floor(e / 60), e % 60));
		return this.get({
			hour: "numeric",
			minute: "2-digit",
			hour12: this.hour12
		}).format(t);
	}
	duration(e) {
		let t = Math.floor(e / 60), n = e % 60;
		return t === 0 ? `${n} min` : n === 0 ? `${t} h` : `${t} h ${n} min`;
	}
	date(e, t) {
		let { year: n, month: r, day: i } = Ae(e);
		return this.get(t).format(new Date(Date.UTC(n, r - 1, i, 12)));
	}
	get(e) {
		let t = JSON.stringify(e), n = this.cache.get(t);
		return n || (n = new Intl.DateTimeFormat(this.language, {
			...e,
			timeZone: "UTC"
		}), this.cache.set(t, n)), n;
	}
}, gt = {
	info: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",
	close: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
	chevronDown: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",
	chevronLeft: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z",
	chevronRight: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",
	calendar: "M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z",
	flag: "M14.4,6L14,4H5V21H7V14H12.6L13,16H20V6H14.4Z",
	check: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",
	clock: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z",
	repeat: "M17,17H7V14L3,18L7,22V19H19V13H17M7,7H17V10L21,6L17,2V5H5V11H7V7Z",
	bell: "M10 21H14C14 22.1 13.1 23 12 23S10 22.1 10 21M21 19V20H3V19L5 17V11C5 7.9 7 5.2 10 4.3V4C10 2.9 10.9 2 12 2S14 2.9 14 4V4.3C17 5.2 19 7.9 19 11V17L21 19M17 11C17 8.2 14.8 6 12 6S7 8.2 7 11V18H17V11Z"
};
function _t(e, t = "") {
	return F`<svg class=${t} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${gt[e]} /></svg>`;
}
// src/mark.ts
function vt(e) {
	let { year: t, month: n, day: r } = Ae(Ne(e, -1));
	return new Date(t, n - 1, r);
}
function yt(e, t) {
	return !!e?.on && e.changed >= vt(t);
}
function bt(e, t, n) {
	if (!e || e.on) return !1;
	let { year: r, month: i, day: a } = Ae(t);
	return e.changed >= new Date(r, i - 1, a, Math.floor(n / 60), n % 60);
}
function xt(e) {
	if (!e || e.state !== "on" && e.state !== "off") return;
	let t = new Date(e.last_changed ?? e.last_updated ?? 0);
	return {
		on: e.state === "on",
		changed: Number.isNaN(t.getTime()) ? /* @__PURE__ */ new Date(0) : t
	};
}
var St = {
	get(e) {
		try {
			let t = JSON.parse(localStorage.getItem(e) ?? "null");
			return !t || typeof t.on != "boolean" || typeof t.changed != "number" ? void 0 : {
				on: t.on,
				changed: new Date(t.changed)
			};
		} catch {
			return;
		}
	},
	set(e, t) {
		try {
			localStorage.setItem(e, JSON.stringify({
				on: t.on,
				changed: t.changed.getTime()
			}));
		} catch {}
	}
}, Ct = 3.2, wt = 2.64;
function Tt(e, t, n) {
	return [298 + 336 * (e - Ct) / n, 105 - 336 * (t - wt) / n];
}
var Et = (e) => 336 / e, Dt = (e) => 105 + 336 * wt / e, V = (e) => String(Math.round(e * 10) / 10);
function Ot(e, t = !0) {
	return e.map(([e, t, n], r) => {
		let [i, a] = Tt(e, t, n);
		return `${r ? "L" : "M"}${V(i)} ${V(a)}`;
	}).join("") + (t ? "Z" : "");
}
function kt(e, t, n, r, i = 0) {
	return Ot([
		[
			e,
			i,
			n
		],
		[
			t,
			i,
			n
		],
		[
			t,
			i,
			r
		],
		[
			e,
			i,
			r
		]
	]);
}
function At(e) {
	let t = e >>> 0;
	return () => {
		t = t + 0x6d2b79f5 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
var jt = 13.5, Mt = 14.3, Nt = .12, Pt = {
	left: -9.2,
	right: -1.8,
	garageLeft: -10.6,
	garageRight: -2,
	garageZ: 22
}, Ft = {
	x: -11.5,
	z: 19.6,
	right: -10.75
}, It = [
	[-12.6, 18.5],
	[-10.226, 18.5],
	[-10.535, 20.4],
	[-12.9, 20.4]
], Lt = {
	x: -.45,
	z: 12.6
}, Rt = {
	x: 1.3,
	z: 13.95,
	post: 1.85,
	height: 2.6
}, zt = Rt.post + .36, Bt = {
	x: -10.1,
	z: 12.75
}, Vt = {
	x: -13.5,
	z: 31
}, Ht = 10.6, Ut = -3.1, Wt = {
	bags: .8,
	cart: .72,
	crate: .64
}, Gt = {
	bags: [42, 74],
	cart: [40, 114],
	crate: [33, 52]
};
function Kt() {
	return I`
    <linearGradient id="pt-cyl" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0.2" />
      <stop offset="0.2" stop-color="#fff" stop-opacity="0.08" />
      <stop offset="0.5" stop-color="#000" stop-opacity="0" />
      <stop offset="0.82" stop-color="#000" stop-opacity="0.18" />
      <stop offset="1" stop-color="#000" stop-opacity="0.38" />
    </linearGradient>
    <linearGradient id="pt-ao" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0.55" stop-color="#000" stop-opacity="0" />
      <stop offset="1" stop-color="#000" stop-opacity="0.34" />
    </linearGradient>
    <linearGradient id="pt-lid" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0.28" />
      <stop offset="0.28" stop-color="#fff" stop-opacity="0.06" />
      <stop offset="0.34" stop-color="#000" stop-opacity="0.1" />
      <stop offset="1" stop-color="#000" stop-opacity="0.3" />
    </linearGradient>
    <radialGradient id="pt-gloss" cx="0.34" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#fff" stop-opacity="0.34" />
      <stop offset="0.28" stop-color="#fff" stop-opacity="0.06" />
      <stop offset="0.55" stop-color="#000" stop-opacity="0.04" />
      <stop offset="1" stop-color="#000" stop-opacity="0.46" />
    </radialGradient>
    <radialGradient id="pt-contact">
      <stop offset="0" stop-color="#000" stop-opacity="0.6" />
      <stop offset="0.55" stop-color="#000" stop-opacity="0.22" />
      <stop offset="1" stop-color="#000" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="pt-panel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0.16" />
      <stop offset="0.45" stop-color="#fff" stop-opacity="0" />
      <stop offset="1" stop-color="#000" stop-opacity="0.3" />
    </linearGradient>
    <linearGradient id="pt-glass" x1="0" x2="0.3" y1="0" y2="1">
      <stop offset="0" stop-color="#7d93a8" />
      <stop offset="0.45" stop-color="#2d3b49" />
      <stop offset="1" stop-color="#141a21" />
    </linearGradient>
    <linearGradient id="pt-beam" x1="1" x2="0" y1="0" y2="0">
      <stop offset="0" stop-color="#fff4d2" stop-opacity="0.6" />
      <stop offset="1" stop-color="#fff4d2" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="pt-amber">
      <stop offset="0" stop-color="#ffd36b" stop-opacity="0.95" />
      <stop offset="1" stop-color="#ff9f1c" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="pt-tire" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#3a3e42" />
      <stop offset="1" stop-color="#101214" />
    </linearGradient>
  `;
}
function qt(e, t = !1) {
	switch (e.kind) {
		case "bags": return Qt(e.color);
		case "crate": return $t(e, t);
		default: return Yt(e, t);
	}
}
function Jt(e) {
	let [t, n] = Gt[e];
	return `${-t} ${-n} ${t * 2} ${n + 6}`;
}
function Yt(e, t) {
	let n = e.color, r = "M-31 -97L31 -97L25.6 -5Q25 0 20 0L-20 0Q-25 0 -25.6 -5Z";
	return I`
    <ellipse cx="0" cy="0" rx="42" ry="7" fill="url(#pt-contact)" />
    ${[-1, 1].map((e) => I`
      <circle cx=${e * 27} cy="-12" r="12.5" fill="url(#pt-tire)" />
      <circle cx=${e * 27} cy="-12" r="5.5" fill="#6b7177" />
      <circle cx=${e * 27} cy="-12" r="2" fill="#2a2e31" />`)}
    <path d=${r} fill=${n} />
    <path d=${r} fill="url(#pt-cyl)" />
    <path d=${r} fill="url(#pt-ao)" />
    <path d="M-23.5 -86L-20.6 -9M23.5 -86L20.6 -9" stroke="#000" stroke-opacity="0.14" stroke-width="1.8" />
    <path d="M-22 -86L-19.3 -9M25 -86L22 -9" stroke="#fff" stroke-opacity="0.08" stroke-width="1" />
    <path d="M-31.6 -97L31.6 -97L31.3 -90.5L-31.3 -90.5Z" fill=${n} />
    <path d="M-31.6 -97L31.6 -97L31.3 -90.5L-31.3 -90.5Z" fill="url(#pt-cyl)" />
    <rect x="-31.3" y="-90.8" width="62.6" height="1.4" fill="#000" opacity="0.25" />
    <rect x="-20" y="-88.5" width="40" height="5.5" rx="1.6" fill="#000" opacity="0.2" />
    <path d="M-15.5 -84L-13 -12" stroke="#fff" stroke-opacity="0.13" stroke-width="5" stroke-linecap="round" />
    ${en(e.symbol, 0, -50, 2.7)}
    ${t ? I`
        <path d="M-30.5 -97L30.5 -97L29.5 -93.5L-29.5 -93.5Z" fill="#0b0c0d" opacity="0.85" />
        <path d="M-31.5 -99L31.5 -99L30.2 -165Q30 -169 26 -169L-26 -169Q-30 -169 -30.2 -165Z" fill=${n} />
        <path d="M-31.5 -99L31.5 -99L30.2 -165Q30 -169 26 -169L-26 -169Q-30 -169 -30.2 -165Z" fill="#000" opacity="0.3" />
        <path d="M-26 -116H26M-26 -134H26M-26 -152H26M0 -103V-166" stroke="#000" stroke-opacity="0.18" stroke-width="1.6" />
        <rect x="-25" y="-112" width="50" height="3.6" rx="1.8" fill=${n} />
        <rect x="-25" y="-112" width="50" height="3.6" rx="1.8" fill="#000" opacity="0.35" />` : I`
        <rect x="-25" y="-114" width="50" height="3.6" rx="1.8" fill=${n} />
        <rect x="-25" y="-114" width="50" height="3.6" rx="1.8" fill="#000" opacity="0.38" />
        <path d="M-33.6 -106Q-33.6 -109.5 -30 -109.5L30 -109.5Q33.6 -109.5 33.6 -106L33.6 -98.5Q33.6 -96.6 31.8 -96.6L-31.8 -96.6Q-33.6 -96.6 -33.6 -98.5Z" fill=${n} />
        <path d="M-33.6 -106Q-33.6 -109.5 -30 -109.5L30 -109.5Q33.6 -109.5 33.6 -106L33.6 -98.5Q33.6 -96.6 31.8 -96.6L-31.8 -96.6Q-33.6 -96.6 -33.6 -98.5Z" fill="url(#pt-lid)" />
        <path d="M-33.6 -106Q-33.6 -109.5 -30 -109.5L30 -109.5Q33.6 -109.5 33.6 -106L33.6 -98.5Q33.6 -96.6 31.8 -96.6L-31.8 -96.6Q-33.6 -96.6 -33.6 -98.5Z" fill="url(#pt-cyl)" opacity="0.7" />
        <rect x="-11" y="-100.4" width="22" height="2.6" rx="1.2" fill="#000" opacity="0.32" />
        <path d="M-30 -108.3H30" stroke="#fff" stroke-opacity="0.3" stroke-width="0.9" />`}
  `;
}
function Xt(e, t) {
	let n = e / 2;
	return `M${V(-n * .86)} 0C${V(-n * 1.1)} ${V(-t * .2)} ${V(-n * 1.12)} ${V(-t * .56)} ${V(-n * .72)} ${V(-t * .75)}C${V(-n * .46)} ${V(-t * .86)} ${V(-n * .22)} ${V(-t * .86)} ${V(-n * .14)} ${V(-t * .9)}L${V(n * .14)} ${V(-t * .9)}C${V(n * .22)} ${V(-t * .86)} ${V(n * .46)} ${V(-t * .86)} ${V(n * .72)} ${V(-t * .75)}C${V(n * 1.12)} ${V(-t * .56)} ${V(n * 1.1)} ${V(-t * .2)} ${V(n * .86)} 0Q0 ${V(t * .03)} ${V(-n * .86)} 0Z`;
}
function Zt(e, t, n, r, i) {
	let a = t / 2, o = Xt(t, n), s = `M${V(-a * .07)} ${V(-n * .97)}C${V(-a * .38)} ${V(-n * 1.02)} ${V(-a * .55)} ${V(-n * 1.12)} ${V(-a * .36)} ${V(-n * 1.15)}C${V(-a * .18)} ${V(-n * 1.14)} ${V(-a * .06)} ${V(-n * 1.05)} 0 ${V(-n * .98)}C${V(a * .1)} ${V(-n * 1.06)} ${V(a * .3)} ${V(-n * 1.12)} ${V(a * .44)} ${V(-n * 1.08)}C${V(a * .5)} ${V(-n * 1.02)} ${V(a * .3)} ${V(-n * .98)} ${V(a * .07)} ${V(-n * .97)}Z`, c = `M${V(-a * .15)} ${V(-n * .895)}L${V(-a * .08)} ${V(-n * .975)}L${V(a * .08)} ${V(-n * .975)}L${V(a * .15)} ${V(-n * .895)}Z`, l = `M${V(-a * .1)} ${V(-n * .86)}Q${V(-a * .42)} ${V(-n * .62)} ${V(-a * .6)} ${V(-n * .22)}M${V(a * .08)} ${V(-n * .86)}Q${V(a * .22)} ${V(-n * .55)} ${V(a * .16)} ${V(-n * .12)}M${V(a * .16)} ${V(-n * .84)}Q${V(a * .62)} ${V(-n * .66)} ${V(a * .78)} ${V(-n * .36)}`, u = `M${V(-a * .62)} ${V(-n * .62)}Q${V(-a * .76)} ${V(-n * .4)} ${V(-a * .66)} ${V(-n * .18)}M${V(-a * .2)} ${V(-n * .7)}Q${V(-a * .34)} ${V(-n * .5)} ${V(-a * .3)} ${V(-n * .34)}`;
	return I`<g transform=${`translate(${e} 0) scale(${i} 1)`}>
    <path d=${s} fill=${r} />
    <path d=${s} fill="#000" opacity="0.28" />
    <path d=${o} fill=${r} />
    <path d=${o} fill="url(#pt-gloss)" />
    <path d=${l} fill="none" stroke="#000" stroke-opacity="0.26" stroke-width="1.5" stroke-linecap="round" />
    <path d=${l} fill="none" stroke="#fff" stroke-opacity="0.1" stroke-width="1" stroke-linecap="round" transform="translate(-1.4 0)" />
    <path d=${u} fill="none" stroke="#fff" stroke-opacity="0.42" stroke-width="1.6" stroke-linecap="round" />
    <path d=${c} fill=${r} />
    <path d=${c} fill="#000" opacity="0.35" />
  </g>`;
}
function Qt(e) {
	return I`
    <ellipse cx="0" cy="0" rx="44" ry="7" fill="url(#pt-contact)" />
    ${Zt(15, 44, 56, e, -1)}
    ${Zt(-10, 50, 64, e, 1)}
  `;
}
function $t(e, t) {
	let n = e.color, r = "M-30.5 -38L30.5 -38L27.2 -1.5Q27 0 25.5 0L-25.5 0Q-27 0 -27.2 -1.5Z";
	return I`
    <ellipse cx="0" cy="0" rx="36" ry="6" fill="url(#pt-contact)" />
    <path d="M-30.5 -38L30.5 -38L28.5 -44.5L-28.5 -44.5Z" fill=${n} />
    <path d="M-30.5 -38L30.5 -38L28.5 -44.5L-28.5 -44.5Z" fill="#000" opacity="0.5" />
    ${t ? L : I`<g>
          <rect x="-24" y="-56" width="9" height="20" rx="3.5" fill="#4f8a5b" />
          <rect x="-22" y="-61" width="5" height="6" rx="1.2" fill="#3e6f48" />
          <rect x="-22.5" y="-54" width="2" height="15" fill="#fff" opacity="0.25" />
          <path d="M-12 -40L-10 -55L14 -52L13 -39Z" fill="#e6e4dd" />
          <path d="M-9 -50L11 -47.6M-9.4 -46.5L10.6 -44.5" stroke="#8b8a86" stroke-width="0.9" />
          <rect x="15" y="-50" width="9" height="12" rx="1.5" fill="#b8bec4" />
          <rect x="15" y="-50" width="9" height="2" fill="#7e868d" />
          <rect x="17" y="-48" width="2" height="9" fill="#fff" opacity="0.35" />
        </g>`}
    <path d=${r} fill=${n} />
    <path d=${r} fill="url(#pt-cyl)" />
    <path d=${r} fill="url(#pt-ao)" />
    <path d="M-30.5 -38L30.5 -38L30.2 -34.5L-30.2 -34.5Z" fill="#fff" opacity="0.14" />
    <ellipse cx="-20" cy="-30" rx="5" ry="1.8" fill="#000" opacity="0.4" />
    <ellipse cx="20" cy="-30" rx="5" ry="1.8" fill="#000" opacity="0.4" />
    ${en(e.symbol, 0, -15, 1.8)}
  `;
}
function en(e, t, n, r) {
	return e === "recycle" ? I`<g transform=${`translate(${t} ${n}) scale(${r})`} fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
      <path d="M-4.6 0.4A4.6 4.6 0 0 1 3.6 -2.9" />
      <path d="M1.4 -4.6L3.8 -2.8L1.2 -1.4" />
      <path d="M4.6 -0.4A4.6 4.6 0 0 1 -3.6 2.9" />
      <path d="M-1.4 4.6L-3.8 2.8L-1.2 1.4" />
    </g>` : e === "leaf" ? I`<g transform=${`translate(${t} ${n}) scale(${r})`} opacity="0.85">
      <path d="M-4.5 4C-5 -3 0 -5.5 5 -5.5C5 1 1 4.6 -4.5 4Z" fill="#fff" />
      <path d="M-4 3.5L2.5 -3" stroke="#000" stroke-opacity="0.25" stroke-width="0.8" />
    </g>` : L;
}
var tn = {
	cart: "M-33.6 -109.5L33.6 -109.5L33.6 -97L25.6 -5Q25 0 20 0L-20 0Q-25 0 -25.6 -5L-33.6 -97Z",
	bags: "M-31 0C-38 -18 -36 -44 -20 -54L-14 -66L-4 -70L2 -62C10 -58 22 -52 30 -42C38 -30 38 -12 34 0Z",
	crate: "M-30.5 -44.5L30.5 -44.5L30.5 -38L27 0L-27 0L-30.5 -38Z"
};
function nn(e, t) {
	let n = .16, r = e.map((e) => Wt[e.kind]), i = r.reduce((e, t) => e + t, 0) + n * Math.max(0, e.length - 1), a = t ? Lt.z : Ft.z, o = t ? Nt : 0, s = t ? Lt.x - i / 2 : Math.min(Ft.right, Ft.x + i / 2) - i;
	return r.map((e) => {
		let t = {
			x: s + e / 2,
			y: o,
			z: a
		};
		return s += e + n, t;
	});
}
function rn(e, t) {
	return nn(e, t).map(({ x: e, y: t, z: n }) => {
		let [r, i] = Tt(e, t, n);
		return {
			x: r,
			y: i,
			k: Et(n) / 100
		};
	});
}
function an() {
	return sn([
		[
			Ft.x + .5,
			0,
			Ft.z - .7
		],
		[
			Pt.left - .1,
			0,
			17.9
		],
		[
			Pt.left + 3.6,
			0,
			15.6
		],
		[
			Pt.right - 1.1,
			Nt,
			13.75
		],
		[
			Lt.x - 1.1,
			Nt,
			Lt.z + .3
		]
	]);
}
function on(e) {
	let t = rn(e, !0), n = rn(e, !1)[0], r = an().map(([e, t, n]) => Tt(e, t, n)), i = r.map(([e, t], n) => `${n ? "L" : "M"}${V(e)} ${V(t)}`).join(""), [a, o] = r[r.length - 1], [s, c] = r[r.length - 3], l = Math.atan2(o - c, a - s) * 180 / Math.PI;
	return I`<filter id="guide-shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="0.3" stdDeviation="0.6" flood-color="#000" flood-opacity="0.5" />
    </filter>
    <g class="guides" filter="url(#guide-shadow)">
    ${n ? I`<ellipse cx=${V(n.x)} cy=${V(n.y)} rx="9" ry="1.8" class="spot" />` : L}
    ${e.map((e, n) => {
		let r = t[n];
		return I`
        <ellipse cx=${V(r.x)} cy=${V(r.y)} rx=${V(Gt[e.kind][0] * r.k * .95)} ry=${V(r.k * 9)} class="spot" />
        <path d=${tn[e.kind]} transform=${`translate(${V(r.x)} ${V(r.y)}) scale(${V(r.k)})`} class="ghost" />`;
	})}
    <path d=${i} class="march" />
    <path d="M-3.2 -2.6L1.6 0L-3.2 2.6" transform=${`translate(${V(a)} ${V(o)}) rotate(${V(l)})`} class="arrow" />
  </g>`;
}
function sn(e) {
	let t = [];
	for (let n = 0; n < e.length - 1; n++) {
		let r = e[Math.max(0, n - 1)], i = e[n], a = e[n + 1], o = e[Math.min(e.length - 1, n + 2)];
		for (let e = 0; e < 1; e += .125) {
			let n = e * e, s = n * e;
			t.push([
				0,
				1,
				2
			].map((t) => .5 * (2 * i[t] + (-r[t] + a[t]) * e + (2 * r[t] - 5 * i[t] + 4 * a[t] - o[t]) * n + (-r[t] + 3 * i[t] - 3 * a[t] + o[t]) * s)));
		}
	}
	return t.push(e[e.length - 1]), t;
}
var cn = Et(Ht) * .78 / 100, ln = Tt(Ut, 0, Ht)[0];
function un(e, t, n) {
	let r = "#2f5d3b", i = (e) => I`
    <circle cx=${e} cy="-52" r="54" fill="url(#pt-tire)" />
    <circle cx=${e} cy="-52" r="40" fill="#24282b" />
    <circle cx=${e} cy="-52" r="27" fill="#9aa1a7" />
    <circle cx=${e} cy="-52" r="27" fill="url(#pt-panel)" />
    <circle cx=${e} cy="-52" r="9" fill="#5b6268" />
    ${[
		0,
		1,
		2,
		3,
		4,
		5
	].map((t) => I`<circle cx=${V(e + Math.cos(t * 1.047) * 17)} cy=${V(-52 + Math.sin(t * 1.047) * 17)} r="2.4" fill="#4a5055" />`)}`, a = "M252 -76L252 -318Q252 -336 272 -336L768 -336Q790 -336 792 -316L800 -76Z", o = "M786 -330Q846 -318 870 -246L884 -120Q886 -72 862 -64L790 -64Z", s = "M8 -62L8 -252Q11 -300 56 -302L236 -302L240 -62Z";
	return I`<g class=${e ? "truck driving" : "truck"}>
    <g transform=${`translate(${V(ln)} ${V(Dt(Ht))}) scale(${(-cn).toFixed(4)} ${cn.toFixed(4)})`}>
      <ellipse cx="440" cy="0" rx="480" ry="20" fill="url(#pt-contact)" />
      <g filter=${n ? "url(#grade-actors)" : L}>
        <rect x="18" y="-92" width="850" height="34" fill="#1c1f22" />
        <path d=${a} fill=${r} />
        <path d=${a} fill="url(#pt-panel)" />
        <path d="M330 -330V-82M410 -334V-80M490 -334V-79M570 -334V-78M650 -334V-77M730 -334V-77" stroke="#000" stroke-opacity="0.2" stroke-width="5" />
        <path d="M334 -330V-82M414 -334V-80M494 -334V-79M574 -334V-78M654 -334V-77M734 -334V-77" stroke="#fff" stroke-opacity="0.07" stroke-width="3" />
        <rect x="252" y="-140" width="548" height="16" fill="#f2f3ee" opacity="0.9" />
        <rect x="252" y="-124" width="548" height="6" fill="#d9a21a" />
        <path d=${o} fill=${r} />
        <path d=${o} fill="#000" opacity="0.22" />
        <path d="M806 -190Q846 -184 864 -150L872 -96L806 -96Z" fill="#111416" />
        <rect x="858" y="-230" width="10" height="34" rx="3" fill="#c0392b" />
        <path d=${s} fill=${"#e7eaec"} />
        <path d=${s} fill="url(#pt-panel)" />
        <path d="M18 -270Q20 -290 54 -292L96 -292L96 -176L18 -176Z" fill="url(#pt-glass)" />
        <path d="M108 -290L200 -290L200 -182L108 -182Z" fill="url(#pt-glass)" />
        <path d="M30 -286L60 -286L26 -200Z" fill="#fff" opacity="0.14" />
        <path d="M102 -296V-70M206 -296V-70" stroke="#000" stroke-opacity="0.2" stroke-width="3" />
        <rect x="150" y="-160" width="24" height="6" rx="3" fill="#8c9296" />
        <rect x="104" y="-112" width="92" height="44" fill="#2a2e31" />
        <path d="M110 -96H190M110 -82H190" stroke="#55595d" stroke-width="3" />
        <rect x="-8" y="-96" width="54" height="34" rx="4" fill="#3b3f43" />
        <rect x="2" y="-128" width="16" height="22" rx="3" fill=${t ? "#fff7da" : "#d6dade"} />
        <path d="M8 -240L-26 -238L-26 -186L-14 -186L-14 -228L8 -228Z" fill="#2a2e31" />
        <rect x="-36" y="-238" width="14" height="44" rx="3" fill="#2a2e31" />
        <rect x="300" y="-122" width="110" height="42" rx="20" fill="#b9bfc4" />
        <rect x="300" y="-122" width="110" height="42" rx="20" fill="url(#pt-panel)" />
        <rect x="186" y="-118" width="12" height="70" fill="#141618" />
        ${i(126)}
        ${i(612)}
        ${i(722)}
      </g>
      <rect x="150" y="-322" width="30" height="20" rx="5" class="beacon" fill="#ffb21f" />
      ${t ? I`
          <circle cx="165" cy="-312" r="46" fill="url(#pt-amber)" class="beacon" opacity="0.7" />
          <path d="M4 -118L-520 -40L-520 40L4 -104Z" fill="url(#pt-beam)" />
          <circle cx="10" cy="-117" r="22" fill="url(#pt-amber)" opacity="0.5" />` : L}
    </g>
  </g>`;
}
// src/scene/palette.ts
var dn = {
	day: {
		stops: [
			[0, "#3c74b8"],
			[.45, "#6b9cd2"],
			[.8, "#a9c6e2"],
			[1, "#d3dfe8"]
		],
		lights: !1,
		sun: 1
	},
	dawn: {
		stops: [
			[0, "#36487c"],
			[.42, "#7d7aa8"],
			[.75, "#d9a3a0"],
			[1, "#f2cba1"]
		],
		grade: [
			.8,
			.03,
			.74,
			.03,
			.82,
			.05
		],
		lights: !0,
		sun: .35
	},
	dusk: {
		stops: [
			[0, "#1d2852"],
			[.38, "#504a7e"],
			[.72, "#c9767a"],
			[1, "#efa262"]
		],
		grade: [
			.74,
			.04,
			.6,
			.03,
			.62,
			.05
		],
		lights: !0,
		sun: .3
	},
	night: {
		stops: [
			[0, "#03060e"],
			[.55, "#0a1329"],
			[.86, "#18213b"],
			[1, "#2d2b3a"]
		],
		grade: [
			.2,
			.012,
			.25,
			.018,
			.38,
			.045
		],
		lights: !0,
		sun: 0
	}
}, fn = [
	[0, "#4f7db6"],
	[.45, "#82a8d1"],
	[.8, "#bccfe2"],
	[1, "#dde4ea"]
], pn = {
	winter: {
		snow: !0,
		lawn: ["#cdd6e0", "#eef2f6"],
		verge: "#e7ecf1",
		far: "#9a97a6",
		woods: [
			"#776d74",
			"#82767b",
			"#6c646c",
			"#8a8085"
		],
		conifer: "#2c3d35",
		shrub: ["#263b30", "#355040"],
		road: ["#5d6064", "#4a4d51"]
	},
	spring: {
		snow: !1,
		lawn: ["#8fa665", "#6f9440"],
		verge: "#7a9c48",
		far: "#9fb0a2",
		woods: [
			"#8cae5c",
			"#a2c06e",
			"#77984c",
			"#bcd28c",
			"#e7cfd6"
		],
		conifer: "#30483a",
		canopy: [
			"#4f7a2c",
			"#76a142",
			"#a6c968"
		],
		shrub: ["#355a30", "#4b7a3a"],
		accent: ["#d9729c", "#f2a6c3"],
		road: ["#56595d", "#424549"]
	},
	summer: {
		snow: !1,
		lawn: ["#6e8a45", "#4f7330"],
		verge: "#58792f",
		far: "#7f9486",
		woods: [
			"#3c5a2d",
			"#4a6c35",
			"#33502a",
			"#55783b"
		],
		conifer: "#263e2e",
		canopy: [
			"#24461d",
			"#3b6629",
			"#5e8c3c"
		],
		shrub: ["#2b4f25", "#3d6a30"],
		accent: ["#7f9a3e", "#a8bf5a"],
		road: ["#55585c", "#404347"]
	},
	autumn: {
		snow: !1,
		lawn: ["#8a8d55", "#6f7a3c"],
		verge: "#76803f",
		far: "#a2978b",
		woods: [
			"#a9592a",
			"#c58a35",
			"#8a3a24",
			"#6c7438",
			"#d0a244",
			"#94683a"
		],
		conifer: "#2e4434",
		canopy: [
			"#8f2f17",
			"#c4561f",
			"#e49a3a"
		],
		shrub: ["#2f4d2b", "#3f6232"],
		accent: ["#a3211f", "#d2402c"],
		litter: [
			"#c4561f",
			"#e49a3a",
			"#a3361c",
			"#cf8a2d"
		],
		road: ["#56595d", "#424549"]
	}
};
function mn([e, t, n, r, i, a]) {
	return `${e} 0 0 0 ${t}  0 ${n} 0 0 ${r}  0 0 ${i} 0 ${a}  0 0 0 1 0`;
}
// src/scene/home.ts
var hn = (e, t, n) => Ct + (e - Ct) * t / n, H = {
	left: -10.4,
	right: -3.8,
	front: 22,
	back: 29.3,
	wall: 3.05,
	ridge: 5.75,
	ridgeZ: 25.65,
	doorTop: 2.3,
	doors: [[-10, -7.3], [-6.9, -4.2]],
	corner: .12,
	casing: .12
}, gn = (e, t) => hn(e, t, H.front), _n = {
	out: .25,
	reach: .08
}, vn = [.18, 1.58], yn = (e, t) => {
	let n = (e + t) / 2;
	return [[e + .16, n - .1], [n + .1, t - .16]].flatMap(([e, t]) => {
		let n = (e + t) / 2;
		return [[e, n - .03], [n + .03, t]];
	});
}, bn = {
	y: 3.05,
	drop: .27,
	out: .85,
	frieze: 2.62,
	reach: .2
}, xn = (() => {
	let { left: e, right: t, front: n, corner: r, casing: i, doors: a } = H;
	return [
		[e + r, a[0][0] - i],
		[a[0][1] + i, a[1][0] - i],
		[a[1][1] + i, t - r]
	].map(([e, t]) => hn((e + t) / 2, n - .34, n));
})(), Sn = {
	left: -3.8,
	right: -2,
	front: 22.7,
	back: 29.3
}, Cn = (e, t) => (e - Ct) * (t / H.front - 1), wn = (e) => Cn((Sn.left + Sn.right) / 2, e), Tn = {
	x: -3.15,
	half: .43,
	sill: .2,
	top: 2.27
}, En = (() => {
	let e = 23.6, t = hn(Tn.x, e, Sn.front);
	return {
		z: e,
		x0: t - .53,
		x1: t + .53,
		top: 4.76,
		meets: 5.11
	};
})(), Dn = (En.x1 - En.x0 - .16) / 4, On = (e, t) => {
	let n = (t - H.front) / (En.z - H.front), r = Sn.left + (En.x0 - Sn.left) * n;
	return r + (Sn.right + (En.x1 - Sn.right) * n - r) * e;
}, U = {
	left: -2,
	right: 8.4,
	front: 21.6,
	back: 29.8,
	eave: 3.75,
	eaveZ: 21.4,
	ridge: 6.95,
	ridgeZ: 24.6
}, kn = (e, t) => hn(e, t, U.front), An = {
	left: -1.85,
	right: 8.25,
	columns: [
		-1.4,
		2,
		4.4,
		7.8
	]
}, jn = {
	left: kn(An.left, 19.2),
	right: kn(An.right, 19.2),
	front: 19.2,
	floor: .35,
	beam: 2.62,
	eave: 3.1,
	eaveZ: 19,
	columns: An.columns.map((e) => kn(e, 19.23)),
	column: .17
}, Mn = {
	x: 3.2,
	half: .43,
	top: 2.5,
	sidelights: [[2.37, 2.66], [3.74, 4.03]]
}, Nn = [1.96, 4.44], Pn = [
	-.475,
	1.175,
	5.225,
	6.875
], Fn = {
	half: .4,
	bottom: 1.05,
	top: 2.62
}, In = [
	.1,
	3.2,
	6.3
], Ln = {
	z: 21.7,
	half: 1.12,
	wall: 1.36,
	peak: 2.27,
	glass: [.12, 1.3],
	window: .36
}, Rn = {
	x0: 8.47,
	x1: 9.32,
	z0: 24.1,
	z1: 25.1,
	top: 8.15
}, zn = {
	x0: 2.025,
	x1: 4.375,
	z0: 18.62,
	z1: 19.2,
	y: .17
}, Bn = (e) => U.eave + (e - U.eaveZ) * ((U.ridge - U.eave) / (U.ridgeZ - U.eaveZ)), Vn = (e) => H.wall + (e - H.front) * (H.ridge - H.wall) / (H.ridgeZ - H.front), Hn = (e) => H.front + (e - H.wall) * (H.ridgeZ - H.front) / (H.ridge - H.wall), Un = (() => {
	let { left: e, front: t, wall: n, ridge: r, ridgeZ: i } = H, a = e - .06, o = r + .04, s = U.right + .06 - Ct, c = (s / U.eaveZ - s / U.ridgeZ) / ((U.ridge - wt) / U.ridgeZ - (U.eave - wt) / U.eaveZ), l = (o - wt) / i - (n - wt) / t, u = Ct + ((a - Ct) / t + c * l) * i;
	return (e) => a + (u - a) * Math.max(0, e - n) / (o - n);
})(), Wn = [
	[
		-1.75,
		.42,
		!0
	],
	[
		-.65,
		.34,
		!1
	],
	[
		.45,
		.46,
		!1
	],
	[
		1.55,
		.36,
		!0
	],
	[
		5.35,
		.62,
		!1
	],
	[
		6.45,
		.78,
		!1
	],
	[
		7.65,
		.82,
		!1
	],
	[
		8.75,
		.72,
		!1
	]
], Gn = jn.front - .5, Kn = [
	[
		-1.05,
		17.55,
		.62
	],
	[
		-.05,
		17.35,
		.55
	],
	[
		.95,
		17.45,
		.6
	],
	[
		1.9,
		17.75,
		.56
	],
	[
		2.75,
		18.2,
		.5
	]
];
function qn(e) {
	let t = At(e), n = Array.from({ length: 64 }, () => t());
	return (e) => {
		let t = Math.floor(e), r = e - t, i = n[(t % 64 + 64) % 64];
		return i + (n[((t + 1) % 64 + 64) % 64] - i) * r * r * (3 - 2 * r);
	};
}
var Jn = qn(83), Yn = {
	rows: [
		{
			z: 20.95,
			y: 0,
			height: .78,
			depth: .95
		},
		{
			z: 22.35,
			y: .62,
			height: .72,
			depth: 1
		},
		{
			z: 22.6,
			y: 1.18,
			height: .66,
			depth: .9
		}
	],
	step: {
		y: .72,
		z0: 21.25,
		z1: 22.9
	}
};
function Xn(e, t) {
	return e > H.left - .05 || t < 22.9 ? 0 : Math.min(1, (t - 22.9) / .6) * (1.95 + (t - 22.9) * .1 + Jn(e * .3 + t * .17) * .55 + Math.max(0, -12 - e) * .035);
}
// src/scene/house.ts
var Zn = "#b8bab6", Qn = "#9a9d99", $n = "#efeee8", er = "#cfcfc9", tr = "#3b3936", nr = "#7a3b20", rr = "#1f2b45", ir = "#ebeae4", ar = "#2b3238";
function or(e, t, n, r, i) {
	let [a, o] = Tt(e, r, i), [s, c] = Tt(t, n, i);
	return {
		x: V(a),
		y: V(o),
		width: V(s - a),
		height: V(c - o)
	};
}
function W(e, t, n, r, i, a, o) {
	let s = or(e, t, n, r, i);
	return I`<rect x=${s.x} y=${s.y} width=${s.width} height=${s.height} fill=${a} opacity=${o ?? L} />`;
}
var sr = (e, t, n) => I`<path d=${Ot(e)} fill=${t} opacity=${n ?? L} />`, cr = (e, t, n = $n) => I`<path d=${Ot(e, !1)} fill="none" stroke=${n} stroke-width=${V(Et(e[0][2]) * t)} stroke-linejoin="miter" stroke-miterlimit="6" />`;
function lr(e, t, n, r, i = .19) {
	let a = "";
	for (let o = t + i; o < n; o += i) {
		let t = e(o);
		t && (a += Ot([[
			t[0],
			o,
			r
		], [
			t[1],
			o,
			r
		]], !1));
	}
	return a;
}
var ur = (e, t) => I`<path d=${e} stroke="#000" stroke-opacity="0.13" stroke-width=${V(Math.max(.22, Et(t) * .018))} fill="none" />`;
function dr() {
	return I`
    <linearGradient id="h-roof" gradientUnits="userSpaceOnUse" x1="0" y1="30" x2="0" y2="100">
      <stop offset="0" stop-color="#55575a" />
      <stop offset="1" stop-color="#36383b" />
    </linearGradient>
    <linearGradient id="h-under" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0.42" />
      <stop offset="0.55" stop-color="#000" stop-opacity="0.12" />
      <stop offset="1" stop-color="#000" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="h-base" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.35" stop-color="#000" stop-opacity="0" />
      <stop offset="1" stop-color="#000" stop-opacity="0.5" />
    </linearGradient>
    <linearGradient id="h-wood" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8a4626" />
      <stop offset="0.5" stop-color=${nr} />
      <stop offset="1" stop-color="#5e2c17" />
    </linearGradient>
  `;
}
function fr() {
	let e = "url(#h-roof)";
	return I`<g class="house">
    ${gr()}
    ${_r(e)}
    ${pr(e)}
    ${hr()}
    ${yr(e)}
    ${Cr()}
    ${Dr()}
  </g>`;
}
function pr(e) {
	let { left: t, right: n, front: r, wall: i, ridge: a, doorTop: o, doors: s } = H, c = (t + n) / 2, { out: l, reach: u } = _n, d = (n - t) / 2, f = a + .04, p = i - u * (a - i) / d, [m, h, g] = [
		t - u,
		c,
		n + u
	].map((e) => gn(e, r - l)), [_, v] = [c, n + u].map((e) => gn(e, r + .05));
	return I`<g class="garage">
    <!-- Seen straight on, the gable's slopes are edge-on: the side roof meets the rakes. Only the overhang shows. -->
    ${sr([
		[
			g,
			p,
			r - l
		],
		[
			h,
			f,
			r - l
		],
		[
			_,
			f,
			r + .05
		],
		[
			v,
			p,
			r + .05
		]
	], e)}
    <!-- Gable wall -->
    ${sr([
		[
			t,
			0,
			r
		],
		[
			n,
			0,
			r
		],
		[
			n,
			i,
			r
		],
		[
			c,
			a - .05,
			r
		],
		[
			t,
			i,
			r
		]
	], Zn)}
    ${ur(lr((e) => {
		if (e <= i) return [t, n];
		let r = d * (a - e) / (a - i);
		return r > .05 ? [c - r, c + r] : void 0;
	}, 0, a - .1, r), r)}
    ${cr([
		[
			t - .02,
			i - .04,
			r
		],
		[
			c,
			a - .15,
			r
		],
		[
			n + .02,
			i - .04,
			r
		]
	], .16, er)}
    ${cr([
		[
			m,
			p - .04,
			r - l
		],
		[
			h,
			a + .02,
			r - l
		],
		[
			g,
			p - .04,
			r - l
		]
	], .26)}
    <!-- The pair of windows to the room over the garage -->
    ${W(c - .9, c + .9, 3.3, 3.38, r, $n)}
    ${W(c - .86, c + .86, 4.58, 4.7, r, $n)}
    ${[c - .37, c + .37].map((e) => Sr(e, 3.48, 4.52, .3, r, .08))}
    <!-- Corner boards and the doors; shingles show on the pier between them -->
    ${W(t, t + H.corner, 0, bn.frieze, r, $n)}
    ${W(n - H.corner, n, 0, bn.frieze, r, $n)}
    ${s.map(([e, t]) => mr(e, t, o, r))}
  </g>`;
}
function mr(e, t, n, r) {
	let i = (e + t) / 2, [a, o] = vn, s = yn(e, t).map(([e, t]) => Ot([
		[
			e,
			a,
			r
		],
		[
			t,
			a,
			r
		],
		[
			t,
			o,
			r
		],
		[
			e,
			o,
			r
		]
	])).join(""), c = [[e + .16, i - .1], [i + .1, t - .16]].map(([e, t]) => {
		let [n, i] = [1.74, 2.1], a = Ot([[
			e,
			(n + i) / 2,
			r
		], [
			t,
			(n + i) / 2,
			r
		]], !1);
		for (let o of [1 / 3, 2 / 3]) a += Ot([[
			e + (t - e) * o,
			n,
			r
		], [
			e + (t - e) * o,
			i,
			r
		]], !1);
		return I`${W(e, t, n, i, r, ar)}<path d=${a} stroke=${ir} stroke-width="0.55" />`;
	});
	return I`
    ${W(e - .12, t + .12, 0, n + .14, r, $n)}
    ${W(e, t, 0, n, r, ir)}
    ${W(e, t, n - .3, n, r, "#000", .08)}
    <path d=${s} fill="#000" fill-opacity="0.035" stroke="#000" stroke-opacity="0.18" stroke-width="0.4" />
    ${c}
    ${W(e, t, 0, .06, r, "#000", .25)}`;
}
function hr() {
	let { y: e, drop: t, out: n, frieze: r } = bn, i = H.front, a = Sn.right, o = i - n, s = e - t, c = H.left - bn.reach, l = gn(c, o), u = xn.map((e) => {
		let [t, n] = Tt(e - .06, r, i - .3), [a] = Tt(e + .06, r, i - .3), [, o] = Tt(e, r - .5, i - .04);
		return I`<path d=${`M${V(t)} ${V(n)}L${V(a)} ${V(n)}L${V(a)} ${V(o)}Z`} fill=${er} />`;
	});
	return I`<g class="pent">
    ${W(c, H.right, r, s, i, $n)}
    ${W(H.right, a, r, s, o + .06, $n)}
    ${sr([
		[
			l,
			s,
			o
		],
		[
			a,
			s,
			o
		],
		[
			a,
			e,
			i
		],
		[
			c,
			e,
			i
		]
	], tr)}
    ${W(l, a, s - .08, s + .01, o, $n)}
    ${W(gn(c, o + .05), a, s - .32, s - .08, o + .05, "url(#h-under)")}
    ${u}
  </g>`;
}
function gr() {
	let { left: e, right: t, front: n } = Sn, { x: r, half: i, sill: a, top: o } = Tn, s = "", c = {
		x0: r - i + .12,
		x1: r + i - .12,
		y0: 1.68,
		y1: o - .14
	};
	for (let e of [1 / 3, 2 / 3]) s += Ot([[
		c.x0 + (c.x1 - c.x0) * e,
		c.y0,
		n
	], [
		c.x0 + (c.x1 - c.x0) * e,
		c.y1,
		n
	]], !1);
	return s += Ot([[
		c.x0,
		(c.y0 + c.y1) / 2,
		n
	], [
		c.x1,
		(c.y0 + c.y1) / 2,
		n
	]], !1), I`<g class="entry">
    ${W(e, t, 0, bn.frieze, n, Zn)}
    ${ur(lr(() => [e, t], 0, bn.frieze, n), n)}
    ${sr([
		[
			e,
			0,
			H.front
		],
		[
			e,
			0,
			n
		],
		[
			e,
			bn.frieze,
			n
		],
		[
			e,
			bn.frieze,
			H.front
		]
	], Qn)}
    <!-- Side door: navy, six lites -->
    ${W(r - i - .18, r + i + .18, a, o + .18, n, $n)}
    ${W(r - i, r + i, a, o, n, rr)}
    ${W(c.x0, c.x1, c.y0, c.y1, n, "url(#glass)")}
    <path d=${s} stroke=${rr} stroke-width="0.5" />
    <!-- Under the lites, two tall panels side by side -->
    ${W(r - i + .1, r - .04, .32, 1.55, n, "#000", .22)}
    ${W(r + .04, r + i - .1, .32, 1.55, n, "#000", .22)}
    ${W(r - .62, r + .62, 0, a - .02, n - .55, "#9d9a93")}
    <!-- The shade under the roof that covers the entry -->
    ${W(e, t, 1.7, bn.frieze, n, "url(#h-under)")}
  </g>`;
}
function _r(e) {
	let { left: t, right: n, front: r, wall: i, ridge: a, ridgeZ: o } = H, s = a + .04, c = U.left, l = Vn(En.z), u = "";
	for (let e = i + .2; e < s - .05; e += .2) u += Ot([[
		Un(e),
		e,
		Hn(e)
	], [
		c,
		e,
		Hn(e)
	]], !1);
	let d = "";
	for (let e = .11; e < 1; e += .23) d += Ot([[
		On(e, r),
		i,
		r
	], [
		On(e, En.z),
		l,
		En.z
	]], !1);
	return I`<g class="side-roof">
    <!-- Its left end leans in like the main roof's right end (see garageEndX) -->
    ${sr([
		[
			t - .06,
			i,
			r
		],
		[
			c,
			i,
			r
		],
		[
			c,
			s,
			o
		],
		[
			Un(s),
			s,
			o
		]
	], e)}
    <path d=${u} stroke="#000" stroke-opacity="0.24" stroke-width="0.3" fill="none" />
    ${sr([
		[
			n,
			i,
			r
		],
		[
			c,
			i,
			r
		],
		[
			En.x1,
			l,
			En.z
		],
		[
			En.x0,
			l,
			En.z
		]
	], tr)}
    <path d=${d} stroke="#5b5853" stroke-width="0.3" />
    ${vr(e)}
  </g>`;
}
function vr(e) {
	let { z: t, x0: n, x1: r, top: i, meets: a } = En, o = Vn(t), s = Hn(a), c = wn(s) - wn(t), l = wn(t - .14) - wn(t);
	return I`<g class="shed-dormer">
    ${W(n, r, o, i, t, Zn)}
    <!-- The windows run out to its sides, with a strip of siding between; the sill and the top board are as wide as the pair -->
    ${W(n, r, o + .02, o + .1, t, $n)}
    ${[n + Dn, r - Dn].map((e) => I`
      ${W(e - Dn, e + Dn, o + .02, i - .04, t, $n)}
      ${W(e - Dn + .08, e + Dn - .08, o + .1, i - .1, t, "url(#glass)")}
      ${W(e - .012, e + .012, o + .1, i - .1, t, $n)}
      ${W(e - Dn + .08, e + Dn - .08, (o + i) / 2 - .012, (o + i) / 2 + .012, t, $n)}`)}
    ${sr([
		[
			n + l,
			i + .06,
			t - .14
		],
		[
			r + l,
			i + .06,
			t - .14
		],
		[
			r + c,
			a + .02,
			s
		],
		[
			n + c,
			a + .02,
			s
		]
	], e)}
    ${W(n, r, i - .04, i + .06, t - .16, $n)}
  </g>`;
}
function yr(e) {
	let { left: t, right: n, eave: r, eaveZ: i, ridge: a, ridgeZ: o } = U, s = .06, c = "";
	for (let e = r + .2; e < a - .05; e += .2) {
		let l = i + (e - r) * (o - i) / (a - r);
		c += Ot([[
			t - s,
			e,
			l
		], [
			n + s,
			e,
			l
		]], !1);
	}
	return I`<g class="main-roof">
    ${br()}
    ${sr([
		[
			t - s,
			r,
			i
		],
		[
			n + s,
			r,
			i
		],
		[
			n + s,
			a,
			o
		],
		[
			t - s,
			a,
			o
		]
	], e)}
    <path d=${c} stroke="#000" stroke-opacity="0.24" stroke-width="0.3" fill="none" />
    ${In.map((t) => xr(t, e))}
  </g>`;
}
function br() {
	let { x0: e, x1: t, z0: n, z1: r, top: i } = Rn, a = "";
	for (let r = .08; r < i; r += .085) a += Ot([[
		e,
		r,
		n
	], [
		t,
		r,
		n
	]], !1);
	return I`
    ${sr([
		[
			e,
			0,
			n
		],
		[
			e,
			i,
			n
		],
		[
			e,
			i,
			r
		],
		[
			e,
			0,
			r
		]
	], "#6f3426")}
    ${W(e, t, 0, i, n, "#8e4a37")}
    <path d=${a} stroke="#d8c8bb" stroke-opacity="0.3" stroke-width="0.22" />
    ${W(e - .05, t + .05, i, i + .07, n - .05, "#8f8c86")}
    ${W(e + .12, t - .12, i + .07, i + .34, n + .15, "#1e2022")}
    ${W(e + .06, t - .06, i + .34, i + .38, n + .09, "#1e2022")}`;
}
function xr(e, t) {
	let n = Ln.z, r = Ln.half, i = Bn(n) - .06, a = i + Ln.wall, o = i + Ln.peak, s = (e) => U.eaveZ + (e - U.eave) * ((U.ridgeZ - U.eaveZ) / (U.ridge - U.eave)), c = .16, l = (t) => {
		if (t <= a) return [e - r, e + r];
		let n = r * (o - t) / (o - a);
		return n > .05 ? [e - n, e + n] : void 0;
	}, u = e - r > 3.2 ? sr([
		[
			e - r,
			a,
			s(a)
		],
		[
			e - r,
			i,
			n
		],
		[
			e - r,
			a,
			n
		]
	], Qn) : e + r < 3.2 ? sr([
		[
			e + r,
			i,
			n
		],
		[
			e + r,
			a,
			s(a)
		],
		[
			e + r,
			a,
			n
		]
	], Qn) : L, [d, f] = Ln.glass;
	return I`<g class="dormer">
    ${u}
    ${sr([
		[
			e - r - c,
			a - .1,
			n - c
		],
		[
			e,
			o + .08,
			n - c
		],
		[
			e + r + c,
			a - .1,
			n - c
		],
		[
			e + r + c,
			a - .1,
			s(a)
		],
		[
			e,
			o + .08,
			s(o)
		],
		[
			e - r - c,
			a - .1,
			s(a)
		]
	], t)}
    ${sr([
		[
			e - r,
			i,
			n
		],
		[
			e + r,
			i,
			n
		],
		[
			e + r,
			a,
			n
		],
		[
			e,
			o,
			n
		],
		[
			e - r,
			a,
			n
		]
	], Zn)}
    ${ur(lr(l, i, o - .1, n), n)}
    <!-- White corner boards up both sides of the face -->
    ${W(e - r - .03, e - r + .15, i, a - .06, n, $n)}
    ${W(e + r - .15, e + r + .03, i, a - .06, n, $n)}
    ${cr([
		[
			e - r - c,
			a - .14,
			n - c
		],
		[
			e,
			o + .05,
			n - c
		],
		[
			e + r + c,
			a - .14,
			n - c
		]
	], .2)}
    ${W(e - r - .12, e - r + .06, a - .22, a - .06, n - .12, $n)}
    ${W(e + r - .06, e + r + .12, a - .22, a - .06, n - .12, $n)}
    ${Sr(e, i + d, i + f, Ln.window, n, .1)}
  </g>`;
}
function Sr(e, t, n, r, i, a = .11) {
	let o = (t + n) / 2, s = Ot([[
		e - r,
		(o + n) / 2,
		i
	], [
		e + r,
		(o + n) / 2,
		i
	]], !1);
	for (let t of [1 / 3, 2 / 3]) s += Ot([[
		e - r + r * 2 * t,
		o,
		i
	], [
		e - r + r * 2 * t,
		n,
		i
	]], !1);
	let c = Et(i);
	return I`
    ${W(e - r - a, e + r + a, t - .05, n + a + .02, i, $n)}
    ${W(e - r - a - .04, e + r + a + .04, t - .1, t - .03, i - .09, $n)}
    ${W(e - r, e + r, t, n, i, "url(#glass)")}
    ${sr([
		[
			e - r,
			n - .12,
			i
		],
		[
			e - r + r * .8,
			n,
			i
		],
		[
			e - r + r * 1.3,
			n,
			i
		],
		[
			e - r,
			t + (n - t) * .35,
			i
		]
	], "#fff", .12)}
    <path d=${s} stroke=${$n} stroke-width=${V(Math.max(.3, c * .024))} />
    ${W(e - r, e + r, o - .025, o + .025, i, $n)}`;
}
function Cr() {
	let { left: e, right: t, front: n, eave: r, eaveZ: i } = U, a = jn.beam + .2, o = [[e - .06, jn.left - .06], [jn.right + .06, t + .06]];
	return I`<g class="front">
    ${W(e, t, 0, r, n, Zn)}
    ${ur(lr(() => [e, t], 0, r, n), n)}
    ${W(e, e + .17, 0, r, n, $n)}
    ${W(t - .17, t, 0, r, n, $n)}
    ${o.map(([e, t]) => W(e, t, r - .14, r + .02, i, $n))}
    ${Pn.map((e) => Sr(e, Fn.bottom, Fn.top, Fn.half, n))}
    ${wr()}
    ${Nn.map((e) => I`
      ${W(e - .04, e + .04, 1.8, 2.4, n, "#1b1d1f")}
      ${W(e - .11, e + .11, 2.26, 2.33, n - .17, "#1b1d1f")}
      ${W(e - .085, e + .085, 1.92, 2.26, n - .15, "#7b8790")}
      ${W(e - .1, e + .1, 1.86, 1.92, n - .16, "#1b1d1f")}`)}
    <!-- The porch roof's shade, deepest under the ceiling -->
    ${W(jn.left, jn.right, 1.4, a, n, "url(#h-under)")}
  </g>`;
}
function wr() {
	let e = U.front, { x: t, half: n, top: r, sidelights: i } = Mn, [a, o] = i, s = jn.floor, c = {
		x0: t - n + .11,
		x1: t + n - .11,
		y0: 1.22,
		y1: r - .13
	}, l = "";
	for (let t of [1 / 3, 2 / 3]) l += Ot([[
		c.x0 + (c.x1 - c.x0) * t,
		c.y0,
		e
	], [
		c.x0 + (c.x1 - c.x0) * t,
		c.y1,
		e
	]], !1);
	for (let t of [
		.25,
		.5,
		.75
	]) l += Ot([[
		c.x0,
		c.y0 + (c.y1 - c.y0) * t,
		e
	], [
		c.x1,
		c.y0 + (c.y1 - c.y0) * t,
		e
	]], !1);
	return I`
    ${W(a[0] - .14, o[1] + .14, s, r + .16, e, $n)}
    ${W(t - n, t + n, s, r, e, "url(#h-wood)")}
    ${W(c.x0, c.x1, c.y0, c.y1, e, "url(#glass)")}
    <path d=${l} stroke=${nr} stroke-width="0.55" />
    ${[[.5, .82], [.9, 1.12]].map(([r, i]) => W(t - n + .12, t + n - .12, r, i, e, "#000", .18))}
    ${i.map(([t, n]) => I`
      ${W(t, n, s, r, e, "url(#h-wood)")}
      ${W(t + .07, n - .07, 1, r - .12, e, "url(#glass)")}
      ${W(t + .07, n - .07, .5, .88, e, "#000", .18)}`)}
    ${(() => {
		let [r, i] = Tt(t + n - .1, 1.12, e - .05);
		return I`<circle cx=${V(r)} cy=${V(i)} r="0.6" fill="#c9a45e" />`;
	})()}`;
}
var Tr = jn.front + .2;
function Er(e, t, n, r) {
	let i = e > 3.2 ? e - t : e + t;
	return Ot([
		[
			e - t,
			n,
			Tr - t
		],
		[
			e + t,
			n,
			Tr - t
		],
		[
			e + t,
			r,
			Tr - t
		],
		[
			e - t,
			r,
			Tr - t
		]
	]) + Ot([
		[
			i,
			n,
			Tr - t
		],
		[
			i,
			r,
			Tr - t
		],
		[
			i,
			r,
			Tr + t
		],
		[
			i,
			n,
			Tr + t
		]
	]);
}
function Dr() {
	let { left: e, right: t, front: n, floor: r, beam: i, eave: a, eaveZ: o, columns: s, column: c } = jn, l = U.front, u = e - .06, d = t + .06, f = U.eave, p = "";
	for (let e = u + .3; e < d; e += .45) p += Ot([[
		e,
		a,
		o
	], [
		e,
		f,
		U.eaveZ
	]], !1);
	let m = Tr, h = (e, t, n, r) => {
		let i = e > 3.2 ? e - t : e + t;
		return I`
      ${sr([
			[
				i,
				n,
				m - t
			],
			[
				i,
				r,
				m - t
			],
			[
				i,
				r,
				m + t
			],
			[
				i,
				n,
				m + t
			]
		], er)}
      ${W(e - t, e + t, n, r, m - t, $n)}`;
	};
	return I`<g class="porch">
    ${sr([
		[
			e,
			r,
			n
		],
		[
			t,
			r,
			n
		],
		[
			t,
			r,
			l
		],
		[
			e,
			r,
			l
		]
	], "#6a4632")}
    ${W(e, t, r - .1, r, n, $n)}
    ${W(e + .02, t - .02, 0, r - .1, n + .03, er)}
    ${sr([
		[
			zn.x0,
			zn.y,
			zn.z0
		],
		[
			zn.x1,
			zn.y,
			zn.z0
		],
		[
			zn.x1,
			zn.y,
			zn.z1
		],
		[
			zn.x0,
			zn.y,
			zn.z1
		]
	], "#b3b0a8")}
    ${W(zn.x0, zn.x1, 0, zn.y, zn.z0, "#8f8c85")}
    ${s.map((e) => I`
      ${h(e, c, r, i)}
      ${h(e, c + .04, r, r + .3)}
      ${h(e, c + .05, i - .16, i)}`)}
    ${W(e, t, i, a - .06, n + .05, $n)}
    ${W(e, t, i, i + .05, n + .05, "#000", .12)}
    ${sr([
		[
			u,
			a,
			o
		],
		[
			d,
			a,
			o
		],
		[
			d,
			f,
			U.eaveZ
		],
		[
			u,
			f,
			U.eaveZ
		]
	], tr)}
    <path d=${p} stroke="#5b5853" stroke-width="0.3" />
    ${W(u, d, a - .1, a + .02, o - .02, $n)}
    ${cr([[
		u,
		a - .02,
		o - .06
	], [
		d,
		a - .02,
		o - .06
	]], .12)}
  </g>`;
}
function Or() {
	let e = (e, t, n, r, i, a, o, s = !1) => {
		let c = "";
		for (let o = 1; o < a; o++) c += Ot([[
			e + (t - e) * o / a,
			n,
			i
		], [
			e + (t - e) * o / a,
			r,
			i
		]], !1);
		for (let a = 1; a < o; a++) c += Ot([[
			e,
			n + (r - n) * a / o,
			i
		], [
			t,
			n + (r - n) * a / o,
			i
		]], !1);
		let l = Math.min(.16, (t - e) * .22);
		return I`
      ${W(e, t, n, r, i, "url(#glass-lit)")}
      ${s ? I`${W(e, e + l, n, r, i, "#b8692a", .5)}${W(t - l, t, n, r, i, "#b8692a", .5)}` : L}
      ${c ? I`<path d=${c} stroke="#5a3d22" stroke-opacity="0.7" stroke-width="0.35" />` : L}`;
	}, t = (e, t, n, r, i) => {
		let a = (t + n) / 2, o = Ot([[
			e - r,
			(a + n) / 2,
			i
		], [
			e + r,
			(a + n) / 2,
			i
		]], !1);
		for (let t of [1 / 3, 2 / 3]) o += Ot([[
			e - r + r * 2 * t,
			a,
			i
		], [
			e - r + r * 2 * t,
			n,
			i
		]], !1);
		return I`
      ${W(e - r, e + r, t, n, i, "url(#glass-lit)")}
      ${W(e - r, e - r + .16, t, n, i, "#b8692a", .5)}
      ${W(e + r - .16, e + r, t, n, i, "#b8692a", .5)}
      <path d=${o} stroke="#5a3d22" stroke-opacity="0.7" stroke-width="0.35" />
      ${W(e - r, e + r, a - .025, a + .025, i, "#5a3d22", .8)}`;
	}, n = Ln.z, r = Bn(n) - .06, i = (H.left + H.right) / 2, a = Vn(En.z), o = Tn;
	return I`<g class="lights">
    ${Pn.map((e) => t(e, Fn.bottom, Fn.top, Fn.half, U.front))}
    ${In.map((e) => t(e, r + Ln.glass[0], r + Ln.glass[1], Ln.window, n))}
    ${[i - .37, i + .37].map((e) => t(e, 3.48, 4.52, .3, H.front))}
    ${[En.x0 + Dn, En.x1 - Dn].map((t) => e(t - Dn + .08, t + Dn - .08, a + .1, En.top - .1, En.z, 2, 2, !0))}
    ${H.doors.flatMap(([e, t]) => [[e + .16, (e + t) / 2 - .1], [(e + t) / 2 + .1, t - .16]]).map(([t, n]) => e(t, n, 1.74, 2.1, H.front, 3, 2))}
    ${e(o.x - o.half + .12, o.x + o.half - .12, 1.68, o.top - .14, Sn.front, 3, 2)}
    ${e(Mn.x - Mn.half + .11, Mn.x + Mn.half - .11, 1.22, Mn.top - .13, U.front, 3, 4)}
    ${Mn.sidelights.map(([t, n]) => e(t + .07, n - .07, 1, Mn.top - .12, U.front, 1, 1))}
    <!-- The lanterns stand just behind the middle columns: only what shows past them is lit. -->
    <mask id="h-past-posts" maskUnits="userSpaceOnUse" x="0" y="0" width=${480} height=${210}>
      <rect width=${480} height=${210} fill="#fff" />
      <path d=${jn.columns.map((e) => Er(e, jn.column + .05, jn.floor, jn.beam)).join("")} fill="#000" />
    </mask>
    <g mask="url(#h-past-posts)">
      ${Nn.map((e) => W(e - .075, e + .075, 1.94, 2.24, U.front - .15, "#fff1c9"))}
    </g>
  </g>`;
}
var kr = {
	windows: Pn.map((e) => [
		e,
		(Fn.bottom + Fn.top) / 2,
		U.front
	]),
	lanterns: Nn.map((e) => [
		e,
		2.1,
		U.front - .15
	]),
	porchFloor: [
		Mn.x,
		jn.floor,
		(jn.front + U.front) / 2
	]
};
// src/scene/land.ts
function Ar(e, t) {
	let n = dn[e], r = pn[t];
	return I`
    <defs>
      ${n.grade ? I`<filter id="grade-land" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=${mn(n.grade)} /></filter>` : L}
      ${Mr("tex-grass", "0.9 0.28", .55, 11, 3)}
      ${Mr("tex-snow", "0.02 0.07", .1, 5, 3)}
      ${Mr("tex-fine", "1.3", .5, 7, 2)}
      ${Mr("tex-stone", "0.7 0.35", .42, 3, 3)}
      ${Mr("tex-roof", "0.05 1.1", .38, 13, 2)}
      <filter id="leafy" filterUnits="userSpaceOnUse" x="-60" y="-80" width="600" height="300" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="3" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d" />
        <feColorMatrix in="n" type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" result="g" />
        <feComposite in="d" in2="g" operator="arithmetic" k1="1.1" k2="0.45" result="t" />
        <feComposite in="t" in2="d" operator="in" />
      </filter>
      <filter id="leafy-far" filterUnits="userSpaceOnUse" x="-60" y="0" width="600" height="140" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="8" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" result="d" />
        <feGaussianBlur in="d" stdDeviation="0.35" />
      </filter>
      <filter id="leafy-near" filterUnits="userSpaceOnUse" x="-60" y="0" width="600" height="140" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="5" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3.6" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6" /></filter>
      <linearGradient id="lawn" gradientUnits="userSpaceOnUse" x1="0" y1="114" x2="0" y2="170">
        <stop offset="0" stop-color=${r.lawn[0]} />
        <stop offset="1" stop-color=${r.lawn[1]} />
      </linearGradient>
      <linearGradient id="road" gradientUnits="userSpaceOnUse" x1="0" y1="178" x2="0" y2="210">
        <stop offset="0" stop-color=${r.road[0]} />
        <stop offset="1" stop-color=${r.road[1]} />
      </linearGradient>
      <linearGradient id="distance" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="122">
        <stop offset="0" stop-color="#c9d6e2" stop-opacity="0" />
        <stop offset="0.75" stop-color="#c9d6e2" stop-opacity="0.32" />
        <stop offset="1" stop-color="#d6e0e8" stop-opacity="0.6" />
      </linearGradient>
      <linearGradient id="roof" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="96">
        <stop offset="0" stop-color="#6e7277" />
        <stop offset="1" stop-color="#474a4f" />
      </linearGradient>
      <linearGradient id="roof-snow" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="96">
        <stop offset="0" stop-color="#e1e8f0" />
        <stop offset="1" stop-color="#f6f8fb" />
      </linearGradient>
      <linearGradient id="eave-shadow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.38" />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="#9db3c6" />
        <stop offset="0.38" stop-color="#5a6c7d" />
        <stop offset="1" stop-color="#262d35" />
      </linearGradient>
      <linearGradient id="glass-lit" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffe4a8" />
        <stop offset="1" stop-color="#f0a248" />
      </linearGradient>
      <linearGradient id="trunk" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#6a625c" />
        <stop offset="0.45" stop-color="#4c4540" />
        <stop offset="1" stop-color="#2f2a27" />
      </linearGradient>
      ${dr()}
      <radialGradient id="ground-shadow">
        <stop offset="0" stop-color="#000" stop-opacity="0.55" />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
    </defs>

    <g filter=${n.grade ? "url(#grade-land)" : L}>
      ${Hr(r, n.sun)}
      ${Vr(t, r, r.snow ? "#d3dbe3" : "#c4d1dc")}
      <rect y="40" width=${480} height="86" fill="url(#distance)" />
      ${Yr(r)}
      ${ni(t, r, n.sun)}
      ${fr()}
      ${Qr(t, r)}
      ${ii(n.lights)}
      ${ai()}
      ${r.snow ? qr() : L}
      ${r.litter ? Jr(r.litter) : L}
    </g>
    ${n.lights ? Zr() : L}
  `;
}
function jr(e) {
	if (!dn[e].lights) return;
	let t = e === "night", [n, r] = Tt(Rt.x, zt, Rt.z), [i, a] = Tt(Lt.x - .6, Nt, Lt.z + .3), [o, s] = Tt(Lt.x, .55, Lt.z), c = Et(Lt.z);
	return I`
    <defs>
      <radialGradient id="warm">
        <stop offset="0" stop-color="#ffcf7d" stop-opacity="0.9" />
        <stop offset="0.35" stop-color="#ffb35c" stop-opacity="0.32" />
        <stop offset="1" stop-color="#ff9c40" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="lamp">
        <stop offset="0" stop-color="#fff0c8" stop-opacity="1" />
        <stop offset="0.12" stop-color="#ffd690" stop-opacity="0.55" />
        <stop offset="0.5" stop-color="#ffb866" stop-opacity="0.14" />
        <stop offset="1" stop-color="#ffa64d" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g opacity=${t ? 1 : .6}>
      ${kr.windows.map(([e, t, n]) => {
		let [r, i] = Tt(e, t, n), [a, o] = Tt(e, .35, n - 1.2), s = Et(n);
		return I`
          <ellipse cx=${V(r)} cy=${V(i)} rx=${V(+s)} ry=${V(s * 1.2)} fill="url(#warm)" opacity="0.5" />
          <ellipse cx=${V(a)} cy=${V(o)} rx=${V(s * .8)} ry="2.6" fill="url(#warm)" opacity="0.3" />`;
	})}
      ${kr.lanterns.map(([e, t, n]) => {
		let [r, i] = Tt(e, t, n);
		return I`<circle cx=${V(r)} cy=${V(i)} r="12" fill="url(#lamp)" opacity="0.75" />`;
	})}
      ${(() => {
		let [e, t] = Tt(...kr.porchFloor);
		return I`<ellipse cx=${V(e)} cy=${V(t)} rx="34" ry="4" fill="url(#warm)" opacity="0.35" />`;
	})()}
      <circle cx=${V(n)} cy=${V(r)} r="46" fill="url(#lamp)" />
      <ellipse cx=${V(i)} cy=${V(a)} rx=${V(c * 3)} ry="15" fill="url(#warm)" opacity="0.75" />
      <ellipse cx=${V(o)} cy=${V(s)} rx=${V(c * 1.3)} ry=${V(c * .9)} fill="url(#warm)" opacity="0.3" />
    </g>
  `;
}
function Mr(e, t, n, r, i) {
	return I`<filter id=${e} filterUnits="userSpaceOnUse" x="-40" y="-40" width="560" height="290" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=${t} numOctaves=${i} seed=${r} />
    <feColorMatrix type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" result="grey" />
    <feComposite in="SourceGraphic" in2="grey" operator="arithmetic" k1=${n * 2} k2=${1 - n} result="textured" />
    <feComposite in="textured" in2="SourceGraphic" operator="in" />
  </filter>`;
}
var Nr = /* @__PURE__ */ new Map();
function Pr(e, t) {
	return Nr.has(e) || Nr.set(e, t()), Nr.get(e);
}
function Fr(e) {
	let t = At(e), n = Array.from({ length: 64 }, t);
	return (e) => {
		let t = Math.floor(e), r = e - t, i = n[(t % 64 + 64) % 64];
		return i + (n[((t + 1) % 64 + 64) % 64] - i) * r * r * (3 - 2 * r);
	};
}
function Ir(e, t, n) {
	let r = [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16)), i = [
		1,
		3,
		5
	].map((e) => parseInt(t.slice(e, e + 2), 16));
	return `#${r.map((e, t) => Math.round(e + (i[t] - e) * n).toString(16).padStart(2, "0")).join("")}`;
}
var Lr = (e, t, n) => `M${V(e - n)} ${V(t)}a${V(n)} ${V(n)} 0 1 0 ${V(n * 2)} 0a${V(n)} ${V(n)} 0 1 0 ${V(-n * 2)} 0`;
function Rr(e, t, n, r, i) {
	let a = n - t, o = [], s = [];
	for (let n = 1; n <= 8; n++) {
		let c = n / 8, l = t + a * (.04 + .86 * c), u = r * (.12 + .88 * c ** .9);
		o.push(`L${V(e - u * (.85 + i() * .3))} ${V(l)}L${V(e - u * .5)} ${V(l - a * .025)}`), s.unshift(`L${V(e + u * .5)} ${V(l - a * .025)}L${V(e + u * (.85 + i() * .3))} ${V(l)}`);
	}
	return `M${V(e)} ${V(t)}${o.join("")}L${V(e - r * .15)} ${V(n)}L${V(e + r * .15)} ${V(n)}${s.join("")}Z`;
}
var zr = [
	{
		z: 170,
		haze: .62
	},
	{
		z: 105,
		haze: .38
	},
	{
		z: 68,
		haze: .14
	}
];
function Br(e) {
	return Pr(`woods-${e}`, () => zr.map((t, n) => {
		let r = At(31 + n * 7), i = Fr(5 + n), a = Dt(t.z), o = Et(t.z), s = Array.from({ length: e }, () => ""), c = "", l = a;
		for (let t = -30; t < 510;) {
			if (r() < .13) {
				let e = (15 + r() * 8) * o;
				c += Rr(t, a - e, a + 1, (1.7 + r() * .6) * o, r), l = Math.min(l, a - e), t += (1 + r()) * o;
				continue;
			}
			let n = (8 + i(t / (o * 7)) * 8 + r() * 2.5) * o, u = (1.9 + r() * 1.5) * o, d = a - n, f = Math.floor(r() * e), p = `M${V(t - u * .9)} ${V(a + 1)}L${V(t - u * .9)} ${V(d + u)}L${V(t + u * .9)} ${V(d + u)}L${V(t + u * .9)} ${V(a + 1)}Z`;
			for (let e = 0; e < 4; e++) {
				let e = -Math.PI / 2 + (r() - .5) * 2.4, n = u * (.45 + r() * .3);
				p += Lr(t + Math.cos(e) * u * .5, d + u + Math.sin(e) * u * .55, n);
			}
			s[f] += p, l = Math.min(l, d), t += u * (.55 + r() * .6);
		}
		return {
			tones: s,
			conifers: c,
			top: l,
			base: a
		};
	}));
}
function Vr(e, t, n) {
	let r = Br(t.woods.length), i = e === "winter";
	return I`
    <linearGradient id="understory" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0.1" />
      <stop offset="0.5" stop-color="#000" stop-opacity="0" />
      <stop offset="1" stop-color="#000" stop-opacity="0.4" />
    </linearGradient>
    ${r.map((e, a) => {
		let o = zr[a].haze;
		return I`<g filter=${a === r.length - 1 ? "url(#leafy-near)" : "url(#leafy-far)"} opacity=${i && a < 2 ? .9 : 1}>
        ${e.tones.map((e, r) => I`<path d=${e} fill=${Ir(t.woods[r], n, o)} />`)}
        <path d=${e.conifers} fill=${Ir(t.conifer, n, o * .85)} />
        <rect x="-30" y=${V(e.top)} width="540" height=${V(e.base - e.top + 1)} fill="url(#understory)" clip-path=${`url(#row-${a})`} />
        <clipPath id=${`row-${a}`}>${e.tones.map((e) => I`<path d=${e} />`)}<path d=${e.conifers} /></clipPath>
      </g>`;
	})}
  `;
}
function Hr(e, t) {
	let n = e.snow, r = Dt(12), [i, a] = Tt(Vt.x + 2.6, 0, Vt.z + .6);
	return I`
    <rect y="100" width=${480} height="80" fill="url(#lawn)" filter=${n ? "url(#tex-snow)" : "url(#tex-grass)"} />
    ${t > 0 && !n ? I`<ellipse cx=${V(i)} cy=${V(a)} rx="64" ry="8" fill="url(#ground-shadow)" opacity=${.55 * t} />` : L}

    ${Gr(n)}
    ${Kr(n)}

    <path d=${kt(-60, 60, jt, Mt, .05)} fill=${e.verge} filter=${n ? "url(#tex-snow)" : "url(#tex-grass)"} />
    <path d=${kt(-60, 60, 12.15, jt, Nt)} fill=${n ? "#a9aaa7" : "#bab6ad"} filter="url(#tex-stone)" />
    <path d=${Ur()} stroke="#000" stroke-opacity="0.18" stroke-width="0.45" fill="none" />
    ${n ? I`<path d=${kt(-60, 60, jt - .18, jt, Nt + .02)} fill="#eef2f5" />` : L}
    <path d=${kt(-60, 60, 12, 12.15, Nt)} fill="#a7a6a0" />
    <path d=${Ot([
		[
			-60,
			Nt,
			12
		],
		[
			60,
			Nt,
			12
		],
		[
			60,
			0,
			12
		],
		[
			-60,
			0,
			12
		]
	])} fill="#77766f" />
    <rect y=${V(r)} width=${480} height=${V(212 - r)} fill="url(#road)" filter="url(#tex-fine)" />
    <rect y=${V(r)} width=${480} height="1.6" fill="#000" opacity="0.22" />
    ${n ? I`<path d=${Wr()} stroke="#fff" stroke-opacity="0.13" stroke-width="1.2" fill="none" />` : L}
    <ellipse cx="318" cy="199" rx="13" ry="2.4" fill="#2e3033" opacity="0.7" />
    <ellipse cx="318" cy="198.6" rx="12" ry="2" fill="none" stroke="#6c6f73" stroke-opacity="0.5" stroke-width="0.4" />
  `;
}
function Ur() {
	let e = "";
	for (let t = -12; t <= 18; t += 1.5) e += Ot([[
		t,
		Nt,
		12.15
	], [
		t,
		Nt,
		jt
	]], !1);
	return e;
}
function Wr() {
	let e = At(4), t = "";
	for (let n = 0; n < 16; n++) {
		let n = 181 + e() * 26, r = e() * 480;
		t += `M${V(r)} ${V(n)}h${V(20 + e() * 60)}`;
	}
	return t;
}
function Gr(e) {
	let { left: t, right: n, garageLeft: r, garageRight: i, garageZ: a } = Pt, o = .02, s = [
		[
			t,
			o,
			jt
		],
		[
			n,
			o,
			jt
		],
		[
			i,
			o,
			a
		],
		[
			r,
			o,
			a
		],
		[
			r,
			o,
			20.8
		],
		[
			t - .7,
			o,
			16.5
		]
	], c = Ot(It.map(([e, t]) => [
		e,
		o,
		t
	])), l = "";
	for (let e = jt + .1; e < a - .3; e += .23) {
		let t = n + (i - n) * (e - jt) / (a - jt) + .08;
		l += Ot([
			[
				t - .07,
				.04,
				e
			],
			[
				t + .07,
				.04,
				e
			],
			[
				t + .07,
				.04,
				e + .2
			],
			[
				t - .07,
				.04,
				e + .2
			]
		]);
	}
	return I`
    <path d=${Ot(s) + c} fill=${e ? "#9d9a93" : "#aaa395"} filter="url(#tex-fine)" />
    ${e ? I`<path d=${Ot(s) + c} fill="#e7ecf1" opacity="0.45" filter="url(#tex-snow)" />` : L}
    <path d=${kt(H.left, H.right, a - .32, a, .03)} fill="#8d8a84" filter="url(#tex-stone)" />
    <path d=${kt(Sn.left, Sn.right, a - .32, Sn.front, .03)} fill="#8d8a84" filter="url(#tex-stone)" />
    <path d=${l} fill="#8f8d87" stroke="#000" stroke-opacity="0.2" stroke-width="0.25" />
    ${e ? I`
        <path d=${Ot([
		[
			t - 1.2,
			.05,
			jt + .5
		],
		[
			t - .2,
			.05,
			jt + .5
		],
		[
			t - .65,
			.05,
			17.9
		],
		[
			t - 1.55,
			.05,
			17.9
		]
	])} fill="#eef2f5" filter="url(#tex-snow)" />
        <path d=${Ot([
		[
			n + .15,
			.05,
			jt + .5
		],
		[
			n + .95,
			.05,
			jt + .5
		],
		[
			i + .9,
			.05,
			21.4
		],
		[
			i + .15,
			.05,
			21.4
		]
	])} fill="#eef2f5" filter="url(#tex-snow)" />` : L}
  `;
}
function Kr(e) {
	if (e) return L;
	let t = At(62), n = Kn.map(([e, n, r]) => {
		let i = [];
		for (let a = 0; a < 7; a++) {
			let o = a / 7 * Math.PI * 2 + t() * .3, s = r * (.4 + t() * .14);
			i.push([
				e + Math.cos(o) * s * 1.15,
				.035,
				n + Math.sin(o) * s * .85
			]);
		}
		return Ot(i);
	}).join("");
	return I`<path d=${n} fill="#a19d95" filter="url(#tex-stone)" /><path d=${n} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.3" />`;
}
function qr() {
	let e = At(17), t = (t, n) => {
		let r = [];
		for (let i = t; i <= n; i += .35) r.push([
			i,
			.32 + e() * .28 + Math.sin(i * 1.7) * .06,
			12.05
		]);
		let i = r.map(([e, t, n], r) => {
			let [i, a] = Tt(e, t, n);
			return `${r ? "L" : "M"}${V(i)} ${V(a)}`;
		}), [a, o] = Tt(n + .2, 0, 12), [s, c] = Tt(t - .2, 0, 12);
		return `${i.join("")}L${V(a)} ${V(o)}L${V(s)} ${V(c)}Z`;
	};
	return I`
    <linearGradient id="bank" gradientUnits="userSpaceOnUse" x1="0" y1="160" x2="0" y2="180">
      <stop offset="0" stop-color="#f2f5f8" />
      <stop offset="0.6" stop-color="#d9dde2" />
      <stop offset="1" stop-color="#a3a6a8" />
    </linearGradient>
    <g fill="url(#bank)" filter="url(#tex-snow)">
      <path d=${t(-16, Pt.left - .6)} />
      <path d=${t(.65, 18)} />
    </g>
  `;
}
function Jr(e) {
	let t = At(31), n = e.map(() => "");
	for (let r = 0; r < 240; r++) {
		let i = t() < .5, a = i ? Vt.x + (t() - .25) * 8 : -14 + t() * 32, o = i ? Mt + t() * 6 : r % 5 == 0 ? 11.9 - t() * .5 : Mt + t() * 5.5;
		if (a > Pt.garageLeft - .7 && a < Pt.right + .2 && o > 12 || a > -13.1 && a < Pt.garageLeft && o > 18.3 || o > Gn - .4 || a < H.left && o > Yn.rows[0].z - .6) continue;
		let [s, c] = Tt(a, .03, o), l = Et(o) * .06;
		n[r % e.length] += `M${V(s - l)} ${V(c)}a${V(l)} ${V(l * .5)} 0 1 0 ${V(l * 2)} 0a${V(l)} ${V(l * .5)} 0 1 0 -${V(l * 2)} 0`;
	}
	return I`${n.map((t, n) => I`<path d=${t} fill=${e[n]} opacity="0.9" />`)}`;
}
function Yr(e) {
	let t = H.left - .1, n = At(19), r = [];
	for (let e = -24; e <= t; e += .6) r.push([
		e,
		Xn(e, 23.6),
		23.6
	]);
	let i = Ot([
		...r,
		[
			t,
			Yn.step.y,
			Yn.step.z1
		],
		[
			-24,
			Yn.step.y,
			Yn.step.z1
		]
	]), a = [];
	for (let e = t; e >= -24; e -= 1.2) a.push([
		e,
		Xn(e, 45),
		45
	]);
	let o = Ot([...r, ...a]), s = e.snow ? "#e9eef3" : "#5d5238", c = Yn.rows.map(({ z: r, y: i, height: a }, o) => {
		let s = [], c = -24 - o % 2 * .4;
		for (; c < t - .2;) {
			let o = n() < .18 ? 1.35 : 1, l = (.65 + n() * .95) * o, u = a * (.42 + n() * .24) * o, d = Math.min(c + l / 2, t - l * .42);
			s.push(Xr(d, i + u * .86, r + (n() - .5) * .3, l * .55, u, n, e.snow)), c += l * (.8 + n() * .12);
		}
		return s;
	});
	return I`<g class="bank">
    <path d=${o} fill=${e.snow ? "#dfe5ec" : "#4f4632"} filter=${e.snow ? "url(#tex-snow)" : "url(#tex-grass)"} />
    <path d=${i} fill=${s} filter=${e.snow ? "url(#tex-snow)" : "url(#tex-grass)"} />
    ${c[2]}
    ${c[1]}
    <path d=${kt(-24, t, Yn.step.z0, Yn.step.z1, Yn.step.y)} fill=${s} filter=${e.snow ? "url(#tex-snow)" : "url(#tex-grass)"} />
    ${c[0]}
  </g>`;
}
function Xr(e, t, n, r, i, a, o) {
	let [s, c] = Tt(e, t, n), l = Et(n), u = [], d = a() * 6.28;
	for (let e = 0; e < 16; e++) {
		let t = e / 16 * Math.PI * 2, n = Math.cos(t), a = Math.sin(t), o = 1 / (Math.abs(n) ** 4 + Math.abs(a) ** 4) ** .25, f = 1 + .09 * Math.sin(t * 3 + d) + .05 * Math.sin(t * 5 + d * 2), p = s + n * r * l * o * f, m = c - Math.max(a * o * f, -.5) * i * l;
		u.push(`${e ? "L" : "M"}${V(p)} ${V(m)}`);
	}
	let f = `${u.join("")}Z`;
	return I`
    <path d=${f} fill=${[
		"#7c7a74",
		"#6a6964",
		"#8a857b"
	][Math.floor(a() * 3)]} filter="url(#tex-stone)" />
    <ellipse cx=${V(s - r * l * .12)} cy=${V(c - i * l * .62)} rx=${V(r * l * .72)} ry=${V(i * l * (o ? .34 : .3))} fill=${o ? "#f2f5f8" : "#fff"} opacity=${o ? .9 : .1} />
    <path d=${f} fill="url(#h-base)" />`;
}
function Zr() {
	let [e, t] = Tt(Rt.x, Rt.post, Rt.z), n = Et(Rt.z);
	return I`<g class="lights">
    ${Or()}
    <path d=${ri(e, t, n)} fill="#fff4d6" />
  </g>`;
}
function Qr(e, t) {
	let n = At(e === "winter" ? 5 : 6), r = Wn, i = Gn, a = Et(i);
	return I`<g filter="url(#leafy)">
    ${r.map(([e, r, o]) => {
		let [s, c] = Tt(e, 0, i), l = r * a, u = r * a * (o ? 1.35 : 1.1), [d, f] = o && t.accent ? t.accent : t.shrub, p = Array.from({ length: 5 }, () => [
			s + (n() - .5) * l * 1.1,
			c - u * (.35 + n() * .5),
			l * (.45 + n() * .3)
		]);
		return I`
        <ellipse cx=${V(s)} cy=${V(c - u * .45)} rx=${V(l)} ry=${V(u * .62)} fill=${d} />
        ${p.map(([e, t, n]) => I`<circle cx=${V(e - n * .2)} cy=${V(t - n * .25)} r=${V(n * .7)} fill=${f} opacity="0.75" />`)}
        ${t.snow ? I`<path d=${`M${V(s - l * .85)} ${V(c - u * .75)}Q${V(s)} ${V(c - u * 1.32)} ${V(s + l * .85)} ${V(c - u * .75)}Q${V(s)} ${V(c - u * .92)} ${V(s - l * .85)} ${V(c - u * .75)}Z`} fill="#f3f6f9" />` : L}
        <ellipse cx=${V(s)} cy=${V(c)} rx=${V(l * 1.1)} ry="1.2" fill="#000" opacity="0.25" />`;
	})}
  </g>`;
}
function $r(e, t, n) {
	return Pr(`branches-${V(e)}-${V(t)}`, () => {
		let r = At(12), i = [
			2.2,
			1.7,
			1.3,
			.98,
			.74,
			.55,
			.4
		], a = i.map(() => ""), o = (e, t, s, c) => {
			let l = i[c] * n * (.8 + r() * .4), u = (r() - .5) * .45, d = e + Math.cos(s) * l, f = t + Math.sin(s) * l, p = e + Math.cos(s + u) * l * .55, m = t + Math.sin(s + u) * l * .55;
			if (a[c] += `M${V(e)} ${V(t)}Q${V(p)} ${V(m)} ${V(d)} ${V(f)}`, c === i.length - 1) return;
			let h = r() < .6 ? 2 : 3;
			for (let e = 0; e < h; e++) {
				let t = s + ((e - (h - 1) / 2) * (.5 + r() * .3) + (r() - .5) * .25) + (-Math.PI / 2 - s) * .18;
				o(d, f, t, c + 1);
			}
		};
		for (let n of [
			-.62,
			.04,
			.58
		]) o(e, t, -Math.PI / 2 + n + (r() - .5) * .15, 0);
		return a;
	});
}
var ei = [
	.24,
	.15,
	.095,
	.062,
	.04,
	.026,
	.017
];
function ti(e, t, n, r, i, a, o) {
	return Pr(`canopy-${o}-${a}`, () => {
		let s = At(o), c = [
			-.5,
			-.72,
			.48
		], l = [];
		for (let o = 0; o < a; o++) {
			let a = s() * Math.PI * 2, o = Math.sqrt(s()), u = 1 + .16 * Math.sin(3 * a + 1.3) + .09 * Math.sin(7 * a + .4), d = Math.cos(a) * o * u, f = Math.sin(a) * o * u, p = Math.sqrt(Math.max(0, 1 - d * d - f * f)), m = Math.max(0, d * c[0] + f * c[1] + p * c[2]) + (s() - .5) * .45;
			l.push({
				x: e + d * n,
				y: t + f * r,
				r: (.42 + s() * .42) * i,
				tone: Math.max(0, Math.min(3, Math.floor(m * 3.2)))
			});
		}
		return l;
	});
}
function ni(e, t, n) {
	let [r, i] = Tt(Vt.x, Xn(Vt.x, Vt.z), Vt.z), a = Et(Vt.z), o = i - 3 * a, s = `M${V(r - .3 * a)} ${V(i + .5)}C${V(r - .24 * a)} ${V(i - 1.2 * a)} ${V(r - .2 * a)} ${V(o + .8 * a)} ${V(r - .17 * a)} ${V(o)}L${V(r + .17 * a)} ${V(o)}C${V(r + .2 * a)} ${V(o + .8 * a)} ${V(r + .26 * a)} ${V(i - 1.2 * a)} ${V(r + .32 * a)} ${V(i + .5)}Z`, c = $r(r, o + 1, a), l = I`<ellipse cx=${V(r + 2)} cy=${V(i)} rx=${V(.7 * a)} ry="1.4" fill="#000" opacity="0.32" />`;
	if (!t.canopy) return I`<g class="maple">
      ${n > 0 ? I`<ellipse cx=${V(r + 2.5 * a)} cy=${V(i + 1)} rx=${V(4 * a)} ry="4" fill="url(#ground-shadow)" opacity=${.18 * n} />` : L}
      ${l}
      <ellipse cx=${V(r)} cy=${V(o - 3.6 * a)} rx=${V(4.2 * a)} ry=${V(3.4 * a)} fill="#5b514e" opacity="0.14" filter="url(#soft)" />
      ${c.map((e, t) => I`<path d=${e} fill="none" stroke="#3b3431" stroke-width=${V(ei[t] * a)} stroke-linecap="round" opacity=${t > 4 ? .7 : 1} />`)}
      ${c.slice(1, 4).map((e, t) => I`<path d=${e} fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width=${V(ei[t + 1] * a * .35)} stroke-linecap="round" transform=${`translate(0 ${V(-ei[t + 1] * a * .32)})`} />`)}
      <path d=${s} fill="url(#trunk)" />
    </g>`;
	let [u, d, f] = t.canopy, p = [
		Ir(u, "#000000", .35),
		u,
		d,
		f
	], m = e === "spring", h = ti(r + .2 * a, o - 3.9 * a, 4.4 * a, 3.6 * a, a, m ? 130 : 175, 3), g = p.map((e, t) => h.filter((e) => e.tone === t).map((e) => Lr(e.x, e.y, e.r)).join(""));
	return I`<g class="maple">
    ${n > 0 ? I`<ellipse cx=${V(r + 2.8 * a)} cy=${V(i + 1.2)} rx=${V(4.6 * a)} ry="5" fill="url(#ground-shadow)" opacity=${.42 * n} />` : L}
    ${l}
    ${c.slice(0, 3).map((e, t) => I`<path d=${e} fill="none" stroke="#3a332f" stroke-width=${V(ei[t] * a)} stroke-linecap="round" />`)}
    <path d=${s} fill="url(#trunk)" />
    <g filter="url(#leafy)">
      ${g.map((e, t) => I`<path d=${e} fill=${p[t]} />`)}
    </g>
  </g>`;
}
function ri(e, t, n) {
	let [r, i] = [t - .2 * n, t - .52 * n];
	return `M${V(e - .125 * n)} ${V(r)}L${V(e + .125 * n)} ${V(r)}L${V(e + .155 * n)} ${V(i)}L${V(e - .155 * n)} ${V(i)}Z`;
}
function ii(e) {
	let [t, n] = Tt(Rt.x, Nt, Rt.z), r = Et(Rt.z), [, i] = Tt(Rt.x, Rt.post, Rt.z), a = At(911), o = .1, s = Rt.z - o, c = Rt.z + o, l = Array.from({ length: 13 }, (e, t) => Rt.post - (Rt.post - Nt) * t / 12), u = () => (a() - .5) * .024, d = (e, t, n) => l.map((r) => [
		e + (r === Rt.post ? 0 : u() * n),
		r,
		t
	]), f = d(Rt.x - o, s, 1), p = d(Rt.x + o, s, 1), m = d(Rt.x + o, c, .6), h = Ot([...p, ...f.reverse()]), g = Ot([...p, ...m.reverse()]), _ = (e) => V(i - e * r), v = (e) => e * r, y = (e, n, r, i) => `M${V(t - v(r))} ${_(e)}L${V(t + v(r))} ${_(e)}L${V(t + v(i))} ${_(n)}L${V(t - v(i))} ${_(n)}Z`, b = "#1b1d1f";
	return I`<g class="lamp">
    <ellipse cx=${V(t + 2)} cy=${V(n)} rx=${V(.26 * r)} ry="1.1" fill="#000" opacity="0.3" />
    <path d=${g} fill="#62625d" filter="url(#tex-stone)" />
    <path d=${h} fill="#8a8a84" filter="url(#tex-stone)" />
    <path d=${y(0, .12, .075, .055)} fill=${b} />
    <path d=${y(.12, .2, .05, .13)} fill=${b} />
    <path d=${ri(t, i, r)} fill=${e ? "#fff4d6" : "#9aa6ae"} opacity=${e ? 1 : .85} />
    ${e ? L : I`${[-.055, .055].map((e) => I`<rect x=${V(t + v(e) - v(.014))} y=${_(.31)} width=${V(v(.028))} height=${V(v(.11))} fill="#ecebe5" />`)}`}
    <path d=${`M${V(t - v(.125))} ${_(.2)}L${V(t - v(.155))} ${_(.52)}M${V(t + v(.125))} ${_(.2)}L${V(t + v(.155))} ${_(.52)}M${V(t)} ${_(.2)}V${_(.52)}`} stroke=${b} stroke-width="0.45" />
    <path d=${y(.52, .55, .165, .17)} fill=${b} />
    <path d=${y(.55, .69, .18, .04)} fill=${b} />
    <circle cx=${V(t)} cy=${_(.71)} r=${V(v(.03))} fill=${b} />
    <path d=${`M${V(t - v(.012))} ${_(.73)}L${V(t)} ${_(Rt.height - Rt.post)}L${V(t + v(.012))} ${_(.73)}Z`} fill=${b} />
  </g>`;
}
function ai() {
	let { x: e, z: t } = Bt, [n, r] = Tt(e, Nt, t), i = Et(t), [, a] = Tt(e, 1.05, t), o = Ot([
		[
			e - .1,
			1.06,
			t - .22
		],
		[
			e - .1,
			1.06,
			t + .32
		],
		[
			e - .1,
			1.3,
			t + .32
		],
		[
			e - .1,
			1.3,
			t - .22
		]
	]), [s, c] = Tt(e - .1, 1.06, t - .22), [l] = Tt(e + .1, 1.06, t - .22), u = (l - s) / 2;
	return I`<g class="mailbox">
    <ellipse cx=${V(n + 2)} cy=${V(r)} rx=${V(.2 * i)} ry="0.9" fill="#000" opacity="0.3" />
    <rect x=${V(n - .045 * i)} y=${V(a)} width=${V(.09 * i)} height=${V(r - a)} fill="#e9e7e1" />
    <rect x=${V(n + .01 * i)} y=${V(a)} width=${V(.035 * i)} height=${V(r - a)} fill="#000" opacity="0.12" />
    <path d=${o} fill="#24282b" />
    <path d=${`M${V(s)} ${V(c)}V${V(c - .14 * i)}A${V(u)} ${V(u)} 0 0 1 ${V(l)} ${V(c - .14 * i)}V${V(c)}Z`} fill="#2f3438" />
    <path d=${`M${V(s + .4)} ${V(c - .12 * i)}A${V(u - .4)} ${V(u - .4)} 0 0 1 ${V(l - .4)} ${V(c - .12 * i)}`} fill="none" stroke="#fff" stroke-opacity="0.15" stroke-width="0.4" />
    ${(() => {
		let [n, r] = Tt(e - .11, 1.12, t + .12);
		return I`<rect x=${V(n - .4)} y=${V(r - .06 * i)} width="0.8" height=${V(.1 * i)} fill="#b3261e" />`;
	})()}
  </g>`;
}
// src/weather.ts
var oi = {
	"clear-night": {
		clouds: .05,
		rain: 0,
		snow: 0,
		fog: 0,
		lightning: !1
	},
	sunny: {
		clouds: .08,
		rain: 0,
		snow: 0,
		fog: 0,
		lightning: !1
	},
	partlycloudy: {
		clouds: .45,
		rain: 0,
		snow: 0,
		fog: 0,
		lightning: !1
	},
	cloudy: {
		clouds: .92,
		rain: 0,
		snow: 0,
		fog: 0,
		lightning: !1
	},
	fog: {
		clouds: .85,
		rain: 0,
		snow: 0,
		fog: 1,
		lightning: !1
	},
	rainy: {
		clouds: .95,
		rain: .55,
		snow: 0,
		fog: .15,
		lightning: !1
	},
	pouring: {
		clouds: 1,
		rain: 1,
		snow: 0,
		fog: .3,
		lightning: !1
	},
	hail: {
		clouds: .95,
		rain: .75,
		snow: 0,
		fog: .1,
		lightning: !1
	},
	lightning: {
		clouds: .9,
		rain: 0,
		snow: 0,
		fog: 0,
		lightning: !0
	},
	"lightning-rainy": {
		clouds: 1,
		rain: .85,
		snow: 0,
		fog: .2,
		lightning: !0
	},
	snowy: {
		clouds: .95,
		rain: 0,
		snow: .65,
		fog: .2,
		lightning: !1
	},
	"snowy-rainy": {
		clouds: .95,
		rain: .35,
		snow: .35,
		fog: .2,
		lightning: !1
	},
	windy: {
		clouds: .3,
		rain: 0,
		snow: 0,
		fog: 0,
		lightning: !1,
		wind: 11
	},
	"windy-variant": {
		clouds: .65,
		rain: 0,
		snow: 0,
		fog: 0,
		lightning: !1,
		wind: 11
	},
	exceptional: {
		clouds: .7,
		rain: 0,
		snow: 0,
		fog: 0,
		lightning: !1
	}
}, si = {
	"m/s": 1,
	"km/h": 1 / 3.6,
	mph: .44704,
	kn: .514444,
	"ft/s": .3048,
	Beaufort: 0
};
function ci(e, t) {
	if (!e || t === "none") return;
	if (t) return e.states[t];
	let n = Object.keys(e.states).filter((e) => e.startsWith("weather.")).sort()[0];
	return n ? e.states[n] : void 0;
}
function li(e) {
	let t = e && oi[e.state];
	if (!e || !t) return;
	let n = e.attributes, r = Number(n.cloud_coverage), i = Number.isFinite(r) ? Math.max(Math.min(1, Math.max(0, r / 100)), t.rain || t.snow ? .85 : 0) : t.clouds, a = String(n.wind_speed_unit ?? "km/h"), o = Number(n.wind_speed), s = Number.isFinite(o) ? a === "Beaufort" ? fi(o) : o * (si[a] ?? 1 / 3.6) : 0, c = Number(n.wind_bearing);
	return {
		condition: e.state,
		clouds: i,
		rain: t.rain,
		snow: t.snow,
		fog: t.fog,
		lightning: t.lightning,
		wind: Math.max(s, t.wind ?? 0),
		windFrom: Number.isFinite(c) ? c : mi(String(n.wind_bearing ?? ""))
	};
}
function ui(e) {
	return e ? Math.min(.95, Math.max(0, .32 + e.rain * .38 + (e.lightning ? .25 : 0) - e.snow * .12 - e.fog * .1)) : .32;
}
function di(e) {
	return e ? [
		e.condition,
		Math.round(e.clouds * 10),
		Math.round(e.wind / 2),
		Math.round(e.windFrom / 30)
	].join(":") : "";
}
function fi(e) {
	return .836 * Math.max(0, e) ** 1.5;
}
var pi = [
	"N",
	"NNE",
	"NE",
	"ENE",
	"E",
	"ESE",
	"SE",
	"SSE",
	"S",
	"SSW",
	"SW",
	"WSW",
	"W",
	"WNW",
	"NW",
	"NNW"
];
function mi(e) {
	let t = pi.indexOf(e.toUpperCase());
	return t < 0 ? 270 : t * 22.5;
}
// src/scene/sky.ts
var hi = {
	day: "#a9b0b6",
	dawn: "#8d8a93",
	dusk: "#6e6872",
	night: "#14161c"
}, gi = {
	day: "#6c747c",
	dawn: "#5a5861",
	dusk: "#47434d",
	night: "#0b0c11"
};
function _i(e) {
	return e ? Math.min(1, Math.max(0, (ui(e) - .32) / .6)) : 0;
}
function vi(e) {
	if (!e) return 0;
	let t = Math.min(1, Math.max(0, (e.clouds - .5) / .45));
	return t * t * (3 - 2 * t);
}
function yi(e, t, n) {
	let r = [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16)), i = [
		1,
		3,
		5
	].map((e) => parseInt(t.slice(e, e + 2), 16));
	return `#${r.map((e, t) => Math.round(e + (i[t] - e) * n).toString(16).padStart(2, "0")).join("")}`;
}
function bi(e, t, n) {
	let r = vi(n), i = yi(hi[e], gi[e], _i(n));
	return I`
    <defs>
      <linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="122">
        ${(e === "day" && t === "winter" ? fn : dn[e].stops).map(([e, t]) => [e, yi(t, i, r * .92)]).map(([e, t]) => I`<stop offset=${e} stop-color=${t} />`)}
      </linearGradient>
      <radialGradient id="sun-glow">
        <stop offset="0" stop-color="#fffaf0" stop-opacity="0.85" />
        <stop offset="0.25" stop-color="#fff4dc" stop-opacity="0.35" />
        <stop offset="1" stop-color="#fff4dc" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="horizon-glow">
        <stop offset="0" stop-color=${e === "dawn" ? "#ffe1b8" : "#ffc184"} stop-opacity="0.9" />
        <stop offset="0.4" stop-color=${e === "dawn" ? "#f6b9a0" : "#f39a6a"} stop-opacity="0.35" />
        <stop offset="1" stop-color="#f39a6a" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="moon-glow">
        <stop offset="0" stop-color="#dfe6ff" stop-opacity="0.32" />
        <stop offset="0.3" stop-color="#aebbe0" stop-opacity="0.1" />
        <stop offset="1" stop-color="#aebbe0" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="moon-face" cx="0.42" cy="0.4" r="0.65">
        <stop offset="0" stop-color="#fbf8ee" />
        <stop offset="1" stop-color="#d9d5c6" />
      </radialGradient>
      <radialGradient id="city-glow" cx="0.5" cy="1" r="0.8">
        <stop offset="0" stop-color="#6b5a52" stop-opacity="0.55" />
        <stop offset="1" stop-color="#6b5a52" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width=${480} height="130" fill="url(#sky)" />
    ${e === "day" && r < .6 ? I`<circle cx="18" cy="-30" r="210" fill="url(#sun-glow)" opacity=${V(1 - r)} />` : L}
    ${e === "dawn" ? I`<ellipse cx="60" cy="116" rx="300" ry="78" fill="url(#horizon-glow)" opacity=${V(1 - r * .7)} />` : L}
    ${e === "dusk" ? I`<ellipse cx="120" cy="118" rx="320" ry="86" fill="url(#horizon-glow)" opacity=${V(1 - r * .7)} />` : L}
    ${e === "night" && r < .7 ? Si() : L}
  `;
}
var xi = (() => {
	let e = At(42);
	return Array.from({ length: 110 }, () => {
		let t = e() ** 1.4 * 100;
		return {
			x: e() * 480,
			y: t,
			size: .18 + e() ** 3 * .75,
			alpha: (.35 + e() * .65) * (1 - t / 140),
			twinkle: e() < .18
		};
	});
})();
function Si() {
	let e = xi.filter((e) => !e.twinkle), t = xi.filter((e) => e.twinkle);
	return I`
    <rect y="60" width=${480} height="70" fill="url(#city-glow)" />
    <path d=${e.map((e) => `M${V(e.x)} ${V(e.y)}m-${V(e.size)} 0a${V(e.size)} ${V(e.size)} 0 1 0 ${V(e.size * 2)} 0a${V(e.size)} ${V(e.size)} 0 1 0 -${V(e.size * 2)} 0`).join("")} fill="#fff" opacity="0.8" />
    ${t.map((e, t) => I`<circle class="star" cx=${V(e.x)} cy=${V(e.y)} r=${V(e.size)} fill="#fff" opacity=${V(e.alpha)} style=${`animation-delay: -${t * .83 % 5}s`} />`)}
    <circle cx="214" cy="30" r="46" fill="url(#moon-glow)" />
    <mask id="moon-lit">
      <rect x="190" y="6" width="50" height="50" fill="#000" />
      <circle cx="214" cy="30" r="7.2" fill="#fff" />
      <circle cx="218.6" cy="27.6" r="6.9" fill="#000" filter="url(#moon-edge)" />
    </mask>
    <filter id="moon-edge" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.5" /></filter>
    <circle cx="214" cy="30" r="7.2" fill="#2b3550" opacity="0.55" />
    <g mask="url(#moon-lit)">
      <circle cx="214" cy="30" r="7.2" fill="url(#moon-face)" />
      <circle cx="211" cy="28" r="1.6" fill="#b9b4a4" opacity="0.35" />
      <circle cx="209.8" cy="32.6" r="1.1" fill="#b9b4a4" opacity="0.3" />
    </g>
  `;
}
var Ci = {
	day: {
		cover: .47,
		shade: [
			.66,
			.7,
			.78
		],
		light: [
			1,
			1,
			1
		],
		opacity: .95
	},
	dawn: {
		cover: .44,
		shade: [
			.47,
			.44,
			.6
		],
		light: [
			1,
			.86,
			.8
		],
		opacity: .85
	},
	dusk: {
		cover: .45,
		shade: [
			.32,
			.27,
			.42
		],
		light: [
			1,
			.72,
			.56
		],
		opacity: .85
	},
	night: {
		cover: .4,
		shade: [
			.07,
			.08,
			.13
		],
		light: [
			.2,
			.22,
			.3
		],
		opacity: .6
	}
};
function wi(e, t, n) {
	let r = Ci[e], i = n ? .62 - n.clouds * .42 : r.cover + (t === "winter" ? .03 : t === "summer" ? -.04 : 0), a = _i(n), [o, s, c] = r.shade.map((e) => e * (1 - a * .5)), [l, u, d] = r.light.map((e) => e * (1 - a * .35));
	return I`
    <defs>
      <linearGradient id="cloud-band" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="112">
        <stop offset="0" stop-color="#fff" stop-opacity="0.5" />
        <stop offset="0.3" stop-color="#fff" stop-opacity="1" />
        <stop offset="0.7" stop-color="#fff" stop-opacity="0.55" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <filter id="clouds" filterUnits="userSpaceOnUse" x="-60" y="0" width="600" height="116" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.0075 0.024" numOctaves="5" seed="9" result="noise" />
        <feColorMatrix in="noise" type="matrix" values=${`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  4.2 0 0 0 ${-4.2 * i}`} result="mass" />
        <feComposite in="mass" in2="SourceGraphic" operator="arithmetic" k1="1" result="cloud" />
        <feGaussianBlur in="cloud" stdDeviation="1.6" result="height" />
        <feDiffuseLighting in="height" surfaceScale="7" diffuseConstant="1" lighting-color="#fff" result="lit">
          <feDistantLight azimuth="255" elevation="38" />
        </feDiffuseLighting>
        <feComponentTransfer in="lit" result="tinted">
          <feFuncR type="linear" slope=${l - o} intercept=${o} />
          <feFuncG type="linear" slope=${u - s} intercept=${s} />
          <feFuncB type="linear" slope=${d - c} intercept=${c} />
        </feComponentTransfer>
        <feComposite in="tinted" in2="cloud" operator="in" />
      </filter>
    </defs>
    <rect x="-60" width="600" height="116" fill="url(#cloud-band)" filter="url(#clouds)" opacity=${r.opacity} />
    ${n ? Ti(e, n) : L}
    ${n?.lightning ? Di() : L}
  `;
}
function Ti(e, t) {
	let n = Math.min(1, t.rain + t.snow * .4);
	if (n <= 0) return L;
	let [r, i, a] = [
		1,
		3,
		5
	].map((t) => parseInt(yi(gi[e], "#000000", .18).slice(t, t + 2), 16) / 255), o = Math.max(-12, Math.min(12, -t.wind * .9));
	return I`
    <defs>
      <linearGradient id="shaft-fade" gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="118">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.3" stop-color="#fff" stop-opacity="1" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.5" />
      </linearGradient>
      <filter id="shafts" filterUnits="userSpaceOnUse" x="-60" y="10" width="600" height="108" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.016 0" numOctaves="2" seed="4" result="columns" />
        <feColorMatrix in="columns" type="matrix" values=${`0 0 0 0 ${r}  0 0 0 0 ${i}  0 0 0 0 ${a}  7 0 0 0 -3.6`} result="rain" />
        <feTurbulence type="fractalNoise" baseFrequency="0.8 0.02" numOctaves="1" seed="6" result="noise" />
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.9 0 0 0 0.2" result="streaks" />
        <feComposite in="rain" in2="streaks" operator="arithmetic" k1="1" result="streaked" />
        <feComposite in="streaked" in2="SourceGraphic" operator="in" />
      </filter>
    </defs>
    <g transform=${`skewX(${V(o)})`} opacity=${V(n * .75)}>
      <rect x="-60" y="10" width="600" height="108" fill="url(#shaft-fade)" filter="url(#shafts)" />
    </g>
  `;
}
var Ei = (() => {
	let e = At(19), t = "M332 4", n = "", [r, i] = [332, 4];
	for (let a = 0; a < 14; a++) if (r += (e() - .5) * 9, i += 4 + e() * 2.5, t += `L${V(r)} ${V(i)}`, a === 5) {
		let [t, a] = [r, i];
		n = `M${V(t)} ${V(a)}`;
		for (let r = 0; r < 5; r++) t += 2 + e() * 4, a += 3 + e() * 2, n += `L${V(t)} ${V(a)}`;
	}
	return t + n;
})();
function Di() {
	return I`<g class="bolt" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <path d=${Ei} stroke="#dfe6ff" stroke-opacity="0.35" stroke-width="3.2" />
    <path d=${Ei} stroke="#fff" stroke-width="0.9" />
  </g>`;
}
function Oi(e, t) {
	if (!t || !t.rain && !t.snow && !t.fog && !t.lightning) return;
	let n = e === "night", r = At(7), i = Math.min(.5, t.wind * .04), a = Array.from({ length: Math.round(60 * t.rain) }, () => {
		let e = r() * 480, t = r() * 70, n = 5 + r() * 6;
		return `M${V(e)} ${V(t)}l${V(-n * i)} ${V(n)}`;
	}).join(""), o = Array.from({ length: Math.round(80 * t.snow) }, () => `M${V(r() * 480)} ${V(r() * 70)}m-0.6 0a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0`).join(""), s = (e, t, n) => I`<g class=${n}>${[
		0,
		1,
		2,
		3,
		4
	].map((n) => I`<path d=${e} transform=${`translate(0 ${n * 70 - 70})`} style=${t} />`)}</g>`;
	return I`
    ${t.fog ? I`<rect width=${480} height=${210} fill=${n ? "#2a2f38" : "#d7dce0"} opacity=${V(t.fog * .45)} />` : L}
    ${a ? s(a, `stroke: ${n ? "#8a96a8" : "#eef2f6"}; stroke-opacity: ${n ? .35 : .5}; stroke-width: 0.35`, "rain") : L}
    ${o ? s(o, `fill: ${n ? "#c3cad6" : "#fff"}; opacity: 0.85`, "snow") : L}
    ${t.lightning ? I`<g class="flash"><rect width=${480} height=${210} fill="#eef2ff" fill-opacity=${n ? .3 : .4} /></g>` : L}
  `;
}
// src/scene/index.ts
function ki(e) {
	return {
		sky: bi(e.sky, e.season, e.weather),
		clouds: wi(e.sky, e.season, e.weather),
		land: Ar(e.sky, e.season),
		actors: Ai(e),
		weather: Oi(e.sky, e.weather),
		glow: jr(e.sky)
	};
}
function Ai(e) {
	let t = dn[e.sky], n = e.atCurb, r = e.phase === "collected", i = rn(e.items, n), a = t.grade ? "url(#grade-actors)" : void 0;
	return I`
    <defs>
      ${t.grade ? I`<filter id="grade-actors" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=${mn(t.grade)} /></filter>` : L}
    </defs>
    ${e.guides ? on(e.items) : L}
    ${e.items.map((e, o) => {
		let s = i[o];
		return I`<g class=${`item ${r && e.kind === "bags" ? "gone" : ""}`} style=${`transform: translate(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px) scale(${s.k.toFixed(4)}); transition-delay: ${o * .18}s`}>
        <g filter=${a ?? L}>
          ${t.sun > 0 ? I`<ellipse cx="30" cy="-1" rx="46" ry="8" fill="url(#pt-contact)" opacity=${.5 * t.sun} />` : L}
          ${qt(e, r && n)}
        </g>
      </g>`;
	})}
    ${e.phase === "morning" ? un(e.animate, t.lights, a) : L}
  `;
}
function ji(e) {
	let t = e.items.map((e) => e.name).join(" and ");
	switch (e.phase) {
		case "morning": return e.atCurb ? `${t} at the curb, with the truck on its way.` : `${t} still beside the house, with the truck on its way.`;
		case "collected": return e.atCurb ? `${t} collected; the curb is clear.` : `${t} collected and back beside the house.`;
		case "tonight":
		case "tomorrow": return e.atCurb ? `${t} out at the curb, ready for pickup.` : `${t} beside the house, ready to go out to the curb.`;
		default: return `${t} beside the house.`;
	}
}
var Mi = 1e3, Ni = 1001, Pi = 1002, Fi = 1003, Ii = 1004, Li = 1005, Ri = 1006, zi = 1007, Bi = 1008, Vi = 1009, Hi = 1010, Ui = 1011, Wi = 1012, Gi = 1013, Ki = 1014, qi = 1015, Ji = 1016, Yi = 1017, Xi = 1018, Zi = 1020, Qi = 35902, $i = 35899, ea = 1021, ta = 1022, na = 1023, ra = 1026, ia = 1027, aa = 1028, oa = 1029, sa = 1030, ca = 1031, la = 1033, ua = 33776, da = 33777, fa = 33778, pa = 33779, ma = 35840, ha = 35841, ga = 35842, _a = 35843, va = 36196, ya = 37492, ba = 37496, xa = 37488, Sa = 37489, Ca = 37490, wa = 37491, Ta = 37808, Ea = 37809, Da = 37810, Oa = 37811, ka = 37812, Aa = 37813, ja = 37814, Ma = 37815, Na = 37816, Pa = 37817, Fa = 37818, Ia = 37819, La = 37820, Ra = 37821, za = 36492, Ba = 36494, Va = 36495, Ha = 36283, Ua = 36284, Wa = 36285, Ga = 36286, Ka = 2300, qa = 2301, Ja = 2302, Ya = 2303, Xa = 2400, Za = 2401, Qa = 2402, $a = 3200, eo = 3201, to = "srgb", no = "srgb-linear", ro = "linear", io = "srgb", ao = 7680, oo = 35044, so = 2e3;
function co(e) {
	for (let t = e.length - 1; t >= 0; --t) if (e[t] >= 65535) return !0;
	return !1;
}
function lo(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function uo(e) {
	return document.createElementNS("http://www.w3.org/1999/xhtml", e);
}
function fo() {
	let e = uo("canvas");
	return e.style.display = "block", e;
}
var po = {};
function mo(...e) {
	let t = "THREE." + e.shift();
	console.log(t, ...e);
}
function ho(e) {
	let t = e[0];
	if (typeof t == "string" && t.startsWith("TSL:")) {
		let t = e[1];
		t && t.isStackTrace ? e[0] += " " + t.getLocation() : e[1] = "Stack trace not available. Enable \"THREE.Node.captureStackTrace\" to capture stack traces.";
	}
	return e;
}
function G(...e) {
	e = ho(e);
	let t = "THREE." + e.shift();
	{
		let n = e[0];
		n && n.isStackTrace ? console.warn(n.getError(t)) : console.warn(t, ...e);
	}
}
function K(...e) {
	e = ho(e);
	let t = "THREE." + e.shift();
	{
		let n = e[0];
		n && n.isStackTrace ? console.error(n.getError(t)) : console.error(t, ...e);
	}
}
function go(...e) {
	let t = e.join(" ");
	t in po || (po[t] = !0, G(...e));
}
function _o(e, t, n) {
	return new Promise(function(r, i) {
		function a() {
			switch (e.clientWaitSync(t, e.SYNC_FLUSH_COMMANDS_BIT, 0)) {
				case e.WAIT_FAILED:
					i();
					break;
				case e.TIMEOUT_EXPIRED:
					setTimeout(a, n);
					break;
				default: r();
			}
		}
		setTimeout(a, n);
	});
}
var vo = {
	0: 0,
	2: 6,
	4: 4,
	3: 5,
	1: 1,
	6: 2,
	7: 7,
	5: 3
}, yo = class {
	addEventListener(e, t) {
		this._listeners === void 0 && (this._listeners = {});
		let n = this._listeners;
		n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
	}
	hasEventListener(e, t) {
		let n = this._listeners;
		return n !== void 0 && n[e] !== void 0 && n[e].indexOf(t) !== -1;
	}
	removeEventListener(e, t) {
		let n = this._listeners;
		if (n === void 0) return;
		let r = n[e];
		if (r !== void 0) {
			let e = r.indexOf(t);
			e !== -1 && r.splice(e, 1);
		}
	}
	dispatchEvent(e) {
		let t = this._listeners;
		if (t === void 0) return;
		let n = t[e.type];
		if (n !== void 0) {
			e.target = this;
			let t = n.slice(0);
			for (let n = 0, r = t.length; n < r; n++) t[n].call(this, e);
			e.target = null;
		}
	}
}, bo = /* @__PURE__ */ "00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."), xo = 1234567, So = Math.PI / 180, Co = 180 / Math.PI;
function wo() {
	let e = Math.random() * 0xffffffff | 0, t = Math.random() * 0xffffffff | 0, n = Math.random() * 0xffffffff | 0, r = Math.random() * 0xffffffff | 0;
	return (bo[e & 255] + bo[e >> 8 & 255] + bo[e >> 16 & 255] + bo[e >> 24 & 255] + "-" + bo[t & 255] + bo[t >> 8 & 255] + "-" + bo[t >> 16 & 15 | 64] + bo[t >> 24 & 255] + "-" + bo[n & 63 | 128] + bo[n >> 8 & 255] + "-" + bo[n >> 16 & 255] + bo[n >> 24 & 255] + bo[r & 255] + bo[r >> 8 & 255] + bo[r >> 16 & 255] + bo[r >> 24 & 255]).toLowerCase();
}
function To(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function Eo(e, t) {
	return (e % t + t) % t;
}
function Do(e, t, n, r, i) {
	return r + (e - t) * (i - r) / (n - t);
}
function Oo(e, t, n) {
	return e === t ? 0 : (n - e) / (t - e);
}
function ko(e, t, n) {
	return (1 - n) * e + n * t;
}
function Ao(e, t, n, r) {
	return ko(e, t, 1 - Math.exp(-n * r));
}
function jo(e, t = 1) {
	return t - Math.abs(Eo(e, t * 2) - t);
}
function Mo(e, t, n) {
	return e <= t ? 0 : e >= n ? 1 : (e = (e - t) / (n - t), e * e * (3 - 2 * e));
}
function No(e, t, n) {
	return e <= t ? 0 : e >= n ? 1 : (e = (e - t) / (n - t), e * e * e * (e * (e * 6 - 15) + 10));
}
function Po(e, t) {
	return e + Math.floor(Math.random() * (t - e + 1));
}
function Fo(e, t) {
	return e + Math.random() * (t - e);
}
function Io(e) {
	return e * (.5 - Math.random());
}
function Lo(e) {
	e !== void 0 && (xo = e);
	let t = xo += 0x6d2b79f5;
	return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function Ro(e) {
	return e * So;
}
function zo(e) {
	return e * Co;
}
function Bo(e) {
	return e > 0 && Number.isInteger(e) && 2 ** Math.round(Math.log2(e)) === e;
}
function Vo(e) {
	return 2 ** Math.ceil(Math.log(e) / Math.LN2);
}
function Ho(e) {
	return 2 ** Math.floor(Math.log(e) / Math.LN2);
}
function Uo(e, t, n, r, i) {
	let a = Math.cos, o = Math.sin, s = a(n / 2), c = o(n / 2), l = a((t + r) / 2), u = o((t + r) / 2), d = a((t - r) / 2), f = o((t - r) / 2), p = a((r - t) / 2), m = o((r - t) / 2);
	switch (i) {
		case "XYX":
			e.set(s * u, c * d, c * f, s * l);
			break;
		case "YZY":
			e.set(c * f, s * u, c * d, s * l);
			break;
		case "ZXZ":
			e.set(c * d, c * f, s * u, s * l);
			break;
		case "XZX":
			e.set(s * u, c * m, c * p, s * l);
			break;
		case "YXY":
			e.set(c * p, s * u, c * m, s * l);
			break;
		case "ZYZ":
			e.set(c * m, c * p, s * u, s * l);
			break;
		default: G("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + i);
	}
}
function Wo(e) {
	switch (e.constructor) {
		case Uint32Array: return 0xffffffff;
		case Uint16Array: return 65535;
		case Uint8Array:
		case Uint8ClampedArray: return 255;
		case Int32Array: return 0x7fffffff;
		case Int16Array: return 32767;
		case Int8Array: return 127;
		default: return;
	}
}
function Go(e, t) {
	if (t.constructor === Float32Array) return e;
	let n = Wo(t);
	if (n === void 0) throw Error("THREE.MathUtils: Invalid component type.");
	return Math.max(e / n, -1);
}
function Ko(e, t) {
	if (t.constructor === Float32Array) return e;
	let n = Wo(t);
	if (n === void 0) throw Error("THREE.MathUtils: Invalid component type.");
	return Math.round(e * n);
}
var qo = {
	DEG2RAD: So,
	RAD2DEG: Co,
	generateUUID: wo,
	clamp: To,
	euclideanModulo: Eo,
	mapLinear: Do,
	inverseLerp: Oo,
	lerp: ko,
	damp: Ao,
	pingpong: jo,
	smoothstep: Mo,
	smootherstep: No,
	randInt: Po,
	randFloat: Fo,
	randFloatSpread: Io,
	seededRandom: Lo,
	degToRad: Ro,
	radToDeg: zo,
	isPowerOfTwo: Bo,
	ceilPowerOfTwo: Vo,
	floorPowerOfTwo: Ho,
	setQuaternionFromProperEuler: Uo,
	normalize: Ko,
	denormalize: Go
}, q = class {
	static {
		this.prototype.isVector2 = !0;
	}
	constructor(e = 0, t = 0) {
		this.x = e, this.y = t;
	}
	get width() {
		return this.x;
	}
	set width(e) {
		this.x = e;
	}
	get height() {
		return this.y;
	}
	set height(e) {
		this.y = e;
	}
	set(e, t) {
		return this.x = e, this.y = t, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			default: throw Error("THREE.Vector2: index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			default: throw Error("THREE.Vector2: index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this;
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this;
	}
	addScalar(e) {
		return this.x += e, this.y += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this;
	}
	sub(e) {
		return this.x -= e.x, this.y -= e.y, this;
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this;
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	applyMatrix3(e) {
		let t = this.x, n = this.y, r = e.elements;
		return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
	}
	clamp(e, t) {
		return this.x = To(this.x, e.x, t.x), this.y = To(this.y, e.y, t.y), this;
	}
	clampScalar(e, t) {
		return this.x = To(this.x, e, t), this.y = To(this.y, e, t), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(To(n, e, t));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y;
	}
	cross(e) {
		return this.x * e.y - this.y * e.x;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	angle() {
		return Math.atan2(-this.y, -this.x) + Math.PI;
	}
	angleTo(e) {
		let t = Math.sqrt(this.lengthSq() * e.lengthSq());
		if (t === 0) return Math.PI / 2;
		let n = this.dot(e) / t;
		return Math.acos(To(n, -1, 1));
	}
	distanceTo(e) {
		return Math.sqrt(this.distanceToSquared(e));
	}
	distanceToSquared(e) {
		let t = this.x - e.x, n = this.y - e.y;
		return t * t + n * n;
	}
	manhattanDistanceTo(e) {
		return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e;
	}
	fromBufferAttribute(e, t) {
		return this.x = e.getX(t), this.y = e.getY(t), this;
	}
	rotateAround(e, t) {
		let n = Math.cos(t), r = Math.sin(t), i = this.x - e.x, a = this.y - e.y;
		return this.x = i * n - a * r + e.x, this.y = i * r + a * n + e.y, this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y;
	}
}, Jo = class {
	constructor(e = 0, t = 0, n = 0, r = 1) {
		this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = r;
	}
	static slerpFlat(e, t, n, r, i, a, o) {
		let s = n[r + 0], c = n[r + 1], l = n[r + 2], u = n[r + 3], d = i[a + 0], f = i[a + 1], p = i[a + 2], m = i[a + 3];
		if (u !== m || s !== d || c !== f || l !== p) {
			let e = s * d + c * f + l * p + u * m;
			e < 0 && (d = -d, f = -f, p = -p, m = -m, e = -e);
			let t = 1 - o;
			if (e < .9995) {
				let n = Math.acos(e), r = Math.sin(n);
				t = Math.sin(t * n) / r, o = Math.sin(o * n) / r, s = s * t + d * o, c = c * t + f * o, l = l * t + p * o, u = u * t + m * o;
			} else {
				s = s * t + d * o, c = c * t + f * o, l = l * t + p * o, u = u * t + m * o;
				let e = 1 / Math.sqrt(s * s + c * c + l * l + u * u);
				s *= e, c *= e, l *= e, u *= e;
			}
		}
		e[t] = s, e[t + 1] = c, e[t + 2] = l, e[t + 3] = u;
	}
	static multiplyQuaternionsFlat(e, t, n, r, i, a) {
		let o = n[r], s = n[r + 1], c = n[r + 2], l = n[r + 3], u = i[a], d = i[a + 1], f = i[a + 2], p = i[a + 3];
		return e[t] = o * p + l * u + s * f - c * d, e[t + 1] = s * p + l * d + c * u - o * f, e[t + 2] = c * p + l * f + o * d - s * u, e[t + 3] = l * p - o * u - s * d - c * f, e;
	}
	get x() {
		return this._x;
	}
	set x(e) {
		this._x = e, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(e) {
		this._y = e, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(e) {
		this._z = e, this._onChangeCallback();
	}
	get w() {
		return this._w;
	}
	set w(e) {
		this._w = e, this._onChangeCallback();
	}
	set(e, t, n, r) {
		return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._w);
	}
	copy(e) {
		return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
	}
	setFromEuler(e, t = !0) {
		let n = e._x, r = e._y, i = e._z, a = e._order, o = Math.cos, s = Math.sin, c = o(n / 2), l = o(r / 2), u = o(i / 2), d = s(n / 2), f = s(r / 2), p = s(i / 2);
		switch (a) {
			case "XYZ":
				this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "YXZ":
				this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
				break;
			case "ZXY":
				this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "ZYX":
				this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
				break;
			case "YZX":
				this._x = d * l * u + c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "XZY":
				this._x = d * l * u - c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u + d * f * p;
				break;
			default: G("Quaternion: .setFromEuler() encountered an unknown order: " + a);
		}
		return t === !0 && this._onChangeCallback(), this;
	}
	setFromAxisAngle(e, t) {
		let n = t / 2, r = Math.sin(n);
		return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e) {
		let t = e.elements, n = t[0], r = t[4], i = t[8], a = t[1], o = t[5], s = t[9], c = t[2], l = t[6], u = t[10], d = n + o + u;
		if (d > 0) {
			let e = .5 / Math.sqrt(d + 1);
			this._w = .25 / e, this._x = (l - s) * e, this._y = (i - c) * e, this._z = (a - r) * e;
		} else if (n > o && n > u) {
			let e = 2 * Math.sqrt(1 + n - o - u);
			this._w = (l - s) / e, this._x = .25 * e, this._y = (r + a) / e, this._z = (i + c) / e;
		} else if (o > u) {
			let e = 2 * Math.sqrt(1 + o - n - u);
			this._w = (i - c) / e, this._x = (r + a) / e, this._y = .25 * e, this._z = (s + l) / e;
		} else {
			let e = 2 * Math.sqrt(1 + u - n - o);
			this._w = (a - r) / e, this._x = (i + c) / e, this._y = (s + l) / e, this._z = .25 * e;
		}
		return this._onChangeCallback(), this;
	}
	setFromUnitVectors(e, t) {
		let n = e.dot(t) + 1;
		return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
	}
	angleTo(e) {
		return 2 * Math.acos(Math.abs(To(this.dot(e), -1, 1)));
	}
	rotateTowards(e, t) {
		let n = this.angleTo(e);
		if (n === 0) return this;
		let r = Math.min(1, t / n);
		return this.slerp(e, r), this;
	}
	identity() {
		return this.set(0, 0, 0, 1);
	}
	invert() {
		return this.conjugate();
	}
	conjugate() {
		return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
	}
	dot(e) {
		return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
	}
	lengthSq() {
		return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
	}
	length() {
		return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
	}
	normalize() {
		let e = this.length();
		return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x *= e, this._y *= e, this._z *= e, this._w *= e), this._onChangeCallback(), this;
	}
	multiply(e) {
		return this.multiplyQuaternions(this, e);
	}
	premultiply(e) {
		return this.multiplyQuaternions(e, this);
	}
	multiplyQuaternions(e, t) {
		let n = e._x, r = e._y, i = e._z, a = e._w, o = t._x, s = t._y, c = t._z, l = t._w;
		return this._x = n * l + a * o + r * c - i * s, this._y = r * l + a * s + i * o - n * c, this._z = i * l + a * c + n * s - r * o, this._w = a * l - n * o - r * s - i * c, this._onChangeCallback(), this;
	}
	slerp(e, t) {
		let n = e._x, r = e._y, i = e._z, a = e._w, o = this.dot(e);
		o < 0 && (n = -n, r = -r, i = -i, a = -a, o = -o);
		let s = 1 - t;
		if (o < .9995) {
			let e = Math.acos(o), c = Math.sin(e);
			s = Math.sin(s * e) / c, t = Math.sin(t * e) / c, this._x = this._x * s + n * t, this._y = this._y * s + r * t, this._z = this._z * s + i * t, this._w = this._w * s + a * t, this._onChangeCallback();
		} else this._x = this._x * s + n * t, this._y = this._y * s + r * t, this._z = this._z * s + i * t, this._w = this._w * s + a * t, this.normalize();
		return this;
	}
	slerpQuaternions(e, t, n) {
		return this.copy(e).slerp(t, n);
	}
	random() {
		let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), i = Math.sqrt(n);
		return this.set(r * Math.sin(e), r * Math.cos(e), i * Math.sin(t), i * Math.cos(t));
	}
	equals(e) {
		return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
	}
	fromArray(e, t = 0) {
		return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
	}
	fromBufferAttribute(e, t) {
		return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
	}
	toJSON() {
		return this.toArray();
	}
	_onChange(e) {
		return this._onChangeCallback = e, this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x, yield this._y, yield this._z, yield this._w;
	}
}, J = class {
	static {
		this.prototype.isVector3 = !0;
	}
	constructor(e = 0, t = 0, n = 0) {
		this.x = e, this.y = t, this.z = n;
	}
	set(e, t, n) {
		return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this.z = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setZ(e) {
		return this.z = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			case 2:
				this.z = t;
				break;
			default: throw Error("THREE.Vector3: index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			default: throw Error("THREE.Vector3: index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y, this.z);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this.z = e.z, this;
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this.z += e.z, this;
	}
	addScalar(e) {
		return this.x += e, this.y += e, this.z += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
	}
	sub(e) {
		return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this.z -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this.z *= e, this;
	}
	multiplyVectors(e, t) {
		return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
	}
	applyEuler(e) {
		return this.applyQuaternion(Xo.setFromEuler(e));
	}
	applyAxisAngle(e, t) {
		return this.applyQuaternion(Xo.setFromAxisAngle(e, t));
	}
	applyMatrix3(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements;
		return this.x = i[0] * t + i[3] * n + i[6] * r, this.y = i[1] * t + i[4] * n + i[7] * r, this.z = i[2] * t + i[5] * n + i[8] * r, this;
	}
	applyNormalMatrix(e) {
		return this.applyMatrix3(e).normalize();
	}
	applyMatrix4(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements, a = 1 / (i[3] * t + i[7] * n + i[11] * r + i[15]);
		return this.x = (i[0] * t + i[4] * n + i[8] * r + i[12]) * a, this.y = (i[1] * t + i[5] * n + i[9] * r + i[13]) * a, this.z = (i[2] * t + i[6] * n + i[10] * r + i[14]) * a, this;
	}
	applyQuaternion(e) {
		let t = this.x, n = this.y, r = this.z, i = e.x, a = e.y, o = e.z, s = e.w, c = 2 * (a * r - o * n), l = 2 * (o * t - i * r), u = 2 * (i * n - a * t);
		return this.x = t + s * c + a * u - o * l, this.y = n + s * l + o * c - i * u, this.z = r + s * u + i * l - a * c, this;
	}
	project(e) {
		return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
	}
	unproject(e) {
		return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
	}
	transformDirection(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements;
		return this.x = i[0] * t + i[4] * n + i[8] * r, this.y = i[1] * t + i[5] * n + i[9] * r, this.z = i[2] * t + i[6] * n + i[10] * r, this.normalize();
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
	}
	clamp(e, t) {
		return this.x = To(this.x, e.x, t.x), this.y = To(this.y, e.y, t.y), this.z = To(this.z, e.z, t.z), this;
	}
	clampScalar(e, t) {
		return this.x = To(this.x, e, t), this.y = To(this.y, e, t), this.z = To(this.z, e, t), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(To(n, e, t));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y + this.z * e.z;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
	}
	cross(e) {
		return this.crossVectors(this, e);
	}
	crossVectors(e, t) {
		let n = e.x, r = e.y, i = e.z, a = t.x, o = t.y, s = t.z;
		return this.x = r * s - i * o, this.y = i * a - n * s, this.z = n * o - r * a, this;
	}
	projectOnVector(e) {
		let t = e.lengthSq();
		if (t === 0) return this.set(0, 0, 0);
		let n = e.dot(this) / t;
		return this.copy(e).multiplyScalar(n);
	}
	projectOnPlane(e) {
		return Yo.copy(this).projectOnVector(e), this.sub(Yo);
	}
	reflect(e) {
		return this.sub(Yo.copy(e).multiplyScalar(2 * this.dot(e)));
	}
	angleTo(e) {
		let t = Math.sqrt(this.lengthSq() * e.lengthSq());
		if (t === 0) return Math.PI / 2;
		let n = this.dot(e) / t;
		return Math.acos(To(n, -1, 1));
	}
	distanceTo(e) {
		return Math.sqrt(this.distanceToSquared(e));
	}
	distanceToSquared(e) {
		let t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
		return t * t + n * n + r * r;
	}
	manhattanDistanceTo(e) {
		return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
	}
	setFromSpherical(e) {
		return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
	}
	setFromSphericalCoords(e, t, n) {
		let r = Math.sin(t) * e;
		return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
	}
	setFromCylindrical(e) {
		return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
	}
	setFromCylindricalCoords(e, t, n) {
		return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
	}
	setFromMatrixPosition(e) {
		let t = e.elements;
		return this.x = t[12], this.y = t[13], this.z = t[14], this;
	}
	setFromMatrixScale(e) {
		let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
		return this.x = t, this.y = n, this.z = r, this;
	}
	setFromMatrixColumn(e, t) {
		return this.fromArray(e.elements, t * 4);
	}
	setFromMatrix3Column(e, t) {
		return this.fromArray(e.elements, t * 3);
	}
	setFromEuler(e) {
		return this.x = e._x, this.y = e._y, this.z = e._z, this;
	}
	setFromColor(e) {
		return this.x = e.r, this.y = e.g, this.z = e.b, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y && e.z === this.z;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
	}
	fromBufferAttribute(e, t) {
		return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
	}
	randomDirection() {
		let e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
		return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y, yield this.z;
	}
}, Yo = /*@__PURE__*/ new J(), Xo = /*@__PURE__*/ new Jo(), Y = class {
	static {
		this.prototype.isMatrix3 = !0;
	}
	constructor(e, t, n, r, i, a, o, s, c) {
		this.elements = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], e !== void 0 && this.set(e, t, n, r, i, a, o, s, c);
	}
	set(e, t, n, r, i, a, o, s, c) {
		let l = this.elements;
		return l[0] = e, l[1] = r, l[2] = o, l[3] = t, l[4] = i, l[5] = s, l[6] = n, l[7] = a, l[8] = c, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
	}
	copy(e) {
		let t = this.elements, n = e.elements;
		return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
	}
	extractBasis(e, t, n) {
		return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
	}
	setFromMatrix4(e) {
		let t = e.elements;
		return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
	}
	multiply(e) {
		return this.multiplyMatrices(this, e);
	}
	premultiply(e) {
		return this.multiplyMatrices(e, this);
	}
	multiplyMatrices(e, t) {
		let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[3], s = n[6], c = n[1], l = n[4], u = n[7], d = n[2], f = n[5], p = n[8], m = r[0], h = r[3], g = r[6], _ = r[1], v = r[4], y = r[7], b = r[2], x = r[5], S = r[8];
		return i[0] = a * m + o * _ + s * b, i[3] = a * h + o * v + s * x, i[6] = a * g + o * y + s * S, i[1] = c * m + l * _ + u * b, i[4] = c * h + l * v + u * x, i[7] = c * g + l * y + u * S, i[2] = d * m + f * _ + p * b, i[5] = d * h + f * v + p * x, i[8] = d * g + f * y + p * S, this;
	}
	multiplyScalar(e) {
		let t = this.elements;
		return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
	}
	determinant() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8];
		return t * a * l - t * o * c - n * i * l + n * o * s + r * i * c - r * a * s;
	}
	invert() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = l * a - o * c, d = o * s - l * i, f = c * i - a * s, p = t * u + n * d + r * f;
		if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
		let m = 1 / p;
		return e[0] = u * m, e[1] = (r * c - l * n) * m, e[2] = (o * n - r * a) * m, e[3] = d * m, e[4] = (l * t - r * s) * m, e[5] = (r * i - o * t) * m, e[6] = f * m, e[7] = (n * s - c * t) * m, e[8] = (a * t - n * i) * m, this;
	}
	transpose() {
		let e, t = this.elements;
		return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
	}
	getNormalMatrix(e) {
		return this.setFromMatrix4(e).invert().transpose();
	}
	transposeIntoArray(e) {
		let t = this.elements;
		return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
	}
	setUvTransform(e, t, n, r, i, a, o) {
		let s = Math.cos(i), c = Math.sin(i);
		return this.set(n * s, n * c, -n * (s * a + c * o) + a + e, -r * c, r * s, -r * (-c * a + s * o) + o + t, 0, 0, 1), this;
	}
	scale(e, t) {
		return go("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(Zo.makeScale(e, t)), this;
	}
	rotate(e) {
		return go("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(Zo.makeRotation(-e)), this;
	}
	translate(e, t) {
		return go("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(Zo.makeTranslation(e, t)), this;
	}
	makeTranslation(e, t) {
		return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
	}
	makeRotation(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
	}
	makeScale(e, t) {
		return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
	}
	equals(e) {
		let t = this.elements, n = e.elements;
		for (let e = 0; e < 9; e++) if (t[e] !== n[e]) return !1;
		return !0;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
		return this;
	}
	toArray(e = [], t = 0) {
		let n = this.elements;
		return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
	}
	clone() {
		return new this.constructor().fromArray(this.elements);
	}
}, Zo = /*@__PURE__*/ new Y(), Qo = /*@__PURE__*/ new Y().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322), $o = /*@__PURE__*/ new Y().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);
function es() {
	let e = {
		enabled: !0,
		workingColorSpace: no,
		spaces: {},
		convert: function(e, t, n) {
			return this.enabled === !1 || t === n || !t || !n || (this.spaces[t].transfer === "srgb" && (e.r = ns(e.r), e.g = ns(e.g), e.b = ns(e.b)), this.spaces[t].primaries !== this.spaces[n].primaries && (e.applyMatrix3(this.spaces[t].toXYZ), e.applyMatrix3(this.spaces[n].fromXYZ)), this.spaces[n].transfer === "srgb" && (e.r = rs(e.r), e.g = rs(e.g), e.b = rs(e.b))), e;
		},
		workingToColorSpace: function(e, t) {
			return this.convert(e, this.workingColorSpace, t);
		},
		colorSpaceToWorking: function(e, t) {
			return this.convert(e, t, this.workingColorSpace);
		},
		getPrimaries: function(e) {
			return this.spaces[e].primaries;
		},
		getTransfer: function(e) {
			return e === "" ? ro : this.spaces[e].transfer;
		},
		getToneMappingMode: function(e) {
			return this.spaces[e].outputColorSpaceConfig.toneMappingMode || "standard";
		},
		getLuminanceCoefficients: function(e, t = this.workingColorSpace) {
			return e.fromArray(this.spaces[t].luminanceCoefficients);
		},
		define: function(e) {
			Object.assign(this.spaces, e);
		},
		_getMatrix: function(e, t, n) {
			return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ);
		},
		_getDrawingBufferColorSpace: function(e) {
			return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace;
		},
		_getUnpackColorSpace: function(e = this.workingColorSpace) {
			return this.spaces[e].workingColorSpaceConfig.unpackColorSpace;
		}
	}, t = [
		.64,
		.33,
		.3,
		.6,
		.15,
		.06
	], n = [
		.2126,
		.7152,
		.0722
	], r = [.3127, .329];
	return e.define({
		[no]: {
			primaries: t,
			whitePoint: r,
			transfer: ro,
			toXYZ: Qo,
			fromXYZ: $o,
			luminanceCoefficients: n,
			workingColorSpaceConfig: { unpackColorSpace: to },
			outputColorSpaceConfig: { drawingBufferColorSpace: to }
		},
		[to]: {
			primaries: t,
			whitePoint: r,
			transfer: io,
			toXYZ: Qo,
			fromXYZ: $o,
			luminanceCoefficients: n,
			outputColorSpaceConfig: { drawingBufferColorSpace: to }
		}
	}), e;
}
var ts = /*@__PURE__*/ es();
function ns(e) {
	return e < .04045 ? e * .0773993808 : (e * .9478672986 + .0521327014) ** 2.4;
}
function rs(e) {
	return e < .0031308 ? e * 12.92 : 1.055 * e ** .41666 - .055;
}
var is, as = class {
	static getDataURL(e, t = "image/png") {
		if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
		let n;
		if (e instanceof HTMLCanvasElement) n = e;
		else {
			is === void 0 && (is = uo("canvas")), is.width = e.width, is.height = e.height;
			let t = is.getContext("2d");
			e instanceof ImageData ? t.putImageData(e, 0, 0) : t.drawImage(e, 0, 0, e.width, e.height), n = is;
		}
		return n.toDataURL(t);
	}
	static sRGBToLinear(e) {
		if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
			let t = uo("canvas");
			t.width = e.width, t.height = e.height;
			let n = t.getContext("2d");
			n.drawImage(e, 0, 0, e.width, e.height);
			let r = n.getImageData(0, 0, e.width, e.height), i = r.data;
			for (let e = 0; e < i.length; e++) i[e] = ns(i[e] / 255) * 255;
			return n.putImageData(r, 0, 0), t;
		}
		if (e.data) {
			let t = e.data.slice(0);
			for (let e = 0; e < t.length; e++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[e] = Math.floor(ns(t[e] / 255) * 255) : t[e] = ns(t[e]);
			return {
				data: t,
				width: e.width,
				height: e.height
			};
		}
		return G("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
	}
}, os = 0, ss = class {
	constructor(e = null) {
		this.isTextureSource = !0, Object.defineProperty(this, "id", { value: os++ }), this.uuid = wo(), this.data = e, this.dataReady = !0, this.version = 0;
	}
	getSize(e) {
		let t = this.data;
		return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t === null ? e.set(0, 0, 0) : e.set(t.width || 0, t.height || 0, t.depth || 0), e;
	}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
		let n = {
			uuid: this.uuid,
			url: ""
		}, r = this.data;
		if (r !== null) {
			let e;
			if (Array.isArray(r)) {
				e = [];
				for (let t = 0, n = r.length; t < n; t++) r[t].isDataTexture ? e.push(cs(r[t].image)) : e.push(cs(r[t]));
			} else e = cs(r);
			n.url = e;
		}
		return t || (e.images[this.uuid] = n), n;
	}
};
function cs(e) {
	return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap ? as.getDataURL(e) : e.data ? {
		data: Array.from(e.data),
		width: e.width,
		height: e.height,
		type: e.data.constructor.name
	} : (G("Texture: Unable to serialize Texture."), {});
}
var ls = 0, us = /*@__PURE__*/ new J(), ds = class e extends yo {
	constructor(t = e.DEFAULT_IMAGE, n = e.DEFAULT_MAPPING, r = Ni, i = Ni, a = Ri, o = Bi, s = na, c = Vi, l = e.DEFAULT_ANISOTROPY, u = "") {
		super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: ls++ }), this.uuid = wo(), this.name = "", this.source = new ss(t), this.mipmaps = [], this.mapping = n, this.channel = 0, this.wrapS = r, this.wrapT = i, this.magFilter = a, this.minFilter = o, this.anisotropy = l, this.format = s, this.internalFormat = null, this.type = c, this.offset = new q(0, 0), this.repeat = new q(1, 1), this.center = new q(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Y(), this.generateMipmaps = !0, this.mipmapsAutoUpdate = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = !1, this.normalized = !1;
	}
	get width() {
		return this.source.getSize(us).x;
	}
	get height() {
		return this.source.getSize(us).y;
	}
	get depth() {
		return this.source.getSize(us).z;
	}
	get image() {
		return this.source.data;
	}
	set image(e) {
		this.source.data = e;
	}
	updateMatrix() {
		this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
	}
	addUpdateRange(e, t) {
		this.updateRanges.push({
			start: e,
			count: t
		});
	}
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.mipmapsAutoUpdate = e.mipmapsAutoUpdate, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isPMREMTexture = e.isPMREMTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
	}
	setValues(e) {
		for (let t in e) {
			let n = e[t];
			if (n === void 0) {
				G(`Texture.setValues(): parameter '${t}' has value of undefined.`);
				continue;
			}
			let r = this[t];
			r === void 0 ? G(`Texture.setValues(): property '${t}' does not exist.`) : r && n && r.isVector2 && n.isVector2 || r && n && r.isVector3 && n.isVector3 || r && n && r.isMatrix3 && n.isMatrix3 ? r.copy(n) : this[t] = n;
		}
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
		let n = {
			metadata: {
				version: 4.7,
				type: "Texture",
				generator: "Texture.toJSON"
			},
			uuid: this.uuid,
			name: this.name,
			image: this.source.toJSON(e).uuid,
			mapping: this.mapping,
			channel: this.channel,
			repeat: [this.repeat.x, this.repeat.y],
			offset: [this.offset.x, this.offset.y],
			center: [this.center.x, this.center.y],
			rotation: this.rotation,
			wrap: [this.wrapS, this.wrapT],
			format: this.format,
			internalFormat: this.internalFormat,
			type: this.type,
			normalized: this.normalized,
			colorSpace: this.colorSpace,
			minFilter: this.minFilter,
			magFilter: this.magFilter,
			anisotropy: this.anisotropy,
			flipY: this.flipY,
			generateMipmaps: this.generateMipmaps,
			mipmapsAutoUpdate: this.mipmapsAutoUpdate,
			premultiplyAlpha: this.premultiplyAlpha,
			unpackAlignment: this.unpackAlignment
		};
		return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	transformUv(e) {
		if (this.mapping !== 300) return e;
		if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
			case Mi:
				e.x -= Math.floor(e.x);
				break;
			case Ni:
				e.x = e.x < 0 ? 0 : 1;
				break;
			case Pi: Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x -= Math.floor(e.x);
		}
		if (e.y < 0 || e.y > 1) switch (this.wrapT) {
			case Mi:
				e.y -= Math.floor(e.y);
				break;
			case Ni:
				e.y = e.y < 0 ? 0 : 1;
				break;
			case Pi: Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y -= Math.floor(e.y);
		}
		return this.flipY && (e.y = 1 - e.y), e;
	}
	set needsUpdate(e) {
		e === !0 && (this.version++, this.source.needsUpdate = !0);
	}
	set needsPMREMUpdate(e) {
		e === !0 && this.pmremVersion++;
	}
};
ds.DEFAULT_IMAGE = null, ds.DEFAULT_MAPPING = 300, ds.DEFAULT_ANISOTROPY = 1;
var fs = class {
	static {
		this.prototype.isVector4 = !0;
	}
	constructor(e = 0, t = 0, n = 0, r = 1) {
		this.x = e, this.y = t, this.z = n, this.w = r;
	}
	get width() {
		return this.z;
	}
	set width(e) {
		this.z = e;
	}
	get height() {
		return this.w;
	}
	set height(e) {
		this.w = e;
	}
	set(e, t, n, r) {
		return this.x = e, this.y = t, this.z = n, this.w = r, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this.z = e, this.w = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setZ(e) {
		return this.z = e, this;
	}
	setW(e) {
		return this.w = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			case 2:
				this.z = t;
				break;
			case 3:
				this.w = t;
				break;
			default: throw Error("THREE.Vector4: index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			case 3: return this.w;
			default: throw Error("THREE.Vector4: index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y, this.z, this.w);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w === void 0 ? 1 : e.w, this;
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
	}
	addScalar(e) {
		return this.x += e, this.y += e, this.z += e, this.w += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
	}
	sub(e) {
		return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
	}
	applyMatrix4(e) {
		let t = this.x, n = this.y, r = this.z, i = this.w, a = e.elements;
		return this.x = a[0] * t + a[4] * n + a[8] * r + a[12] * i, this.y = a[1] * t + a[5] * n + a[9] * r + a[13] * i, this.z = a[2] * t + a[6] * n + a[10] * r + a[14] * i, this.w = a[3] * t + a[7] * n + a[11] * r + a[15] * i, this;
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	setAxisAngleFromQuaternion(e) {
		this.w = 2 * Math.acos(e.w);
		let t = Math.sqrt(1 - e.w * e.w);
		return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
	}
	setAxisAngleFromRotationMatrix(e) {
		let t, n, r, i, a = .01, o = .1, s = e.elements, c = s[0], l = s[4], u = s[8], d = s[1], f = s[5], p = s[9], m = s[2], h = s[6], g = s[10];
		if (Math.abs(l - d) < a && Math.abs(u - m) < a && Math.abs(p - h) < a) {
			if (Math.abs(l + d) < o && Math.abs(u + m) < o && Math.abs(p + h) < o && Math.abs(c + f + g - 3) < o) return this.set(1, 0, 0, 0), this;
			t = Math.PI;
			let e = (c + 1) / 2, s = (f + 1) / 2, _ = (g + 1) / 2, v = (l + d) / 4, y = (u + m) / 4, b = (p + h) / 4;
			return e > s && e > _ ? e < a ? (n = 0, r = .707106781, i = .707106781) : (n = Math.sqrt(e), r = v / n, i = y / n) : s > _ ? s < a ? (n = .707106781, r = 0, i = .707106781) : (r = Math.sqrt(s), n = v / r, i = b / r) : _ < a ? (n = .707106781, r = .707106781, i = 0) : (i = Math.sqrt(_), n = y / i, r = b / i), this.set(n, r, i, t), this;
		}
		let _ = Math.sqrt((h - p) * (h - p) + (u - m) * (u - m) + (d - l) * (d - l));
		return Math.abs(_) < .001 && (_ = 1), this.x = (h - p) / _, this.y = (u - m) / _, this.z = (d - l) / _, this.w = Math.acos((c + f + g - 1) / 2), this;
	}
	setFromMatrixPosition(e) {
		let t = e.elements;
		return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
	}
	clamp(e, t) {
		return this.x = To(this.x, e.x, t.x), this.y = To(this.y, e.y, t.y), this.z = To(this.z, e.z, t.z), this.w = To(this.w, e.w, t.w), this;
	}
	clampScalar(e, t) {
		return this.x = To(this.x, e, t), this.y = To(this.y, e, t), this.z = To(this.z, e, t), this.w = To(this.w, e, t), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(To(n, e, t));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
	}
	fromBufferAttribute(e, t) {
		return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y, yield this.z, yield this.w;
	}
}, ps = class extends yo {
	constructor(e = 1, t = 1, n = {}) {
		super(), n = Object.assign({
			generateMipmaps: !1,
			internalFormat: null,
			minFilter: Ri,
			depthBuffer: !0,
			stencilBuffer: !1,
			resolveColorBuffer: !0,
			resolveDepthBuffer: !0,
			resolveStencilBuffer: !0,
			storeMultisampledColorBuffer: !0,
			storeMultisampledDepthBuffer: !0,
			storeMultisampledStencilBuffer: !0,
			depthTexture: null,
			samples: 0,
			count: 1,
			depth: 1,
			multiview: !1,
			useArrayDepthTexture: !1
		}, n), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = n.depth, this.scissor = new fs(0, 0, e, t), this.scissorTest = !1, this.viewport = new fs(0, 0, e, t), this.textures = [];
		let r = n.count;
		for (let i = 0; i < r; i++) this.textures[i] = new ds({
			width: e,
			height: t,
			depth: n.depth
		}), this.textures[i].isRenderTargetTexture = !0, this.textures[i].renderTarget = this;
		this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveColorBuffer = n.resolveColorBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.storeMultisampledColorBuffer = n.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = n.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = n.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview, this.useArrayDepthTexture = n.useArrayDepthTexture;
	}
	_setTextureOptions(e = {}) {
		let t = {
			minFilter: Ri,
			generateMipmaps: !1,
			flipY: !1,
			internalFormat: null
		};
		e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.mipmapsAutoUpdate !== void 0 && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
		for (let e = 0; e < this.textures.length; e++) this.textures[e].setValues(t);
	}
	get texture() {
		return this.textures[0];
	}
	set texture(e) {
		this.textures[0] = e;
	}
	set depthTexture(e) {
		this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), e !== null && e.renderTarget === null && (e.renderTarget = this), this._depthTexture = e;
	}
	get depthTexture() {
		return this._depthTexture;
	}
	setSize(e, t, n = 1) {
		if (this.width !== e || this.height !== t || this.depth !== n) {
			this.width = e, this.height = t, this.depth = n;
			for (let r = 0, i = this.textures.length; r < i; r++) this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = n, this.textures[r].isData3DTexture !== !0 && (this.textures[r].isArrayTexture = this.textures[r].image.depth > 1);
			this.dispose();
		}
		this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
		for (let t = 0, n = e.textures.length; t < n; t++) {
			this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
			let n = Object.assign({}, e.textures[t].image);
			this.textures[t].source = new ss(n);
		}
		if (this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveColorBuffer = e.resolveColorBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer, e.depthTexture !== null) {
			if (e.depthTexture.renderTarget === e) {
				let t = e.depthTexture.clone();
				t.renderTarget = null, this.depthTexture = t;
			} else this.depthTexture = e.depthTexture;
		} else this.depthTexture = null;
		return this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
}, ms = class extends ps {
	constructor(e = 1, t = 1, n = {}) {
		super(e, t, n), this.isWebGLRenderTarget = !0;
	}
}, hs = class extends ds {
	constructor(e = null, t = 1, n = 1, r = 1) {
		super(null), this.isDataArrayTexture = !0, this.image = {
			data: e,
			width: t,
			height: n,
			depth: r
		}, this.magFilter = Fi, this.minFilter = Fi, this.wrapR = Ni, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
	}
	copy(e) {
		return super.copy(e), this.wrapR = e.wrapR, this;
	}
	addLayerUpdate(e) {
		this.layerUpdates.add(e);
	}
	clearLayerUpdates() {
		this.layerUpdates.clear();
	}
}, gs = class extends ds {
	constructor(e = null, t = 1, n = 1, r = 1) {
		super(null), this.isData3DTexture = !0, this.image = {
			data: e,
			width: t,
			height: n,
			depth: r
		}, this.magFilter = Fi, this.minFilter = Fi, this.wrapR = Ni, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
	}
	copy(e) {
		return super.copy(e), this.wrapR = e.wrapR, this;
	}
}, _s = class e {
	static {
		this.prototype.isMatrix4 = !0;
	}
	constructor(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		this.elements = [
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		], e !== void 0 && this.set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h);
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		let g = this.elements;
		return g[0] = e, g[4] = t, g[8] = n, g[12] = r, g[1] = i, g[5] = a, g[9] = o, g[13] = s, g[2] = c, g[6] = l, g[10] = u, g[14] = d, g[3] = f, g[7] = p, g[11] = m, g[15] = h, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	clone() {
		return new e().fromArray(this.elements);
	}
	copy(e) {
		let t = this.elements, n = e.elements;
		return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
	}
	copyPosition(e) {
		let t = this.elements, n = e.elements;
		return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
	}
	setFromMatrix3(e) {
		let t = e.elements;
		return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
	}
	extractBasis(e, t, n) {
		return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), n.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this);
	}
	makeBasis(e, t, n) {
		return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
	}
	extractRotation(e) {
		if (e.determinantAffine() === 0) return this.identity();
		let t = this.elements, n = e.elements, r = 1 / vs.setFromMatrixColumn(e, 0).length(), i = 1 / vs.setFromMatrixColumn(e, 1).length(), a = 1 / vs.setFromMatrixColumn(e, 2).length();
		return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * i, t[5] = n[5] * i, t[6] = n[6] * i, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
	}
	makeRotationFromEuler(e) {
		let t = this.elements, n = e.x, r = e.y, i = e.z, a = Math.cos(n), o = Math.sin(n), s = Math.cos(r), c = Math.sin(r), l = Math.cos(i), u = Math.sin(i);
		if (e.order === "XYZ") {
			let e = a * l, n = a * u, r = o * l, i = o * u;
			t[0] = s * l, t[4] = -s * u, t[8] = c, t[1] = n + r * c, t[5] = e - i * c, t[9] = -o * s, t[2] = i - e * c, t[6] = r + n * c, t[10] = a * s;
		} else if (e.order === "YXZ") {
			let e = s * l, n = s * u, r = c * l, i = c * u;
			t[0] = e + i * o, t[4] = r * o - n, t[8] = a * c, t[1] = a * u, t[5] = a * l, t[9] = -o, t[2] = n * o - r, t[6] = i + e * o, t[10] = a * s;
		} else if (e.order === "ZXY") {
			let e = s * l, n = s * u, r = c * l, i = c * u;
			t[0] = e - i * o, t[4] = -a * u, t[8] = r + n * o, t[1] = n + r * o, t[5] = a * l, t[9] = i - e * o, t[2] = -a * c, t[6] = o, t[10] = a * s;
		} else if (e.order === "ZYX") {
			let e = a * l, n = a * u, r = o * l, i = o * u;
			t[0] = s * l, t[4] = r * c - n, t[8] = e * c + i, t[1] = s * u, t[5] = i * c + e, t[9] = n * c - r, t[2] = -c, t[6] = o * s, t[10] = a * s;
		} else if (e.order === "YZX") {
			let e = a * s, n = a * c, r = o * s, i = o * c;
			t[0] = s * l, t[4] = i - e * u, t[8] = r * u + n, t[1] = u, t[5] = a * l, t[9] = -o * l, t[2] = -c * l, t[6] = n * u + r, t[10] = e - i * u;
		} else if (e.order === "XZY") {
			let e = a * s, n = a * c, r = o * s, i = o * c;
			t[0] = s * l, t[4] = -u, t[8] = c * l, t[1] = e * u + i, t[5] = a * l, t[9] = n * u - r, t[2] = r * u - n, t[6] = o * l, t[10] = i * u + e;
		}
		return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
	}
	makeRotationFromQuaternion(e) {
		return this.compose(bs, e, xs);
	}
	lookAt(e, t, n) {
		let r = this.elements;
		return ws.subVectors(e, t), ws.lengthSq() === 0 && (ws.z = 1), ws.normalize(), Ss.crossVectors(n, ws), Ss.lengthSq() === 0 && (Math.abs(n.z) === 1 ? ws.x += 1e-4 : ws.z += 1e-4, ws.normalize(), Ss.crossVectors(n, ws)), Ss.normalize(), Cs.crossVectors(ws, Ss), r[0] = Ss.x, r[4] = Cs.x, r[8] = ws.x, r[1] = Ss.y, r[5] = Cs.y, r[9] = ws.y, r[2] = Ss.z, r[6] = Cs.z, r[10] = ws.z, this;
	}
	multiply(e) {
		return this.multiplyMatrices(this, e);
	}
	premultiply(e) {
		return this.multiplyMatrices(e, this);
	}
	multiplyMatrices(e, t) {
		let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[4], s = n[8], c = n[12], l = n[1], u = n[5], d = n[9], f = n[13], p = n[2], m = n[6], h = n[10], g = n[14], _ = n[3], v = n[7], y = n[11], b = n[15], x = r[0], S = r[4], C = r[8], w = r[12], T = r[1], E = r[5], D = r[9], O = r[13], k = r[2], A = r[6], j = r[10], M = r[14], N = r[3], P = r[7], ee = r[11], te = r[15];
		return i[0] = a * x + o * T + s * k + c * N, i[4] = a * S + o * E + s * A + c * P, i[8] = a * C + o * D + s * j + c * ee, i[12] = a * w + o * O + s * M + c * te, i[1] = l * x + u * T + d * k + f * N, i[5] = l * S + u * E + d * A + f * P, i[9] = l * C + u * D + d * j + f * ee, i[13] = l * w + u * O + d * M + f * te, i[2] = p * x + m * T + h * k + g * N, i[6] = p * S + m * E + h * A + g * P, i[10] = p * C + m * D + h * j + g * ee, i[14] = p * w + m * O + h * M + g * te, i[3] = _ * x + v * T + y * k + b * N, i[7] = _ * S + v * E + y * A + b * P, i[11] = _ * C + v * D + y * j + b * ee, i[15] = _ * w + v * O + y * M + b * te, this;
	}
	multiplyScalar(e) {
		let t = this.elements;
		return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
	}
	determinant() {
		let e = this.elements, t = e[0], n = e[4], r = e[8], i = e[12], a = e[1], o = e[5], s = e[9], c = e[13], l = e[2], u = e[6], d = e[10], f = e[14], p = e[3], m = e[7], h = e[11], g = e[15], _ = s * f - c * d, v = o * f - c * u, y = o * d - s * u, b = a * f - c * l, x = a * d - s * l, S = a * u - o * l;
		return t * (m * _ - h * v + g * y) - n * (p * _ - h * b + g * x) + r * (p * v - m * b + g * S) - i * (p * y - m * x + h * S);
	}
	determinantAffine() {
		let e = this.elements, t = e[0], n = e[4], r = e[8], i = e[1], a = e[5], o = e[9], s = e[2], c = e[6], l = e[10];
		return t * (a * l - o * c) - n * (i * l - o * s) + r * (i * c - a * s);
	}
	transpose() {
		let e = this.elements, t;
		return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
	}
	setPosition(e, t, n) {
		let r = this.elements;
		return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
	}
	invert() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = e[9], d = e[10], f = e[11], p = e[12], m = e[13], h = e[14], g = e[15], _ = t * o - n * a, v = t * s - r * a, y = t * c - i * a, b = n * s - r * o, x = n * c - i * o, S = r * c - i * s, C = l * m - u * p, w = l * h - d * p, T = l * g - f * p, E = u * h - d * m, D = u * g - f * m, O = d * g - f * h, k = _ * O - v * D + y * E + b * T - x * w + S * C;
		if (k === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
		let A = 1 / k;
		return e[0] = (o * O - s * D + c * E) * A, e[1] = (r * D - n * O - i * E) * A, e[2] = (m * S - h * x + g * b) * A, e[3] = (d * x - u * S - f * b) * A, e[4] = (s * T - a * O - c * w) * A, e[5] = (t * O - r * T + i * w) * A, e[6] = (h * y - p * S - g * v) * A, e[7] = (l * S - d * y + f * v) * A, e[8] = (a * D - o * T + c * C) * A, e[9] = (n * T - t * D - i * C) * A, e[10] = (p * x - m * y + g * _) * A, e[11] = (u * y - l * x - f * _) * A, e[12] = (o * w - a * E - s * C) * A, e[13] = (t * E - n * w + r * C) * A, e[14] = (m * v - p * b - h * _) * A, e[15] = (l * b - u * v + d * _) * A, this;
	}
	scale(e) {
		let t = this.elements, n = e.x, r = e.y, i = e.z;
		return t[0] *= n, t[4] *= r, t[8] *= i, t[1] *= n, t[5] *= r, t[9] *= i, t[2] *= n, t[6] *= r, t[10] *= i, t[3] *= n, t[7] *= r, t[11] *= i, this;
	}
	getMaxScaleOnAxis() {
		let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
		return Math.sqrt(Math.max(t, n, r));
	}
	makeTranslation(e, t, n) {
		return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
	}
	makeRotationX(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
	}
	makeRotationY(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
	}
	makeRotationZ(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	makeRotationAxis(e, t) {
		let n = Math.cos(t), r = Math.sin(t), i = 1 - n, a = e.x, o = e.y, s = e.z, c = i * a, l = i * o;
		return this.set(c * a + n, c * o - r * s, c * s + r * o, 0, c * o + r * s, l * o + n, l * s - r * a, 0, c * s - r * o, l * s + r * a, i * s * s + n, 0, 0, 0, 0, 1), this;
	}
	makeScale(e, t, n) {
		return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
	}
	makeShear(e, t, n, r, i, a) {
		return this.set(1, n, i, 0, e, 1, a, 0, t, r, 1, 0, 0, 0, 0, 1), this;
	}
	compose(e, t, n) {
		let r = this.elements, i = t._x, a = t._y, o = t._z, s = t._w, c = i + i, l = a + a, u = o + o, d = i * c, f = i * l, p = i * u, m = a * l, h = a * u, g = o * u, _ = s * c, v = s * l, y = s * u, b = n.x, x = n.y, S = n.z;
		return r[0] = (1 - (m + g)) * b, r[1] = (f + y) * b, r[2] = (p - v) * b, r[3] = 0, r[4] = (f - y) * x, r[5] = (1 - (d + g)) * x, r[6] = (h + _) * x, r[7] = 0, r[8] = (p + v) * S, r[9] = (h - _) * S, r[10] = (1 - (d + m)) * S, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
	}
	decompose(e, t, n) {
		let r = this.elements;
		e.x = r[12], e.y = r[13], e.z = r[14];
		let i = this.determinantAffine();
		if (i === 0) return n.set(1, 1, 1), t.identity(), this;
		let a = vs.set(r[0], r[1], r[2]).length(), o = vs.set(r[4], r[5], r[6]).length(), s = vs.set(r[8], r[9], r[10]).length();
		i < 0 && (a = -a), ys.copy(this);
		let c = 1 / a, l = 1 / o, u = 1 / s;
		return ys.elements[0] *= c, ys.elements[1] *= c, ys.elements[2] *= c, ys.elements[4] *= l, ys.elements[5] *= l, ys.elements[6] *= l, ys.elements[8] *= u, ys.elements[9] *= u, ys.elements[10] *= u, t.setFromRotationMatrix(ys), n.x = a, n.y = o, n.z = s, this;
	}
	makePerspective(e, t, n, r, i, a, o = so, s = !1) {
		let c = this.elements, l = 2 * i / (t - e), u = 2 * i / (n - r), d = (t + e) / (t - e), f = (n + r) / (n - r), p, m;
		if (s) p = i / (a - i), m = a * i / (a - i);
		else if (o === 2e3) p = -(a + i) / (a - i), m = -2 * a * i / (a - i);
		else if (o === 2001) p = -a / (a - i), m = -a * i / (a - i);
		else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
		return c[0] = l, c[4] = 0, c[8] = d, c[12] = 0, c[1] = 0, c[5] = u, c[9] = f, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = p, c[14] = m, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
	}
	makeOrthographic(e, t, n, r, i, a, o = so, s = !1) {
		let c = this.elements, l = 2 / (t - e), u = 2 / (n - r), d = -(t + e) / (t - e), f = -(n + r) / (n - r), p, m;
		if (s) p = 1 / (a - i), m = a / (a - i);
		else if (o === 2e3) p = -2 / (a - i), m = -(a + i) / (a - i);
		else if (o === 2001) p = -1 / (a - i), m = -i / (a - i);
		else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
		return c[0] = l, c[4] = 0, c[8] = 0, c[12] = d, c[1] = 0, c[5] = u, c[9] = 0, c[13] = f, c[2] = 0, c[6] = 0, c[10] = p, c[14] = m, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
	}
	equals(e) {
		let t = this.elements, n = e.elements;
		for (let e = 0; e < 16; e++) if (t[e] !== n[e]) return !1;
		return !0;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
		return this;
	}
	toArray(e = [], t = 0) {
		let n = this.elements;
		return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
	}
}, vs = /*@__PURE__*/ new J(), ys = /*@__PURE__*/ new _s(), bs = /*@__PURE__*/ new J(0, 0, 0), xs = /*@__PURE__*/ new J(1, 1, 1), Ss = /*@__PURE__*/ new J(), Cs = /*@__PURE__*/ new J(), ws = /*@__PURE__*/ new J(), Ts = /*@__PURE__*/ new _s(), Es = /*@__PURE__*/ new Jo(), Ds = class e {
	constructor(t = 0, n = 0, r = 0, i = e.DEFAULT_ORDER) {
		this.isEuler = !0, this._x = t, this._y = n, this._z = r, this._order = i;
	}
	get x() {
		return this._x;
	}
	set x(e) {
		this._x = e, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(e) {
		this._y = e, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(e) {
		this._z = e, this._onChangeCallback();
	}
	get order() {
		return this._order;
	}
	set order(e) {
		this._order = e, this._onChangeCallback();
	}
	set(e, t, n, r = this._order) {
		return this._x = e, this._y = t, this._z = n, this._order = r, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._order);
	}
	copy(e) {
		return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e, t = this._order, n = !0) {
		let r = e.elements, i = r[0], a = r[4], o = r[8], s = r[1], c = r[5], l = r[9], u = r[2], d = r[6], f = r[10];
		switch (t) {
			case "XYZ":
				this._y = Math.asin(To(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-l, f), this._z = Math.atan2(-a, i)) : (this._x = Math.atan2(d, c), this._z = 0);
				break;
			case "YXZ":
				this._x = Math.asin(-To(l, -1, 1)), Math.abs(l) < .9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(s, c)) : (this._y = Math.atan2(-u, i), this._z = 0);
				break;
			case "ZXY":
				this._x = Math.asin(To(d, -1, 1)), Math.abs(d) < .9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(s, i));
				break;
			case "ZYX":
				this._y = Math.asin(-To(u, -1, 1)), Math.abs(u) < .9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(s, i)) : (this._x = 0, this._z = Math.atan2(-a, c));
				break;
			case "YZX":
				this._z = Math.asin(To(s, -1, 1)), Math.abs(s) < .9999999 ? (this._x = Math.atan2(-l, c), this._y = Math.atan2(-u, i)) : (this._x = 0, this._y = Math.atan2(o, f));
				break;
			case "XZY":
				this._z = Math.asin(-To(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, i)) : (this._x = Math.atan2(-l, f), this._y = 0);
				break;
			default: G("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
		}
		return this._order = t, n === !0 && this._onChangeCallback(), this;
	}
	setFromQuaternion(e, t, n) {
		return Ts.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Ts, t, n);
	}
	setFromVector3(e, t = this._order) {
		return this.set(e.x, e.y, e.z, t);
	}
	reorder(e) {
		return Es.setFromEuler(this), this.setFromQuaternion(Es, e);
	}
	equals(e) {
		return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
	}
	fromArray(e) {
		return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
	}
	_onChange(e) {
		return this._onChangeCallback = e, this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x, yield this._y, yield this._z, yield this._order;
	}
};
Ds.DEFAULT_ORDER = "XYZ";
var Os = class {
	constructor() {
		this.mask = 1;
	}
	set(e) {
		this.mask = 1 << e >>> 0;
	}
	enable(e) {
		this.mask |= 1 << e;
	}
	enableAll() {
		this.mask = -1;
	}
	toggle(e) {
		this.mask ^= 1 << e;
	}
	disable(e) {
		this.mask &= ~(1 << e);
	}
	disableAll() {
		this.mask = 0;
	}
	test(e) {
		return (this.mask & e.mask) !== 0;
	}
	isEnabled(e) {
		return !!(this.mask & 1 << e);
	}
}, ks = 0, As = /*@__PURE__*/ new J(), js = /*@__PURE__*/ new Jo(), Ms = /*@__PURE__*/ new _s(), Ns = /*@__PURE__*/ new J(), Ps = /*@__PURE__*/ new J(), Fs = /*@__PURE__*/ new J(), Is = /*@__PURE__*/ new Jo(), Ls = /*@__PURE__*/ new J(1, 0, 0), Rs = /*@__PURE__*/ new J(0, 1, 0), zs = /*@__PURE__*/ new J(0, 0, 1), Bs = { type: "added" }, Vs = { type: "removed" }, Hs = {
	type: "childadded",
	child: null
}, Us = {
	type: "childremoved",
	child: null
}, Ws = class e extends yo {
	constructor() {
		super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: ks++ }), this.uuid = wo(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = e.DEFAULT_UP.clone();
		let t = new J(), n = new Ds(), r = new Jo(), i = new J(1, 1, 1);
		function a() {
			r.setFromEuler(n, !1);
		}
		function o() {
			n.setFromQuaternion(r, void 0, !1);
		}
		n._onChange(a), r._onChange(o), Object.defineProperties(this, {
			position: {
				configurable: !0,
				enumerable: !0,
				value: t
			},
			rotation: {
				configurable: !0,
				enumerable: !0,
				value: n
			},
			quaternion: {
				configurable: !0,
				enumerable: !0,
				value: r
			},
			scale: {
				configurable: !0,
				enumerable: !0,
				value: i
			},
			modelViewMatrix: { value: new _s() },
			normalMatrix: { value: new Y() }
		}), this.matrix = new _s(), this.matrixWorld = new _s(), this.matrixAutoUpdate = e.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Os(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
	}
	onBeforeShadow() {}
	onAfterShadow() {}
	onBeforeRender() {}
	onAfterRender() {}
	applyMatrix4(e) {
		this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
	}
	applyQuaternion(e) {
		return this.quaternion.premultiply(e), this;
	}
	setRotationFromAxisAngle(e, t) {
		this.quaternion.setFromAxisAngle(e, t);
	}
	setRotationFromEuler(e) {
		this.quaternion.setFromEuler(e, !0);
	}
	setRotationFromMatrix(e) {
		this.quaternion.setFromRotationMatrix(e);
	}
	setRotationFromQuaternion(e) {
		this.quaternion.copy(e);
	}
	rotateOnAxis(e, t) {
		return js.setFromAxisAngle(e, t), this.quaternion.multiply(js), this;
	}
	rotateOnWorldAxis(e, t) {
		return js.setFromAxisAngle(e, t), this.quaternion.premultiply(js), this;
	}
	rotateX(e) {
		return this.rotateOnAxis(Ls, e);
	}
	rotateY(e) {
		return this.rotateOnAxis(Rs, e);
	}
	rotateZ(e) {
		return this.rotateOnAxis(zs, e);
	}
	translateOnAxis(e, t) {
		return As.copy(e).applyQuaternion(this.quaternion), this.position.add(As.multiplyScalar(t)), this;
	}
	translateX(e) {
		return this.translateOnAxis(Ls, e);
	}
	translateY(e) {
		return this.translateOnAxis(Rs, e);
	}
	translateZ(e) {
		return this.translateOnAxis(zs, e);
	}
	localToWorld(e) {
		return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
	}
	worldToLocal(e) {
		return this.updateWorldMatrix(!0, !1), e.applyMatrix4(Ms.copy(this.matrixWorld).invert());
	}
	lookAt(e, t, n) {
		e.isVector3 ? Ns.copy(e) : Ns.set(e, t, n);
		let r = this.parent;
		this.updateWorldMatrix(!0, !1), Ps.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Ms.lookAt(Ps, Ns, this.up) : Ms.lookAt(Ns, Ps, this.up), this.quaternion.setFromRotationMatrix(Ms), r && (Ms.extractRotation(r.matrixWorld), js.setFromRotationMatrix(Ms), this.quaternion.premultiply(js.invert()));
	}
	add(e) {
		if (arguments.length > 1) {
			for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
			return this;
		}
		return e === this ? (K("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Bs), Hs.child = e, this.dispatchEvent(Hs), Hs.child = null) : K("Object3D.add: object not an instance of THREE.Object3D.", e), this);
	}
	remove(e) {
		if (arguments.length > 1) {
			for (let e = 0; e < arguments.length; e++) this.remove(arguments[e]);
			return this;
		}
		let t = this.children.indexOf(e);
		return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(Vs), Us.child = e, this.dispatchEvent(Us), Us.child = null), this;
	}
	removeFromParent() {
		let e = this.parent;
		return e !== null && e.remove(this), this;
	}
	clear() {
		return this.remove(...this.children);
	}
	attach(e) {
		return this.updateWorldMatrix(!0, !1), Ms.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), Ms.multiply(e.parent.matrixWorld)), e.applyMatrix4(Ms), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(Bs), Hs.child = e, this.dispatchEvent(Hs), Hs.child = null, this;
	}
	getObjectById(e) {
		return this.getObjectByProperty("id", e);
	}
	getObjectByName(e) {
		return this.getObjectByProperty("name", e);
	}
	getObjectByProperty(e, t) {
		if (this[e] === t) return this;
		for (let n = 0, r = this.children.length; n < r; n++) {
			let r = this.children[n].getObjectByProperty(e, t);
			if (r !== void 0) return r;
		}
	}
	getObjectsByProperty(e, t, n = []) {
		this[e] === t && n.push(this);
		let r = this.children;
		for (let i = 0, a = r.length; i < a; i++) r[i].getObjectsByProperty(e, t, n);
		return n;
	}
	getWorldPosition(e) {
		return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
	}
	getWorldQuaternion(e) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ps, e, Fs), e;
	}
	getWorldScale(e) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ps, Is, e), e;
	}
	getWorldDirection(e) {
		this.updateWorldMatrix(!0, !1);
		let t = this.matrixWorld.elements;
		return e.set(t[8], t[9], t[10]).normalize();
	}
	raycast() {}
	intersectsFrustum() {
		return !0;
	}
	traverse(e) {
		e(this);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].traverse(e);
	}
	traverseVisible(e) {
		if (this.visible === !1) return;
		e(this);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].traverseVisible(e);
	}
	traverseAncestors(e) {
		let t = this.parent;
		t !== null && (e(t), t.traverseAncestors(e));
	}
	updateMatrix() {
		this.matrix.compose(this.position, this.quaternion, this.scale);
		let e = this.pivot;
		if (e !== null) {
			let t = e.x, n = e.y, r = e.z, i = this.matrix.elements;
			i[12] += t - i[0] * t - i[4] * n - i[8] * r, i[13] += n - i[1] * t - i[5] * n - i[9] * r, i[14] += r - i[2] * t - i[6] * n - i[10] * r;
		}
		this.matrixWorldNeedsUpdate = !0;
	}
	updateMatrixWorld(e) {
		this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].updateMatrixWorld(e);
	}
	updateWorldMatrix(e, t, n = !1) {
		let r = this.parent;
		if (e === !0 && r !== null && r.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || n) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, n = !0), t === !0) {
			let e = this.children;
			for (let t = 0, r = e.length; t < r; t++) e[t].updateWorldMatrix(!1, !0, n);
		}
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string", n = {};
		t && (e = {
			geometries: {},
			materials: {},
			textures: {},
			images: {},
			shapes: {},
			skeletons: {},
			animations: {},
			nodes: {}
		}, n.metadata = {
			version: 4.7,
			type: "Object",
			generator: "Object3D.toJSON"
		});
		let r = {};
		r.uuid = this.uuid, r.type = this.type, r.name = this.name, r.castShadow = this.castShadow, r.receiveShadow = this.receiveShadow, r.visible = this.visible, r.frustumCulled = this.frustumCulled, r.renderOrder = this.renderOrder, r.static = this.static, r.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.pivot !== null && (r.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (r.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (r.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((e) => ({
			...e,
			boundingBox: e.boundingBox ? e.boundingBox.toJSON() : void 0,
			boundingSphere: e.boundingSphere ? e.boundingSphere.toJSON() : void 0
		})), r.instanceInfo = this._instanceInfo.map((e) => ({ ...e })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
		function i(t, n) {
			return t[n.uuid] === void 0 && (t[n.uuid] = n.toJSON(e)), n.uuid;
		}
		if (this.isScene) this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
		else if (this.isMesh || this.isLine || this.isPoints) {
			r.geometry = i(e.geometries, this.geometry);
			let t = this.geometry.parameters;
			if (t !== void 0 && t.shapes !== void 0) {
				let n = t.shapes;
				if (Array.isArray(n)) for (let t = 0, r = n.length; t < r; t++) {
					let r = n[t];
					i(e.shapes, r);
				}
				else i(e.shapes, n);
			}
		}
		if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (i(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0) {
			if (Array.isArray(this.material)) {
				let t = [];
				for (let n = 0, r = this.material.length; n < r; n++) t.push(i(e.materials, this.material[n]));
				r.material = t;
			} else r.material = i(e.materials, this.material);
		}
		if (this.children.length > 0) {
			r.children = [];
			for (let t = 0; t < this.children.length; t++) r.children.push(this.children[t].toJSON(e).object);
		}
		if (this.animations.length > 0) {
			r.animations = [];
			for (let t = 0; t < this.animations.length; t++) {
				let n = this.animations[t];
				r.animations.push(i(e.animations, n));
			}
		}
		if (t) {
			let t = a(e.geometries), r = a(e.materials), i = a(e.textures), o = a(e.images), s = a(e.shapes), c = a(e.skeletons), l = a(e.animations), u = a(e.nodes);
			t.length > 0 && (n.geometries = t), r.length > 0 && (n.materials = r), i.length > 0 && (n.textures = i), o.length > 0 && (n.images = o), s.length > 0 && (n.shapes = s), c.length > 0 && (n.skeletons = c), l.length > 0 && (n.animations = l), u.length > 0 && (n.nodes = u);
		}
		return n.object = r, n;
		function a(e) {
			let t = [];
			for (let n in e) {
				let r = e[n];
				delete r.metadata, t.push(r);
			}
			return t;
		}
	}
	clone(e) {
		return new this.constructor().copy(this, e);
	}
	copy(e, t = !0) {
		if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot === null ? null : e.pivot.clone(), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0) for (let t = 0; t < e.children.length; t++) {
			let n = e.children[t];
			this.add(n.clone());
		}
		return this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
};
Ws.DEFAULT_UP = /*@__PURE__*/ new J(0, 1, 0), Ws.DEFAULT_MATRIX_AUTO_UPDATE = !0, Ws.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
var Gs = class extends Ws {
	constructor() {
		super(), this.isGroup = !0, this.type = "Group";
	}
}, Ks = { type: "move" }, qs = class {
	constructor() {
		this._targetRay = null, this._grip = null, this._hand = null;
	}
	getHandSpace() {
		return this._hand === null && (this._hand = new Gs(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
	}
	getTargetRaySpace() {
		return this._targetRay === null && (this._targetRay = new Gs(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new J(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new J()), this._targetRay;
	}
	getGripSpace() {
		return this._grip === null && (this._grip = new Gs(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new J(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new J(), this._grip.eventsEnabled = !1), this._grip;
	}
	dispatchEvent(e) {
		return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
	}
	connect(e) {
		if (e && e.hand) {
			let t = this._hand;
			if (t) for (let n of e.hand.values()) this._getHandJoint(t, n);
		}
		return this.dispatchEvent({
			type: "connected",
			data: e
		}), this;
	}
	disconnect(e) {
		return this.dispatchEvent({
			type: "disconnected",
			data: e
		}), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
	}
	update(e, t, n) {
		let r = null, i = null, a = null, o = this._targetRay, s = this._grip, c = this._hand;
		if (e && t.session.visibilityState !== "visible-blurred") {
			if (c && e.hand) {
				a = !0;
				for (let r of e.hand.values()) {
					let e = t.getJointPose(r, n), i = this._getHandJoint(c, r);
					e !== null && (i.matrix.fromArray(e.transform.matrix), i.matrix.decompose(i.position, i.quaternion, i.scale), i.matrixWorldNeedsUpdate = !0, i.jointRadius = e.radius), i.visible = e !== null;
				}
				let r = c.joints["index-finger-tip"], i = c.joints["thumb-tip"], o = r.position.distanceTo(i.position);
				c.inputState.pinching && o > .025 ? (c.inputState.pinching = !1, this.dispatchEvent({
					type: "pinchend",
					handedness: e.handedness,
					target: this
				})) : !c.inputState.pinching && o <= .015 && (c.inputState.pinching = !0, this.dispatchEvent({
					type: "pinchstart",
					handedness: e.handedness,
					target: this
				}));
			} else s !== null && e.gripSpace && (i = t.getPose(e.gripSpace, n), i !== null && (s.matrix.fromArray(i.transform.matrix), s.matrix.decompose(s.position, s.quaternion, s.scale), s.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (s.hasLinearVelocity = !0, s.linearVelocity.copy(i.linearVelocity)) : s.hasLinearVelocity = !1, i.angularVelocity ? (s.hasAngularVelocity = !0, s.angularVelocity.copy(i.angularVelocity)) : s.hasAngularVelocity = !1, s.eventsEnabled && s.dispatchEvent({
				type: "gripUpdated",
				data: e,
				target: this
			})));
			o !== null && (r = t.getPose(e.targetRaySpace, n), r === null && i !== null && (r = i), r !== null && (o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(r.linearVelocity)) : o.hasLinearVelocity = !1, r.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(r.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Ks)));
		}
		return o !== null && (o.visible = r !== null), s !== null && (s.visible = i !== null), c !== null && (c.visible = a !== null), this;
	}
	_getHandJoint(e, t) {
		if (e.joints[t.jointName] === void 0) {
			let n = new Gs();
			n.matrixAutoUpdate = !1, n.visible = !1, e.joints[t.jointName] = n, e.add(n);
		}
		return e.joints[t.jointName];
	}
}, Js = {
	aliceblue: 0xf0f8ff,
	antiquewhite: 0xfaebd7,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 0xf0ffff,
	beige: 0xf5f5dc,
	bisque: 0xffe4c4,
	black: 0,
	blanchedalmond: 0xffebcd,
	blue: 255,
	blueviolet: 9055202,
	brown: 0xa52a2a,
	burlywood: 0xdeb887,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 0xd2691e,
	coral: 0xff7f50,
	cornflowerblue: 6591981,
	cornsilk: 0xfff8dc,
	crimson: 0xdc143c,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 0xb8860b,
	darkgray: 0xa9a9a9,
	darkgreen: 25600,
	darkgrey: 0xa9a9a9,
	darkkhaki: 0xbdb76b,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 0xff8c00,
	darkorchid: 0x9932cc,
	darkred: 9109504,
	darksalmon: 0xe9967a,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 0xff1493,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 0xb22222,
	floralwhite: 0xfffaf0,
	forestgreen: 2263842,
	fuchsia: 0xff00ff,
	gainsboro: 0xdcdcdc,
	ghostwhite: 0xf8f8ff,
	gold: 0xffd700,
	goldenrod: 0xdaa520,
	gray: 8421504,
	green: 32768,
	greenyellow: 0xadff2f,
	grey: 8421504,
	honeydew: 0xf0fff0,
	hotpink: 0xff69b4,
	indianred: 0xcd5c5c,
	indigo: 4915330,
	ivory: 0xfffff0,
	khaki: 0xf0e68c,
	lavender: 0xe6e6fa,
	lavenderblush: 0xfff0f5,
	lawngreen: 8190976,
	lemonchiffon: 0xfffacd,
	lightblue: 0xadd8e6,
	lightcoral: 0xf08080,
	lightcyan: 0xe0ffff,
	lightgoldenrodyellow: 0xfafad2,
	lightgray: 0xd3d3d3,
	lightgreen: 9498256,
	lightgrey: 0xd3d3d3,
	lightpink: 0xffb6c1,
	lightsalmon: 0xffa07a,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 0xb0c4de,
	lightyellow: 0xffffe0,
	lime: 65280,
	limegreen: 3329330,
	linen: 0xfaf0e6,
	magenta: 0xff00ff,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 0xba55d3,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 0xc71585,
	midnightblue: 1644912,
	mintcream: 0xf5fffa,
	mistyrose: 0xffe4e1,
	moccasin: 0xffe4b5,
	navajowhite: 0xffdead,
	navy: 128,
	oldlace: 0xfdf5e6,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 0xffa500,
	orangered: 0xff4500,
	orchid: 0xda70d6,
	palegoldenrod: 0xeee8aa,
	palegreen: 0x98fb98,
	paleturquoise: 0xafeeee,
	palevioletred: 0xdb7093,
	papayawhip: 0xffefd5,
	peachpuff: 0xffdab9,
	peru: 0xcd853f,
	pink: 0xffc0cb,
	plum: 0xdda0dd,
	powderblue: 0xb0e0e6,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 0xff0000,
	rosybrown: 0xbc8f8f,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 0xfa8072,
	sandybrown: 0xf4a460,
	seagreen: 3050327,
	seashell: 0xfff5ee,
	sienna: 0xa0522d,
	silver: 0xc0c0c0,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 0xfffafa,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 0xd2b48c,
	teal: 32896,
	thistle: 0xd8bfd8,
	tomato: 0xff6347,
	turquoise: 4251856,
	violet: 0xee82ee,
	wheat: 0xf5deb3,
	white: 0xffffff,
	whitesmoke: 0xf5f5f5,
	yellow: 0xffff00,
	yellowgreen: 0x9acd32
}, Ys = {
	h: 0,
	s: 0,
	l: 0
}, Xs = {
	h: 0,
	s: 0,
	l: 0
};
function Zs(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * 6 * (2 / 3 - n) : e;
}
var X = class {
	constructor(e, t, n) {
		return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
	}
	set(e, t, n) {
		if (t === void 0 && n === void 0) {
			let t = e;
			t && t.isColor ? this.copy(t) : typeof t == "number" ? this.setHex(t) : typeof t == "string" && this.setStyle(t);
		} else this.setRGB(e, t, n);
		return this;
	}
	setScalar(e) {
		return this.r = e, this.g = e, this.b = e, this;
	}
	setHex(e, t = to) {
		return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, ts.colorSpaceToWorking(this, t), this;
	}
	setRGB(e, t, n, r = ts.workingColorSpace) {
		return this.r = e, this.g = t, this.b = n, ts.colorSpaceToWorking(this, r), this;
	}
	setHSL(e, t, n, r = ts.workingColorSpace) {
		if (e = Eo(e, 1), t = To(t, 0, 1), n = To(n, 0, 1), t === 0) this.r = this.g = this.b = n;
		else {
			let r = n <= .5 ? n * (1 + t) : n + t - n * t, i = 2 * n - r;
			this.r = Zs(i, r, e + 1 / 3), this.g = Zs(i, r, e), this.b = Zs(i, r, e - 1 / 3);
		}
		return ts.colorSpaceToWorking(this, r), this;
	}
	setStyle(e, t = to) {
		function n(t) {
			t !== void 0 && parseFloat(t) < 1 && G("Color: Alpha component of " + e + " will be ignored.");
		}
		let r;
		if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
			let i, a = r[1], o = r[2];
			switch (a) {
				case "rgb":
				case "rgba":
					if (i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(255, parseInt(i[1], 10)) / 255, Math.min(255, parseInt(i[2], 10)) / 255, Math.min(255, parseInt(i[3], 10)) / 255, t);
					if (i = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(100, parseFloat(i[1])) / 100, Math.min(100, parseFloat(i[2])) / 100, Math.min(100, parseFloat(i[3])) / 100, t);
					break;
				case "hsl":
				case "hsla":
					if (i = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(i[4]), this.setHSL(parseFloat(i[1]) / 360, parseFloat(i[2]) / 100, parseFloat(i[3]) / 100, t);
					break;
				default: G("Color: Unknown color model " + e);
			}
		} else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
			let n = r[1], i = n.length;
			if (i === 3) return this.setRGB(parseInt(n.charAt(0), 16) / 15, parseInt(n.charAt(1), 16) / 15, parseInt(n.charAt(2), 16) / 15, t);
			if (i === 6) return this.setHex(parseInt(n, 16), t);
			G("Color: Invalid hex color " + e);
		} else if (e && e.length > 0) return this.setColorName(e, t);
		return this;
	}
	setColorName(e, t = to) {
		let n = Js[e.toLowerCase()];
		return n === void 0 ? G("Color: Unknown color " + e) : this.setHex(n, t), this;
	}
	clone() {
		return new this.constructor(this.r, this.g, this.b);
	}
	copy(e) {
		return this.r = e.r, this.g = e.g, this.b = e.b, this;
	}
	copySRGBToLinear(e) {
		return this.r = ns(e.r), this.g = ns(e.g), this.b = ns(e.b), this;
	}
	copyLinearToSRGB(e) {
		return this.r = rs(e.r), this.g = rs(e.g), this.b = rs(e.b), this;
	}
	convertSRGBToLinear() {
		return this.copySRGBToLinear(this), this;
	}
	convertLinearToSRGB() {
		return this.copyLinearToSRGB(this), this;
	}
	getHex(e = to) {
		return ts.workingToColorSpace(Qs.copy(this), e), Math.round(To(Qs.r * 255, 0, 255)) * 65536 + Math.round(To(Qs.g * 255, 0, 255)) * 256 + Math.round(To(Qs.b * 255, 0, 255));
	}
	getHexString(e = to) {
		return ("000000" + this.getHex(e).toString(16)).slice(-6);
	}
	getHSL(e, t = ts.workingColorSpace) {
		ts.workingToColorSpace(Qs.copy(this), t);
		let n = Qs.r, r = Qs.g, i = Qs.b, a = Math.max(n, r, i), o = Math.min(n, r, i), s, c, l = (o + a) / 2;
		if (o === a) s = 0, c = 0;
		else {
			let e = a - o;
			switch (c = l <= .5 ? e / (a + o) : e / (2 - a - o), a) {
				case n:
					s = (r - i) / e + (r < i ? 6 : 0);
					break;
				case r:
					s = (i - n) / e + 2;
					break;
				case i: s = (n - r) / e + 4;
			}
			s /= 6;
		}
		return e.h = s, e.s = c, e.l = l, e;
	}
	getRGB(e, t = ts.workingColorSpace) {
		return ts.workingToColorSpace(Qs.copy(this), t), e.r = Qs.r, e.g = Qs.g, e.b = Qs.b, e;
	}
	getStyle(e = to) {
		ts.workingToColorSpace(Qs.copy(this), e);
		let t = Qs.r, n = Qs.g, r = Qs.b;
		return e === "srgb" ? `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})` : `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`;
	}
	offsetHSL(e, t, n) {
		return this.getHSL(Ys), this.setHSL(Ys.h + e, Ys.s + t, Ys.l + n);
	}
	add(e) {
		return this.r += e.r, this.g += e.g, this.b += e.b, this;
	}
	addColors(e, t) {
		return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
	}
	addScalar(e) {
		return this.r += e, this.g += e, this.b += e, this;
	}
	sub(e) {
		return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
	}
	multiply(e) {
		return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
	}
	multiplyScalar(e) {
		return this.r *= e, this.g *= e, this.b *= e, this;
	}
	lerp(e, t) {
		return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
	}
	lerpColors(e, t, n) {
		return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
	}
	lerpHSL(e, t) {
		this.getHSL(Ys), e.getHSL(Xs);
		let n = ko(Ys.h, Xs.h, t), r = ko(Ys.s, Xs.s, t), i = ko(Ys.l, Xs.l, t);
		return this.setHSL(n, r, i), this;
	}
	setFromVector3(e) {
		return this.r = e.x, this.g = e.y, this.b = e.z, this;
	}
	applyMatrix3(e) {
		let t = this.r, n = this.g, r = this.b, i = e.elements;
		return this.r = i[0] * t + i[3] * n + i[6] * r, this.g = i[1] * t + i[4] * n + i[7] * r, this.b = i[2] * t + i[5] * n + i[8] * r, this;
	}
	equals(e) {
		return e.r === this.r && e.g === this.g && e.b === this.b;
	}
	fromArray(e, t = 0) {
		return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
	}
	fromBufferAttribute(e, t) {
		return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
	}
	toJSON() {
		return this.getHex();
	}
	*[Symbol.iterator]() {
		yield this.r, yield this.g, yield this.b;
	}
}, Qs = /*@__PURE__*/ new X();
X.NAMES = Js;
var $s = class e {
	constructor(e, t = 25e-5) {
		this.isFogExp2 = !0, this.name = "", this.color = new X(e), this.density = t;
	}
	clone() {
		return new e(this.color, this.density);
	}
	toJSON() {
		return {
			type: "FogExp2",
			name: this.name,
			color: this.color.getHex(),
			density: this.density
		};
	}
}, ec = class extends Ws {
	constructor() {
		super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Ds(), this.environmentIntensity = 1, this.environmentRotation = new Ds(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	copy(e, t) {
		return super.copy(e, t), this.background = e.background === null ? null : e.background.clone(), this.environment = e.environment === null ? null : e.environment.clone(), this.fog = e.fog === null ? null : e.fog.clone(), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), this.overrideMaterial = e.overrideMaterial === null ? null : e.overrideMaterial.clone(), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return this.fog !== null && (t.object.fog = this.fog.toJSON()), t.object.backgroundBlurriness = this.backgroundBlurriness, t.object.backgroundIntensity = this.backgroundIntensity, t.object.backgroundRotation = this.backgroundRotation.toArray(), t.object.environmentIntensity = this.environmentIntensity, t.object.environmentRotation = this.environmentRotation.toArray(), t;
	}
}, tc = /*@__PURE__*/ new J(), nc = /*@__PURE__*/ new J(), rc = /*@__PURE__*/ new J(), ic = /*@__PURE__*/ new J(), ac = /*@__PURE__*/ new J(), oc = /*@__PURE__*/ new J(), sc = /*@__PURE__*/ new J(), cc = /*@__PURE__*/ new J(), lc = /*@__PURE__*/ new J(), uc = /*@__PURE__*/ new J(), dc = /*@__PURE__*/ new fs(), fc = /*@__PURE__*/ new fs(), pc = /*@__PURE__*/ new fs(), mc = class e {
	constructor(e = new J(), t = new J(), n = new J()) {
		this.a = e, this.b = t, this.c = n;
	}
	static getNormal(e, t, n, r) {
		r.subVectors(n, t), tc.subVectors(e, t), r.cross(tc);
		let i = r.lengthSq();
		return i > 0 ? r.multiplyScalar(1 / Math.sqrt(i)) : r.set(0, 0, 0);
	}
	static getBarycoord(e, t, n, r, i) {
		tc.subVectors(r, t), nc.subVectors(n, t), rc.subVectors(e, t);
		let a = tc.dot(tc), o = tc.dot(nc), s = tc.dot(rc), c = nc.dot(nc), l = nc.dot(rc), u = a * c - o * o;
		if (u === 0) return i.set(0, 0, 0), null;
		let d = 1 / u, f = (c * s - o * l) * d, p = (a * l - o * s) * d;
		return i.set(1 - f - p, p, f);
	}
	static containsPoint(e, t, n, r) {
		return this.getBarycoord(e, t, n, r, ic) !== null && ic.x >= 0 && ic.y >= 0 && ic.x + ic.y <= 1;
	}
	static getInterpolation(e, t, n, r, i, a, o, s) {
		return this.getBarycoord(e, t, n, r, ic) === null ? (s.x = 0, s.y = 0, "z" in s && (s.z = 0), "w" in s && (s.w = 0), null) : (s.setScalar(0), s.addScaledVector(i, ic.x), s.addScaledVector(a, ic.y), s.addScaledVector(o, ic.z), s);
	}
	static getInterpolatedAttribute(e, t, n, r, i, a) {
		return dc.setScalar(0), fc.setScalar(0), pc.setScalar(0), dc.fromBufferAttribute(e, t), fc.fromBufferAttribute(e, n), pc.fromBufferAttribute(e, r), a.setScalar(0), a.addScaledVector(dc, i.x), a.addScaledVector(fc, i.y), a.addScaledVector(pc, i.z), a;
	}
	static isFrontFacing(e, t, n, r) {
		return tc.subVectors(n, t), nc.subVectors(e, t), tc.cross(nc).dot(r) < 0;
	}
	set(e, t, n) {
		return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
	}
	setFromPointsAndIndices(e, t, n, r) {
		return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
	}
	setFromAttributeAndIndices(e, t, n, r) {
		return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, r), this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
	}
	getArea() {
		return tc.subVectors(this.c, this.b), nc.subVectors(this.a, this.b), tc.cross(nc).length() * .5;
	}
	getMidpoint(e) {
		return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
	}
	getNormal(t) {
		return e.getNormal(this.a, this.b, this.c, t);
	}
	getPlane(e) {
		return e.setFromCoplanarPoints(this.a, this.b, this.c);
	}
	getBarycoord(t, n) {
		return e.getBarycoord(t, this.a, this.b, this.c, n);
	}
	getInterpolation(t, n, r, i, a) {
		return e.getInterpolation(t, this.a, this.b, this.c, n, r, i, a);
	}
	containsPoint(t) {
		return e.containsPoint(t, this.a, this.b, this.c);
	}
	isFrontFacing(t) {
		return e.isFrontFacing(this.a, this.b, this.c, t);
	}
	intersectsBox(e) {
		return e.intersectsTriangle(this);
	}
	closestPointToPoint(e, t) {
		let n = this.a, r = this.b, i = this.c, a, o;
		ac.subVectors(r, n), oc.subVectors(i, n), cc.subVectors(e, n);
		let s = ac.dot(cc), c = oc.dot(cc);
		if (s <= 0 && c <= 0) return t.copy(n);
		lc.subVectors(e, r);
		let l = ac.dot(lc), u = oc.dot(lc);
		if (l >= 0 && u <= l) return t.copy(r);
		let d = s * u - l * c;
		if (d <= 0 && s >= 0 && l <= 0 && s - l > 0) return a = s / (s - l), t.copy(n).addScaledVector(ac, a);
		uc.subVectors(e, i);
		let f = ac.dot(uc), p = oc.dot(uc);
		if (p >= 0 && f <= p) return t.copy(i);
		let m = f * c - s * p;
		if (m <= 0 && c >= 0 && p <= 0) return o = c / (c - p), t.copy(n).addScaledVector(oc, o);
		let h = l * p - f * u;
		if (h <= 0 && u - l >= 0 && f - p >= 0) return sc.subVectors(i, r), o = (u - l) / (u - l + (f - p)), t.copy(r).addScaledVector(sc, o);
		let g = 1 / (h + m + d);
		return a = m * g, o = d * g, t.copy(n).addScaledVector(ac, a).addScaledVector(oc, o);
	}
	equals(e) {
		return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
	}
}, hc = class {
	constructor(e = new J(1e400, 1e400, 1e400), t = new J(-1e400, -1e400, -1e400)) {
		this.isBox3 = !0, this.min = e, this.max = t;
	}
	set(e, t) {
		return this.min.copy(e), this.max.copy(t), this;
	}
	setFromArray(e) {
		this.makeEmpty();
		for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(_c.fromArray(e, t));
		return this;
	}
	setFromBufferAttribute(e) {
		this.makeEmpty();
		for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(_c.fromBufferAttribute(e, t));
		return this;
	}
	setFromPoints(e) {
		this.makeEmpty();
		for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
		return this;
	}
	setFromCenterAndSize(e, t) {
		let n = _c.copy(t).multiplyScalar(.5);
		return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
	}
	setFromObject(e, t = !1) {
		return this.makeEmpty(), this.expandByObject(e, t);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.min.copy(e.min), this.max.copy(e.max), this;
	}
	makeEmpty() {
		return this.min.x = this.min.y = this.min.z = 1e400, this.max.x = this.max.y = this.max.z = -1e400, this;
	}
	isEmpty() {
		return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
	}
	getCenter(e) {
		return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(.5);
	}
	getSize(e) {
		return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
	}
	expandByPoint(e) {
		return this.min.min(e), this.max.max(e), this;
	}
	expandByVector(e) {
		return this.min.sub(e), this.max.add(e), this;
	}
	expandByScalar(e) {
		return this.min.addScalar(-e), this.max.addScalar(e), this;
	}
	expandByObject(e, t = !1) {
		e.updateWorldMatrix(!1, !1);
		let n = e.geometry;
		if (n !== void 0) {
			let r = n.getAttribute("position");
			if (t === !0 && r !== void 0 && e.isInstancedMesh !== !0 && e.isBatchedMesh !== !0) for (let t = 0, n = r.count; t < n; t++) e.isMesh === !0 ? e.getVertexPosition(t, _c) : _c.fromBufferAttribute(r, t), _c.applyMatrix4(e.matrixWorld), this.expandByPoint(_c);
			else e.boundingBox === void 0 ? (n.boundingBox === null && n.computeBoundingBox(), vc.copy(n.boundingBox)) : (e.boundingBox === null && e.computeBoundingBox(), vc.copy(e.boundingBox)), vc.applyMatrix4(e.matrixWorld), this.union(vc);
		}
		let r = e.children;
		for (let e = 0, n = r.length; e < n; e++) this.expandByObject(r[e], t);
		return this;
	}
	containsPoint(e) {
		return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
	}
	containsBox(e) {
		return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
	}
	getParameter(e, t) {
		return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
	}
	intersectsBox(e) {
		return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
	}
	intersectsSphere(e) {
		return this.clampPoint(e.center, _c), _c.distanceToSquared(e.center) <= e.radius * e.radius;
	}
	intersectsPlane(e) {
		let t, n;
		return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
	}
	intersectsTriangle(e) {
		if (this.isEmpty()) return !1;
		this.getCenter(Tc), Ec.subVectors(this.max, Tc), yc.subVectors(e.a, Tc), bc.subVectors(e.b, Tc), xc.subVectors(e.c, Tc), Sc.subVectors(bc, yc), Cc.subVectors(xc, bc), wc.subVectors(yc, xc);
		let t = [
			0,
			-Sc.z,
			Sc.y,
			0,
			-Cc.z,
			Cc.y,
			0,
			-wc.z,
			wc.y,
			Sc.z,
			0,
			-Sc.x,
			Cc.z,
			0,
			-Cc.x,
			wc.z,
			0,
			-wc.x,
			-Sc.y,
			Sc.x,
			0,
			-Cc.y,
			Cc.x,
			0,
			-wc.y,
			wc.x,
			0
		];
		return !kc(t, yc, bc, xc, Ec) || (t = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], !kc(t, yc, bc, xc, Ec)) ? !1 : (Dc.crossVectors(Sc, Cc), t = [
			Dc.x,
			Dc.y,
			Dc.z
		], kc(t, yc, bc, xc, Ec));
	}
	clampPoint(e, t) {
		return t.copy(e).clamp(this.min, this.max);
	}
	distanceToPoint(e) {
		return this.clampPoint(e, _c).distanceTo(e);
	}
	getBoundingSphere(e) {
		return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(_c).length() * .5), e;
	}
	intersect(e) {
		return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
	}
	union(e) {
		return this.min.min(e.min), this.max.max(e.max), this;
	}
	applyMatrix4(e) {
		return this.isEmpty() || (gc[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), gc[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), gc[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), gc[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), gc[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), gc[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), gc[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), gc[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(gc)), this;
	}
	translate(e) {
		return this.min.add(e), this.max.add(e), this;
	}
	equals(e) {
		return e.min.equals(this.min) && e.max.equals(this.max);
	}
	toJSON() {
		return {
			min: this.min.toArray(),
			max: this.max.toArray()
		};
	}
	fromJSON(e) {
		return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
	}
}, gc = [
	/*@__PURE__*/ new J(),
	/*@__PURE__*/ new J(),
	/*@__PURE__*/ new J(),
	/*@__PURE__*/ new J(),
	/*@__PURE__*/ new J(),
	/*@__PURE__*/ new J(),
	/*@__PURE__*/ new J(),
	/*@__PURE__*/ new J()
], _c = /*@__PURE__*/ new J(), vc = /*@__PURE__*/ new hc(), yc = /*@__PURE__*/ new J(), bc = /*@__PURE__*/ new J(), xc = /*@__PURE__*/ new J(), Sc = /*@__PURE__*/ new J(), Cc = /*@__PURE__*/ new J(), wc = /*@__PURE__*/ new J(), Tc = /*@__PURE__*/ new J(), Ec = /*@__PURE__*/ new J(), Dc = /*@__PURE__*/ new J(), Oc = /*@__PURE__*/ new J();
function kc(e, t, n, r, i) {
	for (let a = 0, o = e.length - 3; a <= o; a += 3) {
		Oc.fromArray(e, a);
		let o = i.x * Math.abs(Oc.x) + i.y * Math.abs(Oc.y) + i.z * Math.abs(Oc.z), s = t.dot(Oc), c = n.dot(Oc), l = r.dot(Oc);
		if (Math.max(-Math.max(s, c, l), Math.min(s, c, l)) > o) return !1;
	}
	return !0;
}
var Ac = /*@__PURE__*/ new J(), jc = /*@__PURE__*/ new q(), Mc = 0, Nc = class extends yo {
	constructor(e, t, n = !1) {
		if (super(), Array.isArray(e)) throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");
		this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: Mc++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e === void 0 ? 0 : e.length / t, this.normalized = n, this.usage = oo, this.updateRanges = [], this.gpuType = qi, this.version = 0, this._normalizationScale = e === void 0 ? void 0 : Wo(e);
	}
	onUploadCallback() {}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	setUsage(e) {
		return this.usage = e, this;
	}
	addUpdateRange(e, t) {
		this.updateRanges.push({
			start: e,
			count: t
		});
	}
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	copy(e) {
		return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this._normalizationScale = e._normalizationScale, this;
	}
	copyAt(e, t, n) {
		e *= this.itemSize, n *= t.itemSize;
		for (let r = 0, i = this.itemSize; r < i; r++) this.array[e + r] = t.array[n + r];
		return this;
	}
	copyArray(e) {
		return this.array.set(e), this;
	}
	applyMatrix3(e) {
		if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) jc.fromBufferAttribute(this, t), jc.applyMatrix3(e), this.setXY(t, jc.x, jc.y);
		else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) Ac.fromBufferAttribute(this, t), Ac.applyMatrix3(e), this.setXYZ(t, Ac.x, Ac.y, Ac.z);
		return this;
	}
	applyMatrix4(e) {
		for (let t = 0, n = this.count; t < n; t++) Ac.fromBufferAttribute(this, t), Ac.applyMatrix4(e), this.setXYZ(t, Ac.x, Ac.y, Ac.z);
		return this;
	}
	applyNormalMatrix(e) {
		for (let t = 0, n = this.count; t < n; t++) Ac.fromBufferAttribute(this, t), Ac.applyNormalMatrix(e), this.setXYZ(t, Ac.x, Ac.y, Ac.z);
		return this;
	}
	transformDirection(e) {
		for (let t = 0, n = this.count; t < n; t++) Ac.fromBufferAttribute(this, t), Ac.transformDirection(e), this.setXYZ(t, Ac.x, Ac.y, Ac.z);
		return this;
	}
	set(e, t = 0) {
		return this.array.set(e, t), this;
	}
	getComponent(e, t) {
		let n = this.array[e * this.itemSize + t];
		return this.normalized && (n = this._denormalize(n)), n;
	}
	setComponent(e, t, n) {
		return this.normalized && (n = this._normalize(n)), this.array[e * this.itemSize + t] = n, this;
	}
	getX(e) {
		let t = this.array[e * this.itemSize];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	setX(e, t) {
		return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize] = t, this;
	}
	getY(e) {
		let t = this.array[e * this.itemSize + 1];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	setY(e, t) {
		return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 1] = t, this;
	}
	getZ(e) {
		let t = this.array[e * this.itemSize + 2];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	setZ(e, t) {
		return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 2] = t, this;
	}
	getW(e) {
		let t = this.array[e * this.itemSize + 3];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	setW(e, t) {
		return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 3] = t, this;
	}
	setXY(e, t, n) {
		return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n)), this.array[e + 0] = t, this.array[e + 1] = n, this;
	}
	setXYZ(e, t, n, r) {
		return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n), r = this._normalize(r)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this;
	}
	setXYZW(e, t, n, r, i) {
		return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n), r = this._normalize(r), i = this._normalize(i)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this.array[e + 3] = i, this;
	}
	onUpload(e) {
		return this.onUploadCallback = e, this;
	}
	clone() {
		return new this.constructor(this.array, this.itemSize).copy(this);
	}
	toJSON() {
		let e = {
			itemSize: this.itemSize,
			type: this.array.constructor.name,
			array: Array.from(this.array),
			normalized: this.normalized
		};
		return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	_denormalize(e) {
		let t = this._normalizationScale;
		return t === void 0 ? Go(e, this.array) : Math.max(e / t, -1);
	}
	_normalize(e) {
		let t = this._normalizationScale;
		return t === void 0 ? Ko(e, this.array) : Math.round(e * t);
	}
}, Pc = class extends Nc {
	constructor(e, t, n) {
		super(new Uint16Array(e), t, n);
	}
}, Fc = class extends Nc {
	constructor(e, t, n) {
		super(new Uint32Array(e), t, n);
	}
}, Z = class extends Nc {
	constructor(e, t, n) {
		super(new Float32Array(e), t, n);
	}
}, Ic = /*@__PURE__*/ new hc(), Lc = /*@__PURE__*/ new J(), Rc = /*@__PURE__*/ new J(), zc = class {
	constructor(e = new J(), t = -1) {
		this.isSphere = !0, this.center = e, this.radius = t;
	}
	set(e, t) {
		return this.center.copy(e), this.radius = t, this;
	}
	setFromPoints(e, t) {
		let n = this.center;
		t === void 0 ? Ic.setFromPoints(e).getCenter(n) : n.copy(t);
		let r = 0;
		for (let t = 0, i = e.length; t < i; t++) r = Math.max(r, n.distanceToSquared(e[t]));
		return this.radius = Math.sqrt(r), this;
	}
	copy(e) {
		return this.center.copy(e.center), this.radius = e.radius, this;
	}
	isEmpty() {
		return this.radius < 0;
	}
	makeEmpty() {
		return this.center.set(0, 0, 0), this.radius = -1, this;
	}
	containsPoint(e) {
		return e.distanceToSquared(this.center) <= this.radius * this.radius;
	}
	distanceToPoint(e) {
		return e.distanceTo(this.center) - this.radius;
	}
	intersectsSphere(e) {
		let t = this.radius + e.radius;
		return e.center.distanceToSquared(this.center) <= t * t;
	}
	intersectsBox(e) {
		return e.intersectsSphere(this);
	}
	intersectsPlane(e) {
		return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
	}
	clampPoint(e, t) {
		let n = this.center.distanceToSquared(e);
		return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
	}
	getBoundingBox(e) {
		return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
	}
	applyMatrix4(e) {
		return this.center.applyMatrix4(e), this.radius *= e.getMaxScaleOnAxis(), this;
	}
	translate(e) {
		return this.center.add(e), this;
	}
	expandByPoint(e) {
		if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
		Lc.subVectors(e, this.center);
		let t = Lc.lengthSq();
		if (t > this.radius * this.radius) {
			let e = Math.sqrt(t), n = (e - this.radius) * .5;
			this.center.addScaledVector(Lc, n / e), this.radius += n;
		}
		return this;
	}
	union(e) {
		return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (Rc.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Lc.copy(e.center).add(Rc)), this.expandByPoint(Lc.copy(e.center).sub(Rc))), this);
	}
	equals(e) {
		return e.center.equals(this.center) && e.radius === this.radius;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	toJSON() {
		return {
			radius: this.radius,
			center: this.center.toArray()
		};
	}
	fromJSON(e) {
		return this.radius = e.radius, this.center.fromArray(e.center), this;
	}
}, Bc = 0, Vc = /*@__PURE__*/ new _s(), Hc = /*@__PURE__*/ new Ws(), Uc = /*@__PURE__*/ new J(), Wc = /*@__PURE__*/ new hc(), Gc = /*@__PURE__*/ new hc(), Kc = /*@__PURE__*/ new J(), qc = class e extends yo {
	constructor() {
		super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Bc++ }), this.uuid = wo(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
			start: 0,
			count: 1e400
		}, this.userData = {}, this._transformed = !1;
	}
	getIndex() {
		return this.index;
	}
	setIndex(e) {
		return this.index = Array.isArray(e) ? new (co(e) ? Fc : Pc)(e, 1) : e, this;
	}
	setIndirect(e, t = 0) {
		return this.indirect = e, this.indirectOffset = t, this;
	}
	getIndirect() {
		return this.indirect;
	}
	getAttribute(e) {
		return this.attributes[e];
	}
	setAttribute(e, t) {
		return this.attributes[e] = t, this;
	}
	deleteAttribute(e) {
		return delete this.attributes[e], this;
	}
	hasAttribute(e) {
		return this.attributes[e] !== void 0;
	}
	addGroup(e, t, n = 0) {
		this.groups.push({
			start: e,
			count: t,
			materialIndex: n
		});
	}
	clearGroups() {
		this.groups = [];
	}
	setDrawRange(e, t) {
		this.drawRange.start = e, this.drawRange.count = t;
	}
	applyMatrix4(e) {
		let t = this.attributes.position;
		t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
		let n = this.attributes.normal;
		if (n !== void 0) {
			let t = new Y().getNormalMatrix(e);
			n.applyNormalMatrix(t), n.needsUpdate = !0;
		}
		let r = this.attributes.tangent;
		return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this;
	}
	applyQuaternion(e) {
		return Vc.makeRotationFromQuaternion(e), this.applyMatrix4(Vc), this;
	}
	rotateX(e) {
		return Vc.makeRotationX(e), this.applyMatrix4(Vc), this;
	}
	rotateY(e) {
		return Vc.makeRotationY(e), this.applyMatrix4(Vc), this;
	}
	rotateZ(e) {
		return Vc.makeRotationZ(e), this.applyMatrix4(Vc), this;
	}
	translate(e, t, n) {
		return Vc.makeTranslation(e, t, n), this.applyMatrix4(Vc), this;
	}
	scale(e, t, n) {
		return Vc.makeScale(e, t, n), this.applyMatrix4(Vc), this;
	}
	lookAt(e) {
		return Hc.lookAt(e), Hc.updateMatrix(), this.applyMatrix4(Hc.matrix), this;
	}
	center() {
		return this.computeBoundingBox(), this.boundingBox.getCenter(Uc).negate(), this.translate(Uc.x, Uc.y, Uc.z), this;
	}
	setFromPoints(e) {
		let t = this.getAttribute("position");
		if (t === void 0) {
			let t = [];
			for (let n = 0, r = e.length; n < r; n++) {
				let r = e[n];
				t.push(r.x, r.y, r.z || 0);
			}
			this.setAttribute("position", new Z(t, 3));
		} else {
			let n = Math.min(e.length, t.count);
			for (let r = 0; r < n; r++) {
				let n = e[r];
				t.setXYZ(r, n.x, n.y, n.z || 0);
			}
			e.length > t.count && G("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
		}
		return this;
	}
	computeBoundingBox() {
		this.boundingBox === null && (this.boundingBox = new hc());
		let e = this.attributes.position, t = this.morphAttributes.position;
		if (e && e.isGLBufferAttribute) K("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new J(-1e400, -1e400, -1e400), new J(1e400, 1e400, 1e400));
		else {
			if (e !== void 0) {
				if (this.boundingBox.setFromBufferAttribute(e), t) for (let e = 0, n = t.length; e < n; e++) {
					let n = t[e];
					Wc.setFromBufferAttribute(n), this.morphTargetsRelative ? (Kc.addVectors(this.boundingBox.min, Wc.min), this.boundingBox.expandByPoint(Kc), Kc.addVectors(this.boundingBox.max, Wc.max), this.boundingBox.expandByPoint(Kc)) : (this.boundingBox.expandByPoint(Wc.min), this.boundingBox.expandByPoint(Wc.max));
				}
			} else this.boundingBox.makeEmpty();
			(isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && K("BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The \"position\" attribute is likely to have NaN values.", this);
		}
	}
	computeBoundingSphere() {
		this.boundingSphere === null && (this.boundingSphere = new zc());
		let e = this.attributes.position, t = this.morphAttributes.position;
		if (e && e.isGLBufferAttribute) K("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new J(), 1e400);
		else if (e) {
			let n = this.boundingSphere.center;
			if (Wc.setFromBufferAttribute(e), t) for (let e = 0, n = t.length; e < n; e++) {
				let n = t[e];
				Gc.setFromBufferAttribute(n), this.morphTargetsRelative ? (Kc.addVectors(Wc.min, Gc.min), Wc.expandByPoint(Kc), Kc.addVectors(Wc.max, Gc.max), Wc.expandByPoint(Kc)) : (Wc.expandByPoint(Gc.min), Wc.expandByPoint(Gc.max));
			}
			Wc.getCenter(n);
			let r = 0;
			for (let t = 0, i = e.count; t < i; t++) Kc.fromBufferAttribute(e, t), r = Math.max(r, n.distanceToSquared(Kc));
			if (t) for (let i = 0, a = t.length; i < a; i++) {
				let a = t[i], o = this.morphTargetsRelative;
				for (let t = 0, i = a.count; t < i; t++) Kc.fromBufferAttribute(a, t), o && (Uc.fromBufferAttribute(e, t), Kc.add(Uc)), r = Math.max(r, n.distanceToSquared(Kc));
			}
			this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && K("BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The \"position\" attribute is likely to have NaN values.", this);
		}
	}
	computeTangents() {
		let e = this.index, t = this.attributes;
		if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
			K("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
			return;
		}
		let n = t.position, r = t.normal, i = t.uv, a = this.getAttribute("tangent");
		(a === void 0 || a.count !== n.count) && (a = new Nc(new Float32Array(4 * n.count), 4), this.setAttribute("tangent", a));
		let o = [], s = [], c = new Uint8Array(n.count);
		for (let e = 0; e < n.count; e++) o[e] = new J(), s[e] = new J();
		let l = new J(), u = new J(), d = new J(), f = new q(), p = new q(), m = new q(), h = new J(), g = new J();
		function _(e, t, r) {
			c[e] = c[t] = c[r] = 1, l.fromBufferAttribute(n, e), u.fromBufferAttribute(n, t), d.fromBufferAttribute(n, r), f.fromBufferAttribute(i, e), p.fromBufferAttribute(i, t), m.fromBufferAttribute(i, r), u.sub(l), d.sub(l), p.sub(f), m.sub(f);
			let a = 1 / (p.x * m.y - m.x * p.y);
			isFinite(a) && (h.copy(u).multiplyScalar(m.y).addScaledVector(d, -p.y).multiplyScalar(a), g.copy(d).multiplyScalar(p.x).addScaledVector(u, -m.x).multiplyScalar(a), o[e].add(h), o[t].add(h), o[r].add(h), s[e].add(g), s[t].add(g), s[r].add(g));
		}
		let v = this.groups;
		v.length === 0 && (v = [{
			start: 0,
			count: e.count
		}]);
		for (let t = 0, n = v.length; t < n; ++t) {
			let n = v[t], r = n.start, i = n.count;
			for (let t = r, n = r + i; t < n; t += 3) _(e.getX(t + 0), e.getX(t + 1), e.getX(t + 2));
		}
		let y = new J(), b = new J(), x = new J(), S = new J();
		function C(e) {
			x.fromBufferAttribute(r, e), S.copy(x);
			let t = o[e];
			y.copy(t), y.sub(x.multiplyScalar(x.dot(t))).normalize(), b.crossVectors(S, t);
			let n = b.dot(s[e]) < 0 ? -1 : 1;
			a.setXYZW(e, y.x, y.y, y.z, n);
		}
		for (let e = 0, t = n.count; e < t; ++e) c[e] && C(e);
		this._transformed = !0;
	}
	computeVertexNormals() {
		let e = this.index, t = this.getAttribute("position");
		if (t !== void 0) {
			let n = this.getAttribute("normal");
			if (n === void 0 || n.count !== t.count) n = new Nc(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
			else for (let e = 0, t = n.count; e < t; e++) n.setXYZ(e, 0, 0, 0);
			let r = new J(), i = new J(), a = new J(), o = new J(), s = new J(), c = new J(), l = new J(), u = new J();
			if (e) for (let d = 0, f = e.count; d < f; d += 3) {
				let f = e.getX(d + 0), p = e.getX(d + 1), m = e.getX(d + 2);
				r.fromBufferAttribute(t, f), i.fromBufferAttribute(t, p), a.fromBufferAttribute(t, m), l.subVectors(a, i), u.subVectors(r, i), l.cross(u), o.fromBufferAttribute(n, f), s.fromBufferAttribute(n, p), c.fromBufferAttribute(n, m), o.add(l), s.add(l), c.add(l), n.setXYZ(f, o.x, o.y, o.z), n.setXYZ(p, s.x, s.y, s.z), n.setXYZ(m, c.x, c.y, c.z);
			}
			else for (let e = 0, o = t.count; e < o; e += 3) r.fromBufferAttribute(t, e + 0), i.fromBufferAttribute(t, e + 1), a.fromBufferAttribute(t, e + 2), l.subVectors(a, i), u.subVectors(r, i), l.cross(u), n.setXYZ(e + 0, l.x, l.y, l.z), n.setXYZ(e + 1, l.x, l.y, l.z), n.setXYZ(e + 2, l.x, l.y, l.z);
			this.normalizeNormals(), n.needsUpdate = !0;
		}
	}
	normalizeNormals() {
		let e = this.attributes.normal;
		for (let t = 0, n = e.count; t < n; t++) Kc.fromBufferAttribute(e, t), Kc.normalize(), e.setXYZ(t, Kc.x, Kc.y, Kc.z);
	}
	toNonIndexed() {
		function t(e, t) {
			let n = e.array, r = e.itemSize, i = e.normalized, a = new n.constructor(t.length * r), o = 0, s = 0;
			for (let i = 0, c = t.length; i < c; i++) {
				o = e.isInterleavedBufferAttribute ? t[i] * e.data.stride + e.offset : t[i] * r;
				for (let e = 0; e < r; e++) a[s++] = n[o++];
			}
			return new Nc(a, r, i);
		}
		if (this.index === null) return G("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
		let n = new e(), r = this.index.array, i = this.attributes;
		for (let e in i) {
			let a = t(i[e], r);
			n.setAttribute(e, a);
		}
		let a = this.morphAttributes;
		for (let e in a) {
			let i = [], o = a[e];
			for (let e = 0, n = o.length; e < n; e++) {
				let n = t(o[e], r);
				i.push(n);
			}
			n.morphAttributes[e] = i;
		}
		n.morphTargetsRelative = this.morphTargetsRelative;
		let o = this.groups;
		for (let e = 0, t = o.length; e < t; e++) {
			let t = o[e];
			n.addGroup(t.start, t.count, t.materialIndex);
		}
		return n;
	}
	toJSON() {
		let e = { metadata: {
			version: 4.7,
			type: "BufferGeometry",
			generator: "BufferGeometry.toJSON"
		} };
		if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== !0) {
			let t = this.parameters;
			for (let n in t) t[n] !== void 0 && (e[n] = t[n]);
			return e;
		}
		e.data = { attributes: {} };
		let t = this.index;
		t !== null && (e.data.index = {
			type: t.array.constructor.name,
			array: Array.prototype.slice.call(t.array)
		});
		let n = this.attributes;
		for (let t in n) {
			let r = n[t];
			e.data.attributes[t] = r.toJSON(e.data);
		}
		let r = {}, i = !1;
		for (let t in this.morphAttributes) {
			let n = this.morphAttributes[t], a = [];
			for (let t = 0, r = n.length; t < r; t++) {
				let r = n[t];
				a.push(r.toJSON(e.data));
			}
			a.length > 0 && (r[t] = a, i = !0);
		}
		i && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
		let a = this.groups;
		a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
		let o = this.boundingSphere;
		return o !== null && (e.data.boundingSphere = o.toJSON()), e;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
		let t = {};
		this.name = e.name;
		let n = e.index;
		n !== null && this.setIndex(n.clone());
		let r = e.attributes;
		for (let e in r) {
			let n = r[e];
			this.setAttribute(e, n.clone(t));
		}
		let i = e.morphAttributes;
		for (let e in i) {
			let n = [], r = i[e];
			for (let e = 0, i = r.length; e < i; e++) n.push(r[e].clone(t));
			this.morphAttributes[e] = n;
		}
		this.morphTargetsRelative = e.morphTargetsRelative;
		let a = e.groups;
		for (let e = 0, t = a.length; e < t; e++) {
			let t = a[e];
			this.addGroup(t.start, t.count, t.materialIndex);
		}
		let o = e.boundingBox;
		o !== null && (this.boundingBox = o.clone());
		let s = e.boundingSphere;
		return s !== null && (this.boundingSphere = s.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
}, Jc = class {
	constructor(e, t) {
		this.isInterleavedBuffer = !0, this.array = e, this.stride = t, this.count = e === void 0 ? 0 : e.length / t, this.usage = oo, this.updateRanges = [], this.version = 0, this.uuid = wo();
	}
	onUploadCallback() {}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	setUsage(e) {
		return this.usage = e, this;
	}
	addUpdateRange(e, t) {
		this.updateRanges.push({
			start: e,
			count: t
		});
	}
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	copy(e) {
		return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
	}
	copyAt(e, t, n) {
		e *= this.stride, n *= t.stride;
		for (let r = 0, i = this.stride; r < i; r++) this.array[e + r] = t.array[n + r];
		return this;
	}
	set(e, t = 0) {
		return this.array.set(e, t), this;
	}
	clone(e) {
		e.arrayBuffers === void 0 && (e.arrayBuffers = {});
		let t = Yc(this.array);
		e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = this.array.slice(0).buffer);
		let n = new this.array.constructor(e.arrayBuffers[t]), r = new this.constructor(n, this.stride);
		return r.setUsage(this.usage), r;
	}
	onUpload(e) {
		return this.onUploadCallback = e, this;
	}
	toJSON(e) {
		e.arrayBuffers === void 0 && (e.arrayBuffers = {});
		let t = Yc(this.array);
		e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = Array.from(new Uint32Array(this.array.slice(0).buffer)));
		let n = {
			uuid: this.uuid,
			buffer: t,
			type: this.array.constructor.name,
			stride: this.stride
		};
		return n.usage = this.usage, n;
	}
};
function Yc(e) {
	return e.buffer._uuid === void 0 && (e.buffer._uuid = wo()), e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer._uuid : e.buffer._uuid + ":" + e.byteOffset + ":" + e.byteLength;
}
var Xc = /*@__PURE__*/ new J(), Zc = class e {
	constructor(e, t, n, r = !1) {
		this.isInterleavedBufferAttribute = !0, this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = r, this._normalizationScale = e === void 0 ? void 0 : Wo(e.array);
	}
	get count() {
		return this.data.count;
	}
	get array() {
		return this.data.array;
	}
	set needsUpdate(e) {
		this.data.needsUpdate = e;
	}
	applyMatrix4(e) {
		for (let t = 0, n = this.data.count; t < n; t++) Xc.fromBufferAttribute(this, t), Xc.applyMatrix4(e), this.setXYZ(t, Xc.x, Xc.y, Xc.z);
		return this;
	}
	applyNormalMatrix(e) {
		for (let t = 0, n = this.count; t < n; t++) Xc.fromBufferAttribute(this, t), Xc.applyNormalMatrix(e), this.setXYZ(t, Xc.x, Xc.y, Xc.z);
		return this;
	}
	transformDirection(e) {
		for (let t = 0, n = this.count; t < n; t++) Xc.fromBufferAttribute(this, t), Xc.transformDirection(e), this.setXYZ(t, Xc.x, Xc.y, Xc.z);
		return this;
	}
	getComponent(e, t) {
		let n = this.array[e * this.data.stride + this.offset + t];
		return this.normalized && (n = this._denormalize(n)), n;
	}
	setComponent(e, t, n) {
		return this.normalized && (n = this._normalize(n)), this.data.array[e * this.data.stride + this.offset + t] = n, this;
	}
	setX(e, t) {
		return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset] = t, this;
	}
	setY(e, t) {
		return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
	}
	setZ(e, t) {
		return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
	}
	setW(e, t) {
		return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
	}
	getX(e) {
		let t = this.data.array[e * this.data.stride + this.offset];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	getY(e) {
		let t = this.data.array[e * this.data.stride + this.offset + 1];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	getZ(e) {
		let t = this.data.array[e * this.data.stride + this.offset + 2];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	getW(e) {
		let t = this.data.array[e * this.data.stride + this.offset + 3];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	setXY(e, t, n) {
		return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this;
	}
	setXYZ(e, t, n, r) {
		return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n), r = this._normalize(r)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = r, this;
	}
	setXYZW(e, t, n, r, i) {
		return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n), r = this._normalize(r), i = this._normalize(i)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = r, this.data.array[e + 3] = i, this;
	}
	clone(t) {
		if (t === void 0) {
			mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
			let e = [];
			for (let t = 0; t < this.count; t++) {
				let n = t * this.data.stride + this.offset;
				for (let t = 0; t < this.itemSize; t++) e.push(this.data.array[n + t]);
			}
			return new Nc(new this.array.constructor(e), this.itemSize, this.normalized);
		}
		return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new e(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
	}
	toJSON(e) {
		if (e === void 0) {
			mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
			let e = [];
			for (let t = 0; t < this.count; t++) {
				let n = t * this.data.stride + this.offset;
				for (let t = 0; t < this.itemSize; t++) e.push(this.data.array[n + t]);
			}
			return {
				itemSize: this.itemSize,
				type: this.array.constructor.name,
				array: e,
				normalized: this.normalized
			};
		}
		return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), {
			isInterleavedBufferAttribute: !0,
			itemSize: this.itemSize,
			data: this.data.uuid,
			offset: this.offset,
			normalized: this.normalized
		};
	}
	_denormalize(e) {
		let t = this._normalizationScale;
		return t === void 0 ? Go(e, this.data.array) : Math.max(e / t, -1);
	}
	_normalize(e) {
		let t = this._normalizationScale;
		return t === void 0 ? Ko(e, this.data.array) : Math.round(e * t);
	}
}, Qc = /*@__PURE__*/ new J(), $c = /*@__PURE__*/ new J(), el = /*@__PURE__*/ new Y(), tl = class {
	constructor(e = new J(1, 0, 0), t = 0) {
		this.isPlane = !0, this.normal = e, this.constant = t;
	}
	set(e, t) {
		return this.normal.copy(e), this.constant = t, this;
	}
	setComponents(e, t, n, r) {
		return this.normal.set(e, t, n), this.constant = r, this;
	}
	setFromNormalAndCoplanarPoint(e, t) {
		return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
	}
	setFromCoplanarPoints(e, t, n) {
		let r = Qc.subVectors(n, t).cross($c.subVectors(e, t)).normalize();
		return this.setFromNormalAndCoplanarPoint(r, e), this;
	}
	copy(e) {
		return this.normal.copy(e.normal), this.constant = e.constant, this;
	}
	normalize() {
		let e = 1 / this.normal.length();
		return this.normal.multiplyScalar(e), this.constant *= e, this;
	}
	negate() {
		return this.constant *= -1, this.normal.negate(), this;
	}
	distanceToPoint(e) {
		return this.normal.dot(e) + this.constant;
	}
	distanceToSphere(e) {
		return this.distanceToPoint(e.center) - e.radius;
	}
	projectPoint(e, t) {
		return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
	}
	intersectLine(e, t, n = !0) {
		let r = e.delta(Qc), i = this.normal.dot(r);
		if (i === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
		let a = -(e.start.dot(this.normal) + this.constant) / i;
		return n === !0 && (a < 0 || a > 1) ? null : t.copy(e.start).addScaledVector(r, a);
	}
	intersectsLine(e) {
		let t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
		return t < 0 && n > 0 || n < 0 && t > 0;
	}
	intersectsBox(e) {
		return e.intersectsPlane(this);
	}
	intersectsSphere(e) {
		return e.intersectsPlane(this);
	}
	coplanarPoint(e) {
		return e.copy(this.normal).multiplyScalar(-this.constant);
	}
	applyMatrix4(e, t) {
		let n = t || el.getNormalMatrix(e), r = this.coplanarPoint(Qc).applyMatrix4(e), i = this.normal.applyMatrix3(n).normalize();
		return this.constant = -r.dot(i), this;
	}
	translate(e) {
		return this.constant -= e.dot(this.normal), this;
	}
	equals(e) {
		return e.normal.equals(this.normal) && e.constant === this.constant;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	toJSON() {
		return {
			normal: this.normal.toArray(),
			constant: this.constant
		};
	}
	fromJSON(e) {
		return this.normal.fromArray(e.normal), this.constant = e.constant, this;
	}
}, nl = 0, rl = class extends yo {
	constructor() {
		super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: nl++ }), this.uuid = wo(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new X(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = ao, this.stencilZFail = ao, this.stencilZPass = ao, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
	}
	get alphaTest() {
		return this._alphaTest;
	}
	set alphaTest(e) {
		this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
	}
	onBeforeRender() {}
	onBeforeCompile() {}
	customProgramCacheKey() {
		return this.onBeforeCompile.toString();
	}
	setValues(e) {
		if (e !== void 0) for (let t in e) {
			let n = e[t];
			if (n === void 0) {
				G(`Material: parameter '${t}' has value of undefined.`);
				continue;
			}
			let r = this[t];
			r === void 0 ? G(`Material: '${t}' is not a property of THREE.${this.type}.`) : r && r.isColor ? r.set(n) : r && r.isVector2 && n && n.isVector2 || r && r.isEuler && n && n.isEuler || r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[t] = n;
		}
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		t && (e = {
			textures: {},
			images: {}
		});
		let n = { metadata: {
			version: 4.7,
			type: "Material",
			generator: "Material.toJSON"
		} };
		n.uuid = this.uuid, n.type = this.type, n.blending = this.blending, n.side = this.side, n.shadowSide = this.shadowSide, n.vertexColors = this.vertexColors, n.opacity = this.opacity, n.transparent = this.transparent, n.blendSrc = this.blendSrc, n.blendDst = this.blendDst, n.blendEquation = this.blendEquation, n.blendSrcAlpha = this.blendSrcAlpha, n.blendDstAlpha = this.blendDstAlpha, n.blendEquationAlpha = this.blendEquationAlpha, n.blendColor = this.blendColor.getHex(), n.blendAlpha = this.blendAlpha, n.depthFunc = this.depthFunc, n.depthTest = this.depthTest, n.depthWrite = this.depthWrite, n.colorWrite = this.colorWrite, n.clipIntersection = this.clipIntersection, n.clipShadows = this.clipShadows, n.stencilWriteMask = this.stencilWriteMask, n.stencilFunc = this.stencilFunc, n.stencilRef = this.stencilRef, n.stencilFuncMask = this.stencilFuncMask, n.stencilFail = this.stencilFail, n.stencilZFail = this.stencilZFail, n.stencilZPass = this.stencilZPass, n.stencilWrite = this.stencilWrite, n.polygonOffset = this.polygonOffset, n.polygonOffsetFactor = this.polygonOffsetFactor, n.polygonOffsetUnits = this.polygonOffsetUnits, n.dithering = this.dithering, n.alphaTest = this.alphaTest, n.alphaHash = this.alphaHash, n.alphaToCoverage = this.alphaToCoverage, n.premultipliedAlpha = this.premultipliedAlpha, n.forceSinglePass = this.forceSinglePass, n.allowOverride = this.allowOverride, n.visible = this.visible, n.toneMapped = this.toneMapped, n.name = this.name, this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (n.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (n.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (n.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (n.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (n.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (n.clippingPlanes = this.clippingPlanes.map((e) => e.toJSON())), this.rotation !== void 0 && (n.rotation = this.rotation), this.depthPacking !== void 0 && (n.depthPacking = this.depthPacking), this.linewidth !== void 0 && (n.linewidth = this.linewidth), this.linecap !== void 0 && (n.linecap = this.linecap), this.linejoin !== void 0 && (n.linejoin = this.linejoin), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.wireframe !== void 0 && (n.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (n.flatShading = this.flatShading), this.fog !== void 0 && (n.fog = this.fog), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
		function r(e) {
			let t = [];
			for (let n in e) {
				let r = e[n];
				delete r.metadata, t.push(r);
			}
			return t;
		}
		if (t) {
			let t = r(e.textures), i = r(e.images);
			t.length > 0 && (n.textures = t), i.length > 0 && (n.images = i);
		}
		return n;
	}
	fromJSON(e, t) {
		if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new X().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum), e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1]), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((e) => new tl().fromJSON(e))), e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection), e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows), e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.linecap !== void 0 && (this.linecap = e.linecap), e.linejoin !== void 0 && (this.linejoin = e.linejoin), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (this.vertexColors = typeof e.vertexColors == "number" ? e.vertexColors > 0 : e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
			let t = e.normalScale;
			Array.isArray(t) === !1 && (t = [t, t]), this.normalScale = new q().fromArray(t);
		}
		return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new q().fromArray(e.clearcoatNormalScale)), e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
		let t = e.clippingPlanes, n = null;
		if (t !== null) {
			let e = t.length;
			n = Array(e);
			for (let r = 0; r !== e; ++r) n[r] = t[r].clone();
		}
		return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
}, il = class extends rl {
	constructor(e) {
		super(), this.isSpriteMaterial = !0, this.type = "SpriteMaterial", this.color = new X(0xffffff), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
	}
}, al, ol = /*@__PURE__*/ new J(), sl = /*@__PURE__*/ new J(), cl = /*@__PURE__*/ new J(), ll = /*@__PURE__*/ new q(), ul = /*@__PURE__*/ new q(), dl = /*@__PURE__*/ new _s(), fl = /*@__PURE__*/ new J(), pl = /*@__PURE__*/ new J(), ml = /*@__PURE__*/ new J(), hl = /*@__PURE__*/ new q(), gl = /*@__PURE__*/ new q(), _l = /*@__PURE__*/ new q(), vl = class extends Ws {
	constructor(e = new il()) {
		if (super(), this.isSprite = !0, this.type = "Sprite", al === void 0) {
			al = new qc();
			let e = new Jc(new Float32Array([
				-.5,
				-.5,
				0,
				0,
				0,
				.5,
				-.5,
				0,
				1,
				0,
				.5,
				.5,
				0,
				1,
				1,
				-.5,
				.5,
				0,
				0,
				1
			]), 5);
			al.setIndex([
				0,
				1,
				2,
				0,
				2,
				3
			]), al.setAttribute("position", new Zc(e, 3, 0, !1)), al.setAttribute("uv", new Zc(e, 2, 3, !1));
		}
		this.geometry = al, this.material = e, this.center = new q(.5, .5), this.count = 1;
	}
	intersectsFrustum(e) {
		return e.intersectsSprite(this);
	}
	raycast(e, t) {
		e.camera === null && K("Sprite: \"Raycaster.camera\" needs to be set in order to raycast against sprites."), sl.setFromMatrixScale(this.matrixWorld), dl.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), cl.setFromMatrixPosition(this.modelViewMatrix), e.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && sl.multiplyScalar(-cl.z);
		let n = this.material.rotation, r, i;
		n !== 0 && (i = Math.cos(n), r = Math.sin(n));
		let a = this.center;
		yl(fl.set(-.5, -.5, 0), cl, a, sl, r, i), yl(pl.set(.5, -.5, 0), cl, a, sl, r, i), yl(ml.set(.5, .5, 0), cl, a, sl, r, i), hl.set(0, 0), gl.set(1, 0), _l.set(1, 1);
		let o = e.ray.intersectTriangle(fl, pl, ml, !1, ol);
		if (o === null && (yl(pl.set(-.5, .5, 0), cl, a, sl, r, i), gl.set(0, 1), o = e.ray.intersectTriangle(fl, ml, pl, !1, ol), o === null)) return;
		let s = e.ray.origin.distanceTo(ol);
		s < e.near || s > e.far || t.push({
			distance: s,
			point: ol.clone(),
			uv: mc.getInterpolation(ol, fl, pl, ml, hl, gl, _l, new q()),
			face: null,
			object: this
		});
	}
	copy(e, t) {
		return super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.center = this.center.toArray(), t;
	}
};
function yl(e, t, n, r, i, a) {
	ll.subVectors(e, n).addScalar(.5).multiply(r), i === void 0 ? ul.copy(ll) : (ul.x = a * ll.x - i * ll.y, ul.y = i * ll.x + a * ll.y), e.copy(t), e.x += ul.x, e.y += ul.y, e.applyMatrix4(dl);
}
var bl = /*@__PURE__*/ new J(), xl = /*@__PURE__*/ new J(), Sl = /*@__PURE__*/ new J(), Cl = /*@__PURE__*/ new J(), wl = class {
	constructor(e = new J(), t = new J(0, 0, -1)) {
		this.origin = e, this.direction = t;
	}
	set(e, t) {
		return this.origin.copy(e), this.direction.copy(t), this;
	}
	copy(e) {
		return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
	}
	at(e, t) {
		return t.copy(this.origin).addScaledVector(this.direction, e);
	}
	lookAt(e) {
		return this.direction.copy(e).sub(this.origin).normalize(), this;
	}
	recast(e) {
		return this.origin.copy(this.at(e, bl)), this;
	}
	closestPointToPoint(e, t) {
		t.subVectors(e, this.origin);
		let n = t.dot(this.direction);
		return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
	}
	distanceToPoint(e) {
		return Math.sqrt(this.distanceSqToPoint(e));
	}
	distanceSqToPoint(e) {
		let t = bl.subVectors(e, this.origin).dot(this.direction);
		return t < 0 ? this.origin.distanceToSquared(e) : (bl.copy(this.origin).addScaledVector(this.direction, t), bl.distanceToSquared(e));
	}
	distanceSqToSegment(e, t, n, r) {
		xl.copy(e).add(t).multiplyScalar(.5), Sl.copy(t).sub(e).normalize(), Cl.copy(this.origin).sub(xl);
		let i = e.distanceTo(t) * .5, a = -this.direction.dot(Sl), o = Cl.dot(this.direction), s = -Cl.dot(Sl), c = Cl.lengthSq(), l = Math.abs(1 - a * a), u, d, f, p;
		if (l > 0) {
			if (u = a * s - o, d = a * o - s, p = i * l, u >= 0) {
				if (d >= -p) {
					if (d <= p) {
						let e = 1 / l;
						u *= e, d *= e, f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * s) + c;
					} else d = i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
				} else d = -i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
			} else d <= -p ? (u = Math.max(0, -(-a * i + o)), d = u > 0 ? -i : Math.min(Math.max(-i, -s), i), f = -u * u + d * (d + 2 * s) + c) : d <= p ? (u = 0, d = Math.min(Math.max(-i, -s), i), f = d * (d + 2 * s) + c) : (u = Math.max(0, -(a * i + o)), d = u > 0 ? i : Math.min(Math.max(-i, -s), i), f = -u * u + d * (d + 2 * s) + c);
		} else d = a > 0 ? -i : i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
		return n && n.copy(this.origin).addScaledVector(this.direction, u), r && r.copy(xl).addScaledVector(Sl, d), f;
	}
	intersectSphere(e, t) {
		if (e.radius < 0) return null;
		bl.subVectors(e.center, this.origin);
		let n = bl.dot(this.direction), r = bl.dot(bl) - n * n, i = e.radius * e.radius;
		if (r > i) return null;
		let a = Math.sqrt(i - r), o = n - a, s = n + a;
		return s < 0 ? null : o < 0 ? this.at(s, t) : this.at(o, t);
	}
	intersectsSphere(e) {
		return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
	}
	distanceToPlane(e) {
		let t = e.normal.dot(this.direction);
		if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
		let n = -(this.origin.dot(e.normal) + e.constant) / t;
		return n >= 0 ? n : null;
	}
	intersectPlane(e, t) {
		let n = this.distanceToPlane(e);
		return n === null ? null : this.at(n, t);
	}
	intersectsPlane(e) {
		let t = e.distanceToPoint(this.origin);
		return t === 0 || e.normal.dot(this.direction) * t < 0;
	}
	intersectBox(e, t) {
		let n, r, i, a, o, s, c = 1 / this.direction.x, l = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
		return c >= 0 ? (n = (e.min.x - d.x) * c, r = (e.max.x - d.x) * c) : (n = (e.max.x - d.x) * c, r = (e.min.x - d.x) * c), l >= 0 ? (i = (e.min.y - d.y) * l, a = (e.max.y - d.y) * l) : (i = (e.max.y - d.y) * l, a = (e.min.y - d.y) * l), n > a || i > r || ((i > n || isNaN(n)) && (n = i), (a < r || isNaN(r)) && (r = a), u >= 0 ? (o = (e.min.z - d.z) * u, s = (e.max.z - d.z) * u) : (o = (e.max.z - d.z) * u, s = (e.min.z - d.z) * u), n > s || o > r) || ((o > n || n !== n) && (n = o), (s < r || r !== r) && (r = s), r < 0) ? null : this.at(n >= 0 ? n : r, t);
	}
	intersectsBox(e) {
		return this.intersectBox(e, bl) !== null;
	}
	intersectTriangle(e, t, n, r, i) {
		let a = this.origin, o = this.direction, s = o.x, c = o.y, l = o.z, u = e.x - a.x, d = e.y - a.y, f = e.z - a.z, p = t.x - a.x, m = t.y - a.y, h = t.z - a.z, g = n.x - a.x, _ = n.y - a.y, v = n.z - a.z, y = Math.abs(s), b = Math.abs(c), x = Math.abs(l), S, C, w, T, E, D, O, k, A, j, M, N;
		if (y >= b && y >= x ? (w = s, D = u, A = p, N = g, s >= 0 ? (S = c, C = l, T = d, E = f, O = m, k = h, j = _, M = v) : (S = l, C = c, T = f, E = d, O = h, k = m, j = v, M = _)) : b >= x ? (w = c, D = d, A = m, N = _, c >= 0 ? (S = l, C = s, T = f, E = u, O = h, k = p, j = v, M = g) : (S = s, C = l, T = u, E = f, O = p, k = h, j = g, M = v)) : (w = l, D = f, A = h, N = v, l >= 0 ? (S = s, C = c, T = u, E = d, O = p, k = m, j = g, M = _) : (S = c, C = s, T = d, E = u, O = m, k = p, j = _, M = g)), w === 0) return null;
		let P = S / w, ee = C / w, te = 1 / w, ne = T - P * D, re = E - ee * D, ie = O - P * A, ae = k - ee * A, oe = j - P * N, se = M - ee * N, ce = oe * ae - se * ie, le = ne * se - re * oe, ue = ie * re - ae * ne;
		if (r) {
			if (ce < 0 || le < 0 || ue < 0) return null;
		} else if ((ce < 0 || le < 0 || ue < 0) && (ce > 0 || le > 0 || ue > 0)) return null;
		let F = ce + le + ue;
		if (F === 0) return null;
		let I = te * (ce * D + le * A + ue * N);
		return (F > 0 ? I < 0 : I > 0) ? null : this.at(I / F, i);
	}
	applyMatrix4(e) {
		return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
	}
	equals(e) {
		return e.origin.equals(this.origin) && e.direction.equals(this.direction);
	}
	clone() {
		return new this.constructor().copy(this);
	}
}, Tl = class extends rl {
	constructor(e) {
		super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new X(0xffffff), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ds(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
	}
}, El = /*@__PURE__*/ new _s(), Dl = /*@__PURE__*/ new wl(), Ol = /*@__PURE__*/ new zc(), kl = /*@__PURE__*/ new J(), Al = /*@__PURE__*/ new J(), jl = /*@__PURE__*/ new J(), Ml = /*@__PURE__*/ new J(), Nl = /*@__PURE__*/ new J(), Pl = /*@__PURE__*/ new J(), Fl = /*@__PURE__*/ new J(), Il = /*@__PURE__*/ new J(), Ll = class extends Ws {
	constructor(e = new qc(), t = new Tl()) {
		super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
	}
	copy(e, t) {
		return super.copy(e, t), this.morphTargetInfluences = e.morphTargetInfluences === void 0 ? void 0 : e.morphTargetInfluences.slice(), this.morphTargetDictionary = e.morphTargetDictionary === void 0 ? void 0 : Object.assign({}, e.morphTargetDictionary), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
	}
	updateMorphTargets() {
		let e = this.geometry.morphAttributes, t = Object.keys(e);
		if (t.length > 0) {
			let n = e[t[0]];
			if (n !== void 0) {
				this.morphTargetInfluences = [], this.morphTargetDictionary = {};
				for (let e = 0, t = n.length; e < t; e++) {
					let t = n[e].name || String(e);
					this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
				}
			}
		}
	}
	getVertexPosition(e, t) {
		let n = this.geometry, r = n.attributes.position, i = n.morphAttributes.position, a = n.morphTargetsRelative;
		t.fromBufferAttribute(r, e);
		let o = this.morphTargetInfluences;
		if (i && o) {
			Pl.set(0, 0, 0);
			for (let n = 0, r = i.length; n < r; n++) {
				let r = o[n], s = i[n];
				r !== 0 && (Nl.fromBufferAttribute(s, e), a ? Pl.addScaledVector(Nl, r) : Pl.addScaledVector(Nl.sub(t), r));
			}
			t.add(Pl);
		}
		return t;
	}
	intersectsFrustum(e) {
		return e.intersectsObject(this);
	}
	raycast(e, t) {
		let n = this.geometry, r = this.material, i = this.matrixWorld;
		r !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Ol.copy(n.boundingSphere), Ol.applyMatrix4(i), Dl.copy(e.ray).recast(e.near), Ol.containsPoint(Dl.origin) === !1 && (Dl.intersectSphere(Ol, kl) === null || Dl.origin.distanceToSquared(kl) > (e.far - e.near) ** 2) || (El.copy(i).invert(), Dl.copy(e.ray).applyMatrix4(El), (n.boundingBox === null || Dl.intersectsBox(n.boundingBox) !== !1) && this._computeIntersections(e, t, Dl)));
	}
	_computeIntersections(e, t, n) {
		let r, i = this.geometry, a = this.material, o = i.index, s = i.attributes.position, c = i.attributes.uv, l = i.attributes.uv1, u = i.attributes.normal, d = i.groups, f = i.drawRange;
		if (o !== null) {
			if (Array.isArray(a)) for (let i = 0, s = d.length; i < s; i++) {
				let s = d[i], p = a[s.materialIndex], m = Math.max(s.start, f.start), h = Math.min(o.count, Math.min(s.start + s.count, f.start + f.count));
				for (let i = m, a = h; i < a; i += 3) {
					let a = o.getX(i), d = o.getX(i + 1), f = o.getX(i + 2);
					r = zl(this, p, e, n, c, l, u, a, d, f), r && (r.faceIndex = Math.floor(i / 3), r.face.materialIndex = s.materialIndex, t.push(r));
				}
			}
			else {
				let i = Math.max(0, f.start), s = Math.min(o.count, f.start + f.count);
				for (let d = i, f = s; d < f; d += 3) {
					let i = o.getX(d), s = o.getX(d + 1), f = o.getX(d + 2);
					r = zl(this, a, e, n, c, l, u, i, s, f), r && (r.faceIndex = Math.floor(d / 3), t.push(r));
				}
			}
		} else if (s !== void 0) {
			if (Array.isArray(a)) for (let i = 0, o = d.length; i < o; i++) {
				let o = d[i], p = a[o.materialIndex], m = Math.max(o.start, f.start), h = Math.min(s.count, Math.min(o.start + o.count, f.start + f.count));
				for (let i = m, a = h; i < a; i += 3) {
					let a = i, s = i + 1, d = i + 2;
					r = zl(this, p, e, n, c, l, u, a, s, d), r && (r.faceIndex = Math.floor(i / 3), r.face.materialIndex = o.materialIndex, t.push(r));
				}
			}
			else {
				let i = Math.max(0, f.start), o = Math.min(s.count, f.start + f.count);
				for (let s = i, d = o; s < d; s += 3) {
					let i = s, o = s + 1, d = s + 2;
					r = zl(this, a, e, n, c, l, u, i, o, d), r && (r.faceIndex = Math.floor(s / 3), t.push(r));
				}
			}
		}
	}
};
function Rl(e, t, n, r, i, a, o, s) {
	let c;
	if (c = t.side === 1 ? r.intersectTriangle(o, a, i, !0, s) : r.intersectTriangle(i, a, o, t.side === 0, s), c === null) return null;
	Il.copy(s), Il.applyMatrix4(e.matrixWorld);
	let l = n.ray.origin.distanceTo(Il);
	return l < n.near || l > n.far ? null : {
		distance: l,
		point: Il.clone(),
		object: e
	};
}
function zl(e, t, n, r, i, a, o, s, c, l) {
	e.getVertexPosition(s, Al), e.getVertexPosition(c, jl), e.getVertexPosition(l, Ml);
	let u = Rl(e, t, n, r, Al, jl, Ml, Fl);
	if (u) {
		let e = new J();
		mc.getBarycoord(Fl, Al, jl, Ml, e), i && (u.uv = mc.getInterpolatedAttribute(i, s, c, l, e, new q())), a && (u.uv1 = mc.getInterpolatedAttribute(a, s, c, l, e, new q())), o && (u.normal = mc.getInterpolatedAttribute(o, s, c, l, e, new J()), u.normal.dot(r.direction) > 0 && u.normal.multiplyScalar(-1));
		let t = {
			a: s,
			b: c,
			c: l,
			normal: new J(),
			materialIndex: 0
		};
		mc.getNormal(Al, jl, Ml, t.normal), u.face = t, u.barycoord = e;
	}
	return u;
}
var Bl = class extends ds {
	constructor(e = null, t = 1, n = 1, r, i, a, o, s, c = Fi, l = Fi, u, d) {
		super(null, a, o, s, c, l, r, i, u, d), this.isDataTexture = !0, this.image = {
			data: e,
			width: t,
			height: n
		}, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
	}
}, Vl = class extends Nc {
	constructor(e, t, n, r = 1) {
		super(e, t, n), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = r;
	}
	copy(e) {
		return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = !0, e;
	}
}, Hl = /*@__PURE__*/ new _s(), Ul = /*@__PURE__*/ new _s(), Wl = [], Gl = /*@__PURE__*/ new hc(), Kl = /*@__PURE__*/ new _s(), ql = /*@__PURE__*/ new Ll(), Jl = /*@__PURE__*/ new zc(), Yl = class extends Ll {
	constructor(e, t, n) {
		super(e, t), this.isInstancedMesh = !0, this.instanceMatrix = new Vl(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
		for (let e = 0; e < n; e++) this.setMatrixAt(e, Kl);
	}
	computeBoundingBox() {
		let e = this.geometry, t = this.count;
		this.boundingBox === null && (this.boundingBox = new hc()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
		for (let n = 0; n < t; n++) this.getMatrixAt(n, Hl), Gl.copy(e.boundingBox).applyMatrix4(Hl), this.boundingBox.union(Gl);
	}
	computeBoundingSphere() {
		let e = this.geometry, t = this.count;
		this.boundingSphere === null && (this.boundingSphere = new zc()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
		for (let n = 0; n < t; n++) this.getMatrixAt(n, Hl), Jl.copy(e.boundingSphere).applyMatrix4(Hl), this.boundingSphere.union(Jl);
	}
	copy(e, t) {
		return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), this.morphTexture = e.morphTexture === null ? null : e.morphTexture.clone(), this.instanceColor = e.instanceColor === null ? null : e.instanceColor.clone(), this.count = e.count, this.boundingBox = e.boundingBox === null ? null : e.boundingBox.clone(), this.boundingSphere = e.boundingSphere === null ? null : e.boundingSphere.clone(), this;
	}
	getColorAt(e, t) {
		return this.instanceColor === null ? t.setRGB(1, 1, 1) : t.fromArray(this.instanceColor.array, e * 3);
	}
	getMatrixAt(e, t) {
		return t.fromArray(this.instanceMatrix.array, e * 16);
	}
	getMorphAt(e, t) {
		let n = t.morphTargetInfluences, r = this.morphTexture.source.data.data, i = e * (n.length + 1) + 1;
		for (let e = 0; e < n.length; e++) n[e] = r[i + e];
	}
	raycast(e, t) {
		let n = this.matrixWorld, r = this.count;
		if (ql.geometry = this.geometry, ql.material = this.material, ql.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Jl.copy(this.boundingSphere), Jl.applyMatrix4(n), e.ray.intersectsSphere(Jl) !== !1)) for (let i = 0; i < r; i++) {
			this.getMatrixAt(i, Hl), Ul.multiplyMatrices(n, Hl), ql.matrixWorld = Ul, ql.raycast(e, Wl);
			for (let e = 0, n = Wl.length; e < n; e++) {
				let n = Wl[e];
				n.instanceId = i, n.object = this, t.push(n);
			}
			Wl.length = 0;
		}
	}
	setColorAt(e, t) {
		return this.instanceColor === null && (this.instanceColor = new Vl(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array, e * 3), this;
	}
	setMatrixAt(e, t) {
		return t.toArray(this.instanceMatrix.array, e * 16), this;
	}
	setMorphAt(e, t) {
		let n = t.morphTargetInfluences, r = n.length + 1;
		this.morphTexture === null && (this.morphTexture = new Bl(new Float32Array(r * this.count), r, this.count, aa, qi));
		let i = this.morphTexture.source.data.data, a = 0;
		for (let e = 0; e < n.length; e++) a += n[e];
		let o = this.geometry.morphTargetsRelative ? 1 : 1 - a, s = r * e;
		return i[s] = o, i.set(n, s + 1), this;
	}
	updateMorphTargets() {}
	dispose() {
		super.dispose(), this.instanceMatrix.dispose(), this.instanceColor !== null && this.instanceColor.dispose(), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
	}
}, Xl = /*@__PURE__*/ new zc(), Zl = /*@__PURE__*/ new q(.5, .5), Ql = /*@__PURE__*/ new J(), $l = class {
	constructor(e = new tl(), t = new tl(), n = new tl(), r = new tl(), i = new tl(), a = new tl()) {
		this.planes = [
			e,
			t,
			n,
			r,
			i,
			a
		];
	}
	set(e, t, n, r, i, a) {
		let o = this.planes;
		return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(r), o[4].copy(i), o[5].copy(a), this;
	}
	copy(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
		return this;
	}
	setFromProjectionMatrix(e, t = so, n = !1) {
		let r = this.planes, i = e.elements, a = i[0], o = i[1], s = i[2], c = i[3], l = i[4], u = i[5], d = i[6], f = i[7], p = i[8], m = i[9], h = i[10], g = i[11], _ = i[12], v = i[13], y = i[14], b = i[15];
		if (r[0].setComponents(c - a, f - l, g - p, b - _).normalize(), r[1].setComponents(c + a, f + l, g + p, b + _).normalize(), r[2].setComponents(c + o, f + u, g + m, b + v).normalize(), r[3].setComponents(c - o, f - u, g - m, b - v).normalize(), n) r[4].setComponents(s, d, h, y).normalize(), r[5].setComponents(c - s, f - d, g - h, b - y).normalize();
		else if (r[4].setComponents(c - s, f - d, g - h, b - y).normalize(), t === 2e3) r[5].setComponents(c + s, f + d, g + h, b + y).normalize();
		else if (t === 2001) r[5].setComponents(s, d, h, y).normalize();
		else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
		return this;
	}
	intersectsObject(e) {
		if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), Xl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
		else {
			let t = e.geometry;
			t.boundingSphere === null && t.computeBoundingSphere(), Xl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
		}
		return this.intersectsSphere(Xl);
	}
	intersectsSprite(e) {
		return Xl.center.set(0, 0, 0), Xl.radius = .7071067811865476 + Zl.distanceTo(e.center), Xl.applyMatrix4(e.matrixWorld), this.intersectsSphere(Xl);
	}
	intersectsSphere(e) {
		let t = this.planes, n = e.center, r = -e.radius;
		for (let e = 0; e < 6; e++) if (t[e].distanceToPoint(n) < r) return !1;
		return !0;
	}
	intersectsBox(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) {
			let r = t[n];
			if (Ql.x = r.normal.x > 0 ? e.max.x : e.min.x, Ql.y = r.normal.y > 0 ? e.max.y : e.min.y, Ql.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(Ql) < 0) return !1;
		}
		return !0;
	}
	containsPoint(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return !1;
		return !0;
	}
	clone() {
		return new this.constructor().copy(this);
	}
}, eu = /*@__PURE__*/ new _s(), tu = class e {
	constructor() {
		this.coordinateSystem = so, this._frustums = [], this._count = 0;
	}
	setFromArrayCamera(e) {
		let t = e.cameras, n = this._frustums;
		for (let e = 0; e < t.length; e++) {
			let r = t[e];
			eu.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse), n[e] === void 0 && (n[e] = new $l()), n[e].setFromProjectionMatrix(eu, r.coordinateSystem, r.reversedDepth);
		}
		return this._count = t.length, this;
	}
	getFrustum(e) {
		return this._frustums[e];
	}
	intersectsObject(e) {
		let t = this._frustums;
		for (let n = 0; n < this._count; n++) if (t[n].intersectsObject(e)) return !0;
		return !1;
	}
	intersectsSprite(e) {
		let t = this._frustums;
		for (let n = 0; n < this._count; n++) if (t[n].intersectsSprite(e)) return !0;
		return !1;
	}
	intersectsSphere(e) {
		let t = this._frustums;
		for (let n = 0; n < this._count; n++) if (t[n].intersectsSphere(e)) return !0;
		return !1;
	}
	intersectsBox(e) {
		let t = this._frustums;
		for (let n = 0; n < this._count; n++) if (t[n].intersectsBox(e)) return !0;
		return !1;
	}
	containsPoint(e) {
		let t = this._frustums;
		for (let n = 0; n < this._count; n++) if (t[n].containsPoint(e)) return !0;
		return !1;
	}
	copy(e) {
		this.coordinateSystem = e.coordinateSystem;
		let t = this._frustums, n = e._frustums;
		for (let r = 0; r < e._count; r++) t[r] === void 0 && (t[r] = new $l()), t[r].copy(n[r]);
		return this._count = e._count, this;
	}
	clone() {
		return new e().copy(this);
	}
}, nu = class extends rl {
	constructor(e) {
		super(), this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new X(0xffffff), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
	}
}, ru = /*@__PURE__*/ new J(), iu = /*@__PURE__*/ new J(), au = /*@__PURE__*/ new _s(), ou = /*@__PURE__*/ new wl(), su = /*@__PURE__*/ new zc(), cu = /*@__PURE__*/ new J(), lu = /*@__PURE__*/ new J(), uu = class extends Ws {
	constructor(e = new qc(), t = new nu()) {
		super(), this.isLine = !0, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
	}
	copy(e, t) {
		return super.copy(e, t), this.morphTargetInfluences = e.morphTargetInfluences === void 0 ? void 0 : e.morphTargetInfluences.slice(), this.morphTargetDictionary = e.morphTargetDictionary === void 0 ? void 0 : Object.assign({}, e.morphTargetDictionary), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
	}
	computeLineDistances() {
		let e = this.geometry;
		if (e.index === null) {
			let t = e.attributes.position, n = [0];
			for (let e = 1, r = t.count; e < r; e++) ru.fromBufferAttribute(t, e - 1), iu.fromBufferAttribute(t, e), n[e] = n[e - 1], n[e] += ru.distanceTo(iu);
			e.setAttribute("lineDistance", new Z(n, 1));
		} else G("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
		return this;
	}
	intersectsFrustum(e) {
		return e.intersectsObject(this);
	}
	raycast(e, t) {
		let n = this.geometry, r = this.matrixWorld, i = e.params.Line.threshold, a = n.drawRange;
		if (n.boundingSphere === null && n.computeBoundingSphere(), su.copy(n.boundingSphere), su.applyMatrix4(r), su.radius += i, e.ray.intersectsSphere(su) === !1) return;
		au.copy(r).invert(), ou.copy(e.ray).applyMatrix4(au);
		let o = i / ((this.scale.x + this.scale.y + this.scale.z) / 3), s = o * o, c = this.isLineSegments ? 2 : 1, l = n.index, u = n.attributes.position;
		if (l !== null) {
			let n = Math.max(0, a.start), r = Math.min(l.count, a.start + a.count);
			for (let i = n, a = r - 1; i < a; i += c) {
				let n = l.getX(i), r = l.getX(i + 1), a = du(this, e, ou, s, n, r, i);
				a && t.push(a);
			}
			if (this.isLineLoop) {
				let i = l.getX(r - 1), a = l.getX(n), o = du(this, e, ou, s, i, a, r - 1);
				o && t.push(o);
			}
		} else {
			let n = Math.max(0, a.start), r = Math.min(u.count, a.start + a.count);
			for (let i = n, a = r - 1; i < a; i += c) {
				let n = du(this, e, ou, s, i, i + 1, i);
				n && t.push(n);
			}
			if (this.isLineLoop) {
				let i = du(this, e, ou, s, r - 1, n, r - 1);
				i && t.push(i);
			}
		}
	}
	updateMorphTargets() {
		let e = this.geometry.morphAttributes, t = Object.keys(e);
		if (t.length > 0) {
			let n = e[t[0]];
			if (n !== void 0) {
				this.morphTargetInfluences = [], this.morphTargetDictionary = {};
				for (let e = 0, t = n.length; e < t; e++) {
					let t = n[e].name || String(e);
					this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
				}
			}
		}
	}
};
function du(e, t, n, r, i, a, o) {
	let s = e.geometry.attributes.position;
	if (ru.fromBufferAttribute(s, i), iu.fromBufferAttribute(s, a), n.distanceSqToSegment(ru, iu, cu, lu) > r) return;
	cu.applyMatrix4(e.matrixWorld);
	let c = t.ray.origin.distanceTo(cu);
	if (!(c < t.near || c > t.far)) return {
		distance: c,
		point: lu.clone().applyMatrix4(e.matrixWorld),
		index: o,
		face: null,
		faceIndex: null,
		barycoord: null,
		object: e
	};
}
var fu = /*@__PURE__*/ new J(), pu = /*@__PURE__*/ new J(), mu = class extends uu {
	constructor(e, t) {
		super(e, t), this.isLineSegments = !0, this.type = "LineSegments";
	}
	computeLineDistances() {
		let e = this.geometry;
		if (e.index === null) {
			let t = e.attributes.position, n = [];
			for (let e = 0, r = t.count; e < r; e += 2) fu.fromBufferAttribute(t, e), pu.fromBufferAttribute(t, e + 1), n[e] = e === 0 ? 0 : n[e - 1], n[e + 1] = n[e] + fu.distanceTo(pu);
			e.setAttribute("lineDistance", new Z(n, 1));
		} else G("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
		return this;
	}
}, hu = class extends rl {
	constructor(e) {
		super(), this.isPointsMaterial = !0, this.type = "PointsMaterial", this.color = new X(0xffffff), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
	}
}, gu = /*@__PURE__*/ new _s(), _u = /*@__PURE__*/ new wl(), vu = /*@__PURE__*/ new zc(), yu = /*@__PURE__*/ new J(), bu = class extends Ws {
	constructor(e = new qc(), t = new hu()) {
		super(), this.isPoints = !0, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
	}
	copy(e, t) {
		return super.copy(e, t), this.morphTargetInfluences = e.morphTargetInfluences === void 0 ? void 0 : e.morphTargetInfluences.slice(), this.morphTargetDictionary = e.morphTargetDictionary === void 0 ? void 0 : Object.assign({}, e.morphTargetDictionary), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
	}
	intersectsFrustum(e) {
		return e.intersectsObject(this);
	}
	raycast(e, t) {
		let n = this.geometry, r = this.matrixWorld, i = e.params.Points.threshold, a = n.drawRange;
		if (n.boundingSphere === null && n.computeBoundingSphere(), vu.copy(n.boundingSphere), vu.applyMatrix4(r), vu.radius += i, e.ray.intersectsSphere(vu) === !1) return;
		gu.copy(r).invert(), _u.copy(e.ray).applyMatrix4(gu);
		let o = i / ((this.scale.x + this.scale.y + this.scale.z) / 3), s = o * o, c = n.index, l = n.attributes.position;
		if (c !== null) {
			let n = Math.max(0, a.start), i = Math.min(c.count, a.start + a.count);
			for (let a = n, o = i; a < o; a++) {
				let n = c.getX(a);
				yu.fromBufferAttribute(l, n), xu(yu, n, s, r, e, t, this);
			}
		} else {
			let n = Math.max(0, a.start), i = Math.min(l.count, a.start + a.count);
			for (let a = n, o = i; a < o; a++) yu.fromBufferAttribute(l, a), xu(yu, a, s, r, e, t, this);
		}
	}
	updateMorphTargets() {
		let e = this.geometry.morphAttributes, t = Object.keys(e);
		if (t.length > 0) {
			let n = e[t[0]];
			if (n !== void 0) {
				this.morphTargetInfluences = [], this.morphTargetDictionary = {};
				for (let e = 0, t = n.length; e < t; e++) {
					let t = n[e].name || String(e);
					this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
				}
			}
		}
	}
};
function xu(e, t, n, r, i, a, o) {
	let s = _u.distanceSqToPoint(e);
	if (s < n) {
		let n = new J();
		_u.closestPointToPoint(e, n), n.applyMatrix4(r);
		let c = i.ray.origin.distanceTo(n);
		if (c < i.near || c > i.far) return;
		a.push({
			distance: c,
			distanceToRay: Math.sqrt(s),
			point: n,
			index: t,
			face: null,
			faceIndex: null,
			barycoord: null,
			object: o
		});
	}
}
var Su = class extends ds {
	constructor(e = [], t = 301, n, r, i, a, o, s, c, l) {
		super(e, t, n, r, i, a, o, s, c, l), this.isCubeTexture = !0, this.flipY = !1;
	}
	get images() {
		return this.image;
	}
	set images(e) {
		this.image = e;
	}
}, Cu = class extends ds {
	constructor(e, t, n, r, i, a, o, s, c) {
		super(e, t, n, r, i, a, o, s, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
	}
}, wu = class extends ds {
	constructor(e, t, n = Ki, r, i, a, o = Fi, s = Fi, c, l = ra, u = 1) {
		if (l !== 1026 && l !== 1027) throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
		super({
			width: e,
			height: t,
			depth: u
		}, r, i, a, o, s, l, n, c), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
	}
	copy(e) {
		return super.copy(e), this.source = new ss(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.compareFunction = this.compareFunction, t;
	}
}, Tu = class extends wu {
	constructor(e, t = Ki, n = 301, r, i, a = Fi, o = Fi, s, c = ra) {
		let l = {
			width: e,
			height: e,
			depth: 1
		}, u = [
			l,
			l,
			l,
			l,
			l,
			l
		];
		super(e, e, t, n, r, i, a, o, s, c), this.image = u, this.isCubeDepthTexture = !0, this.isCubeTexture = !0;
	}
	get images() {
		return this.image;
	}
	set images(e) {
		this.image = e;
	}
}, Eu = class extends ds {
	constructor(e = null) {
		super(), this.sourceTexture = e, this.isExternalTexture = !0;
	}
	copy(e) {
		return super.copy(e), this.sourceTexture = e.sourceTexture, this;
	}
}, Du = class e extends qc {
	constructor(e = 1, t = 1, n = 1, r = 1, i = 1, a = 1) {
		super(), this.type = "BoxGeometry", this.parameters = {
			width: e,
			height: t,
			depth: n,
			widthSegments: r,
			heightSegments: i,
			depthSegments: a
		};
		let o = this;
		r = Math.floor(r), i = Math.floor(i), a = Math.floor(a);
		let s = [], c = [], l = [], u = [], d = 0, f = 0;
		p("z", "y", "x", -1, -1, n, t, e, a, i, 0), p("z", "y", "x", 1, -1, n, t, -e, a, i, 1), p("x", "z", "y", 1, 1, e, n, t, r, a, 2), p("x", "z", "y", 1, -1, e, n, -t, r, a, 3), p("x", "y", "z", 1, -1, e, t, n, r, i, 4), p("x", "y", "z", -1, -1, e, t, -n, r, i, 5), this.setIndex(s), this.setAttribute("position", new Z(c, 3)), this.setAttribute("normal", new Z(l, 3)), this.setAttribute("uv", new Z(u, 2));
		function p(e, t, n, r, i, a, p, m, h, g, _) {
			let v = a / h, y = p / g, b = a / 2, x = p / 2, S = m / 2, C = h + 1, w = g + 1, T = 0, E = 0, D = new J();
			for (let a = 0; a < w; a++) {
				let o = a * y - x;
				for (let s = 0; s < C; s++) D[e] = (s * v - b) * r, D[t] = o * i, D[n] = S, c.push(D.x, D.y, D.z), D[e] = 0, D[t] = 0, D[n] = m > 0 ? 1 : -1, l.push(D.x, D.y, D.z), u.push(s / h), u.push(1 - a / g), T += 1;
			}
			for (let e = 0; e < g; e++) for (let t = 0; t < h; t++) {
				let n = d + t + C * e, r = d + t + C * (e + 1), i = d + (t + 1) + C * (e + 1), a = d + (t + 1) + C * e;
				s.push(n, r, a), s.push(r, i, a), E += 6;
			}
			o.addGroup(f, E, _), f += E, d += T;
		}
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
	}
}, Ou = class e extends qc {
	constructor(e = 1, t = 1, n = 1, r = 32, i = 1, a = !1, o = 0, s = Math.PI * 2) {
		super(), this.type = "CylinderGeometry", this.parameters = {
			radiusTop: e,
			radiusBottom: t,
			height: n,
			radialSegments: r,
			heightSegments: i,
			openEnded: a,
			thetaStart: o,
			thetaLength: s
		};
		let c = this;
		r = Math.floor(r), i = Math.floor(i);
		let l = [], u = [], d = [], f = [], p = 0, m = [], h = n / 2, g = 0;
		_(), a === !1 && (e > 0 && v(!0), t > 0 && v(!1)), this.setIndex(l), this.setAttribute("position", new Z(u, 3)), this.setAttribute("normal", new Z(d, 3)), this.setAttribute("uv", new Z(f, 2));
		function _() {
			let a = new J(), _ = new J(), v = 0, y = (t - e) / n;
			for (let c = 0; c <= i; c++) {
				let l = [], g = c / i, v = g * (t - e) + e;
				for (let e = 0; e <= r; e++) {
					let t = e / r, i = t * s + o, c = Math.sin(i), m = Math.cos(i);
					_.x = v * c, _.y = -g * n + h, _.z = v * m, u.push(_.x, _.y, _.z), a.set(c, y, m).normalize(), d.push(a.x, a.y, a.z), f.push(t, 1 - g), l.push(p++);
				}
				m.push(l);
			}
			for (let n = 0; n < r; n++) for (let r = 0; r < i; r++) {
				let a = m[r][n], o = m[r + 1][n], s = m[r + 1][n + 1], c = m[r][n + 1];
				(e > 0 || r !== 0) && (l.push(a, o, c), v += 3), (t > 0 || r !== i - 1) && (l.push(o, s, c), v += 3);
			}
			c.addGroup(g, v, 0), g += v;
		}
		function v(n) {
			let i = p, a = new q(), m = new J(), _ = 0, v = n === !0 ? e : t, y = n === !0 ? 1 : -1;
			for (let e = 1; e <= r; e++) u.push(0, h * y, 0), d.push(0, y, 0), f.push(.5, .5), p++;
			let b = p;
			for (let e = 0; e <= r; e++) {
				let t = e / r * s + o, n = Math.cos(t), i = Math.sin(t);
				m.x = v * i, m.y = h * y, m.z = v * n, u.push(m.x, m.y, m.z), d.push(0, y, 0), a.x = n * .5 + .5, a.y = i * .5 * y + .5, f.push(a.x, a.y), p++;
			}
			for (let e = 0; e < r; e++) {
				let t = i + e, r = b + e;
				n === !0 ? l.push(r, r + 1, t) : l.push(r + 1, r, t), _ += 3;
			}
			c.addGroup(g, _, n === !0 ? 1 : 2), g += _;
		}
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
	}
}, ku = class e extends qc {
	constructor(e = [], t = [], n = 1, r = 0) {
		super(), this.type = "PolyhedronGeometry", this.parameters = {
			vertices: e,
			indices: t,
			radius: n,
			detail: r
		};
		let i = [], a = [];
		o(r), c(n), l(), this.setAttribute("position", new Z(i, 3)), this.setAttribute("normal", new Z(i.slice(), 3)), this.setAttribute("uv", new Z(a, 2)), r === 0 ? this.computeVertexNormals() : this.normalizeNormals();
		function o(e) {
			let n = new J(), r = new J(), i = new J();
			for (let a = 0; a < t.length; a += 3) f(t[a + 0], n), f(t[a + 1], r), f(t[a + 2], i), s(n, r, i, e);
		}
		function s(e, t, n, r) {
			let i = r + 1, a = [];
			for (let r = 0; r <= i; r++) {
				a[r] = [];
				let o = e.clone().lerp(n, r / i), s = t.clone().lerp(n, r / i), c = i - r;
				for (let e = 0; e <= c; e++) e === 0 && r === i ? a[r][e] = o : a[r][e] = o.clone().lerp(s, e / c);
			}
			for (let e = 0; e < i; e++) for (let t = 0; t < 2 * (i - e) - 1; t++) {
				let n = Math.floor(t / 2);
				t % 2 == 0 ? (d(a[e][n + 1]), d(a[e + 1][n]), d(a[e][n])) : (d(a[e][n + 1]), d(a[e + 1][n + 1]), d(a[e + 1][n]));
			}
		}
		function c(e) {
			let t = new J();
			for (let n = 0; n < i.length; n += 3) t.x = i[n + 0], t.y = i[n + 1], t.z = i[n + 2], t.normalize().multiplyScalar(e), i[n + 0] = t.x, i[n + 1] = t.y, i[n + 2] = t.z;
		}
		function l() {
			let e = new J();
			for (let t = 0; t < i.length; t += 3) {
				e.x = i[t + 0], e.y = i[t + 1], e.z = i[t + 2];
				let n = h(e) / 2 / Math.PI + .5, r = g(e) / Math.PI + .5;
				a.push(n, 1 - r);
			}
			p(), u();
		}
		function u() {
			for (let e = 0; e < a.length; e += 6) {
				let t = a[e + 0], n = a[e + 2], r = a[e + 4];
				Math.max(t, n, r) > .9 && Math.min(t, n, r) < .1 && (t < .2 && (a[e + 0] += 1), n < .2 && (a[e + 2] += 1), r < .2 && (a[e + 4] += 1));
			}
		}
		function d(e) {
			i.push(e.x, e.y, e.z);
		}
		function f(t, n) {
			let r = t * 3;
			n.x = e[r + 0], n.y = e[r + 1], n.z = e[r + 2];
		}
		function p() {
			let e = new J(), t = new J(), n = new J(), r = new J(), o = new q(), s = new q(), c = new q();
			for (let l = 0, u = 0; l < i.length; l += 9, u += 6) {
				e.set(i[l + 0], i[l + 1], i[l + 2]), t.set(i[l + 3], i[l + 4], i[l + 5]), n.set(i[l + 6], i[l + 7], i[l + 8]), o.set(a[u + 0], a[u + 1]), s.set(a[u + 2], a[u + 3]), c.set(a[u + 4], a[u + 5]), r.copy(e).add(t).add(n).divideScalar(3);
				let d = h(r);
				m(o, u + 0, e, d), m(s, u + 2, t, d), m(c, u + 4, n, d);
			}
		}
		function m(e, t, n, r) {
			r < 0 && e.x === 1 && (a[t] = e.x - 1), n.x === 0 && n.z === 0 && (a[t] = r / 2 / Math.PI + .5);
		}
		function h(e) {
			return Math.atan2(e.z, -e.x);
		}
		function g(e) {
			return Math.atan2(-e.y, Math.sqrt(e.x * e.x + e.z * e.z));
		}
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.vertices, t.indices, t.radius, t.detail);
	}
}, Au = class {
	constructor() {
		this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
	}
	getPoint() {
		G("Curve: .getPoint() not implemented.");
	}
	getPointAt(e, t) {
		let n = this.getUtoTmapping(e);
		return this.getPoint(n, t);
	}
	getPoints(e = 5) {
		let t = [];
		for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
		return t;
	}
	getSpacedPoints(e = 5) {
		let t = [];
		for (let n = 0; n <= e; n++) t.push(this.getPointAt(n / e));
		return t;
	}
	getLength() {
		let e = this.getLengths();
		return e[e.length - 1];
	}
	getLengths(e = this.arcLengthDivisions) {
		if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
		this.needsUpdate = !1;
		let t = [], n, r = this.getPoint(0), i = 0;
		t.push(0);
		for (let a = 1; a <= e; a++) n = this.getPoint(a / e), i += n.distanceTo(r), t.push(i), r = n;
		return this.cacheArcLengths = t, t;
	}
	updateArcLengths() {
		this.needsUpdate = !0, this.getLengths();
	}
	getUtoTmapping(e, t = null) {
		let n = this.getLengths(), r = 0, i = n.length, a;
		a = t || e * n[i - 1];
		let o = 0, s = i - 1, c;
		for (; o <= s;) if (r = Math.floor(o + (s - o) / 2), c = n[r] - a, c < 0) o = r + 1;
		else if (c > 0) s = r - 1;
		else {
			s = r;
			break;
		}
		if (r = s, n[r] === a) return r / (i - 1);
		let l = n[r], u = n[r + 1] - l, d = (a - l) / u;
		return (r + d) / (i - 1);
	}
	getTangent(e, t) {
		let n = 1e-4, r = e - n, i = e + n;
		r < 0 && (r = 0), i > 1 && (i = 1);
		let a = this.getPoint(r), o = this.getPoint(i), s = t || (a.isVector2 ? new q() : new J());
		return s.copy(o).sub(a).normalize(), s;
	}
	getTangentAt(e, t) {
		let n = this.getUtoTmapping(e);
		return this.getTangent(n, t);
	}
	computeFrenetFrames(e, t = !1) {
		let n = new J(), r = [], i = [], a = [], o = new J(), s = new _s();
		for (let t = 0; t <= e; t++) {
			let n = t / e;
			r[t] = this.getTangentAt(n, new J());
		}
		i[0] = new J(), a[0] = new J();
		let c = Number.MAX_VALUE, l = Math.abs(r[0].x), u = Math.abs(r[0].y), d = Math.abs(r[0].z);
		l <= c && (c = l, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), o.crossVectors(r[0], n).normalize(), i[0].crossVectors(r[0], o), a[0].crossVectors(r[0], i[0]);
		for (let t = 1; t <= e; t++) {
			if (i[t] = i[t - 1].clone(), a[t] = a[t - 1].clone(), o.crossVectors(r[t - 1], r[t]), o.length() > 2 ** -52) {
				o.normalize();
				let e = Math.acos(To(r[t - 1].dot(r[t]), -1, 1));
				i[t].applyMatrix4(s.makeRotationAxis(o, e));
			}
			a[t].crossVectors(r[t], i[t]);
		}
		if (t === !0) {
			let t = Math.acos(To(i[0].dot(i[e]), -1, 1));
			t /= e, r[0].dot(o.crossVectors(i[0], i[e])) > 0 && (t = -t);
			for (let n = 1; n <= e; n++) i[n].applyMatrix4(s.makeRotationAxis(r[n], t * n)), a[n].crossVectors(r[n], i[n]);
		}
		return {
			tangents: r,
			normals: i,
			binormals: a
		};
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.arcLengthDivisions = e.arcLengthDivisions, this.cacheArcLengths = null, this;
	}
	toJSON() {
		let e = { metadata: {
			version: 4.7,
			type: "Curve",
			generator: "Curve.toJSON"
		} };
		return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
	}
	fromJSON(e) {
		return this.arcLengthDivisions = e.arcLengthDivisions, this.cacheArcLengths = null, this;
	}
}, ju = class extends Au {
	constructor(e = 0, t = 0, n = 1, r = 1, i = 0, a = Math.PI * 2, o = !1, s = 0) {
		super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = r, this.aStartAngle = i, this.aEndAngle = a, this.aClockwise = o, this.aRotation = s;
	}
	getPoint(e, t = new q()) {
		let n = t, r = Math.PI * 2, i = this.aEndAngle - this.aStartAngle, a = Math.abs(i) < 2 ** -52;
		for (; i < 0;) i += r;
		for (; i > r;) i -= r;
		i < 2 ** -52 && (i = a ? 0 : r), this.aClockwise === !0 && !a && (i === r ? i = -r : i -= r);
		let o = this.aStartAngle + e * i, s = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
		if (this.aRotation !== 0) {
			let e = Math.cos(this.aRotation), t = Math.sin(this.aRotation), n = s - this.aX, r = c - this.aY;
			s = n * e - r * t + this.aX, c = n * t + r * e + this.aY;
		}
		return n.set(s, c);
	}
	copy(e) {
		return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
	}
}, Mu = class extends ju {
	constructor(e, t, n, r, i, a) {
		super(e, t, n, n, r, i, a), this.isArcCurve = !0, this.type = "ArcCurve";
	}
};
function Nu() {
	let e = 0, t = 0, n = 0, r = 0;
	function i(i, a, o, s) {
		e = i, t = o, n = -3 * i + 3 * a - 2 * o - s, r = 2 * i - 2 * a + o + s;
	}
	return {
		initCatmullRom: function(e, t, n, r, a) {
			i(t, n, a * (n - e), a * (r - t));
		},
		initNonuniformCatmullRom: function(e, t, n, r, a, o, s) {
			let c = (t - e) / a - (n - e) / (a + o) + (n - t) / o, l = (n - t) / o - (r - t) / (o + s) + (r - n) / s;
			c *= o, l *= o, i(t, n, c, l);
		},
		calc: function(i) {
			let a = i * i, o = a * i;
			return e + t * i + n * a + r * o;
		}
	};
}
var Pu = /*@__PURE__*/ new J(), Fu = /*@__PURE__*/ new J(), Iu = /*@__PURE__*/ new Nu(), Lu = /*@__PURE__*/ new Nu(), Ru = /*@__PURE__*/ new Nu(), zu = class extends Au {
	constructor(e = [], t = !1, n = "centripetal", r = .5) {
		super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = r;
	}
	getPoint(e, t = new J()) {
		let n = t, r = this.points, i = r.length, a = (i - +!this.closed) * e, o = Math.floor(a), s = a - o;
		this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / i) + 1) * i : s === 0 && o === i - 1 && (o = i - 2, s = 1);
		let c, l;
		this.closed || o > 0 ? c = r[(o - 1) % i] : (Fu.subVectors(r[0], r[1]).add(r[0]), c = Fu);
		let u = r[o % i], d = r[(o + 1) % i];
		if (this.closed || o + 2 < i ? l = r[(o + 2) % i] : (Pu.subVectors(r[i - 1], r[i - 2]).add(r[i - 1]), l = Pu), this.curveType === "centripetal" || this.curveType === "chordal") {
			let e = this.curveType === "chordal" ? .5 : .25, t = c.distanceToSquared(u) ** +e, n = u.distanceToSquared(d) ** +e, r = d.distanceToSquared(l) ** +e;
			n < 1e-4 && (n = 1), t < 1e-4 && (t = n), r < 1e-4 && (r = n), Iu.initNonuniformCatmullRom(c.x, u.x, d.x, l.x, t, n, r), Lu.initNonuniformCatmullRom(c.y, u.y, d.y, l.y, t, n, r), Ru.initNonuniformCatmullRom(c.z, u.z, d.z, l.z, t, n, r);
		} else this.curveType === "catmullrom" && (Iu.initCatmullRom(c.x, u.x, d.x, l.x, this.tension), Lu.initCatmullRom(c.y, u.y, d.y, l.y, this.tension), Ru.initCatmullRom(c.z, u.z, d.z, l.z, this.tension));
		return n.set(Iu.calc(s), Lu.calc(s), Ru.calc(s)), n;
	}
	copy(e) {
		super.copy(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(n.clone());
		}
		return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
	}
	toJSON() {
		let e = super.toJSON();
		e.points = [];
		for (let t = 0, n = this.points.length; t < n; t++) {
			let n = this.points[t];
			e.points.push(n.toArray());
		}
		return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
	}
	fromJSON(e) {
		super.fromJSON(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(new J().fromArray(n));
		}
		return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
	}
};
function Bu(e, t, n, r, i) {
	let a = (r - t) * .5, o = (i - n) * .5, s = e * e, c = e * s;
	return (2 * n - 2 * r + a + o) * c + (-3 * n + 3 * r - 2 * a - o) * s + a * e + n;
}
function Vu(e, t) {
	let n = 1 - e;
	return n * n * t;
}
function Hu(e, t) {
	return 2 * (1 - e) * e * t;
}
function Uu(e, t) {
	return e * e * t;
}
function Wu(e, t, n, r) {
	return Vu(e, t) + Hu(e, n) + Uu(e, r);
}
function Gu(e, t) {
	let n = 1 - e;
	return n * n * n * t;
}
function Ku(e, t) {
	let n = 1 - e;
	return 3 * n * n * e * t;
}
function qu(e, t) {
	return 3 * (1 - e) * e * e * t;
}
function Ju(e, t) {
	return e * e * e * t;
}
function Yu(e, t, n, r, i) {
	return Gu(e, t) + Ku(e, n) + qu(e, r) + Ju(e, i);
}
var Xu = class extends Au {
	constructor(e = new q(), t = new q(), n = new q(), r = new q()) {
		super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
	}
	getPoint(e, t = new q()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2, o = this.v3;
		return n.set(Yu(e, r.x, i.x, a.x, o.x), Yu(e, r.y, i.y, a.y, o.y)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
	}
}, Zu = class extends Au {
	constructor(e = new J(), t = new J(), n = new J(), r = new J()) {
		super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
	}
	getPoint(e, t = new J()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2, o = this.v3;
		return n.set(Yu(e, r.x, i.x, a.x, o.x), Yu(e, r.y, i.y, a.y, o.y), Yu(e, r.z, i.z, a.z, o.z)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
	}
}, Qu = class extends Au {
	constructor(e = new q(), t = new q()) {
		super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = e, this.v2 = t;
	}
	getPoint(e, t = new q()) {
		let n = t;
		return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
	}
	getPointAt(e, t) {
		return this.getPoint(e, t);
	}
	getTangent(e, t = new q()) {
		return t.subVectors(this.v2, this.v1).normalize();
	}
	getTangentAt(e, t) {
		return this.getTangent(e, t);
	}
	copy(e) {
		return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
}, $u = class extends Au {
	constructor(e = new J(), t = new J()) {
		super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
	}
	getPoint(e, t = new J()) {
		let n = t;
		return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
	}
	getPointAt(e, t) {
		return this.getPoint(e, t);
	}
	getTangent(e, t = new J()) {
		return t.subVectors(this.v2, this.v1).normalize();
	}
	getTangentAt(e, t) {
		return this.getTangent(e, t);
	}
	copy(e) {
		return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
}, ed = class extends Au {
	constructor(e = new q(), t = new q(), n = new q()) {
		super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
	}
	getPoint(e, t = new q()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2;
		return n.set(Wu(e, r.x, i.x, a.x), Wu(e, r.y, i.y, a.y)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
}, td = class extends Au {
	constructor(e = new J(), t = new J(), n = new J()) {
		super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
	}
	getPoint(e, t = new J()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2;
		return n.set(Wu(e, r.x, i.x, a.x), Wu(e, r.y, i.y, a.y), Wu(e, r.z, i.z, a.z)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
}, nd = class extends Au {
	constructor(e = []) {
		super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = e;
	}
	getPoint(e, t = new q()) {
		let n = t, r = this.points, i = (r.length - 1) * e, a = Math.floor(i), o = i - a, s = r[a === 0 ? a : a - 1], c = r[a], l = r[a > r.length - 2 ? r.length - 1 : a + 1], u = r[a > r.length - 3 ? r.length - 1 : a + 2];
		return n.set(Bu(o, s.x, c.x, l.x, u.x), Bu(o, s.y, c.y, l.y, u.y)), n;
	}
	copy(e) {
		super.copy(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(n.clone());
		}
		return this;
	}
	toJSON() {
		let e = super.toJSON();
		e.points = [];
		for (let t = 0, n = this.points.length; t < n; t++) {
			let n = this.points[t];
			e.points.push(n.toArray());
		}
		return e;
	}
	fromJSON(e) {
		super.fromJSON(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(new q().fromArray(n));
		}
		return this;
	}
}, rd = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	ArcCurve: Mu,
	CatmullRomCurve3: zu,
	CubicBezierCurve: Xu,
	CubicBezierCurve3: Zu,
	EllipseCurve: ju,
	LineCurve: Qu,
	LineCurve3: $u,
	QuadraticBezierCurve: ed,
	QuadraticBezierCurve3: td,
	SplineCurve: nd
}), id = class extends Au {
	constructor() {
		super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1, this.cacheLengths = null;
	}
	add(e) {
		this.curves.push(e);
	}
	closePath() {
		let e = this.curves[0].getPoint(0), t = this.curves[this.curves.length - 1].getPoint(1);
		if (!e.equals(t)) {
			let n = e.isVector2 === !0 ? "LineCurve" : "LineCurve3";
			this.curves.push(new rd[n](t, e));
		}
		return this;
	}
	getPoint(e, t) {
		let n = e * this.getLength(), r = this.getCurveLengths(), i = 0;
		for (; i < r.length;) {
			if (r[i] >= n) {
				let e = r[i] - n, a = this.curves[i], o = a.getLength(), s = o === 0 ? 0 : 1 - e / o;
				return a.getPointAt(s, t);
			}
			i++;
		}
		return null;
	}
	getLength() {
		let e = this.getCurveLengths();
		return e[e.length - 1];
	}
	updateArcLengths() {
		this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
	}
	getCurveLengths() {
		if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
		let e = [], t = 0;
		for (let n = 0, r = this.curves.length; n < r; n++) t += this.curves[n].getLength(), e.push(t);
		return this.cacheLengths = e, e;
	}
	getSpacedPoints(e = 40) {
		let t = [];
		for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
		return this.autoClose && t.push(t[0]), t;
	}
	getPoints(e = 12) {
		let t = [], n;
		for (let r = 0, i = this.curves; r < i.length; r++) {
			let a = i[r], o = a.isEllipseCurve ? e * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? e * a.points.length : e, s = a.getPoints(o);
			for (let e = 0; e < s.length; e++) {
				let r = s[e];
				n && n.equals(r) || (t.push(r), n = r);
			}
		}
		return this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t;
	}
	copy(e) {
		super.copy(e), this.curves = [];
		for (let t = 0, n = e.curves.length; t < n; t++) {
			let n = e.curves[t];
			this.curves.push(n.clone());
		}
		return this.autoClose = e.autoClose, this.cacheLengths = null, this;
	}
	toJSON() {
		let e = super.toJSON();
		e.autoClose = this.autoClose, e.curves = [];
		for (let t = 0, n = this.curves.length; t < n; t++) {
			let n = this.curves[t];
			e.curves.push(n.toJSON());
		}
		return e;
	}
	fromJSON(e) {
		super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
		for (let t = 0, n = e.curves.length; t < n; t++) {
			let n = e.curves[t];
			this.curves.push(new rd[n.type]().fromJSON(n));
		}
		return this.cacheLengths = null, this;
	}
}, ad = class extends id {
	constructor(e) {
		super(), this.type = "Path", this.currentPoint = new q(), e && this.setFromPoints(e);
	}
	setFromPoints(e) {
		this.moveTo(e[0].x, e[0].y);
		for (let t = 1, n = e.length; t < n; t++) this.lineTo(e[t].x, e[t].y);
		return this;
	}
	moveTo(e, t) {
		return this.currentPoint.set(e, t), this;
	}
	lineTo(e, t) {
		let n = new Qu(this.currentPoint.clone(), new q(e, t));
		return this.curves.push(n), this.currentPoint.set(e, t), this;
	}
	quadraticCurveTo(e, t, n, r) {
		let i = new ed(this.currentPoint.clone(), new q(e, t), new q(n, r));
		return this.curves.push(i), this.currentPoint.set(n, r), this;
	}
	bezierCurveTo(e, t, n, r, i, a) {
		let o = new Xu(this.currentPoint.clone(), new q(e, t), new q(n, r), new q(i, a));
		return this.curves.push(o), this.currentPoint.set(i, a), this;
	}
	splineThru(e) {
		let t = new nd([this.currentPoint.clone()].concat(e));
		return this.curves.push(t), this.currentPoint.copy(e[e.length - 1]), this;
	}
	arc(e, t, n, r, i, a) {
		let o = this.currentPoint.x, s = this.currentPoint.y;
		return this.absarc(e + o, t + s, n, r, i, a), this;
	}
	absarc(e, t, n, r, i, a) {
		return this.absellipse(e, t, n, n, r, i, a), this;
	}
	ellipse(e, t, n, r, i, a, o, s) {
		let c = this.currentPoint.x, l = this.currentPoint.y;
		return this.absellipse(e + c, t + l, n, r, i, a, o, s), this;
	}
	absellipse(e, t, n, r, i, a, o, s) {
		let c = new ju(e, t, n, r, i, a, o, s);
		if (this.curves.length > 0) {
			let e = c.getPoint(0);
			e.equals(this.currentPoint) || this.lineTo(e.x, e.y);
		}
		this.curves.push(c);
		let l = c.getPoint(1);
		return this.currentPoint.copy(l), this;
	}
	copy(e) {
		return super.copy(e), this.currentPoint.copy(e.currentPoint), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.currentPoint = this.currentPoint.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this;
	}
}, od = class extends ad {
	constructor(e) {
		super(e), this.uuid = wo(), this.type = "Shape", this.holes = [];
	}
	getPointsHoles(e) {
		let t = [];
		for (let n = 0, r = this.holes.length; n < r; n++) t[n] = this.holes[n].getPoints(e);
		return t;
	}
	extractPoints(e) {
		return {
			shape: this.getPoints(e),
			holes: this.getPointsHoles(e)
		};
	}
	copy(e) {
		super.copy(e), this.holes = [];
		for (let t = 0, n = e.holes.length; t < n; t++) {
			let n = e.holes[t];
			this.holes.push(n.clone());
		}
		return this;
	}
	toJSON() {
		let e = super.toJSON();
		e.uuid = this.uuid, e.holes = [];
		for (let t = 0, n = this.holes.length; t < n; t++) {
			let n = this.holes[t];
			e.holes.push(n.toJSON());
		}
		return e;
	}
	fromJSON(e) {
		super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
		for (let t = 0, n = e.holes.length; t < n; t++) {
			let n = e.holes[t];
			this.holes.push(new ad().fromJSON(n));
		}
		return this;
	}
};
function sd(e, t, n = 2) {
	let r = t && t.length, i = r ? t[0] * n : e.length, a = cd(e, 0, i, n, !0), o = [];
	if (!a || a.next === a.prev) return o;
	let s, c, l;
	if (r && (a = hd(e, t, a, n)), e.length > 80 * n) {
		s = e[0], c = e[1];
		let t = s, r = c;
		for (let a = n; a < i; a += n) {
			let n = e[a], i = e[a + 1];
			n < s && (s = n), i < c && (c = i), n > t && (t = n), i > r && (r = i);
		}
		l = Math.max(t - s, r - c), l = l === 0 ? 0 : 32767 / l;
	}
	return ud(a, o, n, s, c, l, 0), o;
}
function cd(e, t, n, r, i) {
	let a;
	if (i === zd(e, t, n, r) > 0) for (let i = t; i < n; i += r) a = Id(i / r | 0, e[i], e[i + 1], a);
	else for (let i = n - r; i >= t; i -= r) a = Id(i / r | 0, e[i], e[i + 1], a);
	return a && Od(a, a.next) && (Ld(a), a = a.next), a;
}
function ld(e, t) {
	if (!e) return e;
	t ||= e;
	let n = e, r;
	do
		if (r = !1, !n.steiner && (Od(n, n.next) || Dd(n.prev, n, n.next) === 0)) {
			if (Ld(n), n = t = n.prev, n === n.next) break;
			r = !0;
		} else n = n.next;
	while (r || n !== t);
	return t;
}
function ud(e, t, n, r, i, a, o) {
	if (!e) return;
	!o && a && bd(e, r, i, a);
	let s = e;
	for (; e.prev !== e.next;) {
		let c = e.prev, l = e.next;
		if (a ? fd(e, r, i, a) : dd(e)) t.push(c.i, e.i, l.i), Ld(e), e = l.next, s = l.next;
		else if (e = l, e === s) {
			o ? o === 1 ? (e = pd(ld(e), t), ud(e, t, n, r, i, a, 2)) : o === 2 && md(e, t, n, r, i, a) : ud(ld(e), t, n, r, i, a, 1);
			break;
		}
	}
}
function dd(e) {
	let t = e.prev, n = e, r = e.next;
	if (Dd(t, n, r) >= 0) return !1;
	let i = t.x, a = n.x, o = r.x, s = t.y, c = n.y, l = r.y, u = Math.min(i, a, o), d = Math.min(s, c, l), f = Math.max(i, a, o), p = Math.max(s, c, l), m = r.next;
	for (; m !== t;) {
		if (m.x >= u && m.x <= f && m.y >= d && m.y <= p && Td(i, s, a, c, o, l, m.x, m.y) && Dd(m.prev, m, m.next) >= 0) return !1;
		m = m.next;
	}
	return !0;
}
function fd(e, t, n, r) {
	let i = e.prev, a = e, o = e.next;
	if (Dd(i, a, o) >= 0) return !1;
	let s = i.x, c = a.x, l = o.x, u = i.y, d = a.y, f = o.y, p = Math.min(s, c, l), m = Math.min(u, d, f), h = Math.max(s, c, l), g = Math.max(u, d, f), _ = Sd(p, m, t, n, r), v = Sd(h, g, t, n, r), y = e.prevZ, b = e.nextZ;
	for (; y && y.z >= _ && b && b.z <= v;) {
		if (y.x >= p && y.x <= h && y.y >= m && y.y <= g && y !== i && y !== o && Td(s, u, c, d, l, f, y.x, y.y) && Dd(y.prev, y, y.next) >= 0 || (y = y.prevZ, b.x >= p && b.x <= h && b.y >= m && b.y <= g && b !== i && b !== o && Td(s, u, c, d, l, f, b.x, b.y) && Dd(b.prev, b, b.next) >= 0)) return !1;
		b = b.nextZ;
	}
	for (; y && y.z >= _;) {
		if (y.x >= p && y.x <= h && y.y >= m && y.y <= g && y !== i && y !== o && Td(s, u, c, d, l, f, y.x, y.y) && Dd(y.prev, y, y.next) >= 0) return !1;
		y = y.prevZ;
	}
	for (; b && b.z <= v;) {
		if (b.x >= p && b.x <= h && b.y >= m && b.y <= g && b !== i && b !== o && Td(s, u, c, d, l, f, b.x, b.y) && Dd(b.prev, b, b.next) >= 0) return !1;
		b = b.nextZ;
	}
	return !0;
}
function pd(e, t) {
	let n = e;
	do {
		let r = n.prev, i = n.next.next;
		!Od(r, i) && kd(r, n, n.next, i) && Nd(r, i) && Nd(i, r) && (t.push(r.i, n.i, i.i), Ld(n), Ld(n.next), n = e = i), n = n.next;
	} while (n !== e);
	return ld(n);
}
function md(e, t, n, r, i, a) {
	let o = e;
	do {
		let e = o.next.next;
		for (; e !== o.prev;) {
			if (o.i !== e.i && Ed(o, e)) {
				let s = Fd(o, e);
				o = ld(o, o.next), s = ld(s, s.next), ud(o, t, n, r, i, a, 0), ud(s, t, n, r, i, a, 0);
				return;
			}
			e = e.next;
		}
		o = o.next;
	} while (o !== e);
}
function hd(e, t, n, r) {
	let i = [];
	for (let n = 0, a = t.length; n < a; n++) {
		let o = cd(e, t[n] * r, n < a - 1 ? t[n + 1] * r : e.length, r, !1);
		o === o.next && (o.steiner = !0), i.push(Cd(o));
	}
	i.sort(gd);
	for (let e = 0; e < i.length; e++) n = _d(i[e], n);
	return n;
}
function gd(e, t) {
	let n = e.x - t.x;
	return n === 0 && (n = e.y - t.y, n === 0 && (n = (e.next.y - e.y) / (e.next.x - e.x) - (t.next.y - t.y) / (t.next.x - t.x))), n;
}
function _d(e, t) {
	let n = vd(e, t);
	if (!n) return t;
	let r = Fd(n, e);
	return ld(r, r.next), ld(n, n.next);
}
function vd(e, t) {
	let n = t, r = e.x, i = e.y, a = -1e400, o;
	if (Od(e, n)) return n;
	do {
		if (Od(e, n.next)) return n.next;
		if (i <= n.y && i >= n.next.y && n.next.y !== n.y) {
			let e = n.x + (i - n.y) * (n.next.x - n.x) / (n.next.y - n.y);
			if (e <= r && e > a && (a = e, o = n.x < n.next.x ? n : n.next, e === r)) return o;
		}
		n = n.next;
	} while (n !== t);
	if (!o) return null;
	let s = o, c = o.x, l = o.y, u = 1e400;
	n = o;
	do {
		if (r >= n.x && n.x >= c && r !== n.x && wd(i < l ? r : a, i, c, l, i < l ? a : r, i, n.x, n.y)) {
			let t = Math.abs(i - n.y) / (r - n.x);
			Nd(n, e) && (t < u || t === u && (n.x > o.x || n.x === o.x && yd(o, n))) && (o = n, u = t);
		}
		n = n.next;
	} while (n !== s);
	return o;
}
function yd(e, t) {
	return Dd(e.prev, e, t.prev) < 0 && Dd(t.next, e, e.next) < 0;
}
function bd(e, t, n, r) {
	let i = e;
	do
		i.z === 0 && (i.z = Sd(i.x, i.y, t, n, r)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
	while (i !== e);
	i.prevZ.nextZ = null, i.prevZ = null, xd(i);
}
function xd(e) {
	let t, n = 1;
	do {
		let r = e, i;
		e = null;
		let a = null;
		for (t = 0; r;) {
			t++;
			let o = r, s = 0;
			for (let e = 0; e < n && (s++, o = o.nextZ, o); e++);
			let c = n;
			for (; s > 0 || c > 0 && o;) s !== 0 && (c === 0 || !o || r.z <= o.z) ? (i = r, r = r.nextZ, s--) : (i = o, o = o.nextZ, c--), a ? a.nextZ = i : e = i, i.prevZ = a, a = i;
			r = o;
		}
		a.nextZ = null, n *= 2;
	} while (t > 1);
	return e;
}
function Sd(e, t, n, r, i) {
	return e = (e - n) * i | 0, t = (t - r) * i | 0, e = (e | e << 8) & 0xff00ff, e = (e | e << 4) & 0xf0f0f0f, e = (e | e << 2) & 858993459, e = (e | e << 1) & 0x55555555, t = (t | t << 8) & 0xff00ff, t = (t | t << 4) & 0xf0f0f0f, t = (t | t << 2) & 858993459, t = (t | t << 1) & 0x55555555, e | t << 1;
}
function Cd(e) {
	let t = e, n = e;
	do
		(t.x < n.x || t.x === n.x && t.y < n.y) && (n = t), t = t.next;
	while (t !== e);
	return n;
}
function wd(e, t, n, r, i, a, o, s) {
	return (i - o) * (t - s) >= (e - o) * (a - s) && (e - o) * (r - s) >= (n - o) * (t - s) && (n - o) * (a - s) >= (i - o) * (r - s);
}
function Td(e, t, n, r, i, a, o, s) {
	return (e !== o || t !== s) && wd(e, t, n, r, i, a, o, s);
}
function Ed(e, t) {
	return e.next.i !== t.i && e.prev.i !== t.i && !Md(e, t) && (Nd(e, t) && Nd(t, e) && Pd(e, t) && (Dd(e.prev, e, t.prev) || Dd(e, t.prev, t)) || Od(e, t) && Dd(e.prev, e, e.next) > 0 && Dd(t.prev, t, t.next) > 0);
}
function Dd(e, t, n) {
	return (t.y - e.y) * (n.x - t.x) - (t.x - e.x) * (n.y - t.y);
}
function Od(e, t) {
	return e.x === t.x && e.y === t.y;
}
function kd(e, t, n, r) {
	let i = jd(Dd(e, t, n)), a = jd(Dd(e, t, r)), o = jd(Dd(n, r, e)), s = jd(Dd(n, r, t));
	return !!(i !== a && o !== s || i === 0 && Ad(e, n, t) || a === 0 && Ad(e, r, t) || o === 0 && Ad(n, e, r) || s === 0 && Ad(n, t, r));
}
function Ad(e, t, n) {
	return t.x <= Math.max(e.x, n.x) && t.x >= Math.min(e.x, n.x) && t.y <= Math.max(e.y, n.y) && t.y >= Math.min(e.y, n.y);
}
function jd(e) {
	return e > 0 ? 1 : e < 0 ? -1 : 0;
}
function Md(e, t) {
	let n = e;
	do {
		if (n.i !== e.i && n.next.i !== e.i && n.i !== t.i && n.next.i !== t.i && kd(n, n.next, e, t)) return !0;
		n = n.next;
	} while (n !== e);
	return !1;
}
function Nd(e, t) {
	return Dd(e.prev, e, e.next) < 0 ? Dd(e, t, e.next) >= 0 && Dd(e, e.prev, t) >= 0 : Dd(e, t, e.prev) < 0 || Dd(e, e.next, t) < 0;
}
function Pd(e, t) {
	let n = e, r = !1, i = (e.x + t.x) / 2, a = (e.y + t.y) / 2;
	do
		n.y > a != n.next.y > a && n.next.y !== n.y && i < (n.next.x - n.x) * (a - n.y) / (n.next.y - n.y) + n.x && (r = !r), n = n.next;
	while (n !== e);
	return r;
}
function Fd(e, t) {
	let n = Rd(e.i, e.x, e.y), r = Rd(t.i, t.x, t.y), i = e.next, a = t.prev;
	return e.next = t, t.prev = e, n.next = i, i.prev = n, r.next = n, n.prev = r, a.next = r, r.prev = a, r;
}
function Id(e, t, n, r) {
	let i = Rd(e, t, n);
	return r ? (i.next = r.next, i.prev = r, r.next.prev = i, r.next = i) : (i.prev = i, i.next = i), i;
}
function Ld(e) {
	e.next.prev = e.prev, e.prev.next = e.next, e.prevZ && (e.prevZ.nextZ = e.nextZ), e.nextZ && (e.nextZ.prevZ = e.prevZ);
}
function Rd(e, t, n) {
	return {
		i: e,
		x: t,
		y: n,
		prev: null,
		next: null,
		z: 0,
		prevZ: null,
		nextZ: null,
		steiner: !1
	};
}
function zd(e, t, n, r) {
	let i = 0;
	for (let a = t, o = n - r; a < n; a += r) i += (e[o] - e[a]) * (e[a + 1] + e[o + 1]), o = a;
	return i;
}
var Bd = class {
	static triangulate(e, t, n = 2) {
		return sd(e, t, n);
	}
}, Vd = class e {
	static area(e) {
		let t = e.length, n = 0;
		for (let r = t - 1, i = 0; i < t; r = i++) n += e[r].x * e[i].y - e[i].x * e[r].y;
		return n * .5;
	}
	static isClockWise(t) {
		return e.area(t) < 0;
	}
	static triangulateShape(e, t) {
		let n = [], r = [], i = [];
		Hd(e), Ud(n, e);
		let a = e.length;
		t.forEach(Hd);
		for (let e = 0; e < t.length; e++) r.push(a), a += t[e].length, Ud(n, t[e]);
		let o = Bd.triangulate(n, r);
		for (let e = 0; e < o.length; e += 3) i.push(o.slice(e, e + 3));
		return i;
	}
};
function Hd(e) {
	let t = e.length;
	t > 2 && e[t - 1].equals(e[0]) && e.pop();
}
function Ud(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n].x), e.push(t[n].y);
}
var Wd = class e extends qc {
	constructor(e = new od([
		new q(.5, .5),
		new q(-.5, .5),
		new q(-.5, -.5),
		new q(.5, -.5)
	]), t = {}) {
		super(), this.type = "ExtrudeGeometry", this.parameters = {
			shapes: e,
			options: t
		}, e = Array.isArray(e) ? e : [e];
		let n = this, r = [], i = [];
		for (let t = 0, n = e.length; t < n; t++) a(e[t]);
		this.setAttribute("position", new Z(r, 3)), this.setAttribute("uv", new Z(i, 2)), this.computeVertexNormals();
		function a(e) {
			let a = [], o = t.curveSegments === void 0 ? 12 : t.curveSegments, s = t.steps === void 0 ? 1 : t.steps, c = t.depth === void 0 ? 1 : t.depth, l = t.bevelEnabled === void 0 || t.bevelEnabled, u = t.bevelThickness === void 0 ? .2 : t.bevelThickness, d = t.bevelSize === void 0 ? u - .1 : t.bevelSize, f = t.bevelOffset === void 0 ? 0 : t.bevelOffset, p = t.bevelSegments === void 0 ? 3 : t.bevelSegments, m = t.extrudePath, h = t.UVGenerator === void 0 ? Gd : t.UVGenerator, g, _ = !1, v, y, b, x;
			if (m) {
				g = m.getSpacedPoints(s), _ = !0, l = !1;
				let e = m.isCatmullRomCurve3 ? m.closed : !1;
				v = m.computeFrenetFrames(s, e), y = new J(), b = new J(), x = new J();
			}
			l || (p = 0, u = 0, d = 0, f = 0);
			let S = e.extractPoints(o), C = S.shape, w = S.holes;
			if (!Vd.isClockWise(C)) {
				C = C.reverse();
				for (let e = 0, t = w.length; e < t; e++) {
					let t = w[e];
					Vd.isClockWise(t) && (w[e] = t.reverse());
				}
			}
			function T(e) {
				let t = e[0];
				for (let n = 1; n <= e.length; n++) {
					let r = n % e.length, i = e[r], a = i.x - t.x, o = i.y - t.y, s = a * a + o * o, c = Math.max(Math.abs(i.x), Math.abs(i.y), Math.abs(t.x), Math.abs(t.y));
					s <= 10000000000000001e-36 * c * c ? (e.splice(r, 1), n--) : t = i;
				}
			}
			T(C), w.forEach(T);
			let E = w.length, D = C;
			for (let e = 0; e < E; e++) {
				let t = w[e];
				C = C.concat(t);
			}
			function O(e, t, n) {
				return t || K("ExtrudeGeometry: vec does not exist"), e.clone().addScaledVector(t, n);
			}
			let k = C.length;
			function A(e, t, n) {
				let r, i, a, o = e.x - t.x, s = e.y - t.y, c = n.x - e.x, l = n.y - e.y, u = o * o + s * s, d = o * l - s * c;
				if (Math.abs(d) > 2 ** -52) {
					let d = Math.sqrt(u), f = Math.sqrt(c * c + l * l), p = t.x - s / d, m = t.y + o / d, h = n.x - l / f, g = n.y + c / f, _ = ((h - p) * l - (g - m) * c) / (o * l - s * c);
					r = p + o * _ - e.x, i = m + s * _ - e.y;
					let v = r * r + i * i;
					if (v <= 2) return new q(r, i);
					a = Math.sqrt(v / 2);
				} else {
					let e = !1;
					o > 2 ** -52 ? c > 2 ** -52 && (e = !0) : o < -(2 ** -52) ? c < -(2 ** -52) && (e = !0) : Math.sign(s) === Math.sign(l) && (e = !0), e ? (r = -s, i = o, a = Math.sqrt(u)) : (r = o, i = s, a = Math.sqrt(u / 2));
				}
				return new q(r / a, i / a);
			}
			let j = [];
			for (let e = 0, t = D.length, n = t - 1, r = e + 1; e < t; e++, n++, r++) n === t && (n = 0), r === t && (r = 0), j[e] = A(D[e], D[n], D[r]);
			let M = [], N, P = j.concat();
			for (let e = 0, t = E; e < t; e++) {
				let t = w[e];
				N = [];
				for (let e = 0, n = t.length, r = n - 1, i = e + 1; e < n; e++, r++, i++) r === n && (r = 0), i === n && (i = 0), N[e] = A(t[e], t[r], t[i]);
				M.push(N), P = P.concat(N);
			}
			let ee;
			if (p === 0) ee = Vd.triangulateShape(D, w);
			else {
				let e = [], t = [];
				for (let n = 0; n < p; n++) {
					let r = n / p, i = u * Math.cos(r * Math.PI / 2), a = d * Math.sin(r * Math.PI / 2) + f;
					for (let t = 0, n = D.length; t < n; t++) {
						let n = O(D[t], j[t], a);
						oe(n.x, n.y, -i), r === 0 && e.push(n);
					}
					for (let e = 0, n = E; e < n; e++) {
						let n = w[e];
						N = M[e];
						let o = [];
						for (let e = 0, t = n.length; e < t; e++) {
							let t = O(n[e], N[e], a);
							oe(t.x, t.y, -i), r === 0 && o.push(t);
						}
						r === 0 && t.push(o);
					}
				}
				ee = Vd.triangulateShape(e, t);
			}
			let te = ee.length, ne = d + f;
			for (let e = 0; e < k; e++) {
				let t = l ? O(C[e], P[e], ne) : C[e];
				_ ? (b.copy(v.normals[0]).multiplyScalar(t.x), y.copy(v.binormals[0]).multiplyScalar(t.y), x.copy(g[0]).add(b).add(y), oe(x.x, x.y, x.z)) : oe(t.x, t.y, 0);
			}
			for (let e = 1; e <= s; e++) for (let t = 0; t < k; t++) {
				let n = l ? O(C[t], P[t], ne) : C[t];
				_ ? (b.copy(v.normals[e]).multiplyScalar(n.x), y.copy(v.binormals[e]).multiplyScalar(n.y), x.copy(g[e]).add(b).add(y), oe(x.x, x.y, x.z)) : oe(n.x, n.y, c / s * e);
			}
			for (let e = p - 1; e >= 0; e--) {
				let t = e / p, n = u * Math.cos(t * Math.PI / 2), r = d * Math.sin(t * Math.PI / 2) + f;
				for (let e = 0, t = D.length; e < t; e++) {
					let t = O(D[e], j[e], r);
					oe(t.x, t.y, c + n);
				}
				for (let e = 0, t = w.length; e < t; e++) {
					let t = w[e];
					N = M[e];
					for (let e = 0, i = t.length; e < i; e++) {
						let i = O(t[e], N[e], r);
						_ ? oe(i.x, i.y + g[s - 1].y, g[s - 1].x + n) : oe(i.x, i.y, c + n);
					}
				}
			}
			re(), ie();
			function re() {
				let e = r.length / 3;
				if (l) {
					let e = 0, t = k * e;
					for (let e = 0; e < te; e++) {
						let n = ee[e];
						se(n[2] + t, n[1] + t, n[0] + t);
					}
					e = s + p * 2, t = k * e;
					for (let e = 0; e < te; e++) {
						let n = ee[e];
						se(n[0] + t, n[1] + t, n[2] + t);
					}
				} else {
					for (let e = 0; e < te; e++) {
						let t = ee[e];
						se(t[2], t[1], t[0]);
					}
					for (let e = 0; e < te; e++) {
						let t = ee[e];
						se(t[0] + k * s, t[1] + k * s, t[2] + k * s);
					}
				}
				n.addGroup(e, r.length / 3 - e, 0);
			}
			function ie() {
				let e = r.length / 3, t = 0;
				ae(D, t), t += D.length;
				for (let e = 0, n = w.length; e < n; e++) {
					let n = w[e];
					ae(n, t), t += n.length;
				}
				n.addGroup(e, r.length / 3 - e, 1);
			}
			function ae(e, t) {
				let n = e.length;
				for (; --n >= 0;) {
					let r = n, i = n - 1;
					i < 0 && (i = e.length - 1);
					for (let e = 0, n = s + p * 2; e < n; e++) {
						let n = k * e, a = k * (e + 1);
						ce(t + r + n, t + i + n, t + i + a, t + r + a);
					}
				}
			}
			function oe(e, t, n) {
				a.push(e), a.push(t), a.push(n);
			}
			function se(e, t, i) {
				le(e), le(t), le(i);
				let a = r.length / 3, o = h.generateTopUV(n, r, a - 3, a - 2, a - 1);
				ue(o[0]), ue(o[1]), ue(o[2]);
			}
			function ce(e, t, i, a) {
				le(e), le(t), le(a), le(t), le(i), le(a);
				let o = r.length / 3, s = h.generateSideWallUV(n, r, o - 6, o - 3, o - 2, o - 1);
				ue(s[0]), ue(s[1]), ue(s[3]), ue(s[1]), ue(s[2]), ue(s[3]);
			}
			function le(e) {
				r.push(a[e * 3 + 0]), r.push(a[e * 3 + 1]), r.push(a[e * 3 + 2]);
			}
			function ue(e) {
				i.push(e.x), i.push(e.y);
			}
		}
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	toJSON() {
		let e = super.toJSON();
		return Kd(this.parameters.shapes, this.parameters.options, e);
	}
	static fromJSON(t, n) {
		let r = [];
		for (let e = 0, i = t.shapes.length; e < i; e++) {
			let i = n[t.shapes[e]];
			r.push(i);
		}
		let i = t.options.extrudePath;
		return i !== void 0 && (t.options.extrudePath = new rd[i.type]().fromJSON(i)), new e(r, t.options);
	}
}, Gd = {
	generateTopUV: function(e, t, n, r, i) {
		let a = t[n * 3], o = t[n * 3 + 1], s = t[r * 3], c = t[r * 3 + 1], l = t[i * 3], u = t[i * 3 + 1];
		return [
			new q(a, o),
			new q(s, c),
			new q(l, u)
		];
	},
	generateSideWallUV: function(e, t, n, r, i, a) {
		let o = t[n * 3], s = t[n * 3 + 1], c = t[n * 3 + 2], l = t[r * 3], u = t[r * 3 + 1], d = t[r * 3 + 2], f = t[i * 3], p = t[i * 3 + 1], m = t[i * 3 + 2], h = t[a * 3], g = t[a * 3 + 1], _ = t[a * 3 + 2];
		return Math.abs(s - u) < Math.abs(o - l) ? [
			new q(o, 1 - c),
			new q(l, 1 - d),
			new q(f, 1 - m),
			new q(h, 1 - _)
		] : [
			new q(s, 1 - c),
			new q(u, 1 - d),
			new q(p, 1 - m),
			new q(g, 1 - _)
		];
	}
};
function Kd(e, t, n) {
	if (n.shapes = [], Array.isArray(e)) for (let t = 0, r = e.length; t < r; t++) {
		let r = e[t];
		n.shapes.push(r.uuid);
	}
	else n.shapes.push(e.uuid);
	return n.options = Object.assign({}, t), t.extrudePath !== void 0 && (n.options.extrudePath = t.extrudePath.toJSON()), n;
}
var qd = class e extends ku {
	constructor(e = 1, t = 0) {
		let n = (1 + Math.sqrt(5)) / 2, r = [
			-1,
			n,
			0,
			1,
			n,
			0,
			-1,
			-n,
			0,
			1,
			-n,
			0,
			0,
			-1,
			n,
			0,
			1,
			n,
			0,
			-1,
			-n,
			0,
			1,
			-n,
			n,
			0,
			-1,
			n,
			0,
			1,
			-n,
			0,
			-1,
			-n,
			0,
			1
		];
		super(r, [
			0,
			11,
			5,
			0,
			5,
			1,
			0,
			1,
			7,
			0,
			7,
			10,
			0,
			10,
			11,
			1,
			5,
			9,
			5,
			11,
			4,
			11,
			10,
			2,
			10,
			7,
			6,
			7,
			1,
			8,
			3,
			9,
			4,
			3,
			4,
			2,
			3,
			2,
			6,
			3,
			6,
			8,
			3,
			8,
			9,
			4,
			9,
			5,
			2,
			4,
			11,
			6,
			2,
			10,
			8,
			6,
			7,
			9,
			8,
			1
		], e, t), this.type = "IcosahedronGeometry", this.parameters = {
			radius: e,
			detail: t
		};
	}
	static fromJSON(t) {
		return new e(t.radius, t.detail);
	}
}, Jd = class e extends qc {
	constructor(e = [
		new q(0, -.5),
		new q(.5, 0),
		new q(0, .5)
	], t = 12, n = 0, r = Math.PI * 2) {
		super(), this.type = "LatheGeometry", this.parameters = {
			points: e,
			segments: t,
			phiStart: n,
			phiLength: r
		}, t = Math.floor(t), r = To(r, 0, Math.PI * 2);
		let i = [], a = [], o = [], s = [], c = [], l = 1 / t, u = new J(), d = new q(), f = new J(), p = new J(), m = new J(), h = 0, g = 0;
		for (let t = 0; t <= e.length - 1; t++) switch (t) {
			case 0:
				h = e[t + 1].x - e[t].x, g = e[t + 1].y - e[t].y, f.x = +g, f.y = -h, f.z = g * 0, m.copy(f), f.normalize(), s.push(f.x, f.y, f.z);
				break;
			case e.length - 1:
				m.normalize(), s.push(m.x, m.y, m.z);
				break;
			default: h = e[t + 1].x - e[t].x, g = e[t + 1].y - e[t].y, f.x = +g, f.y = -h, f.z = g * 0, p.copy(f), f.x += m.x, f.y += m.y, f.z += m.z, f.normalize(), s.push(f.x, f.y, f.z), m.copy(p);
		}
		for (let i = 0; i <= t; i++) {
			let f = n + i * l * r, p = Math.sin(f), m = Math.cos(f);
			for (let n = 0; n <= e.length - 1; n++) {
				u.x = e[n].x * p, u.y = e[n].y, u.z = e[n].x * m, a.push(u.x, u.y, u.z), d.x = i / t, d.y = n / (e.length - 1), o.push(d.x, d.y);
				let r = s[3 * n + 0] * p, l = s[3 * n + 1], f = s[3 * n + 0] * m;
				c.push(r, l, f);
			}
		}
		for (let n = 0; n < t; n++) for (let t = 0; t < e.length - 1; t++) {
			let r = t + n * e.length, a = r, o = r + e.length, s = r + e.length + 1, c = r + 1;
			i.push(a, o, c), i.push(s, c, o);
		}
		this.setIndex(i), this.setAttribute("position", new Z(a, 3)), this.setAttribute("uv", new Z(o, 2)), this.setAttribute("normal", new Z(c, 3));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.points, t.segments, t.phiStart, t.phiLength);
	}
}, Yd = class e extends qc {
	constructor(e = 1, t = 1, n = 1, r = 1) {
		super(), this.type = "PlaneGeometry", this.parameters = {
			width: e,
			height: t,
			widthSegments: n,
			heightSegments: r
		};
		let i = e / 2, a = t / 2, o = Math.floor(n), s = Math.floor(r), c = o + 1, l = s + 1, u = e / o, d = t / s, f = [], p = [], m = [], h = [];
		for (let e = 0; e < l; e++) {
			let t = e * d - a;
			for (let n = 0; n < c; n++) {
				let r = n * u - i;
				p.push(r, -t, 0), m.push(0, 0, 1), h.push(n / o), h.push(1 - e / s);
			}
		}
		for (let e = 0; e < s; e++) for (let t = 0; t < o; t++) {
			let n = t + c * e, r = t + c * (e + 1), i = t + 1 + c * (e + 1), a = t + 1 + c * e;
			f.push(n, r, a), f.push(r, i, a);
		}
		this.setIndex(f), this.setAttribute("position", new Z(p, 3)), this.setAttribute("normal", new Z(m, 3)), this.setAttribute("uv", new Z(h, 2));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.widthSegments, t.heightSegments);
	}
}, Xd = class e extends qc {
	constructor(e = 1, t = 32, n = 16, r = 0, i = Math.PI * 2, a = 0, o = Math.PI) {
		super(), this.type = "SphereGeometry", this.parameters = {
			radius: e,
			widthSegments: t,
			heightSegments: n,
			phiStart: r,
			phiLength: i,
			thetaStart: a,
			thetaLength: o
		}, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
		let s = Math.min(a + o, Math.PI), c = 0, l = [], u = new J(), d = new J(), f = [], p = [], m = [], h = [];
		for (let f = 0; f <= n; f++) {
			let g = [], _ = f / n, v = a + _ * o, y = e * Math.cos(v), b = Math.sqrt(e * e - y * y), x = 0;
			f === 0 && a === 0 ? x = .5 / t : f === n && s === Math.PI && (x = -.5 / t);
			for (let e = 0; e <= t; e++) {
				let n = e / t, a = r + n * i;
				u.x = -b * Math.cos(a), u.y = y, u.z = b * Math.sin(a), p.push(u.x, u.y, u.z), d.copy(u).normalize(), m.push(d.x, d.y, d.z), h.push(n + x, 1 - _), g.push(c++);
			}
			l.push(g);
		}
		for (let e = 0; e < n; e++) for (let r = 0; r < t; r++) {
			let t = l[e][r + 1], i = l[e][r], o = l[e + 1][r], c = l[e + 1][r + 1];
			(e !== 0 || a > 0) && f.push(t, i, c), (e !== n - 1 || s < Math.PI) && f.push(i, o, c);
		}
		this.setIndex(f), this.setAttribute("position", new Z(p, 3)), this.setAttribute("normal", new Z(m, 3)), this.setAttribute("uv", new Z(h, 2));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
	}
};
function Zd(e) {
	let t = {};
	for (let n in e) {
		t[n] = {};
		for (let r in e[n]) {
			let i = e[n][r];
			if ($d(i)) i.isRenderTargetTexture ? (G("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[n][r] = null) : t[n][r] = i.clone();
			else if (Array.isArray(i)) {
				if ($d(i[0])) {
					let e = [];
					for (let t = 0, n = i.length; t < n; t++) e[t] = i[t].clone();
					t[n][r] = e;
				} else t[n][r] = i.slice();
			} else t[n][r] = i;
		}
	}
	return t;
}
function Qd(e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = Zd(e[n]);
		for (let e in r) t[e] = r[e];
	}
	return t;
}
function $d(e) {
	return e && (e.isColor || e.isMatrix3 || e.isMatrix4 || e.isVector2 || e.isVector3 || e.isVector4 || e.isTexture || e.isQuaternion);
}
function ef(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) t.push(e[n].clone());
	return t;
}
function tf(e) {
	let t = e.getRenderTarget();
	return t === null ? e.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : ts.workingColorSpace;
}
var nf = {
	clone: Zd,
	merge: Qd
}, rf = "void main() {\n	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}", af = "void main() {\n	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}", of = class extends rl {
	constructor(e) {
		super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = rf, this.fragmentShader = af, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
			clipCullDistance: !1,
			multiDraw: !1
		}, this.defaultAttributeValues = {
			color: [
				1,
				1,
				1
			],
			uv: [0, 0],
			uv1: [0, 0]
		}, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Zd(e.uniforms), this.uniformsGroups = ef(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		t.glslVersion = this.glslVersion, t.uniforms = {};
		for (let n in this.uniforms) {
			let r = this.uniforms[n].value;
			r && r.isTexture ? t.uniforms[n] = {
				type: "t",
				value: r.toJSON(e).uuid
			} : r && r.isColor ? t.uniforms[n] = {
				type: "c",
				value: r.getHex()
			} : r && r.isVector2 ? t.uniforms[n] = {
				type: "v2",
				value: r.toArray()
			} : r && r.isVector3 ? t.uniforms[n] = {
				type: "v3",
				value: r.toArray()
			} : r && r.isVector4 ? t.uniforms[n] = {
				type: "v4",
				value: r.toArray()
			} : r && r.isMatrix3 ? t.uniforms[n] = {
				type: "m3",
				value: r.toArray()
			} : r && r.isMatrix4 ? t.uniforms[n] = {
				type: "m4",
				value: r.toArray()
			} : t.uniforms[n] = { value: r };
		}
		Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
		let n = {};
		for (let e in this.extensions) this.extensions[e] === !0 && (n[e] = !0);
		return Object.keys(n).length > 0 && (t.extensions = n), t;
	}
	fromJSON(e, t) {
		if (super.fromJSON(e, t), e.uniforms !== void 0) for (let n in e.uniforms) {
			let r = e.uniforms[n];
			switch (this.uniforms[n] = {}, r.type) {
				case "t":
					this.uniforms[n].value = t[r.value] || null;
					break;
				case "c":
					this.uniforms[n].value = new X().setHex(r.value);
					break;
				case "v2":
					this.uniforms[n].value = new q().fromArray(r.value);
					break;
				case "v3":
					this.uniforms[n].value = new J().fromArray(r.value);
					break;
				case "v4":
					this.uniforms[n].value = new fs().fromArray(r.value);
					break;
				case "m3":
					this.uniforms[n].value = new Y().fromArray(r.value);
					break;
				case "m4":
					this.uniforms[n].value = new _s().fromArray(r.value);
					break;
				default: this.uniforms[n].value = r.value;
			}
		}
		if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0) for (let t in e.extensions) this.extensions[t] = e.extensions[t];
		return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
	}
}, sf = class extends of {
	constructor(e) {
		super(e), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
	}
}, cf = class extends rl {
	constructor(e) {
		super(), this.isMeshStandardMaterial = !0, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new X(0xffffff), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new X(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new q(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ds(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
	}
}, lf = class extends cf {
	constructor(e) {
		super(), this.isMeshPhysicalMaterial = !0, this.defines = {
			STANDARD: "",
			PHYSICAL: ""
		}, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new q(1, 1), this.clearcoatNormalMap = null, this.diffuseRoughnessMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
			get: function() {
				return To(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
			},
			set: function(e) {
				this.ior = (1 + .4 * e) / (1 - .4 * e);
			}
		}), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessMinimum = 100, this.iridescenceThicknessMaximum = 400, this.iridescenceThicknessMap = null, this.sheenColor = new X(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1e400, this.attenuationColor = new X(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new X(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._diffuseRoughness = 0, this._dispersion = 0, this._iridescence = 0, this._retroreflectivity = 0, this._sheen = 0, this._transmission = 0, this.setValues(e);
	}
	get anisotropy() {
		return this._anisotropy;
	}
	set anisotropy(e) {
		this._anisotropy > 0 != e > 0 && this.version++, this._anisotropy = e;
	}
	get clearcoat() {
		return this._clearcoat;
	}
	set clearcoat(e) {
		this._clearcoat > 0 != e > 0 && this.version++, this._clearcoat = e;
	}
	get diffuseRoughness() {
		return this._diffuseRoughness;
	}
	set diffuseRoughness(e) {
		this._diffuseRoughness > 0 != e > 0 && this.version++, this._diffuseRoughness = e;
	}
	get iridescence() {
		return this._iridescence;
	}
	set iridescence(e) {
		this._iridescence > 0 != e > 0 && this.version++, this._iridescence = e;
	}
	get dispersion() {
		return this._dispersion;
	}
	set dispersion(e) {
		this._dispersion > 0 != e > 0 && this.version++, this._dispersion = e;
	}
	get retroreflectivity() {
		return this._retroreflectivity;
	}
	set retroreflectivity(e) {
		this._retroreflectivity > 0 != e > 0 && this.version++, this._retroreflectivity = e;
	}
	get sheen() {
		return this._sheen;
	}
	set sheen(e) {
		this._sheen > 0 != e > 0 && this.version++, this._sheen = e;
	}
	get transmission() {
		return this._transmission;
	}
	set transmission(e) {
		this._transmission > 0 != e > 0 && this.version++, this._transmission = e;
	}
	get iridescenceThicknessRange() {
		return go("MeshPhysicalMaterial: The \"iridescenceThicknessRange\" property has been replaced by \"iridescenceThicknessMinimum\" and \"iridescenceThicknessMaximum\"."), [this.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum];
	}
	set iridescenceThicknessRange(e) {
		go("MeshPhysicalMaterial: The \"iridescenceThicknessRange\" property has been replaced by \"iridescenceThicknessMinimum\" and \"iridescenceThicknessMaximum\"."), this.iridescenceThicknessMinimum = e[0], this.iridescenceThicknessMaximum = e[1];
	}
	copy(e) {
		return super.copy(e), this.defines = {
			STANDARD: "",
			PHYSICAL: ""
		}, this.anisotropy = e.anisotropy, this.anisotropyRotation = e.anisotropyRotation, this.anisotropyMap = e.anisotropyMap, this.clearcoat = e.clearcoat, this.clearcoatMap = e.clearcoatMap, this.clearcoatRoughness = e.clearcoatRoughness, this.clearcoatRoughnessMap = e.clearcoatRoughnessMap, this.clearcoatNormalMap = e.clearcoatNormalMap, this.clearcoatNormalScale.copy(e.clearcoatNormalScale), this.diffuseRoughness = e.diffuseRoughness, this.diffuseRoughnessMap = e.diffuseRoughnessMap, this.dispersion = e.dispersion, this.ior = e.ior, this.iridescence = e.iridescence, this.iridescenceMap = e.iridescenceMap, this.iridescenceIOR = e.iridescenceIOR, this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum, this.iridescenceThicknessMap = e.iridescenceThicknessMap, this.retroreflectivity = e.retroreflectivity, this.sheen = e.sheen, this.sheenColor.copy(e.sheenColor), this.sheenColorMap = e.sheenColorMap, this.sheenRoughness = e.sheenRoughness, this.sheenRoughnessMap = e.sheenRoughnessMap, this.transmission = e.transmission, this.transmissionMap = e.transmissionMap, this.thickness = e.thickness, this.thicknessMap = e.thicknessMap, this.attenuationDistance = e.attenuationDistance, this.attenuationColor.copy(e.attenuationColor), this.specularIntensity = e.specularIntensity, this.specularIntensityMap = e.specularIntensityMap, this.specularColor.copy(e.specularColor), this.specularColorMap = e.specularColorMap, this;
	}
}, uf = class extends rl {
	constructor(e) {
		super(), this.isMeshLambertMaterial = !0, this.type = "MeshLambertMaterial", this.color = new X(0xffffff), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new X(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new q(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ds(), this.combine = 0, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.envMapIntensity = e.envMapIntensity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
	}
}, df = class extends rl {
	constructor(e) {
		super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = $a, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
	}
}, ff = class extends rl {
	constructor(e) {
		super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
	}
};
function pf(e, t) {
	return !e || e.constructor === t ? e : typeof t.BYTES_PER_ELEMENT == "number" ? new t(e) : Array.prototype.slice.call(e);
}
function mf(e) {
	return e !== void 0 && e.inTangents !== void 0 && e.outTangents !== void 0;
}
var hf = class {
	constructor(e, t, n, r) {
		this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = r === void 0 ? new t.constructor(n) : r, this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
	}
	evaluate(e) {
		let t = this.parameterPositions, n = this._cachedIndex, r = t[n], i = t[n - 1];
		e: {
			t: {
				let a;
				n: {
					r: if (!(e < r)) {
						for (let a = n + 2;;) {
							if (r === void 0) {
								if (e < i) break r;
								return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
							}
							if (n === a) break;
							if (i = r, r = t[++n], e < r) break t;
						}
						a = t.length;
						break n;
					}
					if (!(e >= i)) {
						let o = t[1];
						e < o && (n = 2, i = o);
						for (let a = n - 2;;) {
							if (i === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
							if (n === a) break;
							if (r = i, i = t[--n - 1], e >= i) break t;
						}
						a = n, n = 0;
						break n;
					}
					break e;
				}
				for (; n < a;) {
					let r = n + a >>> 1;
					e < t[r] ? a = r : n = r + 1;
				}
				if (r = t[n], i = t[n - 1], i === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
				if (r === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
			}
			this._cachedIndex = n, this.intervalChanged_(n, i, r);
		}
		return this.interpolate_(n, i, e, r);
	}
	getSettings_() {
		return this.settings || this.DefaultSettings_;
	}
	copySampleValue_(e) {
		let t = this.resultBuffer, n = this.sampleValues, r = this.valueSize, i = e * r;
		for (let e = 0; e !== r; ++e) t[e] = n[i + e];
		return t;
	}
	interpolate_() {
		throw Error("THREE.Interpolant: Call to abstract method.");
	}
	intervalChanged_() {}
}, gf = class extends hf {
	constructor(e, t, n, r) {
		super(e, t, n, r), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
			endingStart: Xa,
			endingEnd: Xa
		};
	}
	intervalChanged_(e, t, n) {
		let r = this.parameterPositions, i = e - 2, a = e + 1, o = r[i], s = r[a];
		if (o === void 0) switch (this.getSettings_().endingStart) {
			case Za:
				i = e, o = 2 * t - n;
				break;
			case Qa:
				i = r.length - 2, o = t + r[i] - r[i + 1];
				break;
			default: i = e, o = n;
		}
		if (s === void 0) switch (this.getSettings_().endingEnd) {
			case Za:
				a = e, s = 2 * n - t;
				break;
			case Qa:
				a = 1, s = n + r[1] - r[0];
				break;
			default: a = e - 1, s = t;
		}
		let c = (n - t) * .5, l = this.valueSize;
		this._weightPrev = c / (t - o), this._weightNext = c / (s - n), this._offsetPrev = i * l, this._offsetNext = a * l;
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = this._offsetPrev, u = this._offsetNext, d = this._weightPrev, f = this._weightNext, p = (n - t) / (r - t), m = p * p, h = m * p, g = -d * h + 2 * d * m - d * p, _ = (1 + d) * h + (-1.5 - 2 * d) * m + (-.5 + d) * p + 1, v = (-1 - f) * h + (1.5 + f) * m + .5 * p, y = f * h - f * m;
		for (let e = 0; e !== o; ++e) i[e] = g * a[l + e] + _ * a[c + e] + v * a[s + e] + y * a[u + e];
		return i;
	}
}, _f = class extends hf {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = (n - t) / (r - t), u = 1 - l;
		for (let e = 0; e !== o; ++e) i[e] = a[c + e] * u + a[s + e] * l;
		return i;
	}
}, vf = class extends hf {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e) {
		return this.copySampleValue_(e - 1);
	}
}, yf = class extends hf {
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = this.inTangents, u = this.outTangents;
		if (!l || !u) {
			let e = (n - t) / (r - t), l = 1 - e;
			for (let t = 0; t !== o; ++t) i[t] = a[c + t] * l + a[s + t] * e;
			return i;
		}
		let d = o * 2, f = e - 1;
		for (let p = 0; p !== o; ++p) {
			let o = a[c + p], m = a[s + p], h = f * d + p * 2, g = u[h], _ = u[h + 1], v = e * d + p * 2, y = l[v], b = l[v + 1], x = Sf(n, t, g, y, r);
			i[p] = bf(x, o, _, b, m);
		}
		return i;
	}
};
function bf(e, t, n, r, i) {
	let a = 1 - e;
	return a * a * a * t + 3 * a * a * e * n + 3 * a * e * e * r + e * e * e * i;
}
function xf(e, t, n, r, i) {
	let a = 1 - e;
	return 3 * a * a * (n - t) + 6 * a * e * (r - n) + 3 * e * e * (i - r);
}
function Sf(e, t, n, r, i) {
	let a = (e - t) / (i - t);
	for (let o = 0; o < 8; o++) {
		let o = bf(a, t, n, r, i) - e;
		if (Math.abs(o) < 1e-10) break;
		let s = xf(a, t, n, r, i);
		if (Math.abs(s) < 1e-10) break;
		a = Math.max(0, Math.min(1, a - o / s));
	}
	return a;
}
var Cf = class {
	constructor(e, t, n, r) {
		if (e === void 0) throw Error("THREE.KeyframeTrack: track name is undefined");
		if (t === void 0 || t.length === 0) throw Error("THREE.KeyframeTrack: no keyframes in track named " + e);
		this.name = e, this.times = pf(t, this.TimeBufferType), this.values = pf(n, this.ValueBufferType), this.setInterpolation(r || this.DefaultInterpolation);
	}
	static toJSON(e) {
		let t = e.constructor, n;
		if (t.toJSON !== this.toJSON) n = t.toJSON(e);
		else {
			n = {
				name: e.name,
				times: pf(e.times, Array),
				values: pf(e.values, Array)
			};
			let t = e.getInterpolation();
			t !== e.DefaultInterpolation && (n.interpolation = t), mf(e.settings) && (n.settings = {
				inTangents: pf(e.settings.inTangents, Array),
				outTangents: pf(e.settings.outTangents, Array)
			});
		}
		return n.type = e.ValueTypeName, n;
	}
	InterpolantFactoryMethodDiscrete(e) {
		return new vf(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodLinear(e) {
		return new _f(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodSmooth(e) {
		return new gf(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodBezier(e) {
		let t = new yf(this.times, this.values, this.getValueSize(), e);
		return this.settings && (t.inTangents = this.settings.inTangents, t.outTangents = this.settings.outTangents), t;
	}
	setInterpolation(e) {
		let t;
		switch (e) {
			case Ka:
				t = this.InterpolantFactoryMethodDiscrete;
				break;
			case qa:
				t = this.InterpolantFactoryMethodLinear;
				break;
			case Ja:
				t = this.InterpolantFactoryMethodSmooth;
				break;
			case Ya: t = this.InterpolantFactoryMethodBezier;
		}
		if (t === void 0) {
			let t = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
			if (this.createInterpolant === void 0) {
				if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
				else throw Error(t);
			}
			return G("KeyframeTrack:", t), this;
		}
		return this.createInterpolant = t, this;
	}
	getInterpolation() {
		switch (this.createInterpolant) {
			case this.InterpolantFactoryMethodDiscrete: return Ka;
			case this.InterpolantFactoryMethodLinear: return qa;
			case this.InterpolantFactoryMethodSmooth: return Ja;
			case this.InterpolantFactoryMethodBezier: return Ya;
		}
	}
	getValueSize() {
		return this.values.length / this.times.length;
	}
	shift(e) {
		if (e !== 0) {
			let t = this.times;
			for (let n = 0, r = t.length; n !== r; ++n) t[n] += e;
			mf(this.settings) && (wf(this.settings.inTangents, e), wf(this.settings.outTangents, e));
		}
		return this;
	}
	scale(e) {
		if (e !== 1) {
			let t = this.times;
			for (let n = 0, r = t.length; n !== r; ++n) t[n] *= e;
			mf(this.settings) && (Tf(this.settings.inTangents, e), Tf(this.settings.outTangents, e));
		}
		return this;
	}
	trim(e, t) {
		let n = this.times, r = n.length, i = 0, a = r - 1;
		for (; i !== r && n[i] < e;) ++i;
		for (; a !== -1 && n[a] > t;) --a;
		if (++a, i !== 0 || a !== r) {
			i >= a && (a = Math.max(a, 1), i = a - 1);
			let e = this.getValueSize();
			this.times = n.slice(i, a), this.values = this.values.slice(i * e, a * e);
		}
		return this;
	}
	validate() {
		let e = !0, t = this.getValueSize();
		t - Math.floor(t) !== 0 && (K("KeyframeTrack: Invalid value size in track.", this), e = !1);
		let n = this.times, r = this.values, i = n.length;
		i === 0 && (K("KeyframeTrack: Track is empty.", this), e = !1);
		let a = null;
		for (let t = 0; t !== i; t++) {
			let r = n[t];
			if (typeof r == "number" && isNaN(r)) {
				K("KeyframeTrack: Time is not a valid number.", this, t, r), e = !1;
				break;
			}
			if (a !== null && a > r) {
				K("KeyframeTrack: Out of order keys.", this, t, r, a), e = !1;
				break;
			}
			a = r;
		}
		if (r !== void 0 && lo(r)) for (let t = 0, n = r.length; t !== n; ++t) {
			let n = r[t];
			if (isNaN(n)) {
				K("KeyframeTrack: Value is not a valid number.", this, t, n), e = !1;
				break;
			}
		}
		return e;
	}
	optimize() {
		let e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), r = this.getInterpolation() === Ja, i = e.length - 1, a = 1;
		for (let o = 1; o < i; ++o) {
			let i = !1, s = e[o];
			if (s !== e[o + 1] && (o !== 1 || s !== e[0])) {
				if (r) i = !0;
				else {
					let e = o * n, r = e - n, a = e + n;
					for (let o = 0; o !== n; ++o) {
						let n = t[e + o];
						if (n !== t[r + o] || n !== t[a + o]) {
							i = !0;
							break;
						}
					}
				}
			}
			if (i) {
				if (o !== a) {
					e[a] = e[o];
					let r = o * n, i = a * n;
					for (let e = 0; e !== n; ++e) t[i + e] = t[r + e];
				}
				++a;
			}
		}
		if (i > 0) {
			e[a] = e[i];
			for (let e = i * n, r = a * n, o = 0; o !== n; ++o) t[r + o] = t[e + o];
			++a;
		}
		return a === e.length ? (this.times = e, this.values = t) : (this.times = e.slice(0, a), this.values = t.slice(0, a * n)), this;
	}
	clone() {
		let e = this.times.slice(), t = this.values.slice(), n = new this.constructor(this.name, e, t);
		return n.createInterpolant = this.createInterpolant, mf(this.settings) && (n.settings = {
			inTangents: this.settings.inTangents.slice(),
			outTangents: this.settings.outTangents.slice()
		}), n;
	}
};
function wf(e, t) {
	for (let n = 0, r = e.length; n !== r; n += 2) e[n] += t;
}
function Tf(e, t) {
	for (let n = 0, r = e.length; n !== r; n += 2) e[n] *= t;
}
Cf.prototype.ValueTypeName = "", Cf.prototype.TimeBufferType = Float32Array, Cf.prototype.ValueBufferType = Float32Array, Cf.prototype.DefaultInterpolation = qa;
var Ef = class extends Cf {
	constructor(e, t, n) {
		super(e, t, n);
	}
};
Ef.prototype.ValueTypeName = "bool", Ef.prototype.ValueBufferType = Array, Ef.prototype.DefaultInterpolation = Ka, Ef.prototype.InterpolantFactoryMethodLinear = void 0, Ef.prototype.InterpolantFactoryMethodSmooth = void 0;
var Df = class extends Cf {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
Df.prototype.ValueTypeName = "color";
var Of = class extends Cf {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
Of.prototype.ValueTypeName = "number";
var kf = class extends hf {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = (n - t) / (r - t), c = e * o;
		for (let e = c + o; c !== e; c += 4) Jo.slerpFlat(i, 0, a, c - o, a, c, s);
		return i;
	}
}, Af = class extends Cf {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	InterpolantFactoryMethodLinear(e) {
		return new kf(this.times, this.values, this.getValueSize(), e);
	}
};
Af.prototype.ValueTypeName = "quaternion", Af.prototype.InterpolantFactoryMethodSmooth = void 0;
var jf = class extends Cf {
	constructor(e, t, n) {
		super(e, t, n);
	}
};
jf.prototype.ValueTypeName = "string", jf.prototype.ValueBufferType = Array, jf.prototype.DefaultInterpolation = Ka, jf.prototype.InterpolantFactoryMethodLinear = void 0, jf.prototype.InterpolantFactoryMethodSmooth = void 0;
var Mf = class extends Cf {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
Mf.prototype.ValueTypeName = "vector";
var Nf = class extends Ws {
	static registerNode(e) {
		this.prototype._lightNode = e;
	}
	constructor(e, t = 1) {
		super(), this.isLight = !0, this.type = "Light", this.color = new X(e), this.intensity = t;
	}
	copy(e, t) {
		return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, t;
	}
}, Pf = /*@__PURE__*/ new _s(), Ff = /*@__PURE__*/ new J(), If = /*@__PURE__*/ new J(), Lf = class {
	constructor(e) {
		this.camera = e, this.intensity = 1, this.bias = 0, this.biasNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new q(512, 512), this.mapType = Vi, this.map = null, this.mapPass = null, this.matrix = new _s(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new $l(), this._frameExtents = new q(1, 1), this._viewportCount = 1, this._viewports = [new fs(0, 0, 1, 1)];
	}
	getViewportCount() {
		return this._viewportCount;
	}
	getCamera() {
		return this.camera;
	}
	getFrustum() {
		return this._frustum;
	}
	updateMatrices(e) {
		let t = this.camera;
		Ff.setFromMatrixPosition(e.matrixWorld), t.position.copy(Ff), If.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(If), t.updateMatrixWorld(), this._updateMatrix(t, this.matrix, this._frustum);
	}
	_updateMatrix(e, t, n, r) {
		Pf.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), n.setFromProjectionMatrix(Pf, e.coordinateSystem, e.reversedDepth);
		let i = this._frameExtents, a = r ? r.z / i.x : 1, o = r ? r.w / i.y : 1, s = r ? r.x / i.x : 0, c = r ? r.y / i.y : 0;
		e.coordinateSystem === 2001 || e.reversedDepth ? t.set(.5 * a, 0, 0, .5 * a + s, 0, .5 * o, 0, .5 * o + c, 0, 0, 1, 0, 0, 0, 0, 1) : t.set(.5 * a, 0, 0, .5 * a + s, 0, .5 * o, 0, .5 * o + c, 0, 0, .5, .5, 0, 0, 0, 1), t.multiply(Pf);
	}
	getViewport(e) {
		return this._viewports[e];
	}
	getFrameExtents() {
		return this._frameExtents;
	}
	dispose() {
		this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
	}
	copy(e) {
		return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate, this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this.mapType = e.mapType, this.biasNode = e.biasNode, this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	toJSON() {
		let e = {};
		return e.intensity = this.intensity, e.bias = this.bias, e.normalBias = this.normalBias, e.radius = this.radius, e.blurSamples = this.blurSamples, e.mapSize = this.mapSize.toArray(), e.mapType = this.mapType, e.camera = this.camera.toJSON(!1).object, delete e.camera.matrix, e;
	}
}, Rf = /*@__PURE__*/ new J(), zf = /*@__PURE__*/ new Jo(), Bf = /*@__PURE__*/ new J(), Vf = class extends Ws {
	constructor() {
		super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new _s(), this.projectionMatrix = new _s(), this.projectionMatrixInverse = new _s(), this.coordinateSystem = so, this._reversedDepth = !1;
	}
	get reversedDepth() {
		return this._reversedDepth;
	}
	copy(e, t) {
		return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
	}
	getWorldDirection(e) {
		return super.getWorldDirection(e).negate();
	}
	updateMatrixWorld(e) {
		super.updateMatrixWorld(e), this.matrixWorld.decompose(Rf, zf, Bf), Bf.x === 1 && Bf.y === 1 && Bf.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Rf, zf, Bf.set(1, 1, 1)).invert();
	}
	updateWorldMatrix(e, t, n = !1) {
		super.updateWorldMatrix(e, t, n), this.matrixWorld.decompose(Rf, zf, Bf), Bf.x === 1 && Bf.y === 1 && Bf.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Rf, zf, Bf.set(1, 1, 1)).invert();
	}
	clone() {
		return new this.constructor().copy(this);
	}
}, Hf = /*@__PURE__*/ new J(), Uf = /*@__PURE__*/ new q(), Wf = /*@__PURE__*/ new q(), Gf = class extends Vf {
	constructor(e = 50, t = 1, n = .1, r = 2e3) {
		super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
	}
	copy(e, t) {
		return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
	}
	setFocalLength(e) {
		let t = .5 * this.getFilmHeight() / e;
		this.fov = Co * 2 * Math.atan(t), this.updateProjectionMatrix();
	}
	getFocalLength() {
		let e = Math.tan(So * .5 * this.fov);
		return .5 * this.getFilmHeight() / e;
	}
	getEffectiveFOV() {
		return Co * 2 * Math.atan(Math.tan(So * .5 * this.fov) / this.zoom);
	}
	getFilmWidth() {
		return this.filmGauge * Math.min(this.aspect, 1);
	}
	getFilmHeight() {
		return this.filmGauge / Math.max(this.aspect, 1);
	}
	getViewBounds(e, t, n) {
		Hf.set(-1, -1, .5).applyMatrix4(this.projectionMatrixInverse), t.set(Hf.x, Hf.y).multiplyScalar(-e / Hf.z), Hf.set(1, 1, .5).applyMatrix4(this.projectionMatrixInverse), n.set(Hf.x, Hf.y).multiplyScalar(-e / Hf.z);
	}
	getViewSize(e, t) {
		return this.getViewBounds(e, Uf, Wf), t.subVectors(Wf, Uf);
	}
	setViewOffset(e, t, n, r, i, a) {
		this.aspect = e / t, this.view === null && (this.view = {
			enabled: !0,
			fullWidth: 1,
			fullHeight: 1,
			offsetX: 0,
			offsetY: 0,
			width: 1,
			height: 1
		}), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = i, this.view.height = a, this.updateProjectionMatrix();
	}
	clearViewOffset() {
		this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
	}
	updateProjectionMatrix() {
		let e = this.near, t = e * Math.tan(So * .5 * this.fov) / this.zoom, n = 2 * t, r = this.aspect * n, i = -.5 * r, a = this.view;
		if (this.view !== null && this.view.enabled) {
			let e = a.fullWidth, o = a.fullHeight;
			i += a.offsetX * r / e, t -= a.offsetY * n / o, r *= a.width / e, n *= a.height / o;
		}
		let o = this.filmOffset;
		o !== 0 && (i += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(i, i + r, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
	}
}, Kf = class extends Lf {
	constructor() {
		super(new Gf(50, 1, .5, 500)), this.isSpotLightShadow = !0, this.focus = 1, this.aspect = 1;
	}
	updateMatrices(e) {
		let t = this.camera, n = Co * 2 * e.angle * this.focus, r = this.mapSize.width / this.mapSize.height * this.aspect, i = e.distance || t.far;
		(n !== t.fov || r !== t.aspect || i !== t.far) && (t.fov = n, t.aspect = r, t.far = i, t.updateProjectionMatrix()), super.updateMatrices(e);
	}
	copy(e) {
		return super.copy(e), this.focus = e.focus, this.aspect = e.aspect, this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.focus = this.focus, e.aspect = this.aspect, e;
	}
}, qf = class extends Nf {
	constructor(e, t, n = 0, r = Math.PI / 3, i = 0, a = 2) {
		super(e, t), this.isSpotLight = !0, this.type = "SpotLight", this.position.copy(Ws.DEFAULT_UP), this.updateMatrix(), this.target = new Ws(), this.distance = n, this.angle = r, this.penumbra = i, this.decay = a, this.map = null, this.shadow = new Kf();
	}
	get power() {
		return this.intensity * Math.PI;
	}
	set power(e) {
		this.intensity = e / Math.PI;
	}
	dispose() {
		super.dispose(), this.shadow.dispose();
	}
	copy(e, t) {
		return super.copy(e, t), this.distance = e.distance, this.angle = e.angle, this.penumbra = e.penumbra, this.decay = e.decay, this.target = e.target.clone(), this.map = e.map, this.shadow = e.shadow.clone(), this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.distance = this.distance, t.object.angle = this.angle, t.object.decay = this.decay, t.object.penumbra = this.penumbra, t.object.target = this.target.uuid, this.map && this.map.isTexture && (t.object.map = this.map.toJSON(e).uuid), t.object.shadow = this.shadow.toJSON(), t;
	}
}, Jf = class extends Lf {
	constructor() {
		super(new Gf(90, 1, .5, 500)), this.isPointLightShadow = !0;
	}
}, Yf = class extends Nf {
	constructor(e, t, n = 0, r = 2) {
		super(e, t), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = r, this.shadow = new Jf();
	}
	get power() {
		return this.intensity * 4 * Math.PI;
	}
	set power(e) {
		this.intensity = e / (4 * Math.PI);
	}
	dispose() {
		super.dispose(), this.shadow.dispose();
	}
	copy(e, t) {
		return super.copy(e, t), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.distance = this.distance, t.object.decay = this.decay, t.object.shadow = this.shadow.toJSON(), t;
	}
}, Xf = class extends Vf {
	constructor(e = -1, t = 1, n = 1, r = -1, i = .1, a = 2e3) {
		super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = r, this.near = i, this.far = a, this.updateProjectionMatrix();
	}
	copy(e, t) {
		return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
	}
	setViewOffset(e, t, n, r, i, a) {
		this.view === null && (this.view = {
			enabled: !0,
			fullWidth: 1,
			fullHeight: 1,
			offsetX: 0,
			offsetY: 0,
			width: 1,
			height: 1
		}), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = i, this.view.height = a, this.updateProjectionMatrix();
	}
	clearViewOffset() {
		this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
	}
	updateProjectionMatrix() {
		let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2, i = n - e, a = n + e, o = r + t, s = r - t;
		if (this.view !== null && this.view.enabled) {
			let e = (this.right - this.left) / this.view.fullWidth / this.zoom, t = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
			i += e * this.view.offsetX, a = i + e * this.view.width, o -= t * this.view.offsetY, s = o - t * this.view.height;
		}
		this.projectionMatrix.makeOrthographic(i, a, o, s, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
	}
}, Zf = class extends Lf {
	constructor() {
		super(new Xf(-5, 5, 5, -5, .5, 500)), this.isDirectionalLightShadow = !0;
	}
}, Qf = class extends Nf {
	constructor(e, t) {
		super(e, t), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Ws.DEFAULT_UP), this.updateMatrix(), this.target = new Ws(), this.shadow = new Zf();
	}
	dispose() {
		super.dispose(), this.shadow.dispose();
	}
	copy(e) {
		return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.shadow = this.shadow.toJSON(), t.object.target = this.target.uuid, t;
	}
}, $f = -90, ep = 1, tp = class extends Ws {
	constructor(e, t, n) {
		super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
		let r = new Gf($f, ep, e, t);
		r.layers = this.layers, this.add(r);
		let i = new Gf($f, ep, e, t);
		i.layers = this.layers, this.add(i);
		let a = new Gf($f, ep, e, t);
		a.layers = this.layers, this.add(a);
		let o = new Gf($f, ep, e, t);
		o.layers = this.layers, this.add(o);
		let s = new Gf($f, ep, e, t);
		s.layers = this.layers, this.add(s);
		let c = new Gf($f, ep, e, t);
		c.layers = this.layers, this.add(c);
	}
	updateCoordinateSystem() {
		let e = this.coordinateSystem, t = this.children.concat(), [n, r, i, a, o, s] = t;
		for (let e of t) this.remove(e);
		if (e === 2e3) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), i.up.set(0, 0, -1), i.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), s.up.set(0, 1, 0), s.lookAt(0, 0, -1);
		else if (e === 2001) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), i.up.set(0, 0, 1), i.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), s.up.set(0, -1, 0), s.lookAt(0, 0, -1);
		else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
		for (let e of t) this.add(e), e.updateMatrixWorld();
	}
	update(e, t) {
		this.parent === null && this.updateMatrixWorld();
		let { renderTarget: n, activeMipmapLevel: r } = this;
		this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
		let [i, a, o, s, c, l] = this.children, u = e.getRenderTarget(), d = e.getActiveCubeFace(), f = e.getActiveMipmapLevel(), p = e.xr.enabled;
		e.xr.enabled = !1;
		let m = n.texture.mipmapsAutoUpdate;
		n.texture.mipmapsAutoUpdate = !1;
		let h = !1;
		h = e.isWebGLRenderer === !0 ? e.state.buffers.depth.getReversed() : e.reversedDepthBuffer, e.setRenderTarget(n, 0, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, i), e.setRenderTarget(n, 1, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, a), e.setRenderTarget(n, 2, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, o), e.setRenderTarget(n, 3, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, s), e.setRenderTarget(n, 4, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, c), n.texture.mipmapsAutoUpdate = m, e.setRenderTarget(n, 5, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, l), e.setRenderTarget(u, d, f), e.xr.enabled = p, n.texture.needsPMREMUpdate = !0;
	}
}, np = class extends Gf {
	constructor(e = []) {
		super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e, this.perCameraFrustumCulled = !1;
	}
}, rp = "\\[\\]\\.:\\/", ip = /* @__PURE__ */ RegExp("[\\[\\]\\.:\\/]", "g"), ap = "[^\\[\\]\\.:\\/]", op = "[^" + rp.replace("\\.", "") + "]", sp = /*@__PURE__*/ "((?:WC+[\\/:])*)".replace("WC", ap), cp = /*@__PURE__*/ "(WCOD+)?".replace("WCOD", op), lp = /*@__PURE__*/ "(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC", ap), up = /*@__PURE__*/ "\\.(WC+)(?:\\[(.+)\\])?".replace("WC", ap), dp = RegExp("^" + sp + cp + lp + up + "$"), fp = [
	"material",
	"materials",
	"bones",
	"map"
], pp = class {
	constructor(e, t, n) {
		let r = n || mp.parseTrackName(t);
		this._targetGroup = e, this._bindings = e.subscribe_(t, r);
	}
	getValue(e, t) {
		this.bind();
		let n = this._targetGroup.nCachedObjects_, r = this._bindings[n];
		r !== void 0 && r.getValue(e, t);
	}
	setValue(e, t) {
		let n = this._bindings;
		for (let r = this._targetGroup.nCachedObjects_, i = n.length; r !== i; ++r) n[r].setValue(e, t);
	}
	bind() {
		let e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
	}
	unbind() {
		let e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
	}
}, mp = class e {
	constructor(t, n, r) {
		this.path = n, this.parsedPath = r || e.parseTrackName(n), this.node = e.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
	static create(t, n, r) {
		return t && t.isAnimationObjectGroup ? new e.Composite(t, n, r) : new e(t, n, r);
	}
	static sanitizeNodeName(e) {
		return e.replace(/\s/g, "_").replace(ip, "");
	}
	static parseTrackName(e) {
		let t = dp.exec(e);
		if (t === null) throw Error("THREE.PropertyBinding: Cannot parse trackName: " + e);
		let n = {
			nodeName: t[2],
			objectName: t[3],
			objectIndex: t[4],
			propertyName: t[5],
			propertyIndex: t[6]
		}, r = n.nodeName && n.nodeName.lastIndexOf(".");
		if (r !== void 0 && r !== -1) {
			let e = n.nodeName.substring(r + 1);
			fp.indexOf(e) !== -1 && (n.nodeName = n.nodeName.substring(0, r), n.objectName = e);
		}
		if (n.propertyName === null || n.propertyName.length === 0) throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + e);
		return n;
	}
	static findNode(e, t) {
		if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
		if (e.skeleton) {
			let n = e.skeleton.getBoneByName(t);
			if (n !== void 0) return n;
		}
		if (e.children) {
			let n = function(e) {
				for (let r = 0; r < e.length; r++) {
					let i = e[r];
					if (i.name === t || i.uuid === t) return i;
					let a = n(i.children);
					if (a) return a;
				}
				return null;
			}, r = n(e.children);
			if (r) return r;
		}
		return null;
	}
	_getValue_unavailable() {}
	_setValue_unavailable() {}
	_getValue_direct(e, t) {
		e[t] = this.targetObject[this.propertyName];
	}
	_getValue_array(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) e[t++] = n[r];
	}
	_getValue_arrayElement(e, t) {
		e[t] = this.resolvedProperty[this.propertyIndex];
	}
	_getValue_toArray(e, t) {
		this.resolvedProperty.toArray(e, t);
	}
	_setValue_direct(e, t) {
		this.targetObject[this.propertyName] = e[t];
	}
	_setValue_direct_setNeedsUpdate(e, t) {
		this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = !0;
	}
	_setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
		this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_array(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
	}
	_setValue_array_setNeedsUpdate(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
		this.targetObject.needsUpdate = !0;
	}
	_setValue_array_setMatrixWorldNeedsUpdate(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
		this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_arrayElement(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t];
	}
	_setValue_arrayElement_setNeedsUpdate(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = !0;
	}
	_setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_fromArray(e, t) {
		this.resolvedProperty.fromArray(e, t);
	}
	_setValue_fromArray_setNeedsUpdate(e, t) {
		this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = !0;
	}
	_setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
		this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_getValue_unbound(e, t) {
		this.bind(), this.getValue(e, t);
	}
	_setValue_unbound(e, t) {
		this.bind(), this.setValue(e, t);
	}
	bind() {
		let t = this.node, n = this.parsedPath, r = n.objectName, i = n.propertyName, a = n.propertyIndex;
		if (t || (t = e.findNode(this.rootNode, n.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
			G("PropertyBinding: No target node found for track: " + this.path + ".");
			return;
		}
		if (r) {
			let e = n.objectIndex;
			switch (r) {
				case "materials":
					if (!t.material) {
						K("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!t.material.materials) {
						K("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
						return;
					}
					t = t.material.materials;
					break;
				case "bones":
					if (!t.skeleton) {
						K("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
						return;
					}
					t = t.skeleton.bones;
					for (let n = 0; n < t.length; n++) if (t[n].name === e) {
						e = n;
						break;
					}
					break;
				case "map":
					if ("map" in t) {
						t = t.map;
						break;
					}
					if (!t.material) {
						K("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!t.material.map) {
						K("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
						return;
					}
					t = t.material.map;
					break;
				default:
					if (t[r] === void 0) {
						K("PropertyBinding: Can not bind to objectName of node undefined.", this);
						return;
					}
					t = t[r];
			}
			if (e !== void 0) {
				if (t[e] === void 0) {
					K("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
					return;
				}
				t = t[e];
			}
		}
		let o = t[i];
		if (o === void 0) {
			K("PropertyBinding: Trying to update property for track: " + n.nodeName + "." + i + " but it wasn't found.", t);
			return;
		}
		let s = this.Versioning.None;
		this.targetObject = t, t.isMaterial === !0 ? s = this.Versioning.NeedsUpdate : t.isObject3D === !0 && (s = this.Versioning.MatrixWorldNeedsUpdate);
		let c = this.BindingType.Direct;
		if (a !== void 0) {
			if (i === "morphTargetInfluences") {
				if (!t.geometry) {
					K("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
					return;
				}
				if (!t.geometry.morphAttributes) {
					K("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
					return;
				}
				t.morphTargetDictionary[a] !== void 0 && (a = t.morphTargetDictionary[a]);
			}
			c = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = a;
		} else o.fromArray !== void 0 && o.toArray !== void 0 ? (c = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (c = this.BindingType.EntireArray, this.resolvedProperty = o) : this.propertyName = i;
		this.getValue = this.GetterByBindingType[c], this.setValue = this.SetterByBindingTypeAndVersioning[c][s];
	}
	unbind() {
		this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
};
mp.Composite = pp, mp.prototype.BindingType = {
	Direct: 0,
	EntireArray: 1,
	ArrayElement: 2,
	HasFromToArray: 3
}, mp.prototype.Versioning = {
	None: 0,
	NeedsUpdate: 1,
	MatrixWorldNeedsUpdate: 2
}, mp.prototype.GetterByBindingType = [
	mp.prototype._getValue_direct,
	mp.prototype._getValue_array,
	mp.prototype._getValue_arrayElement,
	mp.prototype._getValue_toArray
], mp.prototype.SetterByBindingTypeAndVersioning = [
	[
		mp.prototype._setValue_direct,
		mp.prototype._setValue_direct_setNeedsUpdate,
		mp.prototype._setValue_direct_setMatrixWorldNeedsUpdate
	],
	[
		mp.prototype._setValue_array,
		mp.prototype._setValue_array_setNeedsUpdate,
		mp.prototype._setValue_array_setMatrixWorldNeedsUpdate
	],
	[
		mp.prototype._setValue_arrayElement,
		mp.prototype._setValue_arrayElement_setNeedsUpdate,
		mp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
	],
	[
		mp.prototype._setValue_fromArray,
		mp.prototype._setValue_fromArray_setNeedsUpdate,
		mp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
	]
], class {
	static {
		this.prototype.isMatrix2 = !0;
	}
	constructor(e, t, n, r) {
		this.elements = [
			1,
			0,
			0,
			1
		], e !== void 0 && this.set(e, t, n, r);
	}
	identity() {
		return this.set(1, 0, 0, 1), this;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 4; n++) this.elements[n] = e[n + t];
		return this;
	}
	set(e, t, n, r) {
		let i = this.elements;
		return i[0] = e, i[2] = t, i[1] = n, i[3] = r, this;
	}
};
function hp(e, t, n, r) {
	let i = gp(r);
	switch (n) {
		case ea: return e * t;
		case aa:
		case oa: return e * t / i.components * i.byteLength;
		case sa:
		case ca: return e * t * 2 / i.components * i.byteLength;
		case ta: return e * t * 3 / i.components * i.byteLength;
		case na:
		case la: return e * t * 4 / i.components * i.byteLength;
		case ua:
		case da: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
		case fa:
		case pa: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
		case ha:
		case _a: return Math.max(e, 16) * Math.max(t, 8) / 4;
		case ma:
		case ga: return Math.max(e, 8) * Math.max(t, 8) / 2;
		case va:
		case ya:
		case xa:
		case Sa: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
		case ba:
		case Ca:
		case wa:
		case Ta: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
		case Ea: return Math.floor((e + 4) / 5) * Math.floor((t + 3) / 4) * 16;
		case Da: return Math.floor((e + 4) / 5) * Math.floor((t + 4) / 5) * 16;
		case Oa: return Math.floor((e + 5) / 6) * Math.floor((t + 4) / 5) * 16;
		case ka: return Math.floor((e + 5) / 6) * Math.floor((t + 5) / 6) * 16;
		case Aa: return Math.floor((e + 7) / 8) * Math.floor((t + 4) / 5) * 16;
		case ja: return Math.floor((e + 7) / 8) * Math.floor((t + 5) / 6) * 16;
		case Ma: return Math.floor((e + 7) / 8) * Math.floor((t + 7) / 8) * 16;
		case Na: return Math.floor((e + 9) / 10) * Math.floor((t + 4) / 5) * 16;
		case Pa: return Math.floor((e + 9) / 10) * Math.floor((t + 5) / 6) * 16;
		case Fa: return Math.floor((e + 9) / 10) * Math.floor((t + 7) / 8) * 16;
		case Ia: return Math.floor((e + 9) / 10) * Math.floor((t + 9) / 10) * 16;
		case La: return Math.floor((e + 11) / 12) * Math.floor((t + 9) / 10) * 16;
		case Ra: return Math.floor((e + 11) / 12) * Math.floor((t + 11) / 12) * 16;
		case za:
		case Ba:
		case Va: return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
		case Ha:
		case Ua: return Math.ceil(e / 4) * Math.ceil(t / 4) * 8;
		case Wa:
		case Ga: return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
	}
	throw Error(`Unable to determine texture byte length for ${n} format.`);
}
function gp(e) {
	switch (e) {
		case Vi:
		case Hi: return {
			byteLength: 1,
			components: 1
		};
		case Wi:
		case Ui:
		case Ji: return {
			byteLength: 2,
			components: 1
		};
		case Yi:
		case Xi: return {
			byteLength: 2,
			components: 4
		};
		case Ki:
		case Gi:
		case qi: return {
			byteLength: 4,
			components: 1
		};
		case Qi:
		case $i: return {
			byteLength: 4,
			components: 3
		};
	}
	throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "187" } })), typeof window < "u" && (window.__THREE__ ? G("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "187");
// node_modules/three/build/three.module.js
function _p() {
	let e = null, t = !1, n = null, r = null;
	function i(t, a) {
		r = e.requestAnimationFrame(i), n(t, a);
	}
	return {
		start: function() {
			t !== !0 && n !== null && e !== null && (r = e.requestAnimationFrame(i), t = !0);
		},
		stop: function() {
			e !== null && e.cancelAnimationFrame(r), t = !1;
		},
		setAnimationLoop: function(e) {
			n = e;
		},
		setContext: function(t) {
			e = t;
		}
	};
}
function vp(e) {
	let t = /* @__PURE__ */ new WeakMap();
	function n(t, n) {
		let r = t.array, i = t.usage, a = r.byteLength, o = e.createBuffer();
		e.bindBuffer(n, o), e.bufferData(n, r, i), t.onUploadCallback();
		let s;
		if (r instanceof Float32Array) s = e.FLOAT;
		else if (typeof Float16Array < "u" && r instanceof Float16Array) s = e.HALF_FLOAT;
		else if (r instanceof Uint16Array) s = t.isFloat16BufferAttribute ? e.HALF_FLOAT : e.UNSIGNED_SHORT;
		else if (r instanceof Int16Array) s = e.SHORT;
		else if (r instanceof Uint32Array) s = e.UNSIGNED_INT;
		else if (r instanceof Int32Array) s = e.INT;
		else if (r instanceof Int8Array) s = e.BYTE;
		else if (r instanceof Uint8Array) s = e.UNSIGNED_BYTE;
		else if (r instanceof Uint8ClampedArray) s = e.UNSIGNED_BYTE;
		else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: " + r);
		return {
			buffer: o,
			type: s,
			bytesPerElement: r.BYTES_PER_ELEMENT,
			version: t.version,
			size: a
		};
	}
	function r(t, n, r) {
		let i = n.array, a = n.updateRanges;
		if (e.bindBuffer(r, t), a.length === 0) e.bufferSubData(r, 0, i);
		else {
			a.sort((e, t) => e.start - t.start);
			let t = 0;
			for (let e = 1; e < a.length; e++) {
				let n = a[t], r = a[e];
				r.start <= n.start + n.count + 1 ? n.count = Math.max(n.count, r.start + r.count - n.start) : (++t, a[t] = r);
			}
			a.length = t + 1;
			for (let t = 0, n = a.length; t < n; t++) {
				let n = a[t];
				e.bufferSubData(r, n.start * i.BYTES_PER_ELEMENT, i, n.start, n.count);
			}
			n.clearUpdateRanges();
		}
		n.onUploadCallback();
	}
	function i(e) {
		return e.isInterleavedBufferAttribute && (e = e.data), t.get(e);
	}
	function a(n) {
		n.isInterleavedBufferAttribute && (n = n.data);
		let r = t.get(n);
		r && (e.deleteBuffer(r.buffer), t.delete(n));
	}
	function o(e, i) {
		if (e.isInterleavedBufferAttribute && (e = e.data), e.isGLBufferAttribute) {
			let n = t.get(e);
			(!n || n.version < e.version) && t.set(e, {
				buffer: e.buffer,
				type: e.type,
				bytesPerElement: e.elementSize,
				version: e.version
			});
			return;
		}
		let a = t.get(e);
		if (a === void 0) t.set(e, n(e, i));
		else if (a.version < e.version) {
			if (a.size !== e.array.byteLength) throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
			r(a.buffer, e, i), a.version = e.version;
		}
	}
	return {
		get: i,
		remove: a,
		update: o
	};
}
var yp = {
	alphahash_fragment: "#ifdef USE_ALPHAHASH\n	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif",
	alphahash_pars_fragment: "#ifdef USE_ALPHAHASH\n	const float ALPHA_HASH_SCALE = 0.05;\n	float hash2D( vec2 value ) {\n		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n	}\n	float hash3D( vec3 value ) {\n		return hash2D( vec2( hash2D( value.xy ), value.z ) );\n	}\n	float getAlphaHashThreshold( vec3 position ) {\n		float maxDeriv = max(\n			length( dFdx( position.xyz ) ),\n			length( dFdy( position.xyz ) )\n		);\n		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n		vec2 pixScales = vec2(\n			exp2( floor( log2( pixScale ) ) ),\n			exp2( ceil( log2( pixScale ) ) )\n		);\n		vec2 alpha = vec2(\n			hash3D( floor( pixScales.x * position.xyz ) ),\n			hash3D( floor( pixScales.y * position.xyz ) )\n		);\n		float lerpFactor = fract( log2( pixScale ) );\n		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n		float a = min( lerpFactor, 1.0 - lerpFactor );\n		vec3 cases = vec3(\n			x * x / ( 2.0 * a * ( 1.0 - a ) ),\n			( x - 0.5 * a ) / ( 1.0 - a ),\n			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n		);\n		float threshold = ( x < ( 1.0 - a ) )\n			? ( ( x < a ) ? cases.x : cases.y )\n			: cases.z;\n		return clamp( threshold , 1.0e-6, 1.0 );\n	}\n#endif",
	alphamap_fragment: "#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif",
	alphamap_pars_fragment: "#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
	alphatest_fragment: "#ifdef USE_ALPHATEST\n	#ifdef ALPHA_TO_COVERAGE\n	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n	if ( diffuseColor.a == 0.0 ) discard;\n	#else\n	if ( diffuseColor.a < alphaTest ) discard;\n	#endif\n#endif",
	alphatest_pars_fragment: "#ifdef USE_ALPHATEST\n	uniform float alphaTest;\n#endif",
	aomap_fragment: "#ifdef USE_AOMAP\n	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n	reflectedLight.indirectDiffuse *= ambientOcclusion;\n	#if defined( USE_CLEARCOAT ) \n		clearcoatSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_SHEEN ) \n		sheenSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD )\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n	#endif\n#endif",
	aomap_pars_fragment: "#ifdef USE_AOMAP\n	uniform sampler2D aoMap;\n	uniform float aoMapIntensity;\n#endif",
	batching_pars_vertex: "#ifdef USE_BATCHING\n	#if ! defined( GL_ANGLE_multi_draw )\n	#define gl_DrawID _gl_DrawID\n	uniform int _gl_DrawID;\n	#endif\n	uniform highp sampler2D batchingTexture;\n	uniform highp usampler2D batchingIdTexture;\n	mat4 getBatchingMatrix( const in float i ) {\n		int size = textureSize( batchingTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n	float getIndirectIndex( const in int i ) {\n		int size = textureSize( batchingIdTexture, 0 ).x;\n		int x = i % size;\n		int y = i / size;\n		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n	}\n#endif\n#ifdef USE_BATCHING_COLOR\n	uniform sampler2D batchingColorTexture;\n	vec4 getBatchingColor( const in float i ) {\n		int size = textureSize( batchingColorTexture, 0 ).x;\n		int j = int( i );\n		int x = j % size;\n		int y = j / size;\n		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );\n	}\n#endif",
	batching_vertex: "#ifdef USE_BATCHING\n	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif",
	begin_vertex: "vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n	vPosition = vec3( position );\n#endif",
	beginnormal_vertex: "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n	vec3 objectTangent = vec3( tangent.xyz );\n#endif",
	bsdfs: "float G_BlinnPhong_Implicit( ) {\n	return 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( specularColor, 1.0, dotVH );\n	float G = G_BlinnPhong_Implicit( );\n	float D = D_BlinnPhong( shininess, dotNH );\n	return F * ( G * D );\n} // validated",
	iridescence_fragment: "#ifdef USE_IRIDESCENCE\n	const mat3 XYZ_TO_REC709 = mat3(\n		 3.2404542, -0.9692660,  0.0556434,\n		-1.5371385,  1.8760108, -0.2040259,\n		-0.4985314,  0.0415560,  1.0572252\n	);\n	vec3 Fresnel0ToIor( vec3 fresnel0 ) {\n		vec3 sqrtF0 = sqrt( fresnel0 );\n		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n	}\n	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n	}\n	float IorToFresnel0( float transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n	}\n	vec3 evalSensitivity( float OPD, vec3 shift ) {\n		float phase = 2.0 * PI * OPD * 1.0e-9;\n		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n		xyz /= 1.0685e-7;\n		vec3 rgb = XYZ_TO_REC709 * xyz;\n		return rgb;\n	}\n	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n		vec3 I;\n		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n		float cosTheta2Sq = 1.0 - sinTheta2Sq;\n		if ( cosTheta2Sq < 0.0 ) {\n			return vec3( 1.0 );\n		}\n		float cosTheta2 = sqrt( cosTheta2Sq );\n		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n		float R12 = F_Schlick( R0, 1.0, cosTheta1 );\n		float T121 = 1.0 - R12;\n		float phi12 = 0.0;\n		if ( iridescenceIOR < outsideIOR ) phi12 = PI;\n		float phi21 = PI - phi12;\n		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n		vec3 phi23 = vec3( 0.0 );\n		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n		vec3 phi = vec3( phi21 ) + phi23;\n		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n		vec3 r123 = sqrt( R123 );\n		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n		vec3 C0 = R12 + Rs;\n		I = C0;\n		vec3 Cm = Rs - T121;\n		for ( int m = 1; m <= 2; ++ m ) {\n			Cm *= r123;\n			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n			I += Cm * Sm;\n		}\n		return max( I, vec3( 0.0 ) );\n	}\n#endif",
	bumpmap_pars_fragment: "#ifdef USE_BUMPMAP\n	uniform sampler2D bumpMap;\n	uniform float bumpScale;\n	vec2 dHdxy_fwd() {\n		vec2 dSTdx = dFdx( vBumpMapUv );\n		vec2 dSTdy = dFdy( vBumpMapUv );\n		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n		return vec2( dBx, dBy );\n	}\n	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n		vec3 vN = surf_norm;\n		vec3 R1 = cross( vSigmaY, vN );\n		vec3 R2 = cross( vN, vSigmaX );\n		float fDet = dot( vSigmaX, R1 ) * faceDirection;\n		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n		return normalize( abs( fDet ) * surf_norm - vGrad );\n	}\n#endif",
	clipping_planes_fragment: "#if NUM_CLIPPING_PLANES > 0\n	vec4 plane;\n	#ifdef ALPHA_TO_COVERAGE\n		float distanceToPlane, distanceGradient;\n		float clipOpacity = 1.0;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n			distanceGradient = fwidth( distanceToPlane ) / 2.0;\n			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			if ( clipOpacity == 0.0 ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			float unionClipOpacity = 1.0;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n				distanceGradient = fwidth( distanceToPlane ) / 2.0;\n				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			}\n			#pragma unroll_loop_end\n			clipOpacity *= 1.0 - unionClipOpacity;\n		#endif\n		diffuseColor.a *= clipOpacity;\n		if ( diffuseColor.a == 0.0 ) discard;\n	#else\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			bool clipped = true;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n			}\n			#pragma unroll_loop_end\n			if ( clipped ) discard;\n		#endif\n	#endif\n#endif",
	clipping_planes_pars_fragment: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",
	clipping_planes_pars_vertex: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n#endif",
	clipping_planes_vertex: "#if NUM_CLIPPING_PLANES > 0\n	vClipPosition = - mvPosition.xyz;\n#endif",
	color_fragment: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )\n	diffuseColor *= vColor;\n#endif",
	color_pars_fragment: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#endif",
	color_pars_vertex: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	varying vec4 vColor;\n#endif",
	color_vertex: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	vColor = vec4( 1.0 );\n#endif\n#ifdef USE_COLOR_ALPHA\n	vColor *= color;\n#elif defined( USE_COLOR )\n	vColor.rgb *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n	vColor.rgb *= instanceColor.rgb;\n#endif\n#ifdef USE_BATCHING_COLOR\n	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );\n#endif",
	common: "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n	const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n	return fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n	float precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n	float precisionSafeLength( vec3 v ) {\n		float maxComponent = max3( abs( v ) );\n		return length( v / maxComponent ) * maxComponent;\n	}\n#endif\nstruct IncidentLight {\n	vec3 color;\n	vec3 direction;\n	bool visible;\n};\nstruct ReflectedLight {\n	vec3 directDiffuse;\n	vec3 directSpecular;\n	vec3 indirectDiffuse;\n	vec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n	varying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\n#define inverseTransformDirection transformDirectionByInverseViewMatrix\nvec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {\n	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );\n}\nvec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {\n	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n	return m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n	return vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n	return RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated",
	defaultnormal_vertex: "vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n	vec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n	mat3 bm = mat3( batchingMatrix );\n	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n	transformedNormal = bm * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = bm * transformedTangent;\n	#endif\n#endif\n#ifdef USE_INSTANCING\n	mat3 im = mat3( instanceMatrix );\n	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n	transformedNormal = im * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = im * transformedTangent;\n	#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n	transformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n#endif",
	displacementmap_pars_vertex: "#ifdef USE_DISPLACEMENTMAP\n	uniform sampler2D displacementMap;\n	uniform float displacementScale;\n	uniform float displacementBias;\n#endif",
	displacementmap_vertex: "#ifdef USE_DISPLACEMENTMAP\n	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif",
	emissivemap_fragment: "#ifdef USE_EMISSIVEMAP\n	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n		emissiveColor = sRGBTransferEOTF( emissiveColor );\n	#endif\n	totalEmissiveRadiance *= emissiveColor.rgb;\n#endif",
	emissivemap_pars_fragment: "#ifdef USE_EMISSIVEMAP\n	uniform sampler2D emissiveMap;\n#endif",
	colorspace_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );",
	colorspace_pars_fragment: "vec4 LinearTransferOETF( in vec4 value ) {\n	return value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}",
	envmap_fragment: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vec3 cameraToFrag;\n		if ( isOrthographic ) {\n			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToFrag = normalize( vWorldPosition - cameraPosition );\n		}\n		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( cameraToFrag, worldNormal );\n		#else\n			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n		#endif\n	#else\n		vec3 reflectVec = vReflect;\n	#endif\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );\n		#ifdef ENVMAP_BLENDING_MULTIPLY\n			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n		#elif defined( ENVMAP_BLENDING_MIX )\n			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n		#elif defined( ENVMAP_BLENDING_ADD )\n			outgoingLight += envColor.xyz * specularStrength * reflectivity;\n		#endif\n	#endif\n#endif",
	envmap_common_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float envMapIntensity;\n	uniform mat3 envMapRotation;\n	uniform samplerCube envMap;\n	#ifdef ENVMAP_TYPE_PMREM\n		float roughnessToMip( const in float roughness ) {\n			float r = clamp( roughness, 0.0, 1.0 );\n			return ENVMAP_MAX_LOD * r * ( 2.0 - r );\n		}\n	#endif\n#endif",
	envmap_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float reflectivity;\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		varying vec3 vWorldPosition;\n		uniform float refractionRatio;\n	#else\n		varying vec3 vReflect;\n	#endif\n#endif",
	envmap_pars_vertex: "#ifdef USE_ENVMAP\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		\n		varying vec3 vWorldPosition;\n	#else\n		varying vec3 vReflect;\n		uniform float refractionRatio;\n	#endif\n#endif",
	envmap_physical_pars_fragment: "#ifdef USE_ENVMAP\n	vec3 getIBLIrradiance( const in vec3 normal ) {\n		#ifdef ENVMAP_TYPE_PMREM\n			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );\n			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );\n			return PI * envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n		#ifdef ENVMAP_TYPE_PMREM\n			vec3 reflectVec = reflect( - viewDir, normal );\n			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );\n			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );\n			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );\n			return envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	#ifdef USE_RETROREFLECTION\n		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n			#ifdef ENVMAP_TYPE_PMREM\n				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );\n				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );\n				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );\n				return envMapColor.rgb * envMapIntensity;\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n	#endif\n	#ifdef USE_ANISOTROPY\n		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n			#ifdef ENVMAP_TYPE_PMREM\n				vec3 bentNormal = cross( bitangent, viewDir );\n				bentNormal = normalize( cross( bentNormal, bitangent ) );\n				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n				return getIBLRadiance( viewDir, bentNormal, roughness );\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n		#ifdef USE_RETROREFLECTION\n			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n				#ifdef ENVMAP_TYPE_PMREM\n					vec3 bentNormal = cross( bitangent, viewDir );\n					bentNormal = normalize( cross( bentNormal, bitangent ) );\n					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n					return getIBLRetroRadiance( viewDir, bentNormal, roughness );\n				#else\n					return vec3( 0.0 );\n				#endif\n			}\n		#endif\n	#endif\n#endif",
	envmap_vertex: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vWorldPosition = worldPosition.xyz;\n	#else\n		vec3 cameraToVertex;\n		if ( isOrthographic ) {\n			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n		}\n		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vReflect = reflect( cameraToVertex, worldNormal );\n		#else\n			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n		#endif\n	#endif\n#endif",
	fog_vertex: "#ifdef USE_FOG\n	vFogDepth = - mvPosition.z;\n#endif",
	fog_pars_vertex: "#ifdef USE_FOG\n	varying float vFogDepth;\n#endif",
	fog_fragment: "#ifdef USE_FOG\n	#ifdef FOG_EXP2\n		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n	#else\n		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n	#endif\n	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",
	fog_pars_fragment: "#ifdef USE_FOG\n	uniform vec3 fogColor;\n	varying float vFogDepth;\n	#ifdef FOG_EXP2\n		uniform float fogDensity;\n	#else\n		uniform float fogNear;\n		uniform float fogFar;\n	#endif\n#endif",
	gradientmap_pars_fragment: "#ifdef USE_GRADIENTMAP\n	uniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n	float dotNL = dot( normal, lightDirection );\n	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n	#ifdef USE_GRADIENTMAP\n		return vec3( texture2D( gradientMap, coord ).r );\n	#else\n		vec2 fw = fwidth( coord ) * 0.5;\n		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n	#endif\n}",
	lightmap_pars_fragment: "#ifdef USE_LIGHTMAP\n	uniform sampler2D lightMap;\n	uniform float lightMapIntensity;\n#endif",
	lights_lambert_fragment: "LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;",
	lights_lambert_pars_fragment: "varying vec3 vViewPosition;\nstruct LambertMaterial {\n	vec3 diffuseColor;\n	float specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Lambert\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert",
	lights_pars_begin: "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n	uniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n	float x = normal.x, y = normal.y, z = normal.z;\n	vec3 result = shCoefficients[ 0 ] * 0.886227;\n	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n	return result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );\n	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n	return irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n	vec3 irradiance = ambientLightColor;\n	return irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n	if ( cutoffDistance > 0.0 ) {\n		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n	}\n	return distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n	return smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_SUN_LIGHTS > 0\n	struct SunLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];\n	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {\n		light.color = sunLight.color;\n		light.direction = sunLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_DIR_LIGHTS > 0\n	struct DirectionalLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n		light.color = directionalLight.color;\n		light.direction = directionalLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_POINT_LIGHTS > 0\n	struct PointLight {\n		vec3 position;\n		vec3 color;\n		float distance;\n		float decay;\n	};\n	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = pointLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		light.color = pointLight.color;\n		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n		light.visible = ( light.color != vec3( 0.0 ) );\n	}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	struct SpotLight {\n		vec3 position;\n		vec3 direction;\n		vec3 color;\n		float distance;\n		float decay;\n		float coneCos;\n		float penumbraCos;\n	};\n	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = spotLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float angleCos = dot( light.direction, spotLight.direction );\n		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n		if ( spotAttenuation > 0.0 ) {\n			float lightDistance = length( lVector );\n			light.color = spotLight.color * spotAttenuation;\n			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n			light.visible = ( light.color != vec3( 0.0 ) );\n		} else {\n			light.color = vec3( 0.0 );\n			light.visible = false;\n		}\n	}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n	struct RectAreaLight {\n		vec3 color;\n		vec3 position;\n		vec3 halfWidth;\n		vec3 halfHeight;\n	};\n	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;\n	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	struct HemisphereLight {\n		vec3 direction;\n		vec3 skyColor;\n		vec3 groundColor;\n	};\n	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n		float dotNL = dot( normal, hemiLight.direction );\n		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n		return irradiance;\n	}\n#endif\n#include <lightprobes_pars_fragment>",
	lights_toon_fragment: "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",
	lights_toon_pars_fragment: "varying vec3 vViewPosition;\nstruct ToonMaterial {\n	vec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Toon\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon",
	lights_phong_fragment: "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",
	lights_phong_pars_fragment: "varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n	vec3 diffuseColor;\n	vec3 specularColor;\n	float specularShininess;\n	float specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_BlinnPhong\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong",
	lights_physical_fragment: "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nmaterial.metalness = metalnessFactor;\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.045 );\nmaterial.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef USE_DIFFUSE_ROUGHNESS\n	float diffuseRoughnessFactor = diffuseRoughness;\n	#ifdef USE_DIFFUSE_ROUGHNESSMAP\n		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;\n	#endif\n	material.diffuseRoughness = saturate( diffuseRoughnessFactor );\n#endif\n#ifdef IOR\n	material.ior = ior;\n	#ifdef USE_SPECULAR\n		float specularIntensityFactor = specularIntensity;\n		vec3 specularColorFactor = specularColor;\n		#ifdef USE_SPECULAR_COLORMAP\n			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n		#endif\n		#ifdef USE_SPECULAR_INTENSITYMAP\n			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n		#endif\n		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n	#else\n		float specularIntensityFactor = 1.0;\n		vec3 specularColorFactor = vec3( 1.0 );\n		material.specularF90 = 1.0;\n	#endif\n	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;\n	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );\n#else\n	material.specularColor = vec3( 0.04 );\n	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );\n	material.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n	material.clearcoat = clearcoat;\n	material.clearcoatRoughness = clearcoatRoughness;\n	material.clearcoatF0 = vec3( 0.04 );\n	material.clearcoatF90 = 1.0;\n	#ifdef USE_CLEARCOATMAP\n		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n	#endif\n	#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n	#endif\n	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );\n	material.clearcoatRoughness += geometryRoughness;\n	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n	material.dispersion = dispersion;\n#endif\n#ifdef USE_RETROREFLECTION\n	material.retroreflectivity = retroreflectivity;\n#endif\n#ifdef USE_IRIDESCENCE\n	material.iridescence = iridescence;\n	material.iridescenceIOR = iridescenceIOR;\n	#ifdef USE_IRIDESCENCEMAP\n		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n	#endif\n	#ifdef USE_IRIDESCENCE_THICKNESSMAP\n		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n	#else\n		material.iridescenceThickness = iridescenceThicknessMaximum;\n	#endif\n#endif\n#ifdef USE_SHEEN\n	material.sheenColor = sheenColor;\n	#ifdef USE_SHEEN_COLORMAP\n		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n	#endif\n	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	#ifdef USE_ANISOTROPYMAP\n		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n	#else\n		vec2 anisotropyV = anisotropyVector;\n	#endif\n	material.anisotropy = length( anisotropyV );\n	if( material.anisotropy == 0.0 ) {\n		anisotropyV = vec2( 1.0, 0.0 );\n	} else {\n		anisotropyV /= material.anisotropy;\n		material.anisotropy = saturate( material.anisotropy );\n	}\n	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif",
	lights_physical_pars_fragment: "uniform sampler2D dfgLUT;\nstruct PhysicalMaterial {\n	vec3 diffuseColor;\n	vec3 diffuseContribution;\n	vec3 specularColor;\n	vec3 specularColorBlended;\n	float roughness;\n	float metalness;\n	float specularF90;\n	float dispersion;\n	vec2 dfg;\n	vec3 multiScatteringCompensation;\n	#ifdef USE_DIFFUSE_ROUGHNESS\n		float diffuseRoughness;\n	#endif\n	#ifdef USE_RETROREFLECTION\n		float retroreflectivity;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float clearcoat;\n		float clearcoatRoughness;\n		vec3 clearcoatF0;\n		float clearcoatF90;\n	#endif\n	#ifdef USE_IRIDESCENCE\n		float iridescence;\n		float iridescenceIOR;\n		float iridescenceThickness;\n		vec3 iridescenceFresnel;\n		vec3 iridescenceF0Dielectric;\n		vec3 iridescenceF0Metallic;\n	#endif\n	#ifdef USE_SHEEN\n		vec3 sheenColor;\n		float sheenRoughness;\n	#endif\n	#ifdef IOR\n		float ior;\n	#endif\n	#ifdef USE_TRANSMISSION\n		float transmission;\n		float transmissionAlpha;\n		float thickness;\n		float attenuationDistance;\n		vec3 attenuationColor;\n	#endif\n	#ifdef USE_ANISOTROPY\n		float anisotropy;\n		float alphaT;\n		vec3 anisotropyT;\n		vec3 anisotropyB;\n	#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\n#ifdef USE_DIFFUSE_ROUGHNESS\n	const float EON_EPSILON = 1e-7;\n	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {\n		float muComp = 1.0 - mu;\n		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );\n		return A * ( 1.0 + roughness * gOverPi );\n	}\n	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {\n		vec3 rho = saturate( diffuseColor );\n		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float s = dot( lightDir, viewDir ) - dotNL * dotNV;\n		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;\n		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );\n		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );\n		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );\n		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );\n		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );\n		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );\n		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI\n			* max( EON_EPSILON, 1.0 - albedoV )\n			* max( EON_EPSILON, 1.0 - albedoL )\n			/ max( EON_EPSILON, 1.0 - averageAlbedo );\n		return singleScatter + multiScatter;\n	}\n	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {\n		vec3 rho = saturate( diffuseColor );\n		if ( roughness <= EON_EPSILON ) return rho;\n		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );\n		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );\n		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );\n		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );\n		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );\n	}\n#endif\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	return 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n	float a2 = pow2( alpha );\n	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n	return RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n		return 0.5 / max( gv + gl, EPSILON );\n	}\n	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n		float a2 = alphaT * alphaB;\n		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n		highp float v2 = dot( v, v );\n		float w2 = a2 / v2;\n		return RECIPROCAL_PI * a2 * pow2 ( w2 );\n	}\n#endif\n#ifdef USE_CLEARCOAT\n	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n		vec3 f0 = material.clearcoatF0;\n		float f90 = material.clearcoatF90;\n		float roughness = max( material.clearcoatRoughness, 0.045 );\n		float alpha = pow2( roughness );\n		vec3 halfDir = normalize( lightDir + viewDir );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float dotNH = saturate( dot( normal, halfDir ) );\n		float dotVH = saturate( dot( viewDir, halfDir ) );\n		vec3 F = F_Schlick( f0, f90, dotVH );\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n		return F * ( V * D );\n	}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n	vec3 f0 = material.specularColorBlended;\n	float f90 = material.specularF90;\n	float roughness = max( material.roughness, 0.045 );\n	float alpha = pow2( roughness );\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( f0, f90, dotVH );\n	#ifdef USE_IRIDESCENCE\n		F = mix( F, material.iridescenceFresnel, material.iridescence );\n	#endif\n	#ifdef USE_ANISOTROPY\n		float dotTL = dot( material.anisotropyT, lightDir );\n		float dotTV = dot( material.anisotropyT, viewDir );\n		float dotTH = dot( material.anisotropyT, halfDir );\n		float dotBL = dot( material.anisotropyB, lightDir );\n		float dotBV = dot( material.anisotropyB, viewDir );\n		float dotBH = dot( material.anisotropyB, halfDir );\n		float alphaT = max( material.alphaT, alpha );\n		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );\n	#else\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n	#endif\n	return F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n	const float LUT_SIZE = 64.0;\n	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n	const float LUT_BIAS = 0.5 / LUT_SIZE;\n	float dotNV = saturate( dot( N, V ) );\n	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n	uv = uv * LUT_SCALE + LUT_BIAS;\n	return uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n	float l = length( f );\n	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n	float x = dot( v1, v2 );\n	float y = abs( x );\n	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n	float b = 3.4175940 + ( 4.1616724 + y ) * y;\n	float v = a / b;\n	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n	return cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n	vec3 lightNormal = cross( v1, v2 );\n	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n	vec3 T1, T2;\n	T1 = normalize( V - N * dot( V, N ) );\n	T2 = - cross( N, T1 );\n	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );\n	vec3 coords[ 4 ];\n	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n	coords[ 0 ] = normalize( coords[ 0 ] );\n	coords[ 1 ] = normalize( coords[ 1 ] );\n	coords[ 2 ] = normalize( coords[ 2 ] );\n	coords[ 3 ] = normalize( coords[ 3 ] );\n	vec3 vectorFormFactor = vec3( 0.0 );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n	return vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n	float alpha = pow2( roughness );\n	float invAlpha = 1.0 / alpha;\n	float cos2h = dotNH * dotNH;\n	float sin2h = max( 1.0 - cos2h, 0.0078125 );\n	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float D = D_Charlie( sheenRoughness, dotNH );\n	float V = V_Neubelt( dotNV, dotNL );\n	return sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float r2 = roughness * roughness;\n	float rInv = 1.0 / ( roughness + 0.1 );\n	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;\n	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;\n	float DG = exp( a * dotNV + b );\n	return saturate( DG );\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;\n	return specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n	#ifdef USE_IRIDESCENCE\n		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n	#else\n		vec3 Fr = specularColor;\n	#endif\n	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n	float Ess = fab.x + fab.y;\n	float Ems = 1.0 - Ess;\n	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n	singleScatter += FssEss;\n	multiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n		vec3 normal = geometryNormal;\n		vec3 viewDir = geometryViewDir;\n		vec3 position = geometryPosition;\n		vec3 lightPos = rectAreaLight.position;\n		vec3 halfWidth = rectAreaLight.halfWidth;\n		vec3 halfHeight = rectAreaLight.halfHeight;\n		vec3 lightColor = rectAreaLight.color;\n		float roughness = material.roughness;\n		vec3 rectCoords[ 4 ];\n		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n		vec2 uv = LTC_Uv( normal, viewDir, roughness );\n		vec4 t1 = texture2D( ltc_1, uv );\n		vec4 t2 = texture2D( ltc_2, uv );\n		mat3 mInv = mat3(\n			vec3( t1.x, 0, t1.y ),\n			vec3(    0, 1,    0 ),\n			vec3( t1.z, 0, t1.w )\n		);\n		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );\n		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n		#ifdef USE_CLEARCOAT\n			vec3 Ncc = geometryClearcoatNormal;\n			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );\n			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );\n			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );\n			mat3 mInvClearcoat = mat3(\n				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),\n				vec3(             0, 1,             0 ),\n				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )\n			);\n			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;\n			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );\n		#endif\n	}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifdef USE_CLEARCOAT\n		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n		vec3 ccIrradiance = dotNLcc * directLight.color;\n		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n	#endif\n	#ifdef USE_SHEEN\n \n 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n \n 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );\n \n 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );\n \n 		irradiance *= sheenEnergyComp;\n \n 	#endif\n	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n	#ifdef USE_RETROREFLECTION\n		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );\n		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );\n		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );\n	#endif\n	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;\n	vec3 halfDir = normalize( directLight.direction + geometryViewDir );\n	float dotVH = saturate( dot( geometryViewDir, halfDir ) );\n	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );\n	#ifdef USE_RETROREFLECTION\n		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );\n		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );\n		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );\n		F = mix( F, retroF, saturate( material.retroreflectivity ) );\n	#endif\n	#ifdef USE_DIFFUSE_ROUGHNESS\n		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );\n	#else\n		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );\n	#endif\n	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 singleScattering = vec3( 0.0 );\n	vec3 multiScattering = vec3( 0.0 );\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );\n	#else\n		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );\n	#endif\n	#ifdef USE_DIFFUSE_ROUGHNESS\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );\n		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );\n	#else\n		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );\n	#endif\n	#ifdef USE_SHEEN\n		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;\n		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;\n		diffuse *= sheenEnergyComp;\n	#endif\n	reflectedLight.indirectDiffuse += diffuse;\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n	#ifdef USE_CLEARCOAT\n		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;\n 	#endif\n	vec3 singleScatteringDielectric = vec3( 0.0 );\n	vec3 multiScatteringDielectric = vec3( 0.0 );\n	vec3 singleScatteringMetallic = vec3( 0.0 );\n	vec3 multiScatteringMetallic = vec3( 0.0 );\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );\n		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );\n	#else\n		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );\n		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );\n	#endif\n	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );\n	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );\n	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;\n	#ifdef USE_DIFFUSE_ROUGHNESS\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );\n	#else\n		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );\n	#endif\n	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n	vec3 indirectSpecular = radiance * singleScattering;\n	indirectSpecular += multiScattering * cosineWeightedIrradiance;\n	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;\n	#ifdef USE_SHEEN\n		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;\n		indirectSpecular *= sheenEnergyComp;\n		indirectDiffuse *= sheenEnergyComp;\n	#endif\n	reflectedLight.indirectSpecular += indirectSpecular;\n	reflectedLight.indirectDiffuse += indirectDiffuse;\n}\n#define RE_Direct				RE_Direct_Physical\n#define RE_Direct_RectArea		RE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular		RE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",
	lights_fragment_begin: "\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n	geometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n	float dotNVi = saturate( dot( normal, geometryViewDir ) );\n	if ( material.iridescenceThickness == 0.0 ) {\n		material.iridescence = 0.0;\n	} else {\n		material.iridescence = saturate( material.iridescence );\n	}\n	if ( material.iridescence > 0.0 ) {\n		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );\n		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );\n		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );\n		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );\n	}\n#endif\n#ifdef STANDARD\n	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );\n	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;\n	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )\n		float EssMs = material.dfg.x + material.dfg.y;\n		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );\n	#endif\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n	PointLight pointLight;\n	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		pointLight = pointLights[ i ];\n		getPointLightInfo( pointLight, geometryPosition, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )\n		pointLightShadow = pointLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n	SpotLight spotLight;\n	vec4 spotColor;\n	vec3 spotLightCoord;\n	bool inSpotLightMap;\n	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		spotLight = spotLights[ i ];\n		getSpotLightInfo( spotLight, geometryPosition, directLight );\n		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n		#else\n		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#endif\n		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n		#endif\n		#undef SPOT_LIGHT_MAP_INDEX\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		spotLightShadow = spotLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )\n	SunLight sunLight;\n	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0\n	SunLightShadow sunLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {\n		sunLight = sunLights[ i ];\n		getSunLightInfo( sunLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )\n		sunLightShadow = sunLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n	DirectionalLight directionalLight;\n	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		directionalLight = directionalLights[ i ];\n		getDirectionalLightInfo( directionalLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n		directionalLightShadow = directionalLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n	RectAreaLight rectAreaLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n		rectAreaLight = rectAreaLights[ i ];\n		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n	vec3 iblIrradiance = vec3( 0.0 );\n	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n	#if defined( USE_LIGHT_PROBES )\n		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n	#endif\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_LIGHT_PROBE_GRIDS > 0\n		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;\n		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );\n		int probeGrid = - 1;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {\n			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;\n		}\n		#pragma unroll_loop_end\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {\n			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if defined( RE_IndirectSpecular )\n	vec3 radiance = vec3( 0.0 );\n	vec3 clearcoatRadiance = vec3( 0.0 );\n#endif",
	lights_fragment_maps: "#if defined( RE_IndirectDiffuse )\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n		irradiance += lightMapIrradiance;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )\n		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )\n			iblIrradiance += getIBLIrradiance( geometryNormal );\n		#endif\n	#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n	#ifdef USE_ANISOTROPY\n		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n	#else\n		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n	#endif\n	#ifdef USE_RETROREFLECTION\n		#ifdef USE_ANISOTROPY\n			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n		#else\n			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );\n		#endif\n		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );\n	#endif\n	radiance += iblRadiance;\n	#ifdef USE_CLEARCOAT\n		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n	#endif\n#endif",
	lights_fragment_end: "#if defined( RE_IndirectDiffuse )\n	#if defined( LAMBERT ) || defined( PHONG )\n		irradiance += iblIrradiance;\n	#endif\n	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif",
	lightprobes_pars_fragment: "#if NUM_LIGHT_PROBE_GRIDS > 0\nuniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];\nuniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];\nuniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];\nuniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];\nbool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {\n	vec3 spacing = ( probesMax - probesMin ) / probesResolution;\n	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;\n	vec3 margin = spacing * 0.01;\n	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );\n}\nvec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {\n	vec3 res = probesResolution;\n	vec3 gridRange = probesMax - probesMin;\n	vec3 probeSpacing = gridRange / res;\n	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;\n	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );\n	float nz          = res.z;\n	float paddedSlices = nz + 2.0;\n	float atlasDepth  = 7.0 * paddedSlices;\n	float uvZBase     = uvw.z * nz + 1.0;\n	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );\n	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );\n	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );\n	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );\n	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );\n	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );\n	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );\n	vec3 c0 = s0.xyz;\n	vec3 c1 = vec3( s0.w, s1.xy );\n	vec3 c2 = vec3( s1.zw, s2.x );\n	vec3 c3 = s2.yzw;\n	vec3 c4 = s3.xyz;\n	vec3 c5 = vec3( s3.w, s4.xy );\n	vec3 c6 = vec3( s4.zw, s5.x );\n	vec3 c7 = s5.yzw;\n	vec3 c8 = s6.xyz;\n	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;\n	vec3 result = c0 * 0.886227;\n	result += c1 * 2.0 * 0.511664 * y;\n	result += c2 * 2.0 * 0.511664 * z;\n	result += c3 * 2.0 * 0.511664 * x;\n	result += c4 * 2.0 * 0.429043 * x * y;\n	result += c5 * 2.0 * 0.429043 * y * z;\n	result += c6 * ( 0.743125 * z * z - 0.247708 );\n	result += c7 * 2.0 * 0.429043 * x * z;\n	result += c8 * 0.429043 * ( x * x - y * y );\n	return max( result, vec3( 0.0 ) );\n}\n#endif",
	logdepthbuf_fragment: "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",
	logdepthbuf_pars_fragment: "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	uniform float logDepthBufFC;\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif",
	logdepthbuf_pars_vertex: "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif",
	logdepthbuf_vertex: "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	vFragDepth = 1.0 + gl_Position.w;\n	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif",
	map_fragment: "#ifdef USE_MAP\n	vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n	#endif\n	diffuseColor *= sampledDiffuseColor;\n#endif",
	map_pars_fragment: "#ifdef USE_MAP\n	uniform sampler2D map;\n#endif",
	map_particle_fragment: "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	#if defined( USE_POINTS_UV )\n		vec2 uv = vUv;\n	#else\n		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n	#endif\n#endif\n#ifdef USE_MAP\n	diffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",
	map_particle_pars_fragment: "#if defined( USE_POINTS_UV )\n	varying vec2 vUv;\n#else\n	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n		uniform mat3 uvTransform;\n	#endif\n#endif\n#ifdef USE_MAP\n	uniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
	metalnessmap_fragment: "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n	metalnessFactor *= texelMetalness.b;\n#endif",
	metalnessmap_pars_fragment: "#ifdef USE_METALNESSMAP\n	uniform sampler2D metalnessMap;\n#endif",
	morphinstance_vertex: "#ifdef USE_INSTANCING_MORPH\n	float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n	}\n#endif",
	morphcolor_vertex: "#if defined( USE_MORPHCOLORS )\n	#if defined( USE_COLOR_ALPHA )\n		vColor *= morphTargetBaseInfluence;\n	#elif defined( USE_COLOR )\n		vColor.rgb *= morphTargetBaseInfluence;\n	#endif\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		#if defined( USE_COLOR_ALPHA )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n		#elif defined( USE_COLOR )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n		#endif\n	}\n#endif",
	morphnormal_vertex: "#ifdef USE_MORPHNORMALS\n	objectNormal *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif",
	morphtarget_pars_vertex: "#ifdef USE_MORPHTARGETS\n	#ifndef USE_INSTANCING_MORPH\n		uniform float morphTargetBaseInfluence;\n		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	#endif\n	uniform sampler2DArray morphTargetsTexture;\n	uniform ivec2 morphTargetsTextureSize;\n	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n		int y = texelIndex / morphTargetsTextureSize.x;\n		int x = texelIndex - y * morphTargetsTextureSize.x;\n		ivec3 morphUV = ivec3( x, y, morphTargetIndex );\n		return texelFetch( morphTargetsTexture, morphUV, 0 );\n	}\n#endif",
	morphtarget_vertex: "#ifdef USE_MORPHTARGETS\n	transformed *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif",
	normal_fragment_begin: "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n	vec3 fdx = dFdx( vViewPosition );\n	vec3 fdy = dFdy( vViewPosition );\n	vec3 normal = normalize( cross( fdx, fdy ) );\n#else\n	vec3 normal = normalize( vNormal );\n	#ifdef DOUBLE_SIDED\n		normal *= faceDirection;\n	#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n	#ifdef USE_TANGENT\n		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn = getTangentFrame( - vViewPosition, normal,\n		#if defined( USE_NORMALMAP )\n			vNormalMapUv\n		#elif defined( USE_CLEARCOAT_NORMALMAP )\n			vClearcoatNormalMapUv\n		#else\n			vUv\n		#endif\n		);\n	#endif\n	#ifdef DOUBLE_SIDED\n		tbn[0] *= faceDirection;\n		tbn[1] *= faceDirection;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	#ifdef USE_TANGENT\n		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n	#endif\n	#ifdef DOUBLE_SIDED\n		tbn2[0] *= faceDirection;\n		tbn2[1] *= faceDirection;\n	#endif\n#endif\nvec3 nonPerturbedNormal = normal;",
	normal_fragment_maps: "#ifdef USE_NORMALMAP_OBJECTSPACE\n	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#ifdef FLIP_SIDED\n		normal = - normal;\n	#endif\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	normal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#if defined( USE_PACKED_NORMALMAP )\n		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );\n	#endif\n	mapN.xy *= normalScale;\n	normal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",
	normal_pars_fragment: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif",
	normal_pars_vertex: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif",
	normal_vertex: "#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n		#ifdef FLIP_SIDED\n			vBitangent = - vBitangent;\n		#endif\n	#endif\n#endif",
	normalmap_pars_fragment: "#ifdef USE_NORMALMAP\n	uniform sampler2D normalMap;\n	uniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n	uniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n		vec3 q0 = dFdx( eye_pos.xyz );\n		vec3 q1 = dFdy( eye_pos.xyz );\n		vec2 st0 = dFdx( uv.st );\n		vec2 st1 = dFdy( uv.st );\n		vec3 N = surf_norm;\n		vec3 q1perp = cross( q1, N );\n		vec3 q0perp = cross( N, q0 );\n		vec3 T = q1perp * st0.x + q0perp * st1.x;\n		vec3 B = q1perp * st0.y + q0perp * st1.y;\n		float det = max( dot( T, T ), dot( B, B ) );\n		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n		return mat3( T * scale, B * scale, N );\n	}\n#endif",
	clearcoat_normal_fragment_begin: "#ifdef USE_CLEARCOAT\n	vec3 clearcoatNormal = nonPerturbedNormal;\n#endif",
	clearcoat_normal_fragment_maps: "#ifdef USE_CLEARCOAT_NORMALMAP\n	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n	clearcoatMapN.xy *= clearcoatNormalScale;\n	clearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif",
	clearcoat_pars_fragment: "#ifdef USE_CLEARCOATMAP\n	uniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform sampler2D clearcoatNormalMap;\n	uniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform sampler2D clearcoatRoughnessMap;\n#endif",
	iridescence_pars_fragment: "#ifdef USE_IRIDESCENCEMAP\n	uniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform sampler2D iridescenceThicknessMap;\n#endif",
	opaque_fragment: "#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );",
	packing: "vec3 packNormalToRGB( const in vec3 normal ) {\n	return normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n	return 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n	if( v <= 0.0 )\n		return vec4( 0., 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec4( 1., 1., 1., 1. );\n	float vuf;\n	float af = modf( v * PackFactors.a, vuf );\n	float bf = modf( vuf * ShiftRight8, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n	if( v <= 0.0 )\n		return vec3( 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec3( 1., 1., 1. );\n	float vuf;\n	float bf = modf( v * PackFactors.b, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n	if( v <= 0.0 )\n		return vec2( 0., 0. );\n	if( v >= 1.0 )\n		return vec2( 1., 1. );\n	float vuf;\n	float gf = modf( v * 256., vuf );\n	return vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n	return dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n	return dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n	\n		return depth * ( far - near ) - far;\n	#else\n		return depth * ( near - far ) - near;\n	#endif\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n		return ( near * far ) / ( ( near - far ) * depth - near );\n	#else\n		return ( near * far ) / ( ( far - near ) * depth - far );\n	#endif\n}",
	premultiplied_alpha_fragment: "#ifdef PREMULTIPLIED_ALPHA\n	gl_FragColor.rgb *= gl_FragColor.a;\n#endif",
	project_vertex: "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n	mvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n	mvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",
	dithering_fragment: "#ifdef DITHERING\n	gl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",
	dithering_pars_fragment: "#ifdef DITHERING\n	vec3 dithering( vec3 color ) {\n		float grid_position = rand( gl_FragCoord.xy );\n		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n		return color + dither_shift_RGB;\n	}\n#endif",
	roughnessmap_fragment: "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n	roughnessFactor *= texelRoughness.g;\n#endif",
	roughnessmap_pars_fragment: "#ifdef USE_ROUGHNESSMAP\n	uniform sampler2D roughnessMap;\n#endif",
	shadowmap_pars_fragment: "#if NUM_SPOT_LIGHT_COORDS > 0\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		#define SUN_LIGHT_CASCADES 2\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];\n		#else\n			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];\n		#endif\n		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];\n		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];\n		varying vec4 vSunShadowWorldPosition;\n		varying vec3 vSunShadowWorldNormal;\n		struct SunLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		#else\n			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		#endif\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		#else\n			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		#endif\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		#elif defined( SHADOWMAP_TYPE_BASIC )\n			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		#endif\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n	#if defined( SHADOWMAP_TYPE_PCF )\n		float interleavedGradientNoise( vec2 position ) {\n			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );\n		}\n		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {\n			const float goldenAngle = 2.399963229728653;\n			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );\n			float theta = float( sampleIndex ) * goldenAngle + phi;\n			return vec2( cos( theta ), sin( theta ) ) * r;\n		}\n	#endif\n	#if defined( SHADOWMAP_TYPE_PCF )\n		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n			float shadow = 1.0;\n			shadowCoord.xyz /= shadowCoord.w;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				shadowCoord.z -= shadowBias;\n			#else\n				shadowCoord.z += shadowBias;\n			#endif\n			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n			if ( frustumTest ) {\n				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n				vec2 radius = shadowRadius * texelSize;\n				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;\n				shadow = (\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )\n				) * 0.2;\n			}\n			return mix( 1.0, shadow, shadowIntensity );\n		}\n	#elif defined( SHADOWMAP_TYPE_VSM )\n		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n			float shadow = 1.0;\n			shadowCoord.xyz /= shadowCoord.w;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				shadowCoord.z -= shadowBias;\n			#else\n				shadowCoord.z += shadowBias;\n			#endif\n			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n			if ( frustumTest ) {\n				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;\n				float mean = distribution.x;\n				float variance = distribution.y * distribution.y;\n				#ifdef USE_REVERSED_DEPTH_BUFFER\n					float hard_shadow = step( mean, shadowCoord.z );\n				#else\n					float hard_shadow = step( shadowCoord.z, mean );\n				#endif\n				\n				if ( hard_shadow == 1.0 ) {\n					shadow = 1.0;\n				} else {\n					variance = max( variance, 0.0000001 );\n					float d = shadowCoord.z - mean;\n					float p_max = variance / ( variance + d * d );\n					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );\n					shadow = max( hard_shadow, p_max );\n				}\n			}\n			return mix( 1.0, shadow, shadowIntensity );\n		}\n	#else\n		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n			float shadow = 1.0;\n			shadowCoord.xyz /= shadowCoord.w;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				shadowCoord.z -= shadowBias;\n			#else\n				shadowCoord.z += shadowBias;\n			#endif\n			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n			if ( frustumTest ) {\n				float depth = texture2D( shadowMap, shadowCoord.xy ).r;\n				#ifdef USE_REVERSED_DEPTH_BUFFER\n					shadow = step( depth, shadowCoord.z );\n				#else\n					shadow = step( shadowCoord.z, depth );\n				#endif\n			}\n			return mix( 1.0, shadow, shadowIntensity );\n		}\n	#endif\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		float getSunShadow(\n			#if defined( SHADOWMAP_TYPE_PCF )\n				sampler2DShadow shadowMap,\n			#else\n				sampler2D shadowMap,\n			#endif\n			SunLightShadow sunLightShadow,\n			int shadowIndex\n		) {\n			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );\n			float viewDepth = vSunShadowWorldPosition.w;\n			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;\n			float shadow = 1.0;\n			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {\n				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];\n				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {\n					float cascadeShadow = getShadow(\n						shadowMap,\n						sunLightShadow.shadowMapSize,\n						sunLightShadow.shadowIntensity,\n						sunLightShadow.shadowBias,\n						sunLightShadow.shadowRadius,\n						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition\n					);\n					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );\n				}\n			}\n			return shadow;\n		}\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	#if defined( SHADOWMAP_TYPE_PCF )\n	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		vec3 bd3D = normalize( lightToPosition );\n		vec3 absVec = abs( lightToPosition );\n		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );\n		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {\n			float lightDistance = length( lightToPosition );\n			float depthRange = shadowCameraFar - shadowCameraNear;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				float depthA = - shadowCameraNear / depthRange - shadowBias;\n				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );\n			#else\n				float depthA = shadowCameraFar / depthRange + shadowBias;\n				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );\n			#endif\n			float texelSize = shadowRadius / shadowMapSize.x;\n			vec3 absDir = abs( bd3D );\n			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );\n			tangent = normalize( cross( bd3D, tangent ) );\n			vec3 bitangent = cross( bd3D, tangent );\n			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;\n			shadow = 0.0;\n			for ( int i = 0; i < 5; i ++ ) {\n				vec2 offset = vogelDiskSample( i, 5, phi );\n				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;\n				vec3 absDirection = abs( direction );\n				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );\n				shadow += texture( shadowMap, vec4( direction, dp ) );\n			}\n			shadow *= 0.2;\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	#elif defined( SHADOWMAP_TYPE_BASIC )\n	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		vec3 absVec = abs( lightToPosition );\n		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );\n		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {\n			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );\n			dp += shadowBias;\n			vec3 bd3D = normalize( lightToPosition );\n			float depth = textureCube( shadowMap, bd3D ).r;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				depth = 1.0 - depth;\n			#endif\n			shadow = step( dp, depth );\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	#endif\n	#endif\n#endif",
	shadowmap_pars_vertex: "#if NUM_SPOT_LIGHT_COORDS > 0\n	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		varying vec4 vSunShadowWorldPosition;\n		varying vec3 vSunShadowWorldNormal;\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n#endif",
	shadowmap_vertex: "#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n	#ifdef HAS_NORMAL\n		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );\n	#else\n		vec3 shadowWorldNormal = vec3( 0.0 );\n	#endif\n	vec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );\n		vSunShadowWorldNormal = shadowWorldNormal;\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n		shadowWorldPosition = worldPosition;\n		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n		#endif\n		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n#endif",
	shadowmask_pars_fragment: "float getShadowMask() {\n	float shadow = 1.0;\n	#ifdef USE_SHADOWMAP\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n	SunLightShadow sunLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {\n		sunLight = sunLightShadows[ i ];\n		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		directionalLight = directionalLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		spotLight = spotLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )\n	PointLightShadow pointLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		pointLight = pointLightShadows[ i ];\n		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#endif\n	return shadow;\n}",
	skinbase_vertex: "#ifdef USE_SKINNING\n	mat4 boneMatX = getBoneMatrix( skinIndex.x );\n	mat4 boneMatY = getBoneMatrix( skinIndex.y );\n	mat4 boneMatZ = getBoneMatrix( skinIndex.z );\n	mat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",
	skinning_pars_vertex: "#ifdef USE_SKINNING\n	uniform mat4 bindMatrix;\n	uniform mat4 bindMatrixInverse;\n	uniform highp sampler2D boneTexture;\n	mat4 getBoneMatrix( const in float i ) {\n		int size = textureSize( boneTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n#endif",
	skinning_vertex: "#ifdef USE_SKINNING\n	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n	vec4 skinned = vec4( 0.0 );\n	skinned += boneMatX * skinVertex * skinWeight.x;\n	skinned += boneMatY * skinVertex * skinWeight.y;\n	skinned += boneMatZ * skinVertex * skinWeight.z;\n	skinned += boneMatW * skinVertex * skinWeight.w;\n	transformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",
	skinnormal_vertex: "#ifdef USE_SKINNING\n	mat4 skinMatrix = mat4( 0.0 );\n	skinMatrix += skinWeight.x * boneMatX;\n	skinMatrix += skinWeight.y * boneMatY;\n	skinMatrix += skinWeight.z * boneMatZ;\n	skinMatrix += skinWeight.w * boneMatW;\n	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n	#ifdef USE_TANGENT\n		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#endif\n#endif",
	specularmap_fragment: "float specularStrength;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n	specularStrength = texelSpecular.r;\n#else\n	specularStrength = 1.0;\n#endif",
	specularmap_pars_fragment: "#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif",
	tonemapping_fragment: "#if defined( TONE_MAPPING )\n	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",
	tonemapping_pars_fragment: "#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n	return saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	return saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	color = max( vec3( 0.0 ), color - 0.004 );\n	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n	return a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n	const mat3 ACESInputMat = mat3(\n		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),\n		vec3( 0.04823, 0.01566, 0.83777 )\n	);\n	const mat3 ACESOutputMat = mat3(\n		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),\n		vec3( -0.07367, -0.00605,  1.07602 )\n	);\n	color *= toneMappingExposure / 0.6;\n	color = ACESInputMat * color;\n	color = RRTAndODTFit( color );\n	color = ACESOutputMat * color;\n	return saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n	vec3( 1.6605, - 0.1246, - 0.0182 ),\n	vec3( - 0.5876, 1.1329, - 0.1006 ),\n	vec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n	vec3( 0.6274, 0.0691, 0.0164 ),\n	vec3( 0.3293, 0.9195, 0.0880 ),\n	vec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n	vec3 x2 = x * x;\n	vec3 x4 = x2 * x2;\n	return + 15.5 * x4 * x2\n		- 40.14 * x4 * x\n		+ 31.96 * x4\n		- 6.868 * x2 * x\n		+ 0.4298 * x2\n		+ 0.1191 * x\n		- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n	const mat3 AgXInsetMatrix = mat3(\n		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n	);\n	const mat3 AgXOutsetMatrix = mat3(\n		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n	);\n	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;\n	color *= toneMappingExposure;\n	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n	color = AgXInsetMatrix * color;\n	color = max( color, 1e-10 );	color = log2( color );\n	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n	color = clamp( color, 0.0, 1.0 );\n	color = agxDefaultContrastApprox( color );\n	color = AgXOutsetMatrix * color;\n	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n	color = clamp( color, 0.0, 1.0 );\n	return color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n	const float StartCompression = 0.8 - 0.04;\n	const float Desaturation = 0.15;\n	color *= toneMappingExposure;\n	float x = min( color.r, min( color.g, color.b ) );\n	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n	color -= offset;\n	float peak = max( color.r, max( color.g, color.b ) );\n	if ( peak < StartCompression ) return color;\n	float d = 1. - StartCompression;\n	float newPeak = 1. - d * d / ( peak + d - StartCompression );\n	color *= newPeak / peak;\n	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n	return mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",
	transmission_fragment: "#ifdef USE_TRANSMISSION\n	material.transmission = transmission;\n	material.transmissionAlpha = 1.0;\n	material.thickness = thickness;\n	material.attenuationDistance = attenuationDistance;\n	material.attenuationColor = attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n	#endif\n	vec3 pos = vWorldPosition;\n	vec3 v = normalize( cameraPosition - pos );\n	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );\n	vec4 transmitted = getIBLVolumeRefraction(\n		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,\n		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n		material.attenuationColor, material.attenuationDistance );\n	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif",
	transmission_pars_fragment: "#ifdef USE_TRANSMISSION\n	uniform float transmission;\n	uniform float thickness;\n	uniform float attenuationDistance;\n	uniform vec3 attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		uniform sampler2D transmissionMap;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		uniform sampler2D thicknessMap;\n	#endif\n	uniform vec2 transmissionSamplerSize;\n	uniform sampler2D transmissionSamplerMap;\n	uniform mat4 modelMatrix;\n	uniform mat4 projectionMatrix;\n	varying vec3 vWorldPosition;\n	float w0( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n	}\n	float w1( float a ) {\n		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n	}\n	float w2( float a ){\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n	}\n	float w3( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * a * a );\n	}\n	float g0( float a ) {\n		return w0( a ) + w1( a );\n	}\n	float g1( float a ) {\n		return w2( a ) + w3( a );\n	}\n	float h0( float a ) {\n		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n	}\n	float h1( float a ) {\n		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n	}\n	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n		uv = uv * texelSize.zw + 0.5;\n		vec2 iuv = floor( uv );\n		vec2 fuv = fract( uv );\n		float g0x = g0( fuv.x );\n		float g1x = g1( fuv.x );\n		float h0x = h0( fuv.x );\n		float h1x = h1( fuv.x );\n		float h0y = h0( fuv.y );\n		float h1y = h1( fuv.y );\n		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n	}\n	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n		vec2 fLodSizeInv = 1.0 / fLodSize;\n		vec2 cLodSizeInv = 1.0 / cLodSize;\n		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n		return mix( fSample, cSample, fract( lod ) );\n	}\n	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n		vec3 modelScale;\n		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n		return normalize( refractionVector ) * thickness * modelScale;\n	}\n	float applyIorToRoughness( const in float roughness, const in float ior ) {\n		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n	}\n	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n	}\n	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n		if ( isinf( attenuationDistance ) ) {\n			return vec3( 1.0 );\n		} else {\n			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;\n		}\n	}\n	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n		const in vec3 attenuationColor, const in float attenuationDistance ) {\n		vec4 transmittedLight;\n		vec3 transmittance;\n		#ifdef USE_DISPERSION\n			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n			for ( int i = 0; i < 3; i ++ ) {\n				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n				vec3 refractedRayExit = position + transmissionRay;\n				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n				vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n				refractionCoords += 1.0;\n				refractionCoords /= 2.0;\n				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n				transmittedLight[ i ] = transmissionSample[ i ];\n				transmittedLight.a += transmissionSample.a;\n				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n			}\n			transmittedLight.a /= 3.0;\n		#else\n			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n			vec3 refractedRayExit = position + transmissionRay;\n			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n			vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n			refractionCoords += 1.0;\n			refractionCoords /= 2.0;\n			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n		#endif\n		vec3 attenuatedColor = transmittance * transmittedLight.rgb;\n		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n	}\n#endif",
	uv_pars_fragment: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESSMAP\n	varying vec2 vDiffuseRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif",
	uv_pars_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	uniform mat3 mapTransform;\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform mat3 alphaMapTransform;\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	uniform mat3 lightMapTransform;\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	uniform mat3 aoMapTransform;\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	uniform mat3 bumpMapTransform;\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	uniform mat3 normalMapTransform;\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	uniform mat3 displacementMapTransform;\n	varying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	uniform mat3 emissiveMapTransform;\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	uniform mat3 metalnessMapTransform;\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	uniform mat3 roughnessMapTransform;\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESSMAP\n	uniform mat3 diffuseRoughnessMapTransform;\n	varying vec2 vDiffuseRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	uniform mat3 anisotropyMapTransform;\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	uniform mat3 clearcoatMapTransform;\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform mat3 clearcoatNormalMapTransform;\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform mat3 clearcoatRoughnessMapTransform;\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	uniform mat3 sheenColorMapTransform;\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	uniform mat3 sheenRoughnessMapTransform;\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	uniform mat3 iridescenceMapTransform;\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform mat3 iridescenceThicknessMapTransform;\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	uniform mat3 specularMapTransform;\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	uniform mat3 specularColorMapTransform;\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	uniform mat3 specularIntensityMapTransform;\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif",
	uv_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	vUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESSMAP\n	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif",
	worldpos_vertex: "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n	vec4 worldPosition = vec4( transformed, 1.0 );\n	#ifdef USE_BATCHING\n		worldPosition = batchingMatrix * worldPosition;\n	#endif\n	#ifdef USE_INSTANCING\n		worldPosition = instanceMatrix * worldPosition;\n	#endif\n	worldPosition = modelMatrix * worldPosition;\n#endif",
	background_vert: "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}",
	background_frag: "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	backgroundCube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
	backgroundCube_frag: "uniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <envmap_common_pars_fragment>\nvoid main() {\n	#ifdef ENVMAP_TYPE_PMREM\n		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );\n	#else\n		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	cube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
	cube_frag: "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	depth_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}",
	depth_frag: "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];\n	#else\n		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;\n	#endif\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#elif DEPTH_PACKING == 3202\n		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n	#elif DEPTH_PACKING == 3203\n		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n	#endif\n}",
	distance_vert: "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}",
	distance_frag: "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );\n}",
	equirect_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}",
	equirect_frag: "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	linedashed_vert: "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
	linedashed_frag: "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
	meshbasic_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}",
	meshbasic_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshlambert_vert: "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshlambert_frag: "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshmatcap_vert: "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}",
	meshmatcap_frag: "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshnormal_vert: "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}",
	meshnormal_frag: "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}",
	meshphong_vert: "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshphong_frag: "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshphysical_vert: "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}",
	meshphysical_frag: "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESS\n	uniform float diffuseRoughness;\n	#ifdef USE_DIFFUSE_ROUGHNESSMAP\n		uniform sampler2D diffuseRoughnessMap;\n	#endif\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_RETROREFLECTION\n	uniform float retroreflectivity;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n \n		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;\n \n 	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshtoon_vert: "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshtoon_frag: "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	points_vert: "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}",
	points_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
	shadow_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	shadow_frag: "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
	sprite_vert: "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix[ 3 ];\n	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
	sprite_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}"
}, Q = {
	common: {
		diffuse: { value: /*@__PURE__*/ new X(0xffffff) },
		opacity: { value: 1 },
		map: { value: null },
		mapTransform: { value: /*@__PURE__*/ new Y() },
		alphaMap: { value: null },
		alphaMapTransform: { value: /*@__PURE__*/ new Y() },
		alphaTest: { value: 0 }
	},
	specularmap: {
		specularMap: { value: null },
		specularMapTransform: { value: /*@__PURE__*/ new Y() }
	},
	envmap: {
		envMap: { value: null },
		envMapRotation: { value: /*@__PURE__*/ new Y() },
		reflectivity: { value: 1 },
		ior: { value: 1.5 },
		refractionRatio: { value: .98 },
		dfgLUT: { value: null }
	},
	aomap: {
		aoMap: { value: null },
		aoMapIntensity: { value: 1 },
		aoMapTransform: { value: /*@__PURE__*/ new Y() }
	},
	lightmap: {
		lightMap: { value: null },
		lightMapIntensity: { value: 1 },
		lightMapTransform: { value: /*@__PURE__*/ new Y() }
	},
	bumpmap: {
		bumpMap: { value: null },
		bumpMapTransform: { value: /*@__PURE__*/ new Y() },
		bumpScale: { value: 1 }
	},
	normalmap: {
		normalMap: { value: null },
		normalMapTransform: { value: /*@__PURE__*/ new Y() },
		normalScale: { value: /*@__PURE__*/ new q(1, 1) }
	},
	displacementmap: {
		displacementMap: { value: null },
		displacementMapTransform: { value: /*@__PURE__*/ new Y() },
		displacementScale: { value: 1 },
		displacementBias: { value: 0 }
	},
	emissivemap: {
		emissiveMap: { value: null },
		emissiveMapTransform: { value: /*@__PURE__*/ new Y() }
	},
	metalnessmap: {
		metalnessMap: { value: null },
		metalnessMapTransform: { value: /*@__PURE__*/ new Y() }
	},
	roughnessmap: {
		roughnessMap: { value: null },
		roughnessMapTransform: { value: /*@__PURE__*/ new Y() }
	},
	gradientmap: { gradientMap: { value: null } },
	fog: {
		fogDensity: { value: 25e-5 },
		fogNear: { value: 1 },
		fogFar: { value: 2e3 },
		fogColor: { value: /*@__PURE__*/ new X(0xffffff) }
	},
	lights: {
		ambientLightColor: { value: [] },
		lightProbe: { value: [] },
		sunLights: {
			value: [],
			properties: {
				direction: {},
				color: {}
			}
		},
		sunLightShadows: {
			value: [],
			properties: {
				shadowIntensity: 1,
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {}
			}
		},
		sunShadowMatrix: { value: [] },
		sunShadowCascade: { value: [] },
		directionalLights: {
			value: [],
			properties: {
				direction: {},
				color: {}
			}
		},
		directionalLightShadows: {
			value: [],
			properties: {
				shadowIntensity: 1,
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {}
			}
		},
		directionalShadowMatrix: { value: [] },
		spotLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				direction: {},
				distance: {},
				coneCos: {},
				penumbraCos: {},
				decay: {}
			}
		},
		spotLightShadows: {
			value: [],
			properties: {
				shadowIntensity: 1,
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {}
			}
		},
		spotLightMap: { value: [] },
		spotLightMatrix: { value: [] },
		pointLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				decay: {},
				distance: {}
			}
		},
		pointLightShadows: {
			value: [],
			properties: {
				shadowIntensity: 1,
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {},
				shadowCameraNear: {},
				shadowCameraFar: {}
			}
		},
		pointShadowMatrix: { value: [] },
		hemisphereLights: {
			value: [],
			properties: {
				direction: {},
				skyColor: {},
				groundColor: {}
			}
		},
		rectAreaLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				width: {},
				height: {}
			}
		},
		ltc_1: { value: null },
		ltc_2: { value: null },
		probesSH: { value: [] },
		probesMin: { value: [] },
		probesMax: { value: [] },
		probesResolution: { value: [] }
	},
	points: {
		diffuse: { value: /*@__PURE__*/ new X(0xffffff) },
		opacity: { value: 1 },
		size: { value: 1 },
		scale: { value: 1 },
		map: { value: null },
		alphaMap: { value: null },
		alphaMapTransform: { value: /*@__PURE__*/ new Y() },
		alphaTest: { value: 0 },
		uvTransform: { value: /*@__PURE__*/ new Y() }
	},
	sprite: {
		diffuse: { value: /*@__PURE__*/ new X(0xffffff) },
		opacity: { value: 1 },
		center: { value: /*@__PURE__*/ new q(.5, .5) },
		rotation: { value: 0 },
		map: { value: null },
		mapTransform: { value: /*@__PURE__*/ new Y() },
		alphaMap: { value: null },
		alphaMapTransform: { value: /*@__PURE__*/ new Y() },
		alphaTest: { value: 0 }
	}
}, bp = {
	basic: {
		uniforms: /*@__PURE__*/ Qd([
			Q.common,
			Q.specularmap,
			Q.envmap,
			Q.aomap,
			Q.lightmap,
			Q.fog
		]),
		vertexShader: yp.meshbasic_vert,
		fragmentShader: yp.meshbasic_frag
	},
	lambert: {
		uniforms: /*@__PURE__*/ Qd([
			Q.common,
			Q.specularmap,
			Q.envmap,
			Q.aomap,
			Q.lightmap,
			Q.emissivemap,
			Q.bumpmap,
			Q.normalmap,
			Q.displacementmap,
			Q.fog,
			Q.lights,
			{
				emissive: { value: /*@__PURE__*/ new X(0) },
				envMapIntensity: { value: 1 }
			}
		]),
		vertexShader: yp.meshlambert_vert,
		fragmentShader: yp.meshlambert_frag
	},
	phong: {
		uniforms: /*@__PURE__*/ Qd([
			Q.common,
			Q.specularmap,
			Q.envmap,
			Q.aomap,
			Q.lightmap,
			Q.emissivemap,
			Q.bumpmap,
			Q.normalmap,
			Q.displacementmap,
			Q.fog,
			Q.lights,
			{
				emissive: { value: /*@__PURE__*/ new X(0) },
				specular: { value: /*@__PURE__*/ new X(1118481) },
				shininess: { value: 30 },
				envMapIntensity: { value: 1 }
			}
		]),
		vertexShader: yp.meshphong_vert,
		fragmentShader: yp.meshphong_frag
	},
	standard: {
		uniforms: /*@__PURE__*/ Qd([
			Q.common,
			Q.envmap,
			Q.aomap,
			Q.lightmap,
			Q.emissivemap,
			Q.bumpmap,
			Q.normalmap,
			Q.displacementmap,
			Q.roughnessmap,
			Q.metalnessmap,
			Q.fog,
			Q.lights,
			{
				emissive: { value: /*@__PURE__*/ new X(0) },
				roughness: { value: 1 },
				metalness: { value: 0 },
				envMapIntensity: { value: 1 }
			}
		]),
		vertexShader: yp.meshphysical_vert,
		fragmentShader: yp.meshphysical_frag
	},
	toon: {
		uniforms: /*@__PURE__*/ Qd([
			Q.common,
			Q.aomap,
			Q.lightmap,
			Q.emissivemap,
			Q.bumpmap,
			Q.normalmap,
			Q.displacementmap,
			Q.gradientmap,
			Q.fog,
			Q.lights,
			{ emissive: { value: /*@__PURE__*/ new X(0) } }
		]),
		vertexShader: yp.meshtoon_vert,
		fragmentShader: yp.meshtoon_frag
	},
	matcap: {
		uniforms: /*@__PURE__*/ Qd([
			Q.common,
			Q.bumpmap,
			Q.normalmap,
			Q.displacementmap,
			Q.fog,
			{ matcap: { value: null } }
		]),
		vertexShader: yp.meshmatcap_vert,
		fragmentShader: yp.meshmatcap_frag
	},
	points: {
		uniforms: /*@__PURE__*/ Qd([Q.points, Q.fog]),
		vertexShader: yp.points_vert,
		fragmentShader: yp.points_frag
	},
	dashed: {
		uniforms: /*@__PURE__*/ Qd([
			Q.common,
			Q.fog,
			{
				scale: { value: 1 },
				dashSize: { value: 1 },
				totalSize: { value: 2 }
			}
		]),
		vertexShader: yp.linedashed_vert,
		fragmentShader: yp.linedashed_frag
	},
	depth: {
		uniforms: /*@__PURE__*/ Qd([Q.common, Q.displacementmap]),
		vertexShader: yp.depth_vert,
		fragmentShader: yp.depth_frag
	},
	normal: {
		uniforms: /*@__PURE__*/ Qd([
			Q.common,
			Q.bumpmap,
			Q.normalmap,
			Q.displacementmap,
			{ opacity: { value: 1 } }
		]),
		vertexShader: yp.meshnormal_vert,
		fragmentShader: yp.meshnormal_frag
	},
	sprite: {
		uniforms: /*@__PURE__*/ Qd([Q.sprite, Q.fog]),
		vertexShader: yp.sprite_vert,
		fragmentShader: yp.sprite_frag
	},
	background: {
		uniforms: {
			uvTransform: { value: /*@__PURE__*/ new Y() },
			t2D: { value: null },
			backgroundIntensity: { value: 1 }
		},
		vertexShader: yp.background_vert,
		fragmentShader: yp.background_frag
	},
	backgroundCube: {
		uniforms: {
			envMap: { value: null },
			backgroundBlurriness: { value: 0 },
			backgroundIntensity: { value: 1 },
			backgroundRotation: { value: /*@__PURE__*/ new Y() }
		},
		vertexShader: yp.backgroundCube_vert,
		fragmentShader: yp.backgroundCube_frag
	},
	cube: {
		uniforms: {
			tCube: { value: null },
			tFlip: { value: -1 },
			opacity: { value: 1 }
		},
		vertexShader: yp.cube_vert,
		fragmentShader: yp.cube_frag
	},
	equirect: {
		uniforms: { tEquirect: { value: null } },
		vertexShader: yp.equirect_vert,
		fragmentShader: yp.equirect_frag
	},
	distance: {
		uniforms: /*@__PURE__*/ Qd([
			Q.common,
			Q.displacementmap,
			{
				referencePosition: { value: /*@__PURE__*/ new J() },
				nearDistance: { value: 1 },
				farDistance: { value: 1e3 }
			}
		]),
		vertexShader: yp.distance_vert,
		fragmentShader: yp.distance_frag
	},
	shadow: {
		uniforms: /*@__PURE__*/ Qd([
			Q.lights,
			Q.fog,
			{
				color: { value: /*@__PURE__*/ new X(0) },
				opacity: { value: 1 }
			}
		]),
		vertexShader: yp.shadow_vert,
		fragmentShader: yp.shadow_frag
	}
};
bp.physical = {
	uniforms: /*@__PURE__*/ Qd([bp.standard.uniforms, {
		clearcoat: { value: 0 },
		clearcoatMap: { value: null },
		clearcoatMapTransform: { value: /*@__PURE__*/ new Y() },
		clearcoatNormalMap: { value: null },
		clearcoatNormalMapTransform: { value: /*@__PURE__*/ new Y() },
		clearcoatNormalScale: { value: /*@__PURE__*/ new q(1, 1) },
		clearcoatRoughness: { value: 0 },
		clearcoatRoughnessMap: { value: null },
		clearcoatRoughnessMapTransform: { value: /*@__PURE__*/ new Y() },
		diffuseRoughness: { value: 0 },
		diffuseRoughnessMap: { value: null },
		diffuseRoughnessMapTransform: { value: /*@__PURE__*/ new Y() },
		dispersion: { value: 0 },
		retroreflectivity: { value: 0 },
		iridescence: { value: 0 },
		iridescenceMap: { value: null },
		iridescenceMapTransform: { value: /*@__PURE__*/ new Y() },
		iridescenceIOR: { value: 1.3 },
		iridescenceThicknessMinimum: { value: 100 },
		iridescenceThicknessMaximum: { value: 400 },
		iridescenceThicknessMap: { value: null },
		iridescenceThicknessMapTransform: { value: /*@__PURE__*/ new Y() },
		sheen: { value: 0 },
		sheenColor: { value: /*@__PURE__*/ new X(0) },
		sheenColorMap: { value: null },
		sheenColorMapTransform: { value: /*@__PURE__*/ new Y() },
		sheenRoughness: { value: 1 },
		sheenRoughnessMap: { value: null },
		sheenRoughnessMapTransform: { value: /*@__PURE__*/ new Y() },
		transmission: { value: 0 },
		transmissionMap: { value: null },
		transmissionMapTransform: { value: /*@__PURE__*/ new Y() },
		transmissionSamplerSize: { value: /*@__PURE__*/ new q() },
		transmissionSamplerMap: { value: null },
		thickness: { value: 0 },
		thicknessMap: { value: null },
		thicknessMapTransform: { value: /*@__PURE__*/ new Y() },
		attenuationDistance: { value: 0 },
		attenuationColor: { value: /*@__PURE__*/ new X(0) },
		specularColor: { value: /*@__PURE__*/ new X(1, 1, 1) },
		specularColorMap: { value: null },
		specularColorMapTransform: { value: /*@__PURE__*/ new Y() },
		specularIntensity: { value: 1 },
		specularIntensityMap: { value: null },
		specularIntensityMapTransform: { value: /*@__PURE__*/ new Y() },
		anisotropyVector: { value: /*@__PURE__*/ new q() },
		anisotropyMap: { value: null },
		anisotropyMapTransform: { value: /*@__PURE__*/ new Y() }
	}]),
	vertexShader: yp.meshphysical_vert,
	fragmentShader: yp.meshphysical_frag
};
var xp = {
	r: 0,
	b: 0,
	g: 0
}, Sp = /*@__PURE__*/ new _s(), Cp = /*@__PURE__*/ new Y();
Cp.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function wp(e, t, n, r, i, a) {
	let o = new X(0), s = i === !0 ? 0 : 1, c, l, u = null, d = 0, f = null;
	function p(e) {
		let n = e.isScene === !0 ? e.background : null;
		if (n && n.isTexture) {
			let r = e.backgroundBlurriness > 0;
			n = t.get(n, r);
		}
		return n;
	}
	function m(t) {
		let r = !1, i = p(t);
		i === null ? g(o, s) : i && i.isColor && (g(i, 1), r = !0);
		let c = e.xr.getEnvironmentBlendMode();
		c === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : c === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (e.autoClear || r) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil));
	}
	function h(t, n) {
		let i = p(n);
		i && i.isCubeTexture ? (l === void 0 && (l = new Ll(new Du(1, 1, 1), new of({
			name: "BackgroundCubeMaterial",
			uniforms: Zd(bp.backgroundCube.uniforms),
			vertexShader: bp.backgroundCube.vertexShader,
			fragmentShader: bp.backgroundCube.fragmentShader,
			side: 1,
			depthTest: !1,
			depthWrite: !1,
			fog: !1,
			allowOverride: !1
		})), l.geometry.deleteAttribute("normal"), l.geometry.deleteAttribute("uv"), l.onBeforeRender = function(e, t, n) {
			this.matrixWorld.copyPosition(n.matrixWorld);
		}, Object.defineProperty(l.material, "envMap", { get: function() {
			return this.uniforms.envMap.value;
		} }), r.update(l)), l.material.uniforms.envMap.value = i, l.material.uniforms.backgroundBlurriness.value = n.backgroundBlurriness, l.material.uniforms.backgroundIntensity.value = n.backgroundIntensity, l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(n.backgroundRotation)).transpose(), i.isRenderTargetTexture === !1 && l.material.uniforms.backgroundRotation.value.premultiply(Cp), l.material.toneMapped = ts.getTransfer(i.colorSpace) !== io, (u !== i || d !== i.version || f !== e.toneMapping) && (l.material.needsUpdate = !0, u = i, d = i.version, f = e.toneMapping), l.layers.enableAll(), t.unshift(l, l.geometry, l.material, 0, 0, null)) : i && i.isTexture && (c === void 0 && (c = new Ll(new Yd(2, 2), new of({
			name: "BackgroundMaterial",
			uniforms: Zd(bp.background.uniforms),
			vertexShader: bp.background.vertexShader,
			fragmentShader: bp.background.fragmentShader,
			side: 0,
			depthTest: !1,
			depthWrite: !1,
			fog: !1,
			allowOverride: !1
		})), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
			return this.uniforms.t2D.value;
		} }), r.update(c)), c.material.uniforms.t2D.value = i, c.material.uniforms.backgroundIntensity.value = n.backgroundIntensity, c.material.toneMapped = ts.getTransfer(i.colorSpace) !== io, i.matrixAutoUpdate === !0 && i.updateMatrix(), c.material.uniforms.uvTransform.value.copy(i.matrix), (u !== i || d !== i.version || f !== e.toneMapping) && (c.material.needsUpdate = !0, u = i, d = i.version, f = e.toneMapping), c.layers.enableAll(), t.unshift(c, c.geometry, c.material, 0, 0, null));
	}
	function g(t, r) {
		t.getRGB(xp, tf(e)), n.buffers.color.setClear(xp.r, xp.g, xp.b, r, a);
	}
	function _() {
		l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
	}
	return {
		getClearColor: function() {
			return o;
		},
		setClearColor: function(e, t = 1) {
			o.set(e), s = t, g(o, s);
		},
		getClearAlpha: function() {
			return s;
		},
		setClearAlpha: function(e) {
			s = e, g(o, s);
		},
		render: m,
		addToRenderList: h,
		dispose: _
	};
}
function Tp(e, t) {
	let n = e.getParameter(e.MAX_VERTEX_ATTRIBS), r = {}, i = f(null), a = i, o = !1;
	function s(n, r, i, s, c) {
		let u = !1, f = d(n, s, i, r);
		a !== f && (a = f, l(a.object)), u = p(n, s, i, c), u && m(n, s, i, c), c !== null && t.update(c, e.ELEMENT_ARRAY_BUFFER), (u || o) && (o = !1, b(n, r, i, s), c !== null && e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, t.get(c).buffer));
	}
	function c() {
		return e.createVertexArray();
	}
	function l(t) {
		return e.bindVertexArray(t);
	}
	function u(t) {
		return e.deleteVertexArray(t);
	}
	function d(e, t, n, i) {
		let a = i.wireframe === !0, o = r[t.id];
		o === void 0 && (o = {}, r[t.id] = o);
		let s = e.isInstancedMesh === !0 ? e.id : 0, l = o[s];
		l === void 0 && (l = {}, o[s] = l);
		let u = l[n.id];
		u === void 0 && (u = {}, l[n.id] = u);
		let d = u[a];
		return d === void 0 && (d = f(c()), u[a] = d), d;
	}
	function f(e) {
		let t = [], r = [], i = [];
		for (let e = 0; e < n; e++) t[e] = 0, r[e] = 0, i[e] = 0;
		return {
			geometry: null,
			program: null,
			wireframe: !1,
			newAttributes: t,
			enabledAttributes: r,
			attributeDivisors: i,
			object: e,
			attributes: {},
			index: null
		};
	}
	function p(e, t, n, r) {
		let i = a.attributes, o = t.attributes, s = 0, c = n.getAttributes();
		for (let t in c) if (c[t].location >= 0) {
			let n = i[t], r = o[t];
			if (r === void 0 && (t === "instanceMatrix" && e.instanceMatrix && (r = e.instanceMatrix), t === "instanceColor" && e.instanceColor && (r = e.instanceColor)), n === void 0 || n.attribute !== r || r && n.data !== r.data) return !0;
			s++;
		}
		return a.attributesNum !== s || a.index !== r;
	}
	function m(e, t, n, r) {
		let i = {}, o = t.attributes, s = 0, c = n.getAttributes();
		for (let t in c) if (c[t].location >= 0) {
			let n = o[t];
			n === void 0 && (t === "instanceMatrix" && e.instanceMatrix && (n = e.instanceMatrix), t === "instanceColor" && e.instanceColor && (n = e.instanceColor));
			let r = {};
			r.attribute = n, n && n.data && (r.data = n.data), i[t] = r, s++;
		}
		a.attributes = i, a.attributesNum = s, a.index = r;
	}
	function h() {
		let e = a.newAttributes;
		for (let t = 0, n = e.length; t < n; t++) e[t] = 0;
	}
	function g(e) {
		_(e, 0);
	}
	function _(t, n) {
		let r = a.newAttributes, i = a.enabledAttributes, o = a.attributeDivisors;
		r[t] = 1, i[t] === 0 && (e.enableVertexAttribArray(t), i[t] = 1), o[t] !== n && (e.vertexAttribDivisor(t, n), o[t] = n);
	}
	function v() {
		let t = a.newAttributes, n = a.enabledAttributes;
		for (let r = 0, i = n.length; r < i; r++) n[r] !== t[r] && (e.disableVertexAttribArray(r), n[r] = 0);
	}
	function y(t, n, r, i, a, o, s) {
		s === !0 ? e.vertexAttribIPointer(t, n, r, a, o) : e.vertexAttribPointer(t, n, r, i, a, o);
	}
	function b(n, r, i, a) {
		h();
		let o = a.attributes, s = i.getAttributes(), c = r.defaultAttributeValues;
		for (let r in s) {
			let i = s[r];
			if (i.location >= 0) {
				let s = o[r];
				if (s === void 0 && (r === "instanceMatrix" && n.instanceMatrix && (s = n.instanceMatrix), r === "instanceColor" && n.instanceColor && (s = n.instanceColor)), s !== void 0) {
					let r = s.normalized, o = s.itemSize, c = t.get(s);
					if (c === void 0) continue;
					let l = c.buffer, u = c.type, d = c.bytesPerElement, f = u === e.INT || u === e.UNSIGNED_INT || s.gpuType === 1013;
					if (s.isInterleavedBufferAttribute) {
						let t = s.data, c = t.isInterleavedBuffer === !0 ? t.stride : t.itemSize, p = s.offset;
						if (t.isInstancedInterleavedBuffer || t.isInstancedBufferAttribute) {
							for (let e = 0; e < i.locationSize; e++) _(i.location + e, t.meshPerAttribute);
							n.isInstancedMesh !== !0 && a._maxInstanceCount === void 0 && (a._maxInstanceCount = t.meshPerAttribute * t.count);
						} else for (let e = 0; e < i.locationSize; e++) g(i.location + e);
						e.bindBuffer(e.ARRAY_BUFFER, l);
						for (let e = 0; e < i.locationSize; e++) y(i.location + e, o / i.locationSize, u, r, c * d, (p + o / i.locationSize * e) * d, f);
					} else {
						if (s.isInstancedBufferAttribute) {
							for (let e = 0; e < i.locationSize; e++) _(i.location + e, s.meshPerAttribute);
							n.isInstancedMesh !== !0 && a._maxInstanceCount === void 0 && (a._maxInstanceCount = s.meshPerAttribute * s.count);
						} else for (let e = 0; e < i.locationSize; e++) g(i.location + e);
						e.bindBuffer(e.ARRAY_BUFFER, l);
						for (let e = 0; e < i.locationSize; e++) y(i.location + e, o / i.locationSize, u, r, o * d, o / i.locationSize * e * d, f);
					}
				} else if (c !== void 0) {
					let t = c[r];
					if (t !== void 0) switch (t.length) {
						case 2:
							e.vertexAttrib2fv(i.location, t);
							break;
						case 3:
							e.vertexAttrib3fv(i.location, t);
							break;
						case 4:
							e.vertexAttrib4fv(i.location, t);
							break;
						default: e.vertexAttrib1fv(i.location, t);
					}
				}
			}
		}
		v();
	}
	function x() {
		T();
		for (let e in r) {
			let t = r[e];
			for (let e in t) {
				let n = t[e];
				for (let e in n) {
					let t = n[e];
					for (let e in t) u(t[e].object), delete t[e];
					delete n[e];
				}
			}
			delete r[e];
		}
	}
	function S(e) {
		if (r[e.id] === void 0) return;
		let t = r[e.id];
		for (let e in t) {
			let n = t[e];
			for (let e in n) {
				let t = n[e];
				for (let e in t) u(t[e].object), delete t[e];
				delete n[e];
			}
		}
		delete r[e.id];
	}
	function C(e) {
		for (let t in r) {
			let n = r[t];
			for (let t in n) {
				let r = n[t];
				if (r[e.id] === void 0) continue;
				let i = r[e.id];
				for (let e in i) u(i[e].object), delete i[e];
				delete r[e.id];
			}
		}
	}
	function w(e) {
		for (let t in r) {
			let n = r[t], i = e.isInstancedMesh === !0 ? e.id : 0, a = n[i];
			if (a !== void 0) {
				for (let e in a) {
					let t = a[e];
					for (let e in t) u(t[e].object), delete t[e];
					delete a[e];
				}
				delete n[i], Object.keys(n).length === 0 && delete r[t];
			}
		}
	}
	function T() {
		E(), o = !0, a !== i && (a = i, l(a.object));
	}
	function E() {
		i.geometry = null, i.program = null, i.wireframe = !1;
	}
	return {
		setup: s,
		reset: T,
		resetDefaultState: E,
		dispose: x,
		releaseStatesOfGeometry: S,
		releaseStatesOfObject: w,
		releaseStatesOfProgram: C,
		initAttributes: h,
		enableAttribute: g,
		disableUnusedAttributes: v
	};
}
function Ep(e, t, n) {
	let r;
	this.setMode = function(e) {
		r = e;
	}, this.render = function(t, i) {
		e.drawArrays(r, t, i), n.update(i, r, 1);
	}, this.renderInstances = function(t, i, a) {
		a !== 0 && (e.drawArraysInstanced(r, t, i, a), n.update(i, r, a));
	}, this.renderMultiDraw = function(e, i, a) {
		if (a === 0) return;
		t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r, e, 0, i, 0, a);
		let o = 0;
		for (let e = 0; e < a; e++) o += i[e];
		n.update(o, r, 1);
	};
}
function Dp(e, t, n, r) {
	let i;
	function a() {
		if (i !== void 0) return i;
		if (t.has("EXT_texture_filter_anisotropic") === !0) {
			let n = t.get("EXT_texture_filter_anisotropic");
			i = e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
		} else i = 0;
		return i;
	}
	function o(t) {
		return t === 1023 || r.convert(t) === e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT);
	}
	function s(n) {
		let i = n === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
		return !(n !== 1009 && n !== 1015 && !i && r.convert(n) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE));
	}
	function c(t) {
		if (t === "highp") {
			if (e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.HIGH_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.HIGH_FLOAT).precision > 0) return "highp";
			t = "mediump";
		}
		return t === "mediump" && e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.MEDIUM_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
	}
	let l = n.precision === void 0 ? "highp" : n.precision, u = c(l);
	u !== l && (G("WebGLRenderer:", l, "not supported, using", u, "instead."), l = u);
	let d = n.reversedDepthBuffer === !0 && t.has("EXT_clip_control"), f = n.logarithmicDepthBuffer === !0 && d === !1;
	n.reversedDepthBuffer === !0 && d === !1 && G("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), n.logarithmicDepthBuffer === !0 && d === !0 && G("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
	let p = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS), m = e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS), h = e.getParameter(e.MAX_TEXTURE_SIZE), g = e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE), _ = e.getParameter(e.MAX_VERTEX_ATTRIBS), v = e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS), y = e.getParameter(e.MAX_VARYING_VECTORS), b = e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS), x = e.getParameter(e.MAX_SAMPLES), S = e.getParameter(e.SAMPLES);
	return {
		isWebGL2: !0,
		getMaxAnisotropy: a,
		getMaxPrecision: c,
		textureFormatReadable: o,
		textureTypeReadable: s,
		precision: l,
		logarithmicDepthBuffer: f,
		reversedDepthBuffer: d,
		maxTextures: p,
		maxVertexTextures: m,
		maxTextureSize: h,
		maxCubemapSize: g,
		maxAttributes: _,
		maxVertexUniforms: v,
		maxVaryings: y,
		maxFragmentUniforms: b,
		maxSamples: x,
		samples: S
	};
}
function Op(e) {
	let t = this, n = null, r = 0, i = !1, a = !1, o = new tl(), s = new Y(), c = {
		value: null,
		needsUpdate: !1
	};
	this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(e, t) {
		let n = e.length !== 0 || t || r !== 0 || i;
		return i = t, r = e.length, n;
	}, this.beginShadows = function() {
		a = !0, u(null);
	}, this.endShadows = function() {
		a = !1;
	}, this.setGlobalState = function(e, t) {
		n = u(e, t, 0);
	}, this.setState = function(t, o, s) {
		let d = t.clippingPlanes, f = t.clipIntersection, p = t.clipShadows, m = e.get(t);
		if (!i || d === null || d.length === 0 || a && !p) a ? u(null) : l();
		else {
			let e = a ? 0 : r, t = e * 4, i = m.clippingState || null;
			c.value = i, i = u(d, o, t, s);
			for (let e = 0; e !== t; ++e) i[e] = n[e];
			m.clippingState = i, this.numIntersection = f ? this.numPlanes : 0, this.numPlanes += e;
		}
	};
	function l() {
		c.value !== n && (c.value = n, c.needsUpdate = r > 0), t.numPlanes = r, t.numIntersection = 0;
	}
	function u(e, n, r, i) {
		let a = e === null ? 0 : e.length, l = null;
		if (a !== 0) {
			if (l = c.value, i !== !0 || l === null) {
				let t = r + a * 4, i = n.matrixWorldInverse;
				s.getNormalMatrix(i), (l === null || l.length < t) && (l = new Float32Array(t));
				for (let t = 0, n = r; t !== a; ++t, n += 4) o.copy(e[t]).applyMatrix4(i, s), o.normal.toArray(l, n), l[n + 3] = o.constant;
			}
			c.value = l, c.needsUpdate = !0;
		}
		return t.numPlanes = a, t.numIntersection = 0, l;
	}
}
var kp = class extends ms {
	constructor(e = 1, t = {}) {
		super(e, e, t), this.isWebGLCubeRenderTarget = !0;
		let n = {
			width: e,
			height: e,
			depth: 1
		}, r = [
			n,
			n,
			n,
			n,
			n,
			n
		];
		this.texture = new Su(r), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
	}
	fromEquirectangularTexture(e, t) {
		this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
		let n = {
			uniforms: { tEquirect: { value: null } },
			vertexShader: "\n\n				varying vec3 vWorldDirection;\n\n				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n				}\n\n				void main() {\n\n					vWorldDirection = transformDirection( position, modelMatrix );\n\n					#include <begin_vertex>\n					#include <project_vertex>\n\n				}\n			",
			fragmentShader: "\n\n				uniform sampler2D tEquirect;\n\n				varying vec3 vWorldDirection;\n\n				#include <common>\n\n				void main() {\n\n					vec3 direction = normalize( vWorldDirection );\n\n					vec2 sampleUV = equirectUv( direction );\n\n					gl_FragColor = texture2D( tEquirect, sampleUV );\n\n				}\n			"
		}, r = new Du(5, 5, 5), i = new of({
			name: "CubemapFromEquirect",
			uniforms: Zd(n.uniforms),
			vertexShader: n.vertexShader,
			fragmentShader: n.fragmentShader,
			side: 1,
			blending: 0
		});
		i.uniforms.tEquirect.value = t;
		let a = new Ll(r, i), o = t.minFilter;
		return t.minFilter === 1008 && (t.minFilter = Ri), new tp(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
	}
	clear(e, t = !0, n = !0, r = !0) {
		let i = e.getRenderTarget();
		for (let i = 0; i < 6; i++) e.setRenderTarget(this, i), e.clear(t, n, r);
		e.setRenderTarget(i);
	}
}, Ap = 256, jp = 3, Mp = 20, Np = 256, Pp = 16, Fp = 3, Ip = /*@__PURE__*/ new J(), Lp = /*@__PURE__*/ new X(), Rp = class e {
	constructor(e) {
		this._renderer = e, this._cubeSize = 0, this._sourceTarget = null, this._cubeCamera = new tp(1, 10, null), this._boxMesh = new Ll(new Du(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
	}
	fromScene(e, t = 0, n = .1, r = 100, i = {}) {
		let { size: a = 256, position: o = Ip } = i, s = this._renderer;
		this._setSize(a);
		let c = this._allocateTarget(), l = this._getSourceTarget(!0);
		t > 0 && (l.texture.mipmapsAutoUpdate = !1);
		let u = s.autoClear, d = s.autoClearColor, f = s.autoClearDepth, p = s.autoClearStencil, m = e.background;
		s.autoClear = !0, s.autoClearColor = !0, s.autoClearDepth = !0, s.autoClearStencil = !0, m === null && (e.background = s.getClearColor(Lp));
		let h = new tp(n, r, l);
		return h.position.copy(o), h.update(s, e), s.autoClear = u, s.autoClearColor = d, s.autoClearDepth = f, s.autoClearStencil = p, e.background = m, t > 0 && (l.texture.mipmapsAutoUpdate = !0, this._blur(c, t)), this._applyPMREM(c), c;
	}
	fromEquirectangular(e, t = null) {
		return this._fromTexture(e, t);
	}
	fromCubemap(e, t = null) {
		return this._fromTexture(e, t);
	}
	compileCubemapShader() {
		this._cubemapMaterial === null && (this._cubemapMaterial = Gp(), this._compileMaterial(this._cubemapMaterial));
	}
	compileEquirectangularShader() {
		this._equirectMaterial === null && (this._equirectMaterial = Wp(), this._compileMaterial(this._equirectMaterial));
	}
	dispose() {
		this._sourceTarget !== null && this._sourceTarget.dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._boxMesh.geometry.dispose();
	}
	static lodToRoughness(e, t) {
		return t > 0 ? 1 - Math.sqrt(1 - e / t) : 0;
	}
	_setSize(e) {
		this._cubeSize = Math.max(Ap, Ho(e));
	}
	_fromTexture(e, t) {
		e.mapping === 301 || e.mapping === 302 ? this._setSize(e.image.length === 0 ? Ap : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4);
		let n = t || this._allocateTarget();
		return this._textureToCubemap(e), this._applyPMREM(n), n;
	}
	_allocateTarget() {
		let e = this._cubeSize, t = zp(e, !1, !1), n = Math.log2(e) - jp;
		for (let r = 0; r <= n; r++) t.texture.mipmaps.push({
			width: e >> r,
			height: e >> r
		});
		return t.texture.name = "PMREM", t.texture.isPMREMTexture = !0, t;
	}
	_getSourceTarget(e = !1) {
		let t = this._cubeSize, n = this._sourceTarget;
		return (n === null || n.width !== t || e && n.depthBuffer === !1) && (n !== null && n.dispose(), this._sourceTarget = zp(t, !0, e)), this._sourceTarget;
	}
	_compileMaterial(e) {
		this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
	}
	_renderCube(e, t, n) {
		let r = this._boxMesh, i = this._cubeCamera;
		r.material = n, i.renderTarget = e, i.activeMipmapLevel = t;
		let a = e.width >> t;
		e.viewport.set(0, 0, a, a), i.update(this._renderer, r), e.viewport.set(0, 0, e.width, e.height);
	}
	_textureToCubemap(e) {
		let t;
		e.mapping === 301 || e.mapping === 302 ? (this._cubemapMaterial === null && (this._cubemapMaterial = Gp()), t = this._cubemapMaterial, t.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = Wp()), t = this._equirectMaterial), t.uniforms.envMap.value = e, this._renderCube(this._getSourceTarget(), 0, t);
	}
	_applyPMREM(t) {
		this._ggxMaterial === null && (this._ggxMaterial = Vp(), this._integrationMaterial = Hp());
		let n = this._cubeSize, r = t.texture.mipmaps.length - 1, i = this._ggxMaterial.uniforms;
		i.envMap.value = this._sourceTarget.texture;
		let a = this._integrationMaterial.uniforms;
		a.envMap.value = this._sourceTarget.texture, a.sourceLod.value = Math.log2(n / Pp);
		for (let o = 0; o <= r; o++) {
			let s = e.lodToRoughness(o, r);
			if (o > r - Fp) a.roughness.value = s, this._renderCube(t, o, this._integrationMaterial);
			else {
				let e = s > 0 ? Math.log2(n) + .5 * Math.log2(6 / (Np * s ** 4)) + .5 : 0;
				i.roughness.value = s, i.lodBias.value = e, this._renderCube(t, o, this._ggxMaterial);
			}
		}
	}
	_blur(e, t) {
		this._blurMaterial === null && (this._blurMaterial = Up());
		let n = this._blurMaterial, r = n.uniforms, i = this._sourceTarget;
		r.sigma.value = Math.min(t, Math.PI) / Math.SQRT2, r.envMap.value = i.texture, this._renderCube(e, 0, n), r.envMap.value = e.texture, this._renderCube(i, 0, n);
	}
};
function zp(e, t, n) {
	return new kp(e, {
		minFilter: Bi,
		generateMipmaps: t,
		type: Ji,
		colorSpace: no,
		depthBuffer: n
	});
}
function Bp(e, t, n) {
	return new of({
		name: e,
		uniforms: t,
		vertexShader: yp.cube_vert,
		fragmentShader: n,
		side: 1,
		blending: 0,
		depthTest: !1,
		depthWrite: !1
	});
}
function Vp() {
	return Bp("PMREMGGXConvolution", {
		envMap: { value: null },
		roughness: { value: 0 },
		lodBias: { value: 0 }
	}, `

		#define GGX_SAMPLES ${Np}u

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
	`);
}
function Hp() {
	return Bp("PMREMGGXIntegration", {
		envMap: { value: null },
		roughness: { value: 0 },
		sourceLod: { value: 0 },
		sourceSize: { value: Pp }
	}, "\n\n		varying vec3 vWorldDirection;\n\n		uniform samplerCube envMap;\n		uniform float roughness;\n		uniform float sourceLod;\n		uniform int sourceSize;\n\n		void main() {\n\n			vec3 N = normalize( vWorldDirection );\n\n			float alpha = roughness * roughness;\n			float alpha2 = alpha * alpha;\n\n			float texelSize = 2.0 / float( sourceSize );\n\n			vec3 prefilteredColor = vec3( 0.0 );\n			float totalWeight = 0.0;\n\n			// Pair opposite texels: only the one in N's hemisphere contributes.\n			for ( int face = 0; face < 3; face ++ ) {\n\n				for ( int y = 0; y < sourceSize; y ++ ) {\n\n					for ( int x = 0; x < sourceSize; x ++ ) {\n\n						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;\n						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );\n\n						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );\n						float NdotL = dot( N, texelDirection );\n						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;\n						NdotL = abs( NdotL ) * invDistance;\n\n						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors\n						// in the GGX distribution and texel solid angle cancel when normalized.\n						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;\n						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );\n\n						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;\n						totalWeight += weight;\n\n					}\n\n				}\n\n			}\n\n			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );\n\n		}\n	");
}
function Up() {
	return Bp("PMREMSphericalGaussianBlur", {
		envMap: { value: null },
		sigma: { value: 0 }
	}, `

		#define SAMPLES ${Mp}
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
	`);
}
function Wp() {
	return Bp("PMREMEquirectangularToCubemap", { envMap: { value: null } }, "\n\n		varying vec3 vWorldDirection;\n\n		uniform sampler2D envMap;\n\n		#include <common>\n\n		void main() {\n\n			// Average four subpixel samples to preserve small, bright features.\n			vec3 direction = normalize( vWorldDirection );\n			vec3 dx = dFdx( direction ) * 0.25;\n			vec3 dy = dFdy( direction ) * 0.25;\n\n			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;\n			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;\n			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;\n			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;\n			gl_FragColor = vec4( color * 0.25, 1.0 );\n\n		}\n	");
}
function Gp() {
	return Bp("PMREMCubemapToCubemap", {
		envMap: { value: null },
		flipEnvMap: { value: -1 }
	}, "\n\n		varying vec3 vWorldDirection;\n\n		uniform samplerCube envMap;\n		uniform float flipEnvMap;\n\n		void main() {\n\n			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );\n\n		}\n	");
}
function Kp(e) {
	let t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), r = null;
	function i(e, t = !1) {
		return e == null ? null : t ? o(e) : a(e);
	}
	function a(n) {
		if (n && n.isTexture) {
			let r = n.mapping;
			if (r === 303 || r === 304) {
				if (t.has(n)) return s(t.get(n).texture, n.mapping);
				{
					let r = n.image;
					if (r && r.height > 0) {
						let i = new kp(r.height);
						return i.fromEquirectangularTexture(e, n), t.set(n, i), n.addEventListener("dispose", l), s(i.texture, n.mapping);
					}
					return null;
				}
			}
		}
		return n;
	}
	function o(t) {
		if (t && t.isTexture && t.isPMREMTexture !== !0) {
			let i = t.mapping, a = i === 303 || i === 304, o = i === 301 || i === 302;
			if (a || o) {
				let i = n.get(t), s = i === void 0 ? 0 : i.texture.pmremVersion;
				if (t.isRenderTargetTexture && t.pmremVersion !== s) return r === null && (r = new Rp(e)), i = a ? r.fromEquirectangular(t, i) : r.fromCubemap(t, i), i.texture.pmremVersion = t.pmremVersion, n.set(t, i), i.texture;
				if (i !== void 0) return i.texture;
				{
					let s = t.image;
					return a && s && s.height > 0 || o && s && c(s) ? (r === null && (r = new Rp(e)), i = a ? r.fromEquirectangular(t) : r.fromCubemap(t), i.texture.pmremVersion = t.pmremVersion, n.set(t, i), t.addEventListener("dispose", u), i.texture) : null;
				}
			}
		}
		return t;
	}
	function s(e, t) {
		return t === 303 ? e.mapping = 301 : t === 304 && (e.mapping = 302), e;
	}
	function c(e) {
		let t = 0;
		for (let n = 0; n < 6; n++) e[n] !== void 0 && t++;
		return t === 6;
	}
	function l(e) {
		let n = e.target;
		n.removeEventListener("dispose", l);
		let r = t.get(n);
		r !== void 0 && (t.delete(n), r.dispose());
	}
	function u(e) {
		let t = e.target;
		t.removeEventListener("dispose", u);
		let r = n.get(t);
		r !== void 0 && (n.delete(t), r.dispose());
	}
	function d() {
		t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), r !== null && (r.dispose(), r = null);
	}
	return {
		get: i,
		dispose: d
	};
}
function qp(e) {
	let t = {};
	function n(n) {
		if (t[n] !== void 0) return t[n];
		let r = e.getExtension(n);
		return t[n] = r, r;
	}
	return {
		has: function(e) {
			return n(e) !== null;
		},
		init: function() {
			n("EXT_color_buffer_float"), n("WEBGL_clip_cull_distance"), n("OES_texture_float_linear"), n("EXT_color_buffer_half_float"), n("WEBGL_multisampled_render_to_texture"), n("WEBGL_render_shared_exponent");
		},
		get: function(e) {
			let t = n(e);
			return t === null && go("WebGLRenderer: " + e + " extension not supported."), t;
		}
	};
}
function Jp(e, t, n, r) {
	let i = {}, a = /* @__PURE__ */ new WeakMap(), o = new FinalizationRegistry((e) => delete i[e]);
	function s(e) {
		c(e.target);
	}
	function c(e) {
		e.index !== null && t.remove(e.index);
		for (let n in e.attributes) t.remove(e.attributes[n]);
		e.removeEventListener("dispose", s), delete i[e.id], o.unregister(e);
		let c = a.get(e);
		c && (t.remove(c), a.delete(e)), r.releaseStatesOfGeometry(e), e.isInstancedBufferGeometry === !0 && delete e._maxInstanceCount, n.memory.geometries--;
	}
	function l(e, t) {
		return i[t.id] === void 0 && (t.addEventListener("dispose", s), i[t.id] = new WeakRef(t), o.register(t, t.id, t), n.memory.geometries++), t;
	}
	function u(n) {
		let r = n.attributes;
		for (let n in r) t.update(r[n], e.ARRAY_BUFFER);
	}
	function d(e) {
		let n = e.index, r = e.attributes.position, i = 0;
		if (r === void 0) return;
		let o = n === null ? r.array.length / 3 - 1 : n.array.length, s = new (r.count >= 65535 ? Fc : Pc)(Math.ceil(o / 3) * 6, 1), c = s.array;
		if (n !== null) {
			let e = n.array;
			i = n.version;
			for (let t = 0, n = 0; t < o; t += 3) {
				let r = e[t + 0], i = e[t + 1], a = e[t + 2];
				c[n++] = r, c[n++] = i, c[n++] = i, c[n++] = a, c[n++] = a, c[n++] = r;
			}
		} else {
			i = r.version;
			for (let e = 0, t = 0; e < o; e += 3) {
				let n = e + 0, r = e + 1, i = e + 2;
				c[t++] = n, c[t++] = r, c[t++] = r, c[t++] = i, c[t++] = i, c[t++] = n;
			}
		}
		s.version = i;
		let l = a.get(e);
		l && t.remove(l), a.set(e, s);
	}
	function f(e) {
		let t = a.get(e);
		if (t) {
			let n = e.index;
			n !== null && t.version < n.version && d(e);
		} else d(e);
		return a.get(e);
	}
	function p() {
		for (let e in i) {
			let t = i[e].deref();
			t !== void 0 && c(t);
		}
	}
	return {
		get: l,
		update: u,
		getWireframeAttribute: f,
		dispose: p
	};
}
function Yp(e, t, n) {
	let r, i, a;
	this.setMode = function(e) {
		r = e;
	}, this.setIndex = function(e) {
		i = e.type, a = e.bytesPerElement;
	}, this.render = function(t, o) {
		e.drawElements(r, o, i, t * a), n.update(o, r, 1);
	}, this.renderInstances = function(t, o, s) {
		s !== 0 && (e.drawElementsInstanced(r, o, i, t * a, s), n.update(o, r, s));
	}, this.renderMultiDraw = function(e, a, o) {
		if (o === 0) return;
		t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r, a, 0, i, e, 0, o);
		let s = 0;
		for (let e = 0; e < o; e++) s += a[e];
		n.update(s, r, 1);
	};
}
function Xp(e) {
	let t = {
		geometries: 0,
		textures: 0
	}, n = {
		frame: 0,
		calls: 0,
		triangles: 0,
		points: 0,
		lines: 0
	};
	function r(t, r, i) {
		switch (n.calls++, r) {
			case e.TRIANGLES:
				n.triangles += t / 3 * i;
				break;
			case e.LINES:
				n.lines += t / 2 * i;
				break;
			case e.LINE_STRIP:
				n.lines += i * (t - 1);
				break;
			case e.LINE_LOOP:
				n.lines += i * t;
				break;
			case e.POINTS:
				n.points += i * t;
				break;
			default: K("WebGLInfo: Unknown draw mode:", r);
		}
	}
	function i() {
		n.calls = 0, n.triangles = 0, n.points = 0, n.lines = 0;
	}
	return {
		memory: t,
		render: n,
		programs: null,
		autoReset: !0,
		reset: i,
		update: r
	};
}
function Zp(e, t, n) {
	let r = /* @__PURE__ */ new WeakMap(), i = new fs();
	function a(a, o, s) {
		let c = a.morphTargetInfluences, l = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = l === void 0 ? 0 : l.length, d = r.get(o);
		if (d === void 0 || d.count !== u) {
			d !== void 0 && d.texture.dispose();
			let e = o.morphAttributes.position !== void 0, n = o.morphAttributes.normal !== void 0, a = o.morphAttributes.color !== void 0, s = o.morphAttributes.position || [], c = o.morphAttributes.normal || [], l = o.morphAttributes.color || [], f = 0;
			e === !0 && (f = 1), n === !0 && (f = 2), a === !0 && (f = 3);
			let p = o.attributes.position.count * f, m = 1;
			p > t.maxTextureSize && (m = Math.ceil(p / t.maxTextureSize), p = t.maxTextureSize);
			let h = new Float32Array(p * m * 4 * u), g = new hs(h, p, m, u);
			g.type = qi, g.needsUpdate = !0;
			let _ = f * 4;
			for (let t = 0; t < u; t++) {
				let r = s[t], o = c[t], u = l[t], d = p * m * 4 * t;
				for (let t = 0; t < r.count; t++) {
					let s = t * _;
					e === !0 && (i.fromBufferAttribute(r, t), h[d + s + 0] = i.x, h[d + s + 1] = i.y, h[d + s + 2] = i.z, h[d + s + 3] = 0), n === !0 && (i.fromBufferAttribute(o, t), h[d + s + 4] = i.x, h[d + s + 5] = i.y, h[d + s + 6] = i.z, h[d + s + 7] = 0), a === !0 && (i.fromBufferAttribute(u, t), h[d + s + 8] = i.x, h[d + s + 9] = i.y, h[d + s + 10] = i.z, h[d + s + 11] = u.itemSize === 4 ? i.w : 1);
				}
			}
			d = {
				count: u,
				texture: g,
				size: new q(p, m)
			}, r.set(o, d);
			function v() {
				g.dispose(), r.delete(o), o.removeEventListener("dispose", v);
			}
			o.addEventListener("dispose", v);
		}
		if (a.isInstancedMesh === !0 && a.morphTexture !== null) s.getUniforms().setValue(e, "morphTexture", a.morphTexture, n);
		else {
			let t = 0;
			for (let e = 0; e < c.length; e++) t += c[e];
			let n = o.morphTargetsRelative ? 1 : 1 - t;
			s.getUniforms().setValue(e, "morphTargetBaseInfluence", n), s.getUniforms().setValue(e, "morphTargetInfluences", c);
		}
		s.getUniforms().setValue(e, "morphTargetsTexture", d.texture, n), s.getUniforms().setValue(e, "morphTargetsTextureSize", d.size);
	}
	return { update: a };
}
function Qp(e, t, n, r, i) {
	let a = /* @__PURE__ */ new WeakMap();
	function o(r) {
		let o = i.render.frame, s = r.geometry, l = t.get(r, s);
		if (a.get(l) !== o && (t.update(l), a.set(l, o)), r.isInstancedMesh && (r.hasEventListener("dispose", c) === !1 && r.addEventListener("dispose", c), a.get(r) !== o && (n.update(r.instanceMatrix, e.ARRAY_BUFFER), r.instanceColor !== null && n.update(r.instanceColor, e.ARRAY_BUFFER), a.set(r, o))), r.isSkinnedMesh) {
			let e = r.skeleton;
			a.get(e) !== o && (e.update(), a.set(e, o));
		}
		return l;
	}
	function s() {
		a = /* @__PURE__ */ new WeakMap();
	}
	function c(e) {
		let t = e.target;
		t.removeEventListener("dispose", c), r.releaseStatesOfObject(t), n.remove(t.instanceMatrix), t.instanceColor !== null && n.remove(t.instanceColor);
	}
	return {
		update: o,
		dispose: s
	};
}
var $p = {
	1: "LINEAR_TONE_MAPPING",
	2: "REINHARD_TONE_MAPPING",
	3: "CINEON_TONE_MAPPING",
	4: "ACES_FILMIC_TONE_MAPPING",
	6: "AGX_TONE_MAPPING",
	7: "NEUTRAL_TONE_MAPPING",
	5: "CUSTOM_TONE_MAPPING"
};
function em(e, t, n, r, i, a) {
	let o = new ms(t, n, {
		type: e,
		depthBuffer: i,
		stencilBuffer: a,
		samples: r ? 4 : 0,
		storeMultisampledDepthBuffer: !1,
		storeMultisampledStencilBuffer: !1,
		resolveDepthBuffer: !1,
		resolveStencilBuffer: !1
	}), s = null, c = null, l = null, u = new qc();
	u.setAttribute("position", new Z([
		-1,
		3,
		0,
		-1,
		-1,
		0,
		3,
		-1,
		0
	], 3)), u.setAttribute("uv", new Z([
		0,
		2,
		0,
		0,
		2,
		0
	], 2));
	let d = new sf({
		uniforms: { tDiffuse: { value: null } },
		vertexShader: "\n			precision highp float;\n\n			uniform mat4 modelViewMatrix;\n			uniform mat4 projectionMatrix;\n\n			attribute vec3 position;\n			attribute vec2 uv;\n\n			varying vec2 vUv;\n\n			void main() {\n				vUv = uv;\n				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n			}",
		fragmentShader: "\n			precision highp float;\n\n			uniform sampler2D tDiffuse;\n\n			varying vec2 vUv;\n\n			#include <tonemapping_pars_fragment>\n			#include <colorspace_pars_fragment>\n\n			void main() {\n				gl_FragColor = texture2D( tDiffuse, vUv );\n\n				#ifdef LINEAR_TONE_MAPPING\n					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );\n				#elif defined( REINHARD_TONE_MAPPING )\n					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );\n				#elif defined( CINEON_TONE_MAPPING )\n					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );\n				#elif defined( ACES_FILMIC_TONE_MAPPING )\n					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );\n				#elif defined( AGX_TONE_MAPPING )\n					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );\n				#elif defined( NEUTRAL_TONE_MAPPING )\n					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );\n				#elif defined( CUSTOM_TONE_MAPPING )\n					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );\n				#endif\n\n				#ifdef SRGB_TRANSFER\n					gl_FragColor = sRGBTransferOETF( gl_FragColor );\n				#endif\n			}",
		depthTest: !1,
		depthWrite: !1
	}), f = new Ll(u, d), p = new Xf(-1, 1, 1, -1, 0, 1), m = null, h = null, g = !1, _, v = null, y = [], b = !1;
	this.setSize = function(e, t) {
		o.setSize(e, t), s !== null && s.setSize(e, t), c !== null && c.setSize(e, t);
		for (let n = 0; n < y.length; n++) {
			let r = y[n];
			r.setSize && r.setSize(e, t);
		}
	}, this.setEffects = function(e) {
		y = e, b = y.length > 0 && y[0].isRenderPass === !0;
		let t = o.width, n = o.height;
		y.length > 0 && s === null && (s = new ms(t, n, {
			type: Ji,
			depthBuffer: !1,
			stencilBuffer: !1
		}), c = new ms(t, n, {
			type: Ji,
			depthBuffer: !1,
			stencilBuffer: !1
		}));
		let r = i === !0 && y.some((e) => e.needsDepthTexture === !0);
		r !== (o.depthTexture !== null) && (r === !0 && l === null && (l = new wu(t, n), a === !0 && (l.format = ia, l.type = Zi)), o.dispose(), o.depthTexture = r ? l : null, o.resolveDepthBuffer = r, o.storeMultisampledDepthBuffer = r);
		for (let e = 0; e < y.length; e++) {
			let i = y[e];
			i.setSize && i.setSize(t, n), r && i.needsDepthTexture === !0 && i.setDepthTexture && i.setDepthTexture(l);
		}
	}, this.begin = function(e, t) {
		if (g || e.toneMapping === 0 && y.length === 0) return !1;
		if (v = t, t !== null) {
			let e = t.width, n = t.height;
			(o.width !== e || o.height !== n) && this.setSize(e, n);
		}
		return b === !1 && e.setRenderTarget(o), _ = e.toneMapping, e.toneMapping = 0, !0;
	}, this.hasRenderPass = function() {
		return b;
	}, this.end = function(e, t) {
		e.toneMapping = _, g = !0;
		let n = o, r = s;
		for (let i = 0; i < y.length; i++) {
			let a = y[i];
			a.enabled !== !1 && (a.render(e, r, n, t), a.needsSwap !== !1 && (n = r, r = r === s ? c : s));
		}
		if (m !== e.outputColorSpace || h !== e.toneMapping) {
			m = e.outputColorSpace, h = e.toneMapping, d.defines = {}, ts.getTransfer(m) === "srgb" && (d.defines.SRGB_TRANSFER = "");
			let t = $p[h];
			t && (d.defines[t] = ""), d.needsUpdate = !0;
		}
		d.uniforms.tDiffuse.value = n.texture, e.setRenderTarget(v), e.render(f, p), v = null, g = !1;
	}, this.isCompositing = function() {
		return g;
	}, this.dispose = function() {
		o.dispose(), s !== null && s.dispose(), c !== null && c.dispose(), u.dispose(), d.dispose();
	};
}
var tm = /*@__PURE__*/ new ds(), nm = /*@__PURE__*/ new wu(1, 1), rm = /*@__PURE__*/ new Tu(1), im = /*@__PURE__*/ new hs(), am = /*@__PURE__*/ new gs(), om = /*@__PURE__*/ new Su(), sm = [], cm = [], lm = /* @__PURE__ */ new Float32Array(16), um = /* @__PURE__ */ new Float32Array(9), dm = /* @__PURE__ */ new Float32Array(4);
function fm(e, t, n) {
	let r = e[0];
	if (r <= 0 || r > 0) return e;
	let i = t * n, a = sm[i];
	if (a === void 0 && (a = new Float32Array(i), sm[i] = a), t !== 0) {
		r.toArray(a, 0);
		for (let r = 1, i = 0; r !== t; ++r) i += n, e[r].toArray(a, i);
	}
	return a;
}
function pm(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0, r = e.length; n < r; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function mm(e, t) {
	for (let n = 0, r = t.length; n < r; n++) e[n] = t[n];
}
function hm(e, t) {
	let n = cm[t];
	n === void 0 && (n = new Int32Array(t), cm[t] = n);
	for (let r = 0; r !== t; ++r) n[r] = e.allocateTextureUnit();
	return n;
}
function gm(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1f(this.addr, t), n[0] = t);
}
function _m(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2f(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (pm(n, t)) return;
		e.uniform2fv(this.addr, t), mm(n, t);
	}
}
function vm(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3f(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else if (t.r !== void 0) (n[0] !== t.r || n[1] !== t.g || n[2] !== t.b) && (e.uniform3f(this.addr, t.r, t.g, t.b), n[0] = t.r, n[1] = t.g, n[2] = t.b);
	else {
		if (pm(n, t)) return;
		e.uniform3fv(this.addr, t), mm(n, t);
	}
}
function ym(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4f(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (pm(n, t)) return;
		e.uniform4fv(this.addr, t), mm(n, t);
	}
}
function bm(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (pm(n, t)) return;
		e.uniformMatrix2fv(this.addr, !1, t), mm(n, t);
	} else {
		if (pm(n, r)) return;
		dm.set(r), e.uniformMatrix2fv(this.addr, !1, dm), mm(n, r);
	}
}
function xm(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (pm(n, t)) return;
		e.uniformMatrix3fv(this.addr, !1, t), mm(n, t);
	} else {
		if (pm(n, r)) return;
		um.set(r), e.uniformMatrix3fv(this.addr, !1, um), mm(n, r);
	}
}
function Sm(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (pm(n, t)) return;
		e.uniformMatrix4fv(this.addr, !1, t), mm(n, t);
	} else {
		if (pm(n, r)) return;
		lm.set(r), e.uniformMatrix4fv(this.addr, !1, lm), mm(n, r);
	}
}
function Cm(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1i(this.addr, t), n[0] = t);
}
function wm(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2i(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (pm(n, t)) return;
		e.uniform2iv(this.addr, t), mm(n, t);
	}
}
function Tm(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3i(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else {
		if (pm(n, t)) return;
		e.uniform3iv(this.addr, t), mm(n, t);
	}
}
function Em(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4i(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (pm(n, t)) return;
		e.uniform4iv(this.addr, t), mm(n, t);
	}
}
function Dm(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1ui(this.addr, t), n[0] = t);
}
function Om(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2ui(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (pm(n, t)) return;
		e.uniform2uiv(this.addr, t), mm(n, t);
	}
}
function km(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3ui(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else {
		if (pm(n, t)) return;
		e.uniform3uiv(this.addr, t), mm(n, t);
	}
}
function Am(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4ui(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (pm(n, t)) return;
		e.uniform4uiv(this.addr, t), mm(n, t);
	}
}
function jm(e) {
	return e.version === 0 && (e.compareFunction = 519, e.needsUpdate = !0), e;
}
function Mm(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i);
	let a;
	a = this.type === e.SAMPLER_2D_SHADOW ? jm(nm) : tm, n.setTexture2D(t || a, i);
}
function Nm(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTexture3D(t || am, i);
}
function Pm(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i);
	let a;
	a = this.type === e.SAMPLER_CUBE_SHADOW ? jm(rm) : om, n.setTextureCube(t || a, i);
}
function Fm(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTexture2DArray(t || im, i);
}
function Im(e) {
	switch (e) {
		case 5126: return gm;
		case 35664: return _m;
		case 35665: return vm;
		case 35666: return ym;
		case 35674: return bm;
		case 35675: return xm;
		case 35676: return Sm;
		case 5124:
		case 35670: return Cm;
		case 35667:
		case 35671: return wm;
		case 35668:
		case 35672: return Tm;
		case 35669:
		case 35673: return Em;
		case 5125: return Dm;
		case 36294: return Om;
		case 36295: return km;
		case 36296: return Am;
		case 35678:
		case 36198:
		case 36298:
		case 36306:
		case 35682: return Mm;
		case 35679:
		case 36299:
		case 36307: return Nm;
		case 35680:
		case 36300:
		case 36308:
		case 36293: return Pm;
		case 36289:
		case 36303:
		case 36311:
		case 36292: return Fm;
	}
}
function Lm(e, t) {
	e.uniform1fv(this.addr, t);
}
function Rm(e, t) {
	let n = fm(t, this.size, 2);
	e.uniform2fv(this.addr, n);
}
function zm(e, t) {
	let n = fm(t, this.size, 3);
	e.uniform3fv(this.addr, n);
}
function Bm(e, t) {
	let n = fm(t, this.size, 4);
	e.uniform4fv(this.addr, n);
}
function Vm(e, t) {
	let n = fm(t, this.size, 4);
	e.uniformMatrix2fv(this.addr, !1, n);
}
function Hm(e, t) {
	let n = fm(t, this.size, 9);
	e.uniformMatrix3fv(this.addr, !1, n);
}
function Um(e, t) {
	let n = fm(t, this.size, 16);
	e.uniformMatrix4fv(this.addr, !1, n);
}
function Wm(e, t) {
	e.uniform1iv(this.addr, t);
}
function Gm(e, t) {
	e.uniform2iv(this.addr, t);
}
function Km(e, t) {
	e.uniform3iv(this.addr, t);
}
function qm(e, t) {
	e.uniform4iv(this.addr, t);
}
function Jm(e, t) {
	e.uniform1uiv(this.addr, t);
}
function Ym(e, t) {
	e.uniform2uiv(this.addr, t);
}
function Xm(e, t) {
	e.uniform3uiv(this.addr, t);
}
function Zm(e, t) {
	e.uniform4uiv(this.addr, t);
}
function Qm(e, t, n) {
	let r = this.cache, i = t.length, a = hm(n, i);
	pm(r, a) || (e.uniform1iv(this.addr, a), mm(r, a));
	let o;
	o = this.type === e.SAMPLER_2D_SHADOW ? jm(nm) : tm;
	for (let e = 0; e !== i; ++e) n.setTexture2D(t[e] || o, a[e]);
}
function $m(e, t, n) {
	let r = this.cache, i = t.length, a = hm(n, i);
	pm(r, a) || (e.uniform1iv(this.addr, a), mm(r, a));
	for (let e = 0; e !== i; ++e) n.setTexture3D(t[e] || am, a[e]);
}
function eh(e, t, n) {
	let r = this.cache, i = t.length, a = hm(n, i);
	pm(r, a) || (e.uniform1iv(this.addr, a), mm(r, a));
	let o;
	o = this.type === e.SAMPLER_CUBE_SHADOW ? jm(rm) : om;
	for (let e = 0; e !== i; ++e) n.setTextureCube(t[e] || o, a[e]);
}
function th(e, t, n) {
	let r = this.cache, i = t.length, a = hm(n, i);
	pm(r, a) || (e.uniform1iv(this.addr, a), mm(r, a));
	for (let e = 0; e !== i; ++e) n.setTexture2DArray(t[e] || im, a[e]);
}
function nh(e) {
	switch (e) {
		case 5126: return Lm;
		case 35664: return Rm;
		case 35665: return zm;
		case 35666: return Bm;
		case 35674: return Vm;
		case 35675: return Hm;
		case 35676: return Um;
		case 5124:
		case 35670: return Wm;
		case 35667:
		case 35671: return Gm;
		case 35668:
		case 35672: return Km;
		case 35669:
		case 35673: return qm;
		case 5125: return Jm;
		case 36294: return Ym;
		case 36295: return Xm;
		case 36296: return Zm;
		case 35678:
		case 36198:
		case 36298:
		case 36306:
		case 35682: return Qm;
		case 35679:
		case 36299:
		case 36307: return $m;
		case 35680:
		case 36300:
		case 36308:
		case 36293: return eh;
		case 36289:
		case 36303:
		case 36311:
		case 36292: return th;
	}
}
var rh = class {
	constructor(e, t, n) {
		this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = Im(t.type);
	}
}, ih = class {
	constructor(e, t, n) {
		this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = nh(t.type);
	}
}, ah = class {
	constructor(e) {
		this.id = e, this.seq = [], this.map = {};
	}
	setValue(e, t, n) {
		let r = this.seq;
		for (let i = 0, a = r.length; i !== a; ++i) {
			let a = r[i];
			a.setValue(e, t[a.id], n);
		}
	}
}, oh = /(\w+)(\])?(\[|\.)?/g;
function sh(e, t) {
	e.seq.push(t), e.map[t.id] = t;
}
function ch(e, t, n) {
	let r = e.name, i = r.length;
	for (oh.lastIndex = 0;;) {
		let a = oh.exec(r), o = oh.lastIndex, s = a[1], c = a[2] === "]", l = a[3];
		if (c && (s |= 0), l === void 0 || l === "[" && o + 2 === i) {
			sh(n, l === void 0 ? new rh(s, e, t) : new ih(s, e, t));
			break;
		}
		{
			let e = n.map[s];
			e === void 0 && (e = new ah(s), sh(n, e)), n = e;
		}
	}
}
var lh = class {
	constructor(e, t) {
		this.seq = [], this.map = {};
		let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
		for (let r = 0; r < n; ++r) {
			let n = e.getActiveUniform(t, r);
			ch(n, e.getUniformLocation(t, n.name), this);
		}
		let r = [], i = [];
		for (let t of this.seq) t.type === e.SAMPLER_2D_SHADOW || t.type === e.SAMPLER_CUBE_SHADOW || t.type === e.SAMPLER_2D_ARRAY_SHADOW ? r.push(t) : i.push(t);
		r.length > 0 && (this.seq = r.concat(i));
	}
	setValue(e, t, n, r) {
		let i = this.map[t];
		i !== void 0 && i.setValue(e, n, r);
	}
	setOptional(e, t, n) {
		let r = t[n];
		r !== void 0 && this.setValue(e, n, r);
	}
	static upload(e, t, n, r) {
		for (let i = 0, a = t.length; i !== a; ++i) {
			let a = t[i], o = n[a.id];
			o.needsUpdate !== !1 && a.setValue(e, o.value, r);
		}
	}
	static seqWithValue(e, t) {
		let n = [];
		for (let r = 0, i = e.length; r !== i; ++r) {
			let i = e[r];
			i.id in t && n.push(i);
		}
		return n;
	}
};
function uh(e, t, n) {
	let r = e.createShader(t);
	return e.shaderSource(r, n), e.compileShader(r), r;
}
var dh = 37297, fh = 0;
function ph(e, t) {
	let n = e.split("\n"), r = [], i = Math.max(t - 6, 0), a = Math.min(t + 6, n.length);
	for (let e = i; e < a; e++) {
		let i = e + 1;
		r.push(`${i === t ? ">" : " "} ${i}: ${n[e]}`);
	}
	return r.join("\n");
}
var mh = /*@__PURE__*/ new Y();
function hh(e) {
	ts._getMatrix(mh, ts.workingColorSpace, e);
	let t = `mat3( ${mh.elements.map((e) => e.toFixed(4))} )`;
	switch (ts.getTransfer(e)) {
		case ro: return [t, "LinearTransferOETF"];
		case io: return [t, "sRGBTransferOETF"];
		default: return G("WebGLProgram: Unsupported color space: ", e), [t, "LinearTransferOETF"];
	}
}
function gh(e, t, n) {
	let r = e.getShaderParameter(t, e.COMPILE_STATUS), i = (e.getShaderInfoLog(t) || "").trim();
	if (r && i === "") return "";
	let a = /ERROR: 0:(\d+)/.exec(i);
	if (a) {
		let r = parseInt(a[1]);
		return n.toUpperCase() + "\n\n" + i + "\n\n" + ph(e.getShaderSource(t), r);
	}
	return i;
}
function _h(e, t) {
	let n = hh(t);
	return [
		`vec4 ${e}( vec4 value ) {`,
		`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,
		"}"
	].join("\n");
}
var vh = {
	1: "Linear",
	2: "Reinhard",
	3: "Cineon",
	4: "ACESFilmic",
	6: "AgX",
	7: "Neutral",
	5: "Custom"
};
function yh(e, t) {
	let n = vh[t];
	return n === void 0 ? (G("WebGLProgram: Unsupported toneMapping:", t), "vec3 " + e + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + e + "( vec3 color ) { return " + n + "ToneMapping( color ); }";
}
var bh = /*@__PURE__*/ new J();
function xh() {
	return ts.getLuminanceCoefficients(bh), [
		"float luminance( const in vec3 rgb ) {",
		`	const vec3 weights = vec3( ${bh.x.toFixed(4)}, ${bh.y.toFixed(4)}, ${bh.z.toFixed(4)} );`,
		"	return dot( weights, rgb );",
		"}"
	].join("\n");
}
function Sh(e) {
	return [e.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", e.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Th).join("\n");
}
function Ch(e) {
	let t = [];
	for (let n in e) {
		let r = e[n];
		r !== !1 && t.push("#define " + n + " " + r);
	}
	return t.join("\n");
}
function wh(e, t) {
	let n = {}, r = e.getProgramParameter(t, e.ACTIVE_ATTRIBUTES);
	for (let i = 0; i < r; i++) {
		let r = e.getActiveAttrib(t, i), a = r.name, o = 1;
		r.type === e.FLOAT_MAT2 && (o = 2), r.type === e.FLOAT_MAT3 && (o = 3), r.type === e.FLOAT_MAT4 && (o = 4), n[a] = {
			type: r.type,
			location: e.getAttribLocation(t, a),
			locationSize: o
		};
	}
	return n;
}
function Th(e) {
	return e !== "";
}
function Eh(e, t) {
	let n = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
	return e.replace(/NUM_SUN_LIGHTS/g, t.numSunLights).replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, n).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, t.numLightProbeGrids);
}
function Dh(e, t) {
	return e.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var Oh = /^[ \t]*#include +<([\w\d./]+)>/gm;
function kh(e) {
	return e.replace(Oh, Ah);
}
function Ah(e, t) {
	let n = yp[t];
	if (n === void 0) throw Error("THREE.WebGLProgram: Can not resolve #include <" + t + ">");
	return kh(n);
}
var jh = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Mh(e) {
	return e.replace(jh, Nh);
}
function Nh(e, t, n, r) {
	let i = "";
	for (let e = parseInt(t); e < parseInt(n); e++) i += r.replace(/\[\s*i\s*\]/g, "[ " + e + " ]").replace(/UNROLLED_LOOP_INDEX/g, e);
	return i;
}
function Ph(e) {
	let t = `precision ${e.precision} float;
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
	`;
	return e.precision === "highp" ? t += "\n#define HIGH_PRECISION" : e.precision === "mediump" ? t += "\n#define MEDIUM_PRECISION" : e.precision === "lowp" && (t += "\n#define LOW_PRECISION"), t;
}
var Fh = {
	1: "SHADOWMAP_TYPE_PCF",
	3: "SHADOWMAP_TYPE_VSM"
};
function Ih(e) {
	return Fh[e.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
var Lh = { 302: "ENVMAP_MODE_REFRACTION" };
function Rh(e) {
	return e.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : Lh[e.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
var zh = {
	0: "ENVMAP_BLENDING_MULTIPLY",
	1: "ENVMAP_BLENDING_MIX",
	2: "ENVMAP_BLENDING_ADD"
};
function Bh(e) {
	return e.envMap === !1 ? "ENVMAP_BLENDING_NONE" : zh[e.combine] || "ENVMAP_BLENDING_NONE";
}
function Vh(e, t, n, r) {
	let i = e.getContext(), a = n.defines, o = n.vertexShader, s = n.fragmentShader, c = Ih(n), l = n.envMapPMREM === !0 ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE", u = Rh(n), d = Bh(n), f = Sh(n), p = Ch(a), m = i.createProgram(), h, g, _ = n.glslVersion ? "#version " + n.glslVersion + "\n" : "";
	n.isRawShaderMaterial ? (h = [
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		p
	].filter(Th).join("\n"), h.length > 0 && (h += "\n"), g = [
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		p
	].filter(Th).join("\n"), g.length > 0 && (g += "\n")) : (h = [
		Ph(n),
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		p,
		n.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
		n.batching ? "#define USE_BATCHING" : "",
		n.batchingColor ? "#define USE_BATCHING_COLOR" : "",
		n.instancing ? "#define USE_INSTANCING" : "",
		n.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
		n.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
		n.useFog && n.fog ? "#define USE_FOG" : "",
		n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
		n.map ? "#define USE_MAP" : "",
		n.envMap ? "#define USE_ENVMAP" : "",
		n.envMap ? "#define " + u : "",
		n.lightMap ? "#define USE_LIGHTMAP" : "",
		n.aoMap ? "#define USE_AOMAP" : "",
		n.bumpMap ? "#define USE_BUMPMAP" : "",
		n.normalMap ? "#define USE_NORMALMAP" : "",
		n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
		n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
		n.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
		n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
		n.anisotropy ? "#define USE_ANISOTROPY" : "",
		n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
		n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
		n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
		n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
		n.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
		n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
		n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
		n.specularMap ? "#define USE_SPECULARMAP" : "",
		n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
		n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
		n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
		n.metalnessMap ? "#define USE_METALNESSMAP" : "",
		n.alphaMap ? "#define USE_ALPHAMAP" : "",
		n.alphaHash ? "#define USE_ALPHAHASH" : "",
		n.transmission ? "#define USE_TRANSMISSION" : "",
		n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
		n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
		n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
		n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
		n.mapUv ? "#define MAP_UV " + n.mapUv : "",
		n.alphaMapUv ? "#define ALPHAMAP_UV " + n.alphaMapUv : "",
		n.lightMapUv ? "#define LIGHTMAP_UV " + n.lightMapUv : "",
		n.aoMapUv ? "#define AOMAP_UV " + n.aoMapUv : "",
		n.emissiveMapUv ? "#define EMISSIVEMAP_UV " + n.emissiveMapUv : "",
		n.bumpMapUv ? "#define BUMPMAP_UV " + n.bumpMapUv : "",
		n.normalMapUv ? "#define NORMALMAP_UV " + n.normalMapUv : "",
		n.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + n.displacementMapUv : "",
		n.metalnessMapUv ? "#define METALNESSMAP_UV " + n.metalnessMapUv : "",
		n.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + n.roughnessMapUv : "",
		n.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + n.anisotropyMapUv : "",
		n.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + n.clearcoatMapUv : "",
		n.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + n.clearcoatNormalMapUv : "",
		n.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + n.clearcoatRoughnessMapUv : "",
		n.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + n.diffuseRoughnessMapUv : "",
		n.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + n.iridescenceMapUv : "",
		n.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + n.iridescenceThicknessMapUv : "",
		n.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + n.sheenColorMapUv : "",
		n.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + n.sheenRoughnessMapUv : "",
		n.specularMapUv ? "#define SPECULARMAP_UV " + n.specularMapUv : "",
		n.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + n.specularColorMapUv : "",
		n.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + n.specularIntensityMapUv : "",
		n.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + n.transmissionMapUv : "",
		n.thicknessMapUv ? "#define THICKNESSMAP_UV " + n.thicknessMapUv : "",
		n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
		n.vertexNormals ? "#define HAS_NORMAL" : "",
		n.vertexColors ? "#define USE_COLOR" : "",
		n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
		n.vertexUv1s ? "#define USE_UV1" : "",
		n.vertexUv2s ? "#define USE_UV2" : "",
		n.vertexUv3s ? "#define USE_UV3" : "",
		n.pointsUvs ? "#define USE_POINTS_UV" : "",
		n.flatShading ? "#define FLAT_SHADED" : "",
		n.skinning ? "#define USE_SKINNING" : "",
		n.morphTargets ? "#define USE_MORPHTARGETS" : "",
		n.morphNormals && n.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
		n.morphColors ? "#define USE_MORPHCOLORS" : "",
		n.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + n.morphTextureStride : "",
		n.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + n.morphTargetsCount : "",
		n.doubleSided ? "#define DOUBLE_SIDED" : "",
		n.flipSided ? "#define FLIP_SIDED" : "",
		n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
		n.shadowMapEnabled ? "#define " + c : "",
		n.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
		n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
		n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
		n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
		"uniform mat4 modelMatrix;",
		"uniform mat4 modelViewMatrix;",
		"uniform mat4 projectionMatrix;",
		"uniform mat4 viewMatrix;",
		"uniform mat3 normalMatrix;",
		"uniform vec3 cameraPosition;",
		"uniform bool isOrthographic;",
		"#ifdef USE_INSTANCING",
		"	attribute mat4 instanceMatrix;",
		"#endif",
		"#ifdef USE_INSTANCING_COLOR",
		"	attribute vec3 instanceColor;",
		"#endif",
		"#ifdef USE_INSTANCING_MORPH",
		"	uniform sampler2D morphTexture;",
		"#endif",
		"attribute vec3 position;",
		"attribute vec3 normal;",
		"attribute vec2 uv;",
		"#ifdef USE_UV1",
		"	attribute vec2 uv1;",
		"#endif",
		"#ifdef USE_UV2",
		"	attribute vec2 uv2;",
		"#endif",
		"#ifdef USE_UV3",
		"	attribute vec2 uv3;",
		"#endif",
		"#ifdef USE_TANGENT",
		"	attribute vec4 tangent;",
		"#endif",
		"#if defined( USE_COLOR_ALPHA )",
		"	attribute vec4 color;",
		"#elif defined( USE_COLOR )",
		"	attribute vec3 color;",
		"#endif",
		"#ifdef USE_SKINNING",
		"	attribute vec4 skinIndex;",
		"	attribute vec4 skinWeight;",
		"#endif",
		"\n"
	].filter(Th).join("\n"), g = [
		Ph(n),
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		p,
		n.useFog && n.fog ? "#define USE_FOG" : "",
		n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
		n.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
		n.map ? "#define USE_MAP" : "",
		n.matcap ? "#define USE_MATCAP" : "",
		n.envMap ? "#define USE_ENVMAP" : "",
		n.envMap ? "#define " + l : "",
		n.envMap ? "#define " + u : "",
		n.envMap ? "#define " + d : "",
		n.envMapPMREM ? "#define ENVMAP_MAX_LOD " + n.envMapMaxLod + ".0" : "",
		n.envMapPMREM ? "#define ENVMAP_SIZE " + n.envMapSize + ".0" : "",
		n.lightMap ? "#define USE_LIGHTMAP" : "",
		n.aoMap ? "#define USE_AOMAP" : "",
		n.bumpMap ? "#define USE_BUMPMAP" : "",
		n.normalMap ? "#define USE_NORMALMAP" : "",
		n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
		n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
		n.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "",
		n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
		n.anisotropy ? "#define USE_ANISOTROPY" : "",
		n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
		n.clearcoat ? "#define USE_CLEARCOAT" : "",
		n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
		n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
		n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
		n.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "",
		n.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
		n.dispersion ? "#define USE_DISPERSION" : "",
		n.retroreflection ? "#define USE_RETROREFLECTION" : "",
		n.iridescence ? "#define USE_IRIDESCENCE" : "",
		n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
		n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
		n.specularMap ? "#define USE_SPECULARMAP" : "",
		n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
		n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
		n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
		n.metalnessMap ? "#define USE_METALNESSMAP" : "",
		n.alphaMap ? "#define USE_ALPHAMAP" : "",
		n.alphaTest ? "#define USE_ALPHATEST" : "",
		n.alphaHash ? "#define USE_ALPHAHASH" : "",
		n.sheen ? "#define USE_SHEEN" : "",
		n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
		n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
		n.transmission ? "#define USE_TRANSMISSION" : "",
		n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
		n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
		n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
		n.vertexColors || n.instancingColor ? "#define USE_COLOR" : "",
		n.vertexAlphas || n.batchingColor ? "#define USE_COLOR_ALPHA" : "",
		n.vertexUv1s ? "#define USE_UV1" : "",
		n.vertexUv2s ? "#define USE_UV2" : "",
		n.vertexUv3s ? "#define USE_UV3" : "",
		n.pointsUvs ? "#define USE_POINTS_UV" : "",
		n.gradientMap ? "#define USE_GRADIENTMAP" : "",
		n.flatShading ? "#define FLAT_SHADED" : "",
		n.doubleSided ? "#define DOUBLE_SIDED" : "",
		n.flipSided ? "#define FLIP_SIDED" : "",
		n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
		n.shadowMapEnabled ? "#define " + c : "",
		n.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
		n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
		n.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
		n.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
		n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
		n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
		"uniform mat4 viewMatrix;",
		"uniform vec3 cameraPosition;",
		"uniform bool isOrthographic;",
		n.toneMapping === 0 ? "" : "#define TONE_MAPPING",
		n.toneMapping === 0 ? "" : yp.tonemapping_pars_fragment,
		n.toneMapping === 0 ? "" : yh("toneMapping", n.toneMapping),
		n.dithering ? "#define DITHERING" : "",
		n.opaque ? "#define OPAQUE" : "",
		yp.colorspace_pars_fragment,
		_h("linearToOutputTexel", n.outputColorSpace),
		xh(),
		n.useDepthPacking ? "#define DEPTH_PACKING " + n.depthPacking : "",
		"\n"
	].filter(Th).join("\n")), o = kh(o), o = Eh(o, n), o = Dh(o, n), s = kh(s), s = Eh(s, n), s = Dh(s, n), o = Mh(o), s = Mh(s), n.isRawShaderMaterial !== !0 && (_ = "#version 300 es\n", h = [
		f,
		"#define attribute in",
		"#define varying out",
		"#define texture2D texture"
	].join("\n") + "\n" + h, g = [
		"#define varying in",
		n.glslVersion === "300 es" ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
		n.glslVersion === "300 es" ? "" : "#define gl_FragColor pc_fragColor",
		"#define gl_FragDepthEXT gl_FragDepth",
		"#define texture2D texture",
		"#define textureCube texture",
		"#define texture2DProj textureProj",
		"#define texture2DLodEXT textureLod",
		"#define texture2DProjLodEXT textureProjLod",
		"#define textureCubeLodEXT textureLod",
		"#define texture2DGradEXT textureGrad",
		"#define texture2DProjGradEXT textureProjGrad",
		"#define textureCubeGradEXT textureGrad"
	].join("\n") + "\n" + g);
	let v = _ + h + o, y = _ + g + s, b = uh(i, i.VERTEX_SHADER, v), x = uh(i, i.FRAGMENT_SHADER, y);
	i.attachShader(m, b), i.attachShader(m, x), n.index0AttributeName === void 0 ? n.hasPositionAttribute === !0 && i.bindAttribLocation(m, 0, "position") : i.bindAttribLocation(m, 0, n.index0AttributeName), i.linkProgram(m);
	function S(t) {
		if (e.debug.checkShaderErrors) {
			let n = i.getProgramInfoLog(m) || "", r = i.getShaderInfoLog(b) || "", a = i.getShaderInfoLog(x) || "", o = n.trim(), s = r.trim(), c = a.trim(), l = !0, u = !0;
			if (i.getProgramParameter(m, i.LINK_STATUS) === !1) {
				if (l = !1, typeof e.debug.onShaderError == "function") e.debug.onShaderError(i, m, b, x);
				else {
					let e = gh(i, b, "vertex"), n = gh(i, x, "fragment");
					K("WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(m, i.VALIDATE_STATUS) + "\n\nMaterial Name: " + t.name + "\nMaterial Type: " + t.type + "\n\nProgram Info Log: " + o + "\n" + e + "\n" + n);
				}
			} else o === "" ? (s === "" || c === "") && (u = !1) : G("WebGLProgram: Program Info Log:", o);
			u && (t.diagnostics = {
				runnable: l,
				programLog: o,
				vertexShader: {
					log: s,
					prefix: h
				},
				fragmentShader: {
					log: c,
					prefix: g
				}
			});
		}
		i.deleteShader(b), i.deleteShader(x), C = new lh(i, m), w = wh(i, m);
	}
	let C;
	this.getUniforms = function() {
		return C === void 0 && S(this), C;
	};
	let w;
	this.getAttributes = function() {
		return w === void 0 && S(this), w;
	};
	let T = n.rendererExtensionParallelShaderCompile === !1;
	return this.isReady = function() {
		return T === !1 && (T = i.getProgramParameter(m, dh)), T;
	}, this.destroy = function() {
		r.releaseStatesOfProgram(this), i.deleteProgram(m), this.program = void 0;
	}, this.type = n.shaderType, this.name = n.shaderName, this.id = fh++, this.cacheKey = t, this.usedTimes = 1, this.program = m, this.vertexShader = b, this.fragmentShader = x, this;
}
var Hh = 0, Uh = class {
	constructor() {
		this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
	}
	update(e, t, n) {
		let r = this._getShaderCacheForMaterial(e);
		return r.has(t) === !1 && (r.add(t), t.usedTimes++), r.has(n) === !1 && (r.add(n), n.usedTimes++), this;
	}
	remove(e) {
		let t = this.materialCache.get(e);
		for (let e of t) e.usedTimes--, e.usedTimes === 0 && this.shaderCache.delete(e.code);
		return this.materialCache.delete(e), this;
	}
	getVertexShaderStage(e) {
		return this._getShaderStage(e.vertexShader);
	}
	getFragmentShaderStage(e) {
		return this._getShaderStage(e.fragmentShader);
	}
	dispose() {
		this.shaderCache.clear(), this.materialCache.clear();
	}
	_getShaderCacheForMaterial(e) {
		let t = this.materialCache, n = t.get(e);
		return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
	}
	_getShaderStage(e) {
		let t = this.shaderCache, n = t.get(e);
		return n === void 0 && (n = new Wh(e), t.set(e, n)), n;
	}
}, Wh = class {
	constructor(e) {
		this.id = Hh++, this.code = e, this.usedTimes = 0;
	}
};
function Gh(e) {
	return e === 1030 || e === 37490 || e === 36285;
}
function Kh(e, t, n, r, i, a) {
	let o = new Os(), s = new Uh(), c = /* @__PURE__ */ new Set(), l = [], u = /* @__PURE__ */ new Map(), d = r.logarithmicDepthBuffer, f = {
		MeshDepthMaterial: "depth",
		MeshDistanceMaterial: "distance",
		MeshNormalMaterial: "normal",
		MeshBasicMaterial: "basic",
		MeshLambertMaterial: "lambert",
		MeshPhongMaterial: "phong",
		MeshToonMaterial: "toon",
		MeshStandardMaterial: "physical",
		MeshPhysicalMaterial: "physical",
		MeshMatcapMaterial: "matcap",
		LineBasicMaterial: "basic",
		LineDashedMaterial: "dashed",
		PointsMaterial: "points",
		ShadowMaterial: "shadow",
		SpriteMaterial: "sprite"
	};
	function p(e) {
		return c.add(e), e === 0 ? "uv" : `uv${e}`;
	}
	function m(i, o, l, u, m, h) {
		let g = u.fog, _ = m.geometry, v = i.isMeshStandardMaterial || i.isMeshLambertMaterial || i.isMeshPhongMaterial ? u.environment : null, y = i.isMeshStandardMaterial || i.isMeshLambertMaterial && !i.envMap || i.isMeshPhongMaterial && !i.envMap, b = t.get(i.envMap || v, y), x = f[i.type], S = r.precision;
		i.precision !== null && (S = r.getMaxPrecision(i.precision), S !== i.precision && G("WebGLProgram.getParameters:", i.precision, "not supported, using", S, "instead."));
		let C = _.morphAttributes.position || _.morphAttributes.normal || _.morphAttributes.color, w = C === void 0 ? 0 : C.length, T = 0;
		_.morphAttributes.position !== void 0 && (T = 1), _.morphAttributes.normal !== void 0 && (T = 2), _.morphAttributes.color !== void 0 && (T = 3);
		let E, D, O, k;
		if (x) {
			let e = bp[x];
			E = e.vertexShader, D = e.fragmentShader;
		} else {
			E = i.vertexShader, D = i.fragmentShader;
			let e = s.getVertexShaderStage(i), t = s.getFragmentShaderStage(i);
			s.update(i, e, t), O = e.id, k = t.id;
		}
		let A = e.getRenderTarget(), j = e.state.buffers.depth.getReversed(), M = m.isInstancedMesh === !0, N = m.isBatchedMesh === !0, P = !!i.map, ee = !!i.matcap, te = !!b, ne = te && b.isPMREMTexture === !0, re = !!i.aoMap, ie = !!i.lightMap, ae = !!i.bumpMap && i.wireframe === !1, oe = !!i.normalMap, se = !!i.displacementMap, ce = !!i.emissiveMap, le = !!i.metalnessMap, ue = !!i.roughnessMap, F = i.anisotropy > 0, I = i.clearcoat > 0, de = i.diffuseRoughness > 0, L = i.dispersion > 0, fe = i.retroreflectivity > 0, pe = i.iridescence > 0, me = i.sheen > 0, he = i.transmission > 0, ge = F && !!i.anisotropyMap, _e = I && !!i.clearcoatMap, ve = I && !!i.clearcoatNormalMap, ye = I && !!i.clearcoatRoughnessMap, be = de && !!i.diffuseRoughnessMap, R = pe && !!i.iridescenceMap, xe = pe && !!i.iridescenceThicknessMap, Se = me && !!i.sheenColorMap, Ce = me && !!i.sheenRoughnessMap, z = !!i.specularMap, we = !!i.specularColorMap, B = !!i.specularIntensityMap, Te = he && !!i.transmissionMap, Ee = he && !!i.thicknessMap, De = !!i.gradientMap, Oe = !!i.alphaMap, ke = i.alphaTest > 0, Ae = !!i.alphaHash, je = !!i.extensions, Me = 0;
		i.toneMapped && (A === null || A.isXRRenderTarget === !0) && (Me = e.toneMapping);
		let Ne = ne ? b.isCompressedCubeTexture ? b.image[0].mipmaps : b.mipmaps : null, Pe = {
			shaderID: x,
			shaderType: i.type,
			shaderName: i.name,
			vertexShader: E,
			fragmentShader: D,
			defines: i.defines,
			customVertexShaderID: O,
			customFragmentShaderID: k,
			isRawShaderMaterial: i.isRawShaderMaterial === !0,
			glslVersion: i.glslVersion,
			precision: S,
			batching: N,
			batchingColor: N && m._colorsTexture !== null,
			instancing: M,
			instancingColor: M && m.instanceColor !== null,
			instancingMorph: M && m.morphTexture !== null,
			outputColorSpace: A === null ? e.outputColorSpace : A.isXRRenderTarget === !0 ? A.texture.colorSpace : ts.workingColorSpace,
			alphaToCoverage: !!i.alphaToCoverage,
			map: P,
			matcap: ee,
			envMap: te,
			envMapMode: te && b.mapping,
			envMapPMREM: ne,
			envMapMaxLod: ne ? Ne.length - 1 : null,
			envMapSize: ne ? Ne[0].width : null,
			aoMap: re,
			lightMap: ie,
			bumpMap: ae,
			normalMap: oe,
			displacementMap: se,
			emissiveMap: ce,
			normalMapObjectSpace: oe && i.normalMapType === 1,
			normalMapTangentSpace: oe && i.normalMapType === 0,
			packedNormalMap: oe && i.normalMapType === 0 && Gh(i.normalMap.format),
			metalnessMap: le,
			roughnessMap: ue,
			anisotropy: F,
			anisotropyMap: ge,
			clearcoat: I,
			clearcoatMap: _e,
			clearcoatNormalMap: ve,
			clearcoatRoughnessMap: ye,
			diffuseRoughness: de,
			diffuseRoughnessMap: be,
			dispersion: L,
			retroreflection: fe,
			iridescence: pe,
			iridescenceMap: R,
			iridescenceThicknessMap: xe,
			sheen: me,
			sheenColorMap: Se,
			sheenRoughnessMap: Ce,
			specularMap: z,
			specularColorMap: we,
			specularIntensityMap: B,
			transmission: he,
			transmissionMap: Te,
			thicknessMap: Ee,
			gradientMap: De,
			opaque: i.transparent === !1 && i.blending === 1 && i.alphaToCoverage === !1,
			alphaMap: Oe,
			alphaTest: ke,
			alphaHash: Ae,
			combine: i.combine,
			mapUv: P && p(i.map.channel),
			aoMapUv: re && p(i.aoMap.channel),
			lightMapUv: ie && p(i.lightMap.channel),
			bumpMapUv: ae && p(i.bumpMap.channel),
			normalMapUv: oe && p(i.normalMap.channel),
			displacementMapUv: se && p(i.displacementMap.channel),
			emissiveMapUv: ce && p(i.emissiveMap.channel),
			metalnessMapUv: le && p(i.metalnessMap.channel),
			roughnessMapUv: ue && p(i.roughnessMap.channel),
			anisotropyMapUv: ge && p(i.anisotropyMap.channel),
			clearcoatMapUv: _e && p(i.clearcoatMap.channel),
			clearcoatNormalMapUv: ve && p(i.clearcoatNormalMap.channel),
			clearcoatRoughnessMapUv: ye && p(i.clearcoatRoughnessMap.channel),
			diffuseRoughnessMapUv: be && p(i.diffuseRoughnessMap.channel),
			iridescenceMapUv: R && p(i.iridescenceMap.channel),
			iridescenceThicknessMapUv: xe && p(i.iridescenceThicknessMap.channel),
			sheenColorMapUv: Se && p(i.sheenColorMap.channel),
			sheenRoughnessMapUv: Ce && p(i.sheenRoughnessMap.channel),
			specularMapUv: z && p(i.specularMap.channel),
			specularColorMapUv: we && p(i.specularColorMap.channel),
			specularIntensityMapUv: B && p(i.specularIntensityMap.channel),
			transmissionMapUv: Te && p(i.transmissionMap.channel),
			thicknessMapUv: Ee && p(i.thicknessMap.channel),
			alphaMapUv: Oe && p(i.alphaMap.channel),
			vertexTangents: !!_.attributes.tangent && (oe || F),
			vertexNormals: !!_.attributes.normal,
			vertexColors: i.vertexColors,
			vertexAlphas: i.vertexColors === !0 && !!_.attributes.color && _.attributes.color.itemSize === 4,
			pointsUvs: m.isPoints === !0 && !!_.attributes.uv && (P || Oe),
			fog: !!g,
			useFog: i.fog === !0,
			fogExp2: !!g && g.isFogExp2,
			flatShading: i.wireframe === !1 && (i.flatShading === !0 || _.attributes.normal === void 0 && oe === !1 && (i.isMeshLambertMaterial || i.isMeshPhongMaterial || i.isMeshStandardMaterial || i.isMeshPhysicalMaterial)),
			sizeAttenuation: i.sizeAttenuation === !0,
			logarithmicDepthBuffer: d,
			reversedDepthBuffer: j,
			skinning: m.isSkinnedMesh === !0,
			hasPositionAttribute: _.attributes.position !== void 0,
			morphTargets: _.morphAttributes.position !== void 0,
			morphNormals: _.morphAttributes.normal !== void 0,
			morphColors: _.morphAttributes.color !== void 0,
			morphTargetsCount: w,
			morphTextureStride: T,
			numSunLights: o.sun.length,
			numDirLights: o.directional.length,
			numPointLights: o.point.length,
			numSpotLights: o.spot.length,
			numSpotLightMaps: o.spotLightMap.length,
			numRectAreaLights: o.rectArea.length,
			numHemiLights: o.hemi.length,
			numSunLightShadows: o.sunShadowMap.length,
			numDirLightShadows: o.directionalShadowMap.length,
			numPointLightShadows: o.pointShadowMap.length,
			numSpotLightShadows: o.spotShadowMap.length,
			numSpotLightShadowsWithMaps: o.numSpotLightShadowsWithMaps,
			numLightProbes: o.numLightProbes,
			numLightProbeGrids: h.filter((e) => e.texture !== null).length,
			numClippingPlanes: a.numPlanes,
			numClipIntersection: a.numIntersection,
			dithering: i.dithering,
			shadowMapEnabled: e.shadowMap.enabled && l.length > 0,
			shadowMapType: e.shadowMap.type,
			toneMapping: Me,
			decodeVideoTexture: P && i.map.isVideoTexture === !0 && ts.getTransfer(i.map.colorSpace) === "srgb",
			decodeVideoTextureEmissive: ce && i.emissiveMap.isVideoTexture === !0 && ts.getTransfer(i.emissiveMap.colorSpace) === "srgb",
			premultipliedAlpha: i.premultipliedAlpha,
			doubleSided: i.side === 2,
			flipSided: i.side === 1,
			useDepthPacking: i.depthPacking >= 0,
			depthPacking: i.depthPacking || 0,
			index0AttributeName: i.index0AttributeName,
			extensionClipCullDistance: je && i.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
			extensionMultiDraw: (je && i.extensions.multiDraw === !0 || N) && n.has("WEBGL_multi_draw"),
			rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
			customProgramCacheKey: i.customProgramCacheKey()
		};
		return Pe.vertexUv1s = c.has(1), Pe.vertexUv2s = c.has(2), Pe.vertexUv3s = c.has(3), c.clear(), Pe;
	}
	function h(t) {
		let n = [];
		if (t.shaderID ? n.push(t.shaderID) : (n.push(t.customVertexShaderID), n.push(t.customFragmentShaderID)), t.defines !== void 0) for (let e in t.defines) n.push(e), n.push(t.defines[e]);
		return t.isRawShaderMaterial === !1 && (g(n, t), _(n, t), n.push(e.outputColorSpace)), n.push(t.customProgramCacheKey), n.join();
	}
	function g(e, t) {
		e.push(t.precision), e.push(t.outputColorSpace), e.push(t.envMapMode), e.push(t.envMapPMREM), e.push(t.envMapMaxLod), e.push(t.envMapSize), e.push(t.mapUv), e.push(t.alphaMapUv), e.push(t.lightMapUv), e.push(t.aoMapUv), e.push(t.bumpMapUv), e.push(t.normalMapUv), e.push(t.displacementMapUv), e.push(t.emissiveMapUv), e.push(t.metalnessMapUv), e.push(t.roughnessMapUv), e.push(t.anisotropyMapUv), e.push(t.clearcoatMapUv), e.push(t.clearcoatNormalMapUv), e.push(t.clearcoatRoughnessMapUv), e.push(t.diffuseRoughnessMapUv), e.push(t.iridescenceMapUv), e.push(t.iridescenceThicknessMapUv), e.push(t.sheenColorMapUv), e.push(t.sheenRoughnessMapUv), e.push(t.specularMapUv), e.push(t.specularColorMapUv), e.push(t.specularIntensityMapUv), e.push(t.transmissionMapUv), e.push(t.thicknessMapUv), e.push(t.combine), e.push(t.fogExp2), e.push(t.sizeAttenuation), e.push(t.morphTargetsCount), e.push(t.numSunLights), e.push(t.numDirLights), e.push(t.numPointLights), e.push(t.numSpotLights), e.push(t.numSpotLightMaps), e.push(t.numHemiLights), e.push(t.numRectAreaLights), e.push(t.numSunLightShadows), e.push(t.numDirLightShadows), e.push(t.numPointLightShadows), e.push(t.numSpotLightShadows), e.push(t.numSpotLightShadowsWithMaps), e.push(t.numLightProbes), e.push(t.numLightProbeGrids), e.push(t.shadowMapType), e.push(t.toneMapping), e.push(t.numClippingPlanes), e.push(t.numClipIntersection), e.push(t.depthPacking);
	}
	function _(e, t) {
		o.disableAll(), t.instancing && o.enable(0), t.instancingColor && o.enable(1), t.instancingMorph && o.enable(2), t.matcap && o.enable(3), t.envMap && o.enable(4), t.normalMapObjectSpace && o.enable(5), t.normalMapTangentSpace && o.enable(6), t.clearcoat && o.enable(7), t.iridescence && o.enable(8), t.alphaTest && o.enable(9), t.vertexColors && o.enable(10), t.vertexAlphas && o.enable(11), t.vertexUv1s && o.enable(12), t.vertexUv2s && o.enable(13), t.vertexUv3s && o.enable(14), t.vertexTangents && o.enable(15), t.anisotropy && o.enable(16), t.alphaHash && o.enable(17), t.batching && o.enable(18), t.dispersion && o.enable(19), t.retroreflection && o.enable(24), t.diffuseRoughness && o.enable(25), t.batchingColor && o.enable(20), t.gradientMap && o.enable(21), t.packedNormalMap && o.enable(22), t.vertexNormals && o.enable(23), e.push(o.mask), o.disableAll(), t.fog && o.enable(0), t.useFog && o.enable(1), t.flatShading && o.enable(2), t.logarithmicDepthBuffer && o.enable(3), t.reversedDepthBuffer && o.enable(4), t.skinning && o.enable(5), t.morphTargets && o.enable(6), t.morphNormals && o.enable(7), t.morphColors && o.enable(8), t.premultipliedAlpha && o.enable(9), t.shadowMapEnabled && o.enable(10), t.doubleSided && o.enable(11), t.flipSided && o.enable(12), t.useDepthPacking && o.enable(13), t.dithering && o.enable(14), t.transmission && o.enable(15), t.sheen && o.enable(16), t.opaque && o.enable(17), t.pointsUvs && o.enable(18), t.decodeVideoTexture && o.enable(19), t.decodeVideoTextureEmissive && o.enable(20), t.alphaToCoverage && o.enable(21), t.numLightProbeGrids > 0 && o.enable(22), t.hasPositionAttribute && o.enable(23), e.push(o.mask);
	}
	function v(e) {
		let t = f[e.type], n;
		if (t) {
			let e = bp[t];
			n = nf.clone(e.uniforms);
		} else n = e.uniforms;
		return n;
	}
	function y(t, n) {
		let r = u.get(n);
		return r === void 0 ? (r = new Vh(e, n, t, i), l.push(r), u.set(n, r)) : ++r.usedTimes, r;
	}
	function b(e) {
		if (--e.usedTimes === 0) {
			let t = l.indexOf(e);
			l[t] = l[l.length - 1], l.pop(), u.delete(e.cacheKey), e.destroy();
		}
	}
	function x(e) {
		s.remove(e);
	}
	function S() {
		s.dispose();
	}
	return {
		getParameters: m,
		getProgramCacheKey: h,
		getUniforms: v,
		acquireProgram: y,
		releaseProgram: b,
		releaseShaderCache: x,
		programs: l,
		dispose: S
	};
}
function qh() {
	let e = /* @__PURE__ */ new WeakMap();
	function t(t) {
		return e.has(t);
	}
	function n(t) {
		let n = e.get(t);
		return n === void 0 && (n = {}, e.set(t, n)), n;
	}
	function r(t) {
		e.delete(t);
	}
	function i(t, n, r) {
		e.get(t)[n] = r;
	}
	function a() {
		e = /* @__PURE__ */ new WeakMap();
	}
	return {
		has: t,
		get: n,
		remove: r,
		update: i,
		dispose: a
	};
}
function Jh(e, t) {
	return e.groupOrder === t.groupOrder ? e.renderOrder === t.renderOrder ? e.material.id === t.material.id ? e.materialVariant === t.materialVariant ? e.z === t.z ? e.id - t.id : e.z - t.z : e.materialVariant - t.materialVariant : e.material.id - t.material.id : e.renderOrder - t.renderOrder : e.groupOrder - t.groupOrder;
}
function Yh(e, t) {
	return e.groupOrder === t.groupOrder ? e.renderOrder === t.renderOrder ? e.z === t.z ? e.id - t.id : t.z - e.z : e.renderOrder - t.renderOrder : e.groupOrder - t.groupOrder;
}
function Xh() {
	let e = [], t = 0, n = [], r = [], i = [];
	function a() {
		t = 0, n.length = 0, r.length = 0, i.length = 0;
	}
	function o(e) {
		let t = 0;
		return e.isInstancedMesh && (t += 2), e.isSkinnedMesh && (t += 1), t;
	}
	function s(n, r, i, a, s, c) {
		let l = e[t];
		return l === void 0 ? (l = {
			id: n.id,
			object: n,
			geometry: r,
			material: i,
			materialVariant: o(n),
			groupOrder: a,
			renderOrder: n.renderOrder,
			z: s,
			group: c
		}, e[t] = l) : (l.id = n.id, l.object = n, l.geometry = r, l.material = i, l.materialVariant = o(n), l.groupOrder = a, l.renderOrder = n.renderOrder, l.z = s, l.group = c), t++, l;
	}
	function c(e, t, a, o, c, l, u) {
		u.reversedDepth === !0 && (c = -c);
		let d = s(e, t, a, o, c, l);
		a.transmission > 0 ? r.push(d) : a.transparent === !0 ? i.push(d) : n.push(d);
	}
	function l(e, t, a, o, c, l) {
		let u = s(e, t, a, o, c, l);
		a.transmission > 0 ? r.unshift(u) : a.transparent === !0 ? i.unshift(u) : n.unshift(u);
	}
	function u(e, t) {
		n.length > 1 && n.sort(e || Jh), r.length > 1 && r.sort(t || Yh), i.length > 1 && i.sort(t || Yh);
	}
	function d() {
		for (let n = t, r = e.length; n < r; n++) {
			let t = e[n];
			if (t.id === null) break;
			t.id = null, t.object = null, t.geometry = null, t.material = null, t.group = null;
		}
	}
	return {
		opaque: n,
		transmissive: r,
		transparent: i,
		init: a,
		push: c,
		unshift: l,
		finish: d,
		sort: u
	};
}
function Zh() {
	let e = /* @__PURE__ */ new WeakMap();
	function t(t, n) {
		let r = e.get(t), i;
		return r === void 0 ? (i = new Xh(), e.set(t, [i])) : n >= r.length ? (i = new Xh(), r.push(i)) : i = r[n], i;
	}
	function n() {
		e = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: t,
		dispose: n
	};
}
function Qh() {
	let e = {};
	return { get: function(t) {
		if (e[t.id] !== void 0) return e[t.id];
		let n;
		switch (t.type) {
			case "SunLight":
			case "DirectionalLight":
				n = {
					direction: new J(),
					color: new X()
				};
				break;
			case "SpotLight":
				n = {
					position: new J(),
					direction: new J(),
					color: new X(),
					distance: 0,
					coneCos: 0,
					penumbraCos: 0,
					decay: 0
				};
				break;
			case "PointLight":
				n = {
					position: new J(),
					color: new X(),
					distance: 0,
					decay: 0
				};
				break;
			case "HemisphereLight":
				n = {
					direction: new J(),
					skyColor: new X(),
					groundColor: new X()
				};
				break;
			case "RectAreaLight": n = {
				color: new X(),
				position: new J(),
				halfWidth: new J(),
				halfHeight: new J()
			};
		}
		return e[t.id] = n, n;
	} };
}
function $h() {
	let e = {};
	return { get: function(t) {
		if (e[t.id] !== void 0) return e[t.id];
		let n;
		switch (t.type) {
			case "SunLight":
			case "DirectionalLight":
			case "SpotLight":
				n = {
					shadowIntensity: 1,
					shadowBias: 0,
					shadowNormalBias: 0,
					shadowRadius: 1,
					shadowMapSize: new q()
				};
				break;
			case "PointLight": n = {
				shadowIntensity: 1,
				shadowBias: 0,
				shadowNormalBias: 0,
				shadowRadius: 1,
				shadowMapSize: new q(),
				shadowCameraNear: 1,
				shadowCameraFar: 1e3
			};
		}
		return e[t.id] = n, n;
	} };
}
var eg = 0;
function tg(e, t) {
	return (t.castShadow ? 2 : 0) - (e.castShadow ? 2 : 0) + +!!t.map - !!e.map;
}
function ng(e) {
	let t = new Qh(), n = $h(), r = {
		version: 0,
		hash: {
			sunLength: -1,
			directionalLength: -1,
			pointLength: -1,
			spotLength: -1,
			rectAreaLength: -1,
			hemiLength: -1,
			numSunShadows: -1,
			numDirectionalShadows: -1,
			numPointShadows: -1,
			numSpotShadows: -1,
			numSpotMaps: -1,
			numLightProbes: -1
		},
		ambient: [
			0,
			0,
			0
		],
		probe: [],
		sun: [],
		sunShadow: [],
		sunShadowMap: [],
		sunShadowMatrix: [],
		sunShadowCascade: [],
		directional: [],
		directionalShadow: [],
		directionalShadowMap: [],
		directionalShadowMatrix: [],
		spot: [],
		spotLightMap: [],
		spotShadow: [],
		spotShadowMap: [],
		spotLightMatrix: [],
		rectArea: [],
		rectAreaLTC1: null,
		rectAreaLTC2: null,
		point: [],
		pointShadow: [],
		pointShadowMap: [],
		pointShadowMatrix: [],
		hemi: [],
		numSpotLightShadowsWithMaps: 0,
		numLightProbes: 0
	};
	for (let e = 0; e < 9; e++) r.probe.push(new J());
	let i = new J(), a = new _s(), o = new _s();
	function s(i) {
		let a = 0, o = 0, s = 0;
		for (let e = 0; e < 9; e++) r.probe[e].set(0, 0, 0);
		let c = 0, l = 0, u = 0, d = 0, f = 0, p = 0, m = 0, h = 0, g = 0, _ = 0, v = 0, y = 0, b = 0, x = 0;
		i.sort(tg);
		for (let e = 0, S = i.length; e < S; e++) {
			let S = i[e], C = S.color, w = S.intensity, T = S.distance, E = null;
			if (S.shadow && S.shadow.map && (E = S.shadow.map.texture.format === 1030 ? S.shadow.map.texture : S.shadow.map.depthTexture || S.shadow.map.texture), S.isAmbientLight) a += C.r * w, o += C.g * w, s += C.b * w;
			else if (S.isLightProbe) {
				for (let e = 0; e < 9; e++) r.probe[e].addScaledVector(S.sh.coefficients[e], w);
				x++;
			} else if (S.isSunLight) {
				let e = t.get(S);
				if (e.color.copy(S.color).multiplyScalar(S.intensity), S.castShadow) {
					let e = S.shadow, t = n.get(S);
					t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()), r.sunShadow[l] = t, r.sunShadowMap[l] = E;
					let i = e.getViewportCount();
					for (let t = 0; t < i; t++) r.sunShadowMatrix[u + t] = e.getMatrix(t), r.sunShadowCascade[u + t] = e._cascadeData[t];
					u += i, l++;
				}
				r.sun[c] = e, c++;
			} else if (S.isDirectionalLight) {
				let e = t.get(S);
				if (e.color.copy(S.color).multiplyScalar(S.intensity), S.castShadow) {
					let e = S.shadow, t = n.get(S);
					t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize = e.mapSize, r.directionalShadow[d] = t, r.directionalShadowMap[d] = E, r.directionalShadowMatrix[d] = S.shadow.matrix, g++;
				}
				r.directional[d] = e, d++;
			} else if (S.isSpotLight) {
				let e = t.get(S);
				e.position.setFromMatrixPosition(S.matrixWorld), e.color.copy(C).multiplyScalar(w), e.distance = T, e.coneCos = Math.cos(S.angle), e.penumbraCos = Math.cos(S.angle * (1 - S.penumbra)), e.decay = S.decay, r.spot[p] = e;
				let i = S.shadow;
				if (S.map && (r.spotLightMap[y] = S.map, y++, i.updateMatrices(S), S.castShadow && b++), r.spotLightMatrix[p] = i.matrix, S.castShadow) {
					let e = n.get(S);
					e.shadowIntensity = i.intensity, e.shadowBias = i.bias, e.shadowNormalBias = i.normalBias, e.shadowRadius = i.radius, e.shadowMapSize = i.mapSize, r.spotShadow[p] = e, r.spotShadowMap[p] = E, v++;
				}
				p++;
			} else if (S.isRectAreaLight) {
				let e = t.get(S);
				e.color.copy(C).multiplyScalar(w), e.halfWidth.set(S.width * .5, 0, 0), e.halfHeight.set(0, S.height * .5, 0), r.rectArea[m] = e, m++;
			} else if (S.isPointLight) {
				let e = t.get(S);
				if (e.color.copy(S.color).multiplyScalar(S.intensity), e.distance = S.distance, e.decay = S.decay, S.castShadow) {
					let e = S.shadow, t = n.get(S);
					t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize = e.mapSize, t.shadowCameraNear = e.camera.near, t.shadowCameraFar = e.camera.far, r.pointShadow[f] = t, r.pointShadowMap[f] = E, r.pointShadowMatrix[f] = S.shadow.matrix, _++;
				}
				r.point[f] = e, f++;
			} else if (S.isHemisphereLight) {
				let e = t.get(S);
				e.skyColor.copy(S.color).multiplyScalar(w), e.groundColor.copy(S.groundColor).multiplyScalar(w), r.hemi[h] = e, h++;
			}
		}
		m > 0 && (e.has("OES_texture_float_linear") === !0 ? (r.rectAreaLTC1 = Q.LTC_FLOAT_1, r.rectAreaLTC2 = Q.LTC_FLOAT_2) : (r.rectAreaLTC1 = Q.LTC_HALF_1, r.rectAreaLTC2 = Q.LTC_HALF_2)), r.ambient[0] = a, r.ambient[1] = o, r.ambient[2] = s;
		let S = r.hash;
		(S.sunLength !== c || S.directionalLength !== d || S.pointLength !== f || S.spotLength !== p || S.rectAreaLength !== m || S.hemiLength !== h || S.numSunShadows !== l || S.numDirectionalShadows !== g || S.numPointShadows !== _ || S.numSpotShadows !== v || S.numSpotMaps !== y || S.numLightProbes !== x) && (r.sun.length = c, r.directional.length = d, r.spot.length = p, r.rectArea.length = m, r.point.length = f, r.hemi.length = h, r.sunShadow.length = l, r.sunShadowMap.length = l, r.sunShadowMatrix.length = u, r.sunShadowCascade.length = u, r.directionalShadow.length = g, r.directionalShadowMap.length = g, r.directionalShadowMatrix.length = g, r.pointShadow.length = _, r.pointShadowMap.length = _, r.pointShadowMatrix.length = _, r.spotShadow.length = v, r.spotShadowMap.length = v, r.spotLightMatrix.length = v + y - b, r.spotLightMap.length = y, r.numSpotLightShadowsWithMaps = b, r.numLightProbes = x, S.sunLength = c, S.directionalLength = d, S.pointLength = f, S.spotLength = p, S.rectAreaLength = m, S.hemiLength = h, S.numSunShadows = l, S.numDirectionalShadows = g, S.numPointShadows = _, S.numSpotShadows = v, S.numSpotMaps = y, S.numLightProbes = x, r.version = eg++);
	}
	function c(e, t) {
		let n = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = t.matrixWorldInverse;
		for (let t = 0, p = e.length; t < p; t++) {
			let p = e[t];
			if (p.isSunLight) {
				let e = r.sun[n];
				e.direction.setFromMatrixPosition(p.matrixWorld), e.direction.transformDirection(f), n++;
			} else if (p.isDirectionalLight) {
				let e = r.directional[s];
				e.direction.setFromMatrixPosition(p.matrixWorld), i.setFromMatrixPosition(p.target.matrixWorld), e.direction.sub(i), e.direction.transformDirection(f), s++;
			} else if (p.isSpotLight) {
				let e = r.spot[l];
				e.position.setFromMatrixPosition(p.matrixWorld), e.position.applyMatrix4(f), e.direction.setFromMatrixPosition(p.matrixWorld), i.setFromMatrixPosition(p.target.matrixWorld), e.direction.sub(i), e.direction.transformDirection(f), l++;
			} else if (p.isRectAreaLight) {
				let e = r.rectArea[u];
				e.position.setFromMatrixPosition(p.matrixWorld), e.position.applyMatrix4(f), o.identity(), a.copy(p.matrixWorld), a.premultiply(f), o.extractRotation(a), e.halfWidth.set(p.width * .5, 0, 0), e.halfHeight.set(0, p.height * .5, 0), e.halfWidth.applyMatrix4(o), e.halfHeight.applyMatrix4(o), u++;
			} else if (p.isPointLight) {
				let e = r.point[c];
				e.position.setFromMatrixPosition(p.matrixWorld), e.position.applyMatrix4(f), c++;
			} else if (p.isHemisphereLight) {
				let e = r.hemi[d];
				e.direction.setFromMatrixPosition(p.matrixWorld), e.direction.transformDirection(f), d++;
			}
		}
	}
	return {
		setup: s,
		setupView: c,
		state: r
	};
}
function rg(e) {
	let t = new ng(e), n = [], r = [], i = [];
	function a(e) {
		u.camera = e, n.length = 0, r.length = 0, i.length = 0;
	}
	function o(e) {
		e.isLightProbeGrid ? i.push(e) : n.push(e);
	}
	function s(e) {
		r.push(e);
	}
	function c() {
		t.setup(n), i.sort((e, t) => e.priority - t.priority || e.id - t.id);
	}
	function l(e) {
		t.setupView(n, e);
	}
	let u = {
		lightsArray: n,
		shadowsArray: r,
		lightProbeGridArray: i,
		camera: null,
		lights: t,
		transmissionRenderTarget: {},
		textureUnits: 0
	};
	return {
		init: a,
		state: u,
		setupLights: c,
		setupLightsView: l,
		pushLight: o,
		pushShadow: s
	};
}
function ig(e) {
	let t = /* @__PURE__ */ new WeakMap();
	function n(n, r = 0) {
		let i = t.get(n), a;
		return i === void 0 ? (a = new rg(e), t.set(n, [a])) : r >= i.length ? (a = new rg(e), i.push(a)) : a = i[r], a;
	}
	function r() {
		t = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: n,
		dispose: r
	};
}
var ag = "void main() {\n	gl_Position = vec4( position, 1.0 );\n}", og = "uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\nvoid main() {\n	const float samples = float( VSM_SAMPLES );\n	float mean = 0.0;\n	float squared_mean = 0.0;\n	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n	for ( float i = 0.0; i < samples; i ++ ) {\n		float uvOffset = uvStart + i * uvStride;\n		#ifdef HORIZONTAL_PASS\n			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;\n			mean += distribution.x;\n			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n		#else\n			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;\n			mean += depth;\n			squared_mean += depth * depth;\n		#endif\n	}\n	mean = mean / samples;\n	squared_mean = squared_mean / samples;\n	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );\n	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );\n}", sg = [
	/*@__PURE__*/ new J(1, 0, 0),
	/*@__PURE__*/ new J(-1, 0, 0),
	/*@__PURE__*/ new J(0, 1, 0),
	/*@__PURE__*/ new J(0, -1, 0),
	/*@__PURE__*/ new J(0, 0, 1),
	/*@__PURE__*/ new J(0, 0, -1)
], cg = [
	/*@__PURE__*/ new J(0, -1, 0),
	/*@__PURE__*/ new J(0, -1, 0),
	/*@__PURE__*/ new J(0, 0, 1),
	/*@__PURE__*/ new J(0, 0, -1),
	/*@__PURE__*/ new J(0, -1, 0),
	/*@__PURE__*/ new J(0, -1, 0)
], lg = /*@__PURE__*/ new _s(), ug = /*@__PURE__*/ new J(), dg = /*@__PURE__*/ new J();
function fg(e, t, n) {
	let r = new $l(), i = new q(), a = new q(), o = new fs(), s = new df(), c = new ff(), l = {}, u = n.maxTextureSize, d = {
		0: 1,
		1: 0,
		2: 2
	}, f = new of({
		defines: { VSM_SAMPLES: 8 },
		uniforms: {
			shadow_pass: { value: null },
			resolution: { value: new q() },
			radius: { value: 4 }
		},
		vertexShader: ag,
		fragmentShader: og
	}), p = f.clone();
	p.defines.HORIZONTAL_PASS = 1;
	let m = new qc();
	m.setAttribute("position", new Nc(new Float32Array([
		-1,
		-1,
		.5,
		3,
		-1,
		.5,
		-1,
		3,
		.5
	]), 3));
	let h = new Ll(m, f), g = this;
	this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
	let _ = this.type;
	this.render = function(t, n, s) {
		if (g.enabled === !1 || g.autoUpdate === !1 && g.needsUpdate === !1 || t.length === 0) return;
		this.type === 2 && (G("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = 1);
		let c = e.getRenderTarget(), l = e.getActiveCubeFace(), d = e.getActiveMipmapLevel(), f = e.state;
		f.setBlending(0), f.buffers.depth.getReversed() === !0 ? f.buffers.color.setClear(0, 0, 0, 0) : f.buffers.color.setClear(1, 1, 1, 1), f.buffers.depth.setTest(!0), f.setScissorTest(!1);
		let p = _ !== this.type;
		p && n.traverse(function(e) {
			e.material && (Array.isArray(e.material) ? e.material.forEach((e) => e.needsUpdate = !0) : e.material.needsUpdate = !0);
		});
		for (let c = 0, l = t.length; c < l; c++) {
			let l = t[c], d = l.shadow;
			if (d === void 0) {
				G("WebGLShadowMap:", l, "has no shadow.");
				continue;
			}
			if (d.autoUpdate === !1 && d.needsUpdate === !1) continue;
			i.copy(d.mapSize);
			let m = d.getFrameExtents();
			i.multiply(m), a.copy(d.mapSize), (i.x > u || i.y > u) && (i.x > u && (a.x = Math.floor(u / m.x), i.x = a.x * m.x, d.mapSize.x = a.x), i.y > u && (a.y = Math.floor(u / m.y), i.y = a.y * m.y, d.mapSize.y = a.y));
			let h = e.state.buffers.depth.getReversed();
			if (d.camera._reversedDepth = h, d.map === null || p === !0) {
				if (d.map !== null && (d.map.depthTexture !== null && (d.map.depthTexture.dispose(), d.map.depthTexture = null), d.map.dispose()), this.type === 3) {
					if (l.isPointLight) {
						G("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
						continue;
					}
					d.map = new ms(i.x, i.y, {
						format: sa,
						type: Ji,
						minFilter: Ri,
						magFilter: Ri,
						generateMipmaps: !1
					}), d.map.texture.name = l.name + ".shadowMap", d.map.depthTexture = new wu(i.x, i.y, qi), d.map.depthTexture.name = l.name + ".shadowMapDepth", d.map.depthTexture.format = ra, d.map.depthTexture.compareFunction = null, d.map.depthTexture.minFilter = Fi, d.map.depthTexture.magFilter = Fi;
				} else l.isPointLight ? (d.map = new kp(i.x), d.map.depthTexture = new Tu(i.x, Ki)) : (d.map = new ms(i.x, i.y), d.map.depthTexture = new wu(i.x, i.y, Ki)), d.map.depthTexture.name = l.name + ".shadowMap", d.map.depthTexture.format = ra, this.type === 1 ? (d.map.depthTexture.compareFunction = h ? 518 : 515, d.map.depthTexture.minFilter = Ri, d.map.depthTexture.magFilter = Ri) : (d.map.depthTexture.compareFunction = null, d.map.depthTexture.minFilter = Fi, d.map.depthTexture.magFilter = Fi);
				d.camera.updateProjectionMatrix();
			}
			d.map.isWebGLCubeRenderTarget !== !0 && (d.map.width !== i.x || d.map.height !== i.y) && d.map.setSize(i.x, i.y);
			let g = d.map.isWebGLCubeRenderTarget ? 6 : d.getViewportCount();
			l.isPointLight !== !0 && d.updateMatrices(l, s);
			let _ = d.camera.layers.mask & 0xfffffffe ? d.camera.layers : s.layers;
			for (let t = 0; t < g; t++) {
				let i = d.getCamera(t);
				if (l.isPointLight) {
					let e = d.camera, n = d.matrix, r = l.distance || e.far;
					r !== e.far && (e.far = r, e.updateProjectionMatrix()), ug.setFromMatrixPosition(l.matrixWorld), e.position.copy(ug), dg.copy(e.position), dg.add(sg[t]), e.up.copy(cg[t]), e.lookAt(dg), e.updateMatrixWorld(), n.makeTranslation(-ug.x, -ug.y, -ug.z), lg.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), d._frustum.setFromProjectionMatrix(lg, e.coordinateSystem, e.reversedDepth);
				}
				if (d.map.isWebGLCubeRenderTarget) e.setRenderTarget(d.map, t), e.clear();
				else {
					t === 0 && (e.setRenderTarget(d.map), e.clear());
					let n = d.getViewport(t);
					o.set(a.x * n.x, a.y * n.y, a.x * n.z, a.y * n.w), f.viewport(o);
				}
				r = d.getFrustum(t), b(n, s, i, l, _, this.type);
			}
			d.isPointLightShadow !== !0 && this.type === 3 && v(d, s), d.needsUpdate = !1;
		}
		_ = this.type, g.needsUpdate = !1, e.setRenderTarget(c, l, d);
	};
	function v(n, r) {
		let a = t.update(h);
		f.defines.VSM_SAMPLES !== n.blurSamples && (f.defines.VSM_SAMPLES = n.blurSamples, p.defines.VSM_SAMPLES = n.blurSamples, f.needsUpdate = !0, p.needsUpdate = !0), n.mapPass === null ? n.mapPass = new ms(i.x, i.y, {
			format: sa,
			type: Ji
		}) : (n.mapPass.width !== n.map.width || n.mapPass.height !== n.map.height) && n.mapPass.setSize(n.map.width, n.map.height), f.uniforms.shadow_pass.value = n.map.depthTexture, f.uniforms.resolution.value.set(n.map.width, n.map.height), f.uniforms.radius.value = n.radius, e.setRenderTarget(n.mapPass), e.clear(), e.renderBufferDirect(r, null, a, f, h, null), p.uniforms.shadow_pass.value = n.mapPass.texture, p.uniforms.resolution.value.set(n.map.width, n.map.height), p.uniforms.radius.value = n.radius, e.setRenderTarget(n.map), e.clear(), e.renderBufferDirect(r, null, a, p, h, null);
	}
	function y(t, n, r, i) {
		let a = null, o = r.isPointLight === !0 ? t.customDistanceMaterial : t.customDepthMaterial;
		if (o !== void 0) a = o;
		else if (a = r.isPointLight === !0 ? c : s, e.localClippingEnabled && n.clipShadows === !0 && Array.isArray(n.clippingPlanes) && n.clippingPlanes.length !== 0 || n.displacementMap && n.displacementScale !== 0 || n.alphaMap && n.alphaTest > 0 || n.map && n.alphaTest > 0 || n.alphaToCoverage === !0) {
			let e = a.uuid, t = n.uuid, r = l[e];
			r === void 0 && (r = {}, l[e] = r);
			let i = r[t];
			i === void 0 && (i = a.clone(), r[t] = i, n.addEventListener("dispose", x)), a = i;
		}
		if (a.visible = n.visible, a.wireframe = n.wireframe, i === 3 ? a.side = n.shadowSide === null ? n.side : n.shadowSide : a.side = n.shadowSide === null ? d[n.side] : n.shadowSide, a.alphaMap = n.alphaMap, a.alphaTest = n.alphaToCoverage === !0 ? .5 : n.alphaTest, a.map = n.map, a.clipShadows = n.clipShadows, a.clippingPlanes = n.clippingPlanes, a.clipIntersection = n.clipIntersection, a.displacementMap = n.displacementMap, a.displacementScale = n.displacementScale, a.displacementBias = n.displacementBias, a.wireframeLinewidth = n.wireframeLinewidth, a.linewidth = n.linewidth, r.isPointLight === !0 && a.isMeshDistanceMaterial === !0) {
			let t = e.properties.get(a);
			t.light = r;
		}
		return a;
	}
	function b(n, i, a, o, s, c) {
		if (n.visible === !1) return;
		if (n.layers.test(s) && (n.isMesh || n.isLine || n.isPoints) && (n.castShadow || n.receiveShadow && c === 3) && (!n.frustumCulled || n.intersectsFrustum(r))) {
			n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse, n.matrixWorld);
			let r = t.update(n), s = n.material;
			if (Array.isArray(s)) {
				let t = r.groups;
				for (let l = 0, u = t.length; l < u; l++) {
					let u = t[l], d = s[u.materialIndex];
					if (d && d.visible) {
						let t = y(n, d, o, c);
						n.onBeforeShadow(e, n, i, a, r, t, u), e.renderBufferDirect(a, null, r, t, n, u), n.onAfterShadow(e, n, i, a, r, t, u);
					}
				}
			} else if (s.visible) {
				let t = y(n, s, o, c);
				n.onBeforeShadow(e, n, i, a, r, t, null), e.renderBufferDirect(a, null, r, t, n, null), n.onAfterShadow(e, n, i, a, r, t, null);
			}
		}
		let l = n.children;
		for (let e = 0, t = l.length; e < t; e++) b(l[e], i, a, o, s, c);
	}
	function x(e) {
		e.target.removeEventListener("dispose", x);
		for (let t in l) {
			let n = l[t], r = e.target.uuid;
			r in n && (n[r].dispose(), delete n[r]);
		}
	}
}
function pg(e, t) {
	function n() {
		let t = !1, n = new fs(), r = null, i = new fs(0, 0, 0, 0);
		return {
			setMask: function(n) {
				r !== n && !t && (e.colorMask(n, n, n, n), r = n);
			},
			setLocked: function(e) {
				t = e;
			},
			setClear: function(t, r, a, o, s) {
				s === !0 && (t *= o, r *= o, a *= o), n.set(t, r, a, o), i.equals(n) === !1 && (e.clearColor(t, r, a, o), i.copy(n));
			},
			reset: function() {
				t = !1, r = null, i.set(-1, 0, 0, 0);
			}
		};
	}
	function r() {
		let n = !1, r = !1, i = null, a = null, o = null;
		return {
			setReversed: function(e) {
				if (r !== e) {
					let n = t.get("EXT_clip_control");
					e ? n.clipControlEXT(n.LOWER_LEFT_EXT, n.ZERO_TO_ONE_EXT) : n.clipControlEXT(n.LOWER_LEFT_EXT, n.NEGATIVE_ONE_TO_ONE_EXT), r = e;
					let i = o;
					o = null, this.setClear(i);
				}
			},
			getReversed: function() {
				return r;
			},
			setTest: function(t) {
				t ? le(e.DEPTH_TEST) : ue(e.DEPTH_TEST);
			},
			setMask: function(t) {
				i !== t && !n && (e.depthMask(t), i = t);
			},
			setFunc: function(t) {
				if (r && (t = vo[t]), a !== t) {
					switch (t) {
						case 0:
							e.depthFunc(e.NEVER);
							break;
						case 1:
							e.depthFunc(e.ALWAYS);
							break;
						case 2:
							e.depthFunc(e.LESS);
							break;
						case 3:
							e.depthFunc(e.LEQUAL);
							break;
						case 4:
							e.depthFunc(e.EQUAL);
							break;
						case 5:
							e.depthFunc(e.GEQUAL);
							break;
						case 6:
							e.depthFunc(e.GREATER);
							break;
						case 7:
							e.depthFunc(e.NOTEQUAL);
							break;
						default: e.depthFunc(e.LEQUAL);
					}
					a = t;
				}
			},
			setLocked: function(e) {
				n = e;
			},
			setClear: function(t) {
				o !== t && (o = t, r && (t = 1 - t), e.clearDepth(t));
			},
			reset: function() {
				n = !1, i = null, a = null, o = null, r = !1;
			}
		};
	}
	function i() {
		let t = !1, n = null, r = null, i = null, a = null, o = null, s = null, c = null, l = null;
		return {
			setTest: function(n) {
				t || (n ? le(e.STENCIL_TEST) : ue(e.STENCIL_TEST));
			},
			setMask: function(r) {
				n !== r && !t && (e.stencilMask(r), n = r);
			},
			setFunc: function(t, n, o) {
				(r !== t || i !== n || a !== o) && (e.stencilFunc(t, n, o), r = t, i = n, a = o);
			},
			setOp: function(t, n, r) {
				(o !== t || s !== n || c !== r) && (e.stencilOp(t, n, r), o = t, s = n, c = r);
			},
			setLocked: function(e) {
				t = e;
			},
			setClear: function(t) {
				l !== t && (e.clearStencil(t), l = t);
			},
			reset: function() {
				t = !1, n = null, r = null, i = null, a = null, o = null, s = null, c = null, l = null;
			}
		};
	}
	let a = new n(), o = new r(), s = new i(), c = {}, l = /* @__PURE__ */ new WeakMap(), u = {}, d = {}, f = {}, p = /* @__PURE__ */ new WeakMap(), m = [], h = null, g = !1, _ = null, v = null, y = null, b = null, x = null, S = null, C = null, w = new X(0, 0, 0), T = 0, E = !1, D = null, O = null, k = null, A = null, j = null, M = e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS), N = !1, P = 0, ee = e.getParameter(e.VERSION);
	ee.indexOf("WebGL") === -1 ? ee.indexOf("OpenGL ES") !== -1 && (P = parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]), N = P >= 2) : (P = parseFloat(/^WebGL (\d)/.exec(ee)[1]), N = P >= 1);
	let te = null, ne = {}, re = e.getParameter(e.SCISSOR_BOX), ie = e.getParameter(e.VIEWPORT), ae = new fs().fromArray(re), oe = new fs().fromArray(ie);
	function se(t, n, r, i) {
		let a = /* @__PURE__ */ new Uint8Array(4), o = e.createTexture();
		e.bindTexture(t, o), e.texParameteri(t, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(t, e.TEXTURE_MAG_FILTER, e.NEAREST);
		for (let o = 0; o < r; o++) t === e.TEXTURE_3D || t === e.TEXTURE_2D_ARRAY ? e.texImage3D(n, 0, e.RGBA, 1, 1, i, 0, e.RGBA, e.UNSIGNED_BYTE, a) : e.texImage2D(n + o, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, a);
		return o;
	}
	let ce = {};
	ce[e.TEXTURE_2D] = se(e.TEXTURE_2D, e.TEXTURE_2D, 1), ce[e.TEXTURE_CUBE_MAP] = se(e.TEXTURE_CUBE_MAP, e.TEXTURE_CUBE_MAP_POSITIVE_X, 6), ce[e.TEXTURE_2D_ARRAY] = se(e.TEXTURE_2D_ARRAY, e.TEXTURE_2D_ARRAY, 1, 1), ce[e.TEXTURE_3D] = se(e.TEXTURE_3D, e.TEXTURE_3D, 1, 1), a.setClear(0, 0, 0, 1), o.setClear(1), s.setClear(0), le(e.DEPTH_TEST), o.setFunc(3), he(!1), ge(1), le(e.CULL_FACE), pe(0);
	function le(t) {
		u[t] !== !0 && (e.enable(t), u[t] = !0);
	}
	function ue(t) {
		u[t] !== !1 && (e.disable(t), u[t] = !1);
	}
	function F(t, n) {
		return f[t] !== n && (e.bindFramebuffer(t, n), f[t] = n, t === e.DRAW_FRAMEBUFFER && (f[e.FRAMEBUFFER] = n), t === e.FRAMEBUFFER && (f[e.DRAW_FRAMEBUFFER] = n), !0);
	}
	function I(t, n) {
		let r = m, i = !1;
		if (t) {
			r = p.get(n), r === void 0 && (r = [], p.set(n, r));
			let a = t.textures;
			if (r.length !== a.length || r[0] !== e.COLOR_ATTACHMENT0) {
				for (let t = 0, n = a.length; t < n; t++) r[t] = e.COLOR_ATTACHMENT0 + t;
				r.length = a.length, i = !0;
			}
		} else r[0] !== e.BACK && (r[0] = e.BACK, i = !0);
		i && e.drawBuffers(r);
	}
	function de(t) {
		return h !== t && (e.useProgram(t), h = t, !0);
	}
	let L = {
		100: e.FUNC_ADD,
		101: e.FUNC_SUBTRACT,
		102: e.FUNC_REVERSE_SUBTRACT
	};
	L[103] = e.MIN, L[104] = e.MAX;
	let fe = {
		200: e.ZERO,
		201: e.ONE,
		202: e.SRC_COLOR,
		204: e.SRC_ALPHA,
		210: e.SRC_ALPHA_SATURATE,
		208: e.DST_COLOR,
		206: e.DST_ALPHA,
		203: e.ONE_MINUS_SRC_COLOR,
		205: e.ONE_MINUS_SRC_ALPHA,
		209: e.ONE_MINUS_DST_COLOR,
		207: e.ONE_MINUS_DST_ALPHA,
		211: e.CONSTANT_COLOR,
		212: e.ONE_MINUS_CONSTANT_COLOR,
		213: e.CONSTANT_ALPHA,
		214: e.ONE_MINUS_CONSTANT_ALPHA
	};
	function pe(t, n, r, i, a, o, s, c, l, u) {
		if (t === 0) g === !0 && (ue(e.BLEND), g = !1);
		else if (g === !1 && (le(e.BLEND), g = !0), t !== 5) {
			if (t !== _ || u !== E) {
				if ((v !== 100 || x !== 100) && (e.blendEquation(e.FUNC_ADD), v = 100, x = 100), u) switch (t) {
					case 1:
						e.blendFuncSeparate(e.ONE, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
						break;
					case 2:
						e.blendFunc(e.ONE, e.ONE);
						break;
					case 3:
						e.blendFuncSeparate(e.ZERO, e.ONE_MINUS_SRC_COLOR, e.ZERO, e.ONE);
						break;
					case 4:
						e.blendFuncSeparate(e.DST_COLOR, e.ONE_MINUS_SRC_ALPHA, e.ZERO, e.ONE);
						break;
					default: K("WebGLState: Invalid blending: ", t);
				}
				else switch (t) {
					case 1:
						e.blendFuncSeparate(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
						break;
					case 2:
						e.blendFuncSeparate(e.SRC_ALPHA, e.ONE, e.ONE, e.ONE);
						break;
					case 3:
						K("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
						break;
					case 4:
						K("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
						break;
					default: K("WebGLState: Invalid blending: ", t);
				}
				y = null, b = null, S = null, C = null, w.set(0, 0, 0), T = 0, _ = t, E = u;
			}
		} else a ||= n, o ||= r, s ||= i, (n !== v || a !== x) && (e.blendEquationSeparate(L[n], L[a]), v = n, x = a), (r !== y || i !== b || o !== S || s !== C) && (e.blendFuncSeparate(fe[r], fe[i], fe[o], fe[s]), y = r, b = i, S = o, C = s), (c.equals(w) === !1 || l !== T) && (e.blendColor(c.r, c.g, c.b, l), w.copy(c), T = l), _ = t, E = !1;
	}
	function me(t, n) {
		t.side === 2 ? ue(e.CULL_FACE) : le(e.CULL_FACE);
		let r = t.side === 1;
		n && (r = !r), he(r), t.blending === 1 && t.transparent === !1 ? pe(0) : pe(t.blending, t.blendEquation, t.blendSrc, t.blendDst, t.blendEquationAlpha, t.blendSrcAlpha, t.blendDstAlpha, t.blendColor, t.blendAlpha, t.premultipliedAlpha), o.setFunc(t.depthFunc), o.setTest(t.depthTest), o.setMask(t.depthWrite), a.setMask(t.colorWrite);
		let i = t.stencilWrite;
		s.setTest(i), i && (s.setMask(t.stencilWriteMask), s.setFunc(t.stencilFunc, t.stencilRef, t.stencilFuncMask), s.setOp(t.stencilFail, t.stencilZFail, t.stencilZPass)), ve(t.polygonOffset, t.polygonOffsetFactor, t.polygonOffsetUnits), t.alphaToCoverage === !0 ? le(e.SAMPLE_ALPHA_TO_COVERAGE) : ue(e.SAMPLE_ALPHA_TO_COVERAGE);
	}
	function he(t) {
		D !== t && (t ? e.frontFace(e.CW) : e.frontFace(e.CCW), D = t);
	}
	function ge(t) {
		t === 0 ? ue(e.CULL_FACE) : (le(e.CULL_FACE), t !== O && (t === 1 ? e.cullFace(e.BACK) : t === 2 ? e.cullFace(e.FRONT) : e.cullFace(e.FRONT_AND_BACK))), O = t;
	}
	function _e(t) {
		t !== k && (N && e.lineWidth(t), k = t);
	}
	function ve(t, n, r) {
		t ? (le(e.POLYGON_OFFSET_FILL), (A !== n || j !== r) && (A = n, j = r, o.getReversed() && (n = -n, r = -r), e.polygonOffset(n, r))) : ue(e.POLYGON_OFFSET_FILL);
	}
	function ye(t) {
		t ? le(e.SCISSOR_TEST) : ue(e.SCISSOR_TEST);
	}
	function be(t) {
		t === void 0 && (t = e.TEXTURE0 + M - 1), te !== t && (e.activeTexture(t), te = t);
	}
	function R(t, n, r) {
		r === void 0 && (r = te === null ? e.TEXTURE0 + M - 1 : te);
		let i = ne[r];
		i === void 0 && (i = {
			type: void 0,
			texture: void 0
		}, ne[r] = i), (i.type !== t || i.texture !== n) && (te !== r && (e.activeTexture(r), te = r), e.bindTexture(t, n || ce[t]), i.type = t, i.texture = n);
	}
	function xe() {
		let t = ne[te];
		t !== void 0 && t.type !== void 0 && (e.bindTexture(t.type, null), t.type = void 0, t.texture = void 0);
	}
	function Se() {
		try {
			e.compressedTexImage2D(...arguments);
		} catch (e) {
			K("WebGLState:", e);
		}
	}
	function Ce() {
		try {
			e.compressedTexImage3D(...arguments);
		} catch (e) {
			K("WebGLState:", e);
		}
	}
	function z() {
		try {
			e.texSubImage2D(...arguments);
		} catch (e) {
			K("WebGLState:", e);
		}
	}
	function we() {
		try {
			e.texSubImage3D(...arguments);
		} catch (e) {
			K("WebGLState:", e);
		}
	}
	function B() {
		try {
			e.compressedTexSubImage2D(...arguments);
		} catch (e) {
			K("WebGLState:", e);
		}
	}
	function Te() {
		try {
			e.compressedTexSubImage3D(...arguments);
		} catch (e) {
			K("WebGLState:", e);
		}
	}
	function Ee() {
		try {
			e.texStorage2D(...arguments);
		} catch (e) {
			K("WebGLState:", e);
		}
	}
	function De() {
		try {
			e.texStorage3D(...arguments);
		} catch (e) {
			K("WebGLState:", e);
		}
	}
	function Oe() {
		try {
			e.texImage2D(...arguments);
		} catch (e) {
			K("WebGLState:", e);
		}
	}
	function ke() {
		try {
			e.texImage3D(...arguments);
		} catch (e) {
			K("WebGLState:", e);
		}
	}
	function Ae(t) {
		return d[t] === void 0 ? e.getParameter(t) : d[t];
	}
	function je(t, n) {
		d[t] !== n && (e.pixelStorei(t, n), d[t] = n);
	}
	function Me(t) {
		ae.equals(t) === !1 && (e.scissor(t.x, t.y, t.z, t.w), ae.copy(t));
	}
	function Ne(t) {
		oe.equals(t) === !1 && (e.viewport(t.x, t.y, t.z, t.w), oe.copy(t));
	}
	function Pe(t, n) {
		let r = l.get(n);
		r === void 0 && (r = /* @__PURE__ */ new WeakMap(), l.set(n, r));
		let i = r.get(t);
		i === void 0 && (i = e.getUniformBlockIndex(n, t.name), e.uniformBlockBinding(n, i, i), r.set(t, i));
	}
	function Fe(t, n, r) {
		let i = l.get(n).get(t);
		c[i] !== r && (e.bindBufferBase(e.UNIFORM_BUFFER, i, r), c[i] = r);
	}
	function Ie() {
		e.disable(e.BLEND), e.disable(e.CULL_FACE), e.disable(e.DEPTH_TEST), e.disable(e.POLYGON_OFFSET_FILL), e.disable(e.SCISSOR_TEST), e.disable(e.STENCIL_TEST), e.disable(e.SAMPLE_ALPHA_TO_COVERAGE), e.blendEquation(e.FUNC_ADD), e.blendFunc(e.ONE, e.ZERO), e.blendFuncSeparate(e.ONE, e.ZERO, e.ONE, e.ZERO), e.blendColor(0, 0, 0, 0), e.colorMask(!0, !0, !0, !0), e.clearColor(0, 0, 0, 0), e.depthMask(!0), e.depthFunc(e.LESS), o.setReversed(!1), e.clearDepth(1), e.stencilMask(0xffffffff), e.stencilFunc(e.ALWAYS, 0, 0xffffffff), e.stencilOp(e.KEEP, e.KEEP, e.KEEP), e.clearStencil(0), e.cullFace(e.BACK), e.frontFace(e.CCW), e.polygonOffset(0, 0), e.activeTexture(e.TEXTURE0), e.bindFramebuffer(e.FRAMEBUFFER, null), e.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), e.bindFramebuffer(e.READ_FRAMEBUFFER, null), e.useProgram(null), e.lineWidth(1), e.scissor(0, 0, e.canvas.width, e.canvas.height), e.viewport(0, 0, e.canvas.width, e.canvas.height), e.pixelStorei(e.PACK_ALIGNMENT, 4), e.pixelStorei(e.UNPACK_ALIGNMENT, 4), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.BROWSER_DEFAULT_WEBGL), e.pixelStorei(e.PACK_ROW_LENGTH, 0), e.pixelStorei(e.PACK_SKIP_PIXELS, 0), e.pixelStorei(e.PACK_SKIP_ROWS, 0), e.pixelStorei(e.UNPACK_ROW_LENGTH, 0), e.pixelStorei(e.UNPACK_IMAGE_HEIGHT, 0), e.pixelStorei(e.UNPACK_SKIP_PIXELS, 0), e.pixelStorei(e.UNPACK_SKIP_ROWS, 0), e.pixelStorei(e.UNPACK_SKIP_IMAGES, 0), u = {}, d = {}, te = null, ne = {}, f = {}, c = {}, p = /* @__PURE__ */ new WeakMap(), m = [], h = null, g = !1, _ = null, v = null, y = null, b = null, x = null, S = null, C = null, w = new X(0, 0, 0), T = 0, E = !1, D = null, O = null, k = null, A = null, j = null, ae.set(0, 0, e.canvas.width, e.canvas.height), oe.set(0, 0, e.canvas.width, e.canvas.height), a.reset(), o.reset(), s.reset();
	}
	return {
		buffers: {
			color: a,
			depth: o,
			stencil: s
		},
		enable: le,
		disable: ue,
		bindFramebuffer: F,
		drawBuffers: I,
		useProgram: de,
		setBlending: pe,
		setMaterial: me,
		setFlipSided: he,
		setCullFace: ge,
		setLineWidth: _e,
		setPolygonOffset: ve,
		setScissorTest: ye,
		activeTexture: be,
		bindTexture: R,
		unbindTexture: xe,
		compressedTexImage2D: Se,
		compressedTexImage3D: Ce,
		texImage2D: Oe,
		texImage3D: ke,
		pixelStorei: je,
		getParameter: Ae,
		updateUBOMapping: Pe,
		uniformBlockBinding: Fe,
		texStorage2D: Ee,
		texStorage3D: De,
		texSubImage2D: z,
		texSubImage3D: we,
		compressedTexSubImage2D: B,
		compressedTexSubImage3D: Te,
		scissor: Me,
		viewport: Ne,
		reset: Ie
	};
}
function mg(e, t, n, r, i, a, o) {
	let s = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), l = new q(), u = /* @__PURE__ */ new WeakMap(), d = /* @__PURE__ */ new Set(), f, p = /* @__PURE__ */ new WeakMap(), m = /* @__PURE__ */ new Set(), h = new FinalizationRegistry((e) => m.delete(e)), g = !1;
	try {
		g = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
	} catch {}
	function _(e, t) {
		return g ? new OffscreenCanvas(e, t) : uo("canvas");
	}
	function v(e, t, n) {
		let r = 1, i = ve(e);
		if ((i.width > n || i.height > n) && (r = n / Math.max(i.width, i.height)), r < 1) {
			if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap || typeof VideoFrame < "u" && e instanceof VideoFrame) {
				let n = Math.floor(r * i.width), a = Math.floor(r * i.height);
				f === void 0 && (f = _(n, a));
				let o = t ? _(n, a) : f;
				return o.width = n, o.height = a, o.getContext("2d").drawImage(e, 0, 0, n, a), G("WebGLRenderer: Texture has been resized from (" + i.width + "x" + i.height + ") to (" + n + "x" + a + ")."), o;
			}
			return "data" in e && G("WebGLRenderer: Image in DataTexture is too big (" + i.width + "x" + i.height + ")."), e;
		}
		return e;
	}
	function y(e) {
		return e.generateMipmaps;
	}
	function b(t) {
		e.generateMipmap(t);
	}
	function x(t) {
		return t.isWebGLCubeRenderTarget ? e.TEXTURE_CUBE_MAP : t.isWebGL3DRenderTarget ? e.TEXTURE_3D : t.isWebGLArrayRenderTarget || t.isCompressedArrayTexture ? e.TEXTURE_2D_ARRAY : e.TEXTURE_2D;
	}
	function S(n, r, i, a, o, s = !1) {
		if (n !== null) {
			if (e[n] !== void 0) return e[n];
			G("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + n + "'");
		}
		let c;
		a && (c = t.get("EXT_texture_norm16"), c || G("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
		let l = r;
		if (r === e.RED && (i === e.FLOAT && (l = e.R32F), i === e.HALF_FLOAT && (l = e.R16F), i === e.UNSIGNED_BYTE && (l = e.R8), i === e.UNSIGNED_SHORT && c && (l = c.R16_EXT), i === e.SHORT && c && (l = c.R16_SNORM_EXT)), r === e.RED_INTEGER && (i === e.UNSIGNED_BYTE && (l = e.R8UI), i === e.UNSIGNED_SHORT && (l = e.R16UI), i === e.UNSIGNED_INT && (l = e.R32UI), i === e.BYTE && (l = e.R8I), i === e.SHORT && (l = e.R16I), i === e.INT && (l = e.R32I)), r === e.RG && (i === e.FLOAT && (l = e.RG32F), i === e.HALF_FLOAT && (l = e.RG16F), i === e.UNSIGNED_BYTE && (l = e.RG8), i === e.UNSIGNED_SHORT && c && (l = c.RG16_EXT), i === e.SHORT && c && (l = c.RG16_SNORM_EXT)), r === e.RG_INTEGER && (i === e.UNSIGNED_BYTE && (l = e.RG8UI), i === e.UNSIGNED_SHORT && (l = e.RG16UI), i === e.UNSIGNED_INT && (l = e.RG32UI), i === e.BYTE && (l = e.RG8I), i === e.SHORT && (l = e.RG16I), i === e.INT && (l = e.RG32I)), r === e.RGB_INTEGER && (i === e.UNSIGNED_BYTE && (l = e.RGB8UI), i === e.UNSIGNED_SHORT && (l = e.RGB16UI), i === e.UNSIGNED_INT && (l = e.RGB32UI), i === e.BYTE && (l = e.RGB8I), i === e.SHORT && (l = e.RGB16I), i === e.INT && (l = e.RGB32I)), r === e.RGBA_INTEGER && (i === e.UNSIGNED_BYTE && (l = e.RGBA8UI), i === e.UNSIGNED_SHORT && (l = e.RGBA16UI), i === e.UNSIGNED_INT && (l = e.RGBA32UI), i === e.BYTE && (l = e.RGBA8I), i === e.SHORT && (l = e.RGBA16I), i === e.INT && (l = e.RGBA32I)), r === e.RGB && (i === e.UNSIGNED_SHORT && c && (l = c.RGB16_EXT), i === e.SHORT && c && (l = c.RGB16_SNORM_EXT), i === e.UNSIGNED_INT_5_9_9_9_REV && (l = e.RGB9_E5), i === e.UNSIGNED_INT_10F_11F_11F_REV && (l = e.R11F_G11F_B10F)), r === e.RGBA) {
			let t = s ? ro : ts.getTransfer(o);
			i === e.FLOAT && (l = e.RGBA32F), i === e.HALF_FLOAT && (l = e.RGBA16F), i === e.UNSIGNED_BYTE && (l = t === "srgb" ? e.SRGB8_ALPHA8 : e.RGBA8), i === e.UNSIGNED_SHORT && c && (l = c.RGBA16_EXT), i === e.SHORT && c && (l = c.RGBA16_SNORM_EXT), i === e.UNSIGNED_SHORT_4_4_4_4 && (l = e.RGBA4), i === e.UNSIGNED_SHORT_5_5_5_1 && (l = e.RGB5_A1);
		}
		return (l === e.R16F || l === e.R32F || l === e.RG16F || l === e.RG32F || l === e.RGBA16F || l === e.RGBA32F) && t.get("EXT_color_buffer_float"), l;
	}
	function C(t, n) {
		let r;
		return t ? n === null || n === 1014 || n === 1020 ? r = e.DEPTH24_STENCIL8 : n === 1015 ? r = e.DEPTH32F_STENCIL8 : n === 1012 && (r = e.DEPTH24_STENCIL8, G("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : n === null || n === 1014 || n === 1020 ? r = e.DEPTH_COMPONENT24 : n === 1015 ? r = e.DEPTH_COMPONENT32F : n === 1012 && (r = e.DEPTH_COMPONENT16), r;
	}
	function w(e, t) {
		return y(e) === !0 || e.isFramebufferTexture && e.minFilter !== 1003 && e.minFilter !== 1006 ? Math.log2(Math.max(t.width, t.height)) + 1 : e.mipmaps.length > 0 ? e.mipmaps.length : e.isCompressedTexture && Array.isArray(e.image) ? t.mipmaps.length : 1;
	}
	function T(e) {
		let t = new WeakRef(e);
		r.get(e).__ref = t, m.add(t), h.register(e, t, t);
	}
	function E(e) {
		let t = r.get(e).__ref;
		t !== void 0 && (m.delete(t), h.unregister(t));
	}
	function D(e) {
		k(e.target);
	}
	function O(e) {
		A(e.target);
	}
	function k(e) {
		e.removeEventListener("dispose", D), E(e), j(e), e.isVideoTexture && u.delete(e), e.isHTMLTexture && d.delete(e);
	}
	function A(e) {
		e.removeEventListener("dispose", O), E(e), N(e);
	}
	function j(e) {
		let t = r.get(e);
		if (t.__webglInit === void 0) return;
		let n = e.source, i = p.get(n);
		if (i) {
			let r = i[t.__cacheKey];
			r.usedTimes--, r.usedTimes === 0 && M(e), Object.keys(i).length === 0 && p.delete(n);
		}
		r.remove(e);
	}
	function M(t) {
		let n = r.get(t);
		e.deleteTexture(n.__webglTexture);
		let i = t.source, a = p.get(i);
		delete a[n.__cacheKey], o.memory.textures--;
	}
	function N(t) {
		let n = r.get(t);
		n.__depthDisposeCallback && n.__depthDisposeCallback();
		let i = t.depthTexture;
		if (i && i.renderTarget === t && k(i), t.isWebGLCubeRenderTarget) for (let t = 0; t < 6; t++) {
			if (Array.isArray(n.__webglFramebuffer[t])) for (let r = 0; r < n.__webglFramebuffer[t].length; r++) e.deleteFramebuffer(n.__webglFramebuffer[t][r]);
			else e.deleteFramebuffer(n.__webglFramebuffer[t]);
			n.__webglDepthbuffer && e.deleteRenderbuffer(n.__webglDepthbuffer[t]);
		}
		else {
			if (Array.isArray(n.__webglFramebuffer)) for (let t = 0; t < n.__webglFramebuffer.length; t++) e.deleteFramebuffer(n.__webglFramebuffer[t]);
			else e.deleteFramebuffer(n.__webglFramebuffer);
			if (n.__webglDepthbuffer && e.deleteRenderbuffer(n.__webglDepthbuffer), n.__webglMultisampledFramebuffer && e.deleteFramebuffer(n.__webglMultisampledFramebuffer), n.__webglColorRenderbuffer) for (let t = 0; t < n.__webglColorRenderbuffer.length; t++) n.__webglColorRenderbuffer[t] && e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);
			n.__webglDepthRenderbuffer && e.deleteRenderbuffer(n.__webglDepthRenderbuffer);
		}
		let a = t.textures;
		for (let t = 0, n = a.length; t < n; t++) {
			let n = r.get(a[t]);
			n.__webglTexture && (e.deleteTexture(n.__webglTexture), o.memory.textures--), r.remove(a[t]);
		}
		r.remove(t);
	}
	let P = 0;
	function ee(e) {
		let t = [];
		return t.push(e.wrapS), t.push(e.wrapT), t.push(e.wrapR || 0), t.push(e.magFilter), t.push(e.minFilter), t.push(e.anisotropy), t.push(e.internalFormat), t.push(e.format), t.push(e.type), t.push(e.generateMipmaps), t.push(e.mipmapsAutoUpdate), t.push(e.premultiplyAlpha), t.push(e.flipY), t.push(e.unpackAlignment), t.push(e.colorSpace), t.join();
	}
	function te(t, i) {
		let a = r.get(t);
		if (t.isVideoTexture && ge(t), t.isRenderTargetTexture === !1 && t.isExternalTexture !== !0 && t.version > 0 && a.__version !== t.version) {
			let e = t.image;
			if (e === null) G("WebGLRenderer: Texture marked for update but no image data found.");
			else if (e.complete === !1) G("WebGLRenderer: Texture marked for update but image is incomplete");
			else {
				ue(a, t, i);
				return;
			}
		} else t.isExternalTexture && (a.__webglTexture = t.sourceTexture ? t.sourceTexture : null);
		n.bindTexture(e.TEXTURE_2D, a.__webglTexture, e.TEXTURE0 + i);
	}
	function ne(t, i) {
		let a = r.get(t);
		t.version > 0 && a.__version !== t.version ? F(a, t, i) : n.bindTexture(e.TEXTURE_CUBE_MAP, a.__webglTexture, e.TEXTURE0 + i);
	}
	let re = {
		[Mi]: e.REPEAT,
		[Ni]: e.CLAMP_TO_EDGE,
		[Pi]: e.MIRRORED_REPEAT
	}, ie = {
		[Fi]: e.NEAREST,
		[Ii]: e.NEAREST_MIPMAP_NEAREST,
		[Li]: e.NEAREST_MIPMAP_LINEAR,
		[Ri]: e.LINEAR,
		[zi]: e.LINEAR_MIPMAP_NEAREST,
		[Bi]: e.LINEAR_MIPMAP_LINEAR
	}, ae = {
		512: e.NEVER,
		519: e.ALWAYS,
		513: e.LESS,
		515: e.LEQUAL,
		514: e.EQUAL,
		518: e.GEQUAL,
		516: e.GREATER,
		517: e.NOTEQUAL
	};
	function oe(n, a) {
		if (a.type === 1015 && t.has("OES_texture_float_linear") === !1 && (a.magFilter === 1006 || a.magFilter === 1007 || a.magFilter === 1005 || a.magFilter === 1008 || a.minFilter === 1006 || a.minFilter === 1007 || a.minFilter === 1005 || a.minFilter === 1008) && G("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), e.texParameteri(n, e.TEXTURE_WRAP_S, re[a.wrapS]), e.texParameteri(n, e.TEXTURE_WRAP_T, re[a.wrapT]), (n === e.TEXTURE_3D || n === e.TEXTURE_2D_ARRAY) && e.texParameteri(n, e.TEXTURE_WRAP_R, re[a.wrapR]), e.texParameteri(n, e.TEXTURE_MAG_FILTER, ie[a.magFilter]), e.texParameteri(n, e.TEXTURE_MIN_FILTER, ie[a.minFilter]), a.compareFunction && (e.texParameteri(n, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(n, e.TEXTURE_COMPARE_FUNC, ae[a.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
			if (a.magFilter === 1003 || a.minFilter !== 1005 && a.minFilter !== 1008 || a.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
			if (a.anisotropy > 1 || r.get(a).__currentAnisotropy) {
				let o = t.get("EXT_texture_filter_anisotropic");
				e.texParameterf(n, o.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(a.anisotropy, i.getMaxAnisotropy())), r.get(a).__currentAnisotropy = a.anisotropy;
			}
		}
	}
	function se(t, n) {
		let r = !1;
		t.__webglInit === void 0 && (t.__webglInit = !0, n.addEventListener("dispose", D), T(n));
		let i = n.source, a = p.get(i);
		a === void 0 && (a = {}, p.set(i, a));
		let s = ee(n);
		if (s !== t.__cacheKey) {
			a[s] === void 0 && (a[s] = {
				texture: e.createTexture(),
				usedTimes: 0
			}, o.memory.textures++, r = !0), a[s].usedTimes++;
			let i = a[t.__cacheKey];
			i !== void 0 && (a[t.__cacheKey].usedTimes--, i.usedTimes === 0 && M(n)), t.__cacheKey = s, t.__webglTexture = a[s].texture;
		}
		return r;
	}
	function ce(e, t, n) {
		return Math.floor(Math.floor(e / n) / t);
	}
	function le(t, r, i, a) {
		let o = t.updateRanges;
		if (o.length === 0) n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, r.width, r.height, i, a, r.data);
		else {
			o.sort((e, t) => e.start - t.start);
			let s = 0;
			for (let e = 1; e < o.length; e++) {
				let t = o[s], n = o[e], i = t.start + t.count, a = ce(n.start, r.width, 4), c = ce(t.start, r.width, 4);
				n.start <= i + 1 && a === c && ce(n.start + n.count - 1, r.width, 4) === a ? t.count = Math.max(t.count, n.start + n.count - t.start) : (++s, o[s] = n);
			}
			o.length = s + 1;
			let c = n.getParameter(e.UNPACK_ROW_LENGTH), l = n.getParameter(e.UNPACK_SKIP_PIXELS), u = n.getParameter(e.UNPACK_SKIP_ROWS);
			n.pixelStorei(e.UNPACK_ROW_LENGTH, r.width);
			for (let t = 0, s = o.length; t < s; t++) {
				let s = o[t], c = Math.floor(s.start / 4), l = Math.ceil(s.count / 4), u = c % r.width, d = Math.floor(c / r.width), f = l;
				n.pixelStorei(e.UNPACK_SKIP_PIXELS, u), n.pixelStorei(e.UNPACK_SKIP_ROWS, d), n.texSubImage2D(e.TEXTURE_2D, 0, u, d, f, 1, i, a, r.data);
			}
			t.clearUpdateRanges(), n.pixelStorei(e.UNPACK_ROW_LENGTH, c), n.pixelStorei(e.UNPACK_SKIP_PIXELS, l), n.pixelStorei(e.UNPACK_SKIP_ROWS, u);
		}
	}
	function ue(t, o, s) {
		let c = e.TEXTURE_2D;
		(o.isDataArrayTexture || o.isCompressedArrayTexture) && (c = e.TEXTURE_2D_ARRAY), o.isData3DTexture && (c = e.TEXTURE_3D);
		let l = se(t, o), u = o.source;
		n.bindTexture(c, t.__webglTexture, e.TEXTURE0 + s);
		let f = r.get(u);
		if (u.version !== f.__version || l === !0) {
			if (n.activeTexture(e.TEXTURE0 + s), !(typeof ImageBitmap < "u" && o.image instanceof ImageBitmap)) {
				let t = ts.getPrimaries(ts.workingColorSpace), r = o.colorSpace === "" ? null : ts.getPrimaries(o.colorSpace), i = o.colorSpace === "" || t === r ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
				n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, i);
			}
			n.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment);
			let t = v(o.image, !1, i.maxTextureSize);
			t = _e(o, t);
			let r = a.convert(o.format, o.colorSpace), p = a.convert(o.type), m = S(o.internalFormat, r, p, o.normalized, o.colorSpace, o.isVideoTexture);
			oe(c, o);
			let h, g = o.mipmaps, _ = o.isVideoTexture !== !0, x = f.__version === void 0 || l === !0, T = u.dataReady, E = w(o, t);
			if (o.isDepthTexture) m = C(o.format === ia, o.type), x && (_ ? n.texStorage2D(e.TEXTURE_2D, 1, m, t.width, t.height) : n.texImage2D(e.TEXTURE_2D, 0, m, t.width, t.height, 0, r, p, null));
			else if (o.isDataTexture) {
				if (g.length > 0) {
					_ && x && n.texStorage2D(e.TEXTURE_2D, E, m, g[0].width, g[0].height);
					for (let t = 0, i = g.length; t < i; t++) h = g[t], _ ? T && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, h.width, h.height, r, p, h.data) : n.texImage2D(e.TEXTURE_2D, t, m, h.width, h.height, 0, r, p, h.data);
					o.generateMipmaps = !1;
				} else _ ? (x && n.texStorage2D(e.TEXTURE_2D, E, m, t.width, t.height), T && le(o, t, r, p)) : n.texImage2D(e.TEXTURE_2D, 0, m, t.width, t.height, 0, r, p, t.data);
			} else if (o.isCompressedTexture) {
				if (o.isCompressedArrayTexture) {
					_ && x && n.texStorage3D(e.TEXTURE_2D_ARRAY, E, m, g[0].width, g[0].height, t.depth);
					for (let i = 0, a = g.length; i < a; i++) if (h = g[i], o.format !== 1023) {
						if (r !== null) {
							if (_) {
								if (T) {
									if (o.layerUpdates.size > 0) {
										let t = hp(h.width, h.height, o.format, o.type);
										for (let a of o.layerUpdates) {
											let o = h.data.subarray(a * t / h.data.BYTES_PER_ELEMENT, (a + 1) * t / h.data.BYTES_PER_ELEMENT);
											n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, i, 0, 0, a, h.width, h.height, 1, r, o);
										}
									} else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, i, 0, 0, 0, h.width, h.height, t.depth, r, h.data);
								}
							} else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY, i, m, h.width, h.height, t.depth, 0, h.data, 0, 0);
						} else G("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
					} else _ ? T && n.texSubImage3D(e.TEXTURE_2D_ARRAY, i, 0, 0, 0, h.width, h.height, t.depth, r, p, h.data) : n.texImage3D(e.TEXTURE_2D_ARRAY, i, m, h.width, h.height, t.depth, 0, r, p, h.data);
					o.layerUpdates.size > 0 && o.clearLayerUpdates();
				} else {
					_ && x && n.texStorage2D(e.TEXTURE_2D, E, m, g[0].width, g[0].height);
					for (let t = 0, i = g.length; t < i; t++) h = g[t], o.format === 1023 ? _ ? T && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, h.width, h.height, r, p, h.data) : n.texImage2D(e.TEXTURE_2D, t, m, h.width, h.height, 0, r, p, h.data) : r === null ? G("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : _ ? T && n.compressedTexSubImage2D(e.TEXTURE_2D, t, 0, 0, h.width, h.height, r, h.data) : n.compressedTexImage2D(e.TEXTURE_2D, t, m, h.width, h.height, 0, h.data);
				}
			} else if (o.isDataArrayTexture) {
				if (_) {
					if (x && n.texStorage3D(e.TEXTURE_2D_ARRAY, E, m, t.width, t.height, t.depth), T) {
						if (o.layerUpdates.size > 0) {
							let i = hp(t.width, t.height, o.format, o.type);
							for (let a of o.layerUpdates) {
								let o = t.data.subarray(a * i / t.data.BYTES_PER_ELEMENT, (a + 1) * i / t.data.BYTES_PER_ELEMENT);
								n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, a, t.width, t.height, 1, r, p, o);
							}
							o.clearLayerUpdates();
						} else n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, 0, t.width, t.height, t.depth, r, p, t.data);
					}
				} else n.texImage3D(e.TEXTURE_2D_ARRAY, 0, m, t.width, t.height, t.depth, 0, r, p, t.data);
			} else if (o.isData3DTexture) _ ? (x && n.texStorage3D(e.TEXTURE_3D, E, m, t.width, t.height, t.depth), T && n.texSubImage3D(e.TEXTURE_3D, 0, 0, 0, 0, t.width, t.height, t.depth, r, p, t.data)) : n.texImage3D(e.TEXTURE_3D, 0, m, t.width, t.height, t.depth, 0, r, p, t.data);
			else if (o.isFramebufferTexture) {
				if (x) {
					if (_) n.texStorage2D(e.TEXTURE_2D, E, m, t.width, t.height);
					else {
						let i = t.width, a = t.height;
						for (let t = 0; t < E; t++) n.texImage2D(e.TEXTURE_2D, t, m, i, a, 0, r, p, null), i >>= 1, a >>= 1;
					}
				}
			} else if (o.isHTMLTexture) {
				if ("texElementImage2D" in e) {
					let n = e.canvas;
					if (n.hasAttribute("layoutsubtree") || n.setAttribute("layoutsubtree", "true"), t.parentNode !== n) {
						n.appendChild(t), d.add(o), n.onpaint = (e) => {
							let t = e.changedElements;
							for (let e of d) t.includes(e.image) && (e.needsUpdate = !0);
						}, n.requestPaint();
						return;
					}
					if (e.texElementImage2D.length === 3) e.texElementImage2D(e.TEXTURE_2D, e.RGBA8, t);
					else {
						let n = e.RGBA, r = e.RGBA, i = e.UNSIGNED_BYTE;
						e.texElementImage2D(e.TEXTURE_2D, 0, n, r, i, t);
					}
					e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
				}
			} else if (g.length > 0) {
				if (_ && x) {
					let t = ve(g[0]);
					n.texStorage2D(e.TEXTURE_2D, E, m, t.width, t.height);
				}
				for (let t = 0, i = g.length; t < i; t++) h = g[t], _ ? T && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, r, p, h) : n.texImage2D(e.TEXTURE_2D, t, m, r, p, h);
				o.generateMipmaps = !1;
			} else if (_) {
				if (x) {
					let r = ve(t);
					n.texStorage2D(e.TEXTURE_2D, E, m, r.width, r.height);
				}
				T && n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, r, p, t);
			} else n.texImage2D(e.TEXTURE_2D, 0, m, r, p, t);
			y(o) && o.mipmapsAutoUpdate === !0 && b(c), f.__version = u.version, o.onUpdate && o.onUpdate(o);
		}
		t.__version = o.version;
	}
	function F(t, o, s) {
		if (o.image.length !== 6) return;
		let c = se(t, o), l = o.source;
		n.bindTexture(e.TEXTURE_CUBE_MAP, t.__webglTexture, e.TEXTURE0 + s);
		let u = r.get(l);
		if (l.version !== u.__version || c === !0) {
			n.activeTexture(e.TEXTURE0 + s);
			let t = ts.getPrimaries(ts.workingColorSpace), r = o.colorSpace === "" ? null : ts.getPrimaries(o.colorSpace), d = o.colorSpace === "" || t === r ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
			n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), n.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment), n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, d);
			let f = o.isCompressedTexture || o.image[0].isCompressedTexture, p = o.image[0] && o.image[0].isDataTexture, m = [];
			for (let e = 0; e < 6; e++) !f && !p ? m[e] = v(o.image[e], !0, i.maxCubemapSize) : m[e] = p ? o.image[e].image : o.image[e], m[e] = _e(o, m[e]);
			let h = m[0], g = a.convert(o.format, o.colorSpace), _ = a.convert(o.type), x = S(o.internalFormat, g, _, o.normalized, o.colorSpace), T = o.isVideoTexture !== !0, E = u.__version === void 0 || c === !0, D = l.dataReady, O = w(o, h);
			oe(e.TEXTURE_CUBE_MAP, o);
			let k;
			if (o.isDepthTexture) {
				if (x = C(o.format === ia, o.type), E) {
					if (T) n.texStorage2D(e.TEXTURE_CUBE_MAP, 1, x, h.width, h.height);
					else for (let t = 0; t < 6; t++) n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, x, h.width, h.height, 0, g, _, null);
				}
			} else if (f) {
				T && E && n.texStorage2D(e.TEXTURE_CUBE_MAP, O, x, h.width, h.height);
				for (let t = 0; t < 6; t++) {
					k = m[t].mipmaps;
					for (let r = 0; r < k.length; r++) {
						let i = k[r];
						o.format === 1023 ? T ? D && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, 0, 0, i.width, i.height, g, _, i.data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, x, i.width, i.height, 0, g, _, i.data) : g === null ? G("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : T ? D && n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, 0, 0, i.width, i.height, g, i.data) : n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, x, i.width, i.height, 0, i.data);
					}
				}
			} else {
				if (k = o.mipmaps, T && E) {
					k.length > 0 && O++;
					let t = ve(m[0]);
					n.texStorage2D(e.TEXTURE_CUBE_MAP, O, x, t.width, t.height);
				}
				for (let t = 0; t < 6; t++) if (p) {
					T ? D && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, 0, 0, m[t].width, m[t].height, g, _, m[t].data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, x, m[t].width, m[t].height, 0, g, _, m[t].data);
					for (let r = 0; r < k.length; r++) {
						let i = k[r].image[t].image;
						T ? D && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, 0, 0, i.width, i.height, g, _, i.data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, x, i.width, i.height, 0, g, _, i.data);
					}
				} else {
					T ? D && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, 0, 0, g, _, m[t]) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, x, g, _, m[t]);
					for (let r = 0; r < k.length; r++) {
						let i = k[r];
						T ? D && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, 0, 0, g, _, i.image[t]) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, x, g, _, i.image[t]);
					}
				}
			}
			y(o) && o.mipmapsAutoUpdate === !0 && b(e.TEXTURE_CUBE_MAP), u.__version = l.version, o.onUpdate && o.onUpdate(o);
		}
		t.__version = o.version;
	}
	function I(t, i, o, c, l, u) {
		let d = a.convert(o.format, o.colorSpace), f = a.convert(o.type), p = S(o.internalFormat, d, f, o.normalized, o.colorSpace), m = r.get(i), h = r.get(o);
		if (h.__renderTarget = i, !m.__hasExternalTextures) {
			let t = Math.max(1, i.width >> u), r = Math.max(1, i.height >> u);
			l === e.TEXTURE_3D || l === e.TEXTURE_2D_ARRAY ? n.texImage3D(l, u, p, t, r, i.depth, 0, d, f, null) : n.texImage2D(l, u, p, t, r, 0, d, f, null);
		}
		n.bindFramebuffer(e.FRAMEBUFFER, t), he(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, c, l, h.__webglTexture, 0, me(i)) : (l === e.TEXTURE_2D || l >= e.TEXTURE_CUBE_MAP_POSITIVE_X && l <= e.TEXTURE_CUBE_MAP_NEGATIVE_Z) && e.framebufferTexture2D(e.FRAMEBUFFER, c, l, h.__webglTexture, u), n.bindFramebuffer(e.FRAMEBUFFER, null);
	}
	function de(t, n, r) {
		if (e.bindRenderbuffer(e.RENDERBUFFER, t), n.depthBuffer) {
			let i = n.depthTexture, a = i && i.isDepthTexture ? i.type : null, o = C(n.stencilBuffer, a), c = n.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
			he(n) ? s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, me(n), o, n.width, n.height) : r ? e.renderbufferStorageMultisample(e.RENDERBUFFER, me(n), o, n.width, n.height) : e.renderbufferStorage(e.RENDERBUFFER, o, n.width, n.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, c, e.RENDERBUFFER, t);
		} else {
			let t = n.textures;
			for (let i = 0; i < t.length; i++) {
				let o = t[i], c = a.convert(o.format, o.colorSpace), l = a.convert(o.type), u = S(o.internalFormat, c, l, o.normalized, o.colorSpace);
				he(n) ? s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, me(n), u, n.width, n.height) : r ? e.renderbufferStorageMultisample(e.RENDERBUFFER, me(n), u, n.width, n.height) : e.renderbufferStorage(e.RENDERBUFFER, u, n.width, n.height);
			}
		}
		e.bindRenderbuffer(e.RENDERBUFFER, null);
	}
	function L(t, i, a) {
		let o = i.isWebGLCubeRenderTarget === !0;
		if (n.bindFramebuffer(e.FRAMEBUFFER, t), !(i.depthTexture && i.depthTexture.isDepthTexture)) throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
		let c = r.get(i.depthTexture);
		c.__renderTarget = i;
		let l = o ? i.depthTexture.image[0] : i.depthTexture.image;
		c.__webglTexture && l.width === i.width && l.height === i.height || (l.width = i.width, l.height = i.height, i.depthTexture.needsUpdate = !0), o ? ne(i.depthTexture, 0) : te(i.depthTexture, 0);
		let u = c.__webglTexture, d = me(i), f = o ? e.TEXTURE_CUBE_MAP_POSITIVE_X + a : e.TEXTURE_2D, p = i.depthTexture.format === 1027 ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
		if (i.depthTexture.format === 1026) he(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, p, f, u, 0, d) : e.framebufferTexture2D(e.FRAMEBUFFER, p, f, u, 0);
		else if (i.depthTexture.format === 1027) he(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, p, f, u, 0, d) : e.framebufferTexture2D(e.FRAMEBUFFER, p, f, u, 0);
		else throw Error("THREE.WebGLTextures: Unknown depthTexture format.");
	}
	function fe(t) {
		let i = r.get(t), a = t.isWebGLCubeRenderTarget === !0;
		if (i.__boundDepthTexture !== t.depthTexture) {
			let e = t.depthTexture;
			if (i.__depthDisposeCallback && i.__depthDisposeCallback(), e) {
				let t = () => {
					delete i.__boundDepthTexture, delete i.__depthDisposeCallback, e.removeEventListener("dispose", t);
				};
				e.addEventListener("dispose", t), i.__depthDisposeCallback = t;
			}
			i.__boundDepthTexture = e;
		}
		if (t.depthTexture && !i.__autoAllocateDepthBuffer) {
			if (a) for (let e = 0; e < 6; e++) L(i.__webglFramebuffer[e], t, e);
			else t.texture.mipmaps.length > 0 ? L(i.__webglFramebuffer[0], t, 0) : L(i.__webglFramebuffer, t, 0);
		} else if (a) {
			i.__webglDepthbuffer = [];
			for (let r = 0; r < 6; r++) if (n.bindFramebuffer(e.FRAMEBUFFER, i.__webglFramebuffer[r]), i.__webglDepthbuffer[r] === void 0) i.__webglDepthbuffer[r] = e.createRenderbuffer(), de(i.__webglDepthbuffer[r], t, !1);
			else {
				let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, a = i.__webglDepthbuffer[r];
				e.bindRenderbuffer(e.RENDERBUFFER, a), e.framebufferRenderbuffer(e.FRAMEBUFFER, n, e.RENDERBUFFER, a);
			}
		} else if (t.texture.mipmaps.length > 0 ? n.bindFramebuffer(e.FRAMEBUFFER, i.__webglFramebuffer[0]) : n.bindFramebuffer(e.FRAMEBUFFER, i.__webglFramebuffer), i.__webglDepthbuffer === void 0) i.__webglDepthbuffer = e.createRenderbuffer(), de(i.__webglDepthbuffer, t, !1);
		else {
			let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, r = i.__webglDepthbuffer;
			e.bindRenderbuffer(e.RENDERBUFFER, r), e.framebufferRenderbuffer(e.FRAMEBUFFER, n, e.RENDERBUFFER, r);
		}
		n.bindFramebuffer(e.FRAMEBUFFER, null);
	}
	let pe = [];
	function me(e) {
		return Math.min(i.maxSamples, e.samples);
	}
	function he(e) {
		let n = r.get(e);
		return e.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && n.__useRenderToTexture !== !1;
	}
	function ge(e) {
		let t = o.render.frame;
		u.get(e) !== t && (u.set(e, t), e.update());
	}
	function _e(e, t) {
		let n = e.colorSpace, r = e.format, i = e.type;
		return e.isCompressedTexture === !0 || e.isVideoTexture === !0 || n !== "srgb-linear" && n !== "" && (ts.getTransfer(n) === "srgb" ? (r !== 1023 || i !== 1009) && G("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : K("WebGLTextures: Unsupported texture color space:", n)), t;
	}
	function ve(e) {
		return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement ? (l.width = e.naturalWidth || e.width, l.height = e.naturalHeight || e.height) : typeof VideoFrame < "u" && e instanceof VideoFrame ? (l.width = e.displayWidth, l.height = e.displayHeight) : (l.width = e.width, l.height = e.height), l;
	}
	this.allocateTextureUnit = function() {
		let e = P;
		return e >= i.maxTextures && G("WebGLTextures: Trying to use " + (e + 1) + " texture units while this GPU supports only " + i.maxTextures), P += 1, e;
	}, this.resetTextureUnits = function() {
		P = 0;
	}, this.getTextureUnits = function() {
		return P;
	}, this.setTextureUnits = function(e) {
		P = e;
	}, this.setTexture2D = te, this.setTexture2DArray = function(t, i) {
		let a = r.get(t);
		t.isRenderTargetTexture === !1 && t.version > 0 && a.__version !== t.version ? ue(a, t, i) : (t.isExternalTexture && (a.__webglTexture = t.sourceTexture ? t.sourceTexture : null), n.bindTexture(e.TEXTURE_2D_ARRAY, a.__webglTexture, e.TEXTURE0 + i));
	}, this.setTexture3D = function(t, i) {
		let a = r.get(t);
		t.isRenderTargetTexture === !1 && t.version > 0 && a.__version !== t.version ? ue(a, t, i) : n.bindTexture(e.TEXTURE_3D, a.__webglTexture, e.TEXTURE0 + i);
	}, this.setTextureCube = ne, this.rebindTextures = function(t, n, i) {
		let a = r.get(t);
		n !== void 0 && I(a.__webglFramebuffer, t, t.texture, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, 0), i !== void 0 && fe(t);
	}, this.setupRenderTarget = function(t) {
		let i = t.texture, s = r.get(t), c = r.get(i);
		t.addEventListener("dispose", O), T(t);
		let l = t.textures, u = t.isWebGLCubeRenderTarget === !0, d = l.length > 1;
		if (d || (c.__webglTexture === void 0 && (c.__webglTexture = e.createTexture()), c.__version = i.version, o.memory.textures++), u) {
			s.__webglFramebuffer = [];
			for (let t = 0; t < 6; t++) if (i.mipmaps.length > 0) {
				s.__webglFramebuffer[t] = [];
				for (let n = 0; n < i.mipmaps.length; n++) s.__webglFramebuffer[t][n] = e.createFramebuffer();
			} else s.__webglFramebuffer[t] = e.createFramebuffer();
		} else {
			if (i.mipmaps.length > 0) {
				s.__webglFramebuffer = [];
				for (let t = 0; t < i.mipmaps.length; t++) s.__webglFramebuffer[t] = e.createFramebuffer();
			} else s.__webglFramebuffer = e.createFramebuffer();
			if (d) for (let t = 0, n = l.length; t < n; t++) {
				let n = r.get(l[t]);
				n.__webglTexture === void 0 && (n.__webglTexture = e.createTexture(), o.memory.textures++);
			}
			if (t.samples > 0 && he(t) === !1) {
				s.__webglMultisampledFramebuffer = e.createFramebuffer(), s.__webglColorRenderbuffer = [], n.bindFramebuffer(e.FRAMEBUFFER, s.__webglMultisampledFramebuffer);
				for (let n = 0; n < l.length; n++) {
					let r = l[n];
					s.__webglColorRenderbuffer[n] = e.createRenderbuffer(), e.bindRenderbuffer(e.RENDERBUFFER, s.__webglColorRenderbuffer[n]);
					let i = a.convert(r.format, r.colorSpace), o = a.convert(r.type), c = S(r.internalFormat, i, o, r.normalized, r.colorSpace, t.isXRRenderTarget === !0), u = me(t);
					e.renderbufferStorageMultisample(e.RENDERBUFFER, u, c, t.width, t.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + n, e.RENDERBUFFER, s.__webglColorRenderbuffer[n]);
				}
				e.bindRenderbuffer(e.RENDERBUFFER, null), t.depthBuffer && (s.__webglDepthRenderbuffer = e.createRenderbuffer(), de(s.__webglDepthRenderbuffer, t, !0)), n.bindFramebuffer(e.FRAMEBUFFER, null);
			}
		}
		if (u) {
			n.bindTexture(e.TEXTURE_CUBE_MAP, c.__webglTexture), oe(e.TEXTURE_CUBE_MAP, i);
			for (let n = 0; n < 6; n++) if (i.mipmaps.length > 0) for (let r = 0; r < i.mipmaps.length; r++) I(s.__webglFramebuffer[n][r], t, i, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + n, r);
			else I(s.__webglFramebuffer[n], t, i, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + n, 0);
			y(i) ? b(e.TEXTURE_CUBE_MAP) : i.mipmaps.length > 0 && e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MAX_LEVEL, i.mipmaps.length - 1), n.unbindTexture();
		} else if (d) {
			for (let i = 0, a = l.length; i < a; i++) {
				let a = l[i], o = r.get(a), c = e.TEXTURE_2D;
				(t.isWebGL3DRenderTarget || t.isWebGLArrayRenderTarget) && (c = t.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), n.bindTexture(c, o.__webglTexture), oe(c, a), I(s.__webglFramebuffer, t, a, e.COLOR_ATTACHMENT0 + i, c, 0), y(a) && b(c);
			}
			n.unbindTexture();
		} else {
			let r = e.TEXTURE_2D;
			if ((t.isWebGL3DRenderTarget || t.isWebGLArrayRenderTarget) && (r = t.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), n.bindTexture(r, c.__webglTexture), oe(r, i), i.mipmaps.length > 0) for (let n = 0; n < i.mipmaps.length; n++) I(s.__webglFramebuffer[n], t, i, e.COLOR_ATTACHMENT0, r, n);
			else I(s.__webglFramebuffer, t, i, e.COLOR_ATTACHMENT0, r, 0);
			y(i) ? b(r) : i.mipmaps.length > 0 && e.texParameteri(r, e.TEXTURE_MAX_LEVEL, i.mipmaps.length - 1), n.unbindTexture();
		}
		t.depthBuffer && fe(t);
	}, this.updateRenderTargetMipmap = function(e) {
		let t = e.textures;
		for (let i = 0, a = t.length; i < a; i++) {
			let a = t[i];
			if (y(a) && a.mipmapsAutoUpdate === !0) {
				let t = x(e), i = r.get(a).__webglTexture;
				n.bindTexture(t, i), b(t), n.unbindTexture();
			}
		}
	}, this.updateMultisampleRenderTarget = function(t) {
		if (t.samples > 0) {
			if (he(t) === !1) {
				let i = t.textures, a = t.width, o = t.height, s = e.COLOR_BUFFER_BIT, l = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, u = r.get(t), d = i.length > 1;
				if (d) for (let t = 0; t < i.length; t++) n.bindFramebuffer(e.FRAMEBUFFER, u.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.RENDERBUFFER, null), n.bindFramebuffer(e.FRAMEBUFFER, u.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.TEXTURE_2D, null, 0);
				n.bindFramebuffer(e.READ_FRAMEBUFFER, u.__webglMultisampledFramebuffer), t.texture.mipmaps.length > 0 ? n.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglFramebuffer[0]) : n.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglFramebuffer);
				for (let n = 0; n < i.length; n++) {
					if (t.resolveDepthBuffer && (t.depthBuffer && (s |= e.DEPTH_BUFFER_BIT), t.stencilBuffer && t.resolveStencilBuffer && (s |= e.STENCIL_BUFFER_BIT)), d) {
						e.framebufferRenderbuffer(e.READ_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.RENDERBUFFER, u.__webglColorRenderbuffer[n]);
						let t = r.get(i[n]).__webglTexture;
						e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, t, 0);
					}
					e.blitFramebuffer(0, 0, a, o, 0, 0, a, o, s, e.NEAREST), c === !0 && (pe.length = 0, pe.push(e.COLOR_ATTACHMENT0 + n), t.depthBuffer && t.storeMultisampledDepthBuffer === !1 && pe.push(l), e.invalidateFramebuffer(e.READ_FRAMEBUFFER, pe));
				}
				if (n.bindFramebuffer(e.READ_FRAMEBUFFER, null), n.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), d) for (let t = 0; t < i.length; t++) {
					n.bindFramebuffer(e.FRAMEBUFFER, u.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.RENDERBUFFER, u.__webglColorRenderbuffer[t]);
					let a = r.get(i[t]).__webglTexture;
					n.bindFramebuffer(e.FRAMEBUFFER, u.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.TEXTURE_2D, a, 0);
				}
				n.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglMultisampledFramebuffer);
			} else if (t.depthBuffer && t.storeMultisampledDepthBuffer === !1 && c) {
				let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
				e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, [n]);
			}
		}
	}, this.setupDepthRenderbuffer = fe, this.setupFrameBufferTexture = I, this.useMultisampledRTT = he, this.dispose = function() {
		for (let e of m) {
			let t = e.deref();
			t !== void 0 && (t.isRenderTarget === !0 ? A(t) : k(t));
		}
		m.clear(), d.clear();
	};
}
function hg(e, t) {
	function n(n, r = "") {
		let i, a = ts.getTransfer(r);
		if (n === 1009) return e.UNSIGNED_BYTE;
		if (n === 1017) return e.UNSIGNED_SHORT_4_4_4_4;
		if (n === 1018) return e.UNSIGNED_SHORT_5_5_5_1;
		if (n === 35902) return e.UNSIGNED_INT_5_9_9_9_REV;
		if (n === 35899) return e.UNSIGNED_INT_10F_11F_11F_REV;
		if (n === 1010) return e.BYTE;
		if (n === 1011) return e.SHORT;
		if (n === 1012) return e.UNSIGNED_SHORT;
		if (n === 1013) return e.INT;
		if (n === 1014) return e.UNSIGNED_INT;
		if (n === 1015) return e.FLOAT;
		if (n === 1016) return e.HALF_FLOAT;
		if (n === 1021) return e.ALPHA;
		if (n === 1022) return e.RGB;
		if (n === 1023) return e.RGBA;
		if (n === 1026) return e.DEPTH_COMPONENT;
		if (n === 1027) return e.DEPTH_STENCIL;
		if (n === 1028) return e.RED;
		if (n === 1029) return e.RED_INTEGER;
		if (n === 1030) return e.RG;
		if (n === 1031) return e.RG_INTEGER;
		if (n === 1033) return e.RGBA_INTEGER;
		if (n === 33776 || n === 33777 || n === 33778 || n === 33779) {
			if (a === "srgb") {
				if (i = t.get("WEBGL_compressed_texture_s3tc_srgb"), i !== null) {
					if (n === 33776) return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;
					if (n === 33777) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
					if (n === 33778) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
					if (n === 33779) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
				} else return null;
			} else if (i = t.get("WEBGL_compressed_texture_s3tc"), i !== null) {
				if (n === 33776) return i.COMPRESSED_RGB_S3TC_DXT1_EXT;
				if (n === 33777) return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;
				if (n === 33778) return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;
				if (n === 33779) return i.COMPRESSED_RGBA_S3TC_DXT5_EXT;
			} else return null;
		}
		if (n === 35840 || n === 35841 || n === 35842 || n === 35843) {
			if (i = t.get("WEBGL_compressed_texture_pvrtc"), i !== null) {
				if (n === 35840) return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
				if (n === 35841) return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
				if (n === 35842) return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
				if (n === 35843) return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
			} else return null;
		}
		if (n === 36196 || n === 37492 || n === 37496 || n === 37488 || n === 37489 || n === 37490 || n === 37491) {
			if (i = t.get("WEBGL_compressed_texture_etc"), i !== null) {
				if (n === 36196 || n === 37492) return a === "srgb" ? i.COMPRESSED_SRGB8_ETC2 : i.COMPRESSED_RGB8_ETC2;
				if (n === 37496) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : i.COMPRESSED_RGBA8_ETC2_EAC;
				if (n === 37488) return i.COMPRESSED_R11_EAC;
				if (n === 37489) return i.COMPRESSED_SIGNED_R11_EAC;
				if (n === 37490) return i.COMPRESSED_RG11_EAC;
				if (n === 37491) return i.COMPRESSED_SIGNED_RG11_EAC;
			} else return null;
		}
		if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821) {
			if (i = t.get("WEBGL_compressed_texture_astc"), i !== null) {
				if (n === 37808) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : i.COMPRESSED_RGBA_ASTC_4x4_KHR;
				if (n === 37809) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : i.COMPRESSED_RGBA_ASTC_5x4_KHR;
				if (n === 37810) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : i.COMPRESSED_RGBA_ASTC_5x5_KHR;
				if (n === 37811) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : i.COMPRESSED_RGBA_ASTC_6x5_KHR;
				if (n === 37812) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : i.COMPRESSED_RGBA_ASTC_6x6_KHR;
				if (n === 37813) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : i.COMPRESSED_RGBA_ASTC_8x5_KHR;
				if (n === 37814) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : i.COMPRESSED_RGBA_ASTC_8x6_KHR;
				if (n === 37815) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : i.COMPRESSED_RGBA_ASTC_8x8_KHR;
				if (n === 37816) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : i.COMPRESSED_RGBA_ASTC_10x5_KHR;
				if (n === 37817) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : i.COMPRESSED_RGBA_ASTC_10x6_KHR;
				if (n === 37818) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : i.COMPRESSED_RGBA_ASTC_10x8_KHR;
				if (n === 37819) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : i.COMPRESSED_RGBA_ASTC_10x10_KHR;
				if (n === 37820) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : i.COMPRESSED_RGBA_ASTC_12x10_KHR;
				if (n === 37821) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : i.COMPRESSED_RGBA_ASTC_12x12_KHR;
			} else return null;
		}
		if (n === 36492 || n === 36494 || n === 36495) {
			if (i = t.get("EXT_texture_compression_bptc"), i !== null) {
				if (n === 36492) return a === "srgb" ? i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : i.COMPRESSED_RGBA_BPTC_UNORM_EXT;
				if (n === 36494) return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
				if (n === 36495) return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
			} else return null;
		}
		if (n === 36283 || n === 36284 || n === 36285 || n === 36286) {
			if (i = t.get("EXT_texture_compression_rgtc"), i !== null) {
				if (n === 36283) return i.COMPRESSED_RED_RGTC1_EXT;
				if (n === 36284) return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;
				if (n === 36285) return i.COMPRESSED_RED_GREEN_RGTC2_EXT;
				if (n === 36286) return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
			} else return null;
		}
		return n === 1020 ? e.UNSIGNED_INT_24_8 : e[n] === void 0 ? null : e[n];
	}
	return { convert: n };
}
var gg = "\nvoid main() {\n\n	gl_Position = vec4( position, 1.0 );\n\n}", _g = "\nuniform sampler2DArray depthColor;\nuniform float depthWidth;\nuniform float depthHeight;\n\nvoid main() {\n\n	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );\n\n	if ( coord.x >= 1.0 ) {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;\n\n	} else {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;\n\n	}\n\n}", vg = class {
	constructor() {
		this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
	}
	init(e, t) {
		if (this.texture === null) {
			let n = new Eu(e.texture);
			(e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
		}
	}
	getMesh(e) {
		if (this.texture !== null && this.mesh === null) {
			let t = e.cameras[0].viewport, n = new of({
				vertexShader: gg,
				fragmentShader: _g,
				uniforms: {
					depthColor: { value: this.texture },
					depthWidth: { value: t.z },
					depthHeight: { value: t.w }
				}
			});
			this.mesh = new Ll(new Yd(20, 20), n);
		}
		return this.mesh;
	}
	reset() {
		this.texture = null, this.mesh = null;
	}
	getDepthTexture() {
		return this.texture;
	}
}, yg = class extends yo {
	constructor(e, t) {
		super();
		let n = this, r = null, i = 1, a = null, o = "local-floor", s = 1, c = null, l = null, u = null, d = null, f = null, p = null, m = typeof XRWebGLBinding < "u", h = new vg(), g = {}, _ = t.getContextAttributes(), v = null, y = null, b = [], x = [], S = new q(), C = null, w = null, T = new Gf();
		T.viewport = new fs();
		let E = new Gf();
		E.viewport = new fs();
		let D = [T, E], O = new np(), k = null, A = null;
		this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(e) {
			let t = b[e];
			return t === void 0 && (t = new qs(), b[e] = t), t.getTargetRaySpace();
		}, this.getControllerGrip = function(e) {
			let t = b[e];
			return t === void 0 && (t = new qs(), b[e] = t), t.getGripSpace();
		}, this.getHand = function(e) {
			let t = b[e];
			return t === void 0 && (t = new qs(), b[e] = t), t.getHandSpace();
		};
		function j(e) {
			let t = x.indexOf(e.inputSource);
			if (t === -1) return;
			let n = b[t];
			n !== void 0 && (n.update(e.inputSource, e.frame, c || a), n.dispatchEvent({
				type: e.type,
				data: e.inputSource
			}));
		}
		function M() {
			r.removeEventListener("select", j), r.removeEventListener("selectstart", j), r.removeEventListener("selectend", j), r.removeEventListener("squeeze", j), r.removeEventListener("squeezestart", j), r.removeEventListener("squeezeend", j), r.removeEventListener("end", M), r.removeEventListener("inputsourceschange", N);
			for (let e = 0; e < b.length; e++) {
				let t = x[e];
				t !== null && (x[e] = null, b[e].disconnect(t));
			}
			k = null, A = null, h.reset();
			for (let e in g) delete g[e];
			if (e.setRenderTarget(v), f = null, d = null, u = null, r = null, y = null, re.stop(), n.isPresenting = !1, e.setPixelRatio(C), e.setSize(S.width, S.height, !1), w !== null) {
				let e = w.camera;
				e.fov = w.fov, e.zoom = w.zoom, e.updateProjectionMatrix(), w = null;
			}
			n.dispatchEvent({ type: "sessionend" });
		}
		this.setFramebufferScaleFactor = function(e) {
			i = e, n.isPresenting === !0 && G("WebXRManager: Cannot change framebuffer scale while presenting.");
		}, this.setReferenceSpaceType = function(e) {
			o = e, n.isPresenting === !0 && G("WebXRManager: Cannot change reference space type while presenting.");
		}, this.getReferenceSpace = function() {
			return c || a;
		}, this.setReferenceSpace = function(e) {
			c = e;
		}, this.getBaseLayer = function() {
			return d === null ? f : d;
		}, this.getBinding = function() {
			return u === null && m && (u = new XRWebGLBinding(r, t)), u;
		}, this.getFrame = function() {
			return p;
		}, this.getSession = function() {
			return r;
		}, this.setSession = async function(l) {
			if (r = l, r !== null) {
				if (v = e.getRenderTarget(), r.addEventListener("select", j), r.addEventListener("selectstart", j), r.addEventListener("selectend", j), r.addEventListener("squeeze", j), r.addEventListener("squeezestart", j), r.addEventListener("squeezeend", j), r.addEventListener("end", M), r.addEventListener("inputsourceschange", N), _.xrCompatible !== !0 && await t.makeXRCompatible(), C = e.getPixelRatio(), e.getSize(S), m && "createProjectionLayer" in XRWebGLBinding.prototype) {
					let n = null, a = null, o = null;
					_.depth && (o = _.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, n = _.stencil ? ia : ra, a = _.stencil ? Zi : Ki);
					let s = {
						colorFormat: t.RGBA8,
						depthFormat: o,
						scaleFactor: i
					};
					u = this.getBinding(), d = u.createProjectionLayer(s), r.updateRenderState({ layers: [d] }), e.setPixelRatio(1), e.setSize(d.textureWidth, d.textureHeight, !1), y = new ms(d.textureWidth, d.textureHeight, {
						format: na,
						type: Vi,
						depthTexture: new wu(d.textureWidth, d.textureHeight, a, void 0, void 0, void 0, void 0, void 0, void 0, n),
						stencilBuffer: _.stencil,
						colorSpace: e.outputColorSpace,
						samples: _.antialias ? 4 : 0,
						resolveDepthBuffer: d.ignoreDepthValues === !1,
						resolveStencilBuffer: d.ignoreDepthValues === !1,
						storeMultisampledDepthBuffer: d.ignoreDepthValues === !1,
						storeMultisampledStencilBuffer: d.ignoreDepthValues === !1
					});
				} else {
					let n = {
						antialias: _.antialias,
						alpha: !0,
						depth: _.depth,
						stencil: _.stencil,
						framebufferScaleFactor: i
					};
					f = new XRWebGLLayer(r, t, n), r.updateRenderState({ baseLayer: f }), e.setPixelRatio(1), e.setSize(f.framebufferWidth, f.framebufferHeight, !1), y = new ms(f.framebufferWidth, f.framebufferHeight, {
						format: na,
						type: Vi,
						colorSpace: e.outputColorSpace,
						stencilBuffer: _.stencil,
						resolveDepthBuffer: f.ignoreDepthValues === !1,
						resolveStencilBuffer: f.ignoreDepthValues === !1,
						storeMultisampledDepthBuffer: f.ignoreDepthValues === !1,
						storeMultisampledStencilBuffer: f.ignoreDepthValues === !1
					});
				}
				y.isXRRenderTarget = !0, this.setFoveation(s), c = null, a = await r.requestReferenceSpace(o), re.setContext(r), re.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
			}
		}, this.getEnvironmentBlendMode = function() {
			if (r !== null) return r.environmentBlendMode;
		}, this.getDepthTexture = function() {
			return h.getDepthTexture();
		};
		function N(e) {
			for (let t = 0; t < e.removed.length; t++) {
				let n = e.removed[t], r = x.indexOf(n);
				r >= 0 && (x[r] = null, b[r].disconnect(n));
			}
			for (let t = 0; t < e.added.length; t++) {
				let n = e.added[t], r = x.indexOf(n);
				if (r === -1) {
					for (let e = 0; e < b.length; e++) if (e >= x.length) {
						x.push(n), r = e;
						break;
					} else if (x[e] === null) {
						x[e] = n, r = e;
						break;
					}
					if (r === -1) break;
				}
				let i = b[r];
				i && i.connect(n);
			}
		}
		function P(e, t) {
			t === null ? e.matrixWorld.copy(e.matrix) : e.matrixWorld.multiplyMatrices(t.matrixWorld, e.matrix), e.matrixWorldInverse.copy(e.matrixWorld).invert();
		}
		this.updateCamera = function(e) {
			if (r === null) return;
			let t = e.near, n = e.far;
			h.texture !== null && (h.depthNear > 0 && (t = h.depthNear), h.depthFar > 0 && (n = h.depthFar)), O.near = E.near = T.near = t, O.far = E.far = T.far = n, (k !== O.near || A !== O.far) && (r.updateRenderState({
				depthNear: O.near,
				depthFar: O.far
			}), k = O.near, A = O.far), O.layers.mask = e.layers.mask | 6, T.layers.mask = O.layers.mask & -5, E.layers.mask = O.layers.mask & -3;
			let i = e.parent, a = O.cameras;
			P(O, i);
			for (let e = 0; e < a.length; e++) P(a[e], i);
			O.projectionMatrix.copy(T.projectionMatrix), O.projectionMatrixInverse.copy(T.projectionMatrixInverse), w === null && e.isPerspectiveCamera && (w = {
				camera: e,
				fov: e.fov,
				zoom: e.zoom
			}), ee(e, O, i);
		};
		function ee(e, t, n) {
			n === null ? e.matrix.copy(t.matrixWorld) : (e.matrix.copy(n.matrixWorld), e.matrix.invert(), e.matrix.multiply(t.matrixWorld)), e.matrix.decompose(e.position, e.quaternion, e.scale), e.updateMatrixWorld(!0), e.projectionMatrix.copy(t.projectionMatrix), e.projectionMatrixInverse.copy(t.projectionMatrixInverse), e.isPerspectiveCamera && (e.fov = Co * 2 * Math.atan(1 / e.projectionMatrix.elements[5]), e.zoom = 1);
		}
		this.getCamera = function() {
			return O;
		}, this.getFoveation = function() {
			if (d !== null || f !== null) return s;
		}, this.setFoveation = function(e) {
			s = e, d !== null && (d.fixedFoveation = e), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = e);
		}, this.hasDepthSensing = function() {
			return h.texture !== null;
		}, this.getDepthSensingMesh = function() {
			return h.getMesh(O);
		}, this.getCameraTexture = function(e) {
			return g[e];
		};
		let te = null;
		function ne(t, i) {
			if (l = i.getViewerPose(c || a), p = i, l !== null) {
				let t = l.views;
				f !== null && (e.setRenderTargetFramebuffer(y, f.framebuffer), e.setRenderTarget(y));
				let i = !1;
				t.length !== O.cameras.length && (O.cameras.length = 0, i = !0);
				for (let n = 0; n < t.length; n++) {
					let r = t[n], a = null;
					if (f !== null) a = f.getViewport(r);
					else {
						let t = u.getViewSubImage(d, r);
						a = t.viewport, n === 0 && (e.setRenderTargetTextures(y, t.colorTexture, t.depthStencilTexture), e.setRenderTarget(y));
					}
					let o = D[n];
					o === void 0 && (o = new Gf(), o.layers.enable(n), o.viewport = new fs(), D[n] = o), o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.projectionMatrix.fromArray(r.projectionMatrix), o.projectionMatrixInverse.copy(o.projectionMatrix).invert(), o.viewport.set(a.x, a.y, a.width, a.height), n === 0 && (O.matrix.copy(o.matrix), O.matrix.decompose(O.position, O.quaternion, O.scale)), i === !0 && O.cameras.push(o);
				}
				let a = r.enabledFeatures;
				if (a && a.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && m) {
					u = n.getBinding();
					let e = u.getDepthInformation(t[0]);
					e && e.isValid && e.texture && h.init(e, r.renderState);
				}
				if (a && a.includes("camera-access") && m) {
					e.state.unbindTexture(), u = n.getBinding();
					for (let e = 0; e < t.length; e++) {
						let n = t[e].camera;
						if (n) {
							let e = g[n];
							e || (e = new Eu(), g[n] = e);
							let t = u.getCameraImage(n);
							e.sourceTexture = t;
						}
					}
				}
			}
			for (let e = 0; e < b.length; e++) {
				let t = x[e], n = b[e];
				t !== null && n !== void 0 && n.update(t, i, c || a);
			}
			te && te(t, i), i.detectedPlanes && n.dispatchEvent({
				type: "planesdetected",
				data: i
			}), p = null;
		}
		let re = new _p();
		re.setAnimationLoop(ne), this.setAnimationLoop = function(e) {
			te = e;
		}, this.dispose = function() {};
	}
}, bg = /*@__PURE__*/ new _s(), xg = /*@__PURE__*/ new Y();
xg.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Sg(e, t) {
	function n(e, t) {
		e.matrixAutoUpdate === !0 && e.updateMatrix(), t.value.copy(e.matrix);
	}
	function r(t, n) {
		n.color.getRGB(t.fogColor.value, tf(e)), n.isFog ? (t.fogNear.value = n.near, t.fogFar.value = n.far) : n.isFogExp2 && (t.fogDensity.value = n.density);
	}
	function i(e, t, n, r, i) {
		t.isNodeMaterial ? t.uniformsNeedUpdate = !1 : t.isMeshBasicMaterial ? a(e, t) : t.isMeshLambertMaterial ? (a(e, t), t.envMap && (e.envMapIntensity.value = t.envMapIntensity)) : t.isMeshToonMaterial ? (a(e, t), d(e, t)) : t.isMeshPhongMaterial ? (a(e, t), u(e, t), t.envMap && (e.envMapIntensity.value = t.envMapIntensity)) : t.isMeshStandardMaterial ? (a(e, t), f(e, t), t.isMeshPhysicalMaterial && p(e, t, i)) : t.isMeshMatcapMaterial ? (a(e, t), m(e, t)) : t.isMeshDepthMaterial ? a(e, t) : t.isMeshDistanceMaterial ? (a(e, t), h(e, t)) : t.isMeshNormalMaterial ? a(e, t) : t.isLineBasicMaterial ? (o(e, t), t.isLineDashedMaterial && s(e, t)) : t.isPointsMaterial ? c(e, t, n, r) : t.isSpriteMaterial ? l(e, t) : t.isShadowMaterial ? (e.color.value.copy(t.color), e.opacity.value = t.opacity) : t.isShaderMaterial && (t.uniformsNeedUpdate = !1);
	}
	function a(e, r) {
		e.opacity.value = r.opacity, r.color && e.diffuse.value.copy(r.color), r.emissive && e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity), r.map && (e.map.value = r.map, n(r.map, e.mapTransform)), r.alphaMap && (e.alphaMap.value = r.alphaMap, n(r.alphaMap, e.alphaMapTransform)), r.bumpMap && (e.bumpMap.value = r.bumpMap, n(r.bumpMap, e.bumpMapTransform), e.bumpScale.value = r.bumpScale, r.side === 1 && (e.bumpScale.value *= -1)), r.normalMap && (e.normalMap.value = r.normalMap, n(r.normalMap, e.normalMapTransform), e.normalScale.value.copy(r.normalScale), r.side === 1 && e.normalScale.value.negate()), r.displacementMap && (e.displacementMap.value = r.displacementMap, n(r.displacementMap, e.displacementMapTransform), e.displacementScale.value = r.displacementScale, e.displacementBias.value = r.displacementBias), r.emissiveMap && (e.emissiveMap.value = r.emissiveMap, n(r.emissiveMap, e.emissiveMapTransform)), r.specularMap && (e.specularMap.value = r.specularMap, n(r.specularMap, e.specularMapTransform)), r.alphaTest > 0 && (e.alphaTest.value = r.alphaTest);
		let i = t.get(r), a = i.envMap, o = i.envMapRotation;
		a && (e.envMap.value = a, e.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(o)).transpose(), a.isCubeTexture && a.isRenderTargetTexture === !1 && e.envMapRotation.value.premultiply(xg), e.reflectivity.value = r.reflectivity, e.ior.value = r.ior, e.refractionRatio.value = r.refractionRatio), r.lightMap && (e.lightMap.value = r.lightMap, e.lightMapIntensity.value = r.lightMapIntensity, n(r.lightMap, e.lightMapTransform)), r.aoMap && (e.aoMap.value = r.aoMap, e.aoMapIntensity.value = r.aoMapIntensity, n(r.aoMap, e.aoMapTransform));
	}
	function o(e, t) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, t.map && (e.map.value = t.map, n(t.map, e.mapTransform));
	}
	function s(e, t) {
		e.dashSize.value = t.dashSize, e.totalSize.value = t.dashSize + t.gapSize, e.scale.value = t.scale;
	}
	function c(e, t, r, i) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, e.size.value = t.size * r, e.scale.value = i * .5, t.map && (e.map.value = t.map, n(t.map, e.uvTransform)), t.alphaMap && (e.alphaMap.value = t.alphaMap, n(t.alphaMap, e.alphaMapTransform)), t.alphaTest > 0 && (e.alphaTest.value = t.alphaTest);
	}
	function l(e, t) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, e.rotation.value = t.rotation, t.map && (e.map.value = t.map, n(t.map, e.mapTransform)), t.alphaMap && (e.alphaMap.value = t.alphaMap, n(t.alphaMap, e.alphaMapTransform)), t.alphaTest > 0 && (e.alphaTest.value = t.alphaTest);
	}
	function u(e, t) {
		e.specular.value.copy(t.specular), e.shininess.value = Math.max(t.shininess, 1e-4);
	}
	function d(e, t) {
		t.gradientMap && (e.gradientMap.value = t.gradientMap);
	}
	function f(e, t) {
		e.metalness.value = t.metalness, t.metalnessMap && (e.metalnessMap.value = t.metalnessMap, n(t.metalnessMap, e.metalnessMapTransform)), e.roughness.value = t.roughness, t.roughnessMap && (e.roughnessMap.value = t.roughnessMap, n(t.roughnessMap, e.roughnessMapTransform)), t.envMap && (e.envMapIntensity.value = t.envMapIntensity);
	}
	function p(e, t, r) {
		e.ior.value = t.ior, t.diffuseRoughness > 0 && (e.diffuseRoughness.value = t.diffuseRoughness, t.diffuseRoughnessMap && (e.diffuseRoughnessMap.value = t.diffuseRoughnessMap, n(t.diffuseRoughnessMap, e.diffuseRoughnessMapTransform))), t.sheen > 0 && (e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen), e.sheenRoughness.value = t.sheenRoughness, t.sheenColorMap && (e.sheenColorMap.value = t.sheenColorMap, n(t.sheenColorMap, e.sheenColorMapTransform)), t.sheenRoughnessMap && (e.sheenRoughnessMap.value = t.sheenRoughnessMap, n(t.sheenRoughnessMap, e.sheenRoughnessMapTransform))), t.clearcoat > 0 && (e.clearcoat.value = t.clearcoat, e.clearcoatRoughness.value = t.clearcoatRoughness, t.clearcoatMap && (e.clearcoatMap.value = t.clearcoatMap, n(t.clearcoatMap, e.clearcoatMapTransform)), t.clearcoatRoughnessMap && (e.clearcoatRoughnessMap.value = t.clearcoatRoughnessMap, n(t.clearcoatRoughnessMap, e.clearcoatRoughnessMapTransform)), t.clearcoatNormalMap && (e.clearcoatNormalMap.value = t.clearcoatNormalMap, n(t.clearcoatNormalMap, e.clearcoatNormalMapTransform), e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale), t.side === 1 && e.clearcoatNormalScale.value.negate())), t.dispersion > 0 && (e.dispersion.value = t.dispersion), t.retroreflectivity > 0 && (e.retroreflectivity.value = t.retroreflectivity), t.iridescence > 0 && (e.iridescence.value = t.iridescence, e.iridescenceIOR.value = t.iridescenceIOR, e.iridescenceThicknessMinimum.value = t.iridescenceThicknessMinimum, e.iridescenceThicknessMaximum.value = t.iridescenceThicknessMaximum, t.iridescenceMap && (e.iridescenceMap.value = t.iridescenceMap, n(t.iridescenceMap, e.iridescenceMapTransform)), t.iridescenceThicknessMap && (e.iridescenceThicknessMap.value = t.iridescenceThicknessMap, n(t.iridescenceThicknessMap, e.iridescenceThicknessMapTransform))), t.transmission > 0 && (e.transmission.value = t.transmission, e.transmissionSamplerMap.value = r.texture, e.transmissionSamplerSize.value.set(r.width, r.height), t.transmissionMap && (e.transmissionMap.value = t.transmissionMap, n(t.transmissionMap, e.transmissionMapTransform)), e.thickness.value = t.thickness, t.thicknessMap && (e.thicknessMap.value = t.thicknessMap, n(t.thicknessMap, e.thicknessMapTransform)), e.attenuationDistance.value = t.attenuationDistance, e.attenuationColor.value.copy(t.attenuationColor)), t.anisotropy > 0 && (e.anisotropyVector.value.set(t.anisotropy * Math.cos(t.anisotropyRotation), t.anisotropy * Math.sin(t.anisotropyRotation)), t.anisotropyMap && (e.anisotropyMap.value = t.anisotropyMap, n(t.anisotropyMap, e.anisotropyMapTransform))), e.specularIntensity.value = t.specularIntensity, e.specularColor.value.copy(t.specularColor), t.specularColorMap && (e.specularColorMap.value = t.specularColorMap, n(t.specularColorMap, e.specularColorMapTransform)), t.specularIntensityMap && (e.specularIntensityMap.value = t.specularIntensityMap, n(t.specularIntensityMap, e.specularIntensityMapTransform));
	}
	function m(e, t) {
		t.matcap && (e.matcap.value = t.matcap);
	}
	function h(e, n) {
		let r = t.get(n).light;
		e.referencePosition.value.setFromMatrixPosition(r.matrixWorld), e.nearDistance.value = r.shadow.camera.near, e.farDistance.value = r.shadow.camera.far;
	}
	return {
		refreshFogUniforms: r,
		refreshMaterialUniforms: i
	};
}
function Cg(e, t, n, r) {
	let i = {}, a = {};
	function o(e, t) {
		let n = t.program;
		r.uniformBlockBinding(e, n, i[e.id]);
	}
	function s(e, n) {
		let o = i[e.id];
		o === void 0 && (m(e), o = c(e), i[e.id] = o, e.addEventListener("dispose", g));
		let s = n.program;
		r.updateUBOMapping(e, s);
		let u = t.render.frame;
		a[e.id] !== u && (l(e), a[e.id] = u);
	}
	function c(t) {
		let n = e.createBuffer(), r = t.__size, i = t.usage;
		return e.bindBuffer(e.UNIFORM_BUFFER, n), e.bufferData(e.UNIFORM_BUFFER, r, i), e.bindBuffer(e.UNIFORM_BUFFER, null), n;
	}
	function l(t) {
		let n = i[t.id], r = t.uniforms, a = t.__cache;
		e.bindBuffer(e.UNIFORM_BUFFER, n);
		for (let e = 0, t = r.length; e < t; e++) {
			let t = r[e];
			if (Array.isArray(t)) for (let n = 0, r = t.length; n < r; n++) u(t[n], e, n, a);
			else u(t, e, 0, a);
		}
		e.bindBuffer(e.UNIFORM_BUFFER, null);
	}
	function u(t, n, r, i) {
		if (f(t, n, r, i) === !0) {
			let n = t.__offset, r = t.value;
			if (Array.isArray(r)) {
				let e = 0;
				for (let n = 0; n < r.length; n++) {
					let i = r[n], a = h(i, !0);
					d(i, t.__data, e), e += a.storage / Float32Array.BYTES_PER_ELEMENT;
				}
			} else d(r, t.__data, 0);
			e.bufferSubData(e.UNIFORM_BUFFER, n, t.__data);
		}
	}
	function d(e, t, n) {
		typeof e == "number" || typeof e == "boolean" ? t[n] = e : e.isMatrix3 ? (t[n] = e.elements[0], t[n + 1] = e.elements[1], t[n + 2] = e.elements[2], t[n + 3] = 0, t[n + 4] = e.elements[3], t[n + 5] = e.elements[4], t[n + 6] = e.elements[5], t[n + 7] = 0, t[n + 8] = e.elements[6], t[n + 9] = e.elements[7], t[n + 10] = e.elements[8], t[n + 11] = 0) : ArrayBuffer.isView(e) ? t.set(e.subarray(0, t.length - n), n) : e.toArray(t, n);
	}
	function f(e, t, n, r) {
		let i = e.value, a = t + "_" + n;
		if (Array.isArray(i)) {
			r[a] === void 0 && (r[a] = []);
			let e = r[a], t = !1;
			for (let n = 0; n < i.length; n++) p(i[n], e, n) === !0 && (t = !0);
			return t;
		}
		return p(i, r, a);
	}
	function p(e, t, n) {
		if (t[n] === void 0) return t[n] = typeof e == "number" || typeof e == "boolean" ? e : ArrayBuffer.isView(e) ? e.slice() : e.clone(), !0;
		{
			let r = t[n];
			if (typeof e == "number" || typeof e == "boolean") {
				if (r !== e) return t[n] = e, !0;
			} else if (ArrayBuffer.isView(e)) return !0;
			else if (r.equals(e) === !1) return r.copy(e), !0;
		}
		return !1;
	}
	function m(e) {
		let t = e.uniforms, n = 0;
		for (let e = 0, r = t.length; e < r; e++) {
			let r = Array.isArray(t[e]) ? t[e] : [t[e]];
			for (let i = 0, a = r.length; i < a; i++) {
				let a = r[i], o = Array.isArray(a.value) ? a.value : [a.value], s = Array.isArray(t[e]) || Array.isArray(a.value), c = n;
				for (let e = 0, t = o.length; e < t; e++) {
					let t = h(o[e], s), r = n % 16, i = r % t.boundary, a = r + i;
					n += i, a !== 0 && 16 - a < t.storage && (n += 16 - a), e === 0 && (c = n), n += t.storage;
				}
				a.__data = new (a.type === "int" ? Int32Array : a.type === "uint" ? Uint32Array : Float32Array)((n - c) / Float32Array.BYTES_PER_ELEMENT), a.__offset = c;
			}
		}
		let r = n % 16;
		return r > 0 && (n += 16 - r), e.__size = n, e.__cache = {}, this;
	}
	function h(e, t) {
		let n = {
			boundary: 0,
			storage: 0
		};
		return typeof e == "number" || typeof e == "boolean" ? (n.boundary = 4, n.storage = 4) : e.isVector2 ? (n.boundary = 8, n.storage = 8) : e.isVector3 || e.isColor ? (n.boundary = 16, n.storage = 12) : e.isVector4 ? (n.boundary = 16, n.storage = 16) : e.isMatrix3 ? (n.boundary = 16, n.storage = 48) : e.isMatrix4 ? (n.boundary = 16, n.storage = 64) : e.isTexture ? G("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(e) ? (n.boundary = 16, n.storage = e.byteLength) : G("WebGLRenderer: Unsupported uniform value type.", e), t === !0 && (n.boundary = 16, n.storage = Math.ceil(n.storage / 16) * 16), n;
	}
	function g(t) {
		let n = t.target;
		n.removeEventListener("dispose", g), e.deleteBuffer(i[n.id]), delete i[n.id], delete a[n.id];
	}
	function _() {
		for (let t in i) e.deleteBuffer(i[t]);
		i = {}, a = {};
	}
	return {
		bind: o,
		update: s,
		dispose: _
	};
}
var wg = new Uint16Array([
	12469,
	15057,
	12620,
	14925,
	13266,
	14620,
	13807,
	14376,
	14323,
	13990,
	14545,
	13625,
	14713,
	13328,
	14840,
	12882,
	14931,
	12528,
	14996,
	12233,
	15039,
	11829,
	15066,
	11525,
	15080,
	11295,
	15085,
	10976,
	15082,
	10705,
	15073,
	10495,
	13880,
	14564,
	13898,
	14542,
	13977,
	14430,
	14158,
	14124,
	14393,
	13732,
	14556,
	13410,
	14702,
	12996,
	14814,
	12596,
	14891,
	12291,
	14937,
	11834,
	14957,
	11489,
	14958,
	11194,
	14943,
	10803,
	14921,
	10506,
	14893,
	10278,
	14858,
	9960,
	14484,
	14039,
	14487,
	14025,
	14499,
	13941,
	14524,
	13740,
	14574,
	13468,
	14654,
	13106,
	14743,
	12678,
	14818,
	12344,
	14867,
	11893,
	14889,
	11509,
	14893,
	11180,
	14881,
	10751,
	14852,
	10428,
	14812,
	10128,
	14765,
	9754,
	14712,
	9466,
	14764,
	13480,
	14764,
	13475,
	14766,
	13440,
	14766,
	13347,
	14769,
	13070,
	14786,
	12713,
	14816,
	12387,
	14844,
	11957,
	14860,
	11549,
	14868,
	11215,
	14855,
	10751,
	14825,
	10403,
	14782,
	10044,
	14729,
	9651,
	14666,
	9352,
	14599,
	9029,
	14967,
	12835,
	14966,
	12831,
	14963,
	12804,
	14954,
	12723,
	14936,
	12564,
	14917,
	12347,
	14900,
	11958,
	14886,
	11569,
	14878,
	11247,
	14859,
	10765,
	14828,
	10401,
	14784,
	10011,
	14727,
	9600,
	14660,
	9289,
	14586,
	8893,
	14508,
	8533,
	15111,
	12234,
	15110,
	12234,
	15104,
	12216,
	15092,
	12156,
	15067,
	12010,
	15028,
	11776,
	14981,
	11500,
	14942,
	11205,
	14902,
	10752,
	14861,
	10393,
	14812,
	9991,
	14752,
	9570,
	14682,
	9252,
	14603,
	8808,
	14519,
	8445,
	14431,
	8145,
	15209,
	11449,
	15208,
	11451,
	15202,
	11451,
	15190,
	11438,
	15163,
	11384,
	15117,
	11274,
	15055,
	10979,
	14994,
	10648,
	14932,
	10343,
	14871,
	9936,
	14803,
	9532,
	14729,
	9218,
	14645,
	8742,
	14556,
	8381,
	14461,
	8020,
	14365,
	7603,
	15273,
	10603,
	15272,
	10607,
	15267,
	10619,
	15256,
	10631,
	15231,
	10614,
	15182,
	10535,
	15118,
	10389,
	15042,
	10167,
	14963,
	9787,
	14883,
	9447,
	14800,
	9115,
	14710,
	8665,
	14615,
	8318,
	14514,
	7911,
	14411,
	7507,
	14279,
	7198,
	15314,
	9675,
	15313,
	9683,
	15309,
	9712,
	15298,
	9759,
	15277,
	9797,
	15229,
	9773,
	15166,
	9668,
	15084,
	9487,
	14995,
	9274,
	14898,
	8910,
	14800,
	8539,
	14697,
	8234,
	14590,
	7790,
	14479,
	7409,
	14367,
	7067,
	14178,
	6621,
	15337,
	8619,
	15337,
	8631,
	15333,
	8677,
	15325,
	8769,
	15305,
	8871,
	15264,
	8940,
	15202,
	8909,
	15119,
	8775,
	15022,
	8565,
	14916,
	8328,
	14804,
	8009,
	14688,
	7614,
	14569,
	7287,
	14448,
	6888,
	14321,
	6483,
	14088,
	6171,
	15350,
	7402,
	15350,
	7419,
	15347,
	7480,
	15340,
	7613,
	15322,
	7804,
	15287,
	7973,
	15229,
	8057,
	15148,
	8012,
	15046,
	7846,
	14933,
	7611,
	14810,
	7357,
	14682,
	7069,
	14552,
	6656,
	14421,
	6316,
	14251,
	5948,
	14007,
	5528,
	15356,
	5942,
	15356,
	5977,
	15353,
	6119,
	15348,
	6294,
	15332,
	6551,
	15302,
	6824,
	15249,
	7044,
	15171,
	7122,
	15070,
	7050,
	14949,
	6861,
	14818,
	6611,
	14679,
	6349,
	14538,
	6067,
	14398,
	5651,
	14189,
	5311,
	13935,
	4958,
	15359,
	4123,
	15359,
	4153,
	15356,
	4296,
	15353,
	4646,
	15338,
	5160,
	15311,
	5508,
	15263,
	5829,
	15188,
	6042,
	15088,
	6094,
	14966,
	6001,
	14826,
	5796,
	14678,
	5543,
	14527,
	5287,
	14377,
	4985,
	14133,
	4586,
	13869,
	4257,
	15360,
	1563,
	15360,
	1642,
	15358,
	2076,
	15354,
	2636,
	15341,
	3350,
	15317,
	4019,
	15273,
	4429,
	15203,
	4732,
	15105,
	4911,
	14981,
	4932,
	14836,
	4818,
	14679,
	4621,
	14517,
	4386,
	14359,
	4156,
	14083,
	3795,
	13808,
	3437,
	15360,
	122,
	15360,
	137,
	15358,
	285,
	15355,
	636,
	15344,
	1274,
	15322,
	2177,
	15281,
	2765,
	15215,
	3223,
	15120,
	3451,
	14995,
	3569,
	14846,
	3567,
	14681,
	3466,
	14511,
	3305,
	14344,
	3121,
	14037,
	2800,
	13753,
	2467,
	15360,
	0,
	15360,
	1,
	15359,
	21,
	15355,
	89,
	15346,
	253,
	15325,
	479,
	15287,
	796,
	15225,
	1148,
	15133,
	1492,
	15008,
	1749,
	14856,
	1882,
	14685,
	1886,
	14506,
	1783,
	14324,
	1608,
	13996,
	1398,
	13702,
	1183
]), Tg = null;
function Eg() {
	return Tg === null && (Tg = new Bl(wg, 16, 16, sa, Ji), Tg.name = "DFG_LUT", Tg.minFilter = Ri, Tg.magFilter = Ri, Tg.wrapS = Ni, Tg.wrapT = Ni, Tg.generateMipmaps = !1, Tg.needsUpdate = !0), Tg;
}
var Dg = class {
	constructor(e = {}) {
		let { canvas: t = fo(), context: n = null, depth: r = !0, stencil: i = !1, alpha: a = !1, antialias: o = !1, premultipliedAlpha: s = !0, preserveDrawingBuffer: c = !1, powerPreference: l = "default", failIfMajorPerformanceCaveat: u = !1, reversedDepthBuffer: d = !1, outputBufferType: f = Vi } = e;
		this.isWebGLRenderer = !0;
		let p;
		if (n !== null) {
			if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
			p = n.getContextAttributes().alpha;
		} else p = a;
		let m = f, h = /* @__PURE__ */ new Set([
			la,
			ca,
			oa
		]), g = /* @__PURE__ */ new Set([
			Vi,
			Ki,
			Wi,
			Zi,
			Yi,
			Xi
		]), _ = /* @__PURE__ */ new Uint32Array(4), v = /* @__PURE__ */ new Int32Array(4), y = {
			textures: [],
			min: [],
			max: [],
			resolution: []
		}, b = null, x = null, S = [], C = [], w = null;
		this.domElement = t, this.debug = {
			checkShaderErrors: !0,
			diagnostics: { keywords: !1 },
			onShaderError: null
		}, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = 0, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
		let T = this, E = !1, D = null, O = null, k = null, A = null;
		this._outputColorSpace = to;
		let j = 0, M = 0, N = null, P = -1, ee = null, te = new fs(), ne = new fs(), re = null, ie = new X(0), ae = 0, oe = t.width, se = t.height, ce = 1, le = null, ue = null, F = new fs(0, 0, oe, se), I = new fs(0, 0, oe, se), de = !1, L = new $l(), fe = new tu(), pe = !1, me = !1, he = new _s(), ge = new J(), _e = new fs(), ve = {
			background: null,
			fog: null,
			environment: null,
			overrideMaterial: null,
			isScene: !0
		}, ye = !1;
		function be() {
			return N === null ? ce : 1;
		}
		let R = n;
		function xe(e, n) {
			return t.getContext(e, n);
		}
		let Se, Ce, z, we, B, Te, Ee, De, Oe, ke, Ae, je, Me, Ne, Pe, Fe, Ie, Le, Re, ze, Be, Ve, He;
		try {
			let e = {
				alpha: !0,
				depth: r,
				stencil: i,
				antialias: o,
				premultipliedAlpha: s,
				preserveDrawingBuffer: c,
				powerPreference: l,
				failIfMajorPerformanceCaveat: u
			};
			if ("setAttribute" in t && t.setAttribute("data-engine", "three.js r187"), t.addEventListener("webglcontextlost", Ge, !1), t.addEventListener("webglcontextrestored", Ke, !1), t.addEventListener("webglcontextcreationerror", qe, !1), R === null) {
				let t = "webgl2";
				if (R = xe(t, e), R === null) throw xe(t) ? Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : Error("THREE.WebGLRenderer: Error creating WebGL context.");
			}
			Ue();
		} catch (e) {
			throw t.removeEventListener("webglcontextlost", Ge, !1), t.removeEventListener("webglcontextrestored", Ke, !1), t.removeEventListener("webglcontextcreationerror", qe, !1), K("WebGLRenderer: " + e.message), e;
		}
		function Ue() {
			Se = new qp(R), Se.init(), Be = new hg(R, Se), Ce = new Dp(R, Se, e, Be), z = new pg(R, Se), Ce.reversedDepthBuffer && d && z.buffers.depth.setReversed(!0), O = R.createFramebuffer(), k = R.createFramebuffer(), A = R.createFramebuffer(), we = new Xp(R), B = new qh(), Te = new mg(R, Se, z, B, Ce, Be, we), Ee = new Kp(T), De = new vp(R), Ve = new Tp(R, De), Oe = new Jp(R, De, we, Ve), ke = new Qp(R, Oe, De, Ve, we), Le = new Zp(R, Ce, Te), Pe = new Op(B), Ae = new Kh(T, Ee, Se, Ce, Ve, Pe), je = new Sg(T, B), Me = new Zh(), Ne = new ig(Se), Ie = new wp(T, Ee, z, ke, p, s), Fe = new fg(T, ke, Ce), He = new Cg(R, we, Ce, z), Re = new Ep(R, Se, we), ze = new Yp(R, Se, we), we.programs = Ae.programs, T.capabilities = Ce, T.extensions = Se, T.properties = B, T.renderLists = Me, T.shadowMap = Fe, T.state = z, T.info = we;
		}
		m !== 1009 && (w = new em(m, t.width, t.height, o, r, i));
		let We = new yg(T, R);
		this.xr = We, this.getContext = function() {
			return R;
		}, this.getContextAttributes = function() {
			return R.getContextAttributes();
		}, this.forceContextLoss = function() {
			let e = Se.get("WEBGL_lose_context");
			e && e.loseContext();
		}, this.forceContextRestore = function() {
			let e = Se.get("WEBGL_lose_context");
			e && e.restoreContext();
		}, this.getPixelRatio = function() {
			return ce;
		}, this.setPixelRatio = function(e) {
			e !== void 0 && (ce = e, this.setSize(oe, se, !1));
		}, this.getSize = function(e) {
			return e.set(oe, se);
		}, this.setSize = function(e, n, r = !0) {
			We.isPresenting ? G("WebGLRenderer: Can't change size while VR device is presenting.") : (oe = e, se = n, t.width = Math.floor(e * ce), t.height = Math.floor(n * ce), r === !0 && (t.style.width = e + "px", t.style.height = n + "px"), w !== null && w.setSize(t.width, t.height), this.setViewport(0, 0, e, n));
		}, this.getDrawingBufferSize = function(e) {
			return e.set(oe * ce, se * ce).floor();
		}, this.setDrawingBufferSize = function(e, n, r) {
			oe = e, se = n, ce = r, t.width = Math.floor(e * r), t.height = Math.floor(n * r), this.setViewport(0, 0, e, n);
		}, this.setEffects = function(e) {
			if (m === 1009) K("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
			else {
				if (e) {
					for (let t = 0; t < e.length; t++) if (e[t].isOutputPass === !0) {
						G("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
						break;
					}
				}
				w.setEffects(e || []);
			}
		}, this.getCurrentViewport = function(e) {
			return e.copy(te);
		}, this.getViewport = function(e) {
			return e.copy(F);
		}, this.setViewport = function(e, t, n, r) {
			e.isVector4 ? F.set(e.x, e.y, e.z, e.w) : F.set(e, t, n, r), z.viewport(te.copy(F).multiplyScalar(be()).round());
		}, this.getScissor = function(e) {
			return e.copy(I);
		}, this.setScissor = function(e, t, n, r) {
			e.isVector4 ? I.set(e.x, e.y, e.z, e.w) : I.set(e, t, n, r), z.scissor(ne.copy(I).multiplyScalar(be()).round());
		}, this.getScissorTest = function() {
			return de;
		}, this.setScissorTest = function(e) {
			z.setScissorTest(de = e);
		}, this.setOpaqueSort = function(e) {
			le = e;
		}, this.setTransparentSort = function(e) {
			ue = e;
		}, this.getClearColor = function(e) {
			return e.copy(Ie.getClearColor());
		}, this.setClearColor = function() {
			Ie.setClearColor(...arguments);
		}, this.getClearAlpha = function() {
			return Ie.getClearAlpha();
		}, this.setClearAlpha = function() {
			Ie.setClearAlpha(...arguments);
		}, this.clear = function(e = !0, t = !0, n = !0) {
			let r = 0;
			if (e) {
				let e = !1;
				if (N !== null) {
					let t = N.texture.format;
					e = h.has(t);
				}
				if (e) {
					let e = N.texture.type, t = g.has(e), n = Ie.getClearColor(), r = Ie.getClearAlpha(), i = n.r, a = n.g, o = n.b;
					t ? (_[0] = i, _[1] = a, _[2] = o, _[3] = r, R.clearBufferuiv(R.COLOR, 0, _)) : (v[0] = i, v[1] = a, v[2] = o, v[3] = r, R.clearBufferiv(R.COLOR, 0, v));
				} else r |= R.COLOR_BUFFER_BIT;
			}
			t && (r |= R.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(!0)), n && (r |= R.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(0xffffffff)), r !== 0 && R.clear(r);
		}, this.clearColor = function() {
			this.clear(!0, !1, !1);
		}, this.clearDepth = function() {
			this.clear(!1, !0, !1);
		}, this.clearStencil = function() {
			this.clear(!1, !1, !0);
		}, this.setNodesHandler = function(e) {
			e.setRenderer(this), D = e;
		}, this.dispose = function() {
			t.removeEventListener("webglcontextlost", Ge, !1), t.removeEventListener("webglcontextrestored", Ke, !1), t.removeEventListener("webglcontextcreationerror", qe, !1), Ie.dispose(), Me.dispose(), Ne.dispose(), Te.dispose(), B.dispose(), Ee.dispose(), ke.dispose(), Oe.dispose(), Ve.dispose(), He.dispose(), Ae.dispose(), We.dispose(), We.removeEventListener("sessionstart", et), We.removeEventListener("sessionend", tt), nt.stop();
		};
		function Ge(e) {
			e.preventDefault(), mo("WebGLRenderer: Context Lost."), E = !0;
		}
		function Ke() {
			mo("WebGLRenderer: Context Restored."), E = !1;
			let e = we.autoReset, t = Fe.enabled, n = Fe.autoUpdate, r = Fe.needsUpdate, i = Fe.type;
			Ue(), we.autoReset = e, Fe.enabled = t, Fe.autoUpdate = n, Fe.needsUpdate = r, Fe.type = i;
		}
		function qe(e) {
			K("WebGLRenderer: A WebGL context could not be created. Reason: ", e.statusMessage);
		}
		function Je(e) {
			let t = e.target;
			t.removeEventListener("dispose", Je), Ye(t);
		}
		function Ye(e) {
			Xe(e), B.remove(e);
		}
		function Xe(e) {
			let t = B.get(e).programs;
			t !== void 0 && (t.forEach(function(e) {
				Ae.releaseProgram(e);
			}), e.isShaderMaterial && Ae.releaseShaderCache(e));
		}
		this.renderBufferDirect = function(e, t, n, r, i, a) {
			t === null && (t = ve);
			let o = i.isMesh && i.matrixWorld.determinantAffine() < 0, s = pt(e, t, n, r, i);
			z.setMaterial(r, o);
			let c = n.index, l = 1;
			if (r.wireframe === !0) {
				if (c = Oe.getWireframeAttribute(n), c === void 0) return;
				l = 2;
			}
			let u = n.drawRange, d = n.attributes.position, f = u.start * l, p = (u.start + u.count) * l;
			a !== null && (f = Math.max(f, a.start * l), p = Math.min(p, (a.start + a.count) * l)), c === null ? d != null && (f = Math.max(f, 0), p = Math.min(p, d.count)) : (f = Math.max(f, 0), p = Math.min(p, c.count));
			let m = p - f;
			if (m < 0 || m === 1e400) return;
			Ve.setup(i, r, s, n, c);
			let h, g = Re;
			if (c !== null && (h = De.get(c), g = ze, g.setIndex(h)), i.isMesh) r.wireframe === !0 ? (z.setLineWidth(r.wireframeLinewidth * be()), g.setMode(R.LINES)) : g.setMode(R.TRIANGLES);
			else if (i.isLine) {
				let e = r.linewidth;
				e === void 0 && (e = 1), z.setLineWidth(e * be()), i.isLineSegments ? g.setMode(R.LINES) : i.isLineLoop ? g.setMode(R.LINE_LOOP) : g.setMode(R.LINE_STRIP);
			} else i.isPoints ? g.setMode(R.POINTS) : i.isSprite && g.setMode(R.TRIANGLES);
			if (i.isBatchedMesh) {
				if (Se.get("WEBGL_multi_draw")) g.renderMultiDraw(i._multiDrawStarts, i._multiDrawCounts, i._multiDrawCount);
				else {
					let e = i._multiDrawStarts, t = i._multiDrawCounts, n = i._multiDrawCount, a = c ? De.get(c).bytesPerElement : 1, o = B.get(r).currentProgram.getUniforms();
					for (let r = 0; r < n; r++) o.setValue(R, "_gl_DrawID", r), g.render(e[r] / a, t[r]);
				}
			} else if (i.isInstancedMesh) g.renderInstances(f, m, i.count);
			else if (n.isInstancedBufferGeometry) {
				let e = n._maxInstanceCount === void 0 ? 1e400 : n._maxInstanceCount, t = Math.min(n.instanceCount, e);
				g.renderInstances(f, m, t);
			} else g.render(f, m);
		};
		function Ze(e, t, n, r) {
			D !== null && e.isNodeMaterial && D.setObject(r, e), pe === !0 && Pe.setState(e, n, !1), e.transparent === !0 && e.side === 2 && e.forceSinglePass === !1 ? (e.side = 1, e.needsUpdate = !0, lt(e, t, r), e.side = 0, e.needsUpdate = !0, lt(e, t, r), e.side = 2) : lt(e, t, r);
		}
		this.compile = function(e, t, n = null) {
			n === null && (n = e), D !== null && D.renderStart(e, t, n), x = Ne.get(n), x.init(t), C.push(x), n.traverseVisible(function(e) {
				e.isLight && e.layers.test(t.layers) && (x.pushLight(e), e.castShadow && x.pushShadow(e));
			}), e !== n && e.traverseVisible(function(e) {
				e.isLight && e.layers.test(t.layers) && (x.pushLight(e), e.castShadow && x.pushShadow(e));
			}), x.setupLights(), D !== null && D.updateLights(x.state.lightsArray), me = this.localClippingEnabled, pe = Pe.init(this.clippingPlanes, me), pe === !0 && Pe.setGlobalState(this.clippingPlanes, t), D !== null && Fe.render(x.state.shadowsArray, n, t);
			let r = /* @__PURE__ */ new Set();
			return e.traverse(function(e) {
				if (!(e.isMesh || e.isPoints || e.isLine || e.isSprite)) return;
				let i = e.material;
				if (i) {
					if (Array.isArray(i)) for (let a = 0; a < i.length; a++) {
						let o = i[a];
						Ze(o, n, t, e), r.add(o);
					}
					else Ze(i, n, t, e), r.add(i);
				}
			}), x = C.pop(), D !== null && D.renderEnd(), r;
		}, this.compileAsync = function(e, t, n = null) {
			let r = this.compile(e, t, n);
			return new Promise((t) => {
				function n() {
					r.forEach(function(e) {
						let t = B.get(e).currentProgram;
						(t === void 0 || t.isReady()) && r.delete(e);
					}), r.size === 0 ? t(e) : setTimeout(n, 10);
				}
				Se.get("KHR_parallel_shader_compile") === null ? setTimeout(n, 10) : n();
			});
		};
		let Qe = null;
		function $e(e) {
			Qe && Qe(e);
		}
		function et() {
			nt.stop();
		}
		function tt() {
			nt.start();
		}
		let nt = new _p();
		nt.setAnimationLoop($e), typeof self < "u" && nt.setContext(self), this.setAnimationLoop = function(e) {
			Qe = e, We.setAnimationLoop(e), e === null ? nt.stop() : nt.start();
		}, We.addEventListener("sessionstart", et), We.addEventListener("sessionend", tt), this.render = function(e, t) {
			if (t !== void 0 && t.isCamera !== !0) {
				K("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
				return;
			}
			if (E === !0) return;
			D !== null && D.renderStart(e, t);
			let n = We.enabled === !0 && We.isPresenting === !0, r = w !== null && (N === null || n) && w.begin(T, N);
			if (e.matrixWorldAutoUpdate === !0 && e.updateMatrixWorld(), t.parent === null && t.matrixWorldAutoUpdate === !0 && t.updateMatrixWorld(), We.enabled === !0 && We.isPresenting === !0 && (w === null || w.isCompositing() === !1) && (We.cameraAutoUpdate === !0 && We.updateCamera(t), t = We.getCamera()), e.isScene === !0 && e.onBeforeRender(T, e, t, N), x = Ne.get(e, C.length), x.init(t), x.state.textureUnits = Te.getTextureUnits(), C.push(x), he.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), t.isArrayCamera ? fe.setFromArrayCamera(t) : L.setFromProjectionMatrix(he, so, t.reversedDepth), me = this.localClippingEnabled, pe = Pe.init(this.clippingPlanes, me), b = Me.get(e, S.length), b.init(), S.push(b), this.info.render.frame++, We.enabled === !0 && We.isPresenting === !0) {
				let e = T.xr.getDepthSensingMesh();
				e !== null && rt(e, t, -1e400, T.sortObjects);
			}
			rt(e, t, 0, T.sortObjects), b.finish(), D !== null && D.updateLights(x.state.lightsArray), T.sortObjects === !0 && b.sort(le, ue), ye = We.enabled === !1 || We.isPresenting === !1 || We.hasDepthSensing() === !1, ye && Ie.addToRenderList(b, e), this.info.autoReset === !0 && this.info.reset(), pe === !0 && Pe.beginShadows();
			let i = x.state.shadowsArray;
			if (Fe.render(i, e, t), pe === !0 && Pe.endShadows(), (r && w.hasRenderPass()) === !1) {
				let n = b.opaque, r = b.transmissive;
				if (x.setupLights(), t.isArrayCamera) {
					let i = t.cameras;
					if (r.length > 0) for (let t = 0, a = i.length; t < a; t++) at(n, r, e, i[t]);
					ye && Ie.render(e);
					for (let t = 0, n = i.length; t < n; t++) {
						let n = i[t];
						it(b, e, n, n.viewport);
					}
				} else r.length > 0 && at(n, r, e, t), ye && Ie.render(e), it(b, e, t);
			}
			N !== null && M === 0 && (Te.updateMultisampleRenderTarget(N), Te.updateRenderTargetMipmap(N)), r && w.end(T), e.isScene === !0 && e.onAfterRender(T, e, t), Ve.resetDefaultState(), P = -1, ee = null, C.pop(), C.length > 0 ? (x = C[C.length - 1], Te.setTextureUnits(x.state.textureUnits), pe === !0 && Pe.setGlobalState(T.clippingPlanes, x.state.camera)) : x = null, S.pop(), b = S.length > 0 ? S[S.length - 1] : null, D !== null && D.renderEnd();
		};
		function rt(e, t, n, r) {
			if (e.visible === !1) return;
			if (e.layers.test(t.layers)) {
				if (e.isGroup) n = e.renderOrder;
				else if (e.isLOD) e.autoUpdate === !0 && e.update(t);
				else if (e.isLight) x.pushLight(e), e.castShadow && x.pushShadow(e);
				else if (e.isSprite) {
					let i = t.isArrayCamera ? fe : L;
					if (!e.frustumCulled || e.intersectsFrustum(i)) {
						r && _e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);
						let i = ke.update(e), a = e.material;
						a.visible && b.push(e, i, a, n, _e.z, null, t);
					}
				} else if (e.isMesh || e.isLine || e.isPoints) {
					let i = t.isArrayCamera ? fe : L;
					if (!e.frustumCulled || e.intersectsFrustum(i)) {
						let i = ke.update(e), a = e.material;
						if (r && (e.boundingSphere === void 0 ? (i.boundingSphere === null && i.computeBoundingSphere(), _e.copy(i.boundingSphere.center)) : (e.boundingSphere === null && e.computeBoundingSphere(), _e.copy(e.boundingSphere.center)), _e.applyMatrix4(e.matrixWorld).applyMatrix4(he)), Array.isArray(a)) {
							let r = i.groups;
							for (let o = 0, s = r.length; o < s; o++) {
								let s = r[o], c = a[s.materialIndex];
								c && c.visible && b.push(e, i, c, n, _e.z, s, t);
							}
						} else a.visible && b.push(e, i, a, n, _e.z, null, t);
					}
				}
			}
			let i = e.children;
			for (let e = 0, a = i.length; e < a; e++) rt(i[e], t, n, r);
		}
		function it(e, t, n, r) {
			let { opaque: i, transmissive: a, transparent: o } = e;
			x.setupLightsView(n), pe === !0 && Pe.setGlobalState(T.clippingPlanes, n), r && z.viewport(te.copy(r)), i.length > 0 && ot(i, t, n), a.length > 0 && ot(a, t, n), o.length > 0 && ot(o, t, n), z.buffers.depth.setTest(!0), z.buffers.depth.setMask(!0), z.buffers.color.setMask(!0), z.setPolygonOffset(!1);
		}
		function at(e, t, n, r) {
			if ((n.isScene === !0 ? n.overrideMaterial : null) !== null) return;
			if (x.state.transmissionRenderTarget[r.id] === void 0) {
				let e = Se.has("EXT_color_buffer_half_float") || Se.has("EXT_color_buffer_float");
				x.state.transmissionRenderTarget[r.id] = new ms(1, 1, {
					generateMipmaps: !0,
					type: e ? Ji : Vi,
					minFilter: Bi,
					samples: Math.max(4, Ce.samples),
					stencilBuffer: i,
					resolveDepthBuffer: !1,
					resolveStencilBuffer: !1,
					storeMultisampledDepthBuffer: !1,
					storeMultisampledStencilBuffer: !1,
					colorSpace: ts.workingColorSpace
				});
			}
			let a = x.state.transmissionRenderTarget[r.id], o = r.viewport || te;
			a.setSize(o.z * T.transmissionResolutionScale, o.w * T.transmissionResolutionScale);
			let s = T.getRenderTarget(), c = T.getActiveCubeFace(), l = T.getActiveMipmapLevel();
			T.setRenderTarget(a), T.getClearColor(ie), ae = T.getClearAlpha(), ae < 1 && T.setClearColor(0xffffff, .5), T.clear(), ye && Ie.render(n);
			let u = T.toneMapping;
			T.toneMapping = 0;
			let d = r.viewport;
			if (r.viewport !== void 0 && (r.viewport = void 0), x.setupLightsView(r), pe === !0 && Pe.setGlobalState(T.clippingPlanes, r), ot(e, n, r), Te.updateMultisampleRenderTarget(a), Te.updateRenderTargetMipmap(a), Se.has("WEBGL_multisampled_render_to_texture") === !1) {
				let e = !1;
				for (let i = 0, a = t.length; i < a; i++) {
					let { object: a, geometry: o, material: s, group: c } = t[i];
					if (s.side === 2 && a.layers.test(r.layers)) {
						let t = s.side;
						s.side = 1, s.needsUpdate = !0, st(a, n, r, o, s, c), s.side = t, s.needsUpdate = !0, e = !0;
					}
				}
				e === !0 && (Te.updateMultisampleRenderTarget(a), Te.updateRenderTargetMipmap(a));
			}
			T.setRenderTarget(s, c, l), T.setClearColor(ie, ae), d !== void 0 && (r.viewport = d), T.toneMapping = u;
		}
		function ot(e, t, n) {
			let r = t.isScene === !0 ? t.overrideMaterial : null;
			for (let i = 0, a = e.length; i < a; i++) {
				let a = e[i], { object: o, geometry: s, group: c } = a, l = a.material;
				l.allowOverride === !0 && r !== null && (l = r), o.layers.test(n.layers) && st(o, t, n, s, l, c);
			}
		}
		function st(e, t, n, r, i, a) {
			D !== null && i.isNodeMaterial && D.setObject(e, i), e.onBeforeRender(T, t, n, r, i, a), e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse, e.matrixWorld), e.normalMatrix.getNormalMatrix(e.modelViewMatrix), i.onBeforeRender(T, t, n, r, e, a), i.transparent === !0 && i.side === 2 && i.forceSinglePass === !1 ? (i.side = 1, i.needsUpdate = !0, T.renderBufferDirect(n, t, r, i, e, a), i.side = 0, i.needsUpdate = !0, T.renderBufferDirect(n, t, r, i, e, a), i.side = 2) : T.renderBufferDirect(n, t, r, i, e, a), e.onAfterRender(T, t, n, r, i, a);
		}
		function ct(e) {
			let t = 0;
			for (let n of e) n.texture !== null && t++;
			return t;
		}
		function lt(e, t, n) {
			t.isScene !== !0 && (t = ve);
			let r = B.get(e), i = x.state.lights, a = x.state.shadowsArray, o = i.state.version, s = Ae.getParameters(e, i.state, a, t, n, x.state.lightProbeGridArray), c = Ae.getProgramCacheKey(s), l = r.programs;
			r.environment = e.isMeshStandardMaterial || e.isMeshLambertMaterial || e.isMeshPhongMaterial ? t.environment : null, r.fog = t.fog;
			let u = e.isMeshStandardMaterial || e.isMeshLambertMaterial && !e.envMap || e.isMeshPhongMaterial && !e.envMap;
			r.envMap = Ee.get(e.envMap || r.environment, u), r.envMapRotation = r.environment !== null && e.envMap === null ? t.environmentRotation : e.envMapRotation, l === void 0 && (e.addEventListener("dispose", Je), l = /* @__PURE__ */ new Map(), r.programs = l, r.programVariants = /* @__PURE__ */ new Map());
			let d = l.get(c);
			if (d !== void 0) {
				if (r.currentProgram === d && r.lightsStateVersion === o) return ft(e, s), d;
			} else s.uniforms = Ae.getUniforms(e), D !== null && e.isNodeMaterial && D.build(e, n, s), e.onBeforeCompile(s, T), d = Ae.acquireProgram(s, c), l.set(c, d), r.uniforms = s.uniforms;
			let f = r.uniforms;
			return (!e.isShaderMaterial && !e.isRawShaderMaterial || e.clipping === !0) && (f.clippingPlanes = Pe.uniform), ft(e, s), r.needsLights = ht(e), r.lightsStateVersion = o, r.needsLights && (f.ambientLightColor.value = i.state.ambient, f.lightProbe.value = i.state.probe, f.sunLights.value = i.state.sun, f.sunLightShadows.value = i.state.sunShadow, f.directionalLights.value = i.state.directional, f.directionalLightShadows.value = i.state.directionalShadow, f.spotLights.value = i.state.spot, f.spotLightShadows.value = i.state.spotShadow, f.rectAreaLights.value = i.state.rectArea, f.ltc_1.value = i.state.rectAreaLTC1, f.ltc_2.value = i.state.rectAreaLTC2, f.pointLights.value = i.state.point, f.pointLightShadows.value = i.state.pointShadow, f.hemisphereLights.value = i.state.hemi, f.sunShadowMatrix.value = i.state.sunShadowMatrix, f.sunShadowCascade.value = i.state.sunShadowCascade, f.directionalShadowMatrix.value = i.state.directionalShadowMatrix, f.spotLightMatrix.value = i.state.spotLightMatrix, f.spotLightMap.value = i.state.spotLightMap, f.pointShadowMatrix.value = i.state.pointShadowMatrix), r.numLightProbeGrids = ct(x.state.lightProbeGridArray), r.currentProgram = d, r.uniformsList = null, d;
		}
		function ut(e, t, n, r, i) {
			let a = B.get(e), o = a.currentProgram.id + "," + r + "," + i, s = a.programVariants.get(o);
			return s === void 0 ? (s = lt(e, t, n), a.programVariants.set(o, s)) : (a.currentProgram = s, a.uniformsList = null, a.outputColorSpace = r, a.toneMapping = i), s;
		}
		function dt(e) {
			if (e.uniformsList === null) {
				let t = e.currentProgram.getUniforms();
				e.uniformsList = lh.seqWithValue(t.seq, e.uniforms);
			}
			return e.uniformsList;
		}
		function ft(e, t) {
			let n = B.get(e);
			n.outputColorSpace = t.outputColorSpace, n.batching = t.batching, n.batchingColor = t.batchingColor, n.instancing = t.instancing, n.instancingColor = t.instancingColor, n.instancingMorph = t.instancingMorph, n.skinning = t.skinning, n.morphTargets = t.morphTargets, n.morphNormals = t.morphNormals, n.morphColors = t.morphColors, n.morphTargetsCount = t.morphTargetsCount, n.numClippingPlanes = t.numClippingPlanes, n.numIntersection = t.numClipIntersection, n.vertexAlphas = t.vertexAlphas, n.vertexTangents = t.vertexTangents, n.toneMapping = t.toneMapping;
		}
		function pt(e, t, n, r, i) {
			t.isScene !== !0 && (t = ve), Te.resetTextureUnits();
			let a = t.fog, o = r.isMeshStandardMaterial || r.isMeshLambertMaterial || r.isMeshPhongMaterial ? t.environment : null, s = N === null ? T.outputColorSpace : N.isXRRenderTarget === !0 ? N.texture.colorSpace : ts.workingColorSpace, c = r.isMeshStandardMaterial || r.isMeshLambertMaterial && !r.envMap || r.isMeshPhongMaterial && !r.envMap, l = Ee.get(r.envMap || o, c), u = r.vertexColors === !0 && !!n.attributes.color && n.attributes.color.itemSize === 4, d = !!n.attributes.tangent && (!!r.normalMap || r.anisotropy > 0), f = !!n.morphAttributes.position, p = !!n.morphAttributes.normal, m = !!n.morphAttributes.color, h = 0;
			r.toneMapped && (N === null || N.isXRRenderTarget === !0) && (h = T.toneMapping);
			let g = n.morphAttributes.position || n.morphAttributes.normal || n.morphAttributes.color, _ = g === void 0 ? 0 : g.length, v = B.get(r), b = x.state.lights;
			if (pe === !0 && (me === !0 || e !== ee)) {
				let t = e === ee && r.id === P;
				Pe.setState(r, e, t);
			}
			let S = !1, C = !1;
			r.version === v.__version ? v.needsLights && v.lightsStateVersion !== b.state.version || i.isBatchedMesh && v.batching === !1 || !i.isBatchedMesh && v.batching === !0 || i.isBatchedMesh && v.batchingColor === !0 && i._colorsTexture === null || i.isBatchedMesh && v.batchingColor === !1 && i._colorsTexture !== null || i.isInstancedMesh && v.instancing === !1 || !i.isInstancedMesh && v.instancing === !0 || i.isSkinnedMesh && v.skinning === !1 || !i.isSkinnedMesh && v.skinning === !0 || i.isInstancedMesh && v.instancingColor === !0 && i.instanceColor === null || i.isInstancedMesh && v.instancingColor === !1 && i.instanceColor !== null || i.isInstancedMesh && v.instancingMorph === !0 && i.morphTexture === null || i.isInstancedMesh && v.instancingMorph === !1 && i.morphTexture !== null ? S = !0 : v.envMap === l ? r.fog === !0 && v.fog !== a || v.numClippingPlanes !== void 0 && (v.numClippingPlanes !== Pe.numPlanes || v.numIntersection !== Pe.numIntersection) ? S = !0 : v.vertexAlphas === u && v.vertexTangents === d && v.morphTargets === f && v.morphNormals === p && v.morphColors === m && v.morphTargetsCount === _ && v.numLightProbeGrids === ct(x.state.lightProbeGridArray) ? (v.outputColorSpace !== s || v.toneMapping !== h) && (C = !0) : S = !0 : S = !0 : (S = !0, v.__version = r.version);
			let w = v.currentProgram;
			(S === !0 || C === !0) && (w = C === !0 ? ut(r, t, i, s, h) : lt(r, t, i), D && r.isNodeMaterial && D.onUpdateProgram(r, w, v));
			let E = !1, O = !1, k = !1, A = w.getUniforms(), j = v.uniforms;
			if (z.useProgram(w.program) && (E = !0, O = !0, k = !0), r.id !== P && (P = r.id, O = !0), E || ee !== e) {
				z.buffers.depth.getReversed() && e.reversedDepth !== !0 && (e._reversedDepth = !0, e.updateProjectionMatrix()), A.setValue(R, "projectionMatrix", e.projectionMatrix), A.setValue(R, "viewMatrix", e.matrixWorldInverse);
				let t = A.map.cameraPosition;
				t !== void 0 && t.setValue(R, ge.setFromMatrixPosition(e.matrixWorld)), Ce.logarithmicDepthBuffer && A.setValue(R, "logDepthBufFC", 2 / (Math.log(e.far + 1) / Math.LN2)), (r.isMeshPhongMaterial || r.isMeshToonMaterial || r.isMeshLambertMaterial || r.isMeshBasicMaterial || r.isMeshStandardMaterial || r.isShaderMaterial) && A.setValue(R, "isOrthographic", e.isOrthographicCamera === !0), ee !== e && (ee = e, O = !0, k = !0);
			}
			if (v.needsLights && (b.state.sunShadowMap.length > 0 && A.setValue(R, "sunShadowMap", b.state.sunShadowMap, Te), b.state.directionalShadowMap.length > 0 && A.setValue(R, "directionalShadowMap", b.state.directionalShadowMap, Te), b.state.spotShadowMap.length > 0 && A.setValue(R, "spotShadowMap", b.state.spotShadowMap, Te), b.state.pointShadowMap.length > 0 && A.setValue(R, "pointShadowMap", b.state.pointShadowMap, Te)), i.isSkinnedMesh) {
				A.setOptional(R, i, "bindMatrix"), A.setOptional(R, i, "bindMatrixInverse");
				let e = i.skeleton;
				e && (e.boneTexture === null && e.computeBoneTexture(), A.setValue(R, "boneTexture", e.boneTexture, Te));
			}
			i.isBatchedMesh && (A.setOptional(R, i, "batchingTexture"), A.setValue(R, "batchingTexture", i._matricesTexture, Te), A.setOptional(R, i, "batchingIdTexture"), A.setValue(R, "batchingIdTexture", i._indirectTexture, Te), A.setOptional(R, i, "batchingColorTexture"), i._colorsTexture !== null && A.setValue(R, "batchingColorTexture", i._colorsTexture, Te));
			let M = n.morphAttributes;
			if ((M.position !== void 0 || M.normal !== void 0 || M.color !== void 0) && Le.update(i, n, w), (O || v.receiveShadow !== i.receiveShadow) && (v.receiveShadow = i.receiveShadow, A.setValue(R, "receiveShadow", i.receiveShadow)), (r.isMeshStandardMaterial || r.isMeshLambertMaterial || r.isMeshPhongMaterial) && r.envMap === null && t.environment !== null && (j.envMapIntensity.value = t.environmentIntensity), j.dfgLUT !== void 0 && (j.dfgLUT.value = Eg()), O) {
				if (A.setValue(R, "toneMappingExposure", T.toneMappingExposure), v.needsLights && mt(j, k), a && r.fog === !0 && je.refreshFogUniforms(j, a), je.refreshMaterialUniforms(j, r, ce, se, x.state.transmissionRenderTarget[e.id]), v.needsLights && v.numLightProbeGrids > 0) {
					let e = y, t = 0;
					for (let n of x.state.lightProbeGridArray) n.texture !== null && (e.textures[t] = n.texture, e.min[t] = n.boundingBox.min, e.max[t] = n.boundingBox.max, e.resolution[t] = n.resolution, t++);
					for (let n in e) e[n].length = t;
					j.probesSH.value = e.textures, j.probesMin.value = e.min, j.probesMax.value = e.max, j.probesResolution.value = e.resolution;
				}
				lh.upload(R, dt(v), j, Te);
			}
			if (r.isShaderMaterial && r.uniformsNeedUpdate === !0 && (lh.upload(R, dt(v), j, Te), r.uniformsNeedUpdate = !1), r.isSpriteMaterial && A.setValue(R, "center", i.center), A.setValue(R, "modelViewMatrix", i.modelViewMatrix), A.setValue(R, "normalMatrix", i.normalMatrix), A.setValue(R, "modelMatrix", i.matrixWorld), r.uniformsGroups !== void 0) {
				let e = r.uniformsGroups;
				for (let t = 0, n = e.length; t < n; t++) {
					let n = e[t];
					He.update(n, w), He.bind(n, w);
				}
			}
			return w;
		}
		function mt(e, t) {
			e.ambientLightColor.needsUpdate = t, e.lightProbe.needsUpdate = t, e.sunLights.needsUpdate = t, e.sunLightShadows.needsUpdate = t, e.directionalLights.needsUpdate = t, e.directionalLightShadows.needsUpdate = t, e.pointLights.needsUpdate = t, e.pointLightShadows.needsUpdate = t, e.spotLights.needsUpdate = t, e.spotLightShadows.needsUpdate = t, e.rectAreaLights.needsUpdate = t, e.hemisphereLights.needsUpdate = t;
		}
		function ht(e) {
			return e.isMeshLambertMaterial || e.isMeshToonMaterial || e.isMeshPhongMaterial || e.isMeshStandardMaterial || e.isShadowMaterial || e.isShaderMaterial && e.lights === !0;
		}
		this.getActiveCubeFace = function() {
			return j;
		}, this.getActiveMipmapLevel = function() {
			return M;
		}, this.getRenderTarget = function() {
			return N;
		}, this.setRenderTargetTextures = function(e, t, n) {
			let r = B.get(e);
			r.__autoAllocateDepthBuffer = e.resolveDepthBuffer === !1, r.__autoAllocateDepthBuffer === !1 && (r.__useRenderToTexture = !1), B.get(e.texture).__webglTexture = t, B.get(e.depthTexture).__webglTexture = r.__autoAllocateDepthBuffer ? void 0 : n, r.__hasExternalTextures = !0;
		}, this.setRenderTargetFramebuffer = function(e, t) {
			let n = B.get(e);
			n.__webglFramebuffer = t, n.__useDefaultFramebuffer = t === void 0;
		}, this.setRenderTarget = function(e, t = 0, n = 0) {
			N = e, j = t, M = n;
			let r = null, i = !1, a = !1;
			if (e) {
				let o = B.get(e);
				if (o.__useDefaultFramebuffer !== void 0) {
					z.bindFramebuffer(R.FRAMEBUFFER, o.__webglFramebuffer), te.copy(e.viewport), ne.copy(e.scissor), re = e.scissorTest, z.viewport(te), z.scissor(ne), z.setScissorTest(re), P = -1;
					return;
				}
				if (o.__webglFramebuffer === void 0) Te.setupRenderTarget(e);
				else if (o.__hasExternalTextures) Te.rebindTextures(e, B.get(e.texture).__webglTexture, B.get(e.depthTexture).__webglTexture);
				else if (e.depthBuffer) {
					let t = e.depthTexture;
					if (o.__boundDepthTexture !== t) {
						if (t !== null && B.has(t) && (e.width !== t.image.width || e.height !== t.image.height)) throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
						Te.setupDepthRenderbuffer(e);
					}
				}
				let s = e.texture;
				(s.isData3DTexture || s.isDataArrayTexture || s.isCompressedArrayTexture) && (a = !0);
				let c = B.get(e).__webglFramebuffer;
				e.isWebGLCubeRenderTarget ? (r = Array.isArray(c[t]) ? c[t][n] : c[t], i = !0) : r = e.samples > 0 && Te.useMultisampledRTT(e) === !1 ? B.get(e).__webglMultisampledFramebuffer : Array.isArray(c) ? c[n] : c, te.copy(e.viewport), ne.copy(e.scissor), re = e.scissorTest;
			} else te.copy(F).multiplyScalar(ce).floor(), ne.copy(I).multiplyScalar(ce).floor(), re = de;
			if (n !== 0 && (r = O), z.bindFramebuffer(R.FRAMEBUFFER, r) && z.drawBuffers(e, r), z.viewport(te), z.scissor(ne), z.setScissorTest(re), i) {
				let r = B.get(e.texture);
				R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_CUBE_MAP_POSITIVE_X + t, r.__webglTexture, n);
			} else if (a) {
				let r = t;
				for (let t = 0; t < e.textures.length; t++) {
					let i = B.get(e.textures[t]);
					R.framebufferTextureLayer(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0 + t, i.__webglTexture, n, r);
				}
			} else if (e !== null && n !== 0) {
				let t = B.get(e.texture);
				R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, t.__webglTexture, n);
			}
			P = -1;
		};
		function gt(e) {
			let t = B.get(e);
			return (t.__readFormat !== e.format || t.__readType !== e.type) && (t.__readFormat = e.format, t.__readType = e.type, t.__formatReadable = Ce.textureFormatReadable(e.format), t.__typeReadable = Ce.textureTypeReadable(e.type)), t;
		}
		this.readRenderTargetPixels = function(e, t, n, r, i, a, o, s = 0) {
			if (!(e && e.isWebGLRenderTarget)) {
				K("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
				return;
			}
			let c = B.get(e).__webglFramebuffer;
			if (e.isWebGLCubeRenderTarget && o !== void 0 && (c = c[o], Array.isArray(c) && (c = c[0])), c) {
				z.bindFramebuffer(R.FRAMEBUFFER, c);
				try {
					let o = e.textures[s], c = o.format, l = o.type;
					e.textures.length > 1 && R.readBuffer(R.COLOR_ATTACHMENT0 + s);
					let u = gt(o);
					if (u.__formatReadable === !1) {
						K("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
						return;
					}
					if (u.__typeReadable === !1) {
						K("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
						return;
					}
					t >= 0 && t <= e.width - r && n >= 0 && n <= e.height - i && R.readPixels(t, n, r, i, Be.convert(c), Be.convert(l), a);
				} finally {
					let e = N === null ? null : B.get(N).__webglFramebuffer;
					z.bindFramebuffer(R.FRAMEBUFFER, e);
				}
			}
		}, this.readRenderTargetPixelsAsync = async function(e, t, n, r, i, a, o, s = 0) {
			if (!(e && e.isWebGLRenderTarget)) throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
			let c = B.get(e).__webglFramebuffer;
			if (e.isWebGLCubeRenderTarget && o !== void 0 && (c = c[o], Array.isArray(c) && (c = c[0])), c) {
				if (t >= 0 && t <= e.width - r && n >= 0 && n <= e.height - i) {
					z.bindFramebuffer(R.FRAMEBUFFER, c);
					let o = e.textures[s], l = o.format, u = o.type;
					e.textures.length > 1 && R.readBuffer(R.COLOR_ATTACHMENT0 + s);
					let d = gt(o);
					if (d.__formatReadable === !1) throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
					if (d.__typeReadable === !1) throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
					let f = R.createBuffer();
					R.bindBuffer(R.PIXEL_PACK_BUFFER, f), R.bufferData(R.PIXEL_PACK_BUFFER, a.byteLength, R.STREAM_READ), R.readPixels(t, n, r, i, Be.convert(l), Be.convert(u), 0), R.bindBuffer(R.PIXEL_PACK_BUFFER, null);
					let p = N === null ? null : B.get(N).__webglFramebuffer;
					z.bindFramebuffer(R.FRAMEBUFFER, p);
					let m = R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE, 0);
					return R.flush(), await _o(R, m, 4), R.bindBuffer(R.PIXEL_PACK_BUFFER, f), R.getBufferSubData(R.PIXEL_PACK_BUFFER, 0, a), R.bindBuffer(R.PIXEL_PACK_BUFFER, null), R.deleteBuffer(f), R.deleteSync(m), a;
				}
				throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
			}
		}, this.copyFramebufferToTexture = function(e, t = null, n = 0) {
			let r = 2 ** -n, i = Math.floor(e.image.width * r), a = Math.floor(e.image.height * r), o = t === null ? 0 : t.x, s = t === null ? 0 : t.y;
			Te.setTexture2D(e, 0), R.copyTexSubImage2D(R.TEXTURE_2D, n, 0, 0, o, s, i, a), z.unbindTexture();
		}, this.copyTextureToTexture = function(e, t, n = null, r = null, i = 0, a = 0) {
			let o, s, c, l, u, d, f, p, m, h = e.isCompressedTexture ? e.mipmaps[a] : e.image;
			if (n !== null) o = n.max.x - n.min.x, s = n.max.y - n.min.y, c = n.isBox3 ? n.max.z - n.min.z : 1, l = n.min.x, u = n.min.y, d = n.isBox3 ? n.min.z : 0;
			else {
				let t = 2 ** -i;
				o = Math.floor(h.width * t), s = Math.floor(h.height * t), c = e.isDataArrayTexture ? h.depth : e.isData3DTexture ? Math.floor(h.depth * t) : 1, l = 0, u = 0, d = 0;
			}
			r === null ? (f = 0, p = 0, m = 0) : (f = r.x, p = r.y, m = r.z);
			let g = Be.convert(t.format), _ = Be.convert(t.type), v;
			t.isData3DTexture ? (Te.setTexture3D(t, 0), v = R.TEXTURE_3D) : t.isDataArrayTexture || t.isCompressedArrayTexture ? (Te.setTexture2DArray(t, 0), v = R.TEXTURE_2D_ARRAY) : (Te.setTexture2D(t, 0), v = R.TEXTURE_2D), z.activeTexture(R.TEXTURE0), z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL, t.flipY), z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t.premultiplyAlpha), z.pixelStorei(R.UNPACK_ALIGNMENT, t.unpackAlignment);
			let y = z.getParameter(R.UNPACK_ROW_LENGTH), b = z.getParameter(R.UNPACK_IMAGE_HEIGHT), x = z.getParameter(R.UNPACK_SKIP_PIXELS), S = z.getParameter(R.UNPACK_SKIP_ROWS), C = z.getParameter(R.UNPACK_SKIP_IMAGES);
			z.pixelStorei(R.UNPACK_ROW_LENGTH, h.width), z.pixelStorei(R.UNPACK_IMAGE_HEIGHT, h.height), z.pixelStorei(R.UNPACK_SKIP_PIXELS, l), z.pixelStorei(R.UNPACK_SKIP_ROWS, u), z.pixelStorei(R.UNPACK_SKIP_IMAGES, d);
			let w = e.isDataArrayTexture || e.isData3DTexture, T = t.isDataArrayTexture || t.isData3DTexture;
			if (e.isDepthTexture) {
				let n = B.get(e), r = B.get(t), h = B.get(n.__renderTarget), g = B.get(r.__renderTarget);
				z.bindFramebuffer(R.READ_FRAMEBUFFER, h.__webglFramebuffer), z.bindFramebuffer(R.DRAW_FRAMEBUFFER, g.__webglFramebuffer);
				for (let n = 0; n < c; n++) w && (R.framebufferTextureLayer(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, B.get(e).__webglTexture, i, d + n), R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, B.get(t).__webglTexture, a, m + n)), R.blitFramebuffer(l, u, l + o, u + s, f, p, f + o, p + s, R.DEPTH_BUFFER_BIT, R.NEAREST);
				z.bindFramebuffer(R.READ_FRAMEBUFFER, null), z.bindFramebuffer(R.DRAW_FRAMEBUFFER, null);
			} else if (i !== 0 || e.isRenderTargetTexture || B.has(e)) {
				let n = B.get(e), r = B.get(t);
				z.bindFramebuffer(R.READ_FRAMEBUFFER, k), z.bindFramebuffer(R.DRAW_FRAMEBUFFER, A);
				for (let e = 0; e < c; e++) w ? R.framebufferTextureLayer(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, n.__webglTexture, i, d + e) : R.framebufferTexture2D(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, n.__webglTexture, i), T ? R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, r.__webglTexture, a, m + e) : R.framebufferTexture2D(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, r.__webglTexture, a), i === 0 ? T ? R.copyTexSubImage3D(v, a, f, p, m + e, l, u, o, s) : R.copyTexSubImage2D(v, a, f, p, l, u, o, s) : R.blitFramebuffer(l, u, l + o, u + s, f, p, f + o, p + s, R.COLOR_BUFFER_BIT, R.NEAREST);
				z.bindFramebuffer(R.READ_FRAMEBUFFER, null), z.bindFramebuffer(R.DRAW_FRAMEBUFFER, null);
			} else T ? e.isDataTexture || e.isData3DTexture ? R.texSubImage3D(v, a, f, p, m, o, s, c, g, _, h.data) : t.isCompressedArrayTexture ? R.compressedTexSubImage3D(v, a, f, p, m, o, s, c, g, h.data) : R.texSubImage3D(v, a, f, p, m, o, s, c, g, _, h) : e.isDataTexture ? R.texSubImage2D(R.TEXTURE_2D, a, f, p, o, s, g, _, h.data) : e.isCompressedTexture ? R.compressedTexSubImage2D(R.TEXTURE_2D, a, f, p, h.width, h.height, g, h.data) : R.texSubImage2D(R.TEXTURE_2D, a, f, p, o, s, g, _, h);
			z.pixelStorei(R.UNPACK_ROW_LENGTH, y), z.pixelStorei(R.UNPACK_IMAGE_HEIGHT, b), z.pixelStorei(R.UNPACK_SKIP_PIXELS, x), z.pixelStorei(R.UNPACK_SKIP_ROWS, S), z.pixelStorei(R.UNPACK_SKIP_IMAGES, C), a === 0 && t.generateMipmaps === !0 && t.mipmapsAutoUpdate === !0 && R.generateMipmap(v), z.unbindTexture();
		}, this.initRenderTarget = function(e) {
			B.get(e).__webglFramebuffer === void 0 && Te.setupRenderTarget(e);
		}, this.initTexture = function(e) {
			e.isCubeTexture ? Te.setTextureCube(e, 0) : e.isData3DTexture ? Te.setTexture3D(e, 0) : e.isDataArrayTexture || e.isCompressedArrayTexture ? Te.setTexture2DArray(e, 0) : Te.setTexture2D(e, 0), z.unbindTexture();
		}, this.resetState = function() {
			j = 0, M = 0, N = null, z.reset(), Ve.reset();
		}, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	get coordinateSystem() {
		return so;
	}
	get outputColorSpace() {
		return this._outputColorSpace;
	}
	set outputColorSpace(e) {
		this._outputColorSpace = e;
		let t = this.getContext();
		t.drawingBufferColorSpace = ts._getDrawingBufferColorSpace(e), t.unpackColorSpace = ts._getUnpackColorSpace();
	}
};
// node_modules/three/examples/jsm/utils/BufferGeometryUtils.js
function Og(e, t = !1) {
	let n = e[0].index !== null, r = new Set(Object.keys(e[0].attributes)), i = new Set(Object.keys(e[0].morphAttributes)), a = {}, o = {}, s = e[0].morphTargetsRelative, c = new qc();
	c.morphTargetsRelative = s;
	let l = 0;
	for (let u = 0; u < e.length; ++u) {
		let d = e[u], f = 0, p = 0;
		if (n !== (d.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
		for (let e in d.attributes) {
			if (!r.has(e)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". All geometries must have compatible attributes; make sure \"" + e + "\" attribute exists among all geometries, or in none of them."), null;
			a[e] === void 0 && (a[e] = []), a[e].push(d.attributes[e]), f++;
		}
		if (f !== r.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". Make sure all geometries have the same number of attributes."), null;
		if (s !== d.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
		for (let t in d.morphAttributes) {
			if (!i.has(t)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ".  .morphAttributes must be consistent throughout all geometries."), null;
			if (d.morphAttributes[t].length !== e[0].morphAttributes[t].length) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". All geometries must have the same number of morph targets for the \"" + t + "\" morph attribute."), null;
			o[t] === void 0 && (o[t] = []), o[t].push(d.morphAttributes[t]), p++;
		}
		if (p !== i.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". Make sure all geometries have the same number of morph attributes."), null;
		if (t) {
			let e;
			if (n) e = d.index.count;
			else if (d.attributes.position !== void 0) e = d.attributes.position.count;
			else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". The geometry must have either an index or a position attribute"), null;
			c.addGroup(l, e, u), l += e;
		}
	}
	if (n) {
		let t = 0, n = [];
		for (let r = 0; r < e.length; ++r) {
			let i = e[r].index;
			for (let e = 0; e < i.count; ++e) n.push(i.getX(e) + t);
			t += e[r].attributes.position.count;
		}
		c.setIndex(n);
	}
	for (let e in a) {
		let t = kg(a[e]);
		if (!t) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + e + " attribute."), null;
		c.setAttribute(e, t);
	}
	for (let e in o) {
		let t = o[e][0].length;
		if (t !== 0) {
			c.morphAttributes = c.morphAttributes || {}, c.morphAttributes[e] = [];
			for (let n = 0; n < t; ++n) {
				let t = [];
				for (let r = 0; r < o[e].length; ++r) t.push(o[e][r][n]);
				let r = kg(t);
				if (!r) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + e + " morphAttribute."), null;
				c.morphAttributes[e].push(r);
			}
		}
	}
	return c;
}
function kg(e) {
	let t, n, r, i = -1, a = 0;
	for (let o = 0; o < e.length; ++o) {
		let s = e[o];
		if (t === void 0 && (t = s.array.constructor), t !== s.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
		if (n === void 0 && (n = s.itemSize), n !== s.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
		if (r === void 0 && (r = s.normalized), r !== s.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
		if (i === -1 && (i = s.gpuType), i !== s.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
		a += s.count * n;
	}
	let o = new t(a), s = new Nc(o, n, r), c = 0;
	for (let t = 0; t < e.length; ++t) {
		let r = e[t];
		if (r.isInterleavedBufferAttribute) {
			let e = c / n;
			for (let t = 0, i = r.count; t < i; t++) for (let i = 0; i < n; i++) {
				let n = r.getComponent(t, i);
				s.setComponent(t + e, i, n);
			}
		} else o.set(r.array, c);
		c += r.count * n;
	}
	return i !== void 0 && (s.gpuType = i), s;
}
function Ag(e, t = 1e-4) {
	t = Math.max(t, 2 ** -52);
	let n = {}, r = e.getIndex(), i = e.getAttribute("position"), a = r ? r.count : i.count, o = 0, s = Object.keys(e.attributes), c = [], l = /* @__PURE__ */ new Map(), u = [], d = [
		"getX",
		"getY",
		"getZ",
		"getW"
	], f = t * .5, p = 10 ** Math.log10(1 / t), m = f * p;
	for (let t = 0; t < a; t++) {
		let i = r ? r.getX(t) : t, a = "";
		for (let t = 0, n = s.length; t < n; t++) {
			let n = s[t], r = e.getAttribute(n), o = r.itemSize;
			for (let e = 0; e < o; e++) a += `${Math.trunc(r[d[e]](i) * p + m)},`;
		}
		a in n ? u.push(n[a]) : (c.push(i), n[a] = o, u.push(o), o++);
	}
	let h = e.clone();
	for (let t in e.attributes) h.setAttribute(t, jg(e.attributes[t], c, l));
	for (let t in e.morphAttributes) h.morphAttributes[t] = e.morphAttributes[t].map((e) => jg(e, c, l));
	return h.setIndex(u), h;
}
function jg(e, t, n = /* @__PURE__ */ new Map()) {
	let r = e.isInterleavedBufferAttribute, i = r ? e.data : e, a = r ? i.stride : e.itemSize, o = r ? n.get(i) : void 0;
	if (o === void 0) {
		let s = new i.array.constructor(t.length * a);
		for (let e = 0; e < t.length; e++) for (let n = 0; n < a; n++) s[e * a + n] = i.array[t[e] * a + n];
		o = r ? new i.constructor(s, a, i.meshPerAttribute) : new e.constructor(s, e.itemSize, e.normalized, e.meshPerAttribute), o.setUsage(i.usage), r && n.set(i, o);
	}
	let s = r ? new e.constructor(o, e.itemSize, e.offset, e.normalized) : o;
	return s.name = e.name, r || (s.gpuType = e.gpuType), s;
}
// src/scene3d/build.ts
var $ = (e, t, n) => new J(e, t, -n), Mg = new J(0, 1, 0), Ng = class {
	parts = /* @__PURE__ */ new Map();
	add(e, t) {
		let n = t.index ? t.toNonIndexed() : t;
		n.getAttribute("uv") || n.setAttribute("uv", new Z(new Float32Array(n.getAttribute("position").count * 2), 2));
		let r = this.parts.get(e);
		r || this.parts.set(e, r = []), r.push(n);
	}
	box(e, t, n, r, i, a, o) {
		let s = n - t, c = i - r, l = o - a, u = new Du(s, c, l);
		Pg(u, s, c, l), u.translate((t + n) / 2, (r + i) / 2, -(a + o) / 2), this.add(e, u);
	}
	poly(e, t, n) {
		let r = [], i = [];
		for (let e = 1; e < t.length - 1; e++) for (let a of [
			t[0],
			t[e],
			t[e + 1]
		]) r.push(a.x, a.y, a.z), i.push(...n(a));
		let a = new qc();
		a.setAttribute("position", new Z(r, 3)), a.setAttribute("uv", new Z(i, 2)), a.computeVertexNormals(), this.add(e, a);
	}
	rod(e, t, n, r, i = r, a = 8) {
		let o = n.clone().sub(t), s = new Ou(i, r, o.length(), a, 1, !1);
		s.applyQuaternion(new Jo().setFromUnitVectors(Mg, o.normalize())), s.translate((t.x + n.x) / 2, (t.y + n.y) / 2, (t.z + n.z) / 2), this.add(e, s);
	}
	beam(e, t, n, r, i) {
		let a = n.clone().sub(t), o = new Du(r, a.length(), i);
		o.applyQuaternion(new Jo().setFromUnitVectors(Mg, a.normalize())), o.translate((t.x + n.x) / 2, (t.y + n.y) / 2, (t.z + n.z) / 2), this.add(e, o);
	}
	build(e = !0, t = !0) {
		let n = new Gs();
		for (let [r, i] of this.parts) {
			let a = new Ll(Og(i, !1), r);
			a.castShadow = e, a.receiveShadow = t, n.add(a);
			for (let e of i) e.dispose();
		}
		return this.parts.clear(), n;
	}
};
function Pg(e, t, n, r) {
	let i = e.getAttribute("uv"), a = [
		[r, n],
		[r, n],
		[t, r],
		[t, r],
		[t, n],
		[t, n]
	];
	for (let e = 0; e < 6; e++) for (let t = 0; t < 4; t++) {
		let n = e * 4 + t;
		i.setXY(n, i.getX(n) * a[e][0], i.getY(n) * a[e][1]);
	}
	i.needsUpdate = !0;
}
// node_modules/three/examples/jsm/postprocessing/Pass.js
var Fg = new Xf(-1, 1, 1, -1, 0, 1), Ig = new class extends qc {
	constructor() {
		super(), this.setAttribute("position", new Z([
			-1,
			3,
			0,
			-1,
			-1,
			0,
			3,
			-1,
			0
		], 3)), this.setAttribute("uv", new Z([
			0,
			2,
			0,
			0,
			2,
			0
		], 2));
	}
}(), Lg = class {
	constructor(e) {
		this._mesh = new Ll(Ig, e);
	}
	dispose() {
		this._mesh.geometry.dispose();
	}
	render(e) {
		e.render(this._mesh, Fg);
	}
	get material() {
		return this._mesh.material;
	}
	set material(e) {
		this._mesh.material = e;
	}
}, Rg = new X(1, 1, 1), zg = "\n  varying vec2 vUv;\n  void main() {\n    vUv = uv;\n    gl_Position = vec4(position.xy, 0.0, 1.0);\n  }\n", Bg = 5, Vg = class {
	target;
	mips = [];
	quad = new Lg();
	size = new q();
	bright = new of({
		uniforms: {
			tInput: { value: null },
			texel: { value: new q() },
			threshold: { value: 1 }
		},
		vertexShader: zg,
		fragmentShader: "\n      uniform sampler2D tInput;\n      uniform vec2 texel;\n      uniform float threshold;\n      varying vec2 vUv;\n      void main() {\n        vec3 c = 0.25 * (\n          texture2D(tInput, vUv + texel * vec2(-1.0, -1.0)).rgb + texture2D(tInput, vUv + texel * vec2(1.0, -1.0)).rgb +\n          texture2D(tInput, vUv + texel * vec2(-1.0, 1.0)).rgb + texture2D(tInput, vUv + texel * vec2(1.0, 1.0)).rgb);\n        float peak = max(c.r, max(c.g, c.b));\n        float knee = threshold * 0.5;\n        float soft = clamp(peak - threshold + knee, 0.0, 2.0 * knee);\n        soft = soft * soft / (4.0 * knee + 1e-4);\n        gl_FragColor = vec4(c * max(soft, peak - threshold) / max(peak, 1e-4), 1.0);\n      }\n    ",
		depthTest: !1,
		depthWrite: !1
	});
	down = new of({
		uniforms: {
			tInput: { value: null },
			texel: { value: new q() }
		},
		vertexShader: zg,
		fragmentShader: "\n      uniform sampler2D tInput;\n      uniform vec2 texel;\n      varying vec2 vUv;\n      void main() {\n        gl_FragColor = 0.25 * (\n          texture2D(tInput, vUv + texel * vec2(-1.0, -1.0)) + texture2D(tInput, vUv + texel * vec2(1.0, -1.0)) +\n          texture2D(tInput, vUv + texel * vec2(-1.0, 1.0)) + texture2D(tInput, vUv + texel * vec2(1.0, 1.0)));\n      }\n    ",
		depthTest: !1,
		depthWrite: !1
	});
	up = new of({
		uniforms: {
			tInput: { value: null },
			texel: { value: new q() },
			scatter: { value: .55 }
		},
		vertexShader: zg,
		fragmentShader: "\n      uniform sampler2D tInput;\n      uniform vec2 texel;\n      uniform float scatter;\n      varying vec2 vUv;\n      void main() {\n        vec4 s = texture2D(tInput, vUv) * 4.0;\n        s += (texture2D(tInput, vUv + vec2(texel.x, 0.0)) + texture2D(tInput, vUv - vec2(texel.x, 0.0)) +\n              texture2D(tInput, vUv + vec2(0.0, texel.y)) + texture2D(tInput, vUv - vec2(0.0, texel.y))) * 2.0;\n        s += texture2D(tInput, vUv + texel) + texture2D(tInput, vUv - texel) +\n             texture2D(tInput, vUv + vec2(texel.x, -texel.y)) + texture2D(tInput, vUv - vec2(texel.x, -texel.y));\n        // Each coarser level adds less, so the glow stays close round the light.\n        gl_FragColor = s / 16.0 * scatter;\n      }\n    ",
		blending: 2,
		depthTest: !1,
		depthWrite: !1
	});
	final = new of({
		uniforms: {
			tColor: { value: null },
			tDepth: { value: null },
			tBloom: { value: null },
			texel: { value: new q() },
			cameraNear: { value: .1 },
			cameraFar: { value: 1e3 },
			focus: { value: 15 },
			blur: { value: 0 },
			bloom: { value: 0 },
			vignette: { value: 0 },
			grain: { value: 0 },
			seed: { value: 0 },
			lift: { value: new X(0, 0, 0) },
			balance: { value: new X(1, 1, 1) },
			gain: { value: new X(1, 1, 1) },
			saturation: { value: 1 }
		},
		vertexShader: zg,
		fragmentShader: "\n      #include <packing>\n      uniform sampler2D tColor;\n      uniform sampler2D tDepth;\n      uniform sampler2D tBloom;\n      uniform vec2 texel;\n      uniform float cameraNear;\n      uniform float cameraFar;\n      uniform float focus;\n      uniform float blur;\n      uniform float bloom;\n      uniform float vignette;\n      uniform float grain;\n      uniform float seed;\n      uniform vec3 lift;\n      uniform vec3 balance;\n      uniform vec3 gain;\n      uniform float saturation;\n      varying vec2 vUv;\n\n      float coc(vec2 uv) {\n        float z = -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, cameraNear, cameraFar);\n        return blur * min(abs(1.0 - focus / z), 1.5);\n      }\n\n      void main() {\n        vec3 color = texture2D(tColor, vUv).rgb;\n        float radius = coc(vUv);\n        if (radius > 0.35) {\n          // A disc of taps on a golden-angle spiral; each counts only as far as its own blur reaches,\n          // so a sharp edge in front doesn't smear over what's behind it.\n          vec3 sum = color;\n          float weight = 1.0;\n          for (int i = 0; i < 12; i++) {\n            float r = sqrt((float(i) + 0.5) / 12.0) * radius;\n            float a = float(i) * 2.39996;\n            vec2 uv = vUv + vec2(cos(a), sin(a)) * r * texel;\n            float w = smoothstep(r - 0.75, r + 0.25, coc(uv));\n            sum += texture2D(tColor, uv).rgb * w;\n            weight += w;\n          }\n          color = sum / weight;\n        }\n        color += texture2D(tBloom, vUv).rgb * bloom;\n        color *= balance;\n\n        gl_FragColor = vec4(color, 1.0);\n        #include <tonemapping_fragment>\n        #include <colorspace_fragment>\n\n        vec3 c = gl_FragColor.rgb;\n        c = c * gain + lift * (1.0 - c);\n        float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));\n        c = mix(vec3(luma), c, saturation);\n        vec2 q = (vUv - 0.5) * vec2(1.0, 0.62);\n        c *= 1.0 - vignette * smoothstep(0.12, 0.62, dot(q, q) * 2.4);\n        float n = fract(sin(dot(gl_FragCoord.xy + seed, vec2(12.9898, 78.233))) * 43758.5453);\n        c += (n - 0.5) * grain * (1.0 - luma * 0.6);\n        gl_FragColor = vec4(c, 1.0);\n      }\n    ",
		depthTest: !1,
		depthWrite: !1
	});
	constructor(e) {
		this.target = new ms(1, 1, {
			type: Ji,
			samples: e,
			depthTexture: new wu(1, 1)
		});
		for (let e = 0; e < Bg; e++) this.mips.push(new ms(1, 1, {
			type: Ji,
			minFilter: Ri,
			magFilter: Ri,
			depthBuffer: !1
		}));
		this.up.blending = 2, this.down.blending = 0, this.bright.blending = 0;
	}
	setSize(e, t) {
		this.size.set(e, t), this.target.setSize(e, t);
		let n = e, r = t;
		for (let e of this.mips) n = Math.max(1, Math.round(n / 2)), r = Math.max(1, Math.round(r / 2)), e.setSize(n, r);
	}
	render(e, t, n, r, i) {
		e.setRenderTarget(this.target), e.render(t, n);
		let a = r.bloom > 0;
		if (a) {
			this.bright.uniforms.threshold.value = r.threshold, this.pass(e, this.bright, this.mips[0], this.target.texture, this.size.x, this.size.y);
			for (let t = 1; t < Bg; t++) this.pass(e, this.down, this.mips[t], this.mips[t - 1].texture, this.mips[t - 1].width, this.mips[t - 1].height);
			for (let t = 4; t > 0; t--) this.pass(e, this.up, this.mips[t - 1], this.mips[t].texture, this.mips[t].width, this.mips[t].height);
		}
		let o = this.final.uniforms, s = n;
		o.tColor.value = this.target.texture, o.tDepth.value = this.target.depthTexture, o.tBloom.value = this.mips[0].texture, o.texel.value.set(1 / this.size.x, 1 / this.size.y), o.cameraNear.value = s.near, o.cameraFar.value = s.far, o.focus.value = r.focus, o.blur.value = r.blur, o.bloom.value = a ? r.bloom : 0, o.vignette.value = r.vignette, o.grain.value = r.grain, o.seed.value = i, o.lift.value.copy(r.lift), o.balance.value.copy(r.balance ?? Rg), o.gain.value.copy(r.gain), o.saturation.value = r.saturation, e.toneMappingExposure = r.exposure, e.setRenderTarget(null), this.quad.material = this.final, this.quad.render(e);
	}
	pass(e, t, n, r, i, a) {
		t.uniforms.tInput.value = r, t.uniforms.texel.value.set(1 / i, 1 / a), this.quad.material = t, e.setRenderTarget(n), this.quad.render(e);
	}
	dispose() {
		this.target.depthTexture?.dispose(), this.target.dispose();
		for (let e of this.mips) e.dispose();
		for (let e of [
			this.bright,
			this.down,
			this.up,
			this.final
		]) e.dispose();
		this.quad.dispose();
	}
}, Hg = 14, Ug = class {
	group = new Gs();
	rain;
	snow;
	wind = new J();
	constructor() {
		let e = At(2024), t = () => {
			let t = 2.5 + e() ** 1.3 * 36;
			return $((e() * 2 - 1) * (t * .78 + 4), e() * Hg, t);
		}, n = [], r = [], i = [];
		for (let a = 0; a < 9e3; a++) {
			let a = t(), o = e();
			for (let e of [0, 1]) n.push(a.x, a.y, a.z), r.push(e), i.push(o);
		}
		let a = new qc();
		a.setAttribute("position", new Z(n, 3)), a.setAttribute("end", new Z(r, 1)), a.setAttribute("threshold", new Z(i, 1)), this.rain = new mu(a, new of({
			uniforms: {
				time: { value: 0 },
				velocity: { value: new J(0, -8.5, 0) },
				amount: { value: 0 },
				color: { value: new X(1, 1, 1) },
				opacity: { value: .3 }
			},
			vertexShader: `
        uniform float time;
        uniform vec3 velocity;
        uniform float amount;
        attribute float end;
        attribute float threshold;
        varying float vAlpha;
        ${Wg}
        void main() {
          if (threshold > amount) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vAlpha = 0.0; return; }
          vec3 p = fall(position, velocity, time);
          // A streak, as a camera's shutter would draw it.
          p -= velocity * 0.035 * end;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float d = -mv.z;
          vAlpha = smoothstep(1.2, 4.0, d) * (1.0 - smoothstep(22.0, 40.0, d)) * (1.0 - end * 0.75);
        }
      `,
			fragmentShader: "\n        uniform vec3 color;\n        uniform float opacity;\n        varying float vAlpha;\n        void main() { gl_FragColor = vec4(color, vAlpha * opacity); }\n      ",
			transparent: !0,
			depthWrite: !1
		}));
		let o = [], s = [], c = [];
		for (let n = 0; n < 7e3; n++) {
			let n = t();
			o.push(n.x, n.y, n.z), s.push(e()), c.push(e());
		}
		let l = new qc();
		l.setAttribute("position", new Z(o, 3)), l.setAttribute("threshold", new Z(s, 1)), l.setAttribute("phase", new Z(c, 1)), this.snow = new bu(l, new of({
			uniforms: {
				time: { value: 0 },
				velocity: { value: new J(0, -1.1, 0) },
				amount: { value: 0 },
				color: { value: new X(1, 1, 1) },
				scale: { value: 500 }
			},
			vertexShader: `
        uniform float time;
        uniform vec3 velocity;
        uniform float amount;
        uniform float scale;
        attribute float threshold;
        attribute float phase;
        varying float vAlpha;
        ${Wg}
        void main() {
          if (threshold > amount) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vAlpha = 0.0; return; }
          vec3 p = fall(position, velocity, time);
          // Flakes wander as they fall.
          p.x += sin(time * (0.9 + phase) + phase * 6.28) * 0.3;
          p.z += cos(time * (0.7 + phase * 0.6) + phase * 9.0) * 0.22;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float d = -mv.z;
          gl_PointSize = max(1.3, (0.03 + phase * 0.025) * scale / d);
          vAlpha = smoothstep(0.8, 2.5, d) * (1.0 - smoothstep(26.0, 42.0, d));
        }
      `,
			fragmentShader: "\n        uniform vec3 color;\n        varying float vAlpha;\n        void main() {\n          float d = length(gl_PointCoord - 0.5) * 2.0;\n          float a = smoothstep(1.0, 0.35, d) * vAlpha;\n          gl_FragColor = vec4(color, a * 0.9);\n        }\n      ",
			transparent: !0,
			depthWrite: !1
		}));
		for (let e of [this.rain, this.snow]) e.frustumCulled = !1, e.renderOrder = 2, e.visible = !1, this.group.add(e);
	}
	set(e, t, n, r) {
		this.wind.copy(n);
		let i = this.rain.material.uniforms;
		i.amount.value = e, i.velocity.value.set(n.x * .6, -8.5, n.z * .6), i.color.value.copy(r).multiplyScalar(1.25), this.rain.visible = e > 0;
		let a = this.snow.material.uniforms;
		a.amount.value = t, a.velocity.value.set(n.x * .5, -1.1, n.z * .5), a.color.value.copy(r).multiplyScalar(1.6), this.snow.visible = t > 0;
	}
	get active() {
		return this.rain.visible || this.snow.visible;
	}
	tick(e) {
		this.rain.material.uniforms.time.value = e, this.snow.material.uniforms.time.value = e;
	}
	setScale(e) {
		this.snow.material.uniforms.scale.value = e;
	}
	dispose() {
		for (let e of [this.rain, this.snow]) e.geometry.dispose(), e.material.dispose();
	}
}, Wg = `
  vec3 fall(vec3 seed, vec3 velocity, float time) {
    float speed = -velocity.y;
    float period = ${Hg.toFixed(1)} / speed;
    float t = mod(time + seed.y / speed, period);
    // Start upwind by half a fall, so the wind carries them across the view rather than out of it.
    vec3 start = vec3(seed.x, ${Hg.toFixed(1)} - 0.5, seed.z) - vec3(velocity.x, 0.0, velocity.z) * period * 0.5;
    return start + velocity * t;
  }
`, Gg = new J();
function Kg(e, t, n, r, i, a) {
	let o = 2 * Math.PI * i / 4, s = Math.max(a - 2 * i, 0), c = Math.PI / 4;
	Gg.copy(t), Gg[r] = 0, Gg.normalize();
	let l = .5 * o / (o + s), u = 1 - Gg.angleTo(e) / c;
	return Math.sign(Gg[n]) === 1 ? u * l : s / (o + s) + l + l * (1 - u);
}
var qg = class e extends Du {
	constructor(e = 1, t = 1, n = 1, r = 2, i = .1) {
		let a = r * 2 + 1;
		if (i = Math.min(e / 2, t / 2, n / 2, i), super(1, 1, 1, a, a, a), this.type = "RoundedBoxGeometry", this.parameters = {
			width: e,
			height: t,
			depth: n,
			segments: r,
			radius: i
		}, a === 1) return;
		let o = this.toNonIndexed();
		this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
		let s = new J(), c = new J(), l = new J(e, t, n).divideScalar(2).subScalar(i), u = this.attributes.position.array, d = this.attributes.normal.array, f = this.attributes.uv.array, p = u.length / 6, m = new J(), h = .5 / a;
		for (let r = 0, a = 0; r < u.length; r += 3, a += 2) switch (s.fromArray(u, r), c.copy(s), c.x -= Math.sign(c.x) * h, c.y -= Math.sign(c.y) * h, c.z -= Math.sign(c.z) * h, c.normalize(), u[r + 0] = l.x * Math.sign(s.x) + c.x * i, u[r + 1] = l.y * Math.sign(s.y) + c.y * i, u[r + 2] = l.z * Math.sign(s.z) + c.z * i, d[r + 0] = c.x, d[r + 1] = c.y, d[r + 2] = c.z, Math.floor(r / p)) {
			case 0:
				m.set(1, 0, 0), f[a + 0] = Kg(m, c, "z", "y", i, n), f[a + 1] = 1 - Kg(m, c, "y", "z", i, t);
				break;
			case 1:
				m.set(-1, 0, 0), f[a + 0] = 1 - Kg(m, c, "z", "y", i, n), f[a + 1] = 1 - Kg(m, c, "y", "z", i, t);
				break;
			case 2:
				m.set(0, 1, 0), f[a + 0] = 1 - Kg(m, c, "x", "z", i, e), f[a + 1] = Kg(m, c, "z", "x", i, n);
				break;
			case 3:
				m.set(0, -1, 0), f[a + 0] = 1 - Kg(m, c, "x", "z", i, e), f[a + 1] = 1 - Kg(m, c, "z", "x", i, n);
				break;
			case 4:
				m.set(0, 0, 1), f[a + 0] = 1 - Kg(m, c, "x", "y", i, e), f[a + 1] = 1 - Kg(m, c, "y", "x", i, t);
				break;
			case 5: m.set(0, 0, -1), f[a + 0] = Kg(m, c, "x", "y", i, e), f[a + 1] = 1 - Kg(m, c, "y", "x", i, t);
		}
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.depth, t.segments, t.radius);
	}
};
// src/scene3d/textures.ts
function Jg(e, t = e) {
	let n = document.createElement("canvas");
	return n.width = e, n.height = t, [n, n.getContext("2d", { willReadFrequently: !1 })];
}
function Yg(e) {
	return [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16));
}
function Xg(e, t, n, r, i = .5) {
	let a = new Float32Array(e * e), o = 1, s = 0;
	for (let c = 0; c < n; c++) {
		let n = t << c, l = At(r + c * 101), u = Float32Array.from({ length: n * n }, l);
		for (let t = 0; t < e; t++) {
			let r = t / e * n, i = Math.floor(r), s = Zg(r - i), c = i % n * n, l = (i + 1) % n * n;
			for (let r = 0; r < e; r++) {
				let i = r / e * n, d = Math.floor(i), f = Zg(i - d), p = d % n, m = (d + 1) % n, h = u[c + p] + (u[c + m] - u[c + p]) * f, g = u[l + p] + (u[l + m] - u[l + p]) * f;
				a[t * e + r] += (h + (g - h) * s) * o;
			}
		}
		s += o, o *= i;
	}
	for (let e = 0; e < a.length; e++) a[e] /= s;
	return a;
}
var Zg = (e) => e * e * (3 - 2 * e);
function Qg(e, t, n, r, i, a, o) {
	let s = e.createImageData(t, t), c = At(o);
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = (c() - .5) * a;
		s.data[e * 4] = r[0] + (i[0] - r[0]) * t + o, s.data[e * 4 + 1] = r[1] + (i[1] - r[1]) * t + o, s.data[e * 4 + 2] = r[2] + (i[2] - r[2]) * t + o, s.data[e * 4 + 3] = 255;
	}
	e.putImageData(s, 0, 0);
}
function $g(e, t, n = !0) {
	let r = new Cu(e);
	return r.wrapS = r.wrapT = Mi, r.colorSpace = n ? to : "", r.anisotropy = 8, r.repeat.set(1 / t[0], 1 / t[1]), r;
}
function e_(e, t) {
	return e.map((e) => Math.min(1, Math.max(0, .5 + (e - .5) * t)));
}
function t_(e, t, n = 1) {
	let [r, i] = Jg(512);
	Qg(i, 512, e_(Xg(512, 4, 6, n), 2.2), Yg(e), Yg(t), 18, n);
	let a = At(n + 9), [o, s, c] = Yg(e);
	i.lineCap = "round";
	for (let e = 0; e < 9e3; e++) {
		let e = a() * 512, t = a() * 512, n = .55 + a() * .75;
		i.strokeStyle = `rgba(${o * n | 0},${s * n | 0},${c * n | 0},${.35 + a() * .4})`, i.lineWidth = .8 + a(), i.beginPath(), i.moveTo(e, t), i.lineTo(e + (a() - .5) * 4, t - 3 - a() * 5), i.stroke();
	}
	return $g(r, [2, 2]);
}
function n_(e = 2) {
	let [t, n] = Jg(512);
	Qg(n, 512, e_(Xg(512, 3, 5, e), 1.6), [
		214,
		223,
		233
	], [
		246,
		249,
		252
	], 6, e);
	let r = At(e);
	for (let e = 0; e < 500; e++) n.fillStyle = `rgba(255,255,255,${.5 + r() * .5})`, n.fillRect(r() * 512, r() * 512, 1, 1);
	return $g(t, [4, 4]);
}
function r_(e, t = 3) {
	let [n, r] = Jg(512), i = Yg(e);
	Qg(r, 512, e_(Xg(512, 6, 5, t), 1.8), i.map((e) => e * .86), i.map((e) => e * 1.12), 26, t);
	let a = At(t + 1);
	for (let e = 0; e < 7e3; e++) {
		r.fillStyle = a() < .5 ? `rgba(200,200,195,${.15 + a() * .3})` : `rgba(10,10,12,${.2 + a() * .3})`;
		let e = .8 + a() * 1.6;
		r.fillRect(a() * 512, a() * 512, e, e);
	}
	return $g(n, [3, 3]);
}
function i_(e, t, n = 4) {
	let [r, i] = Jg(256), a = Yg(e);
	return Qg(i, 256, e_(Xg(256, 4, 5, n), 1.6), a.map((e) => e * .92), a.map((e) => e * 1.06), 14, n), i.fillStyle = "rgba(40,38,34,0.45)", i.fillRect(0, 0, 256, 2), i.fillRect(0, 0, 2, 256), $g(r, [t, t]);
}
function a_(e, t = 5) {
	let [n, r] = Jg(256), i = Yg(e);
	return Qg(r, 256, e_(Xg(256, 8, 4, t), 2), i.map((e) => e * .78), i.map((e) => e * 1.15), 30, t), $g(n, [1, 1]);
}
function o_(e, t = 6) {
	let n = 512 / 14, r = 512 / 6, [i, a] = Jg(512), [o, s] = Jg(512), [c, l, u] = Yg(e), d = At(t);
	Qg(a, 512, Xg(512, 16, 3, t), [
		c * .9,
		l * .9,
		u * .9
	], [
		c * 1.1,
		l * 1.1,
		u * 1.1
	], 30, t), s.fillStyle = "#808080", s.fillRect(0, 0, 512, 512);
	for (let e = 0; e < 14; e++) {
		let t = e * n, i = e % 2 * r * .5 + d() * 10;
		for (let e = -85.33333333333333; e < 597.3333333333334; e += r) {
			let o = .86 + d() * .26;
			a.fillStyle = `rgba(${c * o | 0},${l * o | 0},${u * o | 0},0.55)`, a.fillRect(e + i, t, 83.33333333333333, n), a.fillStyle = "rgba(0,0,0,0.5)", a.fillRect(e + i + r - 2, t + n * .35, 2, n * .65);
		}
		let o = a.createLinearGradient(0, t + n - 5, 0, t + n);
		o.addColorStop(0, "rgba(0,0,0,0)"), o.addColorStop(1, "rgba(0,0,0,0.45)"), a.fillStyle = o, a.fillRect(0, t + n - 5, 512, 5);
		let f = s.createLinearGradient(0, t, 0, t + n);
		f.addColorStop(0, "#606060"), f.addColorStop(1, "#d0d0d0"), s.fillStyle = f, s.fillRect(0, t, 512, n);
	}
	return [$g(i, [2, 2]), $g(o, [2, 2], !1)];
}
function s_(e = 7) {
	let [t, n] = Jg(256);
	n.fillStyle = "#cbbcae", n.fillRect(0, 0, 256, 256);
	let r = At(e), i = 256 / 4.4;
	for (let e = 0; e < 15; e++) {
		let t = e % 2 * i * .5;
		for (let a = -58.18181818181818; a < 256; a += i) {
			let i = .8 + r() * .35;
			n.fillStyle = `rgb(${142 * i | 0},${66 * i | 0},${50 * i | 0})`, n.fillRect(a + t + 1.5, e * 17.066666666666666 + 1.5, 55.18181818181818, 14.066666666666666);
		}
	}
	return $g(t, [1, 1]);
}
function c_(e = 8) {
	let [t, n] = Jg(256), r = At(e);
	for (let e = 0; e < 150; e++) {
		let e = r() * Math.PI * 2, t = Math.sqrt(r()) * 256 * .38, i = 128 + Math.cos(e) * t, a = 128 + Math.sin(e) * t, o = 9 + r() * 12, s = 150 + r() * 105;
		n.save(), n.translate(i, a), n.rotate(r() * Math.PI * 2), n.fillStyle = `rgb(${s | 0},${s | 0},${s | 0})`, n.beginPath(), n.ellipse(0, 0, o, o * .5, 0, 0, Math.PI * 2), n.fill(), n.restore();
	}
	let i = new Cu(t);
	return i.colorSpace = to, i.wrapS = i.wrapT = Ni, i;
}
function l_(e = 9) {
	let [t, n] = Jg(256), r = At(e);
	n.strokeStyle = "#d8d8d8", n.lineCap = "round";
	let i = (e, t, a, o, s, c) => {
		let l = e + Math.cos(a) * o, u = t + Math.sin(a) * o;
		if (n.lineWidth = s, n.beginPath(), n.moveTo(e, t), n.lineTo(l, u), n.stroke(), c !== 0) for (let e = 0; e < 3; e++) i(l, u, a + (r() - .5) * 1.4, o * (.6 + r() * .2), s * .7, c - 1);
	};
	for (let e = 0; e < 4; e++) i(256 * (.3 + r() * .4), 256, -Math.PI / 2 + (r() - .5) * .8, 71.68, 3, 5);
	let a = new Cu(t);
	return a.colorSpace = to, a;
}
function u_() {
	let [e, t] = Jg(128);
	t.translate(64, 64), t.scale(128 / 13, 128 / 13), t.strokeStyle = "#fff", t.lineWidth = 1.5, t.lineCap = "round", t.lineJoin = "round";
	for (let e of [
		"M-4.6 0.4A4.6 4.6 0 0 1 3.6 -2.9",
		"M1.4 -4.6L3.8 -2.8L1.2 -1.4",
		"M4.6 -0.4A4.6 4.6 0 0 1 -3.6 2.9",
		"M-1.4 4.6L-3.8 2.8L-1.2 1.4"
	]) t.stroke(new Path2D(e));
	let n = new Cu(e);
	return n.colorSpace = to, n;
}
function d_() {
	let [e, t] = Jg(128);
	t.translate(64, 64), t.scale(128 / 13, 128 / 13), t.fillStyle = "#fff", t.fill(new Path2D("M-4.5 4C-5 -3 0 -5.5 5 -5.5C5 1 1 4.6 -4.5 4Z"));
	let n = new Cu(e);
	return n.colorSpace = to, n;
}
function f_() {
	let [e, t] = Jg(64, 128), n = t.createRadialGradient(32, 60, 4, 32, 64, 70);
	n.addColorStop(0, "#fff0c8"), n.addColorStop(.6, "#ffc46a"), n.addColorStop(1, "#d9822e"), t.fillStyle = n, t.fillRect(0, 0, 64, 128), t.fillStyle = "rgba(150,70,20,0.55)", t.fillRect(0, 0, 11, 128), t.fillRect(53, 0, 11, 128);
	let r = new Cu(e);
	return r.colorSpace = to, r;
}
function p_() {
	let [e, t] = Jg(128), n = t.createRadialGradient(64, 64, 10, 64, 64, 64);
	n.addColorStop(0, "rgba(220,228,255,0.5)"), n.addColorStop(.35, "rgba(170,185,230,0.12)"), n.addColorStop(1, "rgba(170,185,230,0)"), t.fillStyle = n, t.fillRect(0, 0, 128, 128), t.fillStyle = "#f4f1e6", t.beginPath(), t.arc(64, 64, 15, 0, Math.PI * 2), t.fill(), t.fillStyle = "rgba(150,145,130,0.35)";
	for (let [e, n, r] of [
		[
			59,
			60,
			4
		],
		[
			68,
			67,
			3
		],
		[
			62,
			70,
			2.5
		],
		[
			70,
			58,
			2
		]
	]) t.beginPath(), t.arc(e, n, r, 0, Math.PI * 2), t.fill();
	let r = new Cu(e);
	return r.colorSpace = to, r;
}
function m_(e = 10) {
	let [t, n] = Jg(128);
	Qg(n, 128, e_(Xg(128, 3, 4, e, .55), 1.8), [
		0,
		0,
		0
	], [
		255,
		255,
		255
	], 0, e);
	let r = $g(t, [1, 1], !1);
	return r.repeat.set(1, 1), r;
}
function h_() {
	let [e, t] = Jg(64), n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
	n.addColorStop(0, "rgba(255,255,255,1)"), n.addColorStop(.45, "rgba(255,255,255,0.6)"), n.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = n, t.fillRect(0, 0, 64, 64);
	let r = new Cu(e);
	return r.wrapS = r.wrapT = Ni, r;
}
function g_(e, t = 11) {
	let n = 512 / 14, [r, i] = Jg(512), [a, o] = Jg(512), [s, c, l] = Yg(e), u = At(t);
	Qg(i, 512, Xg(512, 32, 3, t), [
		s * .95,
		c * .95,
		l * .95
	], [
		s * 1.04,
		c * 1.04,
		l * 1.04
	], 10, t), o.fillStyle = "#808080", o.fillRect(0, 0, 512, 512);
	for (let e = 0; e < 14; e++) {
		let t = e * n, r = -u() * 40;
		for (; r < 512;) {
			let e = 22 + u() * 60, a = .94 + u() * .1;
			i.fillStyle = `rgba(${s * a | 0},${c * a | 0},${l * a | 0},0.6)`, i.fillRect(r, t, e - 1.5, n), i.fillStyle = "rgba(40,40,40,0.45)", i.fillRect(r + e - 1.5, t, 1.5, n), o.fillStyle = "#404040", o.fillRect(r + e - 1.5, t, 1.5, n), r += e;
		}
		let a = i.createLinearGradient(0, t + n - 5, 0, t + n);
		a.addColorStop(0, "rgba(0,0,0,0)"), a.addColorStop(1, "rgba(0,0,0,0.42)"), i.fillStyle = a, i.fillRect(0, t + n - 5, 512, 5), i.fillStyle = "rgba(255,255,255,0.12)", i.fillRect(0, t, 512, 1.5);
		let d = o.createLinearGradient(0, t, 0, t + n);
		d.addColorStop(0, "#585858"), d.addColorStop(1, "#c8c8c8"), o.globalCompositeOperation = "multiply", o.fillStyle = d, o.fillRect(0, t, 512, n), o.globalCompositeOperation = "source-over";
	}
	return [$g(r, [2, 2]), $g(a, [2, 2], !1)];
}
function __(e) {
	let [t, n] = Jg(64, 64), [r, i] = Jg(64, 64), [a, o, s] = Yg(e);
	for (let e = 0; e < 64; e++) {
		let t = e < 3 ? 1.35 : e < 5 ? .7 : .97 + Math.sin(e / 64 * Math.PI) * .05;
		n.fillStyle = `rgb(${Math.min(255, a * t) | 0},${Math.min(255, o * t) | 0},${Math.min(255, s * t) | 0})`, n.fillRect(e, 0, 1, 64);
		let r = e < 3 ? 255 : e < 5 ? 60 : 128 + Math.sin(e / 64 * Math.PI) * 18;
		i.fillStyle = `rgb(${r | 0},${r | 0},${r | 0})`, i.fillRect(e, 0, 1, 64);
	}
	return [$g(t, [.45, 1]), $g(r, [.45, 1], !1)];
}
function v_(e = 12) {
	let [t, n] = Jg(512);
	Qg(n, 512, e_(Xg(512, 8, 4, e), 1.4), [
		118,
		116,
		110
	], [
		150,
		148,
		142
	], 20, e);
	let r = At(e + 1);
	for (let e = 0; e < 16e3; e++) {
		let e = r() * 512, t = r() * 512, i = 1.2 + r() * 3.2, a = r(), o = a < .12 ? 70 + r() * 30 : a > .85 ? 205 + r() * 40 : 140 + r() * 50, s = (r() - .5) * 14;
		n.fillStyle = `rgb(${o + s | 0},${o | 0},${o - s * .6 | 0})`, n.beginPath(), n.ellipse(e, t, i, i * (.6 + r() * .4), r() * Math.PI, 0, Math.PI * 2), n.fill(), n.fillStyle = "rgba(255,255,255,0.18)", n.fillRect(e - i * .4, t - i * .5, i * .5, i * .3);
	}
	return $g(t, [1.6, 1.6]);
}
function y_(e = 13) {
	let [t, n] = Jg(512);
	Qg(n, 512, e_(Xg(512, 6, 5, e), 1.8), [
		62,
		48,
		36
	], [
		112,
		92,
		70
	], 22, e);
	let r = At(e + 2);
	for (let e = 0; e < 5e3; e++) {
		let e = r() * 512, t = r() * 512, i = r();
		n.fillStyle = i < .15 ? "rgba(80,92,52,0.5)" : i < .6 ? `rgba(${120 + r() * 50 | 0},${86 + r() * 30 | 0},${50 + r() * 20 | 0},0.55)` : "rgba(40,30,22,0.45)", n.beginPath(), n.ellipse(e, t, 2 + r() * 3, 1 + r() * 1.6, r() * Math.PI, 0, Math.PI * 2), n.fill();
	}
	return $g(t, [3, 3]);
}
function b_(e, t = 40) {
	let [n, r] = Jg(256), [i, a] = Jg(256), [o, s, c] = Yg(e), l = e_(Xg(256, 3, 4, t), 1.8), u = e_(Xg(256, 6, 4, t + 7), 3.2), d = Xg(256, 32, 2, t + 3), f = At(t + 11), p = r.createImageData(256, 256), m = a.createImageData(256, 256);
	for (let e = 0; e < 65536; e++) {
		let t = f(), n = t < .07 ? .55 : t > .94 ? 1.28 : .93 + (t - .5) * .16, r = .78 + l[e] * .34, [i, a, h] = [
			o * n * r,
			s * n * r,
			c * n * r
		], g = Math.max(0, u[e] - .62) * 2.6;
		if (g > 0) {
			let e = Math.min(1, g) * .6;
			i += (176 - i) * e, a += (182 - a) * e, h += (160 - h) * e;
		}
		p.data[e * 4] = i, p.data[e * 4 + 1] = a, p.data[e * 4 + 2] = h, p.data[e * 4 + 3] = 255, m.data[e * 4] = m.data[e * 4 + 1] = m.data[e * 4 + 2] = (d[e] * .7 + l[e] * .3 + g * .15) * 255, m.data[e * 4 + 3] = 255;
	}
	return r.putImageData(p, 0, 0), a.putImageData(m, 0, 0), [$g(n, [1, 1]), $g(i, [1, 1], !1)];
}
function x_(e = 61) {
	let [t, n] = Jg(256), [r, i] = Jg(256), [a, o, s] = Yg("#8e8f89"), c = e_(Xg(256, 3, 3, e), 1.5), l = e_(Xg(256, 12, 3, e + 5), .45), u = Xg(256, 48, 2, e + 9), d = At(e + 13), f = n.createImageData(256, 256), p = i.createImageData(256, 256);
	for (let e = 0; e < 65536; e++) {
		let t = d(), n = t < .2 ? .32 : t > .92 ? 1.25 : .95 + (t - .5) * .16, r = (.84 + c[e] * .28) * n;
		f.data[e * 4] = a * r, f.data[e * 4 + 1] = o * r, f.data[e * 4 + 2] = s * r, f.data[e * 4 + 3] = 255;
		let i = Math.min(1, Math.max(0, (l[e] - .38) * 3.2));
		p.data[e * 4] = p.data[e * 4 + 1] = p.data[e * 4 + 2] = (i * .7 + u[e] * .3) * 255, p.data[e * 4 + 3] = 255;
	}
	return n.putImageData(f, 0, 0), i.putImageData(p, 0, 0), [$g(t, [1, 1]), $g(r, [1, 1], !1)];
}
// src/scene3d/props.ts
function S_(e) {
	if (e !== "none") return e === "recycle" ? u_() : d_();
}
function C_(e) {
	return e.traverse((e) => {
		e.castShadow = !0, e.receiveShadow = !0;
	}), e;
}
function w_(e, t, n, r = 5, i = 56) {
	let a = new Ou(1, 1, 1, i, 6, !0, Math.PI, Math.PI * 2), o = a.getAttribute("position"), s = 2 / r;
	for (let r = 0; r < o.count; r++) {
		let i = o.getY(r) + .5, a = Math.atan2(o.getZ(r), o.getX(r)), c = Math.cos(a), l = Math.sin(a), u = (e[0] + (t[0] - e[0]) * i) / 2, d = (e[1] + (t[1] - e[1]) * i) / 2;
		o.setXYZ(r, u * Math.sign(c) * Math.abs(c) ** s, i * n, d * Math.sign(l) * Math.abs(l) ** s);
	}
	return a.computeVertexNormals(), a;
}
function T_(e, t, n = 0, r = 0, i = 0) {
	let a = new Ll(e, t);
	return a.position.set(n, r, i), a;
}
var E_ = (e, t = .55) => new lf({
	color: e,
	roughness: t,
	clearcoat: .18,
	clearcoatRoughness: .55
}), D_ = () => new cf({
	color: "#1b1c1e",
	roughness: .92
});
function O_(e, t) {
	switch (e.kind) {
		case "bags": return P_(e, t);
		case "crate": return F_(e, t);
		default: return A_(e);
	}
}
var k_ = {
	bottom: [.56, .64],
	top: [.7, .8],
	height: .96,
	lift: .05
};
function A_(e) {
	let t = new Gs(), n = E_(e.color);
	n.side = 2;
	let r = E_(`#${new X(e.color).multiplyScalar(.55).getHexString()}`, .6), { bottom: i, top: a, height: o, lift: s } = k_;
	t.add(T_(w_(i, a, o), n, 0, s));
	let c = w_([a[0] + .012, a[1] + .012], [a[0] + .035, a[1] + .03], .075);
	t.add(T_(c, n, 0, s + o - .075));
	let l = new Ll(new Yd(i[0] - .04, i[1] - .04), new cf({
		color: "#151617",
		roughness: 1
	}));
	l.rotation.x = -Math.PI / 2, l.position.y = s + .03, t.add(l), t.add(T_(new qg(.34, .06, .08, 2, .02), r, 0, .03, i[1] / 2 - .08));
	let u = D_(), d = new cf({
		color: "#5d6266",
		roughness: .5,
		metalness: .2
	}), f = -i[1] / 2 + .02;
	for (let e of [-1, 1]) {
		let n = new Gs(), r = new Ou(.15, .15, .065, 28);
		r.rotateZ(Math.PI / 2), n.add(T_(r, u));
		let a = new Ou(.085, .085, .07, 20);
		a.rotateZ(Math.PI / 2), n.add(T_(a, d)), n.position.set(e * (i[0] / 2 + .035), .15, f), t.add(n);
	}
	let p = new Ou(.014, .014, i[0] + .12, 8);
	p.rotateZ(Math.PI / 2), t.add(T_(p, new cf({
		color: "#8a8f93",
		roughness: .35,
		metalness: .9
	}), 0, .15, f)), t.add(T_(new qg(i[0] + .03, .24, .16, 2, .04), n, 0, .17, f + .02));
	let m = -a[1] / 2 - .06, h = new Ou(.019, .019, .5, 12);
	h.rotateZ(Math.PI / 2), t.add(T_(h, r, 0, s + o - .05, m));
	for (let e of [-1, 1]) t.add(T_(new qg(.04, .05, .09, 2, .012), r, e * .23, s + o - .05, m + .035));
	let g = new Gs();
	g.position.set(0, s + o + .005, -a[1] / 2 - .02);
	let _ = new qg(a[0] + .07, .05, a[1] + .07, 3, .02);
	g.add(T_(_, n, 0, .022, a[1] / 2 + .035)), g.add(T_(new qg(a[0] + .07, .07, .03, 2, .012), n, 0, -.008, a[1] + .058)), g.add(T_(new qg(.26, .015, .05, 2, .006), r, 0, .05, a[1] + .02)), t.add(g);
	let v = S_(e.symbol);
	if (v) {
		let e = .56, n = Math.atan2((a[1] - i[1]) / 2, o), r = (i[1] + (a[1] - i[1]) * (e - s) / o) / 2, c = new Ll(new Yd(.26, .26), new cf({
			map: v,
			transparent: !0,
			opacity: .88,
			roughness: .6,
			depthWrite: !1,
			polygonOffset: !0,
			polygonOffsetFactor: -2
		}));
		c.position.set(0, e, r + .004), c.rotation.x = n, t.add(c);
	}
	return {
		kind: "cart",
		root: C_(t),
		lid: g
	};
}
function j_(e) {
	let t = (t, n, r) => {
		let i = t * 374761393 + n * 668265263 + r * 0x7fffffff + e * 144665 | 0;
		return i = Math.imul(i ^ i >>> 13, 0x4bf19f61), ((i ^ i >>> 16) >>> 0) / 0xffffffff;
	}, n = (e) => e * e * (3 - 2 * e);
	return (e, r, i) => {
		let a = Math.floor(e), o = Math.floor(r), s = Math.floor(i), c = n(e - a), l = n(r - o), u = n(i - s), d = (e, t, n) => e + (t - e) * n, f = (e, n, r) => t(a + e, o + n, s + r);
		return d(d(d(f(0, 0, 0), f(1, 0, 0), c), d(f(0, 1, 0), f(1, 1, 0), c), l), d(d(f(0, 0, 1), f(1, 0, 1), c), d(f(0, 1, 1), f(1, 1, 1), c), l), u) * 2 - 1;
	};
}
function M_(e, t, n) {
	let r = new Jd([
		[.001, 0],
		[.2, .004],
		[.33, .03],
		[.4, .1],
		[.42, .22],
		[.41, .36],
		[.37, .5],
		[.29, .63],
		[.19, .73],
		[.09, .8],
		[.045, .84],
		[.04, .89],
		[.05, .93],
		[.001, .95]
	].map(([e, t]) => new q(e, t)), 56), i = r.getAttribute("position"), a = j_(n), o = (At(n)() - .5) * .12;
	for (let n = 0; n < i.count; n++) {
		let r = i.getX(n), s = i.getY(n), c = i.getZ(n), l = Math.hypot(r, c);
		if (l < 1e-4) {
			i.setXYZ(n, o * s * e, s * e, 0);
			continue;
		}
		let u = Math.atan2(c, r), d = Math.min(1, Math.max(0, (.86 - s) / .2)), f = a(r * 3.2, s * 3.2, c * 3.2) * .05 + a(r * 7, s * 7, c * 7) * .018, p = Math.min(1, Math.max(0, (s - .42) / .4)), m = Math.sin(u * 11 + a(r * 4, s * 2, c * 4) * 3) * .022 * p * d, h = 1 + (f * d + m) / Math.max(.12, l);
		i.setXYZ(n, r * h * t / .84 + o * s * e, s * e, c * h * t / .84 * .82);
	}
	return r.computeVertexNormals(), r;
}
function N_(e, t, n, r) {
	let i = new Gs();
	i.add(new Ll(M_(t, n, r), e));
	for (let n of [-1, 1]) {
		let r = new Xd(.05, 12, 8);
		r.scale(1.5, .55, .5);
		let a = new Ll(r, e);
		a.position.set(n * .055, t * .965, 0), a.rotation.z = n * .55, i.add(a);
	}
	return i;
}
function P_(e, t) {
	let n = new Gs(), r = new Gs(), i = new lf({
		color: e.color,
		roughness: .32,
		clearcoat: .9,
		clearcoatRoughness: .28,
		sheen: .4,
		sheenRoughness: .4,
		sheenColor: new X(e.color).lerp(new X("#ffffff"), .3)
	}), a = N_(i, .68, .5, t * 7 + 1);
	a.position.set(-.12, 0, .02), a.rotation.y = .4;
	let o = N_(i, .58, .44, t * 7 + 2);
	return o.position.set(.2, 0, -.06), o.rotation.set(0, -.7, -.06), r.add(a, o), n.add(r), {
		kind: "bags",
		root: C_(n),
		load: r
	};
}
function F_(e, t) {
	let n = new Gs(), r = E_(e.color, .5);
	r.side = 2;
	let i = [.54, .36], a = [.62, .42], o = .36;
	n.add(T_(w_(i, a, o, 9), r)), n.add(T_(w_([a[0] + .01, a[1] + .01], [a[0] + .03, a[1] + .025], .04, 9), r, 0, .32));
	let s = new Ll(new Yd(i[0] - .03, i[1] - .03), r);
	s.rotation.x = -Math.PI / 2, s.position.y = .02, n.add(s);
	let c = new cf({
		color: "#0d0e0f",
		roughness: 1
	});
	for (let e of [-1, 1]) {
		let t = new Ll(new qg(.02, .045, .15, 2, .01), c);
		t.position.set(e * (a[0] / 2 - .004), .29, 0), n.add(t);
	}
	let l = S_(e.symbol);
	if (l) {
		let e = new Ll(new Yd(.16, .16), new cf({
			map: l,
			transparent: !0,
			opacity: .88,
			roughness: .6,
			depthWrite: !1,
			polygonOffset: !0,
			polygonOffsetFactor: -2
		}));
		e.position.set(0, .17, (i[1] + (a[1] - i[1]) * .47) / 2 + .004), e.rotation.x = Math.atan2((a[1] - i[1]) / 2, o), n.add(e);
	}
	let u = new Gs(), d = At(t * 13 + 5), f = new lf({
		color: "#2f6b3a",
		roughness: .08,
		metalness: 0,
		clearcoat: 1,
		transparent: !0,
		opacity: .9
	}), p = new lf({
		color: "#c9d6d2",
		roughness: .05,
		clearcoat: 1,
		transparent: !0,
		opacity: .55
	}), m = new cf({
		color: "#c3c7cb",
		roughness: .28,
		metalness: 1
	}), h = new cf({
		color: "#b0302a",
		roughness: .35,
		metalness: .6
	}), g = new cf({
		color: "#e4e0d6",
		roughness: .95
	}), _ = new cf({
		color: "#b48a5a",
		roughness: .95
	}), v = (e, t, n, r, i) => {
		let a = new Gs();
		a.add(T_(new Ou(.036, .036, .2, 18), e, 0, .1)), a.add(T_(new Ou(.014, .036, .06, 18), e, 0, .23)), a.add(T_(new Ou(.014, .014, .05, 12), e, 0, .285)), a.position.set(t, .02, n), a.rotation.set(r, i, r * .6), u.add(a);
	};
	v(f, -.17, -.05, .25, .3), v(p, -.06, .07, -.18, 1.2);
	for (let [e, t, n] of [
		[
			.08,
			-.08,
			m
		],
		[
			.15,
			.05,
			h
		],
		[
			.21,
			-.07,
			m
		]
	]) {
		let r = T_(new Ou(.033, .033, .122, 18), n, e, .08 + d() * .06, t);
		r.rotation.set((d() - .5) * .8, 0, (d() - .5) * .8), u.add(r);
	}
	let y = T_(new qg(.3, .03, .22, 1, .008), g, .02, .3, .02);
	y.rotation.set(.25, .2, -.18), u.add(y);
	let b = T_(new qg(.2, .28, .03, 1, .005), _, .18, .2, -.12);
	return b.rotation.set(-.1, .1, .25), u.add(b), n.add(u), {
		kind: "crate",
		root: C_(n),
		load: u
	};
}
var I_ = 9.4, L_ = .52;
function R_() {
	let e = new Gs(), t = new lf({
		color: "#e9ebeb",
		roughness: .35,
		clearcoat: .6,
		clearcoatRoughness: .2
	}), n = new lf({
		color: "#2c5638",
		roughness: .4,
		clearcoat: .5,
		clearcoatRoughness: .3
	}), r = new cf({
		color: "#16181a",
		roughness: .7
	}), i = new cf({
		color: "#a7adb2",
		roughness: .25,
		metalness: 1
	}), a = new lf({
		color: "#0e1418",
		roughness: .05,
		metalness: .2,
		clearcoat: 1
	}), o = new cf({
		color: "#f1c232",
		roughness: .4
	}), s = new cf({
		color: "#a86a12",
		roughness: .3,
		emissive: "#ffa21c",
		emissiveIntensity: 0
	}), c = new cf({
		color: "#d8dde0",
		roughness: .1,
		metalness: .5,
		emissive: "#fff3d6",
		emissiveIntensity: 0
	}), l = new cf({
		color: "#5a1210",
		roughness: .3,
		emissive: "#ff2a1a",
		emissiveIntensity: 0
	}), u = 1.25, d = (t, n, r, i, a, o, s, c = 0) => {
		let l = c > 0 ? new qg(r - n, a - i, s - o, 3, c) : new qg(r - n, a - i, s - o, 1, .004);
		e.add(T_(l, t, (n + r) / 2, (i + a) / 2, (o + s) / 2));
	};
	d(r, .4, 9, .55, .86, -.5, .5), d(r, -.08, .25, .42, .82, -1.2, 1.2, .05), d(r, .55, 2.1, .32, .42, .9299999999999999, 1.23), d(t, .12, 2.4, 1.1, 3.05, -1.23, 1.23, .14), d(t, .12, .66, .78, 1.3, -1.23, 1.23, .1), d(t, 1.84, 2.4, .78, 1.3, -1.23, 1.23, .1), d(a, .08, .3, 1.9, 2.85, -1.07, 1.07, .04), d(a, .5, 1.95, 1.88, 2.8, 1.21, 1.255, .02), d(a, .72, 1.3, 1.22, 1.66, 1.21, 1.255, .02), d(r, 1.97, 2, 1.12, 2.85, 1.23, 1.258), d(r, .45, .48, 1.12, 2.85, 1.23, 1.258), d(r, .09, .14, .95, 1.6, -.75, .75, .02);
	for (let e of [-.88, .88]) d(c, .06, .13, 1.05, 1.25, e - .17, e + .17, .03);
	for (let e of [-.9, .9]) d(s, .7, .95, 3.05, 3.17, e - .1, e + .1, .04);
	d(r, -.05, .4, 2.35, 2.4, 1.2, 1.55), d(r, -.08, .02, 1.95, 2.55, 1.47, 1.63, .02), d(n, 2.5, 7.3, 1.12, 3.45, -1.25, u, .1);
	for (let e = 3.1; e < 7.2; e += .82) d(n, e, e + .1, 1.16, 3.38, 1.23, 1.285, .02);
	d(o, 2.6, 7.2, 1.3, 1.38, 1.285, 1.295);
	let f = new od();
	f.moveTo(7.25, .8), f.lineTo(7.25, 3.42), f.quadraticCurveTo(8.25, 3.45, 8.95, 2.7), f.quadraticCurveTo(9.4, 2.1, 9.35, 1.3), f.lineTo(9.3, .8), f.lineTo(7.25, .8);
	let p = new Wd(f, {
		depth: 2.44,
		bevelEnabled: !0,
		bevelThickness: .03,
		bevelSize: .03,
		bevelSegments: 2,
		curveSegments: 10
	});
	p.translate(0, 0, -1.22), e.add(T_(p, n));
	let m = (t, n, r, i, a, o) => {
		let s = T_(new Ou(a, a, Math.hypot(r - t, i - n), 12), o, (t + r) / 2, (n + i) / 2, 1.33);
		s.rotation.z = -Math.atan2(r - t, i - n), e.add(s);
	};
	m(7.55, 1, 8.1, 2.1, .07, r), m(8, 1.95, 8.45, 2.95, .035, i), d(r, 9.22, 9.34, .98, 2.05, -1.03, 1.03, .04), d(i, 9.2, 9.42, .86, .98, -1.1, 1.1, .02);
	for (let e of [1.15, 1.45]) for (let t of [1.08, -1.08]) d(l, 9.3, 9.37, e, e + .18, t - .08, t + .08, .02);
	d(s, 8.1, 8.35, 3.36, 3.48, -.1, .1, .04);
	let h = new Ou(.27, .27, 1.1, 20);
	h.rotateZ(Math.PI / 2), e.add(T_(h, i, 3, .62, .9)), e.add(T_(new Ou(.07, .07, 1.4, 12), i, 2.43, 3.2, .95));
	let g = [], _ = D_(), v = new cf({
		color: "#c9cdd0",
		roughness: .3,
		metalness: .9
	});
	for (let [t, n] of [
		[1.25, .32],
		[5.55, .6],
		[6.65, .6]
	]) {
		for (let i of [-1, 1]) {
			let a = new Gs(), o = new Ou(L_, L_, n, 32);
			o.rotateX(Math.PI / 2), a.add(T_(o, _));
			let s = new Ou(.3, .3, n + .01, 24);
			s.rotateX(Math.PI / 2), a.add(T_(s, v));
			let c = new Ou(.1, .12, n + .06, 10);
			c.rotateX(Math.PI / 2), a.add(T_(c, r)), a.position.set(t, L_, i * (u - n / 2 - .02)), e.add(a), g.push(a);
		}
		d(r, t - .7, t + .7, 1.08, 1.13, .6, 1.26);
	}
	let y = new Ws();
	y.position.set(-.1, 1.15, 0);
	let b = new Ws();
	b.position.set(9.75, 2.6, .6), e.add(y, b), C_(e);
	let x = new Ll(new Yd(10, 3.2), new Tl({
		color: "#000",
		alphaMap: h_(),
		transparent: !0,
		opacity: .75,
		depthWrite: !1
	}));
	return x.rotation.x = -Math.PI / 2, x.position.set(I_ / 2, .02, 0), e.add(x), {
		root: e,
		wheels: g,
		beacons: s,
		lamps: c,
		tails: l,
		headlight: y,
		worklight: b
	};
}
// node_modules/three/examples/jsm/objects/Sky.js
var z_ = class e extends Ll {
	constructor() {
		let t = e.SkyShader, n = new of({
			name: t.name,
			uniforms: nf.clone(t.uniforms),
			vertexShader: t.vertexShader,
			fragmentShader: t.fragmentShader,
			side: 1,
			depthWrite: !1
		});
		super(new Du(1, 1, 1), n), this.isSky = !0;
	}
};
z_.SkyShader = {
	name: "SkyShader",
	uniforms: {
		turbidity: { value: 2 },
		rayleigh: { value: 1 },
		mieCoefficient: { value: .005 },
		mieDirectionalG: { value: .8 },
		sunPosition: { value: new J() },
		cloudScale: { value: 2e-4 },
		cloudSpeed: { value: 2e-5 },
		cloudCoverage: { value: .4 },
		cloudDensity: { value: .4 },
		cloudElevation: { value: .5 },
		showSunDisc: { value: 1 },
		time: { value: 0 }
	},
	vertexShader: "\n		uniform vec3 sunPosition;\n		uniform float rayleigh;\n		uniform float turbidity;\n		uniform float mieCoefficient;\n\n		varying vec3 vWorldPosition;\n		varying vec3 vSunDirection;\n		varying float vSunfade;\n		varying vec3 vBetaR;\n		varying vec3 vBetaM;\n		varying float vSunE;\n\n		// constants for atmospheric scattering\n		const float e = 2.71828182845904523536028747135266249775724709369995957;\n		const float pi = 3.141592653589793238462643383279502884197169;\n\n		// wavelength of used primaries, according to preetham\n		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );\n		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:\n		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))\n		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );\n\n		// mie stuff\n		// K coefficient for the primaries\n		const float v = 4.0;\n		const vec3 K = vec3( 0.686, 0.678, 0.666 );\n		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K\n		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );\n\n		// earth shadow hack\n		// cutoffAngle = pi / 1.95;\n		const float cutoffAngle = 1.6110731556870734;\n		const float steepness = 1.5;\n		const float EE = 1000.0;\n\n		float sunIntensity( float zenithAngleCos ) {\n			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );\n			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );\n		}\n\n		vec3 totalMie( float T ) {\n			float c = ( 0.2 * T ) * 10E-18;\n			return 0.434 * c * MieConst;\n		}\n\n		void main() {\n\n			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );\n			vWorldPosition = worldPosition.xyz;\n\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n			gl_Position.z = gl_Position.w; // set z to camera.far\n\n			vSunDirection = normalize( sunPosition );\n\n			vSunE = sunIntensity( vSunDirection.y );\n\n			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );\n\n			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );\n\n			// extinction (absorption + out scattering)\n			// rayleigh coefficients\n			vBetaR = totalRayleigh * rayleighCoefficient;\n\n			// mie coefficients\n			vBetaM = totalMie( turbidity ) * mieCoefficient;\n\n		}",
	fragmentShader: "\n		varying vec3 vWorldPosition;\n		varying vec3 vSunDirection;\n		varying vec3 vBetaR;\n		varying vec3 vBetaM;\n		varying float vSunE;\n\n		uniform float mieDirectionalG;\n		uniform float cloudScale;\n		uniform float cloudSpeed;\n		uniform float cloudCoverage;\n		uniform float cloudDensity;\n		uniform float cloudElevation;\n		uniform float showSunDisc;\n		uniform float time;\n\n		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds\n		vec2 gradient( vec2 i ) {\n			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );\n			p += dot( p, p.yzx + 33.33 );\n			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;\n		}\n\n		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost\n		float noise( vec2 p ) {\n			vec2 i = floor( p );\n			vec2 f = fract( p );\n			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade\n			float a = dot( gradient( i ), f );\n			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );\n			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );\n			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );\n			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]\n		}\n\n		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp\n		float fbm( vec2 p, float drift ) {\n			float result = 0.0;\n			float amplitude = 1.0;\n			for ( int i = 0; i < 4; i ++ ) {\n				result += amplitude * noise( p );\n				amplitude *= 0.5;\n				p = p * 2.0 + drift;\n			}\n			return result;\n		}\n\n		// constants for atmospheric scattering\n		const float pi = 3.141592653589793238462643383279502884197169;\n\n		const float n = 1.0003; // refractive index of air\n		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)\n\n		// optical length at zenith for molecules\n		const float rayleighZenithLength = 8.4E3;\n		const float mieZenithLength = 1.25E3;\n		// 66 arc seconds -> degrees, and the cosine of that\n		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;\n\n		// 3.0 / ( 16.0 * pi )\n		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;\n		// 1.0 / ( 4.0 * pi )\n		const float ONE_OVER_FOURPI = 0.07957747154594767;\n\n		float rayleighPhase( float cosTheta ) {\n			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );\n		}\n\n		float hgPhase( float cosTheta, float g ) {\n			float g2 = pow( g, 2.0 );\n			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );\n			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );\n		}\n\n		void main() {\n\n			vec3 direction = normalize( vWorldPosition - cameraPosition );\n\n			// optical length\n			// cutoff angle at 90 to avoid singularity in next formula.\n			float zenithAngle = acos( max( 0.0, direction.y ) );\n			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );\n			float sR = rayleighZenithLength * inverse;\n			float sM = mieZenithLength * inverse;\n\n			// combined extinction factor\n			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );\n\n			// in scattering\n			float cosTheta = dot( direction, vSunDirection );\n\n			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );\n			vec3 betaRTheta = vBetaR * rPhase;\n\n			float mPhase = hgPhase( cosTheta, mieDirectionalG );\n			vec3 betaMTheta = vBetaM * mPhase;\n\n			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );\n			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );\n\n			// nightsky\n			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]\n			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]\n			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );\n			vec3 L0 = vec3( 0.1 ) * Fex;\n\n			// composition + solar disc\n			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;\n			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );\n\n			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );\n\n			// Clouds\n			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {\n\n				// Project to cloud plane (higher elevation = clouds appear lower/closer)\n				float elevation = mix( 1.0, 0.1, cloudElevation );\n				vec2 cloudUV = direction.xz / ( direction.y * elevation );\n				cloudUV *= cloudScale;\n				cloudUV += time * cloudSpeed;\n\n				// Cloud density field\n				float evolve = time * cloudSpeed * 300.0;\n				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );\n\n				// Large-scale coverage variation: clear gaps next to dense banks\n				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;\n				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );\n\n				// Carve clouds where noise rises above the coverage level\n				float threshold = 1.0 - cov;\n				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );\n\n				// Fade clouds near horizon (adjusted by elevation)\n				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );\n				cloudMask *= horizonFade;\n\n				// Cloud lighting from the sky's own radiance\n				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );\n				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction\n				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );\n\n				// Beer-powder self-shadow from the sampled density\n				float depth = max( 0.0, cloudNoise - threshold );\n				float beer = exp( depth * -4.0 );\n				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)\n				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1\n\n				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun\n				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g\n				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;\n\n				vec3 cloudColor = skyAmbient + sunColor * shade;\n				cloudColor += sunColor * silver * edge * 0.6;\n				cloudColor *= max( dayFactor, 0.03 );\n\n				// Cloud opacity via Beer's law: density sets how solid the clouds get\n				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;\n\n				// Occlude the sun disc/glow behind opaque cloud\n				texColor -= L0 * 0.04 * alpha;\n\n				// Composite through the atmosphere so distant clouds dissolve into haze\n				vec3 cloudAerial = mix( texColor, cloudColor, Fex );\n				texColor = mix( texColor, cloudAerial, alpha );\n\n			}\n\n			gl_FragColor = vec4( texColor, 1.0 );\n\n			#include <tonemapping_fragment>\n			#include <colorspace_fragment>\n\n		}"
};
// src/scene3d/skydome.ts
var B_ = "\n  varying vec3 vDir;\n  void main() {\n    vDir = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n    gl_Position.z = gl_Position.w;\n  }\n", V_ = "\n  uniform float amount;\n  uniform float dark;\n  uniform float rain;\n  uniform float time;\n  uniform vec2 drift;\n  uniform float slant;\n  uniform vec3 haze;\n  uniform float flash;\n  uniform vec2 strike;\n  varying vec3 vDir;\n  float hash(vec2 p) {\n    p = fract(p * vec2(123.34, 456.21));\n    p += dot(p, p + 45.32);\n    return fract(p.x * p.y);\n  }\n  float noise(vec2 p) {\n    vec2 i = floor(p);\n    vec2 f = fract(p);\n    vec2 u = f * f * (3.0 - 2.0 * f);\n    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);\n  }\n  float fbm(vec2 p) {\n    float s = 0.0;\n    float a = 0.5;\n    for (int i = 0; i < 5; i++) {\n      s += a * noise(p);\n      p = p * 2.03 + 17.1;\n      a *= 0.5;\n    }\n    return s;\n  }\n  void main() {\n    // No discard: it would stop the GPU skipping the pixels the scene already covers, most of them.\n    vec3 d = normalize(vDir);\n    float up = max(d.y, 0.0);\n    // The cloud base as a ceiling overhead, so its billows shrink toward the horizon.\n    vec2 p = d.xz / (up + 0.06) * 0.45 + drift * time;\n    float n = fbm(p);\n    float m = fbm(p * 2.6 + n * 1.7 - drift * time * 0.5);\n    float thick = smoothstep(0.4, 0.74, 0.62 * n + 0.55 * m);\n    vec3 c = haze * mix(1.1, 1.0 - dark * 0.85, thick);\n    c = mix(c, haze, (1.0 - smoothstep(0.0, 0.14, up)) * 0.45);\n    // Shafts of rain under the cloud, streaked, down to the horizon.\n    float az = atan(d.x, -d.z);\n    float column = fbm(vec2(az * 7.0 + up * slant, 4.0 + time * 0.012));\n    float shaft = rain * smoothstep(0.42, 0.66, column) * (1.0 - smoothstep(0.24, 0.36, up));\n    float streak = 0.65 + 0.35 * noise(vec2((az + up * slant * 0.14) * 300.0, up * 8.0));\n    c = mix(c, haze * (1.0 - dark * 0.75), shaft * streak * 0.9);\n    // Lightning, lighting the cloud from inside.\n    float near = exp(-pow(length(vec2(az - strike.x, up - strike.y)) * 4.0, 2.0));\n    float bright = dot(haze, vec3(0.2126, 0.7152, 0.0722));\n    c += vec3(0.82, 0.86, 1.0) * flash * (0.3 + 0.9 * near) * (0.6 + thick) * max(bright, 0.01) * 1.4;\n    gl_FragColor = vec4(c, amount);\n  }\n", H_ = "\n  attribute float glow;\n  varying float vGlow;\n  void main() {\n    vGlow = glow;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n    gl_Position.z = gl_Position.w * 0.99999;\n  }\n", U_ = "\n  uniform float strength;\n  uniform float level;\n  varying float vGlow;\n  void main() {\n    gl_FragColor = vec4(vec3(0.9, 0.93, 1.0) * vGlow * strength * level, 1.0);\n  }\n", W_ = class {
	group = new Gs();
	sky = new z_();
	dome;
	stars;
	moon;
	deck;
	bolt;
	envScene = new ec();
	envGround;
	envFilter;
	filterWeight = [];
	probe = new ms(8, 8, {
		type: qi,
		depthBuffer: !1
	});
	probeCamera = new Gf(8, 1, .1, 10);
	frontCamera = new Gf(120, 1, .1, 1e3);
	env;
	moonTexture = p_();
	constructor() {
		this.sky.scale.setScalar(4500), this.sky.renderOrder = -3;
		let e = this.sky.material.uniforms;
		e.rayleigh.value = 1.6, e.mieCoefficient.value = .004, e.mieDirectionalG.value = .82, e.cloudScale.value = 16e-5, e.cloudSpeed.value = 5e-5, e.cloudDensity.value = .5, e.cloudElevation.value = .55, this.dome = new Ll(new Xd(4e3, 32, 16), new of({
			uniforms: {
				strength: { value: 0 },
				zenith: { value: new X("#06102a") },
				horizon: { value: new X("#1d2a4c") },
				glow: { value: new X("#3a3446") }
			},
			vertexShader: B_,
			fragmentShader: "\n          uniform float strength;\n          uniform vec3 zenith;\n          uniform vec3 horizon;\n          uniform vec3 glow;\n          varying vec3 vDir;\n          void main() {\n            float h = max(normalize(vDir).y, 0.0);\n            vec3 c = mix(horizon, zenith, pow(h, 0.5)) + glow * exp(-h * 14.0);\n            gl_FragColor = vec4(c * strength, 1.0);\n          }\n        ",
			side: 1,
			blending: 2,
			depthWrite: !1,
			fog: !1
		})), this.dome.renderOrder = -2;
		let t = At(4242), n = [], r = [], i = [];
		for (; n.length < 4200;) {
			let e = t();
			if (e < .03) continue;
			let a = t() * Math.PI * 2, o = Math.sqrt(1 - e * e);
			n.push(Math.cos(a) * o * 3500, e * 3500, Math.sin(a) * o * 3500);
			let s = t() ** 6;
			r.push(.9 + s * 1.5), i.push(t() * Math.PI * 2);
		}
		let a = new qc();
		a.setAttribute("position", new Z(n, 3)), a.setAttribute("size", new Z(r, 1)), a.setAttribute("phase", new Z(i, 1)), this.stars = new bu(a, new of({
			uniforms: {
				strength: { value: 0 },
				time: { value: 0 },
				scale: { value: 1 }
			},
			vertexShader: "\n          attribute float size;\n          attribute float phase;\n          uniform float strength;\n          uniform float time;\n          uniform float scale;\n          varying float vAlpha;\n          void main() {\n            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n            gl_Position.z = gl_Position.w * 0.99999;\n            gl_PointSize = size * scale;\n            float haze = smoothstep(0.02, 0.3, normalize(position).y);\n            vAlpha = strength * haze * (0.72 + 0.28 * sin(time * (1.3 + fract(phase) * 1.7) + phase)) * (size - 0.5);\n          }\n        ",
			fragmentShader: "\n          varying float vAlpha;\n          void main() {\n            float d = length(gl_PointCoord - 0.5) * 2.0;\n            float a = exp(-d * d * 5.0) * vAlpha;\n            gl_FragColor = vec4(vec3(1.0, 0.96, 0.9) * a * 1.6, 1.0);\n          }\n        ",
			blending: 2,
			depthWrite: !1,
			transparent: !0,
			fog: !1
		})), this.stars.frustumCulled = !1, this.moon = new vl(new il({
			map: this.moonTexture,
			depthWrite: !1,
			fog: !1,
			transparent: !0
		})), this.moon.position.copy(G_).multiplyScalar(3400), this.moon.scale.setScalar(200), this.moon.material.color.setScalar(1.15), this.stars.renderOrder = -1.6, this.moon.renderOrder = -1.5, this.deck = new Ll(new Xd(3800, 48, 24), new of({
			uniforms: {
				amount: { value: 0 },
				dark: { value: 0 },
				rain: { value: 0 },
				time: { value: 0 },
				drift: { value: new q() },
				slant: { value: 0 },
				haze: { value: new X() },
				flash: { value: 0 },
				strike: { value: new q() }
			},
			vertexShader: B_,
			fragmentShader: V_,
			side: 1,
			transparent: !0,
			depthWrite: !1,
			fog: !1
		})), this.deck.renderOrder = -1, this.deck.visible = !1, this.bolt = new Ll(new qc(), new of({
			uniforms: {
				strength: { value: 0 },
				level: { value: 5 }
			},
			vertexShader: H_,
			fragmentShader: U_,
			blending: 2,
			transparent: !0,
			depthWrite: !1,
			fog: !1
		})), this.bolt.renderOrder = -.5, this.bolt.frustumCulled = !1, this.bolt.visible = !1, this.group.add(this.sky, this.dome, this.stars, this.moon, this.deck, this.bolt), this.envGround = new Ll(new Yd(400, 400), new Tl({ color: "#000" })), this.envGround.rotation.x = -Math.PI / 2, this.envGround.position.y = -3;
		let o = new Xd(900, 24, 12), s = o.getAttribute("position"), c = new J();
		for (let e = 0; e < s.count; e++) c.fromBufferAttribute(s, e).normalize(), this.filterWeight.push(qo.smoothstep(c.z, -.1, .55) * (1 - qo.smoothstep(c.y, .3, .8)));
		o.setAttribute("color", new Z(new Float32Array(s.count * 3).fill(1), 3)), this.envFilter = new Ll(o, new Tl({
			vertexColors: !0,
			side: 1,
			blending: 5,
			blendSrc: 208,
			blendDst: 200,
			depthTest: !1,
			depthWrite: !1,
			toneMapped: !1,
			fog: !1
		})), this.envFilter.renderOrder = 10, this.envFilter.visible = !1, this.envScene.add(new Ll(this.sky.geometry, this.sky.material), new Ll(this.dome.geometry, this.dome.material), this.envGround, this.envFilter), this.probeCamera.lookAt(0, .026, -1), this.frontCamera.lookAt(0, .45, 1);
	}
	set(e) {
		let t = this.sky.material.uniforms;
		t.sunPosition.value.copy(e.sun), t.turbidity.value = e.turbidity, t.cloudCoverage.value = e.clouds, t.cloudDensity.value = .5 + e.overcast * .9, t.showSunDisc.value = +(e.overcast < .6), this.dome.material.uniforms.strength.value = e.night * (1 - e.overcast * .35), this.stars.material.uniforms.strength.value = Math.max(0, e.night * 1.25 - .25) * (1 - e.clouds * .7) * (1 - e.overcast), this.stars.visible = e.night > .2 && e.overcast < .95, this.moon.visible = e.night > .35 && e.overcast < .7, this.moon.material.opacity = Math.min(1, (e.night - .35) * 3);
	}
	setDeck(e, t) {
		let n = this.deck.material.uniforms;
		n.amount.value = e.amount, n.dark.value = e.dark, n.rain.value = e.rain, n.haze.value.copy(t), n.drift.value.set(e.wind.x, e.wind.z).multiplyScalar(.0012), n.slant.value = qo.clamp(e.wind.x * .6, -8, 8), this.deck.visible = e.amount > .01, this.bolt.material.uniforms.level.value = Math.max(5, (t.r * .2126 + t.g * .7152 + t.b * .0722) * 40), this.sky.material.uniforms.cloudSpeed.value = 5e-5 * (1 + e.wind.length() / 5);
	}
	newBolt() {
		let e = Math.random, t = (e, t) => new J(Math.sin(e) * Math.cos(t), Math.sin(t), -Math.cos(e) * Math.cos(t)).multiplyScalar(3e3), n = [], r = [], i = (e, i, a, o) => {
			let s = Math.hypot(i[0] - e[0], i[1] - e[1]) || 1, c = -(i[1] - e[1]) / s * a * .5, l = (i[0] - e[0]) / s * a * .5, u = [
				t(e[0] + c, e[1] + l),
				t(e[0] - c, e[1] - l),
				t(i[0] - c, i[1] - l),
				t(i[0] + c, i[1] + l)
			];
			for (let e of [
				0,
				1,
				2,
				0,
				2,
				3
			]) n.push(u[e].x, u[e].y, u[e].z), r.push(o);
		}, a = (t, n, r, o, s, c) => {
			let l = [t, n], u = (n - r) / o;
			for (let t = 0; t < o; t++) {
				let t = [l[0] + (e() - .5) * u * 2.2, l[1] - u * (.5 + e() * .9)];
				i(l, t, s * 5, c * .12), i(l, t, s, c), s > .0012 && e() < .14 && a(t[0], t[1], t[1] - (n - r) * (.2 + e() * .2), 6, s * .55, c * .55), l = t;
			}
		}, o = qo.degToRad(-30 + e() * 48);
		a(o, .3, -.02, 18, .0018, 1), this.bolt.geometry.dispose();
		let s = new qc();
		s.setAttribute("position", new Z(n, 3)), s.setAttribute("glow", new Z(r, 1)), this.bolt.geometry = s, this.deck.material.uniforms.strike.value.set(o, .24);
	}
	strike(e) {
		this.deck.material.uniforms.flash.value = e, this.bolt.material.uniforms.strength.value = Math.min(1, e), this.bolt.visible = e > .03 && this.bolt.geometry.getAttribute("position") !== void 0;
	}
	tick(e) {
		this.sky.material.uniforms.time.value = e, this.stars.material.uniforms.time.value = e, this.deck.material.uniforms.time.value = e;
	}
	setPixelRatio(e) {
		this.stars.material.uniforms.scale.value = e;
	}
	bake(e, t, n, r = 0) {
		let i = this.sky.material.uniforms.showSunDisc;
		i.value = 0, this.envFilter.visible = !1, this.envGround.visible = !1;
		let a = this.average(e, this.probeCamera);
		this.envGround.material.color.copy(a).multiply(n), this.envGround.visible = !0;
		let o = this.average(e, this.frontCamera), s = o.r * .2126 + o.g * .7152 + o.b * .0722, c = (e) => qo.clamp(s / Math.max(e, 1e-5), .4, 2.5), l = new X(c(o.r), c(o.g), c(o.b)), u = this.envFilter.geometry.getAttribute("color");
		this.filterWeight.forEach((e, t) => {
			let n = e * r;
			u.setXYZ(t, qo.lerp(1, l.r, n), qo.lerp(1, l.g, n), qo.lerp(1, l.b, n));
		}), u.needsUpdate = !0, this.envFilter.visible = r > 0;
		let d = r > 0 ? this.average(e, this.frontCamera) : o;
		return this.env?.dispose(), this.env = t.fromScene(this.envScene, .02, .1, 1e3), i.value = 1, {
			environment: this.env.texture,
			horizon: a,
			front: d
		};
	}
	average(e, t) {
		e.setRenderTarget(this.probe), e.render(this.envScene, t);
		let n = /* @__PURE__ */ new Float32Array(256);
		e.readRenderTargetPixels(this.probe, 0, 0, 8, 8, n), e.setRenderTarget(null);
		let r = new X(0, 0, 0);
		for (let e = 0; e < 64; e++) r.r += n[e * 4] / 64, r.g += n[e * 4 + 1] / 64, r.b += n[e * 4 + 2] / 64;
		return r;
	}
	dispose() {
		this.sky.geometry.dispose(), this.sky.material.dispose(), this.dome.geometry.dispose(), this.dome.material.dispose(), this.stars.geometry.dispose(), this.stars.material.dispose(), this.moon.material.dispose(), this.moonTexture.dispose(), this.deck.geometry.dispose(), this.deck.material.dispose(), this.bolt.geometry.dispose(), this.bolt.material.dispose(), this.envGround.geometry.dispose(), this.envGround.material.dispose(), this.envFilter.geometry.dispose(), this.envFilter.material.dispose(), this.probe.dispose(), this.env?.dispose();
	}
}, G_ = new J(-26 / 336, 75 / 336, -1).normalize();
// src/scene3d/foliage.ts
function K_(e, t, n, r = .5, i = !1) {
	let a = e.reduce((e, t) => e + t.cards, 0), o = new Yd(1, 1), s = new Float32Array(a * 3), c = new uf({
		map: t,
		alphaTest: r,
		side: 2,
		alphaToCoverage: !0
	});
	c.onBeforeCompile = (e) => {
		e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 crown;").replace("#include <defaultnormal_vertex>", "vec3 leafPos = (instanceMatrix * vec4(position, 1.0)).xyz;\n        vec3 outward = leafPos - crown;\n        vec3 transformedNormal = normalize(normalMatrix * normalize(outward + vec3(0.0, 0.35 * length(outward), 0.0)));"), e.fragmentShader = e.fragmentShader.replace("#include <normal_fragment_begin>", "float faceDirection = 1.0;\n      vec3 normal = normalize(vNormal);\n      vec3 nonPerturbedNormal = normal;");
	}, c.customProgramCacheKey = () => "crown-foliage";
	let l = new Yl(o, c, a), u = At(n), d = new _s(), f = new Jo(), p = new Ds(), m = new J(), h = new J(), g = new X(), _ = 0;
	for (let t of e) for (let e = 0; e < t.cards; e++, _++) {
		if (t.cone) {
			let e = u() ** .8, n = u() * Math.PI * 2, r = (1 - e) * (.55 + .45 * Math.sqrt(u()));
			m.set(Math.cos(n) * r * t.radii.x, (e - .5) * 2 * t.radii.y, Math.sin(n) * r * t.radii.z);
		} else {
			let e = u() * 2 - 1, n = u() * Math.PI * 2, r = u() ** .33 * (.55 + .45 * u()), i = Math.sqrt(1 - e * e);
			m.set(Math.cos(n) * i * r * t.radii.x, e * r * t.radii.y, Math.sin(n) * i * r * t.radii.z);
		}
		m.add(t.center), f.setFromEuler(i ? p.set((u() - .5) * 1.1, (u() - .5) * 1.1, u() * Math.PI * 2) : p.set(u() * Math.PI, u() * Math.PI, u() * Math.PI));
		let e = t.size[0] + u() * (t.size[1] - t.size[0]);
		l.setMatrixAt(_, d.compose(m, f, h.set(e, e, e))), g.set(t.colors[Math.floor(u() * t.colors.length)]).multiplyScalar(.85 + u() * .3), l.setColorAt(_, g), s.set([
			t.center.x,
			t.center.y,
			t.center.z
		], _ * 3);
	}
	return o.setAttribute("crown", new Vl(s, 3)), l.customDepthMaterial = new df({
		depthPacking: eo,
		map: t,
		alphaTest: r
	}), l.castShadow = !0, l.receiveShadow = !0, l.frustumCulled = !1, l;
}
// src/scene3d/house.ts
var q_ = (e) => [e.x, e.y], J_ = (e) => [-e.z, e.y], Y_ = (e, t) => {
	let n = Math.hypot(e, t) / e;
	return (e) => [e.x, e.y * n];
}, X_ = (e, t) => {
	let n = Math.hypot(e, t) / e;
	return (e) => [-e.z, e.y * n];
};
function Z_(e, t) {
	Q_(e, t), t1(e, t), n1(e, t), s1(e, t);
}
function Q_(e, t) {
	let { left: n, right: r, front: i, back: a, wall: o, ridge: s, ridgeZ: c, doorTop: l } = H, u = (n + r) / 2, d = s + .04;
	e.poly(t.siding, [
		$(n, 0, i),
		$(r, 0, i),
		$(r, o, i),
		$(u, s - .05, i),
		$(n, o, i)
	], q_), e.poly(t.siding, [
		$(n, 0, a),
		$(n, 0, i),
		$(n, o, i),
		$(n, s - .05, c),
		$(n, o, a)
	], J_), e.poly(t.siding, [
		$(U.left, 0, a),
		$(n, 0, a),
		$(n, o, a),
		$(U.left, o, a)
	], q_), e.poly(t.siding, [
		$(r, 0, i),
		$(r, 0, Sn.front),
		$(r, bn.frieze, Sn.front),
		$(r, bn.frieze, i)
	], J_);
	let f = .06, p = (s - o) / (c - i), m = Y_(s - o, c - i), h = a + .25, g = Vn(En.z), _ = Un(d), { z: v, x0: y, x1: b } = En, x = n - f + (_ - n + f) * (v - i) / (c - i);
	e.poly(t.roof, [
		$(n - f, o, i),
		$(r, o, i),
		$(y, g, v),
		$(x, g, v)
	], m), e.poly(t.roof, [
		$(U.left, o, i),
		$(U.left, g, v),
		$(b, g, v)
	], m), e.poly(t.roof, [
		$(x, g, v),
		$(U.left, g, v),
		$(U.left, d, c),
		$(_, d, c)
	], m);
	let S = (e) => {
		let [t, n] = [On(0, -e.z), On(1, -e.z)];
		return [Sn.left + (e.x - t) / (n - t) * (Sn.right - Sn.left), m(e)[1]];
	};
	for (let n = 0; n < 12; n++) {
		let [r, a] = [n / 12, (n + 1) / 12];
		e.poly(t.metal, [
			$(On(r, i), o, i),
			$(On(a, i), o, i),
			$(On(a, v), g, v),
			$(On(r, v), g, v)
		], S);
	}
	e.poly(t.roof, [
		$(U.left, o - .25 * p, h),
		$(n - f, o - .25 * p, h),
		$(_, d, c),
		$(U.left, d, c)
	], m);
	let { out: C, reach: w } = _n, T = (r - n) / 2, E = o - w * (s - o) / T, D = X_(d - E, T + w), O = i + .05, k = (e) => ({
		c: gn(u, e),
		run: gn(r + w, e) - gn(u, e)
	}), [A, j] = [k(i - C), k(O)];
	e.poly(t.roof, [
		$(j.c - j.run, E, O),
		$(A.c - A.run, E, i - C),
		$(A.c, d, i - C),
		$(j.c, d, O)
	], D), e.poly(t.roof, [
		$(A.c + A.run, E, i - C),
		$(j.c + j.run, E, O),
		$(j.c, d, O),
		$(A.c, d, i - C)
	], D);
	let M = k(i - C - .05);
	c1(e, t.trim, M.c, d + .06, E + .06, M.run, i - C - .05, .26, .06), c1(e, t.trim, u, s - .07, o + .05, T + .02, i - .09, .16, .06);
	for (let n of [u - .37, u + .37]) o1(e, t, n, 3.48, 4.52, .3, i, .08);
	e.box(t.trim, u - .86, u + .86, 4.58, 4.7, i - .08, i), e.box(t.trim, u - .9, u + .9, 3.3, 3.38, i - .1, i), e.box(t.trim, n - .02, n + H.corner, 0, bn.frieze, i - .06, i + .02), e.box(t.trim, r - H.corner, r + .02, 0, bn.frieze, i - .06, i + .02);
	for (let [n, r] of H.doors) $_(e, t, n, r, l, i);
	e1(e, t);
}
function $_(e, t, n, r, i, a) {
	e.box(t.trim, n - .12, n, 0, i + .12, a - .06, a), e.box(t.trim, r, r + .12, 0, i + .12, a - .06, a), e.box(t.trim, n - .12, r + .12, i, i + .14, a - .06, a), e.box(t.garageDoor, n, r, .01, i, a - .03, a + .05);
	let o = (n + r) / 2, s = .01, c = (n, r, i, o) => e.box(t.groove, n, r, i, o, a - .036, a - .028);
	for (let [i, o] of yn(n, r)) {
		let [n, r] = vn;
		e.box(t.garagePanel, i, o, n, r, a - .033, a - .029), c(i - s, o + s, n - s, n + s), c(i - s, o + s, r - s, r + s), c(i - s, i + s, n, r), c(o - s, o + s, n, r);
	}
	for (let [i, s] of [[n + .16, o - .1], [o + .1, r - .16]]) {
		let [n, r] = [1.74, 2.1];
		a1(e, t, i, s, n, r, a - .04);
		for (let o of [1 / 3, 2 / 3]) {
			let c = i + (s - i) * o;
			e.box(t.garageDoor, c - .018, c + .018, n, r, a - .048, a - .035);
		}
		e.box(t.garageDoor, i, s, (n + r) / 2 - .018, (n + r) / 2 + .018, a - .048, a - .035);
	}
}
function e1(e, t) {
	let { y: n, drop: r, out: i, frieze: a } = bn, o = H.front, s = Sn.right, c = o - i, l = n - r, u = H.left - bn.reach, d = gn(u, c), f = Y_(r, i), p = (e) => (t) => [t.x - Cn(e, -t.z), f(t)[1]], m = H.right;
	e.poly(t.metal, [
		$(d, l, c),
		$(m, l, c),
		$(m, n, o),
		$(u, n, o)
	], p((H.left + m) / 2)), e.poly(t.metal, [
		$(m, l, c),
		$(s, l, c),
		$(s, n, o),
		$(m, n, o)
	], p((Sn.left + Sn.right) / 2)), e.box(t.trim, gn(u, c - .04), s, l - .08, l + .01, c - .04, c + .03), e.box(t.trim, u, H.right, a, l - .06, o - .06, o), e.box(t.trim, H.right, s, a, l - .06, c + .03, c + .12), e.poly(t.trim, [
		$(d, a + .01, c),
		$(u, a + .01, o),
		$(H.right, a + .01, o),
		$(H.right, a + .01, c)
	], q_), e.poly(t.trim, [
		$(H.right, a + .01, c + .1),
		$(H.right, a + .01, Sn.front),
		$(s, a + .01, Sn.front),
		$(s, a + .01, c + .1)
	], q_), e.poly(t.trim, [
		$(u, a, o),
		$(d, a, c),
		$(d, l, c),
		$(u, n, o)
	], J_);
	for (let n of xn) e.box(t.trim, n - .06, n + .06, a - .5, a, o - .34, o - .04), e.box(t.trim, n - .05, n + .05, a - .18, a, c + .06, o - .3);
}
function t1(e, t) {
	let { left: n, right: r, front: i } = Sn;
	e.poly(t.siding, [
		$(n, 0, i),
		$(r, 0, i),
		$(r, Vn(i), i),
		$(n, Vn(i), i)
	], q_);
	let { z: a, x0: o, x1: s, top: c, meets: l } = En, u = Vn(a), d = Hn(l), f = wn(d) - wn(a), p = wn(a - .14) - wn(a);
	e.poly(t.siding, [
		$(o, u, a),
		$(s, u, a),
		$(s, c, a),
		$(o, c, a)
	], q_), e.poly(t.siding, [
		$(s, u, a),
		$(s + f, l, d),
		$(s, c, a)
	], J_), e.poly(t.siding, [
		$(o + f, l, d),
		$(o, u, a),
		$(o, c, a)
	], J_), e.poly(t.roof, [
		$(o + p, c + .06, a - .14),
		$(s + p, c + .06, a - .14),
		$(s + f, l + .02, d),
		$(o + f, l + .02, d)
	], Y_(l - c, d - a)), e.box(t.trim, o, s, c - .04, c + .06, a - .16, a), e.box(t.trim, o, s, u + .02, u + .1, a - .06, a);
	let m = Dn, h = m - .08;
	for (let n of [o + m, s - m]) a1(e, t, n - h, n + h, u + .1, c - .1, a - .01), e.box(t.trim, n - m, n - h, u + .04, c - .04, a - .05, a), e.box(t.trim, n + h, n + m, u + .04, c - .04, a - .05, a), e.box(t.trim, n - m, n + m, c - .1, c - .04, a - .05, a), e.box(t.trim, n - .012, n + .012, u + .1, c - .1, a - .03, a - .01), e.box(t.trim, n - h, n + h, (u + c) / 2 - .012, (u + c) / 2 + .012, a - .03, a - .01);
	let { x: g, half: _, sill: v, top: y } = Tn;
	e.box(t.trim, g - _ - .14, g - _, v, y + .14, i - .05, i), e.box(t.trim, g + _, g + _ + .14, v, y + .14, i - .05, i), e.box(t.trim, g - _ - .18, g + _ + .18, y, y + .18, i - .07, i), e.box(t.sideDoor, g - _, g + _, v, y, i - .03, i + .02), a1(e, t, g - _ + .12, g + _ - .12, 1.68, y - .14, i - .035);
	for (let n of [1 / 3, 2 / 3]) {
		let r = g - _ + .12 + (_ * 2 - .24) * n;
		e.box(t.sideDoor, r - .015, r + .015, 1.68, y - .14, i - .042, i - .034);
	}
	e.box(t.sideDoor, g - _ + .12, g + _ - .12, (1.68 + y - .14) / 2 - .015, (1.68 + y - .14) / 2 + .015, i - .042, i - .034);
	for (let n of [g - _ + .1, g + .04]) e.box(t.sideDoorPanel, n, n + _ - .14, .32, 1.55, i - .036, i - .03);
	e.box(t.iron, g + _ - .12, g + _ - .07, 1, 1.2, i - .07, i - .03), e.box(t.granite, g - .62, g + .62, 0, v - .02, i - .55, i), e.box(t.deck, g - _ - .2, g + _ + .2, v - .02, v, i - .1, i);
}
function n1(e, t) {
	let { left: n, right: r, front: i, back: a, eave: o, eaveZ: s, ridge: c, ridgeZ: l } = U, u = a + .2, d = (e) => c - (e - l) * (c - o) / (u - l);
	e.poly(t.siding, [
		$(n, 0, i),
		$(r, 0, i),
		$(r, o, i),
		$(n, o, i)
	], q_), e.poly(t.siding, [
		$(r, 0, a),
		$(n, 0, a),
		$(n, o, a),
		$(r, o, a)
	], q_), e.poly(t.siding, [
		$(n, 0, a),
		$(n, 0, i),
		$(n, Bn(i) - .05, i),
		$(n, c - .05, l),
		$(n, d(a) - .05, a)
	], J_), e.poly(t.siding, [
		$(r, 0, i),
		$(r, 0, a),
		$(r, d(a) - .05, a),
		$(r, c - .05, l),
		$(r, Bn(i) - .05, i)
	], J_), e.box(t.trim, n - .03, n + .17, 0, o, i - .05, i + .03), e.box(t.trim, r - .17, r + .03, 0, o, i - .05, i + .03), e.poly(t.litGlass, [
		$(n - .01, 1, 22.1),
		$(n - .01, 1, 21.82),
		$(n - .01, 2.55, 21.82),
		$(n - .01, 2.55, 22.1)
	], (e) => [(22.1 + e.z) / .28, (e.y - 1) / 1.55]);
	let f = .06;
	e.poly(t.roof, [
		$(n - f, o, s),
		$(r + f, o, s),
		$(r + f, c, l),
		$(n - f, c, l)
	], Y_(c - o, l - s));
	for (let [a, c] of [[n - f, jn.left - .06], [jn.right + .06, r + f]]) e.box(t.trim, a, c, o - .14, o + .02, s - .03, s + .03), e.poly(t.trim, [
		$(a, o - .01, s),
		$(a, o - .01, i),
		$(c, o - .01, i),
		$(c, o - .01, s)
	], q_);
	e.poly(t.roof, [
		$(r + f, o, u),
		$(n - f, o, u),
		$(n - f, c, l),
		$(r + f, c, l)
	], Y_(c - o, u - l));
	for (let n of In) i1(e, t, n);
	let { x0: p, x1: m, z0: h, z1: g, top: _ } = Rn;
	e.box(t.brick, p, m, 0, _, h, g), e.box(t.foundation, p - .05, m + .05, _, _ + .07, h - .05, g + .05), e.box(t.iron, p + .12, m - .12, _ + .07, _ + .34, h + .15, g - .15), e.box(t.iron, p + .06, m - .06, _ + .34, _ + .38, h + .09, g - .09);
	for (let n of Pn) o1(e, t, n, Fn.bottom, Fn.top, Fn.half, i);
	r1(e, t);
	for (let n of Nn) {
		e.box(t.iron, n - .1, n + .1, 1.86, 1.92, i - .16, i), e.box(t.iron, n - .11, n + .11, 2.26, 2.33, i - .17, i), e.box(t.lantern, n - .085, n + .085, 1.92, 2.26, i - .15, i - .02);
		for (let r of [-.09, .09]) e.box(t.iron, n + r - .012, n + r + .012, 1.92, 2.26, i - .16, i - .14);
		e.box(t.iron, n - .04, n + .04, 1.8, 2.4, i - .02, i);
	}
}
function r1(e, t) {
	let n = U.front, { x: r, half: i, top: a, sidelights: o } = Mn, [s, c] = o, l = jn.floor;
	e.box(t.trim, s[0] - .14, c[1] + .14, a, a + .16, n - .06, n), e.box(t.trim, s[0] - .14, s[0], l, a, n - .05, n), e.box(t.trim, s[1], r - i, l, a, n - .05, n), e.box(t.trim, r + i, c[0], l, a, n - .05, n), e.box(t.trim, c[1], c[1] + .14, l, a, n - .05, n), e.box(t.door, r - i, r + i, l, a, n - .02, n + .03);
	let u = {
		x0: r - i + .11,
		x1: r + i - .11,
		y0: 1.22,
		y1: a - .13
	};
	a1(e, t, u.x0, u.x1, u.y0, u.y1, n - .028);
	for (let r of [1 / 3, 2 / 3]) {
		let i = u.x0 + (u.x1 - u.x0) * r;
		e.box(t.door, i - .016, i + .016, u.y0, u.y1, n - .036, n - .026);
	}
	for (let r of [
		.25,
		.5,
		.75
	]) {
		let i = u.y0 + (u.y1 - u.y0) * r;
		e.box(t.door, u.x0, u.x1, i - .016, i + .016, n - .036, n - .026);
	}
	for (let [a, o] of [[.5, .82], [.9, 1.12]]) e.box(t.doorPanel, r - i + .12, r + i - .12, a, o, n - .028, n - .02);
	e.box(t.iron, r + i - .13, r + i - .08, 1.02, 1.22, n - .07, n - .02);
	for (let [r, i] of o) e.box(t.door, r, i, l, a, n - .02, n + .03), a1(e, t, r + .07, i - .07, 1, a - .12, n - .028), e.box(t.doorPanel, r + .07, i - .07, .5, .88, n - .028, n - .02);
}
function i1(e, t, n) {
	let r = Ln.z, i = Ln.half, a = Bn(r) - .06, o = a + Ln.wall, s = a + Ln.peak, c = (e) => U.eaveZ + (e - U.eave) * ((U.ridgeZ - U.eaveZ) / (U.ridge - U.eave));
	e.poly(t.siding, [
		$(n - i, a, r),
		$(n + i, a, r),
		$(n + i, o, r),
		$(n, s, r),
		$(n - i, o, r)
	], q_), e.poly(t.siding, [
		$(n - i, o, c(o)),
		$(n - i, a, r),
		$(n - i, o, r)
	], J_), e.poly(t.siding, [
		$(n + i, a, r),
		$(n + i, o, c(o)),
		$(n + i, o, r)
	], J_);
	let l = .16, u = i + l, d = X_(s + .08 - (o - .1), u);
	e.poly(t.roof, [
		$(n - i - l, o - .1, c(o - .1)),
		$(n - i - l, o - .1, r - l),
		$(n, s + .08, r - l),
		$(n, s + .08, c(s + .08))
	], d), e.poly(t.roof, [
		$(n + i + l, o - .1, r - l),
		$(n + i + l, o - .1, c(o - .1)),
		$(n, s + .08, c(s + .08)),
		$(n, s + .08, r - l)
	], d), c1(e, t.trim, n, s + .13, o - .05, i + l, r - l - .045, .2, .05);
	for (let s of [-1, 1]) {
		let c = s < 0 ? n - i - .12 : n + i - .06;
		e.box(t.trim, c, c + .18, o - .22, o - .06, r - .12, r + .06), e.box(t.trim, s < 0 ? n - i - .03 : n + i - .15, s < 0 ? n - i + .15 : n + i + .03, a, o - .06, r - .05, r + .03);
	}
	let [f, p] = Ln.glass;
	o1(e, t, n, a + f, a + p, Ln.window, r, .1);
}
function a1(e, t, n, r, i, a, o) {
	e.poly(t.litGlass, [
		$(n, i, o),
		$(r, i, o),
		$(r, a, o),
		$(n, a, o)
	], (e) => [(e.x - n) / (r - n), (e.y - i) / (a - i)]);
}
function o1(e, t, n, r, i, a, o, s = .11) {
	let c = r + (i - r) * .5;
	a1(e, t, n - a, n + a, r, i, o - .01);
	let l = s;
	e.box(t.trim, n - a - l, n - a, r - .05, i + .05, o - .05, o), e.box(t.trim, n + a, n + a + l, r - .05, i + .05, o - .05, o), e.box(t.trim, n - a - l - .02, n + a + l + .02, i, i + l + .02, o - .06, o), e.box(t.trim, n - a - l - .04, n + a + l + .04, r - .1, r - .03, o - .09, o), e.box(t.trim, n - a, n + a, r - .04, r, o - .05, o), e.box(t.trim, n - a, n + a, c - .025, c + .025, o - .04, o - .01), e.box(t.trim, n - a, n + a, i - .05, i, o - .04, o - .01);
	for (let r of [1 / 3, 2 / 3]) e.box(t.trim, n - a + a * 2 * r - .011, n - a + a * 2 * r + .011, c, i, o - .03, o - .012);
	e.box(t.trim, n - a, n + a, (c + i) / 2 - .011, (c + i) / 2 + .011, o - .03, o - .012);
}
function s1(e, t) {
	let { left: n, right: r, front: i, floor: a, beam: o, eave: s, eaveZ: c, columns: l, column: u } = jn, d = U.front;
	e.box(t.deck, n, r, a - .06, a, i, d), e.box(t.trim, n, r, a - .1, a - .04, i - .03, i + .02), e.box(t.trim, n + .02, r - .02, 0, a - .1, i + .03, i + .06), e.box(t.trim, r - .05, r, 0, a - .06, i, d), e.box(t.granite, zn.x0, zn.x1, 0, zn.y, zn.z0, zn.z1);
	let f = i + .2;
	for (let n of l) e.box(t.trim, n - u, n + u, a, o, f - u, f + u), e.box(t.trim, n - u - .04, n + u + .04, a, a + .3, f - u - .04, f + u + .04), e.box(t.trim, n - u - .05, n + u + .05, o - .16, o, f - u - .05, f + u + .05);
	let p = n - .06, m = r + .06, h = U.eave;
	e.box(t.trim, n, r, o, s - .06, i + .05, i + .32), e.box(t.trim, p, m, s - .1, s + .02, c - .02, i + .1);
	for (let a of [n, r - .25]) e.box(t.trim, a, a + .25, o, s - .06, i + .05, d);
	e.poly(t.trim, [
		$(n, o + .2, i + .3),
		$(n, o + .2, d),
		$(r, o + .2, d),
		$(r, o + .2, i + .3)
	], q_);
	let g = U.eaveZ - c, _ = h - s;
	e.poly(t.metal, [
		$(p, s, c),
		$(m, s, c),
		$(m, h, U.eaveZ),
		$(p, h, U.eaveZ)
	], Y_(_, g));
	for (let n of [p, m]) l1(e, t.metal, $(n, s - .03, c - .02), $(n, h - .01, U.eaveZ), .03, .07);
	e.poly(t.trim, [
		$(p, s - .1, d),
		$(p, s - .1, c),
		$(p, h - .02, U.eaveZ)
	], J_), e.poly(t.trim, [
		$(m, s - .1, c),
		$(m, s - .1, d),
		$(m, h - .02, U.eaveZ)
	], J_), e.poly(t.trim, [
		$(p, s - .02, c),
		$(p, s - .02, U.eaveZ),
		$(m, s - .02, U.eaveZ),
		$(m, s - .02, c)
	], q_);
	let v = new Ou(.065, .065, m - p, 10, 1, !1, 0, Math.PI);
	v.rotateZ(Math.PI / 2), v.rotateX(Math.PI), v.translate((p + m) / 2, s - .02, -(c - .06)), e.add(t.trim, v);
}
function c1(e, t, n, r, i, a, o, s, c) {
	let l = r - i, u = Math.hypot(a, l), d = s * u / a, f = o + c;
	for (let c of [-1, 1]) {
		let p = n + c * a, m = p - c * s * l / u, h = i - s * a / u;
		c < 0 ? (e.poly(t, [
			$(m, h, o),
			$(n, r - d, o),
			$(n, r, o),
			$(p, i, o)
		], q_), e.poly(t, [
			$(m, h, o),
			$(m, h, f),
			$(n, r - d, f),
			$(n, r - d, o)
		], q_)) : (e.poly(t, [
			$(n, r - d, o),
			$(m, h, o),
			$(p, i, o),
			$(n, r, o)
		], q_), e.poly(t, [
			$(n, r - d, o),
			$(n, r - d, f),
			$(m, h, f),
			$(m, h, o)
		], q_));
	}
}
function l1(e, t, n, r, i, a) {
	e.beam(t, n, r, i, a);
}
// src/scene3d/world.ts
var u1 = $((Nn[0] + Nn[1]) / 2, 2.15, U.front - .4);
function d1(e, t = !1) {
	T1 = void 0, E1 = void 0;
	let n = pn[e], r = t && !n.snow ? {
		...n,
		snow: !0,
		litter: void 0
	} : n, i = new Ng(), a = p1(r);
	m1(i, a, r), b1(i, a), Z_(i, a), S1(i, a), r.snow && v1(i, a);
	let o = i.build();
	o.add(y1(a)), o.add(A1(r)), o.add(M1(e, r)), o.add(I1(r)), o.add(P1()), r.litter && o.add(L1(r.litter));
	let s = [
		a.road,
		a.gravel,
		a.sidewalk,
		a.walk,
		a.cobble,
		a.granite,
		a.postStone,
		a.roof,
		a.metal,
		a.lawn,
		a.floor,
		...a.boulders
	].map((e) => ({
		material: e,
		roughness: e.roughness,
		color: e.color.clone()
	}));
	return {
		group: o,
		lights: {
			windows: a.litGlass,
			lamp: a.lampGlass,
			porch: a.lantern,
			sideDoor: [a.sideDoor, a.sideDoorPanel]
		},
		wet: (e) => {
			for (let t of s) t.material.roughness = t.roughness * (1 - e * .62), t.material.color.copy(t.color).multiplyScalar(1 - e * .32);
		},
		sky: (e) => {
			a.roof.envMap !== e && (a.roof.envMap || (a.roof.needsUpdate = !0), a.roof.envMap = e);
		}
	};
}
function f1(e, t, n, r) {
	return e.onBeforeCompile = (e) => {
		e.uniforms.macro = { value: t }, e.fragmentShader = e.fragmentShader.replace("#include <map_pars_fragment>", "#include <map_pars_fragment>\nuniform sampler2D macro;").replace("#include <map_fragment>", `#include <map_fragment>
        float blotch = texture2D(macro, vMapUv * ${n.toFixed(5)}).r * 0.65 + texture2D(macro, vMapUv * ${(n * 3.7).toFixed(5)} + 0.31).r * 0.35;
        diffuseColor.rgb *= ${(1 - r).toFixed(3)} + blotch * ${(2 * r).toFixed(3)};`);
	}, e.customProgramCacheKey = () => `vary:${n}:${r}`, e;
}
function p1(e) {
	let t = m_(), [n, r] = g_("#c5c9c2"), [i, a] = o_("#3b3d40"), [o, s] = __("#3a3734"), c = n_(), l = f_(), u = (e) => new cf(e), d = {
		color: "#10161c",
		roughness: .05,
		metalness: .9
	}, f = {
		color: "#3a3f44",
		roughness: .1,
		metalness: .5,
		emissive: "#ffd79a",
		emissiveIntensity: 0
	};
	return {
		lawn: e.snow ? f1(u({
			map: c,
			roughness: .85
		}), t, .09, .07) : f1(u({
			map: t_(e.lawn[1], e.lawn[0]),
			roughness: 1
		}), t, .05, .2),
		floor: e.snow ? f1(u({
			map: c,
			roughness: .85
		}), t, .11, .1) : f1(u({
			map: y_(),
			roughness: 1
		}), t, .08, .25),
		road: f1(u({
			map: r_(e.road[1]),
			roughness: .92
		}), t, .12, .14),
		gravel: f1(u({
			map: v_(),
			roughness: .95
		}), t, .16, .1),
		sidewalk: u({
			map: i_(e.snow ? "#aeaeab" : "#bdb9b0", 1.5),
			roughness: .95
		}),
		walk: u({
			map: a_("#8e9196", 14),
			roughness: .9
		}),
		cobble: u({
			map: a_("#9a988f"),
			roughness: .9
		}),
		granite: u({
			map: a_("#a3a29d"),
			roughness: .85
		}),
		postStone: (() => {
			let [e, t] = x_();
			return u({
				map: e,
				bumpMap: t,
				bumpScale: .9,
				roughness: 1
			});
		})(),
		foundation: u({
			map: a_("#8d8b86", 15),
			roughness: .9
		}),
		boulders: [
			"#7c7a74",
			"#6a6964",
			"#8a857b"
		].map((e, t) => {
			let [n, r] = b_(e, 40 + t * 7);
			return u({
				map: n,
				bumpMap: r,
				bumpScale: 2.2,
				roughness: .9
			});
		}),
		siding: u({
			map: n,
			bumpMap: r,
			bumpScale: 1.4,
			roughness: .85
		}),
		trim: u({
			color: "#f1f0eb",
			roughness: .6
		}),
		roof: u({
			map: i,
			bumpMap: a,
			bumpScale: 2,
			roughness: .95,
			envMapIntensity: .5
		}),
		metal: u({
			map: o,
			bumpMap: s,
			bumpScale: 1,
			roughness: .42,
			metalness: .55
		}),
		snow: u({
			map: c,
			roughness: .85
		}),
		brick: u({
			map: s_(),
			roughness: .92
		}),
		iron: u({
			color: "#1a1b1c",
			roughness: .45,
			metalness: .6
		}),
		door: u({
			color: "#7a3b20",
			roughness: .38
		}),
		doorPanel: u({
			color: "#5c2b16",
			roughness: .42
		}),
		sideDoor: new lf({
			color: "#111d37",
			roughness: .72,
			envMapIntensity: .4,
			specularIntensity: .08,
			emissive: "#1c3266",
			emissiveIntensity: 0
		}),
		sideDoorPanel: new lf({
			color: "#0b152b",
			roughness: .76,
			envMapIntensity: .4,
			specularIntensity: .08,
			emissive: "#142650",
			emissiveIntensity: 0
		}),
		garageDoor: u({
			color: "#eeede8",
			roughness: .5
		}),
		garagePanel: u({
			color: "#e2e1db",
			roughness: .5
		}),
		groove: u({
			color: "#a9a7a0",
			roughness: .6
		}),
		deck: u({
			color: "#6a4632",
			roughness: .55
		}),
		glass: u(d),
		litGlass: u({
			...d,
			emissive: "#ffffff",
			emissiveMap: l,
			emissiveIntensity: 0
		}),
		lampGlass: u({
			...f,
			color: "#c9d2d6",
			roughness: .05,
			metalness: .1,
			transparent: !0,
			opacity: .35,
			depthWrite: !1
		}),
		lantern: u(f),
		post: u({
			color: "#ebe9e3",
			roughness: .7
		}),
		mailbox: u({
			color: "#22272b",
			roughness: .35,
			metalness: .4
		}),
		flag: u({
			color: "#b3261e",
			roughness: .5
		})
	};
}
function m1(e, t, n) {
	let r = (e) => [e.x, -e.z];
	e.poly(t.lawn, [
		$(-160, 0, 12),
		$(160, 0, 12),
		$(160, 0, 260),
		$(-160, 0, 260)
	], r), e.poly(t.road, [
		$(-80, .005, 2),
		$(80, .005, 2),
		$(80, .005, 12),
		$(-80, .005, 12)
	], r), e.box(t.granite, -80, 80, 0, Nt + .02, 12, 12.16), e.box(t.sidewalk, -80, 80, 0, Nt, 12.16, jt);
	let { left: i, right: a, garageLeft: o, garageRight: s, garageZ: c } = Pt, l = .022;
	e.poly(t.gravel, [
		$(i, l, jt),
		$(a, l, jt),
		$(s, l, c),
		$(o, l, c),
		$(o, l, 20.8),
		$(i - .7, l, 16.5)
	], r), e.poly(t.gravel, It.map(([e, t]) => $(e, l, t)), r), e.poly(t.cobble, [
		$(H.left, .026, c - .32),
		$(H.right, .026, c - .32),
		$(H.right, .026, c),
		$(H.left, .026, c)
	], r), e.poly(t.cobble, [
		$(Sn.left, .026, c - .32),
		$(Sn.right, .026, c - .32),
		$(Sn.right, .026, Sn.front),
		$(Sn.left, .026, Sn.front)
	], r);
	let u = At(61);
	for (let n = jt + .1; n < c - .3; n += .23) {
		let r = a + (s - a) * (n - jt) / (c - jt) + .08, i = .035 + u() * .03;
		e.box(u() < .5 ? t.granite : t.cobble, r - .07, r + .07, 0, i, n, n + .2);
	}
	for (let [n, r, i] of Kn) h1(e, t.walk, n, r, i, u);
	n.snow && (_1(e, t.snow, i - .55, jt + .5, -10.6, 17.9, .95, .38, 3), _1(e, t.snow, a + .5, jt + .5, s + .45, 21.4, .85, .32, 4));
}
function h1(e, t, n, r, i, a) {
	let o = [];
	for (let e = 0; e < 7; e++) {
		let t = e / 7 * Math.PI * 2 + a() * .3, s = i * (.4 + a() * .14);
		o.push($(n + Math.cos(t) * s * 1.15, .035, r + Math.sin(t) * s * .85));
	}
	e.poly(t, o, (e) => [e.x, -e.z]);
}
function g1(e) {
	let t = At(e), n = Array.from({ length: 64 }, () => t());
	return (e) => {
		let t = Math.floor(e), r = e - t, i = n[(t % 64 + 64) % 64];
		return i + (n[((t + 1) % 64 + 64) % 64] - i) * r * r * (3 - 2 * r);
	};
}
function _1(e, t, n, r, i, a, o, s, c) {
	let l = Math.hypot(i - n, a - r), [u, d] = [(i - n) / l, (a - r) / l], [f, p] = [-d, u], m = g1(c * 31 + 1), h = g1(c * 31 + 2), g = g1(c * 31 + 3), _ = Math.max(4, Math.ceil(l / .18)), v = [], y = [], b = [];
	for (let e = 0; e <= _; e++) {
		let t = e / _ * l, i = Math.sqrt(Math.min(1, t / .7, (l - t) / .7)), a = o * (.8 + .4 * m(t * .3)) * (.35 + .65 * i), c = s * (.72 + .34 * h(t * .3) + .22 * h(t * 1.4 + 20)) * i;
		for (let e = 0; e <= 14; e++) {
			let i = e / 14 * Math.PI, o = Math.cos(i) * a / 2, s = Math.sin(i) ** (.6 * (o < 0 ? 1.15 : .9)) * c * (.86 + .28 * g(t * 2.3 + e * .8)) - .03, l = $(n + u * t + f * o, s, r + d * t + p * o);
			v.push(l.x, l.y, l.z), y.push(t / 2, i * a / 4);
		}
	}
	for (let e = 0; e < _; e++) for (let t = 0; t < 14; t++) {
		let n = e * 15 + t;
		b.push(n, n + 14 + 1, n + 1, n + 1, n + 14 + 1, n + 14 + 2);
	}
	let x = new qc();
	if (x.setAttribute("position", new Z(v, 3)), x.setAttribute("uv", new Z(y, 2)), x.setIndex(b), x.computeVertexNormals(), x.getAttribute("normal").getY(7) < 0) {
		for (let e = 0; e < b.length; e += 3) [b[e + 1], b[e + 2]] = [b[e + 2], b[e + 1]];
		x.setIndex(b), x.computeVertexNormals();
	}
	e.add(t, x);
}
function v1(e, t) {
	for (let [n, r] of [[-30, Pt.left - .6], [.65, 40]]) _1(e, t.snow, n, 12.5, r, 12.5, 1.05, .5, Math.round(n + 50));
}
function y1(e) {
	let [t, n, r, i] = [
		-56,
		H.left - .02,
		22.75,
		70
	], a = [], o = [], s = [];
	for (let e = 0; e <= 44; e++) {
		let s = r + (i - r) * (e / 44) ** 1.6;
		for (let e = 0; e <= 46; e++) {
			let r = t + (n - t) * (e / 46) ** .7, i = Math.max(Xn(Math.min(r, H.left - .1), Math.max(s, 22.9)), 1.7);
			a.push(r, i, -s), o.push(r, s);
		}
	}
	for (let e = 0; e < 44; e++) for (let t = 0; t < 46; t++) {
		let n = e * 47 + t;
		s.push(n, n + 1, n + 46 + 2, n, n + 46 + 2, n + 46 + 1);
	}
	let c = new qc();
	c.setAttribute("position", new Z(a, 3)), c.setAttribute("uv", new Z(o, 2)), c.setIndex(s), c.computeVertexNormals();
	let l = new Ll(c, e.floor);
	return l.receiveShadow = !0, l.castShadow = !0, l;
}
function b1(e, t) {
	let n = At(19), r = H.left - .1;
	e.box(t.floor, -40, r, 0, Yn.step.y, Yn.step.z0, Yn.step.z1);
	let i = (i, a, o, s, c) => {
		let l = c;
		for (; l < r - .2;) {
			let c = n() < .18 ? 1.35 : 1, u = (.65 + n() * .95) * c, d = o * (.42 + n() * .24) * c, f = Math.min(l + u / 2, r - u * .42);
			x1(e, t.boulders[Math.floor(n() * 3)], f, a + d * .86, i + (n() - .5) * .3, u * .55, d, s * (.48 + n() * .22), n), l += u * (.8 + n() * .12);
		}
	};
	Yn.rows.forEach(({ z: e, y: t, height: n, depth: r }, a) => i(e, t, n, r, -26 - a % 2 * .4));
	for (let [r, i, a] of [
		[
			-13.2,
			25.2,
			1.3
		],
		[
			-17.5,
			27.5,
			1.7
		],
		[
			-11.4,
			28.4,
			.9
		],
		[
			-21,
			24.6,
			1.1
		]
	]) x1(e, t.boulders[0], r, Xn(r, i) + a * .15, i, a * .9, a * .5, a * .75, n);
}
function x1(e, t, n, r, i, a, o, s, c) {
	let l = Ag(new qd(1, 3).deleteAttribute("normal").deleteAttribute("uv")), u = l.getAttribute("position"), d = Array.from({ length: 7 }, (e, t) => {
		let n = c() * Math.PI * 2, r = Math.acos(2 * c() - 1), i = 1.6 + t * .9 + c();
		return [
			Math.sin(r) * Math.cos(n) * i,
			Math.cos(r) * i,
			Math.sin(r) * Math.sin(n) * i,
			c() * 6.28,
			.11 / (1 + t * .45)
		];
	}), f = [[
		0,
		0,
		1,
		.7 + c() * .12
	]];
	for (let e = 0; e < 3; e++) {
		let e = c() * Math.PI * 2, t = .5 + c() * 1.6;
		f.push([
			Math.sin(t) * Math.cos(e),
			Math.cos(t),
			Math.sin(t) * Math.sin(e),
			.74 + c() * .16
		]);
	}
	for (let e = 0; e < u.count; e++) {
		let t = u.getX(e), n = u.getY(e), r = u.getZ(e), i = 1;
		for (let [e, a, o, s, c] of d) i += c * Math.sin(t * e + n * a + r * o + s);
		let c = (Math.abs(t) ** 4 + Math.abs(n) ** 4 + Math.abs(r) ** 4) ** .25;
		i /= c ** .45, t *= i, n *= i, r *= i;
		for (let [e, i, a, o] of f) {
			let s = t * e + n * i + r * a - o;
			s > 0 && (t -= e * s * .88, n -= i * s * .88, r -= a * s * .88);
		}
		u.setXYZ(e, t * a, Math.max(n, -.5) * o, r * s);
	}
	l.rotateY((c() - .5) * .7), l.rotateZ((c() - .5) * .18), l.translate(n, r, -i);
	let p = new Float32Array(u.count * 2), m = c() * 10;
	for (let e = 0; e < u.count; e++) p[e * 2] = u.getX(e) * .8 + u.getZ(e) * .55 + m, p[e * 2 + 1] = u.getY(e) * .8 + m * .7;
	l.setAttribute("uv", new Z(p, 2)), l.computeVertexNormals(), e.add(t, l);
}
function S1(e, t) {
	let { x: n, z: r, post: i } = Rt;
	w1(e, t.postStone, n, r, Nt - .1, i, .2), C1(e, t, n, r, i);
	let { x: a, z: o } = Bt;
	e.box(t.post, a - .045, a + .045, Nt, 1.06, o - .045, o + .045), e.box(t.post, a - .06, a + .06, 1, 1.06, o - .25, o + .3), e.box(t.mailbox, a - .1, a + .1, 1.06, 1.18, o - .22, o + .32);
	let s = new Ou(.1, .1, .54, 16, 1, !1, -Math.PI / 2, Math.PI);
	s.rotateX(Math.PI / 2), s.translate(a, 1.18, -(o + .05)), e.add(t.mailbox, s), e.box(t.flag, a + .105, a + .125, 1.12, 1.36, o + .05, o + .09);
}
function C1(e, t, n, r, i) {
	let a = (t, i, a, o, s) => {
		let c = new Ou(s * Math.SQRT2, o * Math.SQRT2, a - i, 4, 1).toNonIndexed();
		c.rotateY(Math.PI / 4), c.computeVertexNormals(), c.translate(n, (i + a) / 2, -r), e.add(t, c);
	};
	e.rod(t.iron, $(n, i, r), $(n, i + .12, r), .075, .055, 16), a(t.iron, i + .12, i + .2, .05, .13);
	for (let a of [-.055, .055]) e.rod(t.trim, $(n + a, i + .2, r), $(n + a, i + .33, r), .014, .014, 8);
	a(t.lampGlass, i + .2, i + .52, .125, .155);
	for (let [a, o] of [
		[-1, -1],
		[1, -1],
		[-1, 1],
		[1, 1]
	]) e.rod(t.iron, $(n + a * .13, i + .2, r + o * .13), $(n + a * .16, i + .52, r + o * .16), .009, .009, 5);
	a(t.iron, i + .52, i + .55, .165, .17), a(t.iron, i + .55, i + .69, .18, .04);
	let o = new qd(.03, 2);
	o.translate(n, i + .71, -r), e.add(t.iron, o), e.rod(t.iron, $(n, i + .73, r), $(n, Rt.height, r), .012, .002, 6);
}
function w1(e, t, n, r, i, a, o) {
	let s = a - i, c = new Du(o, s, o, 4, 16, 4);
	Pg(c, o, s, o);
	let l = At(911), u = Array.from({ length: 5 }, () => [
		6 + l() * 16,
		6 + l() * 16,
		l() * 6.3,
		.002 + l() * .004
	]), d = (e, t, n) => {
		let r = .004;
		for (let [i, a, o, s] of u) r += s * Math.sin(e * i + t * a + o + n * 1.7);
		return r;
	}, f = c.getAttribute("position"), p = o / 2;
	for (let e = 0; e < f.count; e++) {
		let t = f.getX(e), n = f.getY(e), r = f.getZ(e), i = Math.abs(Math.abs(t) - p) < 1e-5, a = Math.abs(Math.abs(r) - p) < 1e-5, o = Math.min(1, (s / 2 - n) / .04), c = t, l = r;
		if (i && (c += Math.sign(t) * d(n, r, Math.sign(t)) * o), a && (l += Math.sign(r) * d(n, t, 2 + Math.sign(r)) * o), i && a) {
			let e = (.003 + .003 * Math.sin(n * 23 + t * 40)) * o;
			c -= Math.sign(t) * e, l -= Math.sign(r) * e;
		}
		f.setXYZ(e, c, n, l);
	}
	c.computeVertexNormals(), c.translate(n, i + s / 2, -r), e.add(t, c);
}
var T1, E1, D1 = () => T1 ??= c_(), O1 = () => E1 ??= l_(), k1 = (e, t) => `#${new X(e).multiplyScalar(t).getHexString()}`;
function A1(e) {
	let t = new Gs(), n = $(Vt.x, Xn(Vt.x, Vt.z) - .2, Vt.z), r = new Ng(), i = new cf({
		color: "#5d5650",
		roughness: 1
	}), a = At(12), o = e.canopy ? 4 : 7, s = (e, t, n, c, l) => {
		let u = e.clone().addScaledVector(t, n);
		if (r.rod(i, e, u, c, c * .72, l < 2 ? 9 : 5), l >= o) return;
		let d = l === 0 ? 3 : a() < .6 ? 2 : 3;
		for (let e = 0; e < d; e++) {
			let r = .42 + a() * .3, i = e / d * Math.PI * 2 + a() * 1.2, o = new J(Math.cos(i), 0, Math.sin(i)).cross(t).normalize(), f = t.clone().applyAxisAngle(o, r).lerp(new J(0, 1, 0), .22).normalize();
			s(u, f, n * (.7 + a() * .12), c * .66, l + 1);
		}
	};
	s(n, new J(.04, 1, .01).normalize(), 6.4, .42, 0), t.add(r.build());
	let c = n.y + 13.5;
	if (e.canopy) {
		let [n, r, i] = e.canopy;
		t.add(K_([{
			center: $(Vt.x + .3, c, Vt.z),
			radii: new J(5.6, 4.4, 5),
			cards: 1400,
			size: [1.3, 2.1],
			colors: [
				k1(n, .9),
				n,
				r,
				r,
				i
			]
		}], D1(), 3));
	} else t.add(K_([{
		center: $(Vt.x, c + .4, Vt.z),
		radii: new J(5.6, 4.6, 5.2),
		cards: 320,
		size: [1.5, 2.5],
		colors: ["#5a514b", "#4d4540"]
	}], O1(), 4, .35));
	return t;
}
var j1 = [
	"#58504a",
	"#655c55",
	"#4f4843",
	"#6b625b"
];
function M1(e, t) {
	let n = new Gs(), r = At(77), i = [], a = [], o = [], s = new Ng(), c = new uf({ color: "#4a433e" }), l = e === "winter", u = l ? j1 : t.woods, d = [
		t.conifer,
		k1(t.conifer, 1.2),
		k1(t.conifer, .8)
	], f = (e, t, n) => {
		let a = Xn(e, t), o = 4 + r() * 2.6, d = a + n - o * .75, f = o * .8;
		i.push({
			center: $(e, d, t),
			radii: new J(o, f, o * .9),
			cards: l ? 46 : 70,
			size: [2.2, 3.8],
			colors: u
		}), s.rod(c, $(e, a - .3, t), $(e + (r() - .5) * 1.2, d - f * .2, t + (r() - .5)), .26 + r() * .14, .13, 7);
	}, p = (e, t, n, o = 11, f = 9) => {
		let p = Xn(e, t);
		if (r() < (l ? .32 : .18)) {
			let n = o + 2 + r() * 7;
			a.push({
				center: $(e, p + n / 2, t),
				radii: new J(2.3 + r(), n / 2, 2.3 + r()),
				cone: !0,
				cards: 64,
				size: [1.5, 2.6],
				colors: d
			});
			return;
		}
		let m = o + r() * f, h = 3.6 + r() * 2.8, g = p + (n ? m * .56 : m - h * .8), _ = n ? m * .46 : h * .85;
		i.push({
			center: $(e, g, t),
			radii: new J(h, _, h * .9),
			cards: Math.round((l ? 34 : 46) * Math.max(1, _ / h)),
			size: [2.2, 3.8],
			colors: u
		}), t < 110 && s.rod(c, $(e, p, t), $(e + (r() - .5) * .6, g - _ * .3, t), .24, .15, 5);
	};
	for (let e = 0; e < 6; e++) f(-46 + r() * 26, 27 + r() * 18, 18 + r() * 8);
	for (let e = 0; e < 4; e++) p(14 + r() * 14, 25 + r() * 8, !0, 10, 7);
	let m = g1(91);
	for (let e = -70; e < 70; e += 3.4 + r() * 3) p(e, 62 + m(e * .08) * 8 + r() * 3, !0, 8, 6);
	for (let e = 0; e < 230; e++) {
		let e = 80 + r() ** .85 * 140;
		p((r() * 2 - 1) * (e * .76 + 12), e, !1, 9, 8);
	}
	for (let e = -9; e < 40; e += 1.4 + r() * 1.6) {
		let t = e > 10 ? 22 + r() * 10 : 31 + r() * 2, n = .9 + r() * 1.1;
		o.push({
			center: $(e, n * .8, t),
			radii: new J(n * 1.4, n, n),
			cards: 16,
			size: [.9, 1.6],
			colors: u.map((e) => k1(e, .82))
		});
	}
	for (let e = 0; e < 26; e++) {
		let e = -40 + r() * 28, t = 23.5 + r() * 14, n = .7 + r() * .9;
		o.push({
			center: $(e, Xn(e, t) + n * .7, t),
			radii: new J(n * 1.3, n, n),
			cards: 14,
			size: [.8, 1.4],
			colors: u.map((e) => k1(e, .78))
		});
	}
	n.add(s.build(!0, !1));
	for (let e of [
		K_(i, l ? O1() : D1(), 21, l ? .3 : .5, !0),
		K_(a, D1(), 22, .5, !0),
		K_(o, l ? O1() : D1(), 23, l ? .3 : .5, !0)
	]) e.castShadow = !1, e.receiveShadow = !1, n.add(e);
	return n.add(N1(l ? "#4a4c50" : k1(t.woods[0], .7))), n;
}
function N1(e) {
	let t = g1(57), n = g1(58), r = [];
	for (let e = -420; e < 420; e += 3) {
		let i = (e) => 16 + t(e * .012) * 22 + n(e * .2) * 5, a = $(e, -2, 330), o = $(e + 3, -2, 330), s = $(e + 3, i(e + 3), 330), c = $(e, i(e), 330);
		r.push(a.x, a.y, a.z, o.x, o.y, o.z, s.x, s.y, s.z, a.x, a.y, a.z, s.x, s.y, s.z, c.x, c.y, c.z);
	}
	let i = new qc();
	return i.setAttribute("position", new Z(r, 3)), i.computeVertexNormals(), new Ll(i, new uf({ color: e }));
}
function P1() {
	let e = new Gs(), t = h_(), n = (n, r, i, a, o, s = .035) => {
		let c = new Ll(new Yd(i, a), F1(t, o));
		c.rotation.x = -Math.PI / 2, c.position.copy($(n, s, r)), c.renderOrder = 1, e.add(c);
	};
	for (let e = jn.left + .6; e < jn.right; e += 1.6) n(e, jn.front - .05, 2.4, .9, .42);
	for (let [e, t] of H.doors) n((e + t) / 2, H.front - .12, t - e + .8, .9, .35);
	n(Tn.x, Sn.front - .5, 2.2, 1.6, .4);
	for (let [e, t] of Wn) n(e, Gn, t * 3.2, t * 2.5, .5);
	return n(-14, 20.55, 8, 1.2, .45), n(Rt.x, Rt.z, .6, .6, .4, Nt + .01), n(Bt.x, Bt.z, .45, .45, .35, Nt + .01), e;
}
function F1(e, t) {
	return new Tl({
		color: "#000",
		alphaMap: e,
		transparent: !0,
		opacity: t,
		depthWrite: !1,
		polygonOffset: !0,
		polygonOffsetFactor: -1
	});
}
function I1(e) {
	let t = Wn.map(([t, n, r]) => {
		let [i, a] = r && e.accent ? e.accent : e.shrub;
		return {
			center: $(t, n * .78, Gn),
			radii: new J(n * 1.05, n * .85, n * .8),
			cards: Math.round(70 + n * 60),
			size: [.35, .6],
			colors: [
				i,
				a,
				k1(i, .8)
			]
		};
	}), n = new Gs();
	return n.add(K_(t, D1(), 5)), e.snow && n.add(K_(Wn.map(([e, t]) => ({
		center: $(e, t * 1.32, Gn),
		radii: new J(t * .85, t * .22, t * .62),
		cards: 30,
		size: [.3, .5],
		colors: ["#f3f6f9", "#e4eaf0"]
	})), D1(), 6)), n;
}
function L1(e) {
	let t = At(31), n = new Yl(new Yd(1, 1), new uf({
		map: D1(),
		alphaTest: .5,
		side: 2,
		alphaToCoverage: !0
	}), 420), r = new _s(), i = new Jo().setFromAxisAngle(new J(1, 0, 0), -Math.PI / 2), a = new Jo(), o = new X(), s = (e, t) => e < Pt.garageRight + .25 && e > Pt.left - 1.2 || t > jn.front - .4 && e > jn.left - .4 && e < jn.right + .4 ? !1 : t > jt + .9, c = 0;
	for (let l = 0; c < 420 && l < 2e4; l++) {
		let l = -2 + t() ** .8 * 24, u = jt + 1 + t() * 18;
		if (!s(l, u)) continue;
		a.setFromAxisAngle(new J(0, 1, 0), t() * Math.PI * 2).multiply(i);
		let d = .4 + t() * .5;
		r.compose($(l, .03 + t() * .01, u), a, new J(d, d, d)), n.setMatrixAt(c, r), n.setColorAt(c, o.set(e[c % e.length])), c++;
	}
	return n.count = c, n.receiveShadow = !0, n;
}
function R1(e) {
	e.traverse((e) => {
		let t = e;
		t.geometry?.dispose();
		let n = t.material ? Array.isArray(t.material) ? t.material : [t.material] : [];
		for (let e of n) {
			for (let [t, n] of Object.entries(e)) t !== "envMap" && n && typeof n == "object" && "isTexture" in n && n.dispose();
			e.dispose();
		}
	});
}
// src/scene3d/renderer.ts
var z1 = 25, B1 = Math.PI / 180;
function V1(e, t) {
	let n = (t - z1) * B1, r = e * B1;
	return new J(Math.cos(r) * Math.sin(n), Math.sin(r), -Math.cos(r) * Math.cos(n));
}
var H1 = V1(38, 230), U1 = new X("#fff3e2"), W1 = new X("#fff6ea"), G1 = {
	wind: 1.3,
	windFrom: 235
}, K1 = (e) => q1(.5, .95, e), q1 = (e, t, n) => {
	let r = qo.clamp((n - e) / (t - e), 0, 1);
	return r * r * (3 - 2 * r);
}, J1 = (e) => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2, Y1 = {
	day: {
		exposure: 1,
		bloom: .04,
		threshold: 3,
		focus: 16,
		blur: 1.4,
		vignette: .2,
		grain: .018,
		lift: new X(0, .004, .012),
		gain: new X(1, 1, 1),
		saturation: 1.02
	},
	dawn: {
		exposure: .9,
		bloom: .12,
		threshold: 1.6,
		focus: 16,
		blur: 1.4,
		vignette: .26,
		grain: .022,
		lift: new X(.02, .012, .035),
		gain: new X(1.02, .97, .96),
		saturation: .95
	},
	dusk: {
		exposure: .9,
		bloom: .12,
		threshold: 1.8,
		focus: 16,
		blur: 1.4,
		vignette: .26,
		grain: .022,
		lift: new X(.025, .012, .03),
		gain: new X(1.04, .96, .92),
		saturation: .96
	},
	night: {
		exposure: 1,
		bloom: .16,
		threshold: 1.4,
		focus: 16,
		blur: 1.4,
		vignette: .3,
		grain: .03,
		lift: new X(.006, .012, .03),
		gain: new X(.92, .97, 1.08),
		saturation: .78
	}
}, X1 = 10.55, Z1 = Ut - 1.1, Q1 = 36, $1 = class {
	host;
	onLost;
	canvas;
	renderer;
	scene = new ec();
	camera = new Gf(1, 480 / 210, .3, 6e3);
	post;
	pmrem;
	sky = new W_();
	sun = new Qf("#ffffff", 0);
	lamp = new qf("#ffc98a", 0, 0, 1.2, .75, 2);
	porch = new Yf("#ffc98a", 0, 0, 2);
	beam = new qf("#fff1d6", 0, 60, .42, .5, 2);
	work = new Yf("#fff4e0", 0, 14, 2);
	contact = h_();
	precip = new Ug();
	world;
	wind = new J();
	wetness = 0;
	nextFlash = 0;
	lastFlash = -10;
	placed = [];
	itemsKey = "";
	atCurb;
	truck;
	truckStart = 0;
	view;
	lighting = "";
	look = Y1.day;
	exposure = 1;
	balance = new X(1, 1, 1);
	ready = !1;
	onScreen = !0;
	disposed = !1;
	raf = 0;
	dirty = !0;
	lastDraw = 0;
	start = performance.now();
	resize;
	intersect;
	constructor(e, t) {
		if (this.host = e, this.onLost = t, this.renderer = new Dg({
			antialias: !1,
			alpha: !1,
			powerPreference: "high-performance"
		}), this.canvas = this.renderer.domElement, !this.renderer.capabilities.isWebGL2) throw Error("WebGL 2 is needed.");
		this.renderer.toneMapping = 6, this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = 1, this.renderer.shadowMap.autoUpdate = !1, this.post = new Vg(4), this.pmrem = new Rp(this.renderer), this.camera.position.set(Ct, wt, 0), this.scene.add(this.camera, this.sky.group), this.scene.fog = new $s("#b8c6d4", .0045);
		let n = this.sun;
		n.castShadow = !0, n.shadow.mapSize.set(2048, 2048), n.shadow.bias = -4e-4, n.shadow.normalBias = .025, n.shadow.radius = 2.5, Object.assign(n.shadow.camera, {
			left: -22,
			right: 22,
			top: 22,
			bottom: -22,
			near: 1,
			far: 160
		}), n.target.position.copy($(-1, 0, 22)), this.scene.add(n, n.target), this.lamp.position.copy($(Rt.x, zt, Rt.z)), this.lamp.target.position.copy($(Rt.x + .4, 0, Rt.z + .6)), this.lamp.castShadow = !0, this.lamp.shadow.mapSize.set(512, 512), this.lamp.shadow.bias = -8e-4, this.lamp.shadow.radius = 3, this.lamp.target.position.copy($(Lt.x, 0, Lt.z + .3)), this.porch.position.copy(u1), this.scene.add(this.lamp, this.lamp.target, this.porch, this.beam, this.beam.target, this.work, this.precip.group), this.canvas.addEventListener("webglcontextlost", this.onContextLost), e.appendChild(this.canvas), this.resize = new ResizeObserver(() => this.fit()), this.resize.observe(e), "IntersectionObserver" in window && (this.intersect = new IntersectionObserver((e) => {
			this.onScreen = e[e.length - 1].isIntersecting, this.onScreen && this.invalidate();
		}), this.intersect.observe(e)), document.addEventListener("visibilitychange", this.invalidate), this.fit();
	}
	update(e) {
		let t = this.view;
		this.view = e;
		let n = this.seconds(), r = (e.weather?.snow ?? 0) >= .3 && e.season !== "winter", i = `${e.season}|${r}`;
		this.world?.key !== i && (this.world && (this.scene.remove(this.world.world.group), R1(this.world.world.group)), this.world = {
			key: i,
			world: d1(e.season, r)
		}, this.scene.add(this.world.world.group), this.lighting = "", this.ready = !1), this.light(e), this.items(e, n, t), this.setTruck(e.phase === "morning", n + (this.placed.some((e) => e.move) ? 4.5 : 0));
		let a = Y1[e.sky];
		this.look = {
			...a,
			exposure: a.exposure * this.exposure,
			balance: this.balance
		}, this.dirty = !0, this.renderer.shadowMap.needsUpdate = !0, this.ready ? this.invalidate() : this.renderer.compileAsync(this.scene, this.camera).catch(() => void 0).then(() => {
			this.ready = !0, this.invalidate();
		});
	}
	dispose() {
		if (!this.disposed) {
			this.disposed = !0, cancelAnimationFrame(this.raf), this.resize.disconnect(), this.intersect?.disconnect(), document.removeEventListener("visibilitychange", this.invalidate), this.canvas.removeEventListener("webglcontextlost", this.onContextLost), this.world && R1(this.world.world.group);
			for (let e of this.placed) R1(e.holder);
			this.truck && R1(this.truck.root), this.contact.dispose(), this.precip.dispose(), this.sky.dispose(), this.post.dispose(), this.pmrem.dispose(), this.renderer.dispose(), this.renderer.forceContextLoss(), this.canvas.remove();
		}
	}
	light(e) {
		let { elevation: t, azimuth: n } = e.sun, r = e.season, i = e.weather, a = `${t.toFixed(1)}|${n.toFixed(1)}|${e.sky}|${r}|${JSON.stringify(i ?? "")}|${this.world?.key}`;
		if (a === this.lighting) return;
		this.lighting = a;
		let o = V1(t, n), s = q1(-1.5, -11, t), c = i?.clouds ?? (r === "winter" ? .42 : r === "summer" ? .28 : .36), l = K1(c), u = i?.rain ?? 0, d = i?.snow ?? 0, f = i?.fog ?? 0, p = (r === "summer" ? 4 : 2.6) + l * 5 + f * 4;
		this.sky.set({
			sun: o,
			night: s,
			clouds: c,
			overcast: l,
			turbidity: p
		});
		let { wind: m, windFrom: h } = i ?? G1;
		this.wind.copy(V1(0, h + 180)).setY(0).normalize().multiplyScalar(m);
		let g = new X(r === "winter" ? "#c9cfd6" : r === "autumn" ? "#6d5a3a" : "#4a5a32").multiplyScalar(.45), _ = q1(3, 16, t), { environment: v, horizon: y, front: b } = this.sky.bake(this.renderer, this.pmrem, g, .8 * _), x = Math.max(.004, y.r * .2126 + y.g * .7152 + y.b * .0722), S = r === "winter" || this.world?.key.endsWith("|true") ? .8 : 1;
		this.exposure = qo.clamp(.8 * S / x ** .72, .2, 5);
		let C = q1(-.5, 7, t), w = q1(0, 20, t);
		C > 0 ? (this.sun.position.copy(o).multiplyScalar(80).add(this.sun.target.position), this.sun.color.set("#ff9b54").lerp(U1, w), this.sun.intensity = 5.4 * Math.max(x, .08) * C * (1 - Math.min(c, .5) * .3) * (1 - l * .86)) : (this.sun.position.copy(H1).multiplyScalar(80).add(this.sun.target.position), this.sun.color.set("#90a8d8"), this.sun.intensity = .05 * s * (1 - l * .9)), this.sun.shadow.radius = 2.5 + l * 9;
		let T = new J(0, 0, 1), E = C > 0 ? Math.max(0, o.dot(T)) * this.sun.intensity / Math.PI : 0, D = .55 * (b.r * .2126 + b.g * .7152 + b.b * .0722), O = new X(E * this.sun.color.r / W1.r + D, E * this.sun.color.g / W1.g + D, E * this.sun.color.b / W1.b + D), k = O.r * .2126 + O.g * .7152 + O.b * .0722, A = (e) => qo.lerp(1, qo.clamp(k / Math.max(e, 1e-4), .6, 1.6), _);
		this.balance.setRGB(A(O.r), A(O.g), A(O.b));
		let j = qo.clamp(Math.sqrt(.8 / Math.max(k / x, .001)), 1, 1.5);
		this.exposure *= qo.lerp(1, j, _), this.scene.environment = v, this.scene.environmentIntensity = 1, this.world?.world.sky(v);
		let M = this.scene.fog, N = ui(i);
		M.color.copy(y).multiplyScalar(1 - N * .3 * l), M.density = (r === "winter" ? .0036 : .0042) * (1 + s * .3 + l * .5 + u * 1.6 + d * 2.4) + f * .028, this.sky.setDeck({
			amount: l,
			dark: N,
			rain: Math.min(1, u + d * .4),
			wind: this.wind
		}, M.color), this.precip.set(u, d, this.wind, y), this.wetness = Math.min(1, u * 1.4 + (u > 0 ? .2 : 0)), this.world?.world.wet(this.wetness);
		let P = dn[e.sky].lights, ee = this.world?.world.lights;
		if (ee) {
			ee.windows.emissiveIntensity = P ? .5 : 0, ee.lamp.emissiveIntensity = P ? 4 : 0, ee.lamp.opacity = P ? 1 : .35, ee.porch.emissiveIntensity = P ? 3 : 0;
			for (let e of ee.sideDoor) e.emissiveIntensity = P ? .04 : 0;
		}
		this.lamp.intensity = P ? 7 : 0, this.porch.intensity = P ? 1.6 : 0, this.renderer.shadowMap.needsUpdate = !0;
	}
	items(e, t, n) {
		let r = e.items.map((e) => `${e.kind}:${e.color}:${e.symbol}`).join("|"), i = e.atCurb;
		if (r !== this.itemsKey) {
			for (let e of this.placed) this.scene.remove(e.holder), R1(e.holder);
			this.placed = e.items.map((e, t) => {
				let n = O_(e, t + 1), r = new Gs(), i = new Gs();
				i.position.set(0, .15, -.3), n.root.position.set(0, -.15, .3), i.add(n.root);
				let a = new Ll(new Yd(Wt[e.kind] * 1.5, 1.15), F1(this.contact, .6));
				return a.rotation.x = -Math.PI / 2, a.position.y = .012, a.renderOrder = 1, r.add(i, a), this.scene.add(r), {
					key: `${t}`,
					prop: n,
					shade: a,
					holder: r,
					tilt: i,
					lid: 0
				};
			}), this.itemsKey = r, this.atCurb = void 0;
		}
		let a = nn(e.items, i), o = this.atCurb !== void 0 && this.atCurb !== i && e.animate && n !== void 0, s = nn(e.items, !i), c = an().map(([e, t, n]) => $(e, t, n));
		i || c.reverse(), this.placed.forEach((e, n) => {
			let r = a[n];
			if (o) {
				let i = s[n], a = new zu([
					$(i.x, i.y, i.z),
					...c.slice(1, -1),
					$(r.x, r.y, r.z)
				], !1, "centripetal");
				e.move = {
					curve: a,
					start: t + n * .55,
					duration: 2.4 + a.getLength() * .12
				};
			} else e.move || (e.holder.position.copy($(r.x, r.y, r.z)), e.holder.rotation.set(0, 0, 0), e.tilt.rotation.set(0, 0, 0));
		}), this.atCurb = i;
		let l = e.phase === "collected";
		for (let t of this.placed) t.prop.load && (t.prop.load.visible = !l), t.shade.visible = !(l && t.prop.kind === "bags"), e.animate || (t.lid = +!!e0(e));
	}
	advanceItems(e) {
		let t = !1, n = this.view ? e0(this.view) : !1;
		for (let r of this.placed) {
			let i = r.move;
			if (i) {
				let n = qo.clamp((e - i.start) / i.duration, 0, 1), a = J1(n), o = i.curve.getPointAt(a), s = i.curve.getTangentAt(a), c = Math.min(1, n / .14, (1 - n) / .14), l = Math.atan2(-s.x, -s.z);
				r.holder.position.copy(o), r.holder.rotation.y = t0(0, l, q1(0, 1, c)), r.prop.kind === "cart" ? r.tilt.rotation.x = -.5 * q1(0, 1, c) : r.holder.position.y += Math.abs(Math.sin(n * Math.PI * 7)) * .025 * c, n >= 1 ? r.move = void 0 : t = !0;
			}
			let a = +!!n;
			r.lid !== a && (r.lid = Math.abs(a - r.lid) < .02 ? a : r.lid + (a - r.lid) * .12, t = !0), r.prop.lid && (r.prop.lid.rotation.x = -1.95 * J1(r.lid));
		}
		return t;
	}
	setTruck(e, t) {
		if (e && !this.truck) {
			this.truckStart = t, this.truck = R_();
			let e = this.truck;
			e.root.scale.x = -1, e.root.position.copy($(Z1, 0, X1)), this.beam.position.set(0, 0, 0), e.headlight.add(this.beam), e.worklight.add(this.work), this.work.position.set(0, 0, 0);
			let n = new Ws();
			n.position.set(-14, -1.1, 0), e.headlight.add(n), this.beam.target = n, this.scene.add(e.root);
		} else !e && this.truck && (this.scene.add(this.beam, this.work), this.beam.intensity = 0, this.work.intensity = 0, this.scene.remove(this.truck.root), R1(this.truck.root), this.truck = void 0);
	}
	advanceTruck(e) {
		let t = this.truck;
		if (!t || !this.view) return;
		let n = this.view.sky !== "day", r = Z1, i = !0;
		if (this.view.animate) {
			let t = e - this.truckStart, n = t < 0 ? .95 : t % Q1 / Q1;
			r = n < .22 ? qo.lerp(-26, Z1, 1 - (1 - n / .22) ** 3) : n < .7 ? Z1 : n < .92 ? qo.lerp(Z1, 48, ((n - .7) / .22) ** 2.2) : -60, i = n >= .18 && n < .72;
		}
		t.root.position.x = r, t.root.visible = r > -40 && r < 47;
		for (let e of t.wheels) e.rotation.z = r / L_;
		let a = this.view.animate ? Math.sin(e * Math.PI * 3) > .2 ? 1 : .08 : 1, o = 1 / Math.max(this.exposure, .5);
		t.beacons.emissiveIntensity = i ? (n ? 3 * o : 6) * a : 0, t.lamps.emissiveIntensity = n ? 4 * o : 1.2, t.tails.emissiveIntensity = n ? 2 * o : .5, this.beam.intensity = n && t.root.visible ? 30 : 0, this.work.intensity = n && t.root.visible ? 9 : 0;
	}
	seconds() {
		return (performance.now() - this.start) / 1e3;
	}
	invalidate = () => {
		!this.raf && !this.disposed && (this.raf = requestAnimationFrame(this.tick));
	};
	tick = (e) => {
		if (this.raf = 0, !this.ready || this.disposed || !this.onScreen || document.hidden || !this.view) return;
		let t = this.view.animate, n = e0(this.view), r = this.placed.some((e) => e.move || e.lid !== +!!n), i = this.view.weather, a = this.precip.active || !!i?.lightning, o = r || t && (!!this.truck || a), s = o ? 1e3 / 30 : t ? 1e3 / 15 : 0;
		if (!this.dirty && s && e - this.lastDraw < s - 2) {
			this.raf = requestAnimationFrame(this.tick);
			return;
		}
		this.lastDraw = e, this.dirty = !1;
		let c = this.seconds(), l = this.advanceItems(c);
		this.advanceTruck(c), (o || l) && (this.renderer.shadowMap.needsUpdate = !0);
		let u = t ? c : 0;
		this.sky.tick(u), this.precip.tick(t ? c : 2.7), this.post.render(this.renderer, this.scene, this.camera, this.lightning(c, t), t ? c % 97 : 0), this.canvas.style.opacity !== "1" && (this.canvas.style.opacity = "1"), (t || l) && (this.raf = requestAnimationFrame(this.tick));
	};
	lightning(e, t) {
		if (!t || !this.view?.weather?.lightning) return this.sky.strike(0), this.look;
		e >= this.nextFlash && (this.lastFlash = e, this.nextFlash = e + 5 + Math.random() * 11, this.sky.newBolt());
		let n = e - this.lastFlash, r = n < 0 ? 0 : Math.exp(-n * 16) + (n > .13 ? .6 * Math.exp(-(n - .13) * 20) : 0);
		return this.sky.strike(n < .35 ? Math.max(r, n < .22 ? .5 : 0) : 0), r < .01 ? this.look : {
			...this.look,
			exposure: this.look.exposure * (1 + r * 2.6)
		};
	}
	fit() {
		let e = Math.max(1, this.host.clientWidth), t = Math.max(1, this.host.clientHeight), n = Math.min(window.devicePixelRatio || 1, 2);
		this.renderer.setPixelRatio(n), this.renderer.setSize(e, t, !1);
		let r = Math.max(e / 480, t / 210);
		this.camera.fov = 2 * Math.atan(t / r / 2 / 336) / B1, this.camera.aspect = e / t, this.camera.filmOffset = -58 * this.camera.getFilmWidth() / 336, this.camera.updateProjectionMatrix(), this.post.setSize(Math.round(e * n), Math.round(t * n)), this.sky.setPixelRatio(n), this.precip.setScale(t * n / (2 * Math.tan(this.camera.fov * B1 / 2))), this.dirty = !0, this.invalidate();
	}
	onContextLost = (e) => {
		e.preventDefault(), this.disposed || this.onLost();
	};
};
function e0(e) {
	return e.phase === "collected" && e.atCurb;
}
function t0(e, t, n) {
	let r = (t - e) % (Math.PI * 2);
	return r > Math.PI && (r -= Math.PI * 2), r < -Math.PI && (r += Math.PI * 2), e + r * n;
}
// src/schedule.ts
function n0(e) {
	return e.date !== e.regular;
}
function r0(e, t) {
	let n = e.streams.flatMap((e, n) => s0(e, t) ? [n] : []);
	if (n.length === 0) return null;
	let r = c0(e, t);
	return {
		date: r ? Ne(t, 1) : t,
		regular: t,
		holiday: r,
		streams: n
	};
}
function i0(e, t, n) {
	let r = Le(Ne(t, -1), e.day), i = [];
	for (let a = 0; i.length < n && a < 520; a++, r = Ne(r, 7)) {
		let n = r0(e, r);
		n && n.date >= t && i.push(n);
	}
	return i;
}
function a0(e, t, n) {
	let r = [];
	for (let i = Le(Ne(t, -1), e.day); i <= n; i = Ne(i, 7)) {
		let a = r0(e, i);
		a && a.date >= t && a.date <= n && r.push(a);
	}
	return r;
}
function o0(e, t) {
	let n = ze(t), r = Be(t), [i, a] = i0(e, n, 2);
	if (!i) throw Error("No pickups found in the next ten years. Check the streams.");
	let o, s = i, c;
	i.date === n ? r < e.outBy ? o = "morning" : (o = "collected", c = i, s = a ?? i) : o = Pe(n, i.date) === 1 ? r >= e.remindAt ? "tonight" : "tomorrow" : "later";
	let l = Pe(n, s.date);
	return {
		phase: o,
		next: s,
		collected: c,
		daysUntil: l,
		minutesUntil: l * 1440 + e.outBy - r
	};
}
function s0(e, t) {
	return e.every <= 1 || !e.starting || (Math.round(Pe(Ie(e.starting), Ie(t)) / 7) % e.every + e.every) % e.every === 0;
}
function c0(e, t) {
	if (e.delay === "none") return;
	let n = e.delay === "day" ? t : Ne(t, -((Fe(t) + 6) % 7));
	return Je(e.holidays, n, t)[0];
}
// src/sky.ts
function l0(e, t) {
	let n = e?.states["sun.sun"], r = Number(n?.attributes.elevation);
	if (n && Number.isFinite(r)) return r > 8 ? "day" : r < -6 ? "night" : n.attributes.rising === !0 ? "dawn" : "dusk";
	let i = t.getHours() + t.getMinutes() / 60;
	return i >= 6 && i < 7.5 ? "dawn" : i >= 7.5 && i < 17 ? "day" : i >= 17 && i < 18.5 ? "dusk" : "night";
}
function u0(e, t) {
	let n = (e?.config?.latitude ?? 0) < 0, r = (t.getMonth() + (n ? 6 : 0)) % 12;
	return r === 11 || r <= 1 ? "winter" : r <= 4 ? "spring" : r <= 7 ? "summer" : "autumn";
}
function d0(e, t) {
	let n = e?.states["sun.sun"]?.attributes, r = Number(n?.elevation), i = Number(n?.azimuth);
	return n && Number.isFinite(r) && Number.isFinite(i) ? {
		elevation: r,
		azimuth: i
	} : m0(t, e?.config?.latitude ?? 40, e?.config?.longitude ?? -f0(t) / 4);
}
function f0(e) {
	let t = e.getFullYear();
	return Math.max(new Date(t, 0, 1).getTimezoneOffset(), new Date(t, 6, 1).getTimezoneOffset());
}
var p0 = Math.PI / 180;
function m0(e, t, n) {
	let r = e.getTime() / 864e5 - 10957.5, i = (357.529 + .98560028 * r) * p0, a = (280.459 + .98564736 * r + 1.915 * Math.sin(i) + .02 * Math.sin(2 * i)) * p0, o = (23.439 - 36e-8 * r) * p0, s = Math.atan2(Math.cos(o) * Math.sin(a), Math.cos(a)), c = Math.asin(Math.sin(o) * Math.sin(a)), l = (280.46061837 + 360.98564736629 * r + n) * p0 - s, u = t * p0, d = Math.asin(Math.sin(u) * Math.sin(c) + Math.cos(u) * Math.cos(c) * Math.cos(l)), f = Math.atan2(Math.sin(l), Math.cos(l) * Math.sin(u) - Math.tan(c) * Math.cos(u)) + Math.PI;
	return {
		elevation: d / p0,
		azimuth: (f / p0 % 360 + 360) % 360
	};
}
// src/styles.ts
var h0 = o`
  :host {
    display: block;
    --tp-accent: var(--primary-color, #03a9f4);
    --tp-holiday: var(--orange-color, #f08c00);
    --tp-done: var(--success-color, #43a047);
    --tp-text: var(--primary-text-color, #212121);
    --tp-muted: var(--secondary-text-color, #727272);
    --tp-line: var(--divider-color, rgba(127, 127, 127, 0.22));
    --tp-surface: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
    --tp-radius: var(--ha-card-border-radius, 12px);
  }

  ha-card {
    position: relative;
    display: block;
    overflow: hidden;
    color: var(--tp-text);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: var(--tp-radius);
    box-shadow: var(--ha-card-box-shadow, none);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
  }

  .phase-tomorrow { --tp-accent: var(--info-color, #039be5); }
  .phase-tonight { --tp-accent: var(--warning-color, #ffa600); }
  .phase-morning { --tp-accent: var(--error-color, #db4437); }
  .is-out { --tp-accent: var(--tp-done); }

  .wrap {
    container-type: inline-size;
  }

  .layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }

  @container (min-width: 760px) {
    .layout {
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    }
    .side {
      border-top: none !important;
      border-left: 1px solid var(--tp-line);
    }
  }

  /* ---------- Scene ---------- */

  .paints {
    position: absolute;
    width: 0;
    height: 0;
    overflow: hidden;
  }

  .scene {
    position: relative;
    aspect-ratio: 480 / 210;
    overflow: hidden;
    isolation: isolate;
    background: #6b9cd2;
  }
  .sky-night .scene { background: #0a1329; }
  .sky-dusk .scene { background: #504a7e; }
  .sky-dawn .scene { background: #7d7aa8; }
  .layer {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  .layer.clouds {
    overflow: visible;
  }
  /* The rendered scene fades in once its first frame is ready. */
  .layer.gl canvas {
    display: block;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 0.5s ease;
  }
  /* Lamplight adds to what's under it, as light does. */
  .layer.glow {
    mix-blend-mode: screen;
  }
  /* A lens's falloff toward the corners, and a little contrast where the picture meets the card. */
  .layer.grade {
    background:
      radial-gradient(ellipse 75% 90% at 50% 42%, transparent 60%, rgba(10, 14, 22, 0.24) 100%),
      linear-gradient(to bottom, rgba(0, 0, 0, 0.1), transparent 22%);
  }
  .overlay {
    position: absolute;
    inset: 10px 10px auto 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    pointer-events: none;
  }
  .title {
    padding: 4px 10px;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.32);
    color: #fff;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.01em;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .round {
    pointer-events: auto;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    margin-left: auto;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.32);
    color: #fff;
    cursor: pointer;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }
  .round:hover {
    background: rgba(0, 0, 0, 0.46);
  }
  .round svg {
    width: 18px;
    height: 18px;
  }

  .item {
    transition: transform 1.4s cubic-bezier(0.45, 0, 0.2, 1), opacity 0.7s ease;
  }
  .item.gone {
    opacity: 0;
  }
  /* On its way: stopped at the neighbour's at the left edge. Animated, it pulls in from the left,
     waits with its beacons going and drives on past. */
  .truck {
    transform: none;
  }
  .ghost {
    fill: rgba(255, 255, 255, 0.16);
    stroke: #fff;
    stroke-width: 1.2;
    stroke-dasharray: 3 2.5;
    vector-effect: non-scaling-stroke;
  }
  .spot {
    fill: rgba(255, 255, 255, 0.22);
    stroke: #fff;
    stroke-opacity: 0.8;
    stroke-width: 0.6;
  }
  .march {
    fill: none;
    stroke: #fff;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-dasharray: 0.1 4.4;
  }
  .arrow {
    fill: none;
    stroke: #fff;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .animated .star { animation: twinkle 5s ease-in-out infinite; }
  .animated .layer.clouds { animation: drift 150s ease-in-out infinite alternate; }
  .animated .march { animation: march 1.3s linear infinite; }
  .animated .ghost,
  .animated .spot { animation: pulse 2.6s ease-in-out infinite; }
  .animated .truck.driving { animation: drive 36s infinite; }
  .animated .beacon { animation: blink 1s steps(2, jump-none) infinite; }
  .animated .rain { animation: fall 0.45s linear infinite; }
  .animated .snow { animation: fall 9s linear infinite; }
  /* Lightning: a strike and a fainter second stroke, then a long wait. Only when animated. */
  .bolt, .flash { opacity: 0; }
  .animated .bolt,
  .animated .flash { animation: strike 9s linear infinite; }

  @keyframes twinkle { 50% { opacity: 0.25; } }
  @keyframes drift { from { transform: translateX(-3%); } to { transform: translateX(3%); } }
  @keyframes march { to { stroke-dashoffset: -9; } }
  @keyframes pulse { 50% { opacity: 0.45; } }
  @keyframes blink { 50% { opacity: 0.2; } }
  @keyframes fall { to { transform: translateY(70px); } }
  @keyframes strike {
    0%, 100% { opacity: 0; }
    0.8% { opacity: 1; }
    2% { opacity: 0.1; }
    3% { opacity: 0.7; }
    4.5% { opacity: 0; }
  }
  @keyframes drive {
    0% { transform: translateX(-330px); animation-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1); }
    22% { transform: translateX(0); }
    70% { transform: translateX(0); animation-timing-function: cubic-bezier(0.55, 0, 0.8, 0.5); }
    92% { transform: translateX(620px); }
    100% { transform: translateX(620px); }
  }

  @media (prefers-reduced-motion: reduce) {
    .item { transition: none; }
    .animated * { animation: none !important; }
  }

  /* ---------- Summary ---------- */

  .summary {
    display: grid;
    gap: 14px;
    padding: 16px 16px 18px;
  }
  .when {
    min-width: 0;
  }
  .eyebrow {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--tp-accent);
    font-size: 12.5px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .eyebrow .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: currentColor;
  }
  .phase-tonight .eyebrow .dot,
  .phase-morning .eyebrow .dot {
    animation: pulse 1.6s ease-in-out infinite;
  }
  .eyebrow .tick {
    width: 15px;
    height: 15px;
  }
  .headline {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 14px;
    margin-top: 4px;
  }
  .action {
    font-size: 26px;
    font-weight: 600;
    line-height: 1.15;
    letter-spacing: -0.015em;
  }
  .sub {
    margin-top: 5px;
    color: var(--tp-muted);
    font-size: 14px;
  }
  .sub .left {
    color: var(--tp-accent);
    font-weight: 600;
  }
  /* Mark as out, or back in. Filled when it's the thing to do next; quiet when it's an undo. */
  button.marking {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 6px;
    min-height: 38px;
    padding: 0 16px 0 12px;
    border: 1px solid transparent;
    border-radius: 999px;
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: filter 0.15s ease, background 0.15s ease;
  }
  button.marking svg {
    width: 18px;
    height: 18px;
  }
  button.marking.primary {
    background: var(--tp-accent);
    color: var(--text-primary-color, #fff);
  }
  button.marking.primary:hover {
    filter: brightness(1.08);
  }
  button.marking.quiet {
    padding: 0 14px;
    background: transparent;
    color: var(--tp-muted);
    border-color: var(--tp-line);
  }
  button.marking.quiet:hover {
    background: var(--tp-surface);
  }
  button.marking:focus-visible {
    outline: 2px solid var(--tp-accent);
    outline-offset: 2px;
  }

  /* The week, with the time to put things out marked on it. */
  .timeline {
    display: grid;
    gap: 5px;
  }
  .timeline .days {
    display: grid;
    text-align: center;
  }
  .day {
    display: grid;
    gap: 1px;
    color: var(--tp-muted);
    line-height: 1.15;
  }
  .day .wd {
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  .day .num {
    color: var(--tp-text);
    font-size: 15px;
    font-weight: 500;
  }
  .day.today .wd {
    color: var(--tp-text);
  }
  .day.pickup .wd,
  .day.pickup .num {
    color: var(--tp-accent);
    font-weight: 700;
  }
  .day.done .num {
    color: var(--tp-done);
  }
  .track {
    position: relative;
    height: 8px;
    border-radius: 4px;
    background: var(--tp-surface);
  }
  .track .tick {
    position: absolute;
    top: 2px;
    bottom: 2px;
    width: 1px;
    background: var(--tp-line);
  }
  .track .window {
    position: absolute;
    top: 0;
    bottom: 0;
    min-width: 6px;
    border-radius: 4px;
    background: var(--tp-accent);
  }
  .track .now {
    position: absolute;
    top: 50%;
    box-sizing: border-box;
    width: 14px;
    height: 14px;
    margin: -7px 0 0 -7px;
    border: 3px solid var(--tp-text);
    border-radius: 50%;
    background: var(--ha-card-background, var(--card-background-color, #fff));
  }
  .marks {
    position: relative;
    height: 14px;
    color: var(--tp-muted);
    font-size: 11px;
    line-height: 14px;
  }
  .mark {
    position: absolute;
    top: 0;
    white-space: nowrap;
  }
  .mark.start {
    padding-right: 3px;
  }
  .mark.end {
    padding-left: 3px;
  }
  .mark.pin-left {
    right: auto !important;
    left: 0;
  }
  .mark.pin-right {
    left: auto !important;
    right: 0;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px 4px 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--c) 14%, transparent);
    font-size: 14px;
    font-weight: 500;
  }
  .chip svg {
    width: 22px;
    height: 22px;
  }

  .banner {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--b) 14%, transparent);
    color: var(--tp-text);
    font-size: 14px;
    line-height: 1.35;
  }
  .banner svg {
    flex: none;
    width: 20px;
    height: 20px;
    color: var(--b);
  }
  .banner small {
    display: block;
    color: var(--tp-muted);
    font-size: 12.5px;
  }
  .banner.holiday { --b: var(--tp-holiday); }

  /* ---------- Coming up and the calendar ---------- */

  .side {
    display: grid;
    align-content: start;
    gap: 4px;
    padding: 4px 0 8px;
    border-top: 1px solid var(--tp-line);
  }
  section {
    padding: 10px 16px;
  }
  h3 {
    margin: 0 0 10px;
    color: var(--tp-muted);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(58px, 1fr));
    gap: 8px;
  }
  .tile {
    display: grid;
    justify-items: center;
    gap: 1px;
    padding: 0 0 7px;
    overflow: hidden;
    border: 1px solid var(--tp-line);
    border-radius: 10px;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .tile:hover,
  .tile.selected {
    border-color: var(--t, var(--primary-color, #03a9f4));
  }
  .tile .wd {
    justify-self: stretch;
    padding: 3px 0;
    background: color-mix(in srgb, var(--t, var(--primary-color, #03a9f4)) 16%, transparent);
    color: var(--t, var(--primary-color, #03a9f4));
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .tile.moved {
    --t: var(--tp-holiday);
  }
  .tile .num {
    margin-top: 4px;
    font-size: 22px;
    font-weight: 600;
    line-height: 1;
  }
  .tile .mon {
    color: var(--tp-muted);
    font-size: 12px;
  }
  .dots {
    display: flex;
    gap: 3px;
    margin-top: 3px;
  }
  .dots i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--c);
  }
  .detail {
    margin-top: 10px;
    color: var(--tp-muted);
    font-size: 13px;
  }
  .detail b {
    color: var(--tp-text);
    font-weight: 600;
  }

  .toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 0;
    border: none;
    background: none;
    color: var(--tp-muted);
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
  }
  .toggle svg {
    width: 18px;
    height: 18px;
  }
  .toggle .chev {
    margin-left: auto;
    transition: transform 0.2s ease;
  }
  .toggle[aria-expanded="true"] .chev {
    transform: rotate(180deg);
  }

  .month {
    margin-top: 10px;
  }
  .month-nav {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 8px;
  }
  .month-nav .name {
    flex: 1;
    font-weight: 600;
  }
  .month-nav button {
    display: grid;
    place-items: center;
    min-width: 30px;
    height: 30px;
    padding: 0 8px;
    border: 1px solid var(--tp-line);
    border-radius: 8px;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }
  .month-nav button svg {
    width: 18px;
    height: 18px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 2px;
    text-align: center;
  }
  .grid .head {
    padding-bottom: 4px;
    color: var(--tp-muted);
    font-size: 11px;
    font-weight: 600;
  }
  .cell {
    position: relative;
    display: grid;
    place-items: center;
    height: 34px;
    font-size: 13px;
  }
  .cell span {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
  }
  .cell.other { color: var(--tp-muted); opacity: 0.45; }
  .cell.past:not(.other) { color: var(--tp-muted); }
  .cell.today span { box-shadow: inset 0 0 0 2px var(--tp-text); font-weight: 700; }
  .cell.pickup span { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); font-weight: 600; }
  .cell.pickup.moved span { background: var(--tp-holiday); }
  .cell.pickup.past span { opacity: 0.45; }
  .cell.holiday::after {
    content: "";
    position: absolute;
    bottom: 1px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--tp-holiday);
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 8px;
    color: var(--tp-muted);
    font-size: 12px;
  }
  .legend i {
    display: inline-block;
    width: 9px;
    height: 9px;
    margin-right: 5px;
    border-radius: 50%;
    vertical-align: -1px;
  }

  /* ---------- How pickup works ---------- */

  .info {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    animation: rise 0.22s ease;
  }
  @keyframes rise {
    from { opacity: 0; transform: translateY(12px); }
  }
  .info-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 12px 4px 16px;
  }
  .info-head h2 {
    flex: 1;
    margin: 0;
    font-size: 18px;
    font-weight: 600;
  }
  .info-head .round {
    background: var(--tp-surface);
    color: var(--tp-text);
    backdrop-filter: none;
  }
  .info-body {
    flex: 1;
    overflow: auto;
    padding: 4px 16px 16px;
    font-size: 14px;
    line-height: 1.45;
  }
  .rules {
    display: grid;
    gap: 10px;
    margin: 8px 0 16px;
    padding: 0;
    list-style: none;
  }
  .rules li {
    display: flex;
    gap: 10px;
  }
  .rules svg {
    flex: none;
    width: 20px;
    height: 20px;
    color: var(--tp-muted);
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }
  th {
    padding: 6px 8px 6px 0;
    color: var(--tp-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-align: left;
    text-transform: uppercase;
  }
  td {
    padding: 7px 8px 7px 0;
    border-top: 1px solid var(--tp-line);
    vertical-align: top;
  }
  td.moved {
    color: var(--tp-holiday);
    font-weight: 600;
  }
  td.same {
    color: var(--tp-muted);
  }
  .note {
    margin: 16px 0 0;
    color: var(--tp-muted);
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }
  .links a {
    padding: 6px 12px;
    border-radius: 999px;
    background: var(--tp-surface);
    color: var(--primary-color, #03a9f4);
    font-weight: 500;
    text-decoration: none;
  }

  button:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }
`, g0 = class extends B {
	static styles = h0;
	static properties = {
		hass: { attribute: !1 },
		_config: { state: !0 },
		_now: { state: !0 },
		_info: { state: !0 },
		_calendarOpen: { state: !0 },
		_month: { state: !0 },
		_selected: { state: !0 },
		_localMark: { state: !0 },
		_pending: { state: !0 }
	};
	_settings;
	_fmt = new ht();
	_signature = "";
	_timer;
	_reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
	_scene3d;
	_view3d;
	_noWebgl = !1;
	constructor() {
		super(), this._now = Te.now(), this._info = !1, this._calendarOpen = !1;
	}
	static getStubConfig() {
		return structuredClone(nt);
	}
	static getConfigElement() {
		return document.createElement(pt);
	}
	setConfig(e) {
		this._settings = rt(e), this._config = e, this._calendarOpen = this._settings.calendar === "open";
	}
	getCardSize() {
		return 7;
	}
	getGridOptions() {
		return {
			columns: 12,
			rows: "auto",
			min_columns: 6
		};
	}
	connectedCallback() {
		super.connectedCallback(), this._tick(), this.requestUpdate(), document.addEventListener("visibilitychange", this._onVisible);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), clearTimeout(this._timer), document.removeEventListener("visibilitychange", this._onVisible), this._scene3d?.dispose(), this._scene3d = void 0;
	}
	shouldUpdate(e) {
		return e.size === 1 && e.has("hass") ? this._hassSignature() !== this._signature : !0;
	}
	willUpdate(e) {
		if (e.has("hass")) {
			let e = this._hassSignature();
			e !== this._signature && (this._signature = e, this._fmt = new ht(this.hass));
		}
	}
	render() {
		let e = this._settings;
		if (!e) return L;
		let t = this._now, n;
		try {
			n = o0(e.rules, t);
		} catch (e) {
			return F`<ha-card><div class="summary">${e.message}</div></ha-card>`;
		}
		let r = n.collected ?? n.next, i = this._curb(e, n), a = {
			phase: n.phase,
			sky: l0(this.hass, t),
			season: u0(this.hass, t),
			items: r.streams.map((t) => e.streams[t]),
			atCurb: i.atCurb,
			guides: !i.atCurb && (n.phase === "tonight" || n.phase === "morning" && e.markOut),
			animate: e.animation && !this._reducedMotion?.matches,
			weather: li(ci(this.hass, e.weatherEntity))
		}, o = "0 0 480 210", s = e.scene === "3d" && !this._noWebgl;
		return this._view3d = s ? {
			...a,
			sun: d0(this.hass, t)
		} : void 0, F`
      <ha-card class=${`phase-${n.phase} sky-${a.sky} ${a.animate ? "animated" : ""} ${i.out ? "is-out" : ""}`}>
        <svg class="paints" aria-hidden="true">${Kt()}</svg>
        <div class="wrap">
          <div class="layout">
            <div class="main">
              <div class="scene" role="img" aria-label=${ji(a)}>
                ${s ? this._scene3dLayers(a, o) : this._drawnLayers(a, o)}
                <div class="overlay">
                  ${e.title ? F`<div class="title">${e.title}</div>` : L}
                  <button class="round" aria-label="How pickup works" title="How pickup works" @click=${this._openInfo}>${_t("info")}</button>
                </div>
              </div>
              ${this._summary(e, n, i)}
            </div>
            ${e.upcoming > 0 || e.calendar !== "hidden" ? F`<div class="side">${this._upcoming(e, n)}${this._calendar(e)}</div>` : L}
          </div>
        </div>
        ${this._info ? this._infoPanel(e) : L}
      </ha-card>
    `;
	}
	_drawnLayers(e, t) {
		let n = ki(e);
		return F`
      <svg class="layer" viewBox=${t} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${n.sky}</svg>
      <svg class="layer clouds" viewBox=${t} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${n.clouds}</svg>
      <svg class="layer" viewBox=${t} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${n.land}</svg>
      <svg class="layer" viewBox=${t} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${n.actors}</svg>
      ${n.weather ? F`<svg class="layer weather" viewBox=${t} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${n.weather}</svg>` : L}
      ${n.glow ? F`<svg class="layer glow" viewBox=${t} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${n.glow}</svg>` : L}
      <div class="layer grade"></div>
    `;
	}
	_scene3dLayers(e, t) {
		return F`
      <div class="layer gl"></div>
      ${e.guides ? F`<svg class="layer" viewBox=${t} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${on(e.items)}</svg>` : L}
    `;
	}
	updated() {
		let e = this.renderRoot.querySelector(".gl");
		if (!e || !this._view3d) this._scene3d?.dispose(), this._scene3d = void 0;
		else {
			if (this._scene3d?.canvas.parentElement !== e) {
				this._scene3d?.dispose();
				try {
					this._scene3d = new $1(e, this._webglLost);
				} catch {
					this._webglLost();
					return;
				}
			}
			this._scene3d.update(this._view3d);
		}
	}
	_webglLost = () => {
		this._noWebgl = !0, this._scene3d?.dispose(), this._scene3d = void 0, this.requestUpdate();
	};
	_curb(e, t) {
		let n = t.phase === "morning" || t.phase === "collected";
		if (!e.markOut) return {
			atCurb: n,
			out: !1,
			backIn: !1
		};
		let r = this._mark(e);
		if (t.phase === "collected") {
			let n = bt(r, t.collected.date, e.rules.outBy);
			return {
				atCurb: !n,
				out: yt(r, t.collected.date),
				backIn: n
			};
		}
		if (t.phase === "later") return {
			atCurb: !1,
			out: !1,
			backIn: !1
		};
		let i = yt(r, t.next.date);
		return {
			atCurb: i,
			out: i,
			backIn: !1
		};
	}
	_mark(e) {
		let t = e.markOutEntity ? xt(this.hass?.states[e.markOutEntity]) : this._localMark ?? St.get(this._markKey(e)), n = this._pending;
		return n && (!t || t.on !== n.on || t.changed < n.changed) ? n : t;
	}
	_markKey(e) {
		return `trash-pickup-card:out:${e.rules.day}:${e.streams.map((e) => e.name).join(",")}`;
	}
	async _setMark(e) {
		let t = this._settings;
		if (!t) return;
		let n = {
			on: e,
			changed: Te.now()
		}, r = t.markOutEntity;
		if (!r) St.set(this._markKey(t), n), this._localMark = n;
		else {
			this._pending = n;
			try {
				this.hass?.states[r]?.state === (e ? "on" : "off") && await this.hass?.callService?.("input_boolean", e ? "turn_off" : "turn_on", { entity_id: r }), await this.hass?.callService?.("input_boolean", e ? "turn_on" : "turn_off", { entity_id: r });
			} catch (e) {
				this._pending = void 0, console.warn(`trash-pickup-card: couldn't update ${r}`, e);
			}
		}
	}
	_summary(e, t, n) {
		let r = this._fmt, i = t.next, a = ze(this._now), o = r.time(e.rules.outBy), s = Ne(i.date, -1), c = `${r.longDate(i.date)} · at the curb by ${o}`, l = (t.collected?.streams ?? []).map((t) => e.streams[t]).filter((e) => e.kind !== "bags"), u = t.daysUntil, d, f, p, m = L, h = e.markOut ? this._mark(e) : void 0, g = h ? ` · marked ${r.time(Be(h.changed))}` : "";
		switch (t.phase) {
			case "morning":
				d = "Pickup today", f = `Out by ${o}`, p = F`<b class="left">${r.duration(Math.max(0, t.minutesUntil))} left</b> · ${r.longDate(i.date)}`;
				break;
			case "tonight":
				d = "Pickup tomorrow", f = "Put it out tonight", p = c;
				break;
			case "tomorrow":
				d = "Pickup tomorrow", f = "Put it out this evening", p = c;
				break;
			case "collected":
				d = "Picked up this morning", f = n.backIn ? "All put away" : l.length ? `Bring the ${l.length > 1 ? "bins" : "bin"} back in` : "All picked up", p = `Next pickup ${r.longDate(i.date)}`, e.markOut && n.backIn ? m = this._markButton("Undo", !0, !1) : e.markOut && l.length && (m = this._markButton("Mark as back in", !1, !0));
				break;
			default: d = `Next pickup in ${u} days`, f = Pe(a, s) < 7 ? `Put it out ${r.weekdayName(s)} evening` : `Put it out the evening of ${r.shortDate(s)}`, p = c;
		}
		e.markOut && (t.phase === "tomorrow" || t.phase === "tonight" || t.phase === "morning") && (n.out ? (f = "Out at the curb", p = F`Ready for ${t.phase === "morning" ? "pickup this morning" : `${r.weekdayName(i.date)}'s pickup`}${g}`, m = this._markButton("Undo", !1, !1)) : m = this._markButton("Mark as out", !0, !0));
		let _ = i.streams.map((t) => e.streams[t]);
		return F`
      <div class="summary">
        <div class="when">
          <div class="eyebrow">${n.out && t.phase !== "collected" ? _t("check", "tick") : F`<span class="dot"></span>`}${d}</div>
          <div class="headline">
            <div class="action">${f}</div>
            ${m}
          </div>
          <div class="sub">${p}</div>
        </div>
        ${this._timeline(e, t)}
        ${i.holiday ? this._holidayBanner(i, i.holiday) : L}
        <div class="chips">${_.map((e) => this._chip(e))}</div>
      </div>
    `;
	}
	_markButton(e, t, n) {
		return F`<button class=${`marking ${n ? "primary" : "quiet"}`} @click=${() => void this._setMark(t)}>
      ${n ? _t("check") : L}<span>${e}</span>
    </button>`;
	}
	_timeline(e, t) {
		let n = this._fmt, r = e.rules, i = ze(this._now), a = t.next.date, o = Ne(a, -1), s = o < i ? o : i, c = Math.max(7, Pe(s, a) + 1), l = Array.from({ length: c }, (e, t) => Ne(s, t)), u = (e, t) => (Pe(s, e) + t / 1440) / c * 100, d = u(o, r.remindAt), f = u(a, r.outBy), p = u(i, Be(this._now)), m = t.collected?.date;
		return F`<div class="timeline" role="img" aria-label=${`Put out from ${n.weekdayName(o)} ${n.time(r.remindAt)} until ${n.weekdayName(a)} ${n.time(r.outBy)}.`}>
      <div class="days" style=${`grid-template-columns: repeat(${c}, minmax(0, 1fr))`}>
        ${l.map((e) => F`<div class=${`day ${e === i ? "today" : ""} ${e === a ? "pickup" : ""} ${e === m ? "done" : ""}`}>
            <span class="wd">${e === i ? "Today" : n.weekdayShort(e)}</span>
            <span class="num">${Ae(e).day}</span>
          </div>`)}
      </div>
      <div class="track">
        ${l.slice(1).map((e, t) => F`<i class="tick" style=${`left: ${(t + 1) / c * 100}%`}></i>`)}
        <div class="window" style=${`left: ${d}%; width: ${f - d}%`}></div>
        <div class="now" style=${`left: ${p}%`}></div>
      </div>
      <div class="marks">
        <span class=${`mark start ${d < 18 ? "pin-left" : ""}`} style=${`right: ${100 - d}%`}>${n.time(r.remindAt)}</span>
        <span class=${`mark end ${f > 80 ? "pin-right" : ""}`} style=${`left: ${f}%`}>${n.time(r.outBy)}</span>
      </div>
    </div>`;
	}
	_holidayBanner(e, t) {
		let n = this._fmt, r = Pe(e.regular, e.date) === 1 ? "a day later" : "";
		return F`<div class="banner holiday">
      ${_t("flag")}
      <div>
        Moved to ${n.weekdayName(e.date)} for ${t.name}
        <small>${t.observed ? "Observed" : "On"} ${n.shortDate(t.date)}, so pickup is ${r || "moved"} this week.</small>
      </div>
    </div>`;
	}
	_chip(e) {
		return F`<span class="chip" style=${`--c: ${e.color}`}>
      <svg viewBox=${Jt(e.kind)} aria-hidden="true">${qt(e)}</svg>${e.name}
    </span>`;
	}
	_upcoming(e, t) {
		if (e.upcoming === 0) return L;
		let n = this._fmt, r = i0(e.rules, Ne(t.next.date, 1), e.upcoming), i = r.find((e) => e.date === this._selected);
		return F`<section class="upcoming">
      <h3>Coming up</h3>
      <div class="tiles">
        ${r.map((t) => {
			let { day: r } = Ae(t.date), a = t.streams.map((t) => e.streams[t].name).join(", "), o = `${n.longDate(t.date)}: ${a}${t.holiday ? `, moved for ${t.holiday.name}` : ""}`;
			return F`<button
            class=${`tile ${n0(t) ? "moved" : ""} ${t === i ? "selected" : ""}`}
            aria-label=${o}
            aria-pressed=${t === i ? "true" : "false"}
            title=${o}
            @click=${() => this._selected = t === i ? void 0 : t.date}
          >
            <span class="wd">${n.weekdayShort(t.date)}</span>
            <span class="num">${r}</span>
            <span class="mon">${n.monthShort(t.date)}</span>
            <span class="dots">${t.streams.map((t) => F`<i style=${`--c: ${e.streams[t].color}`}></i>`)}</span>
          </button>`;
		})}
      </div>
      ${i ? F`<div class="detail" aria-live="polite">
            <b>${n.longDate(i.date)}</b> · ${i.streams.map((t) => e.streams[t].name).join(", ")}
            ${i.holiday ? F` · a day later for ${i.holiday.name}` : L}
          </div>` : L}
    </section>`;
	}
	_calendar(e) {
		if (e.calendar === "hidden") return L;
		let t = this._calendarOpen;
		return F`<section class="calendar">
      <button class="toggle" aria-expanded=${t ? "true" : "false"} @click=${() => this._calendarOpen = !t}>
        ${_t("calendar")}<span>Calendar</span>${_t("chevronDown", "chev")}
      </button>
      ${t ? this._monthView(e) : L}
    </section>`;
	}
	_monthView(e) {
		let t = this._fmt, n = ze(this._now), { year: r, month: i } = Ae(this._month ?? n), a = Oe(r, i, 1), o = v0(this.hass, t.language), s = Ne(a, -((Fe(a) - o + 7) % 7)), c = Oe(r, i + 1, 0), l = Math.ceil((Pe(s, c) + 1) / 7), u = Ne(s, l * 7 - 1), d = new Map(a0(e.rules, s, u).map((e) => [e.date, e])), f = new Map(Je(e.rules.holidays, s, u).map((e) => [e.date, e])), p = Array.from({ length: l * 7 }, (e, t) => Ne(s, t)), m = r === Ae(n).year && i === Ae(n).month;
		return F`<div class="month">
      <div class="month-nav">
        <span class="name">${t.monthYear(a)}</span>
        ${m ? L : F`<button @click=${() => this._month = void 0}>Today</button>`}
        <button aria-label="Previous month" @click=${() => this._month = Oe(r, i - 1, 1)}>${_t("chevronLeft")}</button>
        <button aria-label="Next month" @click=${() => this._month = Oe(r, i + 1, 1)}>${_t("chevronRight")}</button>
      </div>
      <div class="grid" role="grid">
        ${p.slice(0, 7).map((e) => F`<div class="head" role="columnheader">${t.weekdayShort(e).slice(0, 2)}</div>`)}
        ${p.map((r) => {
			let a = d.get(r), o = f.get(r), s = [
				"cell",
				Ae(r).month === i ? "" : "other",
				r < n ? "past" : "",
				r === n ? "today" : "",
				a ? "pickup" : "",
				a && n0(a) ? "moved" : "",
				o ? "holiday" : ""
			].join(" "), c = [a ? `Pickup: ${a.streams.map((t) => e.streams[t].name).join(", ")}` : "", o ? `${o.name}${o.observed ? " (observed)" : ""}` : ""].filter(Boolean).join(" · ");
			return F`<div class=${s} role="gridcell" title=${c || L} aria-label=${c ? `${t.longDate(r)}: ${c}` : t.longDate(r)}>
            <span>${Ae(r).day}</span>
          </div>`;
		})}
      </div>
      <div class="legend">
        <span><i style="background: var(--primary-color, #03a9f4)"></i>Pickup</span>
        <span><i style="background: var(--tp-holiday)"></i>Moved for a holiday</span>
        <span><i style="background: var(--tp-holiday); transform: scale(0.55)"></i>Holiday</span>
      </div>
    </div>`;
	}
	_infoPanel(e) {
		let t = this._fmt, n = e.rules, r = ze(this._now), i = _0(Ze[n.day]), a = e.streams.map((e, t) => ({
			s: e,
			i: t
		})).filter(({ s: e }) => e.every > 1).map(({ s: e, i }) => {
			let a = i0(n, r, 60).find((e) => e.streams.includes(i));
			return F`<li>${_t("repeat")}<span>${e.name}: every ${e.every} weeks${a ? `, next on ${t.shortDate(a.date)}` : ""}.</span></li>`;
		}), o = {
			week: "When a holiday falls on a weekday from Monday up to pickup day, that week's pickup moves one day later.",
			day: "When a holiday falls on pickup day, pickup moves one day later.",
			none: "Holidays don't change the pickup day."
		}[n.delay], s = n.holidays.observed ? " A holiday on a weekend counts on the weekday it's observed." : "", c = Ne(r, 365), l = Je(n.holidays, r, c), u = a0(n, r, Ne(c, 7)).filter(n0), d = (e) => u.find((t) => e.date <= t.regular && e.date >= (n.delay === "day" ? t.regular : Ie(t.regular)));
		return F`<div class="info" role="dialog" aria-modal="true" aria-labelledby="info-title" @keydown=${this._infoKey}>
      <div class="info-head">
        <h2 id="info-title">How pickup works</h2>
        <button class="round" aria-label="Close" @click=${this._closeInfo}>${_t("close")}</button>
      </div>
      <div class="info-body">
        <ul class="rules">
          <li>${_t("calendar")}<span>Pickup is every ${i}: ${e.streams.map((e) => e.name).join(", ")}.</span></li>
          ${a}
          <li>${_t("clock")}<span>Have everything at the curb by ${t.time(n.outBy)} on pickup day.</span></li>
          <li>${_t("bell")}<span>The card reminds you from ${t.time(n.remindAt)} the evening before.</span></li>
          <li>${_t("flag")}<span>${o}${s}</span></li>
        </ul>
        ${n.delay === "none" || l.length === 0 ? L : F`<h3>Holidays in the next year</h3>
              <table>
                <thead><tr><th>Date</th><th>Holiday</th><th>Pickup</th></tr></thead>
                <tbody>
                  ${l.map((e) => {
			let n = d(e);
			return F`<tr>
                      <td>${t.shortDate(e.date)}</td>
                      <td>${e.name}${e.observed ? " (observed)" : ""}</td>
                      ${n ? F`<td class="moved">${t.shortDate(n.date)}</td>` : F`<td class="same">No change</td>`}
                    </tr>`;
		})}
                </tbody>
              </table>`}
        ${e.note ? F`<p class="note">${e.note}</p>` : L}
        ${e.links.length ? F`<div class="links">${e.links.map((e) => F`<a href=${e.url} target="_blank" rel="noopener noreferrer">${e.name || e.url}</a>`)}</div>` : L}
      </div>
    </div>`;
	}
	_openInfo = async () => {
		this._info = !0, await this.updateComplete, this.renderRoot.querySelector(".info .round")?.focus();
	};
	_closeInfo = async () => {
		this._info = !1, await this.updateComplete, this.renderRoot.querySelector(".overlay .round")?.focus();
	};
	_infoKey = (e) => {
		e.key === "Escape" && (e.stopPropagation(), this._closeInfo());
	};
	_tick = () => {
		clearTimeout(this._timer), this._now = Te.now();
		let e = 6e4 - Date.now() % 6e4 + 50;
		this._timer = setTimeout(this._tick, e);
	};
	_onVisible = () => {
		document.visibilityState === "visible" && this._tick();
	};
	_hassSignature() {
		let e = this.hass, t = e?.states["sun.sun"], n = this._settings, r = n?.markOutEntity ? e?.states[n.markOutEntity] : void 0;
		return [
			di(li(ci(e, n?.weatherEntity))),
			r ? `${r.state}@${r.last_changed}` : "",
			e ? l0(e, this._now) : "",
			e?.locale?.language ?? e?.language,
			e?.locale?.time_format,
			e?.locale?.first_weekday,
			e?.themes?.darkMode,
			(e?.config?.latitude ?? 0) < 0,
			t ? "" : "no-sun"
		].join("|");
	}
};
function _0(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
function v0(e, t) {
	let n = e?.locale?.first_weekday, r = Ze.indexOf(n);
	if (r >= 0) return r;
	try {
		let e = new Intl.Locale(t), n = e.getWeekInfo?.() ?? e.weekInfo;
		if (n?.firstDay) return n.firstDay % 7;
	} catch {}
	return 0;
}
// src/editor.ts
var y0 = {
	bags: "Bags",
	cart: "Wheeled bin",
	crate: "Open bin"
}, b0 = {
	us: "US federal holidays",
	us_ma: "US federal + Patriots' Day (Massachusetts)",
	none: "No holidays"
}, x0 = {
	week: "A holiday on or before pickup day that week",
	day: "A holiday on pickup day",
	none: "Never"
}, S0 = {
	collapsed: "Folded away",
	open: "Open",
	hidden: "Hidden"
}, C0 = class extends B {
	static properties = {
		hass: { attribute: !1 },
		_config: { state: !0 }
	};
	setConfig(e) {
		this._config = e;
	}
	render() {
		let e = this._config;
		if (!e) return L;
		let t = w0(e), n = e.streams ?? [], r = Object.keys(this.hass?.states ?? {}).sort(), i = r.filter((e) => e.startsWith("weather.")), a = r.filter((e) => e.startsWith("input_boolean."));
		return F`
      <section>
        <h3>Pickup</h3>
        <label>
          <span>Title</span>
          <input .value=${e.title ?? ""} placeholder="Optional, e.g. your street" @change=${(e) => this._set({ title: T0(e) || void 0 })} />
        </label>
        <div class="pair">
          <label>
            <span>Pickup day</span>
            <select @change=${(e) => this._set({ day: T0(e) })}>
              ${Ze.map((t) => F`<option value=${t} ?selected=${(e.day ?? "monday") === t}>${A0(t)}</option>`)}
            </select>
          </label>
          <label>
            <span>At the curb by</span>
            <input type="time" .value=${D0(e.out_by ?? "07:00")} @change=${(e) => this._set({ out_by: T0(e) || void 0 })} />
          </label>
        </div>
        <label>
          <span>Remind me from, the evening before</span>
          <input type="time" .value=${D0(e.remind_at ?? "17:00")} @change=${(e) => this._set({ remind_at: T0(e) || void 0 })} />
        </label>
      </section>

      <section>
        <h3>What goes out</h3>
        ${n.map((e, t) => this._stream(e, t))}
        <button @click=${() => this._setStreams([...n, {
			name: n.length ? "Recycling" : "Trash",
			kind: "cart"
		}])}>Add</button>
      </section>

      <section>
        <h3>Holidays</h3>
        <label>
          <span>Holidays</span>
          <select @change=${(e) => this._setHolidays({ preset: T0(e) })}>
            ${Object.keys(b0).map((e) => F`<option value=${e} ?selected=${(t.preset ?? "us") === e}>${b0[e]}</option>`)}
          </select>
        </label>
        <label>
          <span>Pickup moves a day later after</span>
          <select @change=${(e) => this._setHolidays({ delay: T0(e) })}>
            ${Object.keys(x0).map((e) => F`<option value=${e} ?selected=${(t.delay ?? "week") === e}>${x0[e]}</option>`)}
          </select>
        </label>
        <label class="check">
          <input type="checkbox" .checked=${t.observed === !0} @change=${(e) => this._setHolidays({ observed: E0(e) || void 0 })} />
          <span>Count a weekend holiday on the weekday it's observed</span>
        </label>
        <p class="hint">Holidays to skip or add, a note and links for the info panel can be set in YAML.</p>
      </section>

      <section>
        <h3>Display</h3>
        <div class="pair">
          <label>
            <span>Calendar</span>
            <select @change=${(e) => this._set({ calendar: T0(e) })}>
              ${Object.keys(S0).map((t) => F`<option value=${t} ?selected=${(e.calendar ?? "collapsed") === t}>${S0[t]}</option>`)}
            </select>
          </label>
          <label>
            <span>Later pickups to list</span>
            <input type="number" min="0" max="12" .value=${String(e.upcoming ?? 5)} @change=${(e) => this._set({ upcoming: k0(T0(e), 0, 12, 5) })} />
          </label>
        </div>
        <label>
          <span>Street scene</span>
          <select @change=${(e) => this._set({ scene: T0(e) === "3d" ? void 0 : T0(e) })}>
            <option value="3d" ?selected=${(e.scene ?? "3d") === "3d"}>3D, lit by the real sun (WebGL)</option>
            <option value="drawn" ?selected=${e.scene === "drawn"}>Drawn (lighter on older tablets)</option>
          </select>
        </label>
        <label class="check">
          <input type="checkbox" .checked=${e.animation !== !1} @change=${(e) => this._set({ animation: E0(e) ? void 0 : !1 })} />
          <span>Animate the street scene</span>
        </label>
        <label>
          <span>Weather in the scene</span>
          <select @change=${(e) => this._set({ weather_entity: T0(e) || void 0 })}>
            <option value="" ?selected=${!e.weather_entity}>Automatic${i.length ? ` (${i[0]})` : ""}</option>
            ${i.map((t) => F`<option value=${t} ?selected=${e.weather_entity === t}>${this._name(t)}</option>`)}
            <option value="none" ?selected=${e.weather_entity === "none"}>None: a fair day for the season</option>
          </select>
        </label>
      </section>

      <section>
        <h3>Marking it out</h3>
        <label class="check">
          <input type="checkbox" .checked=${e.mark_out === !0} @change=${(e) => this._set({ mark_out: E0(e) || void 0 })} />
          <span>Show a “Mark as out” button</span>
        </label>
        ${e.mark_out ? F`
            <label>
              <span>Remember it in</span>
              <select @change=${(e) => this._set({ mark_out_entity: T0(e) || void 0 })}>
                <option value="" ?selected=${!e.mark_out_entity}>This device only</option>
                ${a.map((t) => F`<option value=${t} ?selected=${e.mark_out_entity === t}>${this._name(t)}</option>`)}
                ${e.mark_out_entity && !a.includes(e.mark_out_entity) ? F`<option value=${e.mark_out_entity} selected>${e.mark_out_entity}</option>` : L}
              </select>
            </label>
            <p class="hint">
              Once you've marked the containers out, the card stops telling you to put them out. To share that between
              every screen and person in the house, make a Toggle helper (Settings → Devices &amp; services → Helpers)
              and choose it here.
            </p>` : L}
      </section>
    `;
	}
	_name(e) {
		let t = this.hass?.states[e]?.attributes?.friendly_name;
		return typeof t == "string" && t ? `${t} (${e})` : e;
	}
	_stream(e, t) {
		let n = this._config?.streams ?? [], r = e.every ?? 1, i = (e) => this._setStreams(n.map((n, r) => r === t ? j0({
			...n,
			...e
		}) : n));
		return F`<div class="stream">
      <div class="row">
        <input class="color" type="color" .value=${O0(e.color, ut(e.name, e.kind ?? ct(e.name)))} title="Colour" @change=${(e) => i({ color: T0(e) })} />
        <input .value=${e.name} placeholder="Name" @change=${(e) => i({ name: T0(e) })} />
        <select @change=${(e) => i({ kind: T0(e) })}>
          ${Qe.map((t) => F`<option value=${t} ?selected=${(e.kind ?? ct(e.name)) === t}>${y0[t]}</option>`)}
        </select>
        <button class="remove" aria-label=${`Remove ${e.name}`} @click=${() => this._setStreams(n.filter((e, n) => n !== t))}>✕</button>
      </div>
      <div class="row">
        <select @change=${(e) => i({ every: Number(T0(e)) === 1 ? void 0 : Number(T0(e)) })}>
          ${[
			1,
			2,
			3,
			4
		].map((e) => F`<option value=${e} ?selected=${r === e}>${e === 1 ? "Every week" : `Every ${e} weeks`}</option>`)}
        </select>
        ${r > 1 ? F`<label class="inline"><span>one pickup on</span><input type="date" .value=${e.starting ?? ""} @change=${(e) => i({ starting: T0(e) || void 0 })} /></label>` : L}
      </div>
    </div>`;
	}
	_set(e) {
		this._update(j0({
			...this._config,
			...e
		}));
	}
	_setStreams(e) {
		this._set({ streams: e });
	}
	_setHolidays(e) {
		let t = j0({
			...w0(this._config),
			...e
		}), n = Object.keys(t);
		this._set({ holidays: n.length === 1 && n[0] === "preset" ? t.preset : t });
	}
	_update(e) {
		this._config = e, this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: e },
			bubbles: !0,
			composed: !0
		}));
	}
	static styles = o`
    :host {
      display: grid;
      gap: 18px;
      color: var(--primary-text-color);
    }
    section {
      display: grid;
      gap: 10px;
    }
    h3 {
      margin: 0;
      font-size: 1rem;
      font-weight: 600;
    }
    label {
      display: grid;
      gap: 4px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    label.check {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--primary-text-color);
    }
    label.inline {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .pair {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      align-items: end;
    }
    .stream {
      display: grid;
      gap: 6px;
      padding: 10px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .row > input:not(.color),
    .row > select {
      flex: 1;
      min-width: 0;
    }
    input:not([type="checkbox"]):not(.color),
    select {
      box-sizing: border-box;
      width: 100%;
      padding: 9px 10px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 0.9rem;
    }
    input.color {
      flex: none;
      width: 38px;
      height: 38px;
      padding: 2px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 6px;
      background: none;
      cursor: pointer;
    }
    button {
      justify-self: start;
      padding: 7px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 6px;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      cursor: pointer;
    }
    button.remove {
      flex: none;
      padding: 7px 10px;
    }
    .hint {
      margin: 0;
      color: var(--secondary-text-color);
      font-size: 0.8rem;
    }
  `;
};
function w0(e) {
	let t = e.holidays;
	return typeof t == "string" ? { preset: t } : { ...t ?? {} };
}
function T0(e) {
	return e.target.value.trim();
}
function E0(e) {
	return e.target.checked;
}
function D0(e) {
	return e.length > 5 ? e.slice(0, 5) : e.padStart(5, "0");
}
function O0(e, t) {
	return e && /^#[0-9a-f]{6}$/i.test(e) ? e : t;
}
function k0(e, t, n, r) {
	let i = Math.round(Number(e));
	if (!Number.isFinite(i)) return r;
	let a = Math.min(n, Math.max(t, i));
	return a === r ? void 0 : a;
}
function A0(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
function j0(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
customElements.get("trash-pickup-card") || customElements.define(ft, g0), customElements.get("trash-pickup-card-editor") || customElements.define(pt, C0);
var M0 = window;
M0.customCards ??= [], M0.customCards.some((e) => e.type === "trash-pickup-card") || M0.customCards.push({
	type: ft,
	name: "Trash Pickup Card",
	description: "When to put the trash and recycling out, with holiday delays and a little street scene.",
	preview: !0,
	documentationURL: "https://github.com/kedube/ha-trash-card"
}), console.info(`%c TRASH-PICKUP-CARD %c ${mt} `, "color:#fff;background:#6a3d9a;font-weight:700", "color:#6a3d9a;background:#fff");

//# sourceMappingURL=trash-pickup-card.js.map