(() => {
  var gv = Object.create;
  var o1 = Object.defineProperty;
  var bv = Object.getOwnPropertyDescriptor;
  var pv = Object.getOwnPropertyNames;
  var Sv = Object.getPrototypeOf,
    Mv = Object.prototype.hasOwnProperty;
  var xe = (t, l) => () => (
    l || t((l = { exports: {} }).exports, l),
    l.exports
  );
  var xv = (t, l, e, a) => {
    if ((l && typeof l == "object") || typeof l == "function")
      for (let n of pv(l))
        !Mv.call(t, n) &&
          n !== e &&
          o1(t, n, {
            get: () => l[n],
            enumerable: !(a = bv(l, n)) || a.enumerable,
          });
    return t;
  };
  var fa = (t, l, e) => (
    (e = t != null ? gv(Sv(t)) : {}),
    xv(
      l || !t || !t.__esModule
        ? o1(e, "default", { value: t, enumerable: !0 })
        : e,
      t,
    )
  );
  var b1 = xe((Rt) => {
    "use strict";
    function E0(t, l) {
      var e = t.length;
      t.push(l);
      t: for (; 0 < e;) {
        var a = (e - 1) >>> 1,
          n = t[a];
        if (0 < sc(n, l)) ((t[a] = l), (t[e] = n), (e = a));
        else break t;
      }
    }
    function Te(t) {
      return t.length === 0 ? null : t[0];
    }
    function hc(t) {
      if (t.length === 0) return null;
      var l = t[0],
        e = t.pop();
      if (e !== l) {
        t[0] = e;
        t: for (var a = 0, n = t.length, u = n >>> 1; a < u;) {
          var i = 2 * (a + 1) - 1,
            o = t[i],
            f = i + 1,
            d = t[f];
          if (0 > sc(o, e))
            f < n && 0 > sc(d, o)
              ? ((t[a] = d), (t[f] = e), (a = f))
              : ((t[a] = o), (t[i] = e), (a = i));
          else if (f < n && 0 > sc(d, e)) ((t[a] = d), (t[f] = e), (a = f));
          else break t;
        }
      }
      return l;
    }
    function sc(t, l) {
      var e = t.sortIndex - l.sortIndex;
      return e !== 0 ? e : t.id - l.id;
    }
    Rt.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((f1 = performance),
        (Rt.unstable_now = function () {
          return f1.now();
        }))
      : ((M0 = Date),
        (r1 = M0.now()),
        (Rt.unstable_now = function () {
          return M0.now() - r1;
        }));
    var f1,
      M0,
      r1,
      je = [],
      ra = [],
      Tv = 1,
      kl = null,
      yl = 3,
      z0 = !1,
      Lu = !1,
      Zu = !1,
      O0 = !1,
      h1 = typeof setTimeout == "function" ? setTimeout : null,
      m1 = typeof clearTimeout == "function" ? clearTimeout : null,
      s1 = typeof setImmediate < "u" ? setImmediate : null;
    function dc(t) {
      for (var l = Te(ra); l !== null;) {
        if (l.callback === null) hc(ra);
        else if (l.startTime <= t)
          (hc(ra), (l.sortIndex = l.expirationTime), E0(je, l));
        else break;
        l = Te(ra);
      }
    }
    function C0(t) {
      if (((Zu = !1), dc(t), !Lu))
        if (Te(je) !== null) ((Lu = !0), Yn || ((Yn = !0), Bn()));
        else {
          var l = Te(ra);
          l !== null && A0(C0, l.startTime - t);
        }
    }
    var Yn = !1,
      Ku = -1,
      y1 = 5,
      v1 = -1;
    function g1() {
      return O0 ? !0 : !(Rt.unstable_now() - v1 < y1);
    }
    function x0() {
      if (((O0 = !1), Yn)) {
        var t = Rt.unstable_now();
        v1 = t;
        var l = !0;
        try {
          t: {
            ((Lu = !1), Zu && ((Zu = !1), m1(Ku), (Ku = -1)), (z0 = !0));
            var e = yl;
            try {
              l: {
                for (
                  dc(t), kl = Te(je);
                  kl !== null && !(kl.expirationTime > t && g1());
                ) {
                  var a = kl.callback;
                  if (typeof a == "function") {
                    ((kl.callback = null), (yl = kl.priorityLevel));
                    var n = a(kl.expirationTime <= t);
                    if (((t = Rt.unstable_now()), typeof n == "function")) {
                      ((kl.callback = n), dc(t), (l = !0));
                      break l;
                    }
                    (kl === Te(je) && hc(je), dc(t));
                  } else hc(je);
                  kl = Te(je);
                }
                if (kl !== null) l = !0;
                else {
                  var u = Te(ra);
                  (u !== null && A0(C0, u.startTime - t), (l = !1));
                }
              }
              break t;
            } finally {
              ((kl = null), (yl = e), (z0 = !1));
            }
            l = void 0;
          }
        } finally {
          l ? Bn() : (Yn = !1);
        }
      }
    }
    var Bn;
    typeof s1 == "function"
      ? (Bn = function () {
          s1(x0);
        })
      : typeof MessageChannel < "u"
        ? ((T0 = new MessageChannel()),
          (d1 = T0.port2),
          (T0.port1.onmessage = x0),
          (Bn = function () {
            d1.postMessage(null);
          }))
        : (Bn = function () {
            h1(x0, 0);
          });
    var T0, d1;
    function A0(t, l) {
      Ku = h1(function () {
        t(Rt.unstable_now());
      }, l);
    }
    Rt.unstable_IdlePriority = 5;
    Rt.unstable_ImmediatePriority = 1;
    Rt.unstable_LowPriority = 4;
    Rt.unstable_NormalPriority = 3;
    Rt.unstable_Profiling = null;
    Rt.unstable_UserBlockingPriority = 2;
    Rt.unstable_cancelCallback = function (t) {
      t.callback = null;
    };
    Rt.unstable_forceFrameRate = function (t) {
      0 > t || 125 < t
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (y1 = 0 < t ? Math.floor(1e3 / t) : 5);
    };
    Rt.unstable_getCurrentPriorityLevel = function () {
      return yl;
    };
    Rt.unstable_next = function (t) {
      switch (yl) {
        case 1:
        case 2:
        case 3:
          var l = 3;
          break;
        default:
          l = yl;
      }
      var e = yl;
      yl = l;
      try {
        return t();
      } finally {
        yl = e;
      }
    };
    Rt.unstable_requestPaint = function () {
      O0 = !0;
    };
    Rt.unstable_runWithPriority = function (t, l) {
      switch (t) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          t = 3;
      }
      var e = yl;
      yl = t;
      try {
        return l();
      } finally {
        yl = e;
      }
    };
    Rt.unstable_scheduleCallback = function (t, l, e) {
      var a = Rt.unstable_now();
      switch (
        (typeof e == "object" && e !== null
          ? ((e = e.delay), (e = typeof e == "number" && 0 < e ? a + e : a))
          : (e = a),
        t)
      ) {
        case 1:
          var n = -1;
          break;
        case 2:
          n = 250;
          break;
        case 5:
          n = 1073741823;
          break;
        case 4:
          n = 1e4;
          break;
        default:
          n = 5e3;
      }
      return (
        (n = e + n),
        (t = {
          id: Tv++,
          callback: l,
          priorityLevel: t,
          startTime: e,
          expirationTime: n,
          sortIndex: -1,
        }),
        e > a
          ? ((t.sortIndex = e),
            E0(ra, t),
            Te(je) === null &&
              t === Te(ra) &&
              (Zu ? (m1(Ku), (Ku = -1)) : (Zu = !0), A0(C0, e - a)))
          : ((t.sortIndex = n),
            E0(je, t),
            Lu || z0 || ((Lu = !0), Yn || ((Yn = !0), Bn()))),
        t
      );
    };
    Rt.unstable_shouldYield = g1;
    Rt.unstable_wrapCallback = function (t) {
      var l = yl;
      return function () {
        var e = yl;
        yl = l;
        try {
          return t.apply(this, arguments);
        } finally {
          yl = e;
        }
      };
    };
  });
  var S1 = xe((t3, p1) => {
    "use strict";
    p1.exports = b1();
  });
  var H1 = xe((I) => {
    "use strict";
    var R0 = Symbol.for("react.transitional.element"),
      Ev = Symbol.for("react.portal"),
      zv = Symbol.for("react.fragment"),
      Ov = Symbol.for("react.strict_mode"),
      Cv = Symbol.for("react.profiler"),
      Av = Symbol.for("react.consumer"),
      Nv = Symbol.for("react.context"),
      _v = Symbol.for("react.forward_ref"),
      Rv = Symbol.for("react.suspense"),
      Dv = Symbol.for("react.memo"),
      z1 = Symbol.for("react.lazy"),
      Hv = Symbol.for("react.activity"),
      Uv = Symbol.for("react.view_transition"),
      M1 = Symbol.iterator;
    function Bv(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (M1 && t[M1]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var O1 = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      C1 = Object.assign,
      A1 = {};
    function wn(t, l, e) {
      ((this.props = t),
        (this.context = l),
        (this.refs = A1),
        (this.updater = e || O1));
    }
    wn.prototype.isReactComponent = {};
    wn.prototype.setState = function (t, l) {
      if (typeof t != "object" && typeof t != "function" && t != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, t, l, "setState");
    };
    wn.prototype.forceUpdate = function (t) {
      this.updater.enqueueForceUpdate(this, t, "forceUpdate");
    };
    function N1() {}
    N1.prototype = wn.prototype;
    function D0(t, l, e) {
      ((this.props = t),
        (this.context = l),
        (this.refs = A1),
        (this.updater = e || O1));
    }
    var H0 = (D0.prototype = new N1());
    H0.constructor = D0;
    C1(H0, wn.prototype);
    H0.isPureReactComponent = !0;
    var x1 = Array.isArray;
    function _0() {}
    var zt = { H: null, A: null, T: null, S: null },
      _1 = Object.prototype.hasOwnProperty;
    function U0(t, l, e) {
      var a = e.ref;
      return {
        $$typeof: R0,
        type: t,
        key: l,
        ref: a !== void 0 ? a : null,
        props: e,
      };
    }
    function Yv(t, l) {
      return U0(t.type, l, t.props);
    }
    function B0(t) {
      return typeof t == "object" && t !== null && t.$$typeof === R0;
    }
    function qv(t) {
      var l = { "=": "=0", ":": "=2" };
      return (
        "$" +
        t.replace(/[=:]/g, function (e) {
          return l[e];
        })
      );
    }
    var T1 = /\/+/g;
    function N0(t, l) {
      return typeof t == "object" && t !== null && t.key != null
        ? qv("" + t.key)
        : l.toString(36);
    }
    function wv(t) {
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw t.reason;
        default:
          switch (
            (typeof t.status == "string"
              ? t.then(_0, _0)
              : ((t.status = "pending"),
                t.then(
                  function (l) {
                    t.status === "pending" &&
                      ((t.status = "fulfilled"), (t.value = l));
                  },
                  function (l) {
                    t.status === "pending" &&
                      ((t.status = "rejected"), (t.reason = l));
                  },
                )),
            t.status)
          ) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw t.reason;
          }
      }
      throw t;
    }
    function qn(t, l, e, a, n) {
      var u = typeof t;
      (u === "undefined" || u === "boolean") && (t = null);
      var i = !1;
      if (t === null) i = !0;
      else
        switch (u) {
          case "bigint":
          case "string":
          case "number":
            i = !0;
            break;
          case "object":
            switch (t.$$typeof) {
              case R0:
              case Ev:
                i = !0;
                break;
              case z1:
                return ((i = t._init), qn(i(t._payload), l, e, a, n));
            }
        }
      if (i)
        return (
          (n = n(t)),
          (i = a === "" ? "." + N0(t, 0) : a),
          x1(n)
            ? ((e = ""),
              i != null && (e = i.replace(T1, "$&/") + "/"),
              qn(n, l, e, "", function (d) {
                return d;
              }))
            : n != null &&
              (B0(n) &&
                (n = Yv(
                  n,
                  e +
                    (n.key == null || (t && t.key === n.key)
                      ? ""
                      : ("" + n.key).replace(T1, "$&/") + "/") +
                    i,
                )),
              l.push(n)),
          1
        );
      i = 0;
      var o = a === "" ? "." : a + ":";
      if (x1(t))
        for (var f = 0; f < t.length; f++)
          ((a = t[f]), (u = o + N0(a, f)), (i += qn(a, l, e, u, n)));
      else if (((f = Bv(t)), typeof f == "function"))
        for (t = f.call(t), f = 0; !(a = t.next()).done;)
          ((a = a.value), (u = o + N0(a, f++)), (i += qn(a, l, e, u, n)));
      else if (u === "object") {
        if (typeof t.then == "function") return qn(wv(t), l, e, a, n);
        throw (
          (l = String(t)),
          Error(
            "Objects are not valid as a React child (found: " +
              (l === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : l) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return i;
    }
    function mc(t, l, e) {
      if (t == null) return t;
      var a = [],
        n = 0;
      return (
        qn(t, a, "", "", function (u) {
          return l.call(e, u, n++);
        }),
        a
      );
    }
    function Gv(t) {
      if (t._status === -1) {
        var l = t._result,
          e = l();
        (e.then(
          function (a) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 1),
              (t._result = a),
              e.status === void 0 && ((e.status = "fulfilled"), (e.value = a)));
          },
          function (a) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 2),
              (t._result = a),
              e.status === void 0 && ((e.status = "rejected"), (e.reason = a)));
          },
        ),
          t._status === -1 && ((t._status = 0), (t._result = e)));
      }
      if (t._status === 1) return t._result.default;
      throw t._result;
    }
    var E1 =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var l = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(l)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          };
    function R1(t) {
      var l = zt.T,
        e = {};
      ((e.types = l !== null ? l.types : null), (zt.T = e));
      try {
        var a = t(),
          n = zt.S;
        (n !== null && n(e, a),
          typeof a == "object" &&
            a !== null &&
            typeof a.then == "function" &&
            a.then(_0, E1));
      } catch (u) {
        E1(u);
      } finally {
        (l !== null && e.types !== null && (l.types = e.types), (zt.T = l));
      }
    }
    function D1(t) {
      var l = zt.T;
      if (l !== null) {
        var e = l.types;
        e === null ? (l.types = [t]) : e.indexOf(t) === -1 && e.push(t);
      } else R1(D1.bind(null, t));
    }
    var jv = {
      map: mc,
      forEach: function (t, l, e) {
        mc(
          t,
          function () {
            l.apply(this, arguments);
          },
          e,
        );
      },
      count: function (t) {
        var l = 0;
        return (
          mc(t, function () {
            l++;
          }),
          l
        );
      },
      toArray: function (t) {
        return (
          mc(t, function (l) {
            return l;
          }) || []
        );
      },
      only: function (t) {
        if (!B0(t))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return t;
      },
    };
    I.Activity = Hv;
    I.Children = jv;
    I.Component = wn;
    I.Fragment = zv;
    I.Profiler = Cv;
    I.PureComponent = D0;
    I.StrictMode = Ov;
    I.Suspense = Rv;
    I.ViewTransition = Uv;
    I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = zt;
    I.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (t) {
        return zt.H.useMemoCache(t);
      },
    };
    I.addTransitionType = D1;
    I.cache = function (t) {
      return function () {
        return t.apply(null, arguments);
      };
    };
    I.cacheSignal = function () {
      return null;
    };
    I.cloneElement = function (t, l, e) {
      if (t == null)
        throw Error(
          "The argument must be a React element, but you passed " + t + ".",
        );
      var a = C1({}, t.props),
        n = t.key;
      if (l != null)
        for (u in (l.key !== void 0 && (n = "" + l.key), l))
          !_1.call(l, u) ||
            u === "key" ||
            u === "__self" ||
            u === "__source" ||
            (u === "ref" && l.ref === void 0) ||
            (a[u] = l[u]);
      var u = arguments.length - 2;
      if (u === 1) a.children = e;
      else if (1 < u) {
        for (var i = Array(u), o = 0; o < u; o++) i[o] = arguments[o + 2];
        a.children = i;
      }
      return U0(t.type, n, a);
    };
    I.createContext = function (t) {
      return (
        (t = {
          $$typeof: Nv,
          _currentValue: t,
          _currentValue2: t,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (t.Provider = t),
        (t.Consumer = { $$typeof: Av, _context: t }),
        t
      );
    };
    I.createElement = function (t, l, e) {
      var a,
        n = {},
        u = null;
      if (l != null)
        for (a in (l.key !== void 0 && (u = "" + l.key), l))
          _1.call(l, a) &&
            a !== "key" &&
            a !== "__self" &&
            a !== "__source" &&
            (n[a] = l[a]);
      var i = arguments.length - 2;
      if (i === 1) n.children = e;
      else if (1 < i) {
        for (var o = Array(i), f = 0; f < i; f++) o[f] = arguments[f + 2];
        n.children = o;
      }
      if (t && t.defaultProps)
        for (a in ((i = t.defaultProps), i)) n[a] === void 0 && (n[a] = i[a]);
      return U0(t, u, n);
    };
    I.createRef = function () {
      return { current: null };
    };
    I.forwardRef = function (t) {
      return { $$typeof: _v, render: t };
    };
    I.isValidElement = B0;
    I.lazy = function (t) {
      return { $$typeof: z1, _payload: { _status: -1, _result: t }, _init: Gv };
    };
    I.memo = function (t, l) {
      return { $$typeof: Dv, type: t, compare: l === void 0 ? null : l };
    };
    I.startTransition = R1;
    I.unstable_useCacheRefresh = function () {
      return zt.H.useCacheRefresh();
    };
    I.use = function (t) {
      return zt.H.use(t);
    };
    I.useActionState = function (t, l, e) {
      return zt.H.useActionState(t, l, e);
    };
    I.useCallback = function (t, l) {
      return zt.H.useCallback(t, l);
    };
    I.useContext = function (t) {
      return zt.H.useContext(t);
    };
    I.useDebugValue = function () {};
    I.useDeferredValue = function (t, l) {
      return zt.H.useDeferredValue(t, l);
    };
    I.useEffect = function (t, l) {
      return zt.H.useEffect(t, l);
    };
    I.useEffectEvent = function (t) {
      return zt.H.useEffectEvent(t);
    };
    I.useId = function () {
      return zt.H.useId();
    };
    I.useImperativeHandle = function (t, l, e) {
      return zt.H.useImperativeHandle(t, l, e);
    };
    I.useInsertionEffect = function (t, l) {
      return zt.H.useInsertionEffect(t, l);
    };
    I.useLayoutEffect = function (t, l) {
      return zt.H.useLayoutEffect(t, l);
    };
    I.useMemo = function (t, l) {
      return zt.H.useMemo(t, l);
    };
    I.useOptimistic = function (t, l) {
      return zt.H.useOptimistic(t, l);
    };
    I.useReducer = function (t, l, e) {
      return zt.H.useReducer(t, l, e);
    };
    I.useRef = function (t) {
      return zt.H.useRef(t);
    };
    I.useState = function (t) {
      return zt.H.useState(t);
    };
    I.useSyncExternalStore = function (t, l, e) {
      return zt.H.useSyncExternalStore(t, l, e);
    };
    I.useTransition = function () {
      return zt.H.useTransition();
    };
    I.version = "19.3.1";
  });
  var yc = xe((e3, U1) => {
    "use strict";
    U1.exports = H1();
  });
  var q1 = xe((vl) => {
    "use strict";
    var Xv = yc();
    function Y1(t) {
      var l = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        l += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var e = 2; e < arguments.length; e++)
          l += "&args[]=" + encodeURIComponent(arguments[e]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        l +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function sa() {}
    var pl = {
        d: {
          f: sa,
          r: function () {
            throw Error(Y1(522));
          },
          D: sa,
          C: sa,
          L: sa,
          m: sa,
          X: sa,
          S: sa,
          M: sa,
        },
        p: 0,
        findDOMNode: null,
      },
      Qv = Symbol.for("react.portal"),
      Vv = Symbol.for("react.recoverable"),
      B1 = Symbol.for("react.optimistic_key");
    function Lv(t, l, e) {
      var a =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: Qv,
        key: a == null ? null : a === B1 ? B1 : "" + a,
        children: t,
        containerInfo: l,
        implementation: e,
      };
    }
    var Ju = Xv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function vc(t, l) {
      if (t === "font") return "";
      if (typeof l == "string") return l === "use-credentials" ? l : "";
    }
    vl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = pl;
    vl.browser = function (t) {
      return { $$typeof: Vv, _reason: t };
    };
    vl.createPortal = function (t, l) {
      var e =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!l || (l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11))
        throw Error(Y1(299));
      return Lv(t, l, null, e);
    };
    vl.flushSync = function (t) {
      var l = Ju.T,
        e = pl.p;
      try {
        if (((Ju.T = null), (pl.p = 2), t)) return t();
      } finally {
        ((Ju.T = l), (pl.p = e), pl.d.f());
      }
    };
    vl.preconnect = function (t, l) {
      typeof t == "string" &&
        (l
          ? ((l = l.crossOrigin),
            (l =
              typeof l == "string"
                ? l === "use-credentials"
                  ? l
                  : ""
                : void 0))
          : (l = null),
        pl.d.C(t, l));
    };
    vl.prefetchDNS = function (t) {
      typeof t == "string" && pl.d.D(t);
    };
    vl.preinit = function (t, l) {
      if (typeof t == "string" && l && typeof l.as == "string") {
        var e = l.as,
          a = vc(e, l.crossOrigin),
          n = typeof l.integrity == "string" ? l.integrity : void 0,
          u = typeof l.fetchPriority == "string" ? l.fetchPriority : void 0;
        e === "style"
          ? pl.d.S(t, typeof l.precedence == "string" ? l.precedence : void 0, {
              crossOrigin: a,
              integrity: n,
              fetchPriority: u,
            })
          : e === "script" &&
            pl.d.X(t, {
              crossOrigin: a,
              integrity: n,
              fetchPriority: u,
              nonce: typeof l.nonce == "string" ? l.nonce : void 0,
            });
      }
    };
    vl.preinitModule = function (t, l) {
      if (typeof t == "string")
        if (typeof l == "object" && l !== null) {
          if (l.as == null || l.as === "script") {
            var e = vc(l.as, l.crossOrigin);
            pl.d.M(t, {
              crossOrigin: e,
              integrity: typeof l.integrity == "string" ? l.integrity : void 0,
              nonce: typeof l.nonce == "string" ? l.nonce : void 0,
              fetchPriority:
                typeof l.fetchPriority == "string" ? l.fetchPriority : void 0,
            });
          }
        } else l == null && pl.d.M(t);
    };
    vl.preload = function (t, l) {
      if (
        typeof t == "string" &&
        typeof l == "object" &&
        l !== null &&
        typeof l.as == "string"
      ) {
        var e = l.as,
          a = vc(e, l.crossOrigin);
        pl.d.L(t, e, {
          crossOrigin: a,
          integrity: typeof l.integrity == "string" ? l.integrity : void 0,
          nonce: typeof l.nonce == "string" ? l.nonce : void 0,
          type: typeof l.type == "string" ? l.type : void 0,
          fetchPriority:
            typeof l.fetchPriority == "string" ? l.fetchPriority : void 0,
          referrerPolicy:
            typeof l.referrerPolicy == "string" ? l.referrerPolicy : void 0,
          imageSrcSet:
            typeof l.imageSrcSet == "string" ? l.imageSrcSet : void 0,
          imageSizes: typeof l.imageSizes == "string" ? l.imageSizes : void 0,
          media: typeof l.media == "string" ? l.media : void 0,
        });
      }
    };
    vl.preloadModule = function (t, l) {
      if (typeof t == "string")
        if (l) {
          var e = vc(l.as, l.crossOrigin);
          pl.d.m(t, {
            as: typeof l.as == "string" && l.as !== "script" ? l.as : void 0,
            crossOrigin: e,
            integrity: typeof l.integrity == "string" ? l.integrity : void 0,
            nonce: typeof l.nonce == "string" ? l.nonce : void 0,
            fetchPriority:
              typeof l.fetchPriority == "string" ? l.fetchPriority : void 0,
          });
        } else pl.d.m(t);
    };
    vl.requestFormReset = function (t) {
      pl.d.r(t);
    };
    vl.unstable_batchedUpdates = function (t, l) {
      return t(l);
    };
    vl.useFormState = function (t, l, e) {
      return Ju.H.useFormState(t, l, e);
    };
    vl.useFormStatus = function () {
      return Ju.H.useHostTransitionStatus();
    };
    vl.version = "19.3.1";
  });
  var j1 = xe((n3, G1) => {
    "use strict";
    function w1() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(w1);
        } catch (t) {
          console.error(t);
        }
    }
    (w1(), (G1.exports = q1()));
  });
  var Oy = xe((Io) => {
    "use strict";
    var kt = S1(),
      zh = yc(),
      Zv = j1();
    function O(t) {
      var l = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        l += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var e = 2; e < arguments.length; e++)
          l += "&args[]=" + encodeURIComponent(arguments[e]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        l +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Oh(t) {
      return !(
        !t ||
        (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
      );
    }
    function Ui(t) {
      for (var l = t, e = l; e && !e.alternate;)
        ((l = e), (l.flags & 4098) !== 0 && (t = l.return), (e = l.return));
      for (; l.return;) l = l.return;
      return l.tag === 3 ? t : null;
    }
    function Ch(t) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (
          (l === null &&
            ((t = t.alternate), t !== null && (l = t.memoizedState)),
          l !== null)
        )
          return l.dehydrated;
      }
      return null;
    }
    function Ah(t) {
      if (t.tag === 31) {
        var l = t.memoizedState;
        if (
          (l === null &&
            ((t = t.alternate), t !== null && (l = t.memoizedState)),
          l !== null)
        )
          return l.dehydrated;
      }
      return null;
    }
    function X1(t) {
      if (Ui(t) !== t) throw Error(O(188));
    }
    function Kv(t) {
      var l = t.alternate;
      if (!l) {
        if (((l = Ui(t)), l === null)) throw Error(O(188));
        return l !== t ? null : t;
      }
      for (var e = t, a = l; ;) {
        var n = e.return;
        if (n === null) break;
        var u = n.alternate;
        if (u === null) {
          if (((a = n.return), a !== null)) {
            e = a;
            continue;
          }
          break;
        }
        if (n.child === u.child) {
          for (u = n.child; u;) {
            if (u === e) return (X1(n), t);
            if (u === a) return (X1(n), l);
            u = u.sibling;
          }
          throw Error(O(188));
        }
        if (e.return !== a.return) ((e = n), (a = u));
        else {
          for (var i = !1, o = n.child; o;) {
            if (o === e) {
              ((i = !0), (e = n), (a = u));
              break;
            }
            if (o === a) {
              ((i = !0), (a = n), (e = u));
              break;
            }
            o = o.sibling;
          }
          if (!i) {
            for (o = u.child; o;) {
              if (o === e) {
                ((i = !0), (e = u), (a = n));
                break;
              }
              if (o === a) {
                ((i = !0), (a = u), (e = n));
                break;
              }
              o = o.sibling;
            }
            if (!i) throw Error(O(189));
          }
        }
        if (e.alternate !== a) throw Error(O(190));
      }
      if (e.tag !== 3) throw Error(O(188));
      return e.stateNode.current === e ? t : l;
    }
    function Nh(t) {
      var l = t.tag;
      if (l === 5 || l === 26 || l === 27 || l === 6) return t;
      for (t = t.child; t !== null;) {
        if (((l = Nh(t)), l !== null)) return l;
        t = t.sibling;
      }
      return null;
    }
    function Dl(t, l, e, a, n, u) {
      for (; t !== null;) {
        if (
          ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, a, n, u)) ||
          ((t.tag !== 22 || t.memoizedState === null) &&
            (l || (t.tag !== 5 && t.tag !== 27)) &&
            Dl(t.child, l, e, a, n, u))
        )
          return !0;
        t = t.sibling;
      }
      return !1;
    }
    function mn(t) {
      for (t = t.return; t !== null;) {
        if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
        t = t.return;
      }
      return null;
    }
    function Q1(t) {
      var l = !1;
      for (
        t = t.return;
        t !== null &&
        (t.tag === 4 && (l = !0),
        !(t.tag === 3 || t.tag === 5 || t.tag === 27));
      )
        t = t.return;
      return l;
    }
    function _h(t) {
      var l = [null, null],
        e = mn(t);
      return (e === null || Rh(l, t, e.child, { foundSelf: !1 }), l);
    }
    function Rh(t, l, e, a) {
      for (; e !== null;) {
        if (e === l) a.foundSelf = !0;
        else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
          if (a.foundSelf) return ((t[1] = e), !0);
          t[0] = e;
        } else if (
          (e.tag !== 22 || e.memoizedState === null) &&
          Rh(t, l, e.child, a)
        )
          return !0;
        e = e.sibling;
      }
      return !1;
    }
    function Ft(t) {
      switch (t.tag) {
        case 5:
        case 27:
        case 6:
          return t.stateNode;
        case 3:
          return t.stateNode.containerInfo;
        default:
          throw Error(O(559));
      }
    }
    var Zn = null,
      mf = null;
    function Jv(t, l, e) {
      return t === e ? !0 : t === l ? ((Zn = t), !0) : !1;
    }
    function Fv(t, l, e) {
      return t === e
        ? ((mf = t), !1)
        : t === l
          ? (mf !== null && (Zn = t), !0)
          : !1;
    }
    function V1(t) {
      if (t === null) return null;
      do t = t === null ? null : t.return;
      while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
      return t || null;
    }
    function yf(t, l, e) {
      for (var a = 0, n = t; n; n = e(n)) a++;
      n = 0;
      for (var u = l; u; u = e(u)) n++;
      for (; 0 < a - n;) ((t = e(t)), a--);
      for (; 0 < n - a;) ((l = e(l)), n--);
      for (; a--;) {
        if (t === l || (l !== null && t === l.alternate)) return t;
        ((t = e(t)), (l = e(l)));
      }
      return null;
    }
    var Et = Object.assign,
      kv = Symbol.for("react.element"),
      gc = Symbol.for("react.transitional.element"),
      ti = Symbol.for("react.portal"),
      Kn = Symbol.for("react.fragment"),
      Dh = Symbol.for("react.strict_mode"),
      vf = Symbol.for("react.profiler"),
      Hh = Symbol.for("react.consumer"),
      Ne = Symbol.for("react.context"),
      zr = Symbol.for("react.forward_ref"),
      gf = Symbol.for("react.suspense"),
      bf = Symbol.for("react.suspense_list"),
      Or = Symbol.for("react.memo"),
      ya = Symbol.for("react.lazy");
    Symbol.for("react.scope");
    var pf = Symbol.for("react.activity"),
      $v = Symbol.for("react.legacy_hidden");
    Symbol.for("react.tracing_marker");
    var Wv = Symbol.for("react.memo_cache_sentinel"),
      Sf = Symbol.for("react.view_transition"),
      Iv = Symbol.for("react.recoverable"),
      L1 = Symbol.iterator;
    function Fu(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (L1 && t[L1]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var Pv = Symbol.for("react.client.reference");
    function Mf(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === Pv ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case Kn:
          return "Fragment";
        case vf:
          return "Profiler";
        case Dh:
          return "StrictMode";
        case gf:
          return "Suspense";
        case bf:
          return "SuspenseList";
        case pf:
          return "Activity";
        case Sf:
          return "ViewTransition";
      }
      if (typeof t == "object")
        switch (t.$$typeof) {
          case ti:
            return "Portal";
          case Ne:
            return t.displayName || "Context";
          case Hh:
            return (t._context.displayName || "Context") + ".Consumer";
          case zr:
            var l = t.render;
            return (
              (t = t.displayName),
              t ||
                ((t = l.displayName || l.name || ""),
                (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
              t
            );
          case Or:
            return (
              (l = t.displayName || null),
              l !== null ? l : Mf(t.type) || "Memo"
            );
          case ya:
            ((l = t._payload), (t = t._init));
            try {
              return Mf(t(l));
            } catch {}
        }
      return null;
    }
    var li = Array.isArray,
      k = zh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      vt = Zv.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      tn = { pending: !1, data: null, method: null, action: null },
      xf = [],
      Jn = -1;
    function Ye(t) {
      return { current: t };
    }
    function fl(t) {
      0 > Jn || ((t.current = xf[Jn]), (xf[Jn] = null), Jn--);
    }
    function At(t, l) {
      (Jn++, (xf[Jn] = t.current), (t.current = l));
    }
    var He = Ye(null),
      bi = Ye(null),
      Ea = Ye(null),
      ao = Ye(null);
    function no(t, l) {
      switch ((At(Ea, l), At(bi, t), At(He, null), l.nodeType)) {
        case 9:
        case 11:
          t = (t = l.documentElement) && (t = t.namespaceURI) ? nh(t) : 0;
          break;
        default:
          if (((t = l.tagName), (l = l.namespaceURI)))
            ((l = nh(l)), (t = ly(l, t)));
          else
            switch (t) {
              case "svg":
                t = 1;
                break;
              case "math":
                t = 2;
                break;
              default:
                t = 0;
            }
      }
      (fl(He), At(He, t));
    }
    function hu() {
      (fl(He), fl(bi), fl(Ea));
    }
    function Tf(t) {
      var l = t.memoizedState;
      (l !== null && ((Tu._currentValue = l.memoizedState), At(ao, t)),
        (l = He.current));
      var e = ly(l, t.type);
      l !== e && (At(bi, t), At(He, e));
    }
    function uo(t) {
      (bi.current === t && (fl(He), fl(bi)),
        ao.current === t && (fl(ao), (Tu._currentValue = tn)));
    }
    var Y0, Z1;
    function ha(t) {
      if (Y0 === void 0)
        try {
          throw Error();
        } catch (e) {
          var l = e.stack.trim().match(/\n( *(at )?)/);
          ((Y0 = (l && l[1]) || ""),
            (Z1 =
              -1 <
              e.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < e.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        Y0 +
        t +
        Z1
      );
    }
    var q0 = !1;
    function w0(t, l) {
      if (!t || q0) return "";
      q0 = !0;
      var e = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var a = {
          DetermineComponentFrameRoot: function () {
            try {
              if (l) {
                var M = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(M.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(M, []);
                  } catch (U) {
                    var h = U;
                  }
                  Reflect.construct(t, [], M);
                } else {
                  try {
                    M.call();
                  } catch (U) {
                    h = U;
                  }
                  M = !1;
                  try {
                    var v = Object.getOwnPropertyDescriptor(
                      t.prototype,
                      "props",
                    );
                    (Object.defineProperty(t.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (M = !0),
                      new t());
                  } finally {
                    M &&
                      (v !== void 0
                        ? Object.defineProperty(t.prototype, "props", v)
                        : delete t.prototype.props);
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (U) {
                  h = U;
                }
                (M = t()) &&
                  typeof M.catch == "function" &&
                  M.catch(function () {});
              }
            } catch (U) {
              if (U && h && typeof U.stack == "string")
                return [U.stack, h.stack];
            }
            return [null, null];
          },
        };
        a.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var n = Object.getOwnPropertyDescriptor(
          a.DetermineComponentFrameRoot,
          "name",
        );
        n &&
          n.configurable &&
          Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var u = a.DetermineComponentFrameRoot(),
          i = u[0],
          o = u[1];
        if (i && o) {
          var f = i.split(`
`),
            d = o.split(`
`);
          for (
            n = a = 0;
            a < f.length && !f[a].includes("DetermineComponentFrameRoot");
          )
            a++;
          for (; n < d.length && !d[n].includes("DetermineComponentFrameRoot");)
            n++;
          if (a === f.length || n === d.length)
            for (
              a = f.length - 1, n = d.length - 1;
              1 <= a && 0 <= n && f[a] !== d[n];
            )
              n--;
          for (; 1 <= a && 0 <= n; a--, n--)
            if (f[a] !== d[n]) {
              if (a !== 1 || n !== 1)
                do
                  if ((a--, n--, 0 > n || f[a] !== d[n])) {
                    var S =
                      `
` + f[a].replace(" at new ", " at ");
                    return (
                      t.displayName &&
                        S.includes("<anonymous>") &&
                        (S = S.replace("<anonymous>", t.displayName)),
                      S
                    );
                  }
                while (1 <= a && 0 <= n);
              break;
            }
        }
      } finally {
        ((q0 = !1), (Error.prepareStackTrace = e));
      }
      return (e = t ? t.displayName || t.name : "") ? ha(e) : "";
    }
    function tg(t, l) {
      switch (t.tag) {
        case 26:
        case 27:
        case 5:
          return ha(t.type);
        case 16:
          return ha("Lazy");
        case 13:
          return t.child !== l && l !== null
            ? ha("Suspense Fallback")
            : ha("Suspense");
        case 19:
          return ha("SuspenseList");
        case 0:
        case 15:
          return w0(t.type, !1);
        case 11:
          return w0(t.type.render, !1);
        case 1:
          return w0(t.type, !0);
        case 31:
          return ha("Activity");
        case 30:
          return ha("ViewTransition");
        default:
          return "";
      }
    }
    function K1(t) {
      try {
        var l = "",
          e = null;
        do ((l += tg(t, e)), (e = t), (t = t.return));
        while (t);
        return l;
      } catch (a) {
        return (
          `
Error generating stack: ` +
          a.message +
          `
` +
          a.stack
        );
      }
    }
    var Ef = Object.prototype.hasOwnProperty,
      Cr = kt.unstable_scheduleCallback,
      G0 = kt.unstable_cancelCallback,
      lg = kt.unstable_shouldYield,
      eg = kt.unstable_requestPaint,
      Ql = kt.unstable_now,
      ag = kt.unstable_getCurrentPriorityLevel,
      Uh = kt.unstable_ImmediatePriority,
      Bh = kt.unstable_UserBlockingPriority,
      io = kt.unstable_NormalPriority,
      ng = kt.unstable_LowPriority,
      Yh = kt.unstable_IdlePriority,
      ug = kt.log,
      ig = kt.unstable_setDisableYieldValue,
      Bi = null,
      Vl = null;
    function ba(t) {
      if (
        (typeof ug == "function" && ig(t),
        Vl && typeof Vl.setStrictMode == "function")
      )
        try {
          Vl.setStrictMode(Bi, t);
        } catch {}
    }
    var Ll = Math.clz32 ? Math.clz32 : fg,
      cg = Math.log,
      og = Math.LN2;
    function fg(t) {
      return ((t >>>= 0), t === 0 ? 32 : (31 - ((cg(t) / og) | 0)) | 0);
    }
    var bc = 256,
      pc = 262144,
      Sc = 4194304;
    function ka(t) {
      var l = t & 42;
      if (l !== 0) return l;
      switch (t & -t) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return t & -t;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return t & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return t;
      }
    }
    function Ho(t, l, e) {
      var a = t.pendingLanes;
      if (a === 0) return 0;
      var n = 0,
        u = t.suspendedLanes,
        i = t.pingedLanes;
      t = t.warmLanes;
      var o = a & 134217727;
      return (
        o !== 0
          ? ((a = o & ~u),
            a !== 0
              ? (n = ka(a))
              : ((i &= o),
                i !== 0
                  ? (n = ka(i))
                  : e || ((e = o & ~t), e !== 0 && (n = ka(e)))))
          : ((o = a & ~u),
            o !== 0
              ? (n = ka(o))
              : i !== 0
                ? (n = ka(i))
                : e || ((e = a & ~t), e !== 0 && (n = ka(e)))),
        n === 0
          ? 0
          : l !== 0 &&
              l !== n &&
              (l & u) === 0 &&
              ((u = n & -n),
              (e = l & -l),
              u >= e || (u === 32 && (e & 4194048) !== 0))
            ? l
            : n
      );
    }
    function Yi(t, l) {
      return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
    }
    function qh(t, l) {
      (l & 8) !== 0 && (l |= l & 32);
      var e = t.entangledLanes;
      if (e !== 0)
        for (t = t.entanglements, e &= l; 0 < e;) {
          var a = 31 - Ll(e),
            n = 1 << a;
          ((l |= t[a]), (e &= ~n));
        }
      return l;
    }
    function rg(t, l) {
      switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return l + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return l + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function wh() {
      var t = Sc;
      return ((Sc <<= 1), (Sc & 62914560) === 0 && (Sc = 4194304), t);
    }
    function j0(t) {
      for (var l = [], e = 0; 31 > e; e++) l.push(t);
      return l;
    }
    function qi(t, l) {
      ((t.pendingLanes |= l),
        l !== 268435456 &&
          ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
    }
    function sg(t, l, e, a, n, u) {
      var i = t.pendingLanes;
      ((t.pendingLanes = e),
        (t.suspendedLanes = 0),
        (t.pingedLanes = 0),
        (t.warmLanes = 0),
        (t.expiredLanes &= e),
        (t.entangledLanes &= e),
        (t.errorRecoveryDisabledLanes &= e),
        (t.shellSuspendCounter = 0));
      var o = t.entanglements,
        f = t.expirationTimes,
        d = t.hiddenUpdates;
      for (e = i & ~e; 0 < e;) {
        var S = 31 - Ll(e),
          M = 1 << S;
        ((o[S] = 0), (f[S] = -1));
        var h = d[S];
        if (h !== null)
          for (d[S] = null, S = 0; S < h.length; S++) {
            var v = h[S];
            v !== null && (v.lane &= -536870913);
          }
        e &= ~M;
      }
      (a !== 0 && Gh(t, a, 0),
        u !== 0 &&
          n === 0 &&
          t.tag !== 0 &&
          (t.suspendedLanes |= u & ~(i & ~l)));
    }
    function Gh(t, l, e) {
      ((t.pendingLanes |= l), (t.suspendedLanes &= ~l));
      var a = 31 - Ll(l);
      ((t.entangledLanes |= l),
        (t.entanglements[a] = t.entanglements[a] | 1073741824 | (e & 261930)));
    }
    function jh(t, l) {
      var e = (t.entangledLanes |= l);
      for (t = t.entanglements; e;) {
        var a = 31 - Ll(e),
          n = 1 << a;
        ((n & l) | (t[a] & l) && (t[a] |= l), (e &= ~n));
      }
    }
    function Xh(t, l) {
      var e = l & -l;
      return (
        (e = (e & 42) !== 0 ? 1 : Ar(e)),
        (e & (t.suspendedLanes | l)) !== 0 ? 0 : e
      );
    }
    function Ar(t) {
      switch (t) {
        case 2:
          t = 1;
          break;
        case 8:
          t = 4;
          break;
        case 32:
          t = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          t = 128;
          break;
        case 268435456:
          t = 134217728;
          break;
        default:
          t = 0;
      }
      return t;
    }
    function Nr(t) {
      return (
        (t &= -t),
        2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function Qh() {
      var t = vt.p;
      return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : Ty(t.type));
    }
    function J1(t, l) {
      var e = vt.p;
      try {
        return ((vt.p = t), l());
      } finally {
        vt.p = e;
      }
    }
    var Pe = Math.random().toString(36).slice(2),
      cl = "__reactFiber$" + Pe,
      Hl = "__reactProps$" + Pe,
      Ou = "__reactContainer$" + Pe,
      F1 = "__reactEvents$" + Pe,
      dg = "__reactListeners$" + Pe,
      hg = "__reactHandles$" + Pe,
      k1 = "__reactResources$" + Pe,
      wi = "__reactMarker$" + Pe,
      co = "__reactLoad$" + Pe;
    function Uo(t) {
      (delete t[cl], delete t[Hl], delete t[dg], delete t[hg]);
    }
    function Ia(t) {
      var l;
      if ((l = t[cl])) return l;
      for (var e = t.parentNode; e;) {
        if ((l = e[Ou] || e[cl])) {
          if (
            ((e = l.alternate),
            l.child !== null || (e !== null && e.child !== null))
          )
            for (t = dh(t); t !== null;) {
              if ((e = t[cl])) return e;
              t = dh(t);
            }
          return l;
        }
        ((t = e), (e = t.parentNode));
      }
      return null;
    }
    function Cu(t) {
      if ((t = t[cl] || t[Ou])) {
        var l = t.tag;
        if (
          l === 5 ||
          l === 6 ||
          l === 13 ||
          l === 31 ||
          l === 26 ||
          l === 27 ||
          l === 3
        )
          return t;
      }
      return null;
    }
    function ei(t) {
      var l = t.tag;
      if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
      throw Error(O(33));
    }
    function au(t) {
      var l = t[k1];
      return (
        l ||
          (l = t[k1] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        l
      );
    }
    function el(t) {
      t[wi] = !0;
    }
    function Vh(t) {
      t[co] = void 0;
    }
    var Lh = new Set(),
      Zh = {};
    function yn(t, l) {
      (mu(t, l), mu(t + "Capture", l));
    }
    function mu(t, l) {
      for (Zh[t] = l, t = 0; t < l.length; t++) Lh.add(l[t]);
    }
    var mg = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      $1 = {},
      W1 = {};
    function yg(t) {
      return Ef.call(W1, t)
        ? !0
        : Ef.call($1, t)
          ? !1
          : mg.test(t)
            ? (W1[t] = !0)
            : (($1[t] = !0), !1);
    }
    var mt = !1;
    function I1() {
      var t = mt;
      return ((mt = !1), t);
    }
    function wc(t, l, e) {
      if (yg(l))
        if (e === null) t.removeAttribute(l);
        else {
          switch (typeof e) {
            case "undefined":
            case "function":
            case "symbol":
              t.removeAttribute(l);
              return;
            case "boolean":
              var a = l.toLowerCase().slice(0, 5);
              if (a !== "data-" && a !== "aria-") {
                t.removeAttribute(l);
                return;
              }
          }
          t.setAttribute(l, e);
        }
    }
    function Mc(t, l, e) {
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(l);
            return;
        }
        t.setAttribute(l, e);
      }
    }
    function Xe(t, l, e, a) {
      if (a === null) t.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(e);
            return;
        }
        t.setAttributeNS(l, e, a);
      }
    }
    function wl(t) {
      switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return t;
        case "object":
          return t;
        default:
          return "";
      }
    }
    function Kh(t) {
      var l = t.type;
      return (
        (t = t.nodeName) &&
        t.toLowerCase() === "input" &&
        (l === "checkbox" || l === "radio")
      );
    }
    function vg(t, l, e) {
      var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, l);
      if (
        !t.hasOwnProperty(l) &&
        typeof a < "u" &&
        typeof a.get == "function" &&
        typeof a.set == "function"
      ) {
        var n = a.get,
          u = a.set;
        return (
          Object.defineProperty(t, l, {
            configurable: !0,
            get: function () {
              return n.call(this);
            },
            set: function (i) {
              ((e = "" + i), u.call(this, i));
            },
          }),
          Object.defineProperty(t, l, { enumerable: a.enumerable }),
          {
            getValue: function () {
              return e;
            },
            setValue: function (i) {
              e = "" + i;
            },
            stopTracking: function () {
              ((t._valueTracker = null), delete t[l]);
            },
          }
        );
      }
    }
    function zf(t) {
      if (!t._valueTracker) {
        var l = Kh(t) ? "checked" : "value";
        t._valueTracker = vg(t, l, "" + t[l]);
      }
    }
    function Jh(t) {
      if (!t) return !1;
      var l = t._valueTracker;
      if (!l) return !0;
      var e = l.getValue(),
        a = "";
      return (
        t && (a = Kh(t) ? (t.checked ? "true" : "false") : t.value),
        (t = a),
        t !== e ? (l.setValue(t), !0) : !1
      );
    }
    var gg = /[\n"\\]/g;
    function te(t) {
      return t.replace(gg, function (l) {
        return "\\" + l.charCodeAt(0).toString(16) + " ";
      });
    }
    function Of(t, l, e, a, n, u, i, o) {
      ((t.name = ""),
        i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean"
          ? (t.type = i)
          : t.removeAttribute("type"),
        l != null
          ? i === "number"
            ? ((l === 0 && t.value === "") || t.value != l) &&
              (t.value = "" + wl(l))
            : t.value !== "" + wl(l) && (t.value = "" + wl(l))
          : (i !== "submit" && i !== "reset") || t.removeAttribute("value"),
        l != null
          ? i === "number" && t.value == l
            ? X0(t, wl(t.value))
            : X0(t, wl(l))
          : e != null
            ? X0(t, wl(e))
            : a != null && t.removeAttribute("value"),
        n == null && u != null && (t.defaultChecked = !!u),
        n != null &&
          (t.checked = n && typeof n != "function" && typeof n != "symbol"),
        o != null &&
        typeof o != "function" &&
        typeof o != "symbol" &&
        typeof o != "boolean"
          ? (t.name = "" + wl(o))
          : t.removeAttribute("name"));
    }
    function Fh(t, l, e, a, n, u, i, o) {
      if (
        (u != null &&
          typeof u != "function" &&
          typeof u != "symbol" &&
          typeof u != "boolean" &&
          (t.type = u),
        l != null || e != null)
      ) {
        if (!((u !== "submit" && u !== "reset") || l != null)) {
          zf(t);
          return;
        }
        ((e = e != null ? "" + wl(e) : ""),
          (l = l != null ? "" + wl(l) : e),
          o || l === t.value || (t.value = l),
          (t.defaultValue = l));
      }
      ((a = a ?? n),
        (a = typeof a != "function" && typeof a != "symbol" && !!a),
        (t.checked = o ? t.checked : !!a),
        (t.defaultChecked = !!a),
        i != null &&
          typeof i != "function" &&
          typeof i != "symbol" &&
          typeof i != "boolean" &&
          (t.name = i),
        zf(t));
    }
    function X0(t, l) {
      t.defaultValue !== "" + l && (t.defaultValue = "" + l);
    }
    function nu(t, l, e, a) {
      if (((t = t.options), l)) {
        l = {};
        for (var n = 0; n < e.length; n++) l["$" + e[n]] = !0;
        for (e = 0; e < t.length; e++)
          ((n = l.hasOwnProperty("$" + t[e].value)),
            t[e].selected !== n && (t[e].selected = n),
            n && a && (t[e].defaultSelected = !0));
      } else {
        for (e = "" + wl(e), l = null, n = 0; n < t.length; n++) {
          if (t[n].value === e) {
            ((t[n].selected = !0), a && (t[n].defaultSelected = !0));
            return;
          }
          l !== null || t[n].disabled || (l = t[n]);
        }
        l !== null && (l.selected = !0);
      }
    }
    function kh(t, l, e) {
      if (
        l != null &&
        ((l = "" + wl(l)), l !== t.value && (t.value = l), e == null)
      ) {
        t.defaultValue !== l && (t.defaultValue = l);
        return;
      }
      t.defaultValue = e != null ? "" + wl(e) : "";
    }
    function $h(t, l, e, a) {
      if (l == null) {
        if (a != null) {
          if (e != null) throw Error(O(92));
          if (li(a)) {
            if (1 < a.length) throw Error(O(93));
            a = a[0];
          }
          e = a;
        }
        (e == null && (e = ""), (l = e));
      }
      ((e = wl(l)),
        (t.defaultValue = e),
        (a = t.textContent),
        a === e && a !== "" && a !== null && (t.value = a),
        zf(t));
    }
    function yu(t, l) {
      if (l) {
        var e = t.firstChild;
        if (e && e === t.lastChild && e.nodeType === 3) {
          e.nodeValue = l;
          return;
        }
      }
      t.textContent = l;
    }
    var bg = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function P1(t, l, e) {
      var a = l.indexOf("--") === 0;
      e == null || typeof e == "boolean" || e === ""
        ? a
          ? t.setProperty(l, "")
          : l === "float"
            ? (t.cssFloat = "")
            : (t[l] = "")
        : a
          ? t.setProperty(l, e)
          : typeof e != "number" || e === 0 || bg.has(l)
            ? l === "float"
              ? (t.cssFloat = e)
              : (t[l] = ("" + e).trim())
            : (t[l] = e + "px");
    }
    function Wh(t, l, e) {
      if (l != null && typeof l != "object") throw Error(O(62));
      if (((t = t.style), e != null)) {
        for (var a in e)
          !e.hasOwnProperty(a) ||
            (l != null && l.hasOwnProperty(a)) ||
            (a.indexOf("--") === 0
              ? t.setProperty(a, "")
              : a === "float"
                ? (t.cssFloat = "")
                : (t[a] = ""),
            (mt = !0));
        for (var n in l)
          ((a = l[n]),
            l.hasOwnProperty(n) && e[n] !== a && (P1(t, n, a), (mt = !0)));
      } else for (var u in l) l.hasOwnProperty(u) && P1(t, u, l[u]);
    }
    function _r(t) {
      if (t.indexOf("-") === -1) return !1;
      switch (t) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var pg = new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["maskType", "mask-type"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"],
      ]),
      Sg =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Gc(t) {
      return Sg.test("" + t)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : t;
    }
    function _e() {}
    var Cf = null;
    function Rr(t) {
      return (
        (t = t.target || t.srcElement || window),
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
      );
    }
    var Fn = null,
      uu = null;
    function td(t) {
      var l = Cu(t);
      if (l && (t = l.stateNode)) {
        var e = t[Hl] || null;
        t: switch (((t = l.stateNode), l.type)) {
          case "input":
            if (
              (Of(
                t,
                e.value,
                e.defaultValue,
                e.defaultValue,
                e.checked,
                e.defaultChecked,
                e.type,
                e.name,
              ),
              (l = e.name),
              e.type === "radio" && l != null)
            ) {
              for (e = t; e.parentNode;) e = e.parentNode;
              for (
                e = e.querySelectorAll(
                  'input[name="' + te("" + l) + '"][type="radio"]',
                ),
                  l = 0;
                l < e.length;
                l++
              ) {
                var a = e[l];
                if (a !== t && a.form === t.form) {
                  var n = a[Hl] || null;
                  if (!n) throw Error(O(90));
                  Of(
                    a,
                    n.value,
                    n.defaultValue,
                    n.defaultValue,
                    n.checked,
                    n.defaultChecked,
                    n.type,
                    n.name,
                  );
                }
              }
              for (l = 0; l < e.length; l++)
                ((a = e[l]), a.form === t.form && Jh(a));
            }
            break t;
          case "textarea":
            kh(t, e.value, e.defaultValue);
            break t;
          case "select":
            ((l = e.value), l != null && nu(t, !!e.multiple, l, !1));
        }
      }
    }
    var Q0 = !1;
    function Ih(t, l, e) {
      if (Q0) return t(l, e);
      Q0 = !0;
      try {
        var a = t(l);
        return a;
      } finally {
        if (
          ((Q0 = !1),
          (Fn !== null || uu !== null) &&
            (Fo(), Fn && ((l = Fn), (t = uu), (uu = Fn = null), td(l), t)))
        )
          for (l = 0; l < t.length; l++) td(t[l]);
      }
    }
    function pi(t, l) {
      var e = t.stateNode;
      if (e === null) return null;
      var a = e[Hl] || null;
      if (a === null) return null;
      e = a[l];
      t: switch (l) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          ((a = !a.disabled) ||
            ((t = t.type),
            (a = !(
              t === "button" ||
              t === "input" ||
              t === "select" ||
              t === "textarea"
            ))),
            (t = !a));
          break t;
        default:
          t = !1;
      }
      if (t) return null;
      if (e && typeof e != "function") throw Error(O(231, l, typeof e));
      return e;
    }
    var Je = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      Af = !1;
    if (Je)
      try {
        ((Gn = {}),
          Object.defineProperty(Gn, "passive", {
            get: function () {
              Af = !0;
            },
          }),
          window.addEventListener("test", Gn, Gn),
          window.removeEventListener("test", Gn, Gn));
      } catch {
        Af = !1;
      }
    var Gn,
      pa = null,
      Dr = null,
      jc = null;
    function Ph() {
      if (jc) return jc;
      var t,
        l = Dr,
        e = l.length,
        a,
        n = "value" in pa ? pa.value : pa.textContent,
        u = n.length;
      for (t = 0; t < e && l[t] === n[t]; t++);
      var i = e - t;
      for (a = 1; a <= i && l[e - a] === n[u - a]; a++);
      return (jc = n.slice(t, 1 < a ? 1 - a : void 0));
    }
    function Xc(t) {
      var l = t.keyCode;
      return (
        "charCode" in t
          ? ((t = t.charCode), t === 0 && l === 13 && (t = 13))
          : (t = l),
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
      );
    }
    function xc() {
      return !0;
    }
    function ld() {
      return !1;
    }
    function Tl(t) {
      function l(e, a, n, u, i) {
        ((this._reactName = e),
          (this._targetInst = n),
          (this.type = a),
          (this.nativeEvent = u),
          (this.target = i),
          (this.currentTarget = null));
        for (var o in t)
          t.hasOwnProperty(o) && ((e = t[o]), (this[o] = e ? e(u) : u[o]));
        return (
          (this.isDefaultPrevented = (
            u.defaultPrevented != null
              ? u.defaultPrevented
              : u.returnValue === !1
          )
            ? xc
            : ld),
          (this.isPropagationStopped = ld),
          this
        );
      }
      return (
        Et(l.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != "unknown" && (e.returnValue = !1),
              (this.isDefaultPrevented = xc));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0),
              (this.isPropagationStopped = xc));
          },
          persist: function () {},
          isPersistent: xc,
        }),
        l
      );
    }
    var Ga = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (t) {
          return t.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Bo = Tl(Ga),
      Gi = Et({}, Ga, { view: 0, detail: 0 }),
      Mg = Tl(Gi),
      V0,
      L0,
      ku,
      Yo = Et({}, Gi, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Hr,
        button: 0,
        buttons: 0,
        relatedTarget: function (t) {
          return t.relatedTarget === void 0
            ? t.fromElement === t.srcElement
              ? t.toElement
              : t.fromElement
            : t.relatedTarget;
        },
        movementX: function (t) {
          return "movementX" in t
            ? t.movementX
            : (t !== ku &&
                (ku && t.type === "mousemove"
                  ? ((V0 = t.screenX - ku.screenX),
                    (L0 = t.screenY - ku.screenY))
                  : (L0 = V0 = 0),
                (ku = t)),
              V0);
        },
        movementY: function (t) {
          return "movementY" in t ? t.movementY : L0;
        },
      }),
      ed = Tl(Yo),
      xg = Et({}, Yo, { dataTransfer: 0 }),
      Tg = Tl(xg),
      Eg = Et({}, Gi, { relatedTarget: 0 }),
      Z0 = Tl(Eg),
      zg = Et({}, Ga, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Og = Tl(zg),
      Cg = Et({}, Ga, {
        clipboardData: function (t) {
          return "clipboardData" in t ? t.clipboardData : window.clipboardData;
        },
      }),
      Ag = Tl(Cg),
      Ng = Et({}, Ga, { data: 0 }),
      ad = Tl(Ng),
      _g = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      Rg = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      Dg = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function Hg(t) {
      var l = this.nativeEvent;
      return l.getModifierState
        ? l.getModifierState(t)
        : (t = Dg[t])
          ? !!l[t]
          : !1;
    }
    function Hr() {
      return Hg;
    }
    var Ug = Et({}, Gi, {
        key: function (t) {
          if (t.key) {
            var l = _g[t.key] || t.key;
            if (l !== "Unidentified") return l;
          }
          return t.type === "keypress"
            ? ((t = Xc(t)), t === 13 ? "Enter" : String.fromCharCode(t))
            : t.type === "keydown" || t.type === "keyup"
              ? Rg[t.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Hr,
        charCode: function (t) {
          return t.type === "keypress" ? Xc(t) : 0;
        },
        keyCode: function (t) {
          return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
        },
        which: function (t) {
          return t.type === "keypress"
            ? Xc(t)
            : t.type === "keydown" || t.type === "keyup"
              ? t.keyCode
              : 0;
        },
      }),
      Bg = Tl(Ug),
      Yg = Et({}, Yo, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      nd = Tl(Yg),
      qg = Et({}, Ga, { submitter: 0 }),
      wg = Tl(qg),
      Gg = Et({}, Gi, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Hr,
      }),
      jg = Tl(Gg),
      Xg = Et({}, Ga, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Qg = Tl(Xg),
      Vg = Et({}, Yo, {
        deltaX: function (t) {
          return "deltaX" in t
            ? t.deltaX
            : "wheelDeltaX" in t
              ? -t.wheelDeltaX
              : 0;
        },
        deltaY: function (t) {
          return "deltaY" in t
            ? t.deltaY
            : "wheelDeltaY" in t
              ? -t.wheelDeltaY
              : "wheelDelta" in t
                ? -t.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      Lg = Tl(Vg),
      Zg = Et({}, Ga, { newState: 0, oldState: 0, source: 0 }),
      Kg = Tl(Zg),
      Jg = [9, 13, 27, 32],
      Ur = Je && "CompositionEvent" in window,
      ui = null;
    Je && "documentMode" in document && (ui = document.documentMode);
    var Fg = Je && "TextEvent" in window && !ui,
      tm = Je && (!Ur || (ui && 8 < ui && 11 >= ui)),
      ud = " ",
      id = !1;
    function lm(t, l) {
      switch (t) {
        case "keyup":
          return Jg.indexOf(l.keyCode) !== -1;
        case "keydown":
          return l.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function em(t) {
      return (
        (t = t.detail),
        typeof t == "object" && "data" in t ? t.data : null
      );
    }
    var kn = !1;
    function kg(t, l) {
      switch (t) {
        case "compositionend":
          return em(l);
        case "keypress":
          return l.which !== 32 ? null : ((id = !0), ud);
        case "textInput":
          return ((t = l.data), t === ud && id ? null : t);
        default:
          return null;
      }
    }
    function $g(t, l) {
      if (kn)
        return t === "compositionend" || (!Ur && lm(t, l))
          ? ((t = Ph()), (jc = Dr = pa = null), (kn = !1), t)
          : null;
      switch (t) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(l.ctrlKey || l.altKey || l.metaKey) ||
            (l.ctrlKey && l.altKey)
          ) {
            if (l.char && 1 < l.char.length) return l.char;
            if (l.which) return String.fromCharCode(l.which);
          }
          return null;
        case "compositionend":
          return tm && l.locale !== "ko" ? null : l.data;
        default:
          return null;
      }
    }
    var Wg = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function cd(t) {
      var l = t && t.nodeName && t.nodeName.toLowerCase();
      return l === "input" ? !!Wg[t.type] : l === "textarea";
    }
    function am(t, l, e, a) {
      (Fn ? (uu ? uu.push(a) : (uu = [a])) : (Fn = a),
        (l = _o(l, "onChange")),
        0 < l.length &&
          ((e = new Bo("onChange", "change", null, e, a)),
          t.push({ event: e, listeners: l })));
    }
    var ii = null,
      Si = null;
    function Ig(t) {
      I2(t, 0);
    }
    function qo(t) {
      var l = ei(t);
      if (Jh(l)) return t;
    }
    function od(t, l) {
      if (t === "change") return l;
    }
    var nm = !1;
    Je &&
      (Je
        ? ((Ec = "oninput" in document),
          Ec ||
            ((K0 = document.createElement("div")),
            K0.setAttribute("oninput", "return;"),
            (Ec = typeof K0.oninput == "function")),
          (Tc = Ec))
        : (Tc = !1),
      (nm = Tc && (!document.documentMode || 9 < document.documentMode)));
    var Tc, Ec, K0;
    function fd() {
      ii && (ii.detachEvent("onpropertychange", um), (Si = ii = null));
    }
    function um(t) {
      if (t.propertyName === "value" && qo(Si)) {
        var l = [];
        (am(l, Si, t, Rr(t)), Ih(Ig, l));
      }
    }
    function Pg(t, l, e) {
      t === "focusin"
        ? (fd(), (ii = l), (Si = e), ii.attachEvent("onpropertychange", um))
        : t === "focusout" && fd();
    }
    function t5(t) {
      if (t === "selectionchange" || t === "keyup" || t === "keydown")
        return qo(Si);
    }
    function l5(t, l) {
      if (t === "click") return qo(l);
    }
    function e5(t, l) {
      if (t === "input" || t === "change") return qo(l);
    }
    function a5(t, l) {
      return (t === l && (t !== 0 || 1 / t === 1 / l)) || (t !== t && l !== l);
    }
    var Kl = typeof Object.is == "function" ? Object.is : a5;
    function Mi(t, l) {
      if (Kl(t, l)) return !0;
      if (
        typeof t != "object" ||
        t === null ||
        typeof l != "object" ||
        l === null
      )
        return !1;
      var e = Object.keys(t),
        a = Object.keys(l);
      if (e.length !== a.length) return !1;
      for (a = 0; a < e.length; a++) {
        var n = e[a];
        if (!Ef.call(l, n) || !Kl(t[n], l[n])) return !1;
      }
      return !0;
    }
    function Nf(t) {
      if (
        ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
      )
        return null;
      try {
        return t.activeElement || t.body;
      } catch {
        return t.body;
      }
    }
    function rd(t) {
      for (; t && t.firstChild;) t = t.firstChild;
      return t;
    }
    function sd(t, l) {
      var e = rd(t);
      t = 0;
      for (var a; e;) {
        if (e.nodeType === 3) {
          if (((a = t + e.textContent.length), t <= l && a >= l))
            return { node: e, offset: l - t };
          t = a;
        }
        t: {
          for (; e;) {
            if (e.nextSibling) {
              e = e.nextSibling;
              break t;
            }
            e = e.parentNode;
          }
          e = void 0;
        }
        e = rd(e);
      }
    }
    function im(t, l) {
      return t && l
        ? t === l
          ? !0
          : t && t.nodeType === 3
            ? !1
            : l && l.nodeType === 3
              ? im(t, l.parentNode)
              : "contains" in t
                ? t.contains(l)
                : t.compareDocumentPosition
                  ? !!(t.compareDocumentPosition(l) & 16)
                  : !1
        : !1;
    }
    function cm(t) {
      t =
        t != null &&
        t.ownerDocument != null &&
        t.ownerDocument.defaultView != null
          ? t.ownerDocument.defaultView
          : window;
      for (var l = Nf(t.document); l instanceof t.HTMLIFrameElement;) {
        try {
          var e = typeof l.contentWindow.location.href == "string";
        } catch {
          e = !1;
        }
        if (e) t = l.contentWindow;
        else break;
        l = Nf(t.document);
      }
      return l;
    }
    function Br(t) {
      var l = t && t.nodeName && t.nodeName.toLowerCase();
      return (
        l &&
        ((l === "input" &&
          (t.type === "text" ||
            t.type === "search" ||
            t.type === "tel" ||
            t.type === "url" ||
            t.type === "password")) ||
          l === "textarea" ||
          t.contentEditable === "true")
      );
    }
    var n5 = Je && "documentMode" in document && 11 >= document.documentMode,
      $n = null,
      _f = null,
      ci = null,
      Rf = !1;
    function dd(t, l, e) {
      var a =
        e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
      Rf ||
        $n == null ||
        $n !== Nf(a) ||
        ((a = $n),
        "selectionStart" in a && Br(a)
          ? (a = { start: a.selectionStart, end: a.selectionEnd })
          : ((a = (
              (a.ownerDocument && a.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (a = {
              anchorNode: a.anchorNode,
              anchorOffset: a.anchorOffset,
              focusNode: a.focusNode,
              focusOffset: a.focusOffset,
            })),
        (ci && Mi(ci, a)) ||
          ((ci = a),
          (a = _o(_f, "onSelect")),
          0 < a.length &&
            ((l = new Bo("onSelect", "select", null, l, e)),
            t.push({ event: l, listeners: a }),
            (l.target = $n))));
    }
    function Ja(t, l) {
      var e = {};
      return (
        (e[t.toLowerCase()] = l.toLowerCase()),
        (e["Webkit" + t] = "webkit" + l),
        (e["Moz" + t] = "moz" + l),
        e
      );
    }
    var Wn = {
        animationend: Ja("Animation", "AnimationEnd"),
        animationiteration: Ja("Animation", "AnimationIteration"),
        animationstart: Ja("Animation", "AnimationStart"),
        transitionrun: Ja("Transition", "TransitionRun"),
        transitionstart: Ja("Transition", "TransitionStart"),
        transitioncancel: Ja("Transition", "TransitionCancel"),
        transitionend: Ja("Transition", "TransitionEnd"),
      },
      J0 = {},
      om = {};
    Je &&
      ((om = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete Wn.animationend.animation,
        delete Wn.animationiteration.animation,
        delete Wn.animationstart.animation),
      "TransitionEvent" in window || delete Wn.transitionend.transition);
    function vn(t) {
      if (J0[t]) return J0[t];
      if (!Wn[t]) return t;
      var l = Wn[t],
        e;
      for (e in l) if (l.hasOwnProperty(e) && e in om) return (J0[t] = l[e]);
      return t;
    }
    var fm = vn("animationend"),
      rm = vn("animationiteration"),
      sm = vn("animationstart"),
      u5 = vn("transitionrun"),
      i5 = vn("transitionstart"),
      c5 = vn("transitioncancel"),
      dm = vn("transitionend"),
      hm = new Map(),
      Df =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    Df.push("scrollEnd");
    function me(t, l) {
      (hm.set(t, l), yn(l, [t]));
    }
    var o5 = 0;
    function Fe(t, l) {
      if (t.name != null && t.name !== "auto") return t.name;
      if (l.autoName !== null) return l.autoName;
      t = he.identifierPrefix;
      var e = o5++;
      return ((t = "_" + t + "t_" + e.toString(32) + "_"), (l.autoName = t));
    }
    function hd(t) {
      if (t == null || typeof t == "string") return t;
      var l = null,
        e = du;
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var n = t[e[a]];
          if (n != null) {
            if (n === "none") return "none";
            l = l == null ? n : l + (" " + n);
          }
        }
      return l ?? t.default;
    }
    function ta(t, l) {
      return (
        (t = hd(t)),
        (l = hd(l)),
        l == null ? (t === "auto" ? null : t) : l === "auto" ? null : l
      );
    }
    var oo =
        typeof reportError == "function"
          ? reportError
          : function (t) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var l = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof t == "object" &&
                    t !== null &&
                    typeof t.message == "string"
                      ? String(t.message)
                      : String(t),
                  error: t,
                });
                if (!window.dispatchEvent(l)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", t);
                return;
              }
              console.error(t);
            },
      Wl = [],
      In = 0,
      Yr = 0;
    function wo() {
      for (var t = In, l = (Yr = In = 0); l < t;) {
        var e = Wl[l];
        Wl[l++] = null;
        var a = Wl[l];
        Wl[l++] = null;
        var n = Wl[l];
        Wl[l++] = null;
        var u = Wl[l];
        if (((Wl[l++] = null), a !== null && n !== null)) {
          var i = a.pending;
          (i === null ? (n.next = n) : ((n.next = i.next), (i.next = n)),
            (a.pending = n));
        }
        u !== 0 && mm(e, n, u);
      }
    }
    function Go(t, l, e, a) {
      ((Wl[In++] = t),
        (Wl[In++] = l),
        (Wl[In++] = e),
        (Wl[In++] = a),
        (Yr |= a),
        (t.lanes |= a),
        (t = t.alternate),
        t !== null && (t.lanes |= a));
    }
    function qr(t, l, e, a) {
      return (Go(t, l, e, a), fo(t));
    }
    function gn(t, l) {
      return (Go(t, null, null, l), fo(t));
    }
    function mm(t, l, e) {
      t.lanes |= e;
      var a = t.alternate;
      a !== null && (a.lanes |= e);
      for (var n = !1, u = t.return; u !== null;)
        ((u.childLanes |= e),
          (a = u.alternate),
          a !== null && (a.childLanes |= e),
          u.tag === 22 &&
            ((t = u.stateNode), t === null || t._visibility & 1 || (n = !0)),
          (t = u),
          (u = u.return));
      return t.tag === 3
        ? ((u = t.stateNode),
          n &&
            l !== null &&
            ((n = 31 - Ll(e)),
            (t = u.hiddenUpdates),
            (a = t[n]),
            a === null ? (t[n] = [l]) : a.push(l),
            (l.lane = e | 536870912)),
          u)
        : null;
    }
    function fo(t) {
      if (50 < gi) throw ((gi = 0), (Wc = null), Error(O(185)));
      for (var l = t.return; l !== null;) ((t = l), (l = t.return));
      return t.tag === 3 ? t.stateNode : null;
    }
    var Pn = {};
    function f5(t, l, e, a) {
      ((this.tag = t),
        (this.key = e),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = l),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = a),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function _l(t, l, e, a) {
      return new f5(t, l, e, a);
    }
    function wr(t) {
      return ((t = t.prototype), !(!t || !t.isReactComponent));
    }
    function Ze(t, l) {
      var e = t.alternate;
      return (
        e === null
          ? ((e = _l(t.tag, l, t.key, t.mode)),
            (e.elementType = t.elementType),
            (e.type = t.type),
            (e.stateNode = t.stateNode),
            (e.alternate = t),
            (t.alternate = e))
          : ((e.pendingProps = l),
            (e.type = t.type),
            (e.flags = 0),
            (e.subtreeFlags = 0),
            (e.deletions = null)),
        (e.flags = t.flags & 1206910976),
        (e.childLanes = t.childLanes),
        (e.lanes = t.lanes),
        (e.child = t.child),
        (e.memoizedProps = t.memoizedProps),
        (e.memoizedState = t.memoizedState),
        (e.updateQueue = t.updateQueue),
        (l = t.dependencies),
        (e.dependencies =
          l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }),
        (e.sibling = t.sibling),
        (e.index = t.index),
        (e.ref = t.ref),
        (e.refCleanup = t.refCleanup),
        e
      );
    }
    function ym(t, l) {
      t.flags &= 1206910978;
      var e = t.alternate;
      return (
        e === null
          ? ((t.childLanes = 0),
            (t.lanes = l),
            (t.child = null),
            (t.subtreeFlags = 0),
            (t.memoizedProps = null),
            (t.memoizedState = null),
            (t.updateQueue = null),
            (t.dependencies = null),
            (t.stateNode = null))
          : ((t.childLanes = e.childLanes),
            (t.lanes = e.lanes),
            (t.child = e.child),
            (t.subtreeFlags = 0),
            (t.deletions = null),
            (t.memoizedProps = e.memoizedProps),
            (t.memoizedState = e.memoizedState),
            (t.updateQueue = e.updateQueue),
            (t.type = e.type),
            (l = e.dependencies),
            (t.dependencies =
              l === null
                ? null
                : { lanes: l.lanes, firstContext: l.firstContext })),
        t
      );
    }
    function Qc(t, l, e, a, n, u) {
      var i = 0;
      if (((a = t), typeof a == "function")) wr(a) && (i = 1);
      else if (typeof a == "string")
        i = Bb(t, e, He.current)
          ? 26
          : t === "html" || t === "head" || t === "body"
            ? 27
            : 5;
      else
        t: switch (a) {
          case pf:
            return (
              (t = _l(31, e, l, n)),
              (t.elementType = pf),
              (t.lanes = u),
              t
            );
          case Kn:
            return ln(e.children, n, u, l);
          case Dh:
            ((i = 8), (n |= 24));
            break;
          case vf:
            return (
              (t = _l(12, e, l, n | 2)),
              (t.elementType = vf),
              (t.lanes = u),
              t
            );
          case gf:
            return (
              (t = _l(13, e, l, n)),
              (t.elementType = gf),
              (t.lanes = u),
              t
            );
          case bf:
            return (
              (t = _l(19, e, l, n)),
              (t.elementType = bf),
              (t.lanes = u),
              t
            );
          case $v:
          case Sf:
            return (
              (t = n | 32),
              (t = _l(30, e, l, t)),
              (t.elementType = Sf),
              (t.lanes = u),
              (t.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              t
            );
          default:
            if (typeof a == "object" && a !== null)
              switch (a.$$typeof) {
                case Ne:
                  i = 10;
                  break t;
                case Hh:
                  i = 9;
                  break t;
                case zr:
                  i = 11;
                  break t;
                case Or:
                  i = 14;
                  break t;
                case ya:
                  ((i = 16), (a = null));
                  break t;
              }
            ((i = 29),
              (e = Error(O(130, t === null ? "null" : typeof t, ""))),
              (a = null));
        }
      return (
        (l = _l(i, e, l, n)),
        (l.elementType = t),
        (l.type = a),
        (l.lanes = u),
        l
      );
    }
    function ln(t, l, e, a) {
      return ((t = _l(7, t, a, l)), (t.lanes = e), t);
    }
    function F0(t, l, e) {
      return ((t = _l(6, t, null, l)), (t.lanes = e), t);
    }
    function vm(t) {
      var l = _l(18, null, null, 0);
      return ((l.stateNode = t), l);
    }
    function k0(t, l, e) {
      return (
        (l = _l(4, t.children !== null ? t.children : [], t.key, l)),
        (l.lanes = e),
        (l.stateNode = {
          containerInfo: t.containerInfo,
          pendingChildren: null,
          implementation: t.implementation,
        }),
        l
      );
    }
    var md = new WeakMap();
    function le(t, l) {
      if (typeof t == "object" && t !== null) {
        var e = md.get(t);
        return e !== void 0
          ? e
          : ((l = { value: t, source: l, stack: K1(l) }), md.set(t, l), l);
      }
      return { value: t, source: l, stack: K1(l) };
    }
    var tu = [],
      lu = 0,
      ro = null,
      xi = 0,
      Il = [],
      Pl = 0,
      Ua = null,
      Re = 1,
      De = "";
    function Ve(t, l) {
      ((tu[lu++] = xi), (tu[lu++] = ro), (ro = t), (xi = l));
    }
    function gm(t, l, e) {
      ((Il[Pl++] = Re), (Il[Pl++] = De), (Il[Pl++] = Ua), (Ua = t));
      var a = Re;
      t = De;
      var n = 32 - Ll(a) - 1;
      ((a &= ~(1 << n)), (e += 1));
      var u = 32 - Ll(l) + n;
      if (30 < u) {
        var i = n - (n % 5);
        ((u = (a & ((1 << i) - 1)).toString(32)),
          (a >>= i),
          (n -= i),
          (Re = (1 << (32 - Ll(l) + n)) | (e << n) | a),
          (De = u + t));
      } else ((Re = (1 << u) | (e << n) | a), (De = t));
    }
    function jo(t) {
      t.return !== null && (Ve(t, 1), gm(t, 1, 0));
    }
    function Gr(t) {
      for (; t === ro;)
        ((ro = tu[--lu]), (tu[lu] = null), (xi = tu[--lu]), (tu[lu] = null));
      for (; t === Ua;)
        ((Ua = Il[--Pl]),
          (Il[Pl] = null),
          (De = Il[--Pl]),
          (Il[Pl] = null),
          (Re = Il[--Pl]),
          (Il[Pl] = null));
    }
    function bm(t, l) {
      ((Il[Pl++] = Re),
        (Il[Pl++] = De),
        (Il[Pl++] = Ua),
        (Re = l.id),
        (De = l.overflow),
        (Ua = t));
    }
    var al = null,
      Ct = null,
      ut = !1,
      za = null,
      ee = !1,
      Hf = Error(O(519));
    function Ba(t) {
      var l = Error(
        O(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (Ti(le(l, t)), Hf);
    }
    function yd(t) {
      var l = t.stateNode,
        e = t.type,
        a = t.memoizedProps;
      switch (((l[cl] = t), (l[Hl] = a), e)) {
        case "dialog":
          (it("cancel", l), it("close", l));
          break;
        case "iframe":
        case "object":
        case "embed":
          it("load", l);
          break;
        case "video":
        case "audio":
          for (e = 0; e < Ci.length; e++) it(Ci[e], l);
          break;
        case "source":
          it("error", l);
          break;
        case "img":
        case "image":
        case "link":
          (it("error", l), it("load", l));
          break;
        case "details":
          it("toggle", l);
          break;
        case "input":
          (it("invalid", l),
            Fh(
              l,
              a.value,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
              !0,
            ));
          break;
        case "select":
          it("invalid", l);
          break;
        case "textarea":
          (it("invalid", l), $h(l, a.value, a.defaultValue, a.children));
      }
      ((e = a.children),
        (typeof e != "string" &&
          typeof e != "number" &&
          typeof e != "bigint") ||
        l.textContent === "" + e ||
        a.suppressHydrationWarning === !0 ||
        ty(l.textContent, e)
          ? (a.popover != null && (it("beforetoggle", l), it("toggle", l)),
            a.onScroll != null && it("scroll", l),
            a.onScrollEnd != null && it("scrollend", l),
            a.onClick != null && (l.onclick = _e),
            (l = !0))
          : (l = !1),
        l || Ba(t, !0));
    }
    function so(t) {
      for (al = t.return; al;)
        switch (al.tag) {
          case 5:
          case 31:
          case 13:
            ee = !1;
            return;
          case 27:
          case 3:
            ee = !0;
            return;
          default:
            al = al.return;
        }
    }
    function jn(t) {
      if (t !== al) return !1;
      if (!ut) return (so(t), (ut = !0), !1);
      var l = t.tag,
        e;
      if (
        ((e = l !== 3 && l !== 27) &&
          ((e = l === 5) &&
            ((e = t.type),
            (e =
              !(e !== "form" && e !== "button") ||
              gr(t.type, t.memoizedProps))),
          (e = !e)),
        e && Ct && Ba(t),
        so(t),
        l === 13)
      ) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(O(317));
        Ct = sh(t);
      } else if (l === 31) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(O(317));
        Ct = sh(t);
      } else
        l === 27
          ? ((l = Ct),
            ja(t.type) ? ((t = Mr), (Mr = null), (Ct = t)) : (Ct = l))
          : (Ct = al ? ae(t.stateNode.nextSibling) : null);
      return !0;
    }
    function un() {
      ((Ct = al = null), (ut = !1));
    }
    function $0() {
      var t = za;
      return (
        t !== null &&
          (Al === null ? (Al = t) : Al.push.apply(Al, t), (za = null)),
        t
      );
    }
    function Ti(t) {
      za === null ? (za = [t]) : za.push(t);
    }
    var Uf = Ye(null),
      bn = null,
      Le = null;
    function Sa(t, l, e) {
      (At(Uf, l._currentValue), (l._currentValue = e));
    }
    function Ke(t) {
      ((t._currentValue = Uf.current), fl(Uf));
    }
    function Vc(t, l, e) {
      for (; t !== null;) {
        var a = t.alternate;
        if (
          ((t.childLanes & l) !== l
            ? ((t.childLanes |= l), a !== null && (a.childLanes |= l))
            : a !== null && (a.childLanes & l) !== l && (a.childLanes |= l),
          t === e)
        )
          break;
        t = t.return;
      }
    }
    function Bf(t, l, e, a) {
      var n = t.child;
      for (n !== null && (n.return = t); n !== null;) {
        var u = n.dependencies;
        if (u !== null) {
          var i = n.child;
          u = u.firstContext;
          t: for (; u !== null;) {
            var o = u;
            u = n;
            for (var f = 0; f < l.length; f++)
              if (o.context === l[f]) {
                ((u.lanes |= e),
                  (o = u.alternate),
                  o !== null && (o.lanes |= e),
                  Vc(u.return, e, t),
                  a || (i = null));
                break t;
              }
            u = o.next;
          }
        } else if (n.tag === 18) {
          if (((i = n.return), i === null)) throw Error(O(341));
          ((i.lanes |= e),
            (u = i.alternate),
            u !== null && (u.lanes |= e),
            Vc(i, e, t),
            (i = null));
        } else
          n.tag === 13 &&
          n.memoizedState !== null &&
          n.memoizedState.dehydrated === null
            ? ((n.lanes |= e),
              (i = n.alternate),
              i !== null && (i.lanes |= e),
              Vc(n.return, e, t),
              (i = n.child),
              (i = i !== null ? i.sibling : null))
            : (i = n.child);
        if (i !== null) i.return = n;
        else
          for (i = n; i !== null;) {
            if (i === t) {
              i = null;
              break;
            }
            if (((n = i.sibling), n !== null)) {
              ((n.return = i.return), (i = n));
              break;
            }
            i = i.return;
          }
        n = i;
      }
    }
    function cn(t, l, e, a) {
      t = null;
      for (var n = l, u = !1; n !== null;) {
        if (!u) {
          if ((n.flags & 524288) !== 0) u = !0;
          else if ((n.flags & 262144) !== 0) break;
        }
        if (n.tag === 10) {
          var i = n.alternate;
          if (i === null) throw Error(O(387));
          if (((i = i.memoizedProps), i !== null)) {
            var o = n.type;
            Kl(n.pendingProps.value, i.value) ||
              (t !== null ? t.push(o) : (t = [o]));
          }
        } else if (n === ao.current) {
          if (((i = n.alternate), i === null)) throw Error(O(387));
          i.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
            (t !== null ? t.push(Tu) : (t = [Tu]));
        }
        n = n.return;
      }
      return (t !== null && Bf(l, t, e, a), (l.flags |= 262144), t !== null);
    }
    function ho(t) {
      for (t = t.firstContext; t !== null;) {
        if (!Kl(t.context._currentValue, t.memoizedValue)) return !0;
        t = t.next;
      }
      return !1;
    }
    function on(t) {
      ((bn = t),
        (Le = null),
        (t = t.dependencies),
        t !== null && (t.firstContext = null));
    }
    function ol(t) {
      return pm(bn, t);
    }
    function zc(t, l) {
      return (bn === null && on(t), pm(t, l));
    }
    function pm(t, l) {
      var e = l._currentValue;
      if (((l = { context: l, memoizedValue: e, next: null }), Le === null)) {
        if (t === null) throw Error(O(308));
        ((Le = l),
          (t.dependencies = { lanes: 0, firstContext: l }),
          (t.flags |= 524288));
      } else Le = Le.next = l;
      return e;
    }
    var r5 =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var t = [],
                l = (this.signal = {
                  aborted: !1,
                  addEventListener: function (e, a) {
                    t.push(a);
                  },
                });
              this.abort = function () {
                ((l.aborted = !0),
                  t.forEach(function (e) {
                    return e();
                  }));
              };
            },
      s5 = kt.unstable_scheduleCallback,
      d5 = kt.unstable_NormalPriority,
      Qt = {
        $$typeof: Ne,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function jr() {
      return { controller: new r5(), data: new Map(), refCount: 0 };
    }
    function ji(t) {
      (t.refCount--,
        t.refCount === 0 &&
          s5(d5, function () {
            t.controller.abort();
          }));
    }
    function vd(t, l) {
      if ((t.pendingLanes & 4194048) !== 0) {
        var e = t.transitionTypes;
        for (
          e === null && (e = t.transitionTypes = []), t = 0;
          t < l.length;
          t++
        ) {
          var a = l[t];
          e.indexOf(a) === -1 && e.push(a);
        }
      }
    }
    var ai = null;
    function h5(t) {
      var l = t.transitionTypes;
      return ((t.transitionTypes = null), l);
    }
    var oi = null,
      Yf = 0,
      fn = 0,
      iu = null;
    function m5(t, l) {
      if (oi === null) {
        var e = (oi = []);
        ((Yf = 0),
          (fn = ms()),
          (iu = {
            status: "pending",
            value: void 0,
            then: function (a) {
              e.push(a);
            },
          }));
      }
      return (Yf++, l.then(gd, gd), l);
    }
    function gd() {
      if (--Yf === 0 && ((ai = null), oi !== null)) {
        iu !== null && (iu.status = "fulfilled");
        var t = oi;
        ((oi = null), (fn = 0), (iu = null));
        for (var l = 0; l < t.length; l++) (0, t[l])();
      }
    }
    function y5(t, l) {
      var e = [],
        a = {
          status: "pending",
          value: null,
          reason: null,
          then: function (n) {
            e.push(n);
          },
        };
      return (
        t.then(
          function () {
            ((a.status = "fulfilled"), (a.value = l));
            for (var n = 0; n < e.length; n++) (0, e[n])(l);
          },
          function (n) {
            for (a.status = "rejected", a.reason = n, n = 0; n < e.length; n++)
              (0, e[n])(void 0);
          },
        ),
        a
      );
    }
    var bd = k.S;
    k.S = function (t, l) {
      if (
        ((q2 = Ql()),
        typeof l == "object" &&
          l !== null &&
          typeof l.then == "function" &&
          m5(t, l),
        ai !== null)
      )
        for (var e = Su; e !== null;) (vd(e, ai), (e = e.next));
      if (((e = t.types), e !== null)) {
        for (var a = Su; a !== null;) (vd(a, e), (a = a.next));
        if (fn !== 0) {
          ((a = ai), a === null && (a = ai = []));
          for (var n = 0; n < e.length; n++) {
            var u = e[n];
            a.indexOf(u) === -1 && a.push(u);
          }
        }
      }
      bd !== null && bd(t, l);
    };
    var en = Ye(null);
    function Xr() {
      var t = en.current;
      return t !== null ? t : Tt.pooledCache;
    }
    function Lc(t, l) {
      l === null ? At(en, en.current) : At(en, l.pool);
    }
    function Sm() {
      var t = Xr();
      return t === null ? null : { parent: Qt._currentValue, pool: t };
    }
    var Au = Error(O(460)),
      Qr = Error(O(474)),
      Xo = Error(O(542)),
      mo = { then: function () {} };
    function pd(t) {
      return ((t = t.status), t === "fulfilled" || t === "rejected");
    }
    function Mm(t, l, e) {
      switch (
        ((e = t[e]),
        e === void 0 ? t.push(l) : e !== l && (l.then(_e, _e), (l = e)),
        l.status)
      ) {
        case "fulfilled":
          return l.value;
        case "rejected":
          throw (
            (t = l.reason),
            Md(t),
            t === void 0 && !("reason" in l) ? Error(O(600)) : t
          );
        default:
          if (typeof l.status == "string") l.then(_e, _e);
          else {
            if (((t = Tt), t !== null && 100 < t.shellSuspendCounter))
              throw Error(O(482));
            ((t = l),
              (t.status = "pending"),
              t.then(
                function (a) {
                  if (l.status === "pending") {
                    var n = l;
                    ((n.status = "fulfilled"), (n.value = a));
                  }
                },
                function (a) {
                  if (l.status === "pending") {
                    var n = l;
                    ((n.status = "rejected"), (n.reason = a));
                  }
                },
              ));
          }
          switch (l.status) {
            case "fulfilled":
              return l.value;
            case "rejected":
              throw ((t = l.reason), Md(t), t);
          }
          throw ((an = l), Au);
      }
    }
    function $a(t) {
      try {
        var l = t._init;
        return l(t._payload);
      } catch (e) {
        throw e !== null && typeof e == "object" && typeof e.then == "function"
          ? ((an = e), Au)
          : e;
      }
    }
    var an = null;
    function Sd() {
      if (an === null) throw Error(O(459));
      var t = an;
      return ((an = null), t);
    }
    function Md(t) {
      if (t === Au || t === Xo) throw Error(O(483));
    }
    var cu = null,
      Ei = 0;
    function Oc(t) {
      var l = Ei;
      return ((Ei += 1), cu === null && (cu = []), Mm(cu, t, l));
    }
    function da(t, l) {
      ((l = l.props.ref), (t.ref = l !== void 0 ? l : null));
    }
    function Cc(t, l) {
      throw l.$$typeof === kv
        ? Error(O(525))
        : ((t = Object.prototype.toString.call(l)),
          Error(
            O(
              31,
              t === "[object Object]"
                ? "object with keys {" + Object.keys(l).join(", ") + "}"
                : t,
            ),
          ));
    }
    function xm(t) {
      function l(y, m) {
        if (t) {
          var b = y.deletions;
          b === null ? ((y.deletions = [m]), (y.flags |= 16)) : b.push(m);
        }
      }
      function e(y, m) {
        if (!t) return null;
        for (; m !== null;) (l(y, m), (m = m.sibling));
        return null;
      }
      function a(y) {
        for (var m = new Map(); y !== null;)
          (y.key === null ? m.set(y.index, y) : m.set(y.key, y),
            (y = y.sibling));
        return m;
      }
      function n(y, m) {
        return ((y = Ze(y, m)), (y.index = 0), (y.sibling = null), y);
      }
      function u(y, m, b) {
        return (
          (y.index = b),
          t
            ? ((b = y.alternate),
              b !== null
                ? ((b = b.index), b < m ? ((y.flags |= 2), m) : b)
                : ((y.flags |= 134217730), m))
            : ((y.flags |= 1048576), m)
        );
      }
      function i(y) {
        return (t && y.alternate === null && (y.flags |= 134217730), y);
      }
      function o(y, m, b, T) {
        return m === null || m.tag !== 6
          ? ((m = F0(b, y.mode, T)), (m.return = y), m)
          : ((m = n(m, b)), (m.return = y), m);
      }
      function f(y, m, b, T) {
        var V = b.type;
        return V === Kn
          ? ((y = S(y, m, b.props.children, T, b.key)), da(y, b), y)
          : m !== null &&
              (m.elementType === V ||
                (typeof V == "object" &&
                  V !== null &&
                  V.$$typeof === ya &&
                  $a(V) === m.type))
            ? ((m = n(m, b.props)), da(m, b), (m.return = y), m)
            : ((m = Qc(b.type, b.key, b.props, null, y.mode, T)),
              da(m, b),
              (m.return = y),
              m);
      }
      function d(y, m, b, T) {
        return m === null ||
          m.tag !== 4 ||
          m.stateNode.containerInfo !== b.containerInfo ||
          m.stateNode.implementation !== b.implementation
          ? ((m = k0(b, y.mode, T)), (m.return = y), m)
          : ((m = n(m, b.children || [])), (m.return = y), m);
      }
      function S(y, m, b, T, V) {
        return m === null || m.tag !== 7
          ? ((m = ln(b, y.mode, T, V)), (m.return = y), m)
          : ((m = n(m, b)), (m.return = y), m);
      }
      function M(y, m, b) {
        if (
          (typeof m == "string" && m !== "") ||
          typeof m == "number" ||
          typeof m == "bigint"
        )
          return ((m = F0("" + m, y.mode, b)), (m.return = y), m);
        if (typeof m == "object" && m !== null) {
          switch (m.$$typeof) {
            case gc:
              return (
                (b = Qc(m.type, m.key, m.props, null, y.mode, b)),
                da(b, m),
                (b.return = y),
                b
              );
            case ti:
              return ((m = k0(m, y.mode, b)), (m.return = y), m);
            case ya:
              return ((m = $a(m)), M(y, m, b));
          }
          if (li(m) || Fu(m))
            return ((m = ln(m, y.mode, b, null)), (m.return = y), m);
          if (typeof m.then == "function") return M(y, Oc(m), b);
          if (m.$$typeof === Ne) return M(y, zc(y, m), b);
          Cc(y, m);
        }
        return null;
      }
      function h(y, m, b, T) {
        var V = m !== null ? m.key : null;
        if (
          (typeof b == "string" && b !== "") ||
          typeof b == "number" ||
          typeof b == "bigint"
        )
          return V !== null ? null : o(y, m, "" + b, T);
        if (typeof b == "object" && b !== null) {
          switch (b.$$typeof) {
            case gc:
              return b.key === V ? f(y, m, b, T) : null;
            case ti:
              return b.key === V ? d(y, m, b, T) : null;
            case ya:
              return ((b = $a(b)), h(y, m, b, T));
          }
          if (li(b) || Fu(b)) return V !== null ? null : S(y, m, b, T, null);
          if (typeof b.then == "function") return h(y, m, Oc(b), T);
          if (b.$$typeof === Ne) return h(y, m, zc(y, b), T);
          Cc(y, b);
        }
        return null;
      }
      function v(y, m, b, T, V) {
        if (
          (typeof T == "string" && T !== "") ||
          typeof T == "number" ||
          typeof T == "bigint"
        )
          return ((y = y.get(b) || null), o(m, y, "" + T, V));
        if (typeof T == "object" && T !== null) {
          switch (T.$$typeof) {
            case gc:
              return (
                (y = y.get(T.key === null ? b : T.key) || null),
                f(m, y, T, V)
              );
            case ti:
              return (
                (y = y.get(T.key === null ? b : T.key) || null),
                d(m, y, T, V)
              );
            case ya:
              return ((T = $a(T)), v(y, m, b, T, V));
          }
          if (li(T) || Fu(T))
            return ((y = y.get(b) || null), S(m, y, T, V, null));
          if (typeof T.then == "function") return v(y, m, b, Oc(T), V);
          if (T.$$typeof === Ne) return v(y, m, b, zc(m, T), V);
          Cc(m, T);
        }
        return null;
      }
      function U(y, m, b, T) {
        for (
          var V = null, lt = null, K = m, F = (m = 0), Nt = null;
          K !== null && F < b.length;
          F++
        ) {
          K.index > F ? ((Nt = K), (K = null)) : (Nt = K.sibling);
          var W = h(y, K, b[F], T);
          if (W === null) {
            K === null && (K = Nt);
            break;
          }
          (t && K && W.alternate === null && l(y, K),
            (m = u(W, m, F)),
            lt === null ? (V = W) : (lt.sibling = W),
            (lt = W),
            (K = Nt));
        }
        if (F === b.length) return (e(y, K), ut && Ve(y, F), V);
        if (K === null) {
          for (; F < b.length; F++)
            ((K = M(y, b[F], T)),
              K !== null &&
                ((m = u(K, m, F)),
                lt === null ? (V = K) : (lt.sibling = K),
                (lt = K)));
          return (ut && Ve(y, F), V);
        }
        for (K = a(K); F < b.length; F++)
          ((Nt = v(K, y, F, b[F], T)),
            Nt !== null &&
              (t &&
                ((W = Nt.alternate),
                W !== null && K.delete(W.key === null ? F : W.key)),
              (m = u(Nt, m, F)),
              lt === null ? (V = Nt) : (lt.sibling = Nt),
              (lt = Nt)));
        return (
          t &&
            K.forEach(function (hl) {
              return l(y, hl);
            }),
          ut && Ve(y, F),
          V
        );
      }
      function j(y, m, b, T) {
        if (b == null) throw Error(O(151));
        for (
          var V = null, lt = null, K = m, F = (m = 0), Nt = null, W = b.next();
          K !== null && !W.done;
          F++, W = b.next()
        ) {
          K.index > F ? ((Nt = K), (K = null)) : (Nt = K.sibling);
          var hl = h(y, K, W.value, T);
          if (hl === null) {
            K === null && (K = Nt);
            break;
          }
          (t && K && hl.alternate === null && l(y, K),
            (m = u(hl, m, F)),
            lt === null ? (V = hl) : (lt.sibling = hl),
            (lt = hl),
            (K = Nt));
        }
        if (W.done) return (e(y, K), ut && Ve(y, F), V);
        if (K === null) {
          for (; !W.done; F++, W = b.next())
            ((W = M(y, W.value, T)),
              W !== null &&
                ((m = u(W, m, F)),
                lt === null ? (V = W) : (lt.sibling = W),
                (lt = W)));
          return (ut && Ve(y, F), V);
        }
        for (K = a(K); !W.done; F++, W = b.next())
          ((W = v(K, y, F, W.value, T)),
            W !== null &&
              (t &&
                ((Nt = W.alternate),
                Nt !== null && K.delete(Nt.key === null ? F : Nt.key)),
              (m = u(W, m, F)),
              lt === null ? (V = W) : (lt.sibling = W),
              (lt = W)));
        return (
          t &&
            K.forEach(function (ve) {
              return l(y, ve);
            }),
          ut && Ve(y, F),
          V
        );
      }
      function $(y, m, b, T) {
        if (
          (typeof b == "object" &&
            b !== null &&
            b.type === Kn &&
            b.key === null &&
            b.props.ref === void 0 &&
            (b = b.props.children),
          typeof b == "object" && b !== null)
        ) {
          switch (b.$$typeof) {
            case gc:
              t: {
                for (var V = b.key; m !== null;) {
                  if (m.key === V) {
                    if (((V = b.type), V === Kn)) {
                      if (m.tag === 7) {
                        (e(y, m.sibling),
                          (T = n(m, b.props.children)),
                          da(T, b),
                          (T.return = y),
                          (y = T));
                        break t;
                      }
                    } else if (
                      m.elementType === V ||
                      (typeof V == "object" &&
                        V !== null &&
                        V.$$typeof === ya &&
                        $a(V) === m.type)
                    ) {
                      (e(y, m.sibling),
                        (T = n(m, b.props)),
                        da(T, b),
                        (T.return = y),
                        (y = T));
                      break t;
                    }
                    e(y, m);
                    break;
                  } else l(y, m);
                  m = m.sibling;
                }
                b.type === Kn
                  ? ((T = ln(b.props.children, y.mode, T, b.key)),
                    da(T, b),
                    (T.return = y),
                    (y = T))
                  : ((T = Qc(b.type, b.key, b.props, null, y.mode, T)),
                    da(T, b),
                    (T.return = y),
                    (y = T));
              }
              return i(y);
            case ti:
              t: {
                for (V = b.key; m !== null;) {
                  if (m.key === V)
                    if (
                      m.tag === 4 &&
                      m.stateNode.containerInfo === b.containerInfo &&
                      m.stateNode.implementation === b.implementation
                    ) {
                      (e(y, m.sibling),
                        (T = n(m, b.children || [])),
                        (T.return = y),
                        (y = T));
                      break t;
                    } else {
                      e(y, m);
                      break;
                    }
                  else l(y, m);
                  m = m.sibling;
                }
                ((T = k0(b, y.mode, T)), (T.return = y), (y = T));
              }
              return i(y);
            case ya:
              return ((b = $a(b)), $(y, m, b, T));
          }
          if (li(b)) return U(y, m, b, T);
          if (Fu(b)) {
            if (((V = Fu(b)), typeof V != "function")) throw Error(O(150));
            return ((b = V.call(b)), j(y, m, b, T));
          }
          if (typeof b.then == "function") return $(y, m, Oc(b), T);
          if (b.$$typeof === Ne) return $(y, m, zc(y, b), T);
          Cc(y, b);
        }
        return (typeof b == "string" && b !== "") ||
          typeof b == "number" ||
          typeof b == "bigint"
          ? ((b = "" + b),
            m !== null && m.tag === 6
              ? (e(y, m.sibling), (T = n(m, b)), (T.return = y), (y = T))
              : (e(y, m), (T = F0(b, y.mode, T)), (T.return = y), (y = T)),
            i(y))
          : e(y, m);
      }
      return function (y, m, b, T) {
        try {
          Ei = 0;
          var V = $(y, m, b, T);
          return ((cu = null), V);
        } catch (K) {
          if (K === Au || K === Xo) throw K;
          var lt = _l(29, K, null, y.mode);
          return ((lt.lanes = T), (lt.return = y), lt);
        } finally {
        }
      };
    }
    var rn = xm(!0),
      Tm = xm(!1),
      va = !1;
    function Vr(t) {
      t.updateQueue = {
        baseState: t.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function qf(t, l) {
      ((t = t.updateQueue),
        l.updateQueue === t &&
          (l.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null,
          }));
    }
    function Oa(t) {
      return { lane: t, tag: 0, payload: null, callback: null, next: null };
    }
    function Ca(t, l, e) {
      var a = t.updateQueue;
      if (a === null) return null;
      if (((a = a.shared), (yt & 2) !== 0)) {
        var n = a.pending;
        return (
          n === null ? (l.next = l) : ((l.next = n.next), (n.next = l)),
          (a.pending = l),
          (l = fo(t)),
          mm(t, null, e),
          l
        );
      }
      return (Go(t, a, l, e), fo(t));
    }
    function fi(t, l, e) {
      if (
        ((l = l.updateQueue),
        l !== null && ((l = l.shared), (e & 4194048) !== 0))
      ) {
        var a = l.lanes;
        ((a &= t.pendingLanes), (e |= a), (l.lanes = e), jh(t, e));
      }
    }
    function W0(t, l) {
      var e = t.updateQueue,
        a = t.alternate;
      if (a !== null && ((a = a.updateQueue), e === a)) {
        var n = null,
          u = null;
        if (((e = e.firstBaseUpdate), e !== null)) {
          do {
            var i = {
              lane: e.lane,
              tag: e.tag,
              payload: e.payload,
              callback: null,
              next: null,
            };
            (u === null ? (n = u = i) : (u = u.next = i), (e = e.next));
          } while (e !== null);
          u === null ? (n = u = l) : (u = u.next = l);
        } else n = u = l;
        ((e = {
          baseState: a.baseState,
          firstBaseUpdate: n,
          lastBaseUpdate: u,
          shared: a.shared,
          callbacks: a.callbacks,
        }),
          (t.updateQueue = e));
        return;
      }
      ((t = e.lastBaseUpdate),
        t === null ? (e.firstBaseUpdate = l) : (t.next = l),
        (e.lastBaseUpdate = l));
    }
    var wf = !1;
    function ri() {
      if (wf) {
        var t = iu;
        if (t !== null) throw t;
      }
    }
    function si(t, l, e, a) {
      wf = !1;
      var n = t.updateQueue;
      va = !1;
      var u = n.firstBaseUpdate,
        i = n.lastBaseUpdate,
        o = n.shared.pending;
      if (o !== null) {
        n.shared.pending = null;
        var f = o,
          d = f.next;
        ((f.next = null), i === null ? (u = d) : (i.next = d), (i = f));
        var S = t.alternate;
        S !== null &&
          ((S = S.updateQueue),
          (o = S.lastBaseUpdate),
          o !== i &&
            (o === null ? (S.firstBaseUpdate = d) : (o.next = d),
            (S.lastBaseUpdate = f)));
      }
      if (u !== null) {
        var M = n.baseState;
        ((i = 0), (S = d = f = null), (o = u));
        do {
          var h = o.lane & -536870913,
            v = h !== o.lane;
          if (v ? (ot & h) === h : (a & h) === h) {
            (h !== 0 && h === fn && (wf = !0),
              S !== null &&
                (S = S.next =
                  {
                    lane: 0,
                    tag: o.tag,
                    payload: o.payload,
                    callback: null,
                    next: null,
                  }));
            t: {
              var U = t,
                j = o;
              h = l;
              var $ = e;
              switch (j.tag) {
                case 1:
                  if (((U = j.payload), typeof U == "function")) {
                    M = U.call($, M, h);
                    break t;
                  }
                  M = U;
                  break t;
                case 3:
                  U.flags = (U.flags & -65537) | 128;
                case 0:
                  if (
                    ((U = j.payload),
                    (h = typeof U == "function" ? U.call($, M, h) : U),
                    h == null)
                  )
                    break t;
                  M = Et({}, M, h);
                  break t;
                case 2:
                  va = !0;
              }
            }
            ((h = o.callback),
              h !== null &&
                ((t.flags |= 64),
                v && (t.flags |= 8192),
                (v = n.callbacks),
                v === null ? (n.callbacks = [h]) : v.push(h)));
          } else
            ((v = {
              lane: h,
              tag: o.tag,
              payload: o.payload,
              callback: o.callback,
              next: null,
            }),
              S === null ? ((d = S = v), (f = M)) : (S = S.next = v),
              (i |= h));
          if (((o = o.next), o === null)) {
            if (((o = n.shared.pending), o === null)) break;
            ((v = o),
              (o = v.next),
              (v.next = null),
              (n.lastBaseUpdate = v),
              (n.shared.pending = null));
          }
        } while (!0);
        (S === null && (f = M),
          (n.baseState = f),
          (n.firstBaseUpdate = d),
          (n.lastBaseUpdate = S),
          u === null && (n.shared.lanes = 0),
          (wa |= i),
          (t.lanes = i),
          (t.memoizedState = M));
      }
    }
    function Em(t, l) {
      if (typeof t != "function") throw Error(O(191, t));
      t.call(l);
    }
    function zm(t, l) {
      var e = t.callbacks;
      if (e !== null)
        for (t.callbacks = null, t = 0; t < e.length; t++) Em(e[t], l);
    }
    var Ya = Ye(null),
      yo = Ye(0);
    function xd(t, l) {
      ((t = Ie), At(yo, t), At(Ya, l), (Ie = t | l.baseLanes));
    }
    function Gf() {
      (At(yo, Ie), At(Ya, Ya.current));
    }
    function Lr() {
      ((Ie = yo.current), fl(Ya), fl(yo));
    }
    var dl = Ye(null),
      gl = null;
    function Aa(t) {
      var l = t.alternate;
      (At(rl, rl.current & 1),
        At(dl, t),
        gl === null &&
          (l === null || Ya.current !== null || l.memoizedState !== null) &&
          (gl = t));
    }
    function jf(t) {
      (At(rl, rl.current), At(dl, t), gl === null && (gl = t));
    }
    function Om(t) {
      t.tag === 22
        ? (At(rl, rl.current), At(dl, t), gl === null && (gl = t))
        : Na();
    }
    function Na() {
      (At(rl, rl.current), At(dl, dl.current));
    }
    function Gl(t) {
      (fl(dl), gl === t && (gl = null), fl(rl));
    }
    var rl = Ye(0);
    function zi(t, l) {
      (At(dl, dl.current), At(rl, l));
    }
    function Zr(t) {
      (fl(rl), fl(dl), gl === t && (gl = null));
    }
    function vo(t) {
      for (var l = t; l !== null;) {
        if (l.tag === 13) {
          var e = l.memoizedState;
          if (e !== null && ((e = e.dehydrated), e === null || Sr(e) || bs(e)))
            return l;
        } else if (
          l.tag === 19 &&
          l.memoizedProps.revealOrder !== "independent"
        ) {
          if ((l.flags & 128) !== 0) return l;
        } else if (l.child !== null) {
          ((l.child.return = l), (l = l.child));
          continue;
        }
        if (l === t) break;
        for (; l.sibling === null;) {
          if (l.return === null || l.return === t) return null;
          l = l.return;
        }
        ((l.sibling.return = l.return), (l = l.sibling));
      }
      return null;
    }
    var ke = 0,
      et = null,
      xt = null,
      Xt = null,
      go = !1,
      ou = !1,
      sn = !1,
      bo = 0,
      Oi = 0,
      fu = null,
      v5 = 0;
    function Yt() {
      throw Error(O(321));
    }
    function Kr(t, l) {
      if (l === null) return !1;
      for (var e = 0; e < l.length && e < t.length; e++)
        if (!Kl(t[e], l[e])) return !1;
      return !0;
    }
    function Jr(t, l, e, a, n, u) {
      return (
        (ke = u),
        (et = l),
        (l.memoizedState = null),
        (l.updateQueue = null),
        (l.lanes = 0),
        (k.H = t === null || t.memoizedState === null ? a2 : n2),
        (sn = !1),
        (u = e(a, n)),
        (sn = !1),
        ou && (u = Am(l, e, a, n)),
        Cm(t),
        u
      );
    }
    function Cm(t) {
      k.H = po;
      var l = xt !== null && xt.next !== null;
      if (
        ((ke = 0), (Xt = xt = et = null), (go = !1), (Oi = 0), (fu = null), l)
      )
        throw Error(O(300));
      t === null ||
        Vt ||
        ((t = t.dependencies), t !== null && ho(t) && (Vt = !0));
    }
    function Am(t, l, e, a) {
      et = t;
      var n = 0;
      do {
        if ((ou && (fu = null), (Oi = 0), (ou = !1), 25 <= n))
          throw Error(O(301));
        if (((n += 1), (Xt = xt = null), t.updateQueue != null)) {
          var u = t.updateQueue;
          ((u.lastEffect = null),
            (u.events = null),
            (u.stores = null),
            u.memoCache != null && (u.memoCache.index = 0));
        }
        ((k.H = E5), (u = l(e, a)));
      } while (ou);
      return u;
    }
    function g5() {
      var t = k.H,
        l = t.useState()[0];
      return (
        (l = typeof l.then == "function" ? Xi(l) : l),
        (t = t.useState()[0]),
        (xt !== null ? xt.memoizedState : null) !== t && (et.flags |= 1024),
        l
      );
    }
    function Fr() {
      var t = bo !== 0;
      return ((bo = 0), t);
    }
    function kr(t, l, e) {
      ((l.updateQueue = t.updateQueue), (l.flags &= -2053), (t.lanes &= ~e));
    }
    function $r(t) {
      if (go) {
        for (t = t.memoizedState; t !== null;) {
          var l = t.queue;
          (l !== null && (l.pending = null), (t = t.next));
        }
        go = !1;
      }
      ((ke = 0), (Xt = xt = et = null), (ou = !1), (Oi = bo = 0), (fu = null));
    }
    function xl() {
      var t = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        Xt === null ? (et.memoizedState = Xt = t) : (Xt = Xt.next = t),
        Xt
      );
    }
    function wt() {
      if (xt === null) {
        var t = et.alternate;
        t = t !== null ? t.memoizedState : null;
      } else t = xt.next;
      var l = Xt === null ? et.memoizedState : Xt.next;
      if (l !== null) ((Xt = l), (xt = t));
      else {
        if (t === null)
          throw et.alternate === null ? Error(O(467)) : Error(O(310));
        ((xt = t),
          (t = {
            memoizedState: xt.memoizedState,
            baseState: xt.baseState,
            baseQueue: xt.baseQueue,
            queue: xt.queue,
            next: null,
          }),
          Xt === null ? (et.memoizedState = Xt = t) : (Xt = Xt.next = t));
      }
      return Xt;
    }
    function Qo() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Xi(t) {
      var l = Oi;
      return (
        (Oi += 1),
        fu === null && (fu = []),
        (t = Mm(fu, t, l)),
        (l = et),
        (Xt === null ? l.memoizedState : Xt.next) === null &&
          ((l = l.alternate),
          (k.H = l === null || l.memoizedState === null ? a2 : n2)),
        t
      );
    }
    function Vo(t) {
      if (t !== null && typeof t == "object") {
        if (typeof t.then == "function") return Xi(t);
        if (t.$$typeof === Iv) return;
        if (t.$$typeof === Ne) return ol(t);
      }
      throw Error(O(438, String(t)));
    }
    function Wr(t) {
      var l = null,
        e = et.updateQueue;
      if ((e !== null && (l = e.memoCache), l == null)) {
        var a = et.alternate;
        a !== null &&
          ((a = a.updateQueue),
          a !== null &&
            ((a = a.memoCache),
            a != null &&
              (l = {
                data: a.data.map(function (n) {
                  return n.slice();
                }),
                index: 0,
              })));
      }
      if (
        (l == null && (l = { data: [], index: 0 }),
        e === null && ((e = Qo()), (et.updateQueue = e)),
        (e.memoCache = l),
        (e = l.data[l.index]),
        e === void 0)
      )
        for (e = l.data[l.index] = Array(t), a = 0; a < t; a++) e[a] = Wv;
      return (l.index++, e);
    }
    function $e(t, l) {
      return typeof l == "function" ? l(t) : l;
    }
    function Zc(t) {
      var l = wt();
      return Ir(l, xt, t);
    }
    function Ir(t, l, e) {
      var a = t.queue;
      if (a === null) throw Error(O(311));
      a.lastRenderedReducer = e;
      var n = t.baseQueue,
        u = a.pending;
      if (u !== null) {
        if (n !== null) {
          var i = n.next;
          ((n.next = u.next), (u.next = i));
        }
        ((l.baseQueue = n = u), (a.pending = null));
      }
      if (((u = t.baseState), n === null)) t.memoizedState = u;
      else {
        l = n.next;
        var o = (i = null),
          f = null,
          d = l,
          S = !1;
        do {
          var M = d.lane & -536870913;
          if (M !== d.lane ? (ot & M) === M : (ke & M) === M) {
            var h = d.revertLane;
            if (h === 0)
              (f !== null &&
                (f = f.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: d.action,
                    hasEagerState: d.hasEagerState,
                    eagerState: d.eagerState,
                    next: null,
                  }),
                M === fn && (S = !0));
            else if ((ke & h) === h) {
              ((d = d.next), h === fn && (S = !0));
              continue;
            } else
              ((M = {
                lane: 0,
                revertLane: d.revertLane,
                gesture: null,
                action: d.action,
                hasEagerState: d.hasEagerState,
                eagerState: d.eagerState,
                next: null,
              }),
                f === null ? ((o = f = M), (i = u)) : (f = f.next = M),
                (et.lanes |= h),
                (wa |= h));
            ((M = d.action),
              sn && e(u, M),
              (u = d.hasEagerState ? d.eagerState : e(u, M)));
          } else
            ((h = {
              lane: M,
              revertLane: d.revertLane,
              gesture: d.gesture,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null,
            }),
              f === null ? ((o = f = h), (i = u)) : (f = f.next = h),
              (et.lanes |= M),
              (wa |= M));
          d = d.next;
        } while (d !== null && d !== l);
        if (
          (f === null ? (i = u) : (f.next = o),
          !Kl(u, t.memoizedState) && ((Vt = !0), S && ((e = iu), e !== null)))
        )
          throw e;
        ((t.memoizedState = u),
          (t.baseState = i),
          (t.baseQueue = f),
          (a.lastRenderedState = u));
      }
      return (n === null && (a.lanes = 0), [t.memoizedState, a.dispatch]);
    }
    function I0(t) {
      var l = wt(),
        e = l.queue;
      if (e === null) throw Error(O(311));
      e.lastRenderedReducer = t;
      var a = e.dispatch,
        n = e.pending,
        u = l.memoizedState;
      if (n !== null) {
        e.pending = null;
        var i = (n = n.next);
        do ((u = t(u, i.action)), (i = i.next));
        while (i !== n);
        (Kl(u, l.memoizedState) || (Vt = !0),
          (l.memoizedState = u),
          l.baseQueue === null && (l.baseState = u),
          (e.lastRenderedState = u));
      }
      return [u, a];
    }
    function Nm(t, l, e) {
      var a = et,
        n = wt(),
        u = ut;
      if (u) {
        if (e === void 0) throw Error(O(407));
        e = e();
      } else e = l();
      var i = !Kl((xt || n).memoizedState, e);
      if (
        (i && ((n.memoizedState = e), (Vt = !0)),
        (n = n.queue),
        Pr(Dm.bind(null, a, n, t), [t]),
        (t =
          n.getSnapshot !== l ||
          i ||
          (Xt !== null && (Xt.memoizedState.tag & 1) !== 0)),
        vu(t ? 9 : 8, { destroy: void 0 }, Rm.bind(null, a, n, e, l), null),
        t)
      ) {
        if (((a.flags |= 2048), Tt === null)) throw Error(O(349));
        u || (ke & 127) !== 0 || _m(a, l, e);
      }
      return e;
    }
    function _m(t, l, e) {
      ((t.flags |= 16384),
        (t = { getSnapshot: l, value: e }),
        (l = et.updateQueue),
        l === null
          ? ((l = Qo()), (et.updateQueue = l), (l.stores = [t]))
          : ((e = l.stores), e === null ? (l.stores = [t]) : e.push(t)));
    }
    function Rm(t, l, e, a) {
      ((l.value = e), (l.getSnapshot = a), Hm(l) && Um(t));
    }
    function Dm(t, l, e) {
      return e(function () {
        Hm(l) && Um(t);
      });
    }
    function Hm(t) {
      var l = t.getSnapshot;
      t = t.value;
      try {
        var e = l();
        return !Kl(t, e);
      } catch {
        return !0;
      }
    }
    function Um(t) {
      var l = gn(t, 2);
      l !== null && Rl(l, t, 2);
    }
    function Xf(t) {
      var l = xl();
      if (typeof t == "function") {
        var e = t;
        if (((t = e()), sn)) {
          ba(!0);
          try {
            e();
          } finally {
            ba(!1);
          }
        }
      }
      return (
        (l.memoizedState = l.baseState = t),
        (l.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: $e,
          lastRenderedState: t,
        }),
        l
      );
    }
    function Bm(t, l, e, a) {
      return ((t.baseState = e), Ir(t, xt, typeof a == "function" ? a : $e));
    }
    function b5(t, l, e, a, n) {
      if (Zo(t)) throw Error(O(485));
      if (((t = l.action), t !== null)) {
        var u = {
          payload: n,
          action: t,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (i) {
            u.listeners.push(i);
          },
        };
        (k.T !== null ? e(!0) : (u.isTransition = !1),
          a(u),
          (e = l.pending),
          e === null
            ? ((u.next = l.pending = u), Ym(l, u))
            : ((u.next = e.next), (l.pending = e.next = u)));
      }
    }
    function Ym(t, l) {
      var e = l.action,
        a = l.payload,
        n = t.state;
      if (l.isTransition) {
        var u = k.T,
          i = {};
        ((i.types = u !== null ? u.types : null), (k.T = i));
        try {
          var o = e(n, a),
            f = k.S;
          (f !== null && f(i, o), Td(t, l, o));
        } catch (d) {
          Qf(t, l, d);
        } finally {
          (u !== null && i.types !== null && (u.types = i.types), (k.T = u));
        }
      } else
        try {
          ((u = e(n, a)), Td(t, l, u));
        } catch (d) {
          Qf(t, l, d);
        }
    }
    function Td(t, l, e) {
      e !== null && typeof e == "object" && typeof e.then == "function"
        ? e.then(
            function (a) {
              Ed(t, l, a);
            },
            function (a) {
              return Qf(t, l, a);
            },
          )
        : Ed(t, l, e);
    }
    function Ed(t, l, e) {
      ((l.status = "fulfilled"),
        (l.value = e),
        qm(l),
        (t.state = e),
        (l = t.pending),
        l !== null &&
          ((e = l.next),
          e === l
            ? (t.pending = null)
            : ((e = e.next), (l.next = e), Ym(t, e))));
    }
    function Qf(t, l, e) {
      var a = t.pending;
      if (((t.pending = null), a !== null)) {
        a = a.next;
        do ((l.status = "rejected"), (l.reason = e), qm(l), (l = l.next));
        while (l !== a);
      }
      t.action = null;
    }
    function qm(t) {
      t = t.listeners;
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
    function wm(t, l) {
      return l;
    }
    function zd(t, l) {
      if (ut) {
        var e = Tt.formState;
        if (e !== null) {
          t: {
            var a = et;
            if (ut) {
              if (Ct) {
                l: {
                  for (var n = Ct, u = ee; n.nodeType !== 8;) {
                    if (!u) {
                      n = null;
                      break l;
                    }
                    if (((n = ae(n.nextSibling)), n === null)) {
                      n = null;
                      break l;
                    }
                  }
                  ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
                }
                if (n) {
                  ((Ct = ae(n.nextSibling)), (a = n.data === "F!"));
                  break t;
                }
              }
              Ba(a);
            }
            a = !1;
          }
          a && (l = e[0]);
        }
      }
      return (
        (e = xl()),
        (e.memoizedState = e.baseState = l),
        (a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: wm,
          lastRenderedState: l,
        }),
        (e.queue = a),
        (e = t2.bind(null, et, a)),
        (a.dispatch = e),
        (a = Xf(!1)),
        (u = as.bind(null, et, !1, a.queue)),
        (a = xl()),
        (n = { state: l, dispatch: null, action: t, pending: null }),
        (a.queue = n),
        (e = b5.bind(null, et, n, u, e)),
        (n.dispatch = e),
        (a.memoizedState = t),
        [l, e, !1]
      );
    }
    function Od(t) {
      var l = wt();
      return Gm(l, xt, t);
    }
    function Gm(t, l, e) {
      if (
        ((l = Ir(t, l, wm)[0]),
        (t = Zc($e)[0]),
        typeof l == "object" && l !== null && typeof l.then == "function")
      )
        try {
          var a = Xi(l);
        } catch (i) {
          throw i === Au ? Xo : i;
        }
      else a = l;
      l = wt();
      var n = l.queue,
        u = n.dispatch;
      return (
        e !== l.memoizedState &&
          ((et.flags |= 2048),
          vu(9, { destroy: void 0 }, p5.bind(null, n, e), null)),
        [a, u, t]
      );
    }
    function p5(t, l) {
      t.action = l;
    }
    function Cd(t) {
      var l = wt(),
        e = xt;
      if (e !== null) return Gm(l, e, t);
      (wt(), (l = l.memoizedState), (e = wt()));
      var a = e.queue.dispatch;
      return ((e.memoizedState = t), [l, a, !1]);
    }
    function vu(t, l, e, a) {
      return (
        (t = { tag: t, create: e, deps: a, inst: l, next: null }),
        (l = et.updateQueue),
        l === null && ((l = Qo()), (et.updateQueue = l)),
        (e = l.lastEffect),
        e === null
          ? (l.lastEffect = t.next = t)
          : ((a = e.next), (e.next = t), (t.next = a), (l.lastEffect = t)),
        t
      );
    }
    function jm() {
      return wt().memoizedState;
    }
    function Kc(t, l, e, a) {
      var n = xl();
      ((et.flags |= t),
        (n.memoizedState = vu(
          1 | l,
          { destroy: void 0 },
          e,
          a === void 0 ? null : a,
        )));
    }
    function Lo(t, l, e, a) {
      var n = wt();
      a = a === void 0 ? null : a;
      var u = n.memoizedState.inst;
      xt !== null && a !== null && Kr(a, xt.memoizedState.deps)
        ? (n.memoizedState = vu(l, u, e, a))
        : ((et.flags |= t), (n.memoizedState = vu(1 | l, u, e, a)));
    }
    function Ad(t, l) {
      Kc(8390656, 8, t, l);
    }
    function Pr(t, l) {
      Lo(2048, 8, t, l);
    }
    function S5(t) {
      et.flags |= 4;
      var l = et.updateQueue;
      if (l === null) ((l = Qo()), (et.updateQueue = l), (l.events = [t]));
      else {
        var e = l.events;
        e === null ? (l.events = [t]) : e.push(t);
      }
    }
    function Xm(t) {
      var l = wt().memoizedState;
      return (
        S5({ ref: l, nextImpl: t }),
        function () {
          if ((yt & 2) !== 0) throw Error(O(440));
          return l.impl.apply(void 0, arguments);
        }
      );
    }
    function Qm(t, l) {
      return Lo(4, 2, t, l);
    }
    function Vm(t, l) {
      return Lo(4, 4, t, l);
    }
    function Lm(t, l) {
      if (typeof l == "function") {
        t = t();
        var e = l(t);
        return function () {
          typeof e == "function" ? e() : l(null);
        };
      }
      if (l != null)
        return (
          (t = t()),
          (l.current = t),
          function () {
            l.current = null;
          }
        );
    }
    function Zm(t, l, e) {
      ((e = e != null ? e.concat([t]) : null),
        Lo(4, 4, Lm.bind(null, l, t), e));
    }
    function ts() {}
    function Km(t, l) {
      var e = wt();
      l = l === void 0 ? null : l;
      var a = e.memoizedState;
      return l !== null && Kr(l, a[1]) ? a[0] : ((e.memoizedState = [t, l]), t);
    }
    function Jm(t, l) {
      var e = wt();
      l = l === void 0 ? null : l;
      var a = e.memoizedState;
      if (l !== null && Kr(l, a[1])) return a[0];
      if (((a = t()), sn)) {
        ba(!0);
        try {
          t();
        } finally {
          ba(!1);
        }
      }
      return ((e.memoizedState = [a, l]), a);
    }
    function ls(t, l, e) {
      return e === void 0 || ((ke & 1073741824) !== 0 && (ot & 261930) === 0)
        ? (t.memoizedState = l)
        : ((t.memoizedState = e), (t = G2()), (et.lanes |= t), (wa |= t), e);
    }
    function Fm(t, l, e, a) {
      return Kl(e, l)
        ? e
        : Ya.current !== null
          ? ((t = ls(t, e, a)), Kl(t, l) || (Vt = !0), t)
          : (ke & 106) === 0 || ((ke & 1073741824) !== 0 && (ot & 261930) === 0)
            ? ((Vt = !0), (t.memoizedState = e))
            : ((t = G2()), (et.lanes |= t), (wa |= t), l);
    }
    function km(t, l, e, a, n) {
      var u = vt.p;
      vt.p = u !== 0 && 8 > u ? u : 8;
      var i = k.T,
        o = {};
      ((o.types = i !== null ? i.types : null), (k.T = o), as(t, !1, l, e));
      try {
        var f = n(),
          d = k.S;
        if (
          (d !== null && d(o, f),
          f !== null && typeof f == "object" && typeof f.then == "function")
        ) {
          var S = y5(f, a);
          di(t, l, S, Zl(t));
        } else di(t, l, a, Zl(t));
      } catch (M) {
        di(t, l, { then: function () {}, status: "rejected", reason: M }, Zl());
      } finally {
        ((vt.p = u),
          i !== null && o.types !== null && (i.types = o.types),
          (k.T = i));
      }
    }
    function M5() {}
    function Vf(t, l, e, a) {
      if (t.tag !== 5) throw Error(O(476));
      var n = $m(t).queue;
      km(
        t,
        n,
        l,
        tn,
        e === null
          ? M5
          : function () {
              return (Wm(t), e(a));
            },
      );
    }
    function $m(t) {
      var l = t.memoizedState;
      if (l !== null) return l;
      l = {
        memoizedState: tn,
        baseState: tn,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: $e,
          lastRenderedState: tn,
        },
        next: null,
      };
      var e = {};
      return (
        (l.next = {
          memoizedState: e,
          baseState: e,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: $e,
            lastRenderedState: e,
          },
          next: null,
        }),
        (t.memoizedState = l),
        (t = t.alternate),
        t !== null && (t.memoizedState = l),
        l
      );
    }
    function Wm(t) {
      var l = $m(t);
      (l.next === null && (l = t.alternate.memoizedState),
        di(t, l.next.queue, {}, Zl()));
    }
    function es() {
      return ol(Tu);
    }
    function Im() {
      return wt().memoizedState;
    }
    function Pm() {
      return wt().memoizedState;
    }
    function x5(t) {
      for (var l = t.return; l !== null;) {
        switch (l.tag) {
          case 24:
          case 3:
            var e = Zl();
            t = Oa(e);
            var a = Ca(l, t, e);
            (a !== null && (Rl(a, l, e), fi(a, l, e)),
              (l = { cache: jr() }),
              (t.payload = l));
            return;
        }
        l = l.return;
      }
    }
    function T5(t, l, e) {
      var a = Zl();
      ((e = {
        lane: a,
        revertLane: 0,
        gesture: null,
        action: e,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        Zo(t)
          ? l2(l, e)
          : ((e = qr(t, l, e, a)), e !== null && (Rl(e, t, a), e2(e, l, a))));
    }
    function t2(t, l, e) {
      var a = Zl();
      di(t, l, e, a);
    }
    function di(t, l, e, a) {
      var n = {
        lane: a,
        revertLane: 0,
        gesture: null,
        action: e,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (Zo(t)) l2(l, n);
      else {
        var u = t.alternate;
        if (
          t.lanes === 0 &&
          (u === null || u.lanes === 0) &&
          ((u = l.lastRenderedReducer), u !== null)
        )
          try {
            var i = l.lastRenderedState,
              o = u(i, e);
            if (((n.hasEagerState = !0), (n.eagerState = o), Kl(o, i)))
              return (Go(t, l, n, 0), Tt === null && wo(), !1);
          } catch {
          } finally {
          }
        if (((e = qr(t, l, n, a)), e !== null))
          return (Rl(e, t, a), e2(e, l, a), !0);
      }
      return !1;
    }
    function as(t, l, e, a) {
      if (
        ((a = {
          lane: 2,
          revertLane: ms(),
          gesture: null,
          action: a,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        Zo(t))
      ) {
        if (l) throw Error(O(479));
      } else ((l = qr(t, e, a, 2)), l !== null && Rl(l, t, 2));
    }
    function Zo(t) {
      var l = t.alternate;
      return t === et || (l !== null && l === et);
    }
    function l2(t, l) {
      ou = go = !0;
      var e = t.pending;
      (e === null ? (l.next = l) : ((l.next = e.next), (e.next = l)),
        (t.pending = l));
    }
    function e2(t, l, e) {
      if ((e & 4194048) !== 0) {
        var a = l.lanes;
        ((a &= t.pendingLanes), (e |= a), (l.lanes = e), jh(t, e));
      }
    }
    var po = {
        readContext: ol,
        use: Vo,
        useCallback: Yt,
        useContext: Yt,
        useEffect: Yt,
        useImperativeHandle: Yt,
        useLayoutEffect: Yt,
        useInsertionEffect: Yt,
        useMemo: Yt,
        useReducer: Yt,
        useRef: Yt,
        useState: Yt,
        useDebugValue: Yt,
        useDeferredValue: Yt,
        useTransition: Yt,
        useSyncExternalStore: Yt,
        useId: Yt,
        useHostTransitionStatus: Yt,
        useFormState: Yt,
        useActionState: Yt,
        useOptimistic: Yt,
        useMemoCache: Yt,
        useCacheRefresh: Yt,
        useEffectEvent: Yt,
      },
      a2 = {
        readContext: ol,
        use: Vo,
        useCallback: function (t, l) {
          return ((xl().memoizedState = [t, l === void 0 ? null : l]), t);
        },
        useContext: ol,
        useEffect: Ad,
        useImperativeHandle: function (t, l, e) {
          ((e = e != null ? e.concat([t]) : null),
            Kc(4194308, 4, Lm.bind(null, l, t), e));
        },
        useLayoutEffect: function (t, l) {
          return Kc(4194308, 4, t, l);
        },
        useInsertionEffect: function (t, l) {
          Kc(4, 2, t, l);
        },
        useMemo: function (t, l) {
          var e = xl();
          l = l === void 0 ? null : l;
          var a = t();
          if (sn) {
            ba(!0);
            try {
              t();
            } finally {
              ba(!1);
            }
          }
          return ((e.memoizedState = [a, l]), a);
        },
        useReducer: function (t, l, e) {
          var a = xl();
          if (e !== void 0) {
            var n = e(l);
            if (sn) {
              ba(!0);
              try {
                e(l);
              } finally {
                ba(!1);
              }
            }
          } else n = l;
          return (
            (a.memoizedState = a.baseState = n),
            (t = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: t,
              lastRenderedState: n,
            }),
            (a.queue = t),
            (t = t.dispatch = T5.bind(null, et, t)),
            [a.memoizedState, t]
          );
        },
        useRef: function (t) {
          var l = xl();
          return ((t = { current: t }), (l.memoizedState = t));
        },
        useState: function (t) {
          t = Xf(t);
          var l = t.queue,
            e = t2.bind(null, et, l);
          return ((l.dispatch = e), [t.memoizedState, e]);
        },
        useDebugValue: ts,
        useDeferredValue: function (t, l) {
          var e = xl();
          return ls(e, t, l);
        },
        useTransition: function () {
          var t = Xf(!1);
          return (
            (t = km.bind(null, et, t.queue, !0, !1)),
            (xl().memoizedState = t),
            [!1, t]
          );
        },
        useSyncExternalStore: function (t, l, e) {
          var a = et,
            n = xl();
          if (ut) {
            if (e === void 0) throw Error(O(407));
            e = e();
          } else {
            if (((e = l()), Tt === null)) throw Error(O(349));
            (ot & 127) !== 0 || _m(a, l, e);
          }
          n.memoizedState = e;
          var u = { value: e, getSnapshot: l };
          return (
            (n.queue = u),
            Ad(Dm.bind(null, a, u, t), [t]),
            (a.flags |= 2048),
            vu(9, { destroy: void 0 }, Rm.bind(null, a, u, e, l), null),
            e
          );
        },
        useId: function () {
          var t = xl(),
            l = Tt.identifierPrefix;
          if (ut) {
            var e = De,
              a = Re;
            ((e = (a & ~(1 << (32 - Ll(a) - 1))).toString(32) + e),
              (l = "_" + l + "R_" + e),
              (e = bo++),
              0 < e && (l += "H" + e.toString(32)),
              (l += "_"));
          } else ((e = v5++), (l = "_" + l + "r_" + e.toString(32) + "_"));
          return (t.memoizedState = l);
        },
        useHostTransitionStatus: es,
        useFormState: zd,
        useActionState: zd,
        useOptimistic: function (t) {
          var l = xl();
          l.memoizedState = l.baseState = t;
          var e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (l.queue = e),
            (l = as.bind(null, et, !0, e)),
            (e.dispatch = l),
            [t, l]
          );
        },
        useMemoCache: Wr,
        useCacheRefresh: function () {
          return (xl().memoizedState = x5.bind(null, et));
        },
        useEffectEvent: function (t) {
          var l = xl(),
            e = { impl: t };
          return (
            (l.memoizedState = e),
            function () {
              if ((yt & 2) !== 0) throw Error(O(440));
              return e.impl.apply(void 0, arguments);
            }
          );
        },
      },
      n2 = {
        readContext: ol,
        use: Vo,
        useCallback: Km,
        useContext: ol,
        useEffect: Pr,
        useImperativeHandle: Zm,
        useInsertionEffect: Qm,
        useLayoutEffect: Vm,
        useMemo: Jm,
        useReducer: Zc,
        useRef: jm,
        useState: function () {
          return Zc($e);
        },
        useDebugValue: ts,
        useDeferredValue: function (t, l) {
          var e = wt();
          return Fm(e, xt.memoizedState, t, l);
        },
        useTransition: function () {
          var t = Zc($e)[0],
            l = wt().memoizedState;
          return [typeof t == "boolean" ? t : Xi(t), l];
        },
        useSyncExternalStore: Nm,
        useId: Im,
        useHostTransitionStatus: es,
        useFormState: Od,
        useActionState: Od,
        useOptimistic: function (t, l) {
          var e = wt();
          return Bm(e, xt, t, l);
        },
        useMemoCache: Wr,
        useCacheRefresh: Pm,
        useEffectEvent: Xm,
      },
      E5 = {
        readContext: ol,
        use: Vo,
        useCallback: Km,
        useContext: ol,
        useEffect: Pr,
        useImperativeHandle: Zm,
        useInsertionEffect: Qm,
        useLayoutEffect: Vm,
        useMemo: Jm,
        useReducer: I0,
        useRef: jm,
        useState: function () {
          return I0($e);
        },
        useDebugValue: ts,
        useDeferredValue: function (t, l) {
          var e = wt();
          return xt === null ? ls(e, t, l) : Fm(e, xt.memoizedState, t, l);
        },
        useTransition: function () {
          var t = I0($e)[0],
            l = wt().memoizedState;
          return [typeof t == "boolean" ? t : Xi(t), l];
        },
        useSyncExternalStore: Nm,
        useId: Im,
        useHostTransitionStatus: es,
        useFormState: Cd,
        useActionState: Cd,
        useOptimistic: function (t, l) {
          var e = wt();
          return xt !== null
            ? Bm(e, xt, t, l)
            : ((e.baseState = t), [t, e.queue.dispatch]);
        },
        useMemoCache: Wr,
        useCacheRefresh: Pm,
        useEffectEvent: Xm,
      };
    function P0(t, l, e, a) {
      ((l = t.memoizedState),
        (e = e(a, l)),
        (e = e == null ? l : Et({}, l, e)),
        (t.memoizedState = e),
        t.lanes === 0 && (t.updateQueue.baseState = e));
    }
    var Lf = {
      enqueueSetState: function (t, l, e) {
        t = t._reactInternals;
        var a = Zl(),
          n = Oa(a);
        ((n.payload = l),
          e != null && (n.callback = e),
          (l = Ca(t, n, a)),
          l !== null && (Rl(l, t, a), fi(l, t, a)));
      },
      enqueueReplaceState: function (t, l, e) {
        t = t._reactInternals;
        var a = Zl(),
          n = Oa(a);
        ((n.tag = 1),
          (n.payload = l),
          e != null && (n.callback = e),
          (l = Ca(t, n, a)),
          l !== null && (Rl(l, t, a), fi(l, t, a)));
      },
      enqueueForceUpdate: function (t, l) {
        t = t._reactInternals;
        var e = Zl(),
          a = Oa(e);
        ((a.tag = 2),
          l != null && (a.callback = l),
          (l = Ca(t, a, e)),
          l !== null && (Rl(l, t, e), fi(l, t, e)));
      },
    };
    function Nd(t, l, e, a, n, u, i) {
      return (
        (t = t.stateNode),
        typeof t.shouldComponentUpdate == "function"
          ? t.shouldComponentUpdate(a, u, i)
          : l.prototype && l.prototype.isPureReactComponent
            ? !Mi(e, a) || !Mi(n, u)
            : !0
      );
    }
    function _d(t, l, e, a) {
      ((t = l.state),
        typeof l.componentWillReceiveProps == "function" &&
          l.componentWillReceiveProps(e, a),
        typeof l.UNSAFE_componentWillReceiveProps == "function" &&
          l.UNSAFE_componentWillReceiveProps(e, a),
        l.state !== t && Lf.enqueueReplaceState(l, l.state, null));
    }
    function dn(t, l) {
      var e = l;
      if ("ref" in l) {
        e = {};
        for (var a in l) a !== "ref" && (e[a] = l[a]);
      }
      if ((t = t.defaultProps)) {
        e === l && (e = Et({}, e));
        for (var n in t) e[n] === void 0 && (e[n] = t[n]);
      }
      return e;
    }
    function u2(t) {
      oo(t);
    }
    function i2(t) {
      console.error(t);
    }
    function c2(t) {
      oo(t);
    }
    function So(t, l) {
      try {
        var e = t.onUncaughtError;
        e(l.value, { componentStack: l.stack });
      } catch (a) {
        setTimeout(function () {
          throw a;
        });
      }
    }
    function Rd(t, l, e) {
      try {
        var a = t.onCaughtError;
        a(e.value, {
          componentStack: e.stack,
          errorBoundary: l.tag === 1 ? l.stateNode : null,
        });
      } catch (n) {
        setTimeout(function () {
          throw n;
        });
      }
    }
    function Zf(t, l, e) {
      return (
        (e = Oa(e)),
        (e.tag = 3),
        (e.payload = { element: null }),
        (e.callback = function () {
          So(t, l);
        }),
        e
      );
    }
    function o2(t) {
      return ((t = Oa(t)), (t.tag = 3), t);
    }
    function f2(t, l, e, a) {
      var n = e.type.getDerivedStateFromError;
      if (typeof n == "function") {
        var u = a.value;
        ((t.payload = function () {
          return n(u);
        }),
          (t.callback = function () {
            Rd(l, e, a);
          }));
      }
      var i = e.stateNode;
      i !== null &&
        typeof i.componentDidCatch == "function" &&
        (t.callback = function () {
          (Rd(l, e, a),
            typeof n != "function" &&
              (_a === null ? (_a = new Set([this])) : _a.add(this)));
          var o = a.stack;
          this.componentDidCatch(a.value, {
            componentStack: o !== null ? o : "",
          });
        });
    }
    function z5(t, l, e, a, n) {
      if (
        ((e.flags |= 32768),
        a !== null && typeof a == "object" && typeof a.then == "function")
      ) {
        if (
          ((l = e.alternate),
          l !== null && cn(l, e, n, !0),
          (e = dl.current),
          e !== null)
        ) {
          switch (e.tag) {
            case 31:
            case 13:
            case 19:
              return (
                gl === null
                  ? Ao()
                  : e.alternate === null && qt === 0 && (qt = 3),
                (e.flags &= -257),
                (e.flags |= 65536),
                (e.lanes = n),
                a === mo
                  ? (e.flags |= 16384)
                  : ((l = e.updateQueue),
                    l === null ? (e.updateQueue = new Set([a])) : l.add(a),
                    cf(t, a, n)),
                !1
              );
            case 22:
              return (
                (e.flags |= 65536),
                a === mo
                  ? (e.flags |= 16384)
                  : ((l = e.updateQueue),
                    l === null
                      ? ((l = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([a]),
                        }),
                        (e.updateQueue = l))
                      : ((e = l.retryQueue),
                        e === null ? (l.retryQueue = new Set([a])) : e.add(a)),
                    cf(t, a, n)),
                !1
              );
          }
          throw Error(O(435, e.tag));
        }
        return (cf(t, a, n), Ao(), !1);
      }
      if (ut)
        return (
          (l = dl.current),
          l !== null
            ? ((l.flags & 65536) === 0 && (l.flags |= 256),
              (l.flags |= 65536),
              (l.lanes = n),
              a !== Hf && ((t = Error(O(422), { cause: a })), Ti(le(t, e))))
            : (a !== Hf && ((l = Error(O(423), { cause: a })), Ti(le(l, e))),
              (t = t.current.alternate),
              (t.flags |= 65536),
              (n &= -n),
              (t.lanes |= n),
              (a = le(a, e)),
              (n = Zf(t.stateNode, a, n)),
              W0(t, n),
              qt !== 4 && (qt = 2)),
          !1
        );
      var u = Error(O(520), { cause: a });
      if (
        ((u = le(u, e)),
        vi === null ? (vi = [u]) : vi.push(u),
        qt !== 4 && (qt = 2),
        l === null)
      )
        return !0;
      ((a = le(a, e)), (e = l));
      do {
        switch (e.tag) {
          case 3:
            return (
              (e.flags |= 65536),
              (t = n & -n),
              (e.lanes |= t),
              (t = Zf(e.stateNode, a, t)),
              W0(e, t),
              !1
            );
          case 1:
            if (
              ((l = e.type),
              (u = e.stateNode),
              (e.flags & 128) === 0 &&
                (typeof l.getDerivedStateFromError == "function" ||
                  (u !== null &&
                    typeof u.componentDidCatch == "function" &&
                    (_a === null || !_a.has(u)))))
            )
              return (
                (e.flags |= 65536),
                (n &= -n),
                (e.lanes |= n),
                (n = o2(n)),
                f2(n, t, e, a),
                W0(e, n),
                !1
              );
            break;
          case 22:
            if (e.memoizedState !== null) return ((e.flags |= 65536), !1);
        }
        e = e.return;
      } while (e !== null);
      return !1;
    }
    var ns = Error(O(461)),
      Vt = !1;
    function Jt(t, l, e, a) {
      l.child = t === null ? Tm(l, null, e, a) : rn(l, t.child, e, a);
    }
    function Dd(t, l, e, a, n) {
      e = e.render;
      var u = l.ref;
      if ("ref" in a) {
        var i = {};
        for (var o in a) o !== "ref" && (i[o] = a[o]);
      } else i = a;
      return (
        on(l),
        (a = Jr(t, l, e, i, u, n)),
        (o = Fr()),
        t !== null && !Vt
          ? (kr(t, l, n), We(t, l, n))
          : (ut && o && jo(l), (l.flags |= 1), Jt(t, l, a, n), l.child)
      );
    }
    function Hd(t, l, e, a, n) {
      if (t === null) {
        var u = e.type;
        return typeof u == "function" &&
          !wr(u) &&
          u.defaultProps === void 0 &&
          e.compare === null
          ? ((l.tag = 15), (l.type = u), r2(t, l, u, a, n))
          : ((t = Qc(e.type, null, a, l, l.mode, n)),
            (t.ref = l.ref),
            (t.return = l),
            (l.child = t));
      }
      if (((u = t.child), !is(t, n))) {
        var i = u.memoizedProps;
        if (
          ((e = e.compare),
          (e = e !== null ? e : Mi),
          e(i, a) && t.ref === l.ref)
        )
          return We(t, l, n);
      }
      return (
        (l.flags |= 1),
        (t = Ze(u, a)),
        (t.ref = l.ref),
        (t.return = l),
        (l.child = t)
      );
    }
    function r2(t, l, e, a, n) {
      if (t !== null) {
        var u = t.memoizedProps;
        if (Mi(u, a) && t.ref === l.ref)
          if (((Vt = !1), (l.pendingProps = a = u), is(t, n)))
            (t.flags & 131072) !== 0 && (Vt = !0);
          else return ((l.lanes = t.lanes), We(t, l, n));
      }
      return Kf(t, l, e, a, n);
    }
    function s2(t, l, e, a) {
      var n = a.children,
        u = t !== null ? t.memoizedState : null;
      if (
        (t === null &&
          l.stateNode === null &&
          (l.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        a.mode === "hidden")
      ) {
        if ((l.flags & 128) !== 0) {
          if (((u = u !== null ? u.baseLanes | e : e), t !== null)) {
            for (a = l.child = t.child, n = 0; a !== null;)
              ((n = n | a.lanes | a.childLanes), (a = a.sibling));
            a = n & ~u;
          } else ((a = 0), (l.child = null));
          return Ud(t, l, u, e, a);
        }
        if ((e & 536870912) !== 0)
          ((l.memoizedState = { baseLanes: 0, cachePool: null }),
            t !== null && Lc(l, u !== null ? u.cachePool : null),
            u !== null ? xd(l, u) : Gf(),
            Om(l));
        else
          return (
            (a = l.lanes = 536870912),
            Ud(t, l, u !== null ? u.baseLanes | e : e, e, a)
          );
      } else
        u !== null
          ? (Lc(l, u.cachePool), xd(l, u), Na(), (l.memoizedState = null))
          : (t !== null && Lc(l, null), Gf(), Na());
      return (Jt(t, l, n, e), l.child);
    }
    function hi(t, l) {
      return (
        (t !== null && t.tag === 22) ||
          l.stateNode !== null ||
          (l.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        l.sibling
      );
    }
    function Ud(t, l, e, a, n) {
      var u = Xr();
      return (
        (u = u === null ? null : { parent: Qt._currentValue, pool: u }),
        (l.memoizedState = { baseLanes: e, cachePool: u }),
        t !== null && Lc(l, null),
        Gf(),
        Om(l),
        t !== null && cn(t, l, a, !0),
        (l.childLanes = n),
        null
      );
    }
    function Jc(t, l) {
      return (
        (l = Ko({ mode: l.mode, children: l.children }, t.mode)),
        (l.ref = t.ref),
        (t.child = l),
        (l.return = t),
        l
      );
    }
    function Bd(t, l, e) {
      return (
        rn(l, t.child, null, e),
        (t = Jc(l, l.pendingProps)),
        (t.flags |= 2),
        Gl(l),
        (l.memoizedState = null),
        t
      );
    }
    function O5(t, l, e) {
      var a = l.pendingProps,
        n = (l.flags & 128) !== 0;
      if (((l.flags &= -129), t === null)) {
        if (ut) {
          if (a.mode === "hidden")
            return (
              (t = Jc(l, a)),
              (l.lanes = 536870912),
              (t.memoizedState = { baseLanes: 0, cachePool: null }),
              hi(null, t)
            );
          if (
            (jf(l),
            (t = Ct)
              ? ((t = sy(t, ee)),
                (t = t !== null && t.data === "&" ? t : null),
                t !== null &&
                  ((l.memoizedState = {
                    dehydrated: t,
                    treeContext: Ua !== null ? { id: Re, overflow: De } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (e = vm(t)),
                  (e.return = l),
                  (l.child = e),
                  (al = l),
                  (Ct = null)))
              : (t = null),
            t === null)
          )
            throw Ba(l);
          return ((l.lanes = 536870912), null);
        }
        return Jc(l, a);
      }
      var u = t.memoizedState;
      if (u !== null) {
        var i = u.dehydrated;
        if ((jf(l), n))
          if (l.flags & 256) ((l.flags &= -257), (l = Bd(t, l, e)));
          else if (l.memoizedState !== null)
            ((l.child = t.child), (l.flags |= 128), (l = null));
          else throw Error(O(558));
        else if (
          (Vt || cn(t, l, e, !1), (n = (e & t.childLanes) !== 0), Vt || n)
        ) {
          if (Ya.current === null) {
            if (
              ((a = Tt),
              a !== null && ((i = Xh(a, e)), i !== 0 && i !== u.retryLane))
            )
              throw ((u.retryLane = i), gn(t, i), Rl(a, t, i), ns);
            Ao();
          }
          l = Bd(t, l, e);
        } else
          ((t = u.treeContext),
            (Ct = ae(i.nextSibling)),
            (al = l),
            (ut = !0),
            (za = null),
            (ee = !1),
            t !== null && bm(l, t),
            (l = Jc(l, a)),
            (l.flags |= 134221824));
        return l;
      }
      return (
        (t = Ze(t.child, { mode: a.mode, children: a.children })),
        (t.ref = l.ref),
        (l.child = t),
        (t.return = l),
        t
      );
    }
    function Qn(t, l) {
      var e = l.ref;
      if (e === null) t !== null && t.ref !== null && (l.flags |= 4194816);
      else {
        if (typeof e != "function" && typeof e != "object") throw Error(O(284));
        (t === null || t.ref !== e) && (l.flags |= 4194816);
      }
    }
    function Kf(t, l, e, a, n) {
      return (
        on(l),
        (e = Jr(t, l, e, a, void 0, n)),
        (a = Fr()),
        t !== null && !Vt
          ? (kr(t, l, n), We(t, l, n))
          : (ut && a && jo(l), (l.flags |= 1), Jt(t, l, e, n), l.child)
      );
    }
    function Yd(t, l, e, a, n, u) {
      return (
        on(l),
        (l.updateQueue = null),
        (e = Am(l, a, e, n)),
        Cm(t),
        (a = Fr()),
        t !== null && !Vt
          ? (kr(t, l, u), We(t, l, u))
          : (ut && a && jo(l), (l.flags |= 1), Jt(t, l, e, u), l.child)
      );
    }
    function qd(t, l, e, a, n) {
      if ((on(l), l.stateNode === null)) {
        var u = Pn,
          i = e.contextType;
        (typeof i == "object" && i !== null && (u = ol(i)),
          (u = new e(a, u)),
          (l.memoizedState =
            u.state !== null && u.state !== void 0 ? u.state : null),
          (u.updater = Lf),
          (l.stateNode = u),
          (u._reactInternals = l),
          (u = l.stateNode),
          (u.props = a),
          (u.state = l.memoizedState),
          (u.refs = {}),
          Vr(l),
          (i = e.contextType),
          (u.context = typeof i == "object" && i !== null ? ol(i) : Pn),
          (u.state = l.memoizedState),
          (i = e.getDerivedStateFromProps),
          typeof i == "function" &&
            (P0(l, e, i, a), (u.state = l.memoizedState)),
          typeof e.getDerivedStateFromProps == "function" ||
            typeof u.getSnapshotBeforeUpdate == "function" ||
            (typeof u.UNSAFE_componentWillMount != "function" &&
              typeof u.componentWillMount != "function") ||
            ((i = u.state),
            typeof u.componentWillMount == "function" && u.componentWillMount(),
            typeof u.UNSAFE_componentWillMount == "function" &&
              u.UNSAFE_componentWillMount(),
            i !== u.state && Lf.enqueueReplaceState(u, u.state, null),
            si(l, a, u, n),
            ri(),
            (u.state = l.memoizedState)),
          typeof u.componentDidMount == "function" && (l.flags |= 4194308),
          (a = !0));
      } else if (t === null) {
        u = l.stateNode;
        var o = l.memoizedProps,
          f = dn(e, o);
        u.props = f;
        var d = u.context,
          S = e.contextType;
        ((i = Pn), typeof S == "object" && S !== null && (i = ol(S)));
        var M = e.getDerivedStateFromProps;
        ((S =
          typeof M == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function"),
          (o = l.pendingProps !== o),
          S ||
            (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
              typeof u.componentWillReceiveProps != "function") ||
            ((o || d !== i) && _d(l, u, a, i)),
          (va = !1));
        var h = l.memoizedState;
        ((u.state = h),
          si(l, a, u, n),
          ri(),
          (d = l.memoizedState),
          o || h !== d || va
            ? (typeof M == "function" &&
                (P0(l, e, M, a), (d = l.memoizedState)),
              (f = va || Nd(l, e, f, a, h, d, i))
                ? (S ||
                    (typeof u.UNSAFE_componentWillMount != "function" &&
                      typeof u.componentWillMount != "function") ||
                    (typeof u.componentWillMount == "function" &&
                      u.componentWillMount(),
                    typeof u.UNSAFE_componentWillMount == "function" &&
                      u.UNSAFE_componentWillMount()),
                  typeof u.componentDidMount == "function" &&
                    (l.flags |= 4194308))
                : (typeof u.componentDidMount == "function" &&
                    (l.flags |= 4194308),
                  (l.memoizedProps = a),
                  (l.memoizedState = d)),
              (u.props = a),
              (u.state = d),
              (u.context = i),
              (a = f))
            : (typeof u.componentDidMount == "function" && (l.flags |= 4194308),
              (a = !1)));
      } else {
        ((u = l.stateNode),
          qf(t, l),
          (i = l.memoizedProps),
          (S = dn(e, i)),
          (u.props = S),
          (M = l.pendingProps),
          (h = u.context),
          (d = e.contextType),
          (f = Pn),
          typeof d == "object" && d !== null && (f = ol(d)),
          (o = e.getDerivedStateFromProps),
          (d =
            typeof o == "function" ||
            typeof u.getSnapshotBeforeUpdate == "function") ||
            (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
              typeof u.componentWillReceiveProps != "function") ||
            ((i !== M || h !== f) && _d(l, u, a, f)),
          (va = !1),
          (h = l.memoizedState),
          (u.state = h),
          si(l, a, u, n),
          ri());
        var v = l.memoizedState;
        i !== M ||
        h !== v ||
        va ||
        (t !== null && t.dependencies !== null && ho(t.dependencies))
          ? (typeof o == "function" && (P0(l, e, o, a), (v = l.memoizedState)),
            (S =
              va ||
              Nd(l, e, S, a, h, v, f) ||
              (t !== null && t.dependencies !== null && ho(t.dependencies)))
              ? (d ||
                  (typeof u.UNSAFE_componentWillUpdate != "function" &&
                    typeof u.componentWillUpdate != "function") ||
                  (typeof u.componentWillUpdate == "function" &&
                    u.componentWillUpdate(a, v, f),
                  typeof u.UNSAFE_componentWillUpdate == "function" &&
                    u.UNSAFE_componentWillUpdate(a, v, f)),
                typeof u.componentDidUpdate == "function" && (l.flags |= 4),
                typeof u.getSnapshotBeforeUpdate == "function" &&
                  (l.flags |= 1024))
              : (typeof u.componentDidUpdate != "function" ||
                  (i === t.memoizedProps && h === t.memoizedState) ||
                  (l.flags |= 4),
                typeof u.getSnapshotBeforeUpdate != "function" ||
                  (i === t.memoizedProps && h === t.memoizedState) ||
                  (l.flags |= 1024),
                (l.memoizedProps = a),
                (l.memoizedState = v)),
            (u.props = a),
            (u.state = v),
            (u.context = f),
            (a = S))
          : (typeof u.componentDidUpdate != "function" ||
              (i === t.memoizedProps && h === t.memoizedState) ||
              (l.flags |= 4),
            typeof u.getSnapshotBeforeUpdate != "function" ||
              (i === t.memoizedProps && h === t.memoizedState) ||
              (l.flags |= 1024),
            (a = !1));
      }
      return (
        (u = a),
        Qn(t, l),
        (a = (l.flags & 128) !== 0),
        u || a
          ? ((u = l.stateNode),
            (e =
              a && typeof e.getDerivedStateFromError != "function"
                ? null
                : u.render()),
            (l.flags |= 1),
            t !== null && a
              ? ((l.child = rn(l, t.child, null, n)),
                (l.child = rn(l, null, e, n)))
              : Jt(t, l, e, n),
            (l.memoizedState = u.state),
            (t = l.child))
          : (t = We(t, l, n)),
        t
      );
    }
    function wd(t, l, e, a) {
      return (un(), (l.flags |= 256), Jt(t, l, e, a), l.child);
    }
    var Jf = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function Ff(t) {
      return { baseLanes: t, cachePool: Sm() };
    }
    function kf(t, l, e) {
      return ((t = t !== null ? t.childLanes & ~e : 0), l && (t |= Xl), t);
    }
    function d2(t, l, e) {
      var a = l.pendingProps,
        n = !1,
        u = (l.flags & 128) !== 0,
        i;
      if (
        ((i = u) ||
          (i =
            t !== null && t.memoizedState === null
              ? !1
              : (rl.current & 2) !== 0),
        i && ((n = !0), (l.flags &= -129)),
        (i = (l.flags & 32) !== 0),
        (l.flags &= -33),
        t === null)
      ) {
        if (ut) {
          if (
            (n ? Aa(l) : Na(),
            (t = Ct)
              ? ((t = sy(t, ee)),
                (t = t !== null && t.data !== "&" ? t : null),
                t !== null &&
                  ((l.memoizedState = {
                    dehydrated: t,
                    treeContext: Ua !== null ? { id: Re, overflow: De } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (e = vm(t)),
                  (e.return = l),
                  (l.child = e),
                  (al = l),
                  (Ct = null)))
              : (t = null),
            t === null)
          )
            throw Ba(l);
          return (bs(t) ? (l.lanes = 32) : (l.lanes = 536870912), null);
        }
        return (
          (u = a.children),
          (a = a.fallback),
          n
            ? (Na(),
              (n = l.mode),
              (u = Ko({ mode: "hidden", children: u }, n)),
              (a = ln(a, n, e, null)),
              (u.return = l),
              (a.return = l),
              (u.sibling = a),
              (l.child = u),
              (a = l.child),
              (a.memoizedState = Ff(e)),
              (a.childLanes = kf(t, i, e)),
              (l.memoizedState = Jf),
              hi(null, a))
            : (Aa(l), us(l, u))
        );
      }
      var o = t.memoizedState;
      if (o !== null) {
        var f = o.dehydrated;
        if (f !== null) return C5(t, l, u, i, a, f, o, e);
      }
      return n
        ? (Na(),
          (n = a.fallback),
          (u = l.mode),
          (o = t.child),
          (f = o.sibling),
          (a = Ze(o, { mode: "hidden", children: a.children })),
          (a.subtreeFlags = o.subtreeFlags & 1206910976),
          f !== null
            ? (n = Ze(f, n))
            : ((n = ln(n, u, e, null)), (n.flags |= 2)),
          (n.return = l),
          (a.return = l),
          (a.sibling = n),
          (l.child = a),
          hi(null, a),
          (a = l.child),
          (n = t.child.memoizedState),
          n === null
            ? (n = Ff(e))
            : ((u = n.cachePool),
              u !== null
                ? ((o = Qt._currentValue),
                  (u = u.parent !== o ? { parent: o, pool: o } : u))
                : (u = Sm()),
              (n = { baseLanes: n.baseLanes | e, cachePool: u })),
          (a.memoizedState = n),
          (a.childLanes = kf(t, i, e)),
          (l.memoizedState = Jf),
          hi(t.child, a))
        : (Aa(l),
          (e = t.child),
          (t = e.sibling),
          (e = Ze(e, { mode: "visible", children: a.children })),
          (e.return = l),
          (e.sibling = null),
          t !== null &&
            ((i = l.deletions),
            i === null ? ((l.deletions = [t]), (l.flags |= 16)) : i.push(t)),
          (l.child = e),
          (l.memoizedState = null),
          e);
    }
    function us(t, l) {
      return (
        (l = Ko({ mode: "visible", children: l }, t.mode)),
        (l.return = t),
        (t.child = l)
      );
    }
    function Ko(t, l) {
      return ((t = _l(22, t, null, l)), (t.lanes = 0), t);
    }
    function Ac(t, l, e) {
      return (
        rn(l, t.child, null, e),
        (t = us(l, l.pendingProps.children)),
        (t.flags |= 2),
        (l.memoizedState = null),
        t
      );
    }
    function C5(t, l, e, a, n, u, i, o) {
      if (e)
        return l.flags & 256
          ? (Aa(l), (l.flags &= -257), Ac(t, l, o))
          : l.memoizedState !== null
            ? (Na(), (l.child = t.child), (l.flags |= 128), null)
            : (Na(),
              (u = n.fallback),
              (i = l.mode),
              (n = Ko({ mode: "visible", children: n.children }, i)),
              (u = ln(u, i, o, null)),
              (u.flags |= 2),
              (n.return = l),
              (u.return = l),
              (n.sibling = u),
              (l.child = n),
              rn(l, t.child, null, o),
              (n = l.child),
              (n.memoizedState = Ff(o)),
              (n.childLanes = kf(t, a, o)),
              (l.memoizedState = Jf),
              hi(null, n));
      if ((Aa(l), bs(u))) {
        if (((a = u.nextSibling && u.nextSibling.dataset), a)) var f = a.dgst;
        return (
          (a = f),
          a !== "" &&
            ((n = Error(O(419))),
            (n.stack = ""),
            (n.digest = a),
            Ti({ value: n, source: null, stack: null })),
          Ac(t, l, o)
        );
      }
      if ((Vt || cn(t, l, o, !1), (a = (o & t.childLanes) !== 0), Vt || a)) {
        if (Ya.current !== null) return Ac(t, l, o);
        if (
          ((a = Tt),
          a !== null && ((n = Xh(a, o)), n !== 0 && n !== i.retryLane))
        )
          throw ((i.retryLane = n), gn(t, n), Rl(a, t, n), ns);
        return (Sr(u) || Ao(), Ac(t, l, o));
      }
      return Sr(u)
        ? ((l.flags |= 192), (l.child = t.child), null)
        : ((t = i.treeContext),
          (Ct = ae(u.nextSibling)),
          (al = l),
          (ut = !0),
          (za = null),
          (ee = !1),
          t !== null && bm(l, t),
          (l = us(l, n.children)),
          (l.flags |= 134221824),
          l);
    }
    function Gd(t, l, e) {
      t.lanes |= l;
      var a = t.alternate;
      (a !== null && (a.lanes |= l), Vc(t.return, l, e));
    }
    function jd(t) {
      for (var l = null; t !== null;) {
        var e = t.alternate;
        (e !== null && vo(e) === null && (l = t), (t = t.sibling));
      }
      return l;
    }
    function Nc(t, l, e, a, n, u) {
      var i = t.memoizedState;
      i === null
        ? (t.memoizedState = {
            isBackwards: l,
            rendering: null,
            renderingStartTime: 0,
            last: a,
            tail: e,
            tailMode: n,
            treeForkCount: u,
          })
        : ((i.isBackwards = l),
          (i.rendering = null),
          (i.renderingStartTime = 0),
          (i.last = a),
          (i.tail = e),
          (i.tailMode = n),
          (i.treeForkCount = u));
    }
    function tf(t) {
      var l = t.child;
      for (t.child = null; l !== null;) {
        var e = l.sibling;
        ((l.sibling = t.child), (t.child = l), (l = e));
      }
    }
    function $f(t, l, e) {
      var a = l.pendingProps,
        n = a.revealOrder,
        u = a.tail;
      a = a.children;
      var i = rl.current;
      if (l.flags & 128) return (zi(l, i), null);
      var o = (i & 2) !== 0;
      if (
        (o ? ((i = (i & 1) | 2), (l.flags |= 128)) : (i &= 1),
        zi(l, i),
        n === "backwards" && t !== null
          ? (tf(t), Jt(t, l, a, e), tf(t))
          : Jt(t, l, a, e),
        (a = ut ? xi : 0),
        !o && t !== null && (t.flags & 128) !== 0)
      )
        t: for (t = l.child; t !== null;) {
          if (t.tag === 13) t.memoizedState !== null && Gd(t, e, l);
          else if (t.tag === 19) Gd(t, e, l);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === l) break t;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === l) break t;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      switch (n) {
        case "backwards":
          ((e = jd(l.child)),
            e === null
              ? ((n = l.child), (l.child = null))
              : ((n = e.sibling), (e.sibling = null), tf(l)),
            Nc(l, !0, n, null, u, a));
          break;
        case "unstable_legacy-backwards":
          for (e = null, n = l.child, l.child = null; n !== null;) {
            if (((t = n.alternate), t !== null && vo(t) === null)) {
              l.child = n;
              break;
            }
            ((t = n.sibling), (n.sibling = e), (e = n), (n = t));
          }
          Nc(l, !0, e, null, u, a);
          break;
        case "together":
          Nc(l, !1, null, null, void 0, a);
          break;
        case "independent":
          l.memoizedState = null;
          break;
        default:
          ((e = jd(l.child)),
            e === null
              ? ((n = l.child), (l.child = null))
              : ((n = e.sibling), (e.sibling = null)),
            Nc(l, !1, n, e, u, a));
      }
      return l.child;
    }
    function Xd(t, l, e) {
      var a = l.pendingProps;
      return (Sa(l, l.type, a.value), Jt(t, l, a.children, e), l.child);
    }
    function We(t, l, e) {
      if (
        (t !== null && (l.dependencies = t.dependencies),
        (wa |= l.lanes),
        (e & l.childLanes) === 0)
      )
        if (t !== null) {
          if ((cn(t, l, e, !1), (e & l.childLanes) === 0)) return null;
        } else return null;
      if (t !== null && l.child !== t.child) throw Error(O(153));
      if (l.child !== null) {
        for (
          t = l.child, e = Ze(t, t.pendingProps), l.child = e, e.return = l;
          t.sibling !== null;
        )
          ((t = t.sibling),
            (e = e.sibling = Ze(t, t.pendingProps)),
            (e.return = l));
        e.sibling = null;
      }
      return l.child;
    }
    function is(t, l) {
      return (t.lanes & l) !== 0
        ? !0
        : ((t = t.dependencies), !!(t !== null && ho(t)));
    }
    function A5(t, l, e) {
      switch (l.tag) {
        case 3:
          (no(l, l.stateNode.containerInfo),
            Sa(l, Qt, t.memoizedState.cache),
            un());
          break;
        case 27:
        case 5:
          Tf(l);
          break;
        case 4:
          no(l, l.stateNode.containerInfo);
          break;
        case 10:
          Sa(l, l.type, l.memoizedProps.value);
          break;
        case 31:
          if (l.memoizedState !== null) return ((l.flags |= 128), jf(l), null);
          break;
        case 13:
          var a = l.memoizedState;
          if (a !== null) {
            if (a.dehydrated !== null) return (Aa(l), (l.flags |= 128), null);
            a = cn(t, l, e, !1);
            var n = l.child.childLanes;
            return a || (e & n) !== 0
              ? d2(t, l, e)
              : (Aa(l), (t = We(t, l, e)), t !== null ? t.sibling : null);
          }
          Aa(l);
          break;
        case 19:
          if (l.flags & 128) return $f(t, l, e);
          if (
            ((n = (t.flags & 128) !== 0),
            (a = (e & l.childLanes) !== 0),
            a || (cn(t, l, e, !1), (a = (e & l.childLanes) !== 0)),
            n)
          ) {
            if (a) return $f(t, l, e);
            l.flags |= 128;
          }
          if (
            ((n = l.memoizedState),
            n !== null &&
              ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
            zi(l, rl.current),
            a)
          )
            break;
          return null;
        case 22:
          return ((l.lanes = 0), s2(t, l, e, l.pendingProps));
        case 24:
          Sa(l, Qt, t.memoizedState.cache);
      }
      return We(t, l, e);
    }
    function h2(t, l, e) {
      if (t !== null)
        if (t.memoizedProps !== l.pendingProps) Vt = !0;
        else {
          if (!is(t, e) && (l.flags & 128) === 0)
            return ((Vt = !1), A5(t, l, e));
          Vt = (t.flags & 131072) !== 0;
        }
      else ((Vt = !1), ut && (l.flags & 1048576) !== 0 && gm(l, xi, l.index));
      switch (((l.lanes = 0), l.tag)) {
        case 16:
          t: {
            var a = l.pendingProps;
            if (((t = $a(l.elementType)), (l.type = t), typeof t == "function"))
              wr(t)
                ? ((a = dn(t, a)), (l.tag = 1), (l = qd(null, l, t, a, e)))
                : ((l.tag = 0), (l = Kf(null, l, t, a, e)));
            else {
              if (t != null) {
                var n = t.$$typeof;
                if (n === zr) {
                  ((l.tag = 11), (l = Dd(null, l, t, a, e)));
                  break t;
                } else if (n === Or) {
                  ((l.tag = 14), (l = Hd(null, l, t, a, e)));
                  break t;
                } else if (n === Ne) {
                  ((l.tag = 10), (l.type = t), (l = Xd(null, l, e)));
                  break t;
                }
              }
              throw ((l = Mf(t) || t), Error(O(306, l, "")));
            }
          }
          return l;
        case 0:
          return Kf(t, l, l.type, l.pendingProps, e);
        case 1:
          return ((a = l.type), (n = dn(a, l.pendingProps)), qd(t, l, a, n, e));
        case 3:
          t: {
            if ((no(l, l.stateNode.containerInfo), t === null))
              throw Error(O(387));
            a = l.pendingProps;
            var u = l.memoizedState;
            ((n = u.element), qf(t, l), si(l, a, null, e));
            var i = l.memoizedState;
            if (
              ((a = i.cache),
              Sa(l, Qt, a),
              a !== u.cache && Bf(l, [Qt], e, !0),
              ri(),
              (a = i.element),
              u.isDehydrated)
            )
              if (
                ((u = { element: a, isDehydrated: !1, cache: i.cache }),
                (l.updateQueue.baseState = u),
                (l.memoizedState = u),
                l.flags & 256)
              ) {
                l = wd(t, l, a, e);
                break t;
              } else if (a !== n) {
                ((n = le(Error(O(424)), l)), Ti(n), (l = wd(t, l, a, e)));
                break t;
              } else {
                switch (((t = l.stateNode.containerInfo), t.nodeType)) {
                  case 9:
                    t = t.body;
                    break;
                  default:
                    t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
                }
                for (
                  Ct = ae(t.firstChild),
                    al = l,
                    ut = !0,
                    za = null,
                    ee = !0,
                    e = Tm(l, null, a, e),
                    l.child = e;
                  e;
                )
                  ((e.flags = (e.flags & -3) | 134221824), (e = e.sibling));
              }
            else {
              if ((un(), a === n)) {
                l = We(t, l, e);
                break t;
              }
              Jt(t, l, a, e);
            }
            l = l.child;
          }
          return l;
        case 26:
          return (
            Qn(t, l),
            t === null
              ? (e = mh(l.type, null, l.pendingProps, null))
                ? (l.memoizedState = e)
                : ut ||
                  (l.stateNode = ey(l.type, l.pendingProps, Ea.current, l))
              : (l.memoizedState = mh(
                  l.type,
                  t.memoizedProps,
                  l.pendingProps,
                  t.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Tf(l),
            t === null &&
              ut &&
              ((a = l.stateNode = dy(l.type, l.pendingProps, Ea.current)),
              (al = l),
              (ee = !0),
              (n = Ct),
              ja(l.type) ? ((Mr = n), (Ct = ae(a.firstChild))) : (Ct = n)),
            Jt(t, l, l.pendingProps.children, e),
            Qn(t, l),
            t === null && (l.flags |= 4194304),
            l.child
          );
        case 5:
          return (
            t === null &&
              ut &&
              ((n = a = Ct) &&
                ((a = Sb(a, l.type, l.pendingProps, ee)),
                a !== null
                  ? ((l.stateNode = a),
                    (al = l),
                    (Ct = ae(a.firstChild)),
                    (ee = !1),
                    (n = !0))
                  : (n = !1)),
              n || Ba(l)),
            Tf(l),
            (n = l.type),
            (u = l.pendingProps),
            (i = t !== null ? t.memoizedProps : null),
            (a = u.children),
            gr(n, u) ? (a = null) : i !== null && gr(n, i) && (l.flags |= 32),
            l.memoizedState !== null &&
              ((n = Jr(t, l, g5, null, null, e)), (Tu._currentValue = n)),
            Qn(t, l),
            Jt(t, l, a, e),
            l.child
          );
        case 6:
          return (
            t === null &&
              ut &&
              ((t = e = Ct) &&
                ((e = Mb(e, l.pendingProps, ee)),
                e !== null
                  ? ((l.stateNode = e), (al = l), (Ct = null), (t = !0))
                  : (t = !1)),
              t || Ba(l)),
            null
          );
        case 13:
          return d2(t, l, e);
        case 4:
          return (
            no(l, l.stateNode.containerInfo),
            (a = l.pendingProps),
            t === null ? (l.child = rn(l, null, a, e)) : Jt(t, l, a, e),
            l.child
          );
        case 11:
          return Dd(t, l, l.type, l.pendingProps, e);
        case 7:
          return ((a = l.pendingProps), Qn(t, l), Jt(t, l, a, e), l.child);
        case 8:
          return (Jt(t, l, l.pendingProps.children, e), l.child);
        case 12:
          return (Jt(t, l, l.pendingProps.children, e), l.child);
        case 10:
          return Xd(t, l, e);
        case 9:
          return (
            (n = l.type._context),
            (a = l.pendingProps.children),
            on(l),
            (n = ol(n)),
            (a = a(n)),
            (l.flags |= 1),
            Jt(t, l, a, e),
            l.child
          );
        case 14:
          return Hd(t, l, l.type, l.pendingProps, e);
        case 15:
          return r2(t, l, l.type, l.pendingProps, e);
        case 19:
          return $f(t, l, e);
        case 31:
          return O5(t, l, e);
        case 22:
          return s2(t, l, e, l.pendingProps);
        case 24:
          return (
            on(l),
            (a = ol(Qt)),
            t === null
              ? ((n = Xr()),
                n === null &&
                  ((n = Tt),
                  (u = jr()),
                  (n.pooledCache = u),
                  u.refCount++,
                  u !== null && (n.pooledCacheLanes |= e),
                  (n = u)),
                (l.memoizedState = { parent: a, cache: n }),
                Vr(l),
                Sa(l, Qt, n))
              : ((t.lanes & e) !== 0 && (qf(t, l), si(l, null, null, e), ri()),
                (n = t.memoizedState),
                (u = l.memoizedState),
                n.parent !== a
                  ? ((n = { parent: a, cache: a }),
                    (l.memoizedState = n),
                    l.lanes === 0 &&
                      (l.memoizedState = l.updateQueue.baseState = n),
                    Sa(l, Qt, a))
                  : ((a = u.cache),
                    Sa(l, Qt, a),
                    a !== n.cache && Bf(l, [Qt], e, !0))),
            Jt(t, l, l.pendingProps.children, e),
            l.child
          );
        case 30:
          return (
            l.stateNode === null &&
              (l.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (a = l.pendingProps),
            a.name != null && a.name !== "auto"
              ? (l.flags |= t === null ? 18882560 : 18874368)
              : ut && jo(l),
            t !== null && t.memoizedProps.name !== a.name
              ? (l.flags |= 4194816)
              : Qn(t, l),
            Jt(t, l, a.children, e),
            l.child
          );
        case 29:
          throw l.pendingProps;
      }
      throw Error(O(156, l.tag));
    }
    function Qe(t) {
      t.flags |= 4;
    }
    function lf(t, l, e, a, n) {
      var u;
      if (
        ((u = (t.mode & 32) !== 0) &&
          (u =
            e === null
              ? gh(l, a)
              : gh(l, a) && (a.src !== e.src || a.srcSet !== e.srcSet)),
        u)
      ) {
        if (((t.flags |= 16777216), (n & 335544128) === n))
          if (t.stateNode.complete) t.flags |= 8192;
          else if (Q2()) t.flags |= 8192;
          else throw ((an = mo), Qr);
      } else t.flags &= -16777217;
    }
    function Qd(t, l) {
      if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
        t.flags &= -16777217;
      else if (((t.flags |= 16777216), !vy(l)))
        if (Q2()) t.flags |= 8192;
        else throw ((an = mo), Qr);
    }
    function _c(t, l) {
      (l !== null && (t.flags |= 4),
        t.flags & 16384 &&
          ((l = t.tag !== 22 ? wh() : 536870912), (t.lanes |= l), (gu |= l)));
    }
    function $u(t, l) {
      if (!ut)
        switch (t.tailMode) {
          case "visible":
            break;
          case "collapsed":
            for (var e = t.tail, a = null; e !== null;)
              (e.alternate !== null && (a = e), (e = e.sibling));
            a === null
              ? l || t.tail === null
                ? (t.tail = null)
                : (t.tail.sibling = null)
              : (a.sibling = null);
            break;
          default:
            for (l = t.tail, e = null; l !== null;)
              (l.alternate !== null && (e = l), (l = l.sibling));
            e === null ? (t.tail = null) : (e.sibling = null);
        }
    }
    function Ot(t) {
      var l = t.alternate !== null && t.alternate.child === t.child,
        e = 0,
        a = 0;
      if (l)
        for (var n = t.child; n !== null;)
          ((e |= n.lanes | n.childLanes),
            (a |= n.subtreeFlags & 1206910976),
            (a |= n.flags & 1206910976),
            (n.return = t),
            (n = n.sibling));
      else
        for (n = t.child; n !== null;)
          ((e |= n.lanes | n.childLanes),
            (a |= n.subtreeFlags),
            (a |= n.flags),
            (n.return = t),
            (n = n.sibling));
      return ((t.subtreeFlags |= a), (t.childLanes = e), l);
    }
    function N5(t, l, e) {
      var a = l.pendingProps;
      switch ((Gr(l), l.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (Ot(l), null);
        case 1:
          return (Ot(l), null);
        case 3:
          return (
            (e = l.stateNode),
            (a = null),
            t !== null && (a = t.memoizedState.cache),
            l.memoizedState.cache !== a && (l.flags |= 2048),
            Ke(Qt),
            hu(),
            e.pendingContext &&
              ((e.context = e.pendingContext), (e.pendingContext = null)),
            (t === null || t.child === null) &&
              (jn(l)
                ? Qe(l)
                : t === null ||
                  (t.memoizedState.isDehydrated && (l.flags & 256) === 0) ||
                  ((l.flags |= 1024), $0())),
            Ot(l),
            null
          );
        case 26:
          var n = l.type,
            u = l.memoizedState;
          return (
            t === null
              ? (Qe(l),
                u !== null ? (Ot(l), Qd(l, u)) : (Ot(l), lf(l, n, null, a, e)))
              : u
                ? u !== t.memoizedState
                  ? (Qe(l), Ot(l), Qd(l, u))
                  : (Ot(l), (l.flags &= -16777217))
                : ((t = t.memoizedProps),
                  t !== a && Qe(l),
                  Ot(l),
                  lf(l, n, t, a, e)),
            null
          );
        case 27:
          if (
            (uo(l),
            (e = Ea.current),
            (n = l.type),
            t !== null && l.stateNode != null)
          )
            t.memoizedProps !== a && Qe(l);
          else {
            if (!a) {
              if (l.stateNode === null) throw Error(O(166));
              return (Ot(l), (l.subtreeFlags &= -33554433), null);
            }
            ((t = He.current),
              jn(l) ? yd(l, t) : ((t = dy(n, a, e)), (l.stateNode = t), Qe(l)));
          }
          return (Ot(l), (l.subtreeFlags &= -33554433), null);
        case 5:
          if ((uo(l), (n = l.type), t !== null && l.stateNode != null))
            t.memoizedProps !== a && Qe(l);
          else {
            if (!a) {
              if (l.stateNode === null) throw Error(O(166));
              return (Ot(l), (l.subtreeFlags &= -33554433), null);
            }
            if (((u = He.current), jn(l))) yd(l, u);
            else {
              var i = Ni(Ea.current);
              switch (u) {
                case 1:
                  u = i.createElementNS("http://www.w3.org/2000/svg", n);
                  break;
                case 2:
                  u = i.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    n,
                  );
                  break;
                default:
                  switch (n) {
                    case "svg":
                      u = i.createElementNS("http://www.w3.org/2000/svg", n);
                      break;
                    case "math":
                      u = i.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        n,
                      );
                      break;
                    case "script":
                      ((u = i.createElement("div")),
                        (u.innerHTML = "<script><\/script>"),
                        (u = u.removeChild(u.firstChild)));
                      break;
                    case "select":
                      ((u =
                        typeof a.is == "string"
                          ? i.createElement("select", { is: a.is })
                          : i.createElement("select")),
                        a.multiple
                          ? (u.multiple = !0)
                          : a.size && (u.size = a.size));
                      break;
                    default:
                      u =
                        typeof a.is == "string"
                          ? i.createElement(n, { is: a.is })
                          : i.createElement(n);
                  }
              }
              ((u[cl] = l), (u[Hl] = a));
              t: for (i = l.child; i !== null;) {
                if (i.tag === 5 || i.tag === 6) u.appendChild(i.stateNode);
                else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                  ((i.child.return = i), (i = i.child));
                  continue;
                }
                if (i === l) break t;
                for (; i.sibling === null;) {
                  if (i.return === null || i.return === l) break t;
                  i = i.return;
                }
                ((i.sibling.return = i.return), (i = i.sibling));
              }
              l.stateNode = u;
              t: switch ((sl(u, n, a), n)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a = !!a.autoFocus;
                  break t;
                case "img":
                  a = !0;
                  break t;
                default:
                  a = !1;
              }
              a && Qe(l);
            }
          }
          return (
            Ot(l),
            (l.subtreeFlags &= -33554433),
            lf(
              l,
              l.type,
              t === null ? null : t.memoizedProps,
              l.pendingProps,
              e,
            ),
            null
          );
        case 6:
          if (t && l.stateNode != null) t.memoizedProps !== a && Qe(l);
          else {
            if (typeof a != "string" && l.stateNode === null)
              throw Error(O(166));
            if (((t = Ea.current), jn(l))) {
              if (
                ((t = l.stateNode),
                (e = l.memoizedProps),
                (a = null),
                (n = al),
                n !== null)
              )
                switch (n.tag) {
                  case 27:
                  case 5:
                    a = n.memoizedProps;
                }
              ((t[cl] = l),
                (t = !!(
                  t.nodeValue === e ||
                  (a !== null && a.suppressHydrationWarning === !0) ||
                  ty(t.nodeValue, e)
                )),
                t || Ba(l, !0));
            } else
              ((t = Ni(t).createTextNode(a)), (t[cl] = l), (l.stateNode = t));
          }
          return (Ot(l), null);
        case 31:
          if (((e = l.memoizedState), t === null || t.memoizedState !== null)) {
            if (((a = jn(l)), e !== null)) {
              if (t === null) {
                if (!a) throw Error(O(318));
                if (
                  ((t = l.memoizedState),
                  (t = t !== null ? t.dehydrated : null),
                  !t)
                )
                  throw Error(O(557));
                t[cl] = l;
              } else
                (un(),
                  (l.flags & 128) === 0 && (l.memoizedState = null),
                  (l.flags |= 4));
              (Ot(l), (t = !1));
            } else
              ((e = $0()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = e),
                (t = !0));
            if (!t) return l.flags & 256 ? (Gl(l), l) : (Gl(l), null);
            if ((l.flags & 128) !== 0) throw Error(O(558));
          }
          return (Ot(l), null);
        case 13:
          if (
            ((a = l.memoizedState),
            t === null ||
              (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
          ) {
            if (((n = jn(l)), a !== null && a.dehydrated !== null)) {
              if (t === null) {
                if (!n) throw Error(O(318));
                if (
                  ((n = l.memoizedState),
                  (n = n !== null ? n.dehydrated : null),
                  !n)
                )
                  throw Error(O(317));
                n[cl] = l;
              } else
                (un(),
                  (l.flags & 128) === 0 && (l.memoizedState = null),
                  (l.flags |= 4));
              (Ot(l), (n = !1));
            } else
              ((n = $0()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = n),
                (n = !0));
            if (!n) return l.flags & 256 ? (Gl(l), l) : (Gl(l), null);
          }
          return (
            Gl(l),
            (l.flags & 128) !== 0
              ? ((l.lanes = e), l)
              : ((e = a !== null),
                (t = t !== null && t.memoizedState !== null),
                e &&
                  ((a = l.child),
                  (n = null),
                  a.alternate !== null &&
                    a.alternate.memoizedState !== null &&
                    a.alternate.memoizedState.cachePool !== null &&
                    (n = a.alternate.memoizedState.cachePool.pool),
                  (u = null),
                  a.memoizedState !== null &&
                    a.memoizedState.cachePool !== null &&
                    (u = a.memoizedState.cachePool.pool),
                  u !== n && (a.flags |= 2048)),
                e !== t && e && (l.child.flags |= 8192),
                _c(l, l.updateQueue),
                Ot(l),
                null)
          );
        case 4:
          return (
            hu(),
            t === null && ys(l.stateNode.containerInfo),
            (l.flags |= 67108864),
            Ot(l),
            null
          );
        case 10:
          return (Ke(l.type), Ot(l), null);
        case 19:
          if ((Zr(l), (a = l.memoizedState), a === null)) return (Ot(l), null);
          if (((n = (l.flags & 128) !== 0), (u = a.rendering), u === null))
            if (n) $u(a, !1);
            else {
              if (qt !== 0 || (t !== null && (t.flags & 128) !== 0))
                for (t = l.child; t !== null;) {
                  if (((u = vo(t)), u !== null)) {
                    for (
                      l.flags |= 128,
                        $u(a, !1),
                        t = u.updateQueue,
                        l.updateQueue = t,
                        _c(l, t),
                        l.subtreeFlags = 0,
                        t = e,
                        e = l.child;
                      e !== null;
                    )
                      (ym(e, t), (e = e.sibling));
                    return (
                      zi(l, (rl.current & 1) | 2),
                      ut && Ve(l, a.treeForkCount),
                      l.child
                    );
                  }
                  t = t.sibling;
                }
              a.tail !== null &&
                Ql() > Oo &&
                ((l.flags |= 128), (n = !0), $u(a, !1), (l.lanes = 4194304));
            }
          else {
            if (!n)
              if (((t = vo(u)), t !== null)) {
                if (
                  ((l.flags |= 128),
                  (n = !0),
                  (t = t.updateQueue),
                  (l.updateQueue = t),
                  _c(l, t),
                  $u(a, !0),
                  a.tail === null &&
                    a.tailMode !== "collapsed" &&
                    a.tailMode !== "visible" &&
                    !u.alternate &&
                    !ut)
                )
                  return (Ot(l), null);
              } else
                2 * Ql() - a.renderingStartTime > Oo &&
                  e !== 536870912 &&
                  ((l.flags |= 128), (n = !0), $u(a, !1), (l.lanes = 4194304));
            a.isBackwards
              ? ((u.sibling = l.child), (l.child = u))
              : ((t = a.last),
                t !== null ? (t.sibling = u) : (l.child = u),
                (a.last = u));
          }
          if (a.tail !== null) {
            t = a.tail;
            t: {
              for (e = t; e !== null;) {
                if (e.alternate !== null) {
                  e = !1;
                  break t;
                }
                e = e.sibling;
              }
              e = !0;
            }
            return (
              (a.rendering = t),
              (a.tail = t.sibling),
              (a.renderingStartTime = Ql()),
              (t.sibling = null),
              (u = rl.current),
              (u = n ? (u & 1) | 2 : u & 1),
              a.tailMode === "visible" || a.tailMode === "collapsed" || !e || ut
                ? zi(l, u)
                : ((e = u), At(dl, l), At(rl, e), gl === null && (gl = l)),
              ut && Ve(l, a.treeForkCount),
              t
            );
          }
          return (Ot(l), null);
        case 22:
        case 23:
          return (
            Gl(l),
            Lr(),
            (a = l.memoizedState !== null),
            t !== null
              ? (t.memoizedState !== null) !== a && (l.flags |= 8192)
              : a && (l.flags |= 8192),
            a
              ? (e & 536870912) !== 0 &&
                (l.flags & 128) === 0 &&
                (Ot(l), l.subtreeFlags & 6 && (l.flags |= 8192))
              : Ot(l),
            (e = l.updateQueue),
            e !== null && _c(l, e.retryQueue),
            (e = null),
            t !== null &&
              t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (e = t.memoizedState.cachePool.pool),
            (a = null),
            l.memoizedState !== null &&
              l.memoizedState.cachePool !== null &&
              (a = l.memoizedState.cachePool.pool),
            a !== e && (l.flags |= 2048),
            t !== null && fl(en),
            null
          );
        case 24:
          return (
            (e = null),
            t !== null && (e = t.memoizedState.cache),
            l.memoizedState.cache !== e && (l.flags |= 2048),
            Ke(Qt),
            Ot(l),
            null
          );
        case 25:
          return null;
        case 30:
          return ((l.flags |= 33554432), Ot(l), null);
      }
      throw Error(O(156, l.tag));
    }
    function _5(t, l) {
      switch ((Gr(l), l.tag)) {
        case 1:
          return (
            (t = l.flags),
            t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
          );
        case 3:
          return (
            Ke(Qt),
            hu(),
            (t = l.flags),
            (t & 65536) !== 0 && (t & 128) === 0
              ? ((l.flags = (t & -65537) | 128), l)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (uo(l), null);
        case 31:
          if (l.memoizedState !== null) {
            if ((Gl(l), l.alternate === null)) throw Error(O(340));
            un();
          }
          return (
            (t = l.flags),
            t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
          );
        case 13:
          if (
            (Gl(l), (t = l.memoizedState), t !== null && t.dehydrated !== null)
          ) {
            if (l.alternate === null) throw Error(O(340));
            un();
          }
          return (
            (t = l.flags),
            t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
          );
        case 19:
          return (
            Zr(l),
            (t = l.flags),
            t & 65536
              ? ((l.flags = (t & -65537) | 128),
                (t = l.memoizedState),
                t !== null && ((t.rendering = null), (t.tail = null)),
                (l.flags |= 4),
                l)
              : null
          );
        case 4:
          return (hu(), null);
        case 10:
          return (Ke(l.type), null);
        case 22:
        case 23:
          return (
            Gl(l),
            Lr(),
            t !== null && fl(en),
            (t = l.flags),
            t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
          );
        case 24:
          return (Ke(Qt), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function m2(t, l) {
      switch ((Gr(l), l.tag)) {
        case 3:
          (Ke(Qt), hu());
          break;
        case 26:
        case 27:
        case 5:
          uo(l);
          break;
        case 4:
          hu();
          break;
        case 31:
          l.memoizedState !== null && Gl(l);
          break;
        case 13:
          Gl(l);
          break;
        case 19:
          Zr(l);
          break;
        case 10:
          Ke(l.type);
          break;
        case 22:
        case 23:
          (Gl(l), Lr(), t !== null && fl(en));
          break;
        case 24:
          Ke(Qt);
      }
    }
    function Qi(t, l) {
      try {
        var e = l.updateQueue,
          a = e !== null ? e.lastEffect : null;
        if (a !== null) {
          var n = a.next;
          e = n;
          do {
            if ((e.tag & t) === t) {
              a = void 0;
              var u = e.create,
                i = e.inst;
              ((a = u()), (i.destroy = a));
            }
            e = e.next;
          } while (e !== n);
        }
      } catch (o) {
        Mt(l, l.return, o);
      }
    }
    function qa(t, l, e) {
      try {
        var a = l.updateQueue,
          n = a !== null ? a.lastEffect : null;
        if (n !== null) {
          var u = n.next;
          a = u;
          do {
            if ((a.tag & t) === t) {
              var i = a.inst,
                o = i.destroy;
              if (o !== void 0) {
                ((i.destroy = void 0), (n = l));
                var f = e,
                  d = o;
                try {
                  d();
                } catch (S) {
                  Mt(n, f, S);
                }
              }
            }
            a = a.next;
          } while (a !== u);
        }
      } catch (S) {
        Mt(l, l.return, S);
      }
    }
    function y2(t) {
      var l = t.updateQueue;
      if (l !== null) {
        var e = t.stateNode;
        try {
          zm(l, e);
        } catch (a) {
          Mt(t, t.return, a);
        }
      }
    }
    function v2(t, l, e) {
      ((e.props = dn(t.type, t.memoizedProps)), (e.state = t.memoizedState));
      try {
        e.componentWillUnmount();
      } catch (a) {
        Mt(t, l, a);
      }
    }
    function Ce(t, l) {
      try {
        var e = t.ref;
        if (e !== null) {
          switch (t.tag) {
            case 26:
            case 27:
            case 5:
              var a = t.stateNode;
              break;
            case 30:
              var n = t.stateNode,
                u = Fe(t.memoizedProps, n);
              ((n.ref === null || n.ref.name !== u) && (n.ref = iy(u)),
                (a = n.ref));
              break;
            case 7:
              if (t.stateNode === null) {
                var i = new Jl(t);
                (Dl(t.child, !1, bb, i, void 0, void 0), (t.stateNode = i));
              }
              a = t.stateNode;
              break;
            default:
              a = t.stateNode;
          }
          typeof e == "function" ? (t.refCleanup = e(a)) : (e.current = a);
        }
      } catch (o) {
        Mt(t, l, o);
      }
    }
    function il(t, l) {
      var e = t.ref,
        a = t.refCleanup;
      if (e !== null)
        if (typeof a == "function")
          try {
            a();
          } catch (n) {
            Mt(t, l, n);
          } finally {
            ((t.refCleanup = null),
              (t = t.alternate),
              t != null && (t.refCleanup = null));
          }
        else if (typeof e == "function")
          try {
            e(null);
          } catch (n) {
            Mt(t, l, n);
          }
        else e.current = null;
    }
    function Mo(t, l) {
      if (
        (t.tag === 5 || t.tag === 27 || t.tag === 6) &&
        t.alternate === null &&
        l !== null
      )
        for (var e = 0; e < l.length; e++) ry(t.stateNode, l[e]);
    }
    function Vd(t) {
      for (
        var l = t.return;
        l !== null && (os(l) && ry(t.stateNode, l.stateNode), !cs(l));
      )
        l = l.return;
    }
    function mi(t) {
      for (
        var l = t.return;
        l !== null && (os(l) && pb(t.stateNode, l.stateNode), !cs(l));
      )
        l = l.return;
    }
    function cs(t) {
      return t.tag === 5 || t.tag === 3 || t.tag === 27;
    }
    function os(t) {
      return t && t.tag === 7 && t.stateNode !== null;
    }
    function Wf(t) {
      var l = t.type,
        e = t.memoizedProps,
        a = t.stateNode;
      try {
        t: switch (l) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            e.autoFocus && a.focus();
            break t;
          case "img":
            e.src ? (a.src = e.src) : e.srcSet && (a.srcset = e.srcSet);
        }
      } catch (n) {
        Mt(t, t.return, n);
      }
    }
    function ef(t, l, e) {
      try {
        var a = t.stateNode;
        (tb(a, t.type, e, l), (a[Hl] = l));
      } catch (n) {
        Mt(t, t.return, n);
      }
    }
    function g2(t) {
      return (
        t.tag === 5 ||
        t.tag === 3 ||
        t.tag === 26 ||
        (t.tag === 27 && ja(t.type)) ||
        t.tag === 4
      );
    }
    function af(t) {
      t: for (;;) {
        for (; t.sibling === null;) {
          if (t.return === null || g2(t.return)) return null;
          t = t.return;
        }
        for (
          t.sibling.return = t.return, t = t.sibling;
          t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
        ) {
          if (
            (t.tag === 27 && ja(t.type)) ||
            t.flags & 2 ||
            t.child === null ||
            t.tag === 4
          )
            continue t;
          ((t.child.return = t), (t = t.child));
        }
        if (!(t.flags & 2)) return t.stateNode;
      }
    }
    function If(t, l, e, a) {
      var n = t.tag;
      if (n === 5 || n === 6)
        ((n = t.stateNode),
          l
            ? (e.nodeType === 9
                ? e.body
                : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e
              ).insertBefore(n, l)
            : ((l =
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e),
              l.appendChild(n),
              (e = e._reactRootContainer),
              e != null || l.onclick !== null || (l.onclick = _e)),
          Mo(t, a),
          (mt = !0));
      else if (
        n !== 4 &&
        (n === 27 &&
          (Mo(t, a), (a = null), ja(t.type) && ((e = t.stateNode), (l = null))),
        (t = t.child),
        t !== null)
      )
        for (If(t, l, e, a), t = t.sibling; t !== null;)
          (If(t, l, e, a), (t = t.sibling));
    }
    function xo(t, l, e, a) {
      var n = t.tag;
      if (n === 5 || n === 6)
        ((n = t.stateNode),
          l ? e.insertBefore(n, l) : e.appendChild(n),
          Mo(t, a),
          (mt = !0));
      else if (
        n !== 4 &&
        (n === 27 && (Mo(t, a), (a = null), ja(t.type) && (e = t.stateNode)),
        (t = t.child),
        t !== null)
      )
        for (xo(t, l, e, a), t = t.sibling; t !== null;)
          (xo(t, l, e, a), (t = t.sibling));
    }
    function b2(t) {
      var l = t.stateNode,
        e = t.memoizedProps;
      try {
        for (var a = t.type, n = l.attributes; n.length;)
          l.removeAttributeNode(n[0]);
        (sl(l, a, e), (l[cl] = t), (l[Hl] = e));
      } catch (u) {
        Mt(t, t.return, u);
      }
    }
    var To = !1,
      jl = null;
    function Ld(t) {
      (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (To = !0);
    }
    var Ae = null;
    function Zd() {
      var t = Ae;
      return ((Ae = null), t);
    }
    var Nl = 0;
    function Nu(t, l, e, a, n) {
      return ((Nl = 0), p2(t.child, l, e, a, n));
    }
    function p2(t, l, e, a, n) {
      for (var u = !1; t !== null;) {
        if (t.tag === 5) {
          var i = t.stateNode;
          if (a !== null) {
            var o = br(i);
            (a.push(o), o.view && (u = !0));
          } else u || (br(i).view && (u = !0));
          ((To = !0), ay(i, Nl === 0 ? l : l + "_" + Nl, e), Nl++);
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            ((t.tag === 30 && n) || (p2(t.child, l, e, a, n) && (u = !0)));
        t = t.sibling;
      }
      return u;
    }
    function Be(t, l) {
      for (; t !== null;)
        (t.tag === 5
          ? ny(t.stateNode, t.memoizedProps)
          : (t.tag !== 22 || t.memoizedState === null) &&
            ((t.tag === 30 && l) || Be(t.child, l)),
          (t = t.sibling));
    }
    function Fc(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (
            (t.tag !== 22 || t.memoizedState === null) &&
            (Fc(t),
            t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
          ) {
            var l = t.memoizedProps;
            if (l.name == null || l.name === "auto") throw Error(O(544));
            var e = l.name;
            ((l = ta(l.default, l.share)),
              l !== "none" && (Nu(t, e, l, null, !1) || Be(t.child, !1)));
          }
          t = t.sibling;
        }
    }
    function Pf(t, l) {
      if (t.tag === 30) {
        var e = t.stateNode,
          a = t.memoizedProps,
          n = Fe(a, e),
          u = ta(a.default, e.paired ? a.share : a.enter);
        u !== "none"
          ? Nu(t, n, u, null, !1)
            ? (Fc(t), e.paired || l || bu(t, a.onEnter))
            : Be(t.child, !1)
          : Fc(t);
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) (Pf(t, l), (t = t.sibling));
      else Fc(t);
    }
    function tr(t) {
      if (jl !== null && jl.size !== 0) {
        var l = jl;
        if ((t.subtreeFlags & 18874368) !== 0)
          for (t = t.child; t !== null;) {
            if (t.tag !== 22 || t.memoizedState === null) {
              if (t.tag === 30 && (t.flags & 18874368) !== 0) {
                var e = t.memoizedProps,
                  a = e.name;
                if (a != null && a !== "auto") {
                  var n = l.get(a);
                  if (n !== void 0) {
                    var u = ta(e.default, e.share);
                    if (
                      (u !== "none" &&
                        (Nu(t, a, u, null, !1)
                          ? ((u = t.stateNode),
                            (n.paired = u),
                            (u.paired = n),
                            bu(t, e.onShare))
                          : Be(t.child, !1)),
                      l.delete(a),
                      l.size === 0)
                    )
                      break;
                  }
                }
              }
              tr(t);
            }
            t = t.sibling;
          }
      }
    }
    function lr(t) {
      if (t.tag === 30) {
        var l = t.memoizedProps,
          e = Fe(l, t.stateNode),
          a = jl !== null ? jl.get(e) : void 0,
          n = ta(l.default, a !== void 0 ? l.share : l.exit);
        (n !== "none" &&
          (Nu(t, e, n, null, !1)
            ? a !== void 0
              ? ((n = t.stateNode),
                (a.paired = n),
                (n.paired = a),
                jl.delete(e),
                bu(t, l.onShare))
              : bu(t, l.onExit)
            : Be(t.child, !1)),
          jl !== null && tr(t));
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) (lr(t), (t = t.sibling));
      else jl !== null && tr(t);
    }
    function S2(t) {
      for (t = t.child; t !== null;) {
        if (t.tag === 30) {
          var l = t.memoizedProps,
            e = Fe(l, t.stateNode);
          ((l = ta(l.default, l.update)),
            (t.flags &= -5),
            l !== "none" && Nu(t, e, l, (t.memoizedState = []), !1));
        } else (t.subtreeFlags & 33554432) !== 0 && S2(t);
        t = t.sibling;
      }
    }
    function er(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.stateNode;
              l.paired !== null && ((l.paired = null), Be(t.child, !1));
            }
            er(t);
          }
          t = t.sibling;
        }
    }
    function kc(t) {
      if (t.tag === 30) ((t.stateNode.paired = null), Be(t.child, !1), er(t));
      else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) (kc(t), (t = t.sibling));
      else er(t);
    }
    function M2(t) {
      for (t = t.child; t !== null;)
        (t.tag === 30
          ? Be(t.child, !1)
          : (t.subtreeFlags & 33554432) !== 0 && M2(t),
          (t = t.sibling));
    }
    function fs(t, l, e, a, n, u, i) {
      for (var o = !1; l !== null;) {
        if (l.tag === 5) {
          var f = l.stateNode;
          if (u !== null && Nl < u.length) {
            var d = u[Nl],
              S = br(f);
            (d.view || S.view) && (o = !0);
            var M;
            if ((M = (t.flags & 4) === 0))
              if (S.clip) M = !0;
              else {
                M = d.rect;
                var h = S.rect;
                M =
                  M.y !== h.y ||
                  M.x !== h.x ||
                  M.height !== h.height ||
                  M.width !== h.width;
              }
            (M && (t.flags |= 4),
              S.abs
                ? (S = !d.abs)
                : ((d = d.rect),
                  (S = S.rect),
                  (S = d.height !== S.height || d.width !== S.width)),
              S && (t.flags |= 32));
          } else t.flags |= 32;
          ((t.flags & 4) !== 0 && ay(f, Nl === 0 ? e : e + "_" + Nl, n),
            (o && (t.flags & 4) !== 0) ||
              (Ae === null && (Ae = []),
              Ae.push(f, Nl === 0 ? a : a + "_" + Nl, l.memoizedProps)),
            Nl++);
        } else
          (l.tag !== 22 || l.memoizedState === null) &&
            (l.tag === 30 && i
              ? (t.flags |= l.flags & 32)
              : fs(t, l.child, e, a, n, u, i) && (o = !0));
        l = l.sibling;
      }
      return o;
    }
    function x2(t, l) {
      for (t = t.child; t !== null;) {
        if (t.tag === 30) {
          var e = t.memoizedProps,
            a = t.stateNode,
            n = Fe(e, a),
            u = ta(e.default, e.update);
          if (l) {
            a = a.clones;
            var i = a === null ? null : a.map(ib);
          } else ((i = t.memoizedState), (t.memoizedState = null));
          a = t;
          var o = t.child;
          ((Nl = 0),
            (n = fs(a, o, n, n, u, i, !1)),
            (t.flags & 4) !== 0 && n && (l || bu(t, e.onUpdate)));
        } else (t.subtreeFlags & 33554432) !== 0 && x2(t, l);
        t = t.sibling;
      }
    }
    var tl = !1,
      gt = !1,
      Ee = !1,
      nf = !1,
      Kd = typeof WeakSet == "function" ? WeakSet : Set,
      ll = null,
      ze = !1,
      ni = !1,
      Eo = !1,
      ar = !1;
    function R5(t, l, e) {
      if (((t = t.containerInfo), (yr = Eu), (t = cm(t)), Br(t))) {
        if ("selectionStart" in t)
          var a = { start: t.selectionStart, end: t.selectionEnd };
        else
          t: {
            a = ((a = t.ownerDocument) && a.defaultView) || window;
            var n = a.getSelection && a.getSelection();
            if (n && n.rangeCount !== 0) {
              a = n.anchorNode;
              var u = n.anchorOffset,
                i = n.focusNode;
              n = n.focusOffset;
              try {
                (a.nodeType, i.nodeType);
              } catch {
                a = null;
                break t;
              }
              var o = 0,
                f = -1,
                d = -1,
                S = 0,
                M = 0,
                h = t,
                v = null;
              l: for (;;) {
                for (
                  var U;
                  h !== a || (u !== 0 && h.nodeType !== 3) || (f = o + u),
                    h !== i || (n !== 0 && h.nodeType !== 3) || (d = o + n),
                    h.nodeType === 3 && (o += h.nodeValue.length),
                    (U = h.firstChild) !== null;
                )
                  ((v = h), (h = U));
                for (;;) {
                  if (h === t) break l;
                  if (
                    (v === a && ++S === u && (f = o),
                    v === i && ++M === n && (d = o),
                    (U = h.nextSibling) !== null)
                  )
                    break;
                  ((h = v), (v = h.parentNode));
                }
                h = U;
              }
              a = f === -1 || d === -1 ? null : { start: f, end: d };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (
        vr = { focusedElem: t, selectionRange: a },
          Eu = !1,
          e = (e & 335544064) === e,
          ll = l,
          l = e ? 9270 : 1024;
        ll !== null;
      ) {
        if (((t = ll), e && ((a = t.deletions), a !== null)))
          for (u = 0; u < a.length; u++) e && lr(a[u]);
        if (t.alternate === null && (t.flags & 2) !== 0) (e && Ld(t), Rc(e));
        else {
          if (t.tag === 22) {
            if (((a = t.alternate), t.memoizedState !== null)) {
              (a !== null && a.memoizedState === null && e && lr(a), Rc(e));
              continue;
            } else if (a !== null && a.memoizedState !== null) {
              (e && Ld(t), Rc(e));
              continue;
            }
          }
          ((a = t.child),
            (t.subtreeFlags & l) !== 0 && a !== null
              ? ((a.return = t), (ll = a))
              : (e && S2(t), Rc(e)));
        }
      }
      jl = null;
    }
    function Rc(t) {
      for (; ll !== null;) {
        var l = ll,
          e = t,
          a = l.alternate,
          n = l.flags;
        switch (l.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((n & 1024) !== 0 && a !== null) {
              ((e = void 0), (n = a.memoizedProps), (a = a.memoizedState));
              var u = l.stateNode;
              try {
                var i = dn(l.type, n);
                ((e = u.getSnapshotBeforeUpdate(i, a)),
                  (u.__reactInternalSnapshotBeforeUpdate = e));
              } catch (o) {
                Mt(l, l.return, o);
              }
            }
            break;
          case 3:
            if ((n & 1024) !== 0) {
              if (((a = l.stateNode.containerInfo), (e = a.nodeType), e === 9))
                pr(a);
              else if (e === 1)
                switch (a.nodeName) {
                  case "HEAD":
                  case "HTML":
                  case "BODY":
                    pr(a);
                    break;
                  default:
                    a.textContent = "";
                }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            e &&
              a !== null &&
              ((e = Fe(a.memoizedProps, a.stateNode)),
              (n = l.memoizedProps),
              (n = ta(n.default, n.update)),
              n !== "none" && Nu(a, e, n, (a.memoizedState = []), !0));
            break;
          default:
            if ((n & 1024) !== 0) throw Error(O(163));
        }
        if (((a = l.sibling), a !== null)) {
          ((a.return = l.return), (ll = a));
          break;
        }
        ll = l.return;
      }
    }
    function T2(t, l, e) {
      var a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Oe(t, e), a & 4 && Qi(5, e));
          break;
        case 1:
          if ((Oe(t, e), a & 4))
            if (((t = e.stateNode), l === null))
              try {
                t.componentDidMount();
              } catch (i) {
                Mt(e, e.return, i);
              }
            else {
              var n = dn(e.type, l.memoizedProps);
              l = l.memoizedState;
              try {
                t.componentDidUpdate(
                  n,
                  l,
                  t.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (i) {
                Mt(e, e.return, i);
              }
            }
          (a & 64 && y2(e), a & 512 && Ce(e, e.return));
          break;
        case 3:
          if ((Oe(t, e), a & 64 && ((t = e.updateQueue), t !== null))) {
            if (((l = null), e.child !== null))
              switch (e.child.tag) {
                case 27:
                case 5:
                  l = e.child.stateNode;
                  break;
                case 1:
                  l = e.child.stateNode;
              }
            try {
              zm(t, l);
            } catch (i) {
              Mt(e, e.return, i);
            }
          }
          break;
        case 27:
          l === null && a & 4 && b2(e);
        case 26:
        case 5:
          (Oe(t, e), l === null && a & 4 && Wf(e), a & 512 && Ce(e, e.return));
          break;
        case 12:
          Oe(t, e);
          break;
        case 31:
          (Oe(t, e), a & 4 && C2(t, e));
          break;
        case 13:
          (Oe(t, e),
            a & 4 && A2(t, e),
            a & 64 &&
              ((t = e.memoizedState),
              t !== null &&
                ((t = t.dehydrated),
                t !== null && ((e = V5.bind(null, e)), xb(t, e)))));
          break;
        case 22:
          if (((a = e.memoizedState !== null || tl), !a)) {
            var u = (l !== null && l.memoizedState !== null) || gt;
            ((l = tl),
              (n = gt),
              (tl = a),
              (gt = u) && !n
                ? ((a = 2),
                  (e.subtreeFlags & 8772) !== 0 && (a |= 1),
                  re(t, e, a))
                : Oe(t, e),
              (tl = l),
              (gt = n));
          }
          break;
        case 30:
          (Oe(t, e), a & 512 && Ce(e, e.return));
          break;
        case 7:
          a & 512 && Ce(e, e.return);
        default:
          Oe(t, e);
      }
    }
    function nr(t, l) {
      for (t = t.child; t !== null;) (E2(t, l), (t = t.sibling));
    }
    function E2(t, l) {
      switch (t.tag) {
        case 5:
        case 26:
          try {
            var e = t.stateNode;
            if (l) {
              var a = e.style;
              typeof a.setProperty == "function"
                ? a.setProperty("display", "none", "important")
                : (a.display = "none");
            } else {
              var n = t.stateNode,
                u = t.memoizedProps.style,
                i = u != null && u.hasOwnProperty("display") ? u.display : null;
              n.style.display =
                i == null || typeof i == "boolean" ? "" : ("" + i).trim();
            }
          } catch (f) {
            Mt(t, t.return, f);
          }
          ur(t, l);
          break;
        case 6:
          try {
            ((t.stateNode.nodeValue = l ? "" : t.memoizedProps), (mt = !0));
          } catch (f) {
            Mt(t, t.return, f);
          }
          break;
        case 18:
          try {
            var o = t.stateNode;
            l ? oh(o, !0) : oh(t.stateNode, !1);
          } catch (f) {
            Mt(t, t.return, f);
          }
          break;
        case 22:
        case 23:
          t.memoizedState === null && nr(t, l);
          break;
        default:
          nr(t, l);
      }
    }
    function ur(t, l) {
      if (t.subtreeFlags & 67108864)
        for (t = t.child; t !== null;) {
          t: {
            var e = t,
              a = l;
            switch (e.tag) {
              case 4:
                E2(e, a);
                break t;
              case 22:
                e.memoizedState === null && ur(e, a);
                break t;
              default:
                ur(e, a);
            }
          }
          t = t.sibling;
        }
    }
    function z2(t) {
      var l = t.alternate;
      (l !== null && ((t.alternate = null), z2(l)),
        (t.child = null),
        (t.deletions = null),
        (t.sibling = null),
        t.tag === 5 && ((l = t.stateNode), l !== null && Uo(l)),
        (t.stateNode = null),
        (t.return = null),
        (t.dependencies = null),
        (t.memoizedProps = null),
        (t.memoizedState = null),
        (t.pendingProps = null),
        (t.stateNode = null),
        (t.updateQueue = null));
    }
    var Dt = null,
      Cl = !1;
    function fe(t, l, e) {
      for (e = e.child; e !== null;) (O2(t, l, e), (e = e.sibling));
    }
    function O2(t, l, e) {
      if (Vl && typeof Vl.onCommitFiberUnmount == "function")
        try {
          Vl.onCommitFiberUnmount(Bi, e);
        } catch {}
      switch (e.tag) {
        case 26:
          (gt || il(e, l),
            fe(t, l, e),
            e.memoizedState
              ? e.memoizedState.count--
              : e.stateNode &&
                !gt &&
                ((e = e.stateNode), e.parentNode.removeChild(e)));
          break;
        case 27:
          (gt || il(e, l), mi(e));
          var a = Dt,
            n = Cl;
          (ja(e.type) && ((Dt = e.stateNode), (Cl = !1)),
            fe(t, l, e),
            hy(e.stateNode, e.type, e.memoizedProps),
            (Dt = a),
            (Cl = n));
          break;
        case 5:
          (gt || il(e, l), mi(e));
        case 6:
          if (
            (e.tag === 6 && mi(e),
            (a = Dt),
            (n = Cl),
            (Dt = null),
            fe(t, l, e),
            (Dt = a),
            (Cl = n),
            Dt !== null)
          )
            if (Cl)
              try {
                ((Dt.nodeType === 9
                  ? Dt.body
                  : Dt.nodeName === "HTML"
                    ? Dt.ownerDocument.body
                    : Dt
                ).removeChild(e.stateNode),
                  (mt = !0));
              } catch (u) {
                Mt(e, l, u);
              }
            else
              try {
                (Dt.removeChild(e.stateNode), (mt = !0));
              } catch (u) {
                Mt(e, l, u);
              }
          break;
        case 18:
          Dt !== null &&
            (Cl
              ? ((t = Dt),
                ch(
                  t.nodeType === 9
                    ? t.body
                    : t.nodeName === "HTML"
                      ? t.ownerDocument.body
                      : t,
                  e.stateNode,
                ),
                zu(t))
              : ch(Dt, e.stateNode));
          break;
        case 4:
          ((a = Dt),
            (n = Cl),
            (Dt = e.stateNode.containerInfo),
            (Cl = !0),
            fe(t, l, e),
            (Dt = a),
            (Cl = n));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (qa(2, e, l), gt || qa(4, e, l), fe(t, l, e));
          break;
        case 1:
          (gt ||
            (il(e, l),
            (a = e.stateNode),
            typeof a.componentWillUnmount == "function" && v2(e, l, a)),
            fe(t, l, e));
          break;
        case 21:
          fe(t, l, e);
          break;
        case 22:
          ((gt = (a = gt) || e.memoizedState !== null), fe(t, l, e), (gt = a));
          break;
        case 30:
          (il(e, l), fe(t, l, e));
          break;
        case 7:
          (gt || il(e, l), fe(t, l, e));
          break;
        default:
          fe(t, l, e);
      }
    }
    function C2(t, l) {
      if (
        l.memoizedState === null &&
        ((t = l.alternate), t !== null && ((t = t.memoizedState), t !== null))
      ) {
        t = t.dehydrated;
        try {
          zu(t);
        } catch (e) {
          Mt(l, l.return, e);
        }
      }
    }
    function A2(t, l) {
      if (
        l.memoizedState === null &&
        ((t = l.alternate),
        t !== null &&
          ((t = t.memoizedState),
          t !== null && ((t = t.dehydrated), t !== null)))
      )
        try {
          zu(t);
        } catch (e) {
          Mt(l, l.return, e);
        }
    }
    function D5(t) {
      switch (t.tag) {
        case 31:
        case 13:
        case 19:
          var l = t.stateNode;
          return (l === null && (l = t.stateNode = new Kd()), l);
        case 22:
          return (
            (t = t.stateNode),
            (l = t._retryCache),
            l === null && (l = t._retryCache = new Kd()),
            l
          );
        default:
          throw Error(O(435, t.tag));
      }
    }
    function Dc(t, l) {
      var e = D5(t);
      l.forEach(function (a) {
        if (!e.has(a)) {
          e.add(a);
          var n = L5.bind(null, t, a);
          a.then(n, n);
        }
      });
    }
    function Sl(t, l, e) {
      var a = l.deletions;
      if (a !== null)
        for (var n = 0; n < a.length; n++) {
          var u = a[n],
            i = t,
            o = l,
            f = o;
          t: for (; f !== null;) {
            switch (f.tag) {
              case 27:
                if (ja(f.type)) {
                  ((Dt = f.stateNode), (Cl = !1));
                  break t;
                }
                break;
              case 5:
                ((Dt = f.stateNode), (Cl = !1));
                break t;
              case 3:
              case 4:
                ((Dt = f.stateNode.containerInfo), (Cl = !0));
                break t;
            }
            f = f.return;
          }
          if (Dt === null) throw Error(O(160));
          (O2(i, o, u),
            (Dt = null),
            (Cl = !1),
            (i = u.alternate),
            i !== null && (i.return = null),
            (u.return = null));
        }
      if (l.subtreeFlags & 13886)
        for (l = l.child; l !== null;) (N2(l, t, e), (l = l.sibling));
    }
    var se = null;
    function N2(t, l, e) {
      var a = t.alternate,
        n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            n & 4 &&
            ((a = t.updateQueue),
            (a = a !== null ? a.events : null),
            a !== null)
          )
            for (var u = 0; u < a.length; u++) {
              var i = a[u];
              i.ref.impl = i.nextImpl;
            }
          (Sl(l, t, e),
            Ml(t),
            n & 4 && (qa(3, t, t.return), Qi(3, t), qa(5, t, t.return)));
          break;
        case 1:
          (Sl(l, t, e),
            Ml(t),
            n & 512 && (gt || a === null || il(a, a.return)),
            n & 64 &&
              tl &&
              ((t = t.updateQueue),
              t !== null &&
                ((l = t.callbacks),
                l !== null &&
                  ((e = t.shared.hiddenCallbacks),
                  (t.shared.hiddenCallbacks = e === null ? l : e.concat(l))))));
          break;
        case 26:
          if (
            ((u = se),
            Sl(l, t, e),
            Ml(t),
            n & 512 && (gt || a === null || il(a, a.return)),
            n & 4)
          )
            if (
              ((n = a !== null ? a.memoizedState : null),
              (e = t.memoizedState),
              a === null)
            )
              if (e === null)
                if (t.stateNode === null)
                  if (tl)
                    t.stateNode = ey(
                      t.type,
                      t.memoizedProps,
                      l.containerInfo,
                      t,
                    );
                  else {
                    t: {
                      ((l = t.type),
                        (e = t.memoizedProps),
                        (n = u.ownerDocument || u));
                      l: switch (l) {
                        case "title":
                          ((a = n.getElementsByTagName("title")[0]),
                            (!a ||
                              a[wi] ||
                              a[cl] ||
                              a.namespaceURI === "http://www.w3.org/2000/svg" ||
                              a.hasAttribute("itemprop")) &&
                              ((a = n.createElement(l)),
                              n.head.insertBefore(
                                a,
                                n.querySelector("head > title"),
                              )),
                            sl(a, l, e),
                            (a[cl] = t),
                            el(a),
                            (l = a));
                          break t;
                        case "link":
                          if (
                            (u = vh("link", "href", n).get(l + (e.href || "")))
                          ) {
                            for (i = 0; i < u.length; i++)
                              if (
                                ((a = u[i]),
                                a.getAttribute("href") ===
                                  (e.href == null || e.href === ""
                                    ? null
                                    : e.href) &&
                                  a.getAttribute("rel") ===
                                    (e.rel == null ? null : e.rel) &&
                                  a.getAttribute("title") ===
                                    (e.title == null ? null : e.title) &&
                                  a.getAttribute("crossorigin") ===
                                    (e.crossOrigin == null
                                      ? null
                                      : e.crossOrigin))
                              ) {
                                u.splice(i, 1);
                                break l;
                              }
                          }
                          ((a = n.createElement(l)),
                            sl(a, l, e),
                            n.head.appendChild(a));
                          break;
                        case "meta":
                          if (
                            (u = vh("meta", "content", n).get(
                              l + (e.content || ""),
                            ))
                          ) {
                            for (i = 0; i < u.length; i++)
                              if (
                                ((a = u[i]),
                                a.getAttribute("content") ===
                                  (e.content == null ? null : "" + e.content) &&
                                  a.getAttribute("name") ===
                                    (e.name == null ? null : e.name) &&
                                  a.getAttribute("property") ===
                                    (e.property == null ? null : e.property) &&
                                  a.getAttribute("http-equiv") ===
                                    (e.httpEquiv == null
                                      ? null
                                      : e.httpEquiv) &&
                                  a.getAttribute("charset") ===
                                    (e.charSet == null ? null : e.charSet))
                              ) {
                                u.splice(i, 1);
                                break l;
                              }
                          }
                          ((a = n.createElement(l)),
                            sl(a, l, e),
                            n.head.appendChild(a));
                          break;
                        default:
                          throw Error(O(468, l));
                      }
                      ((a[cl] = t), el(a), (l = a));
                    }
                    t.stateNode = l;
                  }
                else tl || xr(u, t.type, t.stateNode);
              else t.stateNode = yh(u, e, t.memoizedProps);
            else
              n !== e
                ? (n === null
                    ? ((l = a.stateNode),
                      l === null || gt || l.parentNode.removeChild(l))
                    : n.count--,
                  e === null
                    ? tl || xr(u, t.type, t.stateNode)
                    : yh(u, e, t.memoizedProps))
                : e === null &&
                  t.stateNode !== null &&
                  ef(t, t.memoizedProps, a.memoizedProps);
          break;
        case 27:
          (Sl(l, t, e),
            Ml(t),
            n & 512 && (gt || a === null || il(a, a.return)),
            a !== null && n & 4 && ef(t, t.memoizedProps, a.memoizedProps));
          break;
        case 5:
          if (
            ((u = Ee),
            (Ee = !1),
            Sl(l, t, e),
            (Ee = u),
            Ml(t),
            n & 512 && (gt || a === null || il(a, a.return)),
            t.flags & 32)
          ) {
            l = t.stateNode;
            try {
              (yu(l, ""), (mt = !0));
            } catch (S) {
              Mt(t, t.return, S);
            }
          }
          (n & 4 &&
            t.stateNode != null &&
            ((l = t.memoizedProps), ef(t, l, a !== null ? a.memoizedProps : l)),
            n & 1024 && (nf = !0));
          break;
        case 6:
          if ((Sl(l, t, e), Ml(t), n & 4)) {
            if (t.stateNode === null) throw Error(O(162));
            ((l = t.memoizedProps), (e = t.stateNode));
            try {
              ((e.nodeValue = l), (mt = !0));
            } catch (S) {
              Mt(t, t.return, S);
            }
          }
          break;
        case 3:
          if (
            ((mt = !1),
            (Pc = null),
            (u = se),
            (se = _i(l.containerInfo)),
            Sl(l, t, e),
            (se = u),
            Ml(t),
            n & 4 && a !== null && a.memoizedState.isDehydrated)
          )
            try {
              zu(l.containerInfo);
            } catch (S) {
              Mt(t, t.return, S);
            }
          (nf && ((nf = !1), _2(t)), (mt = !1));
          break;
        case 4:
          ((n = Ee),
            (Ee = tl),
            (a = I1()),
            (u = se),
            (se = _i(t.stateNode.containerInfo)),
            Sl(l, t, e),
            Ml(t),
            (se = u),
            mt && ni && (Eo = !0),
            (mt = a),
            (Ee = n));
          break;
        case 12:
          (Sl(l, t, e), Ml(t));
          break;
        case 31:
          (Sl(l, t, e),
            Ml(t),
            n & 4 &&
              ((l = t.updateQueue),
              l !== null && ((t.updateQueue = null), Dc(t, l))));
          break;
        case 13:
          (Sl(l, t, e),
            Ml(t),
            t.child.flags & 8192 &&
              (t.memoizedState !== null) !=
                (a !== null && a.memoizedState !== null) &&
              (Jo = Ql()),
            n & 4 &&
              ((l = t.updateQueue),
              l !== null && ((t.updateQueue = null), Dc(t, l))));
          break;
        case 22:
          ((u = t.memoizedState !== null),
            (i = a !== null && a.memoizedState !== null));
          var o = tl,
            f = gt,
            d = Ee;
          ((tl = o || u),
            (Ee = d || u),
            (gt = f || i),
            Sl(l, t, e),
            (gt = f),
            (Ee = d),
            (tl = o),
            Ml(t),
            n & 8192 &&
              ((l = t.stateNode),
              (l._visibility = u ? l._visibility & -2 : l._visibility | 1),
              !u ||
                a === null ||
                i ||
                tl ||
                gt ||
                ((l = i || gt),
                (e = tl),
                (a = gt),
                (tl = u || tl),
                (gt = l),
                ma(t, 2),
                (tl = e),
                (gt = a)),
              (!u && Ee) || nr(t, u)),
            n & 4 &&
              ((l = t.updateQueue),
              l !== null &&
                ((e = l.retryQueue),
                e !== null && ((l.retryQueue = null), Dc(t, e)))));
          break;
        case 19:
          (Sl(l, t, e),
            Ml(t),
            n & 4 &&
              ((l = t.updateQueue),
              l !== null && ((t.updateQueue = null), Dc(t, l))));
          break;
        case 30:
          (n & 512 && (gt || a === null || il(a, a.return)),
            (n = I1()),
            (u = ni),
            (i = (e & 335544064) === e),
            (o = t.memoizedProps),
            (ni = i && ta(o.default, o.update) !== "none"),
            Sl(l, t, e),
            Ml(t),
            i && a !== null && mt && (t.flags |= 4),
            (ni = u),
            (mt = n));
          break;
        case 21:
          break;
        case 7:
          (n & 512 && (gt || a === null || il(a, a.return)),
            a && a.stateNode !== null && (a.stateNode._fragmentFiber = t));
        default:
          (Sl(l, t, e), Ml(t));
      }
    }
    function Ml(t) {
      var l = t.flags;
      if (l & 2) {
        try {
          for (var e, a = t.return; a !== null;) {
            if (g2(a)) {
              e = a;
              break;
            }
            a = a.return;
          }
          a = null;
          for (var n = t.return; n !== null;) {
            if (os(n)) {
              var u = n.stateNode;
              a === null ? (a = [u]) : a.push(u);
            }
            if (cs(n)) break;
            n = n.return;
          }
          var i = a;
          if (e == null) throw Error(O(160));
          switch (e.tag) {
            case 27:
              var o = e.stateNode,
                f = af(t);
              xo(t, f, o, i);
              break;
            case 5:
              var d = e.stateNode;
              e.flags & 32 && (yu(d, ""), (e.flags &= -33));
              var S = af(t);
              xo(t, S, d, i);
              break;
            case 3:
            case 4:
              var M = e.stateNode.containerInfo,
                h = af(t);
              If(t, h, M, i);
              break;
            default:
              throw Error(O(161));
          }
        } catch (v) {
          Mt(t, t.return, v);
        }
        t.flags &= -3;
      }
      l & 4096 && (t.flags &= -4097);
    }
    function _2(t) {
      if (t.subtreeFlags & 1024)
        for (t = t.child; t !== null;) {
          var l = t;
          (_2(l),
            l.tag === 5 &&
              l.flags & 1024 &&
              ((l = l.stateNode), (Eu = !0), l.reset(), (Eu = !1)),
            (t = t.sibling));
        }
    }
    function Xn(t, l) {
      if (l.subtreeFlags & 9270)
        for (l = l.child; l !== null;) (R2(l, t), (l = l.sibling));
      else x2(l, !1);
    }
    function R2(t, l) {
      var e = t.alternate;
      if (e === null) Pf(t, !1);
      else
        switch (t.tag) {
          case 3:
            if (((ar = ze = !1), Zd(), Xn(l, t), !ze && !Eo)) {
              if (((t = Ae), t !== null))
                for (var a = 0; a < t.length; a += 3) {
                  e = t[a];
                  var n = t[a + 1];
                  (ny(e, t[a + 2]),
                    (e = e.ownerDocument.documentElement),
                    e !== null &&
                      e.animate(
                        { opacity: [0, 0], pointerEvents: ["none", "none"] },
                        {
                          duration: 0,
                          fill: "forwards",
                          pseudoElement: "::view-transition-group(" + n + ")",
                        },
                      ));
                }
              ((t = l.containerInfo),
                (t =
                  t.nodeType === 9
                    ? t.documentElement
                    : t.ownerDocument.documentElement),
                t !== null &&
                  t.style.viewTransitionName === "" &&
                  ((t.style.viewTransitionName = "none"),
                  t.animate(
                    { opacity: [0, 0], pointerEvents: ["none", "none"] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition-group(root)",
                    },
                  ),
                  t.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition",
                    },
                  )),
                (ar = !0));
            }
            Ae = null;
            break;
          case 5:
            Xn(l, t);
            break;
          case 4:
            ((a = ze), (ze = !1), Xn(l, t), ze && (Eo = !0), (ze = a));
            break;
          case 22:
            t.memoizedState === null &&
              (e.memoizedState !== null ? Pf(t, !1) : Xn(l, t));
            break;
          case 30:
            ((a = ze), (n = Zd()), (ze = !1), Xn(l, t), ze && (t.flags |= 4));
            var u = t.memoizedProps,
              i = t.stateNode;
            ((l = Fe(u, i)), (i = Fe(e.memoizedProps, i)));
            var o = ta(u.default, u.update);
            (o === "none"
              ? (l = !1)
              : ((u = e.memoizedState),
                (e.memoizedState = null),
                (e = t.child),
                (Nl = 0),
                (l = fs(t, e, l, i, o, u, !0)),
                Nl !== (u === null ? 0 : u.length) && (t.flags |= 32)),
              (t.flags & 4) !== 0 && l
                ? (bu(t, t.memoizedProps.onUpdate), (Ae = n))
                : n !== null && (n.push.apply(n, Ae), (Ae = n)),
              (ze = (t.flags & 32) !== 0 ? !0 : a));
            break;
          default:
            Xn(l, t);
        }
    }
    function Oe(t, l) {
      if (l.subtreeFlags & 8772)
        for (l = l.child; l !== null;) (T2(t, l.alternate, l), (l = l.sibling));
    }
    function ma(t, l) {
      for (t = t.child; t !== null;) {
        var e = t,
          a = l;
        switch (e.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (qa(4, e, e.return), ma(e, a));
            break;
          case 1:
            il(e, e.return);
            var n = e.stateNode;
            (typeof n.componentWillUnmount == "function" && v2(e, e.return, n),
              ma(e, a));
            break;
          case 27:
            (a & 2) !== 0 && hy(e.stateNode, e.type, e.memoizedProps);
          case 5:
            (il(e, e.return), (e.tag !== 5 && e.tag !== 27) || mi(e), ma(e, a));
            break;
          case 6:
            mi(e);
            break;
          case 26:
            (il(e, e.return),
              (n = e.stateNode),
              e.memoizedState !== null ||
                n === null ||
                gt ||
                n.parentNode.removeChild(n),
              ma(e, a));
            break;
          case 22:
            e.memoizedState === null && ma(e, a);
            break;
          case 30:
            (il(e, e.return), ma(e, a));
            break;
          case 7:
            il(e, e.return);
          default:
            ma(e, a);
        }
        t = t.sibling;
      }
    }
    function re(t, l, e) {
      for (
        e = (l.subtreeFlags & 8772) !== 0 ? e : e & -2, l = l.child;
        l !== null;
      ) {
        var a = l.alternate,
          n = t,
          u = l,
          i = u.flags,
          o = (e & 1) !== 0;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            (re(n, u, e), Qi(4, u));
            break;
          case 1:
            if (
              (re(n, u, e),
              (a = u),
              (n = a.stateNode),
              typeof n.componentDidMount == "function")
            )
              try {
                n.componentDidMount();
              } catch (S) {
                Mt(a, a.return, S);
              }
            if (((a = u), (n = a.updateQueue), n !== null)) {
              var f = a.stateNode;
              try {
                var d = n.shared.hiddenCallbacks;
                if (d !== null)
                  for (
                    n.shared.hiddenCallbacks = null, n = 0;
                    n < d.length;
                    n++
                  )
                    Em(d[n], f);
              } catch (S) {
                Mt(a, a.return, S);
              }
            }
            (o && i & 64 && y2(u), Ce(u, u.return));
            break;
          case 27:
            (e & 2) !== 0 && b2(u);
          case 5:
            ((u.tag !== 5 && u.tag !== 27) || Vd(u),
              re(n, u, e),
              o && a === null && i & 4 && Wf(u),
              Ce(u, u.return));
            break;
          case 6:
            Vd(u);
            break;
          case 26:
            ((f = u.stateNode),
              u.memoizedState !== null ||
                f === null ||
                tl ||
                xr(_i(f.ownerDocument), u.type, f),
              re(n, u, e),
              o && a === null && i & 4 && Wf(u),
              Ce(u, u.return));
            break;
          case 12:
            re(n, u, e);
            break;
          case 31:
            (re(n, u, e), o && i & 4 && C2(n, u));
            break;
          case 13:
            (re(n, u, e), o && i & 4 && A2(n, u));
            break;
          case 22:
            (u.memoizedState === null && re(n, u, e), Ce(u, u.return));
            break;
          case 30:
            (re(n, u, e), Ce(u, u.return));
            break;
          case 7:
            Ce(u, u.return);
          default:
            re(n, u, e);
        }
        l = l.sibling;
      }
    }
    function rs(t, l) {
      var e = null;
      (t !== null &&
        t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
        (t = null),
        l.memoizedState !== null &&
          l.memoizedState.cachePool !== null &&
          (t = l.memoizedState.cachePool.pool),
        t !== e && (t != null && t.refCount++, e != null && ji(e)));
    }
    function ss(t, l) {
      ((t = null),
        l.alternate !== null && (t = l.alternate.memoizedState.cache),
        (l = l.memoizedState.cache),
        l !== t && (l.refCount++, t != null && ji(t)));
    }
    function $l(t, l, e, a) {
      var n = (e & 335544064) === e;
      if (l.subtreeFlags & (n ? 10262 : 10256))
        for (l = l.child; l !== null;) (D2(t, l, e, a), (l = l.sibling));
      else n && M2(l);
    }
    function D2(t, l, e, a) {
      var n = (e & 335544064) === e;
      n &&
        l.alternate === null &&
        l.return !== null &&
        l.return.alternate !== null &&
        kc(l);
      var u = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          ($l(t, l, e, a), u & 2048 && Qi(9, l));
          break;
        case 1:
          $l(t, l, e, a);
          break;
        case 3:
          ($l(t, l, e, a),
            n &&
              ar &&
              ((t = t.containerInfo),
              (t =
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t),
              t.style.viewTransitionName === "root" &&
                (t.style.viewTransitionName = ""),
              (t = t.ownerDocument.documentElement),
              t !== null &&
                t.style.viewTransitionName === "none" &&
                (t.style.viewTransitionName = "")),
            u & 2048 &&
              ((u = null),
              l.alternate !== null && (u = l.alternate.memoizedState.cache),
              (l = l.memoizedState.cache),
              l !== u && (l.refCount++, u != null && ji(u))));
          break;
        case 12:
          if (u & 2048) {
            ($l(t, l, e, a), (u = l.stateNode));
            try {
              var i = l.memoizedProps,
                o = i.id,
                f = i.onPostCommit;
              typeof f == "function" &&
                f(
                  o,
                  l.alternate === null ? "mount" : "update",
                  u.passiveEffectDuration,
                  -0,
                );
            } catch (d) {
              Mt(l, l.return, d);
            }
          } else $l(t, l, e, a);
          break;
        case 31:
          $l(t, l, e, a);
          break;
        case 13:
          $l(t, l, e, a);
          break;
        case 23:
          break;
        case 22:
          ((i = l.stateNode),
            (o = l.alternate),
            l.memoizedState !== null
              ? (n && o !== null && o.memoizedState === null && kc(o),
                i._visibility & 2 ? $l(t, l, e, a) : yi(t, l))
              : (n && o !== null && o.memoizedState !== null && kc(l),
                i._visibility & 2
                  ? $l(t, l, e, a)
                  : ((i._visibility |= 2),
                    Vn(t, l, e, a, (l.subtreeFlags & 10256) !== 0 || !1))),
            u & 2048 && rs(o, l));
          break;
        case 24:
          ($l(t, l, e, a), u & 2048 && ss(l.alternate, l));
          break;
        case 30:
          (n &&
            ((u = l.alternate),
            u !== null && (Be(u.child, !0), Be(l.child, !0))),
            $l(t, l, e, a));
          break;
        default:
          $l(t, l, e, a);
      }
    }
    function Vn(t, l, e, a, n) {
      for (
        n = n && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child;
        l !== null;
      ) {
        var u = t,
          i = l,
          o = e,
          f = a,
          d = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            (Vn(u, i, o, f, n), Qi(8, i));
            break;
          case 23:
            break;
          case 22:
            var S = i.stateNode;
            (i.memoizedState !== null
              ? S._visibility & 2
                ? Vn(u, i, o, f, n)
                : yi(u, i)
              : ((S._visibility |= 2), Vn(u, i, o, f, n)),
              n && d & 2048 && rs(i.alternate, i));
            break;
          case 24:
            (Vn(u, i, o, f, n), n && d & 2048 && ss(i.alternate, i));
            break;
          default:
            Vn(u, i, o, f, n);
        }
        l = l.sibling;
      }
    }
    function yi(t, l) {
      if (l.subtreeFlags & 10256)
        for (l = l.child; l !== null;) {
          var e = t,
            a = l,
            n = a.flags;
          switch (a.tag) {
            case 22:
              (yi(e, a), n & 2048 && rs(a.alternate, a));
              break;
            case 24:
              (yi(e, a), n & 2048 && ss(a.alternate, a));
              break;
            default:
              yi(e, a);
          }
          l = l.sibling;
        }
    }
    var Wa = 8192;
    function Fa(t, l, e) {
      if (t.subtreeFlags & Wa)
        for (t = t.child; t !== null;) (H2(t, l, e), (t = t.sibling));
    }
    function H2(t, l, e) {
      switch (t.tag) {
        case 26:
          (Fa(t, l, e),
            t.flags & Wa &&
              (t.memoizedState !== null
                ? Yb(e, se, t.memoizedState, t.memoizedProps)
                : ((t = t.stateNode), (l & 335544128) === l && bh(e, t))));
          break;
        case 5:
          (Fa(t, l, e),
            t.flags & Wa &&
              ((t = t.stateNode), (l & 335544128) === l && bh(e, t)));
          break;
        case 3:
        case 4:
          var a = se;
          ((se = _i(t.stateNode.containerInfo)), Fa(t, l, e), (se = a));
          break;
        case 22:
          t.memoizedState === null &&
            ((a = t.alternate),
            a !== null && a.memoizedState !== null
              ? ((a = Wa), (Wa = 16777216), Fa(t, l, e), (Wa = a))
              : Fa(t, l, e));
          break;
        case 30:
          if (
            (t.flags & Wa) !== 0 &&
            ((a = t.memoizedProps.name), a != null && a !== "auto")
          ) {
            var n = t.stateNode;
            ((n.paired = null), jl === null && (jl = new Map()), jl.set(a, n));
          }
          Fa(t, l, e);
          break;
        default:
          Fa(t, l, e);
      }
    }
    function U2(t) {
      var l = t.alternate;
      if (l !== null && ((t = l.child), t !== null)) {
        l.child = null;
        do ((l = t.sibling), (t.sibling = null), (t = l));
        while (t !== null);
      }
    }
    function Wu(t) {
      var l = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (l !== null)
          for (var e = 0; e < l.length; e++) {
            var a = l[e];
            ((ll = a), Y2(a, t));
          }
        U2(t);
      }
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) (B2(t), (t = t.sibling));
    }
    function B2(t) {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Wu(t), t.flags & 2048 && qa(9, t, t.return));
          break;
        case 3:
          Wu(t);
          break;
        case 12:
          Wu(t);
          break;
        case 22:
          var l = t.stateNode;
          t.memoizedState !== null &&
          l._visibility & 2 &&
          (t.return === null || t.return.tag !== 13)
            ? ((l._visibility &= -3), $c(t))
            : Wu(t);
          break;
        default:
          Wu(t);
      }
    }
    function $c(t) {
      var l = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (l !== null)
          for (var e = 0; e < l.length; e++) {
            var a = l[e];
            ((ll = a), Y2(a, t));
          }
        U2(t);
      }
      for (t = t.child; t !== null;) {
        switch (((l = t), l.tag)) {
          case 0:
          case 11:
          case 15:
            (qa(8, l, l.return), $c(l));
            break;
          case 22:
            ((e = l.stateNode),
              e._visibility & 2 && ((e._visibility &= -3), $c(l)));
            break;
          default:
            $c(l);
        }
        t = t.sibling;
      }
    }
    function Y2(t, l) {
      for (; ll !== null;) {
        var e = ll;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            qa(8, e, l);
            break;
          case 23:
          case 22:
            if (
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null
            ) {
              var a = e.memoizedState.cachePool.pool;
              a != null && a.refCount++;
            }
            break;
          case 24:
            ji(e.memoizedState.cache);
        }
        if (((a = e.child), a !== null)) ((a.return = e), (ll = a));
        else
          t: for (e = t; ll !== null;) {
            a = ll;
            var n = a.sibling,
              u = a.return;
            if ((z2(a), a === e)) {
              ll = null;
              break t;
            }
            if (n !== null) {
              ((n.return = u), (ll = n));
              break t;
            }
            ll = u;
          }
      }
    }
    var H5 = {
        getCacheForType: function (t) {
          var l = ol(Qt),
            e = l.data.get(t);
          return (e === void 0 && ((e = t()), l.data.set(t, e)), e);
        },
        cacheSignal: function () {
          return ol(Qt).controller.signal;
        },
      },
      U5 = typeof WeakMap == "function" ? WeakMap : Map,
      yt = 0,
      Tt = null,
      ct = null,
      ot = 0,
      pt = 0,
      ql = null,
      Ma = !1,
      _u = !1,
      ds = !1,
      Ie = 0,
      qt = 0,
      wa = 0,
      nn = 0,
      zo = 0,
      Xl = 0,
      gu = 0,
      vi = null,
      Al = null,
      ir = !1,
      Jo = 0,
      q2 = 0,
      Oo = 1 / 0,
      Co = null,
      _a = null,
      Ut = 0,
      he = null,
      hn = null,
      Ue = 0,
      cr = 0,
      or = null,
      w2 = null,
      ru = null,
      su = null,
      du = null,
      gi = 0,
      Wc = null;
    function Zl() {
      return (yt & 2) !== 0 && ot !== 0 ? ot & -ot : k.T !== null ? ms() : Qh();
    }
    function G2() {
      if (Xl === 0)
        if ((ot & 536870912) === 0 || ut) {
          var t = pc;
          ((pc <<= 1), (pc & 3932160) === 0 && (pc = 262144), (Xl = t));
        } else Xl = 536870912;
      return ((t = dl.current), t !== null && (t.flags |= 32), Xl);
    }
    function bu(t, l) {
      if (l != null) {
        var e = t.stateNode,
          a = e.ref;
        (a === null && (a = e.ref = iy(Fe(t.memoizedProps, e))),
          su === null && (su = []),
          su.push(l.bind(null, a)));
      }
    }
    function Rl(t, l, e) {
      (((t === Tt && (pt === 2 || pt === 9)) ||
        t.cancelPendingCommit !== null) &&
        (pu(t, 0), xa(t, ot, Xl, !1)),
        qi(t, e),
        ((yt & 2) === 0 || t !== Tt) &&
          (t === Tt &&
            ((yt & 2) === 0 && (nn |= e), qt === 4 && xa(t, ot, Xl, !1)),
          qe(t)));
    }
    function j2(t, l, e) {
      if ((yt & 6) !== 0) throw Error(O(327));
      var a = (!e && (l & 127) === 0 && (l & t.expiredLanes) === 0) || Yi(t, l),
        n = a ? q5(t, l) : uf(t, l, !0),
        u = a;
      do {
        if (n === 0) {
          _u && !a && xa(t, l, 0, !1);
          break;
        } else {
          if (((e = t.current.alternate), u && !B5(e))) {
            ((n = uf(t, l, !1)), (u = !1));
            continue;
          }
          if (n === 2) {
            if (((u = l), t.errorRecoveryDisabledLanes & u)) var i = 0;
            else
              ((i = t.pendingLanes & -536870913),
                (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
            if (i !== 0) {
              l = i;
              t: {
                var o = t;
                n = vi;
                var f = o.current.memoizedState.isDehydrated;
                if (
                  (f && (pu(o, i).flags |= 256),
                  (i = uf(o, i, !1)),
                  i !== 2 && i !== 6)
                ) {
                  if (ds && !f) {
                    ((o.errorRecoveryDisabledLanes |= u), (nn |= u), (n = 4));
                    break t;
                  }
                  ((u = Al),
                    (Al = n),
                    u !== null &&
                      (Al === null ? (Al = u) : Al.push.apply(Al, u)));
                }
                n = i;
              }
              if (((u = !1), n !== 2)) continue;
            }
          }
          if (n === 1) {
            (pu(t, 0), xa(t, l, 0, !0));
            break;
          }
          t: {
            switch (((a = t), (u = n), u)) {
              case 0:
              case 1:
                throw Error(O(345));
              case 4:
                if ((l & 4194048) !== l && (l & 62914560) !== l) break;
              case 6:
                xa(a, l, Xl, !Ma);
                break t;
              case 2:
                Al = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(O(329));
            }
            if ((l & 62914560) === l && ((n = Jo + 300 - Ql()), 10 < n)) {
              if ((xa(a, l, Xl, !Ma), Ho(a, 0, !0) !== 0)) break t;
              ((Ue = l),
                (a.timeoutHandle = vs(
                  Jd.bind(
                    null,
                    a,
                    e,
                    Al,
                    Co,
                    ir,
                    l,
                    Xl,
                    nn,
                    gu,
                    Ma,
                    u,
                    "Throttled",
                    -0,
                    0,
                  ),
                  n,
                )));
              break t;
            }
            Jd(a, e, Al, Co, ir, l, Xl, nn, gu, Ma, u, null, -0, 0);
          }
        }
        break;
      } while (!0);
      qe(t);
    }
    function Jd(t, l, e, a, n, u, i, o, f, d, S, M, h, v) {
      t.timeoutHandle = -1;
      var U = l.subtreeFlags,
        j = (u & 335544064) === u;
      if (
        ((M = null),
        (j || U & 8192 || (U & 16785408) === 16785408) &&
          ((M = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: !0,
            waitingForViewTransition: !1,
            unsuspend: _e,
          }),
          (jl = null),
          H2(l, u, M),
          j &&
            ((U = M),
            (j = t.containerInfo),
            (j = (j.nodeType === 9 ? j : j.ownerDocument)
              .__reactViewTransition),
            j != null &&
              (U.count++,
              (U.waitingForViewTransition = !0),
              (U = Ri.bind(U)),
              j.finished.then(U, U))),
          (U =
            (u & 62914560) === u
              ? Jo - Ql()
              : (u & 4194048) === u
                ? q2 - Ql()
                : 0),
          (U = qb(M, U)),
          U !== null))
      ) {
        ((Ue = u),
          (t.cancelPendingCommit = U(
            kd.bind(null, t, l, u, e, a, n, i, o, f, d, S, M, null, h, v),
          )),
          xa(t, u, i, !d));
        return;
      }
      kd(t, l, u, e, a, n, i, o, f, d, S, M);
    }
    function B5(t) {
      for (var l = t; ;) {
        var e = l.tag;
        if (
          (e === 0 || e === 11 || e === 15) &&
          l.flags & 16384 &&
          ((e = l.updateQueue), e !== null && ((e = e.stores), e !== null))
        )
          for (var a = 0; a < e.length; a++) {
            var n = e[a],
              u = n.getSnapshot;
            n = n.value;
            try {
              if (!Kl(u(), n)) return !1;
            } catch {
              return !1;
            }
          }
        if (((e = l.child), l.subtreeFlags & 16384 && e !== null))
          ((e.return = l), (l = e));
        else {
          if (l === t) break;
          for (; l.sibling === null;) {
            if (l.return === null || l.return === t) return !0;
            l = l.return;
          }
          ((l.sibling.return = l.return), (l = l.sibling));
        }
      }
      return !0;
    }
    function xa(t, l, e, a) {
      ((l = qh(t, l)),
        (l &= ~zo),
        (l &= ~nn),
        (t.suspendedLanes |= l),
        (t.pingedLanes &= ~l),
        a && (t.warmLanes |= l),
        (a = t.expirationTimes));
      for (var n = l; 0 < n;) {
        var u = 31 - Ll(n),
          i = 1 << u;
        ((a[u] = -1), (n &= ~i));
      }
      e !== 0 && Gh(t, e, l);
    }
    function Fo() {
      return (yt & 6) === 0 ? (Vi(0, !1), !1) : !0;
    }
    function hs() {
      if (ct !== null) {
        if (pt === 0) var t = ct.return;
        else
          ((t = ct), (Le = bn = null), $r(t), (cu = null), (Ei = 0), (t = ct));
        for (; t !== null;) (m2(t.alternate, t), (t = t.return));
        ct = null;
      }
    }
    function pu(t, l) {
      var e = t.timeoutHandle;
      return (
        e !== -1 && ((t.timeoutHandle = -1), ab(e)),
        (e = t.cancelPendingCommit),
        e !== null && ((t.cancelPendingCommit = null), e()),
        (Ue = 0),
        hs(),
        (Tt = t),
        (ct = e = Ze(t.current, null)),
        (ot = l),
        (pt = 0),
        (ql = null),
        (Ma = !1),
        (_u = Yi(t, l)),
        (ds = !1),
        (gu = Xl = zo = nn = wa = qt = 0),
        (Al = vi = null),
        (ir = !1),
        (Ie = qh(t, l)),
        wo(),
        e
      );
    }
    function X2(t, l) {
      ((et = null),
        (k.H = po),
        l === Au || l === Xo
          ? ((l = Sd()), (pt = 3))
          : l === Qr
            ? ((l = Sd()), (pt = 4))
            : (pt =
                l === ns
                  ? 8
                  : l !== null &&
                      typeof l == "object" &&
                      typeof l.then == "function"
                    ? 6
                    : 1),
        (ql = l),
        ct === null && ((qt = 1), So(t, le(l, t.current))));
    }
    function Q2() {
      var t = dl.current;
      return t === null
        ? !0
        : (ot & 4194048) === ot
          ? gl === null
          : (ot & 62914560) === ot || (ot & 536870912) !== 0
            ? t === gl
            : !1;
    }
    function V2() {
      var t = k.H;
      return ((k.H = po), t === null ? po : t);
    }
    function L2() {
      var t = k.A;
      return ((k.A = H5), t);
    }
    function Ao() {
      ((qt = 4),
        Ma || ((ot & 4194048) !== ot && dl.current !== null) || (_u = !0),
        ((wa & 134217727) === 0 && (nn & 134217727) === 0) ||
          Tt === null ||
          xa(Tt, ot, Xl, !1));
    }
    function uf(t, l, e) {
      var a = yt;
      yt |= 2;
      var n = V2(),
        u = L2();
      ((Tt !== t || ot !== l) && ((Co = null), pu(t, l)), (l = !1));
      var i = qt;
      t: do
        try {
          if (pt !== 0 && ct !== null) {
            var o = ct,
              f = ql;
            switch (pt) {
              case 8:
                (hs(), (i = 6));
                break t;
              case 3:
              case 2:
              case 9:
              case 6:
                dl.current === null && (l = !0);
                var d = pt;
                if (((pt = 0), (ql = null), eu(t, o, f, d), e && _u)) {
                  i = 0;
                  break t;
                }
                break;
              default:
                ((d = pt), (pt = 0), (ql = null), eu(t, o, f, d));
            }
          }
          (Y5(), (i = qt));
          break;
        } catch (S) {
          X2(t, S);
        }
      while (!0);
      return (
        l && t.shellSuspendCounter++,
        (Le = bn = null),
        (yt = a),
        (k.H = n),
        (k.A = u),
        ct === null && ((Tt = null), (ot = 0), wo()),
        i
      );
    }
    function Y5() {
      for (; ct !== null;) Z2(ct);
    }
    function q5(t, l) {
      var e = yt;
      yt |= 2;
      var a = V2(),
        n = L2();
      Tt !== t || ot !== l
        ? ((Co = null), (Oo = Ql() + 500), pu(t, l))
        : (_u = Yi(t, l));
      t: do
        try {
          if (pt !== 0 && ct !== null) {
            l = ct;
            var u = ql;
            l: switch (pt) {
              case 1:
                ((pt = 0), (ql = null), eu(t, l, u, 1));
                break;
              case 2:
              case 9:
                if (pd(u)) {
                  ((pt = 0), (ql = null), Fd(l));
                  break;
                }
                ((l = function () {
                  ((pt !== 2 && pt !== 9) || Tt !== t || (pt = 7), qe(t));
                }),
                  u.then(l, l));
                break t;
              case 3:
                pt = 7;
                break t;
              case 4:
                pt = 5;
                break t;
              case 7:
                pd(u)
                  ? ((pt = 0), (ql = null), Fd(l))
                  : ((pt = 0), (ql = null), eu(t, l, u, 7));
                break;
              case 5:
                var i = null;
                switch (ct.tag) {
                  case 26:
                    i = ct.memoizedState;
                  case 5:
                  case 27:
                    var o = ct;
                    if (i ? vy(i) : o.stateNode.complete) {
                      ((pt = 0), (ql = null));
                      var f = o.sibling;
                      if (f !== null) ct = f;
                      else {
                        var d = o.return;
                        d !== null ? ((ct = d), ko(d)) : (ct = null);
                      }
                      break l;
                    }
                }
                ((pt = 0), (ql = null), eu(t, l, u, 5));
                break;
              case 6:
                ((pt = 0), (ql = null), eu(t, l, u, 6));
                break;
              case 8:
                (hs(), (qt = 6));
                break t;
              default:
                throw Error(O(462));
            }
          }
          w5();
          break;
        } catch (S) {
          X2(t, S);
        }
      while (!0);
      return (
        (Le = bn = null),
        (k.H = a),
        (k.A = n),
        (yt = e),
        ct !== null ? 0 : ((Tt = null), (ot = 0), wo(), qt)
      );
    }
    function w5() {
      for (; ct !== null && !lg();) Z2(ct);
    }
    function Z2(t) {
      var l = h2(t.alternate, t, Ie);
      ((t.memoizedProps = t.pendingProps), l === null ? ko(t) : (ct = l));
    }
    function Fd(t) {
      var l = t,
        e = l.alternate;
      switch (l.tag) {
        case 15:
        case 0:
          l = Yd(e, l, l.pendingProps, l.type, void 0, ot);
          break;
        case 11:
          l = Yd(e, l, l.pendingProps, l.type.render, l.ref, ot);
          break;
        case 5:
          $r(l);
          var a = l;
          a === al &&
            (ut
              ? (so(a),
                a.tag === 5 && a.stateNode != null && (Ct = a.stateNode))
              : (so(a), (ut = !0)));
        default:
          (m2(e, l), (l = ct = ym(l, Ie)), (l = h2(e, l, Ie)));
      }
      ((t.memoizedProps = t.pendingProps), l === null ? ko(t) : (ct = l));
    }
    function eu(t, l, e, a) {
      ((Le = bn = null), $r(l), (cu = null), (Ei = 0));
      var n = l.return;
      try {
        if (z5(t, n, l, e, ot)) {
          ((qt = 1), So(t, le(e, t.current)), (ct = null));
          return;
        }
      } catch (u) {
        if (n !== null) throw ((ct = n), u);
        ((qt = 1), So(t, le(e, t.current)), (ct = null));
        return;
      }
      l.flags & 32768
        ? (ut || a === 1
            ? (t = !0)
            : _u || (ot & 536870912) !== 0
              ? (t = !1)
              : ((Ma = t = !0),
                (a === 2 || a === 9 || a === 3 || a === 6) &&
                  ((a = dl.current),
                  a !== null && a.tag === 13 && (a.flags |= 16384))),
          K2(l, t))
        : ko(l);
    }
    function ko(t) {
      var l = t;
      do {
        if ((l.flags & 32768) !== 0) {
          K2(l, Ma);
          return;
        }
        t = l.return;
        var e = N5(l.alternate, l, Ie);
        if (e !== null) {
          ct = e;
          return;
        }
        if (((l = l.sibling), l !== null)) {
          ct = l;
          return;
        }
        ct = l = t;
      } while (l !== null);
      qt === 0 && (qt = 5);
    }
    function K2(t, l) {
      do {
        var e = _5(t.alternate, t);
        if (e !== null) {
          ((e.flags &= 32767), (ct = e));
          return;
        }
        if (
          ((e = t.return),
          e !== null &&
            ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null)),
          !l && ((t = t.sibling), t !== null))
        ) {
          ct = t;
          return;
        }
        ct = t = e;
      } while (t !== null);
      ((qt = 6), (ct = null));
    }
    function kd(t, l, e, a, n, u, i, o, f, d, S, M) {
      t.cancelPendingCommit = null;
      do $o();
      while (Ut !== 0);
      if ((yt & 6) !== 0) throw Error(O(327));
      if (l !== null) {
        if (l === t.current) throw Error(O(177));
        (t === Tt && ((ct = Tt = null), (ot = 0)),
          (hn = l),
          (he = t),
          (Ue = e),
          (or = n),
          (w2 = a),
          G5(t, l, e, i, o, f, M));
      }
    }
    function G5(t, l, e, a, n, u, i) {
      var o = l.lanes | l.childLanes;
      if (
        ((cr = o),
        (o |= Yr),
        sg(t, e, o, a, n, u),
        (su = null),
        (e & 335544064) === e
          ? ((du = h5(t)), (a = 10262))
          : ((du = null), (a = 10256)),
        (l.subtreeFlags & a) !== 0 || (l.flags & a) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            Z5(io, function () {
              return (dr(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (To = !1),
        (a = (l.flags & 13878) !== 0),
        (l.subtreeFlags & 13878) !== 0 || a)
      ) {
        ((a = k.T), (k.T = null), (n = vt.p), (vt.p = 2), (u = yt), (yt |= 4));
        try {
          R5(t, l, e);
        } finally {
          ((yt = u), (vt.p = n), (k.T = a));
        }
      }
      ((Ut = 1),
        To
          ? (ru = fb(
              i,
              t.containerInfo,
              du,
              fr,
              rr,
              X5,
              sr,
              dr,
              j5,
              null,
              null,
            ))
          : (fr(), rr(), sr()));
    }
    function j5(t) {
      if (Ut !== 0) {
        var l = he.onRecoverableError;
        l(t, { componentStack: null });
      }
    }
    function X5() {
      Ut === 3 && ((Ut = 0), R2(hn, he), (Ut = 4));
    }
    function fr() {
      if (Ut === 1) {
        Ut = 0;
        var t = he,
          l = hn,
          e = Ue,
          a = (l.flags & 13878) !== 0;
        if ((l.subtreeFlags & 13878) !== 0 || a) {
          ((a = k.T), (k.T = null));
          var n = vt.p;
          vt.p = 2;
          var u = yt;
          yt |= 4;
          try {
            ((ni = Eo = !1), N2(l, t, e), (e = vr));
            var i = cm(t.containerInfo),
              o = e.focusedElem,
              f = e.selectionRange;
            if (
              i !== o &&
              o &&
              o.ownerDocument &&
              im(o.ownerDocument.documentElement, o)
            ) {
              if (f !== null && Br(o)) {
                var d = f.start,
                  S = f.end;
                if ((S === void 0 && (S = d), "selectionStart" in o))
                  ((o.selectionStart = d),
                    (o.selectionEnd = Math.min(S, o.value.length)));
                else {
                  var M = o.ownerDocument || document,
                    h = (M && M.defaultView) || window;
                  if (h.getSelection) {
                    var v = h.getSelection(),
                      U = o.textContent.length,
                      j = Math.min(f.start, U),
                      $ = f.end === void 0 ? j : Math.min(f.end, U);
                    !v.extend && j > $ && ((i = $), ($ = j), (j = i));
                    var y = sd(o, j),
                      m = sd(o, $);
                    if (
                      y &&
                      m &&
                      (v.rangeCount !== 1 ||
                        v.anchorNode !== y.node ||
                        v.anchorOffset !== y.offset ||
                        v.focusNode !== m.node ||
                        v.focusOffset !== m.offset)
                    ) {
                      var b = M.createRange();
                      (b.setStart(y.node, y.offset),
                        v.removeAllRanges(),
                        j > $
                          ? (v.addRange(b), v.extend(m.node, m.offset))
                          : (b.setEnd(m.node, m.offset), v.addRange(b)));
                    }
                  }
                }
              }
              for (M = [], v = o; (v = v.parentNode);)
                v.nodeType === 1 &&
                  M.push({ element: v, left: v.scrollLeft, top: v.scrollTop });
              for (
                typeof o.focus == "function" && o.focus(), o = 0;
                o < M.length;
                o++
              ) {
                var T = M[o];
                ((T.element.scrollLeft = T.left),
                  (T.element.scrollTop = T.top));
              }
            }
            ((Eu = !!yr), (vr = yr = null));
          } finally {
            ((yt = u), (vt.p = n), (k.T = a));
          }
        }
        ((t.current = l), (Ut = 2));
      }
    }
    function rr() {
      if (Ut === 2) {
        Ut = 0;
        var t = he,
          l = hn,
          e = (l.flags & 8772) !== 0;
        if ((l.subtreeFlags & 8772) !== 0 || e) {
          ((e = k.T), (k.T = null));
          var a = vt.p;
          vt.p = 2;
          var n = yt;
          yt |= 4;
          try {
            T2(t, l.alternate, l);
          } finally {
            ((yt = n), (vt.p = a), (k.T = e));
          }
        }
        Ut = 3;
      }
    }
    function sr() {
      if (Ut === 4 || Ut === 3) {
        Ut = 0;
        var t = ru;
        ((ru = null), eg());
        var l = he,
          e = hn,
          a = Ue,
          n = w2,
          u = (a & 335544064) === a ? 10262 : 10256;
        if (
          ((e.subtreeFlags & u) !== 0 || (e.flags & u) !== 0
            ? (Ut = 5)
            : ((Ut = 0), (hn = he = null), J2(l, l.pendingLanes)),
          (u = l.pendingLanes),
          u === 0 && (_a = null),
          Nr(a),
          (e = e.stateNode),
          Vl && typeof Vl.onCommitFiberRoot == "function")
        )
          try {
            Vl.onCommitFiberRoot(
              Bi,
              e,
              void 0,
              (e.current.flags & 128) === 128,
            );
          } catch {}
        if (n !== null) {
          ((e = k.T), (u = vt.p), (vt.p = 2), (k.T = null));
          try {
            for (var i = l.onRecoverableError, o = 0; o < n.length; o++) {
              var f = n[o];
              i(f.value, { componentStack: f.stack });
            }
          } finally {
            ((k.T = e), (vt.p = u));
          }
        }
        if (
          ((n = su),
          (i = du),
          (du = null),
          n !== null && ((su = null), i === null && (i = []), t !== null))
        )
          for (f = 0; f < n.length; f++)
            ((e = (0, n[f])(i)), e !== void 0 && t.finished.finally(e));
        ((Ue & 3) !== 0 && $o(),
          qe(l),
          (u = l.pendingLanes),
          (a & 261930) !== 0 && (u & 42) !== 0
            ? l === Wc
              ? gi++
              : ((gi = 0), (Wc = l))
            : ((gi = 0), (Wc = null)),
          Vi(0, !1));
      }
    }
    function J2(t, l) {
      (t.pooledCacheLanes &= l) === 0 &&
        ((l = t.pooledCache), l != null && ((t.pooledCache = null), ji(l)));
    }
    function $o() {
      return (
        ru !== null && (ru.skipTransition(), (ru = null)),
        fr(),
        rr(),
        sr(),
        dr()
      );
    }
    function dr() {
      if (Ut !== 5) return !1;
      var t = he,
        l = cr;
      cr = 0;
      var e = Nr(Ue),
        a = k.T,
        n = vt.p;
      try {
        ((vt.p = 32 > e ? 32 : e), (k.T = null), (e = or), (or = null));
        var u = he,
          i = Ue;
        if (((Ut = 0), (hn = he = null), (Ue = 0), (yt & 6) !== 0))
          throw Error(O(331));
        var o = yt;
        if (
          ((yt |= 4),
          B2(u.current),
          D2(u, u.current, i, e),
          (yt = o),
          Vi(0, !1),
          Vl && typeof Vl.onPostCommitFiberRoot == "function")
        )
          try {
            Vl.onPostCommitFiberRoot(Bi, u);
          } catch {}
        return !0;
      } finally {
        ((vt.p = n), (k.T = a), J2(t, l));
      }
    }
    function $d(t, l, e) {
      ((l = le(e, l)),
        (l = Zf(t.stateNode, l, 2)),
        (t = Ca(t, l, 2)),
        t !== null && (qi(t, 2), qe(t)));
    }
    function Mt(t, l, e) {
      if (t.tag === 3) $d(t, t, e);
      else
        for (; l !== null;) {
          if (l.tag === 3) {
            $d(l, t, e);
            break;
          } else if (l.tag === 1) {
            var a = l.stateNode;
            if (
              typeof l.type.getDerivedStateFromError == "function" ||
              (typeof a.componentDidCatch == "function" &&
                (_a === null || !_a.has(a)))
            ) {
              ((t = le(e, t)),
                (e = o2(2)),
                (a = Ca(l, e, 2)),
                a !== null && (f2(e, a, l, t), qi(a, 2), qe(a)));
              break;
            }
          }
          l = l.return;
        }
    }
    function cf(t, l, e) {
      var a = t.pingCache;
      if (a === null) {
        a = t.pingCache = new U5();
        var n = new Set();
        a.set(l, n);
      } else ((n = a.get(l)), n === void 0 && ((n = new Set()), a.set(l, n)));
      n.has(e) ||
        ((ds = !0), n.add(e), (t = Q5.bind(null, t, l, e)), l.then(t, t));
    }
    function Q5(t, l, e) {
      var a = t.pingCache;
      (a !== null && a.delete(l),
        (t.pingedLanes |= t.suspendedLanes & e),
        (t.warmLanes &= ~e),
        Tt === t &&
          (ot & e) === e &&
          ((qt === 4 ||
            (qt === 3 && (ot & 62914560) === ot && 300 > Ql() - Jo)) &&
          (yt & 2) === 0
            ? pu(t, 0)
            : (zo |= e),
          gu === ot && (gu = 0)),
        qe(t));
    }
    function F2(t, l) {
      (l === 0 && (l = wh()), (t = gn(t, l)), t !== null && (qi(t, l), qe(t)));
    }
    function V5(t) {
      var l = t.memoizedState,
        e = 0;
      (l !== null && (e = l.retryLane), F2(t, e));
    }
    function L5(t, l) {
      var e = 0;
      switch (t.tag) {
        case 31:
        case 13:
          var a = t.stateNode,
            n = t.memoizedState;
          n !== null && (e = n.retryLane);
          break;
        case 19:
          a = t.stateNode;
          break;
        case 22:
          a = t.stateNode._retryCache;
          break;
        default:
          throw Error(O(314));
      }
      (a !== null && a.delete(l), F2(t, e));
    }
    function Z5(t, l) {
      return Cr(t, l);
    }
    var Su = null,
      Ln = null,
      hr = !1,
      No = !1,
      of = !1,
      Ta = 0;
    function qe(t) {
      (t !== Ln &&
        t.next === null &&
        (Ln === null ? (Su = Ln = t) : (Ln = Ln.next = t)),
        (No = !0),
        hr || ((hr = !0), J5()));
    }
    function Vi(t, l) {
      if (!of && No) {
        of = !0;
        do
          for (var e = !1, a = Su; a !== null;) {
            if (!l)
              if (t !== 0) {
                var n = a.pendingLanes;
                if (n === 0) var u = 0;
                else {
                  var i = a.suspendedLanes,
                    o = a.pingedLanes;
                  ((u = (1 << (31 - Ll(42 | t) + 1)) - 1),
                    (u &= n & ~(i & ~o)),
                    (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
                }
                u !== 0 && ((e = !0), Wd(a, u));
              } else
                ((u = ot),
                  (u = Ho(
                    a,
                    a === Tt ? u : 0,
                    a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
                  )),
                  (u & 3) === 0 || Yi(a, u) || ((e = !0), Wd(a, u)));
            a = a.next;
          }
        while (e);
        of = !1;
      }
    }
    function K5() {
      k2();
    }
    function k2() {
      No = hr = !1;
      var t = 0;
      Ta !== 0 && eb() && (t = Ta);
      for (var l = Ql(), e = null, a = Su; a !== null;) {
        var n = a.next,
          u = $2(a, l);
        (u === 0
          ? ((a.next = null),
            e === null ? (Su = n) : (e.next = n),
            n === null && (Ln = e))
          : ((e = a), (t !== 0 || (u & 3) !== 0) && (No = !0)),
          (a = n));
      }
      ((Ut !== 0 && Ut !== 5) || Vi(t, !1), Ta !== 0 && (Ta = 0));
    }
    function $2(t, l) {
      for (
        var e = t.suspendedLanes,
          a = t.pingedLanes,
          n = t.expirationTimes,
          u = t.pendingLanes & -62914561;
        0 < u;
      ) {
        var i = 31 - Ll(u),
          o = 1 << i,
          f = n[i];
        (f === -1
          ? ((o & e) === 0 || (o & a) !== 0) && (n[i] = rg(o, l))
          : f <= l && (t.expiredLanes |= o),
          (u &= ~o));
      }
      if (
        ((l = Tt),
        (e = ot),
        (e = Ho(
          t,
          t === l ? e : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        (a = t.callbackNode),
        e === 0 ||
          (t === l && (pt === 2 || pt === 9)) ||
          t.cancelPendingCommit !== null)
      )
        return (
          a !== null && a !== null && G0(a),
          (t.callbackNode = null),
          (t.callbackPriority = 0)
        );
      if ((e & 3) === 0 || Yi(t, e)) {
        if (((l = e & -e), l === t.callbackPriority)) return l;
        switch ((a !== null && G0(a), Nr(e))) {
          case 2:
          case 8:
            e = Bh;
            break;
          case 32:
            e = io;
            break;
          case 268435456:
            e = Yh;
            break;
          default:
            e = io;
        }
        return (
          (a = W2.bind(null, t)),
          (e = Cr(e, a)),
          (t.callbackPriority = l),
          (t.callbackNode = e),
          l
        );
      }
      return (
        a !== null && a !== null && G0(a),
        (t.callbackPriority = 2),
        (t.callbackNode = null),
        2
      );
    }
    function W2(t, l) {
      if (Ut !== 0 && Ut !== 5)
        return ((t.callbackNode = null), (t.callbackPriority = 0), null);
      var e = t.callbackNode;
      if ($o() && t.callbackNode !== e) return null;
      var a = ot;
      return (
        (a = Ho(
          t,
          t === Tt ? a : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        a === 0
          ? null
          : (j2(t, a, l),
            $2(t, Ql()),
            t.callbackNode != null && t.callbackNode === e
              ? W2.bind(null, t)
              : null)
      );
    }
    function Wd(t, l) {
      if ($o()) return null;
      j2(t, l, !0);
    }
    function J5() {
      nb(function () {
        (yt & 6) !== 0 ? Cr(Uh, K5) : k2();
      });
    }
    function ms() {
      if (Ta === 0) {
        var t = fn;
        (t === 0 && ((t = bc), (bc <<= 1), (bc & 261888) === 0 && (bc = 256)),
          (Ta = t));
      }
      return Ta;
    }
    function Id(t) {
      return t == null || typeof t == "symbol" || typeof t == "boolean"
        ? null
        : typeof t == "function"
          ? t
          : Gc(t);
    }
    function F5(t, l, e, a, n) {
      if (l === "submit" && e && e.stateNode === n) {
        var u = Id((n[Hl] || null).action),
          i = a.submitter;
        i &&
          ((l = (l = i[Hl] || null)
            ? Id(l.formAction)
            : i.getAttribute("formAction")),
          l !== null && ((u = l), (i = null)));
        var o = new Bo("action", "action", null, a, n);
        t.push({
          event: o,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (a.defaultPrevented) {
                  if (Ta !== 0) {
                    var f = new FormData(n, i);
                    Vf(
                      e,
                      { pending: !0, data: f, method: n.method, action: u },
                      null,
                      f,
                    );
                  }
                } else
                  typeof u == "function" &&
                    (o.preventDefault(),
                    (f = new FormData(n, i)),
                    Vf(
                      e,
                      { pending: !0, data: f, method: n.method, action: u },
                      u,
                      f,
                    ));
              },
              currentTarget: n,
            },
          ],
        });
      }
    }
    for (Hc = 0; Hc < Df.length; Hc++)
      ((Uc = Df[Hc]),
        (Pd = Uc.toLowerCase()),
        (th = Uc[0].toUpperCase() + Uc.slice(1)),
        me(Pd, "on" + th));
    var Uc, Pd, th, Hc;
    me(fm, "onAnimationEnd");
    me(rm, "onAnimationIteration");
    me(sm, "onAnimationStart");
    me("dblclick", "onDoubleClick");
    me("focusin", "onFocus");
    me("focusout", "onBlur");
    me(u5, "onTransitionRun");
    me(i5, "onTransitionStart");
    me(c5, "onTransitionCancel");
    me(dm, "onTransitionEnd");
    mu("onMouseEnter", ["mouseout", "mouseover"]);
    mu("onMouseLeave", ["mouseout", "mouseover"]);
    mu("onPointerEnter", ["pointerout", "pointerover"]);
    mu("onPointerLeave", ["pointerout", "pointerover"]);
    yn(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    yn(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    yn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    yn(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    yn(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    yn(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var Ci =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      k5 = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(Ci),
      );
    function I2(t, l) {
      l = (l & 4) !== 0;
      for (var e = 0; e < t.length; e++) {
        var a = t[e],
          n = a.event;
        a = a.listeners;
        t: {
          var u = void 0;
          if (l)
            for (var i = a.length - 1; 0 <= i; i--) {
              var o = a[i],
                f = o.instance,
                d = o.currentTarget;
              if (((o = o.listener), f !== u && n.isPropagationStopped()))
                break t;
              ((u = o), (n.currentTarget = d));
              try {
                u(n);
              } catch (S) {
                oo(S);
              }
              ((n.currentTarget = null), (u = f));
            }
          else
            for (i = 0; i < a.length; i++) {
              if (
                ((o = a[i]),
                (f = o.instance),
                (d = o.currentTarget),
                (o = o.listener),
                f !== u && n.isPropagationStopped())
              )
                break t;
              ((u = o), (n.currentTarget = d));
              try {
                u(n);
              } catch (S) {
                oo(S);
              }
              ((n.currentTarget = null), (u = f));
            }
        }
      }
    }
    function it(t, l) {
      var e = l[F1];
      e === void 0 && (e = l[F1] = new Set());
      var a = t + "__bubble";
      e.has(a) || (P2(l, t, 2, !1), e.add(a));
    }
    function ff(t, l, e) {
      var a = 0;
      (l && (a |= 4), P2(e, t, a, l));
    }
    var Bc = "_reactListening" + Math.random().toString(36).slice(2);
    function ys(t) {
      if (!t[Bc]) {
        ((t[Bc] = !0),
          Lh.forEach(function (e) {
            e !== "selectionchange" &&
              (k5.has(e) || ff(e, !1, t), ff(e, !0, t));
          }));
        var l = t.nodeType === 9 ? t : t.ownerDocument;
        l === null || l[Bc] || ((l[Bc] = !0), ff("selectionchange", !1, l));
      }
    }
    function P2(t, l, e, a) {
      switch (Ty(l)) {
        case 2:
          var n = Xb;
          break;
        case 8:
          n = Qb;
          break;
        default:
          n = xs;
      }
      ((e = n.bind(null, l, e, t)),
        (n = void 0),
        !Af ||
          (l !== "touchstart" && l !== "touchmove" && l !== "wheel") ||
          (n = !0),
        a
          ? n !== void 0
            ? t.addEventListener(l, e, { capture: !0, passive: n })
            : t.addEventListener(l, e, !0)
          : n !== void 0
            ? t.addEventListener(l, e, { passive: n })
            : t.addEventListener(l, e, !1));
    }
    function rf(t, l, e, a, n) {
      var u = a;
      if ((l & 1) === 0 && (l & 2) === 0 && a !== null)
        t: for (;;) {
          if (a === null) return;
          var i = a.tag;
          if (i === 3 || i === 4) {
            var o = a.stateNode.containerInfo;
            if (o === n) break;
            if (i === 4)
              for (i = a.return; i !== null;) {
                var f = i.tag;
                if ((f === 3 || f === 4) && i.stateNode.containerInfo === n)
                  return;
                i = i.return;
              }
            for (; o !== null;) {
              if (((i = Ia(o)), i === null)) return;
              if (((f = i.tag), f === 5 || f === 6 || f === 26 || f === 27)) {
                a = u = i;
                continue t;
              }
              o = o.parentNode;
            }
          }
          a = a.return;
        }
      Ih(function () {
        var d = u,
          S = Rr(e),
          M = [];
        t: {
          var h = hm.get(t);
          if (h !== void 0) {
            var v = Bo,
              U = t;
            switch (t) {
              case "keypress":
                if (Xc(e) === 0) break t;
              case "keydown":
              case "keyup":
                v = Bg;
                break;
              case "focusin":
                ((U = "focus"), (v = Z0));
                break;
              case "focusout":
                ((U = "blur"), (v = Z0));
                break;
              case "beforeblur":
              case "afterblur":
                v = Z0;
                break;
              case "click":
                if (e.button === 2) break t;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                v = ed;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                v = Tg;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                v = jg;
                break;
              case fm:
              case rm:
              case sm:
                v = Og;
                break;
              case dm:
                v = Qg;
                break;
              case "scroll":
              case "scrollend":
                v = Mg;
                break;
              case "wheel":
                v = Lg;
                break;
              case "copy":
              case "cut":
              case "paste":
                v = Ag;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                v = nd;
                break;
              case "submit":
                v = wg;
                break;
              case "toggle":
              case "beforetoggle":
                v = Kg;
            }
            var j = (l & 4) !== 0,
              $ = !j && (t === "scroll" || t === "scrollend"),
              y = j ? (h !== null ? h + "Capture" : null) : h;
            j = [];
            for (var m = d, b; m !== null;) {
              var T = m;
              if (
                ((b = T.stateNode),
                (T = T.tag),
                (T !== 5 && T !== 26 && T !== 27) ||
                  b === null ||
                  y === null ||
                  ((T = pi(m, y)), T != null && j.push(Ai(m, T, b))),
                $)
              )
                break;
              m = m.return;
            }
            0 < j.length &&
              ((h = new v(h, U, null, e, S)),
              M.push({ event: h, listeners: j }));
          }
        }
        if ((l & 7) === 0) {
          t: {
            if (
              ((v = t === "mouseover" || t === "pointerover"),
              (h = t === "mouseout" || t === "pointerout"),
              v &&
                e !== Cf &&
                (U = e.relatedTarget || e.fromElement) &&
                (Ia(U) || U[Ou]))
            )
              break t;
            (h || v) &&
              ((U =
                S.window === S
                  ? S
                  : (v = S.ownerDocument)
                    ? v.defaultView || v.parentWindow
                    : window),
              h
                ? ((v = e.relatedTarget || e.toElement),
                  (h = d),
                  (v = v ? Ia(v) : null),
                  v !== null &&
                    (($ = Ui(v)),
                    (j = v.tag),
                    v !== $ || (j !== 5 && j !== 27 && j !== 6)) &&
                    (v = null))
                : ((h = null), (v = d)),
              h !== v &&
                ((j = ed),
                (T = "onMouseLeave"),
                (y = "onMouseEnter"),
                (m = "mouse"),
                (t === "pointerout" || t === "pointerover") &&
                  ((j = nd),
                  (T = "onPointerLeave"),
                  (y = "onPointerEnter"),
                  (m = "pointer")),
                ($ = h == null ? U : ei(h)),
                (b = v == null ? U : ei(v)),
                (U = new j(T, m + "leave", h, e, S)),
                (U.target = $),
                (U.relatedTarget = b),
                (T = null),
                Ia(S) === d &&
                  ((j = new j(y, m + "enter", v, e, S)),
                  (j.target = b),
                  (j.relatedTarget = $),
                  (T = j)),
                ($ = T),
                (j = h && v ? yf(h, v, $5) : null),
                h !== null && lh(M, U, h, j, !1),
                v !== null && $ !== null && lh(M, $, v, j, !0)));
          }
          t: {
            if (
              ((h = d ? ei(d) : window),
              (v = h.nodeName && h.nodeName.toLowerCase()),
              v === "select" || (v === "input" && h.type === "file"))
            )
              var V = od;
            else if (cd(h))
              if (nm) V = e5;
              else {
                V = t5;
                var lt = Pg;
              }
            else
              ((v = h.nodeName),
                !v ||
                v.toLowerCase() !== "input" ||
                (h.type !== "checkbox" && h.type !== "radio")
                  ? d && _r(d.elementType) && (V = od)
                  : (V = l5));
            if (V && (V = V(t, d))) {
              am(M, V, e, S);
              break t;
            }
            lt && lt(t, h, d);
          }
          switch (((lt = d ? ei(d) : window), t)) {
            case "focusin":
              (cd(lt) || lt.contentEditable === "true") &&
                (($n = lt), (_f = d), (ci = null));
              break;
            case "focusout":
              ci = _f = $n = null;
              break;
            case "mousedown":
              Rf = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((Rf = !1), dd(M, e, S));
              break;
            case "selectionchange":
              if (n5) break;
            case "keydown":
            case "keyup":
              dd(M, e, S);
          }
          var K;
          if (Ur)
            t: {
              switch (t) {
                case "compositionstart":
                  var F = "onCompositionStart";
                  break t;
                case "compositionend":
                  F = "onCompositionEnd";
                  break t;
                case "compositionupdate":
                  F = "onCompositionUpdate";
                  break t;
              }
              F = void 0;
            }
          else
            kn
              ? lm(t, e) && (F = "onCompositionEnd")
              : t === "keydown" &&
                e.keyCode === 229 &&
                (F = "onCompositionStart");
          (F &&
            (tm &&
              e.locale !== "ko" &&
              (kn || F !== "onCompositionStart"
                ? F === "onCompositionEnd" && kn && (K = Ph())
                : ((pa = S),
                  (Dr = "value" in pa ? pa.value : pa.textContent),
                  (kn = !0))),
            (lt = _o(d, F)),
            0 < lt.length &&
              ((F = new ad(F, t, null, e, S)),
              M.push({ event: F, listeners: lt }),
              K ? (F.data = K) : ((K = em(e)), K !== null && (F.data = K)))),
            (K = Fg ? kg(t, e) : $g(t, e)) &&
              ((F = _o(d, "onBeforeInput")),
              0 < F.length &&
                ((lt = new ad("onBeforeInput", "beforeinput", null, e, S)),
                M.push({ event: lt, listeners: F }),
                (lt.data = K))),
            F5(M, t, d, e, S));
        }
        I2(M, l);
      });
    }
    function Ai(t, l, e) {
      return { instance: t, listener: l, currentTarget: e };
    }
    function _o(t, l) {
      for (var e = l + "Capture", a = []; t !== null;) {
        var n = t,
          u = n.stateNode;
        if (
          ((n = n.tag),
          (n !== 5 && n !== 26 && n !== 27) ||
            u === null ||
            ((n = pi(t, e)),
            n != null && a.unshift(Ai(t, n, u)),
            (n = pi(t, l)),
            n != null && a.push(Ai(t, n, u))),
          t.tag === 3)
        )
          return a;
        t = t.return;
      }
      return [];
    }
    function $5(t) {
      if (t === null) return null;
      do t = t.return;
      while (t && t.tag !== 5 && t.tag !== 27);
      return t || null;
    }
    function lh(t, l, e, a, n) {
      for (var u = l._reactName, i = []; e !== null && e !== a;) {
        var o = e,
          f = o.alternate,
          d = o.stateNode;
        if (((o = o.tag), f !== null && f === a)) break;
        ((o !== 5 && o !== 26 && o !== 27) ||
          d === null ||
          ((f = d),
          n
            ? ((d = pi(e, u)), d != null && i.unshift(Ai(e, d, f)))
            : n || ((d = pi(e, u)), d != null && i.push(Ai(e, d, f)))),
          (e = e.return));
      }
      i.length !== 0 && t.push({ event: l, listeners: i });
    }
    var W5 = /\r\n?/g,
      I5 = /\u0000|\uFFFD/g;
    function eh(t) {
      return (typeof t == "string" ? t : "" + t)
        .replace(
          W5,
          `
`,
        )
        .replace(I5, "");
    }
    function ty(t, l) {
      return ((l = eh(l)), eh(t) === l);
    }
    function St(t, l, e, a, n, u) {
      switch (e) {
        case "children":
          if (typeof a == "string")
            l === "body" || (l === "textarea" && a === "") || yu(t, a);
          else if (typeof a == "number" || typeof a == "bigint")
            l !== "body" && yu(t, "" + a);
          else return;
          break;
        case "className":
          Mc(t, "class", a);
          break;
        case "tabIndex":
          Mc(t, "tabindex", a);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Mc(t, e, a);
          break;
        case "style":
          Wh(t, a, u);
          return;
        case "data":
          if (l !== "object") {
            Mc(t, "data", a);
            break;
          }
        case "src":
        case "href":
          if (a === "" && (l !== "a" || e !== "href")) {
            t.removeAttribute(e);
            break;
          }
          if (
            a == null ||
            typeof a == "function" ||
            typeof a == "symbol" ||
            typeof a == "boolean"
          ) {
            t.removeAttribute(e);
            break;
          }
          ((a = Gc(a)), t.setAttribute(e, a));
          break;
        case "action":
        case "formAction":
          if (typeof a == "function") {
            t.setAttribute(
              e,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof u == "function" &&
              (e === "formAction"
                ? (l !== "input" && St(t, l, "name", n.name, n, null),
                  St(t, l, "formEncType", n.formEncType, n, null),
                  St(t, l, "formMethod", n.formMethod, n, null),
                  St(t, l, "formTarget", n.formTarget, n, null))
                : (St(t, l, "encType", n.encType, n, null),
                  St(t, l, "method", n.method, n, null),
                  St(t, l, "target", n.target, n, null)));
          if (a == null || typeof a == "symbol" || typeof a == "boolean") {
            t.removeAttribute(e);
            break;
          }
          ((a = Gc(a)), t.setAttribute(e, a));
          break;
        case "onClick":
          a != null && (t.onclick = _e);
          return;
        case "onScroll":
          a != null && it("scroll", t);
          return;
        case "onScrollEnd":
          a != null && it("scrollend", t);
          return;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(O(61));
            if (((e = a.__html), e != null)) {
              if (n.children != null) throw Error(O(60));
              u?.__html !== e && (t.innerHTML = e);
            }
          }
          break;
        case "multiple":
          t.multiple = a && typeof a != "function" && typeof a != "symbol";
          break;
        case "muted":
          t.muted = a && typeof a != "function" && typeof a != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (
            a == null ||
            typeof a == "function" ||
            typeof a == "boolean" ||
            typeof a == "symbol"
          ) {
            t.removeAttribute("xlink:href");
            break;
          }
          ((e = Gc(a)),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          a != null && typeof a != "function" && typeof a != "symbol"
            ? t.setAttribute(e, a)
            : t.removeAttribute(e);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "credentialless":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          a && typeof a != "function" && typeof a != "symbol"
            ? t.setAttribute(e, "")
            : t.removeAttribute(e);
          break;
        case "capture":
        case "download":
          a === !0
            ? t.setAttribute(e, "")
            : a !== !1 &&
                a != null &&
                typeof a != "function" &&
                typeof a != "symbol"
              ? t.setAttribute(e, a)
              : t.removeAttribute(e);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          a != null &&
          typeof a != "function" &&
          typeof a != "symbol" &&
          !isNaN(a) &&
          1 <= a
            ? t.setAttribute(e, a)
            : t.removeAttribute(e);
          break;
        case "rowSpan":
        case "start":
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          isNaN(a)
            ? t.removeAttribute(e)
            : t.setAttribute(e, a);
          break;
        case "popover":
          (it("beforetoggle", t), it("toggle", t), wc(t, "popover", a));
          break;
        case "xlinkActuate":
          Xe(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
          break;
        case "xlinkArcrole":
          Xe(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
          break;
        case "xlinkRole":
          Xe(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
          break;
        case "xlinkShow":
          Xe(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
          break;
        case "xlinkTitle":
          Xe(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
          break;
        case "xlinkType":
          Xe(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
          break;
        case "xmlBase":
          Xe(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
          break;
        case "xmlLang":
          Xe(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
          break;
        case "xmlSpace":
          Xe(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
          break;
        case "is":
          wc(t, "is", a);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (
            !(2 < e.length) ||
            (e[0] !== "o" && e[0] !== "O") ||
            (e[1] !== "n" && e[1] !== "N")
          )
            ((e = pg.get(e) || e), wc(t, e, a));
          else return;
      }
      mt = !0;
    }
    function mr(t, l, e, a, n, u) {
      switch (e) {
        case "style":
          Wh(t, a, u);
          return;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(O(61));
            if (((e = a.__html), e != null)) {
              if (n.children != null) throw Error(O(60));
              u?.__html !== e && (t.innerHTML = e);
            }
          }
          break;
        case "children":
          if (typeof a == "string") yu(t, a);
          else if (typeof a == "number" || typeof a == "bigint") yu(t, "" + a);
          else return;
          break;
        case "onScroll":
          a != null && it("scroll", t);
          return;
        case "onScrollEnd":
          a != null && it("scrollend", t);
          return;
        case "onClick":
          a != null && (t.onclick = _e);
          return;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          return;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!Zh.hasOwnProperty(e))
            t: {
              if (
                e[0] === "o" &&
                e[1] === "n" &&
                ((n = e.endsWith("Capture")),
                (u = e.slice(2, n ? e.length - 7 : void 0)),
                (l = t[Hl] || null),
                (l = l != null ? l[e] : null),
                typeof l == "function" && t.removeEventListener(u, l, n),
                typeof a == "function")
              ) {
                (typeof l != "function" &&
                  l !== null &&
                  (e in t
                    ? (t[e] = null)
                    : t.hasAttribute(e) && t.removeAttribute(e)),
                  t.addEventListener(u, a, n));
                break t;
              }
              ((mt = !0),
                e in t
                  ? (t[e] = a)
                  : a === !0
                    ? t.setAttribute(e, "")
                    : wc(t, e, a));
            }
          return;
      }
      mt = !0;
    }
    function sl(t, l, e) {
      switch (l) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          (it("error", t), it("load", t));
          var a = !1,
            n = !1,
            u;
          for (u in e)
            if (e.hasOwnProperty(u)) {
              var i = e[u];
              if (i != null)
                switch (u) {
                  case "src":
                    a = !0;
                    break;
                  case "srcSet":
                    n = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(O(137, l));
                  default:
                    St(t, l, u, i, e, null);
                }
            }
          (n && St(t, l, "srcSet", e.srcSet, e, null),
            a && St(t, l, "src", e.src, e, null));
          return;
        case "input":
          it("invalid", t);
          var o = (u = i = n = null),
            f = null,
            d = null;
          for (a in e)
            if (e.hasOwnProperty(a)) {
              var S = e[a];
              if (S != null)
                switch (a) {
                  case "name":
                    n = S;
                    break;
                  case "type":
                    i = S;
                    break;
                  case "checked":
                    f = S;
                    break;
                  case "defaultChecked":
                    d = S;
                    break;
                  case "value":
                    u = S;
                    break;
                  case "defaultValue":
                    o = S;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (S != null) throw Error(O(137, l));
                    break;
                  default:
                    St(t, l, a, S, e, null);
                }
            }
          Fh(t, u, o, f, d, i, n, !1);
          return;
        case "select":
          (it("invalid", t), (a = i = u = null));
          for (n in e)
            if (e.hasOwnProperty(n) && ((o = e[n]), o != null))
              switch (n) {
                case "value":
                  u = o;
                  break;
                case "defaultValue":
                  i = o;
                  break;
                case "multiple":
                  a = o;
                default:
                  St(t, l, n, o, e, null);
              }
          ((l = u),
            (e = i),
            (t.multiple = !!a),
            l != null ? nu(t, !!a, l, !1) : e != null && nu(t, !!a, e, !0));
          return;
        case "textarea":
          (it("invalid", t), (u = n = a = null));
          for (i in e)
            if (e.hasOwnProperty(i) && ((o = e[i]), o != null))
              switch (i) {
                case "value":
                  a = o;
                  break;
                case "defaultValue":
                  n = o;
                  break;
                case "children":
                  u = o;
                  break;
                case "dangerouslySetInnerHTML":
                  if (o != null) throw Error(O(91));
                  break;
                default:
                  St(t, l, i, o, e, null);
              }
          $h(t, a, n, u);
          return;
        case "option":
          for (f in e)
            if (e.hasOwnProperty(f) && ((a = e[f]), a != null))
              switch (f) {
                case "selected":
                  t.selected =
                    a && typeof a != "function" && typeof a != "symbol";
                  break;
                default:
                  St(t, l, f, a, e, null);
              }
          return;
        case "dialog":
          (it("beforetoggle", t),
            it("toggle", t),
            it("cancel", t),
            it("close", t));
          break;
        case "iframe":
        case "object":
          it("load", t);
          break;
        case "video":
        case "audio":
          for (a = 0; a < Ci.length; a++) it(Ci[a], t);
          break;
        case "image":
          (it("error", t), it("load", t));
          break;
        case "details":
          it("toggle", t);
          break;
        case "embed":
        case "source":
        case "link":
          (it("error", t), it("load", t));
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (d in e)
            if (e.hasOwnProperty(d) && ((a = e[d]), a != null))
              switch (d) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(O(137, l));
                default:
                  St(t, l, d, a, e, null);
              }
          return;
        default:
          if (_r(l)) {
            for (S in e)
              e.hasOwnProperty(S) &&
                ((a = e[S]), a !== void 0 && mr(t, l, S, a, e, void 0));
            return;
          }
      }
      for (o in e)
        e.hasOwnProperty(o) &&
          ((a = e[o]), a != null && St(t, l, o, a, e, null));
    }
    var P5 = {};
    function tb(t, l, e, a) {
      switch (l) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var n = null,
            u = null,
            i = null,
            o = null,
            f = null,
            d = null,
            S = null;
          for (v in e) {
            var M = e[v];
            if (e.hasOwnProperty(v) && M != null)
              switch (v) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  f = M;
                default:
                  a.hasOwnProperty(v) || St(t, l, v, null, a, M);
              }
          }
          for (var h in a) {
            var v = a[h];
            if (((M = e[h]), a.hasOwnProperty(h) && (v != null || M != null)))
              switch (h) {
                case "type":
                  (v !== M && (mt = !0), (u = v));
                  break;
                case "name":
                  (v !== M && (mt = !0), (n = v));
                  break;
                case "checked":
                  (v !== M && (mt = !0), (d = v));
                  break;
                case "defaultChecked":
                  (v !== M && (mt = !0), (S = v));
                  break;
                case "value":
                  (v !== M && (mt = !0), (i = v));
                  break;
                case "defaultValue":
                  (v !== M && (mt = !0), (o = v));
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (v != null) throw Error(O(137, l));
                  break;
                default:
                  v !== M && St(t, l, h, v, a, M);
              }
          }
          Of(t, i, o, f, d, S, u, n);
          return;
        case "select":
          v = i = o = h = null;
          for (u in e)
            if (((f = e[u]), e.hasOwnProperty(u) && f != null))
              switch (u) {
                case "value":
                  break;
                case "multiple":
                  v = f;
                default:
                  a.hasOwnProperty(u) || St(t, l, u, null, a, f);
              }
          for (n in a)
            if (
              ((u = a[n]),
              (f = e[n]),
              a.hasOwnProperty(n) && (u != null || f != null))
            )
              switch (n) {
                case "value":
                  (u !== f && (mt = !0), (h = u));
                  break;
                case "defaultValue":
                  (u !== f && (mt = !0), (o = u));
                  break;
                case "multiple":
                  (u !== f && (mt = !0), (i = u));
                default:
                  u !== f && St(t, l, n, u, a, f);
              }
          ((l = o),
            (e = i),
            (a = v),
            h != null
              ? nu(t, !!e, h, !1)
              : !!a != !!e &&
                (l != null ? nu(t, !!e, l, !0) : nu(t, !!e, e ? [] : "", !1)));
          return;
        case "textarea":
          v = h = null;
          for (o in e)
            if (
              ((n = e[o]),
              e.hasOwnProperty(o) && n != null && !a.hasOwnProperty(o))
            )
              switch (o) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  St(t, l, o, null, a, n);
              }
          for (i in a)
            if (
              ((n = a[i]),
              (u = e[i]),
              a.hasOwnProperty(i) && (n != null || u != null))
            )
              switch (i) {
                case "value":
                  (n !== u && (mt = !0), (h = n));
                  break;
                case "defaultValue":
                  (n !== u && (mt = !0), (v = n));
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (n != null) throw Error(O(91));
                  break;
                default:
                  n !== u && St(t, l, i, n, a, u);
              }
          kh(t, h, v);
          return;
        case "option":
          for (var U in e)
            if (
              ((h = e[U]),
              e.hasOwnProperty(U) && h != null && !a.hasOwnProperty(U))
            )
              switch (U) {
                case "selected":
                  t.selected = !1;
                  break;
                default:
                  St(t, l, U, null, a, h);
              }
          for (f in a)
            if (
              ((h = a[f]),
              (v = e[f]),
              a.hasOwnProperty(f) && h !== v && (h != null || v != null))
            )
              switch (f) {
                case "selected":
                  (h !== v && (mt = !0),
                    (t.selected =
                      h && typeof h != "function" && typeof h != "symbol"));
                  break;
                default:
                  St(t, l, f, h, a, v);
              }
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var j in e)
            ((h = e[j]),
              e.hasOwnProperty(j) &&
                h != null &&
                !a.hasOwnProperty(j) &&
                St(t, l, j, null, a, h));
          for (d in a)
            if (
              ((h = a[d]),
              (v = e[d]),
              a.hasOwnProperty(d) && h !== v && (h != null || v != null))
            )
              switch (d) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (h != null) throw Error(O(137, l));
                  break;
                default:
                  St(t, l, d, h, a, v);
              }
          return;
        default:
          if (_r(l)) {
            for (var $ in e)
              ((h = e[$]),
                e.hasOwnProperty($) &&
                  h !== void 0 &&
                  !a.hasOwnProperty($) &&
                  mr(t, l, $, void 0, a, h));
            for (S in a)
              ((h = a[S]),
                (v = e[S]),
                !a.hasOwnProperty(S) ||
                  h === v ||
                  (h === void 0 && v === void 0) ||
                  mr(t, l, S, h, a, v));
            return;
          }
      }
      for (var y in e)
        ((h = e[y]),
          e.hasOwnProperty(y) &&
            h != null &&
            !a.hasOwnProperty(y) &&
            St(t, l, y, null, a, h));
      for (M in a)
        ((h = a[M]),
          (v = e[M]),
          !a.hasOwnProperty(M) ||
            h === v ||
            (h == null && v == null) ||
            St(t, l, M, h, a, v));
    }
    function ah(t) {
      switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function lb() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var t = 0, l = 0, e = performance.getEntriesByType("resource"), a = 0;
          a < e.length;
          a++
        ) {
          var n = e[a],
            u = n.transferSize,
            i = n.initiatorType,
            o = n.duration;
          if (u && o && ah(i)) {
            for (i = 0, o = n.responseEnd, a += 1; a < e.length; a++) {
              var f = e[a],
                d = f.startTime;
              if (d > o) break;
              var S = f.transferSize,
                M = f.initiatorType;
              S &&
                ah(M) &&
                ((f = f.responseEnd),
                (i += S * (f < o ? 1 : (o - d) / (f - d))));
            }
            if ((--a, (l += (8 * (u + i)) / (n.duration / 1e3)), t++, 10 < t))
              break;
          }
        }
        if (0 < t) return l / t / 1e6;
      }
      return navigator.connection &&
        ((t = navigator.connection.downlink), typeof t == "number")
        ? t
        : 5;
    }
    var yr = null,
      vr = null;
    function Ni(t) {
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    function nh(t) {
      switch (t) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function ly(t, l) {
      if (t === 0)
        switch (l) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return t === 1 && l === "foreignObject" ? 0 : t;
    }
    function ey(t, l, e, a) {
      return (
        (e = Ni(e).createElement(t)),
        (e[cl] = a),
        (e[Hl] = l),
        sl(e, t, l),
        el(e),
        e
      );
    }
    function gr(t, l) {
      return (
        t === "textarea" ||
        t === "noscript" ||
        typeof l.children == "string" ||
        typeof l.children == "number" ||
        typeof l.children == "bigint" ||
        (typeof l.dangerouslySetInnerHTML == "object" &&
          l.dangerouslySetInnerHTML !== null &&
          l.dangerouslySetInnerHTML.__html != null)
      );
    }
    var sf = null;
    function eb() {
      var t = window.event;
      return t && t.type === "popstate"
        ? t === sf
          ? !1
          : ((sf = t), !0)
        : ((sf = null), !1);
    }
    var vs = typeof setTimeout == "function" ? setTimeout : void 0,
      ab = typeof clearTimeout == "function" ? clearTimeout : void 0,
      uh = typeof Promise == "function" ? Promise : void 0,
      ih =
        typeof requestAnimationFrame == "function" ? requestAnimationFrame : vs,
      nb =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof uh < "u"
            ? function (t) {
                return uh.resolve(null).then(t).catch(ub);
              }
            : vs;
    function ub(t) {
      setTimeout(function () {
        throw t;
      });
    }
    function ja(t) {
      return t === "head";
    }
    function ch(t, l) {
      var e = l,
        a = 0;
      do {
        var n = e.nextSibling;
        if ((t.removeChild(e), n && n.nodeType === 8))
          if (((e = n.data), e === "/$" || e === "/&")) {
            if (a === 0) {
              (t.removeChild(n), zu(l));
              return;
            }
            a--;
          } else if (
            e === "$" ||
            e === "$?" ||
            e === "$~" ||
            e === "$!" ||
            e === "&"
          )
            a++;
          else if (e === "html") hf(t.ownerDocument.documentElement);
          else if (e === "head") {
            ((e = t.ownerDocument.head), hf(e));
            for (var u = e.firstChild; u;) {
              var i = u.nextSibling,
                o = u.nodeName;
              (u[wi] ||
                o === "SCRIPT" ||
                o === "STYLE" ||
                (o === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
                e.removeChild(u),
                (u = i));
            }
          } else e === "body" && hf(t.ownerDocument.body);
        e = n;
      } while (e);
      zu(l);
    }
    function oh(t, l) {
      var e = t;
      t = 0;
      do {
        var a = e.nextSibling;
        if (
          (e.nodeType === 1
            ? l
              ? ((e._stashedDisplay = e.style.display),
                (e.style.display = "none"))
              : ((e.style.display = e._stashedDisplay || ""),
                e.getAttribute("style") === "" && e.removeAttribute("style"))
            : e.nodeType === 3 &&
              (l
                ? ((e._stashedText = e.nodeValue), (e.nodeValue = ""))
                : (e.nodeValue = e._stashedText || "")),
          a && a.nodeType === 8)
        )
          if (((e = a.data), e === "/$")) {
            if (t === 0) break;
            t--;
          } else (e !== "$" && e !== "$?" && e !== "$~" && e !== "$!") || t++;
        e = a;
      } while (e);
    }
    function ay(t, l, e) {
      if (
        ((l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l),
        (t.style.viewTransitionName = l),
        e != null && (t.style.viewTransitionClass = e),
        (e = getComputedStyle(t)),
        e.display === "inline")
      ) {
        if (((l = t.getClientRects()), l.length === 1)) var a = 1;
        else
          for (var n = (a = 0); n < l.length; n++) {
            var u = l[n];
            0 < u.width && 0 < u.height && a++;
          }
        a === 1 &&
          ((t = t.style),
          (t.display = l.length === 1 ? "inline-block" : "block"),
          (t.marginTop = "-" + e.paddingTop),
          (t.marginBottom = "-" + e.paddingBottom));
      }
    }
    function ny(t, l) {
      ((t = t.style), (l = l.style));
      var e =
        l != null
          ? l.hasOwnProperty("viewTransitionName")
            ? l.viewTransitionName
            : l.hasOwnProperty("view-transition-name")
              ? l["view-transition-name"]
              : null
          : null;
      ((t.viewTransitionName =
        e == null || typeof e == "boolean" ? "" : ("" + e).trim()),
        (e =
          l != null
            ? l.hasOwnProperty("viewTransitionClass")
              ? l.viewTransitionClass
              : l.hasOwnProperty("view-transition-class")
                ? l["view-transition-class"]
                : null
            : null),
        (t.viewTransitionClass =
          e == null || typeof e == "boolean" ? "" : ("" + e).trim()),
        t.display === "inline-block" &&
          (l == null
            ? (t.display = t.margin = "")
            : ((e = l.display),
              (t.display = e == null || typeof e == "boolean" ? "" : e),
              (e = l.margin),
              e != null
                ? (t.margin = e)
                : ((e = l.hasOwnProperty("marginTop")
                    ? l.marginTop
                    : l["margin-top"]),
                  (t.marginTop = e == null || typeof e == "boolean" ? "" : e),
                  (l = l.hasOwnProperty("marginBottom")
                    ? l.marginBottom
                    : l["margin-bottom"]),
                  (t.marginBottom =
                    l == null || typeof l == "boolean" ? "" : l)))));
    }
    function uy(t, l, e) {
      return (
        (e = e.ownerDocument.defaultView),
        {
          rect: t,
          abs: l.position === "absolute" || l.position === "fixed",
          clip:
            l.clipPath !== "none" ||
            l.overflow !== "visible" ||
            l.filter !== "none" ||
            l.mask !== "none" ||
            l.mask !== "none" ||
            l.borderRadius !== "0px",
          view:
            0 <= t.bottom &&
            0 <= t.right &&
            t.top <= e.innerHeight &&
            t.left <= e.innerWidth,
        }
      );
    }
    function br(t) {
      var l = t.getBoundingClientRect(),
        e = getComputedStyle(t);
      return uy(l, e, t);
    }
    function ib(t) {
      var l = t.getBoundingClientRect();
      l = new DOMRect(l.x + 2e4, l.y + 2e4, l.width, l.height);
      var e = getComputedStyle(t);
      return uy(l, e, t);
    }
    function cb(t) {
      return t.documentElement.clientHeight;
    }
    function ob(t) {
      (this.addEventListener("load", t), this.addEventListener("error", t));
    }
    function fb(t, l, e, a, n, u, i, o, f) {
      var d = l.nodeType === 9 ? l : l.ownerDocument;
      try {
        var S = d.startViewTransition({
          update: function () {
            var h = d.defaultView,
              v = h.navigation && h.navigation.transition,
              U = d.fonts.status;
            a();
            var j = [];
            if (
              (U === "loaded" &&
                (cb(d), d.fonts.status === "loading" && j.push(d.fonts.ready)),
              (U = j.length),
              t !== null)
            )
              for (var $ = t.suspenseyImages, y = 0, m = 0; m < $.length; m++) {
                var b = $[m];
                if (!b.complete) {
                  var T = b.getBoundingClientRect();
                  if (
                    0 < T.bottom &&
                    0 < T.right &&
                    T.top < h.innerHeight &&
                    T.left < h.innerWidth
                  ) {
                    if (((y += gy(b)), y > to)) {
                      j.length = U;
                      break;
                    }
                    ((b = new Promise(ob.bind(b))), j.push(b));
                  }
                }
              }
            if (0 < j.length)
              return (
                (h = Promise.race([
                  Promise.all(j),
                  new Promise(function (V) {
                    return setTimeout(V, 500);
                  }),
                ]).then(n, n)),
                (v ? Promise.allSettled([v.finished, h]) : h).then(u, u)
              );
            if ((n(), v)) return v.finished.then(u, u);
            u();
          },
          types: e,
        });
        d.__reactViewTransition = S;
        var M = [];
        return (
          S.ready.then(
            function () {
              for (
                var h = d.documentElement.getAnimations({ subtree: !0 }), v = 0;
                v < h.length;
                v++
              ) {
                var U = h[v],
                  j = U.effect,
                  $ = j.pseudoElement;
                if ($ != null && $.startsWith("::view-transition")) {
                  (M.push(U), (U = j.getKeyframes()));
                  for (var y = ($ = void 0), m = !0, b = 0; b < U.length; b++) {
                    var T = U[b],
                      V = T.width;
                    if ($ === void 0) $ = V;
                    else if ($ !== V) {
                      m = !1;
                      break;
                    }
                    if (((V = T.height), y === void 0)) y = V;
                    else if (y !== V) {
                      m = !1;
                      break;
                    }
                    (delete T.width,
                      delete T.height,
                      T.transform === "none" && delete T.transform);
                  }
                  m &&
                    $ !== void 0 &&
                    y !== void 0 &&
                    (j.setKeyframes(U),
                    (m = getComputedStyle(j.target, j.pseudoElement)),
                    m.width !== $ || m.height !== y) &&
                    ((m = U[0]),
                    (m.width = $),
                    (m.height = y),
                    (m = U[U.length - 1]),
                    (m.width = $),
                    (m.height = y),
                    j.setKeyframes(U));
                }
              }
              i();
            },
            function (h) {
              d.__reactViewTransition === S && (d.__reactViewTransition = null);
              try {
                if (typeof h == "object" && h !== null)
                  switch (h.name) {
                    case "InvalidStateError":
                      (h.message ===
                        "View transition was skipped because document visibility state is hidden." ||
                        h.message ===
                          "Skipping view transition because document visibility state has become hidden." ||
                        h.message ===
                          "Skipping view transition because viewport size changed." ||
                        h.message ===
                          "Transition was aborted because of invalid state") &&
                        (h = null);
                  }
                h !== null && f(h);
              } finally {
                (a(), n(), i());
              }
            },
          ),
          S.finished.finally(function () {
            for (var h = 0; h < M.length; h++) M[h].cancel();
            (d.__reactViewTransition === S && (d.__reactViewTransition = null),
              o());
          }),
          S
        );
      } catch {
        return (a(), n(), i(), null);
      }
    }
    function Pa(t, l) {
      ((this._scope = document.documentElement),
        (this._selector = "::view-transition-" + t + "(" + l + ")"));
    }
    Pa.prototype.animate = function (t, l) {
      return (
        (l = typeof l == "number" ? { duration: l } : Et({}, l)),
        (l.pseudoElement = this._selector),
        this._scope.animate(t, l)
      );
    };
    Pa.prototype.getAnimations = function () {
      for (
        var t = this._scope,
          l = this._selector,
          e = t.getAnimations({ subtree: !0 }),
          a = [],
          n = 0;
        n < e.length;
        n++
      ) {
        var u = e[n].effect;
        u !== null && u.target === t && u.pseudoElement === l && a.push(e[n]);
      }
      return a;
    };
    Pa.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    };
    function iy(t) {
      return {
        name: t,
        group: new Pa("group", t),
        imagePair: new Pa("image-pair", t),
        old: new Pa("old", t),
        new: new Pa("new", t),
      };
    }
    function Jl(t) {
      ((this._fragmentFiber = t),
        (this._observers = this._eventListeners = null));
    }
    Jl.prototype.addEventListener = function (t, l, e) {
      var a = null,
        n = null;
      if (!(
        e != null &&
        typeof e != "boolean" &&
        ((a = e.signal || null), a !== null && a.aborted)
      )) {
        this._eventListeners === null && (this._eventListeners = []);
        var u = this._eventListeners;
        if (cy(u, t, l, e) === -1) {
          var i = this,
            o = l;
          (e != null &&
            typeof e != "boolean" &&
            e.once === !0 &&
            (o = function (f) {
              (i.removeEventListener(t, l, e),
                typeof l == "function" ? l.call(this, f) : l.handleEvent(f));
            }),
            a !== null &&
              ((n = i.removeEventListener.bind(i, t, l, e)),
              a.addEventListener("abort", n, { once: !0 }),
              (n = a.removeEventListener.bind(a, "abort", n))),
            (a = Mu(e)),
            u.push({
              type: t,
              listener: l,
              optionsOrUseCapture: e,
              attachedListener: o,
              cleanup: n,
            }),
            Dl(this._fragmentFiber.child, !1, rb, t, o, a));
        }
        this._eventListeners = u;
      }
    };
    function rb(t, l, e, a) {
      return (Ft(t).addEventListener(l, e, a), !1);
    }
    Jl.prototype.removeEventListener = function (t, l, e) {
      var a = this._eventListeners;
      if (a !== null && ((l = cy(a, t, l, e)), l !== -1)) {
        var n = a[l];
        e = n.attachedListener;
        var u = n.cleanup;
        ((n = Mu(n.optionsOrUseCapture)),
          Dl(this._fragmentFiber.child, !1, sb, t, e, n),
          a.splice(l, 1),
          u !== null && u());
      }
    };
    function sb(t, l, e, a) {
      return (Ft(t).removeEventListener(l, e, a), !1);
    }
    function Mu(t) {
      return t != null &&
        typeof t != "boolean" &&
        (t.once === !0 || t.signal instanceof AbortSignal)
        ? { capture: t.capture, passive: t.passive }
        : t;
    }
    function fh(t) {
      return t == null
        ? "c=0"
        : typeof t == "boolean"
          ? "c=" + (t ? "1" : "0")
          : "c=" + (t.capture ? "1" : "0");
    }
    function cy(t, l, e, a) {
      if (t.length === 0) return -1;
      a = fh(a);
      for (var n = 0; n < t.length; n++) {
        var u = t[n];
        if (u.type === l && u.listener === e && fh(u.optionsOrUseCapture) === a)
          return n;
      }
      return -1;
    }
    Jl.prototype.dispatchEvent = function (t) {
      var l = mn(this._fragmentFiber);
      if (l === null) return !0;
      l = Ft(l);
      var e = this._eventListeners;
      if ((e !== null && 0 < e.length) || !t.bubbles) {
        var a =
          l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
        if (e)
          for (var n = 0; n < e.length; n++) {
            var u = e[n];
            a.addEventListener(
              u.type,
              u.attachedListener,
              Mu(u.optionsOrUseCapture),
            );
          }
        if ((l.appendChild(a), (t = a.dispatchEvent(t)), e))
          for (n = 0; n < e.length; n++)
            ((u = e[n]),
              a.removeEventListener(
                u.type,
                u.attachedListener,
                Mu(u.optionsOrUseCapture),
              ));
        return (l.removeChild(a), t);
      }
      return l.dispatchEvent(t);
    };
    Jl.prototype.focus = function (t) {
      Dl(this._fragmentFiber.child, !0, oy, t, void 0, void 0);
    };
    function oy(t, l) {
      return t.tag === 6 ? !1 : ((t = Ft(t)), Tb(t, l));
    }
    Jl.prototype.focusLast = function (t) {
      var l = [];
      Dl(this._fragmentFiber.child, !0, gs, l, void 0, void 0);
      for (var e = l.length - 1; 0 <= e && !oy(l[e], t); e--);
    };
    function gs(t, l) {
      return (l.push(t), !1);
    }
    Jl.prototype.blur = function () {
      var t = mn(this._fragmentFiber);
      t !== null &&
        ((t = Ft(t)),
        (t = Ni(t).activeElement),
        t !== null && Dl(this._fragmentFiber.child, !1, db, t, void 0, void 0));
    };
    function db(t, l) {
      return t.tag === 6
        ? !1
        : ((t = Ft(t)), t === l || t.contains(l) ? (l.blur(), !0) : !1);
    }
    Jl.prototype.observeUsing = function (t) {
      (this._observers === null && (this._observers = new Set()),
        this._observers.add(t),
        Dl(this._fragmentFiber.child, !1, hb, t, void 0, void 0));
    };
    function hb(t, l) {
      return (t.tag === 6 || ((t = Ft(t)), l.observe(t)), !1);
    }
    Jl.prototype.unobserveUsing = function (t) {
      var l = this._observers;
      if (l !== null && l.has(t)) {
        (l.delete(t), Dl(this._fragmentFiber.child, !1, mb, t, void 0, void 0));
        for (var e = (l = 0); e < de.length; e++) {
          var a = de[e];
          a.fragmentInstance === this && a.observer === t
            ? t.unobserve(a.instance)
            : (de[l++] = a);
        }
        de.length = l;
      }
    };
    function mb(t, l) {
      return (t.tag === 6 || ((t = Ft(t)), l.unobserve(t)), !1);
    }
    var de = [],
      df = !1;
    function yb(t, l, e) {
      (de.push({ fragmentInstance: t, observer: l, instance: e }),
        df ||
          ((df = !0),
          Eb(function () {
            df = !1;
            var a = de;
            de = [];
            for (var n = 0; n < a.length; n++) {
              var u = a[n];
              u.observer.unobserve(u.instance);
            }
          })));
    }
    Jl.prototype.getClientRects = function () {
      var t = [];
      return (Dl(this._fragmentFiber.child, !1, vb, t, void 0, void 0), t);
    };
    function vb(t, l) {
      if (t.tag === 6) {
        t = t.stateNode;
        var e = t.ownerDocument.createRange();
        (e.selectNodeContents(t), l.push.apply(l, e.getClientRects()));
      } else ((t = Ft(t)), l.push.apply(l, t.getClientRects()));
      return !1;
    }
    Jl.prototype.getRootNode = function (t) {
      var l = mn(this._fragmentFiber);
      return l === null ? this : Ft(l).getRootNode(t);
    };
    Jl.prototype.compareDocumentPosition = function (t) {
      var l = mn(this._fragmentFiber);
      if (l === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var e = [];
      Dl(this._fragmentFiber.child, !1, gs, e, void 0, void 0);
      var a = Ft(l);
      if (e.length === 0) {
        if (((e = a), Q1(this._fragmentFiber))) {
          t: {
            for (l = this._fragmentFiber.return; l !== null;) {
              if (l.tag === 4) {
                l = l.stateNode.containerInfo;
                break t;
              }
              if (l.tag === 3 || l.tag === 5 || l.tag === 27) break;
              l = l.return;
            }
            l = null;
          }
          l != null && (e = l);
        }
        l = this._fragmentFiber;
        var n = (a = e.compareDocumentPosition(t));
        return (
          e === t
            ? (n = Node.DOCUMENT_POSITION_CONTAINS)
            : a & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((e = _h(l)[1]),
              e === null
                ? (n = Node.DOCUMENT_POSITION_PRECEDING)
                : ((t = Ft(e).compareDocumentPosition(t)),
                  (n =
                    t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((l = Ft(e[0])), (n = Ft(e[e.length - 1])));
      var u = Q1(this._fragmentFiber) ? l.parentElement : a;
      if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((a = u.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (u =
          u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var i = l.compareDocumentPosition(t),
        o = n.compareDocumentPosition(t),
        f =
          i & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          o & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (o =
          a &&
          u &&
          i & Node.DOCUMENT_POSITION_FOLLOWING &&
          o & Node.DOCUMENT_POSITION_PRECEDING),
        (l =
          (a && l === t) || (u && n === t) || f || o
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!a && l === t) || (!u && n === t)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : i),
        l & Node.DOCUMENT_POSITION_DISCONNECTED ||
        l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        gb(l, this._fragmentFiber, e[0], e[e.length - 1], t)
          ? l
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    };
    function gb(t, l, e, a, n) {
      var u = Ia(n);
      if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((e = !!u))
          t: {
            for (; u !== null;) {
              if (u.tag === 7 && (u === l || u.alternate === l)) {
                e = !0;
                break t;
              }
              u = u.return;
            }
            e = !1;
          }
        return e;
      }
      if (t & Node.DOCUMENT_POSITION_CONTAINS) {
        if (u === null)
          return (
            (u = n.ownerDocument),
            n === u || n === u.documentElement || n === u.body
          );
        t: {
          for (u = l, l = mn(l); u !== null;) {
            if (!(
              (u.tag !== 5 && u.tag !== 3 && u.tag !== 27) ||
              (u !== l && u.alternate !== l)
            )) {
              u = !0;
              break t;
            }
            u = u.return;
          }
          u = !1;
        }
        return u;
      }
      return t & Node.DOCUMENT_POSITION_PRECEDING
        ? ((l = !!u) &&
            !(l = u === e) &&
            ((l = yf(e, u, V1)),
            l === null
              ? (l = !1)
              : (Dl(l, !0, Jv, u, e), (u = Zn), (Zn = null), (l = u !== null))),
          l)
        : t & Node.DOCUMENT_POSITION_FOLLOWING
          ? ((l = !!u) &&
              !(l = u === a) &&
              ((l = yf(a, u, V1)),
              l === null
                ? (l = !1)
                : (Dl(l, !0, Fv, u, a),
                  (u = Zn),
                  (mf = Zn = null),
                  (l = u !== null))),
            l)
          : !1;
    }
    function rh(t, l) {
      var e = t.ownerDocument.createRange();
      (e.selectNodeContents(t),
        (t = e.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + t.left,
          l
            ? window.scrollY + t.top
            : window.scrollY + t.bottom - window.innerHeight,
        ));
    }
    Jl.prototype.scrollIntoView = function (t) {
      if (typeof t == "object") throw Error(O(566));
      var l = [];
      Dl(this._fragmentFiber.child, !1, gs, l, void 0, void 0);
      var e = t !== !1;
      if (l.length === 0) {
        var a = _h(this._fragmentFiber);
        if (
          ((a = e ? a[1] || a[0] || mn(this._fragmentFiber) : a[0] || a[1]),
          a === null)
        )
          return;
        if (a.tag === 6) {
          ((t = Ft(a)), rh(t, e));
          return;
        }
        if (((a = Ft(a)), a.nodeType !== 9)) {
          if (a.nodeType === 11) {
            ((e = "host" in a ? a.host : null),
              e !== null && e.scrollIntoView(t));
            return;
          }
          a.scrollIntoView(t);
        }
      }
      for (a = e ? l.length - 1 : 0; a !== (e ? -1 : l.length);) {
        var n = l[a];
        (n.tag === 6 ? ((n = Ft(n)), rh(n, e)) : Ft(n).scrollIntoView(t),
          (a += e ? -1 : 1));
      }
    };
    function bb(t, l) {
      return ((t = Ft(t)), fy(t, l), !1);
    }
    function fy(t, l) {
      (t.reactFragments == null && (t.reactFragments = new Set()),
        t.reactFragments.add(l));
    }
    function ry(t, l) {
      var e = l._eventListeners;
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var n = e[a];
          t.addEventListener(
            n.type,
            n.attachedListener,
            Mu(n.optionsOrUseCapture),
          );
        }
      t.nodeType !== 3 &&
        ((e = l._observers),
        e !== null &&
          e.forEach(function (u) {
            for (var i = 0, o = 0; o < de.length; o++) {
              var f = de[o];
              (f.fragmentInstance !== l ||
                f.observer !== u ||
                f.instance !== t) &&
                (de[i++] = f);
            }
            ((de.length = i), u.observe(t));
          }),
        fy(t, l));
    }
    function pb(t, l) {
      var e = l._eventListeners;
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var n = e[a];
          t.removeEventListener(
            n.type,
            n.attachedListener,
            Mu(n.optionsOrUseCapture),
          );
        }
      t.nodeType !== 3 &&
        ((e = l._observers),
        e !== null &&
          e.forEach(function (u) {
            typeof u.rootMargin == "string" ? yb(l, u, t) : u.unobserve(t);
          }),
        t.reactFragments != null && t.reactFragments.delete(l));
    }
    function pr(t) {
      var l = t.firstChild;
      for (l && l.nodeType === 10 && (l = l.nextSibling); l;) {
        var e = l;
        switch (((l = l.nextSibling), e.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (pr(e), Uo(e));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (e.rel.toLowerCase() === "stylesheet") continue;
        }
        t.removeChild(e);
      }
    }
    function Sb(t, l, e, a) {
      for (; t.nodeType === 1;) {
        var n = e;
        if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
          if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
        } else if (a) {
          if (!t[wi])
            switch (l) {
              case "meta":
                if (!t.hasAttribute("itemprop")) break;
                return t;
              case "link":
                if (
                  ((u = t.getAttribute("rel")),
                  u === "stylesheet" && t.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  u !== n.rel ||
                  t.getAttribute("href") !==
                    (n.href == null || n.href === "" ? null : n.href) ||
                  t.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin) ||
                  t.getAttribute("title") !== (n.title == null ? null : n.title)
                )
                  break;
                return t;
              case "style":
                if (t.hasAttribute("data-precedence")) break;
                return t;
              case "script":
                if (
                  ((u = t.getAttribute("src")),
                  (u !== (n.src == null ? null : n.src) ||
                    t.getAttribute("type") !==
                      (n.type == null ? null : n.type) ||
                    t.getAttribute("crossorigin") !==
                      (n.crossOrigin == null ? null : n.crossOrigin)) &&
                    u &&
                    t.hasAttribute("async") &&
                    !t.hasAttribute("itemprop"))
                )
                  break;
                return t;
              default:
                return t;
            }
        } else if (l === "input" && t.type === "hidden") {
          var u = n.name == null ? null : "" + n.name;
          if (n.type === "hidden" && t.getAttribute("name") === u) return t;
        } else return t;
        if (((t = ae(t.nextSibling)), t === null)) break;
      }
      return null;
    }
    function Mb(t, l, e) {
      if (l === "") return null;
      for (; t.nodeType !== 3;)
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !e) ||
          ((t = ae(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function sy(t, l) {
      for (; t.nodeType !== 8;)
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !l) ||
          ((t = ae(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function Sr(t) {
      return t.data === "$?" || t.data === "$~";
    }
    function bs(t) {
      return (
        t.data === "$!" ||
        (t.data === "$?" && t.ownerDocument.readyState !== "loading")
      );
    }
    function xb(t, l) {
      var e = t.ownerDocument;
      if (t.data === "$~") t._reactRetry = l;
      else if (t.data !== "$?" || e.readyState !== "loading") l();
      else {
        var a = function () {
          (l(), e.removeEventListener("DOMContentLoaded", a));
        };
        (e.addEventListener("DOMContentLoaded", a), (t._reactRetry = a));
      }
    }
    function ae(t) {
      for (; t != null; t = t.nextSibling) {
        var l = t.nodeType;
        if (l === 1 || l === 3) break;
        if (l === 8) {
          if (
            ((l = t.data),
            l === "$" ||
              l === "$!" ||
              l === "$?" ||
              l === "$~" ||
              l === "&" ||
              l === "F!" ||
              l === "F")
          )
            break;
          if (l === "/$" || l === "/&") return null;
        }
      }
      return t;
    }
    var Mr = null;
    function sh(t) {
      t = t.nextSibling;
      for (var l = 0; t;) {
        if (t.nodeType === 8) {
          var e = t.data;
          if (e === "/$" || e === "/&") {
            if (l === 0) return ae(t.nextSibling);
            l--;
          } else
            (e !== "$" &&
              e !== "$!" &&
              e !== "$?" &&
              e !== "$~" &&
              e !== "&") ||
              l++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function dh(t) {
      t = t.previousSibling;
      for (var l = 0; t;) {
        if (t.nodeType === 8) {
          var e = t.data;
          if (
            e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&"
          ) {
            if (l === 0) return t;
            l--;
          } else (e !== "/$" && e !== "/&") || l++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function Tb(t, l) {
      function e() {
        a = !0;
      }
      if (t.ownerDocument.activeElement === t) return !0;
      var a = !1;
      try {
        (t.ownerDocument.addEventListener("focus", e, !0),
          (t.focus || HTMLElement.prototype.focus).call(t, l));
      } finally {
        t.ownerDocument.removeEventListener("focus", e, !0);
      }
      return a;
    }
    function Eb(t) {
      ih(function () {
        ih(function (l) {
          return t(l);
        });
      });
    }
    function dy(t, l, e) {
      switch (((l = Ni(e)), t)) {
        case "html":
          if (((t = l.documentElement), !t)) throw Error(O(452));
          return t;
        case "head":
          if (((t = l.head), !t)) throw Error(O(453));
          return t;
        case "body":
          if (((t = l.body), !t)) throw Error(O(454));
          return t;
        default:
          throw Error(O(451));
      }
    }
    function hy(t, l, e) {
      for (var a in e) {
        var n = e[a];
        e.hasOwnProperty(a) && n != null && St(t, l, a, null, P5, n);
      }
      (e.dangerouslySetInnerHTML != null && (t.textContent = ""),
        t.onclick === _e && (t.onclick = null),
        Uo(t));
    }
    function hf(t) {
      for (var l = t.attributes; l.length;) t.removeAttributeNode(l[0]);
      Uo(t);
    }
    var ne = new Map(),
      hh = new Set();
    function _i(t) {
      if (typeof t.getRootNode == "function") {
        var l = t.getRootNode();
        if (l.nodeType === 9 || l.nodeType === 11) return l;
      }
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    var la = vt.d;
    vt.d = { f: zb, r: Ob, D: Cb, C: Ab, L: Nb, m: _b, X: Db, S: Rb, M: Hb };
    function zb() {
      var t = la.f(),
        l = Fo();
      return t || l;
    }
    function Ob(t) {
      var l = Cu(t);
      l !== null && l.tag === 5 && l.type === "form" ? Wm(l) : la.r(t);
    }
    var Ru = typeof document > "u" ? null : document;
    function my(t, l, e) {
      var a = Ru;
      if (a && typeof l == "string" && l) {
        var n = te(l);
        ((n = 'link[rel="' + t + '"][href="' + n + '"]'),
          typeof e == "string" && (n += '[crossorigin="' + e + '"]'),
          hh.has(n) ||
            (hh.add(n),
            (t = { rel: t, crossOrigin: e, href: l }),
            a.querySelector(n) === null &&
              ((l = a.createElement("link")),
              sl(l, "link", t),
              el(l),
              a.head.appendChild(l))));
      }
    }
    function Cb(t) {
      (la.D(t), my("dns-prefetch", t, null));
    }
    function Ab(t, l) {
      (la.C(t, l), my("preconnect", t, l));
    }
    function Nb(t, l, e) {
      la.L(t, l, e);
      var a = Ru;
      if (a && t && l) {
        var n = 'link[rel="preload"][as="' + te(l) + '"]';
        l === "image" && e && e.imageSrcSet
          ? ((n += '[imagesrcset="' + te(e.imageSrcSet) + '"]'),
            typeof e.imageSizes == "string" &&
              (n += '[imagesizes="' + te(e.imageSizes) + '"]'))
          : (n += '[href="' + te(t) + '"]');
        var u = n;
        switch (l) {
          case "style":
            u = xu(t);
            break;
          case "script":
            u = Du(t);
        }
        if (!(
          ne.has(u) ||
          ((t = Et(
            {
              rel: "preload",
              href: l === "image" && e && e.imageSrcSet ? void 0 : t,
              as: l,
            },
            e,
          )),
          ne.set(u, t),
          a.querySelector(n) !== null ||
            (l === "style" && a.querySelector(Li(u))) ||
            (l === "script" && a.querySelector(Zi(u))))
        )) {
          var i = a.createElement("link");
          (sl(i, "link", t),
            l === "style" &&
              ((i[co] = !0),
              (i.onload = i.onerror =
                function () {
                  Vh(i);
                })),
            el(i),
            a.head.appendChild(i));
        }
      }
    }
    function _b(t, l) {
      la.m(t, l);
      var e = Ru;
      if (e && t) {
        var a = l && typeof l.as == "string" ? l.as : "script",
          n =
            'link[rel="modulepreload"][as="' +
            te(a) +
            '"][href="' +
            te(t) +
            '"]',
          u = n;
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = Du(t);
        }
        if (
          !ne.has(u) &&
          ((t = Et({ rel: "modulepreload", href: t }, l)),
          ne.set(u, t),
          e.querySelector(n) === null)
        ) {
          switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (e.querySelector(Zi(u))) return;
          }
          ((a = e.createElement("link")),
            sl(a, "link", t),
            el(a),
            e.head.appendChild(a));
        }
      }
    }
    function Rb(t, l, e) {
      la.S(t, l, e);
      var a = Ru;
      if (a && t) {
        var n = au(a).hoistableStyles,
          u = xu(t);
        l = l || "default";
        var i = n.get(u);
        if (!i) {
          var o = { loading: 0, preload: null };
          if ((i = a.querySelector(Li(u)))) o.loading = 5;
          else {
            ((t = Et({ rel: "stylesheet", href: t, "data-precedence": l }, e)),
              (e = ne.get(u)) && ps(t, e));
            var f = (i = a.createElement("link"));
            (el(f),
              sl(f, "link", t),
              (f._p = new Promise(function (d, S) {
                ((f.onload = d), (f.onerror = S));
              })),
              f.addEventListener("load", function () {
                o.loading |= 1;
              }),
              f.addEventListener("error", function () {
                o.loading |= 2;
              }),
              (o.loading |= 4),
              Ic(i, l, a));
          }
          ((i = { type: "stylesheet", instance: i, count: 1, state: o }),
            n.set(u, i));
        }
      }
    }
    function Db(t, l) {
      la.X(t, l);
      var e = Ru;
      if (e && t) {
        var a = au(e).hoistableScripts,
          n = Du(t),
          u = a.get(n);
        u ||
          ((u = e.querySelector(Zi(n))),
          u ||
            ((t = Et({ src: t, async: !0 }, l)),
            (l = ne.get(n)) && Ss(t, l),
            (u = e.createElement("script")),
            el(u),
            sl(u, "link", t),
            e.head.appendChild(u)),
          (u = { type: "script", instance: u, count: 1, state: null }),
          a.set(n, u));
      }
    }
    function Hb(t, l) {
      la.M(t, l);
      var e = Ru;
      if (e && t) {
        var a = au(e).hoistableScripts,
          n = Du(t),
          u = a.get(n);
        u ||
          ((u = e.querySelector(Zi(n))),
          u ||
            ((t = Et({ src: t, async: !0, type: "module" }, l)),
            (l = ne.get(n)) && Ss(t, l),
            (u = e.createElement("script")),
            el(u),
            sl(u, "link", t),
            e.head.appendChild(u)),
          (u = { type: "script", instance: u, count: 1, state: null }),
          a.set(n, u));
      }
    }
    function mh(t, l, e, a) {
      var n = (n = Ea.current) ? _i(n) : null;
      if (!n) throw Error(O(446));
      switch (t) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof e.precedence == "string" && typeof e.href == "string"
            ? ((e = xu(e.href)),
              (l = au(n).hoistableStyles),
              (a = l.get(e)),
              a ||
                ((a = { type: "style", instance: null, count: 0, state: null }),
                l.set(e, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            e.rel === "stylesheet" &&
            typeof e.href == "string" &&
            typeof e.precedence == "string"
          ) {
            t = xu(e.href);
            var u = au(n).hoistableStyles,
              i = u.get(t);
            if (
              (i ||
                ((n = n.ownerDocument || n),
                (i = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                u.set(t, i),
                (u = n.querySelector(Li(t)))
                  ? u._p || ((i.instance = u), (i.state.loading = 5))
                  : ((u = ne.get(t)),
                    u ||
                      ((u = {
                        rel: "preload",
                        as: "style",
                        href: e.href,
                        crossOrigin: e.crossOrigin,
                        integrity: e.integrity,
                        media: e.media,
                        hrefLang: e.hrefLang,
                        referrerPolicy: e.referrerPolicy,
                      }),
                      ne.set(t, u)),
                    Ub(n, t, u, i.state))),
              l && a === null)
            )
              throw Error(O(528, ""));
            return i;
          }
          if (l && a !== null) throw Error(O(529, ""));
          return null;
        case "script":
          return (
            (l = e.async),
            (e = e.src),
            typeof e == "string" &&
            l &&
            typeof l != "function" &&
            typeof l != "symbol"
              ? ((e = Du(e)),
                (l = au(n).hoistableScripts),
                (a = l.get(e)),
                a ||
                  ((a = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  l.set(e, a)),
                a)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(O(444, t));
      }
    }
    function xu(t) {
      return 'href="' + te(t) + '"';
    }
    function Li(t) {
      return 'link[rel="stylesheet"][' + t + "]";
    }
    function yy(t) {
      return Et({}, t, { "data-precedence": t.precedence, precedence: null });
    }
    function Ub(t, l, e, a) {
      if ((l = t.querySelector('link[rel="preload"][as="style"][' + l + "]"))) {
        if (l[co] !== !0) {
          a.loading = 1;
          return;
        }
      } else
        ((l = t.createElement("link")),
          (l[co] = !0),
          (l.onload = l.onerror = Vh.bind(null, l)),
          sl(l, "link", e),
          el(l),
          t.head.appendChild(l));
      ((a.preload = l),
        l.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        l.addEventListener("error", function () {
          return (a.loading |= 2);
        }));
    }
    function Du(t) {
      return '[src="' + te(t) + '"]';
    }
    function Zi(t) {
      return "script[async]" + t;
    }
    function yh(t, l, e) {
      if ((l.count++, l.instance === null))
        switch (l.type) {
          case "style":
            var a = t.querySelector('style[data-href~="' + te(e.href) + '"]');
            if (a) return ((l.instance = a), el(a), a);
            var n = Et({}, e, {
              "data-href": e.href,
              "data-precedence": e.precedence,
              href: null,
              precedence: null,
            });
            return (
              (a = (t.ownerDocument || t).createElement("style")),
              el(a),
              sl(a, "style", n),
              Ic(a, e.precedence, t),
              (l.instance = a)
            );
          case "stylesheet":
            n = xu(e.href);
            var u = t.querySelector(Li(n));
            if (u) return ((l.state.loading |= 4), (l.instance = u), el(u), u);
            ((a = yy(e)),
              (n = ne.get(n)) && ps(a, n),
              (u = (t.ownerDocument || t).createElement("link")),
              el(u));
            var i = u;
            return (
              (i._p = new Promise(function (o, f) {
                ((i.onload = o), (i.onerror = f));
              })),
              sl(u, "link", a),
              (l.state.loading |= 4),
              Ic(u, e.precedence, t),
              (l.instance = u)
            );
          case "script":
            return (
              (u = Du(e.src)),
              (n = t.querySelector(Zi(u)))
                ? ((l.instance = n), el(n), n)
                : ((a = e),
                  (n = ne.get(u)) && ((a = Et({}, e)), Ss(a, n)),
                  (t = t.ownerDocument || t),
                  (n = t.createElement("script")),
                  el(n),
                  sl(n, "link", a),
                  t.head.appendChild(n),
                  (l.instance = n))
            );
          case "void":
            return null;
          default:
            throw Error(O(443, l.type));
        }
      else
        l.type === "stylesheet" &&
          (l.state.loading & 4) === 0 &&
          ((a = l.instance), (l.state.loading |= 4), Ic(a, e.precedence, t));
      return l.instance;
    }
    function Ic(t, l, e) {
      for (
        var a = e.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          n = a.length ? a[a.length - 1] : null,
          u = n,
          i = 0;
        i < a.length;
        i++
      ) {
        var o = a[i];
        if (o.dataset.precedence === l) u = o;
        else if (u !== n) break;
      }
      u
        ? u.parentNode.insertBefore(t, u.nextSibling)
        : ((l = e.nodeType === 9 ? e.head : e),
          l.insertBefore(t, l.firstChild));
    }
    function ps(t, l) {
      (t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
        t.title == null && (t.title = l.title));
    }
    function Ss(t, l) {
      (t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
        t.integrity == null && (t.integrity = l.integrity));
    }
    var Pc = null;
    function vh(t, l, e) {
      if (Pc === null) {
        var a = new Map(),
          n = (Pc = new Map());
        n.set(e, a);
      } else ((n = Pc), (a = n.get(e)), a || ((a = new Map()), n.set(e, a)));
      if (a.has(t)) return a;
      for (
        a.set(t, null), e = e.getElementsByTagName(t), n = 0;
        n < e.length;
        n++
      ) {
        var u = e[n];
        if (
          !(
            u[wi] ||
            u[cl] ||
            (t === "link" && u.getAttribute("rel") === "stylesheet")
          ) &&
          u.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var i = u.getAttribute(l) || "";
          i = t + i;
          var o = a.get(i);
          o ? o.push(u) : a.set(i, [u]);
        }
      }
      return a;
    }
    function xr(t, l, e) {
      ((t = t.ownerDocument || t),
        t.head.insertBefore(
          e,
          l === "title" ? t.querySelector("head > title") : null,
        ));
    }
    function Bb(t, l, e) {
      if (e === 1 || l.itemProp != null) return !1;
      switch (t) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof l.precedence != "string" ||
            typeof l.href != "string" ||
            l.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof l.rel != "string" ||
            typeof l.href != "string" ||
            l.href === "" ||
            l.onLoad ||
            l.onError
          )
            break;
          switch (l.rel) {
            case "stylesheet":
              return (
                (t = l.disabled),
                typeof l.precedence == "string" && t == null
              );
            default:
              return !0;
          }
        case "script":
          if (
            l.async &&
            typeof l.async != "function" &&
            typeof l.async != "symbol" &&
            !l.onLoad &&
            !l.onError &&
            l.src &&
            typeof l.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function gh(t, l) {
      return (
        t === "img" &&
        l.src != null &&
        l.src !== "" &&
        l.onLoad == null &&
        l.loading !== "lazy"
      );
    }
    function vy(t) {
      return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
    }
    function gy(t) {
      return (
        (t.width || 100) *
        (t.height || 100) *
        (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
        0.25
      );
    }
    function bh(t, l) {
      typeof l.decode == "function" &&
        (t.imgCount++,
        l.complete || ((t.imgBytes += gy(l)), t.suspenseyImages.push(l)),
        (t = wb.bind(t)),
        l.decode().then(t, t));
    }
    function Yb(t, l, e, a) {
      if (
        e.type === "stylesheet" &&
        (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
        (e.state.loading & 4) === 0
      ) {
        if (e.instance === null) {
          var n = xu(a.href),
            u = l.querySelector(Li(n));
          if (u) {
            ((l = u._p),
              l !== null &&
                typeof l == "object" &&
                typeof l.then == "function" &&
                (t.count++, (t = Ri.bind(t)), l.then(t, t)),
              (e.state.loading |= 4),
              (e.instance = u),
              el(u));
            return;
          }
          ((u = l.ownerDocument || l),
            (a = yy(a)),
            (n = ne.get(n)) && ps(a, n),
            (u = u.createElement("link")),
            el(u));
          var i = u;
          ((i._p = new Promise(function (o, f) {
            ((i.onload = o), (i.onerror = f));
          })),
            sl(u, "link", a),
            (e.instance = u));
        }
        (t.stylesheets === null && (t.stylesheets = new Map()),
          t.stylesheets.set(e, l),
          (l = e.state.preload) &&
            (e.state.loading & 3) === 0 &&
            (t.count++,
            (e = Ri.bind(t)),
            l.addEventListener("load", e),
            l.addEventListener("error", e)));
      }
    }
    var to = 0;
    function qb(t, l) {
      return (
        t.stylesheets && t.count === 0 && lo(t, t.stylesheets),
        0 < t.count || 0 < t.imgCount
          ? function (e) {
              var a = setTimeout(function () {
                if ((t.stylesheets && lo(t, t.stylesheets), t.unsuspend)) {
                  var u = t.unsuspend;
                  ((t.unsuspend = null), u());
                }
              }, 6e4 + l);
              0 < t.imgBytes && to === 0 && (to = 62500 * lb());
              var n = setTimeout(
                function () {
                  if (
                    ((t.waitingForImages = !1),
                    t.count === 0 &&
                      (t.stylesheets && lo(t, t.stylesheets), t.unsuspend))
                  ) {
                    var u = t.unsuspend;
                    ((t.unsuspend = null), u());
                  }
                },
                (t.imgBytes > to ? 50 : 800) + l,
              );
              return (
                (t.unsuspend = e),
                function () {
                  ((t.unsuspend = null), clearTimeout(a), clearTimeout(n));
                }
              );
            }
          : null
      );
    }
    function by(t) {
      if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
        if (t.stylesheets) lo(t, t.stylesheets);
        else if (t.unsuspend) {
          var l = t.unsuspend;
          ((t.unsuspend = null), l());
        }
      }
    }
    function Ri() {
      (this.count--, by(this));
    }
    function wb() {
      (this.imgCount--, by(this));
    }
    var Ro = null;
    function lo(t, l) {
      ((t.stylesheets = null),
        t.unsuspend !== null &&
          (t.count++,
          (Ro = new Map()),
          l.forEach(Gb, t),
          (Ro = null),
          Ri.call(t)));
    }
    function Gb(t, l) {
      if (!(l.state.loading & 4)) {
        var e = Ro.get(t);
        if (e) var a = e.get(null);
        else {
          ((e = new Map()), Ro.set(t, e));
          for (
            var n = t.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              u = 0;
            u < n.length;
            u++
          ) {
            var i = n[u];
            (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") &&
              (e.set(i.dataset.precedence, i), (a = i));
          }
          a && e.set(null, a);
        }
        ((n = l.instance),
          (i = n.getAttribute("data-precedence")),
          (u = e.get(i) || a),
          u === a && e.set(null, n),
          e.set(i, n),
          this.count++,
          (a = Ri.bind(this)),
          n.addEventListener("load", a),
          n.addEventListener("error", a),
          u
            ? u.parentNode.insertBefore(n, u.nextSibling)
            : ((t = t.nodeType === 9 ? t.head : t),
              t.insertBefore(n, t.firstChild)),
          (l.state.loading |= 4));
      }
    }
    var Tu = {
      $$typeof: Ne,
      Provider: null,
      Consumer: null,
      _currentValue: tn,
      _currentValue2: tn,
      _threadCount: 0,
    };
    function jb(t, l, e, a, n, u, i, o, f) {
      ((this.tag = 1),
        (this.containerInfo = t),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = j0(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = j0(0)),
        (this.hiddenUpdates = j0(null)),
        (this.identifierPrefix = a),
        (this.onUncaughtError = n),
        (this.onCaughtError = u),
        (this.onRecoverableError = i),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = f),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map()));
    }
    function py(t, l, e, a, n, u, i, o, f, d, S, M) {
      return (
        (t = new jb(t, l, e, i, f, d, S, M, o)),
        (l = 1),
        u === !0 && (l |= 24),
        (u = _l(3, null, null, l)),
        (t.current = u),
        (u.stateNode = t),
        (l = jr()),
        l.refCount++,
        (t.pooledCache = l),
        l.refCount++,
        (u.memoizedState = { element: a, isDehydrated: e, cache: l }),
        Vr(u),
        t
      );
    }
    function Sy(t) {
      return t ? ((t = Pn), t) : Pn;
    }
    function My(t, l, e, a, n, u) {
      ((n = Sy(n)),
        a.context === null ? (a.context = n) : (a.pendingContext = n),
        (a = Oa(l)),
        (a.payload = { element: e }),
        (u = u === void 0 ? null : u),
        u !== null && (a.callback = u),
        (e = Ca(t, a, l)),
        e !== null && (Rl(e, t, l), fi(e, t, l)));
    }
    function ph(t, l) {
      if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
        var e = t.retryLane;
        t.retryLane = e !== 0 && e < l ? e : l;
      }
    }
    function Ms(t, l) {
      (ph(t, l), (t = t.alternate) && ph(t, l));
    }
    function xy(t) {
      if (t.tag === 13 || t.tag === 31) {
        var l = gn(t, 67108864);
        (l !== null && Rl(l, t, 67108864), Ms(t, 67108864));
      }
    }
    function Sh(t) {
      if (t.tag === 13 || t.tag === 31) {
        var l = Zl();
        l = Ar(l);
        var e = gn(t, l);
        (e !== null && Rl(e, t, l), Ms(t, l));
      }
    }
    var Eu = !0;
    function Xb(t, l, e, a) {
      var n = k.T;
      k.T = null;
      var u = vt.p;
      try {
        ((vt.p = 2), xs(t, l, e, a));
      } finally {
        ((vt.p = u), (k.T = n));
      }
    }
    function Qb(t, l, e, a) {
      var n = k.T;
      k.T = null;
      var u = vt.p;
      try {
        ((vt.p = 8), xs(t, l, e, a));
      } finally {
        ((vt.p = u), (k.T = n));
      }
    }
    function xs(t, l, e, a) {
      if (Eu) {
        var n = Tr(a);
        if (n === null) (rf(t, l, a, Do, e), Mh(t, a));
        else if (Lb(n, t, l, e, a)) a.stopPropagation();
        else if ((Mh(t, a), l & 4 && -1 < Vb.indexOf(t))) {
          for (; n !== null;) {
            var u = Cu(n);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (
                    ((u = u.stateNode), u.current.memoizedState.isDehydrated)
                  ) {
                    var i = ka(u.pendingLanes);
                    if (i !== 0) {
                      var o = u;
                      for (o.pendingLanes |= 2, o.entangledLanes |= 2; i;) {
                        var f = 1 << (31 - Ll(i));
                        ((o.entanglements[1] |= f), (i &= ~f));
                      }
                      (qe(u), (yt & 6) === 0 && ((Oo = Ql() + 500), Vi(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((o = gn(u, 2)), o !== null && Rl(o, u, 2), Fo(), Ms(u, 2));
              }
            if (((u = Tr(a)), u === null && rf(t, l, a, Do, e), u === n)) break;
            n = u;
          }
          n !== null && a.stopPropagation();
        } else rf(t, l, a, null, e);
      }
    }
    function Tr(t) {
      return ((t = Rr(t)), Ts(t));
    }
    var Do = null;
    function Ts(t) {
      if (((Do = null), (t = Ia(t)), t !== null)) {
        var l = Ui(t);
        if (l === null) t = null;
        else {
          var e = l.tag;
          if (e === 13) {
            if (((t = Ch(l)), t !== null)) return t;
            t = null;
          } else if (e === 31) {
            if (((t = Ah(l)), t !== null)) return t;
            t = null;
          } else if (e === 3) {
            if (l.stateNode.current.memoizedState.isDehydrated)
              return l.tag === 3 ? l.stateNode.containerInfo : null;
            t = null;
          } else l !== t && (t = null);
        }
      }
      return ((Do = t), null);
    }
    function Ty(t) {
      switch (t) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "fullscreenerror":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "resize":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (ag()) {
            case Uh:
              return 2;
            case Bh:
              return 8;
            case io:
            case ng:
              return 32;
            case Yh:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Er = !1,
      Ra = null,
      Da = null,
      Ha = null,
      Di = new Map(),
      Hi = new Map(),
      ga = [],
      Vb =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function Mh(t, l) {
      switch (t) {
        case "focusin":
        case "focusout":
          Ra = null;
          break;
        case "dragenter":
        case "dragleave":
          Da = null;
          break;
        case "mouseover":
        case "mouseout":
          Ha = null;
          break;
        case "pointerover":
        case "pointerout":
          Di.delete(l.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Hi.delete(l.pointerId);
      }
    }
    function Iu(t, l, e, a, n, u) {
      return t === null || t.nativeEvent !== u
        ? ((t = {
            blockedOn: l,
            domEventName: e,
            eventSystemFlags: a,
            nativeEvent: u,
            targetContainers: [n],
          }),
          l !== null && ((l = Cu(l)), l !== null && xy(l)),
          t)
        : ((t.eventSystemFlags |= a),
          (l = t.targetContainers),
          n !== null && l.indexOf(n) === -1 && l.push(n),
          t);
    }
    function Lb(t, l, e, a, n) {
      switch (l) {
        case "focusin":
          return ((Ra = Iu(Ra, t, l, e, a, n)), !0);
        case "dragenter":
          return ((Da = Iu(Da, t, l, e, a, n)), !0);
        case "mouseover":
          return ((Ha = Iu(Ha, t, l, e, a, n)), !0);
        case "pointerover":
          var u = n.pointerId;
          return (Di.set(u, Iu(Di.get(u) || null, t, l, e, a, n)), !0);
        case "gotpointercapture":
          return (
            (u = n.pointerId),
            Hi.set(u, Iu(Hi.get(u) || null, t, l, e, a, n)),
            !0
          );
      }
      return !1;
    }
    function Ey(t) {
      var l = Ia(t.target);
      if (l !== null) {
        var e = Ui(l);
        if (e !== null) {
          if (((l = e.tag), l === 13)) {
            if (((l = Ch(e)), l !== null)) {
              ((t.blockedOn = l),
                J1(t.priority, function () {
                  Sh(e);
                }));
              return;
            }
          } else if (l === 31) {
            if (((l = Ah(e)), l !== null)) {
              ((t.blockedOn = l),
                J1(t.priority, function () {
                  Sh(e);
                }));
              return;
            }
          } else if (
            l === 3 &&
            e.stateNode.current.memoizedState.isDehydrated
          ) {
            t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
            return;
          }
        }
      }
      t.blockedOn = null;
    }
    function eo(t) {
      if (t.blockedOn !== null) return !1;
      for (var l = t.targetContainers; 0 < l.length;) {
        var e = Tr(t.nativeEvent);
        if (e === null) {
          e = t.nativeEvent;
          var a = new e.constructor(e.type, e);
          ((Cf = a), e.target.dispatchEvent(a), (Cf = null));
        } else return ((l = Cu(e)), l !== null && xy(l), (t.blockedOn = e), !1);
        l.shift();
      }
      return !0;
    }
    function xh(t, l, e) {
      eo(t) && e.delete(l);
    }
    function Zb() {
      ((Er = !1),
        Ra !== null && eo(Ra) && (Ra = null),
        Da !== null && eo(Da) && (Da = null),
        Ha !== null && eo(Ha) && (Ha = null),
        Di.forEach(xh),
        Hi.forEach(xh));
    }
    function Yc(t, l) {
      t.blockedOn === l &&
        ((t.blockedOn = null),
        Er ||
          ((Er = !0),
          kt.unstable_scheduleCallback(kt.unstable_NormalPriority, Zb)));
    }
    var qc = null;
    function Th(t) {
      qc !== t &&
        ((qc = t),
        kt.unstable_scheduleCallback(kt.unstable_NormalPriority, function () {
          qc === t && (qc = null);
          for (var l = 0; l < t.length; l += 3) {
            var e = t[l],
              a = t[l + 1],
              n = t[l + 2];
            if (typeof a != "function") {
              if (Ts(a || e) === null) continue;
              break;
            }
            var u = Cu(e);
            u !== null &&
              (t.splice(l, 3),
              (l -= 3),
              Vf(
                u,
                { pending: !0, data: n, method: e.method, action: a },
                a,
                n,
              ));
          }
        }));
    }
    function zu(t) {
      function l(f) {
        return Yc(f, t);
      }
      (Ra !== null && Yc(Ra, t),
        Da !== null && Yc(Da, t),
        Ha !== null && Yc(Ha, t),
        Di.forEach(l),
        Hi.forEach(l));
      for (var e = 0; e < ga.length; e++) {
        var a = ga[e];
        a.blockedOn === t && (a.blockedOn = null);
      }
      for (; 0 < ga.length && ((e = ga[0]), e.blockedOn === null);)
        (Ey(e), e.blockedOn === null && ga.shift());
      if (((e = (t.ownerDocument || t).$$reactFormReplay), e != null))
        for (a = 0; a < e.length; a += 3) {
          var n = e[a],
            u = e[a + 1],
            i = n[Hl] || null;
          if (typeof u == "function") i || Th(e);
          else if (i) {
            var o = null;
            if (u && u.hasAttribute("formAction")) {
              if (((n = u), (i = u[Hl] || null))) o = i.formAction;
              else if (Ts(n) !== null) continue;
            } else o = i.action;
            (typeof o == "function"
              ? (e[a + 1] = o)
              : (e.splice(a, 3), (a -= 3)),
              Th(e));
          }
        }
    }
    function zy() {
      function t(u) {
        u.canIntercept &&
          u.info === "react-transition" &&
          u.intercept({
            handler: function () {
              return new Promise(function (i) {
                return (n = i);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function l() {
        (n !== null && (n(), (n = null)), a || setTimeout(e, 20));
      }
      function e() {
        if (!a && !navigation.transition) {
          var u = navigation.currentEntry;
          u &&
            u.url != null &&
            navigation.navigate(u.url, {
              state: u.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var a = !1,
          n = null;
        return (
          navigation.addEventListener("navigate", t),
          navigation.addEventListener("navigatesuccess", l),
          navigation.addEventListener("navigateerror", l),
          setTimeout(e, 100),
          function () {
            ((a = !0),
              navigation.removeEventListener("navigate", t),
              navigation.removeEventListener("navigatesuccess", l),
              navigation.removeEventListener("navigateerror", l),
              n !== null && (n(), (n = null)));
          }
        );
      }
    }
    function Es(t) {
      this._internalRoot = t;
    }
    Wo.prototype.render = Es.prototype.render = function (t) {
      var l = this._internalRoot;
      if (l === null) throw Error(O(409));
      var e = l.current,
        a = Zl();
      My(e, a, t, l, null, null);
    };
    Wo.prototype.unmount = Es.prototype.unmount = function () {
      var t = this._internalRoot;
      if (t !== null) {
        this._internalRoot = null;
        var l = t.containerInfo;
        (My(t.current, 2, null, t, null, null), Fo(), (l[Ou] = null));
      }
    };
    function Wo(t) {
      this._internalRoot = t;
    }
    Wo.prototype.unstable_scheduleHydration = function (t) {
      if (t) {
        var l = Qh();
        t = { blockedOn: null, target: t, priority: l };
        for (var e = 0; e < ga.length && l !== 0 && l < ga[e].priority; e++);
        (ga.splice(e, 0, t), e === 0 && Ey(t));
      }
    };
    var Eh = zh.version;
    if (Eh !== "19.3.1") throw Error(O(527, Eh, "19.3.1"));
    vt.findDOMNode = function (t) {
      var l = t._reactInternals;
      if (l === void 0)
        throw typeof t.render == "function"
          ? Error(O(188))
          : ((t = Object.keys(t).join(",")), Error(O(268, t)));
      return (
        (t = Kv(l)),
        (t = t !== null ? Nh(t) : null),
        (t = t === null ? null : t.stateNode),
        t
      );
    };
    var Kb = {
      bundleType: 0,
      version: "19.3.1",
      rendererPackageName: "react-dom",
      currentDispatcherRef: k,
      reconcilerVersion: "19.3.1",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((Pu = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Pu.isDisabled && Pu.supportsFiber)
    )
      try {
        ((Bi = Pu.inject(Kb)), (Vl = Pu));
      } catch {}
    var Pu;
    Io.createRoot = function (t, l) {
      if (!Oh(t)) throw Error(O(299));
      var e = !1,
        a = "",
        n = u2,
        u = i2,
        i = c2;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (e = !0),
          l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (n = l.onUncaughtError),
          l.onCaughtError !== void 0 && (u = l.onCaughtError),
          l.onRecoverableError !== void 0 && (i = l.onRecoverableError)),
        (l = py(t, 1, !1, null, null, e, a, null, n, u, i, zy)),
        (t[Ou] = l.current),
        ys(t),
        new Es(l)
      );
    };
    Io.hydrateRoot = function (t, l, e) {
      if (!Oh(t)) throw Error(O(299));
      var a = !1,
        n = "",
        u = u2,
        i = i2,
        o = c2,
        f = null;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (a = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (u = e.onUncaughtError),
          e.onCaughtError !== void 0 && (i = e.onCaughtError),
          e.onRecoverableError !== void 0 && (o = e.onRecoverableError),
          e.formState !== void 0 && (f = e.formState)),
        (l = py(t, 1, !0, l, e ?? null, a, n, f, u, i, o, zy)),
        (l.context = Sy(null)),
        (e = l.current),
        (a = Zl()),
        (a = Ar(a)),
        (n = Oa(a)),
        (n.callback = null),
        Ca(e, n, a),
        (e = a),
        (l.current.lanes = e),
        qi(l, e),
        qe(l),
        (t[Ou] = l.current),
        ys(t),
        new Wo(l)
      );
    };
    Io.version = "19.3.1";
  });
  var Ny = xe((i3, Ay) => {
    "use strict";
    function Cy() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Cy);
        } catch (t) {
          console.error(t);
        }
    }
    (Cy(), (Ay.exports = Oy()));
  });
  var Ry = xe((Po) => {
    "use strict";
    var Jb = Symbol.for("react.transitional.element"),
      Fb = Symbol.for("react.fragment");
    function _y(t, l, e) {
      var a = null;
      if (
        (e !== void 0 && (a = "" + e),
        l.key !== void 0 && (a = "" + l.key),
        "key" in l)
      ) {
        e = {};
        for (var n in l) n !== "key" && (e[n] = l[n]);
      } else e = l;
      return (
        (l = e.ref),
        {
          $$typeof: Jb,
          type: t,
          key: a,
          ref: l !== void 0 ? l : null,
          props: e,
        }
      );
    }
    Po.Fragment = Fb;
    Po.jsx = _y;
    Po.jsxs = _y;
  });
  var pn = xe((o3, Dy) => {
    "use strict";
    Dy.exports = Ry();
  });
  var Yy = fa(Ny());
  var L = fa(yc()),
    Uy = fa(pn());
  function Hy() {
    return {
      mode: "dark",
      bg: { base: "#05070e", elevated: "rgba(18, 22, 34, 0.85)" },
      text: { primary: "#f7f3eb", secondary: "rgba(247, 243, 235, 0.72)" },
      border: { default: "rgba(255, 255, 255, 0.14)" },
    };
  }
  function t0({
    src: t,
    alt: l = "",
    fit: e = "cover",
    width: a,
    height: n,
    ratio: u,
    style: i,
    className: o,
  }) {
    let f = t.startsWith("asset:") ? `./assets/${t.slice(6)}` : t,
      d = {
        display: "block",
        objectFit: e,
        width: a !== void 0 ? (typeof a == "number" ? `${a}px` : a) : "100%",
        height:
          n !== void 0
            ? typeof n == "number"
              ? `${n}px`
              : n
            : u
              ? "auto"
              : "100%",
        ...(u ? { aspectRatio: u } : {}),
        ...i,
      };
    return (0, Uy.jsx)("img", {
      src: f,
      alt: l,
      style: d,
      className: o,
      loading: "lazy",
      decoding: "async",
    });
  }
  var D = fa(pn()),
    ue = [
      {
        id: 0,
        src: "asset:photo-1.jpg",
        ratio: "1500/1043",
        moodHue: 42,
        title: "\u4E07\u76CF\u5929\u706F\u4E4B\u4E0B",
        caption:
          "\u6EE1\u5929\u660E\u706F\u4E0E\u661F\u6D77\u4F5C\u8BC1\uFF0C\u613F\u5C81\u5C81\u5E74\u5E74\u90FD\u5E76\u80A9\u7948\u613F\u3002",
        alt: "\u4E24\u4EBA\u5728\u6EE1\u5929\u98DE\u821E\u7684\u5B54\u660E\u706F\u4E0E\u661F\u7A7A\u4E0B\u5E76\u80A9\u7948\u613F",
        hNorm: 0.19,
        angle: 0,
        radiusMul: 1.06,
      },
      {
        id: 1,
        src: "asset:photo-2.jpg",
        ratio: "1500/1054",
        moodHue: 36,
        title: "\u843D\u65E5\u5FC3\u5F62\u51B0\u6E56",
        caption:
          "\u91D1\u6A58\u8272\u4F59\u6656\u6D12\u5728\u5FC3\u5F62\u51B0\u6C60\u4E0A\uFF0C\u8FDE\u6C34\u91CC\u7684\u9C7C\u90FD\u6E38\u5F97\u5F88\u6162\u3002",
        alt: "\u4E24\u4EBA\u5728\u843D\u65E5\u4F59\u6656\u4E0B\u7684\u5FC3\u5F62\u51B0\u6E56\u65C1\u76F8\u4F34",
        hNorm: 0.24,
        angle: 2.4,
        radiusMul: 1.05,
      },
      {
        id: 2,
        src: "asset:photo-3.jpg",
        ratio: "1500/1000",
        moodHue: 200,
        title: "\u96EA\u539F\u5FC3\u5F62\u51B0\u62F1",
        caption:
          "\u51AC\u65E5\u6696\u9633\u91CC\u7684\u6E29\u67D4\u6478\u5934\uFF0C\u628A\u6574\u4E2A\u96EA\u5B63\u90FD\u6652\u6696\u4E86\u3002",
        alt: "\u96EA\u539F\u6C34\u6676\u5FC3\u5F62\u62F1\u95E8\u4E0B\u7684\u6E29\u67D4\u6478\u5934\u5408\u5F71",
        hNorm: 0.29,
        angle: 4.8,
        radiusMul: 1.04,
      },
      {
        id: 3,
        src: "asset:photo-4.jpg",
        ratio: "1500/1006",
        moodHue: 335,
        title: "\u5F69\u8679\u6CE1\u6CE1\u6E38\u4E50\u56ED",
        caption:
          "\u548C\u4F60\u5728\u4E00\u8D77\u7684\u65F6\u5019\uFF0C\u4E16\u754C\u6C38\u8FDC\u50CF\u6674\u5929\u6E38\u4E50\u56ED\u4E00\u6837\u5FEB\u4E50\u3002",
        alt: "\u4E24\u4EBA\u5728\u5145\u6EE1\u6CE1\u6CE1\u548C\u5F69\u8679\u7684\u6E38\u4E50\u56ED\u91CC\u7684\u5F00\u5FC3\u5408\u5F71",
        hNorm: 0.34,
        angle: 0.9,
        radiusMul: 1.04,
      },
      {
        id: 4,
        src: "asset:photo-5.jpg",
        ratio: "1500/844",
        moodHue: 340,
        title: "\u4E91\u7AEF\u73AB\u7470\u82B1\u96E8",
        caption:
          "\u5728\u4E91\u5C42\u4E4B\u4E0A\u7684\u57CE\u5E02\u5929\u53F0\uFF0C\u628A\u6F2B\u5929\u73AB\u7470\u4E0E\u5FC3\u52A8\u90FD\u6367\u7ED9\u4F60\u3002",
        alt: "\u4E91\u7AEF\u9AD8\u697C\u5929\u53F0\u4E0E\u6F2B\u5929\u7EA2\u73AB\u7470\u82B1\u74E3\u4E2D\u7684\u732E\u82B1\u77AC\u95F4",
        hNorm: 0.39,
        angle: 3.3,
        radiusMul: 1.04,
      },
      {
        id: 5,
        src: "asset:photo-6.jpg",
        ratio: "1500/1125",
        moodHue: 330,
        title: "\u7C89\u6708\u7EA2\u67AB\u6C34\u955C",
        caption:
          "\u5927\u6708\u4EAE\u4E0E\u7EA2\u67AB\u6620\u5728\u6C34\u9762\uFF0C\u4ED9\u5883\u518D\u7F8E\u4E5F\u4E0D\u53CA\u4F60\u5728\u8EAB\u65C1\u3002",
        alt: "\u7C89\u8272\u6EE1\u6708\u4E0E\u7EA2\u67AB\u5012\u6620\u6C34\u9762\u7684\u68A6\u5E7B\u5408\u5F71",
        hNorm: 0.44,
        angle: 5.7,
        radiusMul: 1.04,
      },
      {
        id: 6,
        src: "asset:photo-7.jpg",
        ratio: "1500/752",
        moodHue: 342,
        title: "\u6307\u5C16\u540C\u6B3E\u7EA6\u5B9A",
        caption:
          "\u4E0D\u7BA1\u5728\u8DEF\u4E0A\u8FD8\u662F\u5728\u8EAB\u65C1\uFF0C\u540C\u6B3E\u5BF9\u6212\u6C38\u8FDC\u66FF\u6211\u4EEC\u7275\u7740\u624B\u3002",
        alt: "\u4E24\u4EBA\u7684\u624B\u4F69\u6234\u540C\u6B3E\u60C5\u4FA3\u5BF9\u6212\u7684\u62FC\u56FE\u5408\u5F71",
        hNorm: 0.49,
        angle: 1.8,
        radiusMul: 1.03,
      },
      {
        id: 7,
        src: "asset:photo-8.jpg",
        ratio: "1500/726",
        moodHue: 334,
        title: "\u6211\u4EEC\u7684\u4E24\u53EA\u5C0F\u718A",
        caption:
          "\u4E00\u53EA\u5954\u9A70\u5C0F\u718A\uFF0C\u4E00\u53EA\u7279\u65AF\u62C9\u5C0F\u718A\uFF0C\u4E00\u5BF9\u6210\u53CC\u7684\u53EF\u7231\u966A\u4F34\u3002",
        alt: "\u5954\u9A70\u5C0F\u718A\u4E0E\u7279\u65AF\u62C9\u5C0F\u718A\u60C5\u4FA3\u516C\u4ED4\u62FC\u56FE",
        hNorm: 0.54,
        angle: 4.2,
        radiusMul: 1.03,
      },
      {
        id: 8,
        src: "asset:photo-9.jpg",
        ratio: "1500/1004",
        moodHue: 205,
        title: "\u8DE8\u5E74\u540C\u6B65\u7535\u5F71",
        caption:
          "\u63A5\u4E0B\u6765\u662F\u96EA\u82B1\u3001\u5723\u8BDE\u3001\u65B0\u5E74\uFF0C\u548C\u66F4\u597D\u7684\u6211\u4EEC\u3002",
        alt: "\u8DE8\u5E74\u540C\u6B65\u770B\u75AF\u72C2\u52A8\u7269\u57CE 2 \u7684\u53CC\u57CE\u7535\u5F71\u7968\u62FC\u56FE",
        hNorm: 0.59,
        angle: 0.4,
        radiusMul: 1.03,
      },
      {
        id: 9,
        src: "asset:photo-10.jpg",
        ratio: "1500/843",
        moodHue: 338,
        title: "\u8D5B\u8F66\u7EA2\u6CD5\u62C9\u5229",
        caption:
          "\u54C4\u4F73\u5B9D\u5F00\u5FC3\uFF0C\u6C38\u8FDC\u628A\u6700\u62C9\u98CE\u7684\u504F\u7231\u7559\u7ED9\u4F60\u3002",
        alt: "\u548C\u5E73\u7CBE\u82F1\u6CD5\u62C9\u5229 Roma \u8D5B\u8F66\u7EA2\u8F7D\u5177\u76AE\u80A4\u622A\u56FE",
        hNorm: 0.64,
        angle: 2.8,
        radiusMul: 1.03,
      },
      {
        id: 10,
        src: "asset:photo-11.jpg",
        ratio: "1500/401",
        moodHue: 45,
        title: "\u5973\u7687\u6BBF\u4E0B\u7684 666",
        caption:
          "\u4EEA\u5F0F\u611F\u6EE1\u6EE1\u7684\u4E00\u7B14 666\uFF0C\u613F\u6211\u4EEC\u4E00\u76F4\u987A\u987A\u5229\u5229\u3002",
        alt: "\u5973\u7687\u6BBF\u4E0B\u53D1\u51FA\u7684 666 \u5143\u5FAE\u4FE1\u8F6C\u8D26\u8BB0\u5F55",
        hNorm: 0.69,
        angle: 5.2,
        radiusMul: 1.02,
      },
      {
        id: 11,
        src: "asset:photo-12.jpg",
        ratio: "1500/1035",
        moodHue: 336,
        title: "\u5FC3\u4EEA\u7684\u82CF\u5C14\u5357",
        caption:
          "\u7279\u6B8A\u7684\u65E5\u5B50\uFF0C\u628A\u4F60\u5FC3\u4EEA\u5DF2\u4E45\u7684\u793C\u7269\u4EB2\u624B\u9001\u5230\u4F60\u624B\u91CC\u3002",
        alt: "\u7279\u6B8A\u65E5\u5B50\u8D60\u9001\u82CF\u5C14\u5357\u6012\u568E\u624B\u67AA\u793C\u7269\u7684\u7EAA\u5FF5\u622A\u56FE",
        hNorm: 0.74,
        angle: 1.3,
        radiusMul: 1.02,
      },
      {
        id: 12,
        src: "asset:photo-13.jpg",
        ratio: "1500/666",
        moodHue: 40,
        title: "\u516B\u6708\u7B2C\u4E00\u676F\u5976\u8336",
        caption:
          "\u8FDB\u5165\u65B0\u6708\u4EFD\u7684\u7B2C\u4E00\u4E2A\u751C\uFF0C\u6C38\u8FDC\u4E0D\u4F1A\u7F3A\u5E2D\u3002",
        alt: "\u516B\u6708\u7B2C\u4E00\u676F\u5976\u8336\u7EA2\u5305\u4E0E\u804A\u5929\u622A\u56FE",
        hNorm: 0.79,
        angle: 3.7,
        radiusMul: 1.02,
      },
      {
        id: 13,
        src: "asset:photo-14.jpg",
        ratio: "1500/585",
        moodHue: 38,
        title: "\u7ACB\u79CB\u7B2C\u4E00\u676F\u5976\u8336",
        caption:
          "\u6362\u5B63\u964D\u6E29\u7684\u65F6\u5019\uFF0C\u603B\u6709\u4F60\u60E6\u8BB0\u7740\u9012\u6765\u4E00\u676F\u70ED\u751C\u3002",
        alt: "\u7ACB\u79CB\u7B2C\u4E00\u676F\u5976\u8336\u7EA2\u5305\u4E0E\u804A\u5929\u622A\u56FE",
        hNorm: 0.84,
        angle: 6.1,
        radiusMul: 1.02,
      },
      {
        id: 14,
        src: "asset:photo-15.jpg",
        ratio: "1500/566",
        moodHue: 44,
        title: "520 \xB7 \u7231\u4F60\u54E6",
        caption:
          "\u7B80\u5355\u76F4\u63A5\u7684\u4E00\u53E5\u7231\u4F60\u54E6\uFF0C\u5C31\u662F\u4E00\u6574\u5929\u6700\u597D\u7684\u5FC3\u60C5\u3002",
        alt: "520 \u5143\u8F6C\u8D26\u548C\u7231\u4F60\u54E6\u7684\u804A\u5929\u622A\u56FE",
        hNorm: 0.88,
        angle: 2.2,
        radiusMul: 1.02,
      },
      {
        id: 15,
        src: "asset:photo-16.jpg",
        ratio: "1500/900",
        moodHue: 198,
        title: "\u5341\u4E8C\u6708\u4E0E\u4F60",
        caption:
          "\u8001\u9648\u4E0E\u5AE3\u5B9D\u2014\u2014\u8FD9\u4E2A\u51AC\u5929\uFF0C\u60F3\u548C\u4F60\u4E00\u8D77\u770B\u96EA\uFF0C\u4E5F\u60F3\u548C\u4F60\u4E00\u8D77\u53D8\u8001\u3002",
        alt: "\u5341\u4E8C\u6708\u4E0E\u4F60\u8001\u9648\u4E0E\u5AE3\u5B9D\u7684\u60C5\u4FA3\u7EAA\u5FF5\u5361\u7247",
        hNorm: 0.9,
        angle: 4.6,
        radiusMul: 1.02,
      },
      {
        id: 16,
        src: "asset:photo-17.jpg",
        ratio: "1500/1994",
        moodHue: 210,
        title: "\u51AC\u65E5\u6ED1\u96EA\u88C5\u5907",
        caption:
          "\u6BDB\u8338\u8338\u7684\u65B0\u96EA\u978B\u548C 2125 \u7684\u5BA0\u7231\uFF0C\u51C6\u5907\u4E00\u8D77\u5954\u8D74\u4E0B\u4E00\u573A\u51AC\u65E5\u96EA\u573A\u3002",
        alt: "\u767D\u8272\u6ED1\u96EA\u9774\u793C\u7269\u4E0E 2125 \u5143\u8F6C\u8D26\u8BB0\u5F55\u5408\u5F71",
        hNorm: 0.94,
        angle: 0.7,
        radiusMul: 1.02,
      },
    ],
    zs = {
      aurora: {
        label: "\u6781\u5149\u70AB\u5F69",
        bgTop: "#081026",
        bgMid: "#040816",
        bgBot: "#020309",
        auroraHues: [162, 205, 295],
        ribbons: [322, 190, 48],
        boughBaseHue: 152,
        boughHueSpread: 58,
        jewelHues: [342, 46, 192, 286, 145, 18],
        starHue: 48,
        titleTop: "#ffffff",
        titleMid: "#ffe58f",
        titleBot: "#ff9de2",
      },
      cyber: {
        label: "\u9713\u8679\u5E7B\u5F69",
        bgTop: "#140728",
        bgMid: "#070316",
        bgBot: "#020109",
        auroraHues: [188, 310, 255],
        ribbons: [188, 314, 54],
        boughBaseHue: 176,
        boughHueSpread: 96,
        jewelHues: [186, 316, 52, 266, 150, 355],
        starHue: 186,
        titleTop: "#ffffff",
        titleMid: "#8cf5ff",
        titleBot: "#ff7be5",
      },
      rose: {
        label: "\u68A6\u5E7B\u7C89\u91D1",
        bgTop: "#1f0922",
        bgMid: "#0e0414",
        bgBot: "#040108",
        auroraHues: [336, 40, 288],
        ribbons: [338, 42, 292],
        boughBaseHue: 332,
        boughHueSpread: 44,
        jewelHues: [340, 44, 300, 16, 200, 56],
        starHue: 44,
        titleTop: "#fffdf5",
        titleMid: "#ffd0e8",
        titleBot: "#ffbe6b",
      },
    },
    kb = [
      [392, 0.36],
      [523.25, 0.36],
      [523.25, 0.2],
      [587.33, 0.2],
      [523.25, 0.2],
      [493.88, 0.2],
      [440, 0.38],
      [440, 0.38],
      [440, 0.36],
      [587.33, 0.36],
      [587.33, 0.2],
      [659.25, 0.2],
      [587.33, 0.2],
      [523.25, 0.2],
      [493.88, 0.38],
      [392, 0.38],
      [392, 0.36],
      [659.25, 0.36],
      [659.25, 0.2],
      [698.46, 0.2],
      [659.25, 0.2],
      [587.33, 0.2],
      [523.25, 0.38],
      [440, 0.38],
      [392, 0.2],
      [392, 0.2],
      [440, 0.38],
      [587.33, 0.38],
      [493.88, 0.38],
      [523.25, 0.85],
    ],
    $b = [
      [392, 0.72],
      [440, 0.24],
      [392, 0.48],
      [329.63, 1.35],
      [392, 0.72],
      [440, 0.24],
      [392, 0.48],
      [329.63, 1.35],
      [587.33, 0.96],
      [587.33, 0.48],
      [493.88, 1.35],
      [523.25, 0.96],
      [523.25, 0.48],
      [392, 1.35],
      [440, 0.96],
      [440, 0.48],
      [523.25, 0.72],
      [493.88, 0.24],
      [440, 0.48],
      [392, 0.72],
      [440, 0.24],
      [392, 0.48],
      [329.63, 1.35],
      [440, 0.96],
      [440, 0.48],
      [523.25, 0.72],
      [493.88, 0.24],
      [440, 0.48],
      [392, 0.72],
      [440, 0.24],
      [392, 0.48],
      [329.63, 1.35],
      [587.33, 0.96],
      [587.33, 0.48],
      [698.46, 0.72],
      [587.33, 0.24],
      [493.88, 0.48],
      [523.25, 1.35],
      [659.25, 1.35],
      [523.25, 0.48],
      [392, 0.48],
      [329.63, 0.48],
      [392, 0.72],
      [349.23, 0.24],
      [293.66, 0.48],
      [261.63, 1.9],
      [0, 1.2],
    ],
    ye = [
      {
        emoji: "\u{1F9CB}",
        title: "\u968F\u65F6\u5151\u73B0\u4E00\u676F\u5976\u8336\u5238",
        text: "\u4E0D\u7BA1\u516B\u6708\u8FD8\u662F\u7ACB\u79CB\uFF0C\u53EA\u8981\u5AE3\u5B9D\u60F3\u559D\uFF0C\u8001\u9648\u968F\u65F6\u5B89\u6392\u5230\u4F4D\u3002",
        hue: 42,
        box: ["#ff9ecb", "#e8559a"],
        ribbon: "#ffe08a",
      },
      {
        emoji: "\u{1F3BF}",
        title: "\u51AC\u65E5\u6ED1\u96EA\u4E13\u5C5E\u966A\u4F34\u5238",
        text: "\u7A7F\u4E0A\u65B0\u96EA\u978B\uFF0C\u4E0B\u6B21\u96EA\u573A\u7EE7\u7EED\u4E00\u8D77\u6ED1\u3001\u4E00\u8D77\u770B\u96EA\u3002",
        hue: 200,
        box: ["#8fd8ff", "#3a86d6"],
        ribbon: "#ffffff",
      },
      {
        emoji: "\u{1F451}",
        title: "\u65E0\u6761\u4EF6\u54C4\u4F73\u5B9D\u7279\u6743\u5238",
        text: "\u5973\u7687\u6BBF\u4E0B\u4E13\u5C5E\u7279\u6743\uFF0C\u4E0D\u5F00\u5FC3\u65F6\u51FA\u793A\u6B64\u5238\uFF0C\u7ACB\u523B\u79D2\u54C4\u3002",
        hue: 330,
        box: ["#c9a6ff", "#7b4fd6"],
        ribbon: "#ffd6f0",
      },
      {
        emoji: "\u2744\uFE0F",
        title: "\u5341\u4E8C\u6708\u4E0E\u4F60\u957F\u671F\u6709\u6548\u5238",
        text: "\u8001\u9648 & \u5AE3\u5B9D\u7EC8\u8EAB\u7ED1\u5B9A\uFF1A\u8FD9\u4E2A\u51AC\u5929\u4E00\u8D77\u770B\u96EA\uFF0C\u4EE5\u540E\u6BCF\u4E00\u5E74\u4E00\u8D77\u53D8\u8001\u3002",
        hue: 16,
        box: ["#ff8a7a", "#d23b4a"],
        ribbon: "#ffe9a8",
      },
    ],
    Ki = [
      "\u5AE3\u5B9D",
      "\u5723\u8BDE\u5FEB\u4E50",
      "\u8001\u9648 \u2665 \u5AE3\u5B9D",
    ];
  function Wb(t, l) {
    let e = document.createElement("canvas");
    ((e.width = 440), (e.height = 220));
    let a = e.getContext("2d"),
      n = [];
    if (!a) {
      for (let h = 0; h < l; h++) {
        let v = (h / l) * Math.PI * 2;
        n.push([Math.cos(v) * 110, Math.sin(v) * 80 - 20, 0]);
      }
      return n;
    }
    (a.clearRect(0, 0, e.width, e.height),
      (a.fillStyle = "#ffffff"),
      (a.textAlign = "center"),
      (a.textBaseline = "middle"));
    let u = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", serif',
      i = 132;
    a.font = `700 ${i}px ${u}`;
    let o = a.measureText(t).width;
    (o > 372 &&
      ((i = Math.max(40, Math.floor((i * 372) / o))),
      (a.font = `700 ${i}px ${u}`)),
      a.fillText(t, e.width / 2, e.height / 2 + 6));
    let f = a.getImageData(0, 0, e.width, e.height).data,
      d = [],
      S = 3;
    for (let h = 0; h < e.height; h += S)
      for (let v = 0; v < e.width; v += S) {
        let U = (h * e.width + v) * 4 + 3;
        f[U] > 120 &&
          d.push([(v - e.width / 2) * 0.92, (h - e.height / 2) * 0.92 - 22]);
      }
    if (d.length === 0) {
      for (let h = 0; h < l; h++) {
        let v = (h / l) * Math.PI * 2;
        n.push([Math.cos(v) * 110, Math.sin(v) * 80 - 20, 0]);
      }
      return n;
    }
    let M = Math.floor(l * 0.85);
    for (let h = 0; h < l; h++)
      if (h < M) {
        let v = d[Math.floor((h / M) * d.length)];
        n.push([
          v[0] + (Math.random() - 0.5) * 2.2,
          v[1] + (Math.random() - 0.5) * 2.2,
          (Math.random() - 0.5) * 18,
        ]);
      } else {
        let v = ((h - M) / Math.max(1, l - M)) * Math.PI * 2,
          U = 16 * Math.pow(Math.sin(v), 3) * 10.5,
          j =
            -(
              13 * Math.cos(v) -
              5 * Math.cos(2 * v) -
              2 * Math.cos(3 * v) -
              Math.cos(4 * v)
            ) *
              10.2 -
            28;
        n.push([U, j, Math.sin(v * 2) * 28]);
      }
    return n;
  }
  function ybTilt(t) {
    let l = [-4, 3, -2, 5, -5, 2, 4, -3, 1, -4.5, 3.5, -1.5, 4.5, -3.5, 2.5, -2.5, 5];
    return l[t % l.length];
  }
  function ybIsWide(t) {
    let [l, e] = String(t || "4/3").split("/").map(Number);
    return e > 0 && l / e >= 2;
  }
  function Os() {
    let t = Hy(),
      l = (0, L.useRef)(null),
      e = (0, L.useRef)(null),
      a = (0, L.useRef)([]),
      n = (0, L.useRef)([]),
      u = (0, L.useRef)([]),
      i = (0, L.useRef)([!1, !1, !1, !1]),
      o = (0, L.useRef)("aurora"),
      f = (0, L.useRef)("tree"),
      d = (0, L.useRef)("dark"),
      S = (0, L.useRef)(0),
      M = (0, L.useRef)(1),
      h = (0, L.useRef)(null),
      v = (0, L.useRef)(0),
      U = (0, L.useRef)(null),
      j = (0, L.useRef)(0),
      $ = (0, L.useRef)(null),
      y = (0, L.useRef)(null),
      m = (0, L.useRef)(null),
      b = (0, L.useRef)(null),
      T = (0, L.useRef)(!1),
      V = (0, L.useRef)(null),
      lt = (0, L.useRef)(!1),
      K = (0, L.useRef)(!1),
      F = (0, L.useRef)(0),
      Nt = (0, L.useRef)(null),
      W = (0, L.useRef)(null),
      hl = (0, L.useRef)(null),
      ve = (0, L.useRef)(null),
      Ji = (0, L.useRef)(0),
      [Fi, wy] = (0, L.useState)("aurora"),
      [ki, l0] = (0, L.useState)("tree"),
      [Hu, Cs] = (0, L.useState)("dark"),
      [Uu, As] = (0, L.useState)("off"),
      [Gy, Ns] = (0, L.useState)(!1),
      [Xa, _s] = (0, L.useState)(!1),
      [Sn, e0] = (0, L.useState)(!1),
      [Rs, $i] = (0, L.useState)(0),
      [Fl, Bu] = (0, L.useState)(null),
      [a0, Mn] = (0, L.useState)(!1),
      [xn, Qa] = (0, L.useState)(null),
      [Yu, Ds] = (0, L.useState)(0),
      [jy, qu] = (0, L.useState)(!1),
      [Hs, n0] = (0, L.useState)(""),
      [Xy, Wi] = (0, L.useState)(!1),
      [wu, Qy] = (0, L.useState)(Date.now()),
      [Tn, Vy] = (0, L.useState)(!1),
      [Ly, Ii] = (0, L.useState)(!1),
      [u0, Us] = (0, L.useState)(!1),
      [ybDir, ybSetDir] = (0, L.useState)("jump"),
      [ybZoom, ybSetZoom] = (0, L.useState)(!1),
      /* GB-5 Easter egg: 17 memories unlocked */
      [ybSeen, ybSetSeen] = (0, L.useState)(() => {
        try {
          let N = JSON.parse(
            window.localStorage.getItem("yb_seen_memories_2026") || "[]",
          );
          return new Set(
            Array.isArray(N)
              ? N.filter((Z) => Number.isInteger(Z) && Z >= 0 && Z < 17)
              : [],
          );
        } catch (N) {
          return new Set();
        }
      }),
      [ybEggOpen, ybSetEggOpen] = (0, L.useState)(!1),
      [ybEggAck, ybSetEggAck] = (0, L.useState)(() => {
        try {
          return window.localStorage.getItem("yb_egg_17_ack_2026") === "1";
        } catch (N) {
          return !1;
        }
      });
    let ybEggRef = (0, L.useRef)(!1),
      ybEggCelebrated = (0, L.useRef)(!1);
    let ybHudA = 1,
      ybStrip = (0, L.useRef)(null),
      ybZoomRef = (0, L.useRef)(!1);
    (0, L.useEffect)(() => {
      ybZoomRef.current = ybZoom;
    }, [ybZoom]);
    (0, L.useEffect)(() => {
      if (xn === null) ybSetZoom(!1);
    }, [xn]);
    /* GB-5 Easter egg: remember every photo that is opened or navigated to */
    (0, L.useEffect)(() => {
      if (xn === null || !ue[xn]) return;
      let N = ue[xn].id;
      ybSetSeen((Z) => {
        if (Z.has(N)) return Z;
        let c = new Set(Z);
        c.add(N);
        try {
          window.localStorage.setItem(
            "yb_seen_memories_2026",
            JSON.stringify([...c]),
          );
        } catch (R) {}
        return c;
      });
    }, [xn]);
    (0, L.useEffect)(() => {
      ybEggRef.current = ybEggOpen;
    }, [ybEggOpen]);
    /* GB-5 Easter egg: once all 17 are seen, open the whisper card only when no
       photo card / tour / gift / letter is open, so two modals never overlap. */
    (0, L.useEffect)(() => {
      if (
        ybSeen.size >= ue.length &&
        !ybEggAck &&
        !ybEggCelebrated.current &&
        xn === null &&
        !Xa &&
        Fl === null &&
        !a0
      ) {
        let N = window.setTimeout(() => {
          ((ybEggCelebrated.current = !0),
            ybSetEggOpen(!0),
            U.current && U.current(!0),
            _t(1046.5),
            window.setTimeout(() => _t(1318.5), 120),
            window.setTimeout(() => _t(1567.98), 240),
            window.setTimeout(() => _t(2093), 360));
        }, 450);
        return () => window.clearTimeout(N);
      }
    }, [ybSeen, ybEggAck, xn, Xa, Fl, a0]);
    let ybEggCelebrate = () => {
        (U.current && U.current(!0),
          _t(1318.5),
          window.setTimeout(() => _t(1567.98), 110),
          window.setTimeout(() => _t(2093), 220));
      },
      ybEggClose = () => {
        (ybSetEggOpen(!1),
          ybSetEggAck(!0),
          (ybEggCelebrated.current = !0),
          ybEggCelebrate(),
          (() => {
            try {
              window.localStorage.setItem("yb_egg_17_ack_2026", "1");
            } catch (N) {}
          })());
      },
      ybEggReopen = () => {
        (ybSetEggOpen(!0), ybEggCelebrate());
      },
      ybEggPending = ybSeen.size >= ue.length && !ybEggAck;
    (0, L.useEffect)(() => {
      let N = ybStrip.current;
      if (!N || xn === null) return;
      let Z = N.querySelector('[data-yb-active="1"]');
      if (!Z) return;
      let c = Z.offsetLeft - (N.clientWidth - Z.offsetWidth) / 2;
      try {
        N.scrollTo({ left: Math.max(0, c), behavior: "smooth" });
      } catch (R) {
        N.scrollLeft = Math.max(0, c);
      }
    }, [xn, Ly]);
    ((0, L.useEffect)(() => {
      o.current = Fi;
    }, [Fi]),
      (0, L.useEffect)(() => {
        f.current = ki;
      }, [ki]),
      (0, L.useEffect)(() => {
        j.current = Yu;
      }, [Yu]),
      (0, L.useEffect)(() => {
        m.current = () => Wi(!0);
        let N = window.setInterval(() => Qy(Date.now()), 1e3);
        return () => window.clearInterval(N);
      }, []),
      (0, L.useEffect)(() => {
        d.current = Hu;
      }, [Hu]),
      (0, L.useEffect)(() => {
        h.current = xn;
      }, [xn]),
      (0, L.useEffect)(() => {
        T.current = a0;
      }, [a0]),
      (0, L.useEffect)(() => {
        V.current = Fl;
      }, [Fl]),
      (0, L.useEffect)(() => {
        lt.current = Xa;
      }, [Xa]),
      (0, L.useEffect)(() => {
        K.current = Tn;
      }, [Tn]));
    let Va = () => {
        let N = window.AudioContext || window.webkitAudioContext;
        return N
          ? (hl.current || (hl.current = new N()),
            hl.current.state === "suspended" &&
              hl.current.resume().catch(() => {}),
            hl.current)
          : null;
      },
      _t = (N) => {
        let Z = hl.current;
        if (!Z || Z.state !== "running") return;
        let c = Z.currentTime,
          R = Z.createOscillator(),
          X = Z.createGain();
        ((R.type = "sine"),
          R.frequency.setValueAtTime(N, c),
          X.gain.setValueAtTime(1e-4, c),
          X.gain.exponentialRampToValueAtTime(0.08, c + 0.012),
          X.gain.exponentialRampToValueAtTime(1e-4, c + 0.55),
          R.connect(X),
          X.connect(Z.destination),
          R.start(c),
          R.stop(c + 0.6));
      };
    ((0, L.useEffect)(() => {
      if (Uu === "off") {
        ve.current !== null &&
          (window.clearTimeout(ve.current), (ve.current = null));
        return;
      }
      let N = Va();
      if (!N) return;
      let Z = !1;
      Ji.current = 0;
      let c = () => {
        if (Z || !hl.current) return;
        let R = Uu === "silent" ? $b : kb,
          [X, $t] = R[Ji.current % R.length];
        if (((Ji.current += 1), X <= 0)) {
          ((Ji.current += 1), (ve.current = window.setTimeout(c, $t * 1e3)));
          return;
        }
        F.current = 1;
        let Zt = N.currentTime,
          Gt = N.createOscillator(),
          Ul = N.createOscillator(),
          Bt = N.createGain(),
          Wt = N.createGain();
        ((Gt.type = "sine"),
          Gt.frequency.setValueAtTime(X, Zt),
          (Ul.type = "triangle"),
          Ul.frequency.setValueAtTime(X * 2, Zt),
          Bt.gain.setValueAtTime(1e-4, Zt),
          Bt.gain.exponentialRampToValueAtTime(0.085, Zt + 0.015),
          Bt.gain.exponentialRampToValueAtTime(1e-4, Zt + $t * 2.2),
          Wt.gain.setValueAtTime(0.22, Zt),
          Gt.connect(Bt),
          Ul.connect(Wt),
          Wt.connect(Bt),
          Bt.connect(N.destination),
          Gt.start(Zt),
          Ul.start(Zt),
          Gt.stop(Zt + $t * 2.3),
          Ul.stop(Zt + $t * 2.3),
          (ve.current = window.setTimeout(c, $t * 1e3)));
      };
      return (
        c(),
        () => {
          ((Z = !0),
            ve.current !== null &&
              (window.clearTimeout(ve.current), (ve.current = null)));
        }
      );
    }, [Uu]),
      (0, L.useEffect)(() => {
        let N = l.current,
          Z = e.current;
        if (!N || !Z) return;
        let c = Z.getContext("2d", { alpha: !1 });
        if (!c) return;
        let R = 1,
          X = 1,
          $t = Math.min(window.devicePixelRatio || 1, 3),
          Zt = 0,
          Gt = () => {
            let g = N.getBoundingClientRect();
            ((R = Math.max(1, Math.floor(g.width))),
              (X = Math.max(1, Math.floor(g.height))),
              ($t = Math.min(window.devicePixelRatio || 1, 3)),
              (Z.width = Math.round(R * $t)),
              (Z.height = Math.round(X * $t)),
              c.setTransform($t, 0, 0, $t, 0, 0));
          };
        Gt();
        let Ul = new ResizeObserver(Gt);
        (Ul.observe(N), window.addEventListener("resize", Gt));
        let Bt = 350,
          Wt = 148,
          It = -205,
          On = It + Bt,
          La = On + 26,
          ws = [];
        for (let g = 0; g < 150; g++)
          ws.push({
            x: Math.random(),
            y: Math.random() * 0.72,
            r: Math.random() * 1.15 + 0.35,
            phase: Math.random() * Math.PI * 2,
            speed: 0.02 + Math.random() * 0.04,
            hue: Math.random() * 360,
          });
        let c0 = [];
        for (let g = 0; g < 18; g++)
          c0.push({
            x: Math.random(),
            y: Math.random(),
            r: 18 + Math.random() * 44,
            vx: (Math.random() - 0.5) * 25e-5,
            vy: -(1e-4 + Math.random() * 28e-5),
            hueOffset: Math.random() * 360,
            alpha: 0.03 + Math.random() * 0.055,
            phase: Math.random() * Math.PI * 2,
          });
        let iv = 1780,
          o0 = Ki.map((g) => Wb(g, iv)),
          tc = o0[0],
          f0 = 0,
          r0 = [],
          Gs = 10;
        for (let g = 0; g < Gs; g++) {
          let w = 0.05 + ((g + 0.45) / Gs) * 0.9,
            B = It + w * Bt,
            G = w * Wt * (0.95 + 0.1 * Math.sin(g * 1.35)),
            J = Math.round(9 + g * 2.1),
            nt = g * 0.57;
          for (let dt = 0; dt < J; dt++) {
            let bt = (dt / J) * Math.PI * 2 + nt + (Math.random() - 0.5) * 0.18,
              ml = G * (0.9 + Math.random() * 0.18);
            r0.push({
              tier: g,
              hNorm: w,
              angle: bt,
              innerR: ml * (0.2 + Math.random() * 0.12),
              outerR: ml,
              y: B + (Math.random() - 0.5) * 9,
              droop: 9 + w * 22 + Math.random() * 6,
              width: 14 + w * 22 + Math.random() * 5,
              shade: 0.8 + Math.random() * 0.35,
              snow: 0.48 + Math.random() * 0.52,
              phase: Math.random() * Math.PI * 2,
            });
          }
        }
        let s0 = [];
        for (let g = 0; g < 42; g++) {
          let _ = 0.13 + (g / 42) * 0.81,
            w = g * 2.39996 + (Math.random() - 0.5) * 0.25,
            B = _ * Wt * (0.96 + (g % 3) * 0.045);
          s0.push({
            hNorm: _,
            angle: w,
            r: B,
            y: It + _ * Bt + 8 + (Math.random() - 0.5) * 8,
            radius: 4.6 + Math.random() * 2.6,
            colorIdx: g % 5,
            phase: Math.random() * Math.PI * 2,
          });
        }
        let d0 = [],
          cv = ["cane", "bow", "snow"];
        for (let g = 0; g < 21; g++) {
          let _ = 0.15 + ((g + 0.5) / 21) * 0.78,
            w = g * 2.39996 + 1.2 + (Math.random() - 0.5) * 0.3;
          d0.push({
            kind: cv[g % 3],
            hNorm: _,
            angle: w,
            r: _ * Wt * (1 + (g % 2) * 0.05),
            y: It + _ * Bt + 10 + (Math.random() - 0.5) * 6,
            size: 5.2 + Math.random() * 1.8,
            phase: Math.random() * Math.PI * 2,
            gold: g % 2 === 0,
          });
        }
        let ge = 0,
          ce = 0,
          h0 = 0,
          m0 = 0,
          js = !1,
          Xs = (g) => {
            try {
              if (
                g.gamma === null ||
                g.beta === null ||
                g.gamma === void 0 ||
                g.beta === void 0
              )
                return;
              js = !0;
              let _ = Math.max(-1, Math.min(1, g.gamma / 30)),
                w = Math.max(-1, Math.min(1, (g.beta - 45) / 30));
              ((h0 = _ * 18), (m0 = w * 12));
            } catch {}
          };
        try {
          window.addEventListener("deviceorientation", Xs);
        } catch {}
        let Za = [],
          ea = [],
          y0 = (g, _, w = 2, B = !1) => {
            for (let G = 0; G < w; G++)
              (Za.length > 150 && Za.shift(),
                Za.push({
                  x: g + (Math.random() - 0.5) * (B ? 18 : 6),
                  y: _ + (Math.random() - 0.5) * (B ? 12 : 6),
                  vx: (Math.random() - 0.5) * (B ? 0.9 : 1.1),
                  vy: B
                    ? -(0.9 + Math.random() * 1.8)
                    : -0.3 + Math.random() * 0.8,
                  size: B ? 1.4 + Math.random() * 2 : 1 + Math.random() * 1.5,
                  life: 1,
                  decay: B
                    ? 0.012 + Math.random() * 0.008
                    : 0.025 + Math.random() * 0.018,
                  hue: B
                    ? 38 + Math.random() * 18
                    : Math.random() < 0.55
                      ? 335 + Math.random() * 20
                      : Math.random() < 0.5
                        ? 44
                        : 198,
                }));
          };
        Nt.current = () => {
          for (let g = 0; g < 65; g++) {
            let _ = R * (0.18 + Math.random() * 0.64),
              w = X * (0.34 + Math.random() * 0.16);
            y0(_, w, 1, !0);
          }
        };
        let we = [],
          lc = () => {
            let g = Math.random() * Math.PI * 2,
              _ = 240 + Math.random() * 320;
            return {
              x: Math.cos(g) * _,
              y: (Math.random() - 0.5) * 420,
              z: Math.sin(g) * _,
            };
          },
          ec = 0;
        for (let g = 0; g < 1380; g++) {
          let _ = Math.pow(Math.random(), 0.76),
            w = It + _ * Bt,
            B = 1 + 0.17 * Math.sin(_ * Math.PI * 13),
            G = _ * Wt * B,
            J = 0.55 + 0.45 * Math.pow(Math.random(), 0.45),
            nt = G * J,
            dt = Math.random() * Math.PI * 2,
            bt = lc(),
            ml = tc[ec++];
          we.push({
            kind: "bough",
            hNorm: _,
            x: bt.x,
            y: bt.y,
            z: bt.z,
            treeX: Math.cos(dt) * nt,
            treeY: w,
            treeZ: Math.sin(dt) * nt,
            nameX: ml[0],
            nameY: ml[1],
            nameZ: ml[2],
            size: 0.9 + Math.random() * 1.35,
            hueOffset: _ * 1.1 + Math.random() * 0.35,
            sat: 92,
            light: J > 0.86 ? 70 : 48 + Math.random() * 16,
            phase: Math.random() * Math.PI * 2,
            sparkle: J > 0.92 && Math.random() < 0.26,
            speed: 0.05 + Math.random() * 0.045,
          });
        }
        for (let g = 0; g < 130; g++) {
          let _ = 0.08 + Math.random() * 0.89,
            w = It + _ * Bt,
            B = 1 + 0.15 * Math.sin(_ * Math.PI * 13),
            G = _ * Wt * B * (0.94 + Math.random() * 0.1),
            J = Math.random() * Math.PI * 2,
            nt = lc(),
            dt = tc[ec++];
          we.push({
            kind: "jewel",
            hNorm: _,
            x: nt.x,
            y: nt.y,
            z: nt.z,
            treeX: Math.cos(J) * G,
            treeY: w,
            treeZ: Math.sin(J) * G,
            nameX: dt[0],
            nameY: dt[1],
            nameZ: dt[2],
            size: 2.3 + Math.random() * 1.8,
            hueOffset: g,
            sat: 100,
            light: 66,
            phase: Math.random() * Math.PI * 2,
            sparkle: g % 2 === 0,
            speed: 0.055 + Math.random() * 0.04,
          });
        }
        for (let g = 0; g < 110; g++) {
          let _ = Math.random(),
            w = It - 25 + _ * (Bt + 55),
            B = (_ * Wt + 26) * (0.95 + Math.random() * 0.45),
            G = Math.random() * Math.PI * 2,
            J = lc(),
            nt = tc[ec++];
          we.push({
            kind: "dust",
            hNorm: _,
            x: J.x,
            y: J.y,
            z: J.z,
            treeX: Math.cos(G) * B,
            treeY: w,
            treeZ: Math.sin(G) * B,
            nameX: nt[0],
            nameY: nt[1],
            nameZ: nt[2],
            size: 0.9 + Math.random() * 1.2,
            hueOffset: g * 19,
            sat: 100,
            light: 80,
            phase: Math.random() * Math.PI * 2,
            sparkle: !0,
            speed: 0.045 + Math.random() * 0.04,
          });
        }
        for (let g = 0; g < 160; g++) {
          let w = 68 + (g % 3) * 48 + (Math.random() - 0.5) * 12,
            B = Math.random() * Math.PI * 2,
            G = lc(),
            J = tc[ec++];
          we.push({
            kind: "base",
            hNorm: 1,
            x: G.x,
            y: G.y,
            z: G.z,
            treeX: Math.cos(B) * w,
            treeY: La + (Math.random() - 0.5) * 3,
            treeZ: Math.sin(B) * w,
            nameX: J[0],
            nameY: J[1],
            nameZ: J[2],
            size: 1 + Math.random() * 1.1,
            hueOffset: (B / (Math.PI * 2)) * 360,
            sat: 100,
            light: 68,
            phase: Math.random() * Math.PI * 2,
            sparkle: !1,
            speed: 0.055 + Math.random() * 0.04,
          });
        }
        let Qs = [];
        for (let g = 0; g < 90; g++)
          Qs.push({
            x: Math.random() * R,
            y: Math.random() * X,
            size:
              g < 24 ? 2.8 + Math.random() * 2.6 : 0.8 + Math.random() * 1.3,
            vy: 0.4 + Math.random() * 0.9,
            vx: (Math.random() - 0.5) * 0.35,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 0.02,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.5 + Math.random() * 0.45,
            crystalline: g < 24,
          });
        let Vs = [];
        for (let g = 0; g < 140; g++)
          Vs.push({
            x: Math.random() * R,
            y: Math.random() * X,
            size:
              g < 40 ? 2.6 + Math.random() * 2.6 : 0.9 + Math.random() * 1.4,
            vy: 0.8 + Math.random() * 1.4,
            vx: (Math.random() - 0.5) * 0.8,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 0.03,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.55 + Math.random() * 0.45,
            crystalline: g < 40,
          });
        let Ls = [];
        for (let g = 0; g < 80; g++)
          Ls.push({
            x: Math.random() * R,
            y: Math.random() * X,
            size:
              g < 22 ? 3.2 + Math.random() * 2.8 : 0.9 + Math.random() * 1.2,
            vy: 0.42 + Math.random() * 1,
            vx: (Math.random() - 0.5) * 0.35,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 0.02,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.45 + Math.random() * 0.5,
            crystalline: g < 22,
          });
        let Cn = [],
          Zs = 1.6,
          aa = [],
          Ka = [],
          be = (g, _, w = 1) => {
            let B = Math.random() * 360,
              G = Math.round(52 * w);
            for (let J = 0; J < G; J++) {
              let nt = (Math.PI * 2 * J) / G + (Math.random() - 0.5) * 0.14,
                dt = (1.6 + Math.random() * 4.4) * (0.75 + w * 0.45),
                bt = (B + (J % 4) * 52 + Math.random() * 18) % 360;
              aa.push({
                x: g,
                y: _,
                px: g,
                py: _,
                vx: Math.cos(nt) * dt,
                vy: Math.sin(nt) * dt - 0.7,
                life: 1,
                decay: (0.014 + Math.random() * 0.012) / Math.sqrt(w),
                size: (1.4 + Math.random() * 1.6) * Math.min(1.4, w),
                hue: bt,
              });
            }
            if (w >= 1.5) {
              for (let J = 0; J < 42; J++) {
                let nt = (J / 42) * Math.PI * 2,
                  dt = 16 * Math.pow(Math.sin(nt), 3) * 0.24,
                  bt =
                    -(
                      13 * Math.cos(nt) -
                      5 * Math.cos(2 * nt) -
                      2 * Math.cos(3 * nt) -
                      Math.cos(4 * nt)
                    ) * 0.24;
                aa.push({
                  x: g,
                  y: _,
                  px: g,
                  py: _,
                  vx: dt,
                  vy: bt - 0.4,
                  life: 1,
                  decay: 0.011,
                  size: 2,
                  hue: (B + 320) % 360,
                });
              }
              Ka.push({ x: g, y: _, r: 6, maxR: 130 * w, life: 1, hue: B });
            }
          },
          Ks = (g, _) => {
            for (let B = 0; B < 64; B++) {
              let G = (B / 64) * Math.PI * 2,
                J = 16 * Math.pow(Math.sin(G), 3) * 0.3,
                nt =
                  -(
                    13 * Math.cos(G) -
                    5 * Math.cos(2 * G) -
                    2 * Math.cos(3 * G) -
                    Math.cos(4 * G)
                  ) * 0.3;
              aa.push({
                x: g,
                y: _,
                px: g,
                py: _,
                vx: J * (0.96 + Math.random() * 0.1),
                vy: nt * (0.96 + Math.random() * 0.1) - 0.3,
                life: 1,
                decay: 0.0085 + Math.random() * 0.003,
                size: 2.1,
                hue: B % 3 === 0 ? 46 : B % 3 === 1 ? 335 : 348,
              });
            }
            for (let B = 0; B < 26; B++) {
              let G = Math.random() * Math.PI * 2,
                J = 0.8 + Math.random() * 2.6;
              aa.push({
                x: g,
                y: _,
                px: g,
                py: _,
                vx: Math.cos(G) * J,
                vy: Math.sin(G) * J - 1,
                life: 1,
                decay: 0.012 + Math.random() * 0.008,
                size: 1.5,
                hue: Math.random() < 0.5 ? 44 : 330,
              });
            }
            (Ka.push({ x: g, y: _, r: 6, maxR: 120, life: 1, hue: 338 }),
              Ka.push({ x: g, y: _, r: 4, maxR: 70, life: 1, hue: 46 }));
          };
        ((b.current = (g, _, w = 1) => {
          be(g, _, w);
        }),
          (U.current = (g) => {
            let _ = g ? 1.75 : 1.15;
            (be(R * 0.28, X * 0.22, _),
              be(R * 0.72, X * 0.22, _),
              be(R * 0.5, X * 0.18, _));
          }),
          (W.current = () => {
            d.current === "dark" &&
              ((d.current = "igniting"),
              (S.current = 0),
              Cs("igniting"),
              Us(!0),
              Nt.current && Nt.current(),
              window.setTimeout(() => Us(!1), 950),
              Va(),
              As((g) => (g === "off" ? "merry" : g)),
              Ns(!0));
          }));
        let An = 0,
          ju = 0.0065,
          na = 1,
          El = new Map(),
          Js = 0,
          Fs = 1,
          Xu = null,
          v0 = 0,
          Nn = 0,
          _n = !1,
          ac = 0,
          nc = 0,
          g0 = 0,
          ua = 0,
          uc = -1e4,
          ks = -999,
          $s = -999,
          ia = [];
        for (let g = 0; g < 3; g++)
          ia.push({
            x: R * (0.15 + g * 0.34) + (Math.random() - 0.5) * 30,
            y: X * (0.1 + Math.random() * 0.2),
            vx: (Math.random() - 0.5) * 0.08,
            vy: -(0.04 + Math.random() * 0.05),
            size: 7 + Math.random() * 3,
            phase: Math.random() * Math.PI * 2,
            text: "",
            ambient: !0,
            born: 0,
          });
        let ic = [];
        $.current = (g) => {
          if (ia.filter((B) => !B.ambient).length >= 12) {
            let B = ia.findIndex((G) => !G.ambient);
            B >= 0 && ia.splice(B, 1);
          }
          let w = Math.random() < 0.5 ? -1 : 1;
          ia.push({
            x:
              R * 0.5 + w * Math.min(R * 0.3, 130) + (Math.random() - 0.5) * 20,
            y: X * 0.62,
            vx: w * 0.12,
            vy: -0.55,
            size: 17,
            phase: Math.random() * Math.PI * 2,
            text: g.slice(0, 24),
            ambient: !1,
            born: performance.now(),
          });
        };
        let Ws = 0,
          Qu = 0;
        y.current = () => {
          ((Ws = performance.now() + 6e3), (Qu = 1));
          for (let g = 0; g < 16; g++)
            Cn.push({
              x: R * (0.1 + Math.random() * 0.95),
              y: X * (Math.random() * 0.3) - g * 6,
              vx: -(7 + Math.random() * 6),
              vy: 3 + Math.random() * 3,
              len: 80 + Math.random() * 70,
              life: 1,
              hue: [48, 330, 195, 280][g % 4],
            });
        };
        let Rn = { x: -999, y: -999 },
          Dn = [],
          Is = (g) => {
            let _ = Z.getBoundingClientRect(),
              w = g.clientX - _.left,
              B = g.clientY - _.top;
            if ((El.set(g.pointerId, { x: w, y: B }), El.size === 1))
              ((Xu = g.pointerId),
                (v0 = w),
                (Nn = 0),
                (_n = !0),
                (ac = w),
                (nc = B),
                (g0 = performance.now()),
                (ua = 0));
            else if (El.size === 2) {
              ((_n = !1), (ua = 0), (Xu = null));
              let G = Array.from(El.values());
              ((Js = Math.hypot(G[0].x - G[1].x, G[0].y - G[1].y) || 1),
                (Fs = M.current));
            }
          },
          Ps = (g) => {
            let _ = Z.getBoundingClientRect(),
              w = g.clientX - _.left,
              B = g.clientY - _.top;
            if (
              (g.pointerType === "mouse" &&
                !js &&
                El.size === 0 &&
                ((h0 = Math.max(
                  -18,
                  Math.min(18, (w / Math.max(1, R) - 0.5) * 36),
                )),
                (m0 = Math.max(
                  -12,
                  Math.min(12, (B / Math.max(1, X) - 0.5) * 24),
                ))),
              w >= 0 &&
                w <= R &&
                B >= 0 &&
                B <= X &&
                (El.has(g.pointerId) || g.pointerType === "mouse") &&
                (El.has(g.pointerId) || Math.random() < 0.45) &&
                y0(w, B, El.has(g.pointerId) ? 2 : 1, !1),
              !!El.has(g.pointerId))
            ) {
              if ((El.set(g.pointerId, { x: w, y: B }), El.size === 2)) {
                let G = Array.from(El.values()),
                  J = Math.hypot(G[0].x - G[1].x, G[0].y - G[1].y);
                M.current = Math.max(0.7, Math.min(2.25, Fs * (J / Js)));
                return;
              }
              if (Xu === g.pointerId) {
                let G = w - v0;
                ((v0 = w),
                  (Nn += Math.abs(G)),
                  Nn > 10 && ((_n = !1), (ua = 0)),
                  (An += G * 0.01),
                  (ju = G * 0.0024));
              }
            }
          },
          cc = (g) => {
            let _ = Z.getBoundingClientRect(),
              w = g.clientX - _.left,
              B = g.clientY - _.top;
            if ((El.delete(g.pointerId), Xu === g.pointerId)) {
              let G = performance.now() - g0;
              if (d.current === "dark" && Nn < 12) W.current && W.current();
              else if (_n && G >= 280) {
                let J = Math.min(2.2, 1.3 + (G - 280) / 900);
                (be(ac, nc, J), _t(880));
              } else if (
                Nn < 10 &&
                f.current === "tree" &&
                d.current === "lit" &&
                Math.hypot(w - Rn.x, B - Rn.y) < 38
              ) {
                let J = performance.now();
                ((Dn = Dn.filter((nt) => J - nt < 2e3)),
                  Dn.push(J),
                  be(Rn.x, Rn.y, 0.55),
                  Dn.length >= 3
                    ? ((Dn = []),
                      (Qu = 1),
                      y.current && y.current(),
                      [
                        [0.22, 0.3],
                        [0.78, 0.28],
                        [0.5, 0.2],
                        [0.32, 0.52],
                        [0.68, 0.5],
                      ].forEach((dt, bt) => {
                        window.setTimeout(
                          () => {
                            (Ks(R * dt[0], X * dt[1]), _t(880 + bt * 110));
                          },
                          260 + bt * 320,
                        );
                      }),
                      _t(1318.5),
                      m.current && m.current())
                    : _t(Dn.length === 1 ? 987.77 : 1174.66),
                  (uc = -1e4));
              } else if (Nn < 10) {
                let J = performance.now();
                if (
                  J - uc < 300 &&
                  Math.hypot(w - ks, B - $s) < 30 &&
                  d.current !== "dark"
                )
                  (Ks(w, B),
                    _t(987.77),
                    window.setTimeout(() => _t(1318.5), 90),
                    (uc = -1e4));
                else {
                  let dt = R < 520,
                    bt = Math.min(R / (dt ? 360 : 480), X / 680, 1.24) * na,
                    ml = X * (dt ? 0.41 : 0.43),
                    Ol = (560 / 540) * bt,
                    jt = ml + It * Ol,
                    Bl = ml + On * Ol,
                    Yl = (B - jt) / Math.max(1, Bl - jt),
                    bl = Math.max(18, Yl * Wt * Ol * 1.12);
                  if (
                    f.current === "tree" &&
                    d.current === "lit" &&
                    Yl >= 0.04 &&
                    Yl <= 0.98 &&
                    Math.abs(w - R / 2) <= bl
                  ) {
                    let Me = zs[o.current];
                    (ea.push({
                      originH: Yl,
                      radius: 0,
                      life: 1,
                      hue: Me.ribbons[Math.floor(Math.random() * 3)],
                    }),
                      y0(w, B, 10, !1),
                      _t(740 + (1 - Yl) * 460));
                  } else (be(w, B, 1), _t(659.25));
                  ((uc = J), (ks = w), ($s = B));
                }
              }
              ((Xu = null), (_n = !1), (ua = 0));
            }
          },
          t1 = (g) => {
            (g.preventDefault(),
              (M.current = Math.max(
                0.7,
                Math.min(2.25, M.current - g.deltaY * 0.0012),
              )));
          };
        (Z.addEventListener("pointerdown", Is),
          window.addEventListener("pointermove", Ps),
          window.addEventListener("pointerup", cc),
          window.addEventListener("pointercancel", cc),
          Z.addEventListener("wheel", t1, { passive: !1 }));
        let ca = (g, _, w, B, G) => {
            (c.save(),
              (c.globalAlpha = G),
              (c.strokeStyle = B),
              (c.lineWidth = Math.max(0.8, w * 0.14)),
              (c.lineCap = "round"),
              c.beginPath(),
              c.moveTo(g - w, _),
              c.lineTo(g + w, _),
              c.moveTo(g, _ - w),
              c.lineTo(g, _ + w),
              c.stroke(),
              (c.fillStyle = "#ffffff"),
              c.beginPath(),
              c.arc(g, _, Math.max(0.9, w * 0.2), 0, Math.PI * 2),
              c.fill(),
              c.restore());
          },
          b0 = (g) => {
            (c.save(),
              c.translate(g.x, g.y),
              c.rotate(g.rot),
              (c.strokeStyle = `rgba(230, 246, 255, ${g.alpha.toFixed(3)})`),
              (c.lineWidth = 0.9));
            for (let _ = 0; _ < 3; _++) {
              let w = (_ * Math.PI) / 3,
                B = Math.cos(w) * g.size,
                G = Math.sin(w) * g.size;
              (c.beginPath(), c.moveTo(-B, -G), c.lineTo(B, G), c.stroke());
            }
            c.restore();
          },
          ov = (g, _, w) => {
            (c.save(), (c.globalCompositeOperation = "lighter"));
            for (let B = 0; B < 3; B++) {
              let G = (g[B] + Math.sin(_ * 0.3 + B) * 18 + 360) % 360,
                J = X * (0.12 + B * 0.065),
                nt = c.createLinearGradient(0, J - 70, 0, J + 110);
              (nt.addColorStop(0, `hsla(${G}, 95%, 60%, 0)`),
                nt.addColorStop(
                  0.45,
                  `hsla(${G}, 95%, 62%, ${(0.13 * w).toFixed(3)})`,
                ),
                nt.addColorStop(1, `hsla(${(G + 35) % 360}, 95%, 55%, 0)`),
                (c.fillStyle = nt),
                c.beginPath(),
                c.moveTo(0, J + 110));
              let dt = 24;
              for (let bt = 0; bt <= dt; bt++) {
                let ml = (bt / dt) * R,
                  Ol =
                    Math.sin(bt * 0.38 + _ * (0.55 + B * 0.18) + B * 2.1) * 28 +
                    Math.cos(bt * 0.22 - _ * 0.35 + B) * 16;
                c.lineTo(ml, J + Ol - 50);
              }
              (c.lineTo(R, J + 110), c.closePath(), c.fill());
            }
            c.restore();
          },
          fv = (g, _, w, B, G, J, nt) => {
            if (nt <= 0.02) return;
            let dt = 1 + 0.09 * Math.sin(J * 4.2),
              bt = w * dt,
              ml = B * dt;
            (c.save(),
              (c.globalAlpha = nt),
              (c.globalCompositeOperation = "lighter"));
            let Ol = c.createRadialGradient(g, _, 0, g, _, bt * 4);
            (Ol.addColorStop(0, "rgba(255, 255, 255, 0.98)"),
              Ol.addColorStop(0.2, `hsla(${G}, 100%, 74%, 0.78)`),
              Ol.addColorStop(0.55, `hsla(${(G + 45) % 360}, 100%, 62%, 0.24)`),
              Ol.addColorStop(1, "rgba(0, 0, 0, 0)"),
              (c.fillStyle = Ol),
              c.beginPath(),
              c.arc(g, _, bt * 4, 0, Math.PI * 2),
              c.fill(),
              (c.strokeStyle = `hsla(${G}, 100%, 86%, 0.85)`),
              (c.lineWidth = 1.25));
            for (let jt = 0; jt < 8; jt++) {
              let Bl = (jt * Math.PI) / 4 + J * 0.5,
                Yl = jt % 2 === 0 ? bt * 2.4 : bt * 1.45;
              (c.beginPath(),
                c.moveTo(g, _),
                c.lineTo(g + Math.cos(Bl) * Yl, _ + Math.sin(Bl) * Yl),
                c.stroke());
            }
            (c.translate(g, _), c.beginPath());
            for (let jt = 0; jt < 10; jt++) {
              let Bl = jt % 2 === 0 ? bt : ml,
                Yl = (jt * Math.PI) / 5 - Math.PI / 2,
                bl = Math.cos(Yl) * Bl,
                Me = Math.sin(Yl) * Bl;
              jt === 0 ? c.moveTo(bl, Me) : c.lineTo(bl, Me);
            }
            (c.closePath(),
              (c.fillStyle = "#ffffff"),
              c.fill(),
              (c.strokeStyle = `hsl(${G}, 100%, 70%)`),
              (c.lineWidth = 1.4),
              c.stroke(),
              c.restore());
          },
          P = 0,
          zl = 1,
          Kt = 0,
          pe = 335,
          Se = 0,
          oa = (g, _, w) => {
            let B = ((_ - g + 540) % 360) - 180;
            return (g + B * w + 360) % 360;
          },
          l1 = () => {
            P += 0.016;
            let g = zs[o.current],
              _ = f.current === "tree",
              w = Math.max(0, Math.min(o0.length - 1, j.current));
            if (w !== f0) {
              f0 = w;
              let s = o0[f0];
              for (let r = 0; r < we.length; r++) {
                let H = s[r % s.length];
                ((we[r].nameX = H[0]),
                  (we[r].nameY = H[1]),
                  (we[r].nameZ = H[2]));
              }
            }
            ((zl += ((_ ? 1 : 0) - zl) * 0.06),
              (na += (M.current - na) * 0.12));
            let B = h.current;
            if (B !== null && ue[B]) {
              let s = ue[B].moodHue;
              pe = Kt < 0.02 ? s : oa(pe, s, 0.08);
            }
            if (
              ((Kt += ((B !== null ? 1 : 0) - Kt) * 0.05),
              (Se += ((T.current ? 1 : 0) - Se) * 0.05),
              d.current === "igniting" &&
                ((S.current = Math.min(1, S.current + 0.0115)), S.current >= 1))
            ) {
              ((d.current = "lit"), Cs("lit"));
              let s = R < 520,
                r = Math.min(R / (s ? 360 : 480), X / 680, 1.24) * na,
                H = X * (s ? 0.41 : 0.43) + (It - 14) * ((560 / 540) * r);
              (Ka.push({
                x: R / 2,
                y: H,
                r: 8,
                maxR: 220,
                life: 1,
                hue: g.starHue,
              }),
                be(R * 0.28, X * 0.22, 1.35),
                be(R * 0.72, X * 0.22, 1.35),
                be(R * 0.5, H, 1.55));
            }
            let G =
              d.current === "lit"
                ? 1
                : d.current === "igniting"
                  ? S.current
                  : 0;
            F.current *= 0.91;
            let J = F.current,
              nt = 0.45 + 0.55 * G;
            ((ge += (h0 - ge) * 0.055), (ce += (m0 - ce) * 0.055));
            let dt = c.createRadialGradient(
              R * 0.5,
              X * 0.34,
              12,
              R * 0.5,
              X * 0.48,
              Math.max(R, X) * 0.88,
            );
            (dt.addColorStop(0, g.bgTop),
              dt.addColorStop(0.55, g.bgMid),
              dt.addColorStop(1, g.bgBot),
              (c.fillStyle = dt),
              c.fillRect(0, 0, R, X),
              c.save(),
              c.translate(ge * 0.25, ce * 0.25),
              ov(g.auroraHues, P, nt * (1 + J * 0.35)),
              c.restore(),
              c.save(),
              c.translate(ge * 1.35, ce * 1.35),
              (c.globalCompositeOperation = "lighter"));
            for (let s of c0) {
              ((s.x = (s.x + s.vx + 1) % 1), (s.y = (s.y + s.vy + 1) % 1));
              let r = s.x * R,
                H = s.y * X,
                z = 0.7 + 0.3 * Math.sin(P * 1.1 + s.phase),
                C = (s.hueOffset + g.ribbons[0] + P * 10) % 360,
                x = c.createRadialGradient(r, H, 0, r, H, s.r);
              (x.addColorStop(
                0,
                `hsla(${C}, 95%, 72%, ${(s.alpha * z * nt).toFixed(3)})`,
              ),
                x.addColorStop(
                  0.65,
                  `hsla(${C}, 90%, 60%, ${(s.alpha * 0.4 * z * nt).toFixed(3)})`,
                ),
                x.addColorStop(1, "rgba(0, 0, 0, 0)"),
                (c.fillStyle = x),
                c.beginPath(),
                c.arc(r, H, s.r, 0, Math.PI * 2),
                c.fill());
            }
            (c.restore(), c.save(), c.translate(ge * 0.25, ce * 0.25));
            for (let s of ws) {
              s.phase += s.speed;
              let r = 0.22 + 0.72 * (0.5 + 0.5 * Math.sin(s.phase));
              ((c.fillStyle = `hsla(${(s.hue + P * 12) % 360}, 70%, 88%, ${r.toFixed(3)})`),
                c.beginPath(),
                c.arc(s.x * R, s.y * X, s.r, 0, Math.PI * 2),
                c.fill());
            }
            (c.restore(),
              P >= Zs &&
                ((Zs = P + 2.6 + Math.random() * 3.4),
                Cn.push({
                  x: R * (0.25 + Math.random() * 0.75),
                  y: X * (0.04 + Math.random() * 0.24),
                  vx: -(6.5 + Math.random() * 4.5),
                  vy: 2.6 + Math.random() * 2.4,
                  len: 65 + Math.random() * 55,
                  life: 1,
                  hue: g.ribbons[Math.floor(Math.random() * 3)],
                })),
              c.save(),
              (c.globalCompositeOperation = "lighter"));
            for (let s = Cn.length - 1; s >= 0; s--) {
              let r = Cn[s];
              if (
                ((r.x += r.vx), (r.y += r.vy), (r.life -= 0.022), r.life <= 0)
              ) {
                Cn.splice(s, 1);
                continue;
              }
              let H = Math.hypot(r.vx, r.vy) || 1,
                z = r.x - (r.vx / H) * r.len,
                C = r.y - (r.vy / H) * r.len,
                x = c.createLinearGradient(r.x, r.y, z, C);
              (x.addColorStop(0, `rgba(255, 255, 255, ${r.life.toFixed(3)})`),
                x.addColorStop(
                  0.35,
                  `hsla(${r.hue}, 100%, 75%, ${(r.life * 0.7).toFixed(3)})`,
                ),
                x.addColorStop(1, "rgba(255, 255, 255, 0)"),
                (c.strokeStyle = x),
                (c.lineWidth = 1.8),
                (c.lineCap = "round"),
                c.beginPath(),
                c.moveTo(r.x, r.y),
                c.lineTo(z, C),
                c.stroke());
            }
            if (
              (c.restore(),
              El.size === 0 &&
                (h.current === null || lt.current) &&
                V.current === null)
            )
              if (_) {
                let s = lt.current ? 0.0042 : na > 1.18 ? 0.0028 : 0.0065;
                ((An += ju), (ju += (s - ju) * 0.03));
              } else {
                let s =
                  Math.round(An / (Math.PI * 2)) * (Math.PI * 2) +
                  Math.sin(P * 0.8) * 0.14;
                ((An += (s - An) * 0.06), (ju *= 0.9));
              }
            let bt = An + ge * 0.0045,
              ml = Math.cos(bt),
              Ol = Math.sin(bt),
              jt = R < 520,
              Bl = Math.min(R / (jt ? 360 : 480), X / 680, 1.24) * na,
              Yl = 560,
              bl = R / 2 + ge * 0.85,
              Me = X * (jt ? 0.41 : 0.43) + ce * 0.85,
              nl = (s, r, H) => {
                let z = s * ml - H * Ol,
                  C = s * Ol + H * ml,
                  x = C + 540,
                  E = (Yl / x) * Bl;
                return {
                  sx: bl + z * E,
                  sy: Me + (r - C * ce * 0.0012) * E,
                  depth: x,
                  scale: E,
                };
              },
              oc = Me - ce * 0.85 + (La - 34) * Bl * 0.92,
              e1 = (s, r, H, z, C, x) => {
                let A = [];
                for (let q = -20; q <= R + 20; q += 14) {
                  let Q = q / Math.max(1, R),
                    Y =
                      Math.sin(Q * 6.2 + H) * 0.5 +
                      Math.sin(Q * 13.7 + H * 2.3) * 0.3 +
                      Math.sin(Q * 27.1 + H * 0.7) * 0.2,
                    p =
                      Math.pow(Math.abs(Y), 0.8) *
                      r *
                      (0.7 + 0.3 * Math.cos(Q * 3.1 + H));
                  A.push([q, s - p - r * 0.25]);
                }
                ((c.fillStyle = z), c.beginPath(), c.moveTo(-20, s + 40));
                for (let [q, Q] of A) c.lineTo(q, Q);
                if (
                  (c.lineTo(R + 20, s + 40),
                  c.closePath(),
                  c.fill(),
                  (c.strokeStyle = C),
                  (c.lineWidth = 1.1),
                  c.beginPath(),
                  A.forEach(([q, Q], Y) =>
                    Y === 0 ? c.moveTo(q, Q) : c.lineTo(q, Q + 1.2),
                  ),
                  c.stroke(),
                  x)
                ) {
                  (c.save(),
                    (c.globalAlpha = 0.16),
                    c.translate(0, s * 2),
                    c.scale(1, -1),
                    (c.fillStyle = z),
                    c.beginPath(),
                    c.moveTo(-20, s + 40));
                  for (let [q, Q] of A) c.lineTo(q, Q);
                  (c.lineTo(R + 20, s + 40),
                    c.closePath(),
                    c.fill(),
                    c.restore());
                }
              };
            (c.save(), c.translate(ge * 0.45, ce * 0.45));
            let a1 = g.auroraHues[0];
            (e1(
              oc - 4,
              Math.min(70, X * 0.085),
              1.3,
              "rgba(10, 16, 40, 0.78)",
              `hsla(${a1}, 70%, 82%, 0.20)`,
              !1,
            ),
              e1(
                oc + 6,
                Math.min(46, X * 0.058),
                3.9,
                "rgba(6, 11, 30, 0.88)",
                `hsla(${(a1 + 30) % 360}, 60%, 88%, 0.26)`,
                !0,
              ));
            let n1 = [0.08, 0.24, 0.76, 0.92];
            for (let s = 0; s < n1.length; s++) {
              let r = R * n1[s],
                H = oc + 10 + (s % 2) * 3,
                z = (R < 520 ? 16 : 22) * (0.85 + (s % 3) * 0.08),
                C = z * 0.62;
              ((c.fillStyle = "rgba(18, 12, 14, 0.92)"),
                c.fillRect(r - z / 2, H - C, z, C),
                (c.fillStyle = "rgba(210, 228, 248, 0.55)"),
                c.beginPath(),
                c.moveTo(r - z * 0.62, H - C),
                c.lineTo(r, H - C - z * 0.48),
                c.lineTo(r + z * 0.62, H - C),
                c.closePath(),
                c.fill(),
                (c.fillStyle = "rgba(24, 16, 16, 0.95)"),
                c.fillRect(r + z * 0.22, H - C - z * 0.5, z * 0.14, z * 0.32));
              let x = z * 0.26,
                E = 0.8 + 0.2 * Math.sin(P * 2.3 + s * 1.7);
              (c.save(), (c.globalCompositeOperation = "lighter"));
              let A = c.createRadialGradient(
                r - z * 0.12,
                H - C * 0.5,
                0,
                r - z * 0.12,
                H - C * 0.5,
                x * 2.2,
              );
              (A.addColorStop(
                0,
                `rgba(255, 190, 100, ${(0.45 * E).toFixed(3)})`,
              ),
                A.addColorStop(1, "rgba(255, 150, 60, 0)"),
                (c.fillStyle = A),
                c.beginPath(),
                c.arc(r - z * 0.12, H - C * 0.5, x * 2.2, 0, Math.PI * 2),
                c.fill(),
                c.restore(),
                (c.fillStyle = s % 2 === 0 ? "#ffd27a" : "#ff9e44"),
                (c.globalAlpha = 0.85 * E),
                c.fillRect(r - z * 0.12 - x / 2, H - C * 0.5 - x / 2, x, x),
                (c.globalAlpha = 1));
              let q = c.createLinearGradient(0, H, 0, H + C * 2.2);
              (q.addColorStop(
                0,
                `rgba(255, 190, 110, ${(0.26 * E).toFixed(3)})`,
              ),
                q.addColorStop(1, "rgba(255, 170, 90, 0)"),
                (c.fillStyle = q),
                c.fillRect(r - z * 0.12 - x * 0.35, H, x * 0.7, C * 2.2));
              for (let Q = 0; Q < 4; Q++) {
                let Y = (P * 0.18 + Q * 0.25 + s * 0.13) % 1,
                  p = r + z * 0.29 + Math.sin(Y * 6 + s) * 3 + Y * 8,
                  tt = H - C - z * 0.5 - Y * 26;
                ((c.fillStyle = `rgba(220, 228, 245, ${((1 - Y) * 0.16).toFixed(3)})`),
                  c.beginPath(),
                  c.arc(p, tt, 1.6 + Y * 4.5, 0, Math.PI * 2),
                  c.fill());
              }
            }
            (c.restore(), c.save(), c.translate(ge * 0.6, ce * 0.6));
            for (let s = 0; s < 4; s++) {
              let r = oc + 18 + s * (X * 0.035) + Math.sin(P * 0.3 + s) * 3,
                H = ((P * (6 + s * 2.5) + s * 180) % (R + 320)) - 160,
                z = R * (0.42 + s * 0.06),
                C = 12 + s * 4,
                x = c.createRadialGradient(H, r, 0, H, r, z);
              (x.addColorStop(0, "rgba(200, 222, 248, 0.11)"),
                x.addColorStop(0.6, "rgba(180, 206, 240, 0.05)"),
                x.addColorStop(1, "rgba(180, 206, 240, 0)"),
                c.save(),
                c.translate(H, r),
                c.scale(1, C / z),
                (c.fillStyle = x),
                c.beginPath(),
                c.arc(0, 0, z, 0, Math.PI * 2),
                c.fill(),
                c.restore());
            }
            c.restore();
            let u1 = nl(0, La, 0);
            if (zl > 0.05) {
              (c.save(), (c.globalCompositeOperation = "lighter"));
              let s = (0.18 + 0.55 * G) * zl,
                r = [108, 152, 186];
              for (let z = 0; z < r.length; z++) {
                let C = r[z],
                  x = (g.ribbons[z % 3] + P * 24) % 360;
                ((c.strokeStyle = `hsla(${x}, 100%, 72%, ${(s * (z === 1 ? 0.85 : 0.55)).toFixed(3)})`),
                  (c.lineWidth = z === 1 ? 1.4 : 0.95),
                  c.beginPath());
                let E = 72;
                for (let A = 0; A <= E; A++) {
                  let q =
                      (A / E) * Math.PI * 2 + P * (z % 2 === 0 ? 0.25 : -0.35),
                    Q = nl(Math.cos(q) * C, La, Math.sin(q) * C);
                  A === 0 ? c.moveTo(Q.sx, Q.sy) : c.lineTo(Q.sx, Q.sy);
                }
                c.stroke();
              }
              let H = (g.starHue + P * 20) % 360;
              ((c.strokeStyle = `hsla(${H}, 100%, 76%, ${(s * 0.55).toFixed(3)})`),
                (c.lineWidth = 1));
              for (let z = 0; z < 2; z++) {
                c.beginPath();
                for (let C = 0; C <= 3; C++) {
                  let x = (C * Math.PI * 2) / 3 + z * (Math.PI / 3) - P * 0.22,
                    E = nl(Math.cos(x) * 148, La, Math.sin(x) * 148);
                  C === 0 ? c.moveTo(E.sx, E.sy) : c.lineTo(E.sx, E.sy);
                }
                c.stroke();
              }
              c.restore();
            }
            let oe = Math.max(0, Math.min(1, (zl - 0.14) / 0.86));
            for (let s = ea.length - 1; s >= 0; s--)
              ((ea[s].radius += 0.017),
                (ea[s].life -= 0.018),
                ea[s].life <= 0 && ea.splice(s, 1));
            let p0 = (s) => {
              let r = 0;
              for (let H = 0; H < ea.length; H++) {
                let z = ea[H],
                  C = Math.abs(s - (z.originH - z.radius)),
                  x = Math.abs(s - (z.originH + z.radius)),
                  E = Math.min(C, x);
                E < 0.085 && (r = Math.max(r, (1 - E / 0.085) * z.life));
              }
              return r;
            };
            if (oe > 0.02) {
              let s =
                  o.current === "rose"
                    ? 156
                    : o.current === "cyber"
                      ? 168
                      : 148,
                r = Kt > 0.02 ? oa(s, pe, Kt * 0.22) : s,
                H =
                  o.current === "rose"
                    ? [342, 42, 326, 18, 290]
                    : o.current === "cyber"
                      ? [192, 316, 48, 268, 348]
                      : [350, 44, 206, 332, 38],
                z = [{ kind: "trunk", depth: 540 }];
              for (let C = 0; C < r0.length; C++) {
                let x = r0[C],
                  E = Math.sin(P * 1.15 + x.phase) * 1.6,
                  A = Math.cos(x.angle),
                  q = Math.sin(x.angle),
                  Q = nl(A * x.innerR, x.y - 6, q * x.innerR),
                  Y = nl(A * x.outerR + E, x.y + x.droop, q * x.outerR);
                Y.depth <= 20 ||
                  z.push({
                    kind: "frond",
                    depth: (Q.depth + Y.depth) * 0.5,
                    f: x,
                    ix: Q.sx,
                    iy: Q.sy,
                    ox: Y.sx,
                    oy: Y.sy,
                    scale: Y.scale,
                  });
              }
              for (let C = 0; C < s0.length; C++) {
                let x = s0[C],
                  E = nl(Math.cos(x.angle) * x.r, x.y, Math.sin(x.angle) * x.r);
                E.depth <= 20 ||
                  z.push({
                    kind: "bauble",
                    depth: E.depth - 4,
                    b: x,
                    sx: E.sx,
                    sy: E.sy,
                    scale: E.scale,
                  });
              }
              for (let C = 0; C < d0.length; C++) {
                let x = d0[C],
                  E = nl(Math.cos(x.angle) * x.r, x.y, Math.sin(x.angle) * x.r);
                E.depth <= 20 ||
                  z.push({
                    kind: "charm",
                    depth: E.depth - 5,
                    c: x,
                    sx: E.sx,
                    sy: E.sy,
                    scale: E.scale,
                  });
              }
              (z.sort((C, x) => x.depth - C.depth), c.save());
              for (let C = 0; C < z.length; C++) {
                let x = z[C];
                if (x.kind === "trunk") {
                  let E = nl(0, On - 28, 0),
                    A = nl(0, La + 2, 0),
                    q = 13 * E.scale,
                    Q = 22 * A.scale;
                  (c.save(), (c.globalAlpha = oe * 0.55));
                  let Y = c.createRadialGradient(
                    A.sx,
                    A.sy + 2,
                    Q * 0.2,
                    A.sx,
                    A.sy + 2,
                    Q * 3.4,
                  );
                  (Y.addColorStop(0, "rgba(0, 0, 0, 0.72)"),
                    Y.addColorStop(1, "rgba(0, 0, 0, 0)"),
                    (c.fillStyle = Y),
                    c.beginPath(),
                    c.ellipse(
                      A.sx,
                      A.sy + 2,
                      Q * 3.4,
                      Q * 0.95,
                      0,
                      0,
                      Math.PI * 2,
                    ),
                    c.fill(),
                    (c.globalAlpha = oe * (0.62 + 0.38 * G)));
                  let p = c.createLinearGradient(
                    A.sx - Q,
                    A.sy,
                    A.sx + Q,
                    A.sy,
                  );
                  (p.addColorStop(0, "#241309"),
                    p.addColorStop(0.32, "#684026"),
                    p.addColorStop(0.62, "#4a2a17"),
                    p.addColorStop(1, "#221108"),
                    (c.fillStyle = p),
                    c.beginPath(),
                    c.moveTo(E.sx - q, E.sy),
                    c.lineTo(E.sx + q, E.sy),
                    c.lineTo(A.sx + Q, A.sy),
                    c.quadraticCurveTo(
                      A.sx,
                      A.sy + 7 * A.scale,
                      A.sx - Q,
                      A.sy,
                    ),
                    c.closePath(),
                    c.fill(),
                    (c.strokeStyle = "rgba(182, 132, 92, 0.28)"),
                    (c.lineWidth = Math.max(0.8, 1.3 * A.scale)));
                  for (let ht of [-0.35, -0.05, 0.28])
                    (c.beginPath(),
                      c.moveTo(E.sx + q * ht, E.sy + 4),
                      c.lineTo(A.sx + Q * ht, A.sy - 2),
                      c.stroke());
                  let tt = c.createRadialGradient(
                    A.sx,
                    A.sy + 2,
                    Q * 0.4,
                    A.sx,
                    A.sy + 2,
                    Q * 2.1,
                  );
                  (tt.addColorStop(0, "rgba(224, 242, 255, 0.34)"),
                    tt.addColorStop(1, "rgba(224, 242, 255, 0)"),
                    (c.fillStyle = tt),
                    c.beginPath(),
                    c.ellipse(
                      A.sx,
                      A.sy + 2,
                      Q * 2.1,
                      Q * 0.58,
                      0,
                      0,
                      Math.PI * 2,
                    ),
                    c.fill(),
                    c.restore());
                } else if (x.kind === "frond") {
                  let {
                      f: E,
                      ix: A,
                      iy: q,
                      ox: Q,
                      oy: Y,
                      scale: p,
                      depth: tt,
                    } = x,
                    ht =
                      d.current === "lit"
                        ? 1
                        : d.current === "igniting"
                          ? 1 - E.hNorm <= G
                            ? 1
                            : 0.28
                          : 0.26,
                    ft = Math.max(0.22, Math.min(1, (650 - tt) / 290)),
                    rt = p0(E.hNorm),
                    at = Q - A,
                    st = Y - q,
                    Pt = Math.hypot(at, st) || 1,
                    Ht = -st / Pt,
                    Ge = at / Pt,
                    ul = E.width * p * 0.56;
                  c.globalAlpha = oe * (0.78 + 0.18 * ft);
                  let hv = (9 + 7 * ft * ht) * E.shade;
                  ((c.fillStyle = `hsl(${r.toFixed(0)}, 54%, ${hv.toFixed(1)}%)`),
                    c.beginPath(),
                    c.moveTo(A, q - ul * 0.22),
                    c.lineTo(Q + Ht * ul * 1.05, Y + Ge * ul * 0.85 + 2 * p),
                    c.lineTo(Q + (at / Pt) * 5 * p, Y + 5 * p),
                    c.lineTo(Q - Ht * ul * 1.05, Y - Ge * ul * 0.85 + 2 * p),
                    c.closePath(),
                    c.fill());
                  let mv = (15 + 16 * ft * ht + rt * 16 + J * 3) * E.shade;
                  ((c.fillStyle = `hsl(${(r + 4).toFixed(0)}, 58%, ${Math.min(52, mv).toFixed(1)}%)`),
                    c.beginPath(),
                    c.moveTo(A, q - ul * 0.12),
                    c.lineTo(
                      A + at * 0.58 + Ht * ul * 0.92,
                      q + st * 0.58 + Ge * ul * 0.72,
                    ),
                    c.lineTo(Q + Ht * ul * 0.62, Y + Ge * ul * 0.48),
                    c.lineTo(Q + (at / Pt) * 6.5 * p, Y + 3.5 * p),
                    c.lineTo(Q - Ht * ul * 0.62, Y - Ge * ul * 0.48),
                    c.lineTo(
                      A + at * 0.58 - Ht * ul * 0.92,
                      q + st * 0.58 - Ge * ul * 0.72,
                    ),
                    c.closePath(),
                    c.fill());
                  let yv =
                      rt > 0.08 ? oa(r + 8, g.ribbons[0], rt * 0.5) : r + 8,
                    vv = (22 + 22 * ft * ht + rt * 28 + J * 5) * E.shade;
                  ((c.strokeStyle = `hsl(${yv.toFixed(0)}, ${(58 + rt * 30).toFixed(0)}%, ${Math.min(76, vv).toFixed(1)}%)`),
                    (c.lineWidth = Math.max(0.9, 1.55 * p)),
                    (c.lineCap = "round"));
                  for (let Un = -2; Un <= 2; Un++) {
                    let c1 = Un * 0.38;
                    (c.beginPath(),
                      c.moveTo(A + at * 0.42, q + st * 0.42),
                      c.lineTo(
                        Q + Ht * ul * c1 + (at / Pt) * (4 - Math.abs(Un)) * p,
                        Y + Ge * ul * c1 + 2.5 * p,
                      ),
                      c.stroke());
                  }
                  if (ft > 0.32) {
                    let Un = oe * E.snow * ft * (0.28 + 0.42 * ht);
                    ((c.fillStyle = `rgba(226, 243, 255, ${Un.toFixed(3)})`),
                      c.beginPath(),
                      c.moveTo(A + at * 0.32, q + st * 0.32 - 2.2 * p),
                      c.quadraticCurveTo(
                        Q - Ht * ul * 0.12,
                        Y - 4.2 * p,
                        Q + (at / Pt) * 4.5 * p,
                        Y - 0.5 * p,
                      ),
                      c.quadraticCurveTo(
                        A + at * 0.65,
                        q + st * 0.65 + 0.8 * p,
                        A + at * 0.32,
                        q + st * 0.32 - 2.2 * p,
                      ),
                      c.fill());
                  }
                } else if (x.kind === "charm") {
                  let { c: E, sx: A, sy: q, scale: Q, depth: Y } = x,
                    p = Math.max(2.4, E.size * Q),
                    tt = Math.sin(P * 1.6 + E.phase) * 0.12,
                    ht = Math.max(0.35, Math.min(1, (650 - Y) / 260)),
                    ft =
                      d.current === "lit"
                        ? 1
                        : d.current === "igniting"
                          ? 1 - E.hNorm <= G
                            ? 1
                            : 0.3
                          : 0.25;
                  if (
                    (c.save(),
                    (c.globalAlpha = oe * ht * (0.55 + 0.45 * ft)),
                    (c.strokeStyle = "rgba(232, 196, 104, 0.75)"),
                    (c.lineWidth = Math.max(0.6, 0.8 * Q)),
                    c.beginPath(),
                    c.moveTo(A, q - p * 1.9),
                    c.lineTo(A, q - p * 0.9),
                    c.stroke(),
                    c.translate(A, q),
                    c.rotate(tt),
                    E.kind === "cane")
                  ) {
                    (((at, st) => {
                      ((c.strokeStyle = at),
                        (c.lineWidth = st),
                        (c.lineCap = "round"),
                        c.beginPath(),
                        c.moveTo(p * 0.22, p * 1.05),
                        c.lineTo(p * 0.22, -p * 0.35),
                        c.arc(-p * 0.2, -p * 0.35, p * 0.42, 0, Math.PI, !0),
                        c.stroke());
                    })("#ffffff", Math.max(1.6, p * 0.42)),
                      c.save(),
                      c.beginPath(),
                      c.rect(-p * 0.05, -p * 0.9, p * 0.55, p * 2),
                      c.clip(),
                      (c.strokeStyle = "#e23a4a"),
                      (c.lineWidth = Math.max(0.8, p * 0.16)));
                    for (let at = -3; at <= 5; at++)
                      (c.beginPath(),
                        c.moveTo(-p * 0.1, at * p * 0.38),
                        c.lineTo(p * 0.55, at * p * 0.38 - p * 0.3),
                        c.stroke());
                    (c.restore(),
                      (c.strokeStyle = "rgba(255,255,255,0.55)"),
                      (c.lineWidth = Math.max(0.5, p * 0.08)),
                      c.beginPath(),
                      c.moveTo(p * 0.12, p * 0.9),
                      c.lineTo(p * 0.12, -p * 0.3),
                      c.stroke());
                  } else if (E.kind === "bow") {
                    let rt = E.gold ? "#e8c06a" : "#b8203a",
                      at = E.gold ? "#ffe7a8" : "#e8556e";
                    ((c.fillStyle = rt),
                      c.beginPath(),
                      c.moveTo(0, 0),
                      c.quadraticCurveTo(
                        -p * 1.2,
                        -p * 0.9,
                        -p * 1.05,
                        p * 0.1,
                      ),
                      c.quadraticCurveTo(-p * 0.9, p * 0.55, 0, 0),
                      c.moveTo(0, 0),
                      c.quadraticCurveTo(p * 1.2, -p * 0.9, p * 1.05, p * 0.1),
                      c.quadraticCurveTo(p * 0.9, p * 0.55, 0, 0),
                      c.fill(),
                      c.beginPath(),
                      c.moveTo(-p * 0.1, p * 0.1),
                      c.lineTo(-p * 0.55, p * 1.15),
                      c.lineTo(-p * 0.2, p * 0.95),
                      c.lineTo(p * 0.02, p * 0.2),
                      c.moveTo(p * 0.1, p * 0.1),
                      c.lineTo(p * 0.55, p * 1.15),
                      c.lineTo(p * 0.2, p * 0.95),
                      c.lineTo(-p * 0.02, p * 0.2),
                      c.fill(),
                      (c.fillStyle = at),
                      c.beginPath(),
                      c.ellipse(
                        -p * 0.55,
                        -p * 0.2,
                        p * 0.32,
                        p * 0.14,
                        -0.4,
                        0,
                        Math.PI * 2,
                      ),
                      c.ellipse(
                        p * 0.55,
                        -p * 0.2,
                        p * 0.32,
                        p * 0.14,
                        0.4,
                        0,
                        Math.PI * 2,
                      ),
                      c.fill(),
                      (c.fillStyle = E.gold ? "#fff3c8" : "#ff8aa0"),
                      c.beginPath(),
                      c.arc(0, 0, p * 0.22, 0, Math.PI * 2),
                      c.fill());
                  } else {
                    let rt = 0.7 + 0.3 * Math.sin(P * 5 + E.phase);
                    ((c.strokeStyle = `rgba(214, 240, 255, ${(0.85 * rt + 0.1).toFixed(3)})`),
                      (c.lineWidth = Math.max(0.7, p * 0.14)),
                      (c.lineCap = "round"));
                    for (let at = 0; at < 6; at++) {
                      let st = (at * Math.PI) / 3 + P * 0.15,
                        Pt = Math.cos(st) * p,
                        Ht = Math.sin(st) * p;
                      (c.beginPath(),
                        c.moveTo(0, 0),
                        c.lineTo(Pt, Ht),
                        c.moveTo(Pt * 0.6, Ht * 0.6),
                        c.lineTo(
                          Pt * 0.6 + Math.cos(st + 0.8) * p * 0.3,
                          Ht * 0.6 + Math.sin(st + 0.8) * p * 0.3,
                        ),
                        c.moveTo(Pt * 0.6, Ht * 0.6),
                        c.lineTo(
                          Pt * 0.6 + Math.cos(st - 0.8) * p * 0.3,
                          Ht * 0.6 + Math.sin(st - 0.8) * p * 0.3,
                        ),
                        c.stroke());
                    }
                    ((c.fillStyle = `rgba(255, 255, 255, ${rt.toFixed(3)})`),
                      c.beginPath(),
                      c.arc(-p * 0.18, -p * 0.2, p * 0.12, 0, Math.PI * 2),
                      c.fill());
                  }
                  c.restore();
                } else {
                  let { b: E, sx: A, sy: q, scale: Q, depth: Y } = x,
                    p = Math.max(2.2, E.radius * Q),
                    tt =
                      d.current === "lit"
                        ? 1
                        : d.current === "igniting"
                          ? 1 - E.hNorm <= G
                            ? 1
                            : 0.25
                          : 0.22,
                    ht = p0(E.hNorm),
                    ft = H[E.colorIdx % H.length];
                  Kt > 0.02 && (ft = oa(ft, pe, Kt * 0.35));
                  let rt = Math.max(0.35, Math.min(1, (650 - Y) / 260));
                  ((c.globalAlpha = oe * rt * (0.55 + 0.45 * tt)),
                    (c.fillStyle = "#e8c468"),
                    c.fillRect(A - p * 0.26, q - p * 1.16, p * 0.52, p * 0.32));
                  let at = c.createRadialGradient(
                    A - p * 0.34,
                    q - p * 0.34,
                    p * 0.08,
                    A,
                    q,
                    p,
                  );
                  if (
                    (at.addColorStop(
                      0,
                      `hsla(${ft}, 90%, ${Math.min(94, 80 + ht * 14)}%, 1)`,
                    ),
                    at.addColorStop(
                      0.45,
                      `hsla(${ft}, 88%, ${44 + tt * 12 + ht * 14}%, 1)`,
                    ),
                    at.addColorStop(1, `hsla(${ft}, 92%, ${14 + tt * 6}%, 1)`),
                    (c.fillStyle = at),
                    c.beginPath(),
                    c.arc(A, q, p, 0, Math.PI * 2),
                    c.fill(),
                    (c.fillStyle = `rgba(255, 255, 255, ${(0.75 * tt + 0.2).toFixed(3)})`),
                    c.beginPath(),
                    c.ellipse(
                      A - p * 0.34,
                      q - p * 0.34,
                      p * 0.28,
                      p * 0.16,
                      -0.65,
                      0,
                      Math.PI * 2,
                    ),
                    c.fill(),
                    tt > 0.5 && (ht > 0.08 || J > 0.25))
                  ) {
                    (c.save(),
                      (c.globalCompositeOperation = "lighter"),
                      (c.globalAlpha = oe * (ht * 0.65 + J * 0.22)));
                    let st = c.createRadialGradient(
                      A,
                      q,
                      p * 0.3,
                      A,
                      q,
                      p * 2.5,
                    );
                    (st.addColorStop(0, `hsla(${ft}, 100%, 82%, 0.9)`),
                      st.addColorStop(1, `hsla(${ft}, 100%, 60%, 0)`),
                      (c.fillStyle = st),
                      c.beginPath(),
                      c.arc(A, q, p * 2.5, 0, Math.PI * 2),
                      c.fill(),
                      c.restore());
                  }
                }
              }
              if ((c.restore(), G > 0.04)) {
                c.save();
                let C = [0.19, 0.35, 0.51, 0.67, 0.83];
                for (let x = 0; x < C.length; x++) {
                  let E = C[x];
                  if (1 - E > G) continue;
                  let A = E * Wt * 1.035,
                    q = It + E * Bt + 6,
                    Q = 16 + x * 4,
                    Y = p0(E);
                  ((c.strokeStyle = `rgba(255, 224, 152, ${(0.28 * oe * G).toFixed(3)})`),
                    (c.lineWidth = Math.max(0.7, 1 * Bl)));
                  let p = !1;
                  c.beginPath();
                  for (let tt = 0; tt <= Q; tt++) {
                    let ht = (tt / Q) * Math.PI * 2 + x * 0.5,
                      ft = Math.abs(Math.sin(ht * (3 + x * 0.5))) * 11,
                      rt = nl(Math.cos(ht) * A, q + ft, Math.sin(ht) * A);
                    rt.depth < 560
                      ? p
                        ? c.lineTo(rt.sx, rt.sy)
                        : (c.moveTo(rt.sx, rt.sy), (p = !0))
                      : (p = !1);
                  }
                  (c.stroke(), (c.globalCompositeOperation = "lighter"));
                  for (let tt = 0; tt < Q; tt++) {
                    let ht = (tt / Q) * Math.PI * 2 + x * 0.5,
                      ft = Math.abs(Math.sin(ht * (3 + x * 0.5))) * 11,
                      rt = nl(Math.cos(ht) * A, q + ft, Math.sin(ht) * A);
                    if (rt.depth >= 555) continue;
                    let at = 0.72 + 0.28 * Math.sin(P * 4.5 + tt * 1.4 + x),
                      st = (6.5 + J * 4.5 + Y * 8) * rt.scale,
                      Pt = Y > 0.15 ? g.ribbons[0] : tt % 4 === 0 ? 344 : 42,
                      Ht = c.createRadialGradient(
                        rt.sx,
                        rt.sy,
                        0,
                        rt.sx,
                        rt.sy,
                        st,
                      );
                    (Ht.addColorStop(
                      0,
                      `rgba(255, 252, 236, ${(0.95 * oe * at).toFixed(3)})`,
                    ),
                      Ht.addColorStop(
                        0.35,
                        `hsla(${Pt}, 100%, 74%, ${(0.55 * oe * at * (1 + J * 0.35 + Y * 0.6)).toFixed(3)})`,
                      ),
                      Ht.addColorStop(1, "rgba(255, 190, 90, 0)"),
                      (c.fillStyle = Ht),
                      c.beginPath(),
                      c.arc(rt.sx, rt.sy, st, 0, Math.PI * 2),
                      c.fill());
                  }
                  c.globalCompositeOperation = "source-over";
                }
                c.restore();
              }
            }
            let S0 = [];
            for (let s of we) {
              let r = _ ? s.treeX : s.nameX,
                H = _ ? s.treeY : s.nameY,
                z = _ ? s.treeZ : s.nameZ;
              (_ &&
                s.kind === "dust" &&
                ((H = It - 25 + ((s.treeY - It - P * 20 + 600) % (Bt + 55))),
                (z += Math.cos(P * 1.2 + s.phase) * 6)),
                (s.x += (r - s.x) * s.speed),
                (s.y += (H - s.y) * s.speed),
                (s.z += (z - s.z) * s.speed));
              let C = nl(s.x, s.y, s.z);
              C.depth <= 10 ||
                S0.push({
                  p: s,
                  sx: C.sx,
                  sy: C.sy,
                  depth: C.depth,
                  scale: C.scale,
                });
            }
            (S0.sort((s, r) => r.depth - s.depth),
              c.save(),
              (c.globalCompositeOperation = "lighter"));
            for (let s of S0) {
              let { p: r, sx: H, sy: z, depth: C, scale: x } = s,
                E = Math.max(0.32, Math.min(1.22, (740 - C) / 310)),
                A = Math.max(0.7, r.size * x * (0.85 + 0.25 * E)),
                q = 0.65 + 0.35 * Math.sin(P * 4 + r.phase),
                Q = 1 - r.hNorm;
              if (!(
                !_ ||
                d.current === "lit" ||
                (d.current === "igniting" && Q <= G)
              )) {
                ((c.fillStyle = `rgba(150, 188, 240, ${(0.22 * E * q).toFixed(3)})`),
                  c.beginPath(),
                  c.arc(H, z, A * 0.85, 0, Math.PI * 2),
                  c.fill());
                continue;
              }
              let p = 0;
              if (!_) {
                ((p =
                  (g.ribbons[0] + (H / Math.max(1, R)) * 130 + P * 32) % 360),
                  (c.fillStyle = `hsla(${p.toFixed(1)}, 100%, 74%, ${(0.88 * q * E).toFixed(3)})`),
                  c.beginPath(),
                  c.arc(H, z, A * 1.15, 0, Math.PI * 2),
                  c.fill(),
                  r.sparkle &&
                    q > 0.82 &&
                    ca(H, z, A * 2.5, `hsl(${p}, 100%, 88%)`, 0.85));
                continue;
              }
              if (r.kind === "bough")
                ((p =
                  (g.boughBaseHue +
                    r.hueOffset * g.boughHueSpread +
                    Math.sin(P * 0.8 + r.phase) * 18 +
                    360) %
                  360),
                  Kt > 0.01 && (p = oa(p, pe, Kt * 0.62)),
                  (c.fillStyle = `hsla(${p.toFixed(1)}, ${r.sat}%, ${r.light}%, ${(0.72 * q * E).toFixed(3)})`),
                  c.beginPath(),
                  c.arc(H, z, A, 0, Math.PI * 2),
                  c.fill(),
                  r.sparkle &&
                    q > 0.84 &&
                    E > 0.78 &&
                    ca(H, z, A * 2.9, `hsl(${p}, 100%, 86%)`, 0.82));
              else if (r.kind === "jewel") {
                ((p =
                  (g.jewelHues[r.hueOffset % g.jewelHues.length] + P * 26) %
                  360),
                  Kt > 0.01 && (p = oa(p, pe, Kt * 0.55)));
                let tt = c.createRadialGradient(H, z, 0, H, z, A * 2.5);
                (tt.addColorStop(
                  0,
                  `rgba(255, 255, 255, ${Math.min(1, 0.98 * E).toFixed(3)})`,
                ),
                  tt.addColorStop(
                    0.32,
                    `hsla(${p.toFixed(1)}, 100%, 64%, ${(0.92 * q * E).toFixed(3)})`,
                  ),
                  tt.addColorStop(1, `hsla(${p.toFixed(1)}, 100%, 50%, 0)`),
                  (c.fillStyle = tt),
                  c.beginPath(),
                  c.arc(H, z, A * 2.5, 0, Math.PI * 2),
                  c.fill(),
                  r.sparkle &&
                    q > 0.72 &&
                    E > 0.72 &&
                    ca(H, z, A * 2.4, `hsl(${p}, 100%, 88%)`, 0.92));
              } else
                r.kind === "dust"
                  ? ((p = (r.hueOffset + P * 45) % 360),
                    Kt > 0.01 && (p = oa(p, pe, Kt * 0.5)),
                    ca(H, z, A * 2.1, `hsl(${p}, 100%, 84%)`, 0.75 * q * E))
                  : ((p = (r.hueOffset + P * 55) % 360),
                    Kt > 0.01 && (p = oa(p, pe, Kt * 0.5)),
                    (c.fillStyle = `hsla(${p.toFixed(1)}, 100%, 68%, ${(0.48 * q * E).toFixed(3)})`),
                    c.beginPath(),
                    c.arc(H, z, A, 0, Math.PI * 2),
                    c.fill());
              if (
                zl > 0.3 &&
                (r.kind === "jewel" || (r.kind === "bough" && r.sparkle))
              ) {
                let tt = u1.sy - z;
                if (tt > 0 && tt < 220) {
                  let ht = u1.sy + tt * 0.4,
                    ft = H + Math.sin(P * 3.5 + tt * 0.18) * 3.2,
                    rt = Math.max(0, (1 - tt / 220) * 0.28 * zl * q);
                  ((c.fillStyle = `hsla(${p.toFixed(1)}, 100%, 70%, ${rt.toFixed(3)})`),
                    c.beginPath(),
                    c.ellipse(
                      ft,
                      ht,
                      A * 2.2,
                      Math.max(0.7, A * 0.65),
                      0,
                      0,
                      Math.PI * 2,
                    ),
                    c.fill());
                }
              }
            }
            let Vu = Math.max(0, Math.min(1, (na - 1.15) / 0.32)),
              fc = null,
              i1 = 1 / 0;
            for (let s = 0; s < ue.length; s++) {
              let r = ue[s],
                H = It + r.hNorm * Bt,
                z = r.hNorm * Wt * r.radiusMul,
                C = Math.cos(r.angle) * z,
                x = Math.sin(r.angle) * z,
                E = nl(C, H, x),
                A = E.depth < 545,
                q = a.current[s];
              if (zl > 0.5 && d.current === "lit") {
                let Q = 0.78 + 0.22 * Math.sin(P * 3.4 + s * 1.1),
                  Y = (10 + (1 - Vu) * 4) * E.scale,
                  p = c.createRadialGradient(E.sx, E.sy, 0, E.sx, E.sy, Y);
                (p.addColorStop(0, "rgba(255, 255, 255, 0.98)"),
                  p.addColorStop(
                    0.35,
                    `rgba(255, 198, 226, ${(0.85 * Q).toFixed(3)})`,
                  ),
                  p.addColorStop(1, "rgba(255, 160, 210, 0)"),
                  (c.fillStyle = p),
                  c.beginPath(),
                  c.arc(E.sx, E.sy, Y, 0, Math.PI * 2),
                  c.fill(),
                  ca(E.sx, E.sy, 7.5 * E.scale, "#ffe3f1", A ? 0.95 : 0.4));
              }
              if (q)
                if (
                  _ &&
                  d.current === "lit" &&
                  Vu > 0.04 &&
                  A &&
                  E.sx > -60 &&
                  E.sx < R + 60 &&
                  E.sy > 20 &&
                  E.sy < X - 60
                ) {
                  let Y = Math.max(0, Math.min(1, (545 - E.depth) / 145)),
                    /* GB-5 polish: front-facing polaroids near-opaque, back ones stay faded */
                    ybFront = Math.max(0, Math.min(1, (Y - 0.15) / 0.25)),
                    ybBack = 0.28 + 0.3 * Y,
                    ybFull = ybBack + (0.98 - ybBack) * ybFront,
                    p =
                      Vu *
                      (ybBack +
                        (ybFull - ybBack) * Math.min(1, Vu / 0.6)),
                    tt = 0.65 + 0.42 * Vu * (0.7 + 0.3 * Y);
                  ((q.style.opacity = p.toFixed(3)),
                    (q.style.pointerEvents = p > 0.38 ? "auto" : "none"),
                    (q.style.transform = `translate3d(${E.sx.toFixed(1)}px, ${E.sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${tt.toFixed(3)})`),
                    (q.style.zIndex = String(Math.round(900 - E.depth))));
                  let ft = Math.hypot(E.sx - bl, E.sy - Me) + E.depth * 0.4;
                  ft < i1 && ((i1 = ft), (fc = s));
                } else
                  ((q.style.opacity = "0"), (q.style.pointerEvents = "none"));
            }
            if (
              (_ &&
                d.current === "lit" &&
                na >= 1.72 &&
                h.current === null &&
                fc !== null &&
                performance.now() > v.current &&
                (ybSetDir("jump"), (h.current = fc), Qa(fc), _t(783.99)),
              d.current === "igniting" && _)
            ) {
              let s = 1 - G,
                r = It + s * Bt,
                H = s * Wt * 1.08 + 8,
                z = G * Math.PI * 10,
                C = nl(Math.cos(z) * H, r, Math.sin(z) * H),
                x = c.createRadialGradient(
                  C.sx,
                  C.sy,
                  0,
                  C.sx,
                  C.sy,
                  42 * C.scale,
                );
              (x.addColorStop(0, "rgba(255, 255, 255, 1)"),
                x.addColorStop(0.28, `hsla(${g.starHue}, 100%, 74%, 0.92)`),
                x.addColorStop(1, "rgba(255, 200, 80, 0)"),
                (c.fillStyle = x),
                c.beginPath(),
                c.arc(C.sx, C.sy, 42 * C.scale, 0, Math.PI * 2),
                c.fill(),
                ca(C.sx, C.sy, 26 * C.scale, "#fff6cc", 1));
              for (let E = 0; E < 3; E++)
                aa.push({
                  x: C.sx,
                  y: C.sy,
                  px: C.sx,
                  py: C.sy,
                  vx: (Math.random() - 0.5) * 3.2,
                  vy: (Math.random() - 0.5) * 2.5 - 0.6,
                  life: 0.85,
                  decay: 0.032,
                  size: 1.7,
                  hue: (g.starHue + Math.random() * 60) % 360,
                });
            }
            if (zl > 0.05 && G > 0.02)
              for (let s = 0; s < 3; s++) {
                let r = (g.ribbons[s] + P * 24) % 360,
                  H = 110,
                  z = 0,
                  C = 0,
                  x = !1;
                for (let E = 0; E <= H; E++) {
                  let A = E / H;
                  if (1 - A > G) {
                    x = !1;
                    continue;
                  }
                  let q = It + 10 + A * (Bt - 14),
                    Q = A * Wt * 1.07 + 6,
                    Y = A * Math.PI * 8.5 + (s * Math.PI * 2) / 3 - P * 0.55,
                    p = nl(Math.cos(Y) * Q, q, Math.sin(Y) * Q);
                  if (x && p.depth > 10) {
                    let tt = (r + A * 95) % 360,
                      ht = 0.55 + 0.45 * Math.sin(A * 22 - P * 5.2 + s * 2),
                      ft =
                        Math.max(0.22, Math.min(1, (720 - p.depth) / 340)) * zl;
                    ((c.strokeStyle = `hsla(${tt.toFixed(1)}, 100%, 68%, ${(0.82 * ht * ft).toFixed(3)})`),
                      (c.lineWidth = Math.max(1.2, 2.5 * p.scale)),
                      c.beginPath(),
                      c.moveTo(z, C),
                      c.lineTo(p.sx, p.sy),
                      c.stroke(),
                      (c.strokeStyle = `rgba(255, 255, 255, ${(0.55 * ht * ft).toFixed(3)})`),
                      (c.lineWidth = Math.max(0.6, 0.9 * p.scale)),
                      c.beginPath(),
                      c.moveTo(z, C),
                      c.lineTo(p.sx, p.sy),
                      c.stroke());
                  }
                  ((z = p.sx), (C = p.sy), (x = !0));
                }
              }
            if (_n && d.current !== "dark") {
              let s = performance.now() - g0;
              if (s > 180) {
                ua = Math.min(1, (s - 180) / 1e3);
                let r = 16 + ua * 34,
                  H = (g.ribbons[0] + P * 180) % 360;
                ((c.strokeStyle = `hsla(${H}, 100%, 75%, ${(0.45 + ua * 0.5).toFixed(3)})`),
                  (c.lineWidth = 2),
                  c.beginPath(),
                  c.arc(ac, nc, r, 0, Math.PI * 2),
                  c.stroke());
                for (let z = 0; z < 6; z++) {
                  let C = P * 4 + (z * Math.PI) / 3,
                    x = (1 - ((P * 2.2 + z * 0.16) % 1)) * (r + 28),
                    E = ac + Math.cos(C) * x,
                    A = nc + Math.sin(C) * x;
                  ((c.fillStyle = `hsla(${(H + z * 45) % 360}, 100%, 82%, 0.9)`),
                    c.beginPath(),
                    c.arc(E, A, 1.8 + ua * 1.4, 0, Math.PI * 2),
                    c.fill());
                }
              }
            }
            for (let s = Ka.length - 1; s >= 0; s--) {
              let r = Ka[s];
              if (
                ((r.r += (r.maxR - r.r) * 0.09), (r.life -= 0.025), r.life <= 0)
              ) {
                Ka.splice(s, 1);
                continue;
              }
              ((c.strokeStyle = `hsla(${r.hue}, 100%, 80%, ${(r.life * 0.65).toFixed(3)})`),
                (c.lineWidth = 2.2 * r.life),
                c.beginPath(),
                c.arc(r.x, r.y, r.r, 0, Math.PI * 2),
                c.stroke());
            }
            for (let s = aa.length - 1; s >= 0; s--) {
              let r = aa[s];
              if (
                ((r.px = r.x),
                (r.py = r.y),
                (r.x += r.vx),
                (r.y += r.vy),
                (r.vy += 0.05),
                (r.vx *= 0.982),
                (r.life -= r.decay),
                r.life <= 0)
              ) {
                aa.splice(s, 1);
                continue;
              }
              ((c.strokeStyle = `hsla(${r.hue.toFixed(1)}, 100%, 72%, ${r.life.toFixed(3)})`),
                (c.lineWidth = Math.max(1, r.size * r.life)),
                (c.lineCap = "round"),
                c.beginPath(),
                c.moveTo(r.px, r.py),
                c.lineTo(r.x, r.y),
                c.stroke(),
                (c.fillStyle = `rgba(255, 255, 255, ${(r.life * 0.9).toFixed(3)})`),
                c.beginPath(),
                c.arc(r.x, r.y, r.size * 0.55 * r.life, 0, Math.PI * 2),
                c.fill());
            }
            if ((c.restore(), Za.length > 0)) {
              (c.save(), (c.globalCompositeOperation = "lighter"));
              for (let s = Za.length - 1; s >= 0; s--) {
                let r = Za[s];
                if (
                  ((r.x += r.vx),
                  (r.y += r.vy),
                  (r.vy += r.vy < -0.4 ? 0.012 : 0.025),
                  (r.vx *= 0.985),
                  (r.life -= r.decay),
                  r.life <= 0)
                ) {
                  Za.splice(s, 1);
                  continue;
                }
                let H = 0.65 + 0.35 * Math.sin(P * 16 + s * 2.1),
                  z = r.life * H;
                ((c.fillStyle = `hsla(${r.hue.toFixed(0)}, 100%, 82%, ${z.toFixed(3)})`),
                  c.beginPath(),
                  c.arc(
                    r.x,
                    r.y,
                    r.size * (0.5 + 0.5 * r.life),
                    0,
                    Math.PI * 2,
                  ),
                  c.fill(),
                  r.size > 1.7 &&
                    H > 0.85 &&
                    ca(
                      r.x,
                      r.y,
                      r.size * 2.2,
                      `hsl(${r.hue}, 100%, 92%)`,
                      z * 0.8,
                    ));
              }
              c.restore();
            }
            let rc = nl(0, It - 14, 0);
            ((Rn.x = rc.sx), (Rn.y = rc.sy), (Qu *= 0.96));
            let rv = (d.current === "lit" ? 1 : 0.18) * zl;
            fv(
              rc.sx,
              rc.sy,
              18 * Bl * (1 + Qu * 0.45 + J * 0.18),
              7.5 * Bl * (1 + Qu * 0.45 + J * 0.18),
              (g.starHue + Math.sin(P) * 16 + 360) % 360,
              P,
              rv,
            );
            let sv = _ && d.current === "lit" && zl > 0.5 && h.current === null;
            for (let s = 0; s < ye.length; s++) {
              let r = ye[s],
                H = (s * Math.PI) / 2 + Math.PI / 4,
                z = 166,
                C = Math.sin(P * 2.1 + s * 1.3) * 2.4,
                x = nl(Math.cos(H) * z, La - 13 + C, Math.sin(H) * z),
                E = n.current[s],
                A = u.current[s],
                q = i.current[s],
                Q = x.sx > -30 && x.sx < R + 30 && x.sy > 0 && x.sy < X - 40;
              if (!sv || !Q || x.depth <= 10) {
                E &&
                  ((E.style.opacity = "0"), (E.style.pointerEvents = "none"));
                continue;
              }
              let Y = x.scale * (R < 520 ? 1.05 : 1.15),
                p = x.depth < 540,
                tt = p ? 1 : 0.55,
                ht = 0.75 + 0.25 * Math.sin(P * 2.6 + s),
                ft = 24 * Y,
                rt = 19 * Y,
                at = x.sx - ft / 2,
                st = x.sy - rt / 2;
              (c.save(),
                (c.globalAlpha = tt * zl),
                (c.globalCompositeOperation = "lighter"));
              let Pt = c.createRadialGradient(
                x.sx,
                x.sy,
                0,
                x.sx,
                x.sy,
                34 * Y,
              );
              (Pt.addColorStop(
                0,
                `hsla(${r.hue}, 100%, 78%, ${((q ? 0.6 : 0.42) * ht).toFixed(3)})`,
              ),
                Pt.addColorStop(1, `hsla(${r.hue}, 100%, 60%, 0)`),
                (c.fillStyle = Pt),
                c.beginPath(),
                c.arc(x.sx, x.sy, 34 * Y, 0, Math.PI * 2),
                c.fill(),
                (c.globalCompositeOperation = "source-over"));
              let Ht = c.createLinearGradient(at, st, at + ft, st + rt);
              if (
                (Ht.addColorStop(0, r.box[0]),
                Ht.addColorStop(1, r.box[1]),
                (c.fillStyle = Ht),
                c.beginPath(),
                c.roundRect(at, st, ft, rt, 3 * Y),
                c.fill(),
                (c.fillStyle = r.box[0]),
                c.beginPath(),
                c.roundRect(at - 2 * Y, st - 5 * Y, ft + 4 * Y, 7 * Y, 2 * Y),
                c.fill(),
                (c.strokeStyle = "rgba(255, 255, 255, 0.45)"),
                (c.lineWidth = 0.8),
                c.stroke(),
                (c.fillStyle = r.ribbon),
                c.fillRect(x.sx - 2.4 * Y, st - 5 * Y, 4.8 * Y, rt + 5 * Y),
                c.fillRect(at, x.sy - 1.6 * Y, ft, 3.2 * Y),
                c.beginPath(),
                c.ellipse(
                  x.sx - 4.2 * Y,
                  st - 8 * Y,
                  4.4 * Y,
                  2.8 * Y,
                  -0.5,
                  0,
                  Math.PI * 2,
                ),
                c.ellipse(
                  x.sx + 4.2 * Y,
                  st - 8 * Y,
                  4.4 * Y,
                  2.8 * Y,
                  0.5,
                  0,
                  Math.PI * 2,
                ),
                c.fill(),
                (c.fillStyle = "#fff7d6"),
                c.beginPath(),
                c.arc(x.sx, st - 7.6 * Y, 1.8 * Y, 0, Math.PI * 2),
                c.fill(),
                p &&
                  ca(
                    at + ft + 3 * Y,
                    st - 9 * Y,
                    (3 + 2 * ht) * Y,
                    "#fff4c2",
                    0.55 + 0.4 * ht,
                  ),
                c.restore(),
                E)
              ) {
                let Ge = tt * zl;
                ((E.style.opacity = Ge.toFixed(3)),
                  (E.style.pointerEvents =
                    p || x.depth < 600 ? "auto" : "none"),
                  (E.style.transform = `translate3d(${x.sx.toFixed(1)}px, ${x.sy.toFixed(1)}px, 0) translate(-50%, -50%)`),
                  (E.style.zIndex = String(Math.round(960 - x.depth))));
              }
              A && (A.style.opacity = q ? "1" : "0");
            }
            if (Kt > 0.01 || Se > 0.01) {
              if (
                (c.save(), (c.globalCompositeOperation = "lighter"), Kt > 0.01)
              ) {
                let s = c.createRadialGradient(
                  bl,
                  Me,
                  10,
                  bl,
                  Me,
                  Math.max(R, X) * 0.62,
                );
                (s.addColorStop(
                  0,
                  `hsla(${pe.toFixed(1)}, 100%, 70%, ${(0.2 * Kt).toFixed(3)})`,
                ),
                  s.addColorStop(
                    0.55,
                    `hsla(${pe.toFixed(1)}, 95%, 60%, ${(0.08 * Kt).toFixed(3)})`,
                  ),
                  s.addColorStop(1, "rgba(0, 0, 0, 0)"),
                  (c.fillStyle = s),
                  c.fillRect(0, 0, R, X));
              }
              if (Se > 0.01) {
                let s = c.createRadialGradient(
                  R * 0.5,
                  X * 0.48,
                  10,
                  R * 0.5,
                  X * 0.48,
                  Math.max(R, X) * 0.6,
                );
                (s.addColorStop(
                  0,
                  `rgba(255, 206, 150, ${(0.2 * Se).toFixed(3)})`,
                ),
                  s.addColorStop(
                    0.5,
                    `rgba(255, 170, 190, ${(0.08 * Se).toFixed(3)})`,
                  ),
                  s.addColorStop(1, "rgba(0, 0, 0, 0)"),
                  (c.fillStyle = s),
                  c.fillRect(0, 0, R, X));
                for (let r of c0) {
                  let H = r.x * R,
                    z = r.y * X,
                    C = r.r * 1.6,
                    x = c.createRadialGradient(H, z, 0, H, z, C);
                  (x.addColorStop(
                    0,
                    `rgba(255, 226, 186, ${(0.16 * Se).toFixed(3)})`,
                  ),
                    x.addColorStop(1, "rgba(255, 200, 160, 0)"),
                    (c.fillStyle = x),
                    c.beginPath(),
                    c.arc(H, z, C, 0, Math.PI * 2),
                    c.fill());
                }
              }
              c.restore();
            }
            (c.save(), c.translate(ge * 1.35, ce * 1.35));
            for (let s of Ls)
              ((s.phase += 0.022),
                (s.rot += s.vrot),
                (s.y += s.vy),
                (s.x += s.vx + Math.sin(s.phase) * 0.35),
                s.y > X + 12 && ((s.y = -12), (s.x = Math.random() * R)),
                s.x < -12 && (s.x = R + 12),
                s.x > R + 12 && (s.x = -12),
                s.crystalline
                  ? b0(s)
                  : ((c.fillStyle = `rgba(235, 248, 255, ${s.alpha.toFixed(3)})`),
                    c.beginPath(),
                    c.arc(s.x, s.y, s.size, 0, Math.PI * 2),
                    c.fill()));
            if (Se > 0.02)
              for (let s of Qs) {
                ((s.phase += 0.02),
                  (s.rot += s.vrot),
                  (s.y += s.vy * 0.8),
                  (s.x += s.vx + Math.sin(s.phase) * 0.4),
                  s.y > X + 12 && ((s.y = -12), (s.x = Math.random() * R)),
                  s.x < -12 && (s.x = R + 12),
                  s.x > R + 12 && (s.x = -12));
                let r = Math.min(1, s.alpha * Se * 1.1);
                s.crystalline
                  ? (c.save(), (c.globalAlpha = Se), b0(s), c.restore())
                  : ((c.fillStyle = `rgba(255, 246, 252, ${r.toFixed(3)})`),
                    c.beginPath(),
                    c.arc(s.x, s.y, s.size, 0, Math.PI * 2),
                    c.fill());
              }
            c.restore();
            let dv = performance.now() < Ws;
            c.save();
            for (let s = ia.length - 1; s >= 0; s--) {
              let r = ia[s];
              if (
                ((r.phase += 0.025),
                (r.y += r.vy),
                (r.x += r.vx + Math.sin(r.phase * 0.8) * 0.25),
                r.ambient
                  ? (r.y < X * 0.05 &&
                      ((r.y = X * 0.34),
                      (r.x = R * (0.1 + Math.random() * 0.8))),
                    r.y > X * 0.36 && (r.vy = -Math.abs(r.vy)))
                  : r.y < X * 0.2 && (r.vy += (-0.06 - r.vy) * 0.02),
                r.y < -60 || r.x < -80 || r.x > R + 80)
              ) {
                ia.splice(s, 1);
                continue;
              }
              let H =
                  0.8 +
                  0.2 * Math.sin(P * 9 + r.phase) +
                  0.06 * Math.sin(P * 23 + r.phase * 2),
                z = r.size * (r.ambient ? 0.9 : 1),
                C = r.ambient ? 0.55 : 0.95;
              (c.save(), (c.globalCompositeOperation = "lighter"));
              let x = c.createRadialGradient(r.x, r.y, 0, r.x, r.y, z * 3.2);
              (x.addColorStop(
                0,
                `rgba(255, 214, 130, ${(0.55 * H * C).toFixed(3)})`,
              ),
                x.addColorStop(
                  0.5,
                  `rgba(255, 150, 60, ${(0.22 * H * C).toFixed(3)})`,
                ),
                x.addColorStop(1, "rgba(255, 120, 40, 0)"),
                (c.fillStyle = x),
                c.beginPath(),
                c.arc(r.x, r.y, z * 3.2, 0, Math.PI * 2),
                c.fill(),
                c.restore());
              let E = c.createLinearGradient(r.x, r.y - z, r.x, r.y + z * 1.2);
              if (
                (E.addColorStop(
                  0,
                  `rgba(255, 236, 176, ${(0.95 * C).toFixed(3)})`,
                ),
                E.addColorStop(
                  0.55,
                  `rgba(255, 176, 84, ${(0.9 * C).toFixed(3)})`,
                ),
                E.addColorStop(
                  1,
                  `rgba(255, 120, 60, ${(0.75 * C).toFixed(3)})`,
                ),
                (c.fillStyle = E),
                c.beginPath(),
                c.moveTo(r.x - z * 0.62, r.y - z * 0.9),
                c.quadraticCurveTo(
                  r.x,
                  r.y - z * 1.25,
                  r.x + z * 0.62,
                  r.y - z * 0.9,
                ),
                c.lineTo(r.x + z * 0.78, r.y + z * 0.95),
                c.quadraticCurveTo(
                  r.x,
                  r.y + z * 1.25,
                  r.x - z * 0.78,
                  r.y + z * 0.95,
                ),
                c.closePath(),
                c.fill(),
                (c.fillStyle = `rgba(255, 250, 220, ${(0.9 * H * C).toFixed(3)})`),
                c.beginPath(),
                c.ellipse(
                  r.x,
                  r.y + z * 0.55,
                  z * 0.22,
                  z * 0.36 * H,
                  0,
                  0,
                  Math.PI * 2,
                ),
                c.fill(),
                !r.ambient &&
                  (Math.random() < 0.35 &&
                    ic.push({
                      x: r.x + (Math.random() - 0.5) * z,
                      y: r.y + z,
                      vx: (Math.random() - 0.5) * 0.4,
                      vy: 0.3 + Math.random() * 0.5,
                      life: 1,
                    }),
                  r.text))
              ) {
                let A = (performance.now() - r.born) / 1e3,
                  q = Math.min(1, A * 1.2) * 0.92;
                (c.save(),
                  (c.font = `500 ${R < 520 ? 12 : 13}px "PingFang SC", "Microsoft YaHei", sans-serif`),
                  (c.textAlign = "center"),
                  (c.textBaseline = "middle"),
                  (c.shadowColor = "rgba(255, 190, 110, 0.9)"),
                  (c.shadowBlur = 8),
                  (c.fillStyle = `rgba(255, 240, 210, ${q.toFixed(3)})`));
                let Q = c.measureText(r.text).width,
                  Y = Math.max(Q / 2 + 8, Math.min(R - Q / 2 - 8, r.x));
                (c.fillText(r.text, Y, r.y + z * 1.25 + 14), c.restore());
              }
            }
            (c.save(), (c.globalCompositeOperation = "lighter"));
            for (let s = ic.length - 1; s >= 0; s--) {
              let r = ic[s];
              if (
                ((r.x += r.vx), (r.y += r.vy), (r.life -= 0.02), r.life <= 0)
              ) {
                ic.splice(s, 1);
                continue;
              }
              ((c.fillStyle = `rgba(255, 190, 100, ${(r.life * 0.8).toFixed(3)})`),
                c.beginPath(),
                c.arc(r.x, r.y, 1.3 * r.life, 0, Math.PI * 2),
                c.fill());
            }
            if ((c.restore(), c.restore(), dv)) {
              Math.random() < 0.25 &&
                Cn.push({
                  x: R * (0.15 + Math.random() * 0.9),
                  y: X * Math.random() * 0.25,
                  vx: -(7 + Math.random() * 6),
                  vy: 3 + Math.random() * 3,
                  len: 80 + Math.random() * 70,
                  life: 1,
                  hue: [48, 330, 195, 280][Math.floor(Math.random() * 4)],
                });
              for (let s of Vs)
                ((s.phase += 0.05),
                  (s.rot += s.vrot * 2),
                  (s.y += s.vy * 2.2),
                  (s.x += s.vx + Math.sin(s.phase) * 1.4),
                  s.y > X + 12 && ((s.y = -12), (s.x = Math.random() * R)),
                  s.x < -12 && (s.x = R + 12),
                  s.x > R + 12 && (s.x = -12),
                  s.crystalline
                    ? b0(s)
                    : ((c.fillStyle = `rgba(240, 250, 255, ${s.alpha.toFixed(3)})`),
                      c.beginPath(),
                      c.arc(s.x, s.y, s.size, 0, Math.PI * 2),
                      c.fill()));
            }
            let Hn = X - (jt ? 104 : 112);
            if (
              (c.save(),
              /* GB-5 polish: fade bottom HUD text while photo / gift / letter card is open */
              ((ybHudA +=
                ((h.current !== null ||
                V.current !== null ||
                T.current ||
                ybEggRef.current
                  ? 0
                  : 1) -
                  ybHudA) *
                0.12),
              (c.globalAlpha = ybHudA < 0.01 ? 0 : ybHudA)),
              (c.textAlign = "center"),
              (c.textBaseline = "middle"),
              (c.font = `600 ${jt ? 11 : 13}px Georgia, serif`),
              (c.fillStyle = "rgba(255, 236, 186, 0.9)"),
              c.fillText("M E R R Y   C H R I S T M A S", bl, Hn - 36),
              _)
            ) {
              let s = jt ? 38 : 48;
              c.font = `700 ${s}px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", serif`;
              let r = c.createLinearGradient(
                bl - 70,
                Hn - 12,
                bl + 70,
                Hn + 26,
              );
              (r.addColorStop(0, g.titleTop),
                r.addColorStop(0.5, g.titleMid),
                r.addColorStop(1, g.titleBot),
                (c.shadowColor = "rgba(255, 190, 230, 0.5)"),
                (c.shadowBlur = 7),
                (c.fillStyle = r),
                c.fillText("\u5AE3 \u5B9D", bl, Hn + 6));
            }
            ((c.shadowBlur = 0),
              (c.font = `400 ${jt ? 13 : 15}px "PingFang SC", "Microsoft YaHei", sans-serif`),
              (c.fillStyle = "rgba(236, 244, 255, 0.88)"),
              c.fillText(
                d.current === "dark"
                  ? "\u8F7B\u89E6\u5C4F\u5E55\uFF0C\u70B9\u4EAE\u5C5E\u4E8E\u5AE3\u5B9D\u7684\u661F\u6CB3"
                  : Vu > 0.1
                    ? "\u7EE7\u7EED\u653E\u5927\u6216\u8F7B\u70B9\u7167\u7247\uFF0C\u6253\u5F00\u6211\u4EEC\u7684\u5168\u56FE\u56DE\u5FC6"
                    : _
                      ? "\u6811\u91CC\u85CF\u7740\u6211\u4EEC\u8FD9\u4E00\u5E74\u7684 17 \u4E2A\u77AC\u95F4 \xB7 \u53CC\u6307\u653E\u5927\u89E3\u9501"
                      : `\u661F\u6CB3\u4E3A\u4F60\u5199\u4E0B\uFF1A${Ki[Math.max(0, Math.min(Ki.length - 1, j.current))]}`,
                bl,
                _ ? Hn + 40 : Hn + 10,
              ),
              /* GB-5 polish: top hint removed (overlapped the countdown pill) */
              c.restore(),
              (Zt = window.requestAnimationFrame(l1)));
          };
        return (
          (Zt = window.requestAnimationFrame(l1)),
          () => {
            (window.cancelAnimationFrame(Zt),
              Ul.disconnect(),
              window.removeEventListener("resize", Gt),
              Z.removeEventListener("pointerdown", Is),
              window.removeEventListener("pointermove", Ps),
              window.removeEventListener("pointerup", cc),
              window.removeEventListener("pointercancel", cc),
              Z.removeEventListener("wheel", t1));
            try {
              window.removeEventListener("deviceorientation", Xs);
            } catch {}
          }
        );
      }, []));
    let Zy = () => {
        let N = ["aurora", "cyber", "rose"],
          Z = N[(N.indexOf(Fi) + 1) % N.length];
        wy(Z);
      },
      Ky = () => {
        if ((Hu === "dark" && W.current && W.current(), Va(), ki === "tree"))
          (Ds(0), (j.current = 0), l0("name"));
        else if (Yu < Ki.length - 1) {
          let N = Yu + 1;
          (Ds(N), (j.current = N));
        } else l0("tree");
        (_t(659.25),
          window.setTimeout(() => _t(987.77), 120),
          window.setTimeout(() => _t(1318.5), 240));
      },
      Jy =
        ki === "tree"
          ? "\u661F\u6CB3\u53D8\u5AE3\u5B9D"
          : Yu < Ki.length - 1
            ? "\u4E0B\u4E00\u53E5\u8868\u767D"
            : "\u56DE\u5230\u5723\u8BDE\u6811",
      Bs = () => {
        (Va(),
          y.current && y.current(),
          _t(1318.5),
          window.setTimeout(() => _t(1567.98), 100),
          window.setTimeout(() => _t(2093), 200));
      },
      Fy = () => {
        try {
          let N = window.DeviceMotionEvent;
          N &&
            typeof N.requestPermission == "function" &&
            N.requestPermission().catch(() => {});
        } catch {}
        try {
          let N = window.DeviceOrientationEvent;
          N &&
            typeof N.requestPermission == "function" &&
            N.requestPermission().catch(() => {});
        } catch {}
      },
      ky = () => {
        (Fy(), Bs());
      };
    (0, L.useEffect)(() => {
      let N = 0,
        Z = 0,
        c = 0,
        R = 0,
        X = !1,
        $t = (Zt) => {
          let Gt = Zt.accelerationIncludingGravity || Zt.acceleration;
          if (!Gt || Gt.x === null || Gt.y === null || Gt.z === null) return;
          let Ul = Gt.x || 0,
            Bt = Gt.y || 0,
            Wt = Gt.z || 0;
          if (X) {
            let It = Math.abs(Ul - Z) + Math.abs(Bt - c) + Math.abs(Wt - R),
              On = performance.now();
            It > 28 && On - N > 2500 && ((N = On), Bs());
          }
          ((Z = Ul), (c = Bt), (R = Wt), (X = !0));
        };
      try {
        window.addEventListener("devicemotion", $t);
      } catch {}
      return () => {
        try {
          window.removeEventListener("devicemotion", $t);
        } catch {}
      };
    }, []);
    let $y = () => {
        (d.current === "dark" && W.current && W.current(), qu(!0));
      },
      Ys = () => {
        let N =
          Hs.trim() ||
          "\u613F\u8001\u9648\u548C\u5AE3\u5B9D\u5C81\u5C81\u5E74\u5E74";
        (Va(),
          $.current && $.current(N),
          _t(523.25),
          window.setTimeout(() => _t(659.25), 140),
          window.setTimeout(() => _t(783.99), 280),
          qu(!1),
          n0(""));
      },
      Wy = (() => {
        let N = new Date("2026-12-25T00:00:00+08:00").getTime(),
          Z = new Date("2026-12-26T00:00:00+08:00").getTime(),
          c = new Date("2027-01-01T00:00:00+08:00").getTime(),
          R = (X) => {
            let $t = Math.max(0, Math.floor(X / 6e4)),
              Zt = Math.floor($t / 1440),
              Gt = Math.floor(($t % 1440) / 60),
              Ul = $t % 60;
            return `${Zt}\u5929 ${Gt}\u65F6 ${Ul}\u5206`;
          };
        return wu < N
          ? `\u2728 \u8001\u9648 & \u5AE3\u5B9D \xB7 \u8DDD\u5723\u8BDE\u8282 ${R(N - wu)}`
          : wu < Z
            ? "\u{1F384} \u5723\u8BDE\u5FEB\u4E50 \xB7 \u8001\u9648 & \u5AE3\u5B9D"
            : wu < c
              ? `\u2728 \u8001\u9648 & \u5AE3\u5B9D \xB7 \u8DDD 2027 \u65B0\u5E74 ${R(c - wu)}`
              : "\u2728 \u8001\u9648 & \u5AE3\u5B9D \xB7 \u65B0\u7684\u4E00\u5E74\uFF0C\u7EE7\u7EED\u4E00\u8D77";
      })(),
      Iy = () => {
        (Va(),
          Ns(!0),
          As((N) =>
            N === "off" ? "merry" : N === "merry" ? "silent" : "off",
          ));
      },
      Py = () => {
        W.current && W.current();
      },
      qs = () => {
        ((lt.current = !1), _s(!1), e0(!1));
      },
      En = () => {
        ((v.current = performance.now() + 900),
          M.current > 1.38 && (M.current = 1.32),
          (h.current = null),
          Qa(null),
          Ii(!1),
          qs());
      },
      Gu = (N) => {
        (ybSetDir(N < 0 ? "prev" : "next"),
          Qa((Z) => (Z === null ? 0 : (Z + N + ue.length) % ue.length)),
          $i((Z) => Z + 1));
      },
      tv = () => {
        (d.current === "dark" && W.current && W.current(),
          l0("tree"),
          Mn(!1),
          Bu(null),
          M.current > 1.3 && (M.current = 1.1),
          h.current === null && (ybSetDir("jump"), (h.current = 0), Qa(0)),
          (lt.current = !0),
          _s(!0),
          e0(!1),
          $i((N) => N + 1),
          _t(880));
      },
      lv = () => {
        Xa ? (qs(), En()) : tv();
      },
      ev = () => {
        (e0((N) => !N), $i((N) => N + 1));
      };
    (0, L.useEffect)(() => {
      if (!Xa || Sn || xn === null) return;
      let N = window.setTimeout(() => {
        (ybSetDir("next"),
          Qa((Z) => (Z === null ? 0 : (Z + 1) % ue.length)));
      }, 4200);
      return () => window.clearTimeout(N);
    }, [Xa, Sn, xn, Rs]);
    let i0 = (0, L.useRef)(null),
      av = (N) => {
        let Z = N.nativeEvent.touches[0];
        Z && (i0.current = { x: Z.clientX, y: Z.clientY });
      },
      nv = (N) => {
        let Z = i0.current;
        i0.current = null;
        let c = N.nativeEvent.changedTouches[0];
        if (!Z || !c) return;
        let R = c.clientX - Z.x,
          X = c.clientY - Z.y;
        Math.abs(R) > 40 &&
          Math.abs(R) > Math.abs(X) * 1.2 &&
          Gu(R < 0 ? 1 : -1);
      };
    (0, L.useEffect)(() => {
      let N = (Z) => {
        h.current !== null
          ? Z.key === "ArrowLeft"
            ? Gu(-1)
            : Z.key === "ArrowRight"
              ? Gu(1)
              : Z.key === "Escape" &&
            (ybZoomRef.current ? ybSetZoom(!1) : En())
          : Z.key === "Escape" && (Bu(null), Mn(!1), qu(!1), Wi(!1));
      };
      return (
        window.addEventListener("keydown", N),
        () => window.removeEventListener("keydown", N)
      );
    }, []);
    let Pi = (N) => {
        (Va(),
          (i.current[N] = !0),
          Bu(N),
          _t(1046.5),
          window.setTimeout(() => _t(1318.5), 110),
          window.setTimeout(() => _t(1567.98), 220));
        let Z = n.current[N],
          c = l.current;
        if (Z && c && b.current) {
          let R = Z.getBoundingClientRect(),
            X = c.getBoundingClientRect();
          b.current(
            R.left - X.left + R.width / 2,
            R.top - X.top + R.height / 2,
            1.2,
          );
        } else U.current && U.current(!1);
      },
      uv = () => {
        (Mn(!1), U.current && U.current(!0));
      },
      Lt = {
        pointerEvents: "auto",
        padding: "7px 11px",
        borderRadius: "999px",
        border: `1px solid ${t.border.default}`,
        backgroundColor: t.bg.elevated,
        color: t.text.primary,
        fontSize: "12px",
        cursor: "pointer",
        opacity: 0.92,
      },
      zn = {
        ...Lt,
        padding: "7px 9px",
        fontSize: "11.5px",
        whiteSpace: "nowrap",
      },
      ie = xn !== null ? ue[xn] : null;
    return (0, D.jsxs)("div", {
      ref: l,
      style: {
        position: "relative",
        width: "100%",
        height: "100dvh",
        minHeight: "580px",
        overflow: "hidden",
        backgroundColor: t.bg.base,
      },
      children: [
        (0, D.jsx)("style", {
          children: `
@keyframes jyMemIn { 0% { opacity: 0; transform: scale(0.86) translateY(14px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }
@keyframes jyFadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }
@keyframes jyTourBar { 0% { width: 0%; } 100% { width: 100%; } }
@keyframes jyTitleIn { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
@keyframes ybSlideNext { 0% { opacity: 0; transform: perspective(900px) translateX(46px) rotateY(-14deg) scale(0.97); } 100% { opacity: 1; transform: perspective(900px) translateX(0) rotateY(0) scale(1); } }
@keyframes ybSlidePrev { 0% { opacity: 0; transform: perspective(900px) translateX(-46px) rotateY(14deg) scale(0.97); } 100% { opacity: 1; transform: perspective(900px) translateX(0) rotateY(0) scale(1); } }
@keyframes ybJumpIn { 0% { opacity: 0; transform: scale(0.94); } 100% { opacity: 1; transform: scale(1); } }
@keyframes ybKenBurns { 0% { transform: scale(1); } 100% { transform: scale(1.07); } }
@keyframes ybZoomIn { 0% { opacity: 0; transform: scale(0.92); } 100% { opacity: 1; transform: scale(1); } }
.ybFilmstrip::-webkit-scrollbar { display: none; }
@keyframes ybEggGlow { 0%, 100% { box-shadow: 0 0 10px rgba(255, 206, 120, 0.25); } 50% { box-shadow: 0 0 22px rgba(255, 214, 130, 0.6); } }
`,
        }),
        (0, D.jsx)("canvas", {
          ref: e,
          style: {
            position: "relative",
            zIndex: 0,
            display: "block",
            width: "100%",
            height: "100%",
            touchAction: "none",
            cursor: "grab",
          },
        }),
        ue.map((N, Z) =>
          (0, D.jsx)(
            "div",
            {
              ref: (c) => {
                a.current[Z] = c;
              },
              onClick: () => {
                (ybSetDir("jump"), (h.current = Z), Qa(Z), _t(783.99));
              },
              /* GB-5 polaroid ornaments: outer positioned div keeps its transform/opacity
                 untouched (the 3D loop writes style.transform/opacity here). All styling
                 and the alternating tilt live on the inner wrapper. */
              style: {
                position: "absolute",
                top: 0,
                left: 0,
                width: "104px",
                padding: "0",
                opacity: 0,
                pointerEvents: "none",
                cursor: "pointer",
                willChange: "transform, opacity",
              },
              children: (0, D.jsxs)("div", {
                className: "ybPolaroid",
                style: {
                  position: "relative",
                  marginTop: "9px",
                  padding: "5px 5px 0",
                  borderRadius: "3px",
                  background:
                    "#fbf5e8",
                  border: "1px solid rgba(214, 176, 104, 0.75)",
                  boxShadow:
                    "0 0 16px 3px rgba(255, 206, 120, 0.42), 0 6px 14px rgba(0, 0, 0, 0.45), inset 0 0 0 1px rgba(255, 255, 255, 0.7)",
                  transform: "rotate(" + ybTilt(Z) + "deg)",
                  transformOrigin: "50% -6px",
                },
                children: [
                  (0, D.jsx)("span", {
                    className: "ybPolaroidRing",
                    "aria-hidden": "true",
                    style: {
                      position: "absolute",
                      left: "50%",
                      top: "-13px",
                      width: "11px",
                      height: "11px",
                      marginLeft: "-6.5px",
                      borderRadius: "50%",
                      border: "2px solid #e8bf62",
                      background: "rgba(255, 244, 214, 0.18)",
                      boxShadow:
                        "0 0 6px rgba(255, 214, 120, 0.85), inset 0 0 2px rgba(120, 80, 10, 0.5)",
                    },
                  }),
                  (0, D.jsx)("span", {
                    "aria-hidden": "true",
                    style: {
                      position: "absolute",
                      left: "50%",
                      top: "-3px",
                      width: "1.5px",
                      height: "5px",
                      marginLeft: "-0.75px",
                      background:
                        "linear-gradient(180deg, #f6d98a, #b8862f)",
                    },
                  }),
                  (0, D.jsx)("div", {
                    style: {
                      borderRadius: "1px",
                      overflow: "hidden",
                      boxShadow:
                        "inset 0 0 0 1px rgba(90, 60, 20, 0.25), 0 1px 2px rgba(60, 40, 10, 0.25)",
                      backgroundColor: "#2a1d12",
                    },
                    children: (0, D.jsx)(t0, {
                      src: N.src,
                      alt: N.alt,
                      fit: "cover",
                      width: 92,
                      height: 66,
                    }),
                  }),
                  (0, D.jsx)("div", {
                    style: {
                      height: "22px",
                      lineHeight: "22px",
                      padding: "0 1px",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.2px",
                      fontFamily:
                        '"Kaiti SC", "STKaiti", "KaiTi", "Noto Serif CJK SC", serif',
                      textAlign: "center",
                      color: "#3b2616",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    },
                    children: N.title,
                  }),
                ],
              }),
            },
            N.id,
          ),
        ),
        ye.map((N, Z) =>
          (0, D.jsx)(
            "div",
            {
              ref: (c) => {
                n.current[Z] = c;
              },
              onClick: () => Pi(Z),
              "aria-label": `\u6253\u5F00\u793C\u7269\uFF1A${N.title}`,
              style: {
                position: "absolute",
                top: 0,
                left: 0,
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                opacity: 0,
                pointerEvents: "none",
                cursor: "pointer",
                willChange: "transform, opacity",
              },
              children: (0, D.jsx)("span", {
                ref: (c) => {
                  u.current[Z] = c;
                },
                style: {
                  position: "absolute",
                  right: "4px",
                  top: "2px",
                  width: "15px",
                  height: "15px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #fff3b0, #f2b632)",
                  color: "#5a3a00",
                  fontSize: "10px",
                  fontWeight: 700,
                  lineHeight: "15px",
                  textAlign: "center",
                  boxShadow: "0 0 8px rgba(255, 214, 102, 0.9)",
                  opacity: 0,
                  transition: "opacity 0.3s",
                },
                children: "\u2713",
              }),
            },
            N.title,
          ),
        ),
        (Hu === "dark" || u0) &&
          (0, D.jsxs)("div", {
            style: {
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 24px",
              textAlign: "center",
              pointerEvents: "none",
              zIndex: 1050,
            },
            children: [
              (0, D.jsxs)("div", {
                style: {
                  marginBottom: "22px",
                  transition: "opacity 0.9s ease, transform 0.9s ease",
                  opacity: u0 ? 0 : 1,
                  transform: u0
                    ? "translateY(-28px) scale(1.03)"
                    : "translateY(0) scale(1)",
                },
                children: [
                  (0, D.jsx)("div", {
                    style: {
                      fontSize: "12px",
                      letterSpacing: "4px",
                      color: "rgba(255, 228, 174, 0.92)",
                      textShadow: "0 0 12px rgba(255, 200, 120, 0.55)",
                      marginBottom: "8px",
                      animation: "jyTitleIn 1.1s ease-out both",
                    },
                    children: "2026 \xB7 \u81F4\u5AE3\u5B9D",
                  }),
                  (0, D.jsx)("div", {
                    style: {
                      fontSize: "16px",
                      fontWeight: 500,
                      lineHeight: 1.65,
                      color: "rgba(255, 246, 252, 0.94)",
                      textShadow:
                        "0 0 18px rgba(255, 198, 228, 0.5), 0 2px 10px rgba(0, 0, 0, 0.65)",
                      animation: "jyTitleIn 1.4s ease-out 0.25s both",
                    },
                    children:
                      "\u8001\u9648\u628A\u8FD9\u4E00\u5E74\u7684 17 \u4E2A\u77AC\u95F4\uFF0C\u85CF\u8FDB\u4E86\u4E00\u68F5\u661F\u6CB3\u5723\u8BDE\u6811",
                  }),
                ],
              }),
              Hu === "dark" &&
                (0, D.jsx)("button", {
                  type: "button",
                  onClick: Py,
                  style: {
                    pointerEvents: "auto",
                    padding: "12px 26px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255, 224, 180, 0.55)",
                    backgroundColor: "rgba(16, 20, 38, 0.68)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    boxShadow: "0 0 24px rgba(255, 204, 140, 0.28)",
                    color: "#fff8ee",
                    fontSize: "15px",
                    fontWeight: 600,
                    cursor: "pointer",
                    opacity: 0.96,
                    animation: "jyTitleIn 1.5s ease-out 0.45s both",
                  },
                  children: "\u70B9\u4EAE\u5AE3\u5B9D\u7684\u5723\u8BDE\u6811",
                }),
            ],
          }),
        ie &&
          (0, D.jsx)("div", {
            onClick: En,
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 1200,
              animation: "jyFadeIn 0.35s ease-out",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px",
              backgroundColor: "rgba(4, 8, 20, 0.56)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
            },
            children: (0, D.jsxs)(
              "div",
              {
                onClick: (N) => N.stopPropagation(),
                onTouchStart: av,
                onTouchEnd: nv,
                style: {
                  width: "100%",
                  maxWidth: "360px",
                  maxHeight: "86dvh",
                  animation: "jyMemIn 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)",
                  touchAction: "pan-y",
                  overflowY: "auto",
                  /* GB-5 keepsake photo card */
                  borderRadius: "20px",
                  border: "1px solid rgba(236, 200, 128, 0.62)",
                  background:
                    "linear-gradient(165deg, rgba(34, 24, 30, 0.82) 0%, rgba(16, 14, 30, 0.8) 55%, rgba(10, 12, 26, 0.84) 100%)",
                  backdropFilter: "blur(14px) saturate(1.15)",
                  WebkitBackdropFilter: "blur(14px) saturate(1.15)",
                  boxShadow:
                    "0 18px 52px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 236, 190, 0.08) inset, inset 0 1px 0 rgba(255, 240, 210, 0.16), 0 0 34px hsla(" +
                    ie.moodHue +
                    ", 85%, 68%, 0.32), 0 0 70px hsla(" +
                    ie.moodHue +
                    ", 80%, 60%, 0.14)",
                  color: "#ffffff",
                  padding: "12px 12px 12px",
                },
                children: [
                  ybEggPending &&
                    (0, D.jsx)("button", {
                      type: "button",
                      className: "ybEggBanner",
                      onClick: () => {
                        (Xa && qs(), En(), ybEggReopen());
                      },
                      style: {
                        display: "block",
                        width: "100%",
                        marginBottom: "8px",
                        padding: "6px 10px",
                        borderRadius: "999px",
                        border: "1px solid rgba(255, 222, 150, 0.75)",
                        background:
                          "linear-gradient(90deg, rgba(255, 214, 130, 0.22), rgba(255, 236, 190, 0.34), rgba(255, 214, 130, 0.22))",
                        color: "#fff1cc",
                        fontSize: "11.5px",
                        letterSpacing: "0.5px",
                        cursor: "pointer",
                        boxShadow: "0 0 16px rgba(255, 206, 120, 0.35)",
                        animation: "ybEggGlow 2.2s ease-in-out infinite",
                      },
                      children:
                        "\u2728 17 \u4E2A\u56DE\u5FC6\u5DF2\u5168\u90E8\u70B9\u4EAE \xB7 \u70B9\u6211\u5F00\u542F\u9690\u85CF\u5F69\u86CB",
                    }),
                  Xa &&
                    (0, D.jsxs)("div", {
                      style: { marginBottom: "8px" },
                      children: [
                        (0, D.jsxs)("div", {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "8px",
                            marginBottom: "6px",
                          },
                          children: [
                            (0, D.jsxs)("span", {
                              style: {
                                fontSize: "12px",
                                color: "#ffe3f1",
                                letterSpacing: "0.5px",
                              },
                              children: [
                                Sn
                                  ? "\u5DE1\u6E38\u5DF2\u6682\u505C"
                                  : "\u5DE1\u6E38\u4E2D",
                                " \xB7 ",
                                ie.id + 1,
                                "/",
                                ue.length,
                              ],
                            }),
                            (0, D.jsxs)("div", {
                              style: { display: "flex", gap: "6px" },
                              children: [
                                (0, D.jsx)("button", {
                                  type: "button",
                                  onClick: ev,
                                  style: {
                                    ...Lt,
                                    padding: "4px 10px",
                                    fontSize: "11px",
                                  },
                                  children: Sn
                                    ? "\u7EE7\u7EED"
                                    : "\u6682\u505C",
                                }),
                                (0, D.jsx)("button", {
                                  type: "button",
                                  onClick: En,
                                  style: {
                                    ...Lt,
                                    padding: "4px 10px",
                                    fontSize: "11px",
                                  },
                                  children: "\u7ED3\u675F\u5DE1\u6E38",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, D.jsx)("div", {
                          style: {
                            height: "3px",
                            borderRadius: "999px",
                            backgroundColor: "rgba(255, 255, 255, 0.16)",
                            overflow: "hidden",
                          },
                          children: (0, D.jsx)(
                            "div",
                            {
                              style: {
                                height: "100%",
                                borderRadius: "999px",
                                background:
                                  "linear-gradient(90deg, #ffd6ec, #ffe08a)",
                                animation: "jyTourBar 4.2s linear forwards",
                                animationPlayState: Sn ? "paused" : "running",
                              },
                            },
                            `${ie.id}-${Rs}-${Sn ? "p" : "r"}`,
                          ),
                        }),
                      ],
                    }),
                  Ly
                    ? (0, D.jsxs)("div", {
                        children: [
                          (0, D.jsxs)("div", {
                            style: {
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              marginBottom: "10px",
                            },
                            children: [
                              (0, D.jsx)("div", {
                                style: {
                                  fontSize: "14px",
                                  fontWeight: 600,
                                  color: "#fff5fa",
                                },
                                children: [
                                  "\u2728 \u5168\u90E8 17 \u4E2A\u56DE\u5FC6\u77AC\u95F4",
                                  (0, D.jsx)("span", {
                                    style: {
                                      marginLeft: "8px",
                                      fontSize: "10.5px",
                                      fontWeight: 400,
                                      letterSpacing: "0.5px",
                                      color: "rgba(246, 223, 166, 0.7)",
                                    },
                                    children:
                                      "\u5DF2\u6536\u96C6 " +
                                      ybSeen.size +
                                      "/" +
                                      ue.length,
                                  }),
                                  ybSeen.size >= ue.length &&
                                    ybEggAck &&
                                    (0, D.jsx)("button", {
                                      type: "button",
                                      onClick: () => {
                                        (En(), ybEggReopen());
                                      },
                                      style: {
                                        marginLeft: "6px",
                                        padding: 0,
                                        border: "none",
                                        background: "none",
                                        color: "rgba(246, 223, 166, 0.8)",
                                        fontSize: "10.5px",
                                        cursor: "pointer",
                                        textDecoration: "underline",
                                        textUnderlineOffset: "2px",
                                        whiteSpace: "nowrap",
                                      },
                                      children: "\u2728 \u6084\u6084\u8BDD",
                                    }),
                                ],
                              }),
                              (0, D.jsx)("button", {
                                type: "button",
                                onClick: () => Ii(!1),
                                style: {
                                  ...Lt,
                                  padding: "5px 10px",
                                  fontSize: "11.5px",
                                  whiteSpace: "nowrap",
                                  flexShrink: 0,
                                },
                                children: "\u8FD4\u56DE\u5927\u56FE",
                              }),
                            ],
                          }),
                          (0, D.jsx)("div", {
                            style: {
                              display: "grid",
                              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                              gap: "7px",
                              marginBottom: "10px",
                            },
                            children: ue.map((N, Z) => {
                              let c = Z === ie.id;
                              return (0, D.jsxs)(
                                "button",
                                {
                                  type: "button",
                                  onClick: () => {
                                    (ybSetDir("jump"),
                                      (h.current = Z),
                                      Qa(Z),
                                      Ii(!1),
                                      $i((R) => R + 1),
                                      _t(783.99));
                                  },
                                  style: {
                                    padding: "3px",
                                    borderRadius: "10px",
                                    border: c
                                      ? "1.5px solid rgba(255, 206, 232, 0.95)"
                                      : "1px solid rgba(255, 255, 255, 0.16)",
                                    backgroundColor: c
                                      ? "rgba(255, 190, 224, 0.2)"
                                      : "rgba(255, 255, 255, 0.06)",
                                    cursor: "pointer",
                                    textAlign: "center",
                                    color: "#fff5fa",
                                    boxShadow: c
                                      ? "0 0 12px rgba(255, 180, 220, 0.4)"
                                      : "none",
                                  },
                                  children: [
                                    (0, D.jsx)("div", {
                                      style: {
                                        borderRadius: "6px",
                                        overflow: "hidden",
                                        width: "100%",
                                      },
                                      children: (0, D.jsx)(t0, {
                                        src: N.src,
                                        alt: N.alt,
                                        fit: "cover",
                                        ratio: "4/3",
                                      }),
                                    }),
                                    (0, D.jsxs)("div", {
                                      style: {
                                        marginTop: "3px",
                                        fontSize: "10px",
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        color: "rgba(255, 244, 250, 0.92)",
                                      },
                                      children: [
                                        ybSeen.has(N.id) &&
                                          (0, D.jsx)("span", {
                                            "aria-hidden": "true",
                                            style: {
                                              display: "inline-block",
                                              width: "4px",
                                              height: "4px",
                                              borderRadius: "50%",
                                              marginRight: "4px",
                                              verticalAlign: "middle",
                                              background: "#f0cd7e",
                                              boxShadow:
                                                "0 0 4px rgba(255, 214, 130, 0.8)",
                                            },
                                          }),
                                        Z + 1,
                                        ". ",
                                        N.title,
                                      ],
                                    }),
                                  ],
                                },
                                N.id,
                              );
                            }),
                          }),
                          (0, D.jsx)("div", {
                            style: {
                              display: "flex",
                              justifyContent: "flex-end",
                            },
                            children: (0, D.jsx)("button", {
                              type: "button",
                              onClick: En,
                              style: { ...Lt, fontWeight: 600 },
                              children: "\u6536\u8D77",
                            }),
                          }),
                        ],
                      })
                    : (0, D.jsxs)(D.Fragment, {
                        children: [
                          (0, D.jsxs)(
                            "div",
                            {
                              className: "ybSlide",
                              "data-yb-dir": ybDir,
                              style: {
                                animation:
                                  (ybDir === "prev"
                                    ? "ybSlidePrev"
                                    : ybDir === "next"
                                      ? "ybSlideNext"
                                      : "ybJumpIn") +
                                  " 0.48s cubic-bezier(0.2, 0.8, 0.2, 1) both",
                                transformOrigin:
                                  ybDir === "prev" ? "0% 50%" : "100% 50%",
                              },
                              children: [
                                (0, D.jsxs)("div", {
                                  className: "ybStage",
                                  "data-yb-wide": ybIsWide(ie.ratio) ? "1" : "0",
                                  onClick: () => ybSetZoom(!0),
                                  role: "button",
                                  "aria-label": "\u70B9\u51FB\u653E\u5927\u7167\u7247",
                                  style: {
                                    position: "relative",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    borderRadius: "14px",
                                    overflow: "hidden",
                                    marginBottom: "12px",
                                    padding: ybIsWide(ie.ratio)
                                      ? "26px 10px"
                                      : "8px",
                                    minHeight: ybIsWide(ie.ratio)
                                      ? "190px"
                                      : void 0,
                                    cursor: "zoom-in",
                                    background:
                                      "radial-gradient(ellipse 80% 70% at 50% 45%, hsla(" +
                                      ie.moodHue +
                                      ", 70%, 62%, 0.30), hsla(" +
                                      ie.moodHue +
                                      ", 55%, 30%, 0.16) 55%, rgba(8, 8, 20, 0.55) 100%), linear-gradient(160deg, rgba(255, 226, 170, 0.10), rgba(255, 255, 255, 0.02))",
                                    border:
                                      "1px solid rgba(236, 200, 128, 0.38)",
                                    boxShadow:
                                      "inset 0 0 28px rgba(0, 0, 0, 0.38), inset 0 0 0 4px rgba(255, 240, 210, 0.035)",
                                  },
                                  children: [
                                    (0, D.jsx)("div", {
                                      style: {
                                        width: "100%",
                                        borderRadius: "8px",
                                        overflow: "hidden",
                                        boxShadow:
                                          "0 8px 22px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 232, 190, 0.35)",
                                        backgroundColor: "rgba(0, 0, 0, 0.25)",
                                      },
                                      children: (0, D.jsx)(t0, {
                                        src: ie.src,
                                        alt: ie.alt,
                                        ratio: ie.ratio,
                                        fit: "contain",
                                        style: {
                                          transformOrigin: "50% 50%",
                                          animation: Xa
                                            ? "ybKenBurns 4.2s ease-in-out forwards"
                                            : void 0,
                                          animationPlayState: Sn
                                            ? "paused"
                                            : "running",
                                          willChange: Xa
                                            ? "transform"
                                            : void 0,
                                        },
                                      }),
                                    }),
                                    (0, D.jsx)("span", {
                                      "aria-hidden": "true",
                                      style: {
                                        position: "absolute",
                                        right: "8px",
                                        bottom: "8px",
                                        padding: "2px 8px",
                                        borderRadius: "999px",
                                        fontSize: "10px",
                                        letterSpacing: "0.5px",
                                        color: "rgba(255, 244, 222, 0.92)",
                                        background: "rgba(10, 10, 22, 0.55)",
                                        border:
                                          "1px solid rgba(236, 200, 128, 0.45)",
                                        pointerEvents: "none",
                                      },
                                      children: "\u26F6 \u70B9\u56FE\u653E\u5927",
                                    }),
                                  ],
                                }),
                                (0, D.jsxs)("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "10px",
                                    marginBottom: "6px",
                                  },
                                  children: [
                                    (0, D.jsx)("span", {
                                      "aria-hidden": "true",
                                      style: {
                                        height: "1px",
                                        width: "34px",
                                        background:
                                          "linear-gradient(90deg, transparent, rgba(236, 200, 128, 0.8))",
                                      },
                                    }),
                                    (0, D.jsxs)("span", {
                                      className: "ybIndexPill",
                                      style: {
                                        padding: "2px 10px",
                                        borderRadius: "999px",
                                        border:
                                          "1px solid rgba(236, 200, 128, 0.6)",
                                        background:
                                          "linear-gradient(180deg, rgba(255, 226, 170, 0.16), rgba(255, 206, 120, 0.06))",
                                        color: "#f6dfa6",
                                        fontSize: "10.5px",
                                        letterSpacing: "2px",
                                        fontFamily: "Georgia, 'Times New Roman', serif",
                                      },
                                      children: [
                                        String(ie.id + 1).padStart(2, "0"),
                                        " / ",
                                        String(ue.length).padStart(2, "0"),
                                      ],
                                    }),
                                    (0, D.jsx)("span", {
                                      "aria-hidden": "true",
                                      style: {
                                        height: "1px",
                                        width: "34px",
                                        background:
                                          "linear-gradient(90deg, rgba(236, 200, 128, 0.8), transparent)",
                                      },
                                    }),
                                  ],
                                }),
                                (0, D.jsx)("div", {
                                  style: {
                                    fontSize: "18px",
                                    fontWeight: 600,
                                    letterSpacing: "1.5px",
                                    textAlign: "center",
                                    marginBottom: "5px",
                                    fontFamily: '"Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", "SimSun", serif',
                                    background:
                                      "linear-gradient(90deg, #fff4d6, #ffe3ee 50%, #ffe7a8)",
                                    WebkitBackgroundClip: "text",
                                    backgroundClip: "text",
                                    color: "transparent",
                                  },
                                  children: ie.title,
                                }),
                                (0, D.jsx)("div", {
                                  style: {
                                    fontSize: "13px",
                                    color: "rgba(255, 244, 236, 0.88)",
                                    lineHeight: 1.7,
                                    textAlign: "center",
                                    letterSpacing: "0.4px",
                                    padding: "0 6px",
                                    marginBottom: "10px",
                                    fontFamily: '"Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", "SimSun", serif',
                                  },
                                  children: ie.caption,
                                }),
                              ],
                            },
                            "ybslide-" + ie.id,
                          ),
                          (0, D.jsx)("div", {
                            ref: ybStrip,
                            className: "ybFilmstrip",
                            "aria-label": "\u56DE\u5FC6\u80F6\u7247\u6761",
                            onTouchStart: (N) => N.stopPropagation(),
                            onTouchEnd: (N) => N.stopPropagation(),
                            style: {
                              display: "flex",
                              gap: "6px",
                              overflowX: "auto",
                              overflowY: "hidden",
                              padding: "7px 6px",
                              marginBottom: "8px",
                              borderRadius: "10px",
                              touchAction: "pan-x",
                              scrollbarWidth: "none",
                              WebkitOverflowScrolling: "touch",
                              background:
                                "linear-gradient(180deg, rgba(0, 0, 0, 0.42), rgba(20, 14, 10, 0.5))",
                              border: "1px solid rgba(236, 200, 128, 0.22)",
                              backgroundImage:
                                "radial-gradient(circle, rgba(236, 200, 128, 0.35) 1px, transparent 1.4px), radial-gradient(circle, rgba(236, 200, 128, 0.35) 1px, transparent 1.4px), linear-gradient(180deg, rgba(0, 0, 0, 0.42), rgba(20, 14, 10, 0.5))",
                              backgroundSize:
                                "10px 4px, 10px 4px, 100% 100%",
                              backgroundPosition:
                                "3px 1px, 3px calc(100% - 1px), 0 0",
                              backgroundRepeat:
                                "repeat-x, repeat-x, no-repeat",
                            },
                            children: ue.map((N, Z) => {
                              let c = Z === ie.id;
                              return (0, D.jsx)(
                                "button",
                                {
                                  type: "button",
                                  "data-yb-active": c ? "1" : "0",
                                  "aria-label":
                                    Z + 1 + ". " + N.title,
                                  onClick: () => {
                                    if (Z === ie.id) return;
                                    (ybSetDir(Z > ie.id ? "next" : "prev"),
                                      (h.current = Z),
                                      Qa(Z),
                                      $i((R) => R + 1),
                                      _t(783.99));
                                  },
                                  style: {
                                    flex: "0 0 auto",
                                    width: "50px",
                                    height: "38px",
                                    padding: "2px",
                                    borderRadius: "6px",
                                    border: c
                                      ? "1.5px solid rgba(255, 214, 130, 0.98)"
                                      : "1px solid rgba(255, 255, 255, 0.14)",
                                    backgroundColor: c
                                      ? "rgba(255, 214, 130, 0.18)"
                                      : "rgba(255, 255, 255, 0.05)",
                                    boxShadow: c
                                      ? "0 0 10px rgba(255, 206, 120, 0.75)"
                                      : "none",
                                    opacity: c ? 1 : 0.72,
                                    cursor: "pointer",
                                    transition:
                                      "opacity 0.25s, box-shadow 0.25s",
                                  },
                                  children: (0, D.jsx)("div", {
                                    style: {
                                      borderRadius: "4px",
                                      overflow: "hidden",
                                      width: "100%",
                                      height: "100%",
                                    },
                                    children: (0, D.jsx)(t0, {
                                      src: N.src,
                                      alt: N.alt,
                                      fit: "cover",
                                      width: "100%",
                                      height: "100%",
                                    }),
                                  }),
                                },
                                N.id,
                              );
                            }),
                          }),
                          (0, D.jsx)("div", {
                            style: {
                              fontSize: "10.5px",
                              color: "rgba(255, 236, 220, 0.55)",
                              marginBottom: "8px",
                              textAlign: "center",
                            },
                            children:
                              "\u5DE6\u53F3\u6ED1\u52A8\u5207\u6362 \xB7 \u80CC\u666F\u5723\u8BDE\u6811\u4F1A\u968F\u8FD9\u5F20\u56DE\u5FC6\u53D8\u6362\u5149\u8272",
                          }),
                          (0, D.jsxs)("div", {
                            style: {
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "6px",
                            },
                            children: [
                              (0, D.jsxs)("div", {
                                style: { display: "flex", gap: "6px" },
                                children: [
                                  (0, D.jsx)("button", {
                                    type: "button",
                                    onClick: () => Gu(-1),
                                    style: Lt,
                                    children: "\u4E0A\u4E00\u5F20",
                                  }),
                                  (0, D.jsx)("button", {
                                    type: "button",
                                    onClick: () => Gu(1),
                                    style: Lt,
                                    children: "\u4E0B\u4E00\u5F20",
                                  }),
                                  (0, D.jsx)("button", {
                                    type: "button",
                                    onClick: () => Ii(!0),
                                    style: { ...Lt, padding: "7px 9px" },
                                    children: "\u5168\u90E8 17 \u5F20",
                                  }),
                                ],
                              }),
                              (0, D.jsx)("button", {
                                type: "button",
                                onClick: En,
                                style: { ...Lt, fontWeight: 600 },
                                children: "\u6536\u8D77",
                              }),
                            ],
                          }),
                        ],
                      }),
                ],
              },
              "yb-memory-card",
            ),
          }),
        ie &&
          ybZoom &&
          (0, D.jsxs)("div", {
            className: "ybZoomOverlay",
            role: "dialog",
            "aria-label": "\u653E\u5927\u67E5\u770B\uFF1A" + ie.title,
            onClick: (N) => {
              (N.stopPropagation(), ybSetZoom(!1));
            },
            onTouchStart: (N) => N.stopPropagation(),
            onTouchEnd: (N) => N.stopPropagation(),
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 1400,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding:
                "max(14px, env(safe-area-inset-top)) 10px max(14px, env(safe-area-inset-bottom))",
              background:
                "radial-gradient(ellipse at 50% 45%, hsla(" +
                ie.moodHue +
                ", 50%, 18%, 0.55), rgba(2, 3, 10, 0.94) 75%)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              animation: "jyFadeIn 0.25s ease-out",
              cursor: "zoom-out",
              touchAction: "none",
            },
            children: [
              (0, D.jsx)("img", {
                src: ie.src.startsWith("asset:")
                  ? "./assets/" + ie.src.slice(6)
                  : ie.src,
                alt: ie.alt,
                style: {
                  display: "block",
                  maxWidth: "100%",
                  maxHeight: "84dvh",
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                  borderRadius: "6px",
                  boxShadow:
                    "0 20px 60px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 226, 170, 0.35), 0 0 40px hsla(" +
                    ie.moodHue +
                    ", 80%, 65%, 0.25)",
                  animation:
                    "ybZoomIn 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both",
                },
              }),
              (0, D.jsxs)("div", {
                style: {
                  marginTop: "14px",
                  textAlign: "center",
                  color: "rgba(255, 240, 220, 0.9)",
                  pointerEvents: "none",
                },
                children: [
                  (0, D.jsx)("div", {
                    style: {
                      fontSize: "14px",
                      letterSpacing: "1.5px",
                      fontFamily:
                        "'Songti SC', 'STSong', 'Noto Serif CJK SC', 'SimSun', serif",
                    },
                    children: ie.title,
                  }),
                  (0, D.jsx)("div", {
                    style: {
                      marginTop: "6px",
                      fontSize: "11px",
                      letterSpacing: "1px",
                      color: "rgba(255, 226, 180, 0.7)",
                    },
                    children:
                      "\u8F7B\u89e6\u4EFB\u610F\u4F4D\u7F6E\u8FD4\u56DE\u56DE\u5FC6\u5361\u7247",
                  }),
                ],
              }),
            ],
          }),
        Fl !== null &&
          (0, D.jsx)("div", {
            onClick: () => Bu(null),
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 1250,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "18px",
              backgroundColor: "rgba(4, 8, 20, 0.56)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
              animation: "jyFadeIn 0.3s ease-out",
            },
            children: (0, D.jsxs)(
              "div",
              {
                onClick: (N) => N.stopPropagation(),
                style: {
                  width: "100%",
                  maxWidth: "330px",
                  borderRadius: "20px",
                  border: "1px solid rgba(255, 226, 170, 0.45)",
                  backgroundColor: "rgba(12, 12, 28, 0.56)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  boxShadow:
                    "0 16px 48px rgba(0, 0, 0, 0.42), 0 0 32px rgba(255, 206, 120, 0.22)",
                  color: "#ffffff",
                  padding: "22px 18px 16px",
                  textAlign: "center",
                  animation: "jyMemIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
                },
                children: [
                  (0, D.jsxs)("div", {
                    style: {
                      fontSize: "11px",
                      letterSpacing: "2px",
                      color: "rgba(255, 232, 180, 0.85)",
                    },
                    children: [
                      "\u6811\u5E95\u60CA\u559C\u793C\u7269 \xB7 ",
                      Fl + 1,
                      "/",
                      ye.length,
                    ],
                  }),
                  (0, D.jsx)("div", {
                    style: {
                      fontSize: "44px",
                      lineHeight: 1.3,
                      margin: "6px 0 4px",
                    },
                    children: ye[Fl].emoji,
                  }),
                  (0, D.jsx)("div", {
                    style: {
                      fontSize: "18px",
                      fontWeight: 700,
                      marginBottom: "10px",
                      background:
                        "linear-gradient(90deg, #fff6d8, #ffd0e8, #ffe08a)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    },
                    children: ye[Fl].title,
                  }),
                  (0, D.jsx)("div", {
                    style: {
                      fontSize: "13.5px",
                      lineHeight: 1.7,
                      color: "rgba(255, 244, 250, 0.9)",
                      marginBottom: "6px",
                    },
                    children: ye[Fl].text,
                  }),
                  (0, D.jsx)("div", {
                    style: {
                      fontSize: "11px",
                      color: "rgba(255, 226, 170, 0.7)",
                      marginBottom: "14px",
                    },
                    children:
                      "\u2014\u2014 \u8001\u9648 \u656C\u4E0A \xB7 \u6C38\u4E45\u6709\u6548",
                  }),
                  (0, D.jsx)("div", {
                    style: {
                      display: "flex",
                      justifyContent: "center",
                      gap: "8px",
                      marginBottom: "12px",
                    },
                    children: ye.map((N, Z) =>
                      (0, D.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: () => Pi(Z),
                          style: {
                            ...Lt,
                            padding: "6px 10px",
                            fontSize: "14px",
                            border:
                              Z === Fl
                                ? "1px solid rgba(255, 220, 140, 0.9)"
                                : `1px solid ${t.border.default}`,
                            boxShadow:
                              Z === Fl
                                ? "0 0 12px rgba(255, 214, 120, 0.5)"
                                : "none",
                          },
                          children: N.emoji,
                        },
                        N.title,
                      ),
                    ),
                  }),
                  (0, D.jsxs)("div", {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "8px",
                    },
                    children: [
                      (0, D.jsx)("button", {
                        type: "button",
                        onClick: () => Pi((Fl + ye.length - 1) % ye.length),
                        style: Lt,
                        children: "\u4E0A\u4E00\u4E2A",
                      }),
                      (0, D.jsx)("button", {
                        type: "button",
                        onClick: () => Bu(null),
                        style: { ...Lt, fontWeight: 600 },
                        children: "\u56DE\u5230\u5723\u8BDE\u6811",
                      }),
                      (0, D.jsx)("button", {
                        type: "button",
                        onClick: () => Pi((Fl + 1) % ye.length),
                        style: Lt,
                        children: "\u4E0B\u4E00\u4E2A",
                      }),
                    ],
                  }),
                ],
              },
              Fl,
            ),
          }),
        ybEggOpen &&
          (0, D.jsx)("div", {
            onClick: ybEggClose,
            className: "ybEggOverlay",
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 1350,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "22px",
              backgroundColor: "rgba(4, 8, 20, 0.56)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
              animation: "jyFadeIn 0.4s ease-out",
            },
            children: (0, D.jsxs)("div", {
              onClick: (N) => N.stopPropagation(),
              style: {
                width: "100%",
                maxWidth: "330px",
                borderRadius: "20px",
                border: "1px solid rgba(236, 200, 128, 0.62)",
                background:
                  "linear-gradient(165deg, rgba(34, 24, 30, 0.9) 0%, rgba(16, 14, 30, 0.9) 55%, rgba(10, 12, 26, 0.92) 100%)",
                backdropFilter: "blur(14px) saturate(1.15)",
                WebkitBackdropFilter: "blur(14px) saturate(1.15)",
                boxShadow:
                  "0 18px 52px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 236, 190, 0.08) inset, inset 0 1px 0 rgba(255, 240, 210, 0.16), 0 0 40px rgba(255, 204, 120, 0.22)",
                color: "#ffffff",
                padding: "26px 22px 22px",
                textAlign: "center",
                animation: "jyMemIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
              },
              children: [
                (0, D.jsx)("div", {
                  "aria-hidden": "true",
                  style: {
                    fontSize: "26px",
                    lineHeight: 1,
                    marginBottom: "12px",
                    filter: "drop-shadow(0 0 10px rgba(255, 214, 130, 0.7))",
                  },
                  children: "\u2728",
                }),
                (0, D.jsx)("div", {
                  style: {
                    fontSize: "11px",
                    letterSpacing: "2.5px",
                    color: "rgba(246, 223, 166, 0.85)",
                    marginBottom: "12px",
                  },
                  children:
                    "\u9690\u85CF\u5F69\u86CB \xB7 17 / 17 \u5DF2\u5168\u90E8\u70B9\u4EAE",
                }),
                (0, D.jsx)("div", {
                  style: {
                    fontSize: "19px",
                    fontWeight: 600,
                    letterSpacing: "1.5px",
                    color: "#fff6e6",
                    marginBottom: "14px",
                    fontFamily: "Georgia, 'Songti SC', 'Noto Serif CJK SC', serif",
                  },
                  children:
                    "\u4ECA\u5E74\u7684 17 \u4E2A\u77AC\u95F4\u90FD\u96C6\u9F50\u5566",
                }),
                (0, D.jsx)("div", {
                  style: {
                    height: "1px",
                    width: "64px",
                    margin: "0 auto 14px",
                    background:
                      "linear-gradient(90deg, transparent, rgba(236, 200, 128, 0.85), transparent)",
                  },
                }),
                (0, D.jsx)("div", {
                  style: {
                    fontSize: "14px",
                    lineHeight: 1.9,
                    color: "rgba(255, 244, 232, 0.9)",
                    marginBottom: "14px",
                    textAlign: "left",
                  },
                  children:
                    "\u8C22\u8C22\u4F60\u8BA4\u771F\u7FFB\u5B8C\u8FD9\u68F5\u6811\u91CC\u7684\u6BCF\u4E00\u4E2A\u56DE\u5FC6\u3002\u8FD9\u4E00\u5E74\u6709\u4F60\u7684\u6BCF\u4E00\u5929\u90FD\u5F88\u73CD\u8D35\uFF0C\u660E\u5E74\u7684\u7B2C 18 \u4E2A\u77AC\u95F4\uFF0C\u6211\u4EEC\u4E00\u8D77\u62CD\u3002",
                }),
                (0, D.jsx)("div", {
                  style: {
                    textAlign: "right",
                    fontSize: "14px",
                    color: "#f6dfa6",
                    marginBottom: "18px",
                    fontFamily: "Georgia, 'Kaiti SC', 'STKaiti', serif",
                  },
                  children: "\u2014\u2014 \u8001\u9648",
                }),
                (0, D.jsx)("button", {
                  type: "button",
                  onClick: ybEggClose,
                  style: {
                    ...Lt,
                    padding: "8px 22px",
                    fontWeight: 600,
                    border: "1px solid rgba(236, 200, 128, 0.7)",
                    color: "#fff1cc",
                    background:
                      "linear-gradient(180deg, rgba(255, 226, 170, 0.2), rgba(255, 206, 120, 0.08))",
                  },
                  children:
                    "\u6536\u4E0B\u8FD9\u4EFD\u6084\u6084\u8BDD",
                }),
              ],
            }),
          }),
        a0 &&
          (0, D.jsx)("div", {
            onClick: () => Mn(!1),
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 1300,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
              backgroundColor: "rgba(4, 8, 20, 0.56)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
            },
            children: (0, D.jsxs)("div", {
              onClick: (N) => N.stopPropagation(),
              style: {
                width: "100%",
                maxWidth: "340px",
                borderRadius: "18px",
                border: "1px solid rgba(255, 224, 240, 0.34)",
                backgroundColor: "rgba(10, 14, 28, 0.62)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                boxShadow: "0 16px 48px rgba(0, 0, 0, 0.42)",
                color: "#ffffff",
                padding: "22px 20px",
                lineHeight: 1.75,
              },
              children: [
                (0, D.jsx)("div", {
                  style: {
                    fontSize: "18px",
                    fontWeight: 600,
                    marginBottom: "10px",
                    color: "#fff5fa",
                  },
                  children: "\u81F4 \u5AE3\u5B9D",
                }),
                (0, D.jsxs)("div", {
                  style: {
                    fontSize: "14px",
                    color: "rgba(255, 242, 248, 0.88)",
                    marginBottom: "18px",
                  },
                  children: [
                    "\u5723\u8BDE\u5FEB\u4E50\uFF0C\u5AE3\u5B9D\u3002",
                    (0, D.jsx)("br", {}),
                    "\u8FD9\u4E00\u5E74\u91CC\u7684 17 \u4E2A\u5FC3\u52A8\u77AC\u95F4\uFF0C\u6211\u90FD\u6084\u6084\u85CF\u8FDB\u4E86\u8FD9\u68F5\u661F\u6CB3\u5723\u8BDE\u6811\u91CC\u2014\u2014\u6EE1\u5929\u5B54\u660E\u706F\u3001\u5FC3\u5F62\u51B0\u6E56\u4E0E\u96EA\u539F\u62F1\u95E8\u3001\u5F69\u8679\u6E38\u4E50\u56ED\u3001\u4E91\u7AEF\u73AB\u7470\u3001\u7C89\u6708\u6C34\u955C\u3001\u8DE8\u5E74\u540C\u6B65\u7535\u5F71\u3001\u540C\u6B3E\u5BF9\u6212\u3001\u4E24\u53EA\u5C0F\u718A\u3001\u51AC\u65E5\u65B0\u96EA\u978B\uFF0C\u8FD8\u6709\u6BCF\u4E00\u6B21\u5976\u8336\u3001\u7EA2\u5305\u548C\u504F\u7231\u3002\u53CC\u6307\u653E\u5927\u5723\u8BDE\u6811\uFF0C\u5C31\u80FD\u628A\u8FD9\u4E9B\u56DE\u5FC6\u4E00\u5F20\u5F20\u70B9\u5F00\u3002\u8FD9\u4E2A\u51AC\u5929\uFF0C\u60F3\u548C\u4F60\u4E00\u8D77\u770B\u96EA\uFF0C\u4E5F\u60F3\u548C\u4F60\u4E00\u8D77\u53D8\u8001\u3002",
                  ],
                }),
                (0, D.jsxs)("div", {
                  style: {
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: "8px",
                  },
                  children: [
                    (0, D.jsx)("button", {
                      type: "button",
                      onClick: () => Mn(!1),
                      style: Lt,
                      children: "\u6536\u8D77",
                    }),
                    (0, D.jsx)("button", {
                      type: "button",
                      onClick: uv,
                      style: { ...Lt, fontWeight: 600 },
                      children:
                        "\u6536\u4E0B\u795D\u798F\u5E76\u653E\u70DF\u82B1",
                    }),
                  ],
                }),
              ],
            }),
          }),
        !Tn &&
          (0, D.jsx)("button", {
            type: "button",
            onClick: ky,
            style: {
              position: "absolute",
              top: "max(8px, env(safe-area-inset-top))",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 1100,
              pointerEvents: "auto",
              padding: "4px 11px",
              borderRadius: "999px",
              border: "1px solid rgba(255, 226, 170, 0.38)",
              backgroundColor: "rgba(10, 14, 30, 0.42)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              color: "rgba(255, 244, 222, 0.95)",
              fontSize: "11px",
              whiteSpace: "nowrap",
              cursor: "pointer",
              boxShadow: "0 0 14px rgba(255, 206, 140, 0.18)",
            },
            children: Wy,
          }),
        (0, D.jsx)("button", {
          type: "button",
          onClick: () => Vy((N) => !N),
          style: {
            position: "absolute",
            top: "max(8px, env(safe-area-inset-top))",
            right: "8px",
            height: "28px",
            zIndex: 1150,
            pointerEvents: "auto",
            padding: "0 10px",
            borderRadius: "999px",
            border: "1px solid rgba(255, 255, 255, 0.24)",
            backgroundColor: "rgba(10, 14, 30, 0.38)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            color: "rgba(255, 248, 252, 0.92)",
            fontSize: "11px",
            whiteSpace: "nowrap",
            cursor: "pointer",
            opacity: Tn ? 0.42 : 0.85,
            transition: "opacity 0.25s ease",
          },
          children: Tn ? "\u663E\u793A\u6309\u94AE" : "\u7EAF\u51C0",
        }),
        jy &&
          (0, D.jsx)("div", {
            onClick: () => qu(!1),
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 1260,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "18px",
              backgroundColor: "rgba(4, 8, 20, 0.14)",
              animation: "jyFadeIn 0.3s ease-out",
            },
            children: (0, D.jsxs)("div", {
              onClick: (N) => N.stopPropagation(),
              style: {
                width: "100%",
                maxWidth: "320px",
                borderRadius: "18px",
                border: "1px solid rgba(255, 214, 140, 0.45)",
                backgroundColor: "rgba(12, 12, 28, 0.56)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                boxShadow:
                  "0 16px 48px rgba(0, 0, 0, 0.42), 0 0 30px rgba(255, 190, 100, 0.22)",
                color: "#ffffff",
                padding: "18px 16px",
                animation: "jyMemIn 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)",
              },
              children: [
                (0, D.jsx)("div", {
                  style: {
                    fontSize: "16px",
                    fontWeight: 600,
                    marginBottom: "10px",
                    color: "#ffe9c2",
                  },
                  children:
                    "\u{1F3EE} \u653E\u98DE\u4E00\u76CF\u8BB8\u613F\u5929\u706F",
                }),
                (0, D.jsx)("input", {
                  value: Hs,
                  maxLength: 24,
                  placeholder:
                    "\u5199\u4E0B\u4F60\u7684\u5FC3\u613F\uFF08\u6700\u591A 24 \u5B57\uFF09",
                  onChange: (N) => n0(N.target.value),
                  onKeyDown: (N) => {
                    N.key === "Enter" && Ys();
                  },
                  style: {
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "9px 12px",
                    borderRadius: "12px",
                    border: "1px solid rgba(255, 226, 180, 0.4)",
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    color: "#fff8ee",
                    fontSize: "14px",
                    outline: "none",
                    marginBottom: "10px",
                  },
                }),
                (0, D.jsx)("div", {
                  style: {
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    marginBottom: "14px",
                  },
                  children: [
                    "\u613F\u8001\u9648\u548C\u5AE3\u5B9D\u5C81\u5C81\u5E74\u5E74",
                    "\u4ECA\u5E74\u51AC\u5929\u4E00\u8D77\u53BB\u770B\u96EA",
                    "\u5E73\u5B89\u559C\u4E50\uFF0C\u4E07\u4E8B\u987A\u9042",
                  ].map((N) =>
                    (0, D.jsx)(
                      "button",
                      {
                        type: "button",
                        onClick: () => n0(N),
                        style: { ...Lt, padding: "5px 9px", fontSize: "11px" },
                        children: N,
                      },
                      N,
                    ),
                  ),
                }),
                (0, D.jsxs)("div", {
                  style: {
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: "8px",
                  },
                  children: [
                    (0, D.jsx)("button", {
                      type: "button",
                      onClick: () => qu(!1),
                      style: Lt,
                      children: "\u6536\u8D77",
                    }),
                    (0, D.jsx)("button", {
                      type: "button",
                      onClick: Ys,
                      style: { ...Lt, fontWeight: 600 },
                      children: "\u653E\u98DE\u5929\u706F",
                    }),
                  ],
                }),
              ],
            }),
          }),
        Xy &&
          (0, D.jsx)("div", {
            onClick: () => Wi(!1),
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 1270,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "18px",
              backgroundColor: "rgba(4, 8, 20, 0.14)",
              animation: "jyFadeIn 0.4s ease-out",
            },
            children: (0, D.jsxs)("div", {
              onClick: (N) => N.stopPropagation(),
              style: {
                width: "100%",
                maxWidth: "330px",
                borderRadius: "18px",
                border: "1px solid rgba(255, 214, 230, 0.45)",
                backgroundColor: "rgba(12, 12, 28, 0.56)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                boxShadow:
                  "0 16px 48px rgba(0, 0, 0, 0.42), 0 0 32px rgba(255, 180, 220, 0.25)",
                color: "#ffffff",
                padding: "20px 18px",
                lineHeight: 1.75,
                animation: "jyMemIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
              },
              children: [
                (0, D.jsx)("div", {
                  style: {
                    fontSize: "17px",
                    fontWeight: 600,
                    marginBottom: "10px",
                    color: "#fff0c8",
                  },
                  children:
                    "\u2728 \u6811\u9876\u661F\u51A0\u7684\u9690\u85CF\u6084\u6084\u8BDD",
                }),
                (0, D.jsx)("div", {
                  style: {
                    fontSize: "14px",
                    color: "rgba(255, 242, 248, 0.9)",
                    marginBottom: "16px",
                  },
                  children:
                    "\u88AB\u4F60\u53D1\u73B0\u5566\uFF0C\u5AE3\u5B9D\u3002\u4ECE\u8FD9\u4E2A\u5341\u4E8C\u6708\u5F00\u59CB\uFF0C\u613F\u6211\u4EEC\u4E00\u8D77\u770B\u65E0\u6570\u573A\u96EA\uFF0C\u4E00\u8D77\u8D70\u8FC7\u5F80\u540E\u7684\u6BCF\u4E00\u4E2A\u5723\u8BDE\u8282\u3002\u2014\u2014 \u6C38\u8FDC\u504F\u7231\u4F60\u7684\u8001\u9648",
                }),
                (0, D.jsx)("div", {
                  style: { display: "flex", justifyContent: "flex-end" },
                  children: (0, D.jsx)("button", {
                    type: "button",
                    onClick: () => Wi(!1),
                    style: { ...Lt, fontWeight: 600 },
                    children: "\u56DE\u5230\u5723\u8BDE\u6811",
                  }),
                }),
              ],
            }),
          }),
        !Tn &&
          (0, D.jsxs)("div", {
            className:
              "ybBottomHud" +
              (ie || Fl !== null || a0 || ybEggOpen ? " ybHudHidden" : ""),
            style: {
              position: "absolute",
              bottom: "14px",
              left: "10px",
              right: "10px",
              zIndex: 1e3,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "6px",
              pointerEvents: "none",
            },
            children: [
              (0, D.jsx)("button", {
                type: "button",
                onClick: $y,
                style: zn,
                children: "\u8BB8\u613F\u5929\u706F",
              }),
              (0, D.jsx)("button", {
                type: "button",
                onClick: lv,
                style: { ...zn, fontWeight: 600 },
                children: Xa
                  ? "\u7ED3\u675F\u5DE1\u6E38"
                  : "\u56DE\u5FC6\u5DE1\u6E38",
              }),
              (0, D.jsx)("button", {
                type: "button",
                onClick: Zy,
                style: zn,
                children: zs[Fi].label,
              }),
              (0, D.jsx)("button", {
                type: "button",
                onClick: Ky,
                style: zn,
                children: Jy,
              }),
              (0, D.jsx)("button", {
                type: "button",
                onClick: () => Mn(!0),
                style: zn,
                children: "\u81F4\u5AE3\u5B9D\u7684\u4FE1",
              }),
              (0, D.jsx)("button", {
                type: "button",
                onClick: Iy,
                style: zn,
                children:
                  Uu === "merry"
                    ? "\u266A \u5723\u8BDE\u5FEB\u4E50"
                    : Uu === "silent"
                      ? "\u266A \u5E73\u5B89\u591C"
                      : Gy
                        ? "\u9759\u97F3"
                        : "\u516B\u97F3\u76D2",
              }),
            ],
          }),
      ],
    });
  }
  var qy = fa(pn()),
    By = document.getElementById("root");
  By && (0, Yy.createRoot)(By).render((0, qy.jsx)(Os, {}));
})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
