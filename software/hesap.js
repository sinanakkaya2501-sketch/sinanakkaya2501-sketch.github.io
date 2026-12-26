// node_modules/@firebase/util/dist/postinstall.mjs
var e = () => void 0, t = function(e) {
	let t = [], n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e.charCodeAt(r);
		i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = i >> 6 | 192, t[n++] = i & 63 | 128) : (i & 64512) == 55296 && r + 1 < e.length && (e.charCodeAt(r + 1) & 64512) == 56320 ? (i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++r) & 1023), t[n++] = i >> 18 | 240, t[n++] = i >> 12 & 63 | 128, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128) : (t[n++] = i >> 12 | 224, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128);
	}
	return t;
}, n = function(e) {
	let t = [], n = 0, r = 0;
	for (; n < e.length;) {
		let i = e[n++];
		if (i < 128) t[r++] = String.fromCharCode(i);
		else if (i > 191 && i < 224) {
			let a = e[n++];
			t[r++] = String.fromCharCode((i & 31) << 6 | a & 63);
		} else if (i > 239 && i < 365) {
			let a = e[n++], o = e[n++], s = e[n++], c = ((i & 7) << 18 | (a & 63) << 12 | (o & 63) << 6 | s & 63) - 65536;
			t[r++] = String.fromCharCode(55296 + (c >> 10)), t[r++] = String.fromCharCode(56320 + (c & 1023));
		} else {
			let a = e[n++], o = e[n++];
			t[r++] = String.fromCharCode((i & 15) << 12 | (a & 63) << 6 | o & 63);
		}
	}
	return t.join("");
}, r = {
	byteToCharMap_: null,
	charToByteMap_: null,
	byteToCharMapWebSafe_: null,
	charToByteMapWebSafe_: null,
	ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
	get ENCODED_VALS() {
		return this.ENCODED_VALS_BASE + "+/=";
	},
	get ENCODED_VALS_WEBSAFE() {
		return this.ENCODED_VALS_BASE + "-_.";
	},
	HAS_NATIVE_SUPPORT: typeof atob == "function",
	encodeByteArray(e, t) {
		if (!Array.isArray(e)) throw Error("encodeByteArray takes an array as a parameter");
		this.init_();
		let n = t ? this.byteToCharMapWebSafe_ : this.byteToCharMap_, r = [];
		for (let t = 0; t < e.length; t += 3) {
			let i = e[t], a = t + 1 < e.length, o = a ? e[t + 1] : 0, s = t + 2 < e.length, c = s ? e[t + 2] : 0, l = i >> 2, u = (i & 3) << 4 | o >> 4, d = (o & 15) << 2 | c >> 6, f = c & 63;
			s || (f = 64, a || (d = 64)), r.push(n[l], n[u], n[d], n[f]);
		}
		return r.join("");
	},
	encodeString(e, n) {
		return this.HAS_NATIVE_SUPPORT && !n ? btoa(e) : this.encodeByteArray(t(e), n);
	},
	decodeString(e, t) {
		return this.HAS_NATIVE_SUPPORT && !t ? atob(e) : n(this.decodeStringToByteArray(e, t));
	},
	decodeStringToByteArray(e, t) {
		this.init_();
		let n = t ? this.charToByteMapWebSafe_ : this.charToByteMap_, r = [];
		for (let t = 0; t < e.length;) {
			let a = n[e.charAt(t++)], o = t < e.length ? n[e.charAt(t)] : 0;
			++t;
			let s = t < e.length ? n[e.charAt(t)] : 64;
			++t;
			let c = t < e.length ? n[e.charAt(t)] : 64;
			if (++t, a == null || o == null || s == null || c == null) throw new i();
			let l = a << 2 | o >> 4;
			if (r.push(l), s !== 64) {
				let e = o << 4 & 240 | s >> 2;
				if (r.push(e), c !== 64) {
					let e = s << 6 & 192 | c;
					r.push(e);
				}
			}
		}
		return r;
	},
	init_() {
		if (!this.byteToCharMap_) {
			this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
			for (let e = 0; e < this.ENCODED_VALS.length; e++) this.byteToCharMap_[e] = this.ENCODED_VALS.charAt(e), this.charToByteMap_[this.byteToCharMap_[e]] = e, this.byteToCharMapWebSafe_[e] = this.ENCODED_VALS_WEBSAFE.charAt(e), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]] = e, e >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)] = e, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)] = e);
		}
	}
}, i = class extends Error {
	constructor() {
		super(...arguments), this.name = "DecodeBase64StringError";
	}
}, a = function(e) {
	let n = t(e);
	return r.encodeByteArray(n, !0);
}, o = function(e) {
	return a(e).replace(/\./g, "");
}, s = function(e) {
	try {
		return r.decodeString(e, !0);
	} catch (e) {
		console.error("base64Decode failed: ", e);
	}
	return null;
};
function c() {
	if (typeof self < "u") return self;
	if (typeof window < "u") return window;
	if (typeof global < "u") return global;
	throw Error("Unable to locate global object.");
}
var l = () => c().__FIREBASE_DEFAULTS__, u = () => {
	if (typeof process > "u" || process.env === void 0) return;
	let e = process.env.__FIREBASE_DEFAULTS__;
	if (e) return JSON.parse(e);
}, d = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i, f = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i, p = /* @__PURE__ */ new Set();
function m(e) {
	p.has(e) || (p.add(e), console.warn(`[@firebase/util] ${e}`));
}
function h(e) {
	if (typeof e != "string") return !1;
	let t = f.exec(e);
	if (!t) return !1;
	let n = Number(t[1]);
	return n >= 1 && n <= 65535;
}
function g(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return;
	let t = e;
	if ("forceEnvironment" in t && (m("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."), delete t.forceEnvironment), "emulatorHosts" in t) {
		let e = typeof location < "u" && location ? location.hostname : document.location?.hostname;
		if (!e || !d.test(e)) m(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${e || "unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`), delete t.emulatorHosts;
		else if (!t.emulatorHosts || typeof t.emulatorHosts != "object" || Array.isArray(t.emulatorHosts)) delete t.emulatorHosts;
		else {
			for (let e of Object.keys(t.emulatorHosts)) {
				let n = t.emulatorHosts[e];
				h(n) || (m(`Ignoring \`emulatorHosts.${e}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(n)}' is not a loopback host, so '${e}' will connect to production. Call connect*Emulator() to use an emulator on another host.`), delete t.emulatorHosts[e]);
			}
			Object.keys(t.emulatorHosts).length === 0 && delete t.emulatorHosts;
		}
	}
	return Object.keys(t).length > 0 ? t : void 0;
}
var _ = () => {
	if (typeof document > "u") return;
	let e;
	try {
		e = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
	} catch {
		return;
	}
	let t = e && s(e[1]);
	return t ? g(JSON.parse(t)) : void 0;
}, ee = () => {
	try {
		return e() || l() || u() || _();
	} catch (e) {
		console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);
	}
}, te = (e) => ee()?.emulatorHosts?.[e], ne = (e) => {
	let t = te(e);
	if (!t) return;
	let n = t.lastIndexOf(":");
	if (n <= 0 || n + 1 === t.length) throw Error(`Invalid host ${t} with no separate hostname and port!`);
	let r = parseInt(t.substring(n + 1), 10);
	return t[0] === "[" ? [t.substring(1, n - 1), r] : [t.substring(0, n), r];
}, re = () => ee()?.config, ie = (e) => ee()?.[`_${e}`], ae = class {
	constructor() {
		this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise((e, t) => {
			this.resolve = e, this.reject = t;
		});
	}
	wrapCallback(e) {
		return (t, n) => {
			t ? this.reject(t) : this.resolve(n), typeof e == "function" && (this.promise.catch(() => {}), e.length === 1 ? e(t) : e(t, n));
		};
	}
};
function oe(e, t) {
	if (e.uid) throw Error("The \"uid\" field is no longer supported by mockUserToken. Please use \"sub\" instead for Firebase Auth User ID.");
	let n = {
		alg: "none",
		type: "JWT"
	}, r = t || "demo-project", i = e.iat || 0, a = e.sub || e.user_id;
	if (!a) throw Error("mockUserToken must contain 'sub' or 'user_id' field!");
	let s = {
		iss: `https://securetoken.google.com/${r}`,
		aud: r,
		iat: i,
		exp: i + 3600,
		auth_time: i,
		sub: a,
		user_id: a,
		firebase: {
			sign_in_provider: "custom",
			identities: {}
		},
		...e
	};
	return [
		o(JSON.stringify(n)),
		o(JSON.stringify(s)),
		""
	].join(".");
}
function v() {
	return typeof navigator < "u" && typeof navigator.userAgent == "string" ? navigator.userAgent : "";
}
function se() {
	return typeof window < "u" && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(v());
}
function ce() {
	let e = ee()?.forceEnvironment;
	if (e === "node") return !0;
	if (e === "browser") return !1;
	try {
		return Object.prototype.toString.call(global.process) === "[object process]";
	} catch {
		return !1;
	}
}
function le() {
	return typeof navigator == "object" && navigator.product === "ReactNative";
}
function ue() {
	return !ce() && !!navigator.userAgent && navigator.userAgent.includes("Safari") && !navigator.userAgent.includes("Chrome");
}
function de() {
	try {
		return typeof indexedDB == "object";
	} catch {
		return !1;
	}
}
function fe() {
	return new Promise((e, t) => {
		try {
			let n = !0, r = "validate-browser-context-for-indexeddb-analytics-module", i = self.indexedDB.open(r);
			i.onsuccess = () => {
				i.result.close(), n || self.indexedDB.deleteDatabase(r), e(!0);
			}, i.onupgradeneeded = () => {
				n = !1;
			}, i.onerror = () => {
				t(i.error?.message || "");
			};
		} catch (e) {
			t(e);
		}
	});
}
var pe = "FirebaseError", me = class e extends Error {
	constructor(t, n, r) {
		super(n), this.code = t, this.customData = r, this.name = pe, Object.setPrototypeOf(this, e.prototype), Error.captureStackTrace && Error.captureStackTrace(this, he.prototype.create);
	}
}, he = class {
	constructor(e, t, n) {
		this.service = e, this.serviceName = t, this.errors = n;
	}
	create(e, ...t) {
		let n = t[0] || {}, r = `${this.service}/${e}`, i = this.errors[e], a = i ? ge(i, n) : "Error";
		return new me(r, `${this.serviceName}: ${a} (${r}).`, n);
	}
};
function ge(e, t) {
	try {
		let n = 0, r = "";
		for (; n < e.length;) {
			let i = e.indexOf("{$", n);
			if (i === -1) {
				r += e.substring(n);
				break;
			}
			let a = e.indexOf("}", i + 2);
			if (a === -1) {
				r += e.substring(n);
				break;
			}
			let o = e.substring(i + 2, a), s = t[o];
			r += e.substring(n, i) + (s == null ? `<${o}?>` : String(s)), n = a + 1;
		}
		return r;
	} catch {
		return e;
	}
}
function _e(e) {
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t)) return !1;
	return !0;
}
function ve(e, t) {
	if (e === t) return !0;
	let n = Object.keys(e), r = Object.keys(t);
	for (let i of n) {
		if (!r.includes(i)) return !1;
		let n = e[i], a = t[i];
		if (ye(n) && ye(a)) {
			if (!ve(n, a)) return !1;
		} else if (n !== a) return !1;
	}
	for (let e of r) if (!n.includes(e)) return !1;
	return !0;
}
function ye(e) {
	return typeof e == "object" && !!e;
}
function be(e) {
	let t = [];
	for (let [n, r] of Object.entries(e)) Array.isArray(r) ? r.forEach((e) => {
		t.push(encodeURIComponent(n) + "=" + encodeURIComponent(e));
	}) : t.push(encodeURIComponent(n) + "=" + encodeURIComponent(r));
	return t.length ? "&" + t.join("&") : "";
}
function xe(e) {
	let t = {};
	return e.replace(/^\?/, "").split("&").forEach((e) => {
		if (e) {
			let [n, r] = e.split("=");
			t[decodeURIComponent(n)] = decodeURIComponent(r);
		}
	}), t;
}
function Se(e) {
	let t = e.indexOf("?");
	if (!t) return "";
	let n = e.indexOf("#", t);
	return e.substring(t, n > 0 ? n : void 0);
}
function Ce(e, t) {
	let n = new we(e, t);
	return n.subscribe.bind(n);
}
var we = class {
	constructor(e, t) {
		this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = t, this.task.then(() => {
			e(this);
		}).catch((e) => {
			this.error(e);
		});
	}
	next(e) {
		this.forEachObserver((t) => {
			t.next(e);
		});
	}
	error(e) {
		this.forEachObserver((t) => {
			t.error(e);
		}), this.close(e);
	}
	complete() {
		this.forEachObserver((e) => {
			e.complete();
		}), this.close();
	}
	subscribe(e, t, n) {
		let r;
		if (e === void 0 && t === void 0 && n === void 0) throw Error("Missing Observer.");
		(r = Te(e, [
			"next",
			"error",
			"complete"
		]) ? e : {
			next: e,
			error: t,
			complete: n
		}).next === void 0 && (r.next = Ee), r.error === void 0 && (r.error = Ee), r.complete === void 0 && (r.complete = Ee);
		let i = this.unsubscribeOne.bind(this, this.observers.length);
		return this.finalized && this.task.then(() => {
			try {
				this.finalError ? r.error(this.finalError) : r.complete();
			} catch {}
		}), this.observers.push(r), i;
	}
	unsubscribeOne(e) {
		this.observers !== void 0 && this.observers[e] !== void 0 && (delete this.observers[e], --this.observerCount, this.observerCount === 0 && this.onNoObservers !== void 0 && this.onNoObservers(this));
	}
	forEachObserver(e) {
		if (!this.finalized) for (let t = 0; t < this.observers.length; t++) this.sendOne(t, e);
	}
	sendOne(e, t) {
		this.task.then(() => {
			if (this.observers !== void 0 && this.observers[e] !== void 0) try {
				t(this.observers[e]);
			} catch (e) {
				typeof console < "u" && console.error && console.error(e);
			}
		});
	}
	close(e) {
		this.finalized || (this.finalized = !0, e !== void 0 && (this.finalError = e), this.task.then(() => {
			this.observers = void 0, this.onNoObservers = void 0;
		}));
	}
};
function Te(e, t) {
	if (typeof e != "object" || !e) return !1;
	for (let n of t) if (n in e && typeof e[n] == "function") return !0;
	return !1;
}
function Ee() {}
function et(e) {
	return e && e._delegate ? e._delegate : e;
}
function tt(e) {
	try {
		return (e.startsWith("http://") || e.startsWith("https://") ? new URL(e).hostname : e).endsWith(".cloudworkstations.dev");
	} catch {
		return !1;
	}
}
async function nt(e) {
	return (await fetch(e, { credentials: "include" })).ok;
}
// node_modules/@firebase/component/dist/esm/index.esm.js
var rt = class {
	constructor(e, t, n) {
		this.name = e, this.instanceFactory = t, this.type = n, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null;
	}
	setInstantiationMode(e) {
		return this.instantiationMode = e, this;
	}
	setMultipleInstances(e) {
		return this.multipleInstances = e, this;
	}
	setServiceProps(e) {
		return this.serviceProps = e, this;
	}
	setInstanceCreatedCallback(e) {
		return this.onInstanceCreated = e, this;
	}
}, it = "[DEFAULT]", at = class {
	constructor(e, t) {
		this.name = e, this.container = t, this.component = null, this.instances = /* @__PURE__ */ new Map(), this.instancesDeferred = /* @__PURE__ */ new Map(), this.instancesOptions = /* @__PURE__ */ new Map(), this.onInitCallbacks = /* @__PURE__ */ new Map();
	}
	get(e) {
		let t = this.normalizeInstanceIdentifier(e);
		if (!this.instancesDeferred.has(t)) {
			let e = new ae();
			if (this.instancesDeferred.set(t, e), this.isInitialized(t) || this.shouldAutoInitialize()) try {
				let n = this.getOrInitializeService({ instanceIdentifier: t });
				n && e.resolve(n);
			} catch {}
		}
		return this.instancesDeferred.get(t).promise;
	}
	getImmediate(e) {
		let t = this.normalizeInstanceIdentifier(e?.identifier), n = e?.optional ?? !1;
		if (this.isInitialized(t) || this.shouldAutoInitialize()) try {
			return this.getOrInitializeService({ instanceIdentifier: t });
		} catch (e) {
			if (n) return null;
			throw e;
		}
		if (n) return null;
		throw Error(`Service ${this.name} is not available`);
	}
	getComponent() {
		return this.component;
	}
	setComponent(e) {
		if (e.name !== this.name) throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);
		if (this.component) throw Error(`Component for ${this.name} has already been provided`);
		if (this.component = e, this.shouldAutoInitialize()) {
			if (st(e)) try {
				this.getOrInitializeService({ instanceIdentifier: it });
			} catch {}
			for (let [e, t] of this.instancesDeferred.entries()) {
				let n = this.normalizeInstanceIdentifier(e);
				try {
					let e = this.getOrInitializeService({ instanceIdentifier: n });
					t.resolve(e);
				} catch {}
			}
		}
	}
	clearInstance(e = it) {
		this.instancesDeferred.delete(e), this.instancesOptions.delete(e), this.instances.delete(e);
	}
	async delete() {
		let e = Array.from(this.instances.values());
		await Promise.all([...e.filter((e) => "INTERNAL" in e).map((e) => e.INTERNAL.delete()), ...e.filter((e) => "_delete" in e).map((e) => e._delete())]);
	}
	isComponentSet() {
		return this.component != null;
	}
	isInitialized(e = it) {
		return this.instances.has(e);
	}
	getOptions(e = it) {
		return this.instancesOptions.get(e) || {};
	}
	initialize(e = {}) {
		let { options: t = {} } = e, n = this.normalizeInstanceIdentifier(e.instanceIdentifier);
		if (this.isInitialized(n)) throw Error(`${this.name}(${n}) has already been initialized`);
		if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
		let r = this.getOrInitializeService({
			instanceIdentifier: n,
			options: t
		});
		for (let [e, t] of this.instancesDeferred.entries()) n === this.normalizeInstanceIdentifier(e) && t.resolve(r);
		return r;
	}
	onInit(e, t) {
		let n = this.normalizeInstanceIdentifier(t), r = this.onInitCallbacks.get(n) ?? /* @__PURE__ */ new Set();
		r.add(e), this.onInitCallbacks.set(n, r);
		let i = this.instances.get(n);
		return i && e(i, n), () => {
			r.delete(e);
		};
	}
	invokeOnInitCallbacks(e, t) {
		let n = this.onInitCallbacks.get(t);
		if (n) for (let r of n) try {
			r(e, t);
		} catch {}
	}
	getOrInitializeService({ instanceIdentifier: e, options: t = {} }) {
		let n = this.instances.get(e);
		if (!n && this.component && (n = this.component.instanceFactory(this.container, {
			instanceIdentifier: ot(e),
			options: t
		}), this.instances.set(e, n), this.instancesOptions.set(e, t), this.invokeOnInitCallbacks(n, e), this.component.onInstanceCreated)) try {
			this.component.onInstanceCreated(this.container, e, n);
		} catch {}
		return n || null;
	}
	normalizeInstanceIdentifier(e = it) {
		return this.component ? this.component.multipleInstances ? e : it : e;
	}
	shouldAutoInitialize() {
		return !!this.component && this.component.instantiationMode !== "EXPLICIT";
	}
};
function ot(e) {
	return e === it ? void 0 : e;
}
function st(e) {
	return e.instantiationMode === "EAGER";
}
var ct = class {
	constructor(e) {
		this.name = e, this.providers = /* @__PURE__ */ new Map();
	}
	addComponent(e) {
		let t = this.getProvider(e.name);
		if (t.isComponentSet()) throw Error(`Component ${e.name} has already been registered with ${this.name}`);
		t.setComponent(e);
	}
	addOrOverwriteComponent(e) {
		this.getProvider(e.name).isComponentSet() && this.providers.delete(e.name), this.addComponent(e);
	}
	getProvider(e) {
		if (this.providers.has(e)) return this.providers.get(e);
		let t = new at(e, this);
		return this.providers.set(e, t), t;
	}
	getProviders() {
		return Array.from(this.providers.values());
	}
}, lt;
{
	let e = lt ||= {};
	e.LAZY = "LAZY", e.EAGER = "EAGER", e.EXPLICIT = "EXPLICIT";
}
var ut;
{
	let e = ut ||= {};
	e.PUBLIC = "PUBLIC", e.PRIVATE = "PRIVATE", e.VERSION = "VERSION";
}
// node_modules/@firebase/logger/dist/esm/index.esm.js
var dt = [], y;
{
	let e = y ||= {};
	e[e.DEBUG = 0] = "DEBUG", e[e.VERBOSE = 1] = "VERBOSE", e[e.INFO = 2] = "INFO", e[e.WARN = 3] = "WARN", e[e.ERROR = 4] = "ERROR", e[e.SILENT = 5] = "SILENT";
}
var ft = {
	debug: y.DEBUG,
	verbose: y.VERBOSE,
	info: y.INFO,
	warn: y.WARN,
	error: y.ERROR,
	silent: y.SILENT
}, pt = y.INFO, mt = {
	[y.DEBUG]: "log",
	[y.VERBOSE]: "log",
	[y.INFO]: "info",
	[y.WARN]: "warn",
	[y.ERROR]: "error"
}, ht = (e, t, ...n) => {
	if (t < e.logLevel) return;
	let r = (/* @__PURE__ */ new Date()).toISOString(), i = mt[t];
	if (i) console[i](`[${r}]  ${e.name}:`, ...n);
	else throw Error(`Attempted to log a message with an invalid logType (value: ${t})`);
}, gt = class {
	constructor(e) {
		this.name = e, this._logLevel = pt, this._logHandler = ht, this._userLogHandler = null, dt.push(this);
	}
	get logLevel() {
		return this._logLevel;
	}
	set logLevel(e) {
		if (!(e in y)) throw TypeError(`Invalid value "${e}" assigned to \`logLevel\``);
		this._logLevel = e;
	}
	setLogLevel(e) {
		this._logLevel = typeof e == "string" ? ft[e] : e;
	}
	get logHandler() {
		return this._logHandler;
	}
	set logHandler(e) {
		if (typeof e != "function") throw TypeError("Value assigned to `logHandler` must be a function");
		this._logHandler = e;
	}
	get userLogHandler() {
		return this._userLogHandler;
	}
	set userLogHandler(e) {
		this._userLogHandler = e;
	}
	debug(...e) {
		this._userLogHandler && this._userLogHandler(this, y.DEBUG, ...e), this._logHandler(this, y.DEBUG, ...e);
	}
	log(...e) {
		this._userLogHandler && this._userLogHandler(this, y.VERBOSE, ...e), this._logHandler(this, y.VERBOSE, ...e);
	}
	info(...e) {
		this._userLogHandler && this._userLogHandler(this, y.INFO, ...e), this._logHandler(this, y.INFO, ...e);
	}
	warn(...e) {
		this._userLogHandler && this._userLogHandler(this, y.WARN, ...e), this._logHandler(this, y.WARN, ...e);
	}
	error(...e) {
		this._userLogHandler && this._userLogHandler(this, y.ERROR, ...e), this._logHandler(this, y.ERROR, ...e);
	}
}, _t = (e, t) => t.some((t) => e instanceof t), vt, yt, bt = /* @__PURE__ */ new WeakMap(), xt = /* @__PURE__ */ new WeakMap(), St = /* @__PURE__ */ new WeakMap(), Ct = /* @__PURE__ */ new WeakMap(), wt = /* @__PURE__ */ new WeakMap();
function Tt(e) {
	let t = new Promise((t, n) => {
		let r = () => {
			e.removeEventListener("success", i), e.removeEventListener("error", a);
		}, i = () => {
			t(b(e.result)), r();
		}, a = () => {
			n(e.error), r();
		};
		e.addEventListener("success", i), e.addEventListener("error", a);
	});
	return t.then((t) => {
		t instanceof IDBCursor && bt.set(t, e);
	}).catch(() => {}), wt.set(t, e), t;
}
function Et(e) {
	if (xt.has(e)) return;
	let t = new Promise((t, n) => {
		let r = () => {
			e.removeEventListener("complete", i), e.removeEventListener("error", a), e.removeEventListener("abort", a);
		}, i = () => {
			t(), r();
		}, a = () => {
			n(e.error || new DOMException("AbortError", "AbortError")), r();
		};
		e.addEventListener("complete", i), e.addEventListener("error", a), e.addEventListener("abort", a);
	});
	xt.set(e, t);
}
var en = {
	get(e, t, n) {
		if (e instanceof IDBTransaction) {
			if (t === "done") return xt.get(e);
			if (t === "objectStoreNames") return e.objectStoreNames || St.get(e);
			if (t === "store") return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0]);
		}
		return b(e[t]);
	},
	set(e, t, n) {
		return e[t] = n, !0;
	},
	has(e, t) {
		return e instanceof IDBTransaction && (t === "done" || t === "store") || t in e;
	}
};
function tn(e) {
	return e === IDBDatabase.prototype.transaction && !("objectStoreNames" in IDBTransaction.prototype) ? function(t, ...n) {
		let r = e.call(nn(this), t, ...n);
		return St.set(r, t.sort ? t.sort() : [t]), b(r);
	} : (yt ||= [
		IDBCursor.prototype.advance,
		IDBCursor.prototype.continue,
		IDBCursor.prototype.continuePrimaryKey
	]).includes(e) ? function(...t) {
		return e.apply(nn(this), t), b(bt.get(this));
	} : function(...t) {
		return b(e.apply(nn(this), t));
	};
}
function b(e) {
	if (e instanceof IDBRequest) return Tt(e);
	if (Ct.has(e)) return Ct.get(e);
	let t = typeof e == "function" ? tn(e) : (e instanceof IDBTransaction && Et(e), _t(e, vt ||= [
		IDBDatabase,
		IDBObjectStore,
		IDBIndex,
		IDBCursor,
		IDBTransaction
	]) ? new Proxy(e, en) : e);
	return t !== e && (Ct.set(e, t), wt.set(t, e)), t;
}
var nn = (e) => wt.get(e);
// node_modules/idb/build/index.js
function rn(e, t, { blocked: n, upgrade: r, blocking: i, terminated: a } = {}) {
	let o = indexedDB.open(e, t), s = b(o);
	return r && o.addEventListener("upgradeneeded", (e) => {
		r(b(o.result), e.oldVersion, e.newVersion, b(o.transaction), e);
	}), n && o.addEventListener("blocked", (e) => n(e.oldVersion, e.newVersion, e)), s.then((e) => {
		a && e.addEventListener("close", () => a()), i && e.addEventListener("versionchange", (e) => i(e.oldVersion, e.newVersion, e));
	}).catch(() => {}), s;
}
var an = [
	"get",
	"getKey",
	"getAll",
	"getAllKeys",
	"count"
], on = [
	"put",
	"add",
	"delete",
	"clear"
], sn = /* @__PURE__ */ new Map();
function cn(e, t) {
	if (!(e instanceof IDBDatabase && !(t in e) && typeof t == "string")) return;
	if (sn.get(t)) return sn.get(t);
	let n = t.replace(/FromIndex$/, ""), r = t !== n, i = on.includes(n);
	if (!(n in (r ? IDBIndex : IDBObjectStore).prototype) || !(i || an.includes(n))) return;
	let a = async function(e, ...t) {
		let a = this.transaction(e, i ? "readwrite" : "readonly"), o = a.store;
		return r && (o = o.index(t.shift())), (await Promise.all([o[n](...t), i && a.done]))[0];
	};
	return sn.set(t, a), a;
}
(function(e) {
	en = e(en);
})((e) => ({
	...e,
	get: (t, n, r) => cn(t, n) || e.get(t, n, r),
	has: (t, n) => !!cn(t, n) || e.has(t, n)
}));
// node_modules/@firebase/app/dist/esm/index.esm.js
var ln = class {
	constructor(e) {
		this.container = e;
	}
	getPlatformInfoString() {
		return this.container.getProviders().map((e) => {
			if (un(e)) {
				let t = e.getImmediate();
				return `${t.library}/${t.version}`;
			}
			return null;
		}).filter((e) => e).join(" ");
	}
};
function un(e) {
	return e.getComponent()?.type === "VERSION";
}
var dn = "@firebase/app", fn = "0.16.8", pn = new gt("@firebase/app"), mn = "[DEFAULT]", hn = {
	[dn]: "fire-core",
	"@firebase/app-compat": "fire-core-compat",
	"@firebase/analytics": "fire-analytics",
	"@firebase/analytics-compat": "fire-analytics-compat",
	"@firebase/app-check": "fire-app-check",
	"@firebase/app-check-compat": "fire-app-check-compat",
	"@firebase/auth": "fire-auth",
	"@firebase/auth-compat": "fire-auth-compat",
	"@firebase/crashlytics": "fire-cls",
	"@firebase/database": "fire-rtdb",
	"@firebase/data-connect": "fire-data-connect",
	"@firebase/database-compat": "fire-rtdb-compat",
	"@firebase/functions": "fire-fn",
	"@firebase/functions-compat": "fire-fn-compat",
	"@firebase/installations": "fire-iid",
	"@firebase/installations-compat": "fire-iid-compat",
	"@firebase/messaging": "fire-fcm",
	"@firebase/messaging-compat": "fire-fcm-compat",
	"@firebase/performance": "fire-perf",
	"@firebase/performance-compat": "fire-perf-compat",
	"@firebase/remote-config": "fire-rc",
	"@firebase/remote-config-compat": "fire-rc-compat",
	"@firebase/storage": "fire-gcs",
	"@firebase/storage-compat": "fire-gcs-compat",
	"@firebase/firestore": "fire-fst",
	"@firebase/firestore-compat": "fire-fst-compat",
	"@firebase/ai": "fire-vertex",
	"fire-js": "fire-js",
	firebase: "fire-js-all"
}, gn = /* @__PURE__ */ new Map(), _n = /* @__PURE__ */ new Map(), vn = /* @__PURE__ */ new Map();
function yn(e, t) {
	try {
		e.container.addComponent(t);
	} catch (n) {
		pn.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`, n);
	}
}
function bn(e) {
	let t = e.name;
	if (vn.has(t)) return pn.debug(`There were multiple attempts to register component ${t}.`), !1;
	vn.set(t, e);
	for (let t of gn.values()) yn(t, e);
	for (let t of _n.values()) yn(t, e);
	return !0;
}
function xn(e, t) {
	let n = e.container.getProvider("heartbeat").getImmediate({ optional: !0 });
	return n && n.triggerHeartbeat(), e.container.getProvider(t);
}
function Sn(e) {
	return e != null && e.settings !== void 0;
}
var Cn = new he("app", "Firebase", {
	"no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
	"bad-app-name": "Illegal App name: '{$appName}'",
	"duplicate-app": "Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.",
	"app-deleted": "Firebase App named '{$appName}' already deleted",
	"server-app-deleted": "Firebase Server App has been deleted",
	"no-options": "Need to provide options, when not being deployed to hosting via source.",
	"invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
	"invalid-log-argument": "First argument to `onLog` must be null or a function.",
	"idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
	"idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
	"idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
	"idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.",
	"finalization-registry-not-supported": "FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.",
	"invalid-server-app-environment": "FirebaseServerApp is not for use in browser environments."
}), wn = class {
	constructor(e, t, n) {
		this._isDeleted = !1, this._options = { ...e }, this._config = { ...t }, this._name = t.name, this._automaticDataCollectionEnabled = t.automaticDataCollectionEnabled, this._container = n, this.container.addComponent(new rt("app", () => this, "PUBLIC"));
	}
	get automaticDataCollectionEnabled() {
		return this.checkDestroyed(), this._automaticDataCollectionEnabled;
	}
	set automaticDataCollectionEnabled(e) {
		this.checkDestroyed(), this._automaticDataCollectionEnabled = e;
	}
	get name() {
		return this.checkDestroyed(), this._name;
	}
	get options() {
		return this.checkDestroyed(), this._options;
	}
	get config() {
		return this.checkDestroyed(), this._config;
	}
	get container() {
		return this._container;
	}
	get isDeleted() {
		return this._isDeleted;
	}
	set isDeleted(e) {
		this._isDeleted = e;
	}
	checkDestroyed() {
		if (this.isDeleted) throw Cn.create("app-deleted", { appName: this._name });
	}
}, Tn = "13.5.0";
function En(e, t = {}) {
	let n = e;
	typeof t != "object" && (t = { name: t });
	let r = {
		name: mn,
		automaticDataCollectionEnabled: !0,
		...t
	}, i = r.name;
	if (typeof i != "string" || !i) throw Cn.create("bad-app-name", { appName: String(i) });
	if (!(n ||= re())) throw Cn.create("no-options");
	let a = gn.get(i);
	if (a) {
		if (!ve(n, a.options)) throw Cn.create("duplicate-app", {
			appName: i,
			mismatchedParam: "options",
			oldValue: JSON.stringify(a.options),
			newValue: JSON.stringify(n)
		});
		if (ve(r, a.config)) return a;
		throw Cn.create("duplicate-app", {
			appName: i,
			mismatchedParam: "config",
			oldValue: JSON.stringify(a.config),
			newValue: JSON.stringify(r)
		});
	}
	let o = new ct(i);
	for (let e of vn.values()) o.addComponent(e);
	let s = new wn(n, r, o);
	return gn.set(i, s), s;
}
function er(e = mn) {
	let t = gn.get(e);
	if (!t && e === "[DEFAULT]" && re()) return En();
	if (!t) throw Cn.create("no-app", { appName: e });
	return t;
}
function tr(e, t, n) {
	let r = hn[e] ?? e;
	n && (r += `-${n}`);
	let i = r.match(/\s|\//), a = t.match(/\s|\//);
	if (i || a) {
		let e = [`Unable to register library "${r}" with version "${t}":`];
		i && e.push(`library name "${r}" contains illegal characters (whitespace or "/")`), i && a && e.push("and"), a && e.push(`version name "${t}" contains illegal characters (whitespace or "/")`), pn.warn(e.join(" "));
	} else bn(new rt(`${r}-version`, () => ({
		library: r,
		version: t
	}), "VERSION"));
}
var nr = "firebase-heartbeat-database", rr = 1, ir = "firebase-heartbeat-store", ar = null;
function or() {
	return ar ||= rn(nr, rr, { upgrade: (e, t) => {
		if (t === 0) try {
			e.createObjectStore(ir);
		} catch (e) {
			console.warn(e);
		}
	} }).catch((e) => {
		throw Cn.create("idb-open", { originalErrorMessage: e.message });
	});
}
async function sr(e) {
	try {
		let t = (await or()).transaction(ir), n = await t.objectStore(ir).get(lr(e));
		return await t.done, n;
	} catch (e) {
		if (e instanceof me) pn.warn(e.message);
		else {
			let t = Cn.create("idb-get", { originalErrorMessage: e?.message });
			pn.warn(t.message);
		}
	}
}
async function cr(e, t) {
	try {
		let n = (await or()).transaction(ir, "readwrite");
		await n.objectStore(ir).put(t, lr(e)), await n.done;
	} catch (e) {
		if (e instanceof me) pn.warn(e.message);
		else {
			let t = Cn.create("idb-set", { originalErrorMessage: e?.message });
			pn.warn(t.message);
		}
	}
}
function lr(e) {
	return `${e.name}!${e.options.appId}`;
}
var ur = 1024, dr = 30, fr = class {
	constructor(e) {
		this.container = e, this._heartbeatsCache = null;
		let t = this.container.getProvider("app").getImmediate();
		this._storage = new hr(t), this._heartbeatsCachePromise = this._storage.read().then((e) => (this._heartbeatsCache = e, e));
	}
	async triggerHeartbeat() {
		try {
			let e = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(), t = pr();
			if (this._heartbeatsCache?.heartbeats == null && (this._heartbeatsCache = await this._heartbeatsCachePromise, this._heartbeatsCache?.heartbeats == null) || this._heartbeatsCache.lastSentHeartbeatDate === t || this._heartbeatsCache.heartbeats.some((e) => e.date === t)) return;
			if (this._heartbeatsCache.heartbeats.push({
				date: t,
				agent: e
			}), this._heartbeatsCache.heartbeats.length > dr) {
				let e = _r(this._heartbeatsCache.heartbeats);
				this._heartbeatsCache.heartbeats.splice(e, 1);
			}
			return this._storage.overwrite(this._heartbeatsCache);
		} catch (e) {
			pn.warn(e);
		}
	}
	async getHeartbeatsHeader() {
		try {
			if (this._heartbeatsCache === null && await this._heartbeatsCachePromise, this._heartbeatsCache?.heartbeats == null || this._heartbeatsCache.heartbeats.length === 0) return "";
			let e = pr(), { heartbeatsToSend: t, unsentEntries: n } = mr(this._heartbeatsCache.heartbeats), r = o(JSON.stringify({
				version: 2,
				heartbeats: t
			}));
			return this._heartbeatsCache.lastSentHeartbeatDate = e, n.length > 0 ? (this._heartbeatsCache.heartbeats = n, await this._storage.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this._storage.overwrite(this._heartbeatsCache)), r;
		} catch (e) {
			return pn.warn(e), "";
		}
	}
};
function pr() {
	return (/* @__PURE__ */ new Date()).toISOString().substring(0, 10);
}
function mr(e, t = ur) {
	let n = [], r = e.slice();
	for (let i of e) {
		let e = n.find((e) => e.agent === i.agent);
		if (!e) {
			if (n.push({
				agent: i.agent,
				dates: [i.date]
			}), gr(n) > t) {
				n.pop();
				break;
			}
		} else if (e.dates.push(i.date), gr(n) > t) {
			e.dates.pop();
			break;
		}
		r = r.slice(1);
	}
	return {
		heartbeatsToSend: n,
		unsentEntries: r
	};
}
var hr = class {
	constructor(e) {
		this.app = e, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck();
	}
	async runIndexedDBEnvironmentCheck() {
		return de() ? fe().then(() => !0).catch(() => !1) : !1;
	}
	async read() {
		if (await this._canUseIndexedDBPromise) {
			let e = await sr(this.app);
			return e?.heartbeats ? e : { heartbeats: [] };
		}
		return { heartbeats: [] };
	}
	async overwrite(e) {
		if (await this._canUseIndexedDBPromise) {
			let t = await this.read();
			return cr(this.app, {
				lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? t.lastSentHeartbeatDate,
				heartbeats: e.heartbeats
			});
		}
	}
	async add(e) {
		if (await this._canUseIndexedDBPromise) {
			let t = await this.read();
			return cr(this.app, {
				lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? t.lastSentHeartbeatDate,
				heartbeats: [...t.heartbeats, ...e.heartbeats]
			});
		}
	}
};
function gr(e) {
	return o(JSON.stringify({
		version: 2,
		heartbeats: e
	})).length;
}
function _r(e) {
	if (e.length === 0) return -1;
	let t = 0, n = e[0].date;
	for (let r = 1; r < e.length; r++) e[r].date < n && (n = e[r].date, t = r);
	return t;
}
var vr = "firebase-js-sdk-policy", x = [
	"https://www.googletagmanager.com/gtag/js",
	"https://apis.google.com/js/api.js",
	"https://www.google.com/recaptcha/api.js",
	"https://www.google.com/recaptcha/enterprise.js"
], yr, br = !1;
function xr(e) {
	if (!x.some((t) => e.startsWith(t) && (e.length === t.length || e.charAt(t.length) === "?"))) throw TypeError(`Firebase: Refusing to load untrusted script URL: ${e}`);
	return e;
}
function Sr() {
	if (yr === void 0) {
		yr = null;
		let e = typeof window < "u" ? window.trustedTypes : void 0;
		if (e?.createPolicy) try {
			yr = e.createPolicy(vr, { createScriptURL: xr });
		} catch {
			br = !0;
		}
	}
	return yr;
}
function Cr(e, t) {
	xr(t);
	let n = Sr();
	if (n) e.src = n.createScriptURL(t);
	else try {
		e.src = t;
	} catch (e) {
		throw br && pn.error(`Unable to load ${t} because this page requires Trusted Types for scripts but does not allow the "${vr}" Trusted Types policy. To fix this, add "${vr}" to the trusted-types directive of the page's Content-Security-Policy.`), e;
	}
}
bn(new rt("platform-logger", (e) => new ln(e), "PRIVATE")), bn(new rt("heartbeat", (e) => new fr(e), "PRIVATE")), tr(dn, fn, ""), tr(dn, fn, "esm2020"), tr("fire-js", "");
// node_modules/@firebase/auth/dist/esm/index-C5ZymWcx.js
function wr() {
	return { "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK." };
}
var Tr = wr, Er = new he("auth", "Firebase", wr()), ei = new gt("@firebase/auth");
function ti(e, ...t) {
	ei.logLevel <= y.WARN && ei.warn(`Auth (${Tn}): ${e}`, ...t);
}
function ni(e, ...t) {
	ei.logLevel <= y.ERROR && ei.error(`Auth (${Tn}): ${e}`, ...t);
}
function ri(e, ...t) {
	throw si(e, ...t);
}
function ii(e, ...t) {
	return si(e, ...t);
}
function ai(e, t, n) {
	return new he("auth", "Firebase", {
		...Tr(),
		[t]: n
	}).create(t, { appName: e.name });
}
function oi(e) {
	return ai(e, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp");
}
function si(e, ...t) {
	if (typeof e != "string") {
		let n = t[0], r = [...t.slice(1)];
		return r[0] && (r[0].appName = e.name), e._errorFactory.create(n, ...r);
	}
	return Er.create(e, ...t);
}
function S(e, t, ...n) {
	if (!e) throw si(t, ...n);
}
function ci(e) {
	let t = "INTERNAL ASSERTION FAILED: " + e;
	throw ni(t), Error(t);
}
function li(e, t) {
	e || ci(t);
}
function ui() {
	return typeof self < "u" && self.location?.href || "";
}
function di() {
	return typeof self < "u" && self.location?.protocol || null;
}
function fi() {
	return typeof navigator < "u" && navigator && "onLine" in navigator && typeof navigator.onLine == "boolean" && (di() === "http:" || di() === "https:" || function() {
		let e = typeof chrome == "object" ? chrome.runtime : typeof browser == "object" ? browser.runtime : void 0;
		return typeof e == "object" && e.id !== void 0;
	}() || "connection" in navigator) ? navigator.onLine : !0;
}
function pi() {
	if (typeof navigator > "u") return null;
	let e = navigator;
	return e.languages && e.languages[0] || e.language || null;
}
var mi = class {
	constructor(e, t) {
		this.shortDelay = e, this.longDelay = t, li(t > e, "Short delay should be less than long delay!"), this.isMobile = se() || le();
	}
	get() {
		return fi() ? this.isMobile ? this.longDelay : this.shortDelay : Math.min(5e3, this.shortDelay);
	}
};
function hi(e, t) {
	li(e.emulator, "Emulator should always be set here");
	let { url: n } = e.emulator;
	return t ? `${n}${t.startsWith("/") ? t.slice(1) : t}` : n;
}
var gi = class {
	static initialize(e, t, n) {
		this.fetchImpl = e, t && (this.headersImpl = t), n && (this.responseImpl = n);
	}
	static fetch() {
		if (this.fetchImpl) return this.fetchImpl;
		if (typeof self < "u" && "fetch" in self) return self.fetch;
		if (typeof globalThis < "u" && globalThis.fetch) return globalThis.fetch;
		if (typeof fetch < "u") return fetch;
		ci("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
	}
	static headers() {
		if (this.headersImpl) return this.headersImpl;
		if (typeof self < "u" && "Headers" in self) return self.Headers;
		if (typeof globalThis < "u" && globalThis.Headers) return globalThis.Headers;
		if (typeof Headers < "u") return Headers;
		ci("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
	}
	static response() {
		if (this.responseImpl) return this.responseImpl;
		if (typeof self < "u" && "Response" in self) return self.Response;
		if (typeof globalThis < "u" && globalThis.Response) return globalThis.Response;
		if (typeof Response < "u") return Response;
		ci("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
	}
}, _i = {
	CREDENTIAL_MISMATCH: "custom-token-mismatch",
	MISSING_CUSTOM_TOKEN: "internal-error",
	INVALID_IDENTIFIER: "invalid-email",
	MISSING_CONTINUE_URI: "internal-error",
	INVALID_PASSWORD: "wrong-password",
	MISSING_PASSWORD: "missing-password",
	INVALID_LOGIN_CREDENTIALS: "invalid-credential",
	EMAIL_EXISTS: "email-already-in-use",
	PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
	INVALID_IDP_RESPONSE: "invalid-credential",
	INVALID_PENDING_TOKEN: "invalid-credential",
	FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
	MISSING_REQ_TYPE: "internal-error",
	EMAIL_NOT_FOUND: "user-not-found",
	RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
	EXPIRED_OOB_CODE: "expired-action-code",
	INVALID_OOB_CODE: "invalid-action-code",
	MISSING_OOB_CODE: "internal-error",
	CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
	INVALID_ID_TOKEN: "invalid-user-token",
	TOKEN_EXPIRED: "user-token-expired",
	USER_NOT_FOUND: "user-token-expired",
	TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
	PASSWORD_DOES_NOT_MEET_REQUIREMENTS: "password-does-not-meet-requirements",
	INVALID_CODE: "invalid-verification-code",
	INVALID_SESSION_INFO: "invalid-verification-id",
	INVALID_TEMPORARY_PROOF: "invalid-credential",
	MISSING_SESSION_INFO: "missing-verification-id",
	SESSION_EXPIRED: "code-expired",
	MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
	UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
	INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
	ADMIN_ONLY_OPERATION: "admin-restricted-operation",
	INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
	MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
	MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
	MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
	SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
	SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
	BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
	RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
	MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
	INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
	INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
	MISSING_CLIENT_TYPE: "missing-client-type",
	MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
	INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
	INVALID_REQ_TYPE: "invalid-req-type"
}, vi = [
	"/v1/accounts:signInWithCustomToken",
	"/v1/accounts:signInWithEmailLink",
	"/v1/accounts:signInWithIdp",
	"/v1/accounts:signInWithPassword",
	"/v1/accounts:signInWithPhoneNumber",
	"/v1/token"
], C = new mi(3e4, 6e4), yi = /* @__PURE__ */ new WeakMap();
function bi(e) {
	return e instanceof me ? yi.get(e) : void 0;
}
function xi(e, t) {
	return e.tenantId && !t.tenantId ? {
		...t,
		tenantId: e.tenantId
	} : t;
}
async function Si(e, t, n, r, i = {}) {
	return Ci(e, i, async () => {
		let i = {}, a = {};
		r && (t === "GET" ? a = r : i = { body: JSON.stringify(r) });
		let o = be({
			...a,
			key: e.config.apiKey
		}).slice(1), s = await e._getAdditionalHeaders();
		s["Content-Type"] = "application/json", e.languageCode && (s["X-Firebase-Locale"] = e.languageCode);
		let c = {
			method: t,
			headers: s,
			...i
		};
		return typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers" || (c.referrerPolicy = "strict-origin-when-cross-origin"), e.emulatorConfig && tt(e.emulatorConfig.host) && (c.credentials = "include"), gi.fetch()(await Ti(e, e.config.apiHost, n, o), c);
	});
}
async function Ci(e, t, n) {
	e._canInitEmulator = !1;
	let r = {
		..._i,
		...t
	};
	try {
		let t = new ea(e), i = await Promise.race([n(), t.promise]);
		t.clearNetworkTimeout();
		let a = await i.json();
		if ("needConfirmation" in a) throw ta(e, "account-exists-with-different-credential", a);
		if (i.ok && !("errorMessage" in a)) return a;
		{
			let [t, n] = (i.ok ? a.errorMessage : a.error.message).split(" : "), o;
			if (t === "FEDERATED_USER_ID_ALREADY_LINKED") o = ta(e, "credential-already-in-use", a);
			else if (t === "EMAIL_EXISTS") o = ta(e, "email-already-in-use", a);
			else if (t === "USER_DISABLED") o = ta(e, "user-disabled", a);
			else {
				let i = r[t] || t.toLowerCase().replace(/[_\s]+/g, "-");
				o = n ? ai(e, i, n) : ii(e, i);
			}
			throw i.ok || yi.set(o, i.status), o;
		}
	} catch (t) {
		if (t instanceof me) throw t;
		ri(e, "network-request-failed", { message: String(t) });
	}
}
async function wi(e, t, n, r, i = {}) {
	let a = await Si(e, t, n, r, i);
	return "mfaPendingCredential" in a && ri(e, "multi-factor-auth-required", { _serverResponse: a }), a;
}
async function Ti(e, t, n, r) {
	let i = `${t}${n}?${r}`, a = e, o = a.config.emulator ? hi(e.config, i) : `${e.config.apiScheme}://${i}`;
	return vi.includes(n) && (await a._persistenceManagerAvailable, a._getPersistenceType() === "COOKIE") ? a._getPersistence()._getFinalTarget(o).toString() : o;
}
function Ei(e) {
	switch (e) {
		case "ENFORCE": return "ENFORCE";
		case "AUDIT": return "AUDIT";
		case "OFF": return "OFF";
		default: return "ENFORCEMENT_STATE_UNSPECIFIED";
	}
}
var ea = class {
	clearNetworkTimeout() {
		clearTimeout(this.timer);
	}
	constructor(e) {
		this.auth = e, this.timer = null, this.promise = new Promise((e, t) => {
			this.timer = setTimeout(() => t(ii(this.auth, "network-request-failed")), C.get());
		});
	}
};
function ta(e, t, n) {
	let r = { appName: e.name };
	n.email && (r.email = n.email), n.phoneNumber && (r.phoneNumber = n.phoneNumber);
	let i = ii(e, t, r);
	return i.customData._tokenResponse = n, i;
}
function na(e) {
	return e !== void 0 && e.enterprise !== void 0;
}
var ra = class {
	constructor(e) {
		if (this.siteKey = "", this.recaptchaEnforcementState = [], e.recaptchaKey === void 0) throw Error("recaptchaKey undefined");
		this.siteKey = e.recaptchaKey.split("/")[3], this.recaptchaEnforcementState = e.recaptchaEnforcementState;
	}
	getProviderEnforcementState(e) {
		if (!this.recaptchaEnforcementState || this.recaptchaEnforcementState.length === 0) return null;
		for (let t of this.recaptchaEnforcementState) if (t.provider && t.provider === e) return Ei(t.enforcementState);
		return null;
	}
	isProviderEnabled(e) {
		return this.getProviderEnforcementState(e) === "ENFORCE" || this.getProviderEnforcementState(e) === "AUDIT";
	}
	isAnyProviderEnabled() {
		return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER") || this.isProviderEnabled("PHONE_PROVIDER");
	}
};
async function ia(e, t) {
	return Si(e, "GET", "/v2/recaptchaConfig", xi(e, t));
}
async function aa(e, t) {
	return Si(e, "POST", "/v1/accounts:delete", t);
}
async function oa(e, t) {
	return Si(e, "POST", "/v1/accounts:lookup", t);
}
function sa(e) {
	if (e) try {
		let t = new Date(Number(e));
		if (!isNaN(t.getTime())) return t.toUTCString();
	} catch {}
}
async function ca(e, t = !1) {
	let n = et(e), r = await n.getIdToken(t), i = ua(r);
	S(i && i.exp && i.auth_time && i.iat, n.auth, "internal-error");
	let a = typeof i.firebase == "object" ? i.firebase : void 0, o = a?.sign_in_provider;
	return {
		claims: i,
		token: r,
		authTime: sa(la(i.auth_time)),
		issuedAtTime: sa(la(i.iat)),
		expirationTime: sa(la(i.exp)),
		signInProvider: o || null,
		signInSecondFactor: a?.sign_in_second_factor || null
	};
}
function la(e) {
	return Number(e) * 1e3;
}
function ua(e) {
	let [t, n, r] = e.split(".");
	if (t === void 0 || n === void 0 || r === void 0) return ni("JWT malformed, contained fewer than 3 sections"), null;
	try {
		let e = s(n);
		return e ? JSON.parse(e) : (ni("Failed to decode base64 JWT payload"), null);
	} catch (e) {
		return ni("Caught error parsing JWT payload as JSON", e?.toString()), null;
	}
}
function da(e) {
	let t = ua(e);
	return S(t, "internal-error"), S(t.exp !== void 0, "internal-error"), S(t.iat !== void 0, "internal-error"), Number(t.exp) - Number(t.iat);
}
async function fa(e, t, n = !1) {
	if (n) return t;
	try {
		return await t;
	} catch (t) {
		throw pa(t) && e.auth.currentUser === e && await e.auth.signOut(), t;
	}
}
function pa(e) {
	return e instanceof me ? e.code === "auth/user-disabled" || e.code === "auth/user-token-expired" : !1;
}
var ma = class {
	constructor(e) {
		this.user = e, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4, this.runId = 0;
	}
	_start() {
		this.isRunning || (this.isRunning = !0, this.runId++, this.schedule(this.runId));
	}
	_stop() {
		this.isRunning && (this.isRunning = !1, this.runId++, this.timerId !== null && (clearTimeout(this.timerId), this.timerId = null));
	}
	getInterval(e) {
		if (e) {
			let e = this.errorBackoff;
			return this.errorBackoff = Math.min(this.errorBackoff * 2, 96e4), e;
		}
		{
			this.errorBackoff = 3e4;
			let e = (this.user.stsTokenManager.expirationTime ?? 0) - Date.now() - 3e5;
			return Math.max(0, e);
		}
	}
	schedule(e, t = !1) {
		if (!this.isRunning || e !== this.runId) return;
		this.timerId !== null && (clearTimeout(this.timerId), this.timerId = null);
		let n = this.getInterval(t);
		this.timerId = setTimeout(async () => {
			this.timerId = null, await this.iteration(e);
		}, n);
	}
	isRetryableError(e) {
		if (pa(e)) return !1;
		let t = e?.code;
		if (t === "auth/network-request-failed" || t === "auth/too-many-requests" || t === "auth/quota-exceeded" || t === "auth/try-again-later") return !0;
		let n = bi(e);
		return n !== void 0 && (n === 429 || n >= 500 && n < 600);
	}
	async iteration(e) {
		if (this.isRunning && e === this.runId) {
			try {
				await this.user.getIdToken(!0);
			} catch (t) {
				if (!this.isRunning || e !== this.runId) return;
				this.isRetryableError(t) ? this.schedule(e, !0) : this._stop();
				return;
			}
			this.schedule(e);
		}
	}
}, ha = class {
	constructor(e, t) {
		this.createdAt = e, this.lastLoginAt = t, this._initializeTime();
	}
	_initializeTime() {
		this.lastSignInTime = sa(this.lastLoginAt), this.creationTime = sa(this.createdAt);
	}
	_copy(e) {
		this.createdAt = e.createdAt, this.lastLoginAt = e.lastLoginAt, this._initializeTime();
	}
	toJSON() {
		return {
			createdAt: this.createdAt,
			lastLoginAt: this.lastLoginAt
		};
	}
};
async function ga(e) {
	let t = e.auth, n = await fa(e, oa(t, { idToken: await e.getIdToken() }));
	S(n?.users.length, t, "internal-error");
	let r = n.users[0];
	e._notifyReloadListener(r);
	let i = r.providerUserInfo?.length ? va(r.providerUserInfo) : [], a = function(e, t) {
		return [...e.filter((e) => !t.some((t) => t.providerId === e.providerId)), ...t];
	}(e.providerData, i), o = e.isAnonymous, s = !(e.email && r.passwordHash) && !a?.length, c = o ? s : !1, l = {
		uid: r.localId,
		displayName: r.displayName || null,
		photoURL: r.photoUrl || null,
		email: r.email || null,
		emailVerified: r.emailVerified || !1,
		phoneNumber: r.phoneNumber || null,
		tenantId: r.tenantId || null,
		providerData: a,
		metadata: new ha(r.createdAt, r.lastLoginAt),
		isAnonymous: c
	};
	Object.assign(e, l);
}
async function _a(e) {
	let t = et(e);
	await ga(t), await t.auth._persistUserIfCurrent(t), t.auth._notifyListenersIfCurrent(t);
}
function va(e) {
	return e.map(({ providerId: e, ...t }) => ({
		providerId: e,
		uid: t.rawId || "",
		displayName: t.displayName || null,
		email: t.email || null,
		phoneNumber: t.phoneNumber || null,
		photoURL: t.photoUrl || null
	}));
}
async function ya(e, t) {
	let n = await Ci(e, {}, async () => {
		let n = be({
			grant_type: "refresh_token",
			refresh_token: t
		}).slice(1), { tokenApiHost: r, apiKey: i } = e.config, a = await Ti(e, r, "/v1/token", `key=${i}`), o = await e._getAdditionalHeaders();
		o["Content-Type"] = "application/x-www-form-urlencoded";
		let s = {
			method: "POST",
			headers: o,
			body: n
		};
		return e.emulatorConfig && tt(e.emulatorConfig.host) && (s.credentials = "include"), gi.fetch()(a, s);
	});
	return {
		accessToken: n.access_token,
		expiresIn: n.expires_in,
		refreshToken: n.refresh_token
	};
}
async function ba(e, t) {
	return Si(e, "POST", "/v2/accounts:revokeToken", xi(e, t));
}
var xa = class e {
	constructor() {
		this.refreshToken = null, this.accessToken = null, this.expirationTime = null;
	}
	get isExpired() {
		return !this.expirationTime || Date.now() > this.expirationTime - 3e5;
	}
	updateFromServerResponse(e) {
		S(e.idToken, "internal-error"), S(e.idToken !== void 0, "internal-error"), S(e.refreshToken !== void 0, "internal-error");
		let t = "expiresIn" in e && e.expiresIn !== void 0 ? Number(e.expiresIn) : da(e.idToken);
		this.updateTokensAndExpiration(e.idToken, e.refreshToken, t);
	}
	updateFromIdToken(e) {
		S(e.length !== 0, "internal-error");
		let t = da(e);
		this.updateTokensAndExpiration(e, null, t);
	}
	async getToken(e, t = !1) {
		return !t && this.accessToken && !this.isExpired ? this.accessToken : (S(this.refreshToken, e, "user-token-expired"), this.refreshToken ? (await this.refresh(e, this.refreshToken), this.accessToken) : null);
	}
	clearRefreshToken() {
		this.refreshToken = null;
	}
	async refresh(e, t) {
		let { accessToken: n, refreshToken: r, expiresIn: i } = await ya(e, t);
		this.updateTokensAndExpiration(n, r, Number(i));
	}
	updateTokensAndExpiration(e, t, n) {
		this.refreshToken = t || null, this.accessToken = e || null, this.expirationTime = Date.now() + n * 1e3;
	}
	static fromJSON(t, n) {
		let { refreshToken: r, accessToken: i, expirationTime: a } = n, o = new e();
		return r && (S(typeof r == "string", "internal-error", { appName: t }), o.refreshToken = r), i && (S(typeof i == "string", "internal-error", { appName: t }), o.accessToken = i), a && (S(typeof a == "number", "internal-error", { appName: t }), o.expirationTime = a), o;
	}
	toJSON() {
		return {
			refreshToken: this.refreshToken,
			accessToken: this.accessToken,
			expirationTime: this.expirationTime
		};
	}
	_assign(e) {
		this.accessToken = e.accessToken, this.refreshToken = e.refreshToken, this.expirationTime = e.expirationTime;
	}
	_clone() {
		return Object.assign(new e(), this.toJSON());
	}
	_performRefresh() {
		return ci("not implemented");
	}
};
function Sa(e, t) {
	S(typeof e == "string" || e === void 0, "internal-error", { appName: t });
}
var Ca = class e {
	constructor({ uid: e, auth: t, stsTokenManager: n, ...r }) {
		this.providerId = "firebase", this.proactiveRefresh = new ma(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = e, this.auth = t, this.stsTokenManager = n, this.accessToken = n.accessToken, this.displayName = r.displayName || null, this.email = r.email || null, this.emailVerified = r.emailVerified || !1, this.phoneNumber = r.phoneNumber || null, this.photoURL = r.photoURL || null, this.isAnonymous = r.isAnonymous || !1, this.tenantId = r.tenantId || null, this.providerData = r.providerData ? [...r.providerData] : [], this.metadata = new ha(r.createdAt || void 0, r.lastLoginAt || void 0);
	}
	async getIdToken(e) {
		let t = await fa(this, this.stsTokenManager.getToken(this.auth, e));
		if (S(t, this.auth, "internal-error"), this.accessToken !== t) {
			this.accessToken = t;
			try {
				await this.auth._persistUserIfCurrent(this);
			} catch (e) {
				ti(`Failed to persist refreshed token: ${e}`);
			}
			this.auth._notifyListenersIfCurrent(this);
		}
		return t;
	}
	getIdTokenResult(e) {
		return ca(this, e);
	}
	reload() {
		return _a(this);
	}
	_assign(e) {
		this !== e && (S(this.uid === e.uid, this.auth, "internal-error"), this.displayName = e.displayName, this.photoURL = e.photoURL, this.email = e.email, this.emailVerified = e.emailVerified, this.phoneNumber = e.phoneNumber, this.isAnonymous = e.isAnonymous, this.tenantId = e.tenantId, this.providerData = e.providerData.map((e) => ({ ...e })), this.metadata._copy(e.metadata), this.stsTokenManager._assign(e.stsTokenManager), this.accessToken = this.stsTokenManager.accessToken);
	}
	_clone(t) {
		let n = new e({
			...this,
			auth: t,
			stsTokenManager: this.stsTokenManager._clone()
		});
		return n.metadata._copy(this.metadata), n;
	}
	_onReload(e) {
		S(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = e, this.reloadUserInfo &&= (this._notifyReloadListener(this.reloadUserInfo), null);
	}
	_notifyReloadListener(e) {
		this.reloadListener ? this.reloadListener(e) : this.reloadUserInfo = e;
	}
	_startProactiveRefresh() {
		this.proactiveRefresh._start();
	}
	_stopProactiveRefresh() {
		this.proactiveRefresh._stop();
	}
	async _updateTokensIfNecessary(e, t = !1) {
		let n = !1;
		e.idToken && e.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(e), n = !0), t && await ga(this), await this.auth._persistUserIfCurrent(this), n && this.auth._notifyListenersIfCurrent(this);
	}
	async delete() {
		if (Sn(this.auth.app)) return Promise.reject(oi(this.auth));
		let e = await this.getIdToken();
		return await fa(this, aa(this.auth, { idToken: e })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut();
	}
	toJSON() {
		return {
			uid: this.uid,
			email: this.email || void 0,
			emailVerified: this.emailVerified,
			displayName: this.displayName || void 0,
			isAnonymous: this.isAnonymous,
			photoURL: this.photoURL || void 0,
			phoneNumber: this.phoneNumber || void 0,
			tenantId: this.tenantId || void 0,
			providerData: this.providerData.map((e) => ({ ...e })),
			stsTokenManager: this.stsTokenManager.toJSON(),
			_redirectEventId: this._redirectEventId,
			...this.metadata.toJSON(),
			apiKey: this.auth.config.apiKey,
			appName: this.auth.name
		};
	}
	get refreshToken() {
		return this.stsTokenManager.refreshToken || "";
	}
	static _fromJSON(t, n) {
		let r = n.displayName ?? void 0, i = n.email ?? void 0, a = n.phoneNumber ?? void 0, o = n.photoURL ?? void 0, s = n.tenantId ?? void 0, c = n._redirectEventId ?? void 0, l = n.createdAt ?? void 0, u = n.lastLoginAt ?? void 0, { uid: d, emailVerified: f, isAnonymous: p, providerData: m, stsTokenManager: h } = n;
		S(d && h, t, "internal-error");
		let g = xa.fromJSON(this.name, h);
		S(typeof d == "string", t, "internal-error"), Sa(r, t.name), Sa(i, t.name), S(typeof f == "boolean", t, "internal-error"), S(typeof p == "boolean", t, "internal-error"), Sa(a, t.name), Sa(o, t.name), Sa(s, t.name), Sa(c, t.name), Sa(l, t.name), Sa(u, t.name);
		let _ = new e({
			uid: d,
			auth: t,
			email: i,
			emailVerified: f,
			displayName: r,
			isAnonymous: p,
			photoURL: o,
			phoneNumber: a,
			tenantId: s,
			stsTokenManager: g,
			createdAt: l,
			lastLoginAt: u
		});
		return m && Array.isArray(m) && (_.providerData = m.map((e) => ({ ...e }))), c && (_._redirectEventId = c), _;
	}
	static async _fromIdTokenResponse(t, n, r = !1) {
		let i = new xa();
		i.updateFromServerResponse(n);
		let a = new e({
			uid: n.localId,
			auth: t,
			stsTokenManager: i,
			isAnonymous: r
		});
		return await ga(a), a;
	}
	static async _fromGetAccountInfoResponse(t, n, r) {
		let i = n.users[0];
		S(i.localId !== void 0, "internal-error");
		let a = i.providerUserInfo === void 0 ? [] : va(i.providerUserInfo), o = !(i.email && i.passwordHash) && !a?.length, s = new xa();
		s.updateFromIdToken(r);
		let c = new e({
			uid: i.localId,
			auth: t,
			stsTokenManager: s,
			isAnonymous: o
		}), l = {
			uid: i.localId,
			displayName: i.displayName || null,
			photoURL: i.photoUrl || null,
			email: i.email || null,
			emailVerified: i.emailVerified || !1,
			phoneNumber: i.phoneNumber || null,
			tenantId: i.tenantId || null,
			providerData: a,
			metadata: new ha(i.createdAt, i.lastLoginAt),
			isAnonymous: !(i.email && i.passwordHash) && !a?.length
		};
		return Object.assign(c, l), c;
	}
}, wa = /* @__PURE__ */ new Map();
function Ta(e) {
	li(e instanceof Function, "Expected a class definition");
	let t = wa.get(e);
	return t ? (li(t instanceof e, "Instance stored in cache mismatched with class"), t) : (t = new e(), wa.set(e, t), t);
}
var Ea = class {
	constructor() {
		this.type = "NONE", this.storage = {};
	}
	async _isAvailable() {
		return !0;
	}
	async _set(e, t) {
		this.storage[e] = t;
	}
	async _get(e) {
		let t = this.storage[e];
		return t === void 0 ? null : t;
	}
	async _remove(e) {
		delete this.storage[e];
	}
	_addListener(e, t) {}
	_removeListener(e, t) {}
};
Ea.type = "NONE";
var eo = Ea;
function to(e, t, n) {
	return `firebase:${e}:${t}:${n}`;
}
var no = class e {
	constructor(e, t, n, r = null) {
		this.persistence = e, this.auth = t, this.userKey = n;
		let { config: i, name: a } = this.auth;
		this.fullUserKey = to(this.userKey, i.apiKey, a), this.fullPersistenceKey = to("persistence", i.apiKey, a), this.initialUser = r, this.boundEventHandler = () => {
			Promise.resolve(t._onStorageEvent()).catch(() => {});
		};
		try {
			this.persistence._addListener(this.fullUserKey, this.boundEventHandler);
		} catch {}
	}
	clearInitialUser() {
		this.initialUser = null;
	}
	_consumeInitialUser() {
		let e = this.initialUser;
		return this.clearInitialUser(), e;
	}
	setCurrentUser(e) {
		return this.clearInitialUser(), this.persistence._set(this.fullUserKey, e.toJSON());
	}
	async setCurrentUserIfSameUid(e) {
		if (this.clearInitialUser(), !this.persistence._setIf) return await this.persistence._set(this.fullUserKey, e.toJSON()), { persisted: !0 };
		let t = await this.persistence._setIf(this.fullUserKey, e.toJSON(), (t) => typeof t == "object" && !!t && t.uid === e.uid);
		if (t.persisted) return { persisted: !0 };
		let n = t.existingValue ?? null;
		if (!n || typeof n != "object") return {
			persisted: !1,
			storedUser: null
		};
		try {
			return {
				persisted: !1,
				storedUser: Ca._fromJSON(this.auth, n)
			};
		} catch {
			return {
				persisted: !1,
				storedUser: null
			};
		}
	}
	async getCurrentUser() {
		this.clearInitialUser();
		let e = await this.persistence._get(this.fullUserKey);
		if (!e) return null;
		if (typeof e == "string") {
			let t = await oa(this.auth, { idToken: e }).catch(() => void 0);
			return t ? Ca._fromGetAccountInfoResponse(this.auth, t, e) : null;
		}
		return Ca._fromJSON(this.auth, e);
	}
	removeCurrentUser() {
		return this.clearInitialUser(), this.persistence._remove(this.fullUserKey);
	}
	savePersistenceForRedirect() {
		return this.persistence._set(this.fullPersistenceKey, this.persistence.type);
	}
	async setPersistence(e) {
		if (this.persistence === e) return;
		this.clearInitialUser();
		let t = await this.getCurrentUser();
		if (await this.removeCurrentUser(), this.persistence = e, t) return this.setCurrentUser(t);
	}
	delete() {
		this.clearInitialUser();
		try {
			this.persistence._removeListener(this.fullUserKey, this.boundEventHandler);
		} catch {}
	}
	static async create(t, n, r = "authUser") {
		if (!n.length) return new e(Ta(eo), t, r);
		let i = to(r, t.config.apiKey, t.name), a = null, o = null, s = /* @__PURE__ */ new Set();
		for (let e of n) {
			let n = null;
			try {
				n = await e._get(i);
			} catch {
				s.add(e);
				continue;
			}
			if (n) try {
				let r;
				if (typeof n == "string") {
					let e = await oa(t, { idToken: n }).catch(() => void 0);
					if (!e) break;
					r = await Ca._fromGetAccountInfoResponse(t, e, n);
				} else r = Ca._fromJSON(t, n);
				a = r, o = e;
				break;
			} catch {}
		}
		let c = /* @__PURE__ */ new Set(), l = (await Promise.all(n.map(async (e) => {
			try {
				if (e._probeAvailability) {
					let { available: t, timedOut: n } = await e._probeAvailability();
					if (t) return e;
					n && (s.add(e), c.add(e));
					return;
				}
				if (await e._isAvailable()) return e;
			} catch {}
		}))).filter((e) => e), u = l[0] || Ta(eo), d = null;
		o && a && (o !== u && (d = a), u = o);
		let f = c.has(u) ? a : null, p = l.filter((e) => e._shouldAllowMigration);
		return !u._shouldAllowMigration || !p.length && !c.has(u) || (c.has(u) || (u = p[0], d && await u._set(i, d.toJSON())), await Promise.all(n.map(async (e) => {
			if (e !== u && !s.has(e)) try {
				await e._remove(i);
			} catch {}
		}))), new e(u, t, r, f);
	}
};
function ro(e) {
	let t = e.toLowerCase();
	if (t.includes("opera/") || t.includes("opr/") || t.includes("opios/")) return "Opera";
	if (so(t)) return "IEMobile";
	if (t.includes("msie") || t.includes("trident/")) return "IE";
	if (t.includes("edge/")) return "Edge";
	if (io(t)) return "Firefox";
	if (t.includes("silk/")) return "Silk";
	if (lo(t)) return "Blackberry";
	if (uo(t)) return "Webos";
	if (ao(t)) return "Safari";
	if ((t.includes("chrome/") || oo(t)) && !t.includes("edge/")) return "Chrome";
	if (co(t)) return "Android";
	{
		let t = e.match(/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/);
		if (t?.length === 2) return t[1];
	}
	return "Other";
}
function io(e = v()) {
	return /firefox\//i.test(e);
}
function ao(e = v()) {
	let t = e.toLowerCase();
	return t.includes("safari/") && !t.includes("chrome/") && !t.includes("crios/") && !t.includes("android");
}
function oo(e = v()) {
	return /crios\//i.test(e);
}
function so(e = v()) {
	return /iemobile/i.test(e);
}
function co(e = v()) {
	return /android/i.test(e);
}
function lo(e = v()) {
	return /blackberry/i.test(e);
}
function uo(e = v()) {
	return /webos/i.test(e);
}
function fo(e = v()) {
	return /iphone|ipad|ipod/i.test(e) || /macintosh/i.test(e) && /mobile/i.test(e);
}
function po(e = v()) {
	return fo(e) && !!window.navigator?.standalone;
}
function mo() {
	return function() {
		let e = v();
		return e.indexOf("MSIE ") >= 0 || e.indexOf("Trident/") >= 0;
	}() && document.documentMode === 10;
}
function ho(e = v()) {
	return fo(e) || co(e) || uo(e) || lo(e) || /windows phone/i.test(e) || so(e);
}
function go(e, t = []) {
	let n;
	switch (e) {
		case "Browser":
			n = ro(v());
			break;
		case "Worker":
			n = `${ro(v())}-${e}`;
			break;
		default: n = e;
	}
	let r = t.length ? t.join(",") : "FirebaseCore-web";
	return `${n}/JsCore/${Tn}/${r}`;
}
var _o = class {
	constructor(e) {
		this.auth = e, this.queue = [];
	}
	pushCallback(e, t) {
		let n = (t) => new Promise((n, r) => {
			try {
				n(e(t));
			} catch (e) {
				r(e);
			}
		});
		n.onAbort = t, this.queue.push(n);
		let r = this.queue.length - 1;
		return () => {
			this.queue[r] = () => Promise.resolve();
		};
	}
	async runMiddleware(e) {
		if (this.auth.currentUser === e) return;
		let t = [];
		try {
			for (let n of this.queue) await n(e), n.onAbort && t.push(n.onAbort);
		} catch (e) {
			t.reverse();
			for (let e of t) try {
				e();
			} catch {}
			throw this.auth._errorFactory.create("login-blocked", { originalMessage: e?.message });
		}
	}
};
async function vo(e, t = {}) {
	return Si(e, "GET", "/v2/passwordPolicy", xi(e, t));
}
var yo = 6, bo = class {
	constructor(e) {
		let t = e.customStrengthOptions;
		this.customStrengthOptions = {}, this.customStrengthOptions.minPasswordLength = t.minPasswordLength ?? yo, t.maxPasswordLength && (this.customStrengthOptions.maxPasswordLength = t.maxPasswordLength), t.containsLowercaseCharacter !== void 0 && (this.customStrengthOptions.containsLowercaseLetter = t.containsLowercaseCharacter), t.containsUppercaseCharacter !== void 0 && (this.customStrengthOptions.containsUppercaseLetter = t.containsUppercaseCharacter), t.containsNumericCharacter !== void 0 && (this.customStrengthOptions.containsNumericCharacter = t.containsNumericCharacter), t.containsNonAlphanumericCharacter !== void 0 && (this.customStrengthOptions.containsNonAlphanumericCharacter = t.containsNonAlphanumericCharacter), this.enforcementState = e.enforcementState, this.enforcementState === "ENFORCEMENT_STATE_UNSPECIFIED" && (this.enforcementState = "OFF"), this.allowedNonAlphanumericCharacters = e.allowedNonAlphanumericCharacters?.join("") ?? "", this.forceUpgradeOnSignin = e.forceUpgradeOnSignin ?? !1, this.schemaVersion = e.schemaVersion;
	}
	validatePassword(e) {
		let t = {
			isValid: !0,
			passwordPolicy: this
		};
		return this.validatePasswordLengthOptions(e, t), this.validatePasswordCharacterOptions(e, t), t.isValid &&= t.meetsMinPasswordLength ?? !0, t.isValid &&= t.meetsMaxPasswordLength ?? !0, t.isValid &&= t.containsLowercaseLetter ?? !0, t.isValid &&= t.containsUppercaseLetter ?? !0, t.isValid &&= t.containsNumericCharacter ?? !0, t.isValid &&= t.containsNonAlphanumericCharacter ?? !0, t;
	}
	validatePasswordLengthOptions(e, t) {
		let n = this.customStrengthOptions.minPasswordLength, r = this.customStrengthOptions.maxPasswordLength;
		n && (t.meetsMinPasswordLength = e.length >= n), r && (t.meetsMaxPasswordLength = e.length <= r);
	}
	validatePasswordCharacterOptions(e, t) {
		this.updatePasswordCharacterOptionsStatuses(t, !1, !1, !1, !1);
		let n;
		for (let r = 0; r < e.length; r++) n = e.charAt(r), this.updatePasswordCharacterOptionsStatuses(t, n >= "a" && n <= "z", n >= "A" && n <= "Z", n >= "0" && n <= "9", this.allowedNonAlphanumericCharacters.includes(n));
	}
	updatePasswordCharacterOptionsStatuses(e, t, n, r, i) {
		this.customStrengthOptions.containsLowercaseLetter && (e.containsLowercaseLetter ||= t), this.customStrengthOptions.containsUppercaseLetter && (e.containsUppercaseLetter ||= n), this.customStrengthOptions.containsNumericCharacter && (e.containsNumericCharacter ||= r), this.customStrengthOptions.containsNonAlphanumericCharacter && (e.containsNonAlphanumericCharacter ||= i);
	}
}, xo = class {
	constructor(e, t, n, r) {
		this.app = e, this.heartbeatServiceProvider = t, this.appCheckServiceProvider = n, this.config = r, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Co(this), this.idTokenSubscription = new Co(this), this.beforeStateQueue = new _o(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Er, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this._projectPasswordPolicy = null, this._tenantPasswordPolicies = {}, this._resolvePersistenceManagerAvailable = void 0, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = { appVerificationDisabledForTesting: !1 }, this.frameworks = [], this.name = e.name, this.clientVersion = r.sdkClientVersion, this._persistenceManagerAvailable = new Promise((e) => this._resolvePersistenceManagerAvailable = e);
	}
	_initializeWithPersistence(e, t) {
		return t && (this._popupRedirectResolver = Ta(t)), this._initializationPromise = this.queue(async () => {
			if (!this._deleted) {
				try {
					this.persistenceManager = await no.create(this, e);
				} catch (e) {
					ti(`Failed to initialize persistence: ${e}`), this.persistenceManager = await no.create(this, []);
				} finally {
					this._resolvePersistenceManagerAvailable?.();
				}
				if (!this._deleted) {
					if (this._popupRedirectResolver?._shouldInitProactively) try {
						await this._popupRedirectResolver._initialize(this);
					} catch {}
					try {
						await this.initializeCurrentUser(t);
					} catch (e) {
						ti(`Failed to initialize current user: ${e}`);
					}
					this.lastNotifiedUid = this.currentUser?.uid || null, this._deleted || (this._isInitialized = !0);
				}
			}
		}), this._initializationPromise;
	}
	async _onStorageEvent() {
		if (this._deleted) return;
		let e = null;
		await this.queue(async () => {
			if (this._deleted) return;
			let t = await this.assertedPersistence.getCurrentUser();
			if (!this._deleted && (this.currentUser || t)) {
				if (this.currentUser && t && this.currentUser.uid === t.uid) {
					let n = this._currentUser.stsTokenManager.accessToken;
					if (this._currentUser._assign(t), this._currentUser.stsTokenManager.accessToken && !this._currentUser.stsTokenManager.isExpired) {
						n !== this._currentUser.stsTokenManager.accessToken && this.notifyAuthListeners();
						return;
					}
					e = this._currentUser;
				} else t && S(this.tenantId === t.tenantId, this, "tenant-id-mismatch"), await this.directlySetCurrentUser(t, !1, !0), this.notifyAuthListeners();
			}
		}), e && !this._deleted && await e.getIdToken();
	}
	async initializeCurrentUserFromIdToken(e) {
		try {
			let t = await oa(this, { idToken: e }), n = await Ca._fromGetAccountInfoResponse(this, t, e);
			await this.directlySetCurrentUser(n);
		} catch (e) {
			console.warn("FirebaseServerApp could not login user with provided authIdToken: ", e), await this.directlySetCurrentUser(null);
		}
	}
	async initializeCurrentUser(e) {
		if (Sn(this.app)) {
			let e = this.app.settings.authIdToken;
			return e ? new Promise((t) => {
				setTimeout(() => this.initializeCurrentUserFromIdToken(e).then(t, t));
			}) : this.directlySetCurrentUser(null);
		}
		let t = this.assertedPersistence._consumeInitialUser() ?? await this.assertedPersistence.getCurrentUser(), n = t ? JSON.stringify(t.toJSON()) : null, r = t, i = !1;
		if (e && this.config.authDomain) {
			await this.getOrInitRedirectPersistenceManager();
			let t = this.redirectUser?._redirectEventId, n = r?._redirectEventId, a = await this.tryRedirectSignIn(e);
			(!t || t === n) && a?.user && (r = a.user, i = !0);
		}
		if (!r) return this.directlySetCurrentUser(null);
		if (!r._redirectEventId) {
			if (i) try {
				await this.beforeStateQueue.runMiddleware(r);
			} catch (e) {
				r = t, this._popupRedirectResolver._overrideRedirectResult(this, () => Promise.reject(e));
			}
			return r ? this.reloadAndSetCurrentUserOrClear(r, r === t ? n : null) : this.directlySetCurrentUser(null);
		}
		return S(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === r._redirectEventId ? this.directlySetCurrentUser(r, !1, r === t) : this.reloadAndSetCurrentUserOrClear(r, r === t ? n : null);
	}
	async tryRedirectSignIn(e) {
		let t = null;
		try {
			t = await this._popupRedirectResolver._completeRedirectFn(this, e, !0);
		} catch {
			await this._setRedirectUser(null);
		}
		return t;
	}
	async reloadAndSetCurrentUserOrClear(e, t = null) {
		try {
			await ga(e);
		} catch (e) {
			if (pa(e)) return this.directlySetCurrentUser(null);
		}
		let n = t !== null, r = n && JSON.stringify(e.toJSON()) === t;
		return !n || r ? this.directlySetCurrentUser(e, !1, r) : (await this.directlySetCurrentUser(e, !1, !0), this.directlyPersistUserIfSameUid(e));
	}
	useDeviceLanguage() {
		this.languageCode = pi();
	}
	async _delete() {
		this._deleted = !0;
	}
	async updateCurrentUser(e) {
		if (Sn(this.app)) return Promise.reject(oi(this));
		let t = e ? et(e) : null;
		return t && S(t.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(t && t._clone(this));
	}
	async _updateCurrentUser(e, t = !1) {
		if (!this._deleted) return e && S(this.tenantId === e.tenantId, this, "tenant-id-mismatch"), t || await this.beforeStateQueue.runMiddleware(e), this.queue(async () => {
			this._deleted || (await this.directlySetCurrentUser(e, !0), this.notifyAuthListeners());
		});
	}
	async signOut() {
		return Sn(this.app) ? Promise.reject(oi(this)) : (await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0));
	}
	setPersistence(e) {
		return Sn(this.app) ? Promise.reject(oi(this)) : this.queue(async () => {
			await this.assertedPersistence.setPersistence(Ta(e));
		});
	}
	_getRecaptchaConfig() {
		return this.tenantId == null ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId];
	}
	async validatePassword(e) {
		this._getPasswordPolicyInternal() || await this._updatePasswordPolicy();
		let t = this._getPasswordPolicyInternal();
		return t.schemaVersion === this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION ? t.validatePassword(e) : Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version", {}));
	}
	_getPasswordPolicyInternal() {
		return this.tenantId === null ? this._projectPasswordPolicy : this._tenantPasswordPolicies[this.tenantId];
	}
	async _updatePasswordPolicy() {
		let e = new bo(await vo(this));
		this.tenantId === null ? this._projectPasswordPolicy = e : this._tenantPasswordPolicies[this.tenantId] = e;
	}
	_getPersistenceType() {
		return this.assertedPersistence.persistence.type;
	}
	_getPersistence() {
		return this.assertedPersistence.persistence;
	}
	_updateErrorMap(e) {
		this._errorFactory = new he("auth", "Firebase", e());
	}
	onAuthStateChanged(e, t, n) {
		return this.registerStateListener(this.authStateSubscription, e, t, n);
	}
	beforeAuthStateChanged(e, t) {
		return this.beforeStateQueue.pushCallback(e, t);
	}
	onIdTokenChanged(e, t, n) {
		return this.registerStateListener(this.idTokenSubscription, e, t, n);
	}
	authStateReady() {
		return new Promise((e, t) => {
			if (this.currentUser) e();
			else {
				let n = this.onAuthStateChanged(() => {
					n(), e();
				}, t);
			}
		});
	}
	async revokeAccessToken(e) {
		if (this.currentUser) {
			let t = {
				providerId: "apple.com",
				tokenType: "ACCESS_TOKEN",
				token: e,
				idToken: await this.currentUser.getIdToken()
			};
			this.tenantId != null && (t.tenantId = this.tenantId), await ba(this, t);
		}
	}
	toJSON() {
		return {
			apiKey: this.config.apiKey,
			authDomain: this.config.authDomain,
			appName: this.name,
			currentUser: this._currentUser?.toJSON()
		};
	}
	async _setRedirectUser(e, t) {
		let n = await this.getOrInitRedirectPersistenceManager(t);
		return e === null ? n.removeCurrentUser() : n.setCurrentUser(e);
	}
	async getOrInitRedirectPersistenceManager(e) {
		if (!this.redirectPersistenceManager) {
			let t = e && Ta(e) || this._popupRedirectResolver;
			S(t, this, "argument-error"), this.redirectPersistenceManager = await no.create(this, [Ta(t._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser();
		}
		return this.redirectPersistenceManager;
	}
	async _redirectUserForId(e) {
		return this._isInitialized && await this.queue(async () => {}), this._currentUser?._redirectEventId === e ? this._currentUser : this.redirectUser?._redirectEventId === e ? this.redirectUser : null;
	}
	async directlyPersistUserIfSameUid(e) {
		if (e !== this.currentUser || this._deleted || !this.persistenceManager) return;
		let t;
		try {
			t = await this.persistenceManager.setCurrentUserIfSameUid(e);
		} catch (e) {
			let t = e?.message || String(e), n = ai(this, "internal-error", `An internal AuthError has occurred: ${t}`);
			throw n.customData = { originalError: e }, n;
		}
		if (!(this._deleted || e !== this.currentUser) && !t.persisted) {
			let e = t.storedUser ?? null;
			e && S(this.tenantId === e.tenantId, this, "tenant-id-mismatch"), await this.directlySetCurrentUser(e, !1, !0), this.notifyAuthListeners();
		}
	}
	async _persistUserIfCurrent(e) {
		if (e === this.currentUser) return this.queue(() => this.directlyPersistUserIfSameUid(e));
	}
	_notifyListenersIfCurrent(e) {
		e === this.currentUser && this.notifyAuthListeners();
	}
	_key() {
		return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`;
	}
	_startProactiveRefresh() {
		this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh();
	}
	_stopProactiveRefresh() {
		this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh();
	}
	get _currentUser() {
		return this.currentUser;
	}
	notifyAuthListeners() {
		if (!this._isInitialized || this._deleted) return;
		this.idTokenSubscription.next(this.currentUser);
		let e = this.currentUser?.uid ?? null;
		this.lastNotifiedUid !== e && (this.lastNotifiedUid = e, this.authStateSubscription.next(this.currentUser));
	}
	registerStateListener(e, t, n, r) {
		if (this._deleted) return () => {};
		let i = typeof t == "function" ? t : t.next.bind(t), a = !1, o = this._isInitialized ? Promise.resolve() : this._initializationPromise;
		if (S(o, this, "internal-error"), o.then(() => {
			a || i(this.currentUser);
		}).catch((e) => {
			if (!a) {
				if (typeof t != "function" && t.error) t.error(e);
				else if (n) n(e);
				else throw e;
			}
		}), typeof t == "function") {
			let i = e.addObserver(t, n, r);
			return () => {
				a = !0, i();
			};
		}
		{
			let n = e.addObserver(t);
			return () => {
				a = !0, n();
			};
		}
	}
	async directlySetCurrentUser(e, t = !1, n = !1) {
		let r = () => {
			this.currentUser && this.currentUser !== e && this._currentUser._stopProactiveRefresh(), e && this.isProactiveRefreshEnabled && !this._deleted && e._startProactiveRefresh(), this.currentUser = e;
		};
		if ((!t || n) && r(), this.persistenceManager && !n) try {
			e ? await this.persistenceManager.setCurrentUser(e) : await this.persistenceManager.removeCurrentUser();
		} catch (e) {
			let t = e?.message || String(e), n = ai(this, "internal-error", `An internal AuthError has occurred: ${t}`);
			throw n.customData = { originalError: e }, n;
		}
		if (t && !n) {
			if (this._deleted) {
				this.currentUser && this._currentUser._stopProactiveRefresh();
				return;
			}
			r();
		}
	}
	queue(e) {
		return this.operations = this.operations.then(e, e), this.operations;
	}
	get assertedPersistence() {
		return S(this.persistenceManager, this, "internal-error"), this.persistenceManager;
	}
	_logFramework(e) {
		e && !this.frameworks.includes(e) && (this.frameworks.push(e), this.frameworks.sort(), this.clientVersion = go(this.config.clientPlatform, this._getFrameworks()));
	}
	_getFrameworks() {
		return this.frameworks;
	}
	async _getAdditionalHeaders() {
		let e = { "X-Client-Version": this.clientVersion };
		this.app.options.appId && (e["X-Firebase-gmpid"] = this.app.options.appId);
		let t = await this.heartbeatServiceProvider.getImmediate({ optional: !0 })?.getHeartbeatsHeader();
		t && (e["X-Firebase-Client"] = t);
		let n = await this._getAppCheckToken();
		return n && (e["X-Firebase-AppCheck"] = n), e;
	}
	async _getAppCheckToken() {
		if (Sn(this.app) && this.app.settings.appCheckToken) return this.app.settings.appCheckToken;
		let e = await this.appCheckServiceProvider.getImmediate({ optional: !0 })?.getToken();
		return e?.error && ti(`Error while retrieving App Check token: ${e.error}`), e?.token;
	}
};
function So(e) {
	return et(e);
}
var Co = class {
	constructor(e) {
		this.auth = e, this.observer = null, this.addObserver = Ce((e) => this.observer = e);
	}
	get next() {
		return S(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer);
	}
}, wo = {
	async loadJS() {
		throw Error("Unable to load external scripts");
	},
	recaptchaV2Script: "",
	recaptchaEnterpriseScript: "",
	gapiScript: ""
};
function To(e) {
	return wo.loadJS(e);
}
function Eo() {
	return wo.recaptchaEnterpriseScript;
}
function es(e) {
	return `__${e}${Math.floor(Math.random() * 1e6)}`;
}
var ts = class {
	constructor() {
		this.enterprise = new ns();
	}
	ready(e) {
		e();
	}
	execute(e, t) {
		return Promise.resolve("token");
	}
	render(e, t) {
		return "";
	}
}, ns = class {
	ready(e) {
		e();
	}
	execute(e, t) {
		return Promise.resolve("token");
	}
	render(e, t) {
		return "";
	}
}, rs = "recaptcha-enterprise", is = "NO_RECAPTCHA", as = "onFirebaseAuthREInstanceReady", os = class e {
	constructor(e) {
		this.type = rs, this.auth = So(e);
	}
	async verify(t = "verify", n = !1) {
		async function r(e) {
			if (!n) {
				if (e.tenantId == null && e._agentRecaptchaConfig != null) return e._agentRecaptchaConfig.siteKey;
				if (e.tenantId != null && e._tenantRecaptchaConfigs[e.tenantId] !== void 0) return e._tenantRecaptchaConfigs[e.tenantId].siteKey;
			}
			return new Promise(async (t, n) => {
				ia(e, {
					clientType: "CLIENT_TYPE_WEB",
					version: "RECAPTCHA_ENTERPRISE"
				}).then((r) => {
					if (r.recaptchaKey === void 0) n(/* @__PURE__ */ Error("recaptcha Enterprise site key undefined"));
					else {
						let n = new ra(r);
						return e.tenantId == null ? e._agentRecaptchaConfig = n : e._tenantRecaptchaConfigs[e.tenantId] = n, t(n.siteKey);
					}
				}).catch((e) => {
					n(e);
				});
			});
		}
		function i(e, n, r) {
			let i = window.grecaptcha;
			na(i) ? i.enterprise.ready(() => {
				i.enterprise.execute(e, { action: t }).then((e) => {
					n(e);
				}).catch(() => {
					n(is);
				});
			}) : r(Error("No reCAPTCHA enterprise script loaded."));
		}
		return this.auth.settings.appVerificationDisabledForTesting ? new ts().execute("siteKey", { action: "verify" }) : new Promise((t, a) => {
			r(this.auth).then(async (r) => {
				if (!n && na(window.grecaptcha) && e.scriptInjectionDeferred) await e.scriptInjectionDeferred.promise, i(r, t, a);
				else {
					if (typeof window > "u") {
						a(/* @__PURE__ */ Error("RecaptchaVerifier is only supported in browser"));
						return;
					}
					let n = Eo();
					n.length !== 0 && (n += r + `&onload=${as}`), e.scriptInjectionDeferred = new ae(), window[as] = () => {
						e.scriptInjectionDeferred?.resolve();
					}, To(n).then(() => e.scriptInjectionDeferred?.promise).then(() => {
						i(r, t, a);
					}).catch((e) => {
						a(e);
					});
				}
			}).catch((e) => {
				a(e);
			});
		});
	}
};
os.scriptInjectionDeferred = null;
async function ss(e, t, n, r = !1, i = !1) {
	let a = new os(e), o;
	if (i) o = is;
	else try {
		o = await a.verify(n);
	} catch {
		o = await a.verify(n, !0);
	}
	let s = { ...t };
	if (n === "mfaSmsEnrollment" || n === "mfaSmsSignIn") {
		if ("phoneEnrollmentInfo" in s) {
			let e = s.phoneEnrollmentInfo.phoneNumber, t = s.phoneEnrollmentInfo.recaptchaToken;
			Object.assign(s, { phoneEnrollmentInfo: {
				phoneNumber: e,
				recaptchaToken: t,
				captchaResponse: o,
				clientType: "CLIENT_TYPE_WEB",
				recaptchaVersion: "RECAPTCHA_ENTERPRISE"
			} });
		} else if ("phoneSignInInfo" in s) {
			let e = s.phoneSignInInfo.recaptchaToken;
			Object.assign(s, { phoneSignInInfo: {
				recaptchaToken: e,
				captchaResponse: o,
				clientType: "CLIENT_TYPE_WEB",
				recaptchaVersion: "RECAPTCHA_ENTERPRISE"
			} });
		}
		return s;
	}
	return r ? Object.assign(s, { captchaResp: o }) : Object.assign(s, { captchaResponse: o }), Object.assign(s, { clientType: "CLIENT_TYPE_WEB" }), Object.assign(s, { recaptchaVersion: "RECAPTCHA_ENTERPRISE" }), s;
}
async function cs(e, t, n, r, i) {
	return i === "EMAIL_PASSWORD_PROVIDER" ? e._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER") ? r(e, await ss(e, t, n, n === "getOobCode")) : r(e, t).catch(async (i) => i.code === "auth/missing-recaptcha-token" ? (console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`), r(e, await ss(e, t, n, n === "getOobCode"))) : Promise.reject(i)) : i === "PHONE_PROVIDER" ? e._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER") ? r(e, await ss(e, t, n)).catch(async (i) => e._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER") === "AUDIT" && (i.code === "auth/missing-recaptcha-token" || i.code === "auth/invalid-app-credential") ? (console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${n} flow.`), r(e, await ss(e, t, n, !1, !0))) : Promise.reject(i)) : r(e, await ss(e, t, n, !1, !0)) : Promise.reject(i + " provider is not supported.");
}
function ls(e, t) {
	let n = xn(e, "auth");
	if (n.isInitialized()) {
		let e = n.getImmediate();
		if (ve(n.getOptions(), t ?? {})) return e;
		ri(e, "already-initialized");
	}
	return n.initialize({ options: t });
}
function us(e, t, n) {
	let r = So(e);
	S(/^https?:\/\//.test(t), r, "invalid-emulator-scheme");
	let i = !!n?.disableWarnings, a = ds(t), { host: o, port: s } = fs(t), c = s === null ? "" : `:${s}`, l = { url: `${a}//${o}${c}/` }, u = Object.freeze({
		host: o,
		port: s,
		protocol: a.replace(":", ""),
		options: Object.freeze({ disableWarnings: i })
	});
	r._canInitEmulator ? (r.config.emulator = l, r.emulatorConfig = u, r.settings.appVerificationDisabledForTesting = !0, tt(o) ? nt(`${a}//${o}${c}`) : i || ms()) : (S(r.config.emulator && r.emulatorConfig, r, "emulator-config-failed"), S(ve(l, r.config.emulator) && ve(u, r.emulatorConfig), r, "emulator-config-failed"));
}
function ds(e) {
	let t = e.indexOf(":");
	return t < 0 ? "" : e.substr(0, t + 1);
}
function fs(e) {
	let t = ds(e), n = /(\/\/)?([^?#/]+)/.exec(e.substr(t.length));
	if (!n) return {
		host: "",
		port: null
	};
	let r = n[2].split("@").pop() || "", i = /^(\[[^\]]+\])(:|$)/.exec(r);
	if (i) {
		let e = i[1];
		return {
			host: e,
			port: ps(r.substr(e.length + 1))
		};
	}
	{
		let [e, t] = r.split(":");
		return {
			host: e,
			port: ps(t)
		};
	}
}
function ps(e) {
	if (!e) return null;
	let t = Number(e);
	return isNaN(t) ? null : t;
}
function ms() {
	function e() {
		let e = document.createElement("p"), t = e.style;
		e.innerText = "Running in emulator mode. Do not use with production credentials.", t.position = "fixed", t.width = "100%", t.backgroundColor = "#ffffff", t.border = ".1em solid #000000", t.color = "#b50000", t.bottom = "0px", t.left = "0px", t.margin = "0px", t.zIndex = "10000", t.textAlign = "center", e.classList.add("firebase-emulator-warning"), document.body.appendChild(e);
	}
	typeof console < "u" && typeof console.info == "function" && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."), typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? window.addEventListener("DOMContentLoaded", e) : e());
}
var hs = class {
	constructor(e, t) {
		this.providerId = e, this.signInMethod = t;
	}
	toJSON() {
		return ci("not implemented");
	}
	_getIdTokenResponse(e) {
		return ci("not implemented");
	}
	_linkToIdToken(e, t) {
		return ci("not implemented");
	}
	_getReauthenticationResolver(e) {
		return ci("not implemented");
	}
};
async function gs(e, t) {
	return Si(e, "POST", "/v1/accounts:signUp", t);
}
async function _s(e, t) {
	return wi(e, "POST", "/v1/accounts:signInWithPassword", xi(e, t));
}
async function vs(e, t) {
	return Si(e, "POST", "/v1/accounts:sendOobCode", xi(e, t));
}
async function ys(e, t) {
	return vs(e, t);
}
async function bs(e, t) {
	return wi(e, "POST", "/v1/accounts:signInWithEmailLink", xi(e, t));
}
async function xs(e, t) {
	return wi(e, "POST", "/v1/accounts:signInWithEmailLink", xi(e, t));
}
var Ss = class e extends hs {
	constructor(e, t, n, r = null) {
		super("password", n), this._email = e, this._password = t, this._tenantId = r;
	}
	static _fromEmailAndPassword(t, n) {
		return new e(t, n, "password");
	}
	static _fromEmailAndCode(t, n, r = null) {
		return new e(t, n, "emailLink", r);
	}
	toJSON() {
		return {
			email: this._email,
			password: this._password,
			signInMethod: this.signInMethod,
			tenantId: this._tenantId
		};
	}
	static fromJSON(e) {
		let t = typeof e == "string" ? JSON.parse(e) : e;
		if (t?.email && t?.password) {
			if (t.signInMethod === "password") return this._fromEmailAndPassword(t.email, t.password);
			if (t.signInMethod === "emailLink") return this._fromEmailAndCode(t.email, t.password, t.tenantId);
		}
		return null;
	}
	async _getIdTokenResponse(e) {
		switch (this.signInMethod) {
			case "password": return cs(e, {
				returnSecureToken: !0,
				email: this._email,
				password: this._password,
				clientType: "CLIENT_TYPE_WEB"
			}, "signInWithPassword", _s, "EMAIL_PASSWORD_PROVIDER");
			case "emailLink": return bs(e, {
				email: this._email,
				oobCode: this._password
			});
			default: ri(e, "internal-error");
		}
	}
	async _linkToIdToken(e, t) {
		switch (this.signInMethod) {
			case "password": return cs(e, {
				idToken: t,
				returnSecureToken: !0,
				email: this._email,
				password: this._password,
				clientType: "CLIENT_TYPE_WEB"
			}, "signUpPassword", gs, "EMAIL_PASSWORD_PROVIDER");
			case "emailLink": return xs(e, {
				idToken: t,
				email: this._email,
				oobCode: this._password
			});
			default: ri(e, "internal-error");
		}
	}
	_getReauthenticationResolver(e) {
		return this._getIdTokenResponse(e);
	}
};
async function Cs(e, t) {
	return wi(e, "POST", "/v1/accounts:signInWithIdp", xi(e, t));
}
var ws = "http://localhost", Ts = class e extends hs {
	constructor() {
		super(...arguments), this.pendingToken = null;
	}
	static _fromParams(t) {
		let n = new e(t.providerId, t.signInMethod);
		return t.idToken || t.accessToken ? (t.idToken && (n.idToken = t.idToken), t.accessToken && (n.accessToken = t.accessToken), t.nonce && !t.pendingToken && (n.nonce = t.nonce), t.pendingToken && (n.pendingToken = t.pendingToken)) : t.oauthToken && t.oauthTokenSecret ? (n.accessToken = t.oauthToken, n.secret = t.oauthTokenSecret) : ri("argument-error"), n;
	}
	toJSON() {
		return {
			idToken: this.idToken,
			accessToken: this.accessToken,
			secret: this.secret,
			nonce: this.nonce,
			pendingToken: this.pendingToken,
			providerId: this.providerId,
			signInMethod: this.signInMethod
		};
	}
	static fromJSON(t) {
		let { providerId: n, signInMethod: r, ...i } = typeof t == "string" ? JSON.parse(t) : t;
		if (!n || !r) return null;
		let a = new e(n, r);
		return a.idToken = i.idToken || void 0, a.accessToken = i.accessToken || void 0, a.secret = i.secret, a.nonce = i.nonce, a.pendingToken = i.pendingToken || null, a;
	}
	_getIdTokenResponse(e) {
		return Cs(e, this.buildRequest());
	}
	_linkToIdToken(e, t) {
		let n = this.buildRequest();
		return n.idToken = t, Cs(e, n);
	}
	_getReauthenticationResolver(e) {
		let t = this.buildRequest();
		return t.autoCreate = !1, Cs(e, t);
	}
	buildRequest() {
		let e = {
			requestUri: ws,
			returnSecureToken: !0
		};
		if (this.pendingToken) e.pendingToken = this.pendingToken;
		else {
			let t = {};
			this.idToken && (t.id_token = this.idToken), this.accessToken && (t.access_token = this.accessToken), this.secret && (t.oauth_token_secret = this.secret), t.providerId = this.providerId, this.nonce && !this.pendingToken && (t.nonce = this.nonce), e.postBody = be(t);
		}
		return e;
	}
};
function Es(e) {
	switch (e) {
		case "recoverEmail": return "RECOVER_EMAIL";
		case "resetPassword": return "PASSWORD_RESET";
		case "signIn": return "EMAIL_SIGNIN";
		case "verifyEmail": return "VERIFY_EMAIL";
		case "verifyAndChangeEmail": return "VERIFY_AND_CHANGE_EMAIL";
		case "revertSecondFactorAddition": return "REVERT_SECOND_FACTOR_ADDITION";
		default: return null;
	}
}
function ec(e) {
	let t = xe(Se(e)).link, n = t ? xe(Se(t)).deep_link_id : null, r = xe(Se(e)).deep_link_id;
	return (r ? xe(Se(r)).link : null) || r || n || t || e;
}
var tc = class e {
	constructor(e) {
		let t = xe(Se(e)), n = t.apiKey ?? null, r = t.oobCode ?? null, i = Es(t.mode ?? null);
		S(n && r && i, "argument-error"), this.apiKey = n, this.operation = i, this.code = r, this.continueUrl = t.continueUrl ?? null, this.languageCode = t.lang ?? null, this.tenantId = t.tenantId ?? null;
	}
	static parseLink(t) {
		let n = ec(t);
		try {
			return new e(n);
		} catch {
			return null;
		}
	}
}, nc = class e {
	constructor() {
		this.providerId = e.PROVIDER_ID;
	}
	static credential(e, t) {
		return Ss._fromEmailAndPassword(e, t);
	}
	static credentialWithLink(e, t) {
		let n = tc.parseLink(t);
		return S(n, "argument-error"), Ss._fromEmailAndCode(e, n.code, n.tenantId);
	}
};
nc.PROVIDER_ID = "password", nc.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", nc.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
var rc = class {
	constructor(e) {
		this.providerId = e, this.defaultLanguageCode = null, this.customParameters = {};
	}
	setDefaultLanguage(e) {
		this.defaultLanguageCode = e;
	}
	setCustomParameters(e) {
		return this.customParameters = e, this;
	}
	getCustomParameters() {
		return this.customParameters;
	}
}, ic = class extends rc {
	constructor() {
		super(...arguments), this.scopes = [];
	}
	addScope(e) {
		return this.scopes.includes(e) || this.scopes.push(e), this;
	}
	getScopes() {
		return [...this.scopes];
	}
}, ac = class e extends ic {
	constructor() {
		super("facebook.com");
	}
	static credential(t) {
		return Ts._fromParams({
			providerId: e.PROVIDER_ID,
			signInMethod: e.FACEBOOK_SIGN_IN_METHOD,
			accessToken: t
		});
	}
	static credentialFromResult(t) {
		return e.credentialFromTaggedObject(t);
	}
	static credentialFromError(t) {
		return e.credentialFromTaggedObject(t.customData || {});
	}
	static credentialFromTaggedObject({ _tokenResponse: t }) {
		if (!t || !("oauthAccessToken" in t) || !t.oauthAccessToken) return null;
		try {
			return e.credential(t.oauthAccessToken);
		} catch {
			return null;
		}
	}
};
ac.FACEBOOK_SIGN_IN_METHOD = "facebook.com", ac.PROVIDER_ID = "facebook.com";
var oc = class e extends ic {
	constructor() {
		super("google.com"), this.addScope("profile");
	}
	static credential(t, n) {
		return Ts._fromParams({
			providerId: e.PROVIDER_ID,
			signInMethod: e.GOOGLE_SIGN_IN_METHOD,
			idToken: t,
			accessToken: n
		});
	}
	static credentialFromResult(t) {
		return e.credentialFromTaggedObject(t);
	}
	static credentialFromError(t) {
		return e.credentialFromTaggedObject(t.customData || {});
	}
	static credentialFromTaggedObject({ _tokenResponse: t }) {
		if (!t) return null;
		let { oauthIdToken: n, oauthAccessToken: r } = t;
		if (!n && !r) return null;
		try {
			return e.credential(n, r);
		} catch {
			return null;
		}
	}
};
oc.GOOGLE_SIGN_IN_METHOD = "google.com", oc.PROVIDER_ID = "google.com";
var sc = class e extends ic {
	constructor() {
		super("github.com");
	}
	static credential(t) {
		return Ts._fromParams({
			providerId: e.PROVIDER_ID,
			signInMethod: e.GITHUB_SIGN_IN_METHOD,
			accessToken: t
		});
	}
	static credentialFromResult(t) {
		return e.credentialFromTaggedObject(t);
	}
	static credentialFromError(t) {
		return e.credentialFromTaggedObject(t.customData || {});
	}
	static credentialFromTaggedObject({ _tokenResponse: t }) {
		if (!t || !("oauthAccessToken" in t) || !t.oauthAccessToken) return null;
		try {
			return e.credential(t.oauthAccessToken);
		} catch {
			return null;
		}
	}
};
sc.GITHUB_SIGN_IN_METHOD = "github.com", sc.PROVIDER_ID = "github.com";
var cc = class e extends ic {
	constructor() {
		super("twitter.com");
	}
	static credential(t, n) {
		return Ts._fromParams({
			providerId: e.PROVIDER_ID,
			signInMethod: e.TWITTER_SIGN_IN_METHOD,
			oauthToken: t,
			oauthTokenSecret: n
		});
	}
	static credentialFromResult(t) {
		return e.credentialFromTaggedObject(t);
	}
	static credentialFromError(t) {
		return e.credentialFromTaggedObject(t.customData || {});
	}
	static credentialFromTaggedObject({ _tokenResponse: t }) {
		if (!t) return null;
		let { oauthAccessToken: n, oauthTokenSecret: r } = t;
		if (!n || !r) return null;
		try {
			return e.credential(n, r);
		} catch {
			return null;
		}
	}
};
cc.TWITTER_SIGN_IN_METHOD = "twitter.com", cc.PROVIDER_ID = "twitter.com";
async function lc(e, t) {
	return wi(e, "POST", "/v1/accounts:signUp", xi(e, t));
}
var uc = class e {
	constructor(e) {
		this.user = e.user, this.providerId = e.providerId, this._tokenResponse = e._tokenResponse, this.operationType = e.operationType;
	}
	static async _fromIdTokenResponse(t, n, r, i = !1) {
		let a = await Ca._fromIdTokenResponse(t, r, i), o = dc(r);
		return new e({
			user: a,
			providerId: o,
			_tokenResponse: r,
			operationType: n
		});
	}
	static async _forOperation(t, n, r) {
		await t._updateTokensIfNecessary(r, !0);
		let i = dc(r);
		return new e({
			user: t,
			providerId: i,
			_tokenResponse: r,
			operationType: n
		});
	}
};
function dc(e) {
	return e.providerId ? e.providerId : "phoneNumber" in e ? "phone" : null;
}
var fc = class e extends me {
	constructor(t, n, r, i) {
		super(n.code, n.message), this.operationType = r, this.user = i, Object.setPrototypeOf(this, e.prototype), this.customData = {
			appName: t.name,
			tenantId: t.tenantId ?? void 0,
			_serverResponse: n.customData._serverResponse,
			operationType: r
		};
	}
	static _fromErrorAndOperation(t, n, r, i) {
		return new e(t, n, r, i);
	}
};
function pc(e, t, n, r) {
	return (t === "reauthenticate" ? n._getReauthenticationResolver(e) : n._getIdTokenResponse(e)).catch((n) => {
		throw n.code === "auth/multi-factor-auth-required" ? fc._fromErrorAndOperation(e, n, t, r) : n;
	});
}
async function mc(e, t, n = !1) {
	let r = await fa(e, t._linkToIdToken(e.auth, await e.getIdToken()), n);
	return uc._forOperation(e, "link", r);
}
async function hc(e, t, n = !1) {
	let { auth: r } = e;
	if (Sn(r.app)) return Promise.reject(oi(r));
	let i = "reauthenticate";
	try {
		let a = await fa(e, pc(r, i, t, e), n);
		S(a.idToken, r, "internal-error");
		let o = ua(a.idToken);
		S(o, r, "internal-error");
		let { sub: s } = o;
		return S(e.uid === s, r, "user-mismatch"), uc._forOperation(e, i, a);
	} catch (e) {
		throw e?.code === "auth/user-not-found" && ri(r, "user-mismatch"), e;
	}
}
async function gc(e, t, n = !1) {
	if (Sn(e.app)) return Promise.reject(oi(e));
	let r = "signIn", i = await pc(e, r, t), a = await uc._fromIdTokenResponse(e, r, i);
	return n || await e._updateCurrentUser(a.user), a;
}
async function _c(e, t) {
	return gc(So(e), t);
}
function vc(e, t, n) {
	S(n.url?.length > 0, e, "invalid-continue-uri"), S(n.dynamicLinkDomain === void 0 || n.dynamicLinkDomain.length > 0, e, "invalid-dynamic-link-domain"), S(n.linkDomain === void 0 || n.linkDomain.length > 0, e, "invalid-hosting-link-domain"), t.continueUrl = n.url, t.dynamicLinkDomain = n.dynamicLinkDomain, t.linkDomain = n.linkDomain, t.canHandleCodeInApp = n.handleCodeInApp, n.iOS && (S(n.iOS.bundleId.length > 0, e, "missing-ios-bundle-id"), t.iOSBundleId = n.iOS.bundleId), n.android && (S(n.android.packageName.length > 0, e, "missing-android-pkg-name"), t.androidInstallApp = n.android.installApp, t.androidMinimumVersionCode = n.android.minimumVersion, t.androidPackageName = n.android.packageName);
}
async function yc(e) {
	let t = So(e);
	t._getPasswordPolicyInternal() && await t._updatePasswordPolicy();
}
async function bc(e, t, n) {
	let r = So(e), i = {
		requestType: "PASSWORD_RESET",
		email: t,
		clientType: "CLIENT_TYPE_WEB"
	};
	n && vc(r, i, n), await cs(r, i, "getOobCode", ys, "EMAIL_PASSWORD_PROVIDER");
}
async function xc(e, t, n) {
	if (Sn(e.app)) return Promise.reject(oi(e));
	let r = So(e), i = await cs(r, {
		returnSecureToken: !0,
		email: t,
		password: n,
		clientType: "CLIENT_TYPE_WEB"
	}, "signUpPassword", lc, "EMAIL_PASSWORD_PROVIDER").catch((t) => {
		throw t.code === "auth/password-does-not-meet-requirements" && yc(e), t;
	}), a = await uc._fromIdTokenResponse(r, "signIn", i);
	return await r._updateCurrentUser(a.user), a;
}
var Sc = "__sak", Cc = class {
	constructor(e, t) {
		this.storageRetriever = e, this.type = t;
	}
	_isAvailable() {
		try {
			return this.storage ? (this.storage.setItem(Sc, "1"), this.storage.removeItem(Sc), Promise.resolve(!0)) : Promise.resolve(!1);
		} catch {
			return Promise.resolve(!1);
		}
	}
	_set(e, t) {
		return this.storage.setItem(e, JSON.stringify(t)), Promise.resolve();
	}
	_get(e) {
		let t = this.storage.getItem(e);
		return Promise.resolve(t ? JSON.parse(t) : null);
	}
	_remove(e) {
		return this.storage.removeItem(e), Promise.resolve();
	}
	get storage() {
		return this.storageRetriever();
	}
}, wc = 1e3, Tc = 10, Ec = class extends Cc {
	constructor() {
		super(() => window.localStorage, "LOCAL"), this.boundEventHandler = (e, t) => this.onStorageEvent(e, t), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.fallbackToPolling = ho(), this._shouldAllowMigration = !0;
	}
	forAllChangedKeys(e) {
		for (let t of Object.keys(this.listeners)) {
			let n = this.storage.getItem(t), r = this.localCache[t];
			n !== r && e(t, r, n);
		}
	}
	onStorageEvent(e, t = !1) {
		if (!e.key) {
			this.forAllChangedKeys((e, t, n) => {
				this.notifyListeners(e, n);
			});
			return;
		}
		let n = e.key;
		t ? this.detachListener() : this.stopPolling();
		let r = () => {
			let e = this.storage.getItem(n);
			(t || this.localCache[n] !== e) && this.notifyListeners(n, e);
		}, i = this.storage.getItem(n);
		mo() && i !== e.newValue && e.newValue !== e.oldValue ? setTimeout(r, Tc) : r();
	}
	notifyListeners(e, t) {
		this.localCache[e] = t;
		let n = this.listeners[e];
		if (n) for (let e of Array.from(n)) e(t && JSON.parse(t));
	}
	startPolling() {
		this.stopPolling(), this.pollTimer = setInterval(() => {
			this.forAllChangedKeys((e, t, n) => {
				this.onStorageEvent(new StorageEvent("storage", {
					key: e,
					oldValue: t,
					newValue: n
				}), !0);
			});
		}, wc);
	}
	stopPolling() {
		this.pollTimer &&= (clearInterval(this.pollTimer), null);
	}
	attachListener() {
		window.addEventListener("storage", this.boundEventHandler);
	}
	detachListener() {
		window.removeEventListener("storage", this.boundEventHandler);
	}
	_addListener(e, t) {
		Object.keys(this.listeners).length === 0 && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[e] || (this.listeners[e] = /* @__PURE__ */ new Set(), this.localCache[e] = this.storage.getItem(e)), this.listeners[e].add(t);
	}
	_removeListener(e, t) {
		this.listeners[e] && (this.listeners[e].delete(t), this.listeners[e].size === 0 && delete this.listeners[e]), Object.keys(this.listeners).length === 0 && (this.detachListener(), this.stopPolling());
	}
	async _set(e, t) {
		await super._set(e, t), this.localCache[e] = JSON.stringify(t);
	}
	async _get(e) {
		let t = await super._get(e);
		return this.localCache[e] = JSON.stringify(t), t;
	}
	async _remove(e) {
		await super._remove(e), delete this.localCache[e];
	}
};
Ec.type = "LOCAL";
var el = Ec, tl = class extends Cc {
	constructor() {
		super(() => window.sessionStorage, "SESSION");
	}
	_addListener(e, t) {}
	_removeListener(e, t) {}
};
tl.type = "SESSION";
var nl = tl;
function rl(e) {
	return Promise.all(e.map(async (e) => {
		try {
			return {
				fulfilled: !0,
				value: await e
			};
		} catch (e) {
			return {
				fulfilled: !1,
				reason: e
			};
		}
	}));
}
var il = class e {
	constructor(e) {
		this.eventTarget = e, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this);
	}
	static _getInstance(t) {
		let n = this.receivers.find((e) => e.isListeningto(t));
		if (n) return n;
		let r = new e(t);
		return this.receivers.push(r), r;
	}
	isListeningto(e) {
		return this.eventTarget === e;
	}
	async handleEvent(e) {
		let t = e, { eventId: n, eventType: r, data: i } = t.data, a = this.handlersMap[r];
		if (!a?.size) return;
		t.ports[0].postMessage({
			status: "ack",
			eventId: n,
			eventType: r
		});
		let o = await rl(Array.from(a).map(async (e) => e(t.origin, i)));
		t.ports[0].postMessage({
			status: "done",
			eventId: n,
			eventType: r,
			response: o
		});
	}
	_subscribe(e, t) {
		Object.keys(this.handlersMap).length === 0 && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[e] || (this.handlersMap[e] = /* @__PURE__ */ new Set()), this.handlersMap[e].add(t);
	}
	_unsubscribe(e, t) {
		this.handlersMap[e] && t && this.handlersMap[e].delete(t), t && this.handlersMap[e].size !== 0 || delete this.handlersMap[e], Object.keys(this.handlersMap).length === 0 && this.eventTarget.removeEventListener("message", this.boundEventHandler);
	}
};
il.receivers = [];
function al(e = "", t = 10) {
	let n = "";
	for (let e = 0; e < t; e++) n += Math.floor(Math.random() * 10);
	return e + n;
}
var ol = class {
	constructor(e) {
		this.target = e, this.handlers = /* @__PURE__ */ new Set();
	}
	removeMessageHandler(e) {
		e.messageChannel && (e.messageChannel.port1.removeEventListener("message", e.onMessage), e.messageChannel.port1.close()), this.handlers.delete(e);
	}
	async _send(e, t, n = 50) {
		let r = typeof MessageChannel < "u" ? new MessageChannel() : null;
		if (!r) throw Error("connection_unavailable");
		let i, a;
		return new Promise((o, s) => {
			let c = al("", 20);
			r.port1.start();
			let l = setTimeout(() => {
				s(/* @__PURE__ */ Error("unsupported_event"));
			}, n);
			a = {
				messageChannel: r,
				onMessage(e) {
					let t = e;
					if (t.data.eventId === c) switch (t.data.status) {
						case "ack":
							clearTimeout(l), i = setTimeout(() => {
								s(/* @__PURE__ */ Error("timeout"));
							}, 3e3);
							break;
						case "done":
							clearTimeout(i), o(t.data.response);
							break;
						default: clearTimeout(l), clearTimeout(i), s(/* @__PURE__ */ Error("invalid_response"));
					}
				}
			}, this.handlers.add(a), r.port1.addEventListener("message", a.onMessage), this.target.postMessage({
				eventType: e,
				eventId: c,
				data: t
			}, [r.port2]);
		}).finally(() => {
			a && this.removeMessageHandler(a);
		});
	}
};
function sl() {
	return window;
}
function cl(e) {
	sl().location.href = e;
}
function ll() {
	return sl().WorkerGlobalScope !== void 0 && typeof sl().importScripts == "function";
}
async function ul() {
	if (!navigator?.serviceWorker) return null;
	try {
		return (await navigator.serviceWorker.ready).active;
	} catch {
		return null;
	}
}
function dl() {
	return navigator?.serviceWorker?.controller || null;
}
function fl() {
	return ll() ? self : null;
}
var pl = "firebaseLocalStorageDb", ml = 1, hl = "firebaseLocalStorage", gl = "fbase_key", _l = "firebase:auth:idb", vl = 800, yl = 3, bl = 800, xl = 2500, Sl = "DB_TIMEOUT", Cl = class {
	constructor(e) {
		this.request = e;
	}
	toPromise(e = xl) {
		return new Promise((t, n) => {
			let r = !1, i = setTimeout(() => {
				if (!r) {
					r = !0;
					try {
						this.request.transaction?.abort();
					} catch {}
					n(/* @__PURE__ */ Error(Sl));
				}
			}, e);
			this.request.addEventListener("success", () => {
				r || (r = !0, clearTimeout(i), t(this.request.result));
			}), this.request.addEventListener("error", () => {
				r || (r = !0, clearTimeout(i), n(this.request.error));
			});
		});
	}
};
function wl(e, t) {
	return e.transaction([hl], t ? "readwrite" : "readonly").objectStore(hl);
}
function Tl() {
	return new Cl(indexedDB.deleteDatabase(pl)).toPromise();
}
function El() {
	let e = indexedDB.open(pl, ml);
	return new Promise((t, n) => {
		let r = !1, i = setTimeout(() => {
			r || (r = !0, n(/* @__PURE__ */ Error(Sl)));
		}, xl);
		e.addEventListener("error", () => {
			r || (r = !0, clearTimeout(i), n(e.error));
		}), e.addEventListener("upgradeneeded", () => {
			let t = e.result;
			try {
				t.createObjectStore(hl, { keyPath: gl });
			} catch (e) {
				r || (r = !0, clearTimeout(i), n(e));
			}
		}), e.addEventListener("success", async () => {
			let a = e.result;
			if (r) a.close();
			else if (clearTimeout(i), a.objectStoreNames.contains(hl)) r = !0, t(a);
			else {
				a.close();
				try {
					await Tl();
					let e = await El();
					r = !0, t(e);
				} catch (e) {
					r || (r = !0, n(e));
				}
			}
		});
	});
}
async function eu(e, t, n, r = xl) {
	return new Cl(wl(e, !0).put({
		[gl]: t,
		value: n
	})).toPromise(r);
}
async function tu(e, t) {
	let n = await new Cl(wl(e, !1).get(t)).toPromise();
	return n === void 0 ? null : n.value;
}
function nu(e, t, n = xl) {
	return new Cl(wl(e, !0).delete(t)).toPromise(n);
}
function ru(e) {
	return e.error ? e.error : typeof DOMException == "function" ? new DOMException("Transaction aborted", "AbortError") : /* @__PURE__ */ Error("Transaction aborted");
}
function iu(e, t) {
	if (e === void 0) return !0;
	try {
		return JSON.stringify(e.value) !== JSON.stringify(t);
	} catch {
		return !0;
	}
}
function au(e, t, n, r = xl) {
	let i = e.transaction([hl], "readwrite"), a = i.objectStore(hl);
	return new Promise((e, o) => {
		let s = !1, c = !1, l = {
			changed: !0,
			skipped: !1,
			existingValue: null
		}, u = setTimeout(() => {
			if (!s) {
				s = !0;
				try {
					i.abort();
				} catch {}
				o(/* @__PURE__ */ Error(Sl));
			}
		}, r), d = (t) => {
			s || (s = !0, clearTimeout(u), e(t));
		}, f = (e) => {
			s || (s = !0, clearTimeout(u), o(e));
		};
		try {
			i.addEventListener("complete", () => {
				c && d(l);
			}), i.addEventListener("error", () => f(i.error ?? /* @__PURE__ */ Error("IndexedDB transaction error"))), i.addEventListener("abort", () => f(ru(i)));
			let e = a.get(t);
			e.addEventListener("error", () => f(e.error)), e.addEventListener("success", () => {
				if (!s) try {
					let t = e.result, r = t?.value ?? null, { request: i, changed: o } = n(a, t);
					if (!i) {
						l = {
							changed: !1,
							skipped: !0,
							existingValue: r
						}, c = !0;
						return;
					}
					l = {
						changed: o,
						skipped: !1,
						existingValue: r
					}, i.addEventListener("error", () => f(i.error)), i.addEventListener("success", () => {
						c = !0;
					});
				} catch (e) {
					try {
						i.abort();
					} catch {}
					f(e);
				}
			});
		} catch (e) {
			f(e);
		}
	});
}
var ou = class {
	resumeSync() {
		this.isClosing = !1, Object.keys(this.listeners).length > 0 && (this.startSync(), this.schedulePoll());
	}
	registerLifecycleListeners() {
		typeof window < "u" && typeof window.addEventListener == "function" && (window.addEventListener("pagehide", this.onPageHide), window.addEventListener("pageshow", this.onPageShow), window.addEventListener("focus", this.onFocus)), typeof document < "u" && typeof document.addEventListener == "function" && document.addEventListener("visibilitychange", this.onVisibilityChange);
	}
	unregisterLifecycleListeners() {
		typeof window < "u" && typeof window.removeEventListener == "function" && (window.removeEventListener("pagehide", this.onPageHide), window.removeEventListener("pageshow", this.onPageShow), window.removeEventListener("focus", this.onFocus)), typeof document < "u" && typeof document.removeEventListener == "function" && document.removeEventListener("visibilitychange", this.onVisibilityChange);
	}
	constructor() {
		this.type = "LOCAL", this.dbPromise = null, this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.broadcastChannel = null, this.activePollPromise = null, this.pollQueued = !1, this.pollPendingAfterWrite = !1, this.pollGeneration = 0, this.isClosing = !1, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this.onPageHide = () => {
			this.isClosing = !0, this.stopSync(), this.dbPromise &&= (this.dbPromise.then((e) => e.close()).catch(() => {}), null);
		}, this.onPageShow = () => {
			this.isClosing && this.resumeSync();
		}, this.onVisibilityChange = () => {
			typeof document < "u" && document.visibilityState === "visible" && Object.keys(this.listeners).length > 0 && (this.isClosing ? this.resumeSync() : this.broadcastChannel && this.schedulePoll());
		}, this.onFocus = () => {
			!this.isClosing && this.broadcastChannel && !this.activePollPromise && Object.keys(this.listeners).length > 0 && this.schedulePoll();
		}, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then(() => {}, () => {});
	}
	async _openDb() {
		if (this.dbPromise) return this.dbPromise;
		let e = El();
		return this.dbPromise = e, e.catch(() => {
			this.dbPromise === e && (this.dbPromise = null);
		}), e;
	}
	async _withRetries(e, t = () => !0) {
		let n = 0;
		for (;;) {
			if (!t()) return;
			let r, i = null;
			try {
				let n = this._openDb();
				return i = this.dbPromise, r = await n, t() ? await e(r) : void 0;
			} catch (e) {
				if (r) r.close(), i && this.dbPromise === i && (this.dbPromise = null);
				else if (this.dbPromise && this.dbPromise === i) {
					let e = this.dbPromise;
					this.dbPromise = null;
					try {
						(await e).close();
					} catch {}
				}
				if (e instanceof Error && e.message === Sl || !t() || n++ > yl) throw e;
			}
		}
	}
	async initializeServiceWorkerMessaging() {
		return ll() ? this.initializeReceiver() : this.initializeSender();
	}
	async initializeReceiver() {
		this.receiver = il._getInstance(fl()), this.receiver._subscribe("keyChanged", async (e, t) => ({ keyProcessed: (await this._poll()).includes(t.key) })), this.receiver._subscribe("ping", async (e, t) => ["keyChanged"]);
	}
	async initializeSender() {
		if (this.activeServiceWorker = await ul(), !this.activeServiceWorker) return;
		this.sender = new ol(this.activeServiceWorker);
		let e = await this.sender._send("ping", {}, 800);
		e && e[0]?.fulfilled && e[0]?.value.includes("keyChanged") && (this.serviceWorkerReceiverAvailable = !0);
	}
	async notifyServiceWorker(e) {
		if (this.sender && this.activeServiceWorker && dl() === this.activeServiceWorker) try {
			await this.sender._send("keyChanged", { key: e }, this.serviceWorkerReceiverAvailable ? 800 : 50);
		} catch {}
	}
	async _probeAvailability() {
		try {
			return typeof indexedDB > "u" || !indexedDB ? {
				available: !1,
				timedOut: !1
			} : (await this._withRetries(async (e) => {
				await eu(e, Sc, "1", bl), await nu(e, Sc, bl);
			}), {
				available: !0,
				timedOut: !1
			});
		} catch (e) {
			return {
				available: !1,
				timedOut: e instanceof Error && e.message === Sl
			};
		}
	}
	async _isAvailable() {
		let { available: e } = await this._probeAvailability();
		return e;
	}
	async _withPendingWrite(e) {
		this.pendingWrites++;
		try {
			return await e();
		} finally {
			this.pendingWrites--, this.pendingWrites === 0 && this.pollPendingAfterWrite && (this.pollPendingAfterWrite = !1, !this.isClosing && Object.keys(this.listeners).length > 0 && this.schedulePoll());
		}
	}
	async _set(e, t) {
		return (await this._withPendingWrite(async () => {
			let n = await this._withRetries((n) => au(n, e, (n, r) => ({
				changed: iu(r, t),
				request: n.put({
					[gl]: e,
					value: t
				})
			})));
			return this.localCache[e] = t, n;
		})).changed && this.notifyBroadcastChannel(e), this.notifyServiceWorker(e);
	}
	async _setIf(e, t, n) {
		let r = await this._withPendingWrite(async () => {
			let r = await this._withRetries((r) => au(r, e, (r, i) => n(i?.value ?? null) ? {
				changed: iu(i, t),
				request: r.put({
					[gl]: e,
					value: t
				})
			} : {
				request: null,
				changed: !1
			}));
			return this.localCache[e] = r.skipped ? r.existingValue : t, r;
		});
		return r.skipped ? {
			persisted: !1,
			existingValue: r.existingValue
		} : (r.changed && this.notifyBroadcastChannel(e), await this.notifyServiceWorker(e), { persisted: !0 });
	}
	async _get(e) {
		try {
			let t = await this._withRetries((t) => tu(t, e));
			return this.localCache[e] = t, t;
		} catch (t) {
			if (t instanceof Error && t.message === Sl && Object.prototype.hasOwnProperty.call(this.localCache, e)) return this.localCache[e];
			throw t;
		}
	}
	async _remove(e) {
		return (await this._withPendingWrite(async () => {
			let t = await this._withRetries((t) => au(t, e, (t, n) => ({
				changed: n !== void 0,
				request: t.delete(e)
			})));
			return delete this.localCache[e], t;
		})).changed && this.notifyBroadcastChannel(e), this.notifyServiceWorker(e);
	}
	async _poll() {
		if (this.isClosing) return [];
		if (this.pendingWrites !== 0) return this.pollPendingAfterWrite = !0, [];
		let e = this.pollGeneration;
		try {
			let t = await this._withRetries((e) => new Cl(wl(e, !1).getAll()).toPromise(), () => !this.isClosing && e === this.pollGeneration);
			if (this.isClosing || e !== this.pollGeneration || !t) return [];
			if (this.pendingWrites !== 0) return this.pollPendingAfterWrite = !0, [];
			let n = [], r = /* @__PURE__ */ new Set();
			if (t.length !== 0) for (let { fbase_key: e, value: i } of t) r.add(e), JSON.stringify(this.localCache[e]) !== JSON.stringify(i) && (this.notifyListeners(e, i), n.push(e));
			for (let e of Object.keys(this.localCache)) this.localCache[e] && !r.has(e) && (this.notifyListeners(e, null), n.push(e));
			return n;
		} catch (t) {
			return !this.isClosing && e === this.pollGeneration && ti(`Firebase Auth cross-tab polling failed with error: ${t}`), [];
		}
	}
	notifyListeners(e, t) {
		this.localCache[e] = t;
		let n = this.listeners[e];
		if (n) for (let e of Array.from(n)) e(t);
	}
	schedulePoll() {
		this.isClosing || Object.keys(this.listeners).length === 0 || (this.activePollPromise ? this.pollQueued = !0 : this.activePollPromise = this._poll().then(() => {}).finally(() => {
			this.activePollPromise = null, this.pollQueued && !this.isClosing && Object.keys(this.listeners).length > 0 && (this.pollQueued = !1, this.schedulePoll());
		}));
	}
	startBroadcastChannel() {
		if (typeof BroadcastChannel != "function") return !1;
		try {
			let e = new BroadcastChannel(_l);
			return e.onmessage = (e) => {
				let t = e.data?.key;
				(typeof t != "string" || Object.prototype.hasOwnProperty.call(this.listeners, t)) && this.schedulePoll();
			}, this.broadcastChannel = e, !0;
		} catch {
			return !1;
		}
	}
	stopBroadcastChannel() {
		this.broadcastChannel &&= (this.broadcastChannel.onmessage = null, this.broadcastChannel.close(), null);
	}
	notifyBroadcastChannel(e) {
		if (typeof BroadcastChannel == "function") try {
			if (this.broadcastChannel) this.broadcastChannel.postMessage({ key: e });
			else {
				let t = new BroadcastChannel(_l);
				try {
					t.postMessage({ key: e });
				} finally {
					t.close();
				}
			}
		} catch {}
	}
	startSync() {
		this.stopSync(), this.startBroadcastChannel() || this.startPolling();
	}
	stopSync() {
		this.pollGeneration++, this.stopBroadcastChannel(), this.stopPolling(), this.pollQueued = !1, this.pollPendingAfterWrite = !1;
	}
	startPolling() {
		this.stopPolling(), this.pollTimer = setInterval(() => {
			this.activePollPromise || this.schedulePoll();
		}, vl);
	}
	stopPolling() {
		this.pollTimer &&= (clearInterval(this.pollTimer), null);
	}
	_addListener(e, t) {
		Object.keys(this.listeners).length === 0 && (this.isClosing = !1, this.startSync(), this.registerLifecycleListeners()), this.listeners[e] || (this.listeners[e] = /* @__PURE__ */ new Set(), e in this.localCache || this._get(e).catch(() => {})), this.listeners[e].add(t);
	}
	_removeListener(e, t) {
		this.listeners[e] && (this.listeners[e].delete(t), this.listeners[e].size === 0 && delete this.listeners[e]), Object.keys(this.listeners).length === 0 && (this.stopSync(), this.unregisterLifecycleListeners());
	}
};
ou.type = "LOCAL";
var su = ou;
es("rcb"), new mi(3e4, 6e4);
var cu = class extends hs {
	constructor(e) {
		super("custom", "custom"), this.params = e;
	}
	_getIdTokenResponse(e) {
		return Cs(e, this._buildIdpRequest());
	}
	_linkToIdToken(e, t) {
		return Cs(e, this._buildIdpRequest(t));
	}
	_getReauthenticationResolver(e) {
		return Cs(e, this._buildIdpRequest());
	}
	_buildIdpRequest(e) {
		let t = {
			requestUri: this.params.requestUri,
			sessionId: this.params.sessionId,
			postBody: this.params.postBody,
			tenantId: this.params.tenantId,
			pendingToken: this.params.pendingToken,
			returnSecureToken: !0,
			returnIdpCredential: !0
		};
		return e && (t.idToken = e), t;
	}
};
function lu(e) {
	return gc(e.auth, new cu(e), e.bypassAuthState);
}
function uu(e) {
	let { auth: t, user: n } = e;
	return S(n, t, "internal-error"), hc(n, new cu(e), e.bypassAuthState);
}
async function du(e) {
	let { auth: t, user: n } = e;
	return S(n, t, "internal-error"), mc(n, new cu(e), e.bypassAuthState);
}
var fu = class {
	constructor(e, t, n, r, i = !1) {
		this.auth = e, this.resolver = n, this.user = r, this.bypassAuthState = i, this.pendingPromise = null, this.eventManager = null, this.isProcessingEvent = !1, this.filter = Array.isArray(t) ? t : [t];
	}
	execute() {
		return new Promise(async (e, t) => {
			this.pendingPromise = {
				resolve: e,
				reject: t
			};
			try {
				if (this.eventManager = await this.resolver._initialize(this.auth), !this.pendingPromise || (await this.onExecution(), !this.pendingPromise)) return;
				this.eventManager.registerConsumer(this);
			} catch (e) {
				this.reject(e);
			}
		});
	}
	async onAuthEvent(e) {
		if (!this.pendingPromise || this.isProcessingEvent) return;
		this.isProcessingEvent = !0, this.unregisterConsumer();
		let { urlResponse: t, sessionId: n, postBody: r, tenantId: i, error: a, type: o } = e;
		if (a) {
			this.reject(a);
			return;
		}
		let s = {
			auth: this.auth,
			requestUri: t,
			sessionId: n,
			tenantId: i || void 0,
			postBody: r || void 0,
			user: this.user,
			bypassAuthState: this.bypassAuthState
		}, c;
		try {
			c = await this.getIdpTask(o)(s);
		} catch (e) {
			this.reject(e);
			return;
		}
		this.resolve(c);
	}
	onError(e) {
		this.isProcessingEvent || this.reject(e);
	}
	getIdpTask(e) {
		switch (e) {
			case "signInViaPopup":
			case "signInViaRedirect": return lu;
			case "linkViaPopup":
			case "linkViaRedirect": return du;
			case "reauthViaPopup":
			case "reauthViaRedirect": return uu;
			default: ri(this.auth, "internal-error");
		}
	}
	resolve(e) {
		if (!this.pendingPromise) return;
		let { resolve: t } = this.pendingPromise;
		this.pendingPromise = null, t(e), this.unregisterAndCleanUp();
	}
	reject(e) {
		if (!this.pendingPromise) return;
		let { reject: t } = this.pendingPromise;
		this.pendingPromise = null, t(e), this.unregisterAndCleanUp();
	}
	unregisterConsumer() {
		this.eventManager &&= (this.eventManager.unregisterConsumer(this), null);
	}
	unregisterAndCleanUp() {
		this.unregisterConsumer(), this.pendingPromise = null, this.cleanUp();
	}
}, pu = new mi(2e3, 1e4), mu = class e extends fu {
	constructor(t, n, r, i, a) {
		super(t, n, i, a), this.provider = r, this.authWindow = null, this.pollId = null, this.pollStopped = !1, e.currentPopupAction && e.currentPopupAction.cancel(), e.currentPopupAction = this;
	}
	async executeNotNull() {
		let e = await this.execute();
		return S(e, this.auth, "internal-error"), e;
	}
	async onExecution() {
		li(this.filter.length === 1, "Popup operations only handle one event");
		let e = al();
		this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], e), this.pollStopped ? (this.authWindow.close(), this.authWindow = null) : (this.authWindow.associatedEvent = e, this.resolver._originValidation(this.auth).catch((e) => {
			this.reject(e);
		}), this.resolver._isIframeWebStorageSupported(this.auth, (e) => {
			e || this.reject(ii(this.auth, "web-storage-unsupported"));
		}), this.pollUserCancellation());
	}
	onAuthEvent(e) {
		return this.stopPolling(), super.onAuthEvent(e);
	}
	get eventId() {
		return this.authWindow?.associatedEvent || null;
	}
	cancel() {
		this.reject(ii(this.auth, "cancelled-popup-request"));
	}
	cleanUp() {
		this.authWindow && this.authWindow.close(), this.stopPolling(), this.authWindow = null, e.currentPopupAction === this && (e.currentPopupAction = null);
	}
	stopPolling() {
		this.pollStopped = !0, this.pollId !== null && (window.clearTimeout(this.pollId), this.pollId = null);
	}
	pollUserCancellation() {
		let e = () => {
			this.pollStopped || (this.pollId = this.authWindow?.window?.closed ? window.setTimeout(() => {
				this.pollId = null, this.pollStopped || this.reject(ii(this.auth, "popup-closed-by-user"));
			}, 2e3) : window.setTimeout(e, pu.get()));
		};
		e();
	}
};
mu.currentPopupAction = null;
var hu = "pendingRedirect", gu = /* @__PURE__ */ new Map(), _u = class extends fu {
	constructor(e, t, n = !1) {
		super(e, [
			"signInViaRedirect",
			"linkViaRedirect",
			"reauthViaRedirect",
			"unknown"
		], t, void 0, n), this.eventId = null;
	}
	async execute() {
		let e = gu.get(this.auth._key());
		if (!e) {
			try {
				let t = await vu(this.resolver, this.auth) ? await super.execute() : null;
				e = () => Promise.resolve(t);
			} catch (t) {
				e = () => Promise.reject(t);
			}
			gu.set(this.auth._key(), e);
		}
		return this.bypassAuthState || gu.set(this.auth._key(), () => Promise.resolve(null)), e();
	}
	async onAuthEvent(e) {
		if (e.type === "signInViaRedirect") return super.onAuthEvent(e);
		if (e.type === "unknown") this.resolve(null);
		else if (e.eventId) {
			let t = await this.auth._redirectUserForId(e.eventId);
			if (t) return this.user = t, super.onAuthEvent(e);
			this.resolve(null);
		}
	}
	async onExecution() {}
	cleanUp() {}
};
async function vu(e, t) {
	let n = to(hu, t.config.apiKey, t.name), r = function(e) {
		return Ta(e._redirectPersistence);
	}(e);
	if (!await r._isAvailable()) return !1;
	let i = await r._get(n) === "true";
	return await r._remove(n), i;
}
function yu(e, t) {
	gu.set(e._key(), t);
}
async function bu(e, t, n = !1) {
	if (Sn(e.app)) return Promise.reject(oi(e));
	let r = So(e), i = await new _u(r, function(e, t) {
		return t ? Ta(t) : (S(e._popupRedirectResolver, e, "argument-error"), e._popupRedirectResolver);
	}(r, t), n).execute();
	return i && !n && (delete i.user._redirectEventId, await r._persistUserIfCurrent(i.user), await r._setRedirectUser(null, t)), i;
}
var xu = 6e5, Su = class {
	constructor(e) {
		this.auth = e, this.cachedEventUids = /* @__PURE__ */ new Set(), this.consumers = /* @__PURE__ */ new Set(), this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now();
	}
	registerConsumer(e) {
		this.consumers.add(e), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, e) && (this.sendToConsumer(this.queuedRedirectEvent, e), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null);
	}
	unregisterConsumer(e) {
		this.consumers.delete(e);
	}
	onEvent(e) {
		if (this.hasEventBeenHandled(e)) return !1;
		let t = !1;
		return this.consumers.forEach((n) => {
			this.isEventForConsumer(e, n) && (t = !0, this.sendToConsumer(e, n), this.saveEventToCache(e));
		}), this.hasHandledPotentialRedirect || !Tu(e) ? t : (this.hasHandledPotentialRedirect = !0, t ||= (this.queuedRedirectEvent = e, !0));
	}
	sendToConsumer(e, t) {
		if (e.error && !wu(e)) {
			let n = e.error.code?.split("auth/")[1] || "internal-error";
			t.onError(ii(this.auth, n));
		} else t.onAuthEvent(e);
	}
	isEventForConsumer(e, t) {
		let n = t.eventId === null || !!e.eventId && e.eventId === t.eventId;
		return t.filter.includes(e.type) && n;
	}
	hasEventBeenHandled(e) {
		return Date.now() - this.lastProcessedEventTime >= xu && this.cachedEventUids.clear(), this.cachedEventUids.has(Cu(e));
	}
	saveEventToCache(e) {
		this.cachedEventUids.add(Cu(e)), this.lastProcessedEventTime = Date.now();
	}
};
function Cu(e) {
	return [
		e.type,
		e.eventId,
		e.sessionId,
		e.tenantId
	].filter((e) => e).join("-");
}
function wu({ type: e, error: t }) {
	return e === "unknown" && t?.code === "auth/no-auth-event";
}
function Tu(e) {
	switch (e.type) {
		case "signInViaRedirect":
		case "linkViaRedirect":
		case "reauthViaRedirect": return !0;
		case "unknown": return wu(e);
		default: return !1;
	}
}
async function Eu(e, t = {}) {
	return Si(e, "GET", "/v1/projects", t);
}
var ed = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/, td = /^https?/;
async function nd(e) {
	if (e.config.emulator) return;
	let { authorizedDomains: t } = await Eu(e);
	for (let e of t) try {
		if (rd(e)) return;
	} catch {}
	ri(e, "unauthorized-domain");
}
function rd(e) {
	let t = ui(), { protocol: n, hostname: r } = new URL(t);
	if (e.startsWith("chrome-extension://")) {
		let i = new URL(e);
		return i.hostname === "" && r === "" ? n === "chrome-extension:" && e.replace("chrome-extension://", "") === t.replace("chrome-extension://", "") : n === "chrome-extension:" && i.hostname === r;
	}
	if (!td.test(n)) return !1;
	if (ed.test(e)) return r === e;
	let i = e.replace(/\./g, "\\.");
	return RegExp("^(.+\\." + i + "|" + i + ")$", "i").test(r);
}
var id = new mi(3e4, 6e4);
function ad() {
	let e = sl().___jsl;
	if (e?.H) {
		for (let t of Object.keys(e.H)) if (e.H[t].r = e.H[t].r || [], e.H[t].L = e.H[t].L || [], e.H[t].r = [...e.H[t].L], e.CP) for (let t = 0; t < e.CP.length; t++) e.CP[t] = null;
	}
}
function od(e) {
	return new Promise((t, n) => {
		function r() {
			ad(), gapi.load("gapi.iframes", {
				callback: () => {
					t(gapi.iframes.getContext());
				},
				ontimeout: () => {
					ad(), n(ii(e, "network-request-failed"));
				},
				timeout: id.get()
			});
		}
		if (sl().gapi?.iframes?.Iframe) t(gapi.iframes.getContext());
		else if (sl().gapi?.load) r();
		else {
			let t = es("iframefcb");
			return sl()[t] = () => {
				gapi.load ? r() : n(ii(e, "network-request-failed"));
			}, To(`${wo.gapiScript}?onload=${t}`).catch((e) => n(e));
		}
	}).catch((e) => {
		throw sd = null, e;
	});
}
var sd = null, cd = new mi(5e3, 15e3), ld = "__/auth/iframe", ud = "emulator/auth/iframe", dd = {
	style: {
		position: "absolute",
		top: "-100px",
		width: "1px",
		height: "1px"
	},
	"aria-hidden": "true",
	tabindex: "-1"
}, fd = /* @__PURE__ */ new Map([
	["identitytoolkit.googleapis.com", "p"],
	["staging-identitytoolkit.sandbox.googleapis.com", "s"],
	["test-identitytoolkit.sandbox.googleapis.com", "t"]
]);
function pd(e) {
	let t = e.config;
	S(t.authDomain, e, "auth-domain-config-required");
	let n = t.emulator ? hi(t, ud) : `https://${e.config.authDomain}/${ld}`, r = {
		apiKey: t.apiKey,
		appName: e.name,
		v: Tn
	}, i = fd.get(e.config.apiHost);
	i && (r.eid = i);
	let a = e._getFrameworks();
	return a.length && (r.fw = a.join(",")), `${n}?${be(r).slice(1)}`;
}
async function md(e) {
	let t = await function(e) {
		return sd ||= od(e);
	}(e), n = sl().gapi;
	return S(n, e, "internal-error"), t.open({
		where: document.body,
		url: pd(e),
		messageHandlersFilter: n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,
		attributes: dd,
		dontclear: !0
	}, (t) => new Promise(async (n, r) => {
		await t.restyle({ setHideOnLeave: !1 });
		let i = ii(e, "network-request-failed"), a = sl().setTimeout(() => {
			r(i);
		}, cd.get());
		function o() {
			sl().clearTimeout(a), n(t);
		}
		t.ping(o).then(o, () => {
			r(i);
		});
	}));
}
var hd = {
	location: "yes",
	resizable: "yes",
	statusbar: "yes",
	toolbar: "no"
}, gd = 500, _d = 600, vd = "_blank", yd = "http://localhost", bd = class {
	constructor(e) {
		this.window = e, this.associatedEvent = null;
	}
	close() {
		if (this.window) try {
			this.window.close();
		} catch {}
	}
};
function xd(e, t, n, r = gd, i = _d) {
	let a = Math.max((window.screen.availHeight - i) / 2, 0).toString(), o = Math.max((window.screen.availWidth - r) / 2, 0).toString(), s = "", c = {
		...hd,
		width: r.toString(),
		height: i.toString(),
		top: a,
		left: o
	}, l = v().toLowerCase();
	n && (s = oo(l) ? vd : n), io(l) && (t ||= yd, c.scrollbars = "yes");
	let u = Object.entries(c).reduce((e, [t, n]) => `${e}${t}=${n},`, "");
	if (po(l) && s !== "_self") return Sd(t || "", s), new bd(null);
	let d = window.open(t || "", s, u);
	S(d, e, "popup-blocked");
	try {
		d.focus();
	} catch {}
	return new bd(d);
}
function Sd(e, t) {
	let n = document.createElement("a");
	n.href = e, n.target = t;
	let r = document.createEvent("MouseEvent");
	r.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), n.dispatchEvent(r);
}
var Cd = "__/auth/handler", wd = "emulator/auth/handler", Td = "fac";
async function Ed(e, t, n, r, i, a) {
	S(e.config.authDomain, e, "auth-domain-config-required"), S(e.config.apiKey, e, "invalid-api-key");
	let o = {
		apiKey: e.config.apiKey,
		appName: e.name,
		authType: n,
		redirectUrl: r,
		v: Tn,
		eventId: i
	};
	if (t instanceof rc) {
		t.setDefaultLanguage(e.languageCode), o.providerId = t.providerId || "", _e(t.getCustomParameters()) || (o.customParameters = JSON.stringify(t.getCustomParameters()));
		for (let [e, t] of Object.entries(a || {})) o[e] = t;
	}
	if (t instanceof ic) {
		let e = t.getScopes().filter((e) => e !== "");
		e.length > 0 && (o.scopes = e.join(","));
	}
	e.tenantId && (o.tid = e.tenantId);
	let s = o;
	for (let e of Object.keys(s)) s[e] === void 0 && delete s[e];
	let c = await e._getAppCheckToken(), l = c ? `#${Td}=${encodeURIComponent(c)}` : "";
	return `${ef(e)}?${be(s).slice(1)}${l}`;
}
function ef({ config: e }) {
	return e.emulator ? hi(e, wd) : `https://${e.authDomain}/${Cd}`;
}
var tf = "webStorageSupport", nf = class {
	constructor() {
		this.eventManagers = {}, this.iframes = {}, this.originValidationPromises = {}, this._redirectPersistence = nl, this._completeRedirectFn = bu, this._overrideRedirectResult = yu;
	}
	async _openPopup(e, t, n, r) {
		return li(this.eventManagers[e._key()]?.manager, "_initialize() not called before _openPopup()"), xd(e, await Ed(e, t, n, ui(), r), al());
	}
	async _openRedirect(e, t, n, r) {
		return await this._originValidation(e), cl(await Ed(e, t, n, ui(), r)), new Promise(() => {});
	}
	_initialize(e) {
		let t = e._key();
		if (this.eventManagers[t]) {
			let { manager: e, promise: n } = this.eventManagers[t];
			return e ? Promise.resolve(e) : (li(n, "If manager is not set, promise should be"), n);
		}
		let n = this.initAndGetManager(e);
		return this.eventManagers[t] = { promise: n }, n.catch(() => {
			delete this.eventManagers[t];
		}), n;
	}
	async initAndGetManager(e) {
		let t = await md(e), n = new Su(e);
		return t.register("authEvent", (t) => (S(t?.authEvent, e, "invalid-auth-event"), { status: n.onEvent(t.authEvent) ? "ACK" : "ERROR" }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER), this.eventManagers[e._key()] = { manager: n }, this.iframes[e._key()] = t, n;
	}
	_isIframeWebStorageSupported(e, t) {
		this.iframes[e._key()].send(tf, { type: tf }, (n) => {
			let r = n?.[0]?.[tf];
			r !== void 0 && t(!!r), ri(e, "internal-error");
		}, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER);
	}
	_originValidation(e) {
		let t = e._key();
		return this.originValidationPromises[t] || (this.originValidationPromises[t] = nd(e)), this.originValidationPromises[t];
	}
	get _shouldInitProactively() {
		return ho() || ao() || fo();
	}
}, rf = "@firebase/auth", af = "1.13.13", of = class {
	constructor(e) {
		this.auth = e, this.internalListeners = /* @__PURE__ */ new Map();
	}
	getUid() {
		return this.assertAuthConfigured(), this.auth.currentUser?.uid || null;
	}
	async getToken(e) {
		return this.assertAuthConfigured(), await this.auth._initializationPromise, this.auth.currentUser ? { accessToken: await this.auth.currentUser.getIdToken(e) } : null;
	}
	addAuthTokenListener(e) {
		if (this.assertAuthConfigured(), this.internalListeners.has(e)) return;
		let t = this.auth.onIdTokenChanged((t) => {
			e(t?.stsTokenManager.accessToken || null);
		});
		this.internalListeners.set(e, t), this.updateProactiveRefresh();
	}
	removeAuthTokenListener(e) {
		this.assertAuthConfigured();
		let t = this.internalListeners.get(e);
		t && (this.internalListeners.delete(e), t(), this.updateProactiveRefresh());
	}
	assertAuthConfigured() {
		S(this.auth._initializationPromise, "dependent-sdk-initialized-before-auth");
	}
	updateProactiveRefresh() {
		this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh();
	}
};
function sf(e) {
	switch (e) {
		case "Node": return "node";
		case "ReactNative": return "rn";
		case "Worker": return "webworker";
		case "Cordova": return "cordova";
		case "WebExtension": return "web-extension";
	}
}
var cf = ie("authIdTokenMaxAge") || 300, lf = null, uf = (e) => async (t) => {
	let n = t && await t.getIdTokenResult(), r = n && ((/* @__PURE__ */ new Date()).getTime() - Date.parse(n.issuedAtTime)) / 1e3;
	if (r && r > cf) return;
	let i = n?.token;
	lf !== i && (lf = i, await fetch(e, {
		method: i ? "POST" : "DELETE",
		headers: i ? { Authorization: `Bearer ${i}` } : {}
	}));
};
// node_modules/firebase/app/dist/esm/index.esm.js
(function(e) {
	wo = e;
})({
	loadJS: function(e) {
		return new Promise((t, n) => {
			let r = document.createElement("script");
			try {
				Cr(r, e);
			} catch (e) {
				n(e);
				return;
			}
			r.onload = t, r.onerror = (e) => {
				let t = ii("internal-error");
				t.customData = e, n(t);
			}, r.type = "text/javascript", r.charset = "UTF-8", (document.getElementsByTagName("head")?.[0] ?? document).appendChild(r);
		});
	},
	gapiScript: "https://apis.google.com/js/api.js",
	recaptchaV2Script: "https://www.google.com/recaptcha/api.js",
	recaptchaEnterpriseScript: "https://www.google.com/recaptcha/enterprise.js?render="
}), function(e) {
	bn(new rt("auth", (t, { options: n }) => {
		let r = t.getProvider("app").getImmediate(), i = t.getProvider("heartbeat"), a = t.getProvider("app-check-internal"), { apiKey: o, authDomain: s } = r.options;
		S(o && !o.includes(":"), "invalid-api-key", { appName: r.name });
		let c = new xo(r, i, a, {
			apiKey: o,
			authDomain: s,
			clientPlatform: e,
			apiHost: "identitytoolkit.googleapis.com",
			tokenApiHost: "securetoken.googleapis.com",
			apiScheme: "https",
			sdkClientVersion: go(e)
		});
		return function(e, t) {
			let n = t?.persistence || [], r = (Array.isArray(n) ? n : [n]).map(Ta);
			t?.errorMap && e._updateErrorMap(t.errorMap), e._initializeWithPersistence(r, t?.popupRedirectResolver);
		}(c, n), c;
	}, "PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e, t, n) => {
		e.getProvider("auth-internal").initialize();
	})), bn(new rt("auth-internal", (e) => ((e) => new of(e))(So(e.getProvider("auth").getImmediate())), "PRIVATE").setInstantiationMode("EXPLICIT")), tr(rf, af, sf(e)), tr(rf, af, "esm2020");
}("Browser"), tr("firebase", "13.5.1", "app");
// node_modules/@firebase/functions/dist/esm/index.esm.js
var df = "type.googleapis.com/google.protobuf.Int64Value", ff = "type.googleapis.com/google.protobuf.UInt64Value";
function pf(e, t) {
	let n = {};
	for (let r in e) e.hasOwnProperty(r) && (n[r] = t(e[r]));
	return n;
}
function mf(e) {
	if (e == null) return null;
	if (e instanceof Number && (e = e.valueOf()), typeof e == "number" && isFinite(e) || e === !0 || e === !1 || Object.prototype.toString.call(e) === "[object String]") return e;
	if (e instanceof Date) return e.toISOString();
	if (Array.isArray(e)) return e.map((e) => mf(e));
	if (typeof e == "function" || typeof e == "object") return pf(e, (e) => mf(e));
	throw Error("Data cannot be encoded in JSON: " + e);
}
function hf(e) {
	if (e == null) return e;
	if (e["@type"]) switch (e["@type"]) {
		case df:
		case ff: {
			let t = Number(e.value);
			if (isNaN(t)) throw Error("Data cannot be decoded from JSON: " + e);
			return t;
		}
		default: throw Error("Data cannot be decoded from JSON: " + e);
	}
	return Array.isArray(e) ? e.map((e) => hf(e)) : typeof e == "function" || typeof e == "object" ? pf(e, (e) => hf(e)) : e;
}
var gf = "functions", _f = {
	OK: "ok",
	CANCELLED: "cancelled",
	UNKNOWN: "unknown",
	INVALID_ARGUMENT: "invalid-argument",
	DEADLINE_EXCEEDED: "deadline-exceeded",
	NOT_FOUND: "not-found",
	ALREADY_EXISTS: "already-exists",
	PERMISSION_DENIED: "permission-denied",
	UNAUTHENTICATED: "unauthenticated",
	RESOURCE_EXHAUSTED: "resource-exhausted",
	FAILED_PRECONDITION: "failed-precondition",
	ABORTED: "aborted",
	OUT_OF_RANGE: "out-of-range",
	UNIMPLEMENTED: "unimplemented",
	INTERNAL: "internal",
	UNAVAILABLE: "unavailable",
	DATA_LOSS: "data-loss"
}, vf = class e extends me {
	constructor(t, n, r, i, a) {
		super(`${gf}/${t}`, n || "", i == null ? void 0 : { url: i }), this.details = r, this.cause = a, Object.setPrototypeOf(this, e.prototype);
	}
};
function yf(e) {
	if (e >= 200 && e < 300) return "ok";
	switch (e) {
		case 0: return "internal";
		case 400: return "invalid-argument";
		case 401: return "unauthenticated";
		case 403: return "permission-denied";
		case 404: return "not-found";
		case 409: return "aborted";
		case 429: return "resource-exhausted";
		case 499: return "cancelled";
		case 500: return "internal";
		case 501: return "unimplemented";
		case 503: return "unavailable";
		case 504: return "deadline-exceeded";
	}
	return "unknown";
}
function bf(e, t, n, r) {
	let i = yf(e), a = i, o;
	try {
		let s = t && t.error;
		if (s) {
			let t = s.status;
			if (typeof t == "string") {
				if (!_f[t]) return new vf("internal", `Unknown backend error status: ${t} [${e}]`, void 0, n, r);
				i = _f[t], a = `Backend error status: ${t}`;
			}
			let c = s.message;
			typeof c == "string" && (a = c), (o = s.details) !== void 0 && (o = hf(o));
		}
	} catch {}
	return i === "ok" ? null : new vf(i, `${a} [${e}]`, o, n, r);
}
var xf = class {
	constructor(e, t, n, r) {
		this.app = e, this.auth = null, this.messaging = null, this.appCheck = null, this.serverAppAppCheckToken = null, Sn(e) && e.settings.appCheckToken && (this.serverAppAppCheckToken = e.settings.appCheckToken), this.auth = t.getImmediate({ optional: !0 }), this.messaging = n.getImmediate({ optional: !0 }), this.auth || t.get().then((e) => this.auth = e, () => {}), this.messaging || n.get().then((e) => this.messaging = e, () => {}), this.appCheck || r?.get().then((e) => this.appCheck = e, () => {});
	}
	async getAuthToken() {
		if (this.auth) try {
			return (await this.auth.getToken())?.accessToken;
		} catch {}
	}
	async getMessagingToken() {
		if (this.messaging && "Notification" in self && Notification.permission === "granted") try {
			return await this.messaging.getToken();
		} catch {}
	}
	async getAppCheckToken(e) {
		if (this.serverAppAppCheckToken) return this.serverAppAppCheckToken;
		if (this.appCheck) {
			let t = e ? await this.appCheck.getLimitedUseToken() : await this.appCheck.getToken();
			return t.error ? null : t.token;
		}
		return null;
	}
	async getContext(e) {
		return {
			authToken: await this.getAuthToken(),
			messagingToken: await this.getMessagingToken(),
			appCheckToken: await this.getAppCheckToken(e)
		};
	}
}, Sf = "us-central1", Cf = /^data: (.*?)(?:\n|$)/;
function wf(e) {
	let t = null;
	return {
		promise: new Promise((n, r) => {
			t = setTimeout(() => {
				r(new vf("deadline-exceeded", "deadline-exceeded"));
			}, e);
		}),
		cancel: () => {
			t && clearTimeout(t);
		}
	};
}
var Tf = class {
	constructor(e, t, n, r, i = Sf, a = (...e) => fetch(...e)) {
		this.app = e, this.fetchImpl = a, this.emulatorOrigin = null, this.contextProvider = new xf(e, t, n, r), this.cancelAllRequests = new Promise((e) => {
			this.deleteService = () => Promise.resolve(e());
		});
		try {
			let e = new URL(i);
			this.customDomain = e.origin + (e.pathname === "/" ? "" : e.pathname), this.region = Sf;
		} catch {
			this.customDomain = null, this.region = i;
		}
	}
	_delete() {
		return this.deleteService();
	}
	_url(e) {
		let t = this.app.options.projectId;
		return this.emulatorOrigin === null ? this.customDomain === null ? `https://${this.region}-${t}.cloudfunctions.net/${e}` : `${this.customDomain}/${e}` : `${this.emulatorOrigin}/${t}/${this.region}/${e}`;
	}
};
function Ef(e, t, n) {
	let r = (r) => function(e, t, n, r) {
		return ip(e, e._url(t), n, r);
	}(e, t, r, n || {});
	return r.stream = (n, r) => function(e, t, n, r) {
		return ap(e, e._url(t), n, r || {});
	}(e, t, n, r), r;
}
function ep(e) {
	return e.emulatorOrigin && tt(e.emulatorOrigin) ? "include" : void 0;
}
function tp(e, t) {
	return typeof e == "object" && !!e && "name" in e && e.name === "AbortError" || !!t?.aborted;
}
async function np(e, t, n, r, i, a) {
	n["Content-Type"] = "application/json";
	let o;
	try {
		o = await r(e, {
			method: "POST",
			body: JSON.stringify(t),
			headers: n,
			signal: a,
			credentials: ep(i)
		});
	} catch (t) {
		if (tp(t, a)) throw new vf("cancelled", "Request was cancelled.", void 0, e, t);
		return {
			status: 0,
			json: null,
			error: t
		};
	}
	let s = null, c;
	try {
		s = await o.json();
	} catch (t) {
		if (tp(t, a)) throw new vf("cancelled", "Request was cancelled.", void 0, e, t);
		c = t;
	}
	return {
		status: o.status,
		json: s,
		error: c
	};
}
async function rp(e, t) {
	let n = {}, r = await e.contextProvider.getContext(t.limitedUseAppCheckTokens);
	return r.authToken && (n.Authorization = "Bearer " + r.authToken), r.messagingToken && (n["Firebase-Instance-ID-Token"] = r.messagingToken), r.appCheckToken !== null && (n["X-Firebase-AppCheck"] = r.appCheckToken), n;
}
async function ip(e, t, n, r) {
	n = mf(n);
	let i = { data: n }, a = await rp(e, r), o = wf(r.timeout || 7e4), s;
	try {
		s = await Promise.race([
			np(t, i, a, e.fetchImpl, e, r.signal),
			o.promise,
			e.cancelAllRequests
		]);
	} finally {
		o.cancel();
	}
	if (!s) throw new vf("cancelled", "Firebase Functions instance was deleted.");
	let c = bf(s.status, s.json, t, s.error);
	if (c) throw c;
	if (!s.json) throw new vf("internal", "Response is not valid JSON object.", void 0, t, s.error);
	let l = s.json.data;
	if (l === void 0 && (l = s.json.result), l === void 0) throw new vf("internal", "Response is missing data field.", void 0, t);
	return { data: hf(l) };
}
async function ap(e, t, n, r) {
	n = mf(n);
	let i = { data: n }, a = await rp(e, r), o;
	a["Content-Type"] = "application/json", a.Accept = "text/event-stream";
	try {
		o = await e.fetchImpl(t, {
			method: "POST",
			body: JSON.stringify(i),
			headers: a,
			signal: r?.signal,
			credentials: ep(e)
		});
	} catch (e) {
		if (tp(e, r?.signal)) {
			let n = new vf("cancelled", "Request was cancelled.", void 0, t, e);
			return {
				data: Promise.reject(n),
				stream: { [Symbol.asyncIterator]() {
					return { next() {
						return Promise.reject(n);
					} };
				} }
			};
		}
		let n = bf(0, null, t, e);
		return {
			data: Promise.reject(n),
			stream: { [Symbol.asyncIterator]() {
				return { next() {
					return Promise.reject(n);
				} };
			} }
		};
	}
	let s, c, l = () => {
		let e = new vf("cancelled", "Request was cancelled.", void 0, t, r?.signal?.reason);
		c(e);
	}, u = new Promise((e, t) => {
		s = (t) => {
			r?.signal?.removeEventListener("abort", l), e(t);
		}, c = (e) => {
			r?.signal?.removeEventListener("abort", l), t(e);
		};
	});
	r?.signal?.addEventListener("abort", l, { once: !0 });
	let d = op(o.body.getReader(), s, c, r?.signal, t);
	return {
		stream: { [Symbol.asyncIterator]() {
			let e = d.getReader();
			return {
				async next() {
					let { value: t, done: n } = await e.read();
					return {
						value: t,
						done: n
					};
				},
				async return() {
					return await e.cancel(), {
						done: !0,
						value: void 0
					};
				}
			};
		} },
		data: u
	};
}
function op(e, t, n, r, i) {
	let a = (e, r) => {
		let a = e.match(Cf);
		if (!a) return;
		let o = a[1];
		try {
			let e = JSON.parse(o);
			if ("result" in e) {
				t(hf(e.result));
				return;
			}
			if ("message" in e) {
				r.enqueue(hf(e.message));
				return;
			}
			if ("error" in e) {
				let t = bf(0, e, i);
				r.error(t), n(t);
			}
		} catch (e) {
			e instanceof vf && (r.error(e), n(e));
		}
	}, o = new TextDecoder();
	return new ReadableStream({
		start(t) {
			let s = "";
			return c();
			async function c() {
				if (r?.aborted) {
					let e = new vf("cancelled", "Request was cancelled", void 0, i, r.reason);
					return t.error(e), n(e), Promise.resolve();
				}
				try {
					let { value: l, done: u } = await e.read();
					if (u) {
						s.trim() && a(s.trim(), t), t.close();
						return;
					}
					if (r?.aborted) {
						let a = new vf("cancelled", "Request was cancelled", void 0, i, r.reason);
						t.error(a), n(a), await e.cancel();
						return;
					}
					s += o.decode(l, { stream: !0 });
					let d = s.split("\n");
					s = d.pop() || "";
					for (let e of d) e.trim() && a(e.trim(), t);
					return c();
				} catch (e) {
					let r = e instanceof vf ? e : bf(0, null, i, e);
					t.error(r), n(r);
				}
			}
		},
		cancel() {
			return e.cancel();
		}
	});
}
var sp = "@firebase/functions", cp = "0.15.0", lp = "auth-internal", up = "app-check-internal", dp = "messaging-internal";
function fp(e, t, n) {
	(function(e, t, n) {
		let r = tt(t);
		e.emulatorOrigin = `http${r ? "s" : ""}://${t}:${n}`, r && nt(e.emulatorOrigin + "/backends");
	})(et(e), t, n);
}
(function(e) {
	bn(new rt(gf, (e, { instanceIdentifier: t }) => new Tf(e.getProvider("app").getImmediate(), e.getProvider(lp), e.getProvider(dp), e.getProvider(up), t), "PUBLIC").setMultipleInstances(!0)), tr(sp, cp, e), tr(sp, cp, "esm2020");
})();
// node_modules/@firebase/storage/dist/index.esm.js
var pp = "firebasestorage.googleapis.com", mp = "storageBucket", hp = 12e4, gp = 6e5, _p = class e extends me {
	constructor(t, n, r = 0) {
		super(yp(t), `Firebase Storage: ${n} (${yp(t)})`), this.status_ = r, this.customData = { serverResponse: null }, this._baseMessage = this.message, Object.setPrototypeOf(this, e.prototype);
	}
	get status() {
		return this.status_;
	}
	set status(e) {
		this.status_ = e;
	}
	_codeEquals(e) {
		return yp(e) === this.code;
	}
	get serverResponse() {
		return this.customData.serverResponse;
	}
	set serverResponse(e) {
		this.customData.serverResponse = e, this.message = this.customData.serverResponse ? `${this._baseMessage}
${this.customData.serverResponse}` : this._baseMessage;
	}
}, vp;
{
	let e = vp ||= {};
	e.UNKNOWN = "unknown", e.OBJECT_NOT_FOUND = "object-not-found", e.BUCKET_NOT_FOUND = "bucket-not-found", e.PROJECT_NOT_FOUND = "project-not-found", e.QUOTA_EXCEEDED = "quota-exceeded", e.UNAUTHENTICATED = "unauthenticated", e.UNAUTHORIZED = "unauthorized", e.UNAUTHORIZED_APP = "unauthorized-app", e.RETRY_LIMIT_EXCEEDED = "retry-limit-exceeded", e.INVALID_CHECKSUM = "invalid-checksum", e.CANCELED = "canceled", e.INVALID_EVENT_NAME = "invalid-event-name", e.INVALID_URL = "invalid-url", e.INVALID_DEFAULT_BUCKET = "invalid-default-bucket", e.NO_DEFAULT_BUCKET = "no-default-bucket", e.CANNOT_SLICE_BLOB = "cannot-slice-blob", e.SERVER_FILE_WRONG_SIZE = "server-file-wrong-size", e.NO_DOWNLOAD_URL = "no-download-url", e.INVALID_ARGUMENT = "invalid-argument", e.INVALID_ARGUMENT_COUNT = "invalid-argument-count", e.APP_DELETED = "app-deleted", e.INVALID_ROOT_OPERATION = "invalid-root-operation", e.INVALID_FORMAT = "invalid-format", e.INTERNAL_ERROR = "internal-error", e.UNSUPPORTED_ENVIRONMENT = "unsupported-environment";
}
function yp(e) {
	return "storage/" + e;
}
function bp() {
	return new _p(vp.UNKNOWN, "An unknown error occurred, please check the error payload for server response.");
}
function xp() {
	return new _p(vp.RETRY_LIMIT_EXCEEDED, "Max retry time for operation exceeded, please try again.");
}
function Sp() {
	return new _p(vp.CANCELED, "User canceled the upload/download.");
}
function Cp(e) {
	return new _p(vp.INVALID_URL, "Invalid URL '" + e + "'.");
}
function wp(e) {
	return new _p(vp.INVALID_DEFAULT_BUCKET, "Invalid default bucket '" + e + "'.");
}
function Tp(e) {
	return new _p(vp.INVALID_ARGUMENT, e);
}
function Ep() {
	return new _p(vp.APP_DELETED, "The Firebase app was deleted.");
}
function em(e) {
	return new _p(vp.INVALID_ROOT_OPERATION, "The operation '" + e + "' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').");
}
var tm = class e {
	constructor(e, t) {
		this.bucket = e, this.path_ = t;
	}
	get path() {
		return this.path_;
	}
	get isRoot() {
		return this.path.length === 0;
	}
	fullServerUrl() {
		let e = encodeURIComponent;
		return "/b/" + e(this.bucket) + "/o/" + e(this.path);
	}
	bucketOnlyServerUrl() {
		return "/b/" + encodeURIComponent(this.bucket) + "/o";
	}
	static makeFromBucketSpec(t, n) {
		let r;
		try {
			r = e.makeFromUrl(t, n);
		} catch {
			return new e(t, "");
		}
		if (r.path === "") return r;
		throw wp(t);
	}
	static makeFromUrl(t, n) {
		let r = null, i = "([A-Za-z0-9.\\-_]+)", a = RegExp("^gs://" + i + "(/(.*))?$", "i"), o = {
			bucket: 1,
			path: 3
		};
		function s(e) {
			e.path_ = decodeURIComponent(e.path);
		}
		let c = n.replace(/[.]/g, "\\."), l = RegExp(`^https?://${c}/v[A-Za-z0-9_]+/b/${i}/o(/([^?#]*).*)?$`, "i"), u = {
			bucket: 1,
			path: 3
		}, d = RegExp(`^https?://${n === pp ? "(?:storage.googleapis.com|storage.cloud.google.com)" : n}/${i}/([^?#]*)`, "i"), f = [
			{
				regex: a,
				indices: o,
				postModify: function(e) {
					e.path.charAt(e.path.length - 1) === "/" && (e.path_ = e.path_.slice(0, -1));
				}
			},
			{
				regex: l,
				indices: u,
				postModify: s
			},
			{
				regex: d,
				indices: {
					bucket: 1,
					path: 2
				},
				postModify: s
			}
		];
		for (let n = 0; n < f.length; n++) {
			let i = f[n], a = i.regex.exec(t);
			if (a) {
				let t = a[i.indices.bucket], n = a[i.indices.path];
				n ||= "", r = new e(t, n), i.postModify(r);
				break;
			}
		}
		if (r == null) throw Cp(t);
		return r;
	}
}, nm = class {
	constructor(e) {
		this.promise_ = Promise.reject(e);
	}
	getPromise() {
		return this.promise_;
	}
	cancel(e = !1) {}
};
function rm(e, t, n) {
	let r = 1, i = null, a = null, o = !1, s = 0;
	function c() {
		return s === 2;
	}
	let l = !1;
	function u(...e) {
		l || (l = !0, t.apply(null, e));
	}
	function d(t) {
		i = setTimeout(() => {
			i = null, e(p, c());
		}, t);
	}
	function f() {
		a && clearTimeout(a);
	}
	function p(e, ...t) {
		if (l) {
			f();
			return;
		}
		if (e || c() || o) {
			f(), u.call(null, e, ...t);
			return;
		}
		r < 64 && (r *= 2);
		let n;
		s === 1 ? (s = 2, n = 0) : n = (r + Math.random()) * 1e3, d(n);
	}
	let m = !1;
	function h(e) {
		m || (m = !0, f(), l || (i === null ? e || (s = 1) : (e || (s = 2), clearTimeout(i), d(0))));
	}
	return d(0), a = setTimeout(() => {
		o = !0, h(!0);
	}, n), h;
}
function im(e) {
	e(!1);
}
function am(e) {
	return e !== void 0;
}
function om(e, t, n, r) {
	if (r < t) throw Tp(`Invalid value for '${e}'. Expected ${t} or greater.`);
	if (r > n) throw Tp(`Invalid value for '${e}'. Expected ${n} or less.`);
}
function sm(e) {
	let t = encodeURIComponent, n = "?";
	for (let r in e) if (e.hasOwnProperty(r)) {
		let i = t(r) + "=" + t(e[r]);
		n = n + i + "&";
	}
	return n = n.slice(0, -1);
}
var cm;
{
	let e = cm ||= {};
	e[e.NO_ERROR = 0] = "NO_ERROR", e[e.NETWORK_ERROR = 1] = "NETWORK_ERROR", e[e.ABORT = 2] = "ABORT";
}
function lm(e, t) {
	let n = e >= 500 && e < 600, r = [408, 429].indexOf(e) !== -1, i = t.indexOf(e) !== -1;
	return n || r || i;
}
var um = class {
	constructor(e, t, n, r, i, a, o, s, c, l, u, d = !0, f = !1) {
		this.url_ = e, this.method_ = t, this.headers_ = n, this.body_ = r, this.successCodes_ = i, this.additionalRetryCodes_ = a, this.callback_ = o, this.errorCallback_ = s, this.timeout_ = c, this.progressCallback_ = l, this.connectionFactory_ = u, this.retry = d, this.isUsingEmulator = f, this.pendingConnection_ = null, this.backoffId_ = null, this.canceled_ = !1, this.appDelete_ = !1, this.promise_ = new Promise((e, t) => {
			this.resolve_ = e, this.reject_ = t, this.start_();
		});
	}
	start_() {
		let e = (e, t) => {
			if (t) {
				e(!1, new dm(!1, null, !0));
				return;
			}
			let n = this.connectionFactory_();
			this.pendingConnection_ = n;
			let r = (e) => {
				let t = e.loaded, n = e.lengthComputable ? e.total : -1;
				this.progressCallback_ !== null && this.progressCallback_(t, n);
			};
			this.progressCallback_ !== null && n.addUploadProgressListener(r), n.send(this.url_, this.method_, this.isUsingEmulator, this.body_, this.headers_).then(() => {
				this.progressCallback_ !== null && n.removeUploadProgressListener(r), this.pendingConnection_ = null;
				let t = n.getErrorCode() === cm.NO_ERROR, i = n.getStatus();
				!t || lm(i, this.additionalRetryCodes_) && this.retry ? e(!1, new dm(!1, null, n.getErrorCode() === cm.ABORT)) : e(!0, new dm(this.successCodes_.indexOf(i) !== -1, n));
			});
		}, t = (e, t) => {
			let n = this.resolve_, r = this.reject_, i = t.connection;
			if (t.wasSuccessCode) try {
				let e = this.callback_(i, i.getResponse());
				am(e) ? n(e) : n();
			} catch (e) {
				r(e);
			}
			else if (i !== null) {
				let e = bp();
				e.serverResponse = i.getErrorText(), this.errorCallback_ ? r(this.errorCallback_(i, e)) : r(e);
			} else t.canceled ? r(this.appDelete_ ? Ep() : Sp()) : r(xp());
		};
		this.canceled_ ? t(!1, new dm(!1, null, !0)) : this.backoffId_ = rm(e, t, this.timeout_);
	}
	getPromise() {
		return this.promise_;
	}
	cancel(e) {
		this.canceled_ = !0, this.appDelete_ = e || !1, this.backoffId_ !== null && im(this.backoffId_), this.pendingConnection_ !== null && this.pendingConnection_.abort();
	}
}, dm = class {
	constructor(e, t, n) {
		this.wasSuccessCode = e, this.connection = t, this.canceled = !!n;
	}
};
function fm(e, t, n, r, i, a, o = !0, s = !1) {
	let c = sm(e.urlParams), l = e.url + c, u = Object.assign({}, e.headers);
	return function(e, t) {
		t && (e["X-Firebase-GMPID"] = t);
	}(u, t), function(e, t) {
		t !== null && t.length > 0 && (e.Authorization = "Firebase " + t);
	}(u, n), function(e, t) {
		e["X-Firebase-Storage-Version"] = "webjs/" + (t ?? "AppManager");
	}(u, a), function(e, t) {
		t !== null && (e["X-Firebase-AppCheck"] = t);
	}(u, r), new um(l, e.method, u, e.body, e.successCodes, e.additionalRetryCodes, e.handler, e.errorHandler, e.timeout, e.progressCallback, i, o, s);
}
function pm(e) {
	if (e.length === 0) return null;
	let t = e.lastIndexOf("/");
	return t === -1 ? "" : e.slice(0, t);
}
function mm(e) {
	let t = e.lastIndexOf("/", e.length - 2);
	return t === -1 ? e : e.slice(t + 1);
}
var hm = class e {
	constructor(e, t) {
		this._service = e, this._location = t instanceof tm ? t : tm.makeFromUrl(t, e.host);
	}
	toString() {
		return "gs://" + this._location.bucket + "/" + this._location.path;
	}
	_newRef(t, n) {
		return new e(t, n);
	}
	get root() {
		let e = new tm(this._location.bucket, "");
		return this._newRef(this._service, e);
	}
	get bucket() {
		return this._location.bucket;
	}
	get fullPath() {
		return this._location.path;
	}
	get name() {
		return mm(this._location.path);
	}
	get storage() {
		return this._service;
	}
	get parent() {
		let t = pm(this._location.path);
		if (t === null) return null;
		let n = new tm(this._location.bucket, t);
		return new e(this._service, n);
	}
	_throwIfRoot(e) {
		if (this._location.path === "") throw em(e);
	}
};
function gm(e, t) {
	let n = t?.[mp];
	return n == null ? null : tm.makeFromBucketSpec(n, e);
}
function _m(e, t, n, r = {}) {
	e.host = `${t}:${n}`;
	let i = tt(t);
	i && nt(`https://${e.host}/b`).catch(() => {}), e._isUsingEmulator = !0, e._protocol = i ? "https" : "http";
	let { mockUserToken: a } = r;
	a && (e._overrideAuthToken = typeof a == "string" ? a : oe(a, e.app.options.projectId));
}
var vm = class {
	constructor(e, t, n, r, i, a = !1) {
		this.app = e, this._authProvider = t, this._appCheckProvider = n, this._url = r, this._firebaseVersion = i, this._isUsingEmulator = a, this._bucket = null, this._host = pp, this._protocol = "https", this._appId = null, this._deleted = !1, this._maxOperationRetryTime = hp, this._maxUploadRetryTime = gp, this._requests = /* @__PURE__ */ new Set(), this._bucket = r == null ? gm(this._host, this.app.options) : tm.makeFromBucketSpec(r, this._host);
	}
	get host() {
		return this._host;
	}
	set host(e) {
		this._host = e, this._bucket = this._url == null ? gm(e, this.app.options) : tm.makeFromBucketSpec(this._url, e);
	}
	get maxUploadRetryTime() {
		return this._maxUploadRetryTime;
	}
	set maxUploadRetryTime(e) {
		om("time", 0, 1e400, e), this._maxUploadRetryTime = e;
	}
	get maxOperationRetryTime() {
		return this._maxOperationRetryTime;
	}
	set maxOperationRetryTime(e) {
		om("time", 0, 1e400, e), this._maxOperationRetryTime = e;
	}
	async _getAuthToken() {
		if (this._overrideAuthToken) return this._overrideAuthToken;
		let e = this._authProvider.getImmediate({ optional: !0 });
		if (e) {
			let t = await e.getToken();
			if (t !== null) return t.accessToken;
		}
		return null;
	}
	async _getAppCheckToken() {
		if (Sn(this.app) && this.app.settings.appCheckToken) return this.app.settings.appCheckToken;
		let e = this._appCheckProvider.getImmediate({ optional: !0 });
		return e ? (await e.getToken()).token : null;
	}
	_delete() {
		return this._deleted || (this._deleted = !0, this._requests.forEach((e) => e.cancel()), this._requests.clear()), Promise.resolve();
	}
	_makeStorageReference(e) {
		return new hm(this, e);
	}
	_makeRequest(e, t, n, r, i = !0) {
		if (this._deleted) return new nm(Ep());
		{
			let a = fm(e, this._appId, n, r, t, this._firebaseVersion, i, this._isUsingEmulator);
			return this._requests.add(a), a.getPromise().then(() => this._requests.delete(a), () => this._requests.delete(a)), a;
		}
	}
	async makeRequestWithTokens(e, t) {
		let [n, r] = await Promise.all([this._getAuthToken(), this._getAppCheckToken()]);
		return this._makeRequest(e, t, n, r).getPromise();
	}
}, ym = "@firebase/storage", bm = "0.14.7", xm = "storage";
function Sm(e, t, n, r = {}) {
	_m(e, t, n, r);
}
bn(new rt(xm, function(e, { instanceIdentifier: t }) {
	return new vm(e.getProvider("app").getImmediate(), e.getProvider("auth-internal"), e.getProvider("app-check-internal"), t, Tn);
}, "PUBLIC").setMultipleInstances(!0)), tr(ym, bm, ""), tr(ym, bm, "esm2020");
// node_modules/@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js
var Cm = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, wm = {}, Tm;
(function() {
	var e;
	function t() {
		this.blockSize = -1, this.blockSize = 64, this.g = [
			,
			,
			,
			,
		], this.C = Array(this.blockSize), this.o = this.h = 0, this.u();
	}
	(function(e, t) {
		function n() {}
		n.prototype = t.prototype, e.F = t.prototype, e.prototype = new n(), e.prototype.constructor = e, e.D = function(e, n, r) {
			for (var i = Array(arguments.length - 2), a = 2; a < arguments.length; a++) i[a - 2] = arguments[a];
			return t.prototype[n].apply(e, i);
		};
	})(t, function() {
		this.blockSize = -1;
	}), t.prototype.u = function() {
		this.g[0] = 0x67452301, this.g[1] = 0xefcdab89, this.g[2] = 0x98badcfe, this.g[3] = 271733878, this.o = this.h = 0;
	};
	function n(e, t, n) {
		n ||= 0;
		let r = Array(16);
		if (typeof t == "string") for (var i = 0; i < 16; ++i) r[i] = t.charCodeAt(n++) | t.charCodeAt(n++) << 8 | t.charCodeAt(n++) << 16 | t.charCodeAt(n++) << 24;
		else for (i = 0; i < 16; ++i) r[i] = t[n++] | t[n++] << 8 | t[n++] << 16 | t[n++] << 24;
		t = e.g[0], n = e.g[1], i = e.g[2];
		let a = e.g[3], o;
		o = t + (a ^ n & (i ^ a)) + r[0] + 0xd76aa478 | 0, t = n + (o << 7 | o >>> 25), o = a + (i ^ t & (n ^ i)) + r[1] + 0xe8c7b756 | 0, a = t + (o << 12 | o >>> 20), o = i + (n ^ a & (t ^ n)) + r[2] + 606105819 | 0, i = a + (o << 17 | o >>> 15), o = n + (t ^ i & (a ^ t)) + r[3] + 0xc1bdceee | 0, n = i + (o << 22 | o >>> 10), o = t + (a ^ n & (i ^ a)) + r[4] + 0xf57c0faf | 0, t = n + (o << 7 | o >>> 25), o = a + (i ^ t & (n ^ i)) + r[5] + 0x4787c62a | 0, a = t + (o << 12 | o >>> 20), o = i + (n ^ a & (t ^ n)) + r[6] + 0xa8304613 | 0, i = a + (o << 17 | o >>> 15), o = n + (t ^ i & (a ^ t)) + r[7] + 0xfd469501 | 0, n = i + (o << 22 | o >>> 10), o = t + (a ^ n & (i ^ a)) + r[8] + 0x698098d8 | 0, t = n + (o << 7 | o >>> 25), o = a + (i ^ t & (n ^ i)) + r[9] + 0x8b44f7af | 0, a = t + (o << 12 | o >>> 20), o = i + (n ^ a & (t ^ n)) + r[10] + 0xffff5bb1 | 0, i = a + (o << 17 | o >>> 15), o = n + (t ^ i & (a ^ t)) + r[11] + 0x895cd7be | 0, n = i + (o << 22 | o >>> 10), o = t + (a ^ n & (i ^ a)) + r[12] + 0x6b901122 | 0, t = n + (o << 7 | o >>> 25), o = a + (i ^ t & (n ^ i)) + r[13] + 0xfd987193 | 0, a = t + (o << 12 | o >>> 20), o = i + (n ^ a & (t ^ n)) + r[14] + 0xa679438e | 0, i = a + (o << 17 | o >>> 15), o = n + (t ^ i & (a ^ t)) + r[15] + 0x49b40821 | 0, n = i + (o << 22 | o >>> 10), o = t + (i ^ a & (n ^ i)) + r[1] + 0xf61e2562 | 0, t = n + (o << 5 | o >>> 27), o = a + (n ^ i & (t ^ n)) + r[6] + 0xc040b340 | 0, a = t + (o << 9 | o >>> 23), o = i + (t ^ n & (a ^ t)) + r[11] + 643717713 | 0, i = a + (o << 14 | o >>> 18), o = n + (a ^ t & (i ^ a)) + r[0] + 0xe9b6c7aa | 0, n = i + (o << 20 | o >>> 12), o = t + (i ^ a & (n ^ i)) + r[5] + 0xd62f105d | 0, t = n + (o << 5 | o >>> 27), o = a + (n ^ i & (t ^ n)) + r[10] + 38016083 | 0, a = t + (o << 9 | o >>> 23), o = i + (t ^ n & (a ^ t)) + r[15] + 0xd8a1e681 | 0, i = a + (o << 14 | o >>> 18), o = n + (a ^ t & (i ^ a)) + r[4] + 0xe7d3fbc8 | 0, n = i + (o << 20 | o >>> 12), o = t + (i ^ a & (n ^ i)) + r[9] + 568446438 | 0, t = n + (o << 5 | o >>> 27), o = a + (n ^ i & (t ^ n)) + r[14] + 0xc33707d6 | 0, a = t + (o << 9 | o >>> 23), o = i + (t ^ n & (a ^ t)) + r[3] + 0xf4d50d87 | 0, i = a + (o << 14 | o >>> 18), o = n + (a ^ t & (i ^ a)) + r[8] + 0x455a14ed | 0, n = i + (o << 20 | o >>> 12), o = t + (i ^ a & (n ^ i)) + r[13] + 0xa9e3e905 | 0, t = n + (o << 5 | o >>> 27), o = a + (n ^ i & (t ^ n)) + r[2] + 0xfcefa3f8 | 0, a = t + (o << 9 | o >>> 23), o = i + (t ^ n & (a ^ t)) + r[7] + 0x676f02d9 | 0, i = a + (o << 14 | o >>> 18), o = n + (a ^ t & (i ^ a)) + r[12] + 0x8d2a4c8a | 0, n = i + (o << 20 | o >>> 12), o = t + (n ^ i ^ a) + r[5] + 0xfffa3942 | 0, t = n + (o << 4 | o >>> 28), o = a + (t ^ n ^ i) + r[8] + 0x8771f681 | 0, a = t + (o << 11 | o >>> 21), o = i + (a ^ t ^ n) + r[11] + 0x6d9d6122 | 0, i = a + (o << 16 | o >>> 16), o = n + (i ^ a ^ t) + r[14] + 0xfde5380c | 0, n = i + (o << 23 | o >>> 9), o = t + (n ^ i ^ a) + r[1] + 0xa4beea44 | 0, t = n + (o << 4 | o >>> 28), o = a + (t ^ n ^ i) + r[4] + 0x4bdecfa9 | 0, a = t + (o << 11 | o >>> 21), o = i + (a ^ t ^ n) + r[7] + 0xf6bb4b60 | 0, i = a + (o << 16 | o >>> 16), o = n + (i ^ a ^ t) + r[10] + 0xbebfbc70 | 0, n = i + (o << 23 | o >>> 9), o = t + (n ^ i ^ a) + r[13] + 681279174 | 0, t = n + (o << 4 | o >>> 28), o = a + (t ^ n ^ i) + r[0] + 0xeaa127fa | 0, a = t + (o << 11 | o >>> 21), o = i + (a ^ t ^ n) + r[3] + 0xd4ef3085 | 0, i = a + (o << 16 | o >>> 16), o = n + (i ^ a ^ t) + r[6] + 76029189 | 0, n = i + (o << 23 | o >>> 9), o = t + (n ^ i ^ a) + r[9] + 0xd9d4d039 | 0, t = n + (o << 4 | o >>> 28), o = a + (t ^ n ^ i) + r[12] + 0xe6db99e5 | 0, a = t + (o << 11 | o >>> 21), o = i + (a ^ t ^ n) + r[15] + 530742520 | 0, i = a + (o << 16 | o >>> 16), o = n + (i ^ a ^ t) + r[2] + 0xc4ac5665 | 0, n = i + (o << 23 | o >>> 9), o = t + (i ^ (n | ~a)) + r[0] + 0xf4292244 | 0, t = n + (o << 6 | o >>> 26), o = a + (n ^ (t | ~i)) + r[7] + 0x432aff97 | 0, a = t + (o << 10 | o >>> 22), o = i + (t ^ (a | ~n)) + r[14] + 0xab9423a7 | 0, i = a + (o << 15 | o >>> 17), o = n + (a ^ (i | ~t)) + r[5] + 0xfc93a039 | 0, n = i + (o << 21 | o >>> 11), o = t + (i ^ (n | ~a)) + r[12] + 0x655b59c3 | 0, t = n + (o << 6 | o >>> 26), o = a + (n ^ (t | ~i)) + r[3] + 0x8f0ccc92 | 0, a = t + (o << 10 | o >>> 22), o = i + (t ^ (a | ~n)) + r[10] + 0xffeff47d | 0, i = a + (o << 15 | o >>> 17), o = n + (a ^ (i | ~t)) + r[1] + 0x85845dd1 | 0, n = i + (o << 21 | o >>> 11), o = t + (i ^ (n | ~a)) + r[8] + 0x6fa87e4f | 0, t = n + (o << 6 | o >>> 26), o = a + (n ^ (t | ~i)) + r[15] + 0xfe2ce6e0 | 0, a = t + (o << 10 | o >>> 22), o = i + (t ^ (a | ~n)) + r[6] + 0xa3014314 | 0, i = a + (o << 15 | o >>> 17), o = n + (a ^ (i | ~t)) + r[13] + 0x4e0811a1 | 0, n = i + (o << 21 | o >>> 11), o = t + (i ^ (n | ~a)) + r[4] + 0xf7537e82 | 0, t = n + (o << 6 | o >>> 26), o = a + (n ^ (t | ~i)) + r[11] + 0xbd3af235 | 0, a = t + (o << 10 | o >>> 22), o = i + (t ^ (a | ~n)) + r[2] + 718787259 | 0, i = a + (o << 15 | o >>> 17), o = n + (a ^ (i | ~t)) + r[9] + 0xeb86d391 | 0, e.g[0] = e.g[0] + t | 0, e.g[1] = e.g[1] + (i + (o << 21 | o >>> 11)) | 0, e.g[2] = e.g[2] + i | 0, e.g[3] = e.g[3] + a | 0;
	}
	t.prototype.v = function(e, t) {
		t === void 0 && (t = e.length);
		let r = t - this.blockSize, i = this.C, a = this.h, o = 0;
		for (; o < t;) {
			if (a == 0) for (; o <= r;) n(this, e, o), o += this.blockSize;
			if (typeof e == "string") {
				for (; o < t;) if (i[a++] = e.charCodeAt(o++), a == this.blockSize) {
					n(this, i), a = 0;
					break;
				}
			} else for (; o < t;) if (i[a++] = e[o++], a == this.blockSize) {
				n(this, i), a = 0;
				break;
			}
		}
		this.h = a, this.o += t;
	}, t.prototype.A = function() {
		var e = Array((this.h < 56 ? this.blockSize : this.blockSize * 2) - this.h);
		e[0] = 128;
		for (var t = 1; t < e.length - 8; ++t) e[t] = 0;
		t = this.o * 8;
		for (var n = e.length - 8; n < e.length; ++n) e[n] = t & 255, t /= 256;
		for (this.v(e), e = Array(16), n = t = 0; n < 4; ++n) for (let r = 0; r < 32; r += 8) e[t++] = this.g[n] >>> r & 255;
		return e;
	};
	function r(e, t) {
		this.h = t;
		let n = [], r = !0;
		for (let i = e.length - 1; i >= 0; i--) {
			let a = e[i] | 0;
			r && a == t || (n[i] = a, r = !1);
		}
		this.g = n;
	}
	var i = {};
	function a(e) {
		return -128 <= e && e < 128 ? function(e, t) {
			var n = i;
			return Object.prototype.hasOwnProperty.call(n, e) ? n[e] : n[e] = t(e);
		}(e, function(e) {
			return new r([e | 0], e < 0 ? -1 : 0);
		}) : new r([e | 0], e < 0 ? -1 : 0);
	}
	function o(e) {
		if (isNaN(e) || !isFinite(e)) return c;
		if (e < 0) return p(o(-e));
		let t = [], n = 1;
		for (let r = 0; e >= n; r++) t[r] = e / n | 0, n *= 4294967296;
		return new r(t, 0);
	}
	function s(e, t) {
		if (e.length == 0) throw Error("number format error: empty string");
		if ((t ||= 10) < 2 || 36 < t) throw Error("radix out of range: " + t);
		if (e.charAt(0) == "-") return p(s(e.substring(1), t));
		if (e.indexOf("-") >= 0) throw Error("number format error: interior \"-\" character");
		let n = o(t ** 8), r = c;
		for (let a = 0; a < e.length; a += 8) {
			var i = Math.min(8, e.length - a);
			let s = parseInt(e.substring(a, a + i), t);
			i < 8 ? (i = o(t ** +i), r = r.j(i).add(o(s))) : (r = r.j(n), r = r.add(o(s)));
		}
		return r;
	}
	var c = a(0), l = a(1), u = a(16777216);
	e = r.prototype, e.m = function() {
		if (f(this)) return -p(this).m();
		let e = 0, t = 1;
		for (let n = 0; n < this.g.length; n++) {
			let r = this.i(n);
			e += (r >= 0 ? r : 4294967296 + r) * t, t *= 4294967296;
		}
		return e;
	}, e.toString = function(e) {
		if ((e ||= 10) < 2 || 36 < e) throw Error("radix out of range: " + e);
		if (d(this)) return "0";
		if (f(this)) return "-" + p(this).toString(e);
		let t = o(e ** 6);
		var n = this;
		let r = "";
		for (;;) {
			let i = _(n, t).g;
			n = m(n, i.j(t));
			let a = ((n.g.length > 0 ? n.g[0] : n.h) >>> 0).toString(e);
			if (n = i, d(n)) return a + r;
			for (; a.length < 6;) a = "0" + a;
			r = a + r;
		}
	}, e.i = function(e) {
		return e < 0 ? 0 : e < this.g.length ? this.g[e] : this.h;
	};
	function d(e) {
		if (e.h != 0) return !1;
		for (let t = 0; t < e.g.length; t++) if (e.g[t] != 0) return !1;
		return !0;
	}
	function f(e) {
		return e.h == -1;
	}
	e.l = function(e) {
		return e = m(this, e), f(e) ? -1 : +!d(e);
	};
	function p(e) {
		let t = e.g.length, n = [];
		for (let r = 0; r < t; r++) n[r] = ~e.g[r];
		return new r(n, ~e.h).add(l);
	}
	e.abs = function() {
		return f(this) ? p(this) : this;
	}, e.add = function(e) {
		let t = Math.max(this.g.length, e.g.length), n = [], i = 0;
		for (let r = 0; r <= t; r++) {
			let t = i + (this.i(r) & 65535) + (e.i(r) & 65535), a = (t >>> 16) + (this.i(r) >>> 16) + (e.i(r) >>> 16);
			i = a >>> 16, t &= 65535, a &= 65535, n[r] = a << 16 | t;
		}
		return new r(n, n[n.length - 1] & -0x80000000 ? -1 : 0);
	};
	function m(e, t) {
		return e.add(p(t));
	}
	e.j = function(e) {
		if (d(this) || d(e)) return c;
		if (f(this)) return f(e) ? p(this).j(p(e)) : p(p(this).j(e));
		if (f(e)) return p(this.j(p(e)));
		if (this.l(u) < 0 && e.l(u) < 0) return o(this.m() * e.m());
		let t = this.g.length + e.g.length, n = [];
		for (var i = 0; i < 2 * t; i++) n[i] = 0;
		for (i = 0; i < this.g.length; i++) for (let t = 0; t < e.g.length; t++) {
			let r = this.i(i) >>> 16, a = this.i(i) & 65535, o = e.i(t) >>> 16, s = e.i(t) & 65535;
			n[2 * i + 2 * t] += a * s, h(n, 2 * i + 2 * t), n[2 * i + 2 * t + 1] += r * s, h(n, 2 * i + 2 * t + 1), n[2 * i + 2 * t + 1] += a * o, h(n, 2 * i + 2 * t + 1), n[2 * i + 2 * t + 2] += r * o, h(n, 2 * i + 2 * t + 2);
		}
		for (e = 0; e < t; e++) n[e] = n[2 * e + 1] << 16 | n[2 * e];
		for (e = t; e < 2 * t; e++) n[e] = 0;
		return new r(n, 0);
	};
	function h(e, t) {
		for (; (e[t] & 65535) != e[t];) e[t + 1] += e[t] >>> 16, e[t] &= 65535, t++;
	}
	function g(e, t) {
		this.g = e, this.h = t;
	}
	function _(e, t) {
		if (d(t)) throw Error("division by zero");
		if (d(e)) return new g(c, c);
		if (f(e)) return t = _(p(e), t), new g(p(t.g), p(t.h));
		if (f(t)) return t = _(e, p(t)), new g(p(t.g), t.h);
		if (e.g.length > 30) {
			if (f(e) || f(t)) throw Error("slowDivide_ only works with positive integers.");
			for (var n = l, r = t; r.l(e) <= 0;) n = ee(n), r = ee(r);
			var i = te(n, 1), a = te(r, 1);
			for (r = te(r, 2), n = te(n, 2); !d(r);) {
				var s = a.add(r);
				s.l(e) <= 0 && (i = i.add(n), a = s), r = te(r, 1), n = te(n, 1);
			}
			return t = m(e, i.j(t)), new g(i, t);
		}
		for (i = c; e.l(t) >= 0;) {
			for (n = Math.max(1, Math.floor(e.m() / t.m())), r = Math.ceil(Math.log(n) / Math.LN2), r = r <= 48 ? 1 : 2 ** (r - 48), a = o(n), s = a.j(t); f(s) || s.l(e) > 0;) n -= r, a = o(n), s = a.j(t);
			d(a) && (a = l), i = i.add(a), e = m(e, s);
		}
		return new g(i, e);
	}
	e.B = function(e) {
		return _(this, e).h;
	}, e.and = function(e) {
		let t = Math.max(this.g.length, e.g.length), n = [];
		for (let r = 0; r < t; r++) n[r] = this.i(r) & e.i(r);
		return new r(n, this.h & e.h);
	}, e.or = function(e) {
		let t = Math.max(this.g.length, e.g.length), n = [];
		for (let r = 0; r < t; r++) n[r] = this.i(r) | e.i(r);
		return new r(n, this.h | e.h);
	}, e.xor = function(e) {
		let t = Math.max(this.g.length, e.g.length), n = [];
		for (let r = 0; r < t; r++) n[r] = this.i(r) ^ e.i(r);
		return new r(n, this.h ^ e.h);
	};
	function ee(e) {
		let t = e.g.length + 1, n = [];
		for (let r = 0; r < t; r++) n[r] = e.i(r) << 1 | e.i(r - 1) >>> 31;
		return new r(n, e.h);
	}
	function te(e, t) {
		let n = t >> 5;
		t %= 32;
		let i = e.g.length - n, a = [];
		for (let r = 0; r < i; r++) a[r] = t > 0 ? e.i(r + n) >>> t | e.i(r + n + 1) << 32 - t : e.i(r + n);
		return new r(a, e.h);
	}
	t.prototype.digest = t.prototype.A, t.prototype.reset = t.prototype.u, t.prototype.update = t.prototype.v, r.prototype.add = r.prototype.add, r.prototype.multiply = r.prototype.j, r.prototype.modulo = r.prototype.B, r.prototype.compare = r.prototype.l, r.prototype.toNumber = r.prototype.m, r.prototype.toString = r.prototype.toString, r.prototype.getBits = r.prototype.i, r.fromNumber = o, r.fromString = s, Tm = wm.Integer = r;
}).apply(Cm === void 0 ? typeof self < "u" ? self : typeof window < "u" ? window : {} : Cm);
// node_modules/tslib/tslib.es6.mjs
function Em(e, t, n, r) {
	if (n === "a" && !r) throw TypeError("Private accessor was defined without a getter");
	if (typeof t == "function" ? e !== t || !r : !t.has(e)) throw TypeError("Cannot read private member from an object whose class did not declare it");
	return n === "m" ? r : n === "a" ? r.call(e) : r ? r.value : t.get(e);
}
// node_modules/@firebase/webchannel-wrapper/dist/webchannel-blob/esm/webchannel_blob_es2018.js
var eh = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, th = {}, nh, rh, ih, ah, oh, sh, ch, lh;
(function() {
	var e, t = Object.defineProperty, n = function(e) {
		e = [
			typeof globalThis == "object" && globalThis,
			e,
			typeof window == "object" && window,
			typeof self == "object" && self,
			typeof eh == "object" && eh
		];
		for (var t = 0; t < e.length; ++t) {
			var n = e[t];
			if (n && n.Math == Math) return n;
		}
		throw Error("Cannot find global object");
	}(this);
	function r(e, r) {
		if (r) e: {
			var i = n;
			e = e.split(".");
			for (var a = 0; a < e.length - 1; a++) {
				var o = e[a];
				if (!(o in i)) break e;
				i = i[o];
			}
			e = e[e.length - 1], a = i[e], (r = r(a)) != a && r != null && t(i, e, {
				configurable: !0,
				writable: !0,
				value: r
			});
		}
	}
	r("Symbol.dispose", function(e) {
		return e || Symbol("Symbol.dispose");
	}), r("Array.prototype.values", function(e) {
		return e || function() {
			return this[Symbol.iterator]();
		};
	}), r("Object.entries", function(e) {
		return e || function(e) {
			var t = [], n;
			for (n in e) Object.prototype.hasOwnProperty.call(e, n) && t.push([n, e[n]]);
			return t;
		};
	});
	var i = i || {}, a = this || self;
	function o(e) {
		var t = typeof e;
		return t == "object" && e != null || t == "function";
	}
	function s(e, t, n) {
		return e.call.apply(e.bind, arguments);
	}
	function c(e, t, n) {
		return (c = s).apply(null, arguments);
	}
	function l(e, t) {
		var n = Array.prototype.slice.call(arguments, 1);
		return function() {
			var t = n.slice();
			return t.push.apply(t, arguments), e.apply(this, t);
		};
	}
	function u(e, t) {
		function n() {}
		n.prototype = t.prototype, e.Z = t.prototype, e.prototype = new n(), e.prototype.constructor = e, e.Ob = function(e, n, r) {
			for (var i = Array(arguments.length - 2), a = 2; a < arguments.length; a++) i[a - 2] = arguments[a];
			return t.prototype[n].apply(e, i);
		};
	}
	var d = typeof AsyncContext < "u" && typeof AsyncContext.Snapshot == "function" ? (e) => e && AsyncContext.Snapshot.wrap(e) : (e) => e;
	function f(e) {
		let t = e.length;
		if (t > 0) {
			let n = Array(t);
			for (let r = 0; r < t; r++) n[r] = e[r];
			return n;
		}
		return [];
	}
	function p(e, t) {
		for (let t = 1; t < arguments.length; t++) {
			let r = arguments[t];
			var n = typeof r;
			if ((n = n == "object" ? r ? Array.isArray(r) ? "array" : n : "null" : n) == "array" || n == "object" && typeof r.length == "number") {
				n = e.length || 0;
				let t = r.length || 0;
				e.length = n + t;
				for (let i = 0; i < t; i++) e[n + i] = r[i];
			} else e.push(r);
		}
	}
	class m {
		constructor(e, t) {
			this.i = e, this.j = t, this.h = 0, this.g = null;
		}
		get() {
			let e;
			return this.h > 0 ? (this.h--, e = this.g, this.g = e.next, e.next = null) : e = this.i(), e;
		}
	}
	function h(e) {
		a.setTimeout(() => {
			throw e;
		}, 0);
	}
	function g() {
		var e = ie;
		let t = null;
		return e.g && (t = e.g, e.g = e.g.next, e.g || (e.h = null), t.next = null), t;
	}
	class _ {
		constructor() {
			this.h = this.g = null;
		}
		add(e, t) {
			let n = ee.get();
			n.set(e, t), this.h ? this.h.next = n : this.g = n, this.h = n;
		}
	}
	var ee = new m(() => new te(), (e) => e.reset());
	class te {
		constructor() {
			this.next = this.g = this.h = null;
		}
		set(e, t) {
			this.h = e, this.g = t, this.next = null;
		}
		reset() {
			this.next = this.g = this.h = null;
		}
	}
	let ne, re = !1, ie = new _(), ae = () => {
		let e = Promise.resolve(void 0);
		ne = () => {
			e.then(oe);
		};
	};
	function oe() {
		for (var e; e = g();) {
			try {
				e.h.call(e.g);
			} catch (e) {
				h(e);
			}
			var t = ee;
			t.j(e), t.h < 100 && (t.h++, e.next = t.g, t.g = e);
		}
		re = !1;
	}
	function v() {
		this.u = this.u, this.C = this.C;
	}
	v.prototype.u = !1, v.prototype.dispose = function() {
		this.u || (this.u = !0, this.N());
	}, v.prototype[Symbol.dispose] = function() {
		this.dispose();
	}, v.prototype.N = function() {
		if (this.C) for (; this.C.length;) this.C.shift()();
	};
	function se(e, t) {
		this.type = e, this.g = this.target = t, this.defaultPrevented = !1;
	}
	se.prototype.h = function() {
		this.defaultPrevented = !0;
	};
	var ce = function() {
		if (!a.addEventListener || !Object.defineProperty) return !1;
		var e = !1, t = Object.defineProperty({}, "passive", { get: function() {
			e = !0;
		} });
		try {
			let e = () => {};
			a.addEventListener("test", e, t), a.removeEventListener("test", e, t);
		} catch {}
		return e;
	}();
	function le(e) {
		return /^[\s\xa0]*$/.test(e);
	}
	function ue(e, t) {
		se.call(this, e ? e.type : ""), this.relatedTarget = this.g = this.target = null, this.button = this.screenY = this.screenX = this.clientY = this.clientX = 0, this.key = "", this.metaKey = this.shiftKey = this.altKey = this.ctrlKey = !1, this.state = null, this.pointerId = 0, this.pointerType = "", this.i = null, e && this.init(e, t);
	}
	u(ue, se), ue.prototype.init = function(e, t) {
		let n = this.type = e.type, r = e.changedTouches && e.changedTouches.length ? e.changedTouches[0] : null;
		this.target = e.target || e.srcElement, this.g = t, (t = e.relatedTarget) || (n == "mouseover" ? t = e.fromElement : n == "mouseout" && (t = e.toElement)), this.relatedTarget = t, r ? (this.clientX = r.clientX === void 0 ? r.pageX : r.clientX, this.clientY = r.clientY === void 0 ? r.pageY : r.clientY, this.screenX = r.screenX || 0, this.screenY = r.screenY || 0) : (this.clientX = e.clientX === void 0 ? e.pageX : e.clientX, this.clientY = e.clientY === void 0 ? e.pageY : e.clientY, this.screenX = e.screenX || 0, this.screenY = e.screenY || 0), this.button = e.button, this.key = e.key || "", this.ctrlKey = e.ctrlKey, this.altKey = e.altKey, this.shiftKey = e.shiftKey, this.metaKey = e.metaKey, this.pointerId = e.pointerId || 0, this.pointerType = e.pointerType, this.state = e.state, this.i = e, e.defaultPrevented && ue.Z.h.call(this);
	}, ue.prototype.h = function() {
		ue.Z.h.call(this);
		let e = this.i;
		e.preventDefault ? e.preventDefault() : e.returnValue = !1;
	};
	var de = "closure_listenable_" + (Math.random() * 1e6 | 0), fe = 0;
	function pe(e, t, n, r, i) {
		this.listener = e, this.proxy = null, this.src = t, this.type = n, this.capture = !!r, this.ha = i, this.key = ++fe, this.da = this.fa = !1;
	}
	function me(e) {
		e.da = !0, e.listener = null, e.proxy = null, e.src = null, e.ha = null;
	}
	function he(e, t, n) {
		for (let r in e) t.call(n, e[r], r, e);
	}
	function ge(e) {
		let t = {};
		for (let n in e) t[n] = e[n];
		return t;
	}
	let _e = "constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");
	function ve(e, t) {
		let n, r;
		for (let t = 1; t < arguments.length; t++) {
			for (n in r = arguments[t]) e[n] = r[n];
			for (let t = 0; t < _e.length; t++) n = _e[t], Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
		}
	}
	function ye(e) {
		this.src = e, this.g = {}, this.h = 0;
	}
	ye.prototype.add = function(e, t, n, r, i) {
		let a = e.toString();
		(e = this.g[a]) || (e = this.g[a] = [], this.h++);
		let o = xe(e, t, r, i);
		return o > -1 ? (t = e[o], n || (t.fa = !1)) : (t = new pe(t, this.src, a, !!r, i), t.fa = n, e.push(t)), t;
	};
	function be(e, t) {
		let n = t.type;
		if (n in e.g) {
			var r = e.g[n], i = Array.prototype.indexOf.call(r, t, void 0), a;
			(a = i >= 0) && Array.prototype.splice.call(r, i, 1), a && (me(t), e.g[n].length == 0 && (delete e.g[n], e.h--));
		}
	}
	function xe(e, t, n, r) {
		for (let i = 0; i < e.length; ++i) {
			let a = e[i];
			if (!a.da && a.listener == t && a.capture == !!n && a.ha == r) return i;
		}
		return -1;
	}
	var Se = "closure_lm_" + (Math.random() * 1e6 | 0), Ce = {};
	function we(e, t, n, r, i) {
		if (Array.isArray(t)) {
			for (let a = 0; a < t.length; a++) we(e, t[a], n, r, i);
			return null;
		}
		return n = ot(n), e && e[de] ? e.J(t, n, o(r) ? !!r.capture : !1, i) : Te(e, t, n, !1, r, i);
	}
	function Te(e, t, n, r, i, a) {
		if (!t) throw Error("Invalid event type");
		let s = o(i) ? !!i.capture : !!i, c = it(e);
		if (c || (e[Se] = c = new ye(e)), (n = c.add(t, n, r, s, a)).proxy) return n;
		if (r = Ee(), n.proxy = r, r.src = e, r.listener = n, e.addEventListener) ce || (i = s), i === void 0 && (i = !1), e.addEventListener(t.toString(), r, i);
		else if (e.attachEvent) e.attachEvent(nt(t.toString()), r);
		else if (e.addListener && e.removeListener) e.addListener(r);
		else throw Error("addEventListener and attachEvent are unavailable.");
		return n;
	}
	function Ee() {
		function e(n) {
			return t.call(e.src, e.listener, n);
		}
		let t = rt;
		return e;
	}
	function et(e, t, n, r, i) {
		if (Array.isArray(t)) for (var a = 0; a < t.length; a++) et(e, t[a], n, r, i);
		else r = o(r) ? !!r.capture : !!r, n = ot(n), e && e[de] ? (e = e.i, (a = String(t).toString()) in e.g && (t = e.g[a], (n = xe(t, n, r, i)) > -1 && (me(t[n]), Array.prototype.splice.call(t, n, 1), t.length == 0 && (delete e.g[a], e.h--)))) : (e &&= it(e)) && (t = e.g[t.toString()], e = -1, t && (e = xe(t, n, r, i)), (n = e > -1 ? t[e] : null) && tt(n));
	}
	function tt(e) {
		if (typeof e != "number" && e && !e.da) {
			var t = e.src;
			if (t && t[de]) be(t.i, e);
			else {
				var n = e.type, r = e.proxy;
				t.removeEventListener ? t.removeEventListener(n, r, e.capture) : t.detachEvent ? t.detachEvent(nt(n), r) : t.addListener && t.removeListener && t.removeListener(r), (n = it(t)) ? (be(n, e), n.h == 0 && (n.src = null, t[Se] = null)) : me(e);
			}
		}
	}
	function nt(e) {
		return e in Ce ? Ce[e] : Ce[e] = "on" + e;
	}
	function rt(e, t) {
		if (e.da) e = !0;
		else {
			t = new ue(t, this);
			let n = e.listener, r = e.ha || e.src;
			e.fa && tt(e), e = n.call(r, t);
		}
		return e;
	}
	function it(e) {
		return (e = e[Se]) instanceof ye ? e : null;
	}
	var at = "__closure_events_fn_" + (Math.random() * 1e9 >>> 0);
	function ot(e) {
		return typeof e == "function" ? e : (e[at] || (e[at] = function(t) {
			return e.handleEvent(t);
		}), e[at]);
	}
	function st() {
		v.call(this), this.i = new ye(this), this.M = this, this.G = null;
	}
	u(st, v), st.prototype[de] = !0, st.prototype.removeEventListener = function(e, t, n, r) {
		et(this, e, t, n, r);
	};
	function ct(e, t) {
		var n, r = e.G;
		if (r) for (n = []; r; r = r.G) n.push(r);
		if (e = e.M, r = t.type || t, typeof t == "string") t = new se(t, e);
		else if (t instanceof se) t.target = t.target || e;
		else {
			var i = t;
			t = new se(r, e), ve(t, i);
		}
		i = !0;
		let a, o;
		if (n) for (o = n.length - 1; o >= 0; o--) a = t.g = n[o], i = lt(a, r, !0, t) && i;
		if (a = t.g = e, i = lt(a, r, !0, t) && i, i = lt(a, r, !1, t) && i, n) for (o = 0; o < n.length; o++) a = t.g = n[o], i = lt(a, r, !1, t) && i;
	}
	st.prototype.N = function() {
		if (st.Z.N.call(this), this.i) {
			var e = this.i;
			for (let t in e.g) {
				let n = e.g[t];
				for (let e = 0; e < n.length; e++) me(n[e]);
				delete e.g[t], e.h--;
			}
		}
		this.G = null;
	}, st.prototype.J = function(e, t, n, r) {
		return this.i.add(String(e), t, !1, n, r);
	}, st.prototype.K = function(e, t, n, r) {
		return this.i.add(String(e), t, !0, n, r);
	};
	function lt(e, t, n, r) {
		if (!(t = e.i.g[String(t)])) return !0;
		t = t.concat();
		let i = !0;
		for (let a = 0; a < t.length; ++a) {
			let o = t[a];
			if (o && !o.da && o.capture == n) {
				let t = o.listener, n = o.ha || o.src;
				o.fa && be(e.i, o), i = t.call(n, r) !== !1 && i;
			}
		}
		return i && !r.defaultPrevented;
	}
	function ut(e, t) {
		if (typeof e != "function") {
			if (e && typeof e.handleEvent == "function") e = c(e.handleEvent, e);
			else throw Error("Invalid listener argument");
		}
		return Number(t) > 0x7fffffff ? -1 : a.setTimeout(e, t || 0);
	}
	function dt(e) {
		e.g = ut(() => {
			e.g = null, e.i && (e.i = !1, dt(e));
		}, e.l);
		let t = e.h;
		e.h = null, e.m.apply(null, t);
	}
	class y extends v {
		constructor(e, t) {
			super(), this.m = e, this.l = t, this.h = null, this.i = !1, this.g = null;
		}
		j(e) {
			this.h = arguments, this.g ? this.i = !0 : dt(this);
		}
		N() {
			super.N(), this.g && (a.clearTimeout(this.g), this.g = null, this.i = !1, this.h = null);
		}
	}
	function ft(e) {
		v.call(this), this.h = e, this.g = {};
	}
	u(ft, v);
	var pt = [];
	function mt(e) {
		he(e.g, function(e, t) {
			this.g.hasOwnProperty(t) && tt(e);
		}, e), e.g = {};
	}
	ft.prototype.N = function() {
		ft.Z.N.call(this), mt(this);
	}, ft.prototype.handleEvent = function() {
		throw Error("EventHandler.handleEvent not implemented");
	};
	var ht = a.JSON.stringify, gt = a.JSON.parse, _t = class {
		stringify(e) {
			return a.JSON.stringify(e, void 0);
		}
		parse(e) {
			return a.JSON.parse(e, void 0);
		}
	};
	function vt() {}
	function yt() {}
	var bt = {
		OPEN: "a",
		hb: "b",
		ERROR: "c",
		tb: "d"
	};
	function xt() {
		se.call(this, "d");
	}
	u(xt, se);
	function St() {
		se.call(this, "c");
	}
	u(St, se);
	var Ct = {}, wt = null;
	function Tt() {
		return wt ||= new st();
	}
	Ct.Ia = "serverreachability";
	function Et(e) {
		se.call(this, Ct.Ia, e);
	}
	u(Et, se);
	function en(e) {
		let t = Tt();
		ct(t, new Et(t));
	}
	Ct.STAT_EVENT = "statevent";
	function tn(e, t) {
		se.call(this, Ct.STAT_EVENT, e), this.stat = t;
	}
	u(tn, se);
	function b(e) {
		let t = Tt();
		ct(t, new tn(t, e));
	}
	Ct.Ja = "timingevent";
	function nn(e, t) {
		se.call(this, Ct.Ja, e), this.size = t;
	}
	u(nn, se);
	function rn(e, t) {
		if (typeof e != "function") throw Error("Fn must not be null and must be a function");
		return a.setTimeout(function() {
			e();
		}, t);
	}
	function an() {
		this.g = !0;
	}
	an.prototype.ua = function() {
		this.g = !1;
	};
	function on(e, t, n, r, i, a) {
		e.info(function() {
			if (e.g) {
				if (a) {
					var o = "", s = a.split("&");
					for (let e = 0; e < s.length; e++) {
						var c = s[e].split("=");
						if (c.length > 1) {
							let e = c[0];
							c = c[1];
							let t = e.split("_");
							o = t.length >= 2 && t[1] == "type" ? o + (e + "=" + c + "&") : o + (e + "=redacted&");
						}
					}
				} else o = null;
			} else o = a;
			return "XMLHTTP REQ (" + r + ") [attempt " + i + "]: " + t + "\n" + n + "\n" + o;
		});
	}
	function sn(e, t, n, r, i, a, o) {
		e.info(function() {
			return "XMLHTTP RESP (" + r + ") [ attempt " + i + "]: " + t + "\n" + n + "\n" + a + " " + o;
		});
	}
	function cn(e, t, n, r) {
		e.info(function() {
			return "XMLHTTP TEXT (" + t + "): " + ln(e, n) + (r ? " " + r : "");
		});
	}
	an.prototype.info = function() {};
	function ln(e, t) {
		if (!e.g) return t;
		if (!t) return null;
		try {
			let a = JSON.parse(t);
			if (a) {
				for (e = 0; e < a.length; e++) if (Array.isArray(a[e])) {
					var n = a[e];
					if (!(n.length < 2)) {
						var r = n[1];
						if (Array.isArray(r) && !(r.length < 1)) {
							var i = r[0];
							if (i != "noop" && i != "stop" && i != "close") for (let e = 1; e < r.length; e++) r[e] = "";
						}
					}
				}
			}
			return ht(a);
		} catch {
			return t;
		}
	}
	var un = {
		NO_ERROR: 0,
		cb: 1,
		qb: 2,
		pb: 3,
		kb: 4,
		ob: 5,
		rb: 6,
		Ga: 7,
		TIMEOUT: 8,
		ub: 9
	}, dn = {
		ib: "complete",
		Fb: "success",
		ERROR: "error",
		Ga: "abort",
		xb: "ready",
		yb: "readystatechange",
		TIMEOUT: "timeout",
		sb: "incrementaldata",
		wb: "progress",
		lb: "downloadprogress",
		Nb: "uploadprogress"
	}, fn;
	function pn() {}
	u(pn, vt), pn.prototype.g = function() {
		return new XMLHttpRequest();
	}, fn = new pn();
	function mn(e) {
		return encodeURIComponent(String(e));
	}
	function hn(e) {
		var t = 1;
		e = e.split(":");
		let n = [];
		for (; t > 0 && e.length;) n.push(e.shift()), t--;
		return e.length && n.push(e.join(":")), n;
	}
	function gn(e, t, n, r) {
		this.j = e, this.i = t, this.l = n, this.S = r || 1, this.V = new ft(this), this.H = 45e3, this.J = null, this.o = !1, this.u = this.B = this.A = this.M = this.F = this.T = this.D = null, this.G = [], this.g = null, this.C = 0, this.m = this.v = null, this.X = -1, this.K = !1, this.P = 0, this.O = null, this.W = this.L = this.U = this.R = !1, this.h = new _n();
	}
	function _n() {
		this.i = null, this.g = "", this.h = !1;
	}
	var vn = {}, yn = {};
	function bn(e, t, n) {
		e.M = 1, e.A = yr(hr(t)), e.u = n, e.R = !0, xn(e, null);
	}
	function xn(e, t) {
		e.F = Date.now(), Tn(e), e.B = hr(e.A);
		var n = e.B, r = e.S;
		Array.isArray(r) || (r = [String(r)]), oi(n.i, "t", r), e.C = 0, n = e.j.L, e.h = new _n(), e.g = xa(e.j, n ? t : null, !e.u), e.P > 0 && (e.O = new y(c(e.Y, e, e.g), e.P)), t = e.V, n = e.g, r = e.ba;
		var i = "readystatechange";
		Array.isArray(i) || (i && (pt[0] = i.toString()), i = pt);
		for (let e = 0; e < i.length; e++) {
			let a = we(n, i[e], r || t.handleEvent, !1, t.h || t);
			if (!a) break;
			t.g[a.key] = a;
		}
		t = e.J ? ge(e.J) : {}, e.u ? (e.v ||= "POST", t["Content-Type"] = "application/x-www-form-urlencoded", e.g.ea(e.B, e.v, e.u, t)) : (e.v = "GET", e.g.ea(e.B, e.v, null, t)), en(), on(e.i, e.v, e.B, e.l, e.S, e.u);
	}
	gn.prototype.ba = function(e) {
		e = e.target;
		let t = this.O;
		t && Ti(e) == 3 ? t.j() : this.Y(e);
	}, gn.prototype.Y = function(e) {
		try {
			if (e == this.g) e: {
				let s = Ti(this.g), c = this.g.ya(), l = this.g.ca();
				if (!(s < 3) && (s != 3 || this.g && (this.h.h || this.g.la() || Ei(this.g)))) {
					this.K || s != 4 || c == 7 || en(c == 8 || l <= 0 ? 3 : 2), er(this);
					var t = this.g.ca();
					this.X = t;
					var n = Sn(this);
					if (this.o = t == 200, sn(this.i, this.v, this.B, this.l, this.S, s, t), this.o) {
						if (this.U && !this.L) {
							t: {
								if (this.g) {
									var r, i = this.g;
									if ((r = i.g ? i.g.getResponseHeader("X-HTTP-Initial-Response") : null) && !le(r)) {
										var a = r;
										break t;
									}
								}
								a = null;
							}
							if (e = a) cn(this.i, this.l, e, "Initial handshake response via X-HTTP-Initial-Response"), this.L = !0, rr(this, e);
							else {
								this.o = !1, this.m = 3, b(12), nr(this), tr(this);
								break e;
							}
						}
						if (this.R) {
							e = !0;
							let t;
							for (; !this.K && this.C < n.length;) if ((t = wn(this, n)) == yn) {
								s == 4 && (this.m = 4, b(14), e = !1), cn(this.i, this.l, null, "[Incomplete Response]");
								break;
							} else if (t == vn) {
								this.m = 4, b(15), cn(this.i, this.l, n, "[Invalid Chunk]"), e = !1;
								break;
							} else cn(this.i, this.l, t, null), rr(this, t);
							if (Cn(this) && this.C != 0 && (this.h.g = this.h.g.slice(this.C), this.C = 0), s != 4 || n.length != 0 || this.h.h || (this.m = 1, b(16), e = !1), this.o = this.o && e, !e) cn(this.i, this.l, n, "[Invalid Chunked Response]"), nr(this), tr(this);
							else if (n.length > 0 && !this.W) {
								this.W = !0;
								var o = this.j;
								o.g == this && o.aa && !o.P && (o.j.info("Great, no buffering proxy detected. Bytes received: " + n.length), pa(o), o.P = !0, b(11));
							}
						} else cn(this.i, this.l, n, null), rr(this, n);
						s == 4 && nr(this), this.o && !this.K && (s == 4 ? ga(this.j, this) : (this.o = !1, Tn(this)));
					} else ea(this.g), t == 400 && n.indexOf("Unknown SID") > 0 ? (this.m = 3, b(12)) : (this.m = 0, b(13)), nr(this), tr(this);
				}
			}
		} catch {}
	};
	function Sn(e) {
		if (!Cn(e)) return e.g.la();
		let t = Ei(e.g);
		if (t === "") return "";
		let n = "", r = t.length, i = Ti(e.g) == 4;
		if (!e.h.i) {
			if (typeof TextDecoder > "u") return nr(e), tr(e), "";
			e.h.i = new a.TextDecoder();
		}
		for (let a = 0; a < r; a++) e.h.h = !0, n += e.h.i.decode(t[a], { stream: !(i && a == r - 1) });
		return t.length = 0, e.h.g += n, e.C = 0, e.h.g;
	}
	function Cn(e) {
		return e.g ? e.v == "GET" && e.M != 2 && e.j.Aa : !1;
	}
	function wn(e, t) {
		var n = e.C, r = t.indexOf("\n", n);
		return r == -1 ? yn : (n = Number(t.substring(n, r)), isNaN(n) ? vn : (r += 1) + n > t.length ? yn : (t = t.slice(r, r + n), e.C = r + n, t));
	}
	gn.prototype.cancel = function() {
		this.K = !0, nr(this);
	};
	function Tn(e) {
		e.T = Date.now() + e.H, En(e, e.H);
	}
	function En(e, t) {
		if (e.D != null) throw Error("WatchDog timer not null");
		e.D = rn(c(e.aa, e), t);
	}
	function er(e) {
		e.D &&= (a.clearTimeout(e.D), null);
	}
	gn.prototype.aa = function() {
		this.D = null;
		let e = Date.now();
		e - this.T >= 0 ? (function(e, t) {
			e.info(function() {
				return "TIMEOUT: " + t;
			});
		}(this.i, this.B), this.M != 2 && (en(), b(17)), nr(this), this.m = 2, tr(this)) : En(this, this.T - e);
	};
	function tr(e) {
		e.j.I == 0 || e.K || ga(e.j, e);
	}
	function nr(e) {
		er(e);
		var t = e.O;
		t && typeof t.dispose == "function" && t.dispose(), e.O = null, mt(e.V), e.g && (t = e.g, e.g = null, t.abort(), t.dispose());
	}
	function rr(e, t) {
		try {
			var n = e.j;
			if (n.I != 0 && (n.g == e || cr(n.h, e))) {
				if (!e.L && cr(n.h, e) && n.I == 3) {
					try {
						var r = n.Ba.g.parse(t);
					} catch {
						r = null;
					}
					if (Array.isArray(r) && r.length == 3) {
						var i = r;
						if (i[0] == 0) {
							e: if (!n.v) {
								if (n.g) {
									if (n.g.F + 3e3 < e.F) ha(n), ia(n);
									else break e;
								}
								fa(n), b(18);
							}
						} else n.xa = i[1], 0 < n.xa - n.K && i[2] < 37500 && n.F && n.A == 0 && !n.C && (n.C = rn(c(n.Va, n), 6e3));
						sr(n.h) <= 1 && n.ta && (n.ta = void 0);
					} else va(n, 11);
				} else if ((e.L || n.g == e) && ha(n), !le(t)) for (i = n.Ba.g.parse(t), t = 0; t < i.length; t++) {
					let c = i[t], u = c[0];
					if (!(u <= n.K)) {
						if (n.K = u, c = c[1], n.I == 2) {
							if (c[0] == "c") {
								n.M = c[1], n.ba = c[2];
								let t = c[3];
								t != null && (n.ka = t, n.j.info("VER=" + n.ka));
								let i = c[4];
								i != null && (n.za = i, n.j.info("SVER=" + n.za));
								let u = c[5];
								u != null && typeof u == "number" && u > 0 && (r = 1.5 * u, n.O = r, n.j.info("backChannelRequestTimeoutMs_=" + r)), r = n;
								let d = e.g;
								if (d) {
									let e = d.g ? d.g.getResponseHeader("X-Client-Wire-Protocol") : null;
									if (e) {
										var a = r.h;
										a.g || e.indexOf("spdy") == -1 && e.indexOf("quic") == -1 && e.indexOf("h2") == -1 || (a.j = a.l, a.g = /* @__PURE__ */ new Set(), a.h &&= (lr(a, a.h), null));
									}
									if (r.G) {
										let e = d.g ? d.g.getResponseHeader("X-HTTP-Session-Id") : null;
										e && (r.wa = e, x(r.J, r.G, e));
									}
								}
								n.I = 3, n.l && n.l.ra(), n.aa && (n.T = Date.now() - e.F, n.j.info("Handshake RTT: " + n.T + "ms")), r = n;
								var o = e;
								if (r.na = ba(r, r.L ? r.ba : null, r.W), o.L) {
									ur(r.h, o);
									var s = o, l = r.O;
									l && (s.H = l), s.D && (er(s), Tn(s)), r.g = o;
								} else da(r);
								n.i.length > 0 && oa(n);
							} else c[0] != "stop" && c[0] != "close" || va(n, 7);
						} else n.I == 3 && (c[0] == "stop" || c[0] == "close" ? c[0] == "stop" ? va(n, 7) : ra(n) : c[0] != "noop" && n.l && n.l.qa(c), n.A = 0);
					}
				}
			}
			en(4);
		} catch {}
	}
	var ir = class {
		constructor(e, t) {
			this.g = e, this.map = t;
		}
	};
	function ar(e) {
		this.l = e || 10, a.PerformanceNavigationTiming ? (e = a.performance.getEntriesByType("navigation"), e = e.length > 0 && (e[0].nextHopProtocol == "hq" || e[0].nextHopProtocol == "h2")) : e = !!(a.chrome && a.chrome.loadTimes && a.chrome.loadTimes() && a.chrome.loadTimes().wasFetchedViaSpdy), this.j = e ? this.l : 1, this.g = null, this.j > 1 && (this.g = /* @__PURE__ */ new Set()), this.h = null, this.i = [];
	}
	function or(e) {
		return e.h ? !0 : e.g ? e.g.size >= e.j : !1;
	}
	function sr(e) {
		return e.h ? 1 : e.g ? e.g.size : 0;
	}
	function cr(e, t) {
		return e.h ? e.h == t : e.g ? e.g.has(t) : !1;
	}
	function lr(e, t) {
		e.g ? e.g.add(t) : e.h = t;
	}
	function ur(e, t) {
		e.h && e.h == t ? e.h = null : e.g && e.g.has(t) && e.g.delete(t);
	}
	ar.prototype.cancel = function() {
		if (this.i = dr(this), this.h) this.h.cancel(), this.h = null;
		else if (this.g && this.g.size !== 0) {
			for (let e of this.g.values()) e.cancel();
			this.g.clear();
		}
	};
	function dr(e) {
		if (e.h != null) return e.i.concat(e.h.G);
		if (e.g != null && e.g.size !== 0) {
			let t = e.i;
			for (let n of e.g.values()) t = t.concat(n.G);
			return t;
		}
		return f(e.i);
	}
	var fr = RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");
	function pr(e, t) {
		if (e) {
			e = e.split("&");
			for (let n = 0; n < e.length; n++) {
				let r = e[n].indexOf("="), i, a = null;
				r >= 0 ? (i = e[n].substring(0, r), a = e[n].substring(r + 1)) : i = e[n], t(i, a ? decodeURIComponent(a.replace(/\+/g, " ")) : "");
			}
		}
	}
	function mr(e) {
		this.g = this.o = this.j = "", this.u = null, this.m = this.h = "", this.l = !1;
		let t;
		e instanceof mr ? (this.l = e.l, gr(this, e.j), this.o = e.o, this.g = e.g, _r(this, e.u), this.h = e.h, vr(this, si(e.i)), this.m = e.m) : e && (t = String(e).match(fr)) ? (this.l = !1, gr(this, t[1] || "", !0), this.o = br(t[2] || ""), this.g = br(t[3] || "", !0), _r(this, t[4]), this.h = br(t[5] || "", !0), vr(this, t[6] || "", !0), this.m = br(t[7] || "")) : (this.l = !1, this.i = new ti(null, this.l));
	}
	mr.prototype.toString = function() {
		let e = [];
		var t = this.j;
		t && e.push(xr(t, Cr, !0), ":");
		var n = this.g;
		return (n || t == "file") && (e.push("//"), (t = this.o) && e.push(xr(t, Cr, !0), "@"), e.push(mn(n).replace(/%25([0-9a-fA-F]{2})/g, "%$1")), (n = this.u) != null && e.push(":", String(n))), (n = this.h) && (this.g && n.charAt(0) != "/" && e.push("/"), e.push(xr(n, n.charAt(0) == "/" ? Tr : wr, !0))), (n = this.i.toString()) && e.push("?", n), (n = this.m) && e.push("#", xr(n, ei)), e.join("");
	}, mr.prototype.resolve = function(e) {
		let t = hr(this), n = !!e.j;
		n ? gr(t, e.j) : n = !!e.o, n ? t.o = e.o : n = !!e.g, n ? t.g = e.g : n = e.u != null;
		var r = e.h;
		if (n) _r(t, e.u);
		else if (n = !!e.h) {
			if (r.charAt(0) != "/") {
				if (this.g && !this.h) r = "/" + r;
				else {
					var i = t.h.lastIndexOf("/");
					i != -1 && (r = t.h.slice(0, i + 1) + r);
				}
			}
			if ((i = r) == ".." || i == ".") r = "";
			else if (i.indexOf("./") != -1 || i.indexOf("/.") != -1) {
				r = i.lastIndexOf("/", 0) == 0, i = i.split("/");
				let e = [];
				for (let t = 0; t < i.length;) {
					let n = i[t++];
					n == "." ? r && t == i.length && e.push("") : n == ".." ? ((e.length > 1 || e.length == 1 && e[0] != "") && e.pop(), r && t == i.length && e.push("")) : (e.push(n), r = !0);
				}
				r = e.join("/");
			} else r = i;
		}
		return n ? t.h = r : n = e.i.toString() !== "", n ? vr(t, si(e.i)) : n = !!e.m, n && (t.m = e.m), t;
	};
	function hr(e) {
		return new mr(e);
	}
	function gr(e, t, n) {
		e.j = n ? br(t, !0) : t, e.j &&= e.j.replace(/:$/, "");
	}
	function _r(e, t) {
		if (t) {
			if (t = Number(t), isNaN(t) || t < 0) throw Error("Bad port number " + t);
			e.u = t;
		} else e.u = null;
	}
	function vr(e, t, n) {
		t instanceof ti ? (e.i = t, function(e, t) {
			t && !e.j && (ni(e), e.i = null, e.g.forEach(function(e, t) {
				let n = t.toLowerCase();
				t != n && (ri(this, t), oi(this, n, e));
			}, e)), e.j = t;
		}(e.i, e.l)) : (n || (t = xr(t, Er)), e.i = new ti(t, e.l));
	}
	function x(e, t, n) {
		e.i.set(t, n);
	}
	function yr(e) {
		return x(e, "zx", Math.floor(Math.random() * 0x80000000).toString(36) + Math.abs(Math.floor(Math.random() * 0x80000000) ^ Date.now()).toString(36)), e;
	}
	function br(e, t) {
		return e ? t ? decodeURI(e.replace(/%25/g, "%2525")) : decodeURIComponent(e) : "";
	}
	function xr(e, t, n) {
		return typeof e == "string" ? (e = encodeURI(e).replace(t, Sr), n && (e = e.replace(/%25([0-9a-fA-F]{2})/g, "%$1")), e) : null;
	}
	function Sr(e) {
		return e = e.charCodeAt(0), "%" + (e >> 4 & 15).toString(16) + (e & 15).toString(16);
	}
	var Cr = /[#\/\?@]/g, wr = /[#\?:]/g, Tr = /[#\?]/g, Er = /[#\?@]/g, ei = /#/g;
	function ti(e, t) {
		this.h = this.g = null, this.i = e || null, this.j = !!t;
	}
	function ni(e) {
		e.g || (e.g = /* @__PURE__ */ new Map(), e.h = 0, e.i && pr(e.i, function(t, n) {
			e.add(decodeURIComponent(t.replace(/\+/g, " ")), n);
		}));
	}
	e = ti.prototype, e.add = function(e, t) {
		ni(this), this.i = null, e = S(this, e);
		let n = this.g.get(e);
		return n || this.g.set(e, n = []), n.push(t), this.h += 1, this;
	};
	function ri(e, t) {
		ni(e), t = S(e, t), e.g.has(t) && (e.i = null, e.h -= e.g.get(t).length, e.g.delete(t));
	}
	function ii(e, t) {
		return ni(e), t = S(e, t), e.g.has(t);
	}
	e.forEach = function(e, t) {
		ni(this), this.g.forEach(function(n, r) {
			n.forEach(function(n) {
				e.call(t, n, r, this);
			}, this);
		}, this);
	};
	function ai(e, t) {
		ni(e);
		let n = [];
		if (typeof t == "string") ii(e, t) && (n = n.concat(e.g.get(S(e, t))));
		else for (e = Array.from(e.g.values()), t = 0; t < e.length; t++) n = n.concat(e[t]);
		return n;
	}
	e.set = function(e, t) {
		return ni(this), this.i = null, e = S(this, e), ii(this, e) && (this.h -= this.g.get(e).length), this.g.set(e, [t]), this.h += 1, this;
	}, e.get = function(e, t) {
		return e && (e = ai(this, e)).length > 0 ? String(e[0]) : t;
	};
	function oi(e, t, n) {
		ri(e, t), n.length > 0 && (e.i = null, e.g.set(S(e, t), f(n)), e.h += n.length);
	}
	e.toString = function() {
		if (this.i) return this.i;
		if (!this.g) return "";
		let e = [], t = Array.from(this.g.keys());
		for (let r = 0; r < t.length; r++) {
			var n = t[r];
			let i = mn(n);
			n = ai(this, n);
			for (let t = 0; t < n.length; t++) {
				let r = i;
				n[t] !== "" && (r += "=" + mn(n[t])), e.push(r);
			}
		}
		return this.i = e.join("&");
	};
	function si(e) {
		let t = new ti();
		return t.i = e.i, e.g && (t.g = new Map(e.g), t.h = e.h), t;
	}
	function S(e, t) {
		return t = String(t), e.j && (t = t.toLowerCase()), t;
	}
	function ci(e, t) {
		let n = new an();
		if (a.Image) {
			let r = new Image();
			r.onload = l(ui, n, "TestLoadImage: loaded", !0, t, r), r.onerror = l(ui, n, "TestLoadImage: error", !1, t, r), r.onabort = l(ui, n, "TestLoadImage: abort", !1, t, r), r.ontimeout = l(ui, n, "TestLoadImage: timeout", !1, t, r), a.setTimeout(function() {
				r.ontimeout && r.ontimeout();
			}, 1e4), r.src = e;
		} else t(!1);
	}
	function li(e, t) {
		let n = new an(), r = new AbortController(), i = setTimeout(() => {
			r.abort(), ui(n, "TestPingServer: timeout", !1, t);
		}, 1e4);
		fetch(e, { signal: r.signal }).then((e) => {
			clearTimeout(i), e.ok ? ui(n, "TestPingServer: ok", !0, t) : ui(n, "TestPingServer: server error", !1, t);
		}).catch(() => {
			clearTimeout(i), ui(n, "TestPingServer: error", !1, t);
		});
	}
	function ui(e, t, n, r, i) {
		try {
			i && (i.onload = null, i.onerror = null, i.onabort = null, i.ontimeout = null), r(n);
		} catch {}
	}
	function di() {
		this.g = new _t();
	}
	function fi(e) {
		this.i = e.Sb || null, this.h = e.ab || !1;
	}
	u(fi, vt), fi.prototype.g = function() {
		return new pi(this.i, this.h);
	};
	function pi(e, t) {
		st.call(this), this.H = e, this.o = t, this.m = void 0, this.status = this.readyState = 0, this.responseType = this.responseText = this.response = this.statusText = "", this.onreadystatechange = null, this.A = new Headers(), this.h = null, this.F = "GET", this.D = "", this.g = !1, this.B = this.j = this.l = null, this.v = new AbortController();
	}
	u(pi, st), e = pi.prototype, e.open = function(e, t) {
		if (this.readyState != 0) throw this.abort(), Error("Error reopening a connection");
		this.F = e, this.D = t, this.readyState = 1, gi(this);
	}, e.send = function(e) {
		if (this.readyState != 1) throw this.abort(), Error("need to call open() first. ");
		if (this.v.signal.aborted) throw this.abort(), Error("Request was aborted.");
		this.g = !0;
		let t = {
			headers: this.A,
			method: this.F,
			credentials: this.m,
			cache: void 0,
			signal: this.v.signal
		};
		e && (t.body = e), (this.H || a).fetch(new Request(this.D, t)).then(this.Pa.bind(this), this.ga.bind(this));
	}, e.abort = function() {
		this.response = this.responseText = "", this.A = new Headers(), this.status = 0, this.v.abort(), this.j && this.j.cancel("Request was aborted.").catch(() => {}), this.readyState >= 1 && this.g && this.readyState != 4 && (this.g = !1, hi(this)), this.readyState = 0;
	}, e.Pa = function(e) {
		if (this.g && (this.l = e, this.h || (this.status = this.l.status, this.statusText = this.l.statusText, this.h = e.headers, this.readyState = 2, gi(this)), this.g && (this.readyState = 3, gi(this), this.g))) {
			if (this.responseType === "arraybuffer") e.arrayBuffer().then(this.Na.bind(this), this.ga.bind(this));
			else if (a.ReadableStream !== void 0 && "body" in e) {
				if (this.j = e.body.getReader(), this.o) {
					if (this.responseType) throw Error("responseType must be empty for \"streamBinaryChunks\" mode responses.");
					this.response = [];
				} else this.response = this.responseText = "", this.B = new TextDecoder();
				mi(this);
			} else e.text().then(this.Oa.bind(this), this.ga.bind(this));
		}
	};
	function mi(e) {
		e.j.read().then(e.Ma.bind(e)).catch(e.ga.bind(e));
	}
	e.Ma = function(e) {
		if (this.g) {
			if (this.o && e.value) this.response.push(e.value);
			else if (!this.o) {
				var t = e.value ? e.value : /* @__PURE__ */ new Uint8Array();
				(t = this.B.decode(t, { stream: !e.done })) && (this.response = this.responseText += t);
			}
			e.done ? hi(this) : gi(this), this.readyState == 3 && mi(this);
		}
	}, e.Oa = function(e) {
		this.g && (this.response = this.responseText = e, hi(this));
	}, e.Na = function(e) {
		this.g && (this.response = e, hi(this));
	}, e.ga = function() {
		this.g && hi(this);
	};
	function hi(e) {
		e.readyState = 4, e.l = null, e.j = null, e.B = null, gi(e);
	}
	e.setRequestHeader = function(e, t) {
		this.A.append(e, t);
	}, e.getResponseHeader = function(e) {
		return this.h && this.h.get(e.toLowerCase()) || "";
	}, e.getAllResponseHeaders = function() {
		if (!this.h) return "";
		let e = [], t = this.h.entries();
		for (var n = t.next(); !n.done;) n = n.value, e.push(n[0] + ": " + n[1]), n = t.next();
		return e.join("\r\n");
	};
	function gi(e) {
		e.onreadystatechange && e.onreadystatechange.call(e);
	}
	Object.defineProperty(pi.prototype, "withCredentials", {
		get: function() {
			return this.m === "include";
		},
		set: function(e) {
			this.m = e ? "include" : "same-origin";
		}
	});
	function _i(e) {
		let t = "";
		return he(e, function(e, n) {
			t += n, t += ":", t += e, t += "\r\n";
		}), t;
	}
	function vi(e, t, n) {
		e: {
			for (r in n) {
				var r = !1;
				break e;
			}
			r = !0;
		}
		r || (n = _i(n), typeof e == "string" ? n != null && mn(n) : x(e, t, n));
	}
	function C(e) {
		st.call(this), this.headers = /* @__PURE__ */ new Map(), this.L = e || null, this.h = !1, this.g = null, this.D = "", this.o = 0, this.l = "", this.j = this.B = this.v = this.A = !1, this.m = null, this.F = "", this.H = !1;
	}
	u(C, st);
	var yi = /^https?$/i, bi = ["POST", "PUT"];
	e = C.prototype, e.Fa = function(e) {
		this.H = e;
	}, e.ea = function(e, t, n, r) {
		if (this.g) throw Error("[goog.net.XhrIo] Object is active with another request=" + this.D + "; newUri=" + e);
		t = t ? t.toUpperCase() : "GET", this.D = e, this.l = "", this.o = 0, this.A = !1, this.h = !0, this.g = this.L ? this.L.g() : fn.g(), this.g.onreadystatechange = d(c(this.Ca, this));
		try {
			this.B = !0, this.g.open(t, String(e), !0), this.B = !1;
		} catch (e) {
			xi(this, e);
			return;
		}
		if (e = n || "", n = new Map(this.headers), r) {
			if (Object.getPrototypeOf(r) === Object.prototype) for (var i in r) n.set(i, r[i]);
			else if (typeof r.keys == "function" && typeof r.get == "function") for (let e of r.keys()) n.set(e, r.get(e));
			else throw Error("Unknown input type for opt_headers: " + String(r));
		}
		r = Array.from(n.keys()).find((e) => e.toLowerCase() == "content-type"), i = a.FormData && e instanceof a.FormData, !(Array.prototype.indexOf.call(bi, t, void 0) >= 0) || r || i || n.set("Content-Type", "application/x-www-form-urlencoded;charset=utf-8");
		for (let [e, t] of n) this.g.setRequestHeader(e, t);
		this.F && (this.g.responseType = this.F), "withCredentials" in this.g && this.g.withCredentials !== this.H && (this.g.withCredentials = this.H);
		try {
			this.m &&= (clearTimeout(this.m), null), this.v = !0, this.g.send(e), this.v = !1;
		} catch (e) {
			xi(this, e);
		}
	};
	function xi(e, t) {
		e.h = !1, e.g && (e.j = !0, e.g.abort(), e.j = !1), e.l = t, e.o = 5, Si(e), wi(e);
	}
	function Si(e) {
		e.A || (e.A = !0, ct(e, "complete"), ct(e, "error"));
	}
	e.abort = function(e) {
		this.g && this.h && (this.h = !1, this.j = !0, this.g.abort(), this.j = !1, this.o = e || 7, ct(this, "complete"), ct(this, "abort"), wi(this));
	}, e.N = function() {
		this.g && (this.h && (this.h = !1, this.j = !0, this.g.abort(), this.j = !1), wi(this, !0)), C.Z.N.call(this);
	}, e.Ca = function() {
		this.u || (this.B || this.v || this.j ? Ci(this) : this.Xa());
	}, e.Xa = function() {
		Ci(this);
	};
	function Ci(e) {
		if (e.h && i !== void 0) {
			if (e.v && Ti(e) == 4) setTimeout(e.Ca.bind(e), 0);
			else if (ct(e, "readystatechange"), Ti(e) == 4) {
				e.h = !1;
				try {
					let i = e.ca();
					switch (i) {
						case 200:
						case 201:
						case 202:
						case 204:
						case 206:
						case 304:
						case 1223:
							var t = !0;
							break;
						default: t = !1;
					}
					var n;
					if (!(n = t)) {
						var r;
						if (r = i === 0) {
							let t = String(e.D).match(fr)[1] || null;
							!t && a.self && a.self.location && (t = a.self.location.protocol.slice(0, -1)), r = !yi.test(t ? t.toLowerCase() : "");
						}
						n = r;
					}
					if (n) ct(e, "complete"), ct(e, "success");
					else {
						e.o = 6;
						try {
							var o = Ti(e) > 2 ? e.g.statusText : "";
						} catch {
							o = "";
						}
						e.l = o + " [" + e.ca() + "]", Si(e);
					}
				} finally {
					wi(e);
				}
			}
		}
	}
	function wi(e, t) {
		if (e.g) {
			e.m &&= (clearTimeout(e.m), null);
			let n = e.g;
			e.g = null, t || ct(e, "ready");
			try {
				n.onreadystatechange = null;
			} catch {}
		}
	}
	e.isActive = function() {
		return !!this.g;
	};
	function Ti(e) {
		return e.g ? e.g.readyState : 0;
	}
	e.ca = function() {
		try {
			return Ti(this) > 2 ? this.g.status : -1;
		} catch {
			return -1;
		}
	}, e.la = function() {
		try {
			return this.g ? this.g.responseText : "";
		} catch {
			return "";
		}
	}, e.La = function(e) {
		if (this.g) {
			var t = this.g.responseText;
			return e && t.indexOf(e) == 0 && (t = t.substring(e.length)), gt(t);
		}
	};
	function Ei(e) {
		try {
			if (!e.g) return null;
			if ("response" in e.g) return e.g.response;
			switch (e.F) {
				case "":
				case "text": return e.g.responseText;
				case "arraybuffer": if ("mozResponseArrayBuffer" in e.g) return e.g.mozResponseArrayBuffer;
			}
			return null;
		} catch {
			return null;
		}
	}
	function ea(e) {
		let t = {};
		e = (e.g && Ti(e) >= 2 && e.g.getAllResponseHeaders() || "").split("\r\n");
		for (let r = 0; r < e.length; r++) {
			if (le(e[r])) continue;
			var n = hn(e[r]);
			let i = n[0];
			if (typeof (n = n[1]) != "string") continue;
			n = n.trim();
			let a = t[i] || [];
			t[i] = a, a.push(n);
		}
		(function(e, t) {
			for (let n in e) t.call(void 0, e[n], n, e);
		})(t, function(e) {
			return e.join(", ");
		});
	}
	e.ya = function() {
		return this.o;
	}, e.Ha = function() {
		return typeof this.l == "string" ? this.l : String(this.l);
	};
	function ta(e, t, n) {
		return n && n.internalChannelParams && n.internalChannelParams[e] || t;
	}
	function na(e) {
		this.za = 0, this.i = [], this.j = new an(), this.ba = this.na = this.J = this.W = this.g = this.wa = this.G = this.H = this.u = this.U = this.o = null, this.Ya = this.V = 0, this.Sa = ta("failFast", !1, e), this.F = this.C = this.v = this.m = this.l = null, this.X = !0, this.xa = this.K = -1, this.Y = this.A = this.D = 0, this.Qa = ta("baseRetryDelayMs", 5e3, e), this.Za = ta("retryDelaySeedMs", 1e4, e), this.Ta = ta("forwardChannelMaxRetries", 2, e), this.va = ta("forwardChannelRequestTimeoutMs", 2e4, e), this.ma = e && e.xmlHttpFactory || void 0, this.Ua = e && e.Rb || void 0, this.Aa = e && e.useFetchStreams || !1, this.O = void 0, this.L = e && e.supportsCrossDomainXhr || !1, this.M = "", this.h = new ar(e && e.concurrentRequestLimit), this.Ba = new di(), this.S = e && e.fastHandshake || !1, this.R = e && e.encodeInitMessageHeaders || !1, this.S && this.R && (this.R = !1), this.Ra = e && e.Pb || !1, e && e.ua && this.j.ua(), e && e.forceLongPolling && (this.X = !1), this.aa = !this.S && this.X && e && e.detectBufferingProxy || !1, this.ia = void 0, e && e.longPollingTimeout && e.longPollingTimeout > 0 && (this.ia = e.longPollingTimeout), this.ta = void 0, this.T = 0, this.P = !1, this.ja = this.B = null;
	}
	e = na.prototype, e.ka = 8, e.I = 1, e.connect = function(e, t, n, r) {
		b(0), this.W = e, this.H = t || {}, n && r !== void 0 && (this.H.OSID = n, this.H.OAID = r), this.F = this.X, this.J = ba(this, null, this.W), oa(this);
	};
	function ra(e) {
		if (aa(e), e.I == 3) {
			var t = e.V++, n = hr(e.J);
			if (x(n, "SID", e.M), x(n, "RID", t), x(n, "TYPE", "terminate"), la(e, n), t = new gn(e, e.j, t), t.M = 2, t.A = yr(hr(n)), n = !1, a.navigator && a.navigator.sendBeacon) try {
				n = a.navigator.sendBeacon(t.A.toString(), "");
			} catch {}
			!n && a.Image && (new Image().src = t.A, n = !0), n || (t.g = xa(t.j, null), t.g.ea(t.A)), t.F = Date.now(), Tn(t);
		}
		ya(e);
	}
	function ia(e) {
		e.g &&= (pa(e), e.g.cancel(), null);
	}
	function aa(e) {
		ia(e), e.v &&= (a.clearTimeout(e.v), null), ha(e), e.h.cancel(), e.m &&= (typeof e.m == "number" && a.clearTimeout(e.m), null);
	}
	function oa(e) {
		if (!or(e.h) && !e.m) {
			e.m = !0;
			var t = e.Ea;
			ne || ae(), re ||= (ne(), !0), ie.add(t, e), e.D = 0;
		}
	}
	function sa(e, t) {
		return sr(e.h) >= e.h.j - +!!e.m ? !1 : e.m ? (e.i = t.G.concat(e.i), !0) : e.I == 1 || e.I == 2 || e.D >= (e.Sa ? 0 : e.Ta) ? !1 : (e.m = rn(c(e.Ea, e, t), _a(e, e.D)), e.D++, !0);
	}
	e.Ea = function(e) {
		if (this.m) {
			if (this.m = null, this.I == 1) {
				if (!e) {
					this.V = Math.floor(Math.random() * 1e5), e = this.V++;
					let i = new gn(this, this.j, e), a = this.o;
					if (this.U && (a ? (a = ge(a), ve(a, this.U)) : a = this.U), this.u !== null || this.R || (i.J = a, a = null), this.S) e: {
						for (var t = 0, n = 0; n < this.i.length; n++) {
							t: {
								var r = this.i[n];
								if ("__data__" in r.map && typeof (r = r.map.__data__) == "string") {
									r = r.length;
									break t;
								}
								r = void 0;
							}
							if (r === void 0) break;
							if ((t += r) > 4096) {
								t = n;
								break e;
							}
							if (t === 4096 || n === this.i.length - 1) {
								t = n + 1;
								break e;
							}
						}
						t = 1e3;
					}
					else t = 1e3;
					t = ua(this, i, t), n = hr(this.J), x(n, "RID", e), x(n, "CVER", 22), this.G && x(n, "X-HTTP-Session-Id", this.G), la(this, n), a && (this.R ? t = "headers=" + mn(_i(a)) + "&" + t : this.u && vi(n, this.u, a)), lr(this.h, i), this.Ra && x(n, "TYPE", "init"), this.S ? (x(n, "$req", t), x(n, "SID", "null"), i.U = !0, bn(i, n, null)) : bn(i, n, t), this.I = 2;
				}
			} else this.I == 3 && (e ? ca(this, e) : this.i.length == 0 || or(this.h) || ca(this));
		}
	};
	function ca(e, t) {
		var n = t ? t.l : e.V++;
		let r = hr(e.J);
		x(r, "SID", e.M), x(r, "RID", n), x(r, "AID", e.K), la(e, r), e.u && e.o && vi(r, e.u, e.o), n = new gn(e, e.j, n, e.D + 1), e.u === null && (n.J = e.o), t && (e.i = t.G.concat(e.i)), t = ua(e, n, 1e3), n.H = Math.round(e.va * .5) + Math.round(e.va * .5 * Math.random()), lr(e.h, n), bn(n, r, t);
	}
	function la(e, t) {
		e.H && he(e.H, function(e, n) {
			x(t, n, e);
		}), e.l && he({}, function(e, n) {
			x(t, n, e);
		});
	}
	function ua(e, t, n) {
		n = Math.min(e.i.length, n);
		let r = e.l ? c(e.l.Ka, e.l, e) : null;
		e: {
			var i = e.i;
			let t = -1;
			for (;;) {
				let e = ["count=" + n];
				t == -1 ? n > 0 ? (t = i[0].g, e.push("ofs=" + t)) : t = 0 : e.push("ofs=" + t);
				let c = !0;
				for (let l = 0; l < n; l++) {
					var a = i[l].g;
					let n = i[l].map;
					if ((a -= t) < 0) t = Math.max(0, i[l].g - 100), c = !1;
					else try {
						a = "req" + a + "_" || "";
						try {
							var s = n instanceof Map ? n : Object.entries(n);
							for (let [t, n] of s) {
								let r = n;
								o(n) && (r = ht(n)), e.push(a + t + "=" + encodeURIComponent(r));
							}
						} catch (t) {
							throw e.push(a + "type=_badmap"), t;
						}
					} catch {
						r && r(n);
					}
				}
				if (c) {
					s = e.join("&");
					break e;
				}
			}
			s = void 0;
		}
		return e = e.i.splice(0, n), t.G = e, s;
	}
	function da(e) {
		if (!e.g && !e.v) {
			e.Y = 1;
			var t = e.Da;
			ne || ae(), re ||= (ne(), !0), ie.add(t, e), e.A = 0;
		}
	}
	function fa(e) {
		return e.g || e.v || e.A >= 3 ? !1 : (e.Y++, e.v = rn(c(e.Da, e), _a(e, e.A)), e.A++, !0);
	}
	e.Da = function() {
		if (this.v = null, ma(this), this.aa && !(this.P || this.g == null || this.T <= 0)) {
			var e = 4 * this.T;
			this.j.info("BP detection timer enabled: " + e), this.B = rn(c(this.Wa, this), e);
		}
	}, e.Wa = function() {
		this.B && (this.B = null, this.j.info("BP detection timeout reached."), this.j.info("Buffering proxy detected and switch to long-polling!"), this.F = !1, this.P = !0, b(10), ia(this), ma(this));
	};
	function pa(e) {
		e.B != null && (a.clearTimeout(e.B), e.B = null);
	}
	function ma(e) {
		e.g = new gn(e, e.j, "rpc", e.Y), e.u === null && (e.g.J = e.o), e.g.P = 0;
		var t = hr(e.na);
		x(t, "RID", "rpc"), x(t, "SID", e.M), x(t, "AID", e.K), x(t, "CI", e.F ? "0" : "1"), !e.F && e.ia && x(t, "TO", e.ia), x(t, "TYPE", "xmlhttp"), la(e, t), e.u && e.o && vi(t, e.u, e.o), e.O && (e.g.H = e.O);
		var n = e.g;
		e = e.ba, n.M = 1, n.A = yr(hr(t)), n.u = null, n.R = !0, xn(n, e);
	}
	e.Va = function() {
		this.C != null && (this.C = null, ia(this), fa(this), b(19));
	};
	function ha(e) {
		e.C != null && (a.clearTimeout(e.C), e.C = null);
	}
	function ga(e, t) {
		var n = null;
		if (e.g == t) {
			ha(e), pa(e), e.g = null;
			var r = 2;
		} else if (cr(e.h, t)) n = t.G, ur(e.h, t), r = 1;
		else return;
		if (e.I != 0) {
			if (t.o) {
				if (r == 1) {
					n = t.u ? t.u.length : 0, t = Date.now() - t.F;
					var i = e.D;
					r = Tt(), ct(r, new nn(r, n)), oa(e);
				} else da(e);
			} else if ((i = t.m) == 3 || i == 0 && t.X > 0 || !(r == 1 && sa(e, t) || r == 2 && fa(e))) switch (n && n.length > 0 && (t = e.h, t.i = t.i.concat(n)), i) {
				case 1:
					va(e, 5);
					break;
				case 4:
					va(e, 10);
					break;
				case 3:
					va(e, 6);
					break;
				default: va(e, 2);
			}
		}
	}
	function _a(e, t) {
		let n = e.Qa + Math.floor(Math.random() * e.Za);
		return e.isActive() || (n *= 2), n * t;
	}
	function va(e, t) {
		if (e.j.info("Error code " + t), t == 2) {
			var n = c(e.bb, e), r = e.Ua;
			let t = !r;
			r = new mr(r || "//www.google.com/images/cleardot.gif"), a.location && a.location.protocol == "http" || gr(r, "https"), yr(r), t ? ci(r.toString(), n) : li(r.toString(), n);
		} else b(2);
		e.I = 0, e.l && e.l.pa(t), ya(e), aa(e);
	}
	e.bb = function(e) {
		e ? (this.j.info("Successfully pinged google.com"), b(2)) : (this.j.info("Failed to ping google.com"), b(1));
	};
	function ya(e) {
		if (e.I = 0, e.ja = [], e.l) {
			let t = dr(e.h);
			(t.length != 0 || e.i.length != 0) && (p(e.ja, t), p(e.ja, e.i), e.h.i.length = 0, f(e.i), e.i.length = 0), e.l.oa();
		}
	}
	function ba(e, t, n) {
		var r = n instanceof mr ? hr(n) : new mr(n);
		if (r.g != "") t && (r.g = t + "." + r.g), _r(r, r.u);
		else {
			var i = a.location;
			r = i.protocol, t = t ? t + "." + i.hostname : i.hostname, i = +i.port;
			let e = new mr(null);
			r && gr(e, r), t && (e.g = t), i && _r(e, i), n && (e.h = n), r = e;
		}
		return n = e.G, t = e.wa, n && t && x(r, n, t), x(r, "VER", e.ka), la(e, r), r;
	}
	function xa(e, t, n) {
		if (t && !e.L) throw Error("Can't create secondary domain capable XhrIo object.");
		return (t = e.Aa && !e.ma ? new C(new fi({ ab: n })) : new C(e.ma)).Fa(e.L), t;
	}
	e.isActive = function() {
		return !!this.l && this.l.isActive(this);
	};
	function Sa() {}
	e = Sa.prototype, e.ra = function() {}, e.qa = function() {}, e.pa = function() {}, e.oa = function() {}, e.isActive = function() {
		return !0;
	}, e.Ka = function() {};
	function Ca() {}
	Ca.prototype.g = function(e, t) {
		return new wa(e, t);
	};
	function wa(e, t) {
		st.call(this), this.g = new na(t), this.l = e, this.h = t && t.messageUrlParams || null, e = t && t.messageHeaders || null, t && t.clientProtocolHeaderRequired && (e ? e["X-Client-Protocol"] = "webchannel" : e = { "X-Client-Protocol": "webchannel" }), this.g.o = e, e = t && t.initMessageHeaders || null, t && t.messageContentType && (e ? e["X-WebChannel-Content-Type"] = t.messageContentType : e = { "X-WebChannel-Content-Type": t.messageContentType }), t && t.sa && (e ? e["X-WebChannel-Client-Profile"] = t.sa : e = { "X-WebChannel-Client-Profile": t.sa }), this.g.U = e, (e = t && t.Qb) && !le(e) && (this.g.u = e), this.A = t && t.supportsCrossDomainXhr || !1, this.v = t && t.sendRawJson || !1, (t &&= t.httpSessionIdParam) && !le(t) && (this.g.G = t, (e = this.h) !== null && t in e && (e = this.h, t in e && delete e[t])), this.j = new eo(this);
	}
	u(wa, st), wa.prototype.m = function() {
		this.g.l = this.j, this.A && (this.g.L = !0), this.g.connect(this.l, this.h || void 0);
	}, wa.prototype.close = function() {
		ra(this.g);
	}, wa.prototype.o = function(e) {
		var t = this.g;
		if (typeof e == "string") {
			var n = {};
			n.__data__ = e, e = n;
		} else this.v && (n = {}, n.__data__ = ht(e), e = n);
		t.i.push(new ir(t.Ya++, e)), t.I == 3 && oa(t);
	}, wa.prototype.N = function() {
		this.g.l = null, delete this.j, ra(this.g), delete this.g, wa.Z.N.call(this);
	};
	function Ta(e) {
		xt.call(this), e.__headers__ && (this.headers = e.__headers__, this.statusCode = e.__status__, delete e.__headers__, delete e.__status__);
		var t = e.__sm__;
		if (t) {
			e: {
				for (let n in t) {
					e = n;
					break e;
				}
				e = void 0;
			}
			(this.i = e) && (e = this.i, t = t !== null && e in t ? t[e] : void 0), this.data = t;
		} else this.data = e;
	}
	u(Ta, xt);
	function Ea() {
		St.call(this), this.status = 1;
	}
	u(Ea, St);
	function eo(e) {
		this.g = e;
	}
	u(eo, Sa), eo.prototype.ra = function() {
		ct(this.g, "a");
	}, eo.prototype.qa = function(e) {
		ct(this.g, new Ta(e));
	}, eo.prototype.pa = function(e) {
		ct(this.g, new Ea());
	}, eo.prototype.oa = function() {
		ct(this.g, "b");
	}, Ca.prototype.createWebChannel = Ca.prototype.g, wa.prototype.send = wa.prototype.o, wa.prototype.open = wa.prototype.m, wa.prototype.close = wa.prototype.close, lh = th.createWebChannelTransport = function() {
		return new Ca();
	}, ch = th.getStatEventTarget = function() {
		return Tt();
	}, sh = th.Event = Ct, oh = th.Stat = {
		jb: 0,
		mb: 1,
		nb: 2,
		Hb: 3,
		Mb: 4,
		Jb: 5,
		Kb: 6,
		Ib: 7,
		Gb: 8,
		Lb: 9,
		PROXY: 10,
		NOPROXY: 11,
		Eb: 12,
		Ab: 13,
		Bb: 14,
		zb: 15,
		Cb: 16,
		Db: 17,
		fb: 18,
		eb: 19,
		gb: 20
	}, un.NO_ERROR = 0, un.TIMEOUT = 8, un.HTTP_ERROR = 6, ah = th.ErrorCode = un, dn.COMPLETE = "complete", ih = th.EventType = dn, yt.EventType = bt, bt.OPEN = "a", bt.CLOSE = "b", bt.ERROR = "c", bt.MESSAGE = "d", st.prototype.listen = st.prototype.J, rh = th.WebChannel = yt, C.prototype.listenOnce = C.prototype.K, C.prototype.getLastError = C.prototype.Ha, C.prototype.getLastErrorCode = C.prototype.ya, C.prototype.getStatus = C.prototype.ca, C.prototype.getResponseJson = C.prototype.La, C.prototype.getResponseText = C.prototype.la, C.prototype.send = C.prototype.ea, C.prototype.setWithCredentials = C.prototype.Fa, nh = th.XhrIo = C;
}).apply(eh === void 0 ? typeof self < "u" ? self : typeof window < "u" ? window : {} : eh);
// node_modules/re2js/build/index.js
var w = class e {
	static FOLD_CASE = 1;
	static LITERAL = 2;
	static CLASS_NL = 4;
	static DOT_NL = 8;
	static ONE_LINE = 16;
	static NON_GREEDY = 32;
	static PERL_X = 64;
	static UNICODE_GROUPS = 128;
	static WAS_DOLLAR = 256;
	static LOOKBEHIND = 512;
	static MATCH_NL = e.CLASS_NL | e.DOT_NL;
	static PERL = e.CLASS_NL | e.ONE_LINE | e.PERL_X | e.UNICODE_GROUPS;
	static POSIX = 0;
	static UNANCHORED = 0;
	static ANCHOR_START = 1;
	static ANCHOR_BOTH = 2;
	static ANCHOR_POS = 3;
}, uh = {
	CASE_INSENSITIVE: 1,
	DOTALL: 2,
	MULTILINE: 4,
	DISABLE_UNICODE_GROUPS: 8,
	LONGEST_MATCH: 16,
	LOOKBEHINDS: 512
}, dh = 128, fh = new Int32Array(dh), ph = new Int32Array(dh), mh = 65535;
for (let e = 0; e < dh; e++) e >= 97 && e <= 122 ? fh[e] = e - 32 : fh[e] = e, e >= 65 && e <= 90 ? ph[e] = e + 32 : ph[e] = e;
var T = class {
	static CODES = Object.freeze({
		"\x07": 7,
		"\b": 8,
		"	": 9,
		"\n": 10,
		"\v": 11,
		"\f": 12,
		"\r": 13,
		" ": 32,
		"\"": 34,
		$: 36,
		"&": 38,
		"'": 39,
		"(": 40,
		")": 41,
		"*": 42,
		"+": 43,
		"-": 45,
		".": 46,
		0: 48,
		1: 49,
		2: 50,
		3: 51,
		4: 52,
		5: 53,
		6: 54,
		7: 55,
		8: 56,
		9: 57,
		":": 58,
		"<": 60,
		">": 62,
		"?": 63,
		A: 65,
		B: 66,
		C: 67,
		F: 70,
		P: 80,
		Q: 81,
		U: 85,
		Z: 90,
		"[": 91,
		"\\": 92,
		"]": 93,
		"^": 94,
		_: 95,
		"`": 96,
		a: 97,
		b: 98,
		f: 102,
		i: 105,
		m: 109,
		n: 110,
		r: 114,
		s: 115,
		t: 116,
		v: 118,
		x: 120,
		z: 122,
		"{": 123,
		"|": 124,
		"}": 125
	});
	static toUpperCase(e) {
		if (e < dh) return fh[e];
		let t = String.fromCodePoint(e).toUpperCase(), n = t.codePointAt(0) > mh ? 2 : 1;
		if (t.length > n) return e;
		let r = String.fromCodePoint(t.codePointAt(0)).toLowerCase(), i = r.codePointAt(0) > mh ? 2 : 1;
		return r.length > i || r.codePointAt(0) !== e ? e : t.codePointAt(0);
	}
	static toLowerCase(e) {
		if (e < dh) return ph[e];
		let t = String.fromCodePoint(e).toLowerCase(), n = t.codePointAt(0) > mh ? 2 : 1;
		if (t.length > n) return e;
		let r = String.fromCodePoint(t.codePointAt(0)).toUpperCase(), i = r.codePointAt(0) > mh ? 2 : 1;
		return r.length > i || r.codePointAt(0) !== e ? e : t.codePointAt(0);
	}
}, E = class {
	constructor(e, t = !1) {
		this.data = e, this.isStride1 = t, this.SIZE = t ? 2 : 3;
	}
	getLo(e) {
		return this.data[e * this.SIZE];
	}
	getHi(e) {
		return this.data[e * this.SIZE + 1];
	}
	getStride(e) {
		return this.isStride1 ? 1 : this.data[e * this.SIZE + 2];
	}
	get length() {
		return this.data.length / this.SIZE;
	}
}, hh = /* @__PURE__ */ new Uint8Array(256);
for (let e = 0; e < 64; e++) hh["ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-".charCodeAt(e)] = e;
var gh = (e) => {
	let t = [], n = 0, r = 0;
	for (let i = 0; i < e.length; i++) {
		let a = hh[e.charCodeAt(i)];
		n |= (a & 31) << r, a & 32 ? r += 5 : (t.push(n), r = n = 0);
	}
	return t;
}, D = (e, t) => {
	let n = gh(e), r = t ? n.length / 2 : n.length / 3, i = new Uint32Array(r * 3), a = 0, o = 0;
	for (let e = 0; e < r; e++) a += n[o++], i[e * 3] = a, a += n[o++], i[e * 3 + 1] = a, i[e * 3 + 2] = t ? 1 : n[o++];
	return i;
}, _h = (e) => {
	let t = gh(e), n = /* @__PURE__ */ new Map(), r = 0;
	for (let e = 0; e < t.length; e += 2) {
		r += t[e];
		let i = t[e + 1], a = i >>> 1 ^ -(i & 1);
		n.set(r, r + a);
	}
	return n;
}, vh = class {
	constructor(e) {
		this.initializer = e, this.cache = /* @__PURE__ */ new Map();
	}
	has(e) {
		return Object.hasOwn(this.initializer, e);
	}
	get(e) {
		if (this.cache.has(e)) return this.cache.get(e);
		let t = this.has(e) ? this.initializer[e]() : null;
		return this.cache.set(e, t), t;
	}
}, yh = class {
	static _CASE_ORBIT = null;
	static get CASE_ORBIT() {
		return this._CASE_ORBIT ||= _h("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC"), this._CASE_ORBIT;
	}
	static _Print = null;
	static get Print() {
		return this._Print ||= new E(D("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB", !1)), this._Print;
	}
	static CATEGORIES = new vh({
		C: () => new E(D("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB", !1)),
		Cc: () => new E(D("AfgDgB", !0)),
		Cf: () => new E(D("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB", !1)),
		Cn: () => new E(D("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB", !1)),
		Co: () => new E(D("gg4B-nGh4hc9--BD9--B", !0)),
		Cs: () => new E(D("gg2B--B", !0)),
		L: () => new E(D("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB", !1)),
		LC: () => new E(D("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB", !1)),
		Ll: () => new E(D("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB", !1)),
		Lm: () => new E(D("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB", !1)),
		Lo: () => new E(D("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB", !1)),
		Lt: () => new E(D("lOGDnB2sH2sHBGBJHBJHBNQQwBAB", !1)),
		Lu: () => new E(D("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB", !1)),
		M: () => new E(D("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB", !1)),
		Mc: () => new E(D("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB", !1)),
		Me: () => new E(D("okBBB1xF-wB-wBBCBCCBsshBCB", !1)),
		Mn: () => new E(D("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB", !1)),
		N: () => new E(D("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB", !1)),
		Nd: () => new E(D("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ", !0)),
		Nl: () => new E(D("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB", !1)),
		No: () => new E(D("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB", !1)),
		P: () => new E(D("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB", !1)),
		Pc: () => new E(D("-Cg-Hg-HBUU-u3BBBZCBwHAB", !1)),
		Pd: () => new E(D("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J", !1)),
		Pe: () => new E(D("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD", !1)),
		Pf: () => new E(D("7F+6H+6HEddpuDCCFDDQEE", !1)),
		Pi: () => new E(D("rFt7Ht7HDBBDaapuDCCFDDQEE", !1)),
		Po: () => new E(D("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB", !1)),
		Ps: () => new E(D("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB", !1)),
		S: () => new E(D("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB", !1)),
		Sc: () => new E(D("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC", !1)),
		Sk: () => new E(D("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB", !1)),
		Sm: () => new E(D("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB", !1)),
		So: () => new E(D("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB", !1)),
		Z: () => new E(D("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB", !1)),
		Zl: () => new E(D("ohIA", !0)),
		Zp: () => new E(D("phIA", !0)),
		Zs: () => new E(D("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB", !1)),
		ASCII_Hex_Digit: () => new E(D("wBJIFbF", !0)),
		Alphabetic: () => new E(D("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB", !1)),
		Dash: () => new E(D("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J", !1)),
		Emoji: () => new E(D("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB", !1)),
		Emoji_Component: () => new E(D("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB", !1)),
		Emoji_Modifier: () => new E(D("7-8DE", !0)),
		Emoji_Modifier_Base: () => new E(D("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB", !1)),
		Emoji_Presentation: () => new E(D("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB", !1)),
		Extended_Pictographic: () => new E(D("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB", !1)),
		Hex_Digit: () => new E(D("wBJIFbFq1-BJIFbF", !0)),
		Lowercase: () => new E(D("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB", !1)),
		Math: () => new E(D("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB", !1)),
		Quotation_Mark: () => new E(D("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB", !1)),
		Terminal_Punctuation: () => new E(D("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB", !1)),
		Uppercase: () => new E(D("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB", !1)),
		White_Space: () => new E(D("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB", !1))
	});
	static SCRIPTS = new vh({
		Adlam: () => new E(D("go6DrCFJFB", !0)),
		Ahom: () => new E(D("g4lCaDOFW", !0)),
		Anatolian_Hieroglyphs: () => new E(D("ggxCmS", !0)),
		Arabic: () => new E(D("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB", !1)),
		Armenian: () => new E(D("xpBlBDxBDCks9BE", !0)),
		Avestan: () => new E(D("g4iC1BEG", !0)),
		Balinese: () => new E(D("g4GsCCxB", !0)),
		Bamum: () => new E(D("g1pB3CpowB4R", !0)),
		Bassa_Vah: () => new E(D("w26CdDF", !0)),
		Batak: () => new E(D("g+GzBJD", !0)),
		Bengali: () => new E(D("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB", !1)),
		Beria_Erfe: () => new E(D("g17CYDY", !0)),
		Bhaiksuki: () => new E(D("ggnCICsBCNLc", !0)),
		Bopomofo: () => new E(D("qXB6wLqBxDf", !0)),
		Brahmi: () => new E(D("ggkCtCFjBKA", !0)),
		Braille: () => new E(D("ggK-H", !0)),
		Buginese: () => new E(D("gwGbDB", !0)),
		Buhid: () => new E(D("g6FT", !0)),
		Canadian_Aboriginal: () => new E(D("ggF-TxRlC7tgCP", !0)),
		Carian: () => new E(D("g1gCwB", !0)),
		Caucasian_Albanian: () => new E(D("wphCzBMA", !0)),
		Chakma: () => new E(D("gokC0BCR", !0)),
		Cham: () => new E(D("gwqB2BKNDJDD", !0)),
		Cherokee: () => new E(D("g9E1CDFz7lBvC", !0)),
		Chorasmian: () => new E(D("w9jCb", !0)),
		Common: () => new E(D("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB", !1)),
		Coptic: () => new E(D("ifNxkKzDGG", !0)),
		Cuneiform: () => new E(D("ggoC5cnDuDCEMjG", !0)),
		Cypriot: () => new E(D("ggiCFBDCCBqBBCBBEDD", !1)),
		Cypro_Minoan: () => new E(D("w8rCiD", !0)),
		Cyrillic: () => new E(D("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB", !1)),
		Deseret: () => new E(D("gghCvC", !0)),
		Devanagari: () => new E(D("goCwCFODZh7nBfhwcJ", !0)),
		Dives_Akuru: () => new E(D("gomCGBDDDBGBCBBCdBCBBDLBKJB", !1)),
		Dogra: () => new E(D("ggmC7B", !0)),
		Duployan: () => new E(D("ggvDqDGMEIIJDD", !0)),
		Egyptian_Hieroglyphs: () => new E(D("ggsC1iBL68D", !0)),
		Elbasan: () => new E(D("gohCnB", !0)),
		Elymaic: () => new E(D("g-jCW", !0)),
		Ethiopic: () => new E(D("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB", !1)),
		Garay: () => new E(D("gqjClBEcJB", !0)),
		Georgian: () => new E(D("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG", !1)),
		Glagolitic: () => new E(D("ggL-Ch9sDGCQDGCBCE", !0)),
		Gothic: () => new E(D("w5gCa", !0)),
		Grantha: () => new E(D("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB", !1)),
		Greek: () => new E(D("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB", !1)),
		Gujarati: () => new E(D("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB", !1)),
		Gunjala_Gondi: () => new E(D("grnCFCBCkBCBCFIJ", !0)),
		Gurmukhi: () => new E(D("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB", !1)),
		Gurung_Khema: () => new E(D("go4C5B", !0)),
		Han: () => new E(D("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB", !1)),
		Hangul: () => new E(D("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC", !0)),
		Hanifi_Rohingya: () => new E(D("gojCnBJJ", !0)),
		Hanunoo: () => new E(D("g5FU", !0)),
		Hatran: () => new E(D("gniCSCBGE", !0)),
		Hebrew: () => new E(D("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB", !1)),
		Hiragana: () => new E(D("hiM1CBHCBi7-C+IBTeeBBBulQAB", !1)),
		Imperial_Aramaic: () => new E(D("giiCVCI", !0)),
		Inherited: () => new E(D("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB", !1)),
		Inscriptional_Pahlavi: () => new E(D("g7iCSGH", !0)),
		Inscriptional_Parthian: () => new E(D("g6iCVDH", !0)),
		Javanese: () => new E(D("gsqBtCDJFB", !0)),
		Kaithi: () => new E(D("gkkCiCLA", !0)),
		Kannada: () => new E(D("gkDMCCCWCJCEDICCCDIBGCCDDJCC", !0)),
		Katakana: () => new E(D("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB", !1)),
		Kawi: () => new E(D("g4nCQCoBEc", !0)),
		Kayah_Li: () => new E(D("goqBtBCA", !0)),
		Kharoshthi: () => new E(D("gwiCDCBGHCCCcDCFJII", !0)),
		Khitan_Small_Script: () => new E(D("k-7C84G84GB0OBqBAB", !1)),
		Khmer: () => new E(D("g8F9CDJHJnPf", !0)),
		Khojki: () => new E(D("gwkCRCuB", !0)),
		Khudawadi: () => new E(D("w1kC6BGJ", !0)),
		Kirat_Rai: () => new E(D("gq7C5B", !0)),
		Lao: () => new E(D("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB", !1)),
		Latin: () => new E(D("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB", !1)),
		Lepcha: () => new E(D("ggH3BEOEC", !0)),
		Limbu: () => new E(D("goGeBCLBFLBFEEBKB", !1)),
		Linear_A: () => new E(D("gwhC2JKVLH", !0)),
		Linear_B: () => new E(D("gggCLCZCSCBCODNjB6D", !0)),
		Lisu: () => new E(D("wmpBvBx1eA", !0)),
		Lycian: () => new E(D("g0gCc", !0)),
		Lydian: () => new E(D("gpiCZGA", !0)),
		Mahajani: () => new E(D("wqkCmB", !0)),
		Makasar: () => new E(D("g3nCY", !0)),
		Malayalam: () => new E(D("goDMCCCyBCCCFFPDZ", !0)),
		Mandaic: () => new E(D("giCbDA", !0)),
		Manichaean: () => new E(D("g2iCmBFL", !0)),
		Marchen: () => new E(D("wjnCfDVCN", !0)),
		Masaram_Gondi: () => new E(D("gonCGBCBBCrBBECCBCCBHBJJB", !1)),
		Medefaidrin: () => new E(D("gy7C6C", !0)),
		Meetei_Mayek: () => new E(D("g3qBWqGtBDJ", !0)),
		Mende_Kikakui: () => new E(D("gg6DkGDP", !0)),
		Meroitic_Cursive: () => new E(D("gtiCXFTDtB", !0)),
		Meroitic_Hieroglyphs: () => new E(D("gsiCf", !0)),
		Miao: () => new E(D("g47CqCF4BIQ", !0)),
		Modi: () => new E(D("gwlCkCMJ", !0)),
		Mongolian: () => new E(D("ggGBBDCCBSBH4CBIqBB2t-BMB", !1)),
		Mro: () => new E(D("gy6CeCJFB", !0)),
		Multani: () => new E(D("g0kCGBCCCBCBCOBCKB", !1)),
		Myanmar: () => new E(D("ggE-EhqmBeiDfxibT", !0)),
		Nabataean: () => new E(D("gkiCeJI", !0)),
		Nag_Mundari: () => new E(D("wm5DpB", !0)),
		Nandinagari: () => new E(D("gtmCHDtBDK", !0)),
		New_Tai_Lue: () => new E(D("gsGrBFZHKEB", !0)),
		Newa: () => new E(D("gglC7CCE", !0)),
		Nko: () => new E(D("g+B6BDC", !0)),
		Nushu: () => new E(D("h-7CvsQvsQBqMB", !1)),
		Nyiakeng_Puachue_Hmong: () => new E(D("go4DsBENDJFB", !0)),
		Ogham: () => new E(D("g0Fc", !0)),
		Ol_Chiki: () => new E(D("wiHvB", !0)),
		Ol_Onal: () => new E(D("wu5DqBFA", !0)),
		Old_Hungarian: () => new E(D("gkjCyBOyBIF", !0)),
		Old_Italic: () => new E(D("g4gCjBKC", !0)),
		Old_North_Arabian: () => new E(D("g0iCf", !0)),
		Old_Permic: () => new E(D("w6gCqB", !0)),
		Old_Persian: () => new E(D("g9gCjBFN", !0)),
		Old_Sogdian: () => new E(D("g4jCnB", !0)),
		Old_South_Arabian: () => new E(D("gziCf", !0)),
		Old_Turkic: () => new E(D("ggjCoC", !0)),
		Old_Uyghur: () => new E(D("w7jCZ", !0)),
		Oriya: () => new E(D("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR", !0)),
		Osage: () => new E(D("wlhCjBFjB", !0)),
		Osmanya: () => new E(D("gkhCdDJ", !0)),
		Pahawh_Hmong: () => new E(D("g46ClCLJCGCUGS", !0)),
		Palmyrene: () => new E(D("gjiCf", !0)),
		Pau_Cin_Hau: () => new E(D("g2mC4B", !0)),
		Phags_Pa: () => new E(D("giqB3B", !0)),
		Phoenician: () => new E(D("goiCbEA", !0)),
		Psalter_Pahlavi: () => new E(D("g8iCRIDNG", !0)),
		Rejang: () => new E(D("wpqBjBMA", !0)),
		Runic: () => new E(D("g1FqCEK", !0)),
		Samaritan: () => new E(D("ggCtBDO", !0)),
		Saurashtra: () => new E(D("gkqBlCJL", !0)),
		Sharada: () => new E(D("gskC-ChsCH", !0)),
		Shavian: () => new E(D("wihCvB", !0)),
		Siddham: () => new E(D("gslC1BDlB", !0)),
		Sidetic: () => new E(D("gqiCZ", !0)),
		SignWriting: () => new E(D("gg2DrUQECO", !0)),
		Sinhala: () => new E(D("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB", !1)),
		Sogdian: () => new E(D("w5jCpB", !0)),
		Sora_Sompeng: () => new E(D("wmkCYIJ", !0)),
		Soyombo: () => new E(D("wymCyC", !0)),
		Sundanese: () => new E(D("g8G-BhIH", !0)),
		Sunuwar: () => new E(D("g+mChBPJ", !0)),
		Syloti_Nagri: () => new E(D("ggqBsB", !0)),
		Syriac: () => new E(D("g4BNC7BDCxIK", !0)),
		Tagalog: () => new E(D("g4FVKA", !0)),
		Tagbanwa: () => new E(D("g7FMCCCB", !0)),
		Tai_Le: () => new E(D("wqGdDE", !0)),
		Tai_Tham: () => new E(D("gxG+BCcDKHJHN", !0)),
		Tai_Viet: () => new E(D("g0qBiCZE", !0)),
		Tai_Yo: () => new E(D("g25DeCVJB", !0)),
		Takri: () => new E(D("g0lC5BHJ", !0)),
		Tamil: () => new E(D("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB", !1)),
		Tangsa: () => new E(D("wz6CuCCJ", !0)),
		Tangut: () => new E(D("g-7CgBgBB+3GBhQeBiDyDB", !1)),
		Telugu: () => new E(D("ggDMCCCWCPDICCCDIBCCCBDDDJII", !0)),
		Thaana: () => new E(D("g8BxB", !0)),
		Thai: () => new E(D("hwD5BGb", !0)),
		Tibetan: () => new E(D("g4DnCCjBFmBCjBCOCGFB", !0)),
		Tifinagh: () => new E(D("wpL3BIBPA", !0)),
		Tirhuta: () => new E(D("gklCnCJJ", !0)),
		Todhri: () => new E(D("guhCzB", !0)),
		Tolong_Siki: () => new E(D("wtnCrBFJ", !0)),
		Toto: () => new E(D("w04De", !0)),
		Tulu_Tigalari: () => new E(D("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB", !1)),
		Ugaritic: () => new E(D("g8gCdCA", !0)),
		Unknown: () => new E(D("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB", !1)),
		Vai: () => new E(D("gopBrJ", !0)),
		Vithkuqi: () => new E(D("wrhCKCOCGCBCKCOCGCB", !0)),
		Wancho: () => new E(D("g24D5BGA", !0)),
		Warang_Citi: () => new E(D("glmCyCNA", !0)),
		Yezidi: () => new E(D("g0jCpBCCDB", !0)),
		Yi: () => new E(D("ggoBskBE2B", !0)),
		Zanabazar_Square: () => new E(D("gwmCnC", !0))
	});
	static FOLD_CATEGORIES = new vh({
		L: () => new E(D("laA", !0)),
		LC: () => new E(D("laA", !0)),
		Ll: () => new E(D("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB", !1)),
		Lt: () => new E(D("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB", !1)),
		Lu: () => new E(D("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB", !1)),
		M: () => new E(D("5cgBgBlgHAB", !1)),
		Mn: () => new E(D("5cgBgBlgHAB", !1)),
		Emoji: () => new E(D("8mJA", !0)),
		Extended_Pictographic: () => new E(D("8mJA", !0)),
		Lowercase: () => new E(D("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB", !1)),
		Math: () => new E(D("ycGDCHHFMMDDDCHHFAB", !1)),
		Uppercase: () => new E(D("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB", !1))
	});
	static FOLD_SCRIPT = new vh({
		Common: () => new E(D("8cgBgB", !1)),
		Greek: () => new E(D("1FwUwU", !1)),
		Inherited: () => new E(D("5cgBgBlgHAB", !1))
	});
}, bh = null, O = class e {
	static MAX_RUNE = 1114111;
	static RUNE_ERROR = 65533;
	static isUnsearchable(t) {
		return t === e.RUNE_ERROR || t >= e.MIN_HIGH_SURROGATE && t <= e.MAX_LOW_SURROGATE;
	}
	static MAX_ASCII = 127;
	static MAX_LATIN1 = 255;
	static MAX_BMP = 65535;
	static MIN_FOLD = 65;
	static MAX_FOLD = 125251;
	static MIN_HIGH_SURROGATE = 55296;
	static MAX_HIGH_SURROGATE = 56319;
	static MIN_LOW_SURROGATE = 56320;
	static MAX_LOW_SURROGATE = 57343;
	static MIN_SUPPLEMENTARY_CODE_POINT = 65536;
	static is32(e, t) {
		let n = 0, r = e.length;
		for (; n < r;) {
			let i = n + Math.floor((r - n) / 2), a = e.getLo(i), o = e.getHi(i);
			if (a <= t && t <= o) {
				let n = e.getStride(i);
				return (t - a) % n === 0;
			}
			t < a ? r = i : n = i + 1;
		}
		return !1;
	}
	static is(t, n) {
		if (n <= e.MAX_LATIN1) {
			for (let e = 0; e < t.length; e++) {
				if (n > t.getHi(e)) continue;
				let r = t.getLo(e);
				if (n < r) return !1;
				let i = t.getStride(e);
				return (n - r) % i === 0;
			}
			return !1;
		}
		return t.length > 0 && n >= t.getLo(0) && e.is32(t, n);
	}
	static isPrint(t) {
		return t <= e.MAX_LATIN1 ? t >= 32 && t < e.MAX_ASCII || t >= 161 && t !== 173 : e.is(yh.Print, t);
	}
	static simpleFold(t) {
		if (yh.CASE_ORBIT.has(t)) return yh.CASE_ORBIT.get(t);
		if (t <= e.MAX_ASCII) {
			let e = T.toLowerCase(t);
			return e === t ? T.toUpperCase(t) : e;
		}
		return t;
	}
	static foldOrbits() {
		if (bh === null) {
			let t = Array.from(yh.CASE_ORBIT.keys());
			for (let n = 0; n <= e.MAX_ASCII; n++) yh.CASE_ORBIT.has(n) || t.push(n);
			let n = t.filter((t) => e.simpleFold(t) !== t).sort((e, t) => e - t), r = new Int32Array(n.length + 1), i = [];
			for (let t = 0; t < n.length; t++) {
				r[t] = i.length;
				for (let r = e.simpleFold(n[t]); r !== n[t]; r = e.simpleFold(r)) i.push(r);
			}
			r[n.length] = i.length, bh = {
				runes: Int32Array.from(n),
				start: r,
				partners: Int32Array.from(i)
			};
		}
		return bh;
	}
	static equalsIgnoreCase(t, n) {
		if (t === n) return !0;
		if (t < 0 || n < 0) return !1;
		if (t <= e.MAX_ASCII && n <= e.MAX_ASCII) return 65 <= t && t <= 90 && (t |= 32), 65 <= n && n <= 90 && (n |= 32), t === n;
		for (let r = e.simpleFold(t); r !== t; r = e.simpleFold(r)) if (r === n) return !0;
		return !1;
	}
}, xh = class extends Error {
	constructor(e) {
		super(e), this.name = "RE2JSException";
	}
}, k = class extends xh {
	constructor(e, t = null) {
		let n = `error parsing regexp: ${e}`;
		t && (n += `: \`${t}\``), super(n), this.name = "RE2JSSyntaxException", this.message = n, this.error = e, this.input = t;
	}
	getDescription() {
		return this.error;
	}
	getPattern() {
		return this.input;
	}
}, Sh = class extends xh {
	constructor(e) {
		super(e), this.name = "RE2JSCompileException";
	}
}, Ch = class extends xh {
	constructor(e) {
		super(e), this.name = "RE2JSGroupException";
	}
}, wh = class extends xh {
	constructor(e) {
		super(e), this.name = "RE2JSFlagsException";
	}
}, Th = class extends xh {
	constructor(e) {
		super(e), this.name = "RE2JSInternalException";
	}
}, Eh = 256, eg = new Uint8Array(Eh);
for (let e = 0; e < Eh; e++) eg[e] = +(97 <= e && e <= 122 || 65 <= e && e <= 90 || 48 <= e && e <= 57 || e === 95);
var tg = null, ng = null, A = class e {
	static METACHARACTERS = "\\.+*?()|[]{}^$";
	static EMPTY_BEGIN_LINE = 1;
	static EMPTY_END_LINE = 2;
	static EMPTY_BEGIN_TEXT = 4;
	static EMPTY_END_TEXT = 8;
	static EMPTY_WORD_BOUNDARY = 16;
	static EMPTY_NO_WORD_BOUNDARY = 32;
	static EMPTY_ALL = -1;
	static emptyInts() {
		return [];
	}
	static isString(e) {
		if (typeof e == "string") return !0;
		if (typeof e != "object" || !e || Object.prototype.toString.call(e) !== "[object String]") return !1;
		try {
			return String.prototype.valueOf.call(e), !0;
		} catch {
			return !1;
		}
	}
	static typeName(e) {
		return e === null || typeof e != "object" && typeof e != "function" ? e === null ? "null" : typeof e : Object.prototype.toString.call(e).slice(8, -1);
	}
	static describe(t) {
		return typeof t == "number" || typeof t == "string" ? `${t}` : e.typeName(t);
	}
	static checkPattern(t) {
		if (!e.isString(t)) throw TypeError(`The pattern must be a string, not ${e.typeName(t)} (RE2JS.translateRegExp() converts a RegExp)`);
	}
	static checkStringInput(t) {
		if (e.checkInput(t), !e.isString(t)) throw TypeError("The input must be a string here, not a byte array (bytes are UTF-8)");
	}
	static checkInput(t) {
		if (!e.isString(t) && !e.isByteArray(t)) throw TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${e.typeName(t)}`);
	}
	static toBytes(t) {
		if (!Array.isArray(t)) return t;
		e.checkLength(t.length);
		let n = new Uint8Array(t.length);
		for (let r = 0; r < t.length; r++) {
			let i = t[r];
			n[r] = typeof i == "number" ? i : e.toByte(i, r);
		}
		return n;
	}
	static toByte(t, n) {
		try {
			return Number(t);
		} catch {
			throw TypeError(`A byte array holds numbers: the element at ${n} is ${e.typeName(t)}`);
		}
	}
	static toText(e) {
		return typeof e == "string" ? e : String.prototype.valueOf.call(e);
	}
	static MAX_INPUT_LENGTH = 0x7fffffff;
	static checkLength(t) {
		if (t > e.MAX_INPUT_LENGTH) throw RangeError(`The input is too long: ${t} bytes, and at most ${e.MAX_INPUT_LENGTH} can be searched`);
	}
	static checkString(t, n) {
		if (!e.isString(t)) throw TypeError(`${n} must be a string, not ${e.typeName(t)}`);
	}
	static checkReplacement(t) {
		if (typeof t != "function" && !e.isString(t)) throw TypeError(`The replacement must be a string or a function, not ${e.typeName(t)}`);
	}
	static checkFlags(e) {
		let t = uh.MULTILINE | uh.DOTALL | uh.CASE_INSENSITIVE | uh.DISABLE_UNICODE_GROUPS | uh.LONGEST_MATCH | uh.LOOKBEHINDS;
		if (!Number.isInteger(e) || (e & t) !== e) throw new wh("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS");
	}
	static isByteArray(e) {
		return Array.isArray(e) || ArrayBuffer.isView(e) && Object.prototype.toString.call(e) === "[object Uint8Array]";
	}
	static isalnum(e) {
		return T.CODES[0] <= e && e <= T.CODES[9] || T.CODES.a <= e && e <= T.CODES.z || T.CODES.A <= e && e <= T.CODES.Z;
	}
	static unhex(e) {
		return T.CODES[0] <= e && e <= T.CODES[9] ? e - T.CODES[0] : T.CODES.a <= e && e <= T.CODES.f ? e - T.CODES.a + 10 : T.CODES.A <= e && e <= T.CODES.F ? e - T.CODES.A + 10 : -1;
	}
	static escapeRune(t) {
		let n = "";
		if (O.isPrint(t)) e.METACHARACTERS.indexOf(String.fromCodePoint(t)) >= 0 && (n += "\\"), n += String.fromCodePoint(t);
		else switch (t) {
			case T.CODES["\""]:
				n += "\\\"";
				break;
			case T.CODES["\\"]:
				n += "\\\\";
				break;
			case T.CODES["	"]:
				n += "\\t";
				break;
			case T.CODES["\n"]:
				n += "\\n";
				break;
			case T.CODES["\r"]:
				n += "\\r";
				break;
			case T.CODES["\b"]:
				n += "\\b";
				break;
			case T.CODES["\f"]:
				n += "\\f";
				break;
			default: {
				let e = t.toString(16);
				t < 256 ? (n += "\\x", e.length === 1 && (n += "0"), n += e) : n += `\\x{${e}}`;
			}
		}
		return n;
	}
	static stringToRunes(e) {
		let t = String(e), n = [], r = 0;
		for (; r < t.length;) {
			let e = t.codePointAt(r);
			n.push(e), r += e > O.MAX_BMP ? 2 : 1;
		}
		return new Int32Array(n);
	}
	static runeToString(e) {
		return String.fromCodePoint(e);
	}
	static isWordRune(e) {
		return e < Eh && eg[e] === 1;
	}
	static emptyOpContext(t, n) {
		let r = 0;
		return t < 0 && (r |= e.EMPTY_BEGIN_TEXT | e.EMPTY_BEGIN_LINE), t === 10 && (r |= e.EMPTY_BEGIN_LINE), n < 0 && (r |= e.EMPTY_END_TEXT | e.EMPTY_END_LINE), n === 10 && (r |= e.EMPTY_END_LINE), e.isWordRune(t) === e.isWordRune(n) ? r |= e.EMPTY_NO_WORD_BOUNDARY : r |= e.EMPTY_WORD_BOUNDARY, r;
	}
	static quoteMeta(t) {
		return e.checkString(t, "The text to quote"), e.toText(t).split("").map((t) => e.METACHARACTERS.indexOf(t) >= 0 ? `\\${t}` : t).join("");
	}
	static charCount(e) {
		return e > O.MAX_BMP ? 2 : 1;
	}
	static toArray(e) {
		let t = e.length, n = Array(t);
		for (let r = 0; r < t; r++) n[r] = e[r];
		return n;
	}
	static stringToUtf8ByteArray(e) {
		if (globalThis.TextEncoder) return (tg ||= new TextEncoder()).encode(e);
		{
			let t = [], n = 0;
			for (let r = 0; r < e.length; r++) {
				let i = e.charCodeAt(r);
				i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = i >> 6 | 192, t[n++] = i & 63 | 128) : (i & 64512) === O.MIN_HIGH_SURROGATE && r + 1 < e.length && (e.charCodeAt(r + 1) & 64512) === O.MIN_LOW_SURROGATE ? (i = O.MIN_SUPPLEMENTARY_CODE_POINT + ((i & 1023) << 10) + (e.charCodeAt(++r) & 1023), t[n++] = i >> 18 | 240, t[n++] = i >> 12 & 63 | 128, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128) : (t[n++] = i >> 12 | 224, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128);
			}
			return t;
		}
	}
	static utf8ByteArrayToString(e) {
		if (globalThis.TextDecoder) {
			ng ||= new TextDecoder("utf-8");
			let t = e instanceof Uint8Array ? e : new Uint8Array(e);
			return ng.decode(t);
		}
		{
			let t = [], n = 0, r = 0;
			for (; n < e.length;) {
				let i = e[n++];
				if (i < 128) t[r++] = String.fromCharCode(i);
				else if (i > 191 && i < 224) {
					let a = e[n++];
					t[r++] = String.fromCharCode((i & 31) << 6 | a & 63);
				} else if (i > 239 && i < 365) {
					let a = e[n++], o = e[n++], s = e[n++], c = ((i & 7) << 18 | (a & 63) << 12 | (o & 63) << 6 | s & 63) - O.MIN_SUPPLEMENTARY_CODE_POINT;
					t[r++] = String.fromCharCode(O.MIN_HIGH_SURROGATE + (c >> 10)), t[r++] = String.fromCharCode(O.MIN_LOW_SURROGATE + (c & 1023));
				} else {
					let a = e[n++], o = e[n++];
					t[r++] = String.fromCharCode((i & 15) << 12 | (a & 63) << 6 | o & 63);
				}
			}
			return t.join("");
		}
	}
}, rg = (e = [], t = 0) => {
	let n = Object.create(null);
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = t + r;
		n[i] = a, n[a] = i;
	}
	return Object.freeze(n);
}, ig = class e {
	static Encoding = rg(["UTF_16", "UTF_8"]);
	getEncoding() {
		throw Error("not implemented");
	}
	asCharSequence() {
		throw Error("not implemented");
	}
	asBytes() {
		throw Error("not implemented");
	}
	asGiven() {
		throw Error("not implemented");
	}
	length() {
		throw Error("not implemented");
	}
	isUTF8Encoding() {
		return this.getEncoding() === e.Encoding.UTF_8;
	}
	isUTF16Encoding() {
		return this.getEncoding() === e.Encoding.UTF_16;
	}
}, ag = class extends ig {
	constructor(e = null) {
		super(), this.given = e, this.bytes = A.toBytes(e), this.bytes !== null && A.checkLength(this.bytes.length);
	}
	asGiven() {
		return this.given;
	}
	getEncoding() {
		return ig.Encoding.UTF_8;
	}
	asCharSequence() {
		return A.utf8ByteArrayToString(this.bytes);
	}
	asBytes() {
		return this.bytes;
	}
	length() {
		return this.bytes.length;
	}
}, og = class extends ig {
	constructor(e = null) {
		super(), this.charSequence = e;
	}
	asGiven() {
		return this.charSequence;
	}
	getEncoding() {
		return ig.Encoding.UTF_16;
	}
	asCharSequence() {
		return this.charSequence;
	}
	asBytes() {
		return A.stringToUtf8ByteArray(this.charSequence.toString());
	}
	length() {
		return this.charSequence.length;
	}
}, sg = class {
	static utf16(e) {
		return A.checkStringInput(e), new og(A.toText(e));
	}
	static utf8(e) {
		return A.checkInput(e), A.isByteArray(e) ? new ag(e) : new ag(A.stringToUtf8ByteArray(A.toText(e)));
	}
}, cg = class {
	static EOF() {
		return -8;
	}
	constructor() {
		this.start = 0, this.end = 0, this.contextEnd = 0;
	}
	canCheckPrefix() {
		return !0;
	}
	endPos() {
		return this.end - this.start;
	}
	indexOfString() {
		return -1;
	}
	indexOfAnyString() {
		return -1;
	}
	prefixLength() {
		return 0;
	}
}, lg = class e extends cg {
	static RUNE_ERROR_STEP = O.RUNE_ERROR << 3 | 1;
	constructor(e, t = 0, n = e.length, r = n) {
		super(), A.checkLength(n), this.bytes = e, this.start = t, this.end = n, this.contextEnd = r;
	}
	indexOfString(e, t) {
		let n = e.bytes;
		if (n.length === 0) return t;
		let r = this.indexOf(this.bytes, n, this.start + t);
		return r !== -1 && r <= this.end - n.length ? r - this.start : -1;
	}
	indexOfAnyString(e, t) {
		let n = e.automaton8(), r = n.searchUTF8(this.bytes, this.start + t, this.end);
		return r < 0 ? -1 : Math.max(t, r - n.maxLength - this.start);
	}
	step(t) {
		if ((t += this.start) >= this.end) return cg.EOF();
		let n = this.bytes[t] & 255;
		if (n < 128) return n << 3 | 1;
		let r, i, a = 128, o = 191;
		if (n >= 194 && n <= 223) r = 2, i = n & 31;
		else if (n >= 224 && n <= 239) r = 3, i = n & 15, n === 224 ? a = 160 : n === 237 && (o = 159);
		else if (n >= 240 && n <= 244) r = 4, i = n & 7, n === 240 ? a = 144 : n === 244 && (o = 143);
		else return e.RUNE_ERROR_STEP;
		if (t + r > this.end) return e.RUNE_ERROR_STEP;
		let s = this.bytes[t + 1] & 255;
		if (s < a || s > o) return e.RUNE_ERROR_STEP;
		if (i = i << 6 | s & 63, r > 2) {
			let n = this.bytes[t + 2] & 255;
			if ((n & 192) != 128) return e.RUNE_ERROR_STEP;
			if (i = i << 6 | n & 63, r > 3) {
				let n = this.bytes[t + 3] & 255;
				if ((n & 192) != 128) return e.RUNE_ERROR_STEP;
				i = i << 6 | n & 63;
			}
		}
		return i << 3 | r;
	}
	index(e, t) {
		t += this.start;
		let n = this.indexOf(this.bytes, e.prefixUTF8, t);
		return n < 0 ? n : n - t;
	}
	context(e) {
		e += this.start;
		let t = -1;
		if (e > this.start && e <= this.end) {
			let n = e - 1;
			if ((t = this.bytes[n--] & 255) >= 128) {
				let r = e - 4;
				for (r < this.start && (r = this.start); n >= r && (this.bytes[n] & 192) == 128;) n--;
				n < this.start && (n = this.start);
				let i = this.step(n - this.start);
				t = n + (i & 7) === e ? i >> 3 : O.RUNE_ERROR;
			}
		}
		let n = -1;
		if (e < this.end) n = this.step(e - this.start) >> 3;
		else if (e < this.contextEnd) {
			let t = this.bytes[e] & 255;
			n = t < 128 ? t : O.RUNE_ERROR;
		}
		return A.emptyOpContext(t, n);
	}
	indexOf(e, t, n = 0) {
		let r = t.length;
		if (r === 0) return n <= this.end ? n : -1;
		let i = t[0], a = this.end - r, o = typeof e.indexOf == "function", s = n;
		for (; s <= a;) {
			if (o) {
				if ((s = e.indexOf(i, s)) === -1 || s > a) return -1;
			} else {
				for (; s <= a && e[s] !== i;) s++;
				if (s > a) return -1;
			}
			let n = !0;
			for (let i = 1; i < r; i++) if (e[s + i] !== t[i]) {
				n = !1;
				break;
			}
			if (n) return s;
			s++;
		}
		return -1;
	}
	prefixLength(e) {
		return e.prefixUTF8.length;
	}
}, ug = class extends cg {
	constructor(e, t = 0, n = e.length, r = n) {
		super(), this.charSequence = e, this.start = t, this.end = n, this.contextEnd = r;
	}
	indexOfString(e, t) {
		let n = this.charSequence.indexOf(e.str, this.start + t);
		return n !== -1 && n <= this.end - e.str.length ? n - this.start : -1;
	}
	indexOfAnyString(e, t) {
		let n = e.automaton16(), r = n.searchUTF16(this.charSequence, this.start + t, this.end);
		return r < 0 ? -1 : Math.max(t, r - n.maxLength - this.start);
	}
	step(e) {
		if ((e += this.start) >= this.end) return cg.EOF();
		let t = this.charSequence.charCodeAt(e);
		if (t < O.MIN_HIGH_SURROGATE || t > O.MAX_HIGH_SURROGATE || e + 1 >= this.end) return t << 3 | 1;
		let n = this.charSequence.charCodeAt(e + 1);
		return n >= O.MIN_LOW_SURROGATE && n <= O.MAX_LOW_SURROGATE ? (t - O.MIN_HIGH_SURROGATE) * 1024 + (n - O.MIN_LOW_SURROGATE) + O.MIN_SUPPLEMENTARY_CODE_POINT << 3 | 2 : t << 3 | 1;
	}
	index(e, t) {
		t += this.start;
		let n = this.charSequence.indexOf(e.prefix, t);
		return n < 0 || n > this.end - e.prefix.length ? -1 : n - t;
	}
	context(e) {
		e += this.start;
		let t = e > this.start && e <= this.end ? this.charSequence.charCodeAt(e - 1) : -1, n = e < this.contextEnd ? this.charSequence.charCodeAt(e) : -1;
		return A.emptyOpContext(t, n);
	}
	prefixLength(e) {
		return e.prefix.length;
	}
}, j = class {
	static fromUTF8(e, t = 0, n = e.length, r = n) {
		return new lg(A.toBytes(e), t, n, r);
	}
	static fromUTF16(e, t = 0, n = void 0, r = void 0) {
		return A.checkStringInput(e), e = A.toText(e), n ??= e.length, new ug(e, t, n, r ?? n);
	}
}, dg = class e {
	static MAX_REPLACER_ARGS = 65535;
	static quoteReplacement(e, t = !1) {
		return A.checkString(e, "The text to quote"), e = A.toText(e), t ? e.indexOf("\\") < 0 && e.indexOf("$") < 0 ? e : e.split("").map((e) => {
			let t = e.codePointAt(0);
			return t === T.CODES["\\"] || t === T.CODES.$ ? `\\${e}` : e;
		}).join("") : e.indexOf("$") < 0 ? e : e.split("").map((e) => e.codePointAt(0) === T.CODES.$ ? "$$" : e).join("");
	}
	constructor(e, t) {
		if (e === null) throw Error("pattern is null");
		this.patternInput = e;
		let n = this.patternInput.re2();
		this.patternGroupCount = n.numberOfCapturingGroups(), this.groups = [], this.namedGroups = n.namedGroups, this.hasNamedGroups = Object.keys(this.namedGroups).length > 0, this.numberOfInstructions = n.numberOfInstructions(), this.lookbehindState = null, this.prefilterState = null, t instanceof ig ? this.resetMatcherInput(t) : A.isByteArray(t) ? this.resetMatcherInput(sg.utf8(t)) : this.resetMatcherInput(sg.utf16(t));
	}
	pattern() {
		return this.patternInput;
	}
	reset() {
		return this.prefilterState !== null && this.prefilterState.reset(), this.rewind();
	}
	rewind() {
		return this.matcherInputLength = this.matcherInput.length(), this.appendPos = 0, this.hasMatch = !1, this.hasGroups = !1, this.anchorFlag = w.UNANCHORED, this;
	}
	resetMatcherInput(e) {
		if (e === null) throw Error("input is null");
		return e instanceof ig || (e = A.isByteArray(e) ? sg.utf8(e) : sg.utf16(e)), this.matcherInput = e, this.lookbehindState === null ? this.lookbehindState = this.patternInput.re2().createLookbehindState() : this.lookbehindState.reset(), this.prefilterState !== null && this.prefilterState.reset(), this.rewind(), this;
	}
	start(e = 0) {
		if (A.isString(e)) {
			e = A.toText(e);
			let t = this.namedGroups[e];
			if (!Number.isFinite(t)) throw new Ch(`group '${e}' not found`);
			e = t;
		}
		return this.loadGroup(e), this.groups[2 * e];
	}
	end(e = 0) {
		if (A.isString(e)) {
			e = A.toText(e);
			let t = this.namedGroups[e];
			if (!Number.isFinite(t)) throw new Ch(`group '${e}' not found`);
			e = t;
		}
		return this.loadGroup(e), this.groups[2 * e + 1];
	}
	programSize() {
		return this.numberOfInstructions;
	}
	group(e = 0) {
		if (A.isString(e)) {
			e = A.toText(e);
			let t = this.namedGroups[e];
			if (!Number.isFinite(t)) throw new Ch(`group '${e}' not found`);
			e = t;
		}
		let t = this.start(e), n = this.end(e);
		return t < 0 && n < 0 ? null : this.substring(t, n);
	}
	getNamedGroups() {
		if (!this.hasMatch) throw new Ch("perhaps no match attempted");
		let e = Object.create(null);
		for (let t of Object.keys(this.namedGroups)) e[t] = this.group(t);
		return e;
	}
	groupCount() {
		return this.patternGroupCount;
	}
	loadGroup(e) {
		if (!Number.isInteger(e) || e < 0 || e > this.patternGroupCount) throw new Ch(`Group index out of bounds: ${A.describe(e)}`);
		if (!this.hasMatch) throw new Ch("perhaps no match attempted");
		if (e === 0 || this.hasGroups) return;
		let t = this.patternInput.re2().submatches(this.matcherInput, this.groups[0], this.groups[1], this.matcherInputLength, this.anchorFlag, 1 + this.patternGroupCount, this.lookbehindState);
		if (t === null) throw new Ch("inconsistency in matching group data");
		this.groups = t, this.hasGroups = !0;
	}
	matches() {
		return this.genMatch(0, w.ANCHOR_BOTH);
	}
	lookingAt() {
		return this.genMatch(0, w.ANCHOR_START);
	}
	find(e = null) {
		if (e !== null) {
			if (!Number.isInteger(e) || e < 0 || e > this.matcherInputLength) throw new Ch(`start index out of bounds: ${A.describe(e)}`);
			return this.rewind(), this.genMatch(e, 0);
		}
		if (e = 0, this.hasMatch && (e = this.groups[1], this.groups[0] === this.groups[1])) {
			let t = (this.matcherInput.isUTF16Encoding() ? j.fromUTF16(this.matcherInput.asCharSequence(), 0, this.matcherInputLength) : j.fromUTF8(this.matcherInput.asBytes(), 0, this.matcherInputLength)).step(e);
			t < 0 ? e++ : e += t & 7;
		}
		return this.genMatch(e, w.UNANCHORED);
	}
	genMatch(e, t) {
		e > 0 && this.prefilterState === null && (this.prefilterState = this.patternInput.re2().createPrefilterState());
		let n = this.patternInput.re2().matchMachineInput(this.matcherInput, e, this.matcherInputLength, t, 1, this.lookbehindState, this.prefilterState);
		return n[0] ? (this.groups = n[1], this.hasMatch = !0, this.hasGroups = this.patternGroupCount === 0, this.anchorFlag = t, !0) : (this.hasMatch = !1, !1);
	}
	substring(e, t) {
		return this.matcherInput.isUTF8Encoding() ? A.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e, t)) : this.matcherInput.asCharSequence().substring(e, t).toString();
	}
	inputLength() {
		return this.matcherInputLength;
	}
	appendReplacement(e, t = !1) {
		typeof e != "string" && (A.checkString(e, "The replacement"), e = A.toText(e));
		let n = "", r = this.start(), i = this.end();
		return this.appendPos < r && (n += this.substring(this.appendPos, r)), this.appendPos = i, n += t ? this.appendReplacementInternalJava(e) : this.appendReplacementInternalJs(e);
	}
	appendReplacementInternalJava(e) {
		let t = "", n = 0, r = e.length, i = 0;
		for (; i < r;) {
			let a = e.codePointAt(i);
			if (a === T.CODES["\\"]) {
				if (n < i && (t += e.substring(n, i)), ++i >= r) throw new Ch("character to be escaped is missing");
				n = i, i++;
			} else if (a === T.CODES.$) {
				if (n < i && (t += e.substring(n, i)), i + 1 >= r) throw new Ch("Illegal group reference: group index is missing");
				let a = e.codePointAt(i + 1);
				if (T.CODES[0] <= a && a <= T.CODES[9]) {
					let o = a - T.CODES[0], s = i + 2;
					for (; s < r; s++) {
						let t = e.codePointAt(s);
						if (t < T.CODES[0] || t > T.CODES[9] || o * 10 + t - T.CODES[0] > this.patternGroupCount) break;
						o = o * 10 + t - T.CODES[0];
					}
					if (o > this.patternGroupCount) throw new Ch(`n > number of groups: ${o}`);
					let c = this.group(o);
					c !== null && (t += c), n = i = s;
				} else if (a === T.CODES["{"]) {
					let a = i + 2;
					for (; a < r && e.codePointAt(a) !== T.CODES["}"];) a++;
					if (a >= r) throw new Ch("named capture group is missing trailing '}'");
					let o = e.substring(i + 2, a), s = this.group(o);
					s !== null && (t += s), n = i = a + 1;
				} else throw new Ch("Illegal group reference");
			} else i++;
		}
		return n < r && (t += e.substring(n, r)), t;
	}
	appendReplacementInternalJs(e) {
		let t = (e) => e >= 48 && e <= 57, n = this.patternGroupCount, r = "", i = 0, a = !1;
		for (; i < e.length;) {
			let o = e.indexOf("$", i);
			if (o < 0) break;
			r += e.substring(i, o), i = o;
			let s = e.charCodeAt(i + 1);
			if (s === T.CODES.$) r += "$", i += 2;
			else if (s === T.CODES["&"]) r += this.group(0), i += 2;
			else if (s === T.CODES["`"]) r += this.substring(0, this.start(0)), i += 2;
			else if (s === T.CODES["'"]) r += this.substring(this.end(0), this.matcherInputLength), i += 2;
			else if (t(s)) {
				let a = 1, o = s - 48, c = e.charCodeAt(i + 2);
				if (t(c) && o * 10 + c - 48 <= n && (a = 2, o = o * 10 + c - 48), o >= 1 && o <= n) {
					let e = this.group(o);
					e !== null && (r += e);
				} else r += e.substring(i, i + 1 + a);
				i += 1 + a;
			} else if (s === T.CODES["<"] && this.hasNamedGroups) {
				let t = a ? -1 : e.indexOf(">", i + 2);
				if (t < 0) a = !0, r += "$<", i += 2;
				else {
					let n = e.substring(i + 2, t);
					if (Object.hasOwn(this.namedGroups, n)) {
						let e = this.group(n);
						e !== null && (r += e);
					}
					i = t + 1;
				}
			} else r += "$", i += 1;
		}
		return r + e.substring(i);
	}
	appendTail() {
		return this.substring(this.appendPos, this.matcherInputLength);
	}
	replaceAll(e, t = !1) {
		return this.replace(e, !0, t);
	}
	replaceFirst(e, t = !1) {
		return this.replace(e, !1, t);
	}
	replace(t, n = !0, r = !1) {
		A.checkReplacement(t);
		let i = "";
		this.reset();
		let a = typeof t == "function", o = a ? "" : A.toText(t), s = null;
		if (a) {
			if (this.groupCount() >= e.MAX_REPLACER_ARGS) throw new Ch("Too many capture groups to safely invoke replacer function");
			s = this.matcherInput.isUTF8Encoding() ? this.matcherInput.asGiven() : this.matcherInput.asCharSequence();
		}
		for (; this.find() && (i += a ? this.appendReplacementFunc(t, s) : this.appendReplacement(o, r), n););
		return i += this.appendTail();
	}
	appendReplacementFunc(e, t) {
		let n = "", r = this.start(), i = this.end();
		this.appendPos < r && (n += this.substring(this.appendPos, r)), this.appendPos = i;
		let a = this.matchArray();
		return a.push(r, t), this.hasNamedGroups && a.push(this.namedGroupsObject()), n += String(e(...a));
	}
	matchArray() {
		let e = [this.group(0)];
		for (let t = 1; t <= this.patternGroupCount; t++) {
			let n = this.group(t);
			e.push(n === null ? void 0 : n);
		}
		return e;
	}
	namedGroupsObject() {
		if (!this.hasNamedGroups) return;
		let e = this.getNamedGroups();
		for (let t in e) e[t] === null && (e[t] = void 0);
		return e;
	}
}, M = class e {
	static ALT = 1;
	static ALT_MATCH = 2;
	static CAPTURE = 3;
	static EMPTY_WIDTH = 4;
	static FAIL = 5;
	static MATCH = 6;
	static NOP = 7;
	static RUNE = 8;
	static RUNE1 = 9;
	static RUNE_ANY = 10;
	static RUNE_ANY_NOT_NL = 11;
	static LB_WRITE = 12;
	static LB_CHECK = 13;
	static isRuneOp(t) {
		return e.RUNE <= t && t <= e.RUNE_ANY_NOT_NL;
	}
	static escapeRunes(e) {
		let t = "\"";
		for (let n of e) t += A.escapeRune(n);
		return t += "\"";
	}
	constructor(e) {
		this.op = e, this.out = 0, this.arg = 0, this.runes = /* @__PURE__ */ new Int32Array(), this.next = null;
	}
	matchRune(e) {
		if (this.runes.length === 1) {
			let t = this.runes[0];
			return (this.arg & w.FOLD_CASE) === 0 ? e === t : O.equalsIgnoreCase(t, e);
		}
		let t = this.runes.length;
		if (t === 0) return !1;
		if (t === 2 || t === 4 || t === 6 || t === 8) {
			for (let n = 0; n < t; n += 2) {
				if (e < this.runes[n]) return !1;
				if (e <= this.runes[n + 1]) return !0;
			}
			return !1;
		}
		let n = 0, r = t >> 1;
		for (; r > 1;) {
			let t = r >> 1;
			n += this.runes[n + t << 1] <= e ? t : 0, r -= t;
		}
		n += +(this.runes[n << 1] <= e);
		let i = n - 1;
		return i >= 0 && e <= this.runes[i << 1 | 1];
	}
	matchRunePos(e) {
		if (this.runes.length === 1) {
			let t = this.runes[0];
			return (this.arg & w.FOLD_CASE) === 0 ? e === t ? 0 : -1 : O.equalsIgnoreCase(t, e) ? 0 : -1;
		}
		let t = this.runes.length;
		if (t === 0) return -1;
		if (t === 2 || t === 4 || t === 6 || t === 8) {
			for (let n = 0; n < t; n += 2) {
				if (e < this.runes[n]) return -1;
				if (e <= this.runes[n + 1]) return Math.floor(n / 2);
			}
			return -1;
		}
		let n = 0, r = t >> 1;
		for (; r > 1;) {
			let t = r >> 1;
			n += this.runes[n + t << 1] <= e ? t : 0, r -= t;
		}
		n += +(this.runes[n << 1] <= e);
		let i = n - 1;
		return i >= 0 && e <= this.runes[i << 1 | 1] ? i : -1;
	}
	toString() {
		switch (this.op) {
			case e.ALT: return `alt -> ${this.out}, ${this.arg}`;
			case e.ALT_MATCH: return `altmatch -> ${this.out}, ${this.arg}`;
			case e.CAPTURE: return `cap ${this.arg} -> ${this.out}`;
			case e.EMPTY_WIDTH: return `empty ${this.arg} -> ${this.out}`;
			case e.MATCH: return `match${this.arg === 0 ? "" : ` ${this.arg}`}`;
			case e.FAIL: return "fail";
			case e.NOP: return `nop -> ${this.out}`;
			case e.LB_WRITE: return `lbwrite ${this.arg} -> ${this.out}`;
			case e.LB_CHECK: return `lbcheck ${this.arg} -> ${this.out}`;
			case e.RUNE: return this.runes === null ? "rune <null>" : [
				"rune ",
				e.escapeRunes(this.runes),
				(this.arg & w.FOLD_CASE) === 0 ? "" : "/i",
				" -> ",
				this.out
			].join("");
			case e.RUNE1: return `rune1 ${e.escapeRunes(this.runes)} -> ${this.out}`;
			case e.RUNE_ANY: return `any -> ${this.out}`;
			case e.RUNE_ANY_NOT_NL: return `anynotnl -> ${this.out}`;
			default: throw Error("unhandled case in Inst.toString");
		}
	}
}, fg = class e {
	constructor(e) {
		this.sparse = new Int32Array(e), this.densePcs = new Int32Array(e), this.denseCaps = null, this.threadOf = new Int32Array(e), this.threads = 0, this.size = 0, this.ncap = 0, this.mainThreads = 0;
	}
	static INITIAL_THREADS = 32;
	init(t) {
		this.ncap = t;
		let n = Math.min(this.densePcs.length, e.INITIAL_THREADS) * t;
		(!this.denseCaps || this.denseCaps.length < n) && (this.denseCaps = new Int32Array(n));
	}
	growCaps(e) {
		let t = this.densePcs.length * this.ncap, n = new Int32Array(Math.min(t, Math.max(e, 2 * this.denseCaps.length)));
		n.set(this.denseCaps), this.denseCaps = n;
	}
	contains(e) {
		let t = this.sparse[e];
		return t < this.size && this.densePcs[t] === e;
	}
	isEmpty() {
		return this.size === 0;
	}
	add(e) {
		let t = this.size++;
		return this.sparse[e] = t, this.densePcs[t] = e, t;
	}
	clear() {
		this.size = 0, this.threads = 0, this.mainThreads = 0;
	}
	toString() {
		let e = "{";
		for (let t = 0; t < this.size; t++) t !== 0 && (e += ", "), e += this.densePcs[t];
		return e += "}";
	}
}, pg = class {
	constructor(e) {
		this.pos = -1, this.pcs = new Int32Array(e.numInst()), this.size = 0, this.lbTable = new Int32Array(e.numLb + 1);
	}
	reset() {
		this.pos = -1, this.size = 0;
	}
}, mg = class e {
	static MAX_LOOP_COPY = 32;
	static fromRE2(t) {
		let n = new e();
		return n.prog = t.prog, n.re2 = t, n.q0 = new fg(n.prog.numInst()), n.q1 = new fg(n.prog.numInst()), n.addStack = new Int32Array(2 * (n.prog.numInst() + 1)), n.matched = !1, n.matchcap = new Int32Array(n.prog.numCap < 2 ? 2 : n.prog.numCap), n.ncap = 0, n;
	}
	constructor() {
		this.prog = null, this.re2 = null, this.q0 = null, this.q1 = null, this.addStack = null, this.matched = !1, this.matchcap = null, this.ncap = 0, this.lbTable = null;
	}
	init(e) {
		this.ncap = e, e > this.matchcap.length ? this.matchcap = new Int32Array(e).fill(-1) : this.matchcap.fill(-1), this.q0.init(e), this.q1.init(e), this.prog.numLb > 0 && ((!this.lbTable || this.lbTable.length < this.prog.numLb + 1) && (this.lbTable = new Int32Array(this.prog.numLb + 1)), this.lbTable.fill(-1));
	}
	submatches() {
		return this.ncap === 0 ? A.emptyInts() : A.toArray(this.matchcap.subarray(0, this.ncap));
	}
	match(e, t, n, r = null) {
		let i = this.re2.cond;
		if (i === A.EMPTY_ALL || (n === w.ANCHOR_START || n === w.ANCHOR_BOTH) && t !== 0) return !1;
		this.matched = !1, this.matchcap.fill(-1);
		let a = this.prog.numLb > 0, o = t, s = t, c = !1;
		a && (r !== null && r.pos >= 0 && r.pos <= t ? (s = r.pos, c = !0) : s = 0);
		let l = a && r !== null, u = this.q0, d = this.q1, f = e.step(s), p = f >> 3, m = f & 7, h = -1, g = 0;
		f !== cg.EOF() && (f = e.step(s + m), h = f >> 3, g = f & 7);
		let _ = e.context(s);
		for (a && (c ? this.restoreLookbehinds(r, u, _) : this.spawnLookbehinds(u, s, _));;) {
			if (u.mainThreads === 0) {
				if ((i & A.EMPTY_BEGIN_TEXT) !== 0 && s !== 0 || n !== w.UNANCHORED && s > o || this.matched) break;
				if (this.prog.numLb === 0 && u.isEmpty() && this.re2.prefix.length !== 0 && h !== this.re2.prefixRune && e.canCheckPrefix()) {
					let t = e.index(this.re2, s);
					if (t < 0) break;
					s += t, f = e.step(s), p = f >> 3, m = f & 7, f = e.step(s + m), h = f >> 3, g = f & 7, _ = e.context(s);
				}
			}
			s >= o && (l &&= (this.saveLookbehinds(r, u, s), !1), this.matched || s !== o && n !== w.UNANCHORED || (this.ncap > 0 && (this.matchcap[0] = s), this.add(u, this.prog.start, s, this.matchcap, 0, _)));
			let t = s + m;
			if (_ = e.context(t), this.step(u, d, s, t, p, _, n, s === e.endPos()), m === 0 || this.ncap === 0 && this.matched) break;
			s += m, p = h, m = g, p !== -1 && (f = e.step(s + m), h = f >> 3, g = f & 7);
			let a = u;
			u = d, d = a;
		}
		return u.clear(), d.clear(), this.matched;
	}
	matchSet(e, t, n) {
		let r = this.re2.cond;
		if (r === A.EMPTY_ALL || (n === w.ANCHOR_START || n === w.ANCHOR_BOTH) && t !== 0) return [];
		let i = this.prog.numLb > 0 ? 0 : t, a = t, o = this.q0, s = this.q1, c = e.step(i), l = c >> 3, u = c & 7, d = -1, f = 0;
		c !== cg.EOF() && (c = e.step(i + u), d = c >> 3, f = c & 7);
		let p = i === 0 ? A.emptyOpContext(-1, l) : e.context(i), m = /* @__PURE__ */ new Set();
		for (this.prog.numLb > 0 && this.spawnLookbehinds(o, i, p); o.mainThreads !== 0 || ((r & A.EMPTY_BEGIN_TEXT) === 0 || i === 0) && (n !== w.ANCHOR_START && n !== w.ANCHOR_BOTH || i === 0);) {
			(i === 0 || n === w.UNANCHORED) && i >= a && this.add(o, this.prog.start, i, this.matchcap, 0, p);
			let t = i + u;
			p = e.context(t);
			for (let r = 0; r < o.size; r++) {
				let a = o.densePcs[r], c = this.prog.inst[a];
				if (c.op !== M.MATCH && !M.isRuneOp(c.op)) continue;
				let u = o.threadOf[r] * this.ncap, d = !1;
				switch (c.op) {
					case M.MATCH:
						if (n === w.ANCHOR_BOTH && i !== e.endPos()) break;
						m.add(c.arg);
						break;
					case M.RUNE:
						d = c.matchRune(l);
						break;
					case M.RUNE1:
						d = l === c.runes[0];
						break;
					case M.RUNE_ANY:
						d = !0;
						break;
					case M.RUNE_ANY_NOT_NL:
						d = l !== 10;
						break;
					default: continue;
				}
				d && this.add(s, c.out, t, o.denseCaps, u, p);
			}
			if (o.clear(), u === 0) break;
			i += u, l = d, u = f, l !== -1 && (c = e.step(i + u), d = c >> 3, f = c & 7);
			let r = o;
			o = s, s = r;
		}
		return s.clear(), Array.from(m).sort((e, t) => e - t);
	}
	step(e, t, n, r, i, a, o, s) {
		let c = this.re2.longest;
		for (let l = 0; l < e.size; l++) {
			let u = e.densePcs[l], d = this.prog.inst[u];
			if (d.op !== M.MATCH && !M.isRuneOp(d.op)) continue;
			let f = e.threadOf[l] * this.ncap;
			if (c && this.matched && this.ncap > 0 && this.matchcap[0] < e.denseCaps[f]) continue;
			let p = !1;
			switch (d.op) {
				case M.MATCH:
					if (o === w.ANCHOR_BOTH && !s) break;
					this.ncap > 0 && (!c || !this.matched || this.matchcap[1] < n) && (e.denseCaps[f + 1] = n, this.copyCaps(this.matchcap, 0, e.denseCaps, f)), c || (e.size = 0), this.matched = !0;
					break;
				case M.RUNE:
					p = d.matchRune(i);
					break;
				case M.RUNE1:
					p = i === d.runes[0];
					break;
				case M.RUNE_ANY:
					p = !0;
					break;
				case M.RUNE_ANY_NOT_NL:
					p = i !== 10;
					break;
				default: continue;
			}
			p && this.add(t, d.out, r, e.denseCaps, f, a);
		}
		e.clear();
	}
	spawnLookbehinds(e, t, n) {
		for (let r = 0; r < this.prog.lbStarts.length; r++) this.add(e, this.prog.lbStarts[r], t, this.matchcap, 0, n);
	}
	restoreLookbehinds(e, t, n) {
		this.lbTable.set(e.lbTable);
		for (let r = 0; r < e.size; r++) this.add(t, e.pcs[r], e.pos, this.matchcap, 0, n);
	}
	saveLookbehinds(e, t, n) {
		let r = 0;
		for (let n = 0; n < t.size; n++) {
			let i = t.densePcs[n];
			this.prog.lbInst[i] === 1 && M.isRuneOp(this.prog.inst[i].op) && (e.pcs[r++] = i);
		}
		e.size = r, e.pos = n, e.lbTable.set(this.lbTable);
	}
	copyCaps(t, n, r, i) {
		let a = this.ncap;
		if (a > e.MAX_LOOP_COPY) t.set(r.subarray(i, i + a), n);
		else for (let e = 0; e < a; e++) t[n + e] = r[i + e];
	}
	add(e, t, n, r, i, a) {
		let o = this.addStack, s = 0;
		for (;;) {
			for (; t !== 0 && !e.contains(t);) {
				let c = e.add(t), l = this.prog.inst[t];
				switch (l.op) {
					case M.FAIL:
						t = 0;
						break;
					case M.ALT:
					case M.ALT_MATCH:
						o[s++] = l.arg, o[s++] = 0, t = l.out;
						break;
					case M.EMPTY_WIDTH:
						t = (l.arg & ~a) === 0 ? l.out : 0;
						break;
					case M.NOP:
						t = l.out;
						break;
					case M.CAPTURE:
						l.arg < this.ncap && (o[s++] = -l.arg - 1, o[s++] = r[i + l.arg], r[i + l.arg] = n), t = l.out;
						break;
					case M.LB_WRITE:
						this.lbTable[Math.abs(l.arg)] = n, t = l.out;
						break;
					case M.LB_CHECK:
						t = l.arg > 0 ? this.lbTable[l.arg] === n ? l.out : 0 : this.lbTable[-l.arg] === n ? 0 : l.out;
						break;
					case M.MATCH:
					case M.RUNE:
					case M.RUNE1:
					case M.RUNE_ANY:
					case M.RUNE_ANY_NOT_NL:
						if (this.prog.lbInst[t] === 0 && e.mainThreads++, this.ncap > 0) {
							let t = e.threads * this.ncap;
							e.threadOf[c] = e.threads++, t + this.ncap > e.denseCaps.length && e.growCaps(t + this.ncap), this.copyCaps(e.denseCaps, t, r, i);
						}
						t = 0;
						break;
					default: throw new Th("unhandled");
				}
			}
			if (s === 0) return;
			s -= 2;
			let c = o[s];
			c < 0 ? (r[i - c - 1] = o[s + 1], t = 0) : t = c;
		}
	}
}, hg = (e, t, n) => {
	let r = -0x7ee3623b;
	for (let t = 0; t < e.length; t++) r ^= e[t], r = Math.imul(r, 16777619);
	r ^= t, r = Math.imul(r, 16777619);
	for (let e = 0; e < n.length; e++) r ^= n[e], r = Math.imul(r, 16777619);
	return r;
}, gg = (e, t) => {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}, _g = (e, t, n, r) => e.flag === n && gg(e.nfaStates, t) && gg(e.matchIDs, r), vg = [], yg = -1, bg = class {
	constructor(e, t, n) {
		this.nfaStates = e, this.flag = t, this.isMatch = (t & xg.FLAG_MATCH) !== 0, this.matchIDs = n, this.next = null, this.nextAnchored = null;
	}
}, xg = class e {
	static FLAG_EMPTY_MASK = 255;
	static FLAG_MATCH = 256;
	static FLAG_LAST_WORD = 512;
	static FLAG_NEED_SHIFT = 16;
	static STATE_OVERHEAD = 150;
	static ARRAY_OVERHEAD = 40;
	static ELEMENT_SIZE = 8;
	static TABLE_OVERHEAD = 48;
	static PROGRESS_PER_STATE = 10;
	constructor(e, t = 8388608) {
		this.prog = e, this.maxMem = t, this.stateCache = /* @__PURE__ */ new Map(), this.stateCount = 0, this.startStates = /* @__PURE__ */ new Map(), this.failed = !1;
		for (let t = 0; t < e.numInst(); t++) {
			let n = e.getInst(t).op;
			if (n === M.LB_WRITE || n === M.LB_CHECK) {
				this.failed = !0;
				break;
			}
		}
		this.computeRuneClasses(), this.stateBudget = t, this.memBudget = t;
	}
	computeRuneClasses() {
		let e = /* @__PURE__ */ new Set(), t = (t, n) => {
			e.add(t), e.add(n + 1);
		};
		for (let e = 0; e < this.prog.numInst(); e++) {
			let n = this.prog.getInst(e);
			switch (n.op) {
				case M.RUNE:
				case M.RUNE1:
					if (n.runes.length === 1) {
						if (t(n.runes[0], n.runes[0]), (n.arg & w.FOLD_CASE) !== 0) for (let e = O.simpleFold(n.runes[0]); e !== n.runes[0]; e = O.simpleFold(e)) t(e, e);
					} else for (let e = 0; e < n.runes.length; e += 2) t(n.runes[e], n.runes[e + 1]);
					break;
				case M.RUNE_ANY_NOT_NL:
					t(10, 10);
					break;
				case M.EMPTY_WIDTH: (n.arg & (A.EMPTY_BEGIN_LINE | A.EMPTY_END_LINE)) !== 0 && t(10, 10), (n.arg & (A.EMPTY_WORD_BOUNDARY | A.EMPTY_NO_WORD_BOUNDARY)) !== 0 && (t(48, 57), t(65, 90), t(95, 95), t(97, 122));
			}
		}
		e.delete(0), this.classBounds = Int32Array.from(e).sort(), this.numClasses = this.classBounds.length + 1;
		let n = new Int32Array(O.MAX_LATIN1 + 1);
		for (let e = 0; e <= O.MAX_LATIN1; e++) n[e] = this.searchClass(e);
		this.latin1Class = n;
	}
	runeClass(e) {
		return e <= O.MAX_LATIN1 ? this.latin1Class[e] : this.searchClass(e);
	}
	searchClass(e) {
		let t = this.classBounds, n = 0, r = t.length;
		for (; n < r;) {
			let i = n + r >> 1;
			t[i] <= e ? n = i + 1 : r = i;
		}
		return n;
	}
	closure(e, t) {
		let n = /* @__PURE__ */ new Set(), r = Array.from(e), i = 0;
		for (; r.length > 0;) {
			let e = r.pop();
			if (e === 0 || n.has(e)) continue;
			n.add(e);
			let a = this.prog.getInst(e);
			switch (a.op) {
				case M.ALT:
				case M.ALT_MATCH:
					r.push(a.out), r.push(a.arg);
					break;
				case M.NOP:
				case M.CAPTURE:
					r.push(a.out);
					break;
				case M.EMPTY_WIDTH: i |= a.arg, (a.arg & ~t) === 0 && r.push(a.out);
			}
		}
		return {
			pcs: Array.from(n).sort((e, t) => e - t),
			needflags: i
		};
	}
	getState(t, n, r) {
		let i = hg(t, n, r), a = this.stateCache.get(i);
		if (a instanceof bg) {
			if (_g(a, t, n, r)) return a;
		} else if (a !== void 0) {
			for (let e = 0; e < a.length; e++) if (_g(a[e], t, n, r)) return a[e];
		}
		let o = e.stateCost(t, r);
		if (this.memBudget < o) return null;
		this.memBudget -= o;
		let s = new bg(t, n, r);
		return a === void 0 ? this.stateCache.set(i, s) : a instanceof bg ? this.stateCache.set(i, [a, s]) : a.push(s), this.stateCount++, s;
	}
	static stateCost(t, n) {
		let r = n.length === 0 ? 0 : e.ARRAY_OVERHEAD + e.ELEMENT_SIZE * n.length;
		return e.STATE_OVERHEAD + e.ELEMENT_SIZE * t.length + r;
	}
	*cachedStates() {
		for (let e of this.stateCache.values()) e instanceof bg ? yield e : yield* e;
	}
	makeState(t, n, r) {
		let i = this.closure(t, n & e.FLAG_EMPTY_MASK), a = n;
		return i.needflags === 0 && (a &= e.FLAG_MATCH), a |= i.needflags << e.FLAG_NEED_SHIFT, this.getState(i.pcs, a, r);
	}
	allocTable(t, n) {
		let r = this.numClasses + 1, i = e.TABLE_OVERHEAD + e.ELEMENT_SIZE * r;
		if (this.memBudget < i) return null;
		this.memBudget -= i;
		let a = Array(r).fill(null);
		return n === w.UNANCHORED ? t.next = a : t.nextAnchored = a, a;
	}
	clearCache() {
		this.stateCache.clear(), this.stateCount = 0, this.startStates.clear(), this.memBudget = this.stateBudget;
	}
	resetCache(e) {
		return this.clearCache(), this.getState(e.nfaStates, e.flag, e.matchIDs);
	}
	step(t, n, r, i) {
		let a = i === w.UNANCHORED ? t.next : t.nextAnchored;
		if (a !== null) {
			let e = a[n];
			if (e !== null) return e;
		} else if ((a = this.allocTable(t, i)) === null) return null;
		let o = t.flag >>> e.FLAG_NEED_SHIFT, s = t.flag & e.FLAG_EMPTY_MASK, c = s, l = 0;
		r === 10 && (c |= A.EMPTY_END_LINE, l |= A.EMPTY_BEGIN_LINE), r === yg && (c |= A.EMPTY_END_LINE | A.EMPTY_END_TEXT);
		let u = (t.flag & e.FLAG_LAST_WORD) !== 0, d = r !== yg && A.isWordRune(r);
		c |= d === u ? A.EMPTY_NO_WORD_BOUNDARY : A.EMPTY_WORD_BOUNDARY;
		let f = t.nfaStates;
		(c & ~s & o) !== 0 && (f = this.closure(f, c).pcs);
		let p = [], m = !1, h = vg;
		for (let e = 0; e < f.length; e++) {
			let t = this.prog.getInst(f[e]);
			t.op === M.MATCH ? (m || (m = !0, h = []), h.push(t.arg)) : r !== yg && M.isRuneOp(t.op) && t.matchRune(r) && p.push(t.out);
		}
		h.length > 1 && h.sort((e, t) => e - t), i === w.UNANCHORED && r !== yg && p.push(this.prog.start);
		let g = l;
		m && (g |= e.FLAG_MATCH), d && (g |= e.FLAG_LAST_WORD);
		let _ = this.makeState(p, g, h);
		return _ === null ? null : (a[n] = _, _);
	}
	start(t, n) {
		let r = t.context(n), i;
		if ((r & A.EMPTY_BEGIN_TEXT) !== 0) i = A.EMPTY_BEGIN_TEXT | A.EMPTY_BEGIN_LINE;
		else if ((r & A.EMPTY_BEGIN_LINE) !== 0) i = A.EMPTY_BEGIN_LINE;
		else {
			let a = t.step(n), o = a >= 0 && A.isWordRune(a >> 3);
			i = (r & A.EMPTY_WORD_BOUNDARY) !== 0 === o ? 0 : e.FLAG_LAST_WORD;
		}
		let a = this.startStates.get(i);
		if (a === void 0) {
			if ((a = this.makeState([this.prog.start], i, vg)) === null && (this.clearCache(), (a = this.makeState([this.prog.start], i, vg)) === null)) return null;
			this.startStates.set(i, a);
		}
		return a;
	}
	stepOrReset(t, n, r, i, a, o) {
		let s = this.step(t, n, r, i);
		if (s !== null) return s;
		if (o.resetPos >= 0 && a - o.resetPos < e.PROGRESS_PER_STATE * this.stateCount) return null;
		o.resetPos = a;
		let c = this.resetCache(t);
		return c === null ? null : s = this.step(c, n, r, i);
	}
	run(e, t, n, r, i) {
		let a = e.endPos(), o = this.latin1Class, s = n === w.UNANCHORED, c = { resetPos: -1 }, l = t;
		for (; l < a;) {
			let t = e.step(l), a = t >> 3, u = t & 7;
			if (u === 0) break;
			let d = a <= O.MAX_LATIN1 ? o[a] : this.runeClass(a), f = s && r.next !== null ? r.next[d] : null;
			if (f === null && (f = this.stepOrReset(r, d, a, n, l, c)) === null) return null;
			if ((r = f).isMatch && i(r, !1)) return !0;
			if (!s && r.nfaStates.length === 0) return !1;
			l += u;
		}
		return (r = this.stepOrReset(r, this.numClasses, yg, n, l, c)) === null ? null : r.isMatch && i(r, !0);
	}
	match(e, t, n) {
		if (this.failed) return null;
		if ((n === w.ANCHOR_START || n === w.ANCHOR_BOTH) && t !== 0) return !1;
		let r = this.start(e, t);
		return r === null ? null : this.run(e, t, n, r, (e, t) => n !== w.ANCHOR_BOTH || t);
	}
	matchSet(e, t, n) {
		if (this.failed) return null;
		if ((n === w.ANCHOR_START || n === w.ANCHOR_BOTH) && t !== 0) return [];
		let r = this.start(e, t);
		if (r === null) return null;
		let i = /* @__PURE__ */ new Set();
		return this.run(e, t, n, r, (e, t) => {
			if (n !== w.ANCHOR_BOTH || t) for (let t = 0; t < e.matchIDs.length; t++) i.add(e.matchIDs[t]);
			return !1;
		}) === null ? null : Array.from(i).sort((e, t) => e - t);
	}
}, Sg = 32, Cg = 500, wg = 256, Tg = 262144, Eg = class {
	constructor() {
		this.end = 0, this.cap = /* @__PURE__ */ new Int32Array(), this.matchcap = /* @__PURE__ */ new Int32Array(), this.ncap = 0, this.jobPc = new Int32Array(wg), this.jobArg = new Uint8Array(wg), this.jobPos = new Int32Array(wg), this.jobLen = 0, this.visited = /* @__PURE__ */ new Uint32Array();
	}
	reset(e, t, n) {
		this.end = t, this.jobLen = 0, this.ncap = n;
		let r = e.numInst() * (t + 1) + Sg - 1 >>> 5;
		this.visited.length < r ? this.visited = new Uint32Array(r) : this.visited.fill(0, 0, r), this.cap.length < n ? this.cap = new Int32Array(n).fill(-1) : this.cap.fill(-1, 0, n), this.matchcap.length < n ? this.matchcap = new Int32Array(n).fill(-1) : this.matchcap.fill(-1, 0, n);
	}
	shouldVisit(e, t) {
		let n = e * (this.end + 1) + t, r = n >>> 5, i = 1 << (n & 31);
		return (this.visited[r] & i) === 0 && (this.visited[r] |= i, !0);
	}
	push(e, t, n, r) {
		if (e.prog.getInst(t).op !== M.FAIL && (r || this.shouldVisit(t, n))) {
			if (this.jobLen >= this.jobPc.length) {
				let e = this.jobPc.length * 2, t = new Int32Array(e);
				t.set(this.jobPc), this.jobPc = t;
				let n = new Uint8Array(e);
				n.set(this.jobArg), this.jobArg = n;
				let r = new Int32Array(e);
				r.set(this.jobPos), this.jobPos = r;
			}
			this.jobPc[this.jobLen] = t, this.jobArg[this.jobLen] = +!!r, this.jobPos[this.jobLen] = n, this.jobLen++;
		}
	}
	tryBacktrack(e, t, n, r, i) {
		let a = e.longest;
		for (this.push(e, n, r, !1); this.jobLen > 0;) {
			this.jobLen--;
			let n = this.jobPc[this.jobLen], r = this.jobArg[this.jobLen] === 1, o = this.jobPos[this.jobLen], s = !0;
			for (; s || this.shouldVisit(n, o);) {
				s = !1;
				let c = e.prog.getInst(n);
				switch (c.op) {
					case M.FAIL: break;
					case M.ALT:
						r ? (r = !1, n = c.arg) : (this.push(e, n, o, !0), n = c.out);
						continue;
					case M.ALT_MATCH: {
						let t = e.prog.getInst(c.out);
						if (M.isRuneOp(t.op)) {
							this.push(e, c.arg, o, !1), n = c.arg, o = this.end;
							continue;
						}
						this.push(e, c.out, this.end, !1), n = c.out;
						continue;
					}
					case M.RUNE: {
						let e = t.step(o);
						if (e === cg.EOF() || !c.matchRune(e >> 3)) break;
						o += e & 7, n = c.out;
						continue;
					}
					case M.RUNE1: {
						let e = t.step(o);
						if (e === cg.EOF() || e >> 3 !== c.runes[0]) break;
						o += e & 7, n = c.out;
						continue;
					}
					case M.RUNE_ANY_NOT_NL: {
						let e = t.step(o);
						if (e === cg.EOF() || e >> 3 == 10) break;
						o += e & 7, n = c.out;
						continue;
					}
					case M.RUNE_ANY: {
						let e = t.step(o);
						if (e === cg.EOF()) break;
						o += e & 7, n = c.out;
						continue;
					}
					case M.CAPTURE:
						if (r) {
							this.cap[c.arg] = o;
							break;
						}
						c.arg < this.ncap && (this.push(e, n, this.cap[c.arg], !0), this.cap[c.arg] = o), n = c.out;
						continue;
					case M.EMPTY_WIDTH: {
						let e = t.context(o);
						if ((c.arg & ~e) !== 0) break;
						n = c.out;
						continue;
					}
					case M.NOP:
						n = c.out;
						continue;
					case M.MATCH: {
						if (i === w.ANCHOR_BOTH && o !== this.end) break;
						if (this.ncap === 0) return !0;
						this.ncap > 1 && (this.cap[1] = o);
						let e = this.matchcap[1];
						if ((e === -1 || a && o > 0 && o > e) && this.matchcap.set(this.cap), !a || o === this.end) return !0;
						break;
					}
					case M.LB_WRITE:
					case M.LB_CHECK: throw new Th("Backtracker cannot evaluate Lookbehind instructions");
					default: throw new Th("bad inst");
				}
				break;
			}
		}
		return a && this.matchcap.length > 1 && this.matchcap[1] >= 0;
	}
}, e_ = [], t_ = class e {
	static shouldBacktrack(e) {
		return e.numInst() <= Cg;
	}
	static maxBitStateLen(t) {
		return e.shouldBacktrack(t) ? Math.floor(Tg / t.numInst()) : 0;
	}
	static execute(e, t, n, r, i) {
		let a = e.cond;
		if (a === A.EMPTY_ALL || (r === w.ANCHOR_START || r === w.ANCHOR_BOTH) && n !== 0 || (a & A.EMPTY_BEGIN_TEXT) !== 0 && n !== 0) return null;
		let o = e_.length > 0 ? e_.pop() : new Eg(), s = t.endPos();
		o.reset(e.prog, s, i);
		let c = !1;
		if ((a & A.EMPTY_BEGIN_TEXT) !== 0 || r !== w.UNANCHORED) o.ncap > 0 && (o.cap[0] = n), o.tryBacktrack(e, t, e.prog.start, n, r) && (c = !0);
		else {
			let i = -1;
			for (; n <= s && i !== 0; n += i) {
				if (e.prefix.length > 0) {
					let r = t.index(e, n);
					if (r < 0) break;
					n += r;
				}
				if (o.ncap > 0 && (o.cap[0] = n), o.tryBacktrack(e, t, e.prog.start, n, r)) {
					c = !0;
					break;
				}
				let a = t.step(n);
				i = a === cg.EOF() ? 0 : a & 7;
			}
		}
		if (!c) return e_.push(o), null;
		let l = i === 0 ? [] : A.toArray(o.matchcap.subarray(0, i));
		return e_.push(o), l;
	}
}, n_ = class {
	constructor(e) {
		this.sparse = new Uint32Array(e), this.dense = new Uint32Array(e), this.size = 0, this.nextIndex = 0;
	}
	empty() {
		return this.nextIndex >= this.size;
	}
	next() {
		return this.dense[this.nextIndex++];
	}
	clear() {
		this.size = 0, this.nextIndex = 0;
	}
	contains(e) {
		return e < this.sparse.length && this.sparse[e] < this.size && this.dense[this.sparse[e]] === e;
	}
	insert(e) {
		this.contains(e) || this.insertNew(e);
	}
	insertNew(e) {
		e >= this.sparse.length || (this.sparse[e] = this.size, this.dense[this.size] = e, this.size++);
	}
}, r_ = (e, t, n, r) => {
	let i = e.length, a = t.length, o = 0, s = 0, c = [], l = [], u = -1, d = (i) => {
		let a = i ? e : t, d = i ? o : s, f = i ? n : r;
		return u > 0 && a[d] <= c[u] ? !1 : (c.push(a[d], a[d + 1]), i ? o += 2 : s += 2, u += 2, l.push(f), !0);
	};
	for (; o < i || s < a;) if (!(s >= a ? d(!0) : o >= i || t[s] < e[o] ? d(!1) : d(!0))) return null;
	return {
		merged: c,
		next: l
	};
}, i_ = class {
	constructor(e) {
		this.start = e.start, this.numCap = e.numCap, this.inst = Array(e.inst.length);
		for (let t = 0; t < e.inst.length; t++) {
			let n = e.inst[t], r = new M(n.op);
			r.out = n.out, r.arg = n.arg, r.runes = n.runes ? n.runes : /* @__PURE__ */ new Int32Array(), r.next = null, this.inst[t] = r;
		}
	}
}, a_ = (e) => {
	let t = new i_(e);
	for (let e = 0; e < t.inst.length; e++) {
		let n = t.inst[e];
		if (n.op !== M.ALT && n.op !== M.ALT_MATCH) continue;
		let r = "out", i = "arg", a = t.inst[n[i]];
		if (a.op !== M.ALT && a.op !== M.ALT_MATCH && (r = "arg", i = "out", a = t.inst[n[i]], a.op !== M.ALT && a.op !== M.ALT_MATCH)) continue;
		let o = t.inst[n[r]];
		if (o.op === M.ALT || o.op === M.ALT_MATCH) continue;
		let s = "out", c = "arg", l = !1;
		a.out === e ? l = !0 : a.arg === e && (l = !0, s = "arg", c = "out"), l && (a[s] = n[r]), n[r] === a[s] && (n[i] = a[c]);
	}
	return t;
}, o_ = (e) => {
	let t = new n_(e.inst.length), n = new n_(e.inst.length), r = Array(e.inst.length), i = Array(e.inst.length).fill(!1), a = 0, o = (e) => (a += 4 * (e + (e >> 1) + 1)) <= c_.MAX_TABLE_BYTES, s = (n) => {
		let a = e.inst[n];
		switch (a.op) {
			case M.ALT:
			case M.ALT_MATCH: {
				let e = i[a.out], t = i[a.arg];
				if (e && t) return !1;
				if (t) {
					let n = a.out;
					a.out = a.arg, a.arg = n;
					let r = e;
					e = t, t = r;
				}
				e && (i[n] = !0, a.op = M.ALT_MATCH);
				let s = r[a.out] || [], c = r[a.arg] || [];
				if (!o(s.length + c.length)) return !1;
				let l = r_(s, c, a.out, a.arg);
				if (!l) return !1;
				r[n] = new Int32Array(l.merged), a.next = new Uint32Array(l.next);
				break;
			}
			case M.CAPTURE:
			case M.EMPTY_WIDTH:
			case M.NOP:
				if (i[n] = i[a.out], !o(r[a.out] ? r[a.out].length : 0)) return !1;
				r[n] = r[a.out] ? new Int32Array(r[a.out]) : /* @__PURE__ */ new Int32Array(), a.next = new Uint32Array(Math.floor(r[n].length / 2) + 1).fill(a.out);
				break;
			case M.MATCH:
			case M.FAIL:
				i[n] = a.op === M.MATCH;
				break;
			case M.RUNE: {
				if (i[n] = !1, a.next && a.next.length > 0) break;
				if (t.insert(a.out), !a.runes || a.runes.length === 0) {
					if (!o(0)) return !1;
					r[n] = /* @__PURE__ */ new Int32Array(), a.next = new Uint32Array([a.out]);
					break;
				}
				let e = [];
				if (a.runes.length === 1 && (a.arg & w.FOLD_CASE) !== 0) {
					let t = a.runes[0];
					e.push(t, t);
					for (let n = O.simpleFold(t); n !== t; n = O.simpleFold(n)) e.push(n, n);
					if (e.sort((e, t) => e - t), !o(e.length)) return !1;
				} else {
					if (!o(a.runes.length)) return !1;
					for (let t = 0; t < a.runes.length; t++) e.push(a.runes[t]);
				}
				r[n] = new Int32Array(e), a.next = new Uint32Array(Math.floor(e.length / 2) + 1).fill(a.out), a.op = M.RUNE;
				break;
			}
			case M.RUNE1: {
				if (i[n] = !1, a.next && a.next.length > 0) break;
				t.insert(a.out);
				let e = [];
				if ((a.arg & w.FOLD_CASE) !== 0) {
					let t = a.runes[0];
					e.push(t, t);
					for (let n = O.simpleFold(t); n !== t; n = O.simpleFold(n)) e.push(n, n);
					e.sort((e, t) => e - t);
				} else e.push(a.runes[0], a.runes[0]);
				if (!o(e.length)) return !1;
				r[n] = new Int32Array(e), a.next = new Uint32Array(Math.floor(e.length / 2) + 1).fill(a.out), a.op = M.RUNE;
				break;
			}
			case M.RUNE_ANY:
				if (i[n] = !1, a.next && a.next.length > 0) break;
				if (t.insert(a.out), !o(2)) return !1;
				r[n] = new Int32Array([0, O.MAX_RUNE]), a.next = new Uint32Array([a.out]);
				break;
			case M.RUNE_ANY_NOT_NL:
				if (i[n] = !1, a.next && a.next.length > 0) break;
				if (t.insert(a.out), !o(4)) return !1;
				r[n] = new Int32Array([
					0,
					9,
					11,
					O.MAX_RUNE
				]), a.next = new Uint32Array(Math.floor(r[n].length / 2) + 1).fill(a.out);
		}
		return !0;
	}, c = (t) => {
		let r = [t], i = [0];
		for (; r.length > 0;) {
			let t = r.length - 1, a = r[t], o = e.inst[a];
			if (i[t] === 0) {
				if (n.contains(a)) {
					r.pop(), i.pop();
					continue;
				}
				n.insert(a);
			}
			let c = 0;
			switch (o.op) {
				case M.ALT:
				case M.ALT_MATCH:
					c = 2;
					break;
				case M.CAPTURE:
				case M.EMPTY_WIDTH:
				case M.NOP: c = 1;
			}
			if (i[t] < c) r.push(i[t] === 0 ? o.out : o.arg), i[t]++, i.push(0);
			else if (r.pop(), i.pop(), !s(a)) return !1;
		}
		return !0;
	};
	for (t.clear(), t.insert(e.start); !t.empty();) if (n.clear(), !c(t.next())) return null;
	for (let t = 0; t < e.inst.length; t++) r[t] && (e.inst[t].runes = r[t]);
	return e;
}, s_ = (e, t) => {
	for (let n = 0; n < t.inst.length; n++) {
		let r = t.inst[n];
		switch (r.op) {
			case M.ALT:
			case M.ALT_MATCH:
			case M.RUNE: break;
			case M.CAPTURE:
			case M.EMPTY_WIDTH:
			case M.NOP:
			case M.MATCH:
			case M.FAIL:
				e.inst[n].next = null;
				break;
			case M.RUNE1:
			case M.RUNE_ANY:
			case M.RUNE_ANY_NOT_NL: e.inst[n].next = null, e.inst[n].op = r.op, e.inst[n].runes = r.runes ? r.runes : /* @__PURE__ */ new Int32Array();
		}
	}
}, c_ = class e {
	static MAX_INST = 1e3;
	static MAX_TABLE_BYTES = 8 << 20;
	static compile(t) {
		if (t.start === 0 || t.inst.length >= e.MAX_INST || t.numLb > 0) return null;
		let n = t.inst[t.start];
		if (n.op !== M.EMPTY_WIDTH || (n.arg & A.EMPTY_BEGIN_TEXT) === 0) return null;
		let r = !1;
		for (let e = 0; e < t.inst.length; e++) if (t.inst[e].op === M.ALT || t.inst[e].op === M.ALT_MATCH) {
			r = !0;
			break;
		}
		for (let e = 0; e < t.inst.length; e++) {
			let n = t.inst[e], i = t.inst[n.out].op;
			switch (n.op) {
				case M.ALT:
				case M.ALT_MATCH:
					if (i === M.MATCH || t.inst[n.arg].op === M.MATCH) return null;
					break;
				case M.EMPTY_WIDTH:
					if (i === M.MATCH) {
						if ((n.arg & A.EMPTY_END_TEXT) === A.EMPTY_END_TEXT) continue;
						return null;
					}
					break;
				default: if (i === M.MATCH && r) return null;
			}
		}
		let i = a_(t);
		return (i = o_(i)) !== null && s_(i, t), i;
	}
	static next(e, t) {
		let n = e.matchRunePos(t);
		return n >= 0 ? e.next[n] : e.op === M.ALT_MATCH ? e.out : 0;
	}
	static execute(t, n, r, i, a) {
		let o = t.onepass;
		if (!o) return null;
		let s = new Int32Array(a).fill(-1), c = !1, l = n.step(r), u = l >> 3, d = l & 7, f = cg.EOF(), p = -1, m = 0;
		l !== cg.EOF() && (f = n.step(r + d)) !== cg.EOF() && (p = f >> 3, m = f & 7);
		let h = n.context(r), g = o.start, _;
		for (;;) {
			switch (_ = o.inst[g], g = _.out, _.op) {
				case M.MATCH: return i === w.ANCHOR_BOTH && r !== n.endPos() ? null : (c = !0, s.length > 0 && (s[0] = 0, s[1] = r), a === 0 ? [] : A.toArray(s));
				case M.RUNE:
					if (!_.matchRune(u)) return null;
					break;
				case M.RUNE1:
					if (u !== _.runes[0]) return null;
					break;
				case M.RUNE_ANY: break;
				case M.RUNE_ANY_NOT_NL:
					if (u === 10) return null;
					break;
				case M.ALT:
				case M.ALT_MATCH:
					g = e.next(_, u);
					continue;
				case M.FAIL: return null;
				case M.NOP: continue;
				case M.EMPTY_WIDTH:
					if ((_.arg & ~h) !== 0) return null;
					continue;
				case M.CAPTURE:
					_.arg < s.length && (s[_.arg] = r);
					continue;
				default: throw new Th("bad inst");
			}
			if (d === 0) break;
			r += d, h = p === -1 ? n.context(r) : A.emptyOpContext(u, p), u = p, d = m, u !== -1 && ((f = n.step(r + d)) === cg.EOF() ? (p = -1, m = 0) : (p = f >> 3, m = f & 7));
		}
		return c ? a === 0 ? [] : A.toArray(s) : null;
	}
}, N = class e {
	static Op = rg([
		"NO_MATCH",
		"EMPTY_MATCH",
		"LITERAL",
		"CHAR_CLASS",
		"ANY_CHAR_NOT_NL",
		"ANY_CHAR",
		"BEGIN_LINE",
		"END_LINE",
		"BEGIN_TEXT",
		"END_TEXT",
		"WORD_BOUNDARY",
		"NO_WORD_BOUNDARY",
		"CAPTURE",
		"STAR",
		"PLUS",
		"QUEST",
		"REPEAT",
		"CONCAT",
		"ALTERNATE",
		"PLB",
		"NLB",
		"LEFT_PAREN",
		"VERTICAL_BAR"
	]);
	static isPseudoOp(t) {
		return t >= e.Op.LEFT_PAREN;
	}
	static emptySubs() {
		return [];
	}
	static quoteIfHyphen(e) {
		return e === T.CODES["-"] ? "\\" : "";
	}
	static fromRegexp(t) {
		let n = new e(t.op);
		return n.flags = t.flags, n.subs = t.subs, n.runes = t.runes, n.cap = t.cap, n.min = t.min, n.max = t.max, n.name = t.name, n.namedGroups = t.namedGroups, n.lb = t.lb, n;
	}
	constructor(t) {
		this.op = t, this.flags = 0, this.subs = e.emptySubs(), this.runes = /* @__PURE__ */ new Int32Array(), this.min = 0, this.max = 0, this.cap = 0, this.name = null, this.namedGroups = Object.create(null), this.lb = 0;
	}
	reinit() {
		this.flags = 0, this.subs = e.emptySubs(), this.runes = /* @__PURE__ */ new Int32Array(), this.cap = 0, this.min = 0, this.max = 0, this.name = null, this.namedGroups = Object.create(null), this.lb = 0;
	}
	toString() {
		return this.appendTo();
	}
	appendTo() {
		let t = "";
		switch (this.op) {
			case e.Op.NO_MATCH:
				t += "[^\\x00-\\x{10FFFF}]";
				break;
			case e.Op.EMPTY_MATCH:
				t += "(?:)";
				break;
			case e.Op.STAR:
			case e.Op.PLUS:
			case e.Op.QUEST:
			case e.Op.REPEAT: {
				let n = this.subs[0];
				switch (n.op > e.Op.CAPTURE || n.op === e.Op.LITERAL && n.runes.length > 1 ? t += `(?:${n.appendTo()})` : t += n.appendTo(), this.op) {
					case e.Op.STAR:
						t += "*";
						break;
					case e.Op.PLUS:
						t += "+";
						break;
					case e.Op.QUEST:
						t += "?";
						break;
					case e.Op.REPEAT: t += `{${this.min}`, this.min !== this.max && (t += ",", this.max >= 0 && (t += this.max)), t += "}";
				}
				(this.flags & w.NON_GREEDY) !== 0 && (t += "?");
				break;
			}
			case e.Op.CONCAT:
				for (let n of this.subs) n.op === e.Op.ALTERNATE ? t += `(?:${n.appendTo()})` : t += n.appendTo();
				break;
			case e.Op.ALTERNATE: {
				let e = "";
				for (let n of this.subs) t += e, e = "|", t += n.appendTo();
				break;
			}
			case e.Op.LITERAL:
				(this.flags & w.FOLD_CASE) !== 0 && (t += "(?i:");
				for (let e of this.runes) t += A.escapeRune(e);
				(this.flags & w.FOLD_CASE) !== 0 && (t += ")");
				break;
			case e.Op.ANY_CHAR_NOT_NL:
				t += "(?-s:.)";
				break;
			case e.Op.ANY_CHAR:
				t += "(?s:.)";
				break;
			case e.Op.PLB:
				t += `(?<=${this.subs[0].appendTo()})`;
				break;
			case e.Op.NLB:
				t += `(?<!${this.subs[0].appendTo()})`;
				break;
			case e.Op.CAPTURE:
				this.name === null || this.name.length === 0 ? t += "(" : t += `(?P<${this.name}>`, this.subs[0].op !== e.Op.EMPTY_MATCH && (t += this.subs[0].appendTo()), t += ")";
				break;
			case e.Op.BEGIN_TEXT:
				t += "\\A";
				break;
			case e.Op.END_TEXT:
				(this.flags & w.WAS_DOLLAR) === 0 ? t += "\\z" : t += "(?-m:$)";
				break;
			case e.Op.BEGIN_LINE:
				t += "^";
				break;
			case e.Op.END_LINE:
				t += "$";
				break;
			case e.Op.WORD_BOUNDARY:
				t += "\\b";
				break;
			case e.Op.NO_WORD_BOUNDARY:
				t += "\\B";
				break;
			case e.Op.CHAR_CLASS:
				if (this.runes.length % 2 != 0) {
					t += "[invalid char class]";
					break;
				}
				if (t += "[", this.runes.length === 0) t += "^\\x00-\\x{10FFFF}";
				else if (this.runes[0] === 0 && this.runes[this.runes.length - 1] === O.MAX_RUNE) {
					t += "^";
					for (let n = 1; n < this.runes.length - 1; n += 2) {
						let r = this.runes[n] + 1, i = this.runes[n + 1] - 1;
						t += e.quoteIfHyphen(r), t += A.escapeRune(r), r !== i && (t += "-", t += e.quoteIfHyphen(i), t += A.escapeRune(i));
					}
				} else for (let n = 0; n < this.runes.length; n += 2) {
					let r = this.runes[n], i = this.runes[n + 1];
					t += e.quoteIfHyphen(r), t += A.escapeRune(r), r !== i && (t += "-", t += e.quoteIfHyphen(i), t += A.escapeRune(i));
				}
				t += "]";
				break;
			default: t += this.op;
		}
		return t;
	}
	maxCap() {
		let t = 0, n = [this];
		for (; n.length > 0;) {
			let r = n.pop();
			if (r.op === e.Op.CAPTURE && t < r.cap && (t = r.cap), r.subs !== null) for (let e = 0; e < r.subs.length; e++) n.push(r.subs[e]);
		}
		return t;
	}
	equals(t) {
		let n = [this], r = [t], i = [-1];
		for (; n.length > 0;) {
			let t = n.length - 1, a = n[t], o = r[t];
			if (i[t] < 0) {
				if (!e.sameNode(a, o)) return !1;
				i[t] = 0;
			}
			let s = i[t];
			s < e.comparedSubs(a) ? (i[t] = s + 1, n.push(a.subs[s]), r.push(o.subs[s]), i.push(-1)) : (n.pop(), r.pop(), i.pop());
		}
		return !0;
	}
	static comparedSubs(t) {
		switch (t.op) {
			case e.Op.ALTERNATE:
			case e.Op.CONCAT: return t.subs.length;
			case e.Op.STAR:
			case e.Op.PLUS:
			case e.Op.QUEST:
			case e.Op.REPEAT:
			case e.Op.CAPTURE:
			case e.Op.PLB:
			case e.Op.NLB: return 1;
		}
		return 0;
	}
	static sameNode(t, n) {
		if (!(n !== null && n instanceof e) || t.op !== n.op) return !1;
		switch (t.op) {
			case e.Op.END_TEXT:
				if ((t.flags & w.WAS_DOLLAR) !== (n.flags & w.WAS_DOLLAR)) return !1;
				break;
			case e.Op.LITERAL:
			case e.Op.CHAR_CLASS:
				if ((t.flags & w.FOLD_CASE) !== (n.flags & w.FOLD_CASE)) return !1;
				if (t.runes === null && n.runes === null) break;
				if (t.runes === null || n.runes === null || t.runes.length !== n.runes.length) return !1;
				for (let e = 0; e < t.runes.length; e++) if (t.runes[e] !== n.runes[e]) return !1;
				break;
			case e.Op.ALTERNATE:
			case e.Op.CONCAT:
				if (t.subs.length !== n.subs.length) return !1;
				break;
			case e.Op.STAR:
			case e.Op.PLUS:
			case e.Op.QUEST:
				if ((t.flags & w.NON_GREEDY) !== (n.flags & w.NON_GREEDY)) return !1;
				break;
			case e.Op.REPEAT:
				if ((t.flags & w.NON_GREEDY) !== (n.flags & w.NON_GREEDY) || t.min !== n.min || t.max !== n.max) return !1;
				break;
			case e.Op.CAPTURE:
				if (t.cap !== n.cap || (t.name === null ? n.name !== null : t.name !== n.name)) return !1;
				break;
			case e.Op.PLB:
			case e.Op.NLB: if (t.lb !== n.lb) return !1;
		}
		return !0;
	}
}, l_ = class {
	static walk(e, t) {
		let n = [], r = e, i;
		for (;;) {
			if (r.subs.length === 0) i = t.leaf(r);
			else {
				let e = t.enter(r);
				if (e.result === void 0) {
					n.push({
						re: r,
						state: e,
						i: 0
					}), r = r.subs[0];
					continue;
				}
				i = e.result;
			}
			for (;;) {
				if (n.length === 0) return i;
				let e = n[n.length - 1];
				if (t.child(e.re, e.state, i, e.i), e.i++, e.state.result === void 0 && e.i < e.re.subs.length) {
					r = e.re.subs[e.i];
					break;
				}
				n.pop(), i = e.state.result === void 0 ? t.leave(e.re, e.state) : e.state.result;
			}
		}
	}
}, u_ = class {
	constructor(e, t) {
		let n = /* @__PURE__ */ new Map(), r = [0], i = [0], a = [0], o = [0];
		for (let s of e) {
			let e = 0;
			for (let c = 0; c < s.length; c++) {
				let l = e * t + s[c], u = n.get(l);
				u === void 0 && (u = r.length, n.set(l, u), r.push(e), i.push(s[c]), a.push(a[e] + 1), o.push(0)), e = u;
			}
			o[e] = 1;
		}
		let s = r.length, c = new Int32Array(s - 1);
		for (let e = 1; e < s; e++) c[e - 1] = e;
		c.sort((e, t) => r[e] - r[t] || i[e] - i[t]);
		let l = new Int32Array(s + 1);
		for (let e = 1; e < s; e++) l[r[e] + 1]++;
		for (let e = 0; e < s; e++) l[e + 1] += l[e];
		let u = new Int32Array(s - 1);
		for (let e = 0; e < c.length; e++) u[e] = i[c[e]];
		this.childStart = l, this.childUnit = u, this.childNode = c;
		let d = new Int32Array(s);
		for (let e = 0; e < s; e++) d[e] = e;
		d.sort((e, t) => a[e] - a[t]);
		let f = new Int32Array(s), p = Uint8Array.from(o);
		for (let e = 1; e < s; e++) {
			let t = d[e], n = r[t];
			if (n !== 0) {
				let e = f[n], r = this.next(e, i[t]);
				for (; r < 0 && e !== 0;) e = f[e], r = this.next(e, i[t]);
				f[t] = r >= 0 ? r : 0;
			}
			p[t] |= p[f[t]];
		}
		this.fail = f, this.match = p, this.maxLength = a.reduce((e, t) => Math.max(e, t), 0);
	}
	next(e, t) {
		let n = this.childStart[e], r = this.childStart[e + 1], i = this.childUnit;
		for (; n < r;) {
			let e = n + r >> 1, a = i[e];
			if (a === t) return this.childNode[e];
			a < t ? n = e + 1 : r = e;
		}
		return -1;
	}
	advance(e, t) {
		for (;;) {
			let n = this.next(e, t);
			if (n >= 0) return n;
			if (e === 0) return 0;
			e = this.fail[e];
		}
	}
	searchUTF16(e, t, n) {
		let r = 0;
		for (let i = t; i < n; i++) if (r = this.advance(r, e.charCodeAt(i)), this.match[r] === 1) return i + 1;
		return -1;
	}
	searchUTF8(e, t, n) {
		let r = 0;
		for (let i = t; i < n; i++) if (r = this.advance(r, e[i]), this.match[r] === 1) return i + 1;
		return -1;
	}
}, d_ = class {
	constructor(e) {
		this.from = new Int32Array(e).fill(-1), this.at = new Int32Array(e);
	}
	reset() {
		this.from.fill(-1);
	}
}, P = class e {
	static Type = {
		NONE: 0,
		EXACT: 1,
		AND: 2,
		OR: 3
	};
	static MAX_SCANS = 32;
	static MAX_AC_UNITS = 1 << 18;
	constructor(t) {
		this.type = t, this.subs = [], this.str = "", this.bytes = null, this.cost = +(t === e.Type.EXACT), this.allExact = !1, this.ac16 = null, this.ac8 = null, this.slot = -1, this.slots = 0;
	}
	automaton16() {
		if (this.ac16 === null) {
			let e = this.subs.map((e) => {
				let t = Array(e.str.length);
				for (let n = 0; n < e.str.length; n++) t[n] = e.str.charCodeAt(n);
				return t;
			});
			this.ac16 = new u_(e, 65536);
		}
		return this.ac16;
	}
	automaton8() {
		return this.ac8 === null && (this.ac8 = new u_(this.subs.map((e) => e.bytes), 256)), this.ac8;
	}
	eval(t, n, r = null) {
		switch (this.type) {
			case e.Type.NONE: return !0;
			case e.Type.EXACT: return this.occursFrom(t, n, r);
			case e.Type.AND:
				for (let e = 0; e < this.subs.length; e++) if (!this.subs[e].eval(t, n, r)) return !1;
				return !0;
			case e.Type.OR:
				if (this.allExact) return this.occursFrom(t, n, r);
				for (let e = 0; e < this.subs.length; e++) if (this.subs[e].eval(t, n, r)) return !0;
				return !1;
			default: return !0;
		}
	}
	occursFrom(e, t, n) {
		if (n === null) return (this.allExact ? e.indexOfAnyString(this, t) : e.indexOfString(this, t)) >= 0;
		let r = n.from[this.slot];
		if (r >= 0 && t >= r) {
			let e = n.at[this.slot];
			if (e < 0 || t <= e) return e >= 0;
		}
		let i = this.allExact ? e.indexOfAnyString(this, t) : e.indexOfString(this, t);
		return n.from[this.slot] = t, n.at[this.slot] = i, i >= 0;
	}
}, f_ = class e {
	static build(t) {
		if (!t) return new P(P.Type.NONE);
		let n = l_.walk(t, e.WALKER), r = 0, i = [n];
		for (; i.length > 0;) {
			let e = i.pop();
			if (e.type === P.Type.EXACT || e.allExact) e.slot = r++;
			else for (let t of e.subs) i.push(t);
		}
		return n.slots = r, n;
	}
	static WALKER = {
		leaf: (t) => e.leaf(t),
		enter: (t) => e.enter(t),
		child: (t, n, r) => e.child(t, n, r),
		leave: (t, n) => e.leave(t, n)
	};
	static leaf(e) {
		if (e.op !== N.Op.LITERAL || e.runes.length === 0 || (e.flags & w.FOLD_CASE) !== 0) return new P(P.Type.NONE);
		let t = "";
		for (let n = 0; n < e.runes.length; n++) {
			if (O.isUnsearchable(e.runes[n])) return new P(P.Type.NONE);
			t += String.fromCodePoint(e.runes[n]);
		}
		let n = new P(P.Type.EXACT);
		return n.str = t, n.bytes = A.stringToUtf8ByteArray(n.str), n;
	}
	static enter(e) {
		switch (e.op) {
			case N.Op.CAPTURE:
			case N.Op.PLUS: return {
				result: void 0,
				subs: null,
				sub: null
			};
			case N.Op.REPEAT: return e.min >= 1 ? {
				result: void 0,
				subs: null,
				sub: null
			} : { result: new P(P.Type.NONE) };
			case N.Op.CONCAT: return {
				result: void 0,
				pf: new P(P.Type.AND),
				subs: []
			};
			case N.Op.ALTERNATE: return {
				result: void 0,
				pf: new P(P.Type.OR),
				subs: []
			};
			default: return { result: new P(P.Type.NONE) };
		}
	}
	static child(e, t, n) {
		if (t.subs === null) t.sub = n;
		else if (t.pf.type === P.Type.AND) {
			if (n.type === P.Type.NONE) return;
			if (n.type === P.Type.AND) {
				for (let e = 0; e < n.subs.length; e++) t.subs.push(n.subs[e]);
				return;
			}
			t.subs.push(n);
		} else if (n.type === P.Type.NONE) t.result = new P(P.Type.NONE);
		else if (n.type === P.Type.OR) for (let e = 0; e < n.subs.length; e++) t.subs.push(n.subs[e]);
		else t.subs.push(n);
	}
	static leave(e, t) {
		if (t.subs === null) return t.sub;
		let n = t.pf, r = /* @__PURE__ */ new Set(), i = [];
		for (let e of t.subs) {
			if (e.type === P.Type.EXACT) {
				if (r.has(e.str)) continue;
				r.add(e.str);
			}
			i.push(e);
		}
		if (n.type === P.Type.AND) {
			let e = [], t = 0;
			for (let n of i) t + n.cost > P.MAX_SCANS || (e.push(n), t += n.cost);
			return e.length === 0 ? new P(P.Type.NONE) : e.length === 1 ? e[0] : (n.subs = e, n.cost = t, n);
		}
		if (i.length === 0) return new P(P.Type.NONE);
		if (i.length === 1) return i[0];
		n.subs = i;
		let a = !0, o = 0, s = 0;
		for (let e of i) e.type === P.Type.EXACT ? s += e.bytes.length : a = !1, o += e.cost;
		return a ? s > P.MAX_AC_UNITS ? new P(P.Type.NONE) : (n.allExact = !0, n.cost = 1, n) : o > P.MAX_SCANS ? new P(P.Type.NONE) : (n.cost = o, n);
	}
}, p_ = class {
	constructor(e = 0, t = 0) {
		this.head = e, this.tail = t;
	}
}, m_ = class {
	constructor() {
		this.inst = [], this.start = 0, this.numCap = 2, this.lbStarts = [], this.numLb = 0, this.lbInst = null;
	}
	getInst(e) {
		return this.inst[e];
	}
	numInst() {
		return this.inst.length;
	}
	addInst(e) {
		this.inst.push(new M(e));
	}
	markLookbehindInsts() {
		let e = new Uint8Array(this.inst.length), t = this.lbStarts.slice();
		for (; t.length > 0;) {
			let n = t.pop();
			if (n === 0 || e[n] === 1) continue;
			e[n] = 1;
			let r = this.inst[n];
			switch (r.op) {
				case M.ALT:
				case M.ALT_MATCH:
					t.push(r.out, r.arg);
					break;
				case M.MATCH:
				case M.FAIL: break;
				default: t.push(r.out);
			}
		}
		this.lbInst = e;
	}
	skipNop(e) {
		let t = this.inst[e];
		for (; t.op === M.NOP || t.op === M.CAPTURE;) t = this.inst[e], e = t.out;
		return t;
	}
	prefix() {
		let e = "", t = this.skipNop(this.start);
		if (!M.isRuneOp(t.op) || t.runes.length !== 1) return [t.op === M.MATCH, e];
		for (; M.isRuneOp(t.op) && t.runes.length === 1 && (t.arg & w.FOLD_CASE) === 0 && !O.isUnsearchable(t.runes[0]);) e += String.fromCodePoint(t.runes[0]), t = this.skipNop(t.out);
		return [t.op === M.MATCH, e];
	}
	startCond() {
		let e = 0, t = this.start;
		e: for (;;) {
			let n = this.inst[t];
			switch (n.op) {
				case M.EMPTY_WIDTH:
					e |= n.arg;
					break;
				case M.FAIL: return -1;
				case M.CAPTURE:
				case M.NOP: break;
				default: break e;
			}
			t = n.out;
		}
		return e;
	}
	patch(e, t) {
		let n = e.head;
		for (; n !== 0;) {
			let e = this.inst[n >> 1];
			n & 1 ? (n = e.arg, e.arg = t) : (n = e.out, e.out = t);
		}
	}
	append(e, t) {
		if (e.head === 0) return t;
		if (t.head === 0) return e;
		let n = this.inst[e.tail >> 1];
		return e.tail & 1 ? n.arg = t.head : n.out = t.head, new p_(e.head, t.tail);
	}
	toString() {
		let e = "";
		for (let t = 0; t < this.inst.length; t++) {
			let n = e.length;
			e += t, t === this.start && (e += "*"), e += "        ".substring(e.length - n), e += this.inst[t], e += "\n";
		}
		return e;
	}
}, F = class {
	constructor(e, t) {
		this.sign = e, this.cls = t;
	}
}, h_ = [48, 57], g_ = [
	9,
	10,
	12,
	13,
	32,
	32
], __ = [
	48,
	57,
	65,
	90,
	95,
	95,
	97,
	122
], v_ = /* @__PURE__ */ new Map([
	["\\d", new F(1, h_)],
	["\\D", new F(-1, h_)],
	["\\s", new F(1, g_)],
	["\\S", new F(-1, g_)],
	["\\w", new F(1, __)],
	["\\W", new F(-1, __)]
]), y_ = [
	48,
	57,
	65,
	90,
	97,
	122
], b_ = [
	65,
	90,
	97,
	122
], x_ = [0, 127], S_ = [
	9,
	9,
	32,
	32
], C_ = [
	0,
	31,
	127,
	127
], w_ = [48, 57], T_ = [33, 126], E_ = [97, 122], e1 = [32, 126], t1 = [
	33,
	47,
	58,
	64,
	91,
	96,
	123,
	126
], n1 = [
	9,
	13,
	32,
	32
], r1 = [65, 90], i1 = [
	48,
	57,
	65,
	90,
	95,
	95,
	97,
	122
], a1 = [
	48,
	57,
	65,
	70,
	97,
	102
], o1 = /* @__PURE__ */ new Map([
	["[:alnum:]", new F(1, y_)],
	["[:^alnum:]", new F(-1, y_)],
	["[:alpha:]", new F(1, b_)],
	["[:^alpha:]", new F(-1, b_)],
	["[:ascii:]", new F(1, x_)],
	["[:^ascii:]", new F(-1, x_)],
	["[:blank:]", new F(1, S_)],
	["[:^blank:]", new F(-1, S_)],
	["[:cntrl:]", new F(1, C_)],
	["[:^cntrl:]", new F(-1, C_)],
	["[:digit:]", new F(1, w_)],
	["[:^digit:]", new F(-1, w_)],
	["[:graph:]", new F(1, T_)],
	["[:^graph:]", new F(-1, T_)],
	["[:lower:]", new F(1, E_)],
	["[:^lower:]", new F(-1, E_)],
	["[:print:]", new F(1, e1)],
	["[:^print:]", new F(-1, e1)],
	["[:punct:]", new F(1, t1)],
	["[:^punct:]", new F(-1, t1)],
	["[:space:]", new F(1, n1)],
	["[:^space:]", new F(-1, n1)],
	["[:upper:]", new F(1, r1)],
	["[:^upper:]", new F(-1, r1)],
	["[:word:]", new F(1, i1)],
	["[:^word:]", new F(-1, i1)],
	["[:xdigit:]", new F(1, a1)],
	["[:^xdigit:]", new F(-1, a1)]
]), s1 = /* @__PURE__ */ new WeakMap(), c1 = class e {
	static MIN_CLEAN_LENGTH = 4096;
	static charClassToString(e, t) {
		let n = "[";
		for (let r = 0; r < t; r += 2) {
			r > 0 && (n += " ");
			let t = e[r], i = e[r + 1];
			n += t === i ? `0x${t.toString(16)}` : `0x${t.toString(16)}-0x${i.toString(16)}`;
		}
		return n += "]";
	}
	static sortRanges(e, t) {
		let n = t >> 1, r = Array(n);
		for (let e = 0; e < n; e++) r[e] = e;
		r.sort((t, n) => e[2 * t] - e[2 * n] || e[2 * n + 1] - e[2 * t + 1]);
		let i = e.slice(0, t);
		for (let t = 0; t < n; t++) e[2 * t] = i[2 * r[t]], e[2 * t + 1] = i[2 * r[t] + 1];
	}
	constructor(t = A.emptyInts()) {
		this.r = t, this.len = t.length, this.cleanAt = s1.get(t) ?? Math.max(e.MIN_CLEAN_LENGTH, 2 * this.len);
	}
	toArray() {
		return this.r instanceof Int32Array ? this.len === this.r.length ? this.r : this.r.subarray(0, this.len) : new Int32Array(this.len === this.r.length ? this.r : this.r.slice(0, this.len));
	}
	toGrowableArray() {
		let e = this.r;
		return Array.isArray(e) ? e.length = this.len : e = Array.from(e.subarray(0, this.len)), s1.set(e, this.cleanAt), e;
	}
	cleanClass() {
		if (this.len < 4) return this;
		e.sortRanges(this.r, this.len);
		let t = 2;
		for (let e = 2; e < this.len; e += 2) {
			let n = this.r[e], r = this.r[e + 1];
			n <= this.r[t - 1] + 1 ? r > this.r[t - 1] && (this.r[t - 1] = r) : (this.r[t] = n, this.r[t + 1] = r, t += 2);
		}
		return this.len = t, this;
	}
	appendLiteral(e, t) {
		return (t & w.FOLD_CASE) === 0 ? this.appendRange(e, e) : this.appendFoldedRange(e, e);
	}
	appendRange(t, n) {
		if (this.len > 0) {
			for (let e = 2; e <= 4; e += 2) if (this.len >= e) {
				let r = this.r[this.len - e], i = this.r[this.len - e + 1];
				if (t <= i + 1 && r <= n + 1) return t < r && (this.r[this.len - e] = t), n > i && (this.r[this.len - e + 1] = n), this;
			}
		}
		return this.len >= this.cleanAt && (this.cleanClass(), this.cleanAt = Math.max(e.MIN_CLEAN_LENGTH, 2 * this.len)), this.r[this.len++] = t, this.r[this.len++] = n, this;
	}
	appendFoldedRange(e, t) {
		if (e <= O.MIN_FOLD && t >= O.MAX_FOLD || t < O.MIN_FOLD || e > O.MAX_FOLD) return this.appendRange(e, t);
		e < O.MIN_FOLD && (this.appendRange(e, O.MIN_FOLD - 1), e = O.MIN_FOLD), t > O.MAX_FOLD && (this.appendRange(O.MAX_FOLD + 1, t), t = O.MAX_FOLD), this.appendRange(e, t);
		let { runes: n, start: r, partners: i } = O.foldOrbits(), a = 0, o = n.length;
		for (; a < o;) {
			let t = a + o >>> 1;
			n[t] < e ? a = t + 1 : o = t;
		}
		for (; a < n.length && n[a] <= t; a++) for (let n = r[a]; n < r[a + 1]; n++) {
			let r = i[n];
			(r < e || r > t) && this.appendRange(r, r);
		}
		return this;
	}
	appendClass(e) {
		for (let t = 0; t < e.length; t += 2) this.appendRange(e[t], e[t + 1]);
		return this;
	}
	appendFoldedClass(e) {
		for (let t = 0; t < e.length; t += 2) this.appendFoldedRange(e[t], e[t + 1]);
		return this;
	}
	appendNegatedClass(e) {
		let t = 0;
		for (let n = 0; n < e.length; n += 2) {
			let r = e[n], i = e[n + 1];
			t <= r - 1 && this.appendRange(t, r - 1), t = i + 1;
		}
		return t <= O.MAX_RUNE && this.appendRange(t, O.MAX_RUNE), this;
	}
	appendTable(e) {
		for (let t = 0; t < e.length; ++t) {
			let n = e.getLo(t), r = e.getHi(t), i = e.getStride(t);
			if (i === 1) this.appendRange(n, r);
			else for (let e = n; e <= r; e += i) this.appendRange(e, e);
		}
		return this;
	}
	appendNegatedTable(e) {
		let t = 0;
		for (let n = 0; n < e.length; ++n) {
			let r = e.getLo(n), i = e.getHi(n), a = e.getStride(n);
			if (a === 1) t <= r - 1 && this.appendRange(t, r - 1), t = i + 1;
			else for (let e = r; e <= i; e += a) t <= e - 1 && this.appendRange(t, e - 1), t = e + 1;
		}
		return t <= O.MAX_RUNE && this.appendRange(t, O.MAX_RUNE), this;
	}
	appendTableWithSign(e, t) {
		return t < 0 ? this.appendNegatedTable(e) : this.appendTable(e);
	}
	negateClass() {
		let e = 0, t = 0;
		for (let n = 0; n < this.len; n += 2) {
			let r = this.r[n], i = this.r[n + 1];
			e <= r - 1 && (this.r[t] = e, this.r[t + 1] = r - 1, t += 2), e = i + 1;
		}
		return this.len = t, e <= O.MAX_RUNE && (this.r[this.len++] = e, this.r[this.len++] = O.MAX_RUNE), this;
	}
	appendClassWithSign(e, t) {
		return t < 0 ? this.appendNegatedClass(e) : this.appendClass(e);
	}
	appendGroup(t, n) {
		let r = t.cls;
		return n && (r = new e().appendFoldedClass(r).cleanClass().toArray()), this.appendClassWithSign(r, t.sign);
	}
	toString() {
		return e.charClassToString(this.r, this.len);
	}
}, l1 = class {
	constructor(e) {
		this.str = e, this.position = 0;
	}
	pos() {
		return this.position;
	}
	rewindTo(e) {
		this.position = e;
	}
	more() {
		return this.position < this.str.length;
	}
	peek() {
		return this.str.codePointAt(this.position);
	}
	skip(e) {
		this.position += e;
	}
	skipString(e) {
		this.position += e.length;
	}
	pop() {
		let e = this.str.codePointAt(this.position);
		return this.position += A.charCount(e), e;
	}
	lookingAt(e) {
		return this.str.startsWith(e, this.position);
	}
	rest() {
		return this.str.substring(this.position);
	}
	from(e) {
		return this.str.substring(e, this.position);
	}
	toString() {
		return this.rest();
	}
}, u1 = class e {
	static ERR_INTERNAL_ERROR = "regexp/syntax: internal error";
	static ERR_INVALID_CHAR_RANGE = "invalid character class range";
	static ERR_INVALID_ESCAPE = "invalid escape sequence";
	static ERR_INVALID_NAMED_CAPTURE = "invalid named capture";
	static ERR_INVALID_PERL_OP = "invalid or unsupported Perl syntax";
	static ERR_INVALID_REPEAT_OP = "invalid nested repetition operator";
	static ERR_INVALID_REPEAT_SIZE = "invalid repeat count";
	static ERR_MISSING_BRACKET = "missing closing ]";
	static ERR_MISSING_PAREN = "missing closing )";
	static ERR_MISSING_REPEAT_ARGUMENT = "missing argument to repetition operator";
	static ERR_TRAILING_BACKSLASH = "trailing backslash at end of expression";
	static ERR_DUPLICATE_NAMED_CAPTURE = "duplicate capture group name";
	static ERR_UNEXPECTED_PAREN = "unexpected )";
	static ERR_NESTING_DEPTH = "expression nests too deeply";
	static ERR_LARGE = "expression too large";
	static ERR_INVALID_CAPTURE_IN_LOOKBEHIND = "invalid capture in lookbehind";
	static MAX_HEIGHT = 1e3;
	static MAX_GROUP_DEPTH = 250;
	static MAX_SIZE = 1398101;
	static MAX_RUNES = 33554432;
	static ANY_TABLE = new E(new Uint32Array([
		0,
		O.MAX_RUNE,
		1
	]));
	static ASCII_TABLE = new E(new Uint32Array([
		0,
		127,
		1
	]));
	static ASCII_FOLD_TABLE = new E(new Uint32Array([
		0,
		127,
		1,
		383,
		383,
		1,
		8490,
		8490,
		1
	]));
	static unicodeTable(t) {
		return t === "Any" ? {
			tab: e.ANY_TABLE,
			fold: e.ANY_TABLE,
			sign: 1
		} : t === "Ascii" ? {
			tab: e.ASCII_TABLE,
			fold: e.ASCII_FOLD_TABLE,
			sign: 1
		} : t === "Assigned" ? {
			tab: yh.CATEGORIES.get("Cn"),
			fold: yh.CATEGORIES.get("Cn"),
			sign: -1
		} : t === "Lc" ? {
			tab: yh.CATEGORIES.get("LC"),
			fold: yh.FOLD_CATEGORIES.get("LC"),
			sign: 1
		} : yh.CATEGORIES.has(t) ? {
			tab: yh.CATEGORIES.get(t),
			fold: yh.FOLD_CATEGORIES.get(t),
			sign: 1
		} : yh.SCRIPTS.has(t) ? {
			tab: yh.SCRIPTS.get(t),
			fold: yh.FOLD_SCRIPT.get(t),
			sign: 1
		} : null;
	}
	static minFoldRune(e) {
		if (e < O.MIN_FOLD || e > O.MAX_FOLD) return e;
		let t = e, n = e;
		for (e = O.simpleFold(e); e !== n; e = O.simpleFold(e)) t > e && (t = e);
		return t;
	}
	static leadingRegexp(e) {
		if (e.op === N.Op.EMPTY_MATCH) return null;
		if (e.op === N.Op.CONCAT && e.subs.length > 0) {
			let t = e.subs[0];
			return t.op === N.Op.EMPTY_MATCH ? null : t;
		}
		return e;
	}
	static literalRegexp(e, t) {
		let n = new N(N.Op.LITERAL);
		return n.flags = t, n.runes = A.stringToRunes(e), n;
	}
	static parse(t, n) {
		return new e(t, n).parseInternal();
	}
	static parseRepeat(t) {
		let n = t.pos();
		if (!t.more() || !t.lookingAt("{")) return -1;
		t.skip(1);
		let r = e.parseInt(t), i;
		if (r === -1 || !t.more()) return -1;
		if (!t.lookingAt(",")) i = r;
		else {
			if (t.skip(1), !t.more()) return -1;
			if (t.lookingAt("}")) i = -1;
			else if ((i = e.parseInt(t)) === -1) return -1;
		}
		if (!t.more() || !t.lookingAt("}")) return -1;
		if (t.skip(1), r < 0 || r > 1e3 || i === -2 || i > 1e3 || i >= 0 && r > i) throw new k(e.ERR_INVALID_REPEAT_SIZE, t.from(n));
		return r << 16 | i & O.MAX_BMP;
	}
	static isValidCaptureName(e) {
		if (e.length === 0) return !1;
		for (let t = 0; t < e.length; t++) {
			let n = e.codePointAt(t);
			if (n !== T.CODES._ && !A.isalnum(n)) return !1;
		}
		return !0;
	}
	static parseInt(e) {
		let t = e.pos();
		for (; e.more() && e.peek() >= T.CODES[0] && e.peek() <= T.CODES[9];) e.skip(1);
		let n = e.from(t);
		return n.length === 0 || n.length > 1 && n.codePointAt(0) === T.CODES[0] ? -1 : n.length > 8 ? -2 : parseInt(n, 10);
	}
	static isCharClass(e) {
		return e.op === N.Op.LITERAL && e.runes.length === 1 || e.op === N.Op.CHAR_CLASS || e.op === N.Op.ANY_CHAR_NOT_NL || e.op === N.Op.ANY_CHAR;
	}
	static matchRune(e, t) {
		switch (e.op) {
			case N.Op.LITERAL: return e.runes.length === 1 && e.runes[0] === t;
			case N.Op.CHAR_CLASS:
				for (let n = 0; n < e.runes.length; n += 2) if (e.runes[n] <= t && t <= e.runes[n + 1]) return !0;
				return !1;
			case N.Op.ANY_CHAR_NOT_NL: return t !== T.CODES["\n"];
			case N.Op.ANY_CHAR: return !0;
		}
		return !1;
	}
	static mergeCharClass(t, n) {
		switch (t.op) {
			case N.Op.ANY_CHAR: break;
			case N.Op.ANY_CHAR_NOT_NL:
				e.matchRune(n, T.CODES["\n"]) && (t.op = N.Op.ANY_CHAR);
				break;
			case N.Op.CHAR_CLASS: {
				let e = new c1(Array.isArray(t.runes) ? t.runes : Array.from(t.runes));
				n.op === N.Op.LITERAL ? e.appendLiteral(n.runes[0], n.flags) : e.appendClass(n.runes), t.runes = e.toGrowableArray();
				break;
			}
			case N.Op.LITERAL:
				if (n.runes[0] === t.runes[0] && n.flags === t.flags) break;
				t.op = N.Op.CHAR_CLASS, t.runes = new c1().appendLiteral(t.runes[0], t.flags).appendLiteral(n.runes[0], n.flags).toGrowableArray();
		}
	}
	static parseEscape(t) {
		let n = t.pos();
		if (t.skip(1), !t.more()) throw new k(e.ERR_TRAILING_BACKSLASH);
		let r = t.pop();
		e: switch (r) {
			case T.CODES[1]:
			case T.CODES[2]:
			case T.CODES[3]:
			case T.CODES[4]:
			case T.CODES[5]:
			case T.CODES[6]:
			case T.CODES[7]: if (!t.more() || t.peek() < T.CODES[0] || t.peek() > T.CODES[7]) break;
			case T.CODES[0]: {
				let e = r - T.CODES[0];
				for (let n = 1; n < 3 && !(!t.more() || t.peek() < T.CODES[0] || t.peek() > T.CODES[7]); n++) e = e * 8 + t.peek() - T.CODES[0], t.skip(1);
				return e;
			}
			case T.CODES.x: {
				if (!t.more()) break;
				if ((r = t.pop()) === T.CODES["{"]) {
					let e = 0, n = 0;
					for (;;) {
						if (!t.more()) break e;
						if ((r = t.pop()) === T.CODES["}"]) break;
						let i = A.unhex(r);
						if (i < 0 || (n = n * 16 + i) > O.MAX_RUNE) break e;
						e++;
					}
					if (e === 0) break;
					return n;
				}
				let e = A.unhex(r);
				if (!t.more()) break;
				r = t.pop();
				let n = A.unhex(r);
				if (e < 0 || n < 0) break;
				return e * 16 + n;
			}
			case T.CODES.a: return T.CODES["\x07"];
			case T.CODES.f: return T.CODES["\f"];
			case T.CODES.n: return T.CODES["\n"];
			case T.CODES.r: return T.CODES["\r"];
			case T.CODES.t: return T.CODES["	"];
			case T.CODES.v: return T.CODES["\v"];
			default: if (r <= O.MAX_ASCII && !A.isalnum(r)) return r;
		}
		throw new k(e.ERR_INVALID_ESCAPE, t.from(n));
	}
	static parseClassChar(t, n) {
		if (!t.more()) throw new k(e.ERR_MISSING_BRACKET, t.from(n));
		return t.lookingAt("\\") ? e.parseEscape(t) : t.pop();
	}
	static hasCapture(e) {
		if (e === null) return !1;
		let t = [e];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.op === N.Op.CAPTURE) return !0;
			for (let n = 0; n < e.subs.length; n++) t.push(e.subs[n]);
		}
		return !1;
	}
	constructor(e, t = 0) {
		this.wholeRegexp = e, this.flags = t, this.numCap = 0, this.namedGroups = Object.create(null), this.stack = [], this.free = null, this.numRegexp = 0, this.numRunes = 0, this.repeats = 0, this.height = null, this.size = null, this.nlb = 0, this.groupDepth = 0, this.posixFrom = -1, this.posixEnd = -1;
	}
	newRegexp(e) {
		let t = this.free;
		return t !== null && t.subs !== null && t.subs.length > 0 ? (this.free = t.subs[0], t.reinit(), t.op = e) : (t = new N(e), this.numRegexp += 1), t;
	}
	forget(e) {
		this.height !== null && this.height.delete(e), this.size !== null && this.size.delete(e);
	}
	reuse(e) {
		this.forget(e), e.subs !== null && e.subs.length > 0 && (e.subs[0] = this.free), this.free = e;
	}
	checkLimits(t) {
		if (this.numRunes > e.MAX_RUNES) throw new k(e.ERR_LARGE);
		this.checkSize(t), this.checkHeight(t);
	}
	forgetLimits(e) {
		this.tracksSize(e), this.tracksHeight(), this.forget(e);
	}
	checkSize(t) {
		if (this.tracksSize(t) && this.calcSize(t) > e.MAX_SIZE) throw new k(e.ERR_LARGE);
	}
	tracksSize(t) {
		if (this.size === null) {
			if (this.repeats === 0 && (this.repeats = 1), t.op === N.Op.REPEAT) {
				let n = t.max;
				n === -1 && (n = t.min), n <= 0 && (n = 1), n > Math.floor(e.MAX_SIZE / this.repeats) ? this.repeats = e.MAX_SIZE : this.repeats *= n;
			}
			if (this.numRegexp < Math.floor(e.MAX_SIZE / this.repeats)) return !1;
			this.size = /* @__PURE__ */ new Map();
			for (let e of this.stack) this.checkSize(e);
		}
		return !0;
	}
	calcSize(t) {
		if (this.size === null) this.size = /* @__PURE__ */ new Map();
		else if (this.size.has(t)) return this.size.get(t);
		let n = this.size, r = [t];
		for (; r.length > 0;) {
			let t = r[r.length - 1], i = t.subs, a = !1;
			for (let e = 0; e < i.length; e++) n.has(i[e]) || (r.push(i[e]), a = !0);
			a || (r.pop(), n.set(t, e.sizeOf(t, n)));
		}
		return n.get(t);
	}
	static sizeOf(e, t) {
		let n = 0;
		switch (e.op) {
			case N.Op.LITERAL:
				n = e.runes.length;
				break;
			case N.Op.PLB:
			case N.Op.NLB:
				n = 4 + t.get(e.subs[0]);
				break;
			case N.Op.CAPTURE:
			case N.Op.STAR:
				n = 2 + t.get(e.subs[0]);
				break;
			case N.Op.PLUS:
			case N.Op.QUEST:
				n = 1 + t.get(e.subs[0]);
				break;
			case N.Op.CONCAT:
				for (let r = 0; r < e.subs.length; r++) n += t.get(e.subs[r]);
				break;
			case N.Op.ALTERNATE:
				for (let r = 0; r < e.subs.length; r++) n += t.get(e.subs[r]);
				e.subs.length > 1 && (n = n + e.subs.length - 1);
				break;
			case N.Op.REPEAT: {
				let r = t.get(e.subs[0]);
				if (e.max === -1) {
					n = e.min === 0 ? 2 + r : 1 + e.min * r;
					break;
				}
				n = e.max * r + (e.max - e.min);
			}
		}
		return Math.max(1, n);
	}
	checkHeight(t) {
		if (this.tracksHeight() && this.calcHeight(t) > e.MAX_HEIGHT) throw new k(e.ERR_NESTING_DEPTH);
	}
	tracksHeight() {
		if (this.numRegexp < e.MAX_HEIGHT) return !1;
		if (this.height === null) {
			this.height = /* @__PURE__ */ new Map();
			for (let e of this.stack) this.checkHeight(e);
		}
		return !0;
	}
	calcHeight(e) {
		if (this.height === null) this.height = /* @__PURE__ */ new Map();
		else if (this.height.has(e)) return this.height.get(e);
		let t = this.height, n = [e];
		for (; n.length > 0;) {
			let e = n[n.length - 1], r = e.subs, i = 1, a = !1;
			for (let e = 0; e < r.length; e++) {
				let o = t.get(r[e]);
				o === void 0 ? (n.push(r[e]), a = !0) : i < 1 + o && (i = 1 + o);
			}
			a || (n.pop(), t.set(e, i));
		}
		return t.get(e);
	}
	pop() {
		return this.stack.pop();
	}
	popToPseudo() {
		let e = this.stack.length, t = e;
		for (; t > 0 && !N.isPseudoOp(this.stack[t - 1].op);) t--;
		return this.stack.splice(t, e - t);
	}
	push(e) {
		return this.numRunes += e.runes.length, this.repush(e);
	}
	repush(e) {
		if (e.op === N.Op.CHAR_CLASS && e.runes.length === 2 && e.runes[0] === e.runes[1]) {
			if (this.maybeConcat(e.runes[0], this.flags & ~w.FOLD_CASE)) return null;
			e.op = N.Op.LITERAL, e.runes = [e.runes[0]], e.flags = this.flags & ~w.FOLD_CASE;
		} else if (e.op === N.Op.CHAR_CLASS && e.runes.length === 4 && e.runes[0] === e.runes[1] && e.runes[2] === e.runes[3] && O.simpleFold(e.runes[0]) === e.runes[2] && O.simpleFold(e.runes[2]) === e.runes[0] || e.op === N.Op.CHAR_CLASS && e.runes.length === 2 && e.runes[0] + 1 === e.runes[1] && O.simpleFold(e.runes[0]) === e.runes[1] && O.simpleFold(e.runes[1]) === e.runes[0]) {
			if (this.maybeConcat(e.runes[0], this.flags | w.FOLD_CASE)) return null;
			e.op = N.Op.LITERAL, e.runes = [e.runes[0]], e.flags = this.flags | w.FOLD_CASE;
		} else this.maybeConcat(-1, 0);
		return this.stack.push(e), this.checkLimits(e), e;
	}
	maybeConcat(e, t) {
		let n = this.stack.length;
		if (n < 2) return !1;
		let r = this.stack[n - 1], i = this.stack[n - 2];
		if (r.op !== N.Op.LITERAL || i.op !== N.Op.LITERAL || (r.flags & w.FOLD_CASE) !== (i.flags & w.FOLD_CASE)) return !1;
		Array.isArray(i.runes) || (i.runes = Array.from(i.runes));
		for (let e = 0; e < r.runes.length; e++) i.runes.push(r.runes[e]);
		return this.forget(i), e >= 0 ? (r.runes = [e], r.flags = t, this.forget(r), !0) : (this.pop(), this.reuse(r), !1);
	}
	newLiteral(t, n) {
		let r = this.newRegexp(N.Op.LITERAL);
		return r.flags = n, (n & w.FOLD_CASE) !== 0 && (t = e.minFoldRune(t)), r.runes = [t], r;
	}
	literal(e) {
		this.push(this.newLiteral(e, this.flags));
	}
	op(e) {
		let t = this.newRegexp(e);
		return t.flags = this.flags, this.push(t);
	}
	leftParen() {
		if (this.groupDepth >= e.MAX_GROUP_DEPTH) throw new k(e.ERR_NESTING_DEPTH);
		return this.groupDepth++, this.op(N.Op.LEFT_PAREN);
	}
	repeat(t, n, r, i, a, o) {
		let s = this.flags;
		if ((s & w.PERL_X) !== 0 && (a.more() && a.lookingAt("?") && (a.skip(1), s ^= w.NON_GREEDY), o !== -1)) throw new k(e.ERR_INVALID_REPEAT_OP, a.from(o));
		let c = this.stack.length;
		if (c === 0) throw new k(e.ERR_MISSING_REPEAT_ARGUMENT, a.from(i));
		let l = this.stack[c - 1];
		if (N.isPseudoOp(l.op)) throw new k(e.ERR_MISSING_REPEAT_ARGUMENT, a.from(i));
		let u = this.newRegexp(t);
		if (u.min = n, u.max = r, u.flags = s, u.subs = [l], this.stack[c - 1] = u, this.checkLimits(u), t === N.Op.REPEAT && (n >= 2 || r >= 2) && !this.repeatIsValid(u, 1e3)) throw new k(e.ERR_INVALID_REPEAT_SIZE, a.from(i));
	}
	repeatIsValid(e, t) {
		let n = [e], r = [t];
		for (; n.length > 0;) {
			let e = n.pop(), t = r.pop();
			if (e.op === N.Op.REPEAT) {
				let n = e.max;
				if (n === 0) continue;
				if (n < 0 && (n = e.min), n > t) return !1;
				n > 0 && (t = Math.trunc(t / n));
			}
			for (let i = 0; i < e.subs.length; i++) n.push(e.subs[i]), r.push(t);
		}
		return !0;
	}
	concat() {
		this.maybeConcat(-1, 0);
		let e = this.popToPseudo();
		return e.length === 0 ? this.push(this.newRegexp(N.Op.EMPTY_MATCH)) : this.repush(this.collapse(e, N.Op.CONCAT));
	}
	alternate() {
		let e = this.popToPseudo();
		return e.length > 0 && this.cleanAlt(e[e.length - 1]), e.length === 0 ? this.push(this.newRegexp(N.Op.NO_MATCH)) : this.repush(this.collapse(e, N.Op.ALTERNATE));
	}
	cleanAlt(e) {
		e.op === N.Op.CHAR_CLASS && (e.runes = new c1(Array.from(e.runes)).cleanClass().toArray(), e.runes.length === 2 && e.runes[0] === 0 && e.runes[1] === O.MAX_RUNE ? (e.runes = /* @__PURE__ */ new Int32Array(), e.op = N.Op.ANY_CHAR) : e.runes.length === 4 && e.runes[0] === 0 && e.runes[1] === T.CODES["\n"] - 1 && e.runes[2] === T.CODES["\n"] + 1 && e.runes[3] === O.MAX_RUNE && (e.runes = /* @__PURE__ */ new Int32Array(), e.op = N.Op.ANY_CHAR_NOT_NL));
	}
	collapse(e, t) {
		if (e.length === 1) return e[0];
		let n = this.hoist(e, t);
		return t === N.Op.ALTERNATE ? this.alternation(n, this.factor(n.subs)) : n;
	}
	hoist(e, t) {
		let n = t === N.Op.CONCAT && this.size !== null, r = t === N.Op.CONCAT && this.height !== null, i = 0, a = 0, o = 0;
		for (let n of e) o += n.op === t ? n.subs.length : 1;
		let s = Array(o).fill(null), c = 0;
		for (let o of e) if (o.op === t) {
			o.subs.length > 0 && (n && (i += this.calcSize(o)), r && (a = Math.max(a, this.calcHeight(o) - 1)));
			for (let e = 0; e < o.subs.length; e++) s[c++] = o.subs[e];
			this.reuse(o);
		} else n && (i += this.calcSize(o)), r && (a = Math.max(a, this.calcHeight(o))), s[c++] = o;
		let l = this.newRegexp(t);
		return l.subs = s, n && this.size.set(l, Math.max(1, i)), r && this.height.set(l, 1 + a), l;
	}
	alternation(e, t) {
		if (e.subs = t, e.subs.length === 1) {
			let t = e;
			e = e.subs[0], this.reuse(t);
		}
		return e;
	}
	factor(t) {
		if (t.length < 2) return t;
		let n = [], r = e.factorFrame(t, null);
		for (;;) {
			let t = r.round === 1 ? this.factorRound1(r) : this.factorRound2(r);
			if (t !== null) {
				if (n.push(r), n.length >= e.MAX_HEIGHT) throw new k(e.ERR_NESTING_DEPTH);
				let i = this.hoist(t, N.Op.ALTERNATE);
				r = e.factorFrame(i.subs, i);
				continue;
			}
			if (r.round === 1) {
				r.round = 2, r.lensub = r.lenout, r.lenout = 0, r.start = 0, r.i = 0;
				continue;
			}
			let i = this.factorRound3(r.array, r.lenout);
			i = e.factorRound4(r.array, i);
			let a = r.array.slice(0, i);
			if (n.length === 0) return a;
			let o = this.alternation(r.alt, a);
			r = n.pop();
			let s = this.newRegexp(N.Op.CONCAT);
			s.subs = [r.prefix, o], r.prefix = null, r.array[r.lenout++] = s;
		}
	}
	static factorFrame(e, t) {
		return {
			array: e,
			alt: t,
			round: 1,
			lensub: e.length,
			lenout: 0,
			i: 0,
			start: 0,
			str: null,
			strlen: 0,
			strflags: 0,
			first: null,
			prefix: null
		};
	}
	factorRound1(e) {
		let t = e.array;
		for (; e.i <= e.lensub; e.i++) {
			let n = e.i, r = null, i = 0, a = 0;
			if (n < e.lensub) {
				let o = t[n];
				if (o.op === N.Op.CONCAT && o.subs.length > 0 && (o = o.subs[0]), o.op === N.Op.LITERAL && (r = o.runes, i = o.runes.length, a = o.flags & w.FOLD_CASE), a === e.strflags) {
					let t = 0;
					for (; t < e.strlen && t < i && e.str[t] === r[t];) t++;
					if (t > 0) {
						e.strlen = t;
						continue;
					}
				}
			}
			let o = null;
			if (n !== e.start) {
				if (n === e.start + 1) t[e.lenout++] = t[e.start];
				else {
					let r = this.newRegexp(N.Op.LITERAL);
					r.flags = e.strflags, r.runes = e.str.slice(0, e.strlen);
					for (let r = e.start; r < n; r++) t[r] = this.removeLeadingString(t[r], e.strlen), this.forgetLimits(t[r]);
					e.prefix = r, o = t.slice(e.start, n);
				}
			}
			if (e.start = n, e.str = r, e.strlen = i, e.strflags = a, o !== null) return e.i++, o;
		}
		return null;
	}
	factorRound2(t) {
		let n = t.array;
		for (; t.i <= t.lensub; t.i++) {
			let r = t.i, i = null;
			if (r < t.lensub && (i = e.leadingRegexp(n[r]), t.first !== null && t.first.equals(i) && (e.isCharClass(t.first) || t.first.op === N.Op.REPEAT && t.first.min === t.first.max && e.isCharClass(t.first.subs[0])))) continue;
			let a = null;
			if (r !== t.start) {
				if (r === t.start + 1) n[t.lenout++] = n[t.start];
				else {
					for (let e = t.start; e < r; e++) {
						let r = e !== t.start;
						n[e] = this.removeLeadingRegexp(n[e], r), this.forgetLimits(n[e]);
					}
					t.prefix = t.first, a = n.slice(t.start, r);
				}
			}
			if (t.start = r, t.first = i, a !== null) return t.i++, a;
		}
		return null;
	}
	factorRound3(t, n) {
		let r = 0, i = 0;
		for (let a = 0; a <= n; a++) if (!(a < n && e.isCharClass(t[a]))) {
			if (a !== r) {
				if (a === r + 1) t[i++] = t[r];
				else {
					let n = r;
					for (let e = r + 1; e < a; e++) {
						let r = t[n], i = t[e];
						(r.op < i.op || r.op === i.op && (r.runes === null ? 0 : r.runes.length) < (i.runes === null ? 0 : i.runes.length)) && (n = e);
					}
					let o = t[r];
					t[r] = t[n], t[n] = o;
					for (let n = r + 1; n < a; n++) e.mergeCharClass(t[r], t[n]), this.reuse(t[n]);
					this.cleanAlt(t[r]), t[i++] = t[r];
				}
			}
			a < n && (t[i++] = t[a]), r = a + 1;
		}
		return i;
	}
	static factorRound4(e, t) {
		let n = 0;
		for (let r = 0; r < t; ++r) r + 1 < t && e[r].op === N.Op.EMPTY_MATCH && e[r + 1].op === N.Op.EMPTY_MATCH || (e[n++] = e[r]);
		return n;
	}
	removeLeadingString(e, t) {
		if (e.op === N.Op.CONCAT && e.subs.length > 0) {
			let n = this.removeLeadingString(e.subs[0], t);
			if (e.subs[0] = n, n.op === N.Op.EMPTY_MATCH) switch (this.reuse(n), e.subs.length) {
				case 0:
				case 1:
					e.op = N.Op.EMPTY_MATCH, e.subs = N.emptySubs();
					break;
				case 2: {
					let t = e;
					e = e.subs[1], this.reuse(t);
					break;
				}
				default: e.subs = e.subs.slice(1, e.subs.length);
			}
			return e;
		}
		return e.op === N.Op.LITERAL && (e.runes instanceof Int32Array || (e.runes = new Int32Array(e.runes)), e.runes = e.runes.subarray(t), this.forget(e), e.runes.length === 0 && (e.op = N.Op.EMPTY_MATCH)), e;
	}
	removeLeadingRegexp(e, t) {
		if (e.op === N.Op.CONCAT && e.subs.length > 0) {
			switch (t && this.reuse(e.subs[0]), e.subs = e.subs.slice(1, e.subs.length), e.subs.length) {
				case 0:
					e.op = N.Op.EMPTY_MATCH, e.subs = N.emptySubs();
					break;
				case 1: {
					let t = e;
					e = e.subs[0], this.reuse(t);
				}
			}
			return e;
		}
		return t && this.reuse(e), this.newRegexp(N.Op.EMPTY_MATCH);
	}
	parseInternal() {
		if ((this.flags & w.LITERAL) !== 0) return e.literalRegexp(this.wholeRegexp, this.flags);
		let t = -1, n = -1, r = -1, i = new l1(this.wholeRegexp);
		for (; i.more();) {
			let a = -1;
			e: switch (i.peek()) {
				case T.CODES["("]:
					if ((this.flags & w.LOOKBEHIND) !== 0) {
						if (i.lookingAt("(?<=")) {
							this.parsePosLookBehind(), i.skip(4);
							break;
						}
						if (i.lookingAt("(?<!")) {
							this.parseNegLookBehind(), i.skip(4);
							break;
						}
					}
					if ((this.flags & w.PERL_X) !== 0 && i.lookingAt("(?")) {
						this.parsePerlFlags(i);
						break;
					}
					this.leftParen().cap = ++this.numCap, i.skip(1);
					break;
				case T.CODES["|"]:
					this.parseVerticalBar(), i.skip(1);
					break;
				case T.CODES[")"]:
					this.parseRightParen(), i.skip(1);
					break;
				case T.CODES["^"]:
					(this.flags & w.ONE_LINE) === 0 ? this.op(N.Op.BEGIN_LINE) : this.op(N.Op.BEGIN_TEXT), i.skip(1);
					break;
				case T.CODES.$:
					(this.flags & w.ONE_LINE) === 0 ? this.op(N.Op.END_LINE) : this.op(N.Op.END_TEXT).flags |= w.WAS_DOLLAR, i.skip(1);
					break;
				case T.CODES["."]:
					(this.flags & w.DOT_NL) === 0 ? this.op(N.Op.ANY_CHAR_NOT_NL) : this.op(N.Op.ANY_CHAR), i.skip(1);
					break;
				case T.CODES["["]:
					this.parseClass(i);
					break;
				case T.CODES["*"]:
				case T.CODES["+"]:
				case T.CODES["?"]: {
					a = i.pos();
					let e = null;
					switch (i.pop()) {
						case T.CODES["*"]:
							e = N.Op.STAR;
							break;
						case T.CODES["+"]:
							e = N.Op.PLUS;
							break;
						case T.CODES["?"]: e = N.Op.QUEST;
					}
					this.repeat(e, n, r, a, i, t);
					break;
				}
				case T.CODES["{"]: {
					let o = i.pos(), s = e.parseRepeat(i);
					if (s < 0) {
						i.rewindTo(o), this.literal(i.pop());
						break;
					}
					a = o, n = s >> 16, r = (s & O.MAX_BMP) << 16 >> 16, this.repeat(N.Op.REPEAT, n, r, a, i, t);
					break;
				}
				case T.CODES["\\"]: {
					let t = i.pos();
					if (i.skip(1), (this.flags & w.PERL_X) !== 0 && i.more()) switch (i.pop()) {
						case T.CODES.A:
							this.op(N.Op.BEGIN_TEXT);
							break e;
						case T.CODES.b:
							this.op(N.Op.WORD_BOUNDARY);
							break e;
						case T.CODES.B:
							this.op(N.Op.NO_WORD_BOUNDARY);
							break e;
						case T.CODES.C: throw new k(e.ERR_INVALID_ESCAPE, "\\C");
						case T.CODES.Q: {
							let e = i.rest(), t = e.indexOf("\\E");
							t >= 0 ? (e = e.substring(0, t), i.skipString(e), i.skipString("\\E")) : i.skipString(e);
							let n = 0;
							for (; n < e.length;) {
								let t = e.codePointAt(n);
								this.literal(t), n += A.charCount(t);
							}
							break e;
						}
						case T.CODES.z:
							this.op(N.Op.END_TEXT);
							break e;
						default: i.rewindTo(t);
					}
					else i.rewindTo(t);
					let n = this.newRegexp(N.Op.CHAR_CLASS);
					if (n.flags = this.flags, i.lookingAt("\\p") || i.lookingAt("\\P")) {
						let e = new c1();
						if (this.parseUnicodeClass(i, e)) {
							n.runes = e.toArray(), this.push(n);
							break;
						}
					}
					let r = new c1();
					if (this.parsePerlClassEscape(i, r)) {
						n.runes = r.toArray(), this.push(n);
						break;
					}
					i.rewindTo(t), this.reuse(n), this.literal(e.parseEscape(i));
					break;
				}
				default: this.literal(i.pop());
			}
			t = a;
		}
		if (this.concat(), this.swapVerticalBar() && this.pop(), this.alternate(), this.stack.length !== 1) throw new k(e.ERR_MISSING_PAREN, this.wholeRegexp);
		return this.stack[0].namedGroups = this.namedGroups, this.stack[0];
	}
	parsePerlFlags(t) {
		let n = t.pos(), r = t.rest();
		if (r.startsWith("(?P<") || r.startsWith("(?<")) {
			let n = r.charAt(2) === "P" ? 4 : 3, i = r.indexOf(">");
			if (i < 0) throw new k(e.ERR_INVALID_NAMED_CAPTURE, r);
			let a = r.substring(n, i);
			if (t.skipString(a), t.skip(n + 1), !e.isValidCaptureName(a)) throw new k(e.ERR_INVALID_NAMED_CAPTURE, r.substring(0, i + 1));
			let o = this.leftParen();
			if (o.cap = ++this.numCap, this.namedGroups[a]) throw new k(e.ERR_DUPLICATE_NAMED_CAPTURE, a);
			this.namedGroups[a] = this.numCap, o.name = a;
			return;
		}
		t.skip(2);
		let i = this.flags, a = 1, o = !1;
		e: for (; t.more();) {
			let e = t.pop();
			switch (e) {
				case T.CODES.i:
					i |= w.FOLD_CASE, o = !0;
					break;
				case T.CODES.m:
					i &= ~w.ONE_LINE, o = !0;
					break;
				case T.CODES.s:
					i |= w.DOT_NL, o = !0;
					break;
				case T.CODES.U:
					i |= w.NON_GREEDY, o = !0;
					break;
				case T.CODES["-"]:
					if (a < 0) break e;
					a = -1, i = ~i, o = !1;
					break;
				case T.CODES[":"]:
				case T.CODES[")"]:
					if (a < 0) {
						if (!o) break e;
						i = ~i;
					}
					e === T.CODES[":"] && this.leftParen(), this.flags = i;
					return;
				default: break e;
			}
		}
		throw new k(e.ERR_INVALID_PERL_OP, t.from(n));
	}
	parsePosLookBehind() {
		let e = this.leftParen();
		return e.lb = ++this.nlb, e;
	}
	parseNegLookBehind() {
		let e = this.leftParen();
		return e.lb = -++this.nlb, e;
	}
	parseVerticalBar() {
		this.concat(), this.swapVerticalBar() || this.op(N.Op.VERTICAL_BAR);
	}
	swapVerticalBar() {
		let t = this.stack.length;
		if (t >= 3 && this.stack[t - 2].op === N.Op.VERTICAL_BAR && e.isCharClass(this.stack[t - 1]) && e.isCharClass(this.stack[t - 3])) {
			let n = this.stack[t - 1], r = this.stack[t - 3];
			if (n.op > r.op) {
				let e = r;
				r = n, n = e, this.stack[t - 3] = r;
			}
			return e.mergeCharClass(r, n), this.reuse(n), this.pop(), !0;
		}
		if (t >= 2) {
			let e = this.stack[t - 1], n = this.stack[t - 2];
			if (n.op === N.Op.VERTICAL_BAR) return t >= 3 && this.cleanAlt(this.stack[t - 3]), this.stack[t - 2] = e, this.stack[t - 1] = n, !0;
		}
		return !1;
	}
	parseRightParen() {
		if (this.concat(), this.swapVerticalBar() && this.pop(), this.alternate(), this.stack.length < 2) throw new k(e.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
		let t = this.pop(), n = this.pop();
		if (n.op !== N.Op.LEFT_PAREN) throw new k(e.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
		if (this.groupDepth--, this.flags = n.flags, n.lb !== 0) {
			if (e.hasCapture(t)) throw new k(e.ERR_INVALID_CAPTURE_IN_LOOKBEHIND, this.wholeRegexp);
			n.op = n.lb > 0 ? N.Op.PLB : N.Op.NLB, n.subs = [t], this.forget(n), this.repush(n);
		} else n.cap === 0 ? this.repush(t) : (n.op = N.Op.CAPTURE, n.subs = [t], this.forget(n), this.repush(n));
	}
	parsePerlClassEscape(e, t) {
		let n = e.pos();
		if ((this.flags & w.PERL_X) === 0 || !e.more() || e.pop() !== T.CODES["\\"] || !e.more()) return !1;
		e.pop();
		let r = e.from(n), i = v_.has(r) ? v_.get(r) : null;
		return i !== null && (t.appendGroup(i, (this.flags & w.FOLD_CASE) !== 0), !0);
	}
	posixClassEnd(e) {
		let t = this.wholeRegexp;
		if (this.posixFrom < 0 || this.posixEnd >= 0 && e > this.posixEnd) this.posixEnd = t.indexOf(":]", e);
		else if (e < this.posixFrom) {
			let n = t.substring(e, this.posixFrom + 1).indexOf(":]");
			n >= 0 && (this.posixEnd = e + n);
		} else return this.posixEnd;
		return this.posixFrom = e, this.posixEnd;
	}
	parseNamedClass(t, n) {
		let r = t.pos(), i = this.posixClassEnd(r + 2);
		if (i < 0) return !1;
		let a = this.wholeRegexp.substring(r, i + 2);
		t.skipString(a);
		let o = o1.has(a) ? o1.get(a) : null;
		if (o === null) throw new k(e.ERR_INVALID_CHAR_RANGE, a);
		return n.appendGroup(o, (this.flags & w.FOLD_CASE) !== 0), !0;
	}
	parseUnicodeClass(t, n) {
		let r = t.pos();
		if ((this.flags & w.UNICODE_GROUPS) === 0 || !t.lookingAt("\\p") && !t.lookingAt("\\P")) return !1;
		t.skip(1);
		let i = 1, a = t.pop(), o;
		if (a === T.CODES.P && (i = -1), !t.more()) throw t.rewindTo(r), new k(e.ERR_INVALID_CHAR_RANGE, t.rest());
		if ((a = t.pop()) !== T.CODES["{"]) o = A.runeToString(a);
		else {
			let n = t.rest(), i = n.indexOf("}");
			if (i < 0) throw t.rewindTo(r), new k(e.ERR_INVALID_CHAR_RANGE, t.rest());
			o = n.substring(0, i), t.skipString(o), t.skip(1);
		}
		o.length !== 0 && o.codePointAt(0) === T.CODES["^"] && (i = 0 - i, o = o.substring(1));
		let s = e.unicodeTable(o);
		if (s === null) throw new k(e.ERR_INVALID_CHAR_RANGE, t.from(r));
		s.sign < 0 && (i = 0 - i);
		let c = s.tab, l = s.fold;
		if ((this.flags & w.FOLD_CASE) === 0 || l === null) n.appendTableWithSign(c, i);
		else {
			let e = new c1().appendTable(c).appendTable(l).cleanClass().toArray();
			n.appendClassWithSign(Array.from(e), i);
		}
		return !0;
	}
	parseClass(t) {
		let n = t.pos();
		t.skip(1);
		let r = this.newRegexp(N.Op.CHAR_CLASS);
		r.flags = this.flags;
		let i = new c1(), a = 1;
		t.more() && t.lookingAt("^") && (a = -1, t.skip(1), (this.flags & w.CLASS_NL) === 0 && i.appendRange(T.CODES["\n"], T.CODES["\n"]));
		let o = !0;
		for (; !t.more() || t.peek() !== T.CODES["]"] || o;) {
			if (t.more() && t.lookingAt("-") && (this.flags & w.PERL_X) === 0 && !o) {
				let r = t.rest();
				if (r === "-" || !r.startsWith("-]")) throw t.rewindTo(n), new k(e.ERR_INVALID_CHAR_RANGE, t.rest());
			}
			o = !1;
			let r = t.pos();
			if (t.lookingAt("[:")) {
				if (this.parseNamedClass(t, i)) continue;
				t.rewindTo(r);
			}
			if (this.parseUnicodeClass(t, i) || this.parsePerlClassEscape(t, i)) continue;
			t.rewindTo(r);
			let a = e.parseClassChar(t, n), s = a;
			if (t.more() && t.lookingAt("-")) {
				if (t.skip(1), t.more() && t.lookingAt("]")) t.skip(-1);
				else if ((s = e.parseClassChar(t, n)) < a) throw new k(e.ERR_INVALID_CHAR_RANGE, t.from(r));
			}
			(this.flags & w.FOLD_CASE) === 0 ? i.appendRange(a, s) : i.appendFoldedRange(a, s);
		}
		t.skip(1), i.cleanClass(), a < 0 && i.negateClass(), r.runes = i.toArray(), this.push(r);
	}
}, d1 = new Int32Array([
	0,
	T.CODES["\n"] - 1,
	T.CODES["\n"] + 1,
	O.MAX_RUNE
]), f1 = new Int32Array([0, O.MAX_RUNE]), p1 = class {
	constructor(e = 0, t = new p_(), n = !1) {
		this.i = e, this.out = t, this.nullable = n;
	}
}, m1 = class e {
	static FIXED_INSTS = 2;
	static compileRegexp(t) {
		let n = new e(), r = n.compile(t);
		return n.prog.patch(r.out, n.newInst(M.MATCH).i), n.prog.start = r.i, n.prog.markLookbehindInsts(), n.prog;
	}
	static compileSet(t) {
		let n = new e();
		if (t.length === 0) return n.prog.start = n.newInst(M.FAIL).i, n.prog.markLookbehindInsts(), n.prog;
		let r = [];
		for (let e = 0; e < t.length; e++) {
			n.lbOffset = n.prog.numLb;
			let i = n.compile(t[e]), a = n.newInst(M.MATCH);
			n.prog.getInst(a.i).arg = e, n.prog.patch(i.out, a.i), r.push(i.i);
		}
		let i = r[0];
		for (let e = 1; e < r.length; e++) {
			let t = n.newInst(M.ALT), a = n.prog.getInst(t.i);
			a.out = i, a.arg = r[e], i = t.i;
		}
		return n.prog.start = i, n.prog.markLookbehindInsts(), n.prog;
	}
	constructor() {
		this.prog = new m_(), this.maxInst = u1.MAX_SIZE + e.FIXED_INSTS, this.newInst(M.FAIL), this.lbOffset = 0, this.runeCache = /* @__PURE__ */ new Map(), this.walker = {
			leaf: (e) => this.leaf(e),
			enter: (e) => this.enter(e),
			child: (e, t, n) => this.child(e, t, n),
			leave: (e, t) => this.leave(e, t)
		};
	}
	newInst(t) {
		if (this.prog.numInst() >= this.maxInst) throw new Sh(`${u1.ERR_LARGE}: the program needs more than ${this.maxInst - e.FIXED_INSTS} instructions`);
		return this.prog.addInst(t), new p1(this.prog.numInst() - 1, new p_(), !0);
	}
	nop() {
		let e = this.newInst(M.NOP);
		return e.out = new p_(e.i << 1, e.i << 1), e;
	}
	fail() {
		return new p1();
	}
	cap(e) {
		let t = this.newInst(M.CAPTURE);
		return t.out = new p_(t.i << 1, t.i << 1), this.prog.getInst(t.i).arg = e, this.prog.numCap < e + 1 && (this.prog.numCap = e + 1), t;
	}
	cat(e, t) {
		return e.i === 0 || t.i === 0 ? (this.prog.patch(e.out, 0), this.prog.patch(t.out, 0), this.fail()) : (this.prog.patch(e.out, t.i), new p1(e.i, t.out, e.nullable && t.nullable));
	}
	alt(e, t) {
		if (e.i === 0) return t;
		if (t.i === 0) return e;
		let n = this.newInst(M.ALT), r = this.prog.getInst(n.i);
		return r.out = e.i, r.arg = t.i, n.out = this.prog.append(e.out, t.out), n.nullable = e.nullable || t.nullable, n;
	}
	loop(e, t) {
		let n = this.newInst(M.ALT), r = this.prog.getInst(n.i);
		return t ? (r.arg = e.i, n.out = new p_(n.i << 1, n.i << 1)) : (r.out = e.i, n.out = new p_(n.i << 1 | 1, n.i << 1 | 1)), this.prog.patch(e.out, n.i), n;
	}
	quest(e, t) {
		if (e.i === 0) return this.nop();
		let n = this.newInst(M.ALT), r = this.prog.getInst(n.i);
		return t ? (r.arg = e.i, n.out = new p_(n.i << 1, n.i << 1)) : (r.out = e.i, n.out = new p_(n.i << 1 | 1, n.i << 1 | 1)), n.out = this.prog.append(n.out, e.out), n;
	}
	star(e, t) {
		return e.i === 0 ? this.nop() : e.nullable ? this.quest(this.plus(e, t), t) : this.loop(e, t);
	}
	plus(e, t) {
		return e.i === 0 ? this.fail() : new p1(e.i, this.loop(e, t).out, e.nullable);
	}
	empty(e) {
		let t = this.newInst(M.EMPTY_WIDTH);
		return this.prog.getInst(t.i).arg = e, t.out = new p_(t.i << 1, t.i << 1), t;
	}
	rune(e, t) {
		let n = this.newInst(M.RUNE);
		n.nullable = !1;
		let r = this.prog.getInst(n.i);
		return r.runes = e, t &= w.FOLD_CASE, (e.length !== 1 || O.simpleFold(e[0]) === e[0]) && (t &= ~w.FOLD_CASE), r.arg = t, n.out = new p_(n.i << 1, n.i << 1), (t & w.FOLD_CASE) === 0 && e.length === 1 || e.length === 2 && e[0] === e[1] ? r.op = M.RUNE1 : e.length === 2 && e[0] === 0 && e[1] === O.MAX_RUNE ? r.op = M.RUNE_ANY : e.length === 4 && e[0] === 0 && e[1] === T.CODES["\n"] - 1 && e[2] === T.CODES["\n"] + 1 && e[3] === O.MAX_RUNE && (r.op = M.RUNE_ANY_NOT_NL), n;
	}
	lookBehind(e, t) {
		let n = Math.sign(t) * (Math.abs(t) + this.lbOffset), r = this.newInst(M.LB_WRITE);
		this.prog.getInst(r.i).arg = n;
		let i = this.rune(f1, 0), a = this.star(i, !0), o = this.cat(a, e);
		this.prog.patch(o.out, r.i);
		let s = this.newInst(M.LB_CHECK);
		return this.prog.getInst(s.i).arg = n, this.prog.lbStarts.push(o.i), Math.abs(n) > this.prog.numLb && (this.prog.numLb = Math.abs(n)), s.out = new p_(s.i << 1, s.i << 1), s;
	}
	compile(e) {
		return l_.walk(e, this.walker);
	}
	leaf(e) {
		switch (e.op) {
			case N.Op.NO_MATCH: return this.fail();
			case N.Op.EMPTY_MATCH: return this.nop();
			case N.Op.LITERAL: {
				if (e.runes.length === 0) return this.nop();
				let t = null;
				for (let n of e.runes) {
					let r = this.runeCache.get(n);
					r === void 0 && (r = new Int32Array([n]), this.runeCache.set(n, r));
					let i = this.rune(r, e.flags);
					t = t === null ? i : this.cat(t, i);
				}
				return t;
			}
			case N.Op.CHAR_CLASS: return this.rune(e.runes, e.flags);
			case N.Op.ANY_CHAR_NOT_NL: return this.rune(d1, 0);
			case N.Op.ANY_CHAR: return this.rune(f1, 0);
			case N.Op.BEGIN_LINE: return this.empty(A.EMPTY_BEGIN_LINE);
			case N.Op.END_LINE: return this.empty(A.EMPTY_END_LINE);
			case N.Op.BEGIN_TEXT: return this.empty(A.EMPTY_BEGIN_TEXT);
			case N.Op.END_TEXT: return this.empty(A.EMPTY_END_TEXT);
			case N.Op.WORD_BOUNDARY: return this.empty(A.EMPTY_WORD_BOUNDARY);
			case N.Op.NO_WORD_BOUNDARY: return this.empty(A.EMPTY_NO_WORD_BOUNDARY);
			case N.Op.CONCAT:
			case N.Op.ALTERNATE: return this.nop();
			default: throw new Sh("regexp: unhandled case in compile");
		}
	}
	enter(e) {
		switch (e.op) {
			case N.Op.PLB:
			case N.Op.NLB:
			case N.Op.STAR:
			case N.Op.PLUS:
			case N.Op.QUEST: return {
				result: void 0,
				sub: null
			};
			case N.Op.CAPTURE: return {
				result: void 0,
				bra: this.cap(e.cap << 1),
				sub: null
			};
			case N.Op.CONCAT:
			case N.Op.ALTERNATE: return {
				result: void 0,
				f: null
			};
			default: throw new Sh("regexp: unhandled case in compile");
		}
	}
	child(e, t, n) {
		e.op === N.Op.CONCAT ? t.f = t.f === null ? n : this.cat(t.f, n) : e.op === N.Op.ALTERNATE ? t.f = t.f === null ? n : this.alt(t.f, n) : t.sub = n;
	}
	leave(e, t) {
		switch (e.op) {
			case N.Op.PLB:
			case N.Op.NLB: return this.lookBehind(t.sub, e.lb);
			case N.Op.CAPTURE: {
				let n = this.cap(e.cap << 1 | 1);
				return this.cat(this.cat(t.bra, t.sub), n);
			}
			case N.Op.STAR: return this.star(t.sub, (e.flags & w.NON_GREEDY) !== 0);
			case N.Op.PLUS: return this.plus(t.sub, (e.flags & w.NON_GREEDY) !== 0);
			case N.Op.QUEST: return this.quest(t.sub, (e.flags & w.NON_GREEDY) !== 0);
			case N.Op.CONCAT:
			case N.Op.ALTERNATE: return t.f;
			default: throw new Sh("regexp: unhandled case in compile");
		}
	}
}, h1 = class e {
	static simplify(t) {
		return t === null ? null : l_.walk(t, e.WALKER);
	}
	static WALKER = {
		leaf: (t) => e.leaf(t),
		enter: (t) => e.enter(t),
		child: (t, n, r, i) => e.child(t, n, r, i),
		leave: (t, n) => e.leave(t, n)
	};
	static leaf(e) {
		if (e.op === N.Op.CHAR_CLASS) {
			if (e.runes === null) return e;
			if (e.runes.length === 0) return new N(N.Op.NO_MATCH);
			if (e.runes.length === 2 && e.runes[0] === 0 && e.runes[1] === O.MAX_RUNE) return new N(N.Op.ANY_CHAR);
			if (e.runes.length === 4 && e.runes[0] === 0 && e.runes[1] === T.CODES["\n"] - 1 && e.runes[2] === T.CODES["\n"] + 1 && e.runes[3] === O.MAX_RUNE) return new N(N.Op.ANY_CHAR_NOT_NL);
		}
		return e;
	}
	static enter(e) {
		switch (e.op) {
			case N.Op.PLB:
			case N.Op.NLB:
			case N.Op.CAPTURE:
			case N.Op.STAR:
			case N.Op.PLUS:
			case N.Op.QUEST: return {
				result: void 0,
				subs: null,
				sub: null
			};
			case N.Op.CONCAT:
			case N.Op.ALTERNATE: return {
				result: void 0,
				subs: [],
				changed: !1
			};
			case N.Op.REPEAT: return e.min === 0 && e.max === 0 ? { result: new N(N.Op.EMPTY_MATCH) } : {
				result: void 0,
				subs: null,
				sub: null
			};
			default: return { result: e };
		}
	}
	static child(e, t, n, r) {
		if (t.subs === null) t.sub = n;
		else {
			if (n !== e.subs[r] && (t.changed = !0), e.op === N.Op.CONCAT) {
				if (n.op === N.Op.NO_MATCH) {
					t.result = new N(N.Op.NO_MATCH);
					return;
				}
				if (n.op === N.Op.EMPTY_MATCH) {
					t.changed = !0;
					return;
				}
				if (n.op === N.Op.CONCAT) {
					t.changed = !0;
					for (let e = 0; e < n.subs.length; e++) t.subs.push(n.subs[e]);
					return;
				}
			} else {
				if (n.op === N.Op.NO_MATCH) {
					t.changed = !0;
					return;
				}
				if (n.op === N.Op.ALTERNATE) {
					t.changed = !0;
					for (let e = 0; e < n.subs.length; e++) t.subs.push(n.subs[e]);
					return;
				}
			}
			t.subs.push(n);
		}
	}
	static leave(t, n) {
		switch (t.op) {
			case N.Op.PLB:
			case N.Op.NLB:
			case N.Op.CAPTURE: {
				let e = n.sub;
				if (e !== t.subs[0]) {
					let n = N.fromRegexp(t);
					return n.runes = /* @__PURE__ */ new Int32Array(), n.subs = [e], n;
				}
				return t;
			}
			case N.Op.CONCAT:
			case N.Op.ALTERNATE:
				if (n.changed) {
					let e = n.subs;
					if (e.length === 0) return new N(t.op === N.Op.CONCAT ? N.Op.EMPTY_MATCH : N.Op.NO_MATCH);
					if (e.length === 1) return e[0];
					let r = N.fromRegexp(t);
					return r.runes = /* @__PURE__ */ new Int32Array(), r.subs = e, r;
				}
				return t;
			case N.Op.STAR:
			case N.Op.PLUS:
			case N.Op.QUEST: return e.simplify1(t.op, t.flags, n.sub, t);
			case N.Op.REPEAT: return e.simplifyRepeat(t, n.sub);
			default: return t;
		}
	}
	static simplifyRepeat(t, n) {
		if (t.max === -1) {
			if (t.min === 0) return e.simplify1(N.Op.STAR, t.flags, n, null);
			if (t.min === 1) return e.simplify1(N.Op.PLUS, t.flags, n, null);
			let r = [];
			for (let e = 0; e < t.min - 1; e++) r.push(n);
			return r.push(e.simplify1(N.Op.PLUS, t.flags, n, null)), e.concat(r);
		}
		if (t.min === 1 && t.max === 1) return n;
		let r = null;
		if (t.min > 0) {
			r = [];
			for (let e = 0; e < t.min; e++) r.push(n);
		}
		if (t.max > t.min) {
			let i = e.simplify1(N.Op.QUEST, t.flags, n, null);
			for (let r = t.min + 1; r < t.max; r++) i = e.simplify1(N.Op.QUEST, t.flags, e.concat([n, i]), null);
			if (r === null) return i;
			r.push(i);
		}
		return r === null ? new N(N.Op.NO_MATCH) : e.concat(r);
	}
	static concat(e) {
		let t = [];
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (r.op === N.Op.NO_MATCH) return new N(N.Op.NO_MATCH);
			if (r.op !== N.Op.EMPTY_MATCH) {
				if (r.op === N.Op.CONCAT) for (let e = 0; e < r.subs.length; e++) t.push(r.subs[e]);
				else t.push(r);
			}
		}
		if (t.length === 0) return new N(N.Op.EMPTY_MATCH);
		if (t.length === 1) return t[0];
		let n = new N(N.Op.CONCAT);
		return n.subs = t, n;
	}
	static simplify1(e, t, n, r) {
		if (n.op === N.Op.EMPTY_MATCH) return n;
		if (n.op === N.Op.NO_MATCH) return e === N.Op.PLUS ? n : new N(N.Op.EMPTY_MATCH);
		if (e === n.op && (t & w.NON_GREEDY) === (n.flags & w.NON_GREEDY)) return n;
		if (r !== null && r.op === e && (r.flags & w.NON_GREEDY) === (t & w.NON_GREEDY) && n === r.subs[0]) return r;
		let i = new N(e);
		return i.flags = t, i.subs = [n], i;
	}
}, g1 = class e {
	static initTest(t) {
		let n = e.compile(t), r = new e(n.expr, n.prog, n.numSubexp, n.longest);
		return r.cond = n.cond, r.prefix = n.prefix, r.prefixUTF8 = n.prefixUTF8, r.prefixComplete = n.prefixComplete, r.prefixRune = n.prefixRune, r.prefilter = n.prefilter, r.namedGroups = n.namedGroups, r;
	}
	static compile(t) {
		return e.compileImpl(t, w.PERL, !1);
	}
	static compilePOSIX(t) {
		return e.compileImpl(t, w.POSIX, !0);
	}
	static compileImpl(t, n, r) {
		let i = u1.parse(t, n), a = i.maxCap(), o = i.namedGroups, s = f_.build(i);
		i = h1.simplify(i);
		let c = m1.compileRegexp(i), l = new e(t, c, a, r);
		l.prefilter = s.type === P.Type.NONE ? null : s;
		let [u, d] = c.prefix();
		return l.prefixComplete = u, l.prefix = d, l.prefixUTF8 = A.stringToUtf8ByteArray(l.prefix), l.prefix.length > 0 && (l.prefixRune = l.prefix.codePointAt(0)), l.namedGroups = o, l;
	}
	static match(t, n) {
		return e.compile(t).match(n);
	}
	constructor(e, t, n = 0, r = 0) {
		this.expr = e, this.prog = t, this.numSubexp = n, this.longest = r, this.cond = t.startCond(), this.prefix = null, this.prefixUTF8 = null, this.prefixComplete = !1, this.prefixRune = 0, this.namedGroups = Object.create(null), this.machinePool = [], this.lazyDFA = null, this.onepass = c_.compile(this.prog), this.prefilter = null;
	}
	get dfa() {
		return this.lazyDFA === null && (this.lazyDFA = new xg(this.prog)), this.lazyDFA;
	}
	matchPrefixComplete(e, t, n, r) {
		if ((n === w.ANCHOR_START || n === w.ANCHOR_BOTH) && t !== 0) return null;
		let i = -1, a = -1, o = e.prefixLength(this);
		if (n === w.UNANCHORED) {
			let n = e.index(this, t);
			if (n < 0) return null;
			i = t + n, a = i + o;
		} else if (n === w.ANCHOR_BOTH) {
			if (e.endPos() !== o || e.index(this, 0) !== 0) return null;
			i = 0, a = o;
		} else if (n === w.ANCHOR_START) {
			if (e.index(this, 0) !== 0) return null;
			i = 0, a = o;
		} else if (n === w.ANCHOR_POS) {
			if (e.index(this, t) !== 0) return null;
			i = t, a = t + o;
		}
		if (i < 0) return null;
		if (r > 0) {
			let e = new Int32Array(r).fill(-1);
			return e[0] = i, e[1] = a, Array.from(e);
		}
		return [];
	}
	createLookbehindState() {
		return this.prog.numLb > 0 ? new pg(this.prog) : null;
	}
	createPrefilterState() {
		return this.prefilter === null ? null : new d_(this.prefilter.slots);
	}
	executeEngine(e, t, n, r, i = null, a = null) {
		if (this.prefixComplete && (r === 0 || this.numSubexp === 0)) return this.matchPrefixComplete(e, t, n, r);
		if (this.prefilter !== null && n === w.UNANCHORED && (t === 0 || a !== null) && !this.prefilter.eval(e, t, a)) return null;
		if (this.onepass !== null) return c_.execute(this, e, t, n, r);
		if (r > 0) return this.prog.numLb === 0 && e.endPos() <= t_.maxBitStateLen(this.prog) ? t_.execute(this, e, t, n, r) : this.doExecuteNFA(e, t, n, r, i);
		if (this.prog.numLb === 0) {
			let i = this.dfa.match(e, t, n);
			if (i !== null) return i ? [] : null;
			if (e.endPos() <= t_.maxBitStateLen(this.prog)) return t_.execute(this, e, t, n, r);
		}
		return this.doExecuteNFA(e, t, n, r, i);
	}
	numberOfCapturingGroups() {
		return this.numSubexp;
	}
	numberOfInstructions() {
		return this.prog.numInst();
	}
	get() {
		return this.machinePool.length > 0 ? this.machinePool.pop() : null;
	}
	reset() {
		this.machinePool.length = 0;
	}
	put(e) {
		this.machinePool.push(e);
	}
	toString() {
		return this.expr;
	}
	doExecuteNFA(e, t, n, r, i = null) {
		let a = this.get();
		(a ||= mg.fromRE2(this)).init(r);
		let o = a.match(e, t, n, i) ? a.submatches() : null;
		return this.put(a), o;
	}
	match(e) {
		return this.executeEngine(j.fromUTF16(e), 0, w.UNANCHORED, 0) !== null;
	}
	matchWithGroup(e, t, n, r, i, a = null) {
		return e instanceof ig || (e = A.isByteArray(e) ? sg.utf8(e) : sg.utf16(e)), this.matchMachineInput(e, t, n, r, i, a);
	}
	submatches(e, t, n, r, i, a, o = null) {
		let s = e.isUTF16Encoding() ? j.fromUTF16(e.asCharSequence(), 0, n, r) : j.fromUTF8(e.asBytes(), 0, n, r), c = i === w.ANCHOR_BOTH ? i : w.ANCHOR_POS;
		return this.executeEngine(s, t, c, 2 * a, o);
	}
	matchMachineInput(e, t, n, r, i, a = null, o = null) {
		if (t > n) return [!1, null];
		let s = e.isUTF16Encoding() ? j.fromUTF16(e.asCharSequence(), 0, n) : j.fromUTF8(e.asBytes(), 0, n), c = this.executeEngine(s, t, r, 2 * i, a, o);
		return c === null ? [!1, null] : [!0, c];
	}
	matchUTF8(e) {
		return this.executeEngine(j.fromUTF8(e), 0, w.UNANCHORED, 0) !== null;
	}
	replaceAll(e, t) {
		return this.replaceAllFunc(e, () => t, 2 * e.length + 1);
	}
	replaceFirst(e, t) {
		return this.replaceAllFunc(e, () => t, 1);
	}
	replaceAllFunc(e, t, n) {
		let r = 0, i = 0, a = "", o = j.fromUTF16(e), s = this.createLookbehindState(), c = this.createPrefilterState(), l = 0;
		for (; i <= e.length;) {
			let u = this.executeEngine(o, i, w.UNANCHORED, 2, s, c);
			if (u === null || u.length === 0) break;
			a += e.substring(r, u[0]), (u[1] > r || u[0] === 0) && (a += t(e.substring(u[0], u[1])), l++), r = u[1];
			let d = o.step(i) & 7;
			if (i + d > u[1] ? i += d : i + 1 > u[1] ? i++ : i = u[1], l >= n) break;
		}
		return a += e.substring(r);
	}
	pad(e) {
		if (e === null) return null;
		let t = (1 + this.numSubexp) * 2;
		if (e.length < t) {
			let n = Array(t).fill(-1);
			for (let t = 0; t < e.length; t++) n[t] = e[t];
			e = n;
		}
		return e;
	}
	allMatches(e, t, n = (e) => e) {
		let r = [], i = e.endPos();
		t < 0 && (t = i + 1);
		let a = 0, o = 0, s = -1, c = this.createLookbehindState(), l = this.createPrefilterState();
		for (; o < t && a <= i;) {
			let t = this.executeEngine(e, a, w.UNANCHORED, this.prog.numCap, c, l);
			if (t === null || t.length === 0) break;
			let u = !0;
			if (t[1] === a) {
				t[0] === s && (u = !1);
				let n = e.step(a);
				n < 0 ? a = i + 1 : a += n & 7;
			} else a = t[1];
			s = t[1], u && (r.push(n(this.pad(t))), o++);
		}
		return r;
	}
	findUTF8(e) {
		let t = this.executeEngine(j.fromUTF8(e), 0, w.UNANCHORED, 2);
		return t === null ? null : e.slice(t[0], t[1]);
	}
	findUTF8Index(e) {
		let t = this.executeEngine(j.fromUTF8(e), 0, w.UNANCHORED, 2);
		return t === null ? null : t.slice(0, 2);
	}
	find(e) {
		let t = this.executeEngine(j.fromUTF16(e), 0, w.UNANCHORED, 2);
		return t === null ? "" : e.substring(t[0], t[1]);
	}
	findIndex(e) {
		return this.executeEngine(j.fromUTF16(e), 0, w.UNANCHORED, 2);
	}
	findUTF8Submatch(e) {
		let t = this.executeEngine(j.fromUTF8(e), 0, w.UNANCHORED, this.prog.numCap);
		if (t === null) return null;
		let n = Array(1 + this.numSubexp).fill(null);
		for (let r = 0; r < n.length; r++) 2 * r < t.length && t[2 * r] >= 0 && (n[r] = e.slice(t[2 * r], t[2 * r + 1]));
		return n;
	}
	findUTF8SubmatchIndex(e) {
		return this.pad(this.executeEngine(j.fromUTF8(e), 0, w.UNANCHORED, this.prog.numCap));
	}
	findSubmatch(e) {
		let t = this.executeEngine(j.fromUTF16(e), 0, w.UNANCHORED, this.prog.numCap);
		if (t === null) return null;
		let n = Array(1 + this.numSubexp).fill(null);
		for (let r = 0; r < n.length; r++) 2 * r < t.length && t[2 * r] >= 0 && (n[r] = e.substring(t[2 * r], t[2 * r + 1]));
		return n;
	}
	findSubmatchIndex(e) {
		return this.pad(this.executeEngine(j.fromUTF16(e), 0, w.UNANCHORED, this.prog.numCap));
	}
	findAllUTF8(e, t) {
		let n = this.allMatches(j.fromUTF8(e), t, (t) => e.slice(t[0], t[1]));
		return n.length === 0 ? null : n;
	}
	findAllUTF8Index(e, t) {
		let n = this.allMatches(j.fromUTF8(e), t, (e) => e.slice(0, 2));
		return n.length === 0 ? null : n;
	}
	findAll(e, t) {
		let n = this.allMatches(j.fromUTF16(e), t, (t) => e.substring(t[0], t[1]));
		return n.length === 0 ? null : n;
	}
	findAllIndex(e, t) {
		let n = this.allMatches(j.fromUTF16(e), t, (e) => e.slice(0, 2));
		return n.length === 0 ? null : n;
	}
	findAllUTF8Submatch(e, t) {
		let n = this.allMatches(j.fromUTF8(e), t, (t) => {
			let n = Array(t.length / 2 | 0).fill(null);
			for (let r = 0; r < n.length; r++) t[2 * r] >= 0 && (n[r] = e.slice(t[2 * r], t[2 * r + 1]));
			return n;
		});
		return n.length === 0 ? null : n;
	}
	findAllUTF8SubmatchIndex(e, t) {
		let n = this.allMatches(j.fromUTF8(e), t);
		return n.length === 0 ? null : n;
	}
	findAllSubmatch(e, t) {
		let n = this.allMatches(j.fromUTF16(e), t, (t) => {
			let n = Array(t.length / 2 | 0).fill(null);
			for (let r = 0; r < n.length; r++) t[2 * r] >= 0 && (n[r] = e.substring(t[2 * r], t[2 * r + 1]));
			return n;
		});
		return n.length === 0 ? null : n;
	}
	findAllSubmatchIndex(e, t) {
		let n = this.allMatches(j.fromUTF16(e), t);
		return n.length === 0 ? null : n;
	}
};
(class e {
	static UNANCHORED = w.UNANCHORED;
	static ANCHOR_START = w.ANCHOR_START;
	static ANCHOR_BOTH = w.ANCHOR_BOTH;
	constructor(t = e.UNANCHORED, n = 0, r = 8388608) {
		if (![
			e.UNANCHORED,
			e.ANCHOR_START,
			e.ANCHOR_BOTH
		].includes(t)) throw new wh("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");
		if (A.checkFlags(n), typeof r != "number" || Number.isNaN(r) || r < 0) throw TypeError(`maxMem must be a number of bytes, not ${typeof r == "number" ? r : A.typeName(r)}`);
		this.anchor = t, this.jsFlags = n, this.maxMem = r;
		let i = w.PERL;
		(n & uh.DISABLE_UNICODE_GROUPS) !== 0 && (i &= ~w.UNICODE_GROUPS), (n & uh.LOOKBEHINDS) !== 0 && (i |= w.LOOKBEHIND), this.re2Flags = i, this.regexps = [], this.prog = null, this.dfa = null, this.dummyRe2 = null;
	}
	add(e) {
		if (this.prog) throw new Sh("Cannot add patterns after compile");
		A.checkPattern(e), e = A.toText(e);
		let t = e;
		(this.jsFlags & uh.CASE_INSENSITIVE) !== 0 && (t = `(?i)${t}`), (this.jsFlags & uh.DOTALL) !== 0 && (t = `(?s)${t}`), (this.jsFlags & uh.MULTILINE) !== 0 && (t = `(?m)${t}`);
		let n = u1.parse(t, this.re2Flags);
		return this.regexps.push(h1.simplify(n)), this.regexps.length - 1;
	}
	compile() {
		this.prog || (this.prog = m1.compileSet(this.regexps), this.dfa = new xg(this.prog, this.maxMem), this.dummyRe2 = {
			prog: this.prog,
			cond: this.prog.startCond(),
			prefix: "",
			prefixRune: 0,
			longest: !1
		});
	}
	match(t) {
		this.prog || this.compile();
		let n = A.isByteArray(t) ? j.fromUTF8(t) : j.fromUTF16(t), r = w.UNANCHORED;
		this.anchor === e.ANCHOR_START ? r = w.ANCHOR_START : this.anchor === e.ANCHOR_BOTH && (r = w.ANCHOR_BOTH);
		let i = this.dfa.matchSet(n, 0, r);
		if (i !== null) return i;
		let a = mg.fromRE2(this.dummyRe2);
		return a.init(0), a.matchSet(n, 0, r);
	}
});
var _1 = [
	[9, 13],
	[32, 32],
	[160, 160],
	[5760, 5760],
	[8192, 8202],
	[8232, 8233],
	[8239, 8239],
	[8287, 8287],
	[12288, 12288],
	[65279, 65279]
], v1 = (e) => {
	let t = [], n = 0;
	for (let [r, i] of e) r > n && t.push([n, r - 1]), n = i + 1;
	return n <= O.MAX_RUNE && t.push([n, O.MAX_RUNE]), t;
}, y1 = (e) => `\\x{${e.toString(16).toUpperCase()}}`, b1 = (e) => e.map(([e, t]) => e === t ? y1(e) : `${y1(e)}-${y1(t)}`).join(""), x1 = b1(_1), S1 = b1(v1(_1)), C1 = "[^\\n\\r\\x{2028}\\x{2029}]", w1 = "unsupported named backreference", T1 = "unsupported class set syntax of the v flag", E1 = class e {
	static isHexadecimal(e) {
		return "0" <= e && e <= "9" || "A" <= e && e <= "F" || "a" <= e && e <= "f";
	}
	static unicodeEscapeAt(t, n) {
		if (t[n] !== "\\" || t[n + 1] !== "u" || n + 5 >= t.length) return -1;
		for (let r = n + 2; r < n + 6; r++) if (!e.isHexadecimal(t[r])) return -1;
		return parseInt(t.substring(n + 2, n + 6), 16);
	}
	static dotAllInGroup(e, t, n) {
		let r = n, i = !0;
		for (let n = t; n < e.length; n++) {
			let t = e[n];
			if (t === ":") return r;
			if (t === "-" && i) i = !1;
			else if (t === "s") r = i;
			else if (t !== "i" && t !== "m") break;
		}
		return n;
	}
	static translate(t) {
		let n = "", r = !1, i = !1, a = !1;
		if (Object.prototype.toString.call(t) === "[object RegExp]" && (t.ignoreCase && (n += "i"), t.multiline && (n += "m"), t.dotAll && (n += "s"), r = !0, i = t.dotAll === !0, a = t.unicodeSets === !0, t = t.source), !A.isString(t)) return t;
		t = A.toText(t);
		let o = "", s = !1, c = t.length;
		c === 0 && (o = "(?:)", s = !0);
		let l = !1, u = 0, d = [], f = !1, p = null, m = 0;
		for (; m < c;) {
			let n = t[m];
			if (n === "\\") {
				if (m + 1 < c) switch (n = t[m + 1]) {
					case "\\":
						o += "\\\\", m += 2;
						continue;
					case "c":
						if (m + 2 < c) {
							let e = t[m + 2].charCodeAt(0);
							if (e >= 65 && e <= 90 || e >= 97 && e <= 122) {
								let t = e % 32;
								o += "\\x", o += (t >> 4).toString(16).toUpperCase(), o += (t & 15).toString(16).toUpperCase(), m += 3, s = !0;
								continue;
							}
						}
						o += "c", m += 2, s = !0;
						continue;
					case "u":
						if (m + 2 < c) {
							if (t[m + 2] === "{") {
								let n = m + 3, r = !1, i = !1;
								for (; n < c;) {
									let a = t[n];
									if (a === "}") {
										i = !0;
										break;
									}
									if (!e.isHexadecimal(a)) break;
									r = !0, n++;
								}
								if (i && r) {
									o += "\\x", m += 2, s = !0;
									continue;
								}
							} else {
								let n = e.unicodeEscapeAt(t, m);
								if (n >= 0) {
									let r = n >= 55296 && n <= 56319 ? e.unicodeEscapeAt(t, m + 6) : -1;
									r >= 56320 && r <= 57343 ? (o += y1((n - 55296 << 10) + (r - 56320) + 65536), m += 12) : (o += "\\x{" + t.substring(m + 2, m + 6) + "}", m += 6), s = !0;
									continue;
								}
							}
						}
						o += "u", m += 2, s = !0;
						continue;
					case "x": {
						let n = !1;
						if (m + 2 < c && t[m + 2] === "{") {
							let r = m + 3, i = !1, a = !1;
							for (; r < c;) {
								let n = t[r];
								if (n === "}") {
									a = !0;
									break;
								}
								if (!e.isHexadecimal(n)) break;
								i = !0, r++;
							}
							a && i && (n = !0);
						} else m + 3 < c && e.isHexadecimal(t[m + 2]) && e.isHexadecimal(t[m + 3]) && (n = !0);
						n ? (o += "\\x", m += 2) : (o += "x", m += 2, s = !0);
						continue;
					}
					case "s":
					case "S":
						l ? (o += n === "s" ? x1 : S1, m += 2, t[m] === "-" && !a && (o += "\\-", m += 1)) : (o += (n === "s" ? "[" : "[^") + x1 + "]", m += 2), s = !0;
						continue;
					case "k":
						if (!l && p === null) {
							let e = t[m + 2] === "<" ? t.indexOf(">", m + 3) : -1;
							p = e < 0 ? "\\k" : t.substring(m, e + 1);
						}
						o += "k", m += 2, s = !0;
						continue;
					case "n":
					case "r":
					case "t":
					case "a":
					case "f":
					case "v":
					case "d":
					case "D":
					case "w":
					case "W":
					case "b":
					case "B":
					case "p":
					case "P":
					case "A":
					case "z":
					case "Q":
					case "E":
					case "0":
					case "1":
					case "2":
					case "3":
					case "4":
					case "5":
					case "6":
					case "7":
						o += "\\" + n, m += 2;
						continue;
					default: {
						if (n === "q" && l && a) throw new k(T1, t.substring(u));
						let e = t.codePointAt(m + 1);
						if (e >= 48 && e <= 57 || e >= 65 && e <= 90 || e >= 97 && e <= 122) {
							let n = A.charCount(e);
							o += t.substring(m + 1, m + 1 + n), m += n + 1, s = !0;
						} else {
							o += "\\";
							let n = A.charCount(e);
							o += t.substring(m + 1, m + 1 + n), m += n + 1;
						}
						continue;
					}
				}
			} else if (n === "/") {
				o += "\\/", m += 1, s = !0;
				continue;
			} else if (n === "." && !l && r && !i) {
				o += C1, m += 1, s = !0;
				continue;
			} else if (l && a && (n === "[" || (n === "-" || n === "&") && t[m + 1] === n)) throw new k(T1, t.substring(u));
			else if (l && n === "-" && t[m + 1] === "\\" && (t[m + 2] === "s" || t[m + 2] === "S")) {
				o += "\\-", m += 1, s = !0;
				continue;
			} else if (n === "[") {
				if (!l && t[m + 1] === "]") {
					o += "[^\\x00-\\x{10FFFF}]", m += 2, s = !0;
					continue;
				}
				if (!l && t[m + 1] === "^" && t[m + 2] === "]") {
					o += "[\\x00-\\x{10FFFF}]", m += 3, s = !0;
					continue;
				}
				l || (u = m), l = !0;
			} else if (n === "]") l = !1;
			else if (!l && n === "(") {
				if (d.push(i), t[m + 1] === "?") {
					if (t[m + 2] === "<" && m + 3 < c && !"=!>)".includes(t[m + 3])) {
						f = !0, o += "(?P<", m += 3, s = !0;
						continue;
					}
					i = e.dotAllInGroup(t, m + 2, i);
				}
			} else !l && n === ")" && d.length > 0 && (i = d.pop());
			let h = t.codePointAt(m), g = A.charCount(h);
			o += t.substring(m, m + g), m += g;
		}
		if (f && p !== null) throw new k(w1, p);
		let h = s ? o : t;
		return n.length > 0 ? `(?${n})${h}` : h;
	}
}, e0 = (e, t) => {
	let n = e.matchArray();
	return n.index = e.start(0), n.input = t, n.groups = e.namedGroupsObject(), n;
}, t0 = class e {
	static CASE_INSENSITIVE = uh.CASE_INSENSITIVE;
	static DOTALL = uh.DOTALL;
	static MULTILINE = uh.MULTILINE;
	static DISABLE_UNICODE_GROUPS = uh.DISABLE_UNICODE_GROUPS;
	static LONGEST_MATCH = uh.LONGEST_MATCH;
	static LOOKBEHINDS = uh.LOOKBEHINDS;
	static quote(e) {
		return A.quoteMeta(e);
	}
	static quoteReplacement(e, t = !1) {
		return dg.quoteReplacement(e, t);
	}
	static translateRegExp(e) {
		return E1.translate(e);
	}
	static compile(t, n = 0) {
		A.checkPattern(t), A.checkFlags(n), t = A.toText(t);
		let r = t;
		(n & e.CASE_INSENSITIVE) !== 0 && (r = `(?i)${r}`), (n & e.DOTALL) !== 0 && (r = `(?s)${r}`), (n & e.MULTILINE) !== 0 && (r = `(?m)${r}`);
		let i = w.PERL;
		(n & e.DISABLE_UNICODE_GROUPS) !== 0 && (i &= ~w.UNICODE_GROUPS), (n & e.LOOKBEHINDS) !== 0 && (i |= w.LOOKBEHIND);
		let a = new e(t, n);
		return a.re2Input = g1.compileImpl(r, i, (n & e.LONGEST_MATCH) !== 0), a;
	}
	static matches(t, n) {
		return e.compile(t).testExact(n);
	}
	static initTest(t, n, r) {
		if (t == null) throw Error("pattern is null");
		if (r == null) throw Error("re2 is null");
		let i = new e(t, n);
		return i.re2Input = r, i;
	}
	constructor(e, t) {
		this.patternInput = e, this.flagsInput = t, this.re2Input = null;
	}
	reset() {
		this.re2Input.reset();
	}
	flags() {
		return this.flagsInput;
	}
	pattern() {
		return this.patternInput;
	}
	re2() {
		return this.re2Input;
	}
	matches(e) {
		return this.testExact(e);
	}
	matcher(e) {
		return A.isByteArray(e) && (e = sg.utf8(e)), new dg(this, e);
	}
	test(e) {
		return A.isByteArray(e) ? this.re2Input.matchUTF8(e) : this.re2Input.match(e);
	}
	testExact(e) {
		let t = A.isByteArray(e) ? j.fromUTF8(e) : j.fromUTF16(e);
		return this.re2Input.executeEngine(t, 0, w.ANCHOR_BOTH, 0) !== null;
	}
	exec(e) {
		let t = this.matcher(e);
		return t.find() ? e0(t, e) : null;
	}
	split(e, t = 0) {
		if (!Number.isInteger(t)) throw TypeError(`The limit must be an integer, not ${typeof t == "number" ? t : A.typeName(t)}`);
		let n = this.matcher(e), r = [], i = 0, a = 0;
		for (; n.find();) if (a === 0 && n.end() === 0) a = n.end();
		else {
			if (t > 0 && r.length === t - 1) break;
			if (a === n.start()) {
				if (t === 0) {
					i += 1, a = n.end();
					continue;
				}
			} else for (; i > 0;) r.push(""), --i;
			r.push(n.substring(a, n.start())), a = n.end();
		}
		if (t === 0 && a !== n.inputLength()) {
			for (; i > 0;) r.push(""), --i;
			r.push(n.substring(a, n.inputLength()));
		}
		return (t !== 0 || r.length === 0 && !(a === n.inputLength() && a > 0)) && r.push(n.substring(a, n.inputLength())), r;
	}
	*matchAll(e) {
		let t = this.matcher(e);
		for (; t.find();) yield e0(t, e);
	}
	toString() {
		return this.patternInput;
	}
	programSize() {
		return this.re2Input.numberOfInstructions();
	}
	groupCount() {
		return this.re2Input.numberOfCapturingGroups();
	}
	namedGroups() {
		return this.re2Input.namedGroups;
	}
	equals(e) {
		return this === e ? !0 : e === null || this.constructor !== e.constructor ? !1 : this.flagsInput === e.flagsInput && this.patternInput === e.patternInput;
	}
}, n0 = "13.5.0", r0 = new gt("@firebase/firestore");
function i0() {
	return r0.logLevel;
}
function I(e, ...t) {
	if (r0.logLevel <= y.DEBUG) {
		let n = t.map(s0);
		r0.debug(`Firestore (${n0}): ${e}`, ...n);
	}
}
function a0(e, ...t) {
	if (r0.logLevel <= y.ERROR) {
		let n = t.map(s0);
		r0.error(`Firestore (${n0}): ${e}`, ...n);
	}
}
function o0(e, ...t) {
	if (r0.logLevel <= y.WARN) {
		let n = t.map(s0);
		r0.warn(`Firestore (${n0}): ${e}`, ...n);
	}
}
function s0(e) {
	if (typeof e == "string") return e;
	try {
		return function(e) {
			return JSON.stringify(e);
		}(e);
	} catch {
		return e;
	}
}
function L(e, t, n) {
	let r = "Unexpected state";
	typeof t == "string" ? r = t : n = t, c0(e, r, n);
}
function c0(e, t, n) {
	let r = `FIRESTORE (${n0}) INTERNAL ASSERTION FAILED: ${t} (ID: ${e.toString(16)})`;
	if (n !== void 0) try {
		r += " CONTEXT: " + JSON.stringify(n);
	} catch {
		r += " CONTEXT: " + n;
	}
	throw a0(r), Error(r);
}
function R(e, t, n, r) {
	let i = "Unexpected state";
	typeof n == "string" ? i = n : r = n, e || c0(t, i, r);
}
function l0(e, t) {
	return e;
}
function u0(e) {
	let t = typeof self < "u" && (self.crypto || self.msCrypto), n = new Uint8Array(e);
	if (t && typeof t.getRandomValues == "function") t.getRandomValues(n);
	else for (let t = 0; t < e; t++) n[t] = Math.floor(256 * Math.random());
	return n;
}
var d0 = class {
	static newId() {
		let e = "";
		for (; e.length < 20;) {
			let t = u0(40);
			for (let n = 0; n < t.length; ++n) e.length < 20 && t[n] < 248 && (e += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(t[n] % 62));
		}
		return e;
	}
};
function z(e, t) {
	return e < t ? -1 : +(e > t);
}
function f0(e, t) {
	let n = Math.min(e.length, t.length);
	for (let r = 0; r < n; r++) {
		let n = e.charAt(r), i = t.charAt(r);
		if (n !== i) return h0(n) === h0(i) ? z(n, i) : h0(n) ? 1 : -1;
	}
	return z(e.length, t.length);
}
var p0 = 55296, m0 = 57343;
function h0(e) {
	let t = e.charCodeAt(0);
	return t >= p0 && t <= m0;
}
function g0(e, t, n) {
	return e.length === t.length && e.every((e, r) => n(e, t[r]));
}
var _0 = class e {
	constructor(e, t) {
		this.comparator = e, this.root = t || y0.EMPTY;
	}
	insert(t, n) {
		return new e(this.comparator, this.root.insert(t, n, this.comparator).copy(null, null, y0.BLACK, null, null));
	}
	remove(t) {
		return new e(this.comparator, this.root.remove(t, this.comparator).copy(null, null, y0.BLACK, null, null));
	}
	get(e) {
		let t = this.root;
		for (; !t.isEmpty();) {
			let n = this.comparator(e, t.key);
			if (n === 0) return t.value;
			n < 0 ? t = t.left : n > 0 && (t = t.right);
		}
		return null;
	}
	indexOf(e) {
		let t = 0, n = this.root;
		for (; !n.isEmpty();) {
			let r = this.comparator(e, n.key);
			if (r === 0) return t + n.left.size;
			r < 0 ? n = n.left : (t += n.left.size + 1, n = n.right);
		}
		return -1;
	}
	isEmpty() {
		return this.root.isEmpty();
	}
	get size() {
		return this.root.size;
	}
	minKey() {
		return this.root.minKey();
	}
	maxKey() {
		return this.root.maxKey();
	}
	inorderTraversal(e) {
		return this.root.inorderTraversal(e);
	}
	forEach(e) {
		this.inorderTraversal((t, n) => (e(t, n), !1));
	}
	toString() {
		let e = [];
		return this.inorderTraversal((t, n) => (e.push(`${t}:${n}`), !1)), `{${e.join(", ")}}`;
	}
	reverseTraversal(e) {
		return this.root.reverseTraversal(e);
	}
	getIterator() {
		return new v0(this.root, null, this.comparator, !1);
	}
	getIteratorFrom(e) {
		return new v0(this.root, e, this.comparator, !1);
	}
	getReverseIterator() {
		return new v0(this.root, null, this.comparator, !0);
	}
	getReverseIteratorFrom(e) {
		return new v0(this.root, e, this.comparator, !0);
	}
}, v0 = class {
	constructor(e, t, n, r) {
		this.isReverse = r, this.nodeStack = [];
		let i = 1;
		for (; !e.isEmpty();) if (i = t ? n(e.key, t) : 1, t && r && (i *= -1), i < 0) e = this.isReverse ? e.left : e.right;
		else {
			if (i === 0) {
				this.nodeStack.push(e);
				break;
			}
			this.nodeStack.push(e), e = this.isReverse ? e.right : e.left;
		}
	}
	getNext() {
		let e = this.nodeStack.pop(), t = {
			key: e.key,
			value: e.value
		};
		if (this.isReverse) for (e = e.left; !e.isEmpty();) this.nodeStack.push(e), e = e.right;
		else for (e = e.right; !e.isEmpty();) this.nodeStack.push(e), e = e.left;
		return t;
	}
	hasNext() {
		return this.nodeStack.length > 0;
	}
	peek() {
		if (this.nodeStack.length === 0) return null;
		let e = this.nodeStack[this.nodeStack.length - 1];
		return {
			key: e.key,
			value: e.value
		};
	}
}, y0 = class e {
	constructor(t, n, r, i, a) {
		this.key = t, this.value = n, this.color = r ?? e.RED, this.left = i ?? e.EMPTY, this.right = a ?? e.EMPTY, this.size = this.left.size + 1 + this.right.size;
	}
	copy(t, n, r, i, a) {
		return new e(t ?? this.key, n ?? this.value, r ?? this.color, i ?? this.left, a ?? this.right);
	}
	isEmpty() {
		return !1;
	}
	inorderTraversal(e) {
		return this.left.inorderTraversal(e) || e(this.key, this.value) || this.right.inorderTraversal(e);
	}
	reverseTraversal(e) {
		return this.right.reverseTraversal(e) || e(this.key, this.value) || this.left.reverseTraversal(e);
	}
	min() {
		return this.left.isEmpty() ? this : this.left.min();
	}
	minKey() {
		return this.min().key;
	}
	maxKey() {
		return this.right.isEmpty() ? this.key : this.right.maxKey();
	}
	insert(e, t, n) {
		let r = this, i = n(e, r.key);
		return (r = i < 0 ? r.copy(null, null, null, r.left.insert(e, t, n), null) : i === 0 ? r.copy(null, t, null, null, null) : r.copy(null, null, null, null, r.right.insert(e, t, n))).fixUp();
	}
	removeMin() {
		if (this.left.isEmpty()) return e.EMPTY;
		let t = this;
		return t.left.isRed() || t.left.left.isRed() || (t = t.moveRedLeft()), (t = t.copy(null, null, null, t.left.removeMin(), null)).fixUp();
	}
	remove(t, n) {
		let r, i = this;
		if (n(t, i.key) < 0) i.left.isEmpty() || i.left.isRed() || i.left.left.isRed() || (i = i.moveRedLeft()), i = i.copy(null, null, null, i.left.remove(t, n), null);
		else {
			if (i.left.isRed() && (i = i.rotateRight()), i.right.isEmpty() || i.right.isRed() || i.right.left.isRed() || (i = i.moveRedRight()), n(t, i.key) === 0) {
				if (i.right.isEmpty()) return e.EMPTY;
				r = i.right.min(), i = i.copy(r.key, r.value, null, null, i.right.removeMin());
			}
			i = i.copy(null, null, null, null, i.right.remove(t, n));
		}
		return i.fixUp();
	}
	isRed() {
		return this.color;
	}
	fixUp() {
		let e = this;
		return e.right.isRed() && !e.left.isRed() && (e = e.rotateLeft()), e.left.isRed() && e.left.left.isRed() && (e = e.rotateRight()), e.left.isRed() && e.right.isRed() && (e = e.colorFlip()), e;
	}
	moveRedLeft() {
		let e = this.colorFlip();
		return e.right.left.isRed() && (e = e.copy(null, null, null, null, e.right.rotateRight()), e = e.rotateLeft(), e = e.colorFlip()), e;
	}
	moveRedRight() {
		let e = this.colorFlip();
		return e.left.left.isRed() && (e = e.rotateRight(), e = e.colorFlip()), e;
	}
	rotateLeft() {
		let t = this.copy(null, null, e.RED, null, this.right.left);
		return this.right.copy(null, null, this.color, t, null);
	}
	rotateRight() {
		let t = this.copy(null, null, e.RED, this.left.right, null);
		return this.left.copy(null, null, this.color, null, t);
	}
	colorFlip() {
		let e = this.left.copy(null, null, !this.left.color, null, null), t = this.right.copy(null, null, !this.right.color, null, null);
		return this.copy(null, null, !this.color, e, t);
	}
	checkMaxDepth() {
		return 2 ** this.check() <= this.size + 1;
	}
	check() {
		if (this.isRed() && this.left.isRed()) throw L(43730, {
			key: this.key,
			value: this.value
		});
		if (this.right.isRed()) throw L(14113, {
			key: this.key,
			value: this.value
		});
		let e = this.left.check();
		if (e !== this.right.check()) throw L(27949);
		return e + +!this.isRed();
	}
};
y0.EMPTY = null, y0.RED = !0, y0.BLACK = !1, y0.EMPTY = new class {
	constructor() {
		this.size = 0;
	}
	get key() {
		throw L(57766);
	}
	get value() {
		throw L(16141);
	}
	get color() {
		throw L(16727);
	}
	get left() {
		throw L(29726);
	}
	get right() {
		throw L(36894);
	}
	copy(e, t, n, r, i) {
		return this;
	}
	insert(e, t, n) {
		return new y0(e, t);
	}
	remove(e, t) {
		return this;
	}
	isEmpty() {
		return !0;
	}
	inorderTraversal(e) {
		return !1;
	}
	reverseTraversal(e) {
		return !1;
	}
	minKey() {
		return null;
	}
	maxKey() {
		return null;
	}
	isRed() {
		return !1;
	}
	checkMaxDepth() {
		return !0;
	}
	check() {
		return 0;
	}
}();
var b0 = class e {
	constructor(e) {
		this.comparator = e, this.data = new _0(this.comparator);
	}
	has(e) {
		return this.data.get(e) !== null;
	}
	first() {
		return this.data.minKey();
	}
	last() {
		return this.data.maxKey();
	}
	get size() {
		return this.data.size;
	}
	indexOf(e) {
		return this.data.indexOf(e);
	}
	forEach(e) {
		this.data.inorderTraversal((t, n) => (e(t), !1));
	}
	forEachInRange(e, t) {
		let n = this.data.getIteratorFrom(e[0]);
		for (; n.hasNext();) {
			let r = n.getNext();
			if (this.comparator(r.key, e[1]) >= 0) return;
			t(r.key);
		}
	}
	forEachWhile(e, t) {
		let n;
		for (n = t === void 0 ? this.data.getIterator() : this.data.getIteratorFrom(t); n.hasNext();) if (!e(n.getNext().key)) return;
	}
	firstAfterOrEqual(e) {
		let t = this.data.getIteratorFrom(e);
		return t.hasNext() ? t.getNext().key : null;
	}
	getIterator() {
		return new x0(this.data.getIterator());
	}
	getIteratorFrom(e) {
		return new x0(this.data.getIteratorFrom(e));
	}
	add(e) {
		return this.copy(this.data.remove(e).insert(e, !0));
	}
	delete(e) {
		return this.has(e) ? this.copy(this.data.remove(e)) : this;
	}
	isEmpty() {
		return this.data.isEmpty();
	}
	unionWith(e) {
		let t = this;
		return t.size < e.size && (t = e, e = this), e.forEach((e) => {
			t = t.add(e);
		}), t;
	}
	isEqual(t) {
		if (!(t instanceof e) || this.size !== t.size) return !1;
		let n = this.data.getIterator(), r = t.data.getIterator();
		for (; n.hasNext();) {
			let e = n.getNext().key, t = r.getNext().key;
			if (this.comparator(e, t) !== 0) return !1;
		}
		return !0;
	}
	toArray() {
		let e = [];
		return this.forEach((t) => {
			e.push(t);
		}), e;
	}
	toString() {
		let e = [];
		return this.forEach((t) => e.push(t)), "SortedSet(" + e.toString() + ")";
	}
	copy(t) {
		let n = new e(this.comparator);
		return n.data = t, n;
	}
}, x0 = class {
	constructor(e) {
		this.iter = e;
	}
	getNext() {
		return this.iter.getNext().key;
	}
	hasNext() {
		return this.iter.hasNext();
	}
}, B = {
	OK: "ok",
	CANCELLED: "cancelled",
	UNKNOWN: "unknown",
	INVALID_ARGUMENT: "invalid-argument",
	DEADLINE_EXCEEDED: "deadline-exceeded",
	NOT_FOUND: "not-found",
	ALREADY_EXISTS: "already-exists",
	PERMISSION_DENIED: "permission-denied",
	UNAUTHENTICATED: "unauthenticated",
	RESOURCE_EXHAUSTED: "resource-exhausted",
	FAILED_PRECONDITION: "failed-precondition",
	ABORTED: "aborted",
	OUT_OF_RANGE: "out-of-range",
	UNIMPLEMENTED: "unimplemented",
	INTERNAL: "internal",
	UNAVAILABLE: "unavailable",
	DATA_LOSS: "data-loss"
}, V = class extends me {
	constructor(e, t) {
		super(e, t), this.code = e, this.message = t, this.toString = () => `${this.name}: [code=${this.code}]: ${this.message}`;
	}
}, S0 = "__name__", C0 = class e {
	constructor(e, t, n) {
		t === void 0 ? t = 0 : t > e.length && L(637, {
			offset: t,
			range: e.length
		}), n === void 0 ? n = e.length - t : n > e.length - t && L(1746, {
			length: n,
			range: e.length - t
		}), this.segments = e, this.offset = t, this.len = n;
	}
	get length() {
		return this.len;
	}
	isEqual(t) {
		return e.comparator(this, t) === 0;
	}
	child(t) {
		let n = this.segments.slice(this.offset, this.limit());
		return t instanceof e ? t.forEach((e) => {
			n.push(e);
		}) : n.push(t), this.construct(n);
	}
	limit() {
		return this.offset + this.length;
	}
	popFirst(e) {
		return e = e === void 0 ? 1 : e, this.construct(this.segments, this.offset + e, this.length - e);
	}
	popLast() {
		return this.construct(this.segments, this.offset, this.length - 1);
	}
	firstSegment() {
		return this.segments[this.offset];
	}
	lastSegment() {
		return this.get(this.length - 1);
	}
	get(e) {
		return this.segments[this.offset + e];
	}
	isEmpty() {
		return this.length === 0;
	}
	isPrefixOf(e) {
		if (e.length < this.length) return !1;
		for (let t = 0; t < this.length; t++) if (this.get(t) !== e.get(t)) return !1;
		return !0;
	}
	isImmediateParentOf(e) {
		if (this.length + 1 !== e.length) return !1;
		for (let t = 0; t < this.length; t++) if (this.get(t) !== e.get(t)) return !1;
		return !0;
	}
	forEach(e) {
		for (let t = this.offset, n = this.limit(); t < n; t++) e(this.segments[t]);
	}
	toArray() {
		return this.segments.slice(this.offset, this.limit());
	}
	static comparator(t, n) {
		let r = Math.min(t.length, n.length);
		for (let i = 0; i < r; i++) {
			let r = e.compareSegments(t.get(i), n.get(i));
			if (r !== 0) return r;
		}
		return z(t.length, n.length);
	}
	static compareSegments(t, n) {
		let r = e.isNumericId(t), i = e.isNumericId(n);
		return r && !i ? -1 : !r && i ? 1 : r && i ? e.extractNumericId(t).compare(e.extractNumericId(n)) : f0(t, n);
	}
	static isNumericId(e) {
		return e.startsWith("__id") && e.endsWith("__");
	}
	static extractNumericId(e) {
		return Tm.fromString(e.substring(4, e.length - 2));
	}
}, w0 = class e extends C0 {
	construct(t, n, r) {
		return new e(t, n, r);
	}
	canonicalString() {
		return this.toArray().join("/");
	}
	toString() {
		return this.canonicalString();
	}
	toStringWithLeadingSlash() {
		return `/${this.canonicalString()}`;
	}
	toUriEncodedString() {
		return this.toArray().map(encodeURIComponent).join("/");
	}
	static fromString(...t) {
		let n = [];
		for (let e of t) {
			if (e.indexOf("//") >= 0) throw new V(B.INVALID_ARGUMENT, `Invalid segment (${e}). Paths must not contain // in them.`);
			n.push(...e.split("/").filter((e) => e.length > 0));
		}
		return new e(n);
	}
	static emptyPath() {
		return new e([]);
	}
}, T0 = /^[_a-zA-Z][_a-zA-Z0-9]*$/, E0 = class e extends C0 {
	construct(t, n, r) {
		return new e(t, n, r);
	}
	static isValidIdentifier(e) {
		return T0.test(e);
	}
	canonicalString() {
		return this.toArray().map((t) => (t = t.replace(/\\/g, "\\\\").replace(/`/g, "\\`"), e.isValidIdentifier(t) || (t = "`" + t + "`"), t)).join(".");
	}
	toString() {
		return this.canonicalString();
	}
	isKeyField() {
		return this.length === 1 && this.get(0) === S0;
	}
	static keyField() {
		return new e([S0]);
	}
	static fromServerFormat(t) {
		let n = [], r = "", i = 0, a = () => {
			if (r.length === 0) throw new V(B.INVALID_ARGUMENT, `Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);
			n.push(r), r = "";
		}, o = !1;
		for (; i < t.length;) {
			let e = t[i];
			if (e === "\\") {
				if (i + 1 === t.length) throw new V(B.INVALID_ARGUMENT, "Path has trailing escape character: " + t);
				let e = t[i + 1];
				if (e !== "\\" && e !== "." && e !== "`") throw new V(B.INVALID_ARGUMENT, "Path has invalid escape sequence: " + t);
				r += e, i += 2;
			} else e === "`" ? (o = !o, i++) : e !== "." || o ? (r += e, i++) : (a(), i++);
		}
		if (a(), o) throw new V(B.INVALID_ARGUMENT, "Unterminated ` in path: " + t);
		return new e(n);
	}
	static emptyPath() {
		return new e([]);
	}
}, ev = class e {
	constructor(e) {
		this.fields = e, e.sort(E0.comparator);
	}
	static empty() {
		return new e([]);
	}
	unionWith(t) {
		let n = new b0(E0.comparator);
		for (let e of this.fields) n = n.add(e);
		for (let e of t) n = n.add(e);
		return new e(n.toArray());
	}
	covers(e) {
		for (let t of this.fields) if (t.isPrefixOf(e)) return !0;
		return !1;
	}
	isEqual(e) {
		return g0(this.fields, e.fields, (e, t) => e.isEqual(t));
	}
};
function tv(e) {
	let t = 0;
	for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && t++;
	return t;
}
function nv(e, t) {
	for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && t(n, e[n]);
}
function rv(e, t) {
	let n = [];
	for (let r in e) Object.prototype.hasOwnProperty.call(e, r) && n.push(t(e[r], r, e));
	return n;
}
function iv(e) {
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t)) return !1;
	return !0;
}
var H = class e {
	constructor(e) {
		this.path = e;
	}
	static fromPath(t) {
		return new e(w0.fromString(t));
	}
	static fromName(t) {
		return new e(w0.fromString(t).popFirst(5));
	}
	static empty() {
		return new e(w0.emptyPath());
	}
	get collectionGroup() {
		return this.path.popLast().lastSegment();
	}
	hasCollectionId(e) {
		return this.path.length >= 2 && this.path.get(this.path.length - 2) === e;
	}
	getCollectionGroup() {
		return this.path.get(this.path.length - 2);
	}
	getCollectionPath() {
		return this.path.popLast();
	}
	isEqual(e) {
		return e !== null && w0.comparator(this.path, e.path) === 0;
	}
	toString() {
		return this.path.toString();
	}
	static comparator(e, t) {
		return w0.comparator(e.path, t.path);
	}
	static isDocumentKey(e) {
		return e.length % 2 == 0;
	}
	static fromSegments(t) {
		return new e(new w0(t.slice()));
	}
};
function av(e, t, n, r) {
	if (!0 === t && !0 === r) throw new V(B.INVALID_ARGUMENT, `${e} and ${n} cannot be used together.`);
}
function ov(e) {
	return typeof e == "object" && !!e && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null);
}
function sv(e) {
	if (e === void 0) return "undefined";
	if (e === null) return "null";
	if (typeof e == "string") return e.length > 20 && (e = `${e.substring(0, 20)}...`), JSON.stringify(e);
	if (typeof e == "number" || typeof e == "boolean") return "" + e;
	if (typeof e == "object") {
		if (e instanceof Array) return "an array";
		{
			let t = function(e) {
				return e.constructor ? e.constructor.name : null;
			}(e);
			return t ? `a custom ${t} object` : "an object";
		}
	}
	return typeof e == "function" ? "a function" : L(12329, { type: typeof e });
}
function cv(e, t) {
	if ("_delegate" in e && (e = e._delegate), !(e instanceof t)) {
		if (t.name === e.constructor.name) throw new V(B.INVALID_ARGUMENT, "Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");
		{
			let n = sv(e);
			throw new V(B.INVALID_ARGUMENT, `Expected type '${t.name}', but it was: ${n}`);
		}
	}
	return e;
}
function U(e, t) {
	let n = { typeString: e };
	return t && (n.value = t), n;
}
function lv(e, t) {
	if (!ov(e)) throw new V(B.INVALID_ARGUMENT, "JSON must be an object");
	let n;
	for (let r in t) if (t[r]) {
		let i = t[r].typeString, a = "value" in t[r] ? { value: t[r].value } : void 0, o = t[r].optional;
		if (!(r in e)) {
			if (o) continue;
			n = `JSON missing required field: '${r}'`;
			break;
		}
		let s = e[r];
		if (i && typeof s !== i) {
			n = `JSON field '${r}' must be a ${i}.`;
			break;
		}
		if (a !== void 0 && s !== a.value) {
			n = `Expected '${r}' field to equal '${a.value}'`;
			break;
		}
	}
	if (n) throw new V(B.INVALID_ARGUMENT, n);
	return !0;
}
var uv = -0xe7791f700, dv = 1e6, fv = class e {
	static now() {
		return e.fromMillis(Date.now());
	}
	static fromDate(t) {
		return e.fromMillis(t.getTime());
	}
	static fromMillis(t) {
		let n = Math.floor(t / 1e3), r = Math.floor((t - 1e3 * n) * dv);
		return new e(n, r);
	}
	static fromInstant(t) {
		if (!t || typeof t.i != "bigint") throw new V(B.INVALID_ARGUMENT, "Invalid Temporal.Instant object provided.");
		return e._fromEpochNanoseconds(t.i);
	}
	static _fromEpochNanoseconds(t) {
		let n, r;
		if (t >= 0n) n = Number(t / 1000000000n), r = Number(t % 1000000000n);
		else {
			let e = t % 1000000000n;
			e === 0n ? (n = Number(t / 1000000000n), r = 0) : (n = Number(t / 1000000000n - 1n), r = Number(e + 1000000000n));
		}
		return new e(n, r);
	}
	constructor(e, t) {
		if (this.seconds = e, this.nanoseconds = t, t < 0 || t >= 1e9) throw new V(B.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + t);
		if (e < uv || e >= 0x3afff44180) throw new V(B.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
	}
	toDate() {
		return new Date(this.toMillis());
	}
	toMillis() {
		return 1e3 * this.seconds + this.nanoseconds / dv;
	}
	toInstant() {
		if (typeof Temporal > "u" || !Temporal.Instant) throw new V(B.FAILED_PRECONDITION, "The Temporal object is not available in the current environment.");
		let e = 1000000000n * BigInt(this.seconds) + BigInt(this.nanoseconds);
		return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e);
	}
	_compareTo(e) {
		return this.seconds === e.seconds ? z(this.nanoseconds, e.nanoseconds) : z(this.seconds, e.seconds);
	}
	isEqual(e) {
		return e.seconds === this.seconds && e.nanoseconds === this.nanoseconds;
	}
	toString() {
		return "Timestamp(seconds=" + this.seconds + ", nanoseconds=" + this.nanoseconds + ")";
	}
	toJSON() {
		return {
			type: e._jsonSchemaVersion,
			seconds: this.seconds,
			nanoseconds: this.nanoseconds
		};
	}
	static fromJSON(t) {
		if (lv(t, e._jsonSchema)) return new e(t.seconds, t.nanoseconds);
	}
	valueOf() {
		let e = this.seconds - uv;
		return String(e).padStart(12, "0") + "." + String(this.nanoseconds).padStart(9, "0");
	}
};
fv._jsonSchemaVersion = "firestore/timestamp/1.0", fv._jsonSchema = {
	type: U("string", fv._jsonSchemaVersion),
	seconds: U("number"),
	nanoseconds: U("number")
};
var pv = class extends Error {
	constructor() {
		super(...arguments), this.name = "Base64DecodeError";
	}
}, mv = class e {
	constructor(e) {
		this.binaryString = e;
	}
	static fromBase64String(t) {
		let n = function(e) {
			try {
				return atob(e);
			} catch (e) {
				throw typeof DOMException < "u" && e instanceof DOMException ? new pv("Invalid base64 string: " + e) : e;
			}
		}(t);
		return new e(n);
	}
	static fromUint8Array(t) {
		let n = function(e) {
			let t = "";
			for (let n = 0; n < e.length; ++n) t += String.fromCharCode(e[n]);
			return t;
		}(t);
		return new e(n);
	}
	[Symbol.iterator]() {
		let e = 0;
		return { next: () => e < this.binaryString.length ? {
			value: this.binaryString.charCodeAt(e++),
			done: !1
		} : {
			value: void 0,
			done: !0
		} };
	}
	toBase64() {
		return function(e) {
			return btoa(e);
		}(this.binaryString);
	}
	toUint8Array() {
		return function(e) {
			let t = new Uint8Array(e.length);
			for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
			return t;
		}(this.binaryString);
	}
	approximateByteSize() {
		return 2 * this.binaryString.length;
	}
	compareTo(e) {
		return z(this.binaryString, e.binaryString);
	}
	isEqual(e) {
		return this.binaryString === e.binaryString;
	}
};
mv.EMPTY_BYTE_STRING = new mv("");
var hv = /* @__PURE__ */ new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);
function gv(e) {
	if (R(!!e, 39018), typeof e == "string") {
		let t = 0, n = hv.exec(e);
		if (R(!!n, 46558, { timestamp: e }), n[1]) {
			let e = n[1];
			e = (e + "000000000").substr(0, 9), t = Number(e);
		}
		let r = new Date(e);
		return {
			seconds: Math.floor(r.getTime() / 1e3),
			nanos: t
		};
	}
	return {
		seconds: W(e.seconds),
		nanos: W(e.nanos)
	};
}
function W(e) {
	return typeof e == "number" ? e : typeof e == "string" ? Number(e) : 0;
}
function _v(e) {
	return typeof e == "string" ? mv.fromBase64String(e) : mv.fromUint8Array(e);
}
var vv = "server_timestamp", yv = "__type__", bv = "__previous_value__", xv = "__local_write_time__";
function Sv(e) {
	return (e?.mapValue?.fields || {})[yv]?.stringValue === vv;
}
function Cv(e) {
	let t = e.mapValue.fields[bv];
	return Sv(t) ? Cv(t) : t;
}
function wv(e) {
	let t = gv(e.mapValue.fields[xv].timestampValue);
	return new fv(t.seconds, t.nanos);
}
var Tv = "(default)", Ev = class e {
	constructor(e, t) {
		this.projectId = e, this.database = t || Tv;
	}
	static empty() {
		return new e("", "");
	}
	get isDefaultDatabase() {
		return this.database === Tv;
	}
	isEqual(t) {
		return t instanceof e && t.projectId === this.projectId && t.database === this.database;
	}
}, G = class e {
	constructor() {
		this.exponent = 0, this.u = 0n, this.l = 0n, this.h = [
			,
			,
			,
			,
		].fill(0n), this.T = [
			,
			,
			,
			,
			,
			,
		].fill(0n), this.P = [
			,
			,
			,
			,
			,
			,
		].fill(0n), this.I = [
			,
			,
			,
			,
			,
			,
		].fill(0n), this.R = Array(12).fill(0n);
	}
	static A(t, n) {
		let r = new e();
		return r.parse(t, n), r;
	}
	parse(t, n) {
		n += t.length - 1, this.exponent = 0, this.u = 0n, this.l = 0n;
		let r = this.I, i = this.V(t, r);
		if (i == 0 && this.isEmpty(r) || (n += i) < e.m) return;
		if (n > e.p) return void (this.exponent = Number(e.S));
		let a = this.v(n, r);
		this.D(n, a, r);
	}
	V(t, n) {
		for (let e = 0; e < 6; e++) n[e] = 0n;
		let r = 0;
		for (; r < t.length && t[r] == 0;) r += 1;
		if (r == t.length) return 0;
		let i = -r;
		if (t.length - r > e.C) {
			let n = t[e.C] >= 5, a = Array(e.C).fill(0);
			for (let n = 0; n < e.C; n++) a[n] = t[n + r];
			n && (i += this.F(a)), t = a, r = 0;
		}
		for (let e = t.length - 1; e >= r; e--) n[0] |= BigInt(t[e]) << 32n, this.O(n);
		return i;
	}
	O(e) {
		let t = e.length;
		for (let n = 0; n < t; n++) {
			let r = e[n] % 10n;
			e[n] = e[n] / 10n, n + 1 < t && (e[n + 1] += r << 32n);
		}
	}
	isEmpty(e) {
		for (let t = 0; t < e.length; t++) if (e[t] != 0n) return !1;
		return !0;
	}
	F(e) {
		for (let t = e.length - 1; t >= 0; t--) {
			if (e[t] != 9) return e[t] = e[t] + 1, 0;
			e[t] = 0;
		}
		return e[0] = 1, 1;
	}
	v(t, n) {
		let r = n[0] << 31n | n[1] >> 1n, i = Number(r) / e.M;
		return Math.floor(Number(t) * e.N + this.log2(i));
	}
	log2(t) {
		return e.B * Math.log(t);
	}
	D(t, n, r) {
		let i = this.h;
		this.L(-n, i);
		let a = this.R;
		this.$(r, i, a), this.U(a), BigInt(i[0]) != BigInt(-t) && this.U(a), n += this.k(a), (n += e.q) <= 0 || (n += this.K(a), BigInt(n) >= e.S ? this.exponent = Number(e.S) : (this.exponent = Number(n), this.u = (a[0] << 32n) + a[1] & 18446744073709551615n, this.l = (a[2] << 32n) + a[3] & 18446744073709551615n));
	}
	L(t, n) {
		if (t == 0) return void this.W(e.G[0], n);
		let r = e.G;
		t < 0 && (t = -t, r = e.j);
		let i = e.H, a = 32, o = !0;
		for (; t > 0;) t >= i && (o ? (this.W(r[a], n), o = !1) : this.J(n, r[a], n), t -= i), --a, i *= .5;
	}
	W(e, t) {
		for (let n = 0; n < t.length; n++) t[n] = e[n];
	}
	J(e, t, n) {
		this.Y(e, t, this.R);
		let r = this.Z(this.R);
		this.X(this.R, n), n[0] = e[0] + t[0] + BigInt(r);
	}
	Y(t, n, r) {
		for (let e = 0; e < r.length; e++) r[e] = 0n;
		this.ee(t, this.T), this.ee(n, this.P);
		for (let t = 5; t >= 0; t--) for (let n = 5; n >= 0; n--) {
			let i = this.T[t] * this.P[n];
			r[n + t + 1] = r[n + t + 1] + (i & e.te) & 18446744073709551615n, r[n + t] = r[n + t] + (i >> 32n) & 18446744073709551615n;
		}
		for (let t = 11; t >= 1; t--) r[t - 1] = r[t - 1] + (r[t] >> 32n) & 18446744073709551615n, r[t] &= e.te;
	}
	Z(e) {
		let t = 0;
		for (; this.ne(e);) this.U(e), --t;
		return t;
	}
	ne(e) {
		if (e[0] < 429496729n) return !0;
		if (e[0] > 429496729n) return !1;
		for (let t = 1; t < e.length; t++) {
			if (e[t] < 2576980377n) return !0;
			if (e[t] > 2576980377n) return !1;
		}
		return !1;
	}
	$(t, n, r) {
		for (let e = 0; e < r.length; e++) r[e] = 0n;
		let i = this.P;
		this.ee(n, i);
		let a = t.length;
		for (let n = a - 1; n >= 0; n--) for (let o = a - 1; o >= 0; o--) {
			let a = t[n] * i[o];
			r[o + n + 1] = r[o + n + 1] + (a & e.te) & 18446744073709551615n, r[o + n] = r[o + n] + (a >> 32n) & 18446744073709551615n;
		}
		for (let t = 11; t >= 1; t--) r[t - 1] = r[t - 1] + (r[t] >> 32n) & 18446744073709551615n, r[t] &= e.te;
	}
	U(t) {
		let n = t.length - 1;
		t[0] &= e.te, t[n] *= 10n;
		for (let r = n - 1; r >= 0; r--) t[r] = 10n * t[r] + (t[r + 1] >> 32n) & 18446744073709551615n, t[r + 1] &= e.te;
	}
	k(t) {
		let n = 31 - e.re(t[0]);
		return n != 0 && this.ie(t, n), n;
	}
	K(t) {
		return this.se(t, 5, 100n), this.se(t, 4, 2147483648n), (t[0] & e._e << 1n) == 0n ? 0 : (this.ie(t, 1), 1);
	}
	X(e, t) {
		t[1] = (e[0] << 32n) + e[1], t[2] = (e[2] << 32n) + e[3], t[3] = (e[4] << 32n) + e[5];
	}
	ee(t, n) {
		n[0] = t[1] >> 32n, n[1] = t[1] & e.te, n[2] = t[2] >> 32n, n[3] = t[2] & e.te, n[4] = t[3] >> 32n, n[5] = t[3] & e.te;
	}
	ie(t, n) {
		let r = t.length - 1, i = BigInt(32 - Math.abs(n));
		if (n > 0) {
			let a = BigInt(n);
			for (let n = r + 1 - 1; n >= 1; n--) t[n] = t[n] >> a | t[n - 1] << i & e.te;
			t[0] >>= a;
		} else if (n < 0) {
			let a = BigInt(-n);
			t[0] = 18446744073709551615n & (t[0] << a | t[1] >> i);
			for (let n = 1; n < r; n++) t[n] = 18446744073709551615n & (t[n] << a & e.te | t[n + 1] >> i);
			t[r] = t[r] << a & e.te;
		}
	}
	se(t, n, r) {
		let i = n;
		t[i] = t[i] + r & 18446744073709551615n;
		for (let n = i + 1 - 1; n >= 1 && (t[n] & e._e) != 0n; n--) t[n] &= e.te, t[n - 1] += 1n;
	}
	static re(e) {
		let t = Number(e >> 32n);
		return t == 0 ? 32 + Math.clz32(Number(BigInt.asUintN(32, e))) : Math.clz32(t);
	}
}, ey, ty, ny, ry, iy, ay;
G.C = 59, G.p = 646456993, G.m = -646457032, G.M = 0xccccccccccccd00, G.oe = 9223372036854775808n, G.H = 0x80000000, G.te = 4294967295n, G._e = 18446744069414584320n, G.N = Math.log(10) / Math.log(2), G.B = 1 / Math.log(2), G.q = 0x7fffffff, G.S = 4294967295n, G.G = [
	[
		1n,
		1844674407370955161n,
		11068046444225730969n,
		11068046444225730970n
	],
	[
		1n,
		3689348814741910323n,
		3689348814741910323n,
		3689348814741910324n
	],
	[
		1n,
		7378697629483820646n,
		7378697629483820646n,
		7378697629483820647n
	],
	[
		2n,
		2951479051793528258n,
		10330176681277348904n,
		17708874310761169552n
	],
	[
		3n,
		4722366482869645213n,
		12838933875301847924n,
		13576803638250229990n
	],
	[
		5n,
		12089258196146291747n,
		1139270913992301907n,
		14834133714314273028n
	],
	[
		10n,
		7922816251426433759n,
		6537434485812897421n,
		10943610198455522670n
	],
	[
		20n,
		3402823669209384634n,
		11690551640656395617n,
		434502812078806219n
	],
	[
		39n,
		6277101735386680763n,
		15417593589425144845n,
		4980338030897529499n
	],
	[
		78n,
		2135987035920910082n,
		7286864317269821293n,
		1470929914900401402n
	],
	[
		155n,
		2473304014731045340n,
		11160745210636643808n,
		17197624135881608752n
	],
	[
		309n,
		3316158518186977171n,
		1610101194367568473n,
		2505321366944869367n
	],
	[
		617n,
		5961435402259919231n,
		8541288306462491492n,
		12917583404895345239n
	],
	[
		1234n,
		1926557440885621868n,
		10330761220174613655n,
		4973663491106771606n
	],
	[
		2467n,
		2012075170664720308n,
		5203521067837755057n,
		4252902708988064798n
	],
	[
		4933n,
		2194667241128661798n,
		9997912988788550371n,
		2882452207710407228n
	],
	[
		9865n,
		2611064738599533141n,
		4667649273809606933n,
		5480838552042273826n
	],
	[
		19729n,
		3695860387023220540n,
		11618221355217427600n,
		15743111447059609512n
	],
	[
		39457n,
		7404766904006053691n,
		12160444268087321627n,
		5501995613499181412n
	],
	[
		78914n,
		2972371312984624324n,
		9931534487804675078n,
		3934513978629065883n
	],
	[
		157827n,
		4789458338529041696n,
		8874761816389274466n,
		17334709082760258060n
	],
	[
		315653n,
		12435208666009569532n,
		53738705337609241n,
		5451751215914427447n
	],
	[
		631306n,
		8382748410739091470n,
		5595760811601129281n,
		5808897528453025485n
	],
	[
		1262612n,
		3809369861530133413n,
		7258727891356815428n,
		12698775008535499593n
	],
	[
		2525223n,
		7866590810795563528n,
		11575482952928815984n,
		1738499114246505760n
	],
	[
		5050446n,
		3354697757892663011n,
		3122677384963859433n,
		1903788099230575219n
	],
	[
		10100891n,
		6100804023648459231n,
		15587055094752631951n,
		12467802392503039034n
	],
	[
		20201782n,
		2017689928707321463n,
		11400993815251097644n,
		15657595017903947855n
	],
	[
		40403563n,
		2206932904874568912n,
		10086775996354462822n,
		7871099721466003992n
	],
	[
		80807125n,
		2640331988754402584n,
		17494500724586232665n,
		12073153853204213065n
	],
	[
		161614249n,
		3779178039757925203n,
		4593549380955514492n,
		2162745452984644395n
	],
	[
		323228497n,
		7742388900241556266n,
		8212051283157458959n,
		10362106829961871628n
	],
	[
		646456994n,
		3249602512132054904n,
		4645955491659115631n,
		2401850457105738694n
	]
], G.j = [
	[
		1n,
		1844674407370955161n,
		11068046444225730969n,
		11068046444225730970n
	],
	[
		0n,
		9223372036854775808n,
		0n,
		0n
	],
	[
		0n,
		4611686018427387904n,
		0n,
		1n
	],
	[
		-1n,
		11529215046068469760n,
		0n,
		0n
	],
	[
		-2n,
		7205759403792793600n,
		0n,
		0n
	],
	[
		-4n,
		2814749767106560000n,
		0n,
		1n
	],
	[
		-9n,
		4294967296000000000n,
		0n,
		1n
	],
	[
		-19n,
		10000000000000000000n,
		0n,
		0n
	],
	[
		-38n,
		5421010862427522170n,
		687399551400673280n,
		1n
	],
	[
		-77n,
		15930919111324522770n,
		5327493063679123134n,
		12292710897160462338n
	],
	[
		-154n,
		13758210268297397763n,
		12320534732722919674n,
		6675599427733050225n
	],
	[
		-308n,
		10261342003245940623n,
		6273243709394548296n,
		6440670082096085128n
	],
	[
		-616n,
		5708060961156115120n,
		9326959349272872362n,
		14394422795431165174n
	],
	[
		-1233n,
		17662715873372225491n,
		16018126490311694428n,
		5356816969625239316n
	],
	[
		-2466n,
		16912010638674145271n,
		1614368466976504750n,
		8601533998869527035n
	],
	[
		-4932n,
		15504964057600816844n,
		16725227620538152213n,
		14050867044384726477n
	],
	[
		-9864n,
		13032322097974936284n,
		15317032172363146549n,
		6308761762498734157n
	],
	[
		-19728n,
		9207121787276552771n,
		2686637268731583271n,
		6864278666688451401n
	],
	[
		-39456n,
		4595450084145690875n,
		7667683976197477395n,
		449294573396472465n
	],
	[
		-78913n,
		11448178275521484223n,
		3110751028328854690n,
		1120171678522345134n
	],
	[
		-157826n,
		7104819436125367673n,
		14991248556251613302n,
		16820949487516534012n
	],
	[
		-315652n,
		2736442757499254003n,
		4679685605244421446n,
		11731094814065673062n
	],
	[
		-631305n,
		4059317424879466168n,
		1990423776449209129n,
		14056183348504135159n
	],
	[
		-1262611n,
		8932773117080711014n,
		7396631747502695834n,
		11647671188648399829n
	],
	[
		-2525222n,
		4325665019387541401n,
		14660155504483916480n,
		5763493405214599753n
	],
	[
		-5050445n,
		10143458262979115930n,
		7822744214343089676n,
		1615945487545495999n
	],
	[
		-10100890n,
		5577664281657086504n,
		2124849129118726579n,
		8904011362647467789n
	],
	[
		-20201781n,
		16864948477933278509n,
		13298207519877393505n,
		10179411950183364575n
	],
	[
		-40403562n,
		15418790764745900618n,
		12109694407689697456n,
		12044714451038874750n
	],
	[
		-80807124n,
		12887862903992969105n,
		14515304112506087704n,
		320416584029509902n
	],
	[
		-161614248n,
		9004136966850474441n,
		7308686012685280919n,
		1358577080284203015n
	],
	[
		-323228496n,
		4395056503947017296n,
		13747437776819292273n,
		16250244679374086836n
	],
	[
		-646456993n,
		10471507381303696026n,
		4273141307571403437n,
		18050914191569890740n
	]
];
var K = class e {
	constructor(e, t, n, r) {
		this.negative = e, this.ae = t, this.u = n, this.l = r;
	}
	exponent() {
		return this.ae - G.q;
	}
	ue() {
		return this.ae === 0 && this.u === 0n && this.l === 0n;
	}
	ce() {
		return this.ae === Em(e, ey, "f", ty) && this.u === 0n && this.l === 0n;
	}
	isNaN() {
		return this.ae === Em(e, ey, "f", ty) && (this.u !== 0n || this.l !== 0n);
	}
	compareTo(e) {
		if (this.isNaN()) return +!e.isNaN();
		if (e.isNaN()) return -1;
		let t, n;
		if (this.negative) {
			if (!e.negative) return -1;
			t = 1, n = -1;
		} else {
			if (e.negative) return 1;
			t = -1, n = 1;
		}
		return this.ae < e.ae ? t : this.ae > e.ae ? n : this.u < e.u ? t : this.u > e.u ? n : this.l < e.l ? t : this.l > e.l ? n : 0;
	}
	debug() {
		return (this.negative ? "+" : "-") + Em(e, ey, "m", ny).call(e, this.u) + Em(e, ey, "m", ny).call(e, this.l) + "*2^" + this.exponent();
	}
	static fromNumber(t) {
		if (isNaN(t)) return e.NaN;
		if (!isFinite(t)) return t < 0 ? e.le : e.Ee;
		if (t === 0) return Math.sign(1 / t) > 0 ? e.he : e.Te;
		let n = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
		n.setFloat64(0, t);
		let r = n.getBigUint64(0), i = BigInt.asUintN(64, r << 12n), a = 2047 & Number(r >> 52n);
		if (a === 0) {
			let e = G.re(i);
			i = e < 63 ? i << BigInt(e + 1) : 0n, a = -e;
		}
		return new e(t < 0, Em(e, ey, "m", ay).call(e, a - 1023), i, 0n);
	}
	static fromString(t) {
		if (t === "NaN") return e.NaN;
		if (t === "-Infinity") return e.le;
		if (t === "Infinity" || t === "+Infinity") return e.Ee;
		let n = Array(t.length).fill(0), r = 0, i = 0, a = 0, o = !1;
		for (t[r] === "-" ? (o = !0, r++) : t[r] === "+" && r++; Em(e, ey, "m", ry).call(e, t, r);) n[i++] = Em(e, ey, "m", iy).call(e, t, r++);
		if (t[r] === ".") {
			let o = ++r;
			for (; Em(e, ey, "m", ry).call(e, t, r);) n[i++] = Em(e, ey, "m", iy).call(e, t, r++);
			a = o - r;
		}
		if (t[r] === "e" || t[r] === "E") {
			let n = 0;
			r++;
			let i = 1;
			t[r] === "-" ? (i = -1, r++) : t[r] === "+" && r++;
			let o = r;
			for (; Em(e, ey, "m", ry).call(e, t, r);) if (n = 10 * n + Em(e, ey, "m", iy).call(e, t, r++), r - o > 9) throw Error("Exponent too large " + t);
			if (r === o) throw Error("Invalid number " + t);
			a += n * i;
		}
		if (i === 0 || r !== t.length) throw Error("Invalid number " + t);
		let s = G.A(n.slice(0, i), a);
		return new e(o, s.exponent, s.u, s.l);
	}
};
ey = K, ny = function(e) {
	return e.toString(16).padStart(16, "0");
}, ry = function(e, t) {
	let n = e.codePointAt(t);
	return n !== void 0 && n >= 48 && n <= 57;
}, iy = function(e, t) {
	return e.codePointAt(t) - 48;
}, ay = function(e) {
	return e + G.q;
}, ty = { value: Number(G.S) }, K.he = new K(!1, 0, 0n, 0n), K.Te = new K(!0, 0, 0n, 0n), K.NaN = new K(!1, Em(K, ey, "f", ty), 1n << 63n, 0n), K.le = new K(!0, Em(K, ey, "f", ty), 0n, 0n), K.Ee = new K(!1, Em(K, ey, "f", ty), 0n, 0n), new K(!0, Em(K, ey, "m", ay).call(K, 63), 0n, 0n), new K(!1, Em(K, ey, "m", ay).call(K, 0), 0n, 0n), new K(!0, Em(K, ey, "m", ay).call(K, 0), 0n, 0n);
var oy = -1;
function sy(e) {
	return e == null;
}
function cy(e) {
	return e === 0 && 1 / e == -1 / 0;
}
function ly(e) {
	return typeof e == "string";
}
var uy = "__type__", dy = "__vector__", fy = "value", py = "__min__", my = "__max__", hy = "__regex__", gy = "pattern", _y = "options", vy = "__oid__", yy = "__int__", by = "__decimal128__", xy = "__request_timestamp__", Sy = "seconds", Cy = "increment", wy = "__binary__", Ty = { nullValue: "NULL_VALUE" }, Ey = { mapValue: { fields: { __type__: { stringValue: my } } } }, q, e2;
(e2 = q ||= {}).Pe = "regexValue", e2.Ie = "bsonObjectIdValue", e2.Re = "int32Value", e2.Ae = "decimal128Value", e2.Ve = "bsonTimestampValue", e2.de = "bsonBinaryValue", e2.fe = "minKeyValue", e2.me = "maxKeyValue", e2.pe = "maxValue", e2.ge = "vectorValue", e2.ye = "serverTimestampValue", e2.we = "regularMapValue";
var t2 = {
	[dy]: q.ge,
	[my]: q.pe,
	server_timestamp: q.ye
}, n2 = {
	[hy]: q.Pe,
	[vy]: q.Ie,
	[yy]: q.Re,
	[by]: q.Ae,
	[xy]: q.Ve,
	[wy]: q.de,
	[py]: q.fe,
	[my]: q.me
};
new Set(Object.values(n2));
var r2 = { booleanValue: !0 }, i2 = { booleanValue: !1 };
function a2(e) {
	if ("nullValue" in e) return 0;
	if ("booleanValue" in e) return 2;
	if ("integerValue" in e || "doubleValue" in e) return 3;
	if ("timestampValue" in e) return 4;
	if ("stringValue" in e) return 7;
	if ("bytesValue" in e) return 8;
	if ("referenceValue" in e) return 9;
	if ("geoPointValue" in e) return 11;
	if ("arrayValue" in e) return 13;
	if (!("mapValue" in e)) return L(28295, { value: e });
	switch (a4(e)) {
		case q.ye: return 6;
		case q.pe: return 0x1fffffffffffff;
		case q.ge: return 14;
		case q.Pe: return 12;
		case q.Ie: return 10;
		case q.Re:
		case q.Ae: return 3;
		case q.Ve: return 5;
		case q.de: return 8;
		case q.fe: return 1;
		case q.me: return 16;
		default: return 15;
	}
}
function o2(e, t, n) {
	if (e === t) return !0;
	let r = a2(e);
	if (r !== a2(t)) return !1;
	switch (r) {
		case 0:
		case 0x1fffffffffffff:
		case 16:
		case 1: return !0;
		case 2: return e.booleanValue === t.booleanValue;
		case 6: return wv(e).isEqual(wv(t));
		case 4: return function(e, t) {
			if (typeof e.timestampValue == "string" && typeof t.timestampValue == "string" && e.timestampValue.length === t.timestampValue.length) return e.timestampValue === t.timestampValue;
			let n = gv(e.timestampValue), r = gv(t.timestampValue);
			return n.seconds === r.seconds && n.nanos === r.nanos;
		}(e, t);
		case 7: return e.stringValue === t.stringValue;
		case 8: return function(e, t) {
			return v2(e, t) === 0;
		}(e, t);
		case 9: return e.referenceValue === t.referenceValue;
		case 11: return function(e, t) {
			return W(e.geoPointValue.latitude) === W(t.geoPointValue.latitude) && W(e.geoPointValue.longitude) === W(t.geoPointValue.longitude);
		}(e, t);
		case 3: return function(e, t, n) {
			if (T2(e) && T2(t)) return f2(e, t) === 0;
			if ("integerValue" in e && "integerValue" in t || E2(e) && E2(t)) return l2(e) === l2(t);
			let r, i;
			if ("doubleValue" in e && "doubleValue" in t) r = W(e.doubleValue), i = W(t.doubleValue);
			else {
				if (!n?.be) return !1;
				r = W(e.integerValue ?? e.doubleValue), i = W(t.integerValue ?? t.doubleValue);
			}
			return r === i ? !!n?.Se || cy(r) === cy(i) : !!(n === void 0 || n.xe) && isNaN(r) && isNaN(i);
		}(e, t, n);
		case 13: return g0(e.arrayValue.values || [], t.arrayValue.values || [], (e, t) => o2(e, t, n));
		case 14:
		case 15: return function(e, t, n) {
			let r = e.mapValue.fields || {}, i = t.mapValue.fields || {};
			if (tv(r) !== tv(i)) return !1;
			for (let e in r) if (r.hasOwnProperty(e) && (i[e] === void 0 || !o2(r[e], i[e], n))) return !1;
			return !0;
		}(e, t, n);
		case 5: return g2(e, t) === 0;
		case 12: return y2(e, t) === 0;
		case 10: return b2(e, t) === 0;
		default: return L(52216, { left: e });
	}
}
function s2(e, t) {
	return (e.values || []).find((e) => o2(e, t)) !== void 0;
}
function c2(e, t) {
	if (e === t) return 0;
	let n = a2(e), r = a2(t);
	if (n !== r) return z(n, r);
	switch (n) {
		case 0:
		case 1:
		case 16:
		case 0x1fffffffffffff: return 0;
		case 2: return z(e.booleanValue, t.booleanValue);
		case 3: return d2(e, t);
		case 4: return m2(e.timestampValue, t.timestampValue);
		case 6: return m2(wv(e), wv(t));
		case 7: return f0(e.stringValue, t.stringValue);
		case 8: return v2(e, t);
		case 9: return function(e, t) {
			let n = e.split("/"), r = t.split("/");
			for (let e = 0; e < n.length && e < r.length; e++) {
				let t = z(n[e], r[e]);
				if (t !== 0) return t;
			}
			return z(n.length, r.length);
		}(e.referenceValue, t.referenceValue);
		case 11: return function(e, t) {
			let n = z(W(e.latitude), W(t.latitude));
			return n === 0 ? z(W(e.longitude), W(t.longitude)) : n;
		}(e.geoPointValue, t.geoPointValue);
		case 13: return h2(e.arrayValue, t.arrayValue);
		case 14: return function(e, t) {
			let n = e.fields || {}, r = t.fields || {}, i = n[fy]?.arrayValue, a = r[fy]?.arrayValue, o = z(i?.values?.length || 0, a?.values?.length || 0);
			return o === 0 ? h2(i, a) : o;
		}(e.mapValue, t.mapValue);
		case 15: return function(e, t) {
			if (e === Ey.mapValue && t === Ey.mapValue) return 0;
			if (e === Ey.mapValue) return 1;
			if (t === Ey.mapValue) return -1;
			let n = e.fields || {}, r = Object.keys(n), i = t.fields || {}, a = Object.keys(i);
			r.sort(), a.sort();
			for (let e = 0; e < r.length && e < a.length; ++e) {
				let t = f0(r[e], a[e]);
				if (t !== 0) return t;
				let o = c2(n[r[e]], i[a[e]]);
				if (o !== 0) return o;
			}
			return z(r.length, a.length);
		}(e.mapValue, t.mapValue);
		case 5: return g2(e, t);
		case 12: return y2(e, t);
		case 10: return b2(e, t);
		default: throw L(23264, { ve: n });
	}
}
function l2(e) {
	let t;
	return t = E2(e) ? e.mapValue.fields[yy].integerValue : e.integerValue || e.doubleValue, W(t);
}
function u2(e) {
	return e.mapValue.fields[by].stringValue;
}
function d2(e, t) {
	if (T2(e) || T2(t)) return f2(e, t);
	let n = l2(e), r = l2(t);
	return isNaN(n) ? isNaN(r) ? 0 : -1 : isNaN(r) ? 1 : z(n, r);
}
function f2(e, t) {
	let n = p2(e), r = p2(t);
	return n.ue() && r.ue() ? 0 : n.isNaN() ? r.isNaN() ? 0 : -1 : r.isNaN() ? 1 : n.compareTo(r);
}
function p2(e) {
	return T2(e) ? K.fromString(u2(e)) : K.fromNumber(l2(e));
}
function m2(e, t) {
	if (typeof e == "string" && typeof t == "string" && e.length === t.length) return z(e, t);
	let n = gv(e), r = gv(t), i = z(n.seconds, r.seconds);
	return i === 0 ? z(n.nanos, r.nanos) : i;
}
function h2(e, t) {
	let n = e.values || [], r = t.values || [];
	for (let e = 0; e < n.length && e < r.length; ++e) {
		let t = c2(n[e], r[e]);
		if (t !== void 0 && t !== 0) return t;
	}
	return z(n.length, r.length);
}
function g2(e, t) {
	let n = e.mapValue.fields?.[xy].mapValue?.fields?.[Sy], r = t.mapValue.fields?.[xy].mapValue?.fields?.[Sy], i = e.mapValue.fields?.[xy].mapValue?.fields?.[Cy], a = t.mapValue.fields?.[xy].mapValue?.fields?.[Cy], o = d2(n, r);
	return o === 0 ? d2(i, a) : o;
}
function _2(e) {
	if ("bytesValue" in e) return {
		subtype: 0,
		bytes: _v(e.bytesValue)
	};
	let t = e.mapValue?.fields?.[wy]?.bytesValue;
	if (!t) throw Error("Received incorrect value for BsonBinaryData");
	let n = _v(t).toUint8Array();
	if (n.length === 0) throw Error("Received empty bytesValue for BsonBinaryData");
	let r = n[0], i = n.slice(1);
	return {
		subtype: r,
		bytes: mv.fromUint8Array(i)
	};
}
function v2(e, t) {
	let n = _2(e), r = _2(t);
	return n.subtype === r.subtype ? n.bytes.compareTo(r.bytes) : n.subtype < r.subtype ? -1 : 1;
}
function y2(e, t) {
	let n = e.mapValue.fields, r = n?.[hy]?.mapValue?.fields?.[gy]?.stringValue ?? "", i = n?.[hy]?.mapValue?.fields?.[_y]?.stringValue ?? "", a = t.mapValue.fields, o = a?.[hy]?.mapValue?.fields?.[gy]?.stringValue ?? "", s = a?.[hy]?.mapValue?.fields?.[_y]?.stringValue ?? "", c = f0(r, o);
	return c === 0 ? z(i, s) : c;
}
function b2(e, t) {
	return f0(e.mapValue.fields?.[vy]?.stringValue ?? "", t.mapValue.fields?.[vy]?.stringValue ?? "");
}
function x2(e) {
	return S2(e);
}
function S2(e) {
	var t;
	return "nullValue" in e ? "null" : "booleanValue" in e ? "" + e.booleanValue : "integerValue" in e ? "" + e.integerValue : "doubleValue" in e ? "" + e.doubleValue : "timestampValue" in e ? function(e) {
		let t = gv(e);
		return `time(${t.seconds},${t.nanos})`;
	}(e.timestampValue) : "stringValue" in e ? e.stringValue : "bytesValue" in e ? function(e) {
		return _v(e).toBase64();
	}(e.bytesValue) : "referenceValue" in e ? function(e) {
		return H.fromName(e).toString();
	}(e.referenceValue) : "geoPointValue" in e ? (t = e.geoPointValue, `geo(${t.latitude},${t.longitude})`) : "arrayValue" in e ? function(e) {
		let t = "[", n = !0;
		for (let r of e.values || []) n ? n = !1 : t += ",", t += S2(r);
		return t + "]";
	}(e.arrayValue) : "mapValue" in e ? function(e) {
		let t = Object.keys(e.fields || {}).sort(), n = "{", r = !0;
		for (let i of t) r ? r = !1 : n += ",", n += `${i}:${S2(e.fields[i])}`;
		return n + "}";
	}(e.mapValue) : L(61005, { value: e });
}
function C2(e) {
	return !!e && "integerValue" in e;
}
function w2(e) {
	return !!e && "doubleValue" in e;
}
function T2(e) {
	if (!e.mapValue?.fields) return !1;
	let t = e.mapValue.fields;
	return tv(t) === 1 && t[by] && !!t[by].stringValue;
}
function E2(e) {
	if (!e.mapValue?.fields) return !1;
	let t = e.mapValue.fields;
	return tv(t) === 1 && t[yy]?.integerValue !== void 0;
}
function e4(e) {
	return C2(e) || w2(e) || !!e && E2(e) || !!e && T2(e);
}
function t4(e) {
	return !!e && "arrayValue" in e;
}
function n4(e) {
	return !!e && "nullValue" in e;
}
function r4(e) {
	return !(!w2(e) || !isNaN(Number(e.doubleValue))) || !(!T2(e) || u2(e) !== "NaN");
}
function i4(e) {
	return !!e && "mapValue" in e;
}
function a4(e) {
	if (!e.mapValue?.fields) return q.we;
	let t = e.mapValue.fields, n = t[uy]?.stringValue;
	return n && t2[n] ? t2[n] : tv(t) === 1 ? n2[Object.keys(t)[0]] ?? q.we : q.we;
}
function o4(e) {
	return (e?.mapValue?.fields || {})[uy]?.stringValue === dy;
}
function s4(e) {
	return (e?.mapValue?.fields || {})[fy]?.arrayValue;
}
function c4(e) {
	if (e.geoPointValue) return { geoPointValue: { ...e.geoPointValue } };
	if (e.timestampValue && typeof e.timestampValue == "object") return { timestampValue: { ...e.timestampValue } };
	if (e.mapValue) {
		let t = { mapValue: { fields: {} } };
		return nv(e.mapValue.fields, (e, n) => t.mapValue.fields[e] = c4(n)), t;
	}
	if (e.arrayValue) {
		let t = { arrayValue: { values: [] } };
		for (let n = 0; n < (e.arrayValue.values || []).length; ++n) t.arrayValue.values[n] = c4(e.arrayValue.values[n]);
		return t;
	}
	return { ...e };
}
var l4 = class e {
	constructor(e) {
		this.value = e;
	}
	static empty() {
		return new e({ mapValue: {} });
	}
	field(e) {
		if (e.isEmpty()) return this.value;
		{
			let t = this.value;
			for (let n = 0; n < e.length - 1; ++n) if (t = (t.mapValue.fields || {})[e.get(n)], !i4(t)) return null;
			return (t = (t.mapValue.fields || {})[e.lastSegment()]) || null;
		}
	}
	set(e, t) {
		this.getFieldsMap(e.popLast())[e.lastSegment()] = c4(t);
	}
	setAll(e) {
		let t = E0.emptyPath(), n = {}, r = [];
		e.forEach((e, i) => {
			if (!t.isImmediateParentOf(i)) {
				let e = this.getFieldsMap(t);
				this.applyChanges(e, n, r), n = {}, r = [], t = i.popLast();
			}
			e ? n[i.lastSegment()] = c4(e) : r.push(i.lastSegment());
		});
		let i = this.getFieldsMap(t);
		this.applyChanges(i, n, r);
	}
	delete(e) {
		let t = this.field(e.popLast());
		i4(t) && t.mapValue.fields && delete t.mapValue.fields[e.lastSegment()];
	}
	isEqual(e) {
		return o2(this.value, e.value);
	}
	getFieldsMap(e) {
		let t = this.value;
		t.mapValue.fields || (t.mapValue = { fields: {} });
		for (let n = 0; n < e.length; ++n) {
			let r = t.mapValue.fields[e.get(n)];
			i4(r) && r.mapValue.fields || (r = { mapValue: { fields: {} } }, t.mapValue.fields[e.get(n)] = r), t = r;
		}
		return t.mapValue.fields;
	}
	applyChanges(e, t, n) {
		nv(t, (t, n) => e[t] = n);
		for (let t of n) delete e[t];
	}
	clone() {
		return new e(c4(this.value));
	}
};
function u4(e, t) {
	if (e.useProto3Json) {
		if (isNaN(t)) return { doubleValue: "NaN" };
		if (t === 1 / 0) return { doubleValue: "Infinity" };
		if (t === -1 / 0) return { doubleValue: "-Infinity" };
	}
	return { doubleValue: cy(t) ? "-0" : t };
}
function d4(e) {
	return { integerValue: "" + e };
}
function f4(e, t, n) {
	return typeof t == "number" && Number.isInteger(t) && !cy(t) && t <= 2 ** 53 - 1 && t >= -(2 ** 53 - 1) ? d4(t) : u4(e, t);
}
var p4 = class {
	constructor() {
		this._ = void 0;
	}
};
function m4(e, t, n) {
	return e instanceof g4 ? function(e, t) {
		let n = { fields: {
			[yv]: { stringValue: vv },
			[xv]: { timestampValue: {
				seconds: e.seconds,
				nanos: e.nanoseconds
			} }
		} };
		return t && Sv(t) && (t = Cv(t)), t && (n.fields[bv] = t), { mapValue: n };
	}(n, t) : e instanceof _4 ? v4(e, t) : e instanceof y4 ? b4(e, t) : e instanceof S4 ? function(e, t) {
		let n = function(e, t) {
			return e instanceof S4 ? e4(t) ? t : { integerValue: 0 } : null;
		}(e, t), r = T4(n) + T4(e.De);
		return T2(n) || T2(e.De) ? { mapValue: { fields: { [by]: { stringValue: r.toString() } } } } : E2(n) ? w2(e.De) ? { doubleValue: r } : C2(e.De) ? { integerValue: r.toString() } : { mapValue: { fields: { [yy]: d4(r) } } } : C2(n) && (C2(e.De) || E2(e.De)) ? d4(r) : u4(e.serializer, r);
	}(e, t) : e instanceof C4 ? function(e, t) {
		return !e4(t) || r4(e.De) ? e.De : r4(t) ? t : d2(e.De, t) < 0 ? e.De : t;
	}(e, t) : e instanceof w4 ? function(e, t) {
		return !e4(t) || r4(e.De) ? e.De : r4(t) ? t : d2(e.De, t) > 0 ? e.De : t;
	}(e, t) : void 0;
}
function h4(e, t, n) {
	return e instanceof _4 ? v4(e, t) : e instanceof y4 ? b4(e, t) : n;
}
var g4 = class extends p4 {}, _4 = class extends p4 {
	constructor(e) {
		super(), this.elements = e;
	}
};
function v4(e, t) {
	let n = E4(t);
	for (let t of e.elements) n.some((e) => o2(e, t)) || n.push(t);
	return { arrayValue: { values: n } };
}
var y4 = class extends p4 {
	constructor(e) {
		super(), this.elements = e;
	}
};
function b4(e, t) {
	let n = E4(t);
	for (let t of e.elements) n = n.filter((e) => !o2(e, t));
	return { arrayValue: { values: n } };
}
var x4 = class extends p4 {
	constructor(e, t) {
		super(), this.serializer = e, this.De = t;
	}
}, S4 = class extends x4 {}, C4 = class extends x4 {}, w4 = class extends x4 {};
function T4(e) {
	return C2(e) ? W(e.integerValue) : w2(e) ? W(e.doubleValue) : E2(e) ? W(e.mapValue.fields[yy].integerValue) : T2(e) ? parseFloat(e.mapValue.fields[by].stringValue) : 0;
}
function E4(e) {
	return t4(e) && e.arrayValue.values ? e.arrayValue.values.slice() : [];
}
function e3(e, t) {
	return e.field.isEqual(t.field) && function(e, t) {
		return e instanceof _4 && t instanceof _4 || e instanceof y4 && t instanceof y4 ? g0(e.elements, t.elements, o2) : e instanceof S4 && t instanceof S4 || e instanceof C4 && t instanceof C4 || e instanceof w4 && t instanceof w4 ? o2(e.De, t.De) : e instanceof g4 && t instanceof g4;
	}(e.transform, t.transform);
}
var t3 = class e {
	constructor(e, t) {
		this.updateTime = e, this.exists = t;
	}
	static none() {
		return new e();
	}
	static exists(t) {
		return new e(void 0, t);
	}
	static updateTime(t) {
		return new e(t);
	}
	get isNone() {
		return this.updateTime === void 0 && this.exists === void 0;
	}
	isEqual(e) {
		return this.exists === e.exists && (this.updateTime ? !!e.updateTime && this.updateTime.isEqual(e.updateTime) : !e.updateTime);
	}
};
function n3(e, t) {
	return e.updateTime === void 0 ? e.exists === void 0 || e.exists === t.isFoundDocument() : t.isFoundDocument() && t.version.isEqual(e.updateTime);
}
var r3 = class {};
function i3(e, t) {
	if (!e.hasLocalMutations || t && t.fields.length === 0) return null;
	if (t === null) return e.isNoDocument() ? new p3(e.key, t3.none()) : new c3(e.key, e.data, t3.none());
	{
		let n = e.data, r = l4.empty(), i = new b0(E0.comparator);
		for (let e of t.fields) if (!i.has(e)) {
			let t = n.field(e);
			t === null && e.length > 1 && (e = e.popLast(), t = n.field(e)), t === null ? r.delete(e) : r.set(e, t), i = i.add(e);
		}
		return new l3(e.key, r, new ev(i.toArray()), t3.none());
	}
}
function a3(e, t, n) {
	e instanceof c3 ? function(e, t, n) {
		let r = e.value.clone(), i = d3(e.fieldTransforms, t, n.transformResults);
		r.setAll(i), t.convertToFoundDocument(n.version, r).setHasCommittedMutations();
	}(e, t, n) : e instanceof l3 ? function(e, t, n) {
		if (!n3(e.precondition, t)) return void t.convertToUnknownDocument(n.version);
		let r = d3(e.fieldTransforms, t, n.transformResults), i = t.data;
		i.setAll(u3(e)), i.setAll(r), t.convertToFoundDocument(n.version, i).setHasCommittedMutations();
	}(e, t, n) : function(e, t, n) {
		t.convertToNoDocument(n.version).setHasCommittedMutations();
	}(0, t, n);
}
function o3(e, t, n, r) {
	return e instanceof c3 ? function(e, t, n, r) {
		if (!n3(e.precondition, t)) return n;
		let i = e.value.clone(), a = f3(e.fieldTransforms, r, t);
		return i.setAll(a), t.convertToFoundDocument(t.version, i).setHasLocalMutations(), null;
	}(e, t, n, r) : e instanceof l3 ? function(e, t, n, r) {
		if (!n3(e.precondition, t)) return n;
		let i = f3(e.fieldTransforms, r, t), a = t.data;
		return a.setAll(u3(e)), a.setAll(i), t.convertToFoundDocument(t.version, a).setHasLocalMutations(), n === null ? null : n.unionWith(e.fieldMask.fields).unionWith(e.fieldTransforms.map((e) => e.field));
	}(e, t, n, r) : function(e, t, n) {
		return n3(e.precondition, t) ? (t.convertToNoDocument(t.version).setHasLocalMutations(), null) : n;
	}(e, t, n);
}
function s3(e, t) {
	return e.type === t.type && !!e.key.isEqual(t.key) && !!e.precondition.isEqual(t.precondition) && !!function(e, t) {
		return e === void 0 && t === void 0 || !(!e || !t) && g0(e, t, (e, t) => e3(e, t));
	}(e.fieldTransforms, t.fieldTransforms) && (e.type === 0 ? e.value.isEqual(t.value) : e.type !== 1 || e.data.isEqual(t.data) && e.fieldMask.isEqual(t.fieldMask));
}
var c3 = class extends r3 {
	constructor(e, t, n, r = []) {
		super(), this.key = e, this.value = t, this.precondition = n, this.fieldTransforms = r, this.type = 0;
	}
	getFieldMask() {
		return null;
	}
}, l3 = class extends r3 {
	constructor(e, t, n, r, i = []) {
		super(), this.key = e, this.data = t, this.fieldMask = n, this.precondition = r, this.fieldTransforms = i, this.type = 1;
	}
	getFieldMask() {
		return this.fieldMask;
	}
};
function u3(e) {
	let t = /* @__PURE__ */ new Map();
	return e.fieldMask.fields.forEach((n) => {
		if (!n.isEmpty()) {
			let r = e.data.field(n);
			t.set(n, r);
		}
	}), t;
}
function d3(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	R(e.length === n.length, 32656, {
		Ce: n.length,
		Fe: e.length
	});
	for (let i = 0; i < n.length; i++) {
		let a = e[i], o = a.transform, s = t.data.field(a.field);
		r.set(a.field, h4(o, s, n[i]));
	}
	return r;
}
function f3(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of e) {
		let e = i.transform, a = n.data.field(i.field);
		r.set(i.field, m4(e, a, t));
	}
	return r;
}
var p3 = class extends r3 {
	constructor(e, t) {
		super(), this.key = e, this.precondition = t, this.type = 2, this.fieldTransforms = [];
	}
	getFieldMask() {
		return null;
	}
}, m3 = class {
	constructor(e, t) {
		this.position = e, this.inclusive = t;
	}
};
function h3(e, t, n) {
	let r = 0;
	for (let i = 0; i < e.position.length; i++) {
		let a = t[i], o = e.position[i];
		if (r = a.field.isKeyField() ? H.comparator(H.fromName(o.referenceValue), n.key) : c2(o, n.data.field(a.field)), a.dir === "desc" && (r *= -1), r !== 0) break;
	}
	return r;
}
function g3(e, t) {
	if (e === null) return t === null;
	if (t === null || e.inclusive !== t.inclusive || e.position.length !== t.position.length) return !1;
	for (let n = 0; n < e.position.length; n++) if (!o2(e.position[n], t.position[n])) return !1;
	return !0;
}
var _3 = class {}, v3 = class e extends _3 {
	constructor(e, t, n) {
		super(), this.field = e, this.op = t, this.value = n;
	}
	static create(t, n, r) {
		return t.isKeyField() ? n === "in" || n === "not-in" ? this.createKeyFieldInFilter(t, n, r) : new E3(t, n, r) : n === "array-contains" ? new r6(t, r) : n === "in" ? new i6(t, r) : n === "not-in" ? new a6(t, r) : n === "array-contains-any" ? new o6(t, r) : new e(t, n, r);
	}
	static createKeyFieldInFilter(e, t, n) {
		return t === "in" ? new e6(e, n) : new t6(e, n);
	}
	matches(e) {
		let t = e.data.field(this.field);
		return this.op === "!=" ? t !== null && t.nullValue === void 0 && this.matchesComparison(c2(t, this.value)) : t !== null && a2(this.value) === a2(t) && this.matchesComparison(c2(t, this.value));
	}
	matchesComparison(e) {
		switch (this.op) {
			case "<": return e < 0;
			case "<=": return e <= 0;
			case "==": return e === 0;
			case "!=": return e !== 0;
			case ">": return e > 0;
			case ">=": return e >= 0;
			default: return L(47266, { operator: this.op });
		}
	}
	isInequality() {
		return [
			"<",
			"<=",
			">",
			">=",
			"!=",
			"not-in"
		].indexOf(this.op) >= 0;
	}
	getFlattenedFilters() {
		return [this];
	}
	getFilters() {
		return [this];
	}
}, y3 = class e extends _3 {
	constructor(e, t) {
		super(), this.filters = e, this.op = t, this.Oe = null;
	}
	static create(t, n) {
		return new e(t, n);
	}
	matches(e) {
		return b3(this) ? this.filters.find((t) => !t.matches(e)) === void 0 : this.filters.find((t) => t.matches(e)) !== void 0;
	}
	getFlattenedFilters() {
		return this.Oe !== null || (this.Oe = this.filters.reduce((e, t) => e.concat(t.getFlattenedFilters()), [])), this.Oe;
	}
	getFilters() {
		return Object.assign([], this.filters);
	}
};
function b3(e) {
	return e.op === "and";
}
function x3(e) {
	return S3(e) && b3(e);
}
function S3(e) {
	for (let t of e.filters) if (t instanceof y3) return !1;
	return !0;
}
function C3(e) {
	if (e instanceof v3) return e.field.canonicalString() + e.op.toString() + x2(e.value);
	if (x3(e)) return e.filters.map((e) => C3(e)).join(",");
	{
		let t = e.filters.map((e) => C3(e)).join(",");
		return `${e.op}(${t})`;
	}
}
function w3(e, t) {
	return e instanceof v3 ? function(e, t) {
		return t instanceof v3 && e.op === t.op && e.field.isEqual(t.field) && o2(e.value, t.value);
	}(e, t) : e instanceof y3 ? function(e, t) {
		return t instanceof y3 && e.op === t.op && e.filters.length === t.filters.length && e.filters.reduce((e, n, r) => e && w3(n, t.filters[r]), !0);
	}(e, t) : void L(19439);
}
function T3(e) {
	return e instanceof v3 ? `${e.field.canonicalString()} ${e.op} ${x2(e.value)}` : e instanceof y3 ? e.op.toString() + " {" + e.getFilters().map(T3).join(" ,") + "}" : "Filter";
}
var E3 = class extends v3 {
	constructor(e, t, n) {
		super(e, t, n), this.key = H.fromName(n.referenceValue);
	}
	matches(e) {
		let t = H.comparator(e.key, this.key);
		return this.matchesComparison(t);
	}
}, e6 = class extends v3 {
	constructor(e, t) {
		super(e, "in", t), this.keys = n6("in", t);
	}
	matches(e) {
		return this.keys.some((t) => t.isEqual(e.key));
	}
}, t6 = class extends v3 {
	constructor(e, t) {
		super(e, "not-in", t), this.keys = n6("not-in", t);
	}
	matches(e) {
		return !this.keys.some((t) => t.isEqual(e.key));
	}
};
function n6(e, t) {
	return (t.arrayValue?.values || []).map((e) => H.fromName(e.referenceValue));
}
var r6 = class extends v3 {
	constructor(e, t) {
		super(e, "array-contains", t);
	}
	matches(e) {
		let t = e.data.field(this.field);
		return t4(t) && s2(t.arrayValue, this.value);
	}
}, i6 = class extends v3 {
	constructor(e, t) {
		super(e, "in", t);
	}
	matches(e) {
		let t = e.data.field(this.field);
		return t !== null && s2(this.value.arrayValue, t);
	}
}, a6 = class extends v3 {
	constructor(e, t) {
		super(e, "not-in", t);
	}
	matches(e) {
		if (s2(this.value.arrayValue, { nullValue: "NULL_VALUE" })) return !1;
		let t = e.data.field(this.field);
		return t !== null && t.nullValue === void 0 && !s2(this.value.arrayValue, t);
	}
}, o6 = class extends v3 {
	constructor(e, t) {
		super(e, "array-contains-any", t);
	}
	matches(e) {
		let t = e.data.field(this.field);
		return !(!t4(t) || !t.arrayValue.values) && t.arrayValue.values.some((e) => s2(this.value.arrayValue, e));
	}
}, s6 = class {
	constructor(e, t = "asc") {
		this.field = e, this.dir = t;
	}
};
function c6(e, t) {
	return e.dir === t.dir && e.field.isEqual(t.field);
}
var l6 = class e {
	static fromTimestamp(t) {
		return new e(t);
	}
	static min() {
		return new e(new fv(0, 0));
	}
	static max() {
		return new e(new fv(0x3afff4417f, 999999999));
	}
	constructor(e) {
		this.timestamp = e;
	}
	compareTo(e) {
		return this.timestamp._compareTo(e.timestamp);
	}
	isEqual(e) {
		return this.timestamp.isEqual(e.timestamp);
	}
	toMicroseconds() {
		return 1e6 * this.timestamp.seconds + this.timestamp.nanoseconds / 1e3;
	}
	toString() {
		return "SnapshotVersion(" + this.timestamp.toString() + ")";
	}
	toTimestamp() {
		return this.timestamp;
	}
}, u6 = class e {
	constructor(e, t, n, r, i, a, o) {
		this.key = e, this.documentType = t, this.version = n, this.readTime = r, this.createTime = i, this.data = a, this.documentState = o;
	}
	static newInvalidDocument(t) {
		return new e(t, 0, l6.min(), l6.min(), l6.min(), l4.empty(), 0);
	}
	static newFoundDocument(t, n, r, i) {
		return new e(t, 1, n, l6.min(), r, i, 0);
	}
	static newNoDocument(t, n) {
		return new e(t, 2, n, l6.min(), l6.min(), l4.empty(), 0);
	}
	static newUnknownDocument(t, n) {
		return new e(t, 3, n, l6.min(), l6.min(), l4.empty(), 2);
	}
	convertToFoundDocument(e, t) {
		return !this.createTime.isEqual(l6.min()) || this.documentType !== 2 && this.documentType !== 0 || (this.createTime = e), this.version = e, this.documentType = 1, this.data = t, this.documentState = 0, this;
	}
	convertToNoDocument(e) {
		return this.version = e, this.documentType = 2, this.data = l4.empty(), this.documentState = 0, this;
	}
	convertToUnknownDocument(e) {
		return this.version = e, this.documentType = 3, this.data = l4.empty(), this.documentState = 2, this;
	}
	setHasCommittedMutations() {
		return this.documentState = 2, this;
	}
	setHasLocalMutations() {
		return this.documentState = 1, this.version = l6.min(), this;
	}
	setReadTime(e) {
		return this.readTime = e, this;
	}
	get hasLocalMutations() {
		return this.documentState === 1;
	}
	get hasCommittedMutations() {
		return this.documentState === 2;
	}
	get hasPendingWrites() {
		return this.hasLocalMutations || this.hasCommittedMutations;
	}
	isValidDocument() {
		return this.documentType !== 0;
	}
	isFoundDocument() {
		return this.documentType === 1;
	}
	isNoDocument() {
		return this.documentType === 2;
	}
	isUnknownDocument() {
		return this.documentType === 3;
	}
	isEqual(t) {
		return t instanceof e && this.key.isEqual(t.key) && this.version.isEqual(t.version) && this.documentType === t.documentType && this.documentState === t.documentState && this.data.isEqual(t.data);
	}
	mutableCopy() {
		return new e(this.key, this.documentType, this.version, this.readTime, this.createTime, this.data.clone(), this.documentState);
	}
	toString() {
		return `Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`;
	}
}, d6 = -1;
function f6(e, t) {
	let n = e.toTimestamp().seconds, r = e.toTimestamp().nanoseconds + 1;
	return new m6(l6.fromTimestamp(r === 1e9 ? new fv(n + 1, 0) : new fv(n, r)), H.empty(), t);
}
function p6(e) {
	return new m6(e.readTime, e.key, d6);
}
var m6 = class e {
	constructor(e, t, n) {
		this.readTime = e, this.documentKey = t, this.largestBatchId = n;
	}
	static min() {
		return new e(l6.min(), H.empty(), d6);
	}
	static max() {
		return new e(l6.max(), H.empty(), d6);
	}
};
function h6(e, t) {
	let n = e.readTime.compareTo(t.readTime);
	return n === 0 && (n = H.comparator(e.documentKey, t.documentKey)) === 0 ? z(e.largestBatchId, t.largestBatchId) : n;
}
var g6 = class {
	constructor(e, t = null, n = [], r = [], i = null, a = null, o = null) {
		this.path = e, this.collectionGroup = t, this.orderBy = n, this.filters = r, this.limit = i, this.startAt = a, this.endAt = o, this.Me = null;
	}
};
function _6(e, t = null, n = [], r = [], i = null, a = null, o = null) {
	return new g6(e, t, n, r, i, a, o);
}
function v6(e) {
	let t = l0(e);
	if (t.Me === null) {
		let e = t.path.canonicalString();
		t.collectionGroup !== null && (e += "|cg:" + t.collectionGroup), e += "|f:", e += t.filters.map((e) => C3(e)).join(","), e += "|ob:", e += t.orderBy.map((e) => e.field.canonicalString() + e.dir).join(","), sy(t.limit) || (e += "|l:", e += t.limit), t.startAt && (e += "|lb:", e += t.startAt.inclusive ? "b:" : "a:", e += t.startAt.position.map((e) => x2(e)).join(",")), t.endAt && (e += "|ub:", e += t.endAt.inclusive ? "a:" : "b:", e += t.endAt.position.map((e) => x2(e)).join(",")), t.Me = e;
	}
	return t.Me;
}
function y6(e, t) {
	if (e.limit !== t.limit || e.orderBy.length !== t.orderBy.length) return !1;
	for (let n = 0; n < e.orderBy.length; n++) if (!c6(e.orderBy[n], t.orderBy[n])) return !1;
	if (e.filters.length !== t.filters.length) return !1;
	for (let n = 0; n < e.filters.length; n++) if (!w3(e.filters[n], t.filters[n])) return !1;
	return e.collectionGroup === t.collectionGroup && !!e.path.isEqual(t.path) && !!g3(e.startAt, t.startAt) && g3(e.endAt, t.endAt);
}
var b6 = class {
	constructor(e, t = null, n = [], r = [], i = null, a = "F", o = null, s = null) {
		this.path = e, this.collectionGroup = t, this.explicitOrderBy = n, this.filters = r, this.limit = i, this.limitType = a, this.startAt = o, this.endAt = s, this.Ne = null, this.Be = null, this.Le = null, this.startAt, this.endAt;
	}
};
function x6(e) {
	return new b6(e);
}
function S6(e) {
	return e.filters.length === 0 && e.limit === null && e.startAt == null && e.endAt == null && (e.explicitOrderBy.length === 0 || e.explicitOrderBy.length === 1 && e.explicitOrderBy[0].field.isKeyField());
}
function C6(e) {
	return H.isDocumentKey(e.path) && e.collectionGroup === null && e.filters.length === 0;
}
function w6(e) {
	return e.collectionGroup !== null;
}
function T6(e) {
	let t = l0(e);
	if (t.Ne === null) {
		t.Ne = [];
		let e = /* @__PURE__ */ new Set();
		for (let n of t.explicitOrderBy) t.Ne.push(n), e.add(n.field.canonicalString());
		let n = t.explicitOrderBy.length > 0 ? t.explicitOrderBy[t.explicitOrderBy.length - 1].dir : "asc";
		(function(e) {
			let t = new b0(E0.comparator);
			return e.filters.forEach((e) => {
				e.getFlattenedFilters().forEach((e) => {
					e.isInequality() && (t = t.add(e.field));
				});
			}), t;
		})(t).forEach((r) => {
			e.has(r.canonicalString()) || r.isKeyField() || t.Ne.push(new s6(r, n));
		}), e.has(E0.keyField().canonicalString()) || t.Ne.push(new s6(E0.keyField(), n));
	}
	return t.Ne;
}
function E6(e) {
	let t = l0(e);
	return t.Be ||= eb(t, T6(e)), t.Be;
}
function eb(e, t) {
	if (e.limitType === "F") return _6(e.path, e.collectionGroup, t, e.filters, e.limit, e.startAt, e.endAt);
	{
		t = t.map((e) => {
			let t = e.dir === "desc" ? "asc" : "desc";
			return new s6(e.field, t);
		});
		let n = e.endAt ? new m3(e.endAt.position, e.endAt.inclusive) : null, r = e.startAt ? new m3(e.startAt.position, e.startAt.inclusive) : null;
		return _6(e.path, e.collectionGroup, t, e.filters, e.limit, n, r);
	}
}
function tb(e, t, n) {
	return new b6(e.path, e.collectionGroup, e.explicitOrderBy.slice(), e.filters.slice(), t, n, e.startAt, e.endAt);
}
function nb(e) {
	return `Query(target=${function(e) {
		let t = e.path.canonicalString();
		return e.collectionGroup !== null && (t += " collectionGroup=" + e.collectionGroup), e.filters.length > 0 && (t += `, filters: [${e.filters.map((e) => T3(e)).join(", ")}]`), sy(e.limit) || (t += ", limit: " + e.limit), e.orderBy.length > 0 && (t += `, orderBy: [${e.orderBy.map((e) => `${e.field.canonicalString()} (${e.dir})`).join(", ")}]`), e.startAt && (t += ", startAt: ", t += e.startAt.inclusive ? "b:" : "a:", t += e.startAt.position.map((e) => x2(e)).join(",")), e.endAt && (t += ", endAt: ", t += e.endAt.inclusive ? "a:" : "b:", t += e.endAt.position.map((e) => x2(e)).join(",")), `Target(${t})`;
	}(E6(e))}; limitType=${e.limitType})`;
}
function rb(e, t) {
	return t.isFoundDocument() && function(e, t) {
		let n = t.key.path;
		return e.collectionGroup === null ? H.isDocumentKey(e.path) ? e.path.isEqual(n) : e.path.isImmediateParentOf(n) : t.key.hasCollectionId(e.collectionGroup) && e.path.isPrefixOf(n);
	}(e, t) && function(e, t) {
		for (let n of T6(e)) if (!n.field.isKeyField() && t.data.field(n.field) === null) return !1;
		return !0;
	}(e, t) && function(e, t) {
		for (let n of e.filters) if (!n.matches(t)) return !1;
		return !0;
	}(e, t) && function(e, t) {
		return !(e.startAt && !function(e, t, n) {
			let r = h3(e, t, n);
			return e.inclusive ? r <= 0 : r < 0;
		}(e.startAt, T6(e), t) || e.endAt && !function(e, t, n) {
			let r = h3(e, t, n);
			return e.inclusive ? r >= 0 : r > 0;
		}(e.endAt, T6(e), t));
	}(e, t);
}
function ib(e) {
	return (t, n) => {
		let r = !1;
		for (let i of T6(e)) {
			let e = ab(i, t, n);
			if (e !== 0) return e;
			r ||= i.field.isKeyField();
		}
		return 0;
	};
}
function ab(e, t, n) {
	let r = e.field.isKeyField() ? H.comparator(t.key, n.key) : function(e, t, n) {
		let r = t.data.field(e), i = n.data.field(e);
		return r !== null && i !== null ? c2(r, i) : L(42886);
	}(e.field, t, n);
	switch (e.dir) {
		case "asc": return r;
		case "desc": return -1 * r;
		default: return L(19790, { direction: e.dir });
	}
}
var ob, J;
function sb(e) {
	if (e === void 0) return a0("GRPC error has no .code"), B.UNKNOWN;
	switch (e) {
		case ob.OK: return B.OK;
		case ob.CANCELLED: return B.CANCELLED;
		case ob.UNKNOWN: return B.UNKNOWN;
		case ob.DEADLINE_EXCEEDED: return B.DEADLINE_EXCEEDED;
		case ob.RESOURCE_EXHAUSTED: return B.RESOURCE_EXHAUSTED;
		case ob.INTERNAL: return B.INTERNAL;
		case ob.UNAVAILABLE: return B.UNAVAILABLE;
		case ob.UNAUTHENTICATED: return B.UNAUTHENTICATED;
		case ob.INVALID_ARGUMENT: return B.INVALID_ARGUMENT;
		case ob.NOT_FOUND: return B.NOT_FOUND;
		case ob.ALREADY_EXISTS: return B.ALREADY_EXISTS;
		case ob.PERMISSION_DENIED: return B.PERMISSION_DENIED;
		case ob.FAILED_PRECONDITION: return B.FAILED_PRECONDITION;
		case ob.ABORTED: return B.ABORTED;
		case ob.OUT_OF_RANGE: return B.OUT_OF_RANGE;
		case ob.UNIMPLEMENTED: return B.UNIMPLEMENTED;
		case ob.DATA_LOSS: return B.DATA_LOSS;
		default: return L(39323, { code: e });
	}
}
(J = ob ||= {})[J.OK = 0] = "OK", J[J.CANCELLED = 1] = "CANCELLED", J[J.UNKNOWN = 2] = "UNKNOWN", J[J.INVALID_ARGUMENT = 3] = "INVALID_ARGUMENT", J[J.DEADLINE_EXCEEDED = 4] = "DEADLINE_EXCEEDED", J[J.NOT_FOUND = 5] = "NOT_FOUND", J[J.ALREADY_EXISTS = 6] = "ALREADY_EXISTS", J[J.PERMISSION_DENIED = 7] = "PERMISSION_DENIED", J[J.UNAUTHENTICATED = 16] = "UNAUTHENTICATED", J[J.RESOURCE_EXHAUSTED = 8] = "RESOURCE_EXHAUSTED", J[J.FAILED_PRECONDITION = 9] = "FAILED_PRECONDITION", J[J.ABORTED = 10] = "ABORTED", J[J.OUT_OF_RANGE = 11] = "OUT_OF_RANGE", J[J.UNIMPLEMENTED = 12] = "UNIMPLEMENTED", J[J.INTERNAL = 13] = "INTERNAL", J[J.UNAVAILABLE = 14] = "UNAVAILABLE", J[J.DATA_LOSS = 15] = "DATA_LOSS";
var cb = class {
	constructor(e, t) {
		this.mapKeyFn = e, this.equalsFn = t, this.inner = {}, this.innerSize = 0;
	}
	get(e) {
		let t = this.mapKeyFn(e), n = this.inner[t];
		if (n !== void 0) {
			for (let [t, r] of n) if (this.equalsFn(t, e)) return r;
		}
	}
	has(e) {
		return this.get(e) !== void 0;
	}
	set(e, t) {
		let n = this.mapKeyFn(e), r = this.inner[n];
		if (r === void 0) return this.inner[n] = [[e, t]], void this.innerSize++;
		for (let n = 0; n < r.length; n++) if (this.equalsFn(r[n][0], e)) return void (r[n] = [e, t]);
		r.push([e, t]), this.innerSize++;
	}
	delete(e) {
		let t = this.mapKeyFn(e), n = this.inner[t];
		if (n === void 0) return !1;
		for (let r = 0; r < n.length; r++) if (this.equalsFn(n[r][0], e)) return n.length === 1 ? delete this.inner[t] : n.splice(r, 1), this.innerSize--, !0;
		return !1;
	}
	forEach(e) {
		nv(this.inner, (t, n) => {
			for (let [t, r] of n) e(t, r);
		});
	}
	isEmpty() {
		return iv(this.inner);
	}
	size() {
		return this.innerSize;
	}
}, lb = new _0(H.comparator);
function ub() {
	return lb;
}
var db = new _0(H.comparator);
function fb(...e) {
	let t = db;
	for (let n of e) t = t.insert(n.key, n);
	return t;
}
function pb(e) {
	let t = db;
	return e.forEach((e, n) => t = t.insert(e, n.overlayedDocument)), t;
}
function mb() {
	return gb();
}
function hb() {
	return gb();
}
function gb() {
	return new cb((e) => e.toString(), (e, t) => e.isEqual(t));
}
new _0(H.comparator);
var _b = new b0(H.comparator);
function vb(...e) {
	let t = _b;
	for (let n of e) t = t.add(n);
	return t;
}
var yb = new b0(z);
function bb() {
	return yb;
}
new Tm([0xffffffff, 0xffffffff], 0);
var xb = class {
	constructor(e, t) {
		this.databaseId = e, this.useProto3Json = t;
	}
};
function Sb(e, t) {
	return e.useProto3Json ? `${(/* @__PURE__ */ new Date(1e3 * t.seconds)).toISOString().replace(/\.\d*/, "").replace("Z", "")}.${("000000000" + t.nanoseconds).slice(-9)}Z` : {
		seconds: "" + t.seconds,
		nanos: t.nanoseconds
	};
}
function Cb(e) {
	let t = gv(e);
	return new fv(t.seconds, t.nanos);
}
function wb(e, t) {
	return e.useProto3Json ? t.toBase64() : t.toUint8Array();
}
function Tb(e, t) {
	return Sb(e, t.toTimestamp());
}
function Eb(e) {
	return R(!!e, 49232), l6.fromTimestamp(Cb(e));
}
function e8(e, t) {
	return t8(e, t).canonicalString();
}
function t8(e, t) {
	let n = new w0([
		"projects",
		e.projectId,
		"databases",
		e.database
	]).child("documents");
	return t === void 0 ? n : n.child(t);
}
function n8(e, t) {
	return e8(e.databaseId, t.path);
}
function r8(e) {
	let t = function(e) {
		let t = w0.fromString(e);
		return R(t.length >= 4 && t.get(0) === "projects" && t.get(2) === "databases", 10190, { key: t.toString() }), t;
	}(e);
	return t.length === 4 ? w0.emptyPath() : (R(t.length > 4 && t.get(4) === "documents", 29091, { key: t.toString() }), t.popFirst(5));
}
function i8(e) {
	let t = r8(e.parent), n = e.structuredQuery, r = n.from ? n.from.length : 0, i = null;
	if (r > 0) {
		R(r === 1, 65062);
		let e = n.from[0];
		e.allDescendants ? i = e.collectionId : t = t.child(e.collectionId);
	}
	let a = [];
	n.where && (a = function(e) {
		let t = a8(e);
		return t instanceof y3 && x3(t) ? t.getFilters() : [t];
	}(n.where));
	let o = [];
	n.orderBy && (o = n.orderBy.map((e) => new s6(o8(e.field), function(e) {
		switch (e) {
			case "ASCENDING": return "asc";
			case "DESCENDING": return "desc";
		}
	}(e.direction))));
	let s = null;
	n.limit && (s = function(e) {
		let t;
		return t = typeof e == "object" ? e.value : e, sy(t) ? null : t;
	}(n.limit));
	let c = null;
	n.startAt && (c = function(e) {
		let t = !!e.before;
		return new m3(e.values || [], t);
	}(n.startAt));
	let l = null;
	return n.endAt && (l = function(e) {
		let t = !e.before;
		return new m3(e.values || [], t);
	}(n.endAt)), function(e, t, n, r, i, a, o, s) {
		return new b6(e, t, n, r, i, a, o, s);
	}(t, i, o, a, s, "F", c, l);
}
function a8(e) {
	return e.unaryFilter === void 0 ? e.fieldFilter === void 0 ? e.compositeFilter === void 0 ? L(30097, { filter: e }) : y3.create(e.compositeFilter.filters.map((e) => a8(e)), function(e) {
		switch (e) {
			case "AND": return "and";
			case "OR": return "or";
			default: return L(1026);
		}
	}(e.compositeFilter.op)) : v3.create(o8(e.fieldFilter.field), function(e) {
		switch (e) {
			case "EQUAL": return "==";
			case "NOT_EQUAL": return "!=";
			case "GREATER_THAN": return ">";
			case "GREATER_THAN_OR_EQUAL": return ">=";
			case "LESS_THAN": return "<";
			case "LESS_THAN_OR_EQUAL": return "<=";
			case "ARRAY_CONTAINS": return "array-contains";
			case "IN": return "in";
			case "NOT_IN": return "not-in";
			case "ARRAY_CONTAINS_ANY": return "array-contains-any";
			case "OPERATOR_UNSPECIFIED": return L(58110);
			default: return L(50506);
		}
	}(e.fieldFilter.op), e.fieldFilter.value) : function(e) {
		switch (e.unaryFilter.op) {
			case "IS_NAN":
				let t = o8(e.unaryFilter.field);
				return v3.create(t, "==", { doubleValue: NaN });
			case "IS_NULL":
				let n = o8(e.unaryFilter.field);
				return v3.create(n, "==", { nullValue: "NULL_VALUE" });
			case "IS_NOT_NAN":
				let r = o8(e.unaryFilter.field);
				return v3.create(r, "!=", { doubleValue: NaN });
			case "IS_NOT_NULL":
				let i = o8(e.unaryFilter.field);
				return v3.create(i, "!=", { nullValue: "NULL_VALUE" });
			case "OPERATOR_UNSPECIFIED": return L(61313);
			default: return L(60726);
		}
	}(e);
}
function o8(e) {
	return E0.fromServerFormat(e.fieldPath);
}
function s8(e) {
	return !!e && typeof e._toProto == "function" && e._protoValueType === "ProtoValue";
}
function c8(e, t) {
	let n = { fields: {} };
	return t.forEach((t, r) => {
		if (typeof r != "string") throw Error(`Cannot encode map with non-string key: ${r}`);
		n.fields[r] = t._toProto(e);
	}), { mapValue: n };
}
function l8(e) {
	return { stringValue: e };
}
function u8(e) {
	return new xb(e, !0);
}
var d8 = class {
	constructor(e) {
		this.value = e;
	}
	isEqual(e) {
		return this.value === e.value;
	}
}, f8 = class {
	constructor(e, t) {
		if (this.seconds = e, this.increment = t, !Number.isInteger(e) || e < 0 || e > 0xffffffff) throw Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");
		if (!Number.isInteger(t) || t < 0 || t > 0xffffffff) throw Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).");
	}
	isEqual(e) {
		return this.seconds === e.seconds && this.increment === e.increment;
	}
}, p8 = class e {
	constructor(e, t = 0) {
		if (this.subtype = t, !Number.isInteger(t) || t < 0 || t > 255) throw new V(B.INVALID_ARGUMENT, "The subtype for Bytes must be a value in the inclusive [0, 255] range.");
		this._byteString = e;
	}
	static fromBase64String(t, n = 0) {
		try {
			return new e(mv.fromBase64String(t), n);
		} catch (e) {
			throw new V(B.INVALID_ARGUMENT, "Failed to construct data from Base64 string: " + e);
		}
	}
	static fromUint8Array(t, n = 0) {
		return new e(mv.fromUint8Array(t), n);
	}
	toBase64() {
		return this._byteString.toBase64();
	}
	toUint8Array() {
		return this._byteString.toUint8Array();
	}
	get data() {
		return this.toUint8Array();
	}
	toString() {
		return "Bytes(base64: " + this.toBase64() + ", subtype: " + this.subtype + ")";
	}
	isEqual(e) {
		return this.subtype === e.subtype && this._byteString.isEqual(e._byteString);
	}
	toJSON() {
		let t = {
			type: e._jsonSchemaVersion,
			bytes: this.toBase64()
		};
		return this.subtype !== 0 && (t.subtype = this.subtype), t;
	}
	static fromJSON(t) {
		if (lv(t, e._jsonSchema)) {
			let n = t.subtype ?? 0;
			return e.fromBase64String(t.bytes, n);
		}
	}
};
p8._jsonSchemaVersion = "firestore/bytes/1.0", p8._jsonSchema = {
	type: U("string", p8._jsonSchemaVersion),
	bytes: U("string"),
	subtype: {
		...U("number"),
		optional: !0
	}
};
var m8 = class {
	constructor(e) {
		this.stringValue = e, this.value = K.fromString(e);
	}
	isEqual(e) {
		return !(!this.value.ue() || !e.value.ue()) || this.value.compareTo(e.value) === 0;
	}
	toJSON() {
		return { kt: { stringValue: this.stringValue } };
	}
}, h8 = class {
	constructor(...e) {
		for (let t = 0; t < e.length; ++t) if (e[t].length === 0) throw new V(B.INVALID_ARGUMENT, "Invalid field name at argument $(i + 1). Field names must not be empty.");
		this._internalPath = new E0(e);
	}
	isEqual(e) {
		return this._internalPath.isEqual(e._internalPath);
	}
}, g8 = class {
	constructor(e) {
		this._methodName = e;
	}
}, _8 = class e {
	constructor(e, t) {
		if (!isFinite(e) || e < -90 || e > 90) throw new V(B.INVALID_ARGUMENT, "Latitude must be a number between -90 and 90, but was: " + e);
		if (!isFinite(t) || t < -180 || t > 180) throw new V(B.INVALID_ARGUMENT, "Longitude must be a number between -180 and 180, but was: " + t);
		this._lat = e, this._long = t;
	}
	get latitude() {
		return this._lat;
	}
	get longitude() {
		return this._long;
	}
	isEqual(e) {
		return this._lat === e._lat && this._long === e._long;
	}
	_compareTo(e) {
		return z(this._lat, e._lat) || z(this._long, e._long);
	}
	toJSON() {
		return {
			latitude: this._lat,
			longitude: this._long,
			type: e._jsonSchemaVersion
		};
	}
	static fromJSON(t) {
		if (lv(t, e._jsonSchema)) return new e(t.latitude, t.longitude);
	}
};
_8._jsonSchemaVersion = "firestore/geoPoint/1.0", _8._jsonSchema = {
	type: U("string", _8._jsonSchemaVersion),
	latitude: U("number"),
	longitude: U("number")
};
var v8 = class {
	constructor(e) {
		this.value = e;
	}
	isEqual(e) {
		return this.value === e.value;
	}
}, y8 = class e {
	constructor() {
		this.type = "MaxKey";
	}
	static instance() {
		return e.MAX_KEY_VALUE_INSTANCE ||= new e(), e.MAX_KEY_VALUE_INSTANCE;
	}
};
y8.MAX_KEY_VALUE_INSTANCE = null;
var b8 = class e {
	constructor() {
		this.type = "MinKey";
	}
	static instance() {
		return e.MIN_KEY_VALUE_INSTANCE ||= new e(), e.MIN_KEY_VALUE_INSTANCE;
	}
};
b8.MIN_KEY_VALUE_INSTANCE = null;
var x8 = class {
	constructor(e) {
		this.uid = e;
	}
	isAuthenticated() {
		return this.uid != null;
	}
	toKey() {
		return this.isAuthenticated() ? "uid:" + this.uid : "anonymous-user";
	}
	isEqual(e) {
		return e.uid === this.uid;
	}
};
x8.UNAUTHENTICATED = new x8(null), x8.GOOGLE_CREDENTIALS = new x8("google-credentials-uid"), x8.FIRST_PARTY = new x8("first-party-uid"), x8.MOCK_USER = new x8("mock-user");
var S8 = class {
	constructor() {
		this.promise = new Promise((e, t) => {
			this.resolve = e, this.reject = t;
		});
	}
}, C8 = class {
	constructor(e, t) {
		this.user = t, this.type = "OAuth", this.headers = /* @__PURE__ */ new Map(), this.headers.set("Authorization", `Bearer ${e}`);
	}
}, w8 = class {
	getToken() {
		return Promise.resolve(null);
	}
	invalidateToken() {}
	start(e, t) {
		e.enqueueRetryable(() => t(x8.UNAUTHENTICATED));
	}
	shutdown() {}
}, T8 = class {
	constructor(e) {
		this.token = e, this.changeListener = null;
	}
	getToken() {
		return Promise.resolve(this.token);
	}
	invalidateToken() {}
	start(e, t) {
		this.changeListener = t, e.enqueueRetryable(() => t(this.token.user));
	}
	shutdown() {
		this.changeListener = null;
	}
}, E8 = class {
	constructor(e) {
		this.Qt = e, this.currentUser = x8.UNAUTHENTICATED, this.qt = 0, this.forceRefresh = !1, this.auth = null;
	}
	start(e, t) {
		R(this.Kt === void 0, 42304);
		let n = this.qt, r = (e) => this.qt === n ? Promise.resolve() : (n = this.qt, t(e)), i = new S8();
		this.Kt = () => {
			this.qt++, this.currentUser = this.Wt(), i.resolve(), i = new S8(), e.enqueueRetryable(() => r(this.currentUser));
		};
		let a = () => {
			let t = i;
			e.enqueueRetryable(async () => {
				await t.promise, await r(this.currentUser);
			});
		}, o = (e) => {
			I("FirebaseAuthCredentialsProvider", "Auth detected"), this.auth = e, this.Kt && (this.auth.addAuthTokenListener(this.Kt), a());
		};
		this.Qt.onInit((e) => o(e)), setTimeout(() => {
			if (!this.auth) {
				let e = this.Qt.getImmediate({ optional: !0 });
				e ? o(e) : (I("FirebaseAuthCredentialsProvider", "Auth not yet detected"), i.resolve(), i = new S8());
			}
		}, 0), a();
	}
	getToken() {
		let e = this.qt, t = this.forceRefresh;
		return this.forceRefresh = !1, this.auth ? this.auth.getToken(t).then((t) => this.qt === e ? t ? (R(typeof t.accessToken == "string", 31837, { Gt: t }), new C8(t.accessToken, this.currentUser)) : null : (I("FirebaseAuthCredentialsProvider", "getToken aborted due to token change."), this.getToken())) : Promise.resolve(null);
	}
	invalidateToken() {
		this.forceRefresh = !0;
	}
	shutdown() {
		this.auth && this.Kt && this.auth.removeAuthTokenListener(this.Kt), this.Kt = void 0;
	}
	Wt() {
		let e = this.auth && this.auth.getUid();
		return R(e === null || typeof e == "string", 2055, { jt: e }), new x8(e);
	}
}, ex = class {
	constructor(e, t, n) {
		this.zt = e, this.Ht = t, this.Jt = n, this.type = "FirstParty", this.user = x8.FIRST_PARTY, this.Yt = /* @__PURE__ */ new Map();
	}
	Zt() {
		return this.Jt ? this.Jt() : null;
	}
	get headers() {
		this.Yt.set("X-Goog-AuthUser", this.zt);
		let e = this.Zt();
		return e && this.Yt.set("Authorization", e), this.Ht && this.Yt.set("X-Goog-Iam-Authorization-Token", this.Ht), this.Yt;
	}
}, tx = class {
	constructor(e, t, n) {
		this.zt = e, this.Ht = t, this.Jt = n;
	}
	getToken() {
		return Promise.resolve(new ex(this.zt, this.Ht, this.Jt));
	}
	start(e, t) {
		e.enqueueRetryable(() => t(x8.FIRST_PARTY));
	}
	shutdown() {}
	invalidateToken() {}
}, nx = class {
	constructor(e) {
		this.value = e, this.type = "AppCheck", this.headers = /* @__PURE__ */ new Map(), e && e.length > 0 && this.headers.set("x-firebase-appcheck", this.value);
	}
}, rx = class {
	constructor(e, t) {
		this.Xt = t, this.forceRefresh = !1, this.appCheck = null, this.en = null, this.tn = null, Sn(e) && e.settings.appCheckToken && (this.tn = e.settings.appCheckToken);
	}
	start(e, t) {
		R(this.Kt === void 0, 3512);
		let n = (e) => {
			if (e.error != null) return I("FirebaseAppCheckTokenProvider", `Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${e.error.message}`), Promise.resolve();
			let n = e.token !== this.en;
			return this.en = e.token, I("FirebaseAppCheckTokenProvider", `Received ${n ? "new" : "existing"} token.`), n ? t(e.token) : Promise.resolve();
		};
		this.Kt = (t) => {
			e.enqueueRetryable(() => n(t));
		};
		let r = (e) => {
			I("FirebaseAppCheckTokenProvider", "AppCheck detected"), this.appCheck = e, this.Kt && this.appCheck.addTokenListener(this.Kt);
		};
		this.Xt.onInit((e) => r(e)), setTimeout(() => {
			if (!this.appCheck) {
				let e = this.Xt.getImmediate({ optional: !0 });
				e ? r(e) : I("FirebaseAppCheckTokenProvider", "AppCheck not yet detected");
			}
		}, 0);
	}
	getToken() {
		if (this.tn) return Promise.resolve(new nx(this.tn));
		let e = this.forceRefresh;
		return this.forceRefresh = !1, this.appCheck ? this.appCheck.getToken(e).then((e) => e ? (R(typeof e.token == "string", 44558, { tokenResult: e }), e.error ?? (this.en = e.token), new nx(e.token)) : null) : Promise.resolve(null);
	}
	invalidateToken() {
		this.forceRefresh = !0;
	}
	shutdown() {
		this.appCheck && this.Kt && this.appCheck.removeTokenListener(this.Kt), this.Kt = void 0;
	}
};
function ix(e) {
	let t = {};
	return e.timeoutSeconds !== void 0 && (t.timeoutSeconds = e.timeoutSeconds), t;
}
var ax = class {
	nn(e) {}
	shutdown() {}
}, ox = "ConnectivityMonitor", sx = class {
	constructor() {
		this.rn = () => this.sn(), this._n = () => this.an(), this.un = [], this.cn();
	}
	nn(e) {
		this.un.push(e);
	}
	shutdown() {
		window.removeEventListener("online", this.rn), window.removeEventListener("offline", this._n);
	}
	cn() {
		window.addEventListener("online", this.rn), window.addEventListener("offline", this._n);
	}
	sn() {
		I(ox, "Network connectivity changed: AVAILABLE");
		for (let e of this.un) e(0);
	}
	an() {
		I(ox, "Network connectivity changed: UNAVAILABLE");
		for (let e of this.un) e(1);
	}
	static En() {
		return typeof window < "u" && window.addEventListener !== void 0 && window.removeEventListener !== void 0;
	}
}, cx = null;
function lx() {
	return cx === null ? cx = 268435456 + Math.round(0x80000000 * Math.random()) : cx++, "0x" + cx.toString(16);
}
var ux = "RestConnection", dx = {
	BatchGetDocuments: "batchGet",
	Commit: "commit",
	RunQuery: "runQuery",
	RunAggregationQuery: "runAggregationQuery",
	ExecutePipeline: "executePipeline"
}, fx = class {
	get hn() {
		return !1;
	}
	constructor(e) {
		this.databaseInfo = e, this.databaseId = e.databaseId;
		let t = e.ssl ? "https" : "http", n = encodeURIComponent(this.databaseId.projectId), r = encodeURIComponent(this.databaseId.database);
		this.Tn = t + "://" + e.host, this.Pn = `projects/${n}/databases/${r}`, this.In = this.databaseId.database === Tv ? `project_id=${n}` : `project_id=${n}&database_id=${r}`;
	}
	Rn(e, t, n, r, i) {
		let a = lx(), o = this.An(e, t.toUriEncodedString());
		I(ux, `Sending RPC '${e}' ${a}:`, o, n);
		let s = {
			"google-cloud-resource-prefix": this.Pn,
			"x-goog-request-params": this.In
		};
		this.Vn(s, r, i);
		let { host: c } = new URL(o), l = tt(c);
		return this.dn(e, o, s, n, l).then((t) => (I(ux, `Received RPC '${e}' ${a}: `, t), t), (t) => {
			throw o0(ux, `RPC '${e}' ${a} failed with error: `, t, "url: ", o, "request:", n), t;
		});
	}
	fn(e, t, n, r, i, a) {
		return this.Rn(e, t, n, r, i);
	}
	Vn(e, t, n) {
		if (e["X-Goog-Api-Client"] = "gl-js/ fire/" + n0, e["Content-Type"] = "text/plain", this.databaseInfo.appId && (e["X-Firebase-GMPID"] = this.databaseInfo.appId), t && t.headers.forEach((t, n) => e[n] = t), n && n.headers.forEach((t, n) => e[n] = t), this.databaseInfo._customHeaders) for (let t of Object.keys(this.databaseInfo._customHeaders)) e[t] = this.databaseInfo._customHeaders[t];
	}
	An(e, t) {
		let n = dx[e], r = `${this.Tn}/v1/${t}:${n}`;
		return this.databaseInfo.apiKey && (r = `${r}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`), r;
	}
	terminate() {}
}, px = class {
	constructor(e) {
		this.mn = e.mn, this.pn = e.pn;
	}
	gn(e) {
		this.yn = e;
	}
	wn(e) {
		this.bn = e;
	}
	Sn(e) {
		this.xn = e;
	}
	onMessage(e) {
		this.vn = e;
	}
	close() {
		this.pn();
	}
	send(e) {
		this.mn(e);
	}
	Dn() {
		this.yn();
	}
	Cn() {
		this.bn();
	}
	Fn(e) {
		this.xn(e);
	}
	On(e) {
		this.vn(e);
	}
}, mx = "WebChannelConnection", hx = (e, t, n) => {
	e.listen(t, (e) => {
		try {
			n(e);
		} catch (e) {
			setTimeout(() => {
				throw e;
			}, 0);
		}
	});
}, gx = class e extends fx {
	constructor(e) {
		super(e), this.Mn = [], this.forceLongPolling = e.forceLongPolling, this.autoDetectLongPolling = e.autoDetectLongPolling, this.useFetchStreams = e.useFetchStreams, this.longPollingOptions = e.longPollingOptions;
	}
	static Nn() {
		e.Bn ||= (hx(ch(), sh.STAT_EVENT, (e) => {
			e.stat === oh.PROXY ? I(mx, "STAT_EVENT: detected buffering proxy") : e.stat === oh.NOPROXY && I(mx, "STAT_EVENT: detected no buffering proxy");
		}), !0);
	}
	dn(e, t, n, r, i) {
		let a = lx();
		return new Promise((i, o) => {
			let s = new nh();
			s.setWithCredentials(!0), s.listenOnce(ih.COMPLETE, () => {
				try {
					switch (s.getLastErrorCode()) {
						case ah.NO_ERROR:
							let t = s.getResponseJson();
							I(mx, `XHR for RPC '${e}' ${a} received:`, JSON.stringify(t)), i(t);
							break;
						case ah.TIMEOUT:
							I(mx, `RPC '${e}' ${a} timed out`), o(new V(B.DEADLINE_EXCEEDED, "Request time out"));
							break;
						case ah.HTTP_ERROR:
							let n = s.getStatus();
							if (I(mx, `RPC '${e}' ${a} failed with status:`, n, "response text:", s.getResponseText()), n > 0) {
								let e = s.getResponseJson();
								Array.isArray(e) && (e = e[0]);
								let t = e?.error;
								t && t.status && t.message ? o(new V(function(e) {
									let t = e.toLowerCase().replace(/_/g, "-");
									return Object.values(B).indexOf(t) >= 0 ? t : B.UNKNOWN;
								}(t.status), t.message)) : o(new V(B.UNKNOWN, "Server responded with status " + s.getStatus()));
							} else o(new V(B.UNAVAILABLE, "Connection failed."));
							break;
						default: L(9055, {
							Ln: e,
							streamId: a,
							$n: s.getLastErrorCode(),
							Un: s.getLastError()
						});
					}
				} finally {
					I(mx, `RPC '${e}' ${a} completed.`);
				}
			});
			let c = JSON.stringify(r);
			I(mx, `RPC '${e}' ${a} sending request:`, r), s.send(t, "POST", c, n, 15);
		});
	}
	kn(t, n, r) {
		let i = lx(), a = [
			this.Tn,
			"/",
			"google.firestore.v1.Firestore",
			"/",
			t,
			"/channel"
		], o = this.createWebChannelTransport(), s = {
			httpSessionIdParam: "gsessionid",
			initMessageHeaders: {},
			messageUrlParams: { database: `projects/${this.databaseId.projectId}/databases/${this.databaseId.database}` },
			sendRawJson: !0,
			supportsCrossDomainXhr: !0,
			internalChannelParams: { forwardChannelRequestTimeoutMs: 6e5 },
			forceLongPolling: this.forceLongPolling,
			detectBufferingProxy: this.autoDetectLongPolling
		}, c = this.longPollingOptions.timeoutSeconds;
		c !== void 0 && (s.longPollingTimeout = Math.round(1e3 * c)), this.useFetchStreams && (s.useFetchStreams = !0), this.Vn(s.initMessageHeaders, n, r), s.encodeInitMessageHeaders = !0;
		let l = a.join("");
		I(mx, `Creating RPC '${t}' stream ${i}: ${l}`, s);
		let u = o.createWebChannel(l, s);
		this.Qn(u);
		let d = !1, f = !1, p = new px({
			mn: (e) => {
				f ? I(mx, `Not sending because RPC '${t}' stream ${i} is closed:`, e) : (d ||= (I(mx, `Opening RPC '${t}' stream ${i} transport.`), u.open(), !0), I(mx, `RPC '${t}' stream ${i} sending:`, e), u.send(e));
			},
			pn: () => u.close()
		});
		return hx(u, rh.EventType.OPEN, () => {
			f || (I(mx, `RPC '${t}' stream ${i} transport opened.`), p.Dn());
		}), hx(u, rh.EventType.CLOSE, () => {
			f || (f = !0, I(mx, `RPC '${t}' stream ${i} transport closed`), p.Fn(), this.qn(u));
		}), hx(u, rh.EventType.ERROR, (e) => {
			f || (f = !0, o0(mx, `RPC '${t}' stream ${i} transport errored. Name:`, e.name, "Message:", e.message), p.Fn(new V(B.UNAVAILABLE, "The operation could not be completed")));
		}), hx(u, rh.EventType.MESSAGE, (e) => {
			if (!f) {
				let n = e.data[0];
				R(!!n, 16349);
				let r = n, a = r?.error || r[0]?.error;
				if (a) {
					I(mx, `RPC '${t}' stream ${i} received error:`, a);
					let e = a.status, n = function(e) {
						let t = ob[e];
						if (t !== void 0) return sb(t);
					}(e), r = a.message;
					e === "NOT_FOUND" && r.includes("database") && r.includes("does not exist") && r.includes(this.databaseId.database) && o0(`Database '${this.databaseId.database}' not found. Please check your project configuration.`), n === void 0 && (n = B.INTERNAL, r = "Unknown error status: " + e + " with message " + a.message), f = !0, p.Fn(new V(n, r)), u.close();
				} else I(mx, `RPC '${t}' stream ${i} received:`, n), p.On(n);
			}
		}), e.Nn(), setTimeout(() => {
			p.Cn();
		}, 0), p;
	}
	terminate() {
		this.Mn.forEach((e) => e.close()), this.Mn = [];
	}
	Qn(e) {
		this.Mn.push(e);
	}
	qn(e) {
		this.Mn = this.Mn.filter((t) => t === e);
	}
	Vn(e, t, n) {
		super.Vn(e, t, n), this.databaseInfo.apiKey && (e["x-goog-api-key"] = this.databaseInfo.apiKey);
	}
	createWebChannelTransport() {
		return lh();
	}
};
function _x(e) {
	return new gx(e);
}
gx.Bn = !1;
var vx = class {
	constructor(e, t, n = 1e3, r = 1.5, i = 6e4) {
		this.Kn = e, this.timerId = t, this.Wn = n, this.Gn = r, this.jn = i, this.zn = 0, this.Hn = null, this.Jn = Date.now(), this.reset();
	}
	reset() {
		this.zn = 0;
	}
	Yn() {
		this.zn = this.jn;
	}
	Zn(e) {
		this.cancel();
		let t = Math.floor(this.zn + this.Xn()), n = Math.max(0, Date.now() - this.Jn), r = Math.max(0, t - n);
		r > 0 && I("ExponentialBackoff", `Backing off for ${r} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`), this.Hn = this.Kn.enqueueAfterDelay(this.timerId, r, () => (this.Jn = Date.now(), e())), this.zn *= this.Gn, this.zn < this.Wn && (this.zn = this.Wn), this.zn > this.jn && (this.zn = this.jn);
	}
	er() {
		this.Hn !== null && (this.Hn.skipDelay(), this.Hn = null);
	}
	cancel() {
		this.Hn !== null && (this.Hn.cancel(), this.Hn = null);
	}
	Xn() {
		return (Math.random() - .5) * this.zn;
	}
}, yx = class {}, bx = class extends yx {
	constructor(e, t, n, r) {
		super(), this.authCredentials = e, this.appCheckCredentials = t, this.connection = n, this.serializer = r, this.Or = !1;
	}
	Mr() {
		if (this.Or) throw new V(B.FAILED_PRECONDITION, "The client has already been terminated.");
	}
	Rn(e, t, n, r) {
		return this.Mr(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([i, a]) => this.connection.Rn(e, t8(t, n), r, i, a)).catch((e) => {
			throw e.name === "FirebaseError" ? (e.code === B.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), e) : new V(B.UNKNOWN, e.toString());
		});
	}
	fn(e, t, n, r, i) {
		return this.Mr(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([a, o]) => this.connection.fn(e, t8(t, n), r, a, o, i)).catch((e) => {
			throw e.name === "FirebaseError" ? (e.code === B.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), e) : new V(B.UNKNOWN, e.toString());
		});
	}
	terminate() {
		this.Or = !0, this.connection.terminate();
	}
};
function xx(e, t, n, r) {
	return new bx(e, t, n, r);
}
var Sx = "ComponentProvider", Cx = /* @__PURE__ */ new Map(), wx = 41943040, Tx = class e {
	static withCacheSize(t) {
		return new e(t, e.DEFAULT_COLLECTION_PERCENTILE, e.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT);
	}
	constructor(e, t, n) {
		this.cacheSizeCollectionThreshold = e, this.percentileToCollect = t, this.maximumSequenceNumbersToCollect = n;
	}
};
Tx.DEFAULT_COLLECTION_PERCENTILE = 10, Tx.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT = 1e3, Tx.DEFAULT = new Tx(wx, Tx.DEFAULT_COLLECTION_PERCENTILE, Tx.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT), Tx.DISABLED = new Tx(-1, 0, 0);
var Ex = class {
	constructor(e, t) {
		this.previousValue = e, t && (t.sequenceNumberHandler = (e) => this.Nr(e), this.Br = (e) => t.writeSequenceNumber(e));
	}
	Nr(e) {
		return this.previousValue = Math.max(e, this.previousValue), this.previousValue;
	}
	next() {
		let e = ++this.previousValue;
		return this.Br && this.Br(e), e;
	}
};
Ex.Lr = -1;
var e5 = class {
	constructor() {
		this.onCommittedListeners = [];
	}
	addOnCommittedListener(e) {
		this.onCommittedListeners.push(e);
	}
	raiseOnCommittedEvent() {
		this.onCommittedListeners.forEach((e) => e());
	}
}, Y = class e {
	constructor(e) {
		this.nextCallback = null, this.catchCallback = null, this.result = void 0, this.error = void 0, this.isDone = !1, this.callbackAttached = !1, e((e) => {
			this.isDone = !0, this.result = e, this.nextCallback && this.nextCallback(e);
		}, (e) => {
			this.isDone = !0, this.error = e, this.catchCallback && this.catchCallback(e);
		});
	}
	catch(e) {
		return this.next(void 0, e);
	}
	next(t, n) {
		return this.callbackAttached && L(59440), this.callbackAttached = !0, this.isDone ? this.error ? this.wrapFailure(n, this.error) : this.wrapSuccess(t, this.result) : new e((e, r) => {
			this.nextCallback = (n) => {
				this.wrapSuccess(t, n).next(e, r);
			}, this.catchCallback = (t) => {
				this.wrapFailure(n, t).next(e, r);
			};
		});
	}
	toPromise() {
		return new Promise((e, t) => {
			this.next(e, t);
		});
	}
	wrapUserFunction(t) {
		try {
			let n = t();
			return n instanceof e ? n : e.resolve(n);
		} catch (t) {
			return e.reject(t);
		}
	}
	wrapSuccess(t, n) {
		return t ? this.wrapUserFunction(() => t(n)) : e.resolve(n);
	}
	wrapFailure(t, n) {
		return t ? this.wrapUserFunction(() => t(n)) : e.reject(n);
	}
	static resolve(t) {
		return new e((e, n) => {
			e(t);
		});
	}
	static reject(t) {
		return new e((e, n) => {
			n(t);
		});
	}
	static waitFor(t) {
		return new e((e, n) => {
			let r = 0, i = 0, a = !1;
			t.forEach((t) => {
				++r, t.next(() => {
					++i, a && i === r && e();
				}, (e) => n(e));
			}), a = !0, i === r && e();
		});
	}
	static or(t) {
		let n = e.resolve(!1);
		for (let r of t) n = n.next((t) => t ? e.resolve(t) : r());
		return n;
	}
	static forEach(e, t) {
		let n = [];
		return e.forEach((e, r) => {
			n.push(t.call(this, e, r));
		}), this.waitFor(n);
	}
	static mapArray(t, n) {
		return new e((e, r) => {
			let i = t.length, a = Array(i), o = 0;
			for (let s = 0; s < i; s++) {
				let c = s;
				n(t[c]).next((t) => {
					a[c] = t, ++o === i && e(a);
				}, (e) => r(e));
			}
		});
	}
	static doWhile(t, n) {
		return new e((e, r) => {
			let i = () => {
				!0 === t() ? n().next(() => {
					i();
				}, r) : e();
			};
			i();
		});
	}
};
function t5(e) {
	let t = e.match(/Android ([\d.]+)/i), n = t ? t[1].split(".").slice(0, 2).join(".") : "-1";
	return Number(n);
}
function n5(e) {
	return e.name === "IndexedDbTransactionError";
}
var r5 = 1048576, i5 = "firestore.googleapis.com", a5 = !0, o5 = class {
	constructor(e) {
		if (e.host === void 0) {
			if (e.ssl !== void 0) throw new V(B.INVALID_ARGUMENT, "Can't provide ssl option if host option is not set");
			this.host = i5, this.ssl = a5;
		} else this.host = e.host, this.ssl = e.ssl ?? a5;
		if (this.isUsingEmulator = e.emulatorOptions !== void 0, this.credentials = e.credentials, this.ignoreUndefinedProperties = !!e.ignoreUndefinedProperties, this.localCache = e.localCache, e._customHeaders && (this._customHeaders = { ...e._customHeaders }), e.cacheSizeBytes === void 0) this.cacheSizeBytes = wx;
		else {
			if (e.cacheSizeBytes !== -1 && e.cacheSizeBytes < r5) throw new V(B.INVALID_ARGUMENT, "cacheSizeBytes must be at least 1048576");
			this.cacheSizeBytes = e.cacheSizeBytes;
		}
		if (av("experimentalForceLongPolling", e.experimentalForceLongPolling, "experimentalAutoDetectLongPolling", e.experimentalAutoDetectLongPolling), this.experimentalForceLongPolling = !!e.experimentalForceLongPolling, this.experimentalAutoDetectLongPolling = this.experimentalForceLongPolling ? !1 : e.experimentalAutoDetectLongPolling === void 0 || !!e.experimentalAutoDetectLongPolling, this.experimentalLongPollingOptions = ix(e.experimentalLongPollingOptions ?? {}), function(e) {
			if (e.timeoutSeconds !== void 0) {
				if (isNaN(e.timeoutSeconds)) throw new V(B.INVALID_ARGUMENT, `invalid long polling timeout: ${e.timeoutSeconds} (must not be NaN)`);
				if (e.timeoutSeconds < 5) throw new V(B.INVALID_ARGUMENT, `invalid long polling timeout: ${e.timeoutSeconds} (minimum allowed value is 5)`);
				if (e.timeoutSeconds > 30) throw new V(B.INVALID_ARGUMENT, `invalid long polling timeout: ${e.timeoutSeconds} (maximum allowed value is 30)`);
			}
		}(this.experimentalLongPollingOptions), this.useFetchStreams = !!e.useFetchStreams, e.grpcFlowControlWindow !== void 0) {
			if (typeof e.grpcFlowControlWindow != "number" || e.grpcFlowControlWindow <= 0 || e.grpcFlowControlWindow > 0x7fffffff || !Number.isInteger(e.grpcFlowControlWindow)) throw new V(B.INVALID_ARGUMENT, "grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");
			this.grpcFlowControlWindow = e.grpcFlowControlWindow;
		}
	}
	isEqual(e) {
		return this.host === e.host && this.ssl === e.ssl && this.credentials === e.credentials && this.cacheSizeBytes === e.cacheSizeBytes && this.experimentalForceLongPolling === e.experimentalForceLongPolling && this.experimentalAutoDetectLongPolling === e.experimentalAutoDetectLongPolling && function(e, t) {
			return e.timeoutSeconds === t.timeoutSeconds;
		}(this.experimentalLongPollingOptions, e.experimentalLongPollingOptions) && this.ignoreUndefinedProperties === e.ignoreUndefinedProperties && this.useFetchStreams === e.useFetchStreams && this.grpcFlowControlWindow === e.grpcFlowControlWindow && function(e, t) {
			if (e === t) return !0;
			if (!e || !t) return !1;
			let n = Object.keys(e), r = Object.keys(t);
			if (n.length !== r.length) return !1;
			for (let r of n) if (e[r] !== t[r]) return !1;
			return !0;
		}(this._customHeaders, e._customHeaders);
	}
}, s5 = class {
	constructor(e, t, n, r) {
		this._authCredentials = e, this._appCheckCredentials = t, this._databaseId = n, this._app = r, this.type = "firestore-lite", this._persistenceKey = "(lite)", this._settings = new o5({}), this._settingsFrozen = !1, this._emulatorOptions = {}, this._terminateTask = "notTerminated";
	}
	get app() {
		if (!this._app) throw new V(B.FAILED_PRECONDITION, "Firestore was not initialized using the Firebase SDK. 'app' is not available");
		return this._app;
	}
	get _initialized() {
		return this._settingsFrozen;
	}
	get _terminated() {
		return this._terminateTask !== "notTerminated";
	}
	_setSettings(e) {
		if (this._settingsFrozen) throw new V(B.FAILED_PRECONDITION, "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");
		this._settings = new o5(e), this._emulatorOptions = e.emulatorOptions || {}, e.credentials !== void 0 && (this._authCredentials = function(e) {
			if (!e) return new w8();
			switch (e.type) {
				case "firstParty": return new tx(e.sessionIndex || "0", e.iamToken || null, e.authTokenFactory || null);
				case "provider": return e.client;
				default: throw new V(B.INVALID_ARGUMENT, "makeAuthCredentialsProvider failed due to invalid credential type");
			}
		}(e.credentials));
	}
	_getSettings() {
		return this._settings;
	}
	_getEmulatorOptions() {
		return this._emulatorOptions;
	}
	_freezeSettings() {
		return this._settingsFrozen = !0, this._settings;
	}
	_delete() {
		return this._terminateTask === "notTerminated" && (this._terminateTask = this._terminate()), this._terminateTask;
	}
	async _restart() {
		this._terminateTask === "notTerminated" ? await this._terminate() : this._terminateTask = "notTerminated";
	}
	toJSON() {
		return {
			app: this._app,
			databaseId: this._databaseId,
			settings: this._settings
		};
	}
	_terminate() {
		return function(e) {
			let t = Cx.get(e);
			t && (I(Sx, "Removing Datastore"), Cx.delete(e), t.terminate());
		}(this), Promise.resolve();
	}
};
function c5(e, t, n, r = {}) {
	e = cv(e, s5);
	let i = tt(t), a = e._getSettings(), o = {
		...a,
		emulatorOptions: e._getEmulatorOptions()
	}, s = `${t}:${n}`;
	i && nt(`https://${s}`), a.host !== i5 && a.host !== s && o0("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");
	let c = {
		...a,
		host: s,
		ssl: i,
		emulatorOptions: r
	};
	if (!ve(c, o) && (e._setSettings(c), r.mockUserToken)) {
		let t, n;
		if (typeof r.mockUserToken == "string") t = r.mockUserToken, n = x8.MOCK_USER;
		else {
			t = oe(r.mockUserToken, e._app?.options.projectId);
			let i = r.mockUserToken.sub || r.mockUserToken.user_id;
			if (!i) throw new V(B.INVALID_ARGUMENT, "mockUserToken must contain 'sub' or 'user_id' field!");
			n = new x8(i);
		}
		e._authCredentials = new T8(new C8(t, n));
	}
}
var l5 = class e {
	constructor(e, t, n) {
		this.converter = t, this._query = n, this.type = "query", this.firestore = e;
	}
	withConverter(t) {
		return new e(this.firestore, t, this._query);
	}
}, u5 = class e {
	constructor(e, t, n) {
		this.converter = t, this._key = n, this.type = "document", this.firestore = e;
	}
	get _path() {
		return this._key.path;
	}
	get id() {
		return this._key.path.lastSegment();
	}
	get path() {
		return this._key.path.canonicalString();
	}
	get parent() {
		return new d5(this.firestore, this.converter, this._key.path.popLast());
	}
	withConverter(t) {
		return new e(this.firestore, t, this._key);
	}
	toJSON() {
		return {
			type: e._jsonSchemaVersion,
			referencePath: this._key.toString()
		};
	}
	static fromJSON(t, n, r) {
		if (lv(n, e._jsonSchema)) return new e(t, r || null, new H(w0.fromString(n.referencePath)));
	}
};
u5._jsonSchemaVersion = "firestore/documentReference/1.0", u5._jsonSchema = {
	type: U("string", u5._jsonSchemaVersion),
	referencePath: U("string")
};
var d5 = class e extends l5 {
	constructor(e, t, n) {
		super(e, t, x6(n)), this._path = n, this.type = "collection";
	}
	get id() {
		return this._query.path.lastSegment();
	}
	get path() {
		return this._query.path.canonicalString();
	}
	get parent() {
		let e = this._path.popLast();
		return e.isEmpty() ? null : new u5(this.firestore, null, new H(e));
	}
	withConverter(t) {
		return new e(this.firestore, t, this._path);
	}
}, f5 = class {
	constructor(e, t) {
		this.pattern = e, this.options = t;
	}
	isEqual(e) {
		return this.pattern === e.pattern && this.options === e.options;
	}
}, p5 = class e {
	constructor(e) {
		this._values = (e || []).map((e) => e);
	}
	toArray() {
		return this._values.map((e) => e);
	}
	isEqual(e) {
		return function(e, t) {
			if (e.length !== t.length) return !1;
			for (let n = 0; n < e.length; ++n) if (e[n] !== t[n]) return !1;
			return !0;
		}(this._values, e._values);
	}
	toJSON() {
		return {
			type: e._jsonSchemaVersion,
			vectorValues: this._values
		};
	}
	static fromJSON(t) {
		if (lv(t, e._jsonSchema)) {
			if (Array.isArray(t.vectorValues) && t.vectorValues.every((e) => typeof e == "number")) return new e(t.vectorValues);
			throw new V(B.INVALID_ARGUMENT, "Expected 'vectorValues' field to be a number array");
		}
	}
};
p5._jsonSchemaVersion = "firestore/vectorValue/1.0", p5._jsonSchema = {
	type: U("string", p5._jsonSchemaVersion),
	vectorValues: U("object")
};
function m5(e) {
	switch (e) {
		case 0:
		case 2:
		case 1: return !0;
		case 3:
		case 4: return !1;
		default: throw L(40011, { dataSource: e });
	}
}
function h5(e, t, n) {
	if (v5(e = et(e))) return y5("Unsupported field value:", t, e), g5(e, t);
	if (e instanceof g8) return function(e, t) {
		if (!m5(t.dataSource)) throw t.createError(`${e._methodName}() can only be used with update() and set()`);
		if (!t.path) throw t.createError(`${e._methodName}() is not currently supported inside arrays`);
		let n = e._toFieldTransform(t);
		n && t.fieldTransforms.push(n);
	}(e, t), null;
	if (e === void 0 && t.ignoreUndefinedProperties) return null;
	if (t.path && t.fieldMask.push(t.path), e instanceof Array) {
		if (t.settings.arrayElement && t.dataSource !== 4) throw t.createError("Nested arrays are not supported");
		return function(e, t) {
			let n = [], r = 0;
			for (let i of e) {
				let e = h5(i, t.childContextForArray(r));
				e ??= { nullValue: "NULL_VALUE" }, n.push(e), r++;
			}
			return { arrayValue: { values: n } };
		}(e, t);
	}
	return function(e, t, n) {
		var r, i;
		if ((e = et(e)) === null) return { nullValue: "NULL_VALUE" };
		if (typeof e == "number") return f4(t.serializer, e);
		if (typeof e == "boolean") return { booleanValue: e };
		if (typeof e == "string") return { stringValue: e };
		if (e instanceof Date) {
			let n = fv.fromDate(e);
			return { timestampValue: Sb(t.serializer, n) };
		}
		if (e instanceof fv) {
			let n = new fv(e.seconds, 1e3 * Math.floor(e.nanoseconds / 1e3));
			return { timestampValue: Sb(t.serializer, n) };
		}
		if (_5(e)) {
			let n = fv.fromInstant(e), r = new fv(n.seconds, 1e3 * Math.floor(n.nanoseconds / 1e3));
			return { timestampValue: Sb(t.serializer, r) };
		}
		if (e instanceof _8) return { geoPointValue: {
			latitude: e.latitude,
			longitude: e.longitude
		} };
		if (e instanceof p8) return e.subtype === 0 ? { bytesValue: wb(t.serializer, e._byteString) } : function(e, t) {
			let n = t.toUint8Array(), r = new Uint8Array(n.length + 1);
			return r[0] = t.subtype, r.set(n, 1), { mapValue: { fields: { [wy]: { bytesValue: wb(e, mv.fromUint8Array(r)) } } } };
		}(t.serializer, e);
		if (e instanceof u5) {
			let n = t.databaseId, r = e.firestore._databaseId;
			if (!r.isEqual(n)) throw t.createError(`Document reference is for database ${r.projectId}/${r.database} but should be for database ${n.projectId}/${n.database}`);
			return { referenceValue: e8(e.firestore._databaseId || t.databaseId, e._key.path) };
		}
		if (e instanceof p5) return function(e, t) {
			let n = e instanceof p5 ? e.toArray() : e;
			return { mapValue: { fields: {
				[uy]: { stringValue: dy },
				[fy]: { arrayValue: { values: n.map((e) => {
					if (typeof e != "number") throw t.createError("VectorValues must only contain numeric values.");
					return u4(t.serializer, e);
				}) } }
			} } };
		}(e, t);
		if (e instanceof f5) return r = e, { mapValue: { fields: { [hy]: { mapValue: { fields: {
			[gy]: { stringValue: r.pattern },
			[_y]: { stringValue: r.options }
		} } } } } };
		if (e instanceof d8) return function(e) {
			return { mapValue: { fields: { [vy]: { stringValue: e.value } } } };
		}(e);
		if (e instanceof v8) return function(e) {
			return { mapValue: { fields: { [yy]: d4(e.value) } } };
		}(e);
		if (e instanceof m8) return function(e) {
			return { mapValue: { fields: { [by]: { stringValue: e.stringValue } } } };
		}(e);
		if (e instanceof f8) return i = e, { mapValue: { fields: { [xy]: { mapValue: { fields: {
			[Sy]: d4(i.seconds),
			[Cy]: d4(i.increment)
		} } } } } };
		if (e instanceof b8) return { mapValue: { fields: { [py]: { nullValue: "NULL_VALUE" } } } };
		if (e instanceof y8) return { mapValue: { fields: { [my]: { nullValue: "NULL_VALUE" } } } };
		if (s8(e)) return e._toProto(t.serializer);
		throw t.createError(`Unsupported field value: ${sv(e)}`);
	}(e, t);
}
function g5(e, t) {
	let n = {};
	return iv(e) ? t.path && t.path.length > 0 && t.fieldMask.push(t.path) : nv(e, (e, r) => {
		let i = h5(r, t.childContextForField(e));
		i != null && (n[e] = i);
	}), { mapValue: { fields: n } };
}
function _5(e) {
	if (typeof e != "object" || !e) return !1;
	if (typeof Temporal < "u" && typeof Temporal.Instant == "function" && e instanceof Temporal.Instant) return !0;
	let t = e;
	return t[Symbol.toStringTag] === "Temporal.Instant" && typeof t.i == "bigint";
}
function v5(e) {
	return !(typeof e != "object" || !e || e instanceof Array || e instanceof Date || e instanceof fv || e instanceof _8 || e instanceof p8 || e instanceof u5 || e instanceof g8 || e instanceof p5 || e instanceof b8 || e instanceof y8 || e instanceof v8 || e instanceof m8 || e instanceof f5 || e instanceof d8 || e instanceof f8 || _5(e) || s8(e));
}
function y5(e, t, n) {
	if (!v5(n) || !ov(n)) {
		let r = sv(n);
		throw r === "an object" ? t.createError(e + " a custom object") : t.createError(e + " " + r);
	}
}
function b5(e, t, n) {
	if ((t = et(t)) instanceof h8) return t._internalPath;
	if (typeof t == "string") return S5(e, t);
	throw C5("Field path arguments must be of type string or ", e, !1, void 0, n);
}
var x5 = /* @__PURE__ */ RegExp("[~\\*/\\[\\]]");
function S5(e, t, n) {
	if (t.search(x5) >= 0) throw C5(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`, e, !1, void 0, n);
	try {
		return new h8(...t.split("."))._internalPath;
	} catch {
		throw C5(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`, e, !1, void 0, n);
	}
}
function C5(e, t, n, r, i) {
	let a = r && !r.isEmpty(), o = i !== void 0, s = `Function ${t}() called with invalid data`;
	n && (s += " (via `toFirestore()`)"), s += ". ";
	let c = "";
	return (a || o) && (c += " (found", a && (c += ` in field ${r}`), o && (c += ` in document ${i}`), c += ")"), new V(B.INVALID_ARGUMENT, s + e + c);
}
var w5 = class e {
	constructor(e) {
		this.optionDefinitions = e;
	}
	_getKnownOptions(t, n) {
		let r = l4.empty();
		for (let i in this.optionDefinitions) if (this.optionDefinitions.hasOwnProperty(i)) {
			let a = this.optionDefinitions[i];
			if (i in t) {
				let o = t[i], s;
				a.nestedOptions && ov(o) ? s = { mapValue: { fields: new e(a.nestedOptions).getOptionsProto(n, o) } } : o && (s = h5(o, n) ?? void 0), s && r.set(E0.fromServerFormat(a.serverName), s);
			}
		}
		return r;
	}
	getOptionsProto(e, t, n) {
		let r = this._getKnownOptions(t, e);
		if (n) {
			let t = new Map(rv(n, (t, n) => [E0.fromServerFormat(n), t === void 0 ? null : h5(t, e)]));
			r.setAll(t);
		}
		return r.value.mapValue.fields ?? {};
	}
};
function T5(e) {
	var t, n, r, i, a, o;
	return typeof e == "object" && !!e && !!("nullValue" in e && (e.nullValue === null || e.nullValue === "NULL_VALUE") || "booleanValue" in e && (e.booleanValue === null || typeof e.booleanValue == "boolean") || "integerValue" in e && (e.integerValue === null || typeof e.integerValue == "number" || typeof e.integerValue == "string") || "doubleValue" in e && (e.doubleValue === null || typeof e.doubleValue == "number") || "timestampValue" in e && (e.timestampValue === null || typeof (t = e.timestampValue) == "object" && t && "seconds" in t && (t.seconds === null || typeof t.seconds == "number" || typeof t.seconds == "string") && "nanos" in t && (t.nanos === null || typeof t.nanos == "number")) || "stringValue" in e && (e.stringValue === null || typeof e.stringValue == "string") || "bytesValue" in e && (e.bytesValue === null || e.bytesValue instanceof Uint8Array) || "referenceValue" in e && (e.referenceValue === null || typeof e.referenceValue == "string") || "geoPointValue" in e && (e.geoPointValue === null || typeof (n = e.geoPointValue) == "object" && n && "latitude" in n && (n.latitude === null || typeof n.latitude == "number") && "longitude" in n && (n.longitude === null || typeof n.longitude == "number")) || "arrayValue" in e && (e.arrayValue === null || typeof (r = e.arrayValue) == "object" && r && "values" in r && (r.values === null || Array.isArray(r.values))) || "mapValue" in e && (e.mapValue === null || typeof (i = e.mapValue) == "object" && i && "fields" in i && (i.fields === null || ov(i.fields))) || "fieldReferenceValue" in e && (e.fieldReferenceValue === null || typeof e.fieldReferenceValue == "string") || "functionValue" in e && (e.functionValue === null || typeof (a = e.functionValue) == "object" && a && !(!("name" in a) || a.name !== null && typeof a.name != "string" || !("args" in a) || a.args !== null && !Array.isArray(a.args))) || "pipelineValue" in e && (e.pipelineValue === null || typeof (o = e.pipelineValue) == "object" && o && "stages" in o && (o.stages === null || Array.isArray(o.stages))));
}
function X(e) {
	return e instanceof t7 ? e : ov(e) ? m7(e) : e instanceof Array ? function(e) {
		return function(e, t) {
			return new Z("array", e.map((e) => X(e)), t);
		}(e, "array");
	}(e) : l7(e, void 0);
}
function E5(e) {
	if (e instanceof t7) return e;
	if (e instanceof p5) return c7(e);
	if (Array.isArray(e)) return c7(function(e) {
		return new p5(e);
	}(e));
	throw Error("Unsupported value: " + typeof e);
}
function e7(e) {
	return ly(e) ? function(e) {
		return function(e, t) {
			return new o7(typeof e == "string" ? S0 === e ? new h8(S0)._internalPath : b5("field", e) : e._internalPath, t);
		}(e, "field");
	}(e) : X(e);
}
var t7 = class {
	constructor() {
		this._protoValueType = "ProtoValue";
	}
	add(e) {
		return new Z("add", [this, X(e)], "add");
	}
	asBoolean() {
		if (this instanceof u7) return this;
		if (this instanceof s7) return new f7(this);
		if (this instanceof o7) return new p7(this);
		if (this instanceof Z) return new d7(this);
		throw new V("invalid-argument", `Conversion of type ${typeof this} to BooleanExpression not supported.`);
	}
	subtract(e) {
		return new Z("subtract", [this, X(e)], "subtract");
	}
	multiply(e) {
		return new Z("multiply", [this, X(e)], "multiply");
	}
	divide(e) {
		return new Z("divide", [this, X(e)], "divide");
	}
	mod(e) {
		return new Z("mod", [this, X(e)], "mod");
	}
	equal(e) {
		return new Z("equal", [this, X(e)], "equal").asBoolean();
	}
	notEqual(e) {
		return new Z("not_equal", [this, X(e)], "notEqual").asBoolean();
	}
	lessThan(e) {
		return new Z("less_than", [this, X(e)], "lessThan").asBoolean();
	}
	lessThanOrEqual(e) {
		return new Z("less_than_or_equal", [this, X(e)], "lessThanOrEqual").asBoolean();
	}
	greaterThan(e) {
		return new Z("greater_than", [this, X(e)], "greaterThan").asBoolean();
	}
	greaterThanOrEqual(e) {
		return new Z("greater_than_or_equal", [this, X(e)], "greaterThanOrEqual").asBoolean();
	}
	arrayConcat(e, ...t) {
		let n = [e, ...t].map((e) => X(e));
		return new Z("array_concat", [this, ...n], "arrayConcat");
	}
	arrayContains(e) {
		return new Z("array_contains", [this, X(e)], "arrayContains").asBoolean();
	}
	arrayContainsAll(e) {
		let t = Array.isArray(e) ? new a7(e.map(X), "arrayContainsAll") : e;
		return new Z("array_contains_all", [this, t], "arrayContainsAll").asBoolean();
	}
	arrayContainsAny(e) {
		let t = Array.isArray(e) ? new a7(e.map(X), "arrayContainsAny") : e;
		return new Z("array_contains_any", [this, t], "arrayContainsAny").asBoolean();
	}
	arrayReverse() {
		return new Z("array_reverse", [this]);
	}
	arrayLength() {
		return new Z("array_length", [this], "arrayLength");
	}
	equalAny(e) {
		let t = Array.isArray(e) ? new a7(e.map(X), "equalAny") : e;
		return new Z("equal_any", [this, t], "equalAny").asBoolean();
	}
	notEqualAny(e) {
		let t = Array.isArray(e) ? new a7(e.map(X), "notEqualAny") : e;
		return new Z("not_equal_any", [this, t], "notEqualAny").asBoolean();
	}
	exists() {
		return new Z("exists", [this], "exists").asBoolean();
	}
	charLength() {
		return new Z("char_length", [this], "charLength");
	}
	like(e) {
		return new Z("like", [this, X(e)], "like").asBoolean();
	}
	regexContains(e) {
		return new Z("regex_contains", [this, X(e)], "regexContains").asBoolean();
	}
	regexFind(e) {
		return new Z("regex_find", [this, X(e)], "regexFind");
	}
	regexFindAll(e) {
		return new Z("regex_find_all", [this, X(e)], "regexFindAll");
	}
	regexMatch(e) {
		return new Z("regex_match", [this, X(e)], "regexMatch").asBoolean();
	}
	stringContains(e) {
		return new Z("string_contains", [this, X(e)], "stringContains").asBoolean();
	}
	startsWith(e) {
		return new Z("starts_with", [this, X(e)], "startsWith").asBoolean();
	}
	endsWith(e) {
		return new Z("ends_with", [this, X(e)], "endsWith").asBoolean();
	}
	toLower() {
		return new Z("to_lower", [this], "toLower");
	}
	toUpper() {
		return new Z("to_upper", [this], "toUpper");
	}
	trim(e) {
		let t = [this];
		return e && t.push(X(e)), new Z("trim", t, "trim");
	}
	ltrim(e) {
		let t = [this];
		return e && t.push(X(e)), new Z("ltrim", t, "ltrim");
	}
	rtrim(e) {
		let t = [this];
		return e && t.push(X(e)), new Z("rtrim", t, "rtrim");
	}
	type() {
		return new Z("type", [this]);
	}
	isType(e) {
		return new Z("is_type", [this, c7(e)], "isType").asBoolean();
	}
	stringConcat(e, ...t) {
		let n = [e, ...t].map(X);
		return new Z("string_concat", [this, ...n], "stringConcat");
	}
	stringIndexOf(e) {
		return new Z("string_index_of", [this, X(e)], "stringIndexOf");
	}
	stringRepeat(e) {
		return new Z("string_repeat", [this, X(e)], "stringRepeat");
	}
	stringReplaceAll(e, t) {
		return new Z("string_replace_all", [
			this,
			X(e),
			X(t)
		], "stringReplaceAll");
	}
	stringReplaceOne(e, t) {
		return new Z("string_replace_one", [
			this,
			X(e),
			X(t)
		], "stringReplaceOne");
	}
	concat(e, ...t) {
		let n = [e, ...t].map(X);
		return new Z("concat", [this, ...n], "concat");
	}
	reverse() {
		return new Z("reverse", [this], "reverse");
	}
	arrayFilter(e, t) {
		return new Z("array_filter", [
			this,
			X(e),
			t
		], "arrayFilter");
	}
	arrayTransform(e, t) {
		return new Z("array_transform", [
			this,
			X(e),
			t
		], "arrayTransform");
	}
	arrayTransformWithIndex(e, t, n) {
		return new Z("array_transform", [
			this,
			X(e),
			X(t),
			n
		], "arrayTransformWithIndex");
	}
	arraySlice(e, t) {
		let n = [this, X(e)];
		return t !== void 0 && n.push(X(t)), new Z("array_slice", n, "arraySlice");
	}
	arrayFirst() {
		return new Z("array_first", [this], "arrayFirst");
	}
	arrayFirstN(e) {
		return new Z("array_first_n", [this, X(e)], "arrayFirstN");
	}
	arrayLast() {
		return new Z("array_last", [this], "arrayLast");
	}
	arrayLastN(e) {
		return new Z("array_last_n", [this, X(e)], "arrayLastN");
	}
	arrayMaximum() {
		return new Z("maximum", [this], "arrayMaximum");
	}
	arrayMaximumN(e) {
		return new Z("maximum_n", [this, X(e)], "arrayMaximumN");
	}
	arrayMinimum() {
		return new Z("minimum", [this], "arrayMinimum");
	}
	arrayMinimumN(e) {
		return new Z("minimum_n", [this, X(e)], "arrayMinimumN");
	}
	arrayIndexOf(e) {
		return new Z("array_index_of", [
			this,
			X(e),
			X("first")
		], "arrayIndexOf");
	}
	arrayLastIndexOf(e) {
		return new Z("array_index_of", [
			this,
			X(e),
			X("last")
		], "arrayLastIndexOf");
	}
	arrayIndexOfAll(e) {
		return new Z("array_index_of_all", [this, X(e)], "arrayIndexOfAll");
	}
	byteLength() {
		return new Z("byte_length", [this], "byteLength");
	}
	ceil() {
		return new Z("ceil", [this]);
	}
	floor() {
		return new Z("floor", [this]);
	}
	abs() {
		return new Z("abs", [this]);
	}
	exp() {
		return new Z("exp", [this]);
	}
	mapGet(e) {
		return new Z("map_get", [this, c7(e)], "mapGet");
	}
	mapSet(e, t, ...n) {
		return new Z("map_set", [
			this,
			X(e),
			X(t),
			...n.map(X)
		], "mapSet");
	}
	mapKeys() {
		return new Z("map_keys", [this], "mapKeys");
	}
	mapValues() {
		return new Z("map_values", [this], "mapValues");
	}
	mapEntries() {
		return new Z("map_entries", [this], "mapEntries");
	}
	getField(e) {
		return new Z("get_field", [this, X(e)], "get_field");
	}
	count() {
		return n7._create("count", [this], "count");
	}
	sum() {
		return n7._create("sum", [this], "sum");
	}
	average() {
		return n7._create("average", [this], "average");
	}
	minimum() {
		return n7._create("minimum", [this], "minimum");
	}
	maximum() {
		return n7._create("maximum", [this], "maximum");
	}
	first() {
		return n7._create("first", [this], "first");
	}
	last() {
		return n7._create("last", [this], "last");
	}
	arrayAgg() {
		return n7._create("array_agg", [this], "arrayAgg");
	}
	arrayAggDistinct() {
		return n7._create("array_agg_distinct", [this], "arrayAggDistinct");
	}
	countDistinct() {
		return n7._create("count_distinct", [this], "countDistinct");
	}
	logicalMaximum(e, ...t) {
		let n = [e, ...t];
		return new Z("maximum", [this, ...n.map(X)], "logicalMaximum");
	}
	logicalMinimum(e, ...t) {
		let n = [e, ...t];
		return new Z("minimum", [this, ...n.map(X)], "minimum");
	}
	vectorLength() {
		return new Z("vector_length", [this], "vectorLength");
	}
	cosineDistance(e) {
		return new Z("cosine_distance", [this, E5(e)], "cosineDistance");
	}
	dotProduct(e) {
		return new Z("dot_product", [this, E5(e)], "dotProduct");
	}
	euclideanDistance(e) {
		return new Z("euclidean_distance", [this, E5(e)], "euclideanDistance");
	}
	unixMicrosToTimestamp() {
		return new Z("unix_micros_to_timestamp", [this], "unixMicrosToTimestamp");
	}
	timestampToUnixMicros() {
		return new Z("timestamp_to_unix_micros", [this], "timestampToUnixMicros");
	}
	unixMillisToTimestamp() {
		return new Z("unix_millis_to_timestamp", [this], "unixMillisToTimestamp");
	}
	timestampToUnixMillis() {
		return new Z("timestamp_to_unix_millis", [this], "timestampToUnixMillis");
	}
	unixSecondsToTimestamp() {
		return new Z("unix_seconds_to_timestamp", [this], "unixSecondsToTimestamp");
	}
	timestampToUnixSeconds() {
		return new Z("timestamp_to_unix_seconds", [this], "timestampToUnixSeconds");
	}
	timestampAdd(e, t) {
		return new Z("timestamp_add", [
			this,
			X(e),
			X(t)
		], "timestampAdd");
	}
	timestampSubtract(e, t) {
		return new Z("timestamp_subtract", [
			this,
			X(e),
			X(t)
		], "timestampSubtract");
	}
	timestampDiff(e, t) {
		return new Z("timestamp_diff", [
			this,
			e7(e),
			X(t)
		], "timestampDiff");
	}
	timestampExtract(e, t) {
		let n = [this, X(e)];
		return t && n.push(X(t)), new Z("timestamp_extract", n, "timestampExtract");
	}
	documentId() {
		return new Z("document_id", [this], "documentId");
	}
	parent() {
		return new Z("parent", [this], "parent");
	}
	substring(e, t) {
		let n = X(e);
		return new Z("substring", t === void 0 ? [this, n] : [
			this,
			n,
			X(t)
		], "substring");
	}
	arrayGet(e) {
		return new Z("array_get", [this, X(e)], "arrayGet");
	}
	isError() {
		return new Z("is_error", [this], "isError").asBoolean();
	}
	ifError(e) {
		let t = new Z("if_error", [this, X(e)], "ifError");
		return e instanceof u7 ? t.asBoolean() : t;
	}
	isAbsent() {
		return new Z("is_absent", [this], "isAbsent").asBoolean();
	}
	mapRemove(e) {
		return new Z("map_remove", [this, X(e)], "mapRemove");
	}
	mapMerge(e, ...t) {
		let n = X(e), r = t.map(X);
		return new Z("map_merge", [
			this,
			n,
			...r
		], "mapMerge");
	}
	pow(e) {
		return new Z("pow", [this, X(e)]);
	}
	trunc(e) {
		return e === void 0 ? new Z("trunc", [this]) : new Z("trunc", [this, X(e)], "trunc");
	}
	round(e) {
		return e === void 0 ? new Z("round", [this]) : new Z("round", [this, X(e)], "round");
	}
	collectionId() {
		return new Z("collection_id", [this]);
	}
	length() {
		return new Z("length", [this]);
	}
	ln() {
		return new Z("ln", [this]);
	}
	sqrt() {
		return new Z("sqrt", [this]);
	}
	stringReverse() {
		return new Z("string_reverse", [this]);
	}
	ifAbsent(e) {
		return new Z("if_absent", [this, X(e)], "ifAbsent");
	}
	ifNull(e) {
		return new Z("if_null", [this, X(e)], "ifNull");
	}
	coalesce(e, ...t) {
		return new Z("coalesce", [
			this,
			X(e),
			...t.map(X)
		], "coalesce");
	}
	join(e) {
		return new Z("join", [this, X(e)], "join");
	}
	log10() {
		return new Z("log10", [this]);
	}
	arraySum() {
		return new Z("sum", [this]);
	}
	split(e) {
		return new Z("split", [this, X(e)]);
	}
	timestampTruncate(e, t) {
		let n = [this, X(e)];
		return t && n.push(X(t)), new Z("timestamp_trunc", n);
	}
	ascending() {
		return h7(this);
	}
	descending() {
		return g7(this);
	}
	as(e) {
		return new i7(this, e, "as");
	}
}, n7 = class e {
	constructor(e, t) {
		this.name = e, this.params = t, this.exprType = "AggregateFunction", this._protoValueType = "ProtoValue";
	}
	static _create(t, n, r) {
		let i = new e(t, n);
		return i._methodName = r, i;
	}
	as(e) {
		return new r7(this, e, "as");
	}
	over(e) {
		return new b7(this.name, this.params, new y7(e), "over");
	}
	_toProto(e) {
		return { functionValue: {
			name: this.name,
			args: this.params.map((t) => t._toProto(e))
		} };
	}
	_readUserData(e) {
		e = this._methodName ? e.contextWith({ methodName: this._methodName }) : e, this.params.forEach((t) => t._readUserData(e));
	}
}, r7 = class {
	constructor(e, t, n) {
		this.aggregate = e, this.alias = t, this._methodName = n;
	}
	_readUserData(e) {
		this.aggregate._readUserData(e);
	}
}, i7 = class {
	constructor(e, t, n) {
		this.expr = e, this.alias = t, this._methodName = n, this.exprType = "AliasedExpression", this.selectable = !0;
	}
	_readUserData(e) {
		this.expr._readUserData(e);
	}
}, a7 = class extends t7 {
	constructor(e, t) {
		super(), this.fi = e, this._methodName = t, this.expressionType = "ListOfExpressions";
	}
	_toProto(e) {
		return { arrayValue: { values: this.fi.map((t) => t._toProto(e)) } };
	}
	_readUserData(e) {
		this.fi.forEach((t) => t._readUserData(e));
	}
}, o7 = class extends t7 {
	constructor(e, t) {
		super(), this.fieldPath = e, this._methodName = t, this.expressionType = "Field", this.selectable = !0;
	}
	get _fieldPath() {
		return this.fieldPath;
	}
	get fieldName() {
		return this.fieldPath.canonicalString();
	}
	get alias() {
		return this.fieldName;
	}
	get expr() {
		return this;
	}
	geoDistance(e) {
		return new Z("geo_distance", [this, X(e)], "geoDistance");
	}
	_toProto(e) {
		return { fieldReferenceValue: this.fieldPath.canonicalString() };
	}
	_readUserData(e) {}
}, s7 = class e extends t7 {
	constructor(e, t) {
		super(), this.value = e, this._methodName = t, this.expressionType = "Constant";
	}
	static _fromProto(t) {
		let n = new e(t, void 0);
		return n._protoValue = t, n;
	}
	_toProto(e) {
		return R(this._protoValue !== void 0, 237), this._protoValue;
	}
	_getValue() {
		return this._protoValue;
	}
	_readUserData(e) {
		e = this._methodName ? e.contextWith({ methodName: this._methodName }) : e, T5(this._protoValue) || (this._protoValue = h5(this.value, e));
	}
};
function c7(e, t) {
	return l7(e, "constant");
}
function l7(e, t) {
	let n = new s7(e, t);
	return typeof e == "boolean" ? new f7(n) : n;
}
var Z = class extends t7 {
	constructor(e, t, n, r) {
		super(), this.name = e, this.params = t, this.expressionType = "Function", this._optionsProto = void 0, n !== void 0 && (this._methodName = n), r !== void 0 && (this._options = r);
	}
	get _optionsUtil() {
		return new w5({});
	}
	_toProto(e) {
		let t = { functionValue: {
			name: this.name,
			args: this.params.map((t) => t._toProto(e))
		} };
		return this._optionsProto && (t.functionValue.options = this._optionsProto), t;
	}
	_readUserData(e) {
		e = this._methodName ? e.contextWith({ methodName: this._methodName }) : e, this.params.forEach((t) => t._readUserData(e)), this._options && (this._optionsProto = this._optionsUtil.getOptionsProto(e, this._options));
	}
}, u7 = class e extends t7 {
	get _methodName() {
		return this._expr._methodName;
	}
	countIf() {
		return n7._create("count_if", [this], "countIf");
	}
	not() {
		return new Z("not", [this], "not").asBoolean();
	}
	conditional(e, t) {
		return new Z("conditional", [
			this,
			e,
			t
		], "conditional");
	}
	ifError(t) {
		let n = X(t), r = new Z("if_error", [this, n], "ifError");
		return n instanceof e ? r.asBoolean() : r;
	}
	_toProto(e) {
		return this._expr._toProto(e);
	}
	_readUserData(e) {
		this._expr._readUserData(e);
	}
}, d7 = class extends u7 {
	constructor(e) {
		super(), this._expr = e, this.expressionType = "Function";
	}
}, f7 = class extends u7 {
	constructor(e) {
		super(), this._expr = e, this.expressionType = "Constant";
	}
	_getValue() {
		return this._expr._getValue();
	}
}, p7 = class extends u7 {
	constructor(e) {
		super(), this._expr = e, this.expressionType = "Field";
	}
};
function m7(e, t) {
	let n = [];
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t)) {
		let r = e[t];
		n.push(c7(t)), n.push(X(r));
	}
	return new Z("map", n, "map");
}
function h7(e) {
	return new _7(e7(e), "ascending", "ascending");
}
function g7(e) {
	return new _7(e7(e), "descending", "descending");
}
var _7 = class {
	constructor(e, t, n) {
		this.expr = e, this.direction = t, this._methodName = n, this._protoValueType = "ProtoValue";
	}
	_toProto(e) {
		return { mapValue: { fields: {
			direction: l8(this.direction),
			expression: this.expr._toProto(e)
		} } };
	}
	_readUserData(e) {
		this.expr._readUserData(e);
	}
};
function v7(e) {
	return e instanceof t7;
}
var y7 = class {
	constructor(e) {
		this._protoValueType = "ProtoValue";
		let t = e.sort;
		this.partition = (e.partition ?? []).map(e7), this.sort = t === void 0 ? [] : Array.isArray(t) ? t : [t], this.documents = e.documents, this.range = e.range;
	}
	_toProto(e) {
		let t = {};
		return this.partition.length > 0 && (t.partition = { arrayValue: { values: this.partition.map((t) => t._toProto(e)) } }), this.sort.length > 0 && (t.sort = { arrayValue: { values: this.sort.map((t) => t._toProto(e)) } }), this.documents !== void 0 && (t.documents = this.frameToProto(e, this.documents)), this.range !== void 0 && (t.range = this.frameToProto(e, this.range)), { mapValue: { fields: t } };
	}
	_readUserData(e) {
		this.partition.forEach((t) => t._readUserData(e)), this.sort.forEach((t) => t._readUserData(e));
		for (let t of [this.documents, this.range]) t !== void 0 && (v7(t.preceding) && t.preceding._readUserData(e), v7(t.following) && t.following._readUserData(e));
	}
	frameToProto(e, t) {
		let n = {};
		t.preceding !== void 0 && (n.preceding = this.frameBoundToProto(e, t.preceding, "preceding")), t.following !== void 0 && (n.following = this.frameBoundToProto(e, t.following, "following"));
		let r = t.unit;
		return r !== void 0 && (n.unit = l8(r)), { mapValue: { fields: n } };
	}
	frameBoundToProto(e, t, n) {
		if (typeof t == "number") return f4(e, t);
		if (ly(t)) return l8(t);
		if (v7(t)) return t._toProto(e);
		throw new V("invalid-argument", `Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`);
	}
}, b7 = class {
	constructor(e, t = [], n, r) {
		this.name = e, this.params = t, this.window = n, this._methodName = r, this.exprType = "WindowFunction", this._protoValueType = "ProtoValue";
	}
	as(e) {
		return new x7(this, e, "as");
	}
	_toProto(e) {
		let t = { functionValue: {
			name: this.name,
			args: this.params.map((t) => t._toProto(e))
		} };
		return this.window === void 0 ? t : { functionValue: {
			name: "over",
			args: [t, this.window._toProto(e)]
		} };
	}
	_readUserData(e) {
		e = this._methodName ? e.contextWith({ methodName: this._methodName }) : e, this.params.forEach((t) => t._readUserData(e)), this.window?._readUserData(e);
	}
}, x7 = class {
	constructor(e, t, n) {
		this.windowFunction = e, this.alias = t, this._methodName = n;
	}
	_readUserData(e) {
		this.windowFunction._readUserData(e);
	}
}, S7 = class {
	constructor(e) {
		this.optionsProto = void 0, {rawOptions: this.rawOptions, ...this.knownOptions} = e;
	}
	_readUserData(e) {
		this.optionsProto = this._optionsUtil.getOptionsProto(e, this.knownOptions, this.rawOptions);
	}
	_toProto(e) {
		return {
			name: this._name,
			options: this.optionsProto
		};
	}
}, C7 = class extends S7 {
	get _name() {
		return "add_fields";
	}
	get _optionsUtil() {
		return new w5({});
	}
	constructor(e, t) {
		super(t), this.fields = e;
	}
	_toProto(e) {
		return {
			...super._toProto(e),
			args: [c8(e, this.fields)]
		};
	}
	_readUserData(e) {
		super._readUserData(e), u9(this.fields, e);
	}
}, w7 = class extends S7 {
	get _name() {
		return "aggregate";
	}
	get _optionsUtil() {
		return new w5({});
	}
	constructor(e, t, n) {
		super(n), this.groups = e, this.accumulators = t;
	}
	_toProto(e) {
		return {
			...super._toProto(e),
			args: [c8(e, this.accumulators), c8(e, this.groups)]
		};
	}
	_readUserData(e) {
		super._readUserData(e), u9(this.groups, e), u9(this.accumulators, e);
	}
}, T7 = class extends S7 {
	get _name() {
		return "distinct";
	}
	get _optionsUtil() {
		return new w5({});
	}
	constructor(e, t) {
		super(t), this.groups = e;
	}
	_toProto(e) {
		return {
			...super._toProto(e),
			args: [c8(e, this.groups)]
		};
	}
	_readUserData(e) {
		super._readUserData(e), u9(this.groups, e);
	}
}, E7 = class extends S7 {
	get _name() {
		return "collection";
	}
	get _optionsUtil() {
		return new w5({ forceIndex: { serverName: "force_index" } });
	}
	constructor(e, t) {
		super(t), this.gi = l9(e);
	}
	_toProto(e) {
		return {
			...super._toProto(e),
			args: [{ referenceValue: this.gi }]
		};
	}
	_readUserData(e) {
		super._readUserData(e);
	}
}, e9 = class extends S7 {
	get _name() {
		return "collection_group";
	}
	get _optionsUtil() {
		return new w5({ forceIndex: { serverName: "force_index" } });
	}
	constructor(e, t) {
		super(t), this.collectionId = e;
	}
	_toProto(e) {
		return {
			...super._toProto(e),
			args: [{ referenceValue: "" }, { stringValue: this.collectionId }]
		};
	}
	_readUserData(e) {
		super._readUserData(e);
	}
}, t9 = class extends S7 {
	get _name() {
		return "database";
	}
	get _optionsUtil() {
		return new w5({});
	}
	_toProto(e) {
		return { ...super._toProto(e) };
	}
	_readUserData(e) {
		super._readUserData(e);
	}
}, n9 = class extends S7 {
	get _name() {
		return "documents";
	}
	get _optionsUtil() {
		return new w5({});
	}
	constructor(e, t) {
		if (super(t), !e || e.length === 0) throw new V(B.INVALID_ARGUMENT, "Empty document paths are not allowed in DocumentsSource");
		let n = e.map((e) => e.startsWith("/") ? e : "/" + e), r = new Set(n);
		if (r.size !== n.length) throw new V(B.INVALID_ARGUMENT, "Duplicate document paths are not allowed in DocumentsSource");
		this.yi = n, this.wi = r;
	}
	_toProto(e) {
		return {
			...super._toProto(e),
			args: this.yi.map((e) => ({ referenceValue: e }))
		};
	}
	_readUserData(e) {
		super._readUserData(e);
	}
}, r9 = class extends S7 {
	get _name() {
		return "where";
	}
	get _optionsUtil() {
		return new w5({});
	}
	constructor(e, t) {
		super(t), this.condition = e;
	}
	_toProto(e) {
		return {
			...super._toProto(e),
			args: [this.condition._toProto(e)]
		};
	}
	_readUserData(e) {
		super._readUserData(e), u9(this.condition, e);
	}
}, i9 = class extends S7 {
	get _name() {
		return "limit";
	}
	get _optionsUtil() {
		return new w5({});
	}
	constructor(e, t) {
		R(!isNaN(e) && e !== 1 / 0 && e !== -1 / 0, 34860), super(t), this.limit = e;
	}
	_toProto(e) {
		return {
			...super._toProto(e),
			args: [f4(e, this.limit)]
		};
	}
}, a9 = class extends S7 {
	get _name() {
		return "offset";
	}
	get _optionsUtil() {
		return new w5({});
	}
	constructor(e, t) {
		super(t), this.offset = e;
	}
	_toProto(e) {
		return {
			...super._toProto(e),
			args: [f4(e, this.offset)]
		};
	}
}, o9 = class extends S7 {
	get _name() {
		return "select";
	}
	get _optionsUtil() {
		return new w5({});
	}
	constructor(e, t) {
		super(t), this.selections = e;
	}
	_toProto(e) {
		return {
			...super._toProto(e),
			args: [c8(e, this.selections)]
		};
	}
	_readUserData(e) {
		super._readUserData(e), u9(this.selections, e);
	}
}, s9 = class extends S7 {
	get _name() {
		return "sort";
	}
	get _optionsUtil() {
		return new w5({});
	}
	constructor(e, t) {
		super(t), this.orderings = e;
	}
	_toProto(e) {
		return {
			...super._toProto(e),
			args: this.orderings.map((t) => t._toProto(e))
		};
	}
	_readUserData(e) {
		super._readUserData(e), u9(this.orderings, e);
	}
}, c9 = class e extends S7 {
	get _name() {
		return "replace_with";
	}
	get _optionsUtil() {
		return new w5({});
	}
	constructor(e, t) {
		super(t), this.map = e;
	}
	_toProto(t) {
		return {
			...super._toProto(t),
			args: [this.map._toProto(t), l8(e.Si)]
		};
	}
	_readUserData(e) {
		super._readUserData(e), u9(this.map, e);
	}
};
c9.Si = "full_replace";
function l9(e) {
	let t = typeof e == "string" ? e : e.path;
	return t.startsWith("/") ? t : "/" + t;
}
function u9(e, t) {
	return function(e) {
		return typeof e._readUserData == "function";
	}(e) ? e._readUserData(t) : Array.isArray(e) || e instanceof Map ? e.forEach((e) => e._readUserData(t)) : Object.values(e).forEach((e) => e._readUserData(t)), e;
}
var d9 = class {
	constructor(e, t, n) {
		this.serializer = e, this.stages = t, this.listenOptions = n, this.isCorePipeline = !0;
	}
	getPipelineCollection() {
		return p9(this);
	}
	getPipelineCollectionGroup() {
		return m9(this);
	}
	getPipelineCollectionId() {
		return h9(this);
	}
	getPipelineDocuments() {
		return g9(this);
	}
	getPipelineFlavor() {
		return function(e) {
			let t = "exact";
			return e.stages.forEach((n, r) => {
				n._name !== T7.name && n._name !== w7.name || (t = "keyless"), n._name === o9.name && t === "exact" && (t = "augmented"), n._name === C7.name && r < e.stages.length - 1 && t === "exact" && (t = "augmented");
			}), t;
		}(this);
	}
	getPipelineSourceType() {
		return f9(this);
	}
};
function f9(e) {
	let t = e.stages[0];
	return t instanceof E7 || t instanceof e9 || t instanceof t9 || t instanceof n9 ? t._name : "unknown";
}
function p9(e) {
	if (f9(e) === "collection") return e.stages[0].gi;
}
function m9(e) {
	if (f9(e) === "collection_group") return e.stages[0].collectionId;
}
function h9(e) {
	switch (f9(e)) {
		case "collection": return w0.fromString(p9(e)).lastSegment();
		case "collection_group": return m9(e);
	}
}
function g9(e) {
	if (f9(e) === "documents") return e.stages[0].yi;
}
var Q = class e {
	constructor(e, t) {
		this.type = e, this.value = t;
	}
	static Mi() {
		return new e("ERROR", void 0);
	}
	static Ni() {
		return new e("UNSET", void 0);
	}
	static Bi() {
		return new e("NULL", Ty);
	}
	static newValue(t) {
		return n4(t) ? new e("NULL", Ty) : t && "booleanValue" in t ? new e("BOOLEAN", t) : C2(t) ? new e("INT", t) : w2(t) ? new e("DOUBLE", t) : t && "timestampValue" in t && t.timestampValue ? new e("TIMESTAMP", t) : t && "stringValue" in t ? new e("STRING", t) : t && "bytesValue" in t ? new e("BYTES", t) : t.referenceValue ? new e("REFERENCE", t) : t.geoPointValue ? new e("GEO_POINT", t) : t4(t) ? new e("ARRAY", t) : o4(t) ? new e("VECTOR", t) : i4(t) ? new e("MAP", t) : new e("ERROR", void 0);
	}
	Li() {
		return this.type === "ERROR" || this.type === "UNSET";
	}
	$i() {
		return this.type === "NULL";
	}
};
function _9(e) {
	if (!e.Li()) return e.value;
}
function v9(e) {
	return e instanceof u7 ? e._expr : e;
}
function $(e) {
	if ((e = v9(e)) instanceof o7) return new y9(e);
	if (e instanceof s7) return new b9(e);
	if (e instanceof a7) return new x9(e);
	if (e instanceof Z) {
		if (e.name === "add") return new tS(e);
		if (e.name === "subtract") return new nS(e);
		if (e.name === "multiply") return new rS(e);
		if (e.name === "divide") return new iS(e);
		if (e.name === "mod") return new aS(e);
		if (e.name === "and") return new oS(e);
		if (e.name === "equal") return new SS(e);
		if (e.name === "not_equal") return new CS(e);
		if (e.name === "less_than") return new wS(e);
		if (e.name === "less_than_or_equal") return new TS(e);
		if (e.name === "greater_than") return new ES(e);
		if (e.name === "greater_than_or_equal") return new eC(e);
		if (e.name === "array_concat") return new tC(e);
		if (e.name === "array_reverse") return new nC(e);
		if (e.name === "array_contains") return new rC(e);
		if (e.name === "array_contains_all") return new iC(e);
		if (e.name === "array_contains_any") return new aC(e);
		if (e.name === "array_length") return new oC(e);
		if (e.name === "array_element") return new sC(e);
		if (e.name === "equal_any") return new uS(e);
		if (e.name === "not_equal_any") return new dS(e);
		if (e.name === "is_nan") return new fS(e);
		if (e.name === "is_not_nan") return new pS(e);
		if (e.name === "is_null") return new mS(e);
		if (e.name === "is_not_null") return new hS(e);
		if (e.name === "is_error") return new gS(e);
		if (e.name === "exists") return new _S(e);
		if (e.name === "not") return new sS(e);
		if (e.name === "or") return new cS(e);
		if (e.name === "xor") return new lS(e);
		if (e.name === "conditional") return new vS(e);
		if (e.name === "maximum") return new yS(e);
		if (e.name === "minimum") return new bS(e);
		if (e.name === "reverse") return new cC(e);
		if (e.name === "replace_first") return new lC(e);
		if (e.name === "replace_all") return new uC(e);
		if (e.name === "char_length") return new dC(e);
		if (e.name === "byte_length") return new fC(e);
		if (e.name === "like") return new mC(e);
		if (e.name === "regex_contains") return new hC(e);
		if (e.name === "regex_match") return new gC(e);
		if (e.name === "string_contains") return new _C(e);
		if (e.name === "starts_with") return new vC(e);
		if (e.name === "ends_with") return new yC(e);
		if (e.name === "to_lower") return new bC(e);
		if (e.name === "to_upper") return new xC(e);
		if (e.name === "trim") return new SC(e);
		if (e.name === "string_concat") return new CC(e);
		if (e.name === "map_get") return new wC(e);
		if (e.name === "cosine_distance") return new EC(e);
		if (e.name === "dot_product") return new ew(e);
		if (e.name === "euclidean_distance") return new tw(e);
		if (e.name === "vector_length") return new nw(e);
		if (e.name === "unix_micros_to_timestamp") return new _w(e);
		if (e.name === "timestamp_to_unix_micros") return new xw(e);
		if (e.name === "unix_millis_to_timestamp") return new vw(e);
		if (e.name === "timestamp_to_unix_millis") return new Sw(e);
		if (e.name === "unix_seconds_to_timestamp") return new yw(e);
		if (e.name === "timestamp_to_unix_seconds") return new Cw(e);
		if (e.name === "timestamp_add") return new Tw(e);
		if (e.name === "timestamp_subtract") return new Ew(e);
	}
	throw Error(`Unknown Expr : ${e}`);
}
var y9 = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		if (this.expr.fieldName === S0) return Q.newValue({ referenceValue: n8(e.serializer, t.key) });
		if (this.expr.fieldName === "__update_time__") return Q.newValue({ timestampValue: Tb(e.serializer, t.version) });
		if (this.expr.fieldName === "__create_time__") return Q.newValue({ timestampValue: Tb(e.serializer, t.createTime) });
		let n = t.data.field(this.expr._fieldPath);
		return n ? Sv(n) ? Q.newValue(function(e, t) {
			if (e.serverTimestampBehavior === "estimate") return { timestampValue: Tb(e.serializer, l6.fromTimestamp(wv(t))) };
			if (e.serverTimestampBehavior === "previous") {
				let e = Cv(t);
				if (e) return e;
			}
			return { nullValue: "NULL_VALUE" };
		}(e, n)) : Q.newValue(n) : Q.Ni();
	}
}, b9 = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		return Q.newValue(this.expr._getValue());
	}
}, x9 = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		let n = this.expr.fi.map((n) => $(n).evaluate(e, t));
		return n.some((e) => e.Li()) ? Q.Mi() : Q.newValue({ arrayValue: { values: n.map((e) => e.value) } });
	}
};
function S9(e) {
	return w2(e) ? Number(e.doubleValue) : Number(e.integerValue);
}
function C9(e) {
	return BigInt(e.integerValue);
}
var w9 = BigInt("0x7fffffffffffffff"), T9 = -BigInt("0x8000000000000000"), E9 = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length >= 2, 24778);
		let n = $(this.expr.params[0]).evaluate(e, t), r = $(this.expr.params[1]).evaluate(e, t), i = this.Ui(n, r);
		for (let n of this.expr.params.slice(2)) {
			let r = $(n).evaluate(e, t);
			i = this.Ui(i, r);
		}
		return i;
	}
	Ui(e, t) {
		if (e.Li() || t.Li()) return Q.Mi();
		if (e.$i() || t.$i()) return Q.Bi();
		let n = e.value, r = t.value;
		if (!w2(n) && !C2(n) || !w2(r) && !C2(r)) return Q.Mi();
		if (w2(n) || w2(r)) {
			let e = this.ki(n, r);
			return e ? Q.newValue(e) : Q.Mi();
		}
		if (C2(n) && C2(r)) {
			let e = this.Qi(n, r);
			return e === void 0 ? Q.Mi() : typeof e == "number" ? Q.newValue({ doubleValue: e }) : e < T9 || e > w9 ? Q.Mi() : Q.newValue({ integerValue: `${e}` });
		}
		return Q.Mi();
	}
};
function eS(e, t) {
	return a2(e) === a2(t) ? r4(e) || r4(t) ? "NOT_EQ" : n4(e) && n4(t) ? "EQ" : n4(e) || n4(t) ? "NULL" : t4(e) && t4(t) ? function(e, t) {
		if (e.values?.length !== t.values?.length) return "NOT_EQ";
		let n = !1;
		for (let r = 0; r < (e.values?.length ?? 0); r++) {
			let i = e.values[r], a = t.values[r];
			switch (eS(i, a)) {
				case "EQ": break;
				case "NOT_EQ":
				case "TYPE_MISMATCH": return "NOT_EQ";
				case "NULL":
					n = !0;
					break;
				default: L(44609, {
					qi: i,
					Ki: a
				});
			}
		}
		return n ? "NULL" : "EQ";
	}(e.arrayValue, t.arrayValue) : o4(e) && o4(t) || i4(e) && i4(t) ? function(e, t) {
		let n = e.fields || {}, r = t.fields || {};
		if (tv(n) !== tv(r)) return "NOT_EQ";
		let i = !1;
		for (let e in n) if (n.hasOwnProperty(e)) {
			if (r[e] === void 0) return "NOT_EQ";
			switch (eS(n[e], r[e])) {
				case "NOT_EQ":
				case "TYPE_MISMATCH": return "NOT_EQ";
				case "NULL": i = !0;
			}
		}
		return i ? "NULL" : "EQ";
	}(e.mapValue, t.mapValue) : function(e, t) {
		return o2(e, t, {
			xe: !1,
			be: !0,
			Se: !0
		});
	}(e, t) ? "EQ" : "NOT_EQ" : "TYPE_MISMATCH";
}
var tS = class extends E9 {
	Qi(e, t) {
		return C9(e) + C9(t);
	}
	ki(e, t) {
		return { doubleValue: S9(e) + S9(t) };
	}
}, nS = class extends E9 {
	constructor(e) {
		super(e), this.expr = e;
	}
	Qi(e, t) {
		return C9(e) - C9(t);
	}
	ki(e, t) {
		return { doubleValue: S9(e) - S9(t) };
	}
}, rS = class extends E9 {
	constructor(e) {
		super(e), this.expr = e;
	}
	Qi(e, t) {
		return C9(e) * C9(t);
	}
	ki(e, t) {
		return { doubleValue: S9(e) * S9(t) };
	}
}, iS = class extends E9 {
	constructor(e) {
		super(e), this.expr = e;
	}
	Qi(e, t) {
		let n = C9(t);
		if (n !== BigInt(0)) return C9(e) / n;
	}
	ki(e, t) {
		let n = S9(t);
		return n === 0 ? { doubleValue: cy(n) ? -1e400 : 1e400 } : { doubleValue: S9(e) / n };
	}
}, aS = class extends E9 {
	constructor(e) {
		super(e), this.expr = e;
	}
	Qi(e, t) {
		let n = C9(t);
		if (n !== BigInt(0)) return C9(e) % n;
	}
	ki(e, t) {
		let n = S9(t);
		if (n !== 0) return { doubleValue: S9(e) % n };
	}
}, oS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		let n = !1, r = !1;
		for (let i of this.expr.params) {
			let a = $(i).evaluate(e, t);
			switch (a.type) {
				case "BOOLEAN":
					if (!a.value?.booleanValue) return Q.newValue(i2);
					break;
				case "NULL":
					r = !0;
					break;
				default: n = !0;
			}
		}
		return n ? Q.Mi() : r ? Q.Bi() : Q.newValue(r2);
	}
}, sS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 9634);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "BOOLEAN": return Q.newValue({ booleanValue: !n.value?.booleanValue });
			case "NULL": return Q.Bi();
			default: return Q.Mi();
		}
	}
}, cS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		let n = !1, r = !1;
		for (let i of this.expr.params) {
			let a = $(i).evaluate(e, t);
			switch (a.type) {
				case "BOOLEAN":
					if (a.value?.booleanValue) return Q.newValue(r2);
					break;
				case "NULL":
					r = !0;
					break;
				default: n = !0;
			}
		}
		return n ? Q.Mi() : r ? Q.Bi() : Q.newValue(i2);
	}
}, lS = class e {
	constructor(e) {
		this.expr = e;
	}
	evaluate(t, n) {
		let r = !1, i = !1;
		for (let a of this.expr.params) {
			let o = $(a).evaluate(t, n);
			switch (o.type) {
				case "BOOLEAN":
					r = e.xor(r, !!o.value?.booleanValue);
					break;
				case "NULL":
					i = !0;
					break;
				default: return Q.Mi();
			}
		}
		return i ? Q.Bi() : Q.newValue({ booleanValue: r });
	}
	static xor(e, t) {
		return (e || t) && !(e && t);
	}
}, uS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 2, 55094);
		let n = !1, r = $(this.expr.params[0]).evaluate(e, t);
		switch (r.type) {
			case "NULL":
				n = !0;
				break;
			case "ERROR":
			case "UNSET": return Q.Mi();
		}
		let i = $(this.expr.params[1]).evaluate(e, t);
		switch (i.type) {
			case "ARRAY": break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		if (n) return Q.Bi();
		for (let e of i.value?.arrayValue?.values ?? []) switch (n4(r.value) && n4(e) ? "EQ" : eS(r.value, e)) {
			case "EQ": return Q.newValue(r2);
			case "NOT_EQ":
			case "TYPE_MISMATCH": break;
			case "NULL":
				n = !0;
				break;
			default: L(44608, {
				value: r.value,
				candidate: e
			});
		}
		return n ? Q.Bi() : Q.newValue(i2);
	}
}, dS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		return new sS(new Z("not", [new Z("equal_any", this.expr.params)])).evaluate(e, t);
	}
}, fS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 23322);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "INT": return Q.newValue(i2);
			case "DOUBLE": return Q.newValue({ booleanValue: isNaN(S9(n.value)) });
			case "NULL": return Q.Bi();
			default: return Q.Mi();
		}
	}
}, pS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		return R(this.expr.params.length === 1, 50406), new sS(new Z("not", [new Z("is_nan", this.expr.params)])).evaluate(e, t);
	}
}, mS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		switch (R(this.expr.params.length === 1, 23123), $(this.expr.params[0]).evaluate(e, t).type) {
			case "NULL": return Q.newValue(r2);
			case "UNSET":
			case "ERROR": return Q.Mi();
			default: return Q.newValue(i2);
		}
	}
}, hS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		return R(this.expr.params.length === 1, 23167), new sS(new Z("not", [new Z("is_null", this.expr.params)])).evaluate(e, t);
	}
}, gS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		return R(this.expr.params.length === 1, 5228), $(this.expr.params[0]).evaluate(e, t).type === "ERROR" ? Q.newValue(r2) : Q.newValue(i2);
	}
}, _S = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		switch (R(this.expr.params.length === 1, 6877), $(this.expr.params[0]).evaluate(e, t).type) {
			case "ERROR": return Q.Mi();
			case "UNSET": return Q.newValue(i2);
			default: return Q.newValue(r2);
		}
	}
}, vS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 3, 11706);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "BOOLEAN": return n.value?.booleanValue ? $(this.expr.params[1]).evaluate(e, t) : $(this.expr.params[2]).evaluate(e, t);
			case "NULL": return $(this.expr.params[2]).evaluate(e, t);
			default: return Q.Mi();
		}
	}
}, yS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		let n = this.expr.params.map((n) => $(n).evaluate(e, t)), r;
		for (let e of n) switch (e.type) {
			case "ERROR":
			case "UNSET":
			case "NULL": continue;
			default: r = r === void 0 || c2(e.value, r.value) > 0 ? e : r;
		}
		return r === void 0 ? Q.Bi() : r;
	}
}, bS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		let n = this.expr.params.map((n) => $(n).evaluate(e, t)), r;
		for (let e of n) switch (e.type) {
			case "ERROR":
			case "UNSET":
			case "NULL": continue;
			default: r = r === void 0 || c2(e.value, r.value) < 0 ? e : r;
		}
		return r === void 0 ? Q.Bi() : r;
	}
}, xS = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 2, 31033, `${this.expr.name}() function should have exactly 2 params`);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "ERROR":
			case "UNSET": return Q.Mi();
		}
		let r = $(this.expr.params[1]).evaluate(e, t);
		switch (r.type) {
			case "ERROR":
			case "UNSET": return Q.Mi();
		}
		return this.Wi(n, r);
	}
}, SS = class extends xS {
	constructor(e) {
		super(e), this.expr = e;
	}
	Wi(e, t) {
		if (e.$i() && t.$i()) return Q.newValue(r2);
		if (e.$i() || t.$i() || r4(e.value) || r4(t.value) || a2(e.value) !== a2(t.value)) return Q.newValue(i2);
		switch (eS(e.value, t.value)) {
			case "EQ": return Q.newValue(r2);
			case "NOT_EQ": return Q.newValue(i2);
			case "NULL": return Q.Bi();
			default: L(44615, {
				left: e,
				right: t
			});
		}
	}
}, CS = class extends xS {
	constructor(e) {
		super(e), this.expr = e;
	}
	Wi(e, t) {
		switch (eS(e.value, t.value)) {
			case "EQ": return Q.newValue(i2);
			case "NOT_EQ":
			case "TYPE_MISMATCH": return Q.newValue(r2);
			case "NULL": return Q.Bi();
			default: L(44614, {
				left: e,
				right: t
			});
		}
	}
}, wS = class extends xS {
	constructor(e) {
		super(e), this.expr = e;
	}
	Wi(e, t) {
		return a2(e.value) !== a2(t.value) || r4(e.value) || r4(t.value) ? Q.newValue(i2) : Q.newValue({ booleanValue: c2(e.value, t.value) < 0 });
	}
}, TS = class extends xS {
	constructor(e) {
		super(e), this.expr = e;
	}
	Wi(e, t) {
		return a2(e.value) !== a2(t.value) || r4(e.value) || r4(t.value) ? Q.newValue(i2) : eS(e.value, t.value) === "EQ" ? Q.newValue(r2) : Q.newValue({ booleanValue: c2(e.value, t.value) < 0 });
	}
}, ES = class extends xS {
	constructor(e) {
		super(e), this.expr = e;
	}
	Wi(e, t) {
		return a2(e.value) !== a2(t.value) || r4(e.value) || r4(t.value) ? Q.newValue(i2) : Q.newValue({ booleanValue: c2(e.value, t.value) > 0 });
	}
}, eC = class extends xS {
	constructor(e) {
		super(e), this.expr = e;
	}
	Wi(e, t) {
		return a2(e.value) !== a2(t.value) || r4(e.value) || r4(t.value) ? Q.newValue(i2) : eS(e.value, t.value) === "EQ" ? Q.newValue(r2) : Q.newValue({ booleanValue: c2(e.value, t.value) > 0 });
	}
}, tC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		throw Error("Unimplemented");
	}
}, nC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 216);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "NULL": return Q.Bi();
			case "ARRAY": {
				let e = n.value.arrayValue?.values ?? [];
				return Q.newValue({ arrayValue: { values: [...e].reverse() } });
			}
			default: return Q.Mi();
		}
	}
}, rC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		return R(this.expr.params.length === 2, 52884), new uS(new Z("eq_any", [this.expr.params[1], this.expr.params[0]])).evaluate(e, t);
	}
}, iC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 2, 1392);
		let n = !1, r = $(this.expr.params[0]).evaluate(e, t);
		switch (r.type) {
			case "ARRAY": break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		let i = $(this.expr.params[1]).evaluate(e, t);
		switch (i.type) {
			case "ARRAY": break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		if (n) return Q.Bi();
		let a = i.value?.arrayValue?.values ?? [], o = r.value?.arrayValue?.values ?? [];
		for (let e of a) {
			let t = !1;
			n = !1;
			for (let r of o) {
				switch (n4(e) && n4(r) ? "EQ" : eS(e, r)) {
					case "EQ":
						t = !0;
						break;
					case "NOT_EQ":
					case "TYPE_MISMATCH": break;
					case "NULL":
						n = !0;
						break;
					default: L(44613, {
						value: r,
						search: e
					});
				}
				if (t) break;
			}
			if (!t) return Q.newValue(i2);
		}
		return Q.newValue(r2);
	}
}, aC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 2, 2680);
		let n = !1, r = $(this.expr.params[0]).evaluate(e, t);
		switch (r.type) {
			case "ARRAY": break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		let i = $(this.expr.params[1]).evaluate(e, t);
		switch (i.type) {
			case "ARRAY": break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		if (n) return Q.Bi();
		let a = i.value?.arrayValue?.values ?? [], o = r.value?.arrayValue?.values ?? [];
		for (let e of o) for (let t of a) switch (n4(e) && n4(t) ? "EQ" : eS(e, t)) {
			case "EQ": return Q.newValue(r2);
			case "NOT_EQ":
			case "TYPE_MISMATCH": break;
			case "NULL":
				n = !0;
				break;
			default: L(60403, {
				value: e,
				search: t
			});
		}
		return n ? Q.Bi() : Q.newValue(i2);
	}
}, oC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 38605);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "NULL": return Q.Bi();
			case "ARRAY": return Q.newValue({ integerValue: `${n.value?.arrayValue?.values?.length ?? 0}` });
			default: return Q.Mi();
		}
	}
}, sC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		throw Error("Unimplemented");
	}
}, cC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 1508);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "NULL": return Q.Bi();
			case "BYTES": {
				let e = n.value?.bytesValue;
				if (typeof e == "string") {
					let t = mv.fromBase64String(e).toUint8Array();
					return t.reverse(), Q.newValue({ bytesValue: mv.fromUint8Array(t).toBase64() });
				}
				return Q.newValue({ bytesValue: new Uint8Array(e).reverse() });
			}
			case "STRING": {
				let e = n.value?.stringValue, t = new Intl.__PRIVATE_Segmenter(void 0, { granularity: "grapheme" }).segment(e), r = Array.from(t, (e) => e.segment).reverse();
				return Q.newValue({ stringValue: r.join("") });
			}
			default: return Q.Mi();
		}
	}
}, lC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		throw Error("Unimplemented");
	}
}, uC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		throw Error("Unimplemented");
	}
}, dC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 19400);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "NULL": return Q.Bi();
			case "STRING": {
				let e = function(e) {
					let t = 0;
					for (let n = 0; n < e.length; n++) {
						let r = e.codePointAt(n);
						if (r === void 0) return;
						if (r <= 65535) {
							if (r >= 55296 && r <= 57343) {
								if (r <= 56319) {
									let r = e.codePointAt(n + 1);
									r !== void 0 && r >= 56320 && r <= 57343 ? (t += 1, n++) : t += 1;
								} else t += 1;
							} else t += 1;
						} else {
							if (!(r <= 1114111)) return;
							t += 1, n++;
						}
					}
					return t;
				}(n.value.stringValue);
				return e === void 0 ? Q.Mi() : Q.newValue({ integerValue: e });
			}
			default: return Q.Mi();
		}
	}
}, fC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 8486);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "BYTES": {
				let e = n.value?.bytesValue;
				return typeof e == "string" ? Q.newValue({ integerValue: mv.fromBase64String(e).toUint8Array().length }) : Q.newValue({ integerValue: new Uint8Array(e).length });
			}
			case "STRING": {
				let e = function(e) {
					let t = 0;
					for (let n = 0; n < e.length; n++) {
						let r = e.codePointAt(n);
						if (r === void 0) return;
						if (r >= 55296 && r <= 57343) {
							if (!(r <= 56319)) return;
							{
								let r = e.codePointAt(n + 1);
								if (r === void 0 || !(r >= 56320 && r <= 57343)) return;
								t += 4, n++;
							}
						} else if (r <= 127) t += 1;
						else if (r <= 2047) t += 2;
						else if (r <= 65535) t += 3;
						else {
							if (!(r <= 1114111)) return;
							t += 4, n++;
						}
					}
					return t;
				}(n.value?.stringValue);
				return e === void 0 ? Q.Mi() : Q.newValue({ integerValue: e });
			}
			case "NULL": return Q.Bi();
			default: return Q.Mi();
		}
	}
}, pC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 2, 39773, `${this.expr.name}() function should have exactly two parameters`);
		let n = !1, r = $(this.expr.params[0]).evaluate(e, t);
		switch (r.type) {
			case "STRING": break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		let i = $(this.expr.params[1]).evaluate(e, t);
		switch (i.type) {
			case "STRING": break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		return n ? Q.Bi() : this.Gi(r.value?.stringValue, i.value?.stringValue);
	}
}, mC = class extends pC {
	Gi(e, t) {
		try {
			let n = function(e) {
				let t = "";
				for (let n = 0; n < e.length; n++) {
					let r = e.charAt(n);
					switch (r) {
						case "_":
							t += ".";
							break;
						case "%":
							t += ".*";
							break;
						case "\\":
						case ".":
						case "*":
						case "?":
						case "+":
						case "^":
						case "$":
						case "|":
						case "(":
						case ")":
						case "[":
						case "]":
						case "{":
						case "}":
							t += "\\" + r;
							break;
						default: t += r;
					}
				}
				return "^" + t + "$";
			}(t), r = t0.compile(n);
			return Q.newValue({ booleanValue: r.matches(e) });
		} catch (e) {
			return o0(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${e}`), Q.Mi();
		}
	}
}, hC = class extends pC {
	Gi(e, t) {
		try {
			let n = t0.compile(t);
			return Q.newValue({ booleanValue: n.test(e) });
		} catch {
			return o0(`Invalid regex pattern found in regex_contains: ${t}, returning error`), Q.Mi();
		}
	}
}, gC = class extends pC {
	Gi(e, t) {
		try {
			return Q.newValue({ booleanValue: t0.compile(t).matches(e) });
		} catch {
			return o0(`Invalid regex pattern found in regex_match: ${t}, returning error`), Q.Mi();
		}
	}
}, _C = class extends pC {
	Gi(e, t) {
		return Q.newValue({ booleanValue: e.includes(t) });
	}
}, vC = class extends pC {
	Gi(e, t) {
		return Q.newValue({ booleanValue: e.startsWith(t) });
	}
}, yC = class extends pC {
	Gi(e, t) {
		return Q.newValue({ booleanValue: e.endsWith(t) });
	}
}, bC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 29079);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "STRING": return Q.newValue({ stringValue: n.value?.stringValue?.toLowerCase() });
			case "NULL": return Q.Bi();
			default: return Q.Mi();
		}
	}
}, xC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 60487);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "STRING": return Q.newValue({ stringValue: n.value?.stringValue?.toUpperCase() });
			case "NULL": return Q.Bi();
			default: return Q.Mi();
		}
	}
}, SC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 28544);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "STRING": return Q.newValue({ stringValue: n.value?.stringValue?.trim() });
			case "NULL": return Q.Bi();
			default: return Q.Mi();
		}
	}
}, CC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		let n = this.expr.params.map((n) => $(n).evaluate(e, t)), r = "", i = !1;
		for (let e of n) switch (e.type) {
			case "STRING":
				r += e.value.stringValue;
				break;
			case "NULL":
				i = !0;
				break;
			default: return Q.Mi();
		}
		return i ? Q.Bi() : Q.newValue({ stringValue: r });
	}
}, wC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 2, 4483);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "UNSET": return Q.Ni();
			case "MAP": break;
			default: return Q.Mi();
		}
		let r = $(this.expr.params[1]).evaluate(e, t);
		if (r.type !== "STRING") return Q.Mi();
		let i = n.value?.mapValue?.fields?.[r.value?.stringValue];
		return i === void 0 ? Q.Ni() : Q.newValue(i);
	}
}, TC = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 2, 25231, `${this.expr.name}() function should have exactly 2 params`);
		let n = !1, r = $(this.expr.params[0]).evaluate(e, t);
		switch (r.type) {
			case "VECTOR": break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		let i = $(this.expr.params[1]).evaluate(e, t);
		switch (i.type) {
			case "VECTOR": break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		if (n) return Q.Bi();
		let a = s4(r.value), o = s4(i.value);
		if (a === void 0 || o === void 0 || a.values?.length !== o.values?.length) return Q.Mi();
		let s = this.ji(a, o);
		return s === void 0 || isNaN(s) ? Q.Mi() : Q.newValue({ doubleValue: s });
	}
}, EC = class extends TC {
	ji(e, t) {
		let n = e?.values ?? [], r = t?.values ?? [];
		if (n.length === 0) return;
		let i = 0, a = 0, o = 0;
		for (let e = 0; e < n.length; e++) {
			if (!e4(n[e]) || !e4(r[e])) return;
			let t = S9(n[e]), s = S9(r[e]);
			i += t * s, a += t * t, o += s * s;
		}
		let s = Math.sqrt(a) * Math.sqrt(o);
		if (s !== 0) return 1 - Math.max(-1, Math.min(1, i / s));
	}
}, ew = class extends TC {
	ji(e, t) {
		let n = e?.values ?? [], r = t?.values ?? [];
		if (n.length === 0) return 0;
		let i = 0;
		for (let e = 0; e < n.length; e++) {
			if (!e4(n[e]) || !e4(r[e])) return;
			i += S9(n[e]) * S9(r[e]);
		}
		return i;
	}
}, tw = class extends TC {
	ji(e, t) {
		let n = e?.values ?? [], r = t?.values ?? [];
		if (n.length === 0) return 0;
		let i = 0;
		for (let e = 0; e < n.length; e++) {
			if (!e4(n[e]) || !e4(r[e])) return;
			let t = S9(n[e]), a = S9(r[e]);
			i += (t - a) ** 2;
		}
		return Math.sqrt(i);
	}
}, nw = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 39044);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "VECTOR": {
				let e = s4(n.value);
				return Q.newValue({ integerValue: e?.values?.length ?? 0 });
			}
			case "NULL": return Q.Bi();
			default: return Q.Mi();
		}
	}
}, rw = BigInt(-0xe7791f700), iw = BigInt(0x3afff4417f), aw = BigInt(1e3), ow = BigInt(1e6), sw = rw * aw, cw = iw * aw + BigInt(999), lw = rw * ow, uw = iw * ow + BigInt(999999);
function dw(e) {
	return e >= lw && e <= uw;
}
function fw(e) {
	return e >= rw && e <= iw;
}
function pw(e, t) {
	let n = BigInt(e);
	return !(n < rw || n > iw) && !(t < 0 || t >= 1e9) && (n !== rw || t === 0) && !(n === iw && t > 999999999);
}
function mw(e, t) {
	return t < 0 ? {
		seconds: e - 1,
		nanos: t + 1e9
	} : {
		seconds: e,
		nanos: t
	};
}
function hw(e) {
	return BigInt(e.seconds) * ow + BigInt(Math.trunc(e.nanoseconds / 1e3));
}
var gw = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 49262, `${this.expr.name}() function should have exactly one parameter`);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "INT": return this.toTimestamp(BigInt(n.value.integerValue));
			case "NULL": return Q.Bi();
			default: return Q.Mi();
		}
	}
}, _w = class extends gw {
	toTimestamp(e) {
		if (!dw(e)) return Q.Mi();
		let t = Number(e / ow), n = Number(e % ow * BigInt(1e3)), r = mw(t, n);
		return t = r.seconds, n = r.nanos, pw(t, n) ? Q.newValue({ timestampValue: {
			seconds: t,
			nanos: n
		} }) : Q.Mi();
	}
}, vw = class extends gw {
	toTimestamp(e) {
		if (!(e >= sw && e <= cw)) return Q.Mi();
		let t = Number(e / aw), n = Number(e % aw * BigInt(1e6)), r = mw(t, n);
		return t = r.seconds, n = r.nanos, pw(t, n) ? Q.newValue({ timestampValue: {
			seconds: t,
			nanos: n
		} }) : Q.Mi();
	}
}, yw = class extends gw {
	toTimestamp(e) {
		if (!fw(e)) return Q.Mi();
		let t = Number(e);
		return Q.newValue({ timestampValue: {
			seconds: t,
			nanos: 0
		} });
	}
}, bw = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 1, 1265, `${this.expr.name}() function should have exactly one parameter`);
		let n = $(this.expr.params[0]).evaluate(e, t);
		switch (n.type) {
			case "TIMESTAMP": break;
			case "NULL": return Q.Bi();
			default: return Q.Mi();
		}
		let r = Cb(n.value.timestampValue);
		return pw(r.seconds, r.nanoseconds) ? this.zi(r) : Q.Mi();
	}
}, xw = class extends bw {
	zi(e) {
		let t = hw(e);
		return dw(t) ? Q.newValue({ integerValue: `${t.toString()}` }) : Q.Mi();
	}
}, Sw = class extends bw {
	zi(e) {
		let t = hw(e), n = t / BigInt(1e3), r = t % BigInt(1e3);
		return n > BigInt(0) || r === BigInt(0) ? Q.newValue({ integerValue: n.toString() }) : Q.newValue({ integerValue: (n - BigInt(1)).toString() });
	}
}, Cw = class extends bw {
	zi(e) {
		let t = BigInt(e.seconds);
		return fw(t) ? Q.newValue({ integerValue: t.toString() }) : Q.Mi();
	}
}, ww = class {
	constructor(e) {
		this.expr = e;
	}
	evaluate(e, t) {
		R(this.expr.params.length === 3, 2775, `${this.expr.name}() function should have exactly 3 parameters`);
		let n = !1, r = $(this.expr.params[0]).evaluate(e, t);
		switch (r.type) {
			case "TIMESTAMP": break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		let i = $(this.expr.params[1]).evaluate(e, t), a;
		switch (i.type) {
			case "STRING":
				if ((a = function(e) {
					switch (e) {
						case "microsecond": return "microsecond";
						case "millisecond": return "millisecond";
						case "second": return "second";
						case "minute": return "minute";
						case "hour": return "hour";
						case "day": return "day";
					}
				}(i.value.stringValue)) === void 0) return Q.Mi();
				break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		let o = $(this.expr.params[2]).evaluate(e, t);
		switch (o.type) {
			case "INT": break;
			case "NULL":
				n = !0;
				break;
			default: return Q.Mi();
		}
		if (n) return Q.Bi();
		let s = BigInt(o.value.integerValue), c;
		try {
			switch (a) {
				case "microsecond":
					c = s;
					break;
				case "millisecond":
					c = s * BigInt(1e3);
					break;
				case "second":
					c = s * BigInt(1e6);
					break;
				case "minute":
					c = s * BigInt(6e7);
					break;
				case "hour":
					c = s * BigInt(36e8);
					break;
				case "day":
					c = s * BigInt(864e8);
					break;
				default: return Q.Mi();
			}
			if (a !== "microsecond" && s !== BigInt(0) && c / s !== BigInt(this.Hi(a))) return Q.Mi();
		} catch (e) {
			return o0(`Error during timestamp arithmetic: ${e}`), Q.Mi();
		}
		let l = Cb(r.value.timestampValue);
		if (!pw(l.seconds, l.nanoseconds)) return Q.Mi();
		let u = hw(l), d = this.Ji(u, c);
		if (!dw(d)) return Q.Mi();
		let f = Number(d / ow), p = d % ow, m = Number((p < 0 ? p + ow : p) * BigInt(1e3)), h = p < 0 ? f - 1 : f;
		return pw(h, m) ? Q.newValue({ timestampValue: {
			seconds: h,
			nanos: m
		} }) : Q.Mi();
	}
	Hi(e) {
		switch (e) {
			case "millisecond": return 1e3;
			case "second": return 1e6;
			case "minute": return 6e7;
			case "hour": return 36e8;
			case "day": return 864e8;
			default: return 1;
		}
	}
}, Tw = class extends ww {
	Ji(e, t) {
		return e + t;
	}
}, Ew = class extends ww {
	Ji(e, t) {
		return e - t;
	}
};
function eT(e) {
	var t;
	if ((e = v9(e)) instanceof o7) return `fld(${e.fieldName})`;
	if (e instanceof s7) return `cst(${(t = e.value) === null ? "null" : typeof t == "number" ? t.toString() : typeof t == "string" ? `"${t}"` : t instanceof u5 ? `ref(${t.path})` : t instanceof p5 ? `vec(${JSON.stringify(t)})` : JSON.stringify(t)})`;
	if (e instanceof Z) return `fn(${e.name},[${e.params.map(eT).join(",")}])`;
	if (e.expressionType === "ListOfExpressions") return `list([${e.fi.map(eT).join(",")}])`;
	throw Error(`Unrecognized expr ${JSON.stringify(e, null, 2)}`);
}
function tT(e) {
	if (e instanceof C7) return `${e._name}(${nT(e.fields)})`;
	if (e instanceof w7) {
		let t = `${e._name}(${nT(e.accumulators)})`;
		return e.groups.size > 0 && (t += `grouping(${nT(e.groups)})`), t;
	}
	if (e instanceof T7) return `${e._name}(${nT(e.groups)})`;
	if (e instanceof E7) return `${e._name}(${e.gi})`;
	if (e instanceof e9) return `${e._name}(${e.collectionId})`;
	if (e instanceof t9) return `${e._name}()`;
	if (e instanceof n9) return `${e._name}(${e.yi.sort()})`;
	if (e instanceof r9) return `${e._name}(${eT(e.condition)})`;
	if (e instanceof i9) return `${e._name}(${e.limit})`;
	if (e instanceof s9) return `${e._name}(${e.orderings.map((e) => `${eT(e.expr)}${e.direction}`).join(",")})`;
	throw Error(`Unrecognized stage ${e._name}`);
}
function nT(e) {
	return `${Array.from(e.entries()).sort().map(([e, t]) => `${e}=${eT(t)}`).join(",")}`;
}
function rT(e) {
	return e.stages.map((e) => tT(e)).join("|");
}
function iT(e, t) {
	return rT(e) === rT(t);
}
function aT(e) {
	return e instanceof d9;
}
function oT(e) {
	return aT(e) ? rT(e) : nb(e);
}
function sT(e) {
	return aT(e) ? rT(e) : `${v6(E6(e))}|lt:${e.limitType}`;
}
function cT(e, t) {
	return e instanceof d9 && t instanceof d9 ? iT(e, t) : !(e instanceof d9 && !(t instanceof d9) || !(e instanceof d9) && t instanceof d9) && function(e, t) {
		return y6(E6(e), E6(t)) && e.limitType === t.limitType;
	}(e, t);
}
function lT(e) {
	return e.isCorePipeline ? rT(e) : v6(e);
}
function uT(e, t) {
	return e instanceof d9 && t instanceof d9 ? iT(e, t) : !(e instanceof d9 && !(t instanceof d9) || !(e instanceof d9) && t instanceof d9) && y6(e, t);
}
var dT = class {
	constructor(e, t, n, r) {
		this.batchId = e, this.localWriteTime = t, this.baseMutations = n, this.mutations = r;
	}
	applyToRemoteDocument(e, t) {
		let n = t.mutationResults;
		for (let t = 0; t < this.mutations.length; t++) {
			let r = this.mutations[t];
			r.key.isEqual(e.key) && a3(r, e, n[t]);
		}
	}
	applyToLocalView(e, t) {
		for (let n of this.baseMutations) n.key.isEqual(e.key) && (t = o3(n, e, t, this.localWriteTime));
		for (let n of this.mutations) n.key.isEqual(e.key) && (t = o3(n, e, t, this.localWriteTime));
		return t;
	}
	applyToLocalDocumentSet(e, t) {
		let n = hb();
		return this.mutations.forEach((r) => {
			let i = e.get(r.key), a = i.overlayedDocument, o = this.applyToLocalView(a, i.mutatedFields);
			o = t.has(r.key) ? null : o;
			let s = i3(a, o);
			s !== null && n.set(r.key, s), a.isValidDocument() || a.convertToNoDocument(l6.min());
		}), n;
	}
	keys() {
		return this.mutations.reduce((e, t) => e.add(t.key), vb());
	}
	isEqual(e) {
		return this.batchId === e.batchId && g0(this.mutations, e.mutations, (e, t) => s3(e, t)) && g0(this.baseMutations, e.baseMutations, (e, t) => s3(e, t));
	}
}, fT = class {
	constructor(e, t) {
		this.largestBatchId = e, this.mutation = t;
	}
	getKey() {
		return this.mutation.key;
	}
	isEqual(e) {
		return e !== null && this.mutation === e.mutation;
	}
	toString() {
		return `Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`;
	}
}, pT = class {
	constructor(e) {
		this.es = e;
	}
};
function mT(e) {
	let t = i8({
		parent: e.parent,
		structuredQuery: e.structuredQuery
	});
	return e.limitType === "LAST" ? tb(t, t.limit, "L") : t;
}
var hT = class {
	constructor() {}
	Ps(e, t) {
		this.Is(e, t), t.Rs();
	}
	Is(e, t) {
		if ("nullValue" in e) this.As(t, 5);
		else if ("booleanValue" in e) this.As(t, 10), t.Vs(+!!e.booleanValue);
		else if ("integerValue" in e) this.As(t, 15), t.Vs(W(e.integerValue));
		else if ("doubleValue" in e) {
			let n = W(e.doubleValue);
			this.ds(n, t);
		} else if ("timestampValue" in e) this.fs(e.timestampValue, t);
		else if ("stringValue" in e) this.ps(e.stringValue, t), this.gs(t);
		else if ("bytesValue" in e) this.As(t, 30), t.ys(_v(e.bytesValue)), this.gs(t);
		else if ("referenceValue" in e) this.ws(e.referenceValue, t);
		else if ("geoPointValue" in e) this.bs(e.geoPointValue, t);
		else if ("mapValue" in e) {
			let n = a4(e);
			if (n === q.pe) this.As(t, 2 ** 53 - 1);
			else if (n === q.ge) this.Ss(e.mapValue, t);
			else if (n === q.me) this.As(t, 999);
			else if (n === q.fe) this.As(t, 7);
			else if (n === q.de) {
				let n = _v(e.mapValue?.fields?.[wy]?.bytesValue).toUint8Array();
				if (n[0] === 0) {
					let e = n.slice(1);
					this.As(t, 30), t.ys(mv.fromUint8Array(e)), this.gs(t);
				} else this.xs(e.mapValue, t);
			} else if (n === q.Pe) this.vs(e.mapValue, t);
			else if (n === q.Ve) this.Ds(e.mapValue, t);
			else if (n === q.Ie) this.Cs(e.mapValue, t);
			else if (n === q.Re) this.Fs(e.mapValue, t);
			else if (n === q.Ae) {
				let n = parseFloat(e.mapValue.fields[by].stringValue);
				this.ds(n, t);
			} else this.Os(e.mapValue, t), this.gs(t);
		} else "arrayValue" in e ? (this.Ms(e.arrayValue, t), this.gs(t)) : L(19022, { Ns: e });
	}
	ps(e, t) {
		this.As(t, 25), this.Bs(e, t);
	}
	Bs(e, t) {
		t.Ls(e);
	}
	ds(e, t) {
		isNaN(e) ? this.As(t, 13) : (this.As(t, 15), cy(e) ? t.Vs(0) : t.Vs(e));
	}
	Fs(e, t) {
		this.As(t, 15), t.Vs(W(e.fields[yy].integerValue));
	}
	fs(e, t) {
		this.As(t, 20), typeof e == "string" && (e = gv(e)), t.Ls(`${e.seconds || ""}`), t.Vs(e.nanos || 0);
	}
	bs(e, t) {
		this.As(t, 45), t.Vs(e.latitude || 0), t.Vs(e.longitude || 0);
	}
	Os(e, t) {
		let n = e.fields || {};
		this.As(t, 55);
		for (let e of Object.keys(n)) this.ps(e, t), this.Is(n[e], t);
	}
	Ss(e, t) {
		let n = e.fields || {};
		this.As(t, 53);
		let r = fy, i = n[r].arrayValue?.values?.length || 0;
		this.As(t, 15), t.Vs(W(i)), this.ps(r, t), this.Is(n[r], t);
	}
	Ms(e, t) {
		let n = e.values || [];
		this.As(t, 50);
		for (let e of n) this.Is(e, t);
	}
	ws(e, t) {
		this.As(t, 37);
		let n = e.split("/").filter((e) => e.length > 0);
		H.fromSegments(n.slice(5)).path.forEach((e) => {
			this.As(t, 60), this.Bs(e, t);
		});
	}
	As(e, t) {
		e.Vs(t);
	}
	gs(e) {
		e.Vs(2);
	}
	Ds(e, t) {
		this.As(t, 22);
		let n = e.fields || {};
		n && this.Os(n[xy].mapValue, t);
	}
	Cs(e, t) {
		this.As(t, 43);
		let n = (e.fields || {})[vy]?.stringValue || "";
		t.ys(_v(n));
	}
	xs(e, t) {
		this.As(t, 31);
		let n = (e.fields || {})[wy]?.bytesValue || "";
		t.ys(_v(n)), this.gs(t);
	}
	vs(e, t) {
		this.As(t, 47);
		let n = (e.fields || {})[hy]?.mapValue?.fields || {};
		n && (t.Ls(n[gy]?.stringValue || ""), t.Ls(n[_y]?.stringValue || "")), this.gs(t);
	}
};
hT.$s = new hT();
var gT = class {
	constructor() {
		this.f_ = new _T();
	}
	addToCollectionParentIndex(e, t) {
		return this.f_.add(t), Y.resolve();
	}
	getCollectionParents(e, t) {
		return Y.resolve(this.f_.getEntries(t));
	}
	addFieldIndex(e, t) {
		return Y.resolve();
	}
	deleteFieldIndex(e, t) {
		return Y.resolve();
	}
	deleteAllFieldIndexes(e) {
		return Y.resolve();
	}
	createTargetIndexes(e, t) {
		return Y.resolve();
	}
	getDocumentsMatchingTarget(e, t) {
		return Y.resolve(null);
	}
	getIndexType(e, t) {
		return Y.resolve(0);
	}
	getFieldIndexes(e, t) {
		return Y.resolve([]);
	}
	getNextCollectionGroupToUpdate(e) {
		return Y.resolve(null);
	}
	getMinOffset(e, t) {
		return Y.resolve(m6.min());
	}
	getMinOffsetFromCollectionGroup(e, t) {
		return Y.resolve(m6.min());
	}
	updateCollectionGroup(e, t, n) {
		return Y.resolve();
	}
	updateIndexEntries(e, t) {
		return Y.resolve();
	}
}, _T = class {
	constructor() {
		this.index = {};
	}
	add(e) {
		let t = e.lastSegment(), n = e.popLast(), r = this.index[t] || new b0(w0.comparator), i = !r.has(n);
		return this.index[t] = r.add(n), i;
	}
	has(e) {
		let t = e.lastSegment(), n = e.popLast(), r = this.index[t];
		return r && r.has(n);
	}
	getEntries(e) {
		return (this.index[e] || new b0(w0.comparator)).toArray();
	}
}, vT = class e {
	constructor(e) {
		this.W_ = e;
	}
	next() {
		return this.W_ += 2, this.W_;
	}
	static G_() {
		return new e(0);
	}
	static j_() {
		return new e(-1);
	}
};
function yT(e, t) {
	let n = t;
	for (let t of e.stages) n = xT({
		serializer: e.serializer,
		serverTimestampBehavior: e.listenOptions?.serverTimestampBehavior
	}, t, n);
	return n;
}
function bT(e, t) {
	return yT(e, [t]).length > 0;
}
function xT(e, t, n) {
	if (t instanceof E7) return function(e, t, n) {
		return n.filter((e) => e.isFoundDocument() && `/${e.key.getCollectionPath().canonicalString()}` === t.gi);
	}(0, t, n);
	if (t instanceof r9) return function(e, t, n) {
		return n.filter((n) => {
			let r = _9($(t.condition).evaluate(e, n));
			return r !== void 0 && o2(r, r2);
		});
	}(e, t, n);
	if (t instanceof e9) return function(e, t, n) {
		return n.filter((e) => e.isFoundDocument() && e.key.getCollectionPath().lastSegment() === t.collectionId);
	}(0, t, n);
	if (t instanceof t9) return n.filter((e) => e.isFoundDocument());
	if (t instanceof n9) return function(e, t, n) {
		return n.filter((e) => e.isFoundDocument() && t.wi.has(e.key.path.toStringWithLeadingSlash()));
	}(0, t, n);
	if (t instanceof i9) return function(e, t, n) {
		return n.slice(0, t.limit);
	}(0, t, n);
	if (t instanceof s9) return function(e, t, n) {
		let r = t.orderings.map((e) => ({
			no: $(e.expr),
			direction: e.direction
		}));
		return [...n].sort((t, n) => {
			for (let { no: i, direction: a } of r) {
				let r = _9(i.evaluate(e, t)), o = _9(i.evaluate(e, n)), s = c2(r ?? Ty, o ?? Ty);
				if (s !== 0) return a === "ascending" ? s : -s;
			}
			return 0;
		});
	}(e, t, n);
	throw Error(`Unknown stage: ${t._name}`);
}
function ST(e) {
	let t = function(e) {
		for (let t = e.stages.length - 1; t >= 0; t--) {
			let n = e.stages[t];
			if (n instanceof s9) return n.orderings;
		}
		throw Error("Pipeline must contain at least one Sort stage");
	}(e);
	return (n, r) => {
		for (let i of t) {
			let t = _9($(i.expr).evaluate({ serializer: e.serializer }, n)), a = _9($(i.expr).evaluate({ serializer: e.serializer }, r)), o = c2(t || Ty, a || Ty);
			if (o !== 0) return i.direction === "ascending" ? o : -o;
		}
		return 0;
	};
}
var CT = class {
	constructor() {
		this.changes = new cb((e) => e.toString(), (e, t) => e.isEqual(t)), this.changesApplied = !1;
	}
	addEntry(e) {
		this.assertNotApplied(), this.changes.set(e.key, e);
	}
	removeEntry(e, t) {
		this.assertNotApplied(), this.changes.set(e, u6.newInvalidDocument(e).setReadTime(t));
	}
	getEntry(e, t) {
		this.assertNotApplied();
		let n = this.changes.get(t);
		return n === void 0 ? this.getFromCache(e, t) : Y.resolve(n);
	}
	getEntries(e, t) {
		return this.getAllFromCache(e, t);
	}
	apply(e) {
		return this.assertNotApplied(), this.changesApplied = !0, this.applyChanges(e);
	}
	assertNotApplied() {}
}, wT = class {
	constructor(e, t) {
		this.overlayedDocument = e, this.mutatedFields = t;
	}
}, TT = class {
	constructor(e, t, n, r) {
		this.remoteDocumentCache = e, this.mutationQueue = t, this.documentOverlayCache = n, this.indexManager = r;
	}
	getDocument(e, t) {
		let n = null;
		return this.documentOverlayCache.getOverlay(e, t).next((r) => (n = r, this.remoteDocumentCache.getEntry(e, t))).next((e) => (n !== null && o3(n.mutation, e, ev.empty(), fv.now()), e));
	}
	getDocuments(e, t) {
		return this.remoteDocumentCache.getEntries(e, t).next((t) => this.getLocalViewOfDocuments(e, t, vb()).next(() => t));
	}
	getLocalViewOfDocuments(e, t, n = vb()) {
		let r = mb();
		return this.populateOverlays(e, r, t).next(() => this.computeViews(e, t, r, n).next((e) => {
			let t = fb();
			return e.forEach((e, n) => {
				t = t.insert(e, n.overlayedDocument);
			}), t;
		}));
	}
	getOverlayedDocuments(e, t) {
		let n = mb();
		return this.populateOverlays(e, n, t).next(() => this.computeViews(e, t, n, vb()));
	}
	populateOverlays(e, t, n) {
		let r = [];
		return n.forEach((e) => {
			t.has(e) || r.push(e);
		}), this.documentOverlayCache.getOverlays(e, r).next((e) => {
			e.forEach((e, n) => {
				t.set(e, n);
			});
		});
	}
	computeViews(e, t, n, r) {
		let i = ub(), a = gb(), o = gb();
		return t.forEach((e, t) => {
			let o = n.get(t.key);
			r.has(t.key) && (o === void 0 || o.mutation instanceof l3) ? i = i.insert(t.key, t) : o === void 0 ? a.set(t.key, ev.empty()) : (a.set(t.key, o.mutation.getFieldMask()), o3(o.mutation, t, o.mutation.getFieldMask(), fv.now()));
		}), this.recalculateAndSaveOverlays(e, i).next((e) => (e.forEach((e, t) => a.set(e, t)), t.forEach((e, t) => o.set(e, new wT(t, a.get(e) ?? null))), o));
	}
	recalculateAndSaveOverlays(e, t) {
		let n = gb(), r = new _0((e, t) => e - t), i = vb();
		return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e, t).next((e) => {
			for (let i of e) i.keys().forEach((e) => {
				let a = t.get(e);
				if (a === null) return;
				let o = n.get(e) || ev.empty();
				o = i.applyToLocalView(a, o), n.set(e, o);
				let s = (r.get(i.batchId) || vb()).add(e);
				r = r.insert(i.batchId, s);
			});
		}).next(() => {
			let a = [], o = r.getReverseIterator();
			for (; o.hasNext();) {
				let r = o.getNext(), s = r.key, c = r.value, l = hb();
				c.forEach((e) => {
					if (!i.has(e)) {
						let r = i3(t.get(e), n.get(e));
						r !== null && l.set(e, r), i = i.add(e);
					}
				}), a.push(this.documentOverlayCache.saveOverlays(e, s, l));
			}
			return Y.waitFor(a);
		}).next(() => n);
	}
	recalculateAndSaveOverlaysForDocumentKeys(e, t) {
		return this.remoteDocumentCache.getEntries(e, t).next((t) => this.recalculateAndSaveOverlays(e, t));
	}
	getDocumentsMatchingQuery(e, t, n, r) {
		return aT(t) ? this.getDocumentsMatchingPipeline(e, t, n, r) : C6(t) ? this.getDocumentsMatchingDocumentQuery(e, t.path) : w6(t) ? this.getDocumentsMatchingCollectionGroupQuery(e, t, n, r) : this.getDocumentsMatchingCollectionQuery(e, t, n, r);
	}
	getNextDocuments(e, t, n, r) {
		return this.remoteDocumentCache.getAllFromCollectionGroup(e, t, n, r).next((i) => {
			let a = r - i.size > 0 ? this.documentOverlayCache.getOverlaysForCollectionGroup(e, t, n.largestBatchId, r - i.size) : Y.resolve(mb()), o = d6, s = i;
			return a.next((t) => Y.forEach(t, (t, n) => (o < n.largestBatchId && (o = n.largestBatchId), i.get(t) ? Y.resolve() : this.remoteDocumentCache.getEntry(e, t).next((e) => {
				s = s.insert(t, e);
			}))).next(() => this.populateOverlays(e, t, i)).next(() => this.computeViews(e, s, t, vb())).next((e) => ({
				batchId: o,
				changes: pb(e)
			})));
		});
	}
	getDocumentsMatchingDocumentQuery(e, t) {
		return this.getDocument(e, new H(t)).next((e) => {
			let t = fb();
			return e.isFoundDocument() && (t = t.insert(e.key, e)), t;
		});
	}
	getDocumentsMatchingCollectionGroupQuery(e, t, n, r) {
		let i = t.collectionGroup, a = fb();
		return this.indexManager.getCollectionParents(e, i).next((o) => Y.forEach(o, (o) => {
			let s = function(e, t) {
				return new b6(t, null, e.explicitOrderBy.slice(), e.filters.slice(), e.limit, e.limitType, e.startAt, e.endAt);
			}(t, o.child(i));
			return this.getDocumentsMatchingCollectionQuery(e, s, n, r).next((e) => {
				e.forEach((e, t) => {
					a = a.insert(e, t);
				});
			});
		}).next(() => a));
	}
	getDocumentsMatchingCollectionQuery(e, t, n, r) {
		let i;
		return this.documentOverlayCache.getOverlaysForCollection(e, t.path, n.largestBatchId).next((a) => (i = a, this.remoteDocumentCache.getDocumentsMatchingQuery(e, t, n, i, r))).next((e) => this.retrieveMatchingLocalDocuments(i, e, (e) => rb(t, e)));
	}
	getDocumentsMatchingPipeline(e, t, n, r) {
		if (f9(t) === "collection_group") {
			let i = m9(t), a = fb();
			return this.indexManager.getCollectionParents(e, i).next((o) => Y.forEach(o, (o) => {
				let s = function(e, t) {
					let n = e.stages.map((e) => e instanceof e9 ? new E7(t.canonicalString(), {}) : e);
					return new d9(e.serializer, n);
				}(t, o.child(i));
				return this.getDocumentsMatchingPipeline(e, s, n, r).next((e) => {
					e.forEach((e, t) => {
						a = a.insert(e, t);
					});
				});
			}).next(() => a));
		}
		{
			let i;
			return this.getOverlaysForPipeline(e, t, n.largestBatchId).next((a) => {
				switch (i = a, f9(t)) {
					case "collection": return this.remoteDocumentCache.getDocumentsMatchingQuery(e, t, n, i, r);
					case "documents":
						let a = vb();
						for (let e of g9(t)) a = a.add(H.fromPath(e));
						return this.remoteDocumentCache.getEntries(e, a);
					case "database": return this.remoteDocumentCache.getAllEntries(e);
					default: throw new V("invalid-argument", `Invalid pipeline source to execute offline: ${rT(t)}`);
				}
			}).next((e) => this.retrieveMatchingLocalDocuments(i, e, (e) => bT(t, e)));
		}
	}
	retrieveMatchingLocalDocuments(e, t, n) {
		e.forEach((e, n) => {
			let r = n.getKey();
			t.get(r) === null && (t = t.insert(r, u6.newInvalidDocument(r)));
		});
		let r = fb();
		return t.forEach((t, i) => {
			let a = e.get(t);
			a !== void 0 && o3(a.mutation, i, ev.empty(), fv.now()), n(i) && (r = r.insert(t, i));
		}), r;
	}
	getOverlaysForPipeline(e, t, n) {
		switch (f9(t)) {
			case "collection": return this.documentOverlayCache.getOverlaysForCollection(e, w0.fromString(p9(t)), n);
			case "collection_group": throw new V("invalid-argument", `Unexpected collection group pipeline: ${rT(t)}`);
			case "documents": return this.documentOverlayCache.getOverlays(e, g9(t).map((e) => H.fromPath(e)));
			case "database": return this.documentOverlayCache.getAllOverlays(e, n);
			default: throw new V("invalid-argument", `Failed to get overlays for pipeline: ${rT(t)}`);
		}
	}
}, ET = class {
	constructor(e) {
		this.serializer = e, this.lo = /* @__PURE__ */ new Map(), this.Eo = /* @__PURE__ */ new Map();
	}
	getBundleMetadata(e, t) {
		return Y.resolve(this.lo.get(t));
	}
	saveBundleMetadata(e, t) {
		return this.lo.set(t.id, {
			id: t.id,
			version: t.version,
			createTime: Eb(t.createTime)
		}), Y.resolve();
	}
	getNamedQuery(e, t) {
		return Y.resolve(this.Eo.get(t));
	}
	saveNamedQuery(e, t) {
		return this.Eo.set(t.name, {
			name: t.name,
			query: mT(t.bundledQuery),
			readTime: Eb(t.readTime)
		}), Y.resolve();
	}
}, eE = class {
	constructor() {
		this.overlays = new _0(H.comparator), this.ho = /* @__PURE__ */ new Map();
	}
	getOverlay(e, t) {
		return Y.resolve(this.overlays.get(t));
	}
	getOverlays(e, t) {
		let n = mb();
		return Y.forEach(t, (t) => this.getOverlay(e, t).next((e) => {
			e !== null && n.set(t, e);
		})).next(() => n);
	}
	getAllOverlays(e, t) {
		let n = mb();
		return this.overlays.forEach((e, r) => {
			r.largestBatchId > t && n.set(e, r);
		}), Y.resolve(n);
	}
	saveOverlays(e, t, n) {
		return n.forEach((n, r) => {
			this.hs(e, t, r);
		}), Y.resolve();
	}
	removeOverlaysForBatchId(e, t, n) {
		let r = this.ho.get(n);
		return r !== void 0 && (r.forEach((e) => this.overlays = this.overlays.remove(e)), this.ho.delete(n)), Y.resolve();
	}
	getOverlaysForCollection(e, t, n) {
		let r = mb(), i = t.length + 1, a = new H(t.child("")), o = this.overlays.getIteratorFrom(a);
		for (; o.hasNext();) {
			let e = o.getNext().value, a = e.getKey();
			if (!t.isPrefixOf(a.path)) break;
			a.path.length === i && e.largestBatchId > n && r.set(e.getKey(), e);
		}
		return Y.resolve(r);
	}
	getOverlaysForCollectionGroup(e, t, n, r) {
		let i = new _0((e, t) => e - t), a = this.overlays.getIterator();
		for (; a.hasNext();) {
			let e = a.getNext().value;
			if (e.getKey().getCollectionGroup() === t && e.largestBatchId > n) {
				let t = i.get(e.largestBatchId);
				t === null && (t = mb(), i = i.insert(e.largestBatchId, t)), t.set(e.getKey(), e);
			}
		}
		let o = mb(), s = i.getIterator();
		for (; s.hasNext() && (s.getNext().value.forEach((e, t) => o.set(e, t)), !(o.size() >= r)););
		return Y.resolve(o);
	}
	hs(e, t, n) {
		let r = this.overlays.get(n.key);
		if (r !== null) {
			let e = this.ho.get(r.largestBatchId).delete(n.key);
			this.ho.set(r.largestBatchId, e);
		}
		this.overlays = this.overlays.insert(n.key, new fT(t, n));
		let i = this.ho.get(t);
		i === void 0 && (i = vb(), this.ho.set(t, i)), this.ho.set(t, i.add(n.key));
	}
}, tE = class {
	constructor() {
		this.sessionToken = mv.EMPTY_BYTE_STRING;
	}
	getSessionToken(e) {
		return Y.resolve(this.sessionToken);
	}
	setSessionToken(e, t) {
		return this.sessionToken = t, Y.resolve();
	}
}, nE = class {
	constructor() {
		this.To = new b0(rE.Po), this.Io = new b0(rE.Ro);
	}
	isEmpty() {
		return this.To.isEmpty();
	}
	addReference(e, t) {
		let n = new rE(e, t);
		this.To = this.To.add(n), this.Io = this.Io.add(n);
	}
	Ao(e, t) {
		e.forEach((e) => this.addReference(e, t));
	}
	removeReference(e, t) {
		this.Vo(new rE(e, t));
	}
	fo(e, t) {
		e.forEach((e) => this.removeReference(e, t));
	}
	mo(e) {
		let t = new H(new w0([])), n = new rE(t, e), r = new rE(t, e + 1), i = [];
		return this.Io.forEachInRange([n, r], (e) => {
			this.Vo(e), i.push(e.key);
		}), i;
	}
	po() {
		this.To.forEach((e) => this.Vo(e));
	}
	Vo(e) {
		this.To = this.To.delete(e), this.Io = this.Io.delete(e);
	}
	yo(e) {
		let t = new H(new w0([])), n = new rE(t, e), r = new rE(t, e + 1), i = vb();
		return this.Io.forEachInRange([n, r], (e) => {
			i = i.add(e.key);
		}), i;
	}
	containsKey(e) {
		let t = new rE(e, 0), n = this.To.firstAfterOrEqual(t);
		return n !== null && e.isEqual(n.key);
	}
}, rE = class {
	constructor(e, t) {
		this.key = e, this.wo = t;
	}
	static Po(e, t) {
		return H.comparator(e.key, t.key) || z(e.wo, t.wo);
	}
	static Ro(e, t) {
		return z(e.wo, t.wo) || H.comparator(e.key, t.key);
	}
}, iE = class {
	constructor(e, t) {
		this.indexManager = e, this.referenceDelegate = t, this.mutationQueue = [], this.ss = 1, this.bo = new b0(rE.Po);
	}
	checkEmpty(e) {
		return Y.resolve(this.mutationQueue.length === 0);
	}
	addMutationBatch(e, t, n, r) {
		let i = this.ss;
		this.ss++, this.mutationQueue.length > 0 && this.mutationQueue[this.mutationQueue.length - 1];
		let a = new dT(i, t, n, r);
		this.mutationQueue.push(a);
		for (let t of r) this.bo = this.bo.add(new rE(t.key, i)), this.indexManager.addToCollectionParentIndex(e, t.key.path.popLast());
		return Y.resolve(a);
	}
	lookupMutationBatch(e, t) {
		return Y.resolve(this.So(t));
	}
	getNextMutationBatchAfterBatchId(e, t) {
		let n = t + 1, r = this.xo(n), i = r < 0 ? 0 : r;
		return Y.resolve(this.mutationQueue.length > i ? this.mutationQueue[i] : null);
	}
	getHighestUnacknowledgedBatchId() {
		return Y.resolve(this.mutationQueue.length === 0 ? oy : this.ss - 1);
	}
	getAllMutationBatches(e) {
		return Y.resolve(this.mutationQueue.slice());
	}
	getAllMutationBatchesAffectingDocumentKey(e, t) {
		let n = new rE(t, 0), r = new rE(t, 1e400), i = [];
		return this.bo.forEachInRange([n, r], (e) => {
			let t = this.So(e.wo);
			i.push(t);
		}), Y.resolve(i);
	}
	getAllMutationBatchesAffectingDocumentKeys(e, t) {
		let n = new b0(z);
		return t.forEach((e) => {
			let t = new rE(e, 0), r = new rE(e, 1e400);
			this.bo.forEachInRange([t, r], (e) => {
				n = n.add(e.wo);
			});
		}), Y.resolve(this.vo(n));
	}
	getAllMutationBatchesAffectingQuery(e, t) {
		let n = t.path, r = n.length + 1, i = n;
		H.isDocumentKey(i) || (i = i.child(""));
		let a = new rE(new H(i), 0), o = new b0(z);
		return this.bo.forEachWhile((e) => {
			let t = e.key.path;
			return !!n.isPrefixOf(t) && (t.length === r && (o = o.add(e.wo)), !0);
		}, a), Y.resolve(this.vo(o));
	}
	vo(e) {
		let t = [];
		return e.forEach((e) => {
			let n = this.So(e);
			n !== null && t.push(n);
		}), t;
	}
	removeMutationBatch(e, t) {
		R(this.Do(t.batchId, "removed") === 0, 55003), this.mutationQueue.shift();
		let n = this.bo;
		return Y.forEach(t.mutations, (r) => {
			let i = new rE(r.key, t.batchId);
			return n = n.delete(i), this.referenceDelegate.markPotentiallyOrphaned(e, r.key);
		}).next(() => {
			this.bo = n;
		});
	}
	cs(e) {}
	containsKey(e, t) {
		let n = new rE(t, 0), r = this.bo.firstAfterOrEqual(n);
		return Y.resolve(t.isEqual(r && r.key));
	}
	performConsistencyCheck(e) {
		return this.mutationQueue.length, Y.resolve();
	}
	Do(e, t) {
		return this.xo(e);
	}
	xo(e) {
		return this.mutationQueue.length === 0 ? 0 : e - this.mutationQueue[0].batchId;
	}
	So(e) {
		let t = this.xo(e);
		return t < 0 || t >= this.mutationQueue.length ? null : this.mutationQueue[t];
	}
}, aE = class {
	constructor(e) {
		this.Co = e, this.docs = new _0(H.comparator), this.size = 0;
	}
	setIndexManager(e) {
		this.indexManager = e;
	}
	addEntry(e, t) {
		let n = t.key, r = this.docs.get(n), i = r ? r.size : 0, a = this.Co(t);
		return this.docs = this.docs.insert(n, {
			document: t.mutableCopy(),
			size: a
		}), this.size += a - i, this.indexManager.addToCollectionParentIndex(e, n.path.popLast());
	}
	removeEntry(e) {
		let t = this.docs.get(e);
		t && (this.docs = this.docs.remove(e), this.size -= t.size);
	}
	getEntry(e, t) {
		let n = this.docs.get(t);
		return Y.resolve(n ? n.document.mutableCopy() : u6.newInvalidDocument(t));
	}
	getEntries(e, t) {
		let n = ub();
		return t.forEach((e) => {
			let t = this.docs.get(e);
			n = n.insert(e, t ? t.document.mutableCopy() : u6.newInvalidDocument(e));
		}), Y.resolve(n);
	}
	getAllEntries(e) {
		let t = ub();
		return this.docs.forEach((e, n) => {
			t = t.insert(e, n.document);
		}), Y.resolve(t);
	}
	getDocumentsMatchingQuery(e, t, n, r) {
		let i, a;
		aT(t) ? (i = w0.fromString(p9(t)), a = (e) => bT(t, e)) : (i = t.path, a = (e) => rb(t, e));
		let o = ub(), s = new H(i.child("__id-9223372036854775808__")), c = this.docs.getIteratorFrom(s);
		for (; c.hasNext();) {
			let { key: e, value: { document: t } } = c.getNext();
			if (!i.isPrefixOf(e.path)) break;
			e.path.length > i.length + 1 || h6(p6(t), n) <= 0 || (r.has(t.key) || a(t)) && (o = o.insert(t.key, t.mutableCopy()));
		}
		return Y.resolve(o);
	}
	getAllFromCollectionGroup(e, t, n, r) {
		L(9500);
	}
	Fo(e, t) {
		return Y.forEach(this.docs, (e) => t(e));
	}
	newChangeBuffer(e) {
		return new oE(this);
	}
	getSize(e) {
		return Y.resolve(this.size);
	}
}, oE = class extends CT {
	constructor(e) {
		super(), this.uo = e;
	}
	applyChanges(e) {
		let t = [];
		return this.changes.forEach((n, r) => {
			r.isValidDocument() ? t.push(this.uo.addEntry(e, r)) : this.uo.removeEntry(n);
		}), Y.waitFor(t);
	}
	getFromCache(e, t) {
		return this.uo.getEntry(e, t);
	}
	getAllFromCache(e, t) {
		return this.uo.getEntries(e, t);
	}
}, sE = class {
	constructor(e) {
		this.persistence = e, this.Oo = new cb((e) => lT(e), uT), this.lastRemoteSnapshotVersion = l6.min(), this.highestTargetId = 0, this.Mo = 0, this.No = new nE(), this.targetCount = 0, this.Bo = vT.G_();
	}
	forEachTarget(e, t) {
		return this.Oo.forEach((e, n) => t(n)), Y.resolve();
	}
	getLastRemoteSnapshotVersion(e) {
		return Y.resolve(this.lastRemoteSnapshotVersion);
	}
	getHighestSequenceNumber(e) {
		return Y.resolve(this.Mo);
	}
	allocateTargetId(e) {
		return this.highestTargetId = this.Bo.next(), Y.resolve(this.highestTargetId);
	}
	setTargetsMetadata(e, t, n) {
		return n && (this.lastRemoteSnapshotVersion = n), t > this.Mo && (this.Mo = t), Y.resolve();
	}
	J_(e) {
		this.Oo.set(e.target, e);
		let t = e.targetId;
		t > this.highestTargetId && (this.Bo = new vT(t), this.highestTargetId = t), e.sequenceNumber > this.Mo && (this.Mo = e.sequenceNumber);
	}
	addTargetData(e, t) {
		return this.J_(t), this.targetCount += 1, Y.resolve();
	}
	updateTargetData(e, t) {
		return this.J_(t), Y.resolve();
	}
	removeTargetData(e, t) {
		return this.Oo.delete(t.target), this.No.mo(t.targetId), --this.targetCount, Y.resolve();
	}
	removeTargets(e, t, n) {
		let r = 0, i = [];
		return this.Oo.forEach((a, o) => {
			o.sequenceNumber <= t && n.get(o.targetId) === null && (this.Oo.delete(a), i.push(this.removeMatchingKeysForTargetId(e, o.targetId)), r++);
		}), Y.waitFor(i).next(() => r);
	}
	getTargetCount(e) {
		return Y.resolve(this.targetCount);
	}
	getTargetData(e, t) {
		let n = this.Oo.get(t) || null;
		return Y.resolve(n);
	}
	addMatchingKeys(e, t, n) {
		return this.No.Ao(t, n), Y.resolve();
	}
	removeMatchingKeys(e, t, n) {
		this.No.fo(t, n);
		let r = this.persistence.referenceDelegate, i = [];
		return r && t.forEach((t) => {
			i.push(r.markPotentiallyOrphaned(e, t));
		}), Y.waitFor(i);
	}
	removeMatchingKeysForTargetId(e, t) {
		return this.No.mo(t), Y.resolve();
	}
	getMatchingKeysForTargetId(e, t) {
		let n = this.No.yo(t);
		return Y.resolve(n);
	}
	containsKey(e, t) {
		return Y.resolve(this.No.containsKey(t));
	}
}, cE = class {
	constructor(e, t) {
		this.Lo = {}, this.overlays = {}, this.$o = new Ex(0), this.Uo = !1, this.Uo = !0, this.ko = new tE(), this.referenceDelegate = e(this), this.Qo = new sE(this), this.indexManager = new gT(), this.remoteDocumentCache = function(e) {
			return new aE(e);
		}((e) => this.referenceDelegate.qo(e)), this.serializer = new pT(t), this.Ko = new ET(this.serializer);
	}
	start() {
		return Promise.resolve();
	}
	shutdown() {
		return this.Uo = !1, Promise.resolve();
	}
	get started() {
		return this.Uo;
	}
	setDatabaseDeletedListener() {}
	setNetworkEnabled() {}
	getIndexManager(e) {
		return this.indexManager;
	}
	getDocumentOverlayCache(e) {
		let t = this.overlays[e.toKey()];
		return t || (t = new eE(), this.overlays[e.toKey()] = t), t;
	}
	getMutationQueue(e, t) {
		let n = this.Lo[e.toKey()];
		return n || (n = new iE(t, this.referenceDelegate), this.Lo[e.toKey()] = n), n;
	}
	getGlobalsCache() {
		return this.ko;
	}
	getTargetCache() {
		return this.Qo;
	}
	getRemoteDocumentCache() {
		return this.remoteDocumentCache;
	}
	getBundleCache() {
		return this.Ko;
	}
	runTransaction(e, t, n) {
		I("MemoryPersistence", "Starting transaction:", e);
		let r = new lE(this.$o.next());
		return this.referenceDelegate.Wo(), n(r).next((e) => this.referenceDelegate.Go(r).next(() => e)).toPromise().then((e) => (r.raiseOnCommittedEvent(), e));
	}
	jo(e, t) {
		return Y.or(Object.values(this.Lo).map((n) => () => n.containsKey(e, t)));
	}
}, lE = class extends e5 {
	constructor(e) {
		super(), this.currentSequenceNumber = e;
	}
}, uE = class e {
	constructor(e) {
		this.persistence = e, this.zo = new nE(), this.Ho = null;
	}
	static Jo(t) {
		return new e(t);
	}
	get Yo() {
		if (this.Ho) return this.Ho;
		throw L(60996);
	}
	addReference(e, t, n) {
		return this.zo.addReference(n, t), this.Yo.delete(n.toString()), Y.resolve();
	}
	removeReference(e, t, n) {
		return this.zo.removeReference(n, t), this.Yo.add(n.toString()), Y.resolve();
	}
	markPotentiallyOrphaned(e, t) {
		return this.Yo.add(t.toString()), Y.resolve();
	}
	removeTarget(e, t) {
		this.zo.mo(t.targetId).forEach((e) => this.Yo.add(e.toString()));
		let n = this.persistence.getTargetCache();
		return n.getMatchingKeysForTargetId(e, t.targetId).next((e) => {
			e.forEach((e) => this.Yo.add(e.toString()));
		}).next(() => n.removeTargetData(e, t));
	}
	Wo() {
		this.Ho = /* @__PURE__ */ new Set();
	}
	Go(e) {
		let t = this.persistence.getRemoteDocumentCache().newChangeBuffer();
		return Y.forEach(this.Yo, (n) => {
			let r = H.fromPath(n);
			return this.Zo(e, r).next((e) => {
				e || t.removeEntry(r, l6.min());
			});
		}).next(() => (this.Ho = null, t.apply(e)));
	}
	updateLimboDocument(e, t) {
		return this.Zo(e, t).next((e) => {
			e ? this.Yo.delete(t.toString()) : this.Yo.add(t.toString());
		});
	}
	qo(e) {
		return 0;
	}
	Zo(e, t) {
		return Y.or([
			() => Y.resolve(this.zo.containsKey(t)),
			() => this.persistence.getTargetCache().containsKey(e, t),
			() => this.persistence.jo(e, t)
		]);
	}
}, dE = class e {
	constructor(e, t, n, r) {
		this.targetId = e, this.fromCache = t, this.Ua = n, this.ka = r;
	}
	static Qa(t, n) {
		let r = vb(), i = vb();
		for (let e of n.docChanges) switch (e.type) {
			case 0:
				r = r.add(e.doc.key);
				break;
			case 1: i = i.add(e.doc.key);
		}
		return new e(t, n.fromCache, r, i);
	}
};
function fE(e, t) {
	return H.comparator(e.key, t.key);
}
var pE = class {
	constructor() {
		this._documentReadCount = 0;
	}
	get documentReadCount() {
		return this._documentReadCount;
	}
	incrementDocumentReadCount(e) {
		this._documentReadCount += e;
	}
}, mE = class {
	constructor() {
		this.qa = !1, this.Ka = !1, this.Wa = 100, this.Ga = ue() ? 8 : t5(v()) > 0 ? 6 : 4;
	}
	initialize(e, t) {
		this.ja = e, this.indexManager = t, this.qa = !0;
	}
	getDocumentsMatchingQuery(e, t, n, r) {
		let i = { result: null };
		return this.za(e, t).next((e) => {
			i.result = e;
		}).next(() => {
			if (!i.result) return this.Ha(e, t, r, n).next((e) => {
				i.result = e;
			});
		}).next(() => {
			if (i.result) return;
			let n = new pE();
			return this.Ja(e, t, n).next((r) => {
				if (i.result = r, this.Ka) return this.Ya(e, t, n, r.size);
			});
		}).next(() => i.result);
	}
	Ya(e, t, n, r) {
		return aT(t) ? Y.resolve() : n.documentReadCount < this.Wa ? (i0() <= y.DEBUG && I("QueryEngine", "SDK will not create cache indexes for query:", nb(t), "since it only creates cache indexes for collection contains", "more than or equal to", this.Wa, "documents"), Y.resolve()) : (i0() <= y.DEBUG && I("QueryEngine", "Query:", nb(t), "scans", n.documentReadCount, "local documents and returns", r, "documents as results."), n.documentReadCount > this.Ga * r ? (i0() <= y.DEBUG && I("QueryEngine", "The SDK decides to create cache indexes for query:", nb(t), "as using cache indexes may help improve performance."), this.indexManager.createTargetIndexes(e, E6(t))) : Y.resolve());
	}
	za(e, t) {
		if (aT(t)) return Y.resolve(null);
		let n = t;
		if (S6(n)) return Y.resolve(null);
		let r = E6(n);
		return this.indexManager.getIndexType(e, r).next((t) => t === 0 ? null : (n.limit !== null && t === 1 && (n = tb(n, null, "F"), r = E6(n)), this.indexManager.getDocumentsMatchingTarget(e, r).next((t) => {
			let i = vb(...t);
			return this.ja.getDocuments(e, i).next((t) => this.indexManager.getMinOffset(e, r).next((r) => {
				let a = this.Za(n, t);
				return this.Xa(n, a, i, r.readTime) ? this.za(e, tb(n, null, "F")) : this.eu(e, a, n, r);
			}));
		})));
	}
	Ha(e, t, n, r) {
		return (aT(t) ? function(e) {
			for (let t of e.stages) {
				if (t instanceof i9 || t instanceof a9) return !1;
				if (t instanceof r9) {
					if (t.condition instanceof d7 && t.condition._expr.name === "exists" && t.condition._expr.params[0] instanceof o7 && t.condition._expr.params[0].fieldName === S0) continue;
					return !1;
				}
			}
			return !0;
		}(t) : S6(t)) || r.isEqual(l6.min()) ? Y.resolve(null) : this.ja.getDocuments(e, n).next((i) => {
			let a = this.Za(t, i);
			return this.Xa(t, a, n, r) ? Y.resolve(null) : (i0() <= y.DEBUG && I("QueryEngine", "Re-using previous result from %s to execute query: %s", r.toString(), oT(t)), this.eu(e, a, t, f6(r, d6)).next((e) => e));
		});
	}
	Za(e, t) {
		let n, r;
		return aT(e) ? (n = new b0(fE), r = (t) => bT(e, t)) : (n = new b0(ib(e)), r = (t) => rb(e, t)), t.forEach((e, t) => {
			r(t) && (n = n.add(t));
		}), n;
	}
	Xa(e, t, n, r) {
		if (aT(e)) return e.stages.some((e) => e instanceof i9 || e instanceof a9);
		if (e.limit === null) return !1;
		if (n.size !== t.size) return !0;
		let i = e.limitType === "F" ? t.last() : t.first();
		return !!i && (i.hasPendingWrites || i.version.compareTo(r) > 0);
	}
	Ja(e, t, n) {
		return i0() <= y.DEBUG && I("QueryEngine", "Using full collection scan to execute query:", oT(t)), this.ja.getDocumentsMatchingQuery(e, t, m6.min(), n);
	}
	eu(e, t, n, r) {
		return this.ja.getDocumentsMatchingQuery(e, n, r).next((e) => (t.forEach((t) => {
			e = e.insert(t.key, t);
		}), e));
	}
}, hE = "LocalStore", gE = class {
	constructor(e, t, n, r) {
		this.persistence = e, this.tu = t, this.serializer = r, this.nu = new _0(z), this.ru = new cb((e) => lT(e), uT), this.iu = /* @__PURE__ */ new Map(), this.su = e.getRemoteDocumentCache(), this.Qo = e.getTargetCache(), this.Ko = e.getBundleCache(), this._u(n);
	}
	_u(e) {
		this.documentOverlayCache = this.persistence.getDocumentOverlayCache(e), this.indexManager = this.persistence.getIndexManager(e), this.mutationQueue = this.persistence.getMutationQueue(e, this.indexManager), this.localDocuments = new TT(this.su, this.mutationQueue, this.documentOverlayCache, this.indexManager), this.su.setIndexManager(this.indexManager), this.tu.initialize(this.localDocuments, this.indexManager);
	}
	collectGarbage(e) {
		return this.persistence.runTransaction("Collect garbage", "readwrite-primary", (t) => e.collect(t, this.nu));
	}
};
function _E(e, t, n, r) {
	return new gE(e, t, n, r);
}
async function vE(e, t) {
	let n = l0(e);
	return await n.persistence.runTransaction("Handle user change", "readonly", (e) => {
		let r;
		return n.mutationQueue.getAllMutationBatches(e).next((i) => (r = i, n._u(t), n.mutationQueue.getAllMutationBatches(e))).next((t) => {
			let i = [], a = [], o = vb();
			for (let e of r) {
				i.push(e.batchId);
				for (let t of e.mutations) o = o.add(t.key);
			}
			for (let e of t) {
				a.push(e.batchId);
				for (let t of e.mutations) o = o.add(t.key);
			}
			return n.localDocuments.getDocuments(e, o).next((e) => ({
				ou: e,
				removedBatchIds: i,
				addedBatchIds: a
			}));
		});
	});
}
var yE = class {
	constructor(e, t) {
		this.asyncQueue = e, this.onlineStateHandler = t, this.state = "Unknown", this.Iu = 0, this.Ru = null, this.Au = !0;
	}
	Vu() {
		this.Iu === 0 && (this.du("Unknown"), this.Ru = this.asyncQueue.enqueueAfterDelay("online_state_timeout", 1e4, () => (this.Ru = null, this.fu("Backend didn't respond within 10 seconds."), this.du("Offline"), Promise.resolve())));
	}
	mu(e) {
		this.state === "Online" ? this.du("Unknown") : (this.Iu++, this.Iu >= 1 && (this.pu(), this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`), this.du("Offline")));
	}
	set(e) {
		this.pu(), this.Iu = 0, e === "Online" && (this.Au = !1), this.du(e);
	}
	du(e) {
		e !== this.state && (this.state = e, this.onlineStateHandler(e));
	}
	fu(e) {
		let t = `Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;
		this.Au ? (a0(t), this.Au = !1) : I("OnlineStateTracker", t);
	}
	pu() {
		this.Ru !== null && (this.Ru.cancel(), this.Ru = null);
	}
}, bE = "RemoteStore", xE = class {
	constructor(e, t, n, r, i) {
		this.localStore = e, this.datastore = t, this.asyncQueue = n, this.remoteSyncer = {}, this.gu = [], this.yu = /* @__PURE__ */ new Map(), this.wu = /* @__PURE__ */ new Map(), this.bu = /* @__PURE__ */ new Map(), this.Su = new vT(1e3), this.xu = new vT(1001), this.vu = /* @__PURE__ */ new Set(), this.Du = [], this.Cu = i, this.Cu.nn((e) => {
			n.enqueueAndForget(async () => {
				wE(this) && (I(bE, "Restarting streams for network reachability change."), await async function(e) {
					let t = l0(e);
					t.vu.add(4), await CE(t), t.Fu.set("Unknown"), t.vu.delete(4), await SE(t);
				}(this));
			});
		}), this.Fu = new yE(n, r);
	}
};
async function SE(e) {
	if (wE(e)) for (let t of e.Du) await t(!0);
}
async function CE(e) {
	for (let t of e.Du) await t(!1);
}
function wE(e) {
	return l0(e).vu.size === 0;
}
async function TE(e, t) {
	let n = l0(e);
	t ? (n.vu.delete(2), await SE(n)) : t || (n.vu.add(2), await CE(n), n.Fu.set("Unknown"));
}
var EE = class e {
	constructor(e, t, n, r, i) {
		this.asyncQueue = e, this.timerId = t, this.targetTimeMs = n, this.op = r, this.removalCallback = i, this.deferred = new S8(), this.then = this.deferred.promise.then.bind(this.deferred.promise), this.deferred.promise.catch((e) => {});
	}
	get promise() {
		return this.deferred.promise;
	}
	static createAndSchedule(t, n, r, i, a) {
		let o = Date.now() + r, s = new e(t, n, o, i, a);
		return s.start(r), s;
	}
	start(e) {
		this.timerHandle = setTimeout(() => this.handleDelayElapsed(), e);
	}
	skipDelay() {
		return this.handleDelayElapsed();
	}
	cancel(e) {
		this.timerHandle !== null && (this.clearTimeout(), this.deferred.reject(new V(B.CANCELLED, "Operation cancelled" + (e ? ": " + e : ""))));
	}
	handleDelayElapsed() {
		this.asyncQueue.enqueueAndForget(() => this.timerHandle === null ? Promise.resolve() : (this.clearTimeout(), this.op().then((e) => this.deferred.resolve(e))));
	}
	clearTimeout() {
		this.timerHandle !== null && (this.removalCallback(this), clearTimeout(this.timerHandle), this.timerHandle = null);
	}
}, eD = class {
	constructor() {
		this.activeTargetIds = bb();
	}
	rc(e) {
		this.activeTargetIds = this.activeTargetIds.add(e);
	}
	sc(e) {
		this.activeTargetIds = this.activeTargetIds.delete(e);
	}
	nc() {
		let e = {
			activeTargetIds: this.activeTargetIds.toArray(),
			updateTimeMs: Date.now()
		};
		return JSON.stringify(e);
	}
}, tD = class {
	constructor() {
		this.Qc = new eD(), this.qc = {}, this.onlineStateHandler = null, this.sequenceNumberHandler = null;
	}
	addPendingMutation(e) {}
	updateMutationState(e, t, n) {}
	addLocalQueryTarget(e, t = !0) {
		return t && this.Qc.rc(e), this.qc[e] || "not-current";
	}
	updateQueryState(e, t, n) {
		this.qc[e] = t;
	}
	removeLocalQueryTarget(e) {
		this.Qc.sc(e);
	}
	isLocalQueryTarget(e) {
		return this.Qc.activeTargetIds.has(e);
	}
	clearQueryState(e) {
		delete this.qc[e];
	}
	getAllActiveQueryTargets() {
		return this.Qc.activeTargetIds;
	}
	isActiveQueryTarget(e) {
		return this.Qc.activeTargetIds.has(e);
	}
	start() {
		return this.Qc = new eD(), Promise.resolve();
	}
	handleUserChange(e, t, n) {}
	setOnlineState(e) {}
	shutdown() {}
	writeSequenceNumber(e) {}
	notifyBundleLoaded(e) {}
};
function nD() {
	return typeof document < "u" ? document : null;
}
var rD = class {
	constructor() {
		this.queries = iD(), this.onlineState = "Unknown", this.Yc = /* @__PURE__ */ new Set();
	}
	terminate() {
		{
			let e = this, t = new V(B.ABORTED, "Firestore shutting down"), n = l0(e), r = n.queries;
			n.queries = iD(), r.forEach((e, n) => {
				for (let e of n.zc) e.onError(t);
			});
		}
	}
};
function iD() {
	return new cb((e) => sT(e), cT);
}
var aD;
{
	let e = aD ||= {};
	e.Default = "default", e.Cache = "cache";
}
var oD = "SyncEngine", sD = class {
	constructor(e, t, n, r, i, a) {
		this.localStore = e, this.remoteStore = t, this.eventManager = n, this.sharedClientState = r, this.currentUser = i, this.maxConcurrentLimboResolutions = a, this.Fl = {}, this.Ol = new cb((e) => sT(e), cT), this.Ml = /* @__PURE__ */ new Map(), this.Nl = /* @__PURE__ */ new Set(), this.Bl = new _0(H.comparator), this.Ll = /* @__PURE__ */ new Map(), this.$l = new nE(), this.Ul = {}, this.kl = /* @__PURE__ */ new Map(), this.Ql = vT.j_(), this.onlineState = "Unknown", this.ql = void 0;
	}
	get isPrimaryClient() {
		return !0 === this.ql;
	}
};
function cD(e, t, n) {
	let r = l0(e);
	if (r.isPrimaryClient && n === 0 || !r.isPrimaryClient && n === 1) {
		let e = [];
		r.Ol.forEach((n, r) => {
			let i = r.view.Zc(t);
			i.snapshot && e.push(i.snapshot);
		}), function(e, t) {
			let n = l0(e);
			n.onlineState = t;
			let r = !1;
			n.queries.forEach((e, n) => {
				for (let e of n.zc) e.Zc(t) && (r = !0);
			}), r && n.Yc.forEach((e) => {
				e.next();
			});
		}(r.eventManager, t), e.length && r.Fl.yr(e), r.onlineState = t, r.isPrimaryClient && r.sharedClientState.setOnlineState(t);
	}
}
async function lD(e, t, n) {
	let r = l0(e), i = [], a = [], o = [];
	r.Ol.isEmpty() || (r.Ol.forEach((e, s) => {
		o.push(r.Kl(s, t, n).then((e) => {
			if ((e || n) && r.isPrimaryClient) {
				let t = e ? !e.fromCache : n?.targetChanges.get(s.targetId)?.current;
				r.sharedClientState.updateQueryState(s.targetId, t ? "current" : "not-current");
			}
			if (e) {
				i.push(e);
				let t = dE.Qa(s.targetId, e);
				a.push(t);
			}
		}));
	}), await Promise.all(o), r.Fl.yr(i), await async function(e, t) {
		let n = l0(e);
		try {
			await n.persistence.runTransaction("notifyLocalViewChanges", "readwrite", (e) => Y.forEach(t, (t) => Y.forEach(t.Ua, (r) => n.persistence.referenceDelegate.addReference(e, t.targetId, r)).next(() => Y.forEach(t.ka, (r) => n.persistence.referenceDelegate.removeReference(e, t.targetId, r)))));
		} catch (e) {
			if (!n5(e)) throw e;
			I(hE, "Failed to update sequence numbers: " + e);
		}
		for (let e of t) {
			let t = e.targetId;
			if (!e.fromCache) {
				let e = n.nu.get(t), r = e.snapshotVersion, i = e.withLastLimboFreeSnapshotVersion(r);
				n.nu = n.nu.insert(t, i);
			}
		}
	}(r.localStore, a));
}
async function uD(e, t) {
	let n = l0(e);
	if (!n.currentUser.isEqual(t)) {
		I(oD, "User change. New user:", t.toKey());
		let e = await vE(n.localStore, t);
		n.currentUser = t, function(e, t) {
			e.kl.forEach((e) => {
				e.forEach((e) => {
					e.reject(new V(B.CANCELLED, t));
				});
			}), e.kl.clear();
		}(n, "'waitForPendingWrites' promise is rejected due to a user change."), n.sharedClientState.handleUserChange(t, e.removedBatchIds, e.addedBatchIds), await lD(n, e.ou);
	}
}
var dD = class {
	constructor() {
		this.kind = "memory", this.synchronizeTabs = !1;
	}
	async initialize(e) {
		this.serializer = u8(e.databaseInfo.databaseId), this.sharedClientState = this.zl(e), this.persistence = this.Hl(e), await this.persistence.start(), this.localStore = this.Jl(e), this.gcScheduler = this.Yl(e, this.localStore), this.indexBackfillerScheduler = this.Zl(e, this.localStore);
	}
	Yl(e, t) {
		return null;
	}
	Zl(e, t) {
		return null;
	}
	Jl(e) {
		return _E(this.persistence, new mE(), e.initialUser, this.serializer);
	}
	Hl(e) {
		return new cE(uE.Jo, this.serializer);
	}
	zl(e) {
		return new tD();
	}
	async terminate() {
		this.gcScheduler?.stop(), this.indexBackfillerScheduler?.stop(), this.sharedClientState.shutdown(), await this.persistence.shutdown();
	}
};
dD.provider = { build: () => new dD() };
var fD = class {
	async initialize(e, t) {
		this.localStore || (this.localStore = e.localStore, this.sharedClientState = e.sharedClientState, this.datastore = this.createDatastore(t), this.remoteStore = this.createRemoteStore(t), this.eventManager = this.createEventManager(t), this.syncEngine = this.createSyncEngine(t, !e.synchronizeTabs), this.sharedClientState.onlineStateHandler = (e) => cD(this.syncEngine, e, 1), this.remoteStore.remoteSyncer.handleCredentialChange = uD.bind(null, this.syncEngine), await TE(this.remoteStore, this.syncEngine.isPrimaryClient));
	}
	createEventManager(e) {
		return new rD();
	}
	createDatastore(e) {
		let t = u8(e.databaseInfo.databaseId), n = _x(e.databaseInfo);
		return xx(e.authCredentials, e.appCheckCredentials, n, t);
	}
	createRemoteStore(e) {
		return function(e, t, n, r, i) {
			return new xE(e, t, n, r, i);
		}(this.localStore, this.datastore, e.asyncQueue, (e) => cD(this.syncEngine, e, 0), sx.En() ? new sx() : new ax());
	}
	createSyncEngine(e, t) {
		return function(e, t, n, r, i, a, o) {
			let s = new sD(e, t, n, r, i, a);
			return o && (s.ql = !0), s;
		}(this.localStore, this.remoteStore, this.eventManager, this.sharedClientState, e.initialUser, e.maxConcurrentLimboResolutions, t);
	}
	async terminate() {
		await async function(e) {
			let t = l0(e);
			I(bE, "RemoteStore shutting down."), t.vu.add(5), await CE(t), t.Cu.shutdown(), t.Fu.set("Unknown");
		}(this.remoteStore), this.datastore?.terminate(), this.eventManager?.terminate();
	}
};
fD.provider = { build: () => new fD() };
var pD = class {
	constructor(e, t, n, r, i) {
		this._firestore = e, this._userDataWriter = t, this._key = n, this._document = r, this._converter = i;
	}
	get id() {
		return this._key.path.lastSegment();
	}
	get ref() {
		return new u5(this._firestore, this._converter, this._key);
	}
	exists() {
		return this._document !== null;
	}
	data() {
		if (this._document) {
			if (this._converter) {
				let e = new mD(this._firestore, this._userDataWriter, this._key, this._document, null);
				return this._converter.fromFirestore(e);
			}
			return this._userDataWriter.convertValue(this._document.data.value);
		}
	}
	_fieldsProto() {
		return this._document?.data.clone().value.mapValue.fields ?? void 0;
	}
	get(e) {
		if (this._document) {
			let t = this._document.data.field(b5("DocumentSnapshot.get", e));
			if (t !== null) return this._userDataWriter.convertValue(t);
		}
	}
}, mD = class extends pD {
	data() {
		return super.data();
	}
}, hD = "AsyncQueue", gD = class {
	constructor(e = Promise.resolve()) {
		this.oE = [], this.aE = !1, this.uE = [], this.cE = null, this.lE = !1, this.EE = !1, this.hE = [], this.ar = new vx(this, "async_queue_retry"), this.TE = () => {
			let e = nD();
			e && I(hD, "Visibility state changed to " + e.visibilityState), this.ar.er();
		}, this.PE = e;
		let t = nD();
		t && typeof t.addEventListener == "function" && t.addEventListener("visibilitychange", this.TE);
	}
	get isShuttingDown() {
		return this.aE;
	}
	enqueueAndForget(e) {
		this.enqueue(e);
	}
	enqueueAndForgetEvenWhileRestricted(e) {
		this.IE(), this.RE(e);
	}
	enterRestrictedMode(e) {
		if (!this.aE) {
			this.aE = !0, this.EE = e || !1;
			let t = nD();
			t && typeof t.removeEventListener == "function" && t.removeEventListener("visibilitychange", this.TE);
		}
	}
	enqueue(e) {
		if (this.IE(), this.aE) return new Promise(() => {});
		let t = new S8();
		return this.RE(() => this.aE && this.EE ? Promise.resolve() : (e().then(t.resolve, t.reject), t.promise)).then(() => t.promise);
	}
	enqueueRetryable(e) {
		this.enqueueAndForget(() => (this.oE.push(e), this.AE()));
	}
	async AE() {
		if (this.oE.length !== 0) {
			try {
				await this.oE[0](), this.oE.shift(), this.ar.reset();
			} catch (e) {
				if (!n5(e)) throw e;
				I(hD, "Operation failed with retryable error: " + e);
			}
			this.oE.length > 0 && this.ar.Zn(() => this.AE());
		}
	}
	RE(e) {
		let t = this.PE.then(() => (this.lE = !0, e().catch((e) => {
			throw this.cE = e, this.lE = !1, a0("INTERNAL UNHANDLED ERROR: ", _D(e)), e;
		}).then((e) => (this.lE = !1, e))));
		return this.PE = t, t;
	}
	enqueueAfterDelay(e, t, n) {
		this.IE(), this.hE.indexOf(e) > -1 && (t = 0);
		let r = EE.createAndSchedule(this, e, t, n, (e) => this.VE(e));
		return this.uE.push(r), r;
	}
	IE() {
		this.cE && L(47125, { dE: _D(this.cE) });
	}
	verifyOperationInProgress() {}
	async fE() {
		let e;
		do
			await (e = this.PE);
		while (e !== this.PE);
	}
	mE(e) {
		for (let t of this.uE) if (t.timerId === e) return !0;
		return !1;
	}
	pE(e) {
		return this.fE().then(() => {
			this.uE.sort((e, t) => e.targetTimeMs - t.targetTimeMs);
			for (let t of this.uE) if (t.skipDelay(), e !== "all" && t.timerId === e) break;
			return this.fE();
		});
	}
	gE(e) {
		this.hE.push(e);
	}
	VE(e) {
		let t = this.uE.indexOf(e);
		this.uE.splice(t, 1);
	}
};
function _D(e) {
	let t = e.message || "";
	return e.stack && (t = e.stack.includes(e.message) ? e.stack : e.message + "\n" + e.stack), t;
}
var vD = class extends s5 {
	constructor(e, t, n, r) {
		super(e, t, n, r), this.type = "firestore", this._queue = new gD(), this._persistenceKey = r?.name || "[DEFAULT]";
	}
	async _terminate() {
		if (this._firestoreClient) {
			let e = this._firestoreClient.terminate();
			this._queue = new gD(e), this._firestoreClient = void 0, await e;
		}
	}
}, yD = class {
	constructor(e, t) {
		this.hasPendingWrites = e, this.fromCache = t;
	}
	isEqual(e) {
		return this.hasPendingWrites === e.hasPendingWrites && this.fromCache === e.fromCache;
	}
}, bD = class e extends pD {
	constructor(e, t, n, r, i, a) {
		super(e, t, n, r, a), this._firestore = e, this._firestoreImpl = e, this.metadata = i;
	}
	exists() {
		return super.exists();
	}
	data(e = {}) {
		if (this._document) {
			if (this._converter) {
				let t = new xD(this._firestore, this._userDataWriter, this._key, this._document, this.metadata, null);
				return this._converter.fromFirestore(t, e);
			}
			return this._userDataWriter.convertValue(this._document.data.value, e.serverTimestamps);
		}
	}
	get(e, t = {}) {
		if (this._document) {
			let n = this._document.data.field(b5("DocumentSnapshot.get", e));
			if (n !== null) return this._userDataWriter.convertValue(n, t.serverTimestamps);
		}
	}
	toJSON() {
		if (this.metadata.hasPendingWrites) throw new V(B.FAILED_PRECONDITION, "DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");
		let t = this._document, n = {};
		return n.type = e._jsonSchemaVersion, n.bundle = "", n.bundleSource = "DocumentSnapshot", n.bundleName = this._key.toString(), t && t.isValidDocument() && t.isFoundDocument() && (this._userDataWriter.convertObjectMap(t.data.value.mapValue.fields, "previous"), n.bundle = (this._firestore, this.ref.path, "NOT SUPPORTED")), n;
	}
};
bD._jsonSchemaVersion = "firestore/documentSnapshot/1.0", bD._jsonSchema = {
	type: U("string", bD._jsonSchemaVersion),
	bundleSource: U("string", "DocumentSnapshot"),
	bundleName: U("string"),
	bundle: U("string")
};
var xD = class extends bD {
	data(e = {}) {
		return super.data(e);
	}
}, SD = class e {
	constructor(e, t, n, r) {
		this._firestore = e, this._userDataWriter = t, this._snapshot = r, this.metadata = new yD(r.hasPendingWrites, r.fromCache), this.query = n;
	}
	get docs() {
		let e = [];
		return this.forEach((t) => e.push(t)), e;
	}
	get size() {
		return this._snapshot.docs.size;
	}
	get empty() {
		return this.size === 0;
	}
	forEach(e, t) {
		this._snapshot.docs.forEach((n) => {
			e.call(t, new xD(this._firestore, this._userDataWriter, n.key, n, new yD(this._snapshot.mutatedKeys.has(n.key), this._snapshot.fromCache), this.query.converter));
		});
	}
	docChanges(e = {}) {
		let t = !!e.includeMetadataChanges;
		if (t && this._snapshot.excludesMetadataChanges) throw new V(B.INVALID_ARGUMENT, "To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");
		return this._cachedChanges && this._cachedChangesIncludeMetadataChanges === t || (this._cachedChanges = function(e, t) {
			if (e._snapshot.oldDocs.isEmpty()) {
				let t = 0;
				return e._snapshot.docChanges.map((n) => {
					aT(e._snapshot.query) ? ST(e._snapshot.query) : e.query._query;
					let r = new xD(e._firestore, e._userDataWriter, n.doc.key, n.doc, new yD(e._snapshot.mutatedKeys.has(n.doc.key), e._snapshot.fromCache), e.query.converter);
					return n.doc, {
						type: "added",
						doc: r,
						oldIndex: -1,
						newIndex: t++
					};
				});
			}
			{
				let n = e._snapshot.oldDocs;
				return e._snapshot.docChanges.filter((e) => t || e.type !== 3).map((t) => {
					let r = new xD(e._firestore, e._userDataWriter, t.doc.key, t.doc, new yD(e._snapshot.mutatedKeys.has(t.doc.key), e._snapshot.fromCache), e.query.converter), i = -1, a = -1;
					return t.type !== 0 && (i = n.indexOf(t.doc.key), n = n.delete(t.doc.key)), t.type !== 1 && (n = n.add(t.doc), a = n.indexOf(t.doc.key)), {
						type: CD(t.type),
						doc: r,
						oldIndex: i,
						newIndex: a
					};
				});
			}
		}(this, t), this._cachedChangesIncludeMetadataChanges = t), this._cachedChanges;
	}
	toJSON() {
		if (this.metadata.hasPendingWrites) throw new V(B.FAILED_PRECONDITION, "QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");
		let t = {};
		t.type = e._jsonSchemaVersion, t.bundleSource = "QuerySnapshot", t.bundleName = d0.newId(), this._firestore._databaseId.database, this._firestore._databaseId.projectId;
		let n = [], r = [], i = [];
		return this.docs.forEach((e) => {
			e._document !== null && (n.push(e._document), r.push(this._userDataWriter.convertObjectMap(e._document.data.value.mapValue.fields, "previous")), i.push(e.ref.path));
		}), t.bundle = (this._firestore, this.query._query, t.bundleName, "NOT SUPPORTED"), t;
	}
};
function CD(e) {
	switch (e) {
		case 0: return "added";
		case 2:
		case 3: return "modified";
		case 1: return "removed";
		default: return L(61501, { type: e });
	}
}
SD._jsonSchemaVersion = "firestore/querySnapshot/1.0", SD._jsonSchema = {
	type: U("string", SD._jsonSchemaVersion),
	bundleSource: U("string", "QuerySnapshot"),
	bundleName: U("string"),
	bundle: U("string")
};
// node_modules/@firebase/firestore/dist/index.esm.js
var wD = "@firebase/firestore", TD = "4.21.0";
(function(e, t = !0) {
	(function(e) {
		n0 = e;
	})(Tn), bn(new rt("firestore", (e, { instanceIdentifier: n, options: r }) => {
		let i = e.getProvider("app").getImmediate(), a = new vD(new E8(e.getProvider("auth-internal")), new rx(i, e.getProvider("app-check-internal")), function(e, t) {
			if (!Object.prototype.hasOwnProperty.apply(e.options, ["projectId"])) throw new V(B.INVALID_ARGUMENT, "\"projectId\" not provided in firebase.initializeApp.");
			return new Ev(e.options.projectId, t);
		}(i, n), i);
		return r = {
			useFetchStreams: t,
			...r
		}, a._setSettings(r), a;
	}, "PUBLIC").setMultipleInstances(!0)), tr(wD, TD, e), tr(wD, TD, "esm2020");
})();
// shared/firebase.ts
var ED = {
	BASE_URL: "/",
	DEV: !1,
	MODE: "production",
	PROD: !0,
	SSR: !1,
	VITE_FIREBASE_API_KEY: "AIzaSyBFcnBIn-nCMeUaXUSLFV7srhBxYvyb55g",
	VITE_FIREBASE_AUTH_DOMAIN: "dusmesakin-prod.firebaseapp.com",
	VITE_FIREBASE_PROJECT_ID: "dusmesakin-prod",
	VITE_FIREBASE_STORAGE_BUCKET: "dusmesakin-prod.firebasestorage.app"
}, eO = ["localhost", "127.0.0.1"].includes(location.hostname), tO = !ED.VITE_FIREBASE_API_KEY && eO;
tO || ED.VITE_FIREBASE_API_KEY;
var nO = En(ED.VITE_FIREBASE_API_KEY ? {
	apiKey: ED.VITE_FIREBASE_API_KEY,
	authDomain: ED.VITE_FIREBASE_AUTH_DOMAIN,
	projectId: ED.VITE_FIREBASE_PROJECT_ID,
	storageBucket: ED.VITE_FIREBASE_STORAGE_BUCKET
} : {
	apiKey: "demo",
	projectId: "demo-dusmesakin",
	storageBucket: "demo-dusmesakin.appspot.com"
}), rO = function(e = er()) {
	let t = xn(e, "auth");
	if (t.isInitialized()) return t.getImmediate();
	let n = ls(e, {
		popupRedirectResolver: nf,
		persistence: [
			su,
			el,
			nl
		]
	}), r = ie("authTokenSyncURL");
	if (r && typeof isSecureContext == "boolean" && isSecureContext) {
		let e = new URL(r, location.origin);
		if (location.origin === e.origin) {
			let t = uf(e.toString());
			(function(e, t, n) {
				return et(e).beforeAuthStateChanged(t, n);
			})(n, t, () => t(n.currentUser)), function(e, t, n, r) {
				return et(e).onIdTokenChanged(t, n, r);
			}(n, (e) => t(e));
		}
	}
	let i = te("auth");
	return i && us(n, `http://${i}`), n;
}(nO), iO = function(e = er(), t) {
	e = et(e);
	let n = xn(e, xm).getImmediate({ identifier: t }), r = ne("storage");
	return r && Sm(n, ...r), n;
}(nO), aO = function(e, t) {
	let n = typeof e == "object" ? e : er(), r = typeof e == "string" ? e : Tv, i = xn(n, "firestore").getImmediate({ identifier: r });
	if (!i._initialized) {
		let e = ne("firestore");
		e && c5(i, ...e);
	}
	return i;
}(nO), oO = function(e = er(), t = Sf) {
	let n = xn(et(e), gf).getImmediate({ identifier: t }), r = ne("functions");
	return r && fp(n, ...r), n;
}(nO, "europe-west1");
tO && (us(rO, "http://127.0.0.1:19099", { disableWarnings: !0 }), fp(oO, "127.0.0.1", 15001), Sm(iO, "127.0.0.1", 19199), c5(aO, "127.0.0.1", 18080));
async function sO(e, t = {}) {
	return (await function(e, t, n) {
		return Ef(et(e), t, n);
	}(oO, e)(t)).data;
}
// magaza/hesap.ts
var cO = {
	"auth/invalid-credential": "E-posta ya da parola yanlış.",
	"auth/invalid-email": "E-posta adresi geçersiz.",
	"auth/missing-email": "Önce e-postanızı yazın.",
	"auth/email-already-in-use": "Bu e-posta ile hesap var. Giriş yapın ya da parolanızı sıfırlayın.",
	"auth/weak-password": "Parola en az 6 karakter olmalı.",
	"auth/too-many-requests": "Çok fazla deneme. Biraz sonra yeniden deneyin.",
	"auth/network-request-failed": "İnternet bağlantısı yok.",
	"functions/internal": "Sunucuya ulaşılamadı. Biraz sonra yeniden deneyin.",
	"functions/unavailable": "Sunucuya ulaşılamadı. Biraz sonra yeniden deneyin."
};
async function lO(e) {
	try {
		return await e;
	} catch (e) {
		let t = e;
		throw Error(cO[t.code ?? ""] ?? t.message);
	}
}
var uO = (e) => function(e, t, n, r) {
	return et(e).onAuthStateChanged(t, n, r);
}(rO, (t) => e(t && !t.isAnonymous ? t.email : null)), dO = (e, t) => lO(function(e, t, n) {
	return Sn(e.app) ? Promise.reject(oi(e)) : _c(et(e), nc.credential(t, n)).catch(async (t) => {
		throw t.code === "auth/password-does-not-meet-requirements" && yc(e), t;
	});
}(rO, e, t)), fO = (e, t) => lO(xc(rO, e, t)), pO = (e) => lO(bc(rO, e)), mO = () => function(e) {
	return et(e).signOut();
}(rO), hO = (e) => lO(sO("magaza", e));
export { hO as cagir, mO as cik, dO as gir, uO as izle, fO as kaydol, pO as sifirla };
