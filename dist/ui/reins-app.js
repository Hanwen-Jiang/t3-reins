"use strict";(()=>{var Dh=Object.create;var Bd=Object.defineProperty;var Rh=Object.getOwnPropertyDescriptor;var Mh=Object.getOwnPropertyNames;var Bh=Object.getPrototypeOf,Lh=Object.prototype.hasOwnProperty;var ka=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Uh=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of Mh(t))!Lh.call(e,l)&&l!==a&&Bd(e,l,{get:()=>t[l],enumerable:!(n=Rh(t,l))||n.enumerable});return e};var G=(e,t,a)=>(a=e!=null?Dh(Bh(e)):{},Uh(t||!e||!e.__esModule?Bd(a,"default",{value:e,enumerable:!0}):a,e));var Jd=ka(J=>{"use strict";var wc=Symbol.for("react.transitional.element"),Hh=Symbol.for("react.portal"),Gh=Symbol.for("react.fragment"),qh=Symbol.for("react.strict_mode"),jh=Symbol.for("react.profiler"),Yh=Symbol.for("react.consumer"),Xh=Symbol.for("react.context"),Vh=Symbol.for("react.forward_ref"),Qh=Symbol.for("react.suspense"),Kh=Symbol.for("react.memo"),qd=Symbol.for("react.lazy"),Zh=Symbol.for("react.activity"),Jh=Symbol.for("react.view_transition"),Ld=Symbol.iterator;function Ih(e){return e===null||typeof e!="object"?null:(e=Ld&&e[Ld]||e["@@iterator"],typeof e=="function"?e:null)}var jd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Yd=Object.assign,Xd={};function xl(e,t,a){this.props=e,this.context=t,this.refs=Xd,this.updater=a||jd}xl.prototype.isReactComponent={};xl.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};xl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Vd(){}Vd.prototype=xl.prototype;function Cc(e,t,a){this.props=e,this.context=t,this.refs=Xd,this.updater=a||jd}var Ec=Cc.prototype=new Vd;Ec.constructor=Cc;Yd(Ec,xl.prototype);Ec.isPureReactComponent=!0;var Ud=Array.isArray;function Tc(){}var Oe={H:null,A:null,T:null,S:null},Qd=Object.prototype.hasOwnProperty;function Nc(e,t,a){var n=a.ref;return{$$typeof:wc,type:e,key:t,ref:n!==void 0?n:null,props:a}}function Wh(e,t){return Nc(e.type,t,e.props)}function zc(e){return typeof e=="object"&&e!==null&&e.$$typeof===wc}function Fh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Hd=/\/+/g;function Sc(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Fh(""+e.key):t.toString(36)}function $h(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Tc,Tc):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function _l(e,t,a,n,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case wc:case Hh:u=!0;break;case qd:return u=e._init,_l(u(e._payload),t,a,n,l)}}if(u)return l=l(e),u=n===""?"."+Sc(e,0):n,Ud(l)?(a="",u!=null&&(a=u.replace(Hd,"$&/")+"/"),_l(l,t,a,"",function(r){return r})):l!=null&&(zc(l)&&(l=Wh(l,a+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(Hd,"$&/")+"/")+u)),t.push(l)),1;u=0;var o=n===""?".":n+":";if(Ud(e))for(var c=0;c<e.length;c++)n=e[c],i=o+Sc(n,c),u+=_l(n,t,a,i,l);else if(c=Ih(e),typeof c=="function")for(e=c.call(e),c=0;!(n=e.next()).done;)n=n.value,i=o+Sc(n,c++),u+=_l(n,t,a,i,l);else if(i==="object"){if(typeof e.then=="function")return _l($h(e),t,a,n,l);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return u}function Eu(e,t,a){if(e==null)return e;var n=[],l=0;return _l(e,n,"","",function(i){return t.call(a,i,l++)}),n}function Ph(e){if(e._status===-1){var t=e._result,a=t();a.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var Gd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Kd(e){var t=Oe.T,a={};a.types=t!==null?t.types:null,Oe.T=a;try{var n=e(),l=Oe.S;l!==null&&l(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Tc,Gd)}catch(i){Gd(i)}finally{t!==null&&a.types!==null&&(t.types=a.types),Oe.T=t}}function Zd(e){var t=Oe.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else Kd(Zd.bind(null,e))}var ev={map:Eu,forEach:function(e,t,a){Eu(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Eu(e,function(){t++}),t},toArray:function(e){return Eu(e,function(t){return t})||[]},only:function(e){if(!zc(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};J.Activity=Zh;J.Children=ev;J.Component=xl;J.Fragment=Gh;J.Profiler=jh;J.PureComponent=Cc;J.StrictMode=qh;J.Suspense=Qh;J.ViewTransition=Jh;J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Oe;J.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Oe.H.useMemoCache(e)}};J.addTransitionType=Zd;J.cache=function(e){return function(){return e.apply(null,arguments)}};J.cacheSignal=function(){return null};J.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=Yd({},e.props),l=e.key;if(t!=null)for(i in t.key!==void 0&&(l=""+t.key),t)!Qd.call(t,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&t.ref===void 0||(n[i]=t[i]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var u=Array(i),o=0;o<i;o++)u[o]=arguments[o+2];n.children=u}return Nc(e.type,l,n)};J.createContext=function(e){return e={$$typeof:Xh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Yh,_context:e},e};J.createElement=function(e,t,a){var n,l={},i=null;if(t!=null)for(n in t.key!==void 0&&(i=""+t.key),t)Qd.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(l[n]=t[n]);var u=arguments.length-2;if(u===1)l.children=a;else if(1<u){for(var o=Array(u),c=0;c<u;c++)o[c]=arguments[c+2];l.children=o}if(e&&e.defaultProps)for(n in u=e.defaultProps,u)l[n]===void 0&&(l[n]=u[n]);return Nc(e,i,l)};J.createRef=function(){return{current:null}};J.forwardRef=function(e){return{$$typeof:Vh,render:e}};J.isValidElement=zc;J.lazy=function(e){return{$$typeof:qd,_payload:{_status:-1,_result:e},_init:Ph}};J.memo=function(e,t){return{$$typeof:Kh,type:e,compare:t===void 0?null:t}};J.startTransition=Kd;J.unstable_useCacheRefresh=function(){return Oe.H.useCacheRefresh()};J.use=function(e){return Oe.H.use(e)};J.useActionState=function(e,t,a){return Oe.H.useActionState(e,t,a)};J.useCallback=function(e,t){return Oe.H.useCallback(e,t)};J.useContext=function(e){return Oe.H.useContext(e)};J.useDebugValue=function(){};J.useDeferredValue=function(e,t){return Oe.H.useDeferredValue(e,t)};J.useEffect=function(e,t){return Oe.H.useEffect(e,t)};J.useEffectEvent=function(e){return Oe.H.useEffectEvent(e)};J.useId=function(){return Oe.H.useId()};J.useImperativeHandle=function(e,t,a){return Oe.H.useImperativeHandle(e,t,a)};J.useInsertionEffect=function(e,t){return Oe.H.useInsertionEffect(e,t)};J.useLayoutEffect=function(e,t){return Oe.H.useLayoutEffect(e,t)};J.useMemo=function(e,t){return Oe.H.useMemo(e,t)};J.useOptimistic=function(e,t){return Oe.H.useOptimistic(e,t)};J.useReducer=function(e,t,a){return Oe.H.useReducer(e,t,a)};J.useRef=function(e){return Oe.H.useRef(e)};J.useState=function(e){return Oe.H.useState(e)};J.useSyncExternalStore=function(e,t,a){return Oe.H.useSyncExternalStore(e,t,a)};J.useTransition=function(){return Oe.H.useTransition()};J.version="19.3.1"});var Je=ka((y2,Id)=>{"use strict";Id.exports=Jd()});var uf=ka(Ue=>{"use strict";function Dc(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,l=e[n];if(0<Nu(l,t))e[n]=t,e[a]=l,a=n;else break e}}function Oa(e){return e.length===0?null:e[0]}function ku(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,l=e.length,i=l>>>1;n<i;){var u=2*(n+1)-1,o=e[u],c=u+1,r=e[c];if(0>Nu(o,a))c<l&&0>Nu(r,o)?(e[n]=r,e[c]=a,n=c):(e[n]=o,e[u]=a,n=u);else if(c<l&&0>Nu(r,a))e[n]=r,e[c]=a,n=c;else break e}}return t}function Nu(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}Ue.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Wd=performance,Ue.unstable_now=function(){return Wd.now()}):(kc=Date,Fd=kc.now(),Ue.unstable_now=function(){return kc.now()-Fd});var Wd,kc,Fd,Qa=[],fn=[],tv=1,ta=null,_t=3,Rc=!1,xi=!1,Si=!1,Mc=!1,ef=typeof setTimeout=="function"?setTimeout:null,tf=typeof clearTimeout=="function"?clearTimeout:null,$d=typeof setImmediate<"u"?setImmediate:null;function zu(e){for(var t=Oa(fn);t!==null;){if(t.callback===null)ku(fn);else if(t.startTime<=e)ku(fn),t.sortIndex=t.expirationTime,Dc(Qa,t);else break;t=Oa(fn)}}function Bc(e){if(Si=!1,zu(e),!xi)if(Oa(Qa)!==null)xi=!0,Tl||(Tl=!0,Sl());else{var t=Oa(fn);t!==null&&Lc(Bc,t.startTime-e)}}var Tl=!1,Ti=-1,af=5,nf=-1;function lf(){return Mc?!0:!(Ue.unstable_now()-nf<af)}function Oc(){if(Mc=!1,Tl){var e=Ue.unstable_now();nf=e;var t=!0;try{e:{xi=!1,Si&&(Si=!1,tf(Ti),Ti=-1),Rc=!0;var a=_t;try{t:{for(zu(e),ta=Oa(Qa);ta!==null&&!(ta.expirationTime>e&&lf());){var n=ta.callback;if(typeof n=="function"){ta.callback=null,_t=ta.priorityLevel;var l=n(ta.expirationTime<=e);if(e=Ue.unstable_now(),typeof l=="function"){ta.callback=l,zu(e),t=!0;break t}ta===Oa(Qa)&&ku(Qa),zu(e)}else ku(Qa);ta=Oa(Qa)}if(ta!==null)t=!0;else{var i=Oa(fn);i!==null&&Lc(Bc,i.startTime-e),t=!1}}break e}finally{ta=null,_t=a,Rc=!1}t=void 0}}finally{t?Sl():Tl=!1}}}var Sl;typeof $d=="function"?Sl=function(){$d(Oc)}:typeof MessageChannel<"u"?(Ac=new MessageChannel,Pd=Ac.port2,Ac.port1.onmessage=Oc,Sl=function(){Pd.postMessage(null)}):Sl=function(){ef(Oc,0)};var Ac,Pd;function Lc(e,t){Ti=ef(function(){e(Ue.unstable_now())},t)}Ue.unstable_IdlePriority=5;Ue.unstable_ImmediatePriority=1;Ue.unstable_LowPriority=4;Ue.unstable_NormalPriority=3;Ue.unstable_Profiling=null;Ue.unstable_UserBlockingPriority=2;Ue.unstable_cancelCallback=function(e){e.callback=null};Ue.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):af=0<e?Math.floor(1e3/e):5};Ue.unstable_getCurrentPriorityLevel=function(){return _t};Ue.unstable_next=function(e){switch(_t){case 1:case 2:case 3:var t=3;break;default:t=_t}var a=_t;_t=t;try{return e()}finally{_t=a}};Ue.unstable_requestPaint=function(){Mc=!0};Ue.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=_t;_t=e;try{return t()}finally{_t=a}};Ue.unstable_scheduleCallback=function(e,t,a){var n=Ue.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=a+l,e={id:tv++,callback:t,priorityLevel:e,startTime:a,expirationTime:l,sortIndex:-1},a>n?(e.sortIndex=a,Dc(fn,e),Oa(Qa)===null&&e===Oa(fn)&&(Si?(tf(Ti),Ti=-1):Si=!0,Lc(Bc,a-n))):(e.sortIndex=l,Dc(Qa,e),xi||Rc||(xi=!0,Tl||(Tl=!0,Sl()))),e};Ue.unstable_shouldYield=lf;Ue.unstable_wrapCallback=function(e){var t=_t;return function(){var a=_t;_t=t;try{return e.apply(this,arguments)}finally{_t=a}}}});var cf=ka((x2,of)=>{"use strict";of.exports=uf()});var df=ka(xt=>{"use strict";var av=Je();function sf(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function pn(){}var Ct={d:{f:pn,r:function(){throw Error(sf(522))},D:pn,C:pn,L:pn,m:pn,X:pn,S:pn,M:pn},p:0,findDOMNode:null},nv=Symbol.for("react.portal"),lv=Symbol.for("react.recoverable"),rf=Symbol.for("react.optimistic_key");function iv(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:nv,key:n==null?null:n===rf?rf:""+n,children:e,containerInfo:t,implementation:a}}var wi=av.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Ou(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}xt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ct;xt.browser=function(e){return{$$typeof:lv,_reason:e}};xt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(sf(299));return iv(e,t,null,a)};xt.flushSync=function(e){var t=wi.T,a=Ct.p;try{if(wi.T=null,Ct.p=2,e)return e()}finally{wi.T=t,Ct.p=a,Ct.d.f()}};xt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Ct.d.C(e,t))};xt.prefetchDNS=function(e){typeof e=="string"&&Ct.d.D(e)};xt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,n=Ou(a,t.crossOrigin),l=typeof t.integrity=="string"?t.integrity:void 0,i=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?Ct.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:l,fetchPriority:i}):a==="script"&&Ct.d.X(e,{crossOrigin:n,integrity:l,fetchPriority:i,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};xt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=Ou(t.as,t.crossOrigin);Ct.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Ct.d.M(e)};xt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,n=Ou(a,t.crossOrigin);Ct.d.L(e,a,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};xt.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=Ou(t.as,t.crossOrigin);Ct.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Ct.d.m(e)};xt.requestFormReset=function(e){Ct.d.r(e)};xt.unstable_batchedUpdates=function(e,t){return e(t)};xt.useFormState=function(e,t,a){return wi.H.useFormState(e,t,a)};xt.useFormStatus=function(){return wi.H.useHostTransitionStatus()};xt.version="19.3.1"});var gf=ka((T2,pf)=>{"use strict";function ff(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ff)}catch(e){console.error(e)}}ff(),pf.exports=df()});var eh=ka(fc=>{"use strict";var at=cf(),P0=Je(),uv=gf();function _(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ep(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function du(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function tp(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ap(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function mf(e){if(du(e)!==e)throw Error(_(188))}function ov(e){var t=e.alternate;if(!t){if(t=du(e),t===null)throw Error(_(188));return t!==e?null:e}for(var a=e,n=t;;){var l=a.return;if(l===null)break;var i=l.alternate;if(i===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===a)return mf(l),e;if(i===n)return mf(l),t;i=i.sibling}throw Error(_(188))}if(a.return!==n.return)a=l,n=i;else{for(var u=!1,o=l.child;o;){if(o===a){u=!0,a=l,n=i;break}if(o===n){u=!0,n=l,a=i;break}o=o.sibling}if(!u){for(o=i.child;o;){if(o===a){u=!0,a=i,n=l;break}if(o===n){u=!0,n=i,a=l;break}o=o.sibling}if(!u)throw Error(_(189))}}if(a.alternate!==n)throw Error(_(190))}if(a.tag!==3)throw Error(_(188));return a.stateNode.current===a?e:t}function np(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=np(e),t!==null)return t;e=e.sibling}return null}function Ut(e,t,a,n,l,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,n,l,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Ut(e.child,t,a,n,l,i))return!0;e=e.sibling}return!1}function pl(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function hf(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function lp(e){var t=[null,null],a=pl(e);return a===null||ip(t,e,a.child,{foundSelf:!1}),t}function ip(e,t,a,n){for(;a!==null;){if(a===t)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&ip(e,t,a.child,n))return!0;a=a.sibling}return!1}function tt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(_(559))}}var Ol=null,gr=null;function cv(e,t,a){return e===a?!0:e===t?(Ol=e,!0):!1}function rv(e,t,a){return e===a?(gr=e,!1):e===t?(gr!==null&&(Ol=e),!0):!1}function vf(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function mr(e,t,a){for(var n=0,l=e;l;l=a(l))n++;l=0;for(var i=t;i;i=a(i))l++;for(;0<n-l;)e=a(e),n--;for(;0<l-n;)t=a(t),l--;for(;n--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var Ne=Object.assign,sv=Symbol.for("react.element"),Au=Symbol.for("react.transitional.element"),Ai=Symbol.for("react.portal"),Al=Symbol.for("react.fragment"),up=Symbol.for("react.strict_mode"),hr=Symbol.for("react.profiler"),op=Symbol.for("react.consumer"),La=Symbol.for("react.context"),Cs=Symbol.for("react.forward_ref"),vr=Symbol.for("react.suspense"),br=Symbol.for("react.suspense_list"),Es=Symbol.for("react.memo"),vn=Symbol.for("react.lazy");Symbol.for("react.scope");var yr=Symbol.for("react.activity"),dv=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var fv=Symbol.for("react.memo_cache_sentinel"),_r=Symbol.for("react.view_transition"),pv=Symbol.for("react.recoverable"),bf=Symbol.iterator;function Ci(e){return e===null||typeof e!="object"?null:(e=bf&&e[bf]||e["@@iterator"],typeof e=="function"?e:null)}var gv=Symbol.for("react.client.reference");function xr(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===gv?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Al:return"Fragment";case hr:return"Profiler";case up:return"StrictMode";case vr:return"Suspense";case br:return"SuspenseList";case yr:return"Activity";case _r:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Ai:return"Portal";case La:return e.displayName||"Context";case op:return(e._context.displayName||"Context")+".Consumer";case Cs:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Es:return t=e.displayName||null,t!==null?t:xr(e.type)||"Memo";case vn:t=e._payload,e=e._init;try{return xr(e(t))}catch{}}return null}var Di=Array.isArray,Q=P0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,he=uv.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,el={pending:!1,data:null,method:null,action:null},Sr=[],Dl=-1;function Xa(e){return{current:e}}function mt(e){0>Dl||(e.current=Sr[Dl],Sr[Dl]=null,Dl--)}function Re(e,t){Dl++,Sr[Dl]=e.current,e.current=t}var qa=Xa(null),Ii=Xa(null),En=Xa(null),bo=Xa(null);function yo(e,t){switch(Re(En,t),Re(Ii,e),Re(qa,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?D0(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=D0(t),e=km(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}mt(qa),Re(qa,e)}function $l(){mt(qa),mt(Ii),mt(En)}function Tr(e){var t=e.memoizedState;t!==null&&(ci._currentValue=t.memoizedState,Re(bo,e)),t=qa.current;var a=km(t,e.type);t!==a&&(Re(Ii,e),Re(qa,a))}function _o(e){Ii.current===e&&(mt(qa),mt(Ii)),bo.current===e&&(mt(bo),ci._currentValue=el)}var Uc,yf;function mn(e){if(Uc===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Uc=t&&t[1]||"",yf=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Uc+e+yf}var Hc=!1;function Gc(e,t){if(!e||Hc)return"";Hc=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var v=function(){throw Error()};if(Object.defineProperty(v.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(v,[])}catch(y){var d=y}Reflect.construct(e,[],v)}else{try{v.call()}catch(y){d=y}v=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),v=!0,new e}finally{v&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(y){d=y}(v=e())&&typeof v.catch=="function"&&v.catch(function(){})}}catch(y){if(y&&d&&typeof y.stack=="string")return[y.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),u=i[0],o=i[1];if(u&&o){var c=u.split(`
`),r=o.split(`
`);for(l=n=0;n<c.length&&!c[n].includes("DetermineComponentFrameRoot");)n++;for(;l<r.length&&!r[l].includes("DetermineComponentFrameRoot");)l++;if(n===c.length||l===r.length)for(n=c.length-1,l=r.length-1;1<=n&&0<=l&&c[n]!==r[l];)l--;for(;1<=n&&0<=l;n--,l--)if(c[n]!==r[l]){if(n!==1||l!==1)do if(n--,l--,0>l||c[n]!==r[l]){var m=`
`+c[n].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=n&&0<=l);break}}}finally{Hc=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?mn(a):""}function mv(e,t){switch(e.tag){case 26:case 27:case 5:return mn(e.type);case 16:return mn("Lazy");case 13:return e.child!==t&&t!==null?mn("Suspense Fallback"):mn("Suspense");case 19:return mn("SuspenseList");case 0:case 15:return Gc(e.type,!1);case 11:return Gc(e.type.render,!1);case 1:return Gc(e.type,!0);case 31:return mn("Activity");case 30:return mn("ViewTransition");default:return""}}function _f(e){try{var t="",a=null;do t+=mv(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var wr=Object.prototype.hasOwnProperty,Ns=at.unstable_scheduleCallback,qc=at.unstable_cancelCallback,hv=at.unstable_shouldYield,vv=at.unstable_requestPaint,Zt=at.unstable_now,bv=at.unstable_getCurrentPriorityLevel,cp=at.unstable_ImmediatePriority,rp=at.unstable_UserBlockingPriority,xo=at.unstable_NormalPriority,yv=at.unstable_LowPriority,sp=at.unstable_IdlePriority,_v=at.log,xv=at.unstable_setDisableYieldValue,fu=null,Jt=null;function _n(e){if(typeof _v=="function"&&xv(e),Jt&&typeof Jt.setStrictMode=="function")try{Jt.setStrictMode(fu,e)}catch{}}var It=Math.clz32?Math.clz32:wv,Sv=Math.log,Tv=Math.LN2;function wv(e){return e>>>=0,e===0?32:31-(Sv(e)/Tv|0)|0}var Du=256,Ru=262144,Mu=4194304;function In(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Zo(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var l=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var o=n&134217727;return o!==0?(n=o&~i,n!==0?l=In(n):(u&=o,u!==0?l=In(u):a||(a=o&~e,a!==0&&(l=In(a))))):(o=n&~i,o!==0?l=In(o):u!==0?l=In(u):a||(a=n&~e,a!==0&&(l=In(a)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:l}function pu(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function dp(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-It(a),l=1<<n;t|=e[n],a&=~l}return t}function Cv(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fp(){var e=Mu;return Mu<<=1,(Mu&62914560)===0&&(Mu=4194304),e}function jc(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function gu(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ev(e,t,a,n,l,i){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var o=e.entanglements,c=e.expirationTimes,r=e.hiddenUpdates;for(a=u&~a;0<a;){var m=31-It(a),v=1<<m;o[m]=0,c[m]=-1;var d=r[m];if(d!==null)for(r[m]=null,m=0;m<d.length;m++){var p=d[m];p!==null&&(p.lane&=-536870913)}a&=~v}n!==0&&pp(e,n,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function pp(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-It(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function gp(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-It(a),l=1<<n;l&t|e[n]&t&&(e[n]|=t),a&=~l}}function mp(e,t){var a=t&-t;return a=(a&42)!==0?1:zs(a),(a&(e.suspendedLanes|t))!==0?0:a}function zs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ks(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function hp(){var e=he.p;return e!==0?e:(e=window.event,e===void 0?32:Fm(e.type))}function xf(e,t){var a=he.p;try{return he.p=e,t()}finally{he.p=a}}var ln=Math.random().toString(36).slice(2),pt="__reactFiber$"+ln,Ht="__reactProps$"+ln,di="__reactContainer$"+ln,Sf="__reactEvents$"+ln,Nv="__reactListeners$"+ln,zv="__reactHandles$"+ln,Tf="__reactResources$"+ln,mu="__reactMarker$"+ln,So="__reactLoad$"+ln;function Jo(e){delete e[pt],delete e[Ht],delete e[Nv],delete e[zv]}function $n(e){var t;if(t=e[pt])return t;for(var a=e.parentNode;a;){if(t=a[di]||a[pt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=q0(e);e!==null;){if(a=e[pt])return a;e=q0(e)}return t}e=a,a=e.parentNode}return null}function fi(e){if(e=e[pt]||e[di]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ri(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(_(33))}function Yl(e){var t=e[Tf];return t||(t=e[Tf]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ut(e){e[mu]=!0}function vp(e){e[So]=void 0}var bp=new Set,yp={};function gl(e,t){Pl(e,t),Pl(e+"Capture",t)}function Pl(e,t){for(yp[e]=t,e=0;e<t.length;e++)bp.add(t[e])}var kv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wf={},Cf={};function Ov(e){return wr.call(Cf,e)?!0:wr.call(wf,e)?!1:kv.test(e)?Cf[e]=!0:(wf[e]=!0,!1)}var pe=!1;function Ef(){var e=pe;return pe=!1,e}function $u(e,t,a){if(Ov(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function Bu(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Ka(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,n)}}function Xt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function _p(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Av(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(u){a=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Cr(e){if(!e._valueTracker){var t=_p(e)?"checked":"value";e._valueTracker=Av(e,t,""+e[t])}}function xp(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=_p(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}var Dv=/[\n"\\]/g;function ua(e){return e.replace(Dv,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Er(e,t,a,n,l,i,u,o){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Xt(t)):e.value!==""+Xt(t)&&(e.value=""+Xt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?Yc(e,Xt(e.value)):Yc(e,Xt(t)):a!=null?Yc(e,Xt(a)):n!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+Xt(o):e.removeAttribute("name")}function Sp(e,t,a,n,l,i,u,o){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Cr(e);return}a=a!=null?""+Xt(a):"",t=t!=null?""+Xt(t):a,o||t===e.value||(e.value=t),e.defaultValue=t}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=o?e.checked:!!n,e.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),Cr(e)}function Yc(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Xl(e,t,a,n){if(e=e.options,t){t={};for(var l=0;l<a.length;l++)t["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=t.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Xt(a),t=null,l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Tp(e,t,a){if(t!=null&&(t=""+Xt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Xt(a):""}function wp(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(_(92));if(Di(n)){if(1<n.length)throw Error(_(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=Xt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),Cr(e)}function ei(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Rv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Nf(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Rv.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Cp(e,t,a){if(t!=null&&typeof t!="object")throw Error(_(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="",pe=!0);for(var l in t)n=t[l],t.hasOwnProperty(l)&&a[l]!==n&&(Nf(e,l,n),pe=!0)}else for(var i in t)t.hasOwnProperty(i)&&Nf(e,i,t[i])}function Os(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Bv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pu(e){return Bv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ua(){}var Nr=null;function As(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Rl=null,Vl=null;function zf(e){var t=fi(e);if(t&&(e=t.stateNode)){var a=e[Ht]||null;e:switch(e=t.stateNode,t.type){case"input":if(Er(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ua(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var l=n[Ht]||null;if(!l)throw Error(_(90));Er(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&xp(n)}break e;case"textarea":Tp(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Xl(e,!!a.multiple,t,!1)}}}var Xc=!1;function Ep(e,t,a){if(Xc)return e(t,a);Xc=!0;try{var n=e(t);return n}finally{if(Xc=!1,(Rl!==null||Vl!==null)&&(cc(),Rl&&(t=Rl,e=Vl,Vl=Rl=null,zf(t),e)))for(t=0;t<e.length;t++)zf(e[t])}}function Wi(e,t){var a=e.stateNode;if(a===null)return null;var n=a[Ht]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(_(231,t,typeof a));return a}var $a=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zr=!1;if($a)try{wl={},Object.defineProperty(wl,"passive",{get:function(){zr=!0}}),window.addEventListener("test",wl,wl),window.removeEventListener("test",wl,wl)}catch{zr=!1}var wl,xn=null,Ds=null,eo=null;function Np(){if(eo)return eo;var e,t=Ds,a=t.length,n,l="value"in xn?xn.value:xn.textContent,i=l.length;for(e=0;e<a&&t[e]===l[e];e++);var u=a-e;for(n=1;n<=u&&t[a-n]===l[i-n];n++);return eo=l.slice(e,1<n?1-n:void 0)}function to(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Lu(){return!0}function kf(){return!1}function kt(e){function t(a,n,l,i,u){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(a=e[o],this[o]=a?a(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Lu:kf,this.isPropagationStopped=kf,this}return Ne(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Lu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Lu)},persist:function(){},isPersistent:Lu}),t}var jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Io=kt(jn),hu=Ne({},jn,{view:0,detail:0}),Lv=kt(hu),Vc,Qc,Ei,Wo=Ne({},hu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Rs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ei&&(Ei&&e.type==="mousemove"?(Vc=e.screenX-Ei.screenX,Qc=e.screenY-Ei.screenY):Qc=Vc=0,Ei=e),Vc)},movementY:function(e){return"movementY"in e?e.movementY:Qc}}),Of=kt(Wo),Uv=Ne({},Wo,{dataTransfer:0}),Hv=kt(Uv),Gv=Ne({},hu,{relatedTarget:0}),Kc=kt(Gv),qv=Ne({},jn,{animationName:0,elapsedTime:0,pseudoElement:0}),jv=kt(qv),Yv=Ne({},jn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Xv=kt(Yv),Vv=Ne({},jn,{data:0}),Af=kt(Vv),Qv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Kv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Zv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Jv(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Zv[e])?!!t[e]:!1}function Rs(){return Jv}var Iv=Ne({},hu,{key:function(e){if(e.key){var t=Qv[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=to(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Kv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Rs,charCode:function(e){return e.type==="keypress"?to(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?to(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Wv=kt(Iv),Fv=Ne({},Wo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Df=kt(Fv),$v=Ne({},jn,{submitter:0}),Pv=kt($v),eb=Ne({},hu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Rs}),tb=kt(eb),ab=Ne({},jn,{propertyName:0,elapsedTime:0,pseudoElement:0}),nb=kt(ab),lb=Ne({},Wo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ib=kt(lb),ub=Ne({},jn,{newState:0,oldState:0,source:0}),ob=kt(ub),cb=[9,13,27,32],Ms=$a&&"CompositionEvent"in window,Li=null;$a&&"documentMode"in document&&(Li=document.documentMode);var rb=$a&&"TextEvent"in window&&!Li,zp=$a&&(!Ms||Li&&8<Li&&11>=Li),Rf=" ",Mf=!1;function kp(e,t){switch(e){case"keyup":return cb.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Op(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ml=!1;function sb(e,t){switch(e){case"compositionend":return Op(t);case"keypress":return t.which!==32?null:(Mf=!0,Rf);case"textInput":return e=t.data,e===Rf&&Mf?null:e;default:return null}}function db(e,t){if(Ml)return e==="compositionend"||!Ms&&kp(e,t)?(e=Np(),eo=Ds=xn=null,Ml=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return zp&&t.locale!=="ko"?null:t.data;default:return null}}var fb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!fb[e.type]:t==="textarea"}function Ap(e,t,a,n){Rl?Vl?Vl.push(n):Vl=[n]:Rl=n,t=Vo(t,"onChange"),0<t.length&&(a=new Io("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Ui=null,Fi=null;function pb(e){Em(e,0)}function Fo(e){var t=Ri(e);if(xp(t))return e}function Lf(e,t){if(e==="change")return t}var Dp=!1;$a&&($a?(Hu="oninput"in document,Hu||(Zc=document.createElement("div"),Zc.setAttribute("oninput","return;"),Hu=typeof Zc.oninput=="function"),Uu=Hu):Uu=!1,Dp=Uu&&(!document.documentMode||9<document.documentMode));var Uu,Hu,Zc;function Uf(){Ui&&(Ui.detachEvent("onpropertychange",Rp),Fi=Ui=null)}function Rp(e){if(e.propertyName==="value"&&Fo(Fi)){var t=[];Ap(t,Fi,e,As(e)),Ep(pb,t)}}function gb(e,t,a){e==="focusin"?(Uf(),Ui=t,Fi=a,Ui.attachEvent("onpropertychange",Rp)):e==="focusout"&&Uf()}function mb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Fo(Fi)}function hb(e,t){if(e==="click")return Fo(t)}function vb(e,t){if(e==="input"||e==="change")return Fo(t)}function bb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ft=typeof Object.is=="function"?Object.is:bb;function $i(e,t){if(Ft(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!wr.call(t,l)||!Ft(e[l],t[l]))return!1}return!0}function kr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Hf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Gf(e,t){var a=Hf(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Hf(a)}}function Mp(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Mp(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Bp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=kr(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=kr(e.document)}return t}function Bs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var yb=$a&&"documentMode"in document&&11>=document.documentMode,Bl=null,Or=null,Hi=null,Ar=!1;function qf(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ar||Bl==null||Bl!==kr(n)||(n=Bl,"selectionStart"in n&&Bs(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Hi&&$i(Hi,n)||(Hi=n,n=Vo(Or,"onSelect"),0<n.length&&(t=new Io("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Bl)))}function Zn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Ll={animationend:Zn("Animation","AnimationEnd"),animationiteration:Zn("Animation","AnimationIteration"),animationstart:Zn("Animation","AnimationStart"),transitionrun:Zn("Transition","TransitionRun"),transitionstart:Zn("Transition","TransitionStart"),transitioncancel:Zn("Transition","TransitionCancel"),transitionend:Zn("Transition","TransitionEnd")},Jc={},Lp={};$a&&(Lp=document.createElement("div").style,"AnimationEvent"in window||(delete Ll.animationend.animation,delete Ll.animationiteration.animation,delete Ll.animationstart.animation),"TransitionEvent"in window||delete Ll.transitionend.transition);function ml(e){if(Jc[e])return Jc[e];if(!Ll[e])return e;var t=Ll[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Lp)return Jc[e]=t[a];return e}var Up=ml("animationend"),Hp=ml("animationiteration"),Gp=ml("animationstart"),_b=ml("transitionrun"),xb=ml("transitionstart"),Sb=ml("transitioncancel"),qp=ml("transitionend"),jp=new Map,Dr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Dr.push("scrollEnd");function Ta(e,t){jp.set(e,t),gl(t,[e])}var Tb=0;function Pa(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Sa.identifierPrefix;var a=Tb++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function jf(e){if(e==null||typeof e=="string")return e;var t=null,a=Fl;if(a!==null)for(var n=0;n<a.length;n++){var l=e[a[n]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function un(e,t){return e=jf(e),t=jf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var To=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},na=[],Ul=0,Ls=0;function $o(){for(var e=Ul,t=Ls=Ul=0;t<e;){var a=na[t];na[t++]=null;var n=na[t];na[t++]=null;var l=na[t];na[t++]=null;var i=na[t];if(na[t++]=null,n!==null&&l!==null){var u=n.pending;u===null?l.next=l:(l.next=u.next,u.next=l),n.pending=l}i!==0&&Yp(a,l,i)}}function Po(e,t,a,n){na[Ul++]=e,na[Ul++]=t,na[Ul++]=a,na[Ul++]=n,Ls|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Us(e,t,a,n){return Po(e,t,a,n),wo(e)}function hl(e,t){return Po(e,null,null,t),wo(e)}function Yp(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var l=!1,i=e.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-It(a),e=i.hiddenUpdates,n=e[l],n===null?e[l]=[t]:n.push(t),t.lane=a|536870912),i):null}function wo(e){if(50<Ji)throw Ji=0,fo=null,Error(_(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Hl={};function wb(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bt(e,t,a,n){return new wb(e,t,a,n)}function Hs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Wa(e,t){var a=e.alternate;return a===null?(a=Bt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Xp(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ao(e,t,a,n,l,i){var u=0;if(n=e,typeof n=="function")Hs(n)&&(u=1);else if(typeof n=="string")u=Wy(e,a,qa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(n){case yr:return e=Bt(31,a,t,l),e.elementType=yr,e.lanes=i,e;case Al:return tl(a.children,l,i,t);case up:u=8,l|=24;break;case hr:return e=Bt(12,a,t,l|2),e.elementType=hr,e.lanes=i,e;case vr:return e=Bt(13,a,t,l),e.elementType=vr,e.lanes=i,e;case br:return e=Bt(19,a,t,l),e.elementType=br,e.lanes=i,e;case dv:case _r:return e=l|32,e=Bt(30,a,t,e),e.elementType=_r,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case La:u=10;break e;case op:u=9;break e;case Cs:u=11;break e;case Es:u=14;break e;case vn:u=16,n=null;break e}u=29,a=Error(_(130,e===null?"null":typeof e,"")),n=null}return t=Bt(u,a,t,l),t.elementType=e,t.type=n,t.lanes=i,t}function tl(e,t,a,n){return e=Bt(7,e,n,t),e.lanes=a,e}function Ic(e,t,a){return e=Bt(6,e,null,t),e.lanes=a,e}function Vp(e){var t=Bt(18,null,null,0);return t.stateNode=e,t}function Wc(e,t,a){return t=Bt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yf=new WeakMap;function oa(e,t){if(typeof e=="object"&&e!==null){var a=Yf.get(e);return a!==void 0?a:(t={value:e,source:t,stack:_f(t)},Yf.set(e,t),t)}return{value:e,source:t,stack:_f(t)}}var Gl=[],ql=0,Co=null,Pi=0,la=[],ia=0,Ln=null,Ha=1,Ga="";function Ja(e,t){Gl[ql++]=Pi,Gl[ql++]=Co,Co=e,Pi=t}function Qp(e,t,a){la[ia++]=Ha,la[ia++]=Ga,la[ia++]=Ln,Ln=e;var n=Ha;e=Ga;var l=32-It(n)-1;n&=~(1<<l),a+=1;var i=32-It(t)+l;if(30<i){var u=l-l%5;i=(n&(1<<u)-1).toString(32),n>>=u,l-=u,Ha=1<<32-It(t)+l|a<<l|n,Ga=i+e}else Ha=1<<i|a<<l|n,Ga=e}function ec(e){e.return!==null&&(Ja(e,1),Qp(e,1,0))}function Gs(e){for(;e===Co;)Co=Gl[--ql],Gl[ql]=null,Pi=Gl[--ql],Gl[ql]=null;for(;e===Ln;)Ln=la[--ia],la[ia]=null,Ga=la[--ia],la[ia]=null,Ha=la[--ia],la[ia]=null}function Kp(e,t){la[ia++]=Ha,la[ia++]=Ga,la[ia++]=Ln,Ha=t.id,Ga=t.overflow,Ln=e}var ot=null,De=null,le=!1,Nn=null,ca=!1,Rr=Error(_(519));function Un(e){var t=Error(_(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw eu(oa(t,e)),Rr}function Xf(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[pt]=e,t[Ht]=n,a){case"dialog":oe("cancel",t),oe("close",t);break;case"iframe":case"object":case"embed":oe("load",t);break;case"video":case"audio":for(a=0;a<lu.length;a++)oe(lu[a],t);break;case"source":oe("error",t);break;case"img":case"image":case"link":oe("error",t),oe("load",t);break;case"details":oe("toggle",t);break;case"input":oe("invalid",t),Sp(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":oe("invalid",t);break;case"textarea":oe("invalid",t),wp(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||zm(t.textContent,a)?(n.popover!=null&&(oe("beforetoggle",t),oe("toggle",t)),n.onScroll!=null&&oe("scroll",t),n.onScrollEnd!=null&&oe("scrollend",t),n.onClick!=null&&(t.onclick=Ua),t=!0):t=!1,t||Un(e,!0)}function Eo(e){for(ot=e.return;ot;)switch(ot.tag){case 5:case 31:case 13:ca=!1;return;case 27:case 3:ca=!0;return;default:ot=ot.return}}function Cl(e){if(e!==ot)return!1;if(!le)return Eo(e),le=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||vs(e.type,e.memoizedProps)),a=!a),a&&De&&Un(e),Eo(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));De=G0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));De=G0(e)}else t===27?(t=De,Yn(e.type)?(e=xs,xs=null,De=e):De=t):De=ot?ra(e.stateNode.nextSibling):null;return!0}function il(){De=ot=null,le=!1}function Fc(){var e=Nn;return e!==null&&(Rt===null?Rt=e:Rt.push.apply(Rt,e),Nn=null),e}function eu(e){Nn===null?Nn=[e]:Nn.push(e)}var Mr=Xa(null),vl=null,Ia=null;function Sn(e,t,a){Re(Mr,t._currentValue),t._currentValue=a}function Fa(e){e._currentValue=Mr.current,mt(Mr)}function no(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Br(e,t,a,n){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;e:for(;i!==null;){var o=i;i=l;for(var c=0;c<t.length;c++)if(o.context===t[c]){i.lanes|=a,o=i.alternate,o!==null&&(o.lanes|=a),no(i.return,a,e),n||(u=null);break e}i=o.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(_(341));u.lanes|=a,i=u.alternate,i!==null&&(i.lanes|=a),no(u,a,e),u=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,u=l.alternate,u!==null&&(u.lanes|=a),no(l.return,a,e),u=l.child,u=u!==null?u.sibling:null):u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===e){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function ul(e,t,a,n){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(_(387));if(u=u.memoizedProps,u!==null){var o=l.type;Ft(l.pendingProps.value,u.value)||(e!==null?e.push(o):e=[o])}}else if(l===bo.current){if(u=l.alternate,u===null)throw Error(_(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(ci):e=[ci])}l=l.return}return e!==null&&Br(t,e,a,n),t.flags|=262144,e!==null}function No(e){for(e=e.firstContext;e!==null;){if(!Ft(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ol(e){vl=e,Ia=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function gt(e){return Zp(vl,e)}function Gu(e,t){return vl===null&&ol(e),Zp(e,t)}function Zp(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Ia===null){if(e===null)throw Error(_(308));Ia=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ia=Ia.next=t;return a}var Cb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Eb=at.unstable_scheduleCallback,Nb=at.unstable_NormalPriority,We={$$typeof:La,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function qs(){return{controller:new Cb,data:new Map,refCount:0}}function vu(e){e.refCount--,e.refCount===0&&Eb(Nb,function(){e.controller.abort()})}function Vf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];a.indexOf(n)===-1&&a.push(n)}}}var Mi=null;function zb(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Gi=null,Lr=0,cl=0,Ql=null;function kb(e,t){if(Gi===null){var a=Gi=[];Lr=0,cl=gd(),Ql={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Lr++,t.then(Qf,Qf),t}function Qf(){if(--Lr===0&&(Mi=null,Gi!==null)){Ql!==null&&(Ql.status="fulfilled");var e=Gi;Gi=null,cl=0,Ql=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ob(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var l=0;l<a.length;l++)(0,a[l])(t)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var Kf=Q.S;Q.S=function(e,t){if(dm=Zt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&kb(e,t),Mi!==null)for(var a=ii;a!==null;)Vf(a,Mi),a=a.next;if(a=e.types,a!==null){for(var n=ii;n!==null;)Vf(n,a),n=n.next;if(cl!==0){n=Mi,n===null&&(n=Mi=[]);for(var l=0;l<a.length;l++){var i=a[l];n.indexOf(i)===-1&&n.push(i)}}}Kf!==null&&Kf(e,t)};var al=Xa(null);function js(){var e=al.current;return e!==null?e:Ee.pooledCache}function lo(e,t){t===null?Re(al,al.current):Re(al,t.pool)}function Jp(){var e=js();return e===null?null:{parent:We._currentValue,pool:e}}var pi=Error(_(460)),Ys=Error(_(474)),tc=Error(_(542)),zo={then:function(){}};function Zf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ip(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Ua,Ua),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,If(e),e===void 0&&!("reason"in t)?Error(_(600)):e;default:if(typeof t.status=="string")t.then(Ua,Ua);else{if(e=Ee,e!==null&&100<e.shellSuspendCounter)throw Error(_(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=n}},function(n){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,If(e),e}throw nl=t,pi}}function Wn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(nl=a,pi):a}}var nl=null;function Jf(){if(nl===null)throw Error(_(459));var e=nl;return nl=null,e}function If(e){if(e===pi||e===tc)throw Error(_(483))}var Kl=null,tu=0;function qu(e){var t=tu;return tu+=1,Kl===null&&(Kl=[]),Ip(Kl,e,t)}function gn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function ju(e,t){throw t.$$typeof===sv?Error(_(525)):(e=Object.prototype.toString.call(t),Error(_(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Wp(e){function t(f,s){if(e){var g=f.deletions;g===null?(f.deletions=[s],f.flags|=16):g.push(s)}}function a(f,s){if(!e)return null;for(;s!==null;)t(f,s),s=s.sibling;return null}function n(f){for(var s=new Map;f!==null;)f.key===null?s.set(f.index,f):s.set(f.key,f),f=f.sibling;return s}function l(f,s){return f=Wa(f,s),f.index=0,f.sibling=null,f}function i(f,s,g){return f.index=g,e?(g=f.alternate,g!==null?(g=g.index,g<s?(f.flags|=2,s):g):(f.flags|=134217730,s)):(f.flags|=1048576,s)}function u(f){return e&&f.alternate===null&&(f.flags|=134217730),f}function o(f,s,g,h){return s===null||s.tag!==6?(s=Ic(g,f.mode,h),s.return=f,s):(s=l(s,g),s.return=f,s)}function c(f,s,g,h){var x=g.type;return x===Al?(f=m(f,s,g.props.children,h,g.key),gn(f,g),f):s!==null&&(s.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===vn&&Wn(x)===s.type)?(s=l(s,g.props),gn(s,g),s.return=f,s):(s=ao(g.type,g.key,g.props,null,f.mode,h),gn(s,g),s.return=f,s)}function r(f,s,g,h){return s===null||s.tag!==4||s.stateNode.containerInfo!==g.containerInfo||s.stateNode.implementation!==g.implementation?(s=Wc(g,f.mode,h),s.return=f,s):(s=l(s,g.children||[]),s.return=f,s)}function m(f,s,g,h,x){return s===null||s.tag!==7?(s=tl(g,f.mode,h,x),s.return=f,s):(s=l(s,g),s.return=f,s)}function v(f,s,g){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return s=Ic(""+s,f.mode,g),s.return=f,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case Au:return g=ao(s.type,s.key,s.props,null,f.mode,g),gn(g,s),g.return=f,g;case Ai:return s=Wc(s,f.mode,g),s.return=f,s;case vn:return s=Wn(s),v(f,s,g)}if(Di(s)||Ci(s))return s=tl(s,f.mode,g,null),s.return=f,s;if(typeof s.then=="function")return v(f,qu(s),g);if(s.$$typeof===La)return v(f,Gu(f,s),g);ju(f,s)}return null}function d(f,s,g,h){var x=s!==null?s.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return x!==null?null:o(f,s,""+g,h);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Au:return g.key===x?c(f,s,g,h):null;case Ai:return g.key===x?r(f,s,g,h):null;case vn:return g=Wn(g),d(f,s,g,h)}if(Di(g)||Ci(g))return x!==null?null:m(f,s,g,h,null);if(typeof g.then=="function")return d(f,s,qu(g),h);if(g.$$typeof===La)return d(f,s,Gu(f,g),h);ju(f,g)}return null}function p(f,s,g,h,x){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return f=f.get(g)||null,o(s,f,""+h,x);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Au:return f=f.get(h.key===null?g:h.key)||null,c(s,f,h,x);case Ai:return f=f.get(h.key===null?g:h.key)||null,r(s,f,h,x);case vn:return h=Wn(h),p(f,s,g,h,x)}if(Di(h)||Ci(h))return f=f.get(g)||null,m(s,f,h,x,null);if(typeof h.then=="function")return p(f,s,g,qu(h),x);if(h.$$typeof===La)return p(f,s,g,Gu(s,h),x);ju(s,h)}return null}function y(f,s,g,h){for(var x=null,z=null,S=s,E=s=0,A=null;S!==null&&E<g.length;E++){S.index>E?(A=S,S=null):A=S.sibling;var T=d(f,S,g[E],h);if(T===null){S===null&&(S=A);break}e&&S&&T.alternate===null&&t(f,S),s=i(T,s,E),z===null?x=T:z.sibling=T,z=T,S=A}if(E===g.length)return a(f,S),le&&Ja(f,E),x;if(S===null){for(;E<g.length;E++)S=v(f,g[E],h),S!==null&&(s=i(S,s,E),z===null?x=S:z.sibling=S,z=S);return le&&Ja(f,E),x}for(S=n(S);E<g.length;E++)A=p(S,f,E,g[E],h),A!==null&&(e&&(T=A.alternate,T!==null&&S.delete(T.key===null?E:T.key)),s=i(A,s,E),z===null?x=A:z.sibling=A,z=A);return e&&S.forEach(function(M){return t(f,M)}),le&&Ja(f,E),x}function w(f,s,g,h){if(g==null)throw Error(_(151));for(var x=null,z=null,S=s,E=s=0,A=null,T=g.next();S!==null&&!T.done;E++,T=g.next()){S.index>E?(A=S,S=null):A=S.sibling;var M=d(f,S,T.value,h);if(M===null){S===null&&(S=A);break}e&&S&&M.alternate===null&&t(f,S),s=i(M,s,E),z===null?x=M:z.sibling=M,z=M,S=A}if(T.done)return a(f,S),le&&Ja(f,E),x;if(S===null){for(;!T.done;E++,T=g.next())T=v(f,T.value,h),T!==null&&(s=i(T,s,E),z===null?x=T:z.sibling=T,z=T);return le&&Ja(f,E),x}for(S=n(S);!T.done;E++,T=g.next())T=p(S,f,E,T.value,h),T!==null&&(e&&(A=T.alternate,A!==null&&S.delete(A.key===null?E:A.key)),s=i(T,s,E),z===null?x=T:z.sibling=T,z=T);return e&&S.forEach(function(ae){return t(f,ae)}),le&&Ja(f,E),x}function b(f,s,g,h){if(typeof g=="object"&&g!==null&&g.type===Al&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Au:e:{for(var x=g.key;s!==null;){if(s.key===x){if(x=g.type,x===Al){if(s.tag===7){a(f,s.sibling),h=l(s,g.props.children),gn(h,g),h.return=f,f=h;break e}}else if(s.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===vn&&Wn(x)===s.type){a(f,s.sibling),h=l(s,g.props),gn(h,g),h.return=f,f=h;break e}a(f,s);break}else t(f,s);s=s.sibling}g.type===Al?(h=tl(g.props.children,f.mode,h,g.key),gn(h,g),h.return=f,f=h):(h=ao(g.type,g.key,g.props,null,f.mode,h),gn(h,g),h.return=f,f=h)}return u(f);case Ai:e:{for(x=g.key;s!==null;){if(s.key===x)if(s.tag===4&&s.stateNode.containerInfo===g.containerInfo&&s.stateNode.implementation===g.implementation){a(f,s.sibling),h=l(s,g.children||[]),h.return=f,f=h;break e}else{a(f,s);break}else t(f,s);s=s.sibling}h=Wc(g,f.mode,h),h.return=f,f=h}return u(f);case vn:return g=Wn(g),b(f,s,g,h)}if(Di(g))return y(f,s,g,h);if(Ci(g)){if(x=Ci(g),typeof x!="function")throw Error(_(150));return g=x.call(g),w(f,s,g,h)}if(typeof g.then=="function")return b(f,s,qu(g),h);if(g.$$typeof===La)return b(f,s,Gu(f,g),h);ju(f,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,s!==null&&s.tag===6?(a(f,s.sibling),h=l(s,g),h.return=f,f=h):(a(f,s),h=Ic(g,f.mode,h),h.return=f,f=h),u(f)):a(f,s)}return function(f,s,g,h){try{tu=0;var x=b(f,s,g,h);return Kl=null,x}catch(S){if(S===pi||S===tc)throw S;var z=Bt(29,S,null,f.mode);return z.lanes=h,z.return=f,z}finally{}}}var rl=Wp(!0),Fp=Wp(!1),bn=!1;function Xs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ur(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function zn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function kn(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(me&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,t=wo(e),Yp(e,null,a),t}return Po(e,n,t,a),wo(e)}function qi(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,gp(e,a)}}function $c(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,a=a.next}while(a!==null);i===null?l=i=t:i=i.next=t}else l=i=t;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Hr=!1;function ji(){if(Hr){var e=Ql;if(e!==null)throw e}}function Yi(e,t,a,n){Hr=!1;var l=e.updateQueue;bn=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var c=o,r=c.next;c.next=null,u===null?i=r:u.next=r,u=c;var m=e.alternate;m!==null&&(m=m.updateQueue,o=m.lastBaseUpdate,o!==u&&(o===null?m.firstBaseUpdate=r:o.next=r,m.lastBaseUpdate=c))}if(i!==null){var v=l.baseState;u=0,m=r=c=null,o=i;do{var d=o.lane&-536870913,p=d!==o.lane;if(p?(re&d)===d:(n&d)===d){d!==0&&d===cl&&(Hr=!0),m!==null&&(m=m.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var y=e,w=o;d=t;var b=a;switch(w.tag){case 1:if(y=w.payload,typeof y=="function"){v=y.call(b,v,d);break e}v=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=w.payload,d=typeof y=="function"?y.call(b,v,d):y,d==null)break e;v=Ne({},v,d);break e;case 2:bn=!0}}d=o.callback,d!==null&&(e.flags|=64,p&&(e.flags|=8192),p=l.callbacks,p===null?l.callbacks=[d]:p.push(d))}else p={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},m===null?(r=m=p,c=v):m=m.next=p,u|=d;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;p=o,o=p.next,p.next=null,l.lastBaseUpdate=p,l.shared.pending=null}}while(!0);m===null&&(c=v),l.baseState=c,l.firstBaseUpdate=r,l.lastBaseUpdate=m,i===null&&(l.shared.lanes=0),qn|=u,e.lanes=u,e.memoizedState=v}}function $p(e,t){if(typeof e!="function")throw Error(_(191,e));e.call(t)}function Pp(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)$p(a[e],t)}var Hn=Xa(null),ko=Xa(0);function Wf(e,t){e=nn,Re(ko,e),Re(Hn,t),nn=e|t.baseLanes}function Gr(){Re(ko,nn),Re(Hn,Hn.current)}function Vs(){nn=ko.current,mt(Hn),mt(ko)}var bt=Xa(null),St=null;function On(e){var t=e.alternate;Re(ht,ht.current&1),Re(bt,e),St===null&&(t===null||Hn.current!==null||t.memoizedState!==null)&&(St=e)}function qr(e){Re(ht,ht.current),Re(bt,e),St===null&&(St=e)}function eg(e){e.tag===22?(Re(ht,ht.current),Re(bt,e),St===null&&(St=e)):An()}function An(){Re(ht,ht.current),Re(bt,bt.current)}function Vt(e){mt(bt),St===e&&(St=null),mt(ht)}var ht=Xa(0);function au(e,t){Re(bt,bt.current),Re(ht,t)}function Qs(e){mt(ht),mt(bt),St===e&&(St=null)}function Oo(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||_s(a)||bd(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var en=0,F=null,Ce=null,Ie=null,Ao=!1,Zl=!1,sl=!1,Do=0,nu=0,Jl=null,Ab=0;function Ye(){throw Error(_(321))}function Ks(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Ft(e[a],t[a]))return!1;return!0}function Zs(e,t,a,n,l,i){return en=i,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Q.H=e===null||e.memoizedState===null?Ag:Dg,sl=!1,i=a(n,l),sl=!1,Zl&&(i=ag(t,a,n,l)),tg(e),i}function tg(e){Q.H=Ro;var t=Ce!==null&&Ce.next!==null;if(en=0,Ie=Ce=F=null,Ao=!1,nu=0,Jl=null,t)throw Error(_(300));e===null||Fe||(e=e.dependencies,e!==null&&No(e)&&(Fe=!0))}function ag(e,t,a,n){F=e;var l=0;do{if(Zl&&(Jl=null),nu=0,Zl=!1,25<=l)throw Error(_(301));if(l+=1,Ie=Ce=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}Q.H=Gb,i=t(a,n)}while(Zl);return i}function Db(){var e=Q.H,t=e.useState()[0];return t=typeof t.then=="function"?bu(t):t,e=e.useState()[0],(Ce!==null?Ce.memoizedState:null)!==e&&(F.flags|=1024),t}function Js(){var e=Do!==0;return Do=0,e}function Is(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Ws(e){if(Ao){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ao=!1}en=0,Ie=Ce=F=null,Zl=!1,nu=Do=0,Jl=null}function zt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ie===null?F.memoizedState=Ie=e:Ie=Ie.next=e,Ie}function Qe(){if(Ce===null){var e=F.alternate;e=e!==null?e.memoizedState:null}else e=Ce.next;var t=Ie===null?F.memoizedState:Ie.next;if(t!==null)Ie=t,Ce=e;else{if(e===null)throw F.alternate===null?Error(_(467)):Error(_(310));Ce=e,e={memoizedState:Ce.memoizedState,baseState:Ce.baseState,baseQueue:Ce.baseQueue,queue:Ce.queue,next:null},Ie===null?F.memoizedState=Ie=e:Ie=Ie.next=e}return Ie}function ac(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function bu(e){var t=nu;return nu+=1,Jl===null&&(Jl=[]),e=Ip(Jl,e,t),t=F,(Ie===null?t.memoizedState:Ie.next)===null&&(t=t.alternate,Q.H=t===null||t.memoizedState===null?Ag:Dg),e}function nc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return bu(e);if(e.$$typeof===pv)return;if(e.$$typeof===La)return gt(e)}throw Error(_(438,String(e)))}function Fs(e){var t=null,a=F.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=F.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=ac(),F.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=fv;return t.index++,a}function tn(e,t){return typeof t=="function"?t(e):t}function io(e){var t=Qe();return $s(t,Ce,e)}function $s(e,t,a){var n=e.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=a;var l=e.baseQueue,i=n.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}t.baseQueue=l=i,n.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var o=u=null,c=null,r=t,m=!1;do{var v=r.lane&-536870913;if(v!==r.lane?(re&v)===v:(en&v)===v){var d=r.revertLane;if(d===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null}),v===cl&&(m=!0);else if((en&d)===d){r=r.next,d===cl&&(m=!0);continue}else v={lane:0,revertLane:r.revertLane,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},c===null?(o=c=v,u=i):c=c.next=v,F.lanes|=d,qn|=d;v=r.action,sl&&a(i,v),i=r.hasEagerState?r.eagerState:a(i,v)}else d={lane:v,revertLane:r.revertLane,gesture:r.gesture,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},c===null?(o=c=d,u=i):c=c.next=d,F.lanes|=v,qn|=v;r=r.next}while(r!==null&&r!==t);if(c===null?u=i:c.next=o,!Ft(i,e.memoizedState)&&(Fe=!0,m&&(a=Ql,a!==null)))throw a;e.memoizedState=i,e.baseState=u,e.baseQueue=c,n.lastRenderedState=i}return l===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Pc(e){var t=Qe(),a=t.queue;if(a===null)throw Error(_(311));a.lastRenderedReducer=e;var n=a.dispatch,l=a.pending,i=t.memoizedState;if(l!==null){a.pending=null;var u=l=l.next;do i=e(i,u.action),u=u.next;while(u!==l);Ft(i,t.memoizedState)||(Fe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,n]}function ng(e,t,a){var n=F,l=Qe(),i=le;if(i){if(a===void 0)throw Error(_(407));a=a()}else a=t();var u=!Ft((Ce||l).memoizedState,a);if(u&&(l.memoizedState=a,Fe=!0),l=l.queue,Ps(ug.bind(null,n,l,e),[e]),e=l.getSnapshot!==t||u||Ie!==null&&(Ie.memoizedState.tag&1)!==0,ti(e?9:8,{destroy:void 0},ig.bind(null,n,l,a,t),null),e){if(n.flags|=2048,Ee===null)throw Error(_(349));i||(en&127)!==0||lg(n,t,a)}return a}function lg(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=F.updateQueue,t===null?(t=ac(),F.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function ig(e,t,a,n){t.value=a,t.getSnapshot=n,og(t)&&cg(e)}function ug(e,t,a){return a(function(){og(t)&&cg(e)})}function og(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Ft(e,a)}catch{return!0}}function cg(e){var t=hl(e,2);t!==null&&Lt(t,e,2)}function jr(e){var t=zt();if(typeof e=="function"){var a=e;if(e=a(),sl){_n(!0);try{a()}finally{_n(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tn,lastRenderedState:e},t}function rg(e,t,a,n){return e.baseState=a,$s(e,Ce,typeof n=="function"?n:tn)}function Rb(e,t,a,n,l){if(ic(e))throw Error(_(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};Q.T!==null?a(!0):i.isTransition=!1,n(i),a=t.pending,a===null?(i.next=t.pending=i,sg(t,i)):(i.next=a.next,t.pending=a.next=i)}}function sg(e,t){var a=t.action,n=t.payload,l=e.state;if(t.isTransition){var i=Q.T,u={};u.types=i!==null?i.types:null,Q.T=u;try{var o=a(l,n),c=Q.S;c!==null&&c(u,o),Ff(e,t,o)}catch(r){Yr(e,t,r)}finally{i!==null&&u.types!==null&&(i.types=u.types),Q.T=i}}else try{i=a(l,n),Ff(e,t,i)}catch(r){Yr(e,t,r)}}function Ff(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){$f(e,t,n)},function(n){return Yr(e,t,n)}):$f(e,t,a)}function $f(e,t,a){t.status="fulfilled",t.value=a,dg(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,sg(e,a)))}function Yr(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,dg(t),t=t.next;while(t!==n)}e.action=null}function dg(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function fg(e,t){return t}function Pf(e,t){if(le){var a=Ee.formState;if(a!==null){e:{var n=F;if(le){if(De){t:{for(var l=De,i=ca;l.nodeType!==8;){if(!i){l=null;break t}if(l=ra(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){De=ra(l.nextSibling),n=l.data==="F!";break e}}Un(n)}n=!1}n&&(t=a[0])}}return a=zt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fg,lastRenderedState:t},a.queue=n,a=zg.bind(null,F,n),n.dispatch=a,n=jr(!1),i=nd.bind(null,F,!1,n.queue),n=zt(),l={state:t,dispatch:null,action:e,pending:null},n.queue=l,a=Rb.bind(null,F,l,i,a),l.dispatch=a,n.memoizedState=e,[t,a,!1]}function e0(e){var t=Qe();return pg(t,Ce,e)}function pg(e,t,a){if(t=$s(e,t,fg)[0],e=io(tn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=bu(t)}catch(u){throw u===pi?tc:u}else n=t;t=Qe();var l=t.queue,i=l.dispatch;return a!==t.memoizedState&&(F.flags|=2048,ti(9,{destroy:void 0},Mb.bind(null,l,a),null)),[n,i,e]}function Mb(e,t){e.action=t}function t0(e){var t=Qe(),a=Ce;if(a!==null)return pg(t,a,e);Qe(),t=t.memoizedState,a=Qe();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function ti(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=F.updateQueue,t===null&&(t=ac(),F.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function gg(){return Qe().memoizedState}function uo(e,t,a,n){var l=zt();F.flags|=e,l.memoizedState=ti(1|t,{destroy:void 0},a,n===void 0?null:n)}function lc(e,t,a,n){var l=Qe();n=n===void 0?null:n;var i=l.memoizedState.inst;Ce!==null&&n!==null&&Ks(n,Ce.memoizedState.deps)?l.memoizedState=ti(t,i,a,n):(F.flags|=e,l.memoizedState=ti(1|t,i,a,n))}function a0(e,t){uo(8390656,8,e,t)}function Ps(e,t){lc(2048,8,e,t)}function Bb(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=ac(),F.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function mg(e){var t=Qe().memoizedState;return Bb({ref:t,nextImpl:e}),function(){if((me&2)!==0)throw Error(_(440));return t.impl.apply(void 0,arguments)}}function hg(e,t){return lc(4,2,e,t)}function vg(e,t){return lc(4,4,e,t)}function bg(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function yg(e,t,a){a=a!=null?a.concat([e]):null,lc(4,4,bg.bind(null,t,e),a)}function ed(){}function _g(e,t){var a=Qe();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&Ks(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function xg(e,t){var a=Qe();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Ks(t,n[1]))return n[0];if(n=e(),sl){_n(!0);try{e()}finally{_n(!1)}}return a.memoizedState=[n,t],n}function td(e,t,a){return a===void 0||(en&1073741824)!==0&&(re&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=pm(),F.lanes|=e,qn|=e,a)}function Sg(e,t,a,n){return Ft(a,t)?a:Hn.current!==null?(e=td(e,a,n),Ft(e,t)||(Fe=!0),e):(en&106)===0||(en&1073741824)!==0&&(re&261930)===0?(Fe=!0,e.memoizedState=a):(e=pm(),F.lanes|=e,qn|=e,t)}function Tg(e,t,a,n,l){var i=he.p;he.p=i!==0&&8>i?i:8;var u=Q.T,o={};o.types=u!==null?u.types:null,Q.T=o,nd(e,!1,t,a);try{var c=l(),r=Q.S;if(r!==null&&r(o,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var m=Ob(c,n);Xi(e,t,m,Wt(e))}else Xi(e,t,n,Wt(e))}catch(v){Xi(e,t,{then:function(){},status:"rejected",reason:v},Wt())}finally{he.p=i,u!==null&&o.types!==null&&(u.types=o.types),Q.T=u}}function Lb(){}function Xr(e,t,a,n){if(e.tag!==5)throw Error(_(476));var l=wg(e).queue;Tg(e,l,t,el,a===null?Lb:function(){return Cg(e),a(n)})}function wg(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:el,baseState:el,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:tn,lastRenderedState:el},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:tn,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Cg(e){var t=wg(e);t.next===null&&(t=e.alternate.memoizedState),Xi(e,t.next.queue,{},Wt())}function ad(){return gt(ci)}function Eg(){return Qe().memoizedState}function Ng(){return Qe().memoizedState}function Ub(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Wt();e=zn(a);var n=kn(t,e,a);n!==null&&(Lt(n,t,a),qi(n,t,a)),t={cache:qs()},e.payload=t;return}t=t.return}}function Hb(e,t,a){var n=Wt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ic(e)?kg(t,a):(a=Us(e,t,a,n),a!==null&&(Lt(a,e,n),Og(a,t,n)))}function zg(e,t,a){var n=Wt();Xi(e,t,a,n)}function Xi(e,t,a,n){var l={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ic(e))kg(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,o=i(u,a);if(l.hasEagerState=!0,l.eagerState=o,Ft(o,u))return Po(e,t,l,0),Ee===null&&$o(),!1}catch{}finally{}if(a=Us(e,t,l,n),a!==null)return Lt(a,e,n),Og(a,t,n),!0}return!1}function nd(e,t,a,n){if(n={lane:2,revertLane:gd(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ic(e)){if(t)throw Error(_(479))}else t=Us(e,a,n,2),t!==null&&Lt(t,e,2)}function ic(e){var t=e.alternate;return e===F||t!==null&&t===F}function kg(e,t){Zl=Ao=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Og(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,gp(e,a)}}var Ro={readContext:gt,use:nc,useCallback:Ye,useContext:Ye,useEffect:Ye,useImperativeHandle:Ye,useLayoutEffect:Ye,useInsertionEffect:Ye,useMemo:Ye,useReducer:Ye,useRef:Ye,useState:Ye,useDebugValue:Ye,useDeferredValue:Ye,useTransition:Ye,useSyncExternalStore:Ye,useId:Ye,useHostTransitionStatus:Ye,useFormState:Ye,useActionState:Ye,useOptimistic:Ye,useMemoCache:Ye,useCacheRefresh:Ye,useEffectEvent:Ye},Ag={readContext:gt,use:nc,useCallback:function(e,t){return zt().memoizedState=[e,t===void 0?null:t],e},useContext:gt,useEffect:a0,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,uo(4194308,4,bg.bind(null,t,e),a)},useLayoutEffect:function(e,t){return uo(4194308,4,e,t)},useInsertionEffect:function(e,t){uo(4,2,e,t)},useMemo:function(e,t){var a=zt();t=t===void 0?null:t;var n=e();if(sl){_n(!0);try{e()}finally{_n(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=zt();if(a!==void 0){var l=a(t);if(sl){_n(!0);try{a(t)}finally{_n(!1)}}}else l=t;return n.memoizedState=n.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},n.queue=e,e=e.dispatch=Hb.bind(null,F,e),[n.memoizedState,e]},useRef:function(e){var t=zt();return e={current:e},t.memoizedState=e},useState:function(e){e=jr(e);var t=e.queue,a=zg.bind(null,F,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:ed,useDeferredValue:function(e,t){var a=zt();return td(a,e,t)},useTransition:function(){var e=jr(!1);return e=Tg.bind(null,F,e.queue,!0,!1),zt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=F,l=zt();if(le){if(a===void 0)throw Error(_(407));a=a()}else{if(a=t(),Ee===null)throw Error(_(349));(re&127)!==0||lg(n,t,a)}l.memoizedState=a;var i={value:a,getSnapshot:t};return l.queue=i,a0(ug.bind(null,n,i,e),[e]),n.flags|=2048,ti(9,{destroy:void 0},ig.bind(null,n,i,a,t),null),a},useId:function(){var e=zt(),t=Ee.identifierPrefix;if(le){var a=Ga,n=Ha;a=(n&~(1<<32-It(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Do++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Ab++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:ad,useFormState:Pf,useActionState:Pf,useOptimistic:function(e){var t=zt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=nd.bind(null,F,!0,a),a.dispatch=t,[e,t]},useMemoCache:Fs,useCacheRefresh:function(){return zt().memoizedState=Ub.bind(null,F)},useEffectEvent:function(e){var t=zt(),a={impl:e};return t.memoizedState=a,function(){if((me&2)!==0)throw Error(_(440));return a.impl.apply(void 0,arguments)}}},Dg={readContext:gt,use:nc,useCallback:_g,useContext:gt,useEffect:Ps,useImperativeHandle:yg,useInsertionEffect:hg,useLayoutEffect:vg,useMemo:xg,useReducer:io,useRef:gg,useState:function(){return io(tn)},useDebugValue:ed,useDeferredValue:function(e,t){var a=Qe();return Sg(a,Ce.memoizedState,e,t)},useTransition:function(){var e=io(tn)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:bu(e),t]},useSyncExternalStore:ng,useId:Eg,useHostTransitionStatus:ad,useFormState:e0,useActionState:e0,useOptimistic:function(e,t){var a=Qe();return rg(a,Ce,e,t)},useMemoCache:Fs,useCacheRefresh:Ng,useEffectEvent:mg},Gb={readContext:gt,use:nc,useCallback:_g,useContext:gt,useEffect:Ps,useImperativeHandle:yg,useInsertionEffect:hg,useLayoutEffect:vg,useMemo:xg,useReducer:Pc,useRef:gg,useState:function(){return Pc(tn)},useDebugValue:ed,useDeferredValue:function(e,t){var a=Qe();return Ce===null?td(a,e,t):Sg(a,Ce.memoizedState,e,t)},useTransition:function(){var e=Pc(tn)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:bu(e),t]},useSyncExternalStore:ng,useId:Eg,useHostTransitionStatus:ad,useFormState:t0,useActionState:t0,useOptimistic:function(e,t){var a=Qe();return Ce!==null?rg(a,Ce,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Fs,useCacheRefresh:Ng,useEffectEvent:mg};function er(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:Ne({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Vr={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Wt(),l=zn(n);l.payload=t,a!=null&&(l.callback=a),t=kn(e,l,n),t!==null&&(Lt(t,e,n),qi(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Wt(),l=zn(n);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=kn(e,l,n),t!==null&&(Lt(t,e,n),qi(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Wt(),n=zn(a);n.tag=2,t!=null&&(n.callback=t),t=kn(e,n,a),t!==null&&(Lt(t,e,a),qi(t,e,a))}};function n0(e,t,a,n,l,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,u):t.prototype&&t.prototype.isPureReactComponent?!$i(a,n)||!$i(l,i):!0}function l0(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Vr.enqueueReplaceState(t,t.state,null)}function dl(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=Ne({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}function Rg(e){To(e)}function Mg(e){console.error(e)}function Bg(e){To(e)}function Mo(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function i0(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Qr(e,t,a){return a=zn(a),a.tag=3,a.payload={element:null},a.callback=function(){Mo(e,t)},a}function Lg(e){return e=zn(e),e.tag=3,e}function Ug(e,t,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var i=n.value;e.payload=function(){return l(i)},e.callback=function(){i0(t,a,n)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){i0(t,a,n),typeof l!="function"&&(Dn===null?Dn=new Set([this]):Dn.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function qb(e,t,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&ul(t,a,l,!0),a=bt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return St===null?Yo():a.alternate===null&&Xe===0&&(Xe=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===zo?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),or(e,n,l)),!1;case 22:return a.flags|=65536,n===zo?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),or(e,n,l)),!1}throw Error(_(435,a.tag))}return or(e,n,l),Yo(),!1}if(le)return t=bt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,n!==Rr&&(e=Error(_(422),{cause:n}),eu(oa(e,a)))):(n!==Rr&&(t=Error(_(423),{cause:n}),eu(oa(t,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,n=oa(n,a),l=Qr(e.stateNode,n,l),$c(e,l),Xe!==4&&(Xe=2)),!1;var i=Error(_(520),{cause:n});if(i=oa(i,a),Zi===null?Zi=[i]:Zi.push(i),Xe!==4&&(Xe=2),t===null)return!0;n=oa(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=Qr(a.stateNode,n,e),$c(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Dn===null||!Dn.has(i))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Lg(l),Ug(l,e,a,n),$c(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ld=Error(_(461)),Fe=!1;function et(e,t,a,n){t.child=e===null?Fp(t,null,a,n):rl(t,e.child,a,n)}function u0(e,t,a,n,l){a=a.render;var i=t.ref;if("ref"in n){var u={};for(var o in n)o!=="ref"&&(u[o]=n[o])}else u=n;return ol(t),n=Zs(e,t,a,u,i,l),o=Js(),e!==null&&!Fe?(Is(e,t,l),an(e,t,l)):(le&&o&&ec(t),t.flags|=1,et(e,t,n,l),t.child)}function o0(e,t,a,n,l){if(e===null){var i=a.type;return typeof i=="function"&&!Hs(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,Hg(e,t,i,n,l)):(e=ao(a.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!ud(e,l)){var u=i.memoizedProps;if(a=a.compare,a=a!==null?a:$i,a(u,n)&&e.ref===t.ref)return an(e,t,l)}return t.flags|=1,e=Wa(i,n),e.ref=t.ref,e.return=t,t.child=e}function Hg(e,t,a,n,l){if(e!==null){var i=e.memoizedProps;if($i(i,n)&&e.ref===t.ref)if(Fe=!1,t.pendingProps=n=i,ud(e,l))(e.flags&131072)!==0&&(Fe=!0);else return t.lanes=e.lanes,an(e,t,l)}return Kr(e,t,a,n,l)}function Gg(e,t,a,n){var l=n.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(n=t.child=e.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~i}else n=0,t.child=null;return c0(e,t,i,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&lo(t,i!==null?i.cachePool:null),i!==null?Wf(t,i):Gr(),eg(t);else return n=t.lanes=536870912,c0(e,t,i!==null?i.baseLanes|a:a,a,n)}else i!==null?(lo(t,i.cachePool),Wf(t,i),An(),t.memoizedState=null):(e!==null&&lo(t,null),Gr(),An());return et(e,t,l,a),t.child}function Vi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function c0(e,t,a,n,l){var i=js();return i=i===null?null:{parent:We._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&lo(t,null),Gr(),eg(t),e!==null&&ul(e,t,n,!0),t.childLanes=l,null}function oo(e,t){return t=uc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function r0(e,t,a){return rl(t,e.child,null,a),e=oo(t,t.pendingProps),e.flags|=2,Vt(t),t.memoizedState=null,e}function jb(e,t,a){var n=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(le){if(n.mode==="hidden")return e=oo(t,n),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vi(null,e);if(qr(t),(e=De)?(e=Gm(e,ca),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ln!==null?{id:Ha,overflow:Ga}:null,retryLane:536870912,hydrationErrors:null},a=Vp(e),a.return=t,t.child=a,ot=t,De=null)):e=null,e===null)throw Un(t);return t.lanes=536870912,null}return oo(t,n)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(qr(t),l)if(t.flags&256)t.flags&=-257,t=r0(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(_(558));else if(Fe||ul(e,t,a,!1),l=(a&e.childLanes)!==0,Fe||l){if(Hn.current===null){if(n=Ee,n!==null&&(u=mp(n,a),u!==0&&u!==i.retryLane))throw i.retryLane=u,hl(e,u),Lt(n,e,u),ld;Yo()}t=r0(e,t,a)}else e=i.treeContext,De=ra(u.nextSibling),ot=t,le=!0,Nn=null,ca=!1,e!==null&&Kp(t,e),t=oo(t,n),t.flags|=134221824;return t}return e=Wa(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Nl(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(_(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Kr(e,t,a,n,l){return ol(t),a=Zs(e,t,a,n,void 0,l),n=Js(),e!==null&&!Fe?(Is(e,t,l),an(e,t,l)):(le&&n&&ec(t),t.flags|=1,et(e,t,a,l),t.child)}function s0(e,t,a,n,l,i){return ol(t),t.updateQueue=null,a=ag(t,n,a,l),tg(e),n=Js(),e!==null&&!Fe?(Is(e,t,i),an(e,t,i)):(le&&n&&ec(t),t.flags|=1,et(e,t,a,i),t.child)}function d0(e,t,a,n,l){if(ol(t),t.stateNode===null){var i=Hl,u=a.contextType;typeof u=="object"&&u!==null&&(i=gt(u)),i=new a(n,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Vr,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=n,i.state=t.memoizedState,i.refs={},Xs(t),u=a.contextType,i.context=typeof u=="object"&&u!==null?gt(u):Hl,i.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(er(t,a,u,n),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&Vr.enqueueReplaceState(i,i.state,null),Yi(t,n,i,l),ji(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){i=t.stateNode;var o=t.memoizedProps,c=dl(a,o);i.props=c;var r=i.context,m=a.contextType;u=Hl,typeof m=="object"&&m!==null&&(u=gt(m));var v=a.getDerivedStateFromProps;m=typeof v=="function"||typeof i.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,m||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o||r!==u)&&l0(t,i,n,u),bn=!1;var d=t.memoizedState;i.state=d,Yi(t,n,i,l),ji(),r=t.memoizedState,o||d!==r||bn?(typeof v=="function"&&(er(t,a,v,n),r=t.memoizedState),(c=bn||n0(t,a,c,n,d,r,u))?(m||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=r),i.props=n,i.state=r,i.context=u,n=c):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{i=t.stateNode,Ur(e,t),u=t.memoizedProps,m=dl(a,u),i.props=m,v=t.pendingProps,d=i.context,r=a.contextType,c=Hl,typeof r=="object"&&r!==null&&(c=gt(r)),o=a.getDerivedStateFromProps,(r=typeof o=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==v||d!==c)&&l0(t,i,n,c),bn=!1,d=t.memoizedState,i.state=d,Yi(t,n,i,l),ji();var p=t.memoizedState;u!==v||d!==p||bn||e!==null&&e.dependencies!==null&&No(e.dependencies)?(typeof o=="function"&&(er(t,a,o,n),p=t.memoizedState),(m=bn||n0(t,a,m,n,d,p,c)||e!==null&&e.dependencies!==null&&No(e.dependencies))?(r||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,p,c),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,p,c)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=p),i.props=n,i.state=p,i.context=c,n=m):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),n=!1)}return i=n,Nl(e,t),n=(t.flags&128)!==0,i||n?(i=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&n?(t.child=rl(t,e.child,null,l),t.child=rl(t,null,a,l)):et(e,t,a,l),t.memoizedState=i.state,e=t.child):e=an(e,t,l),e}function f0(e,t,a,n){return il(),t.flags|=256,et(e,t,a,n),t.child}var Zr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Jr(e){return{baseLanes:e,cachePool:Jp()}}function Ir(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Kt),e}function qg(e,t,a){var n=t.pendingProps,l=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(ht.current&2)!==0),u&&(l=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(le){if(l?On(t):An(),(e=De)?(e=Gm(e,ca),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ln!==null?{id:Ha,overflow:Ga}:null,retryLane:536870912,hydrationErrors:null},a=Vp(e),a.return=t,t.child=a,ot=t,De=null)):e=null,e===null)throw Un(t);return bd(e)?t.lanes=32:t.lanes=536870912,null}return i=n.children,n=n.fallback,l?(An(),l=t.mode,i=uc({mode:"hidden",children:i},l),n=tl(n,l,a,null),i.return=t,n.return=t,i.sibling=n,t.child=i,n=t.child,n.memoizedState=Jr(a),n.childLanes=Ir(e,u,a),t.memoizedState=Zr,Vi(null,n)):(On(t),id(t,i))}var o=e.memoizedState;if(o!==null){var c=o.dehydrated;if(c!==null)return Yb(e,t,i,u,n,c,o,a)}return l?(An(),l=n.fallback,i=t.mode,o=e.child,c=o.sibling,n=Wa(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,c!==null?l=Wa(c,l):(l=tl(l,i,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,Vi(null,n),n=t.child,l=e.child.memoizedState,l===null?l=Jr(a):(i=l.cachePool,i!==null?(o=We._currentValue,i=i.parent!==o?{parent:o,pool:o}:i):i=Jp(),l={baseLanes:l.baseLanes|a,cachePool:i}),n.memoizedState=l,n.childLanes=Ir(e,u,a),t.memoizedState=Zr,Vi(e.child,n)):(On(t),a=e.child,e=a.sibling,a=Wa(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function id(e,t){return t=uc({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function uc(e,t){return e=Bt(22,e,null,t),e.lanes=0,e}function Yu(e,t,a){return rl(t,e.child,null,a),e=id(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Yb(e,t,a,n,l,i,u,o){if(a)return t.flags&256?(On(t),t.flags&=-257,Yu(e,t,o)):t.memoizedState!==null?(An(),t.child=e.child,t.flags|=128,null):(An(),i=l.fallback,u=t.mode,l=uc({mode:"visible",children:l.children},u),i=tl(i,u,o,null),i.flags|=2,l.return=t,i.return=t,l.sibling=i,t.child=l,rl(t,e.child,null,o),l=t.child,l.memoizedState=Jr(o),l.childLanes=Ir(e,n,o),t.memoizedState=Zr,Vi(null,l));if(On(t),bd(i)){if(n=i.nextSibling&&i.nextSibling.dataset,n)var c=n.dgst;return n=c,n!==""&&(l=Error(_(419)),l.stack="",l.digest=n,eu({value:l,source:null,stack:null})),Yu(e,t,o)}if(Fe||ul(e,t,o,!1),n=(o&e.childLanes)!==0,Fe||n){if(Hn.current!==null)return Yu(e,t,o);if(n=Ee,n!==null&&(l=mp(n,o),l!==0&&l!==u.retryLane))throw u.retryLane=l,hl(e,l),Lt(n,e,l),ld;return _s(i)||Yo(),Yu(e,t,o)}return _s(i)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,De=ra(i.nextSibling),ot=t,le=!0,Nn=null,ca=!1,e!==null&&Kp(t,e),t=id(t,l.children),t.flags|=134221824,t)}function p0(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),no(e.return,t,a)}function g0(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Oo(a)===null&&(t=e),e=e.sibling}return t}function Xu(e,t,a,n,l,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=n,u.tail=a,u.tailMode=l,u.treeForkCount=i)}function tr(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function Wr(e,t,a){var n=t.pendingProps,l=n.revealOrder,i=n.tail;n=n.children;var u=ht.current;if(t.flags&128)return au(t,u),null;var o=(u&2)!==0;if(o?(u=u&1|2,t.flags|=128):u&=1,au(t,u),l==="backwards"&&e!==null?(tr(e),et(e,t,n,a),tr(e)):et(e,t,n,a),n=le?Pi:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&p0(e,a,t);else if(e.tag===19)p0(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":a=g0(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null,tr(t)),Xu(t,!0,l,null,i,n);break;case"unstable_legacy-backwards":for(a=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Oo(e)===null){t.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}Xu(t,!0,a,null,i,n);break;case"together":Xu(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:a=g0(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null),Xu(t,!1,l,a,i,n)}return t.child}function m0(e,t,a){var n=t.pendingProps;return Sn(t,t.type,n.value),et(e,t,n.children,a),t.child}function an(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),qn|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(ul(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(_(153));if(t.child!==null){for(e=t.child,a=Wa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Wa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function ud(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&No(e)))}function Xb(e,t,a){switch(t.tag){case 3:yo(t,t.stateNode.containerInfo),Sn(t,We,e.memoizedState.cache),il();break;case 27:case 5:Tr(t);break;case 4:yo(t,t.stateNode.containerInfo);break;case 10:Sn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,qr(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return On(t),t.flags|=128,null;n=ul(e,t,a,!1);var l=t.child.childLanes;return n||(a&l)!==0?qg(e,t,a):(On(t),e=an(e,t,a),e!==null?e.sibling:null)}On(t);break;case 19:if(t.flags&128)return Wr(e,t,a);if(l=(e.flags&128)!==0,n=(a&t.childLanes)!==0,n||(ul(e,t,a,!1),n=(a&t.childLanes)!==0),l){if(n)return Wr(e,t,a);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),au(t,ht.current),n)break;return null;case 22:return t.lanes=0,Gg(e,t,a,t.pendingProps);case 24:Sn(t,We,e.memoizedState.cache)}return an(e,t,a)}function jg(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Fe=!0;else{if(!ud(e,a)&&(t.flags&128)===0)return Fe=!1,Xb(e,t,a);Fe=(e.flags&131072)!==0}else Fe=!1,le&&(t.flags&1048576)!==0&&Qp(t,Pi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Wn(t.elementType),t.type=e,typeof e=="function")Hs(e)?(n=dl(e,n),t.tag=1,t=d0(null,t,e,n,a)):(t.tag=0,t=Kr(null,t,e,n,a));else{if(e!=null){var l=e.$$typeof;if(l===Cs){t.tag=11,t=u0(null,t,e,n,a);break e}else if(l===Es){t.tag=14,t=o0(null,t,e,n,a);break e}else if(l===La){t.tag=10,t.type=e,t=m0(null,t,a);break e}}throw t=xr(e)||e,Error(_(306,t,""))}}return t;case 0:return Kr(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,l=dl(n,t.pendingProps),d0(e,t,n,l,a);case 3:e:{if(yo(t,t.stateNode.containerInfo),e===null)throw Error(_(387));n=t.pendingProps;var i=t.memoizedState;l=i.element,Ur(e,t),Yi(t,n,null,a);var u=t.memoizedState;if(n=u.cache,Sn(t,We,n),n!==i.cache&&Br(t,[We],a,!0),ji(),n=u.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=f0(e,t,n,a);break e}else if(n!==l){l=oa(Error(_(424)),t),eu(l),t=f0(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(De=ra(e.firstChild),ot=t,le=!0,Nn=null,ca=!0,a=Fp(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(il(),n===l){t=an(e,t,a);break e}et(e,t,n,a)}t=t.child}return t;case 26:return Nl(e,t),e===null?(a=Y0(t.type,null,t.pendingProps,null))?t.memoizedState=a:le||(t.stateNode=Om(t.type,t.pendingProps,En.current,t)):t.memoizedState=Y0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Tr(t),e===null&&le&&(n=t.stateNode=qm(t.type,t.pendingProps,En.current),ot=t,ca=!0,l=De,Yn(t.type)?(xs=l,De=ra(n.firstChild)):De=l),et(e,t,t.pendingProps.children,a),Nl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&le&&((l=n=De)&&(n=By(n,t.type,t.pendingProps,ca),n!==null?(t.stateNode=n,ot=t,De=ra(n.firstChild),ca=!1,l=!0):l=!1),l||Un(t)),Tr(t),l=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,n=i.children,vs(l,i)?n=null:u!==null&&vs(l,u)&&(t.flags|=32),t.memoizedState!==null&&(l=Zs(e,t,Db,null,null,a),ci._currentValue=l),Nl(e,t),et(e,t,n,a),t.child;case 6:return e===null&&le&&((e=a=De)&&(a=Ly(a,t.pendingProps,ca),a!==null?(t.stateNode=a,ot=t,De=null,e=!0):e=!1),e||Un(t)),null;case 13:return qg(e,t,a);case 4:return yo(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=rl(t,null,n,a):et(e,t,n,a),t.child;case 11:return u0(e,t,t.type,t.pendingProps,a);case 7:return n=t.pendingProps,Nl(e,t),et(e,t,n,a),t.child;case 8:return et(e,t,t.pendingProps.children,a),t.child;case 12:return et(e,t,t.pendingProps.children,a),t.child;case 10:return m0(e,t,a);case 9:return l=t.type._context,n=t.pendingProps.children,ol(t),l=gt(l),n=n(l),t.flags|=1,et(e,t,n,a),t.child;case 14:return o0(e,t,t.type,t.pendingProps,a);case 15:return Hg(e,t,t.type,t.pendingProps,a);case 19:return Wr(e,t,a);case 31:return jb(e,t,a);case 22:return Gg(e,t,a,t.pendingProps);case 24:return ol(t),n=gt(We),e===null?(l=js(),l===null&&(l=Ee,i=qs(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=a),l=i),t.memoizedState={parent:n,cache:l},Xs(t),Sn(t,We,l)):((e.lanes&a)!==0&&(Ur(e,t),Yi(t,null,null,a),ji()),l=e.memoizedState,i=t.memoizedState,l.parent!==n?(l={parent:n,cache:n},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Sn(t,We,n)):(n=i.cache,Sn(t,We,n),n!==l.cache&&Br(t,[We],a,!0))),et(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=t.pendingProps,n.name!=null&&n.name!=="auto"?t.flags|=e===null?18882560:18874368:le&&ec(t),e!==null&&e.memoizedProps.name!==n.name?t.flags|=4194816:Nl(e,t),et(e,t,n.children,a),t.child;case 29:throw t.pendingProps}throw Error(_(156,t.tag))}function Za(e){e.flags|=4}function ar(e,t,a,n,l){var i;if((i=(e.mode&32)!==0)&&(i=a===null?Q0(t,n):Q0(t,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),i){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(hm())e.flags|=8192;else throw nl=zo,Ys}else e.flags&=-16777217}function h0(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Vm(t))if(hm())e.flags|=8192;else throw nl=zo,Ys}function Vu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?fp():536870912,e.lanes|=t,ai|=t)}function Ni(e,t){if(!le)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function Ae(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&1206910976,n|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Vb(e,t,a){var n=t.pendingProps;switch(Gs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ae(t),null;case 1:return Ae(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Fa(We),$l(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Cl(t)?Za(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Fc())),Ae(t),null;case 26:var l=t.type,i=t.memoizedState;return e===null?(Za(t),i!==null?(Ae(t),h0(t,i)):(Ae(t),ar(t,l,null,n,a))):i?i!==e.memoizedState?(Za(t),Ae(t),h0(t,i)):(Ae(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&Za(t),Ae(t),ar(t,l,e,n,a)),null;case 27:if(_o(t),a=En.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Za(t);else{if(!n){if(t.stateNode===null)throw Error(_(166));return Ae(t),t.subtreeFlags&=-33554433,null}e=qa.current,Cl(t)?Xf(t,e):(e=qm(l,n,a),t.stateNode=e,Za(t))}return Ae(t),t.subtreeFlags&=-33554433,null;case 5:if(_o(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Za(t);else{if(!n){if(t.stateNode===null)throw Error(_(166));return Ae(t),t.subtreeFlags&=-33554433,null}if(i=qa.current,Cl(t))Xf(t,i);else{var u=uu(En.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?u.createElement("select",{is:n.is}):u.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?u.createElement(l,{is:n.is}):u.createElement(l)}}i[pt]=t,i[Ht]=n;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(vt(i,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Za(t)}}return Ae(t),t.subtreeFlags&=-33554433,ar(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Za(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(_(166));if(e=En.current,Cl(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,l=ot,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}e[pt]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||zm(e.nodeValue,a)),e||Un(t,!0)}else e=uu(e).createTextNode(n),e[pt]=t,t.stateNode=e}return Ae(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=Cl(t),a!==null){if(e===null){if(!n)throw Error(_(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(557));e[pt]=t}else il(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ae(t),e=!1}else a=Fc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Vt(t),t):(Vt(t),null);if((t.flags&128)!==0)throw Error(_(558))}return Ae(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Cl(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(_(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(_(317));l[pt]=t}else il(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ae(t),l=!1}else l=Fc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(Vt(t),t):(Vt(t),null)}return Vt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==l&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Vu(t,t.updateQueue),Ae(t),null);case 4:return $l(),e===null&&md(t.stateNode.containerInfo),t.flags|=67108864,Ae(t),null;case 10:return Fa(t.type),Ae(t),null;case 19:if(Qs(t),n=t.memoizedState,n===null)return Ae(t),null;if(l=(t.flags&128)!==0,i=n.rendering,i===null)if(l)Ni(n,!1);else{if(Xe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Oo(e),i!==null){for(t.flags|=128,Ni(n,!1),e=i.updateQueue,t.updateQueue=e,Vu(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Xp(a,e),a=a.sibling;return au(t,ht.current&1|2),le&&Ja(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Zt()>qo&&(t.flags|=128,l=!0,Ni(n,!1),t.lanes=4194304)}else{if(!l)if(e=Oo(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Vu(t,e),Ni(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!i.alternate&&!le)return Ae(t),null}else 2*Zt()-n.renderingStartTime>qo&&a!==536870912&&(t.flags|=128,l=!0,Ni(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}if(n.tail!==null){e=n.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Zt(),e.sibling=null,i=ht.current,i=l?i&1|2:i&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||le?au(t,i):(a=i,Re(bt,t),Re(ht,a),St===null&&(St=t)),le&&Ja(t,n.treeForkCount),e}return Ae(t),null;case 22:case 23:return Vt(t),Vs(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Ae(t),t.subtreeFlags&6&&(t.flags|=8192)):Ae(t),a=t.updateQueue,a!==null&&Vu(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&mt(al),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Fa(We),Ae(t),null;case 25:return null;case 30:return t.flags|=33554432,Ae(t),null}throw Error(_(156,t.tag))}function Qb(e,t){switch(Gs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Fa(We),$l(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return _o(t),null;case 31:if(t.memoizedState!==null){if(Vt(t),t.alternate===null)throw Error(_(340));il()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Vt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(_(340));il()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Qs(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return $l(),null;case 10:return Fa(t.type),null;case 22:case 23:return Vt(t),Vs(),e!==null&&mt(al),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Fa(We),null;case 25:return null;default:return null}}function Yg(e,t){switch(Gs(t),t.tag){case 3:Fa(We),$l();break;case 26:case 27:case 5:_o(t);break;case 4:$l();break;case 31:t.memoizedState!==null&&Vt(t);break;case 13:Vt(t);break;case 19:Qs(t);break;case 10:Fa(t.type);break;case 22:case 23:Vt(t),Vs(),e!==null&&mt(al);break;case 24:Fa(We)}}function yu(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&e)===e){n=void 0;var i=a.create,u=a.inst;n=i(),u.destroy=n}a=a.next}while(a!==l)}}catch(o){Se(t,t.return,o)}}function Gn(e,t,a){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var i=l.next;n=i;do{if((n.tag&e)===e){var u=n.inst,o=u.destroy;if(o!==void 0){u.destroy=void 0,l=t;var c=a,r=o;try{r()}catch(m){Se(l,c,m)}}}n=n.next}while(n!==i)}}catch(m){Se(t,t.return,m)}}function Xg(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Pp(t,a)}catch(n){Se(e,e.return,n)}}}function Vg(e,t,a){a.props=dl(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){Se(e,t,n)}}function Ma(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var l=e.stateNode,i=Pa(e.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=Mm(i)),n=l.ref;break;case 7:if(e.stateNode===null){var u=new $t(e);Ut(e.child,!1,Ry,u,void 0,void 0),e.stateNode=u}n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(o){Se(e,t,o)}}function ft(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){Se(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Se(e,t,l)}else a.current=null}function Bo(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)Hm(e.stateNode,t[a])}function v0(e){for(var t=e.return;t!==null&&(cd(t)&&Hm(e.stateNode,t.stateNode),!od(t));)t=t.return}function Qi(e){for(var t=e.return;t!==null&&(cd(t)&&My(e.stateNode,t.stateNode),!od(t));)t=t.return}function od(e){return e.tag===5||e.tag===3||e.tag===27}function cd(e){return e&&e.tag===7&&e.stateNode!==null}function Fr(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){Se(e,e.return,l)}}function nr(e,t,a){try{var n=e.stateNode;my(n,e.type,a,t),n[Ht]=t}catch(l){Se(e,e.return,l)}}function Qg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Yn(e.type)||e.tag===4}function lr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Qg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Yn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $r(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(l),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Ua)),Bo(e,n),pe=!0;else if(l!==4&&(l===27&&(Bo(e,n),n=null,Yn(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for($r(e,t,a,n),e=e.sibling;e!==null;)$r(e,t,a,n),e=e.sibling}function Lo(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?a.insertBefore(l,t):a.appendChild(l),Bo(e,n),pe=!0;else if(l!==4&&(l===27&&(Bo(e,n),n=null,Yn(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Lo(e,t,a,n),e=e.sibling;e!==null;)Lo(e,t,a,n),e=e.sibling}function Kg(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);vt(t,n,a),t[pt]=e,t[Ht]=a}catch(i){Se(e,e.return,i)}}var Uo=!1,Qt=null;function b0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Uo=!0)}var Ba=null;function y0(){var e=Ba;return Ba=null,e}var Mt=0;function gi(e,t,a,n,l){return Mt=0,Zg(e.child,t,a,n,l)}function Zg(e,t,a,n,l){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(n!==null){var o=bs(u);n.push(o),o.view&&(i=!0)}else i||bs(u).view&&(i=!0);Uo=!0,Am(u,Mt===0?t:t+"_"+Mt,a),Mt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||Zg(e.child,t,a,n,l)&&(i=!0));e=e.sibling}return i}function Ya(e,t){for(;e!==null;)e.tag===5?Dm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ya(e.child,t)),e=e.sibling}function co(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(co(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(_(544));var a=t.name;t=un(t.default,t.share),t!=="none"&&(gi(e,a,t,null,!1)||Ya(e.child,!1))}e=e.sibling}}function Pr(e,t){if(e.tag===30){var a=e.stateNode,n=e.memoizedProps,l=Pa(n,a),i=un(n.default,a.paired?n.share:n.enter);i!=="none"?gi(e,l,i,null,!1)?(co(e),a.paired||t||ni(e,n.onEnter)):Ya(e.child,!1):co(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Pr(e,t),e=e.sibling;else co(e)}function es(e){if(Qt!==null&&Qt.size!==0){var t=Qt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var l=t.get(n);if(l!==void 0){var i=un(a.default,a.share);if(i!=="none"&&(gi(e,n,i,null,!1)?(i=e.stateNode,l.paired=i,i.paired=l,ni(e,a.onShare)):Ya(e.child,!1)),t.delete(n),t.size===0)break}}}es(e)}e=e.sibling}}}function ts(e){if(e.tag===30){var t=e.memoizedProps,a=Pa(t,e.stateNode),n=Qt!==null?Qt.get(a):void 0,l=un(t.default,n!==void 0?t.share:t.exit);l!=="none"&&(gi(e,a,l,null,!1)?n!==void 0?(l=e.stateNode,n.paired=l,l.paired=n,Qt.delete(a),ni(e,t.onShare)):ni(e,t.onExit):Ya(e.child,!1)),Qt!==null&&es(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ts(e),e=e.sibling;else Qt!==null&&es(e)}function Jg(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Pa(t,e.stateNode);t=un(t.default,t.update),e.flags&=-5,t!=="none"&&gi(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Jg(e);e=e.sibling}}function as(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ya(e.child,!1))}as(e)}e=e.sibling}}function ro(e){if(e.tag===30)e.stateNode.paired=null,Ya(e.child,!1),as(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ro(e),e=e.sibling;else as(e)}function Ig(e){for(e=e.child;e!==null;)e.tag===30?Ya(e.child,!1):(e.subtreeFlags&33554432)!==0&&Ig(e),e=e.sibling}function rd(e,t,a,n,l,i,u){for(var o=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(i!==null&&Mt<i.length){var r=i[Mt],m=bs(c);(r.view||m.view)&&(o=!0);var v;if(v=(e.flags&4)===0)if(m.clip)v=!0;else{v=r.rect;var d=m.rect;v=v.y!==d.y||v.x!==d.x||v.height!==d.height||v.width!==d.width}v&&(e.flags|=4),m.abs?m=!r.abs:(r=r.rect,m=m.rect,m=r.height!==m.height||r.width!==m.width),m&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Am(c,Mt===0?a:a+"_"+Mt,l),o&&(e.flags&4)!==0||(Ba===null&&(Ba=[]),Ba.push(c,Mt===0?n:n+"_"+Mt,t.memoizedProps)),Mt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:rd(e,t.child,a,n,l,i,u)&&(o=!0));t=t.sibling}return o}function Wg(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=e.stateNode,l=Pa(a,n),i=un(a.default,a.update);if(t){n=n.clones;var u=n===null?null:n.map(xy)}else u=e.memoizedState,e.memoizedState=null;n=e;var o=e.child;Mt=0,l=rd(n,o,l,l,i,u,!1),(e.flags&4)!==0&&l&&(t||ni(e,a.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Wg(e,t);e=e.sibling}}var lt=!1,ve=!1,Aa=!1,ir=!1,_0=typeof WeakSet=="function"?WeakSet:Set,it=null,Da=!1,Bi=!1,Ho=!1,ns=!1;function Kb(e,t,a){if(e=e.containerInfo,ms=ri,e=Bp(e),Bs(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var l=n.getSelection&&n.getSelection();if(l&&l.rangeCount!==0){n=l.anchorNode;var i=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{n.nodeType,u.nodeType}catch{n=null;break e}var o=0,c=-1,r=-1,m=0,v=0,d=e,p=null;t:for(;;){for(var y;d!==n||i!==0&&d.nodeType!==3||(c=o+i),d!==u||l!==0&&d.nodeType!==3||(r=o+l),d.nodeType===3&&(o+=d.nodeValue.length),(y=d.firstChild)!==null;)p=d,d=y;for(;;){if(d===e)break t;if(p===n&&++m===i&&(c=o),p===u&&++v===l&&(r=o),(y=d.nextSibling)!==null)break;d=p,p=d.parentNode}d=y}n=c===-1||r===-1?null:{start:c,end:r}}else n=null}n=n||{start:0,end:0}}else n=null;for(hs={focusedElem:e,selectionRange:n},ri=!1,a=(a&335544064)===a,it=t,t=a?9270:1024;it!==null;){if(e=it,a&&(n=e.deletions,n!==null))for(i=0;i<n.length;i++)a&&ts(n[i]);if(e.alternate===null&&(e.flags&2)!==0)a&&b0(e),Qu(a);else{if(e.tag===22){if(n=e.alternate,e.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&ts(n),Qu(a);continue}else if(n!==null&&n.memoizedState!==null){a&&b0(e),Qu(a);continue}}n=e.child,(e.subtreeFlags&t)!==0&&n!==null?(n.return=e,it=n):(a&&Jg(e),Qu(a))}}Qt=null}function Qu(e){for(;it!==null;){var t=it,a=e,n=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&n!==null){a=void 0,l=n.memoizedProps,n=n.memoizedState;var i=t.stateNode;try{var u=dl(t.type,l);a=i.getSnapshotBeforeUpdate(u,n),i.__reactInternalSnapshotBeforeUpdate=a}catch(o){Se(t,t.return,o)}}break;case 3:if((l&1024)!==0){if(n=t.stateNode.containerInfo,a=n.nodeType,a===9)ys(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":ys(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=Pa(n.memoizedProps,n.stateNode),l=t.memoizedProps,l=un(l.default,l.update),l!=="none"&&gi(n,a,l,n.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(_(163))}if(n=t.sibling,n!==null){n.return=t.return,it=n;break}it=t.return}}function Fg(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ra(e,a),n&4&&yu(5,a);break;case 1:if(Ra(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){Se(a,a.return,u)}else{var l=dl(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){Se(a,a.return,u)}}n&64&&Xg(a),n&512&&Ma(a,a.return);break;case 3:if(Ra(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Pp(e,t)}catch(u){Se(a,a.return,u)}}break;case 27:t===null&&n&4&&Kg(a);case 26:case 5:Ra(e,a),t===null&&n&4&&Fr(a),n&512&&Ma(a,a.return);break;case 12:Ra(e,a);break;case 31:Ra(e,a),n&4&&tm(e,a);break;case 13:Ra(e,a),n&4&&am(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=ly.bind(null,a),Uy(e,a))));break;case 22:if(n=a.memoizedState!==null||lt,!n){var i=t!==null&&t.memoizedState!==null||ve;t=lt,l=ve,lt=n,(ve=i)&&!l?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),ya(e,a,n)):Ra(e,a),lt=t,ve=l}break;case 30:Ra(e,a),n&512&&Ma(a,a.return);break;case 7:n&512&&Ma(a,a.return);default:Ra(e,a)}}function ls(e,t){for(e=e.child;e!==null;)$g(e,t),e=e.sibling}function $g(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var l=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(c){Se(e,e.return,c)}is(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,pe=!0}catch(c){Se(e,e.return,c)}break;case 18:try{var o=e.stateNode;t?L0(o,!0):L0(e.stateNode,!1)}catch(c){Se(e,e.return,c)}break;case 22:case 23:e.memoizedState===null&&ls(e,t);break;default:ls(e,t)}}function is(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,n=t;switch(a.tag){case 4:$g(a,n);break e;case 22:a.memoizedState===null&&is(a,n);break e;default:is(a,n)}}e=e.sibling}}function Pg(e){var t=e.alternate;t!==null&&(e.alternate=null,Pg(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Jo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var He=null,Dt=!1;function ba(e,t,a){for(a=a.child;a!==null;)em(e,t,a),a=a.sibling}function em(e,t,a){if(Jt&&typeof Jt.onCommitFiberUnmount=="function")try{Jt.onCommitFiberUnmount(fu,a)}catch{}switch(a.tag){case 26:ve||ft(a,t),ba(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ve&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ve||ft(a,t),Qi(a);var n=He,l=Dt;Yn(a.type)&&(He=a.stateNode,Dt=!1),ba(e,t,a),jm(a.stateNode,a.type,a.memoizedProps),He=n,Dt=l;break;case 5:ve||ft(a,t),Qi(a);case 6:if(a.tag===6&&Qi(a),n=He,l=Dt,He=null,ba(e,t,a),He=n,Dt=l,He!==null)if(Dt)try{(He.nodeType===9?He.body:He.nodeName==="HTML"?He.ownerDocument.body:He).removeChild(a.stateNode),pe=!0}catch(i){Se(a,t,i)}else try{He.removeChild(a.stateNode),pe=!0}catch(i){Se(a,t,i)}break;case 18:He!==null&&(Dt?(e=He,B0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),si(e)):B0(He,a.stateNode));break;case 4:n=He,l=Dt,He=a.stateNode.containerInfo,Dt=!0,ba(e,t,a),He=n,Dt=l;break;case 0:case 11:case 14:case 15:Gn(2,a,t),ve||Gn(4,a,t),ba(e,t,a);break;case 1:ve||(ft(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Vg(a,t,n)),ba(e,t,a);break;case 21:ba(e,t,a);break;case 22:ve=(n=ve)||a.memoizedState!==null,ba(e,t,a),ve=n;break;case 30:ft(a,t),ba(e,t,a);break;case 7:ve||ft(a,t),ba(e,t,a);break;default:ba(e,t,a)}}function tm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{si(e)}catch(a){Se(t,t.return,a)}}}function am(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{si(e)}catch(a){Se(t,t.return,a)}}function Zb(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new _0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new _0),t;default:throw Error(_(435,e.tag))}}function Ku(e,t){var a=Zb(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var l=iy.bind(null,e,n);n.then(l,l)}})}function Et(e,t,a){var n=t.deletions;if(n!==null)for(var l=0;l<n.length;l++){var i=n[l],u=e,o=t,c=o;e:for(;c!==null;){switch(c.tag){case 27:if(Yn(c.type)){He=c.stateNode,Dt=!1;break e}break;case 5:He=c.stateNode,Dt=!1;break e;case 3:case 4:He=c.stateNode.containerInfo,Dt=!0;break e}c=c.return}if(He===null)throw Error(_(160));em(u,o,i),He=null,Dt=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)nm(t,e,a),t=t.sibling}var _a=null;function nm(e,t,a){var n=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(var i=0;i<n.length;i++){var u=n[i];u.ref.impl=u.nextImpl}Et(t,e,a),Nt(e),l&4&&(Gn(3,e,e.return),yu(3,e),Gn(5,e,e.return));break;case 1:Et(t,e,a),Nt(e),l&512&&(ve||n===null||ft(n,n.return)),l&64&&lt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(i=_a,Et(t,e,a),Nt(e),l&512&&(ve||n===null||ft(n,n.return)),l&4)if(l=n!==null?n.memoizedState:null,a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null)if(lt)e.stateNode=Om(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,l=i.ownerDocument||i;t:switch(t){case"title":n=l.getElementsByTagName("title")[0],(!n||n[mu]||n[pt]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=l.createElement(t),l.head.insertBefore(n,l.querySelector("head > title"))),vt(n,t,a),n[pt]=e,ut(n),t=n;break e;case"link":if(i=V0("link","href",l).get(t+(a.href||""))){for(u=0;u<i.length;u++)if(n=i[u],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(u,1);break t}}n=l.createElement(t),vt(n,t,a),l.head.appendChild(n);break;case"meta":if(i=V0("meta","content",l).get(t+(a.content||""))){for(u=0;u<i.length;u++)if(n=i[u],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(u,1);break t}}n=l.createElement(t),vt(n,t,a),l.head.appendChild(n);break;default:throw Error(_(468,t))}n[pt]=e,ut(n),t=n}e.stateNode=t}else lt||Ss(i,e.type,e.stateNode);else e.stateNode=X0(i,a,e.memoizedProps);else l!==a?(l===null?(t=n.stateNode,t===null||ve||t.parentNode.removeChild(t)):l.count--,a===null?lt||Ss(i,e.type,e.stateNode):X0(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&nr(e,e.memoizedProps,n.memoizedProps);break;case 27:Et(t,e,a),Nt(e),l&512&&(ve||n===null||ft(n,n.return)),n!==null&&l&4&&nr(e,e.memoizedProps,n.memoizedProps);break;case 5:if(i=Aa,Aa=!1,Et(t,e,a),Aa=i,Nt(e),l&512&&(ve||n===null||ft(n,n.return)),e.flags&32){t=e.stateNode;try{ei(t,""),pe=!0}catch(m){Se(e,e.return,m)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,nr(e,t,n!==null?n.memoizedProps:t)),l&1024&&(ir=!0);break;case 6:if(Et(t,e,a),Nt(e),l&4){if(e.stateNode===null)throw Error(_(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,pe=!0}catch(m){Se(e,e.return,m)}}break;case 3:if(pe=!1,go=null,i=_a,_a=ou(t.containerInfo),Et(t,e,a),_a=i,Nt(e),l&4&&n!==null&&n.memoizedState.isDehydrated)try{si(t.containerInfo)}catch(m){Se(e,e.return,m)}ir&&(ir=!1,lm(e)),pe=!1;break;case 4:l=Aa,Aa=lt,n=Ef(),i=_a,_a=ou(e.stateNode.containerInfo),Et(t,e,a),Nt(e),_a=i,pe&&Bi&&(Ho=!0),pe=n,Aa=l;break;case 12:Et(t,e,a),Nt(e);break;case 31:Et(t,e,a),Nt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ku(e,t)));break;case 13:Et(t,e,a),Nt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(oc=Zt()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ku(e,t)));break;case 22:i=e.memoizedState!==null,u=n!==null&&n.memoizedState!==null;var o=lt,c=ve,r=Aa;lt=o||i,Aa=r||i,ve=c||u,Et(t,e,a),ve=c,Aa=r,lt=o,Nt(e),l&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||n===null||u||lt||ve||(t=u||ve,a=lt,n=ve,lt=i||lt,ve=t,hn(e,2),lt=a,ve=n),!i&&Aa||ls(e,i)),l&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Ku(e,a))));break;case 19:Et(t,e,a),Nt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ku(e,t)));break;case 30:l&512&&(ve||n===null||ft(n,n.return)),l=Ef(),i=Bi,u=(a&335544064)===a,o=e.memoizedProps,Bi=u&&un(o.default,o.update)!=="none",Et(t,e,a),Nt(e),u&&n!==null&&pe&&(e.flags|=4),Bi=i,pe=l;break;case 21:break;case 7:l&512&&(ve||n===null||ft(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=e);default:Et(t,e,a),Nt(e)}}function Nt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Qg(n)){a=n;break}n=n.return}n=null;for(var l=e.return;l!==null;){if(cd(l)){var i=l.stateNode;n===null?n=[i]:n.push(i)}if(od(l))break;l=l.return}var u=n;if(a==null)throw Error(_(160));switch(a.tag){case 27:var o=a.stateNode,c=lr(e);Lo(e,c,o,u);break;case 5:var r=a.stateNode;a.flags&32&&(ei(r,""),a.flags&=-33);var m=lr(e);Lo(e,m,r,u);break;case 3:case 4:var v=a.stateNode.containerInfo,d=lr(e);$r(e,d,v,u);break;default:throw Error(_(161))}}catch(p){Se(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function lm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;lm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ri=!0,t.reset(),ri=!1),e=e.sibling}}function El(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)im(t,e),t=t.sibling;else Wg(t,!1)}function im(e,t){var a=e.alternate;if(a===null)Pr(e,!1);else switch(e.tag){case 3:if(ns=Da=!1,y0(),El(t,e),!Da&&!Ho){if(e=Ba,e!==null)for(var n=0;n<e.length;n+=3){a=e[n];var l=e[n+1];Dm(a,e[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ns=!0}Ba=null;break;case 5:El(t,e);break;case 4:n=Da,Da=!1,El(t,e),Da&&(Ho=!0),Da=n;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Pr(e,!1):El(t,e));break;case 30:n=Da,l=y0(),Da=!1,El(t,e),Da&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;t=Pa(i,u),u=Pa(a.memoizedProps,u);var o=un(i.default,i.update);o==="none"?t=!1:(i=a.memoizedState,a.memoizedState=null,a=e.child,Mt=0,t=rd(e,a,t,u,o,i,!0),Mt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ni(e,e.memoizedProps.onUpdate),Ba=l):l!==null&&(l.push.apply(l,Ba),Ba=l),Da=(e.flags&32)!==0?!0:n;break;default:El(t,e)}}function Ra(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Fg(e,t.alternate,t),t=t.sibling}function hn(e,t){for(e=e.child;e!==null;){var a=e,n=t;switch(a.tag){case 0:case 11:case 14:case 15:Gn(4,a,a.return),hn(a,n);break;case 1:ft(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&Vg(a,a.return,l),hn(a,n);break;case 27:(n&2)!==0&&jm(a.stateNode,a.type,a.memoizedProps);case 5:ft(a,a.return),a.tag!==5&&a.tag!==27||Qi(a),hn(a,n);break;case 6:Qi(a);break;case 26:ft(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||ve||l.parentNode.removeChild(l),hn(a,n);break;case 22:a.memoizedState===null&&hn(a,n);break;case 30:ft(a,a.return),hn(a,n);break;case 7:ft(a,a.return);default:hn(a,n)}e=e.sibling}}function ya(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var n=t.alternate,l=e,i=t,u=i.flags,o=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:ya(l,i,a),yu(4,i);break;case 1:if(ya(l,i,a),n=i,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(m){Se(n,n.return,m)}if(n=i,l=n.updateQueue,l!==null){var c=n.stateNode;try{var r=l.shared.hiddenCallbacks;if(r!==null)for(l.shared.hiddenCallbacks=null,l=0;l<r.length;l++)$p(r[l],c)}catch(m){Se(n,n.return,m)}}o&&u&64&&Xg(i),Ma(i,i.return);break;case 27:(a&2)!==0&&Kg(i);case 5:i.tag!==5&&i.tag!==27||v0(i),ya(l,i,a),o&&n===null&&u&4&&Fr(i),Ma(i,i.return);break;case 6:v0(i);break;case 26:c=i.stateNode,i.memoizedState!==null||c===null||lt||Ss(ou(c.ownerDocument),i.type,c),ya(l,i,a),o&&n===null&&u&4&&Fr(i),Ma(i,i.return);break;case 12:ya(l,i,a);break;case 31:ya(l,i,a),o&&u&4&&tm(l,i);break;case 13:ya(l,i,a),o&&u&4&&am(l,i);break;case 22:i.memoizedState===null&&ya(l,i,a),Ma(i,i.return);break;case 30:ya(l,i,a),Ma(i,i.return);break;case 7:Ma(i,i.return);default:ya(l,i,a)}t=t.sibling}}function sd(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&vu(a))}function dd(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&vu(e))}function aa(e,t,a,n){var l=(a&335544064)===a;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)um(e,t,a,n),t=t.sibling;else l&&Ig(t)}function um(e,t,a,n){var l=(a&335544064)===a;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ro(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:aa(e,t,a,n),i&2048&&yu(9,t);break;case 1:aa(e,t,a,n);break;case 3:aa(e,t,a,n),l&&ns&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&vu(i)));break;case 12:if(i&2048){aa(e,t,a,n),i=t.stateNode;try{var u=t.memoizedProps,o=u.id,c=u.onPostCommit;typeof c=="function"&&c(o,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(r){Se(t,t.return,r)}}else aa(e,t,a,n);break;case 31:aa(e,t,a,n);break;case 13:aa(e,t,a,n);break;case 23:break;case 22:u=t.stateNode,o=t.alternate,t.memoizedState!==null?(l&&o!==null&&o.memoizedState===null&&ro(o),u._visibility&2?aa(e,t,a,n):Ki(e,t)):(l&&o!==null&&o.memoizedState!==null&&ro(t),u._visibility&2?aa(e,t,a,n):(u._visibility|=2,zl(e,t,a,n,(t.subtreeFlags&10256)!==0||!1))),i&2048&&sd(o,t);break;case 24:aa(e,t,a,n),i&2048&&dd(t.alternate,t);break;case 30:l&&(i=t.alternate,i!==null&&(Ya(i.child,!0),Ya(t.child,!0))),aa(e,t,a,n);break;default:aa(e,t,a,n)}}function zl(e,t,a,n,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,o=a,c=n,r=u.flags;switch(u.tag){case 0:case 11:case 15:zl(i,u,o,c,l),yu(8,u);break;case 23:break;case 22:var m=u.stateNode;u.memoizedState!==null?m._visibility&2?zl(i,u,o,c,l):Ki(i,u):(m._visibility|=2,zl(i,u,o,c,l)),l&&r&2048&&sd(u.alternate,u);break;case 24:zl(i,u,o,c,l),l&&r&2048&&dd(u.alternate,u);break;default:zl(i,u,o,c,l)}t=t.sibling}}function Ki(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,l=n.flags;switch(n.tag){case 22:Ki(a,n),l&2048&&sd(n.alternate,n);break;case 24:Ki(a,n),l&2048&&dd(n.alternate,n);break;default:Ki(a,n)}t=t.sibling}}var Fn=8192;function Jn(e,t,a){if(e.subtreeFlags&Fn)for(e=e.child;e!==null;)om(e,t,a),e=e.sibling}function om(e,t,a){switch(e.tag){case 26:Jn(e,t,a),e.flags&Fn&&(e.memoizedState!==null?Fy(a,_a,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&K0(a,e)));break;case 5:Jn(e,t,a),e.flags&Fn&&(e=e.stateNode,(t&335544128)===t&&K0(a,e));break;case 3:case 4:var n=_a;_a=ou(e.stateNode.containerInfo),Jn(e,t,a),_a=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Fn,Fn=16777216,Jn(e,t,a),Fn=n):Jn(e,t,a));break;case 30:if((e.flags&Fn)!==0&&(n=e.memoizedProps.name,n!=null&&n!=="auto")){var l=e.stateNode;l.paired=null,Qt===null&&(Qt=new Map),Qt.set(n,l)}Jn(e,t,a);break;default:Jn(e,t,a)}}function cm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function zi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];it=n,sm(n,e)}cm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)rm(e),e=e.sibling}function rm(e){switch(e.tag){case 0:case 11:case 15:zi(e),e.flags&2048&&Gn(9,e,e.return);break;case 3:zi(e);break;case 12:zi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,so(e)):zi(e);break;default:zi(e)}}function so(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];it=n,sm(n,e)}cm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Gn(8,t,t.return),so(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,so(t));break;default:so(t)}e=e.sibling}}function sm(e,t){for(;it!==null;){var a=it;switch(a.tag){case 0:case 11:case 15:Gn(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:vu(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,it=n;else e:for(a=e;it!==null;){n=it;var l=n.sibling,i=n.return;if(Pg(n),n===a){it=null;break e}if(l!==null){l.return=i,it=l;break e}it=i}}}var Jb={getCacheForType:function(e){var t=gt(We),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return gt(We).controller.signal}},Ib=typeof WeakMap=="function"?WeakMap:Map,me=0,Ee=null,ce=null,re=0,_e=0,Yt=null,Tn=!1,mi=!1,fd=!1,nn=0,Xe=0,qn=0,ll=0,Go=0,Kt=0,ai=0,Zi=null,Rt=null,us=!1,oc=0,dm=0,qo=1/0,jo=null,Dn=null,je=0,Sa=null,fl=null,ja=0,os=0,cs=null,fm=null,Il=null,Wl=null,Fl=null,Ji=0,fo=null;function Wt(){return(me&2)!==0&&re!==0?re&-re:Q.T!==null?gd():hp()}function pm(){if(Kt===0)if((re&536870912)===0||le){var e=Ru;Ru<<=1,(Ru&3932160)===0&&(Ru=262144),Kt=e}else Kt=536870912;return e=bt.current,e!==null&&(e.flags|=32),Kt}function ni(e,t){if(t!=null){var a=e.stateNode,n=a.ref;n===null&&(n=a.ref=Mm(Pa(e.memoizedProps,a))),Wl===null&&(Wl=[]),Wl.push(t.bind(null,n))}}function Lt(e,t,a){(e===Ee&&(_e===2||_e===9)||e.cancelPendingCommit!==null)&&(li(e,0),wn(e,re,Kt,!1)),gu(e,a),((me&2)===0||e!==Ee)&&(e===Ee&&((me&2)===0&&(ll|=a),Xe===4&&wn(e,re,Kt,!1)),Va(e))}function gm(e,t,a){if((me&6)!==0)throw Error(_(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||pu(e,t),l=n?$b(e,t):ur(e,t,!0),i=n;do{if(l===0){mi&&!n&&wn(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!Wb(a)){l=ur(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var o=e;l=Zi;var c=o.current.memoizedState.isDehydrated;if(c&&(li(o,u).flags|=256),u=ur(o,u,!1),u!==2&&u!==6){if(fd&&!c){o.errorRecoveryDisabledLanes|=i,ll|=i,l=4;break e}i=Rt,Rt=l,i!==null&&(Rt===null?Rt=i:Rt.push.apply(Rt,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){li(e,0),wn(e,t,0,!0);break}e:{switch(n=e,i=l,i){case 0:case 1:throw Error(_(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:wn(n,t,Kt,!Tn);break e;case 2:Rt=null;break;case 3:case 5:break;default:throw Error(_(329))}if((t&62914560)===t&&(l=oc+300-Zt(),10<l)){if(wn(n,t,Kt,!Tn),Zo(n,0,!0)!==0)break e;ja=t,n.timeoutHandle=hd(x0.bind(null,n,a,Rt,jo,us,t,Kt,ll,ai,Tn,i,"Throttled",-0,0),l);break e}x0(n,a,Rt,jo,us,t,Kt,ll,ai,Tn,i,null,-0,0)}}break}while(!0);Va(e)}function x0(e,t,a,n,l,i,u,o,c,r,m,v,d,p){e.timeoutHandle=-1;var y=t.subtreeFlags,w=(i&335544064)===i;if(v=null,(w||y&8192||(y&16785408)===16785408)&&(v={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ua},Qt=null,om(t,i,v),w&&(y=v,w=e.containerInfo,w=(w.nodeType===9?w:w.ownerDocument).__reactViewTransition,w!=null&&(y.count++,y.waitingForViewTransition=!0,y=cu.bind(y),w.finished.then(y,y))),y=(i&62914560)===i?oc-Zt():(i&4194048)===i?dm-Zt():0,y=$y(v,y),y!==null)){ja=i,e.cancelPendingCommit=y(T0.bind(null,e,t,i,a,n,l,u,o,c,r,m,v,null,d,p)),wn(e,i,u,!r);return}T0(e,t,i,a,n,l,u,o,c,r,m,v)}function Wb(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],i=l.getSnapshot;l=l.value;try{if(!Ft(i(),l))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function wn(e,t,a,n){t=dp(e,t),t&=~Go,t&=~ll,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var l=t;0<l;){var i=31-It(l),u=1<<i;n[i]=-1,l&=~u}a!==0&&pp(e,a,t)}function cc(){return(me&6)===0?(_u(0,!1),!1):!0}function pd(){if(ce!==null){if(_e===0)var e=ce.return;else e=ce,Ia=vl=null,Ws(e),Kl=null,tu=0,e=ce;for(;e!==null;)Yg(e.alternate,e),e=e.return;ce=null}}function li(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,by(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ja=0,pd(),Ee=e,ce=a=Wa(e.current,null),re=t,_e=0,Yt=null,Tn=!1,mi=pu(e,t),fd=!1,ai=Kt=Go=ll=qn=Xe=0,Rt=Zi=null,us=!1,nn=dp(e,t),$o(),a}function mm(e,t){F=null,Q.H=Ro,t===pi||t===tc?(t=Jf(),_e=3):t===Ys?(t=Jf(),_e=4):_e=t===ld?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Yt=t,ce===null&&(Xe=1,Mo(e,oa(t,e.current)))}function hm(){var e=bt.current;return e===null?!0:(re&4194048)===re?St===null:(re&62914560)===re||(re&536870912)!==0?e===St:!1}function vm(){var e=Q.H;return Q.H=Ro,e===null?Ro:e}function bm(){var e=Q.A;return Q.A=Jb,e}function Yo(){Xe=4,Tn||(re&4194048)!==re&&bt.current!==null||(mi=!0),(qn&134217727)===0&&(ll&134217727)===0||Ee===null||wn(Ee,re,Kt,!1)}function ur(e,t,a){var n=me;me|=2;var l=vm(),i=bm();(Ee!==e||re!==t)&&(jo=null,li(e,t)),t=!1;var u=Xe;e:do try{if(_e!==0&&ce!==null){var o=ce,c=Yt;switch(_e){case 8:pd(),u=6;break e;case 3:case 2:case 9:case 6:bt.current===null&&(t=!0);var r=_e;if(_e=0,Yt=null,jl(e,o,c,r),a&&mi){u=0;break e}break;default:r=_e,_e=0,Yt=null,jl(e,o,c,r)}}Fb(),u=Xe;break}catch(m){mm(e,m)}while(!0);return t&&e.shellSuspendCounter++,Ia=vl=null,me=n,Q.H=l,Q.A=i,ce===null&&(Ee=null,re=0,$o()),u}function Fb(){for(;ce!==null;)ym(ce)}function $b(e,t){var a=me;me|=2;var n=vm(),l=bm();Ee!==e||re!==t?(jo=null,qo=Zt()+500,li(e,t)):mi=pu(e,t);e:do try{if(_e!==0&&ce!==null){t=ce;var i=Yt;t:switch(_e){case 1:_e=0,Yt=null,jl(e,t,i,1);break;case 2:case 9:if(Zf(i)){_e=0,Yt=null,S0(t);break}t=function(){_e!==2&&_e!==9||Ee!==e||(_e=7),Va(e)},i.then(t,t);break e;case 3:_e=7;break e;case 4:_e=5;break e;case 7:Zf(i)?(_e=0,Yt=null,S0(t)):(_e=0,Yt=null,jl(e,t,i,7));break;case 5:var u=null;switch(ce.tag){case 26:u=ce.memoizedState;case 5:case 27:var o=ce;if(u?Vm(u):o.stateNode.complete){_e=0,Yt=null;var c=o.sibling;if(c!==null)ce=c;else{var r=o.return;r!==null?(ce=r,rc(r)):ce=null}break t}}_e=0,Yt=null,jl(e,t,i,5);break;case 6:_e=0,Yt=null,jl(e,t,i,6);break;case 8:pd(),Xe=6;break e;default:throw Error(_(462))}}Pb();break}catch(m){mm(e,m)}while(!0);return Ia=vl=null,Q.H=n,Q.A=l,me=a,ce!==null?0:(Ee=null,re=0,$o(),Xe)}function Pb(){for(;ce!==null&&!hv();)ym(ce)}function ym(e){var t=jg(e.alternate,e,nn);e.memoizedProps=e.pendingProps,t===null?rc(e):ce=t}function S0(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=s0(a,t,t.pendingProps,t.type,void 0,re);break;case 11:t=s0(a,t,t.pendingProps,t.type.render,t.ref,re);break;case 5:Ws(t);var n=t;n===ot&&(le?(Eo(n),n.tag===5&&n.stateNode!=null&&(De=n.stateNode)):(Eo(n),le=!0));default:Yg(a,t),t=ce=Xp(t,nn),t=jg(a,t,nn)}e.memoizedProps=e.pendingProps,t===null?rc(e):ce=t}function jl(e,t,a,n){Ia=vl=null,Ws(t),Kl=null,tu=0;var l=t.return;try{if(qb(e,l,t,a,re)){Xe=1,Mo(e,oa(a,e.current)),ce=null;return}}catch(i){if(l!==null)throw ce=l,i;Xe=1,Mo(e,oa(a,e.current)),ce=null;return}t.flags&32768?(le||n===1?e=!0:mi||(re&536870912)!==0?e=!1:(Tn=e=!0,(n===2||n===9||n===3||n===6)&&(n=bt.current,n!==null&&n.tag===13&&(n.flags|=16384))),_m(t,e)):rc(t)}function rc(e){var t=e;do{if((t.flags&32768)!==0){_m(t,Tn);return}e=t.return;var a=Vb(t.alternate,t,nn);if(a!==null){ce=a;return}if(t=t.sibling,t!==null){ce=t;return}ce=t=e}while(t!==null);Xe===0&&(Xe=5)}function _m(e,t){do{var a=Qb(e.alternate,e);if(a!==null){a.flags&=32767,ce=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){ce=e;return}ce=e=a}while(e!==null);Xe=6,ce=null}function T0(e,t,a,n,l,i,u,o,c,r,m,v){e.cancelPendingCommit=null;do sc();while(je!==0);if((me&6)!==0)throw Error(_(327));if(t!==null){if(t===e.current)throw Error(_(177));e===Ee&&(ce=Ee=null,re=0),fl=t,Sa=e,ja=a,cs=l,fm=n,ey(e,t,a,u,o,c,v)}}function ey(e,t,a,n,l,i,u){var o=t.lanes|t.childLanes;if(os=o,o|=Ls,Ev(e,a,o,n,l,i),Wl=null,(a&335544064)===a?(Fl=zb(e),n=10262):(Fl=null,n=10256),(t.subtreeFlags&n)!==0||(t.flags&n)!==0?(e.callbackNode=null,e.callbackPriority=0,uy(xo,function(){return fs(),null})):(e.callbackNode=null,e.callbackPriority=0),Uo=!1,n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=Q.T,Q.T=null,l=he.p,he.p=2,i=me,me|=4;try{Kb(e,t,a)}finally{me=i,he.p=l,Q.T=n}}je=1,Uo?Il=wy(u,e.containerInfo,Fl,rs,ss,ay,ds,fs,ty,null,null):(rs(),ss(),ds())}function ty(e){if(je!==0){var t=Sa.onRecoverableError;t(e,{componentStack:null})}}function ay(){je===3&&(je=0,im(fl,Sa),je=4)}function rs(){if(je===1){je=0;var e=Sa,t=fl,a=ja,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=Q.T,Q.T=null;var l=he.p;he.p=2;var i=me;me|=4;try{Bi=Ho=!1,nm(t,e,a),a=hs;var u=Bp(e.containerInfo),o=a.focusedElem,c=a.selectionRange;if(u!==o&&o&&o.ownerDocument&&Mp(o.ownerDocument.documentElement,o)){if(c!==null&&Bs(o)){var r=c.start,m=c.end;if(m===void 0&&(m=r),"selectionStart"in o)o.selectionStart=r,o.selectionEnd=Math.min(m,o.value.length);else{var v=o.ownerDocument||document,d=v&&v.defaultView||window;if(d.getSelection){var p=d.getSelection(),y=o.textContent.length,w=Math.min(c.start,y),b=c.end===void 0?w:Math.min(c.end,y);!p.extend&&w>b&&(u=b,b=w,w=u);var f=Gf(o,w),s=Gf(o,b);if(f&&s&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==s.node||p.focusOffset!==s.offset)){var g=v.createRange();g.setStart(f.node,f.offset),p.removeAllRanges(),w>b?(p.addRange(g),p.extend(s.node,s.offset)):(g.setEnd(s.node,s.offset),p.addRange(g))}}}}for(v=[],p=o;p=p.parentNode;)p.nodeType===1&&v.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<v.length;o++){var h=v[o];h.element.scrollLeft=h.left,h.element.scrollTop=h.top}}ri=!!ms,hs=ms=null}finally{me=i,he.p=l,Q.T=n}}e.current=t,je=2}}function ss(){if(je===2){je=0;var e=Sa,t=fl,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=Q.T,Q.T=null;var n=he.p;he.p=2;var l=me;me|=4;try{Fg(e,t.alternate,t)}finally{me=l,he.p=n,Q.T=a}}je=3}}function ds(){if(je===4||je===3){je=0;var e=Il;Il=null,vv();var t=Sa,a=fl,n=ja,l=fm,i=(n&335544064)===n?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?je=5:(je=0,fl=Sa=null,xm(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(Dn=null),ks(n),a=a.stateNode,Jt&&typeof Jt.onCommitFiberRoot=="function")try{Jt.onCommitFiberRoot(fu,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Q.T,i=he.p,he.p=2,Q.T=null;try{for(var u=t.onRecoverableError,o=0;o<l.length;o++){var c=l[o];u(c.value,{componentStack:c.stack})}}finally{Q.T=a,he.p=i}}if(l=Wl,u=Fl,Fl=null,l!==null&&(Wl=null,u===null&&(u=[]),e!==null))for(c=0;c<l.length;c++)a=(0,l[c])(u),a!==void 0&&e.finished.finally(a);(ja&3)!==0&&sc(),Va(t),i=t.pendingLanes,(n&261930)!==0&&(i&42)!==0?t===fo?Ji++:(Ji=0,fo=t):(Ji=0,fo=null),_u(0,!1)}}function xm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,vu(t)))}function sc(){return Il!==null&&(Il.skipTransition(),Il=null),rs(),ss(),ds(),fs()}function fs(){if(je!==5)return!1;var e=Sa,t=os;os=0;var a=ks(ja),n=Q.T,l=he.p;try{he.p=32>a?32:a,Q.T=null,a=cs,cs=null;var i=Sa,u=ja;if(je=0,fl=Sa=null,ja=0,(me&6)!==0)throw Error(_(331));var o=me;if(me|=4,rm(i.current),um(i,i.current,u,a),me=o,_u(0,!1),Jt&&typeof Jt.onPostCommitFiberRoot=="function")try{Jt.onPostCommitFiberRoot(fu,i)}catch{}return!0}finally{he.p=l,Q.T=n,xm(e,t)}}function w0(e,t,a){t=oa(a,t),t=Qr(e.stateNode,t,2),e=kn(e,t,2),e!==null&&(gu(e,2),Va(e))}function Se(e,t,a){if(e.tag===3)w0(e,e,a);else for(;t!==null;){if(t.tag===3){w0(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Dn===null||!Dn.has(n))){e=oa(a,e),a=Lg(2),n=kn(t,a,2),n!==null&&(Ug(a,n,t,e),gu(n,2),Va(n));break}}t=t.return}}function or(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Ib;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(a)||(fd=!0,l.add(a),e=ny.bind(null,e,t,a),t.then(e,e))}function ny(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ee===e&&(re&a)===a&&((Xe===4||Xe===3&&(re&62914560)===re&&300>Zt()-oc)&&(me&2)===0?li(e,0):Go|=a,ai===re&&(ai=0)),Va(e)}function Sm(e,t){t===0&&(t=fp()),e=hl(e,t),e!==null&&(gu(e,t),Va(e))}function ly(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Sm(e,a)}function iy(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(_(314))}n!==null&&n.delete(t),Sm(e,a)}function uy(e,t){return Ns(e,t)}var ii=null,kl=null,ps=!1,Xo=!1,cr=!1,Cn=0;function Va(e){e!==kl&&e.next===null&&(kl===null?ii=kl=e:kl=kl.next=e),Xo=!0,ps||(ps=!0,cy())}function _u(e,t){if(!cr&&Xo){cr=!0;do for(var a=!1,n=ii;n!==null;){if(!t)if(e!==0){var l=n.pendingLanes;if(l===0)var i=0;else{var u=n.suspendedLanes,o=n.pingedLanes;i=(1<<31-It(42|e)+1)-1,i&=l&~(u&~o),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,C0(n,i))}else i=re,i=Zo(n,n===Ee?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||pu(n,i)||(a=!0,C0(n,i));n=n.next}while(a);cr=!1}}function oy(){Tm()}function Tm(){Xo=ps=!1;var e=0;Cn!==0&&vy()&&(e=Cn);for(var t=Zt(),a=null,n=ii;n!==null;){var l=n.next,i=wm(n,t);i===0?(n.next=null,a===null?ii=l:a.next=l,l===null&&(kl=a)):(a=n,(e!==0||(i&3)!==0)&&(Xo=!0)),n=l}je!==0&&je!==5||_u(e,!1),Cn!==0&&(Cn=0)}function wm(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-It(i),o=1<<u,c=l[u];c===-1?((o&a)===0||(o&n)!==0)&&(l[u]=Cv(o,t)):c<=t&&(e.expiredLanes|=o),i&=~o}if(t=Ee,a=re,a=Zo(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(_e===2||_e===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&qc(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||pu(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&qc(n),ks(a)){case 2:case 8:a=rp;break;case 32:a=xo;break;case 268435456:a=sp;break;default:a=xo}return n=Cm.bind(null,e),a=Ns(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&qc(n),e.callbackPriority=2,e.callbackNode=null,2}function Cm(e,t){if(je!==0&&je!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(sc()&&e.callbackNode!==a)return null;var n=re;return n=Zo(e,e===Ee?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(gm(e,n,t),wm(e,Zt()),e.callbackNode!=null&&e.callbackNode===a?Cm.bind(null,e):null)}function C0(e,t){if(sc())return null;gm(e,t,!0)}function cy(){yy(function(){(me&6)!==0?Ns(cp,oy):Tm()})}function gd(){if(Cn===0){var e=cl;e===0&&(e=Du,Du<<=1,(Du&261888)===0&&(Du=256)),Cn=e}return Cn}function E0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Pu(e)}function ry(e,t,a,n,l){if(t==="submit"&&a&&a.stateNode===l){var i=E0((l[Ht]||null).action),u=n.submitter;u&&(t=(t=u[Ht]||null)?E0(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var o=new Io("action","action",null,n,l);e.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Cn!==0){var c=new FormData(l,u);Xr(a,{pending:!0,data:c,method:l.method,action:i},null,c)}}else typeof i=="function"&&(o.preventDefault(),c=new FormData(l,u),Xr(a,{pending:!0,data:c,method:l.method,action:i},i,c))},currentTarget:l}]})}}for(Zu=0;Zu<Dr.length;Zu++)Ju=Dr[Zu],N0=Ju.toLowerCase(),z0=Ju[0].toUpperCase()+Ju.slice(1),Ta(N0,"on"+z0);var Ju,N0,z0,Zu;Ta(Up,"onAnimationEnd");Ta(Hp,"onAnimationIteration");Ta(Gp,"onAnimationStart");Ta("dblclick","onDoubleClick");Ta("focusin","onFocus");Ta("focusout","onBlur");Ta(_b,"onTransitionRun");Ta(xb,"onTransitionStart");Ta(Sb,"onTransitionCancel");Ta(qp,"onTransitionEnd");Pl("onMouseEnter",["mouseout","mouseover"]);Pl("onMouseLeave",["mouseout","mouseover"]);Pl("onPointerEnter",["pointerout","pointerover"]);Pl("onPointerLeave",["pointerout","pointerover"]);gl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));gl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));gl("onBeforeInput",["compositionend","keypress","textInput","paste"]);gl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));gl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));gl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(lu));function Em(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],l=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var u=n.length-1;0<=u;u--){var o=n[u],c=o.instance,r=o.currentTarget;if(o=o.listener,c!==i&&l.isPropagationStopped())break e;i=o,l.currentTarget=r;try{i(l)}catch(m){To(m)}l.currentTarget=null,i=c}else for(u=0;u<n.length;u++){if(o=n[u],c=o.instance,r=o.currentTarget,o=o.listener,c!==i&&l.isPropagationStopped())break e;i=o,l.currentTarget=r;try{i(l)}catch(m){To(m)}l.currentTarget=null,i=c}}}}function oe(e,t){var a=t[Sf];a===void 0&&(a=t[Sf]=new Set);var n=e+"__bubble";a.has(n)||(Nm(t,e,2,!1),a.add(n))}function rr(e,t,a){var n=0;t&&(n|=4),Nm(a,e,n,t)}var Iu="_reactListening"+Math.random().toString(36).slice(2);function md(e){if(!e[Iu]){e[Iu]=!0,bp.forEach(function(a){a!=="selectionchange"&&(sy.has(a)||rr(a,!1,e),rr(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Iu]||(t[Iu]=!0,rr("selectionchange",!1,t))}}function Nm(e,t,a,n){switch(Fm(t)){case 2:var l=a1;break;case 8:l=n1;break;default:l=Sd}a=l.bind(null,t,a,e),l=void 0,!zr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,a,{capture:!0,passive:l}):e.addEventListener(t,a,!0):l!==void 0?e.addEventListener(t,a,{passive:l}):e.addEventListener(t,a,!1)}function sr(e,t,a,n,l){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var o=n.stateNode.containerInfo;if(o===l)break;if(u===4)for(u=n.return;u!==null;){var c=u.tag;if((c===3||c===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;o!==null;){if(u=$n(o),u===null)return;if(c=u.tag,c===5||c===6||c===26||c===27){n=i=u;continue e}o=o.parentNode}}n=n.return}Ep(function(){var r=i,m=As(a),v=[];e:{var d=jp.get(e);if(d!==void 0){var p=Io,y=e;switch(e){case"keypress":if(to(a)===0)break e;case"keydown":case"keyup":p=Wv;break;case"focusin":y="focus",p=Kc;break;case"focusout":y="blur",p=Kc;break;case"beforeblur":case"afterblur":p=Kc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Of;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=Hv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=tb;break;case Up:case Hp:case Gp:p=jv;break;case qp:p=nb;break;case"scroll":case"scrollend":p=Lv;break;case"wheel":p=ib;break;case"copy":case"cut":case"paste":p=Xv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Df;break;case"submit":p=Pv;break;case"toggle":case"beforetoggle":p=ob}var w=(t&4)!==0,b=!w&&(e==="scroll"||e==="scrollend"),f=w?d!==null?d+"Capture":null:d;w=[];for(var s=r,g;s!==null;){var h=s;if(g=h.stateNode,h=h.tag,h!==5&&h!==26&&h!==27||g===null||f===null||(h=Wi(s,f),h!=null&&w.push(iu(s,h,g))),b)break;s=s.return}0<w.length&&(d=new p(d,y,null,a,m),v.push({event:d,listeners:w}))}}if((t&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",p&&a!==Nr&&(y=a.relatedTarget||a.fromElement)&&($n(y)||y[di]))break e;(d||p)&&(y=m.window===m?m:(p=m.ownerDocument)?p.defaultView||p.parentWindow:window,d?(p=a.relatedTarget||a.toElement,d=r,p=p?$n(p):null,p!==null&&(b=du(p),w=p.tag,p!==b||w!==5&&w!==27&&w!==6)&&(p=null)):(d=null,p=r),d!==p&&(w=Of,h="onMouseLeave",f="onMouseEnter",s="mouse",(e==="pointerout"||e==="pointerover")&&(w=Df,h="onPointerLeave",f="onPointerEnter",s="pointer"),b=d==null?y:Ri(d),g=p==null?y:Ri(p),y=new w(h,s+"leave",d,a,m),y.target=b,y.relatedTarget=g,h=null,$n(m)===r&&(w=new w(f,s+"enter",p,a,m),w.target=g,w.relatedTarget=b,h=w),b=h,w=d&&p?mr(d,p,dy):null,d!==null&&k0(v,y,d,w,!1),p!==null&&b!==null&&k0(v,b,p,w,!0)))}e:{if(d=r?Ri(r):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var x=Lf;else if(Bf(d))if(Dp)x=vb;else{x=mb;var z=gb}else p=d.nodeName,!p||p.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?r&&Os(r.elementType)&&(x=Lf):x=hb;if(x&&(x=x(e,r))){Ap(v,x,a,m);break e}z&&z(e,d,r)}switch(z=r?Ri(r):window,e){case"focusin":(Bf(z)||z.contentEditable==="true")&&(Bl=z,Or=r,Hi=null);break;case"focusout":Hi=Or=Bl=null;break;case"mousedown":Ar=!0;break;case"contextmenu":case"mouseup":case"dragend":Ar=!1,qf(v,a,m);break;case"selectionchange":if(yb)break;case"keydown":case"keyup":qf(v,a,m)}var S;if(Ms)e:{switch(e){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Ml?kp(e,a)&&(E="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(E="onCompositionStart");E&&(zp&&a.locale!=="ko"&&(Ml||E!=="onCompositionStart"?E==="onCompositionEnd"&&Ml&&(S=Np()):(xn=m,Ds="value"in xn?xn.value:xn.textContent,Ml=!0)),z=Vo(r,E),0<z.length&&(E=new Af(E,e,null,a,m),v.push({event:E,listeners:z}),S?E.data=S:(S=Op(a),S!==null&&(E.data=S)))),(S=rb?sb(e,a):db(e,a))&&(E=Vo(r,"onBeforeInput"),0<E.length&&(z=new Af("onBeforeInput","beforeinput",null,a,m),v.push({event:z,listeners:E}),z.data=S)),ry(v,e,r,a,m)}Em(v,t)})}function iu(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Vo(e,t){for(var a=t+"Capture",n=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Wi(e,a),l!=null&&n.unshift(iu(e,l,i)),l=Wi(e,t),l!=null&&n.push(iu(e,l,i))),e.tag===3)return n;e=e.return}return[]}function dy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function k0(e,t,a,n,l){for(var i=t._reactName,u=[];a!==null&&a!==n;){var o=a,c=o.alternate,r=o.stateNode;if(o=o.tag,c!==null&&c===n)break;o!==5&&o!==26&&o!==27||r===null||(c=r,l?(r=Wi(a,i),r!=null&&u.unshift(iu(a,r,c))):l||(r=Wi(a,i),r!=null&&u.push(iu(a,r,c)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var fy=/\r\n?/g,py=/\u0000|\uFFFD/g;function O0(e){return(typeof e=="string"?e:""+e).replace(fy,`
`).replace(py,"")}function zm(e,t){return t=O0(t),O0(e)===t}function xe(e,t,a,n,l,i){switch(a){case"children":if(typeof n=="string")t==="body"||t==="textarea"&&n===""||ei(e,n);else if(typeof n=="number"||typeof n=="bigint")t!=="body"&&ei(e,""+n);else return;break;case"className":Bu(e,"class",n);break;case"tabIndex":Bu(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Bu(e,a,n);break;case"style":Cp(e,n,i);return;case"data":if(t!=="object"){Bu(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Pu(n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&xe(e,t,"name",l.name,l,null),xe(e,t,"formEncType",l.formEncType,l,null),xe(e,t,"formMethod",l.formMethod,l,null),xe(e,t,"formTarget",l.formTarget,l,null)):(xe(e,t,"encType",l.encType,l,null),xe(e,t,"method",l.method,l,null),xe(e,t,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Pu(n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Ua);return;case"onScroll":n!=null&&oe("scroll",e);return;case"onScrollEnd":n!=null&&oe("scrollend",e);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(_(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(_(60));i?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Pu(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":oe("beforetoggle",e),oe("toggle",e),$u(e,"popover",n);break;case"xlinkActuate":Ka(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ka(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ka(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ka(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ka(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ka(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ka(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ka(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ka(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":$u(e,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Mv.get(a)||a,$u(e,a,n);else return}pe=!0}function gs(e,t,a,n,l,i){switch(a){case"style":Cp(e,n,i);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(_(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(_(60));i?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof n=="string")ei(e,n);else if(typeof n=="number"||typeof n=="bigint")ei(e,""+n);else return;break;case"onScroll":n!=null&&oe("scroll",e);return;case"onScrollEnd":n!=null&&oe("scrollend",e);return;case"onClick":n!=null&&(e.onclick=Ua);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!yp.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),i=a.slice(2,l?a.length-7:void 0),t=e[Ht]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(i,t,l),typeof n=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(i,n,l);break e}pe=!0,a in e?e[a]=n:n===!0?e.setAttribute(a,""):$u(e,a,n)}return}pe=!0}function vt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":oe("error",e),oe("load",e);var n=!1,l=!1,i;for(i in a)if(a.hasOwnProperty(i)){var u=a[i];if(u!=null)switch(i){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(_(137,t));default:xe(e,t,i,u,a,null)}}l&&xe(e,t,"srcSet",a.srcSet,a,null),n&&xe(e,t,"src",a.src,a,null);return;case"input":oe("invalid",e);var o=i=u=l=null,c=null,r=null;for(n in a)if(a.hasOwnProperty(n)){var m=a[n];if(m!=null)switch(n){case"name":l=m;break;case"type":u=m;break;case"checked":c=m;break;case"defaultChecked":r=m;break;case"value":i=m;break;case"defaultValue":o=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(_(137,t));break;default:xe(e,t,n,m,a,null)}}Sp(e,i,o,c,r,u,l,!1);return;case"select":oe("invalid",e),n=u=i=null;for(l in a)if(a.hasOwnProperty(l)&&(o=a[l],o!=null))switch(l){case"value":i=o;break;case"defaultValue":u=o;break;case"multiple":n=o;default:xe(e,t,l,o,a,null)}t=i,a=u,e.multiple=!!n,t!=null?Xl(e,!!n,t,!1):a!=null&&Xl(e,!!n,a,!0);return;case"textarea":oe("invalid",e),i=l=n=null;for(u in a)if(a.hasOwnProperty(u)&&(o=a[u],o!=null))switch(u){case"value":n=o;break;case"defaultValue":l=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(_(91));break;default:xe(e,t,u,o,a,null)}wp(e,n,l,i);return;case"option":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:xe(e,t,c,n,a,null)}return;case"dialog":oe("beforetoggle",e),oe("toggle",e),oe("cancel",e),oe("close",e);break;case"iframe":case"object":oe("load",e);break;case"video":case"audio":for(n=0;n<lu.length;n++)oe(lu[n],e);break;case"image":oe("error",e),oe("load",e);break;case"details":oe("toggle",e);break;case"embed":case"source":case"link":oe("error",e),oe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(r in a)if(a.hasOwnProperty(r)&&(n=a[r],n!=null))switch(r){case"children":case"dangerouslySetInnerHTML":throw Error(_(137,t));default:xe(e,t,r,n,a,null)}return;default:if(Os(t)){for(m in a)a.hasOwnProperty(m)&&(n=a[m],n!==void 0&&gs(e,t,m,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&xe(e,t,o,n,a,null))}var gy={};function my(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,o=null,c=null,r=null,m=null;for(p in a){var v=a[p];if(a.hasOwnProperty(p)&&v!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":c=v;default:n.hasOwnProperty(p)||xe(e,t,p,null,n,v)}}for(var d in n){var p=n[d];if(v=a[d],n.hasOwnProperty(d)&&(p!=null||v!=null))switch(d){case"type":p!==v&&(pe=!0),i=p;break;case"name":p!==v&&(pe=!0),l=p;break;case"checked":p!==v&&(pe=!0),r=p;break;case"defaultChecked":p!==v&&(pe=!0),m=p;break;case"value":p!==v&&(pe=!0),u=p;break;case"defaultValue":p!==v&&(pe=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(_(137,t));break;default:p!==v&&xe(e,t,d,p,n,v)}}Er(e,u,o,c,r,m,i,l);return;case"select":p=u=o=d=null;for(i in a)if(c=a[i],a.hasOwnProperty(i)&&c!=null)switch(i){case"value":break;case"multiple":p=c;default:n.hasOwnProperty(i)||xe(e,t,i,null,n,c)}for(l in n)if(i=n[l],c=a[l],n.hasOwnProperty(l)&&(i!=null||c!=null))switch(l){case"value":i!==c&&(pe=!0),d=i;break;case"defaultValue":i!==c&&(pe=!0),o=i;break;case"multiple":i!==c&&(pe=!0),u=i;default:i!==c&&xe(e,t,l,i,n,c)}t=o,a=u,n=p,d!=null?Xl(e,!!a,d,!1):!!n!=!!a&&(t!=null?Xl(e,!!a,t,!0):Xl(e,!!a,a?[]:"",!1));return;case"textarea":p=d=null;for(o in a)if(l=a[o],a.hasOwnProperty(o)&&l!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:xe(e,t,o,null,n,l)}for(u in n)if(l=n[u],i=a[u],n.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":l!==i&&(pe=!0),d=l;break;case"defaultValue":l!==i&&(pe=!0),p=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(_(91));break;default:l!==i&&xe(e,t,u,l,n,i)}Tp(e,d,p);return;case"option":for(var y in a)if(d=a[y],a.hasOwnProperty(y)&&d!=null&&!n.hasOwnProperty(y))switch(y){case"selected":e.selected=!1;break;default:xe(e,t,y,null,n,d)}for(c in n)if(d=n[c],p=a[c],n.hasOwnProperty(c)&&d!==p&&(d!=null||p!=null))switch(c){case"selected":d!==p&&(pe=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:xe(e,t,c,d,n,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var w in a)d=a[w],a.hasOwnProperty(w)&&d!=null&&!n.hasOwnProperty(w)&&xe(e,t,w,null,n,d);for(r in n)if(d=n[r],p=a[r],n.hasOwnProperty(r)&&d!==p&&(d!=null||p!=null))switch(r){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(_(137,t));break;default:xe(e,t,r,d,n,p)}return;default:if(Os(t)){for(var b in a)d=a[b],a.hasOwnProperty(b)&&d!==void 0&&!n.hasOwnProperty(b)&&gs(e,t,b,void 0,n,d);for(m in n)d=n[m],p=a[m],!n.hasOwnProperty(m)||d===p||d===void 0&&p===void 0||gs(e,t,m,d,n,p);return}}for(var f in a)d=a[f],a.hasOwnProperty(f)&&d!=null&&!n.hasOwnProperty(f)&&xe(e,t,f,null,n,d);for(v in n)d=n[v],p=a[v],!n.hasOwnProperty(v)||d===p||d==null&&p==null||xe(e,t,v,d,n,p)}function A0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var l=a[n],i=l.transferSize,u=l.initiatorType,o=l.duration;if(i&&o&&A0(u)){for(u=0,o=l.responseEnd,n+=1;n<a.length;n++){var c=a[n],r=c.startTime;if(r>o)break;var m=c.transferSize,v=c.initiatorType;m&&A0(v)&&(c=c.responseEnd,u+=m*(c<o?1:(o-r)/(c-r)))}if(--n,t+=8*(i+u)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ms=null,hs=null;function uu(e){return e.nodeType===9?e:e.ownerDocument}function D0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function km(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Om(e,t,a,n){return a=uu(a).createElement(e),a[pt]=n,a[Ht]=t,vt(a,e,t),ut(a),a}function vs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var dr=null;function vy(){var e=window.event;return e&&e.type==="popstate"?e===dr?!1:(dr=e,!0):(dr=null,!1)}var hd=typeof setTimeout=="function"?setTimeout:void 0,by=typeof clearTimeout=="function"?clearTimeout:void 0,R0=typeof Promise=="function"?Promise:void 0,M0=typeof requestAnimationFrame=="function"?requestAnimationFrame:hd,yy=typeof queueMicrotask=="function"?queueMicrotask:typeof R0<"u"?function(e){return R0.resolve(null).then(e).catch(_y)}:hd;function _y(e){setTimeout(function(){throw e})}function Yn(e){return e==="head"}function B0(e,t){var a=t,n=0;do{var l=a.nextSibling;if(e.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(l),si(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")pr(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,pr(a);for(var i=a.firstChild;i;){var u=i.nextSibling,o=i.nodeName;i[mu]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=u}}else a==="body"&&pr(e.ownerDocument.body);a=l}while(a);si(t)}function L0(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function Am(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var n=1;else for(var l=n=0;l<t.length;l++){var i=t[l];0<i.width&&0<i.height&&n++}n===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Dm(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Rm(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function bs(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Rm(t,a,e)}function xy(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var a=getComputedStyle(e);return Rm(t,a,e)}function Sy(e){return e.documentElement.clientHeight}function Ty(e){this.addEventListener("load",e),this.addEventListener("error",e)}function wy(e,t,a,n,l,i,u,o,c){var r=t.nodeType===9?t:t.ownerDocument;try{var m=r.startViewTransition({update:function(){var d=r.defaultView,p=d.navigation&&d.navigation.transition,y=r.fonts.status;n();var w=[];if(y==="loaded"&&(Sy(r),r.fonts.status==="loading"&&w.push(r.fonts.ready)),y=w.length,e!==null)for(var b=e.suspenseyImages,f=0,s=0;s<b.length;s++){var g=b[s];if(!g.complete){var h=g.getBoundingClientRect();if(0<h.bottom&&0<h.right&&h.top<d.innerHeight&&h.left<d.innerWidth){if(f+=Qm(g),f>mo){w.length=y;break}g=new Promise(Ty.bind(g)),w.push(g)}}}if(0<w.length)return d=Promise.race([Promise.all(w),new Promise(function(x){return setTimeout(x,500)})]).then(l,l),(p?Promise.allSettled([p.finished,d]):d).then(i,i);if(l(),p)return p.finished.then(i,i);i()},types:a});r.__reactViewTransition=m;var v=[];return m.ready.then(function(){for(var d=r.documentElement.getAnimations({subtree:!0}),p=0;p<d.length;p++){var y=d[p],w=y.effect,b=w.pseudoElement;if(b!=null&&b.startsWith("::view-transition")){v.push(y),y=w.getKeyframes();for(var f=b=void 0,s=!0,g=0;g<y.length;g++){var h=y[g],x=h.width;if(b===void 0)b=x;else if(b!==x){s=!1;break}if(x=h.height,f===void 0)f=x;else if(f!==x){s=!1;break}delete h.width,delete h.height,h.transform==="none"&&delete h.transform}s&&b!==void 0&&f!==void 0&&(w.setKeyframes(y),s=getComputedStyle(w.target,w.pseudoElement),s.width!==b||s.height!==f)&&(s=y[0],s.width=b,s.height=f,s=y[y.length-1],s.width=b,s.height=f,w.setKeyframes(y))}}u()},function(d){r.__reactViewTransition===m&&(r.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&c(d)}finally{n(),l(),u()}}),m.finished.finally(function(){for(var d=0;d<v.length;d++)v[d].cancel();r.__reactViewTransition===m&&(r.__reactViewTransition=null),o()}),m}catch{return n(),l(),u(),null}}function Pn(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Pn.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ne({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Pn.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),n=[],l=0;l<a.length;l++){var i=a[l].effect;i!==null&&i.target===e&&i.pseudoElement===t&&n.push(a[l])}return n};Pn.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Mm(e){return{name:e,group:new Pn("group",e),imagePair:new Pn("image-pair",e),old:new Pn("old",e),new:new Pn("new",e)}}function $t(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}$t.prototype.addEventListener=function(e,t,a){var n=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Bm(i,e,t,a)===-1){var u=this,o=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(c){u.removeEventListener(e,t,a),typeof t=="function"?t.call(this,c):t.handleEvent(c)}),n!==null&&(l=u.removeEventListener.bind(u,e,t,a),n.addEventListener("abort",l,{once:!0}),l=n.removeEventListener.bind(n,"abort",l)),n=ui(a),i.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:o,cleanup:l}),Ut(this._fragmentFiber.child,!1,Cy,e,o,n)}this._eventListeners=i}};function Cy(e,t,a,n){return tt(e).addEventListener(t,a,n),!1}$t.prototype.removeEventListener=function(e,t,a){var n=this._eventListeners;if(n!==null&&(t=Bm(n,e,t,a),t!==-1)){var l=n[t];a=l.attachedListener;var i=l.cleanup;l=ui(l.optionsOrUseCapture),Ut(this._fragmentFiber.child,!1,Ey,e,a,l),n.splice(t,1),i!==null&&i()}};function Ey(e,t,a,n){return tt(e).removeEventListener(t,a,n),!1}function ui(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function U0(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Bm(e,t,a,n){if(e.length===0)return-1;n=U0(n);for(var l=0;l<e.length;l++){var i=e[l];if(i.type===t&&i.listener===a&&U0(i.optionsOrUseCapture)===n)return l}return-1}$t.prototype.dispatchEvent=function(e){var t=pl(this._fragmentFiber);if(t===null)return!0;t=tt(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var n=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var i=a[l];n.addEventListener(i.type,i.attachedListener,ui(i.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),a)for(l=0;l<a.length;l++)i=a[l],n.removeEventListener(i.type,i.attachedListener,ui(i.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)};$t.prototype.focus=function(e){Ut(this._fragmentFiber.child,!0,Lm,e,void 0,void 0)};function Lm(e,t){return e.tag===6?!1:(e=tt(e),Hy(e,t))}$t.prototype.focusLast=function(e){var t=[];Ut(this._fragmentFiber.child,!0,vd,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Lm(t[a],e);a--);};function vd(e,t){return t.push(e),!1}$t.prototype.blur=function(){var e=pl(this._fragmentFiber);e!==null&&(e=tt(e),e=uu(e).activeElement,e!==null&&Ut(this._fragmentFiber.child,!1,Ny,e,void 0,void 0))};function Ny(e,t){return e.tag===6?!1:(e=tt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}$t.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ut(this._fragmentFiber.child,!1,zy,e,void 0,void 0)};function zy(e,t){return e.tag===6||(e=tt(e),t.observe(e)),!1}$t.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Ut(this._fragmentFiber.child,!1,ky,e,void 0,void 0);for(var a=t=0;a<xa.length;a++){var n=xa[a];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):xa[t++]=n}xa.length=t}};function ky(e,t){return e.tag===6||(e=tt(e),t.unobserve(e)),!1}var xa=[],fr=!1;function Oy(e,t,a){xa.push({fragmentInstance:e,observer:t,instance:a}),fr||(fr=!0,Gy(function(){fr=!1;var n=xa;xa=[];for(var l=0;l<n.length;l++){var i=n[l];i.observer.unobserve(i.instance)}}))}$t.prototype.getClientRects=function(){var e=[];return Ut(this._fragmentFiber.child,!1,Ay,e,void 0,void 0),e};function Ay(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=tt(e),t.push.apply(t,e.getClientRects());return!1}$t.prototype.getRootNode=function(e){var t=pl(this._fragmentFiber);return t===null?this:tt(t).getRootNode(e)};$t.prototype.compareDocumentPosition=function(e){var t=pl(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Ut(this._fragmentFiber.child,!1,vd,a,void 0,void 0);var n=tt(t);if(a.length===0){if(a=n,hf(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var l=n=a.compareDocumentPosition(e);return a===e?l=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=lp(t)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=tt(a).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=tt(a[0]),l=tt(a[a.length-1]);var i=hf(this._fragmentFiber)?t.parentElement:n;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),o=l.compareDocumentPosition(e),c=u&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=n&&t===e||i&&l===e||c||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&t===e||!i&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Dy(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Dy(e,t,a,n,l){var i=$n(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){a=!0;break e}i=i.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;e:{for(i=t,t=pl(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===a)&&(t=mr(a,i,vf),t===null?t=!1:(Ut(t,!0,cv,i,a),i=Ol,Ol=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===n)&&(t=mr(n,i,vf),t===null?t=!1:(Ut(t,!0,rv,i,n),i=Ol,gr=Ol=null,t=i!==null)),t):!1}function H0(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}$t.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(_(566));var t=[];Ut(this._fragmentFiber.child,!1,vd,t,void 0,void 0);var a=e!==!1;if(t.length===0){var n=lp(this._fragmentFiber);if(n=a?n[1]||n[0]||pl(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){e=tt(n),H0(e,a);return}if(n=tt(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=a?t.length-1:0;n!==(a?-1:t.length);){var l=t[n];l.tag===6?(l=tt(l),H0(l,a)):tt(l).scrollIntoView(e),n+=a?-1:1}};function Ry(e,t){return e=tt(e),Um(e,t),!1}function Um(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Hm(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.addEventListener(l.type,l.attachedListener,ui(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){for(var u=0,o=0;o<xa.length;o++){var c=xa[o];(c.fragmentInstance!==t||c.observer!==i||c.instance!==e)&&(xa[u++]=c)}xa.length=u,i.observe(e)}),Um(e,t))}function My(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.removeEventListener(l.type,l.attachedListener,ui(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?Oy(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function ys(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ys(a),Jo(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function By(e,t,a,n){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[mu])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=ra(e.nextSibling),e===null)break}return null}function Ly(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ra(e.nextSibling),e===null))return null;return e}function Gm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ra(e.nextSibling),e===null))return null;return e}function _s(e){return e.data==="$?"||e.data==="$~"}function bd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Uy(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function ra(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var xs=null;function G0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return ra(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function q0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Hy(e,t){function a(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return n}function Gy(e){M0(function(){M0(function(t){return e(t)})})}function qm(e,t,a){switch(t=uu(a),e){case"html":if(e=t.documentElement,!e)throw Error(_(452));return e;case"head":if(e=t.head,!e)throw Error(_(453));return e;case"body":if(e=t.body,!e)throw Error(_(454));return e;default:throw Error(_(451))}}function jm(e,t,a){for(var n in a){var l=a[n];a.hasOwnProperty(n)&&l!=null&&xe(e,t,n,null,gy,l)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ua&&(e.onclick=null),Jo(e)}function pr(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Jo(e)}var sa=new Map,j0=new Set;function ou(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var on=he.d;he.d={f:qy,r:jy,D:Yy,C:Xy,L:Vy,m:Qy,X:Zy,S:Ky,M:Jy};function qy(){var e=on.f(),t=cc();return e||t}function jy(e){var t=fi(e);t!==null&&t.tag===5&&t.type==="form"?Cg(t):on.r(e)}var hi=typeof document>"u"?null:document;function Ym(e,t,a){var n=hi;if(n&&typeof t=="string"&&t){var l=ua(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),j0.has(l)||(j0.add(l),e={rel:e,crossOrigin:a,href:t},n.querySelector(l)===null&&(t=n.createElement("link"),vt(t,"link",e),ut(t),n.head.appendChild(t)))}}function Yy(e){on.D(e),Ym("dns-prefetch",e,null)}function Xy(e,t){on.C(e,t),Ym("preconnect",e,t)}function Vy(e,t,a){on.L(e,t,a);var n=hi;if(n&&e&&t){var l='link[rel="preload"][as="'+ua(t)+'"]';t==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+ua(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+ua(a.imageSizes)+'"]')):l+='[href="'+ua(e)+'"]';var i=l;switch(t){case"style":i=oi(e);break;case"script":i=vi(e)}if(!(sa.has(i)||(e=Ne({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),sa.set(i,e),n.querySelector(l)!==null||t==="style"&&n.querySelector(xu(i))||t==="script"&&n.querySelector(Su(i))))){var u=n.createElement("link");vt(u,"link",e),t==="style"&&(u[So]=!0,u.onload=u.onerror=function(){vp(u)}),ut(u),n.head.appendChild(u)}}}function Qy(e,t){on.m(e,t);var a=hi;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+ua(n)+'"][href="'+ua(e)+'"]',i=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=vi(e)}if(!sa.has(i)&&(e=Ne({rel:"modulepreload",href:e},t),sa.set(i,e),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Su(i)))return}n=a.createElement("link"),vt(n,"link",e),ut(n),a.head.appendChild(n)}}}function Ky(e,t,a){on.S(e,t,a);var n=hi;if(n&&e){var l=Yl(n).hoistableStyles,i=oi(e);t=t||"default";var u=l.get(i);if(!u){var o={loading:0,preload:null};if(u=n.querySelector(xu(i)))o.loading=5;else{e=Ne({rel:"stylesheet",href:e,"data-precedence":t},a),(a=sa.get(i))&&yd(e,a);var c=u=n.createElement("link");ut(c),vt(c,"link",e),c._p=new Promise(function(r,m){c.onload=r,c.onerror=m}),c.addEventListener("load",function(){o.loading|=1}),c.addEventListener("error",function(){o.loading|=2}),o.loading|=4,po(u,t,n)}u={type:"stylesheet",instance:u,count:1,state:o},l.set(i,u)}}}function Zy(e,t){on.X(e,t);var a=hi;if(a&&e){var n=Yl(a).hoistableScripts,l=vi(e),i=n.get(l);i||(i=a.querySelector(Su(l)),i||(e=Ne({src:e,async:!0},t),(t=sa.get(l))&&_d(e,t),i=a.createElement("script"),ut(i),vt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function Jy(e,t){on.M(e,t);var a=hi;if(a&&e){var n=Yl(a).hoistableScripts,l=vi(e),i=n.get(l);i||(i=a.querySelector(Su(l)),i||(e=Ne({src:e,async:!0,type:"module"},t),(t=sa.get(l))&&_d(e,t),i=a.createElement("script"),ut(i),vt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function Y0(e,t,a,n){var l=(l=En.current)?ou(l):null;if(!l)throw Error(_(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=oi(a.href),t=Yl(l).hoistableStyles,n=t.get(a),n||(n={type:"style",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=oi(a.href);var i=Yl(l).hoistableStyles,u=i.get(e);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=l.querySelector(xu(e)))?i._p||(u.instance=i,u.state.loading=5):(i=sa.get(e),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},sa.set(e,i)),Iy(l,e,i,u.state))),t&&n===null)throw Error(_(528,""));return u}if(t&&n!==null)throw Error(_(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=vi(a),t=Yl(l).hoistableScripts,n=t.get(a),n||(n={type:"script",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(_(444,e))}}function oi(e){return'href="'+ua(e)+'"'}function xu(e){return'link[rel="stylesheet"]['+e+"]"}function Xm(e){return Ne({},e,{"data-precedence":e.precedence,precedence:null})}function Iy(e,t,a,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[So]!==!0){n.loading=1;return}}else t=e.createElement("link"),t[So]=!0,t.onload=t.onerror=vp.bind(null,t),vt(t,"link",a),ut(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}function vi(e){return'[src="'+ua(e)+'"]'}function Su(e){return"script[async]"+e}function X0(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+ua(a.href)+'"]');if(n)return t.instance=n,ut(n),n;var l=Ne({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),ut(n),vt(n,"style",l),po(n,a.precedence,e),t.instance=n;case"stylesheet":l=oi(a.href);var i=e.querySelector(xu(l));if(i)return t.state.loading|=4,t.instance=i,ut(i),i;n=Xm(a),(l=sa.get(l))&&yd(n,l),i=(e.ownerDocument||e).createElement("link"),ut(i);var u=i;return u._p=new Promise(function(o,c){u.onload=o,u.onerror=c}),vt(i,"link",n),t.state.loading|=4,po(i,a.precedence,e),t.instance=i;case"script":return i=vi(a.src),(l=e.querySelector(Su(i)))?(t.instance=l,ut(l),l):(n=a,(l=sa.get(i))&&(n=Ne({},a),_d(n,l)),e=e.ownerDocument||e,l=e.createElement("script"),ut(l),vt(l,"link",n),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(_(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,po(n,a.precedence,e));return t.instance}function po(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,i=l,u=0;u<n.length;u++){var o=n[u];if(o.dataset.precedence===t)i=o;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function yd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function _d(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var go=null;function V0(e,t,a){if(go===null){var n=new Map,l=go=new Map;l.set(a,n)}else l=go,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),l=0;l<a.length;l++){var i=a[l];if(!(i[mu]||i[pt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var o=n.get(u);o?o.push(i):n.set(u,[i])}}return n}function Ss(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Wy(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Q0(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Vm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Qm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function K0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Qm(t),e.suspenseyImages.push(t)),e=Py.bind(e),t.decode().then(e,e))}function Fy(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=oi(n.href),i=t.querySelector(xu(l));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=cu.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,ut(i);return}i=t.ownerDocument||t,n=Xm(n),(l=sa.get(l))&&yd(n,l),i=i.createElement("link"),ut(i);var u=i;u._p=new Promise(function(o,c){u.onload=o,u.onerror=c}),vt(i,"link",n),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=cu.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var mo=0;function $y(e,t){return e.stylesheets&&e.count===0&&ho(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&ho(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&mo===0&&(mo=62500*hy());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ho(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>mo?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function Km(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ho(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function cu(){this.count--,Km(this)}function Py(){this.imgCount--,Km(this)}var Qo=null;function ho(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Qo=new Map,t.forEach(e1,e),Qo=null,cu.call(e))}function e1(e,t){if(!(t.state.loading&4)){var a=Qo.get(e);if(a)var n=a.get(null);else{a=new Map,Qo.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),n=u)}n&&a.set(null,n)}l=t.instance,u=l.getAttribute("data-precedence"),i=a.get(u)||n,i===n&&a.set(null,l),a.set(u,l),this.count++,n=cu.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var ci={$$typeof:La,Provider:null,Consumer:null,_currentValue:el,_currentValue2:el,_threadCount:0};function t1(e,t,a,n,l,i,u,o,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jc(0),this.hiddenUpdates=jc(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Zm(e,t,a,n,l,i,u,o,c,r,m,v){return e=new t1(e,t,a,u,c,r,m,v,o),t=1,i===!0&&(t|=24),i=Bt(3,null,null,t),e.current=i,i.stateNode=e,t=qs(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:t},Xs(i),e}function Jm(e){return e?(e=Hl,e):Hl}function Im(e,t,a,n,l,i){l=Jm(l),n.context===null?n.context=l:n.pendingContext=l,n=zn(t),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=kn(e,n,t),a!==null&&(Lt(a,e,t),qi(a,e,t))}function Z0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function xd(e,t){Z0(e,t),(e=e.alternate)&&Z0(e,t)}function Wm(e){if(e.tag===13||e.tag===31){var t=hl(e,67108864);t!==null&&Lt(t,e,67108864),xd(e,67108864)}}function J0(e){if(e.tag===13||e.tag===31){var t=Wt();t=zs(t);var a=hl(e,t);a!==null&&Lt(a,e,t),xd(e,t)}}var ri=!0;function a1(e,t,a,n){var l=Q.T;Q.T=null;var i=he.p;try{he.p=2,Sd(e,t,a,n)}finally{he.p=i,Q.T=l}}function n1(e,t,a,n){var l=Q.T;Q.T=null;var i=he.p;try{he.p=8,Sd(e,t,a,n)}finally{he.p=i,Q.T=l}}function Sd(e,t,a,n){if(ri){var l=Ts(n);if(l===null)sr(e,t,n,Ko,a),I0(e,n);else if(i1(l,e,t,a,n))n.stopPropagation();else if(I0(e,n),t&4&&-1<l1.indexOf(e)){for(;l!==null;){var i=fi(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=In(i.pendingLanes);if(u!==0){var o=i;for(o.pendingLanes|=2,o.entangledLanes|=2;u;){var c=1<<31-It(u);o.entanglements[1]|=c,u&=~c}Va(i),(me&6)===0&&(qo=Zt()+500,_u(0,!1))}}break;case 31:case 13:o=hl(i,2),o!==null&&Lt(o,i,2),cc(),xd(i,2)}if(i=Ts(n),i===null&&sr(e,t,n,Ko,a),i===l)break;l=i}l!==null&&n.stopPropagation()}else sr(e,t,n,null,a)}}function Ts(e){return e=As(e),Td(e)}var Ko=null;function Td(e){if(Ko=null,e=$n(e),e!==null){var t=du(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=tp(t),e!==null)return e;e=null}else if(a===31){if(e=ap(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ko=e,null}function Fm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(bv()){case cp:return 2;case rp:return 8;case xo:case yv:return 32;case sp:return 268435456;default:return 32}default:return 32}}var ws=!1,Rn=null,Mn=null,Bn=null,ru=new Map,su=new Map,yn=[],l1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function I0(e,t){switch(e){case"focusin":case"focusout":Rn=null;break;case"dragenter":case"dragleave":Mn=null;break;case"mouseover":case"mouseout":Bn=null;break;case"pointerover":case"pointerout":ru.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":su.delete(t.pointerId)}}function ki(e,t,a,n,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[l]},t!==null&&(t=fi(t),t!==null&&Wm(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function i1(e,t,a,n,l){switch(t){case"focusin":return Rn=ki(Rn,e,t,a,n,l),!0;case"dragenter":return Mn=ki(Mn,e,t,a,n,l),!0;case"mouseover":return Bn=ki(Bn,e,t,a,n,l),!0;case"pointerover":var i=l.pointerId;return ru.set(i,ki(ru.get(i)||null,e,t,a,n,l)),!0;case"gotpointercapture":return i=l.pointerId,su.set(i,ki(su.get(i)||null,e,t,a,n,l)),!0}return!1}function $m(e){var t=$n(e.target);if(t!==null){var a=du(t);if(a!==null){if(t=a.tag,t===13){if(t=tp(a),t!==null){e.blockedOn=t,xf(e.priority,function(){J0(a)});return}}else if(t===31){if(t=ap(a),t!==null){e.blockedOn=t,xf(e.priority,function(){J0(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function vo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Ts(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Nr=n,a.target.dispatchEvent(n),Nr=null}else return t=fi(a),t!==null&&Wm(t),e.blockedOn=a,!1;t.shift()}return!0}function W0(e,t,a){vo(e)&&a.delete(t)}function u1(){ws=!1,Rn!==null&&vo(Rn)&&(Rn=null),Mn!==null&&vo(Mn)&&(Mn=null),Bn!==null&&vo(Bn)&&(Bn=null),ru.forEach(W0),su.forEach(W0)}function Wu(e,t){e.blockedOn===t&&(e.blockedOn=null,ws||(ws=!0,at.unstable_scheduleCallback(at.unstable_NormalPriority,u1)))}var Fu=null;function F0(e){Fu!==e&&(Fu=e,at.unstable_scheduleCallback(at.unstable_NormalPriority,function(){Fu===e&&(Fu=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],l=e[t+2];if(typeof n!="function"){if(Td(n||a)===null)continue;break}var i=fi(a);i!==null&&(e.splice(t,3),t-=3,Xr(i,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function si(e){function t(c){return Wu(c,e)}Rn!==null&&Wu(Rn,e),Mn!==null&&Wu(Mn,e),Bn!==null&&Wu(Bn,e),ru.forEach(t),su.forEach(t);for(var a=0;a<yn.length;a++){var n=yn[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<yn.length&&(a=yn[0],a.blockedOn===null);)$m(a),a.blockedOn===null&&yn.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],i=a[n+1],u=l[Ht]||null;if(typeof i=="function")u||F0(a);else if(u){var o=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[Ht]||null)o=u.formAction;else if(Td(l)!==null)continue}else o=u.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),F0(a)}}}function Pm(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return l=u})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function wd(e){this._internalRoot=e}dc.prototype.render=wd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(_(409));var a=t.current,n=Wt();Im(a,n,e,t,null,null)};dc.prototype.unmount=wd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Im(e.current,2,null,e,null,null),cc(),t[di]=null}};function dc(e){this._internalRoot=e}dc.prototype.unstable_scheduleHydration=function(e){if(e){var t=hp();e={blockedOn:null,target:e,priority:t};for(var a=0;a<yn.length&&t!==0&&t<yn[a].priority;a++);yn.splice(a,0,e),a===0&&$m(e)}};var $0=P0.version;if($0!=="19.3.1")throw Error(_(527,$0,"19.3.1"));he.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(_(188)):(e=Object.keys(e).join(","),Error(_(268,e)));return e=ov(t),e=e!==null?np(e):null,e=e===null?null:e.stateNode,e};var o1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Q,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Oi=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Oi.isDisabled&&Oi.supportsFiber))try{fu=Oi.inject(o1),Jt=Oi}catch{}var Oi;fc.createRoot=function(e,t){if(!ep(e))throw Error(_(299));var a=!1,n="",l=Rg,i=Mg,u=Bg;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=Zm(e,1,!1,null,null,a,n,null,l,i,u,Pm),e[di]=t.current,md(e),new wd(t)};fc.hydrateRoot=function(e,t,a){if(!ep(e))throw Error(_(299));var n=!1,l="",i=Rg,u=Mg,o=Bg,c=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(c=a.formState)),t=Zm(e,1,!0,t,a??null,n,l,c,i,u,o,Pm),t.context=Jm(null),a=t.current,n=Wt(),n=zs(n),l=zn(n),l.callback=null,kn(a,l,n),a=n,t.current.lanes=a,gu(t,a),Va(t),e[di]=t.current,md(e),new dc(t)};fc.version="19.3.1"});var nh=ka((C2,ah)=>{"use strict";function th(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(th)}catch(e){console.error(e)}}th(),ah.exports=eh()});var ih=ka(pc=>{"use strict";var c1=Symbol.for("react.transitional.element"),r1=Symbol.for("react.fragment");function lh(e,t,a){var n=null;if(a!==void 0&&(n=""+a),t.key!==void 0&&(n=""+t.key),"key"in t){a={};for(var l in t)l!=="key"&&(a[l]=t[l])}else a=t;return t=a.ref,{$$typeof:c1,type:e,key:n,ref:t!==void 0?t:null,props:a}}pc.Fragment=r1;pc.jsx=lh;pc.jsxs=lh});var ie=ka((N2,uh)=>{"use strict";uh.exports=ih()});var Ve=G(Je(),1),Oh=G(nh(),1);var da=G(Je(),1),Gt=G(ie(),1);function te({variant:e="primary",size:t="md",loading:a=!1,icon:n,iconRight:l,children:i,className:u,disabled:o,onClick:c,onPointerEnter:r,type:m="button",ref:v,...d}){let p=typeof i=="string"?i:void 0,y=i!=null&&i!==!1&&i!=="",w=!y&&!!(n||l),b=s1.includes(e)?e:"primary",f=d1.includes(t)?t:"md",s=(0,da.useRef)(null),g=(0,da.useRef)(0),[h,x]=(0,da.useState)(!1);(0,da.useEffect)(()=>x(!0),[]);let z=p??"label",S=a&&n?"spinner":ch(n),E=ch(l),A=`${z}|${S}|${E}`,T=(0,da.useRef)(A);return(0,da.useLayoutEffect)(()=>{let M=s.current;if(!M)return;let ae=M.getBoundingClientRect().width,Z=g.current,ge=T.current!==A;g.current=ae,T.current=A,!(!ge||!Z||Math.abs(Z-ae)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||M.animate([{width:`${Z}px`},{width:`${ae}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,Gt.jsxs)(Gt.Fragment,{children:[(0,Gt.jsx)("style",{href:"ui-button-clean",precedence:"default",children:g1}),(0,Gt.jsxs)("button",{type:m,className:["ui-buttonc",u].filter(Boolean).join(" "),"data-variant":b,"data-size":f,"data-loading":a||void 0,"data-icon-only":w||void 0,"data-icon-left":!w&&!!n||void 0,"data-icon-right":!w&&!!l||void 0,"data-ready":h||void 0,ref:M=>{s.current=M,typeof v=="function"?v(M):v&&(v.current=M)},disabled:o,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:M=>{if(a){M.preventDefault();return}c?.(M)},onPointerEnter:M=>{let ae=M.currentTarget.querySelector(".ui-buttonc__label");ae&&p&&!d.title&&(ae.title=ae.scrollWidth>ae.clientWidth+1?p:""),r?.(M)},...d,children:[n&&(0,Gt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:oh,children:a?(0,Gt.jsx)(f1,{}):n},`icon-${S}`),y&&(0,Gt.jsx)("span",{className:"ui-buttonc__label","data-text":p,dir:"auto",children:i},`label-${z}`),l&&(0,Gt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:oh,children:l},`icon-right-${E}`)]})]})}var s1=["primary","secondary","ghost","destructive"],d1=["sm","md","lg"],oh=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},f1=()=>(0,Gt.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,Gt.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,Gt.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),Cd=new WeakMap,p1=1;function ch(e){if(!(0,da.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return Cd.has(t)||Cd.set(t,p1++),Cd.get(t)}var g1=`
/* Colors and motion as variables \u2013 override them on .ui-buttonc (see Theming in the docs) */
.ui-buttonc {
  --ui-btnc-title: var(--aui-ink, #000);
  --ui-btnc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-btnc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-btnc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-btnc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-btnc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-btnc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-btnc-surface: var(--aui-surface, #ffffff);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-btnc-wash: rgba(0, 0, 0, 0.03);
  --ui-btnc-danger: var(--aui-danger, #c4320a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #f04438) 12%, transparent);
  --ui-btnc-shine: rgba(255, 255, 255, 0.82);
  --ui-btnc-shine-on-solid: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-btnc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-btnc-load: 650ms;

  --h: 28px;
  --px: 10px;
  --gap: 6px;
  --fs: 13px;
  --lh: 20px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap);
  box-sizing: border-box;
  height: var(--h);
  padding: 0 var(--px);
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: var(--lh);
  letter-spacing: 0;
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-btnc-ease),
    opacity 140ms ease;
}

/* Sizes: 24 \xB7 28 \xB7 32 high (taller on touch screens, see below) */
.ui-buttonc[data-size="sm"] {
  --h: 24px;
  --px: 8px;
  --gap: 4px;
  --fs: 12px;
  --lh: 16px;
  --icon: 14px;
  --radius: var(--aui-radius, 6px);
}
.ui-buttonc[data-size="lg"] {
  --h: 32px;
  --px: 12px;
  --gap: 6px;
  --fs: 13px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);
}
/* Touch screens: every size grows to a comfortable tap height \u2013 32 \xB7 34 \xB7 36 \u2013 the look stays the same */
@media (pointer: coarse) {
  .ui-buttonc[data-size="sm"] { --h: 32px; }
  .ui-buttonc[data-size="md"] { --h: 34px; }
  .ui-buttonc[data-size="lg"] { --h: 36px; }
}
/* An icon sits closer to the edge than the text, so both look evenly spaced */
.ui-buttonc[data-icon-left] {
  padding-left: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-right] {
  padding-right: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-only] {
  width: var(--h);
  padding: 0;
}

/* primary: a dark chip */
.ui-buttonc[data-variant="primary"] {
  background: var(--ui-btnc-solid);
  color: var(--ui-btnc-on-solid);
}
.ui-buttonc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-btnc-solid-hover);
}

/* secondary: white with the card's hairline shadow */
.ui-buttonc[data-variant="secondary"] {
  background: var(--ui-btnc-surface);
  color: var(--ui-btnc-title);
  box-shadow: var(--ui-btnc-shadow);
}
.ui-buttonc[data-variant="secondary"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-btnc-shadow-hover);
}

/* ghost: a muted label, a soft wash appears on hover */
.ui-buttonc[data-variant="ghost"] {
  background: transparent;
  color: var(--ui-btnc-muted);
}
.ui-buttonc[data-variant="ghost"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-btnc-wash);
  color: var(--ui-btnc-ink);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) .ui-buttonc__icon {
  color: var(--ui-btnc-ink);
}

/* destructive: red label on a minimal red fill, no stroke */
.ui-buttonc[data-variant="destructive"] {
  background: var(--ui-btnc-danger-bg);
  color: var(--ui-btnc-danger);
}
.ui-buttonc[data-variant="destructive"]:hover:not(:disabled) {
  background: var(--ui-btnc-danger-bg-hover);
}

.ui-buttonc .ui-buttonc__icon {
  transition: color 140ms ease;
}
.ui-buttonc:active:not(:disabled):not([data-loading]) {
  transform: scale(0.97);
}
.ui-buttonc:focus-visible {
  outline: 2px solid var(--ui-btnc-focus);
  outline-offset: 2px;
}
.ui-buttonc:disabled {
  opacity: 0.4;
  cursor: default;
}
.ui-buttonc[data-loading] {
  cursor: default;
}

.ui-buttonc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon);
  height: var(--icon);
}
.ui-buttonc__icon {
  overflow: hidden;
}
.ui-buttonc__icon > svg,
.ui-buttonc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-buttonc__icon > img {
  object-fit: contain;
}

/* Morph: the button clips while its width glides; changed parts blur in */
.ui-buttonc {
  overflow: clip;
}
.ui-buttonc[data-ready] .ui-buttonc__label {
  animation: ui-buttonc-label-in 480ms cubic-bezier(0.25, 1, 0.5, 1) both;
}
.ui-buttonc[data-ready] .ui-buttonc__icon {
  animation: ui-buttonc-icon-in 520ms cubic-bezier(0.25, 1, 0.5, 1) both;
}

/* Loading: a light band sweeps across a copy of the dimmed label */
/* A label too long for its parent ends in "\u2026" \u2013 the full text shows on hover */
.ui-buttonc__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-buttonc__label::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-btnc-shine) 50%, transparent 62%) 100% 0 / 300% 100%
    no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  opacity: 0;
  pointer-events: none;
}
.ui-buttonc[data-variant="primary"] .ui-buttonc__label::after {
  --ui-btnc-shine: var(--ui-btnc-shine-on-solid);
}
.ui-buttonc[data-loading] .ui-buttonc__label {
  color: color-mix(in srgb, currentColor 50%, transparent);
}
.ui-buttonc[data-loading] .ui-buttonc__label::after {
  opacity: 1;
  animation: ui-buttonc-sweep calc(var(--ui-btnc-load) * 1.6) linear infinite;
}
.ui-buttonc__spinner {
  animation: ui-buttonc-spin 900ms linear infinite;
}

@keyframes ui-buttonc-label-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(25%);
  }
}
@keyframes ui-buttonc-icon-in {
  from {
    opacity: 0;
    filter: blur(2px);
    transform: scale(0.7);
  }
}

@keyframes ui-buttonc-spin {
  to {
    transform: rotate(1turn);
  }
}

@keyframes ui-buttonc-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-buttonc[data-ready] .ui-buttonc__label,
  .ui-buttonc[data-ready] .ui-buttonc__icon {
    animation: none;
  }
  .ui-buttonc {
    transition-duration: 1ms;
  }
  .ui-buttonc[data-loading] .ui-buttonc__label::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-buttonc {
  /* primary inverts: a light chip with dark text */
  --ui-btnc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-btnc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-btnc-on-solid: var(--aui-on-primary, #161618);
  --ui-btnc-shine-on-solid: #ffffff;

  --ui-btnc-title: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-btnc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-btnc-surface: var(--aui-surface, #1c1c1e);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-wash: rgba(255, 255, 255, 0.06);
  --ui-btnc-danger: var(--aui-danger, #ff8a7a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #ff6b5f) 20%, transparent);
  --ui-btnc-shine: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the primary button follows its fill \u2013 also a brand color from --aui-primary. Browsers without
   color-mix() (Safari before 16.2) keep the fixed hover above */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-buttonc {
    --ui-btnc-solid-hover: color-mix(in srgb, var(--ui-btnc-solid) 91%, transparent);
  }
}
`;var Ot=G(ie(),1);function ct({as:e="div",interactive:t,selected:a,className:n,children:l,...i}){let u=["div","section","article","li"].includes(e)?e:"div";return(0,Ot.jsxs)(Ot.Fragment,{children:[(0,Ot.jsx)("style",{href:"ui-card-clean",precedence:"default",children:m1}),(0,Ot.jsx)(u,{className:["ui-crdc",n].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...i,children:l})]})}function Tt({title:e,description:t,icon:a,action:n,titleAs:l="h3",className:i,children:u,...o}){let c=["h2","h3","h4","p"].includes(l)?l:"h3",r=m=>m!=null&&m!==!1&&m!=="";return(0,Ot.jsxs)("div",{className:["ui-crdc__head",i].filter(Boolean).join(" "),...o,children:[r(a)&&(0,Ot.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,Ot.jsxs)("div",{className:"ui-crdc__titles",children:[r(e)&&(0,Ot.jsx)(c,{className:"ui-crdc__title",children:e}),r(t)&&(0,Ot.jsx)("p",{className:"ui-crdc__desc",children:t}),u]}),r(n)&&(0,Ot.jsx)("div",{className:"ui-crdc__action",children:n})]})}function rt({className:e,...t}){return(0,Ot.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function wa({className:e,...t}){return(0,Ot.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var m1=`
/* Colors as variables \u2013 override them on .ui-crdc (see Theming in the docs) */
.ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #ffffff);
  --ui-crdc-strong: var(--aui-ink, #000000);
  --ui-crdc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-crdc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 3.5%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-crdc-radius: var(--aui-radius-lg, 10px);
  --ui-crdc-pad: 16px;

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: var(--ui-crdc-pad);
  border-radius: var(--ui-crdc-radius);
  background: var(--ui-crdc-surface);
  box-shadow: var(--ui-crdc-shadow);
  color: var(--ui-crdc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  list-style: none;
  -webkit-font-smoothing: antialiased;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-crdc *, .ui-crdc *::before, .ui-crdc *::after { box-sizing: border-box; }

/* ----- Header: icon \xB7 title and quiet line \xB7 action ----- */
.ui-crdc__head { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-crdc__icon { display: flex; flex: none; align-items: center; justify-content: center; min-width: 20px; min-height: 20px; color: var(--ui-crdc-muted); }
/* A larger icon tile sits beside both lines; a 16px icon on the title's line */
.ui-crdc__icon > svg { display: block; width: 16px; height: 16px; }
.ui-crdc__titles { display: grid; flex: 1; gap: 2px; min-width: 0; }
.ui-crdc__title { margin: 0; font-size: 13px; line-height: 20px; font-weight: 500; letter-spacing: 0; color: var(--ui-crdc-strong); overflow-wrap: anywhere; }
.ui-crdc__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-crdc-muted); overflow-wrap: anywhere; }
/* The action sits on the title's line, centred on it \u2013 a 28px button reaches 4px above and below */
.ui-crdc__action { display: flex; flex: none; align-items: center; gap: 4px; height: 20px; }

/* ----- Content and footer ----- */
.ui-crdc__body { min-width: 0; overflow-wrap: anywhere; }
.ui-crdc__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; min-height: 28px; font-size: 12px; line-height: 16px; color: var(--ui-crdc-muted); }

/* ----- Interactive: the whole card is a click target ----- */
.ui-crdc[data-interactive] { cursor: pointer; }
.ui-crdc[data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-hover); }
/* The title's link or button reads like the title and stretches over the whole card */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button) {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: var(--ui-crdc-radius);
}
/* Other controls in the card stay clickable above the stretched title */
.ui-crdc[data-interactive] :is(a, button, input, select, textarea, label, summary, [tabindex]):not(.ui-crdc__title *) {
  position: relative;
  z-index: 1;
}
/* The ring goes around the whole card, not the title text */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible { outline: none; }
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible::after {
  outline: 2px solid var(--ui-crdc-focus);
  outline-offset: 2px;
}

/* ----- Selected: a gray fill and a firmer edge, no colored ring ----- */
.ui-crdc[data-selected] { background: var(--ui-crdc-selected); box-shadow: var(--ui-crdc-shadow-selected); }
.ui-crdc[data-selected][data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-selected); }

/* Touch screens: no hover lift that sticks after a tap */
@media (hover: none) {
  .ui-crdc[data-interactive]:hover:not([data-selected]) { box-shadow: var(--ui-crdc-shadow); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-crdc { transition: none; }
}
/* Windows high contrast: shadows are dropped \u2013 a border keeps the card's edge */
@media (forced-colors: active) {
  .ui-crdc { border: 1px solid CanvasText; }
  .ui-crdc[data-selected] { border: 2px solid Highlight; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #1b1b1e);
  --ui-crdc-strong: var(--aui-ink, #ffffff);
  --ui-crdc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-crdc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 6%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-crdc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var nt=G(Je(),1),Pt=G(ie(),1);function cn({options:e,value:t,defaultValue:a,onChange:n,size:l="md",variant:i="buttons",fullWidth:u=!1,kind:o="radio",disabled:c=!1,"aria-label":r,"aria-labelledby":m,className:v}){let d=(0,nt.useMemo)(()=>{let C=new Set;return(Array.isArray(e)?e:[]).filter(D=>!D||D.value==null||C.has(String(D.value))?!1:(C.add(String(D.value)),!0))},[e]),p=l==="sm"||l==="lg"?l:"md",y=i==="tray"||i==="underline"?i:"buttons",[w,b]=(0,nt.useState)(()=>a??d.find(C=>!C.disabled)?.value),f=t!==void 0?t:w,s=(0,nt.useRef)(null),g=(0,nt.useRef)(null),h=(0,nt.useRef)(null),x=(0,nt.useRef)(null),z=(0,nt.useRef)(f);z.current=f;let S=(0,nt.useRef)(!1),E=(0,nt.useRef)(0),A=(0,nt.useRef)(void 0),T=(0,nt.useRef)(null),M=()=>Array.from(h.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),ae=d.findIndex(C=>C.value===f),Z=ae>=0?ae:d.findIndex(C=>!C.disabled),ge=C=>{let D=d.find(j=>j.value===C);!D||D.disabled||c||C===z.current||(z.current=C,t===void 0&&b(C),n?.(C))},se=()=>{let C=M();if(!C.length||!h.current)return;let D=getComputedStyle(C[0]),j=parseFloat(D.paddingLeft)+parseFloat(D.paddingRight),ee=C.map(P=>P.firstElementChild.offsetWidth+j);u?(h.current.style.setProperty("--ui-segc-min",`${Math.max(...ee)}px`),C.forEach(P=>P.style.width="")):C.forEach((P,U)=>P.style.width=`${ee[U]}px`)},we=C=>{let D=h.current,j=x.current;if(!D||!j)return;let ee=D.querySelector(":scope > .ui-segc__opt[data-active]");if(!ee||!ee.offsetWidth){j.style.opacity="0";return}let P=ee.offsetLeft,U=ee.offsetWidth;if(y==="underline"){let sn=ee.firstElementChild;P+=sn.offsetLeft,U=sn.offsetWidth}let Me=!j.dataset.ready||!C&&!S.current,Ca=parseFloat(j.style.left)||0;!Me&&P!==Ca&&(j.dataset.dir=P>Ca?"right":"left"),Me&&(j.style.transition="none"),j.style.opacity="1",j.style.left=`${P}px`,j.style.right=`${D.clientWidth-P-U}px`,Me&&(j.dataset.ready="1",j.offsetWidth,j.style.transition="")},I=()=>{let C=g.current;if(!C)return;let D=C.scrollWidth-C.clientWidth;s.current?.toggleAttribute("data-overflow",D>1),C.style.setProperty("--ui-segc-fade-l",C.scrollLeft>1?"24px":"0px"),C.style.setProperty("--ui-segc-fade-r",C.scrollLeft<D-1?"24px":"0px")},ne=C=>{let D=g.current,j=h.current,ee=j?.querySelector(":scope > .ui-segc__opt[data-active]");if(!D||!j||!ee||D.scrollWidth<=D.clientWidth+1)return;let P=j.offsetLeft+ee.offsetLeft-(D.clientWidth-ee.offsetWidth)/2;D.scrollTo({left:Math.max(0,P),behavior:C?"smooth":"auto"})};(0,nt.useLayoutEffect)(()=>{let C=h.current,D=g.current;if(!C||!D)return;let j=()=>{se(),we(!1),I()};j();let ee=requestAnimationFrame(()=>s.current?.setAttribute("data-ready","")),P=0,U=new ResizeObserver(()=>{cancelAnimationFrame(P),P=requestAnimationFrame(j)});return U.observe(D),U.observe(C),C.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(Me=>U.observe(Me)),()=>{U.disconnect(),cancelAnimationFrame(P),cancelAnimationFrame(ee)}},[d.length,u,y,p]),(0,nt.useLayoutEffect)(()=>{if(A.current===f)return;let C=A.current===void 0;A.current=f,C||(S.current=!0,clearTimeout(E.current),E.current=window.setTimeout(()=>S.current=!1,240)),we(!C),ne(!C);let D=h.current;!C&&D&&D.contains(document.activeElement)&&M()[ae]?.focus({preventScroll:!0})},[f]),(0,nt.useEffect)(()=>()=>clearTimeout(E.current),[]);let X=C=>{let D=d.filter(Me=>!Me.disabled);if(!D.length||c)return;let j=o==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],ee=o==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],P=D.findIndex(Me=>Me.value===z.current),U;j.includes(C.key)?U=D[(P-1+D.length)%D.length]:ee.includes(C.key)?U=D[(P+1)%D.length]:C.key==="Home"?U=D[0]:C.key==="End"&&(U=D[D.length-1]),U&&(C.preventDefault(),ge(U.value),M()[d.indexOf(U)]?.focus())},de=C=>{let D=-1,j=1/0;return M().forEach((ee,P)=>{let U=ee.getBoundingClientRect(),Me=C<U.left?U.left-C:C>U.right?C-U.right:0;Me<j&&(j=Me,D=P)}),d[D]},fe=()=>{T.current=null,s.current?.removeAttribute("data-pressed")},H=C=>{if(c||C.button!==0)return;let D=de(C.clientX);if(!D||D.disabled)return;let j=C.pointerType==="touch",ee=!j||D.value===z.current;if(T.current={id:C.pointerId,touch:j,drag:ee,x:C.clientX,moved:!1},ee&&s.current?.setAttribute("data-pressed",""),!j){ge(D.value);try{C.currentTarget.setPointerCapture(C.pointerId)}catch{}}},q=C=>{let D=T.current;if(!D||D.id!==C.pointerId||!D.moved&&Math.abs(C.clientX-D.x)<(D.touch?8:3)||(D.moved=!0,!D.drag))return;let j=de(C.clientX);j&&!j.disabled&&ge(j.value)},qe=C=>{let D=T.current;if(!(!D||D.id!==C.pointerId)){if(D.touch&&!D.moved){let j=de(C.clientX);j&&ge(j.value)}fe()}},$=o==="tabs";return(0,Pt.jsxs)("div",{ref:s,className:["ui-segc",v].filter(Boolean).join(" "),"data-size":p,"data-variant":y,"data-full":u||void 0,"data-disabled":c||void 0,children:[(0,Pt.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:v1}),(0,Pt.jsx)("div",{ref:g,className:"ui-segc__scroller",onScroll:I,children:(0,Pt.jsxs)("div",{ref:h,className:"ui-segc__track",role:$?"tablist":"radiogroup","aria-label":r,"aria-labelledby":m,"aria-disabled":c||void 0,"aria-orientation":$?"horizontal":void 0,onKeyDown:X,onPointerDown:H,onPointerMove:q,onPointerUp:qe,onPointerCancel:fe,onLostPointerCapture:fe,children:[(0,Pt.jsx)("span",{ref:x,className:"ui-segc__pill","aria-hidden":"true"}),d.map((C,D)=>{let j=D===ae,ee=C.label??(C.icon?null:String(C.value)),P=h1(C.count);return(0,Pt.jsx)("button",{type:"button",className:"ui-segc__opt",role:$?"tab":"radio","aria-checked":$?void 0:j,"aria-selected":$?j:void 0,"aria-controls":$?C.controls:void 0,"aria-label":C.ariaLabel,"data-active":j||void 0,disabled:C.disabled||c,tabIndex:D===Z?0:-1,onClick:()=>ge(C.value),children:(0,Pt.jsxs)("span",{className:"ui-segc__content",children:[C.icon&&(0,Pt.jsx)("span",{className:"ui-segc__icon",onErrorCapture:U=>U.target.style.visibility="hidden",children:C.icon}),ee!=null&&(0,Pt.jsx)("span",{className:"ui-segc__label",dir:"auto",children:ee}),P!=null&&P!==""&&(0,Pt.jsx)("span",{className:"ui-segc__count",children:P},String(P)),C.badge!=null&&(0,Pt.jsx)("span",{className:"ui-segc__badge",children:C.badge})]})},String(C.value))})]})})]})}var h1=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString("en-US"):null:e,v1=`
/* Animatable custom properties: the equal segment width and the soft edges glide too */
@property --ui-segc-min { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-segc-fade-l { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --ui-segc-fade-r { syntax: "<length>"; inherits: false; initial-value: 0px; }

.ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-segc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-segc-hover-text: rgba(0, 0, 0, 0.75);
  --ui-segc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-segc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-segc-fill: rgba(0, 0, 0, 0.06);
  --ui-segc-track: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-segc-card: var(--aui-surface, #ffffff);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-segc-accent: rgba(0, 96, 226, 0.765);
  --ui-segc-accent-soft: rgba(0, 96, 226, 0.08);
  --ui-segc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-segc-ease: cubic-bezier(0.25, 0.9, 0.3, 1);
  /* Size: md \u2013 28px chips, 4px 10px */
  --ui-segc-h: 28px;
  --ui-segc-px: 10px;
  --ui-segc-fs: 13px;
  --ui-segc-lh: 20px;
  --ui-segc-icon: 16px;
  --ui-segc-gap: 8px;
  --ui-segc-pad: 2px;
  --ui-segc-ring: 4px;
  box-sizing: border-box;
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-segc-fs);
  font-weight: 500;
  line-height: var(--ui-segc-lh);
  color: var(--ui-segc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-segc[data-size="sm"] { --ui-segc-h: 24px; --ui-segc-px: 8px; --ui-segc-fs: 12px; --ui-segc-lh: 16px; --ui-segc-icon: 14px; --ui-segc-gap: 6px; }
.ui-segc[data-size="lg"] { --ui-segc-h: 32px; --ui-segc-px: 12px; --ui-segc-icon: 16px; --ui-segc-gap: 8px; }
.ui-segc[data-full] { display: flex; width: 100%; }
.ui-segc[data-disabled] { opacity: 0.5; pointer-events: none; }
.ui-segc *, .ui-segc *::before, .ui-segc *::after { box-sizing: border-box; }
:where(.ui-segc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-segc) svg { display: block; flex: none; }

/* Scrolls sideways only when it doesn't fit; the padding keeps focus rings from being cut off */
.ui-segc__scroller {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: var(--ui-segc-pad);
  border-radius: inherit;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  transition: --ui-segc-fade-l 160ms ease, --ui-segc-fade-r 160ms ease;
}
.ui-segc__scroller::-webkit-scrollbar { display: none; }

.ui-segc__track {
  position: relative;
  display: flex;
  width: max-content;
  min-width: 100%;
  /* Horizontal drags move the indicator; vertical ones still scroll the page */
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
/* When it scrolls, swipes scroll it instead of dragging the indicator */
.ui-segc[data-overflow] .ui-segc__track { touch-action: pan-x pan-y; }
/* Equal segments, each as wide as the widest one needs */
.ui-segc[data-full] .ui-segc__track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(var(--ui-segc-min), 1fr); }
.ui-segc[data-ready] .ui-segc__track { transition: --ui-segc-min 200ms var(--ui-segc-ease); }

/* An option */
.ui-segc__opt {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: var(--ui-segc-h);
  padding: 0 var(--ui-segc-px);
  overflow: clip;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  white-space: nowrap;
  /* Hover washes are short and crisp, in and out */
  transition: color 90ms ease, background-color 90ms ease;
}
.ui-segc[data-ready]:not([data-full]) .ui-segc__opt { transition: color 90ms ease, background-color 90ms ease, width 200ms var(--ui-segc-ease); }
.ui-segc__opt[data-active] { color: var(--ui-segc-ink); }
.ui-segc__opt:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-segc__opt:focus-visible { outline: 2px solid var(--ui-segc-focus); outline-offset: -2px; }
@media (hover: hover) {
  .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: var(--ui-segc-wash); }
}

.ui-segc__content { display: inline-flex; flex: none; align-items: center; gap: 6px; }
.ui-segc[data-size="sm"] .ui-segc__content { gap: 5px; }
.ui-segc__icon { display: grid; place-items: center; width: var(--ui-segc-icon); height: var(--ui-segc-icon); color: var(--aui-muted, rgba(0, 0, 0, 0.447)); transition: color 90ms ease; }
.ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
.ui-segc__icon svg, .ui-segc__icon img { width: 100%; height: 100%; }
/* Images fill the tile without leaving it, whatever their shape */
.ui-segc__icon { overflow: hidden; }
.ui-segc__icon img { display: block; object-fit: contain; }
.ui-segc__label { display: block; }

.ui-segc__count {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-fill);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-segc-text);
  animation: ui-segc-in 200ms var(--ui-segc-ease) both;
}
.ui-segc__opt[data-active] .ui-segc__count { background: var(--ui-segc-card); box-shadow: 0 0 0 0.5px var(--ui-segc-line); color: var(--ui-segc-ink); }
.ui-segc[data-size="sm"] .ui-segc__count { min-width: 14px; height: 14px; padding: 0 3px; border-radius: calc(var(--aui-radius-sm, 5px) - 1px); font-size: 10px; line-height: 14px; }
.ui-segc__badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-accent-soft);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-segc-accent);
}
.ui-segc[data-size="sm"] .ui-segc__badge { height: 16px; padding: 0 5px; font-size: 10px; }

/* The indicator: left and right edges slide separately \u2013 the one facing the target leads a touch. Short and crisp */
.ui-segc__pill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 100%;
  z-index: 0;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-segc-fill);
  opacity: 0;
  pointer-events: none;
  transition: left 200ms var(--ui-segc-ease), right 200ms var(--ui-segc-ease), scale 120ms var(--ui-segc-ease), opacity 120ms ease;
}
.ui-segc__pill[data-dir="right"] { transition-duration: 220ms, 160ms, 120ms, 120ms; }
.ui-segc__pill[data-dir="left"] { transition-duration: 160ms, 220ms, 120ms, 120ms; }
/* Press feedback: the indicator gives a little while held or dragged */
.ui-segc[data-pressed]:not([data-variant="underline"]) .ui-segc__pill { scale: 0.97; }

/* Buttons (default): separate chips with a hairline; the light-gray fill slides to the active one.
   The control reaches a few px past its box so focus rings are never clipped, and still lines up with its neighbours */
.ui-segc[data-variant="buttons"] { --ui-segc-pad: var(--ui-segc-ring); margin: calc(var(--ui-segc-ring) * -1); max-width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"][data-full] { width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"] .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="buttons"] .ui-segc__opt { box-shadow: inset 0 0 0 0.5px var(--ui-segc-line); }
.ui-segc[data-variant="buttons"] .ui-segc__opt:focus-visible { outline-offset: 2px; }

/* Tray: a compact light-gray track with a white raised pill */
.ui-segc[data-variant="tray"] { background: var(--ui-segc-track); }
.ui-segc[data-variant="tray"] .ui-segc__opt { height: calc(var(--ui-segc-h) - var(--ui-segc-pad) * 2); }
.ui-segc[data-variant="tray"] .ui-segc__pill { background: var(--ui-segc-card); box-shadow: var(--ui-segc-card-shadow); }

/* Underline: text tabs on a hairline */
.ui-segc[data-variant="underline"] { --ui-segc-px: 2px; --ui-segc-gap: 20px; border-radius: 0; box-shadow: inset 0 -0.5px 0 var(--ui-segc-line); }
.ui-segc[data-variant="underline"] .ui-segc__scroller { padding: 0; }
.ui-segc[data-variant="underline"]:not([data-full]) .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="underline"][data-full] { --ui-segc-px: 10px; }
.ui-segc[data-variant="underline"] .ui-segc__opt { height: calc(var(--ui-segc-h) + 6px); }
.ui-segc[data-variant="underline"] .ui-segc__opt:focus-visible { outline-offset: -2px; }
.ui-segc[data-variant="underline"] .ui-segc__pill { top: auto; height: 1.5px; border-radius: 1.5px 1.5px 0 0; background: var(--ui-segc-ink); }
@media (hover: hover) {
  .ui-segc[data-variant="underline"] .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: transparent; color: var(--ui-segc-hover-text); }
}

@keyframes ui-segc-in { from { opacity: 0; transform: translateY(2px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Touch screens: every option at least 40px tall */
@media (hover: none) and (pointer: coarse) {
  .ui-segc[data-size] { --ui-segc-h: 40px; }
  .ui-segc[data-size="lg"] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="tray"][data-size] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="underline"] .ui-segc__opt { height: var(--ui-segc-h); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-segc *, .ui-segc *::before, .ui-segc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-segc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-segc-hover-text: rgba(255, 255, 255, 0.78);
  --ui-segc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-segc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-segc-fill: rgba(255, 255, 255, 0.08);
  --ui-segc-track: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-segc-card: var(--aui-surface, #2c2c2f);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-segc-accent: var(--aui-blue, #4fb0fe);
  --ui-segc-accent-soft: rgba(77, 141, 255, 0.14);
  --ui-segc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-segc__icon { color: var(--aui-muted, rgba(255, 255, 255, 0.46)); }
:where(.dark, [data-theme="dark"]) .ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
`;async function be(e,t={}){let a=await fetch(e,{...t,headers:{"Content-Type":"application/json",...t.headers||{}}}),n=await a.json().catch(()=>({}));if(!a.ok)throw a.status===401&&!window.location.pathname.startsWith("/reins/login")?(window.location.href=`/reins/login?next=${encodeURIComponent(window.location.pathname)}`,new Error("\u9700\u8981 Access Key \u9274\u6743")):new Error(n.error||`\u8BF7\u6C42\u5931\u8D25 (${a.status})`);return n}async function mc(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let a=document.execCommand("copy");return document.body.removeChild(t),a}}function rh(){try{let a=localStorage.getItem("t3-reins-theme");if(a==="dark"||a==="light")return gc(a),a}catch{}let t=typeof window<"u"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light";return gc(t),t}function gc(e){let t=document.documentElement;e==="dark"?(t.classList.add("dark"),t.setAttribute("data-theme","dark")):(t.classList.remove("dark"),t.setAttribute("data-theme","light"));try{localStorage.setItem("t3-reins-theme",e)}catch{}}var hc=G(Je(),1),Xn=G(ie(),1),b1=1,bl=[],Nd=new Set;function zd(){for(let e of Nd)e()}function kd(e){bl=bl.filter(t=>t.id!==e),zd()}function Ed(e,t,a){let n=b1++,l=a?.duration??3600;return bl=[...bl.slice(-3),{id:n,tone:e,title:t,description:a?.description,duration:l}],zd(),l>0&&Number.isFinite(l)&&window.setTimeout(()=>kd(n),l),n}var K=Object.assign((e,t)=>Ed("default",e,t),{success:(e,t)=>Ed("success",e,t),error:(e,t)=>Ed("error",e,t),dismiss:e=>{e===void 0?(bl=[],zd()):kd(e)}}),y1={default:"#3b82f6",success:"#22c55e",error:"#ef4444"};function sh({position:e="bottom-right"}){let[,t]=(0,hc.useState)(0);return(0,hc.useEffect)(()=>{let a=()=>t(n=>n+1);return Nd.add(a),()=>{Nd.delete(a)}},[]),bl.length===0?null:(0,Xn.jsx)("div",{"data-position":e,role:"status","aria-live":"polite",style:{position:"fixed",right:20,bottom:20,zIndex:80,display:"flex",flexDirection:"column",gap:8,width:"min(360px, calc(100vw - 32px))",pointerEvents:"none"},children:bl.map(a=>(0,Xn.jsxs)("div",{onClick:()=>kd(a.id),style:{pointerEvents:"auto",cursor:"pointer",display:"flex",alignItems:"flex-start",gap:10,padding:"11px 14px",borderRadius:"var(--aui-radius)",background:"var(--reins-shot-bg)",color:"var(--reins-ink)",border:"1px solid var(--reins-border)",boxShadow:"0 10px 28px rgba(15, 23, 42, 0.16)",fontSize:13.5,lineHeight:1.45},children:[(0,Xn.jsx)("span",{"aria-hidden":"true",style:{width:8,height:8,borderRadius:"50%",marginTop:6,flexShrink:0,background:y1[a.tone]}}),(0,Xn.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,Xn.jsx)("div",{style:{fontWeight:600},children:a.title}),a.description&&(0,Xn.jsx)("div",{style:{fontSize:12.5,color:"var(--reins-muted)",marginTop:2},children:a.description})]})]},a.id))})}function dh(){try{let a=localStorage.getItem("t3-reins-lang");if(a==="en"||a==="zh")return vc(a),a}catch{}let t=(typeof navigator<"u"?(navigator.language||"").toLowerCase():"zh").startsWith("zh")?"zh":"en";return vc(t),t}function vc(e){if(!(typeof document>"u")){document.documentElement.lang=e==="en"?"en":"zh-CN",window.location.pathname.startsWith("/reins/login")?document.title=e==="en"?"T3 Reins \xB7 Access Key Gate":"T3 Reins \xB7 \u8BBF\u95EE\u5BC6\u94A5\u9A8C\u8BC1":document.title=e==="en"?"T3 Reins \xB7 Control Plane":"T3 Reins \xB7 \u63A7\u5236\u4E2D\u5FC3";try{localStorage.setItem("t3-reins-lang",e)}catch{}}}function qt(e,t){return`/reins/assets/guides/${e}-${t}.png`}var wt={zh:{brandRole:"\u63A7\u5236\u4E2D\u5FC3",light:"\u6D45\u8272",dark:"\u6DF1\u8272",openT3:"\u6253\u5F00 T3 Code \u2197",syncError:"\u540C\u6B65\u72B6\u6001\u5931\u8D25",loadProblem:"\u52A0\u8F7D\u72B6\u6001\u9047\u5230\u95EE\u9898\uFF1A",pills:{t3Connected:"T3 Code: \u5DF2\u8FDE\u63A5",t3Pending:"T3 Code: \u5F85\u914D\u5BF9",t3Missing:"T3 Code: \u672A\u53D1\u73B0",tunnelOnline:"\u96A7\u9053: \u5728\u7EBF",tunnelPrefix:"\u96A7\u9053: ",tunnelOff:"\u5173\u95ED",akOn:"\u5BC6\u94A5\u9501: \u5DF2\u542F\u7528",akOff:"\u5BC6\u94A5\u9501: \u672A\u542F\u7528",svcRunning:"\u5E38\u9A7B: \u8FD0\u884C\u4E2D",svcStopped:"\u5E38\u9A7B: \u672A\u8FD0\u884C"},tabs:{bind:"\u5DE5\u4F5C\u7AD9\u8FDE\u63A5",tunnel:"\u96A7\u9053\u4E0E\u9274\u6743",entries:"\u591A\u6E20\u9053\u63A5\u5165",doctor:"\u5E38\u9A7B\u4E0E\u8BCA\u65AD"},nav:{sectionLabel:"\u63A7\u5236\u9762\u677F",bind:"\u5DE5\u4F5C\u7AD9\u8FDE\u63A5",bindSub:"\u672C\u5730 T3 Code WS RPC \u914D\u5BF9\u4E0E\u5DE5\u4F5C\u533A\u540C\u6B65",tunnel:"\u96A7\u9053\u4E0E\u9274\u6743",tunnelSub:"Cloudflare \u516C\u7F51\u5165\u53E3\u3001\u5BC6\u94A5\u9501\u4E0E\u79FB\u52A8\u7AEF\u76F4\u8FDE",entries:"\u591A\u6E20\u9053\u63A5\u5165",entriesSub:"\u98DE\u4E66 / Webhook / Telegram / Slack \u7EDF\u4E00\u8DEF\u7531",doctor:"\u5E38\u9A7B\u4E0E\u8BCA\u65AD",doctorSub:"\u7CFB\u7EDF\u7EA7\u540E\u53F0\u5B88\u62A4\u3001\u5065\u5EB7\u68C0\u67E5\u4E0E\u8FD0\u884C\u65E5\u5FD7"},telemetry:{title:"\u5B9E\u65F6\u72B6\u6001",rpc:"T3 RPC",tunnel:"\u516C\u7F51\u96A7\u9053",keyGate:"\u8BBF\u95EE\u5BC6\u94A5",daemon:"\u540E\u53F0\u5E38\u9A7B",on:"\u5DF2\u5F00\u542F",off:"\u672A\u5F00\u542F",live:"\u5728\u7EBF",local:"\u4EC5\u672C\u5730",paired:"\u5DF2\u8FDE\u63A5",unpaired:"\u5F85\u914D\u5BF9",missing:"\u672A\u53D1\u73B0"},toolbar:{showGuide:"\u56FE\u6587\u6307\u5F15",hideGuide:"\u6536\u8D77\u6307\u5F15",refresh:"\u5237\u65B0",refreshedToast:"\u72B6\u6001\u5DF2\u540C\u6B65",openPublic:"\u6253\u5F00\u516C\u7F51\u5165\u53E3 \u2197",copyUrl:"\u590D\u5236\u5730\u5740",copiedUrl:"\u5DF2\u590D\u5236\u516C\u7F51\u5730\u5740"},login:{title:"\u89E3\u9501\u8FDC\u7A0B\u8BBF\u95EE",desc:"\u8F93\u5165\u672C\u673A T3 Reins \u8BBE\u7F6E\u7684 Access Key \u5373\u53EF\u8FDB\u5165 T3 Code\u3002",gateBadge:"T3 Reins Remote Gate",disabledBadge:"\u5BC6\u94A5\u5C1A\u672A\u542F\u7528",label:"Access Key",emptyErr:"\u8BF7\u8F93\u5165 Access Key",invalidErr:"\u5BC6\u94A5\u65E0\u6548",submit:"\u9A8C\u8BC1\u5E76\u8FDB\u5165 T3 Code",okToast:"\u9A8C\u8BC1\u901A\u8FC7\uFF0C\u6B63\u5728\u8FDB\u5165 T3 Code",failToast:"\u9A8C\u8BC1\u5931\u8D25",footLeft:"SuperAgent \u8FDC\u7A0B\u7F51\u5173 \xB7 \u9274\u6743\u5165\u53E3",footLink:"\u63A7\u5236\u9762\u677F \u2192"},guide:{zoomHint:"\u70B9\u51FB\u67E5\u770B\u5927\u56FE",zoomAria:"\u653E\u5927\u67E5\u770B\u622A\u56FE\uFF1A",switchAria:"\u6B65\u9AA4\u5207\u6362",collapseBtn:"\u6536\u8D77\u6307\u5F15",expandBtn:"\u5C55\u5F00\u56FE\u6587\u6307\u5F15",collapsedHint:"\u5185\u542B\u5B9E\u666F\u622A\u56FE\u3001\u6279\u91CF\u6743\u9650 JSON \u4E0E\u4E00\u952E AI \u914D\u7F6E\u6307\u4EE4"},connect:{statusTitle:"T3 Code \u8FD0\u884C\u65F6\u8FDE\u63A5",statusDesc:"\u53EA\u8BFB\u63A2\u6D4B ~/.t3/userdata \u672C\u5730\u5B9E\u4F8B\uFF0C\u901A\u8FC7 WS RPC \u5B9E\u65F6\u8C03\u5EA6\u4EFB\u52A1\uFF0C\u4E0D\u6539\u52A8\u5BBF\u4E3B\u6E90\u7801\u4E0E\u6570\u636E\u5E93\u3002",probingPhases:["\u63A2\u6D4B\u672C\u673A\u670D\u52A1","\u8FDE\u63A5 WS RPC"],connected:"\u5DF2\u8FDE\u63A5",pendingPair:"\u5F85\u914D\u5BF9",notFound:"\u672A\u53D1\u73B0",endpointLabel:"\u5F53\u524D\u63A5\u5165\u5730\u5740",noInstance:"\u6682\u672A\u53D1\u73B0\u8FD0\u884C\u4E2D\u7684 T3 Code \u5B9E\u4F8B",versionPid:"\u7248\u672C / PID",authState:"\u9274\u6743\u72B6\u6001",paired:"\u5DF2\u914D\u5BF9\u6388\u6743",unpaired:"\u672A\u914D\u5BF9",hintPrefix:"\u63D0\u793A\uFF1A",wsSynced:"WS RPC \u5B9E\u65F6\u540C\u6B65\u4E2D",refresh:"\u5237\u65B0\u72B6\u6001",clearCreds:"\u6E05\u9664\u51ED\u636E",clearTitle:"\u6E05\u9664\u5DF2\u4FDD\u5B58\u7684\u914D\u5BF9\u51ED\u636E\uFF1F",clearDesc:"\u6E05\u9664\u540E\u9700\u91CD\u65B0\u7C98\u8D34 T3 Code \u914D\u5BF9\u94FE\u63A5\u624D\u80FD\u6062\u590D\u591A\u6E20\u9053\u63A5\u5165\u8C03\u5EA6\u3002",confirmClear:"\u786E\u8BA4\u6E05\u9664",cancel:"\u53D6\u6D88",clearedToast:"\u5DF2\u6E05\u9664 T3 Code \u914D\u5BF9\u51ED\u636E",pairTitle:"\u7ED1\u5B9A / \u7C98\u8D34\u914D\u5BF9\u94FE\u63A5",pairDesc:"\u7C98\u8D34\u4E00\u6B21\u914D\u5BF9\u94FE\u63A5\uFF0C\u5373\u53EF\u542F\u7528\u96A7\u9053\u900F\u4F20\u4E0E SuperAgent \u591A\u6E20\u9053\u8C03\u5EA6\u3002",pairLabel:"\u914D\u5BF9\u94FE\u63A5\u6216 Token",pairEmptyToast:"\u8BF7\u5148\u7C98\u8D34\u914D\u5BF9\u94FE\u63A5\u6216 Token",pairOkToast:"\u5DF2\u914D\u5BF9\u672C\u5730 T3 Code",pairFailToast:"\u914D\u5BF9\u5931\u8D25",manualOriginLabel:"\u624B\u52A8\u6307\u5B9A T3 Code \u5730\u5740",manualOriginDesc:"\u901A\u5E38\u81EA\u52A8\u8BC6\u522B\u5373\u53EF\uFF0C\u4EC5\u591A\u5F00\u6216\u81EA\u5B9A\u4E49\u7AEF\u53E3\u65F6\u5F00\u542F",originLabel:"T3 Code Origin",credsNote:"\u51ED\u8BC1\u4EC5\u4FDD\u5B58\u5728\u672C\u673A ~/.t3-reins",pairSubmit:"\u7ACB\u5373\u914D\u5BF9\u8FDE\u63A5",guideTitle:"2 \u6B65\u5B8C\u6210\u914D\u5BF9\u5F15\u5BFC",guideDesc:"\u5BF9\u7167\u771F\u5B9E\u754C\u9762\u622A\u56FE\u70B9\u51FB\u4E00\u6B21\u5373\u53EF\u5B8C\u6210\u6388\u6743\u3002",guideStep1:"\u590D\u5236\u914D\u5BF9\u94FE\u63A5",guideStep1Cue:"\u6253\u5F00 T3 Code \u2192 Settings \u2192 Sharing & access \u2192 \u70B9\u51FB Create pairing link",guideStep1Alt:"T3 Code Settings Sharing & access \u771F\u5B9E\u754C\u9762\u622A\u56FE",guideStep1Action:"\u53BB T3 Code \u6253\u5F00\u8BBE\u7F6E \u2197",guideStep2:"\u7C98\u8D34\u5E76\u8FDE\u63A5",guideStep2Cue:"\u5C06\u590D\u5236\u7684\u94FE\u63A5\u7C98\u8D34\u5230\u4E0A\u65B9\u300C\u914D\u5BF9\u94FE\u63A5\u6216 Token\u300D\u6846\u5E76\u70B9\u51FB\u8FDE\u63A5",guideStep2Alt:"T3 Reins \u7C98\u8D34\u914D\u5BF9\u94FE\u63A5\u5B8C\u6210\u7ED1\u5B9A\u5B9E\u666F\u622A\u56FE",syncedTitle:"\u5DF2\u540C\u6B65\u5DE5\u4F5C\u533A\u4E0E\u5F15\u64CE",syncedDesc:"\u53EF\u4ECE\u4EFB\u610F\u6E20\u9053\u6216 Webhook \u8C03\u5EA6\u4EE5\u4E0B\u672C\u5730\u5DE5\u4F5C\u533A\u4E0E\u6267\u884C\u5F15\u64CE\uFF08Codex / Claude Code / Antigravity \u7B49\uFF09\u3002",workspacesHeading:"\u5DF2\u540C\u6B65\u5DE5\u4F5C\u533A",harnessesHeading:"Agent Harnesses / \u6A21\u578B\u5F15\u64CE",emptyTitle:"\u6682\u65E0\u5DF2\u540C\u6B65\u7684\u5DE5\u4F5C\u533A\u6216\u5F15\u64CE",emptyText:"\u5148\u542F\u52A8\u672C\u673A T3 Code \u5E76\u5B8C\u6210\u4E0A\u65B9\u914D\u5BF9\uFF0C\u9879\u76EE\u4E0E\u6A21\u578B\u4F1A\u81EA\u52A8\u540C\u6B65\u5230\u8FD9\u91CC\u3002"},tunnel:{modes:{offLabel:"\u5173\u95ED \xB7 \u4EC5\u672C\u673A\u8BBF\u95EE",offDesc:"\u4E0D\u66B4\u9732\u4EFB\u4F55\u516C\u7F51\u7AEF\u53E3",quickLabel:"Quick Tunnel \xB7 \u514D\u8D26\u53F7\u79D2\u542F",quickDesc:"\u751F\u6210\u4E34\u65F6 *.trycloudflare.com \u5730\u5740",namedLabel:"Named Tunnel \xB7 \u56FA\u5B9A\u81EA\u5B9A\u4E49\u57DF\u540D",namedDesc:"\u7ED1\u5B9A\u4F60\u81EA\u5DF1\u7684 Cloudflare \u57DF\u540D",externalLabel:"External URL \xB7 \u5DF2\u6709\u81EA\u5EFA\u53CD\u4EE3",externalDesc:"\u914D\u5408 Tailscale / Nginx / Caddy \u4F7F\u7528"},protocols:{autoLabel:"Auto\uFF08\u63A8\u8350\uFF09",autoDesc:"\u4F18\u5148 QUIC\uFF0C\u53D7\u963B\u81EA\u52A8\u5207 HTTP/2",http2Label:"HTTP/2",http2Desc:"UDP \u53D7\u9650\u65F6\u76F4\u63A5\u8D70 HTTP/2",quicLabel:"QUIC",quicDesc:"\u5F3A\u5236\u4F7F\u7528 QUIC"},title:"Cloudflare \u96A7\u9053",desc:"\u65E0\u9700\u516C\u7F51 IP\uFF0C\u5C06\u8FDC\u7A0B Web \u4E0E\u624B\u673A App \u8BF7\u6C42\u5B89\u5168\u900F\u4F20\u81F3\u672C\u673A\u3002",running:"\u8FD0\u884C\u4E2D",error:"\u5F02\u5E38",closed:"\u5DF2\u5173\u95ED",ready:"\u5C31\u7EEA",liveBannerBadge:"\u516C\u7F51\u5728\u7EBF",modeLabel:"\u96A7\u9053\u6A21\u5F0F",tokenLabel:"Tunnel Token",hostnameLabel:"\u7ED1\u5B9A\u81EA\u5B9A\u4E49\u57DF\u540D",hostnameHint:"\u63A8\u8350\u683C\u5F0F\uFF1At3-<\u8BBE\u5907\u540D>.\u4F60\u7684\u57DF\u540D\uFF08\u591A\u8BBE\u5907\u4E0D\u51B2\u7A81\uFF0C\u4E14\u76F4\u63A5\u517C\u5BB9 Cloudflare \u514D\u8D39 *.\u57DF\u540D SSL \u8BC1\u4E66\uFF09",externalLabel:"\u5916\u90E8\u53CD\u4EE3 HTTPS \u5730\u5740",protocolLabel:"\u4F20\u8F93\u534F\u8BAE",autoStartLabel:"\u542F\u52A8 T3 Reins \u65F6\u81EA\u52A8\u62C9\u8D77\u96A7\u9053",publicUrlLabel:"\u5F53\u524D\u516C\u7F51\u5165\u53E3",cfMissing:"\u672A\u68C0\u6D4B\u5230 cloudflared",save:"\u4FDD\u5B58",stop:"\u505C\u6B62\u96A7\u9053",start:"\u542F\u52A8\u96A7\u9053",checkBin:"\u68C0\u67E5\u4E8C\u8FDB\u5236",savedToast:"\u96A7\u9053\u914D\u7F6E\u5DF2\u4FDD\u5B58",saveFailToast:"\u4FDD\u5B58\u5931\u8D25",startedToast:"\u6B63\u5728\u62C9\u8D77 Cloudflare \u96A7\u9053",startFailToast:"\u542F\u52A8\u5931\u8D25",stoppedToast:"\u96A7\u9053\u5DF2\u505C\u6B62",cfReadyToast:"cloudflared \u5DF2\u5C31\u7EEA",installFailToast:"\u5B89\u88C5\u5931\u8D25",akTitle:"Access Key \u8FDC\u7A0B\u5BC6\u94A5\u9501",akDesc:"\u8FDC\u7A0B\u57DF\u540D\u8BBF\u5BA2\u987B\u9A8C\u8BC1\u5BC6\u94A5\uFF1B\u672C\u673A 127.0.0.1 \u514D\u5BC6\u76F4\u8FDE\u3002",akProtected:"\u4FDD\u62A4\u4E2D",akDisabled:"\u672A\u5F00\u542F",akEnableLabel:"\u542F\u7528\u516C\u7F51\u8BBF\u95EE\u5BC6\u94A5\u9A8C\u8BC1",akEnvDesc:"\u5F53\u524D\u7531\u73AF\u5883\u53D8\u91CF T3_REINS_ACCESS_KEY \u63A5\u7BA1",akGeneratedLabel:"\u65B0\u751F\u6210\u7684 Access Key\uFF08\u4EC5\u663E\u793A\u4E00\u6B21\uFF09",akCustomLabel:"\u8BBE\u7F6E\u81EA\u5B9A\u4E49\u5BC6\u7801\uFF08\u81F3\u5C11 8 \u4F4D\uFF09",akCustomPlaceholder:"\u8F93\u5165\u56FA\u5B9A\u8FDC\u7A0B\u5BC6\u7801",akGenBtn:"\u968F\u673A\u751F\u6210\u5BC6\u94A5",akSaveBtn:"\u4FDD\u5B58\u81EA\u5B9A\u4E49",akClearBtn:"\u6E05\u9664",akClearTitle:"\u786E\u8BA4\u6E05\u9664 Access Key\uFF1F",akClearDesc:"\u6E05\u9664\u540E\u82E5\u96A7\u9053\u4ECD\u5F00\u542F\uFF0C\u8FDC\u7A0B\u6D4F\u89C8\u5668\u5C06\u65E0\u9700\u5BC6\u7801\u5373\u53EF\u6253\u5F00\u9762\u677F\u3002",akClearedToast:"Access Key \u5DF2\u6E05\u9664",akGenToast:"\u5DF2\u751F\u6210\u5E76\u542F\u7528 Access Key",akCustomToast:"\u81EA\u5B9A\u4E49\u5BC6\u94A5\u5DF2\u542F\u7528",akToggleOn:"Access Key \u9501\u5DF2\u5F00\u542F",akToggleOff:"Access Key \u9501\u5DF2\u5173\u95ED",mobileTitle:"\u624B\u673A\u7AEF\u76F4\u8FDE\u914D\u5BF9",mobileDesc:"\u4E3A iOS / Android \u79FB\u52A8\u7AEF\u751F\u6210\u4E00\u6B21\u6027\u76F4\u8FDE\u914D\u5BF9\u94FE\u63A5\u3002",mobileLabel:"\u8BBE\u5907\u5907\u6CE8\u540D",mobilePairUrl:"\u914D\u5BF9 URL",mobileNeedTunnel:"\u9700\u5148\u542F\u52A8\u516C\u7F51\u96A7\u9053",mobileGenBtn:"\u751F\u6210\u624B\u673A\u914D\u5BF9\u7801",mobileGenToast:"\u5DF2\u751F\u6210\u624B\u673A\u7AEF\u914D\u5BF9\u94FE\u63A5",mobileFailToast:"\u751F\u6210\u5931\u8D25",guideTitle:"\u96A7\u9053\u914D\u7F6E\u56FE\u6587\u6307\u5F15",guideDesc:"\u9009\u597D\u6A21\u5F0F\u540E\u5BF9\u7167\u771F\u5B9E\u622A\u56FE\u64CD\u4F5C\u5373\u53EF\u3002",guideModesAria:"\u96A7\u9053\u6559\u7A0B\u6A21\u5F0F",guideQuick:"Quick \u96F6\u914D\u7F6E",guideNamed:"Named \u56FA\u5B9A\u57DF\u540D",guideAi:"AI \u81EA\u52A8\u914D\u7F6E",qStep1:"\u5F00\u542F\u8BBF\u95EE\u5BC6\u94A5",qStep1Cue:"\u516C\u7F51\u7A7F\u900F\u524D\u5148\u70B9\u51FB\u53F3\u4FA7\u300C\u968F\u673A\u751F\u6210\u5BC6\u94A5\u300D\u5E76\u5F00\u542F\u9501\u5C4F\u4FDD\u62A4",qStep2:"\u9009\u62E9 Quick \u542F\u52A8",qStep2Cue:"\u6A21\u5F0F\u9009 Quick Tunnel \u2192 \u4FDD\u5B58\u5E76\u70B9\u51FB\u300C\u542F\u52A8\u96A7\u9053\u300D\uFF0C\u590D\u5236\u4E0A\u65B9\u516C\u7F51\u94FE\u63A5",nStep1:"Cloudflare \u5EFA\u96A7\u9053",nStep1Cue:"\u5728 Cloudflare Zero Trust \u521B\u5EFA\u96A7\u9053\u3001\u590D\u5236 Token \u5E76\u5C06 Public Hostname \u6307\u5411 127.0.0.1:18789",nStep1Btn:"\u6253\u5F00 Cloudflare \u2197",nStep2:"\u586B\u5165\u5E76\u540E\u53F0\u4FDD\u6D3B",nStep2Cue:"\u56DE\u5230\u672C\u9875\u6A21\u5F0F\u9009 Named Tunnel\uFF0C\u7C98\u8D34 Token \u4E0E\u57DF\u540D\u540E\u70B9\u51FB\u300C\u542F\u52A8\u96A7\u9053\u300D",aStep1:"\u4E00\u952E\u8BA9 AI \u914D\u7F6E",aStep1Cue:"\u590D\u5236\u4E0B\u65B9\u6307\u4EE4\u4EA4\u7ED9\u4EFB\u610F AI Agent\uFF0C\u53EA\u9700\u5728\u6D4F\u89C8\u5668\u6388\u6743\u4E00\u6B21\u57DF\u540D\u5373\u53EF\u8DD1\u901A",aStep1Btn:"\u67E5\u770B\u5E76\u590D\u5236 AI \u6307\u4EE4",promptModalTitle:"Cloudflare \u4E00\u952E AI \u914D\u7F6E\u6307\u4EE4",promptModalDesc:"\u590D\u5236\u540E\u53D1\u7ED9 Antigravity / Claude Code / Codex \u5373\u53EF\u81EA\u52A8\u8DD1\u901A\u3002",promptCopied:"\u5DF2\u590D\u5236 AI \u914D\u7F6E\u6307\u4EE4"},entries:{guideTitle:"SuperAgent \u591A\u6E20\u9053\u63A5\u5165\u5F15\u5BFC",guideDesc:"T3 Reins \u652F\u6301\u5C06\u98DE\u4E66\u3001Webhook\uFF08CI/\u544A\u8B66\uFF09\u3001Telegram\u3001Slack \u7B49\u591A\u8DEF\u8F93\u5165\u7EDF\u4E00\u8DEF\u7531\u81F3\u672C\u5730 T3 Code \u8C03\u5EA6\u6267\u884C\u3002",channelSwitchAria:"\u63A5\u5165\u6E20\u9053\u6559\u7A0B\u5207\u6362",channels:{feishu:"\u98DE\u4E66 / Lark",webhook:"Webhook (CI/\u544A\u8B66)",bots:"Telegram / Slack"},aiPromptBtn:"AI \u534F\u52A9\u6307\u4EE4",copyPermsBtn:"\u4E00\u952E\u590D\u5236\u98DE\u4E66\u6743\u9650 JSON",copiedPerms:"\u5DF2\u590D\u5236\u98DE\u4E66\u6743\u9650 JSON",fStep1:"\u521B\u5EFA\u673A\u5668\u4EBA",fStep1Cue:"\u98DE\u4E66\u5F00\u653E\u5E73\u53F0\u521B\u5EFA\u300C\u4F01\u4E1A\u81EA\u5EFA\u5E94\u7528\u300D\u5E76\u5F00\u542F\u673A\u5668\u4EBA\uFF0C\u5728\u51ED\u8BC1\u9875\u590D\u5236 App ID \u4E0E App Secret",fStep1Btn:"\u6253\u5F00\u98DE\u4E66\u5F00\u653E\u5E73\u53F0 \u2197",fStep2:"\u5728\u672C\u9875\u542F\u52A8",fStep2Cue:"\u5728\u4E0B\u65B9\u300C\u65B0\u5EFA\u63A5\u5165\u70B9\u300D\u9009\u98DE\u4E66/Lark\u3001\u5BFC\u5165\u6743\u9650\u540E\u5148\u70B9\u51FB\u300C\u542F\u52A8\u300D\uFF0C\u7B49\u72B6\u6001\u53D8\u4E3A\u5728\u7EBF\u957F\u8FDE\u63A5",fStep2Btn:"\u9884\u89C8\u6743\u9650 JSON",fStep3:"\u5F00\u542F\u957F\u8FDE\u63A5\u4E8B\u4EF6",fStep3Cue:"\u56DE\u5230\u98DE\u4E66\u300C\u4E8B\u4EF6\u4E0E\u56DE\u8C03\u300D\u2192 \u9009\u300C\u4F7F\u7528\u957F\u8FDE\u63A5\u63A5\u6536\u4E8B\u4EF6\u300D\u2192 \u4FDD\u5B58\u5E76\u6DFB\u52A0\u4EE5\u4E0B\u4E24\u9879\u8BA2\u9605",wStep1:"\u521B\u5EFA Webhook \u63A5\u5165\u70B9",wStep1Cue:"\u5728\u4E0B\u65B9\u9009 Generic Webhook\uFF0C\u914D\u7F6E\u6392\u67E5\u6307\u4EE4\u6A21\u677F\u4E0E\u81EA\u6CBB\u7EA7\u522B\uFF08analyze / hitl / auto\uFF09\u540E\u751F\u6210 Bearer Secret",wStep2:"\u5BF9\u63A5 GitHub Actions / Sentry",wStep2Cue:"\u5411\u751F\u6210\u7684 /api/hooks/entry/:id POST JSON \u8D1F\u8F7D\uFF0C\u7CFB\u7EDF\u81EA\u52A8\u9694\u79BB\u5916\u90E8\u8F93\u5165\u5E76\u89E6\u53D1\u5BF9\u5E94\u5F15\u64CE\u5206\u6790\u4FEE\u590D",wViewExampleBtn:"\u67E5\u770B curl \u8C03\u7528\u793A\u4F8B",bStep1:"\u914D\u7F6E Telegram Bot",bStep1Cue:"\u9009\u62E9 Telegram Bot \u63A5\u5165\u7C7B\u578B\uFF0C\u586B\u5165 BotFather Token \u4E0E Allowed Chat IDs \u767D\u540D\u5355\u5373\u53EF\u6302\u8F7D\u5165\u53E3",bStep2:"\u914D\u7F6E Slack App",bStep2Cue:"\u9009\u62E9 Slack App \u63A5\u5165\u7C7B\u578B\uFF0C\u586B\u5165 Bot Token \u4E0E Signing Secret \u540E\u5C06\u9891\u9053\u4E8B\u4EF6\u8DEF\u7531\u5230\u6307\u5B9A\u5DE5\u4F5C\u533A",newTitle:"\u65B0\u5EFA SuperAgent \u63A5\u5165\u70B9",newDesc:"\u6309 Schema \u6302\u8F7D\u98DE\u4E66\u3001\u901A\u7528 Webhook\uFF08CI/\u544A\u8B66\uFF09\u3001Telegram \u6216 Slack \u7B49\u89E6\u53D1\u6E20\u9053\u3002",kindLabel:"\u63A5\u5165\u70B9\u7C7B\u578B",nameLabel:"\u663E\u793A\u540D\u79F0",namePlaceholder:"\u4F8B\u5982\uFF1A\u56E2\u961F\u7814\u53D1\u52A9\u624B / GitHub CI \u81EA\u52A8\u6392\u67E5",projectLabel:"\u9ED8\u8BA4\u7ED1\u5B9A\u9879\u76EE",projectAuto:"\u81EA\u52A8\u5339\u914D\u9996\u4E2A\u9879\u76EE",providerLabel:"\u9ED8\u8BA4 Agent Harness",providerAuto:"\u81EA\u52A8\u9009\u62E9\u5C31\u7EEA\u5F15\u64CE",modelLabel:"\u9ED8\u8BA4\u6A21\u578B",modelOptional:!0,modelPlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u5F15\u64CE\u9ED8\u8BA4\u6A21\u578B",webhookSecretLabel:"Webhook Bearer Secret\uFF08\u4EC5\u663E\u793A\u4E00\u6B21\uFF09",secretNote:"\u654F\u611F\u51ED\u636E\u81EA\u52A8\u8131\u654F\u5B58\u50A8",createBtn:"\u521B\u5EFA\u63A5\u5165\u70B9",createdToast:"\u63A5\u5165\u70B9\u521B\u5EFA\u6210\u529F",createFailToast:"\u521B\u5EFA\u5931\u8D25",listTitle:"\u5DF2\u914D\u7F6E\u63A5\u5165\u70B9",listDesc:"\u7EDF\u4E00\u7BA1\u7406\u6240\u6709\u5728\u7EBF\u6D88\u606F\u4E0E\u4E8B\u4EF6\u63A5\u5165\u70B9\uFF0C\u652F\u6301\u8DEF\u7531\u6F14\u7EC3\u4E0E\u6295\u9012\u8FFD\u8E2A\u3002",emptyTitle:"\u8FD8\u6CA1\u6709\u63A5\u5165\u70B9",emptyText:"\u5728\u76F8\u90BB\u5361\u7247\u4E2D\u9009\u62E9\u4EFB\u610F\u6E20\u9053\u7C7B\u578B\u521B\u5EFA\u540E\uFF0C\u5373\u53EF\u5728\u6B64\u7EDF\u4E00\u542F\u505C\u4E0E\u6A21\u62DF\u68C0\u67E5\u3002",stop:"\u505C\u6B62",start:"\u542F\u52A8",stoppedToast:"\u63A5\u5165\u70B9\u5DF2\u505C\u6B62",startedToast:"\u63A5\u5165\u70B9\u5DF2\u542F\u52A8",inspectBtn:"\u68C0\u67E5 / \u6A21\u62DF",deleteBtn:"\u5220\u9664",deleteTitle:"\u5220\u9664\u6B64\u63A5\u5165\u70B9\uFF1F",deleteDescPrefix:"\u786E\u5B9A\u5220\u9664\u300C",deleteDescSuffix:"\u300D\u5417\uFF1F\u5220\u9664\u540E\u5BF9\u5E94\u7684\u957F\u8FDE\u63A5\u4E0E Webhook \u5730\u5740\u5C06\u7ACB\u5373\u5931\u6548\u3002",deletedToast:"\u5DF2\u5220\u9664\u63A5\u5165\u70B9",confirmDelete:"\u786E\u8BA4\u5220\u9664",inspectPrefix:"\u63A5\u5165\u70B9\u68C0\u67E5 \xB7 ",inspectDesc:"\u6F14\u7EC3\u6307\u4EE4\u8DEF\u7531\u8BA1\u5212\u3001\u5361\u7247\u7ED3\u6784\u4E0E\u6700\u8FD1\u89E6\u53D1\u6295\u9012\u8BB0\u5F55\u3002",simPlaceholder:"/reins help",runSimBtn:"\u8FD0\u884C\u6A21\u62DF",permsModalTitle:"\u98DE\u4E66\u6743\u9650 JSON \u4E0E\u6307\u4EE4\u901F\u67E5",permsModalDesc:"\u5728\u98DE\u4E66\u300C\u6743\u9650\u7BA1\u7406 \u2192 \u6279\u91CF\u5BFC\u5165/\u5BFC\u51FA\u6743\u9650\u300D\u4E00\u952E\u7C98\u8D34\u4F7F\u7528\u3002",webhookModalTitle:"Webhook \u8C03\u7528\u4E0E\u9694\u79BB\u793A\u4F8B",webhookModalDesc:"\u5916\u90E8\u8D1F\u8F7D\u4F1A\u88AB\u81EA\u52A8\u5305\u88F9\u5728 <EXTERNAL_MATERIALS> \u4E2D\uFF0C\u786E\u4FDD\u6307\u4EE4\u8FB9\u754C\u5B89\u5168\u3002",promptModalTitle:"\u98DE\u4E66\u914D\u7F6E AI \u534F\u52A9\u6307\u4EE4",promptModalDesc:"\u590D\u5236\u540E\u4EA4\u7ED9\u4EFB\u610F Coding Agent \u81EA\u52A8\u6838\u5BF9\u63A5\u5165\u70B9\u3002",copiedPrompt:"\u5DF2\u590D\u5236\u98DE\u4E66 AI \u534F\u52A9\u6307\u4EE4"},doctor:{healthTitle:"\u7EC4\u4EF6\u5065\u5EB7\u8BCA\u65AD",healthDesc:"\u5B9E\u65F6\u68C0\u67E5\u672C\u5730\u7F51\u5173\u3001T3 Code WS RPC\u3001\u516C\u7F51\u96A7\u9053\u3001\u5BC6\u94A5\u9501\u4E0E\u591A\u6E20\u9053\u63A5\u5165\u70B9\u3002",recheck:"\u91CD\u65B0\u68C0\u6D4B",recheckToast:"\u8BCA\u65AD\u5DF2\u5237\u65B0",proxyLabel:"\u672C\u5730\u7F51\u5173\u5730\u5740",proxyOnline:"\u5728\u7EBF\u76D1\u542C",rpcLabel:"T3 Code WS RPC",rpcMissing:"\u672A\u53D1\u73B0",rpcConnected:"\u5DF2\u8FDE\u63A5",rpcDisconnected:"\u672A\u8FDE\u63A5",tunnelLabel:"Cloudflare \u96A7\u9053",tunnelLocalOnly:"\u4EC5\u672C\u5730\u8BBF\u95EE",akEntriesLabel:"\u5BC6\u94A5\u9501 & \u5728\u7EBF\u63A5\u5165\u70B9",onlinePrefix:"\u5728\u7EBF\u63A5\u5165\u70B9 ",akOn:"Access Key \u5DF2\u5F00\u542F",akOff:"Access Key \u672A\u5F00\u542F",daemonTitle:"\u7CFB\u7EDF\u5E38\u9A7B\u5B88\u62A4\u670D\u52A1",daemonDesc:"\u6CE8\u518C\u4E3A macOS launchd / Linux systemd / Windows \u8BA1\u5212\u4EFB\u52A1\uFF0C\u5F00\u673A\u81EA\u542F\u3001\u5D29\u6E83\u81EA\u52A8\u62C9\u8D77\u3002",svcRunning:"\u8FD0\u884C\u4E2D",svcInstalled:"\u5DF2\u5B89\u88C5\u672A\u8FD0\u884C",svcUninstalled:"\u672A\u5B89\u88C5",svcManager:"\u670D\u52A1\u7BA1\u7406\u5668",svcPid:"\u8FDB\u7A0B PID",svcCli:"\u5168\u5C40 CLI",svcCliMissing:"\u672A\u94FE\u63A5",installBtn:"\u5B89\u88C5\u5E76\u542F\u7528\u5F00\u673A\u5E38\u9A7B",restartBtn:"\u91CD\u542F\u670D\u52A1",logsBtn:"\u5237\u65B0\u65E5\u5FD7",uninstallBtn:"\u5378\u8F7D\u670D\u52A1",uninstallTitle:"\u505C\u6B62\u5E76\u5378\u8F7D\u540E\u53F0\u5E38\u9A7B\u670D\u52A1\uFF1F",uninstallDesc:"\u5378\u8F7D\u540E T3 Reins \u5C06\u4E0D\u4F1A\u5728\u5F00\u673A\u65F6\u81EA\u52A8\u8FD0\u884C\u3002",uninstallConfirm:"\u786E\u8BA4\u5378\u8F7D",installToast:"\u5DF2\u6CE8\u518C\u5F00\u673A\u5E38\u9A7B\u670D\u52A1",restartToast:"\u6B63\u5728\u91CD\u542F\u540E\u53F0\u670D\u52A1",uninstallToast:"\u5DF2\u505C\u6B62\u5E76\u5378\u8F7D\u5E38\u9A7B\u670D\u52A1",logsCopied:"\u65E5\u5FD7\u5DF2\u590D\u5236",logsUpdated:"\u8FD0\u884C\u65E5\u5FD7\u5DF2\u5237\u65B0",logsInit:"\u70B9\u51FB\u300C\u5237\u65B0\u65E5\u5FD7\u300D\u52A0\u8F7D\u540E\u53F0\u8F93\u51FA..."}},en:{brandRole:"Control Plane",light:"Light",dark:"Dark",openT3:"Open T3 Code \u2197",syncError:"Failed to sync state",loadProblem:"Failed to load status: ",pills:{t3Connected:"T3 Code: Connected",t3Pending:"T3 Code: Needs Pairing",t3Missing:"T3 Code: Not Found",tunnelOnline:"Tunnel: Live",tunnelPrefix:"Tunnel: ",tunnelOff:"off",akOn:"Access Key: On",akOff:"Access Key: Off",svcRunning:"Daemon: Running",svcStopped:"Daemon: Stopped"},tabs:{bind:"Runtime",tunnel:"Tunnel & Auth",entries:"Channels",doctor:"Daemon & Logs"},nav:{sectionLabel:"Control Plane",bind:"Runtime",bindSub:"Local T3 Code WS RPC pairing and workspace sync",tunnel:"Tunnel & Auth",tunnelSub:"Cloudflare public ingress, Access Key gate & mobile pairing",entries:"Channels",entriesSub:"Feishu/Lark, CI Webhooks, Telegram & Slack routing",doctor:"Daemon & Logs",doctorSub:"OS background service, diagnostics & runtime stdout"},telemetry:{title:"Telemetry",rpc:"T3 RPC",tunnel:"Tunnel",keyGate:"Key Gate",daemon:"Daemon",on:"On",off:"Off",live:"Live",local:"Local",paired:"Paired",unpaired:"Pending",missing:"Offline"},toolbar:{showGuide:"Setup Guide",hideGuide:"Hide Guide",refresh:"Refresh",refreshedToast:"State refreshed",openPublic:"Open Public URL \u2197",copyUrl:"Copy URL",copiedUrl:"Copied public URL"},login:{title:"Unlock Remote Access",desc:"Enter the Access Key configured on this T3 Reins host to open T3 Code.",gateBadge:"T3 Reins Remote Gate",disabledBadge:"Access Key Disabled",label:"Access Key",emptyErr:"Please enter your Access Key",invalidErr:"Invalid Access Key",submit:"Verify & Enter T3 Code",okToast:"Verified, redirecting to T3 Code",failToast:"Verification failed",footLeft:"SuperAgent Remote Gateway",footLink:"Control Plane \u2192"},guide:{zoomHint:"Click to expand",zoomAria:"Expand screenshot: ",switchAria:"Guide steps",collapseBtn:"Hide Guide",expandBtn:"Show Setup Guide",collapsedHint:"Includes real app screenshots, scopes JSON, and 1-click AI setup prompts"},connect:{statusTitle:"T3 Code Runtime Connection",statusDesc:"Discovers ~/.t3/userdata read-only and orchestrates workspaces over WS RPC without modifying T3 Code.",probingPhases:["Probing local runtime","Connecting WS RPC"],connected:"Connected",pendingPair:"Needs Pairing",notFound:"Not Found",endpointLabel:"Active Endpoint",noInstance:"No running local T3 Code instance detected",versionPid:"Version / PID",authState:"Authorization",paired:"Paired",unpaired:"Not Paired",hintPrefix:"Note: ",wsSynced:"WS RPC live sync active",refresh:"Refresh",clearCreds:"Clear Credentials",clearTitle:"Clear saved pairing credentials?",clearDesc:"You will need a fresh pairing link from T3 Code before tunnels or entry points can dispatch runs.",confirmClear:"Clear Credentials",cancel:"Cancel",clearedToast:"Cleared T3 Code pairing credentials",pairTitle:"Pair Local T3 Code",pairDesc:"Paste a one-time pairing URL once to authorize remote tunnels and SuperAgent entry points.",pairLabel:"Pairing URL or Token",pairEmptyToast:"Paste a pairing URL or token first",pairOkToast:"Paired with local T3 Code",pairFailToast:"Pairing failed",manualOriginLabel:"Override T3 Code Origin",manualOriginDesc:"Auto-discovery works by default; toggle only for custom ports",originLabel:"T3 Code Origin",credsNote:"Credentials stay local in ~/.t3-reins",pairSubmit:"Pair & Connect",guideTitle:"2-Step Pairing Guide",guideDesc:"Follow the real captures below to grab your pairing link in seconds.",guideStep1:"Copy Pairing Link",guideStep1Cue:"Open T3 Code \u2192 Settings \u2192 Sharing & access \u2192 Create pairing link",guideStep1Alt:"Real screenshot of T3 Code Sharing & access settings",guideStep1Action:"Open T3 Code Settings \u2197",guideStep2:"Paste & Connect",guideStep2Cue:'Paste the link into "Pairing URL or Token" above and click Pair & Connect',guideStep2Alt:"Screenshot of pairing card in T3 Reins",syncedTitle:"Synced Workspaces & Harnesses",syncedDesc:"Any entry point can dispatch tasks to these workspaces and agent harnesses.",workspacesHeading:"Workspaces",harnessesHeading:"Agent Harnesses",emptyTitle:"No synced workspaces or harnesses yet",emptyText:"Start local T3 Code and complete pairing above to sync projects and providers."},tunnel:{modes:{offLabel:"Off \xB7 Localhost Only",offDesc:"Do not expose any public endpoint",quickLabel:"Quick Tunnel \xB7 Zero Config",quickDesc:"Spin up a temporary *.trycloudflare.com URL",namedLabel:"Named Tunnel \xB7 Custom Domain",namedDesc:"Bind your own permanent Cloudflare domain",externalLabel:"External URL \xB7 Self-Managed Proxy",externalDesc:"Use existing Tailscale Funnel / Nginx / Caddy"},protocols:{autoLabel:"Auto (Recommended)",autoDesc:"Prefer QUIC with automatic HTTP/2 fallback",http2Label:"HTTP/2",http2Desc:"Use HTTP/2 directly when UDP is blocked",quicLabel:"QUIC",quicDesc:"Force QUIC transport"},title:"Cloudflare Tunnel",desc:"Expose local T3 Code cleanly for remote browsers and mobile apps without opening firewall ports.",running:"Running",error:"Error",closed:"Off",ready:"Ready",liveBannerBadge:"PUBLIC LIVE",modeLabel:"Tunnel Mode",tokenLabel:"Tunnel Token",hostnameLabel:"Custom Hostname",hostnameHint:"Recommended: t3-<device>.your-domain.com (avoids multi-device collisions & works with free Cloudflare *.domain SSL)",externalLabel:"External HTTPS URL",protocolLabel:"Transport Protocol",autoStartLabel:"Auto-start tunnel when T3 Reins boots",publicUrlLabel:"Active Public URL",cfMissing:"cloudflared not installed",save:"Save",stop:"Stop Tunnel",start:"Start Tunnel",checkBin:"Check Binary",savedToast:"Tunnel configuration saved",saveFailToast:"Failed to save config",startedToast:"Starting Cloudflare tunnel",startFailToast:"Failed to start tunnel",stoppedToast:"Tunnel stopped",cfReadyToast:"cloudflared is ready",installFailToast:"Install check failed",akTitle:"Access Key Gate",akDesc:"Remote visitors must unlock with this key; 127.0.0.1 bypasses the lock.",akProtected:"Protected",akDisabled:"Off",akEnableLabel:"Require Access Key on public routes",akEnvDesc:"Managed via T3_REINS_ACCESS_KEY env override",akGeneratedLabel:"Generated Access Key (shown once)",akCustomLabel:"Custom Password (min 8 chars)",akCustomPlaceholder:"Enter custom remote password",akGenBtn:"Generate Random Key",akSaveBtn:"Save Custom",akClearBtn:"Clear",akClearTitle:"Clear Access Key?",akClearDesc:"If a public tunnel stays active, remote browsers can open the console without a key.",akClearedToast:"Access Key cleared",akGenToast:"Access Key generated & enabled",akCustomToast:"Custom Access Key enabled",akToggleOn:"Access Key gate enabled",akToggleOff:"Access Key gate disabled",mobileTitle:"Mobile Direct Pairing",mobileDesc:"Issue a one-time pairing link for iOS / Android DPoP clients.",mobileLabel:"Device Label",mobilePairUrl:"Pairing URL",mobileNeedTunnel:"Start a public tunnel first",mobileGenBtn:"Generate Mobile Link",mobileGenToast:"Generated mobile pairing link",mobileFailToast:"Failed to generate link",guideTitle:"Visual Tunnel Setup Guide",guideDesc:"Pick a mode and follow the real screenshots step by step.",guideModesAria:"Tunnel guide mode",guideQuick:"Quick Setup",guideNamed:"Custom Domain",guideAi:"AI Auto-Setup",qStep1:"Enable Access Key",qStep1Cue:"Generate an Access Key on the right card before opening a public tunnel",qStep2:"Launch Quick Tunnel",qStep2Cue:"Select Quick Tunnel -> Save -> Start Tunnel, then copy the generated HTTPS link",nStep1:"Create Cloudflare Tunnel",nStep1Cue:"In Cloudflare Zero Trust create a Cloudflared tunnel, copy token, and route HTTP to 127.0.0.1:18789",nStep1Btn:"Open Zero Trust \u2197",nStep2:"Save & Keep Alive",nStep2Cue:"Pick Named Tunnel in this card, paste your token & domain, and click Start Tunnel",aStep1:"1-Click AI Setup",aStep1Cue:"Copy the prompt below to any coding agent to configure cloudflared and DNS automatically",aStep1Btn:"Open AI Setup Prompt",promptModalTitle:"Cloudflare AI Setup Prompt",promptModalDesc:"Paste into Antigravity / Claude Code / Codex to automate setup.",promptCopied:"Copied AI setup prompt"},entries:{guideTitle:"SuperAgent Multi-Channel Entry Guide",guideDesc:"Route Feishu/Lark, CI/Alert Webhooks, Telegram, and Slack events into local T3 Code workspaces.",channelSwitchAria:"Entry channel guide",channels:{feishu:"Feishu / Lark",webhook:"Webhook (CI / Alerts)",bots:"Telegram / Slack"},aiPromptBtn:"AI Setup Prompt",copyPermsBtn:"Copy Feishu Scopes JSON",copiedPerms:"Copied Feishu scopes JSON",fStep1:"Create Bot App",fStep1Cue:"Create an enterprise app in Feishu/Lark Open Platform, enable Bot capability, and copy App ID & Secret",fStep1Btn:"Open Developer Console \u2197",fStep2:"Create & Start Here",fStep2Cue:"Create a Feishu entry below, import the permissions JSON in console, and click Start until connected",fStep2Btn:"View Scopes JSON",fStep3:"Enable Persistent Events",fStep3Cue:"In Events & Callbacks select Persistent connection, Save, and subscribe to these two keys",wStep1:"Create Webhook Entry",wStep1Cue:"Choose Generic Webhook below, configure template + autonomy (analyze / hitl / auto), and save the Bearer secret",wStep2:"Wire GitHub / Sentry",wStep2Cue:"POST JSON payloads to /api/hooks/entry/:id; external data is isolated inside <EXTERNAL_MATERIALS>",wViewExampleBtn:"View curl Example",bStep1:"Configure Telegram Bot",bStep1Cue:"Select Telegram Bot below, paste your BotFather token and Allowed Chat IDs to bind rooms to workspaces",bStep2:"Configure Slack App",bStep2Cue:"Select Slack App below, enter Bot Token & Signing Secret to route channel mentions to your agent",newTitle:"Create SuperAgent Entry Point",newDesc:"Attach Feishu/Lark, Generic Webhook (CI/Alerts), Telegram, or Slack triggers via schema.",kindLabel:"Channel Type",nameLabel:"Display Name",namePlaceholder:"e.g. Team Eng Bot / GitHub CI Auto-Triage",projectLabel:"Default Workspace",projectAuto:"Auto-match first project",providerLabel:"Default Agent Harness",providerAuto:"Auto-pick ready harness",modelLabel:"Default Model",modelOptional:!0,modelPlaceholder:"Leave blank for harness default",webhookSecretLabel:"Webhook Bearer Secret (shown once)",secretNote:"Secrets are redacted on storage",createBtn:"Create Entry Point",createdToast:"Entry point created",createFailToast:"Failed to create entry point",listTitle:"Configured Entry Points",listDesc:"Start, stop, inspect triggers, or dry-run Card 2.0 dispatch plans across all channels.",emptyTitle:"No entry points yet",emptyText:"Create a Feishu bot, Webhook, Telegram, or Slack channel in the adjacent panel to begin.",stop:"Stop",start:"Start",stoppedToast:"Entry point stopped",startedToast:"Entry point started",inspectBtn:"Inspect / Simulate",deleteBtn:"Delete",deleteTitle:"Delete this entry point?",deleteDescPrefix:'Delete "',deleteDescSuffix:'"? Its active connection and webhook URL will stop accepting events immediately.',deletedToast:"Entry point deleted",confirmDelete:"Delete",inspectPrefix:"Inspector \xB7 ",inspectDesc:"Dry-run routing plans, Card 2.0 payloads, and recent triggers.",simPlaceholder:"/reins help",runSimBtn:"Run Simulate",permsModalTitle:"Feishu Scopes JSON & Command Cheatsheet",permsModalDesc:"Paste under Permissions -> Batch Import in Feishu/Lark Open Platform.",webhookModalTitle:"Webhook Payload & Security Example",webhookModalDesc:"Incoming JSON is wrapped inside <EXTERNAL_MATERIALS> before dispatching to an agent.",promptModalTitle:"Feishu AI Setup Prompt",promptModalDesc:"Hand to any coding agent to verify scopes and persistent connection.",copiedPrompt:"Copied Feishu AI setup prompt"},doctor:{healthTitle:"System Diagnostics",healthDesc:"Live checks across local proxy, T3 Code WS RPC, Cloudflare tunnel, Access Key, and entry points.",recheck:"Re-check",recheckToast:"Diagnostics refreshed",proxyLabel:"Local Gateway",proxyOnline:"Listening",rpcLabel:"T3 Code WS RPC",rpcMissing:"Not Found",rpcConnected:"Connected",rpcDisconnected:"Disconnected",tunnelLabel:"Cloudflare Tunnel",tunnelLocalOnly:"Localhost Only",akEntriesLabel:"Access Key & Entries",onlinePrefix:"Active entries ",akOn:"Access Key On",akOff:"Access Key Off",daemonTitle:"Background System Daemon",daemonDesc:"Runs as macOS launchd, Linux systemd user unit, or Windows Scheduled Task with auto-start and crash recovery.",svcRunning:"Running",svcInstalled:"Installed (Stopped)",svcUninstalled:"Not Installed",svcManager:"Service Manager",svcPid:"Process PID",svcCli:"Global CLI",svcCliMissing:"Not linked",installBtn:"Install & Enable Auto-Start",restartBtn:"Restart Daemon",logsBtn:"Refresh Logs",uninstallBtn:"Uninstall",uninstallTitle:"Stop & uninstall background daemon?",uninstallDesc:"T3 Reins will no longer auto-start on login.",uninstallConfirm:"Uninstall",installToast:"Background daemon installed",restartToast:"Restarting daemon...",uninstallToast:"Daemon stopped and uninstalled",logsCopied:"Logs copied",logsUpdated:"Logs refreshed",logsInit:'Click "Refresh Logs" to inspect daemon stdout/stderr...'}}};var yi=G(Je(),1);var fh=G(Je(),1),jt=G(ie(),1);function Ke({tone:e="neutral",size:t="sm",dot:a,live:n,icon:l,count:i,max:u=99,className:o,children:c,...r}){let m=_1.includes(e)?e:"neutral",v=t==="md"?"md":"sm",d=typeof i=="number"&&Number.isFinite(i),p=d?null:n||a?"dot":l!=null&&l!==!1?"icon":null;return!d&&!p&&(c==null||c===!1||c==="")?null:(0,jt.jsxs)(jt.Fragment,{children:[(0,jt.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:C1}),(0,jt.jsxs)("span",{className:["ui-bdgc",o].filter(Boolean).join(" "),"data-tone":m,"data-size":v,"data-count":d?"":void 0,"data-lead":p??void 0,...r,children:[p==="dot"&&(0,jt.jsx)("span",{className:"ui-bdgc__dot","data-live":n?"":void 0,"aria-hidden":"true"}),p==="icon"&&(0,jt.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,jt.jsx)(T1,{icon:l})}),d?x1(i,u):(0,jt.jsx)("span",{className:"ui-bdgc__label",children:c})]})]})}var _1=["neutral","info","success","warning","danger","purple"],x1=(e,t)=>{let a=Math.max(0,Math.floor(e)),n=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),l=i=>new Intl.NumberFormat().format(i);return a>n?`${l(n)}+`:l(a)},S1=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function T1({icon:e}){return S1(e)?(0,jt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],l)=>(0,fh.createElement)(t,{...n,key:String(a??l),..."strokeWidth"in n?{strokeWidth:w1}:null}))}):(0,jt.jsx)(jt.Fragment,{children:e})}var w1=2,C1=`
/* Colors as variables \u2013 override them on .ui-bdgc (see Theming in the docs) */
.ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-bdgc-neutral-fg: rgba(0, 0, 0, 0.61);
  --ui-bdgc-neutral-dot: rgba(0, 0, 0, 0.3);
  --ui-bdgc-info-bg: var(--aui-info-soft, #008ff519);
  --ui-bdgc-info-fg: var(--aui-info, #006dcbf2);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00a43319);
  --ui-bdgc-success-fg: var(--aui-success, #007d2ee0);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #ff9c0029);
  --ui-bdgc-warning-fg: var(--aui-warning, #b25e00);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #f52b0018);
  --ui-bdgc-danger-fg: var(--aui-danger, #d72400da);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #a651f0) 11%, transparent);
  --ui-bdgc-purple-fg: #8a35d6;

  --bg: var(--ui-bdgc-neutral-bg);
  --fg: var(--ui-bdgc-neutral-fg);
  --dot: currentColor;
  --h: 18px;
  --pad: 6px;
  --lead: 4px;
  --mark: 12px;

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  max-width: 100%;
  height: var(--h);
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--bg);
  color: var(--fg);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-bdgc[data-size="md"] {
  --h: 20px;
  --pad: 7px;
  --lead: 5px;
  --mark: 13px;
  gap: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}
/* A dot or icon in front sits a little closer to the edge, so it looks as far in as the text on the other side */
.ui-bdgc[data-lead] {
  padding-inline-start: var(--lead);
}

.ui-bdgc[data-tone="neutral"] { --dot: var(--ui-bdgc-neutral-dot); }
.ui-bdgc[data-tone="info"] { --bg: var(--ui-bdgc-info-bg); --fg: var(--ui-bdgc-info-fg); }
.ui-bdgc[data-tone="success"] { --bg: var(--ui-bdgc-success-bg); --fg: var(--ui-bdgc-success-fg); }
.ui-bdgc[data-tone="warning"] { --bg: var(--ui-bdgc-warning-bg); --fg: var(--ui-bdgc-warning-fg); }
.ui-bdgc[data-tone="danger"] { --bg: var(--ui-bdgc-danger-bg); --fg: var(--ui-bdgc-danger-fg); }
.ui-bdgc[data-tone="purple"] { --bg: var(--ui-bdgc-purple-bg); --fg: var(--ui-bdgc-purple-fg); }

/* Long text ends in \u2026 instead of pushing the row wider */
.ui-bdgc__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-bdgc__dot {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  margin: 0 1px;
  border-radius: 50%;
  background: var(--dot);
}
/* Live: a soft halo grows out of the dot and fades, over and over */
.ui-bdgc__dot[data-live]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--dot);
  animation: ui-bdgc-live 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes ui-bdgc-live {
  0% { transform: scale(1); opacity: 0.5; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

.ui-bdgc__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--mark);
  height: var(--mark);
}
.ui-bdgc__icon > svg,
.ui-bdgc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* Count: round, at least as wide as it is high, the number centred */
.ui-bdgc[data-count] {
  justify-content: center;
  min-width: var(--h);
  padding: 0 5px;
  border-radius: 999px;
}

@media (prefers-reduced-motion: reduce) {
  .ui-bdgc__dot[data-live]::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-bdgc-neutral-fg: rgba(255, 255, 255, 0.62);
  --ui-bdgc-neutral-dot: rgba(255, 255, 255, 0.34);
  --ui-bdgc-info-bg: var(--aui-info-soft, #0077ff3a);
  --ui-bdgc-info-fg: var(--aui-info, #70b8ff);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00f04a1f);
  --ui-bdgc-success-fg: var(--aui-success, #5fc88a);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #fb6a0025);
  --ui-bdgc-warning-fg: var(--aui-warning, #ffb35c);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #ff35232b);
  --ui-bdgc-danger-fg: var(--aui-danger, #ff8a7a);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #b98af0) 16%, transparent);
  --ui-bdgc-purple-fg: #c9a2f5;
}
`;var Be=G(Je(),1),ze=G(ie(),1);function rn({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:l,description:i,size:u="md",width:o,initialFocus:c,contained:r,children:m,footer:v,closeOnBackdrop:d=!0,closeButton:p=!0,closeLabel:y="Close",...w}){let[b,f,s]=mh(e,t,a);return(0,ze.jsxs)(ze.Fragment,{children:[hh(n,b,f,s),(0,ze.jsx)(gh,{...w,open:b,onDismiss:()=>f(!1),title:l,description:i,size:u,width:o,initialFocus:c,contained:r,closeOnBackdrop:d,opener:s,close:p?{label:y,onClick:()=>f(!1)}:void 0,footer:v,children:m})]})}function Vn({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:l,description:i,size:u="sm",width:o,initialFocus:c,contained:r,children:m,confirmLabel:v="Confirm",cancelLabel:d="Cancel",onConfirm:p,onCancel:y,danger:w,...b}){let[f,s,g]=mh(e,t,a),[h,x]=(0,Be.useState)(!1),z=(0,Be.useRef)(null),S=()=>{h||(y?.(),s(!1))},E=async()=>{if(h)return;let A=p?.();if(!A||typeof A.then!="function")return s(!1);x(!0);try{await A,s(!1)}catch{}finally{x(!1)}};return(0,ze.jsxs)(ze.Fragment,{children:[hh(n,f,s,g),(0,ze.jsx)(gh,{...b,alert:!0,open:f,onDismiss:S,title:l,description:i,size:u,width:o,initialFocus:c??z,contained:r,closeOnBackdrop:!1,busy:h,opener:g,footer:(0,ze.jsxs)(ze.Fragment,{children:[(0,ze.jsx)("button",{ref:z,type:"button",className:"ui-dlgc__btn",disabled:h,onClick:S,children:d}),(0,ze.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":w?"danger":"primary","data-busy":h||void 0,"aria-disabled":h||void 0,onClick:E,children:[(0,ze.jsx)("span",{className:"ui-dlgc__btn-label",children:v}),h&&(0,ze.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:m})]})}var Ad=200;function gh({open:e,onDismiss:t,title:a,description:n,size:l="md",width:i,initialFocus:u,contained:o,closeOnBackdrop:c,opener:r,alert:m,busy:v,close:d,footer:p,children:y,className:w,style:b,...f}){let s=(0,Be.useId)(),g=`${s}-title`,h=`${s}-desc`,x=(0,Be.useRef)(null),z=(0,Be.useRef)(null),S=(0,Be.useRef)(t);S.current=t;let E=(0,Be.useRef)(v);E.current=v;let A=(0,Be.useRef)(e),[T,M]=(0,Be.useState)(e),[ae,Z]=(0,Be.useState)(!1),[ge,se]=(0,Be.useState)(e);e!==ge&&(se(e),e?(M(!0),Z(!1)):T&&Z(!0)),(0,Be.useEffect)(()=>{if(!ae)return;let X=window.setTimeout(()=>{M(!1),Z(!1)},ph()?0:Ad);return()=>window.clearTimeout(X)},[ae]),(0,Be.useLayoutEffect)(()=>{let X=x.current;if(!T||!X)return;let de=r.current??document.activeElement;r.current=null;let fe=!o;X.open||(fe?X.showModal():X.show()),fe&&z1(),(fe||!A.current)&&(u?.current??X.querySelector("[data-autofocus]")??Od(X.querySelector(".ui-dlgc__body"))??Od(X.querySelector(".ui-dlgc__foot"))??Od(X)??z.current)?.focus({preventScroll:!0}),A.current=!1;let H=$=>{$.preventDefault(),E.current||S.current()},q=()=>{if(!X.open){if(!E.current)return S.current();fe?X.showModal():X.show()}},qe=$=>{$.key==="Escape"&&($.stopPropagation(),!fe&&!$.defaultPrevented&&H($)),$.key==="Tab"&&!fe&&N1($,X)};return X.addEventListener("cancel",H),X.addEventListener("close",q),X.addEventListener("keydown",qe),()=>{X.removeEventListener("cancel",H),X.removeEventListener("close",q),X.removeEventListener("keydown",qe);let $=X.contains(document.activeElement);X.open&&X.close(),fe&&k1();let C=document.activeElement;de?.isConnected&&($||!C||C===document.body)&&de.focus({preventScroll:!0})}},[T]);let we=(0,Be.useRef)(!1),I=X=>{let de=we.current&&X.target===X.currentTarget;if(we.current=!1,!(!de||ae)){if(c&&!v)return S.current();ph()||z.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!T)return null;let ne=i!=null?{"--ui-dlgc-w":typeof i=="number"?`${i}px`:i}:void 0;return(0,ze.jsxs)("dialog",{...f,ref:x,className:["ui-dlgc",w].filter(Boolean).join(" "),style:b,role:m?"alertdialog":f.role,"aria-modal":o?!0:void 0,"aria-labelledby":g,"aria-describedby":bc(n)?h:f["aria-describedby"],"aria-busy":v||void 0,"data-contained":o||void 0,"data-leaving":ae||void 0,onPointerDown:X=>we.current=X.target===X.currentTarget,onClick:I,children:[(0,ze.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:O1}),(0,ze.jsxs)("div",{ref:z,className:"ui-dlgc__panel","data-size":l,"data-alert":m||void 0,tabIndex:-1,style:ne,children:[(0,ze.jsxs)("div",{className:"ui-dlgc__head",children:[(0,ze.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,ze.jsx)("h2",{className:"ui-dlgc__title",id:g,children:a}),bc(n)&&(0,ze.jsx)("p",{className:"ui-dlgc__desc",id:h,children:n})]}),d&&(0,ze.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":d.label,title:d.label,onClick:d.onClick,children:(0,ze.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,ze.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),bc(y)&&(0,ze.jsx)("div",{className:"ui-dlgc__body",children:y}),bc(p)&&(0,ze.jsx)("div",{className:"ui-dlgc__foot",children:p})]})]})}function mh(e,t,a){let[n,l]=(0,Be.useState)(t??!1),i=(0,Be.useRef)(null),u=e!==void 0,o=u?e:n;return[o,r=>{r!==o&&(u||l(r),a?.(r))},i]}function hh(e,t,a,n){return(0,Be.isValidElement)(e)?(0,Be.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:l=>{e.props.onClick?.(l),!l.defaultPrevented&&(n.current=l.currentTarget,a(!0))}}):null}var bc=e=>e!=null&&typeof e!="boolean"&&e!=="",ph=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,E1="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",vh=e=>e?[...e.querySelectorAll(E1)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],Od=e=>vh(e)[0]??null;function N1(e,t){let a=vh(t);if(!a.length)return e.preventDefault();let n=a[0],l=a[a.length-1],i=document.activeElement,u=!i||!a.includes(i);e.shiftKey&&(i===n||u)?(e.preventDefault(),l.focus()):!e.shiftKey&&(i===l||u)&&(e.preventDefault(),n.focus())}var Dd=0,Tu=null;function z1(){if(Dd++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;Tu={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function k1(){if(--Dd>0||!Tu)return;Dd=0;let e=document.documentElement;e.style.overflow=Tu.overflow,e.style.scrollbarGutter=Tu.gutter,Tu=null}var O1=`
/* Colors and motion as variables \u2013 override them on .ui-dlgc (see Theming in the docs) */
.ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.16);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dlgc-strong: var(--aui-ink, #000000);
  --ui-dlgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dlgc-text: rgba(0, 0, 0, 0.61);
  --ui-dlgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dlgc-line: var(--aui-border, rgba(0, 0, 0, 0.07));
  --ui-dlgc-wash: rgba(0, 0, 0, 0.04);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 24px 48px -12px rgba(0, 0, 0, 0.22), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dlgc-btn: var(--aui-surface, #ffffff);
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-dlgc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-dlgc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-dlgc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-dlgc-danger: var(--aui-danger, #c4320a);
  --ui-dlgc-danger-bg: rgba(240, 68, 56, 0.08);
  --ui-dlgc-danger-bg-hover: rgba(240, 68, 56, 0.13);
  --ui-dlgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dlgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* The layer: the whole window (or its frame when contained), dimmed, the card in the middle */
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 24px 16px;
  border: 0;
  background: var(--ui-dlgc-scrim);
  color: var(--ui-dlgc-ink);
  overflow: hidden;
  overscroll-behavior: contain;
  container: ui-dlgc / size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  -webkit-font-smoothing: antialiased;
  animation: ui-dlgc-scrim 180ms ease both;
}
.ui-dlgc:not([open]) { display: none; }
.ui-dlgc::backdrop { background: transparent; }
.ui-dlgc[data-contained] { position: absolute; z-index: 70; }
.ui-dlgc *, .ui-dlgc *::before, .ui-dlgc *::after { box-sizing: border-box; }

/* The card: white with a 0.5px edge and a soft drop; the header and the actions stay, the content scrolls */
.ui-dlgc__panel {
  --ui-dlgc-w: 480px;
  position: relative;
  display: flex;
  flex-direction: column;
  width: var(--ui-dlgc-w);
  max-width: 100%;
  max-height: 100%;
  min-height: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  background: var(--ui-dlgc-surface);
  box-shadow: var(--ui-dlgc-shadow);
  /* Normally only the content scrolls; when even the title and the actions don't fit (a short frame, a phone on its
     side) the whole card scrolls, so the actions stay reachable */
  overflow: hidden auto;
  animation: ui-dlgc-in 240ms var(--ui-dlgc-ease) both;
}
.ui-dlgc__panel[data-size="sm"] { --ui-dlgc-w: 400px; }
.ui-dlgc__panel[data-size="lg"] { --ui-dlgc-w: 720px; }
.ui-dlgc__panel:focus { outline: none; }

/* Title and quiet line; the \xD7 sits on the title's first line */
.ui-dlgc__head {
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: 12px;
  padding-block: 16px 0;
  padding-inline: 20px 12px;
}
.ui-dlgc__head:not(:has(.ui-dlgc__close)) { padding-inline-end: 20px; }
.ui-dlgc__head:last-child { padding-bottom: 20px; }
.ui-dlgc__panel[data-alert] .ui-dlgc__head { padding-top: 20px; }
.ui-dlgc__heading { display: grid; flex: 1; gap: 4px; min-width: 0; }
.ui-dlgc__title { margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; letter-spacing: -0.005em; color: var(--ui-dlgc-strong); overflow-wrap: anywhere; }
.ui-dlgc__desc { margin: 0; color: var(--ui-dlgc-text); overflow-wrap: anywhere; }

.ui-dlgc__close {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  margin: -3px 0 0;
  padding: 0;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: transparent;
  color: var(--ui-dlgc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease);
}
.ui-dlgc__close svg { display: block; width: 15px; height: 15px; }
.ui-dlgc__close:hover { background: var(--ui-dlgc-wash); color: var(--ui-dlgc-ink); }
.ui-dlgc__close:active { transform: scale(0.94); }

/*
 * The content scrolls between the fixed header and footer. A hairline shows at the top once it is scrolled and at
 * the bottom while there is more \u2013 drawn by covers that scroll along with the content, so no script is needed
 */
.ui-dlgc__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 20px 20px;
  overflow: auto;
  overscroll-behavior: contain;
  overflow-wrap: anywhere;
  background:
    linear-gradient(var(--ui-dlgc-surface) 0 0) top / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-surface) 0 0) bottom / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-line) 0 0) top / 100% 1px no-repeat scroll,
    linear-gradient(var(--ui-dlgc-line) 0 0) bottom / 100% 1px no-repeat scroll,
    var(--ui-dlgc-surface);
}

/* The actions, aligned to the end; they wrap onto a second line rather than squeezing */
.ui-dlgc__foot {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 16px 16px;
}
.ui-dlgc__body + .ui-dlgc__foot { padding-top: 0; }
.ui-dlgc__head + .ui-dlgc__foot { padding-top: 20px; }

/* AlertDialog's own two buttons \u2013 the clean Button's secondary, dark chip and red fill */
.ui-dlgc__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0 10px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-dlgc-btn);
  box-shadow: var(--ui-dlgc-btn-shadow);
  color: var(--ui-dlgc-strong);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, box-shadow 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease), opacity 140ms ease;
}
.ui-dlgc__btn:hover:not(:disabled) { box-shadow: var(--ui-dlgc-btn-shadow-hover); }
.ui-dlgc__btn[data-tone="primary"] { background: var(--ui-dlgc-solid); box-shadow: none; color: var(--ui-dlgc-on-solid); }
.ui-dlgc__btn[data-tone="primary"]:hover { background: var(--ui-dlgc-solid-hover); box-shadow: none; }
.ui-dlgc__btn[data-tone="danger"] { background: var(--ui-dlgc-danger-bg); box-shadow: none; color: var(--ui-dlgc-danger); }
.ui-dlgc__btn[data-tone="danger"]:hover { background: var(--ui-dlgc-danger-bg-hover); box-shadow: none; }
.ui-dlgc__btn:active:not(:disabled):not([data-busy]) { transform: scale(0.97); }
.ui-dlgc__btn:disabled { opacity: 0.4; cursor: default; }
.ui-dlgc__btn-label { overflow: hidden; text-overflow: ellipsis; }
/* Busy: the label keeps the width, a small arc turns in its place */
.ui-dlgc__btn[data-busy] { cursor: progress; }
.ui-dlgc__btn[data-busy] .ui-dlgc__btn-label { visibility: hidden; }
.ui-dlgc__spin {
  position: absolute;
  inset: 0;
  width: 14px;
  height: 14px;
  margin: auto;
  border: 1.5px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: ui-dlgc-turn 700ms linear infinite;
}

.ui-dlgc :is(.ui-dlgc__close, .ui-dlgc__btn):focus-visible {
  outline: 2px solid var(--ui-dlgc-focus);
  outline-offset: 2px;
}

/* The way out: the backdrop fades, the card shrinks a little as it goes */
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${Ad}ms ease both; }
.ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-out 150ms ease-in both; }

@keyframes ui-dlgc-scrim { from { background-color: transparent; } }
@keyframes ui-dlgc-scrim-out { to { background-color: transparent; } }
@keyframes ui-dlgc-in { from { opacity: 0; transform: translateY(6px) scale(0.97); } }
@keyframes ui-dlgc-out { to { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dlgc-sheet-in { from { transform: translateY(100%); } }
@keyframes ui-dlgc-sheet-out { to { transform: translateY(100%); } }
@keyframes ui-dlgc-turn { to { transform: rotate(1turn); } }

/*
 * Phones (or a narrow frame): a sheet from the bottom \u2013 full width, the actions within the thumb's reach and above
 * the home bar, the content scrolling under the title
 */
@container ui-dlgc (max-width: 520px) {
  .ui-dlgc__panel {
    /* Out over the layer's padding to the edges and the bottom; at least 40px of backdrop stay above it */
    width: calc(100% + 32px);
    max-width: none;
    max-height: calc(100% + 8px);
    margin: auto -16px -24px;
    border-end-start-radius: 0;
    border-end-end-radius: 0;
    animation: ui-dlgc-sheet-in 320ms var(--ui-dlgc-ease) both;
  }
  .ui-dlgc__foot, .ui-dlgc__head:last-child { padding-bottom: max(16px, env(safe-area-inset-bottom)); }
  .ui-dlgc__panel[data-alert] .ui-dlgc__btn { flex: 1 1 0; }
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${Ad}ms cubic-bezier(0.4, 0, 1, 1) both; }
}

/* Touch screens: bigger targets \u2013 the look stays */
@media (pointer: coarse) {
  .ui-dlgc__btn { height: 36px; padding: 0 14px; }
  .ui-dlgc__close { width: 32px; height: 32px; margin: -5px -2px 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dlgc, .ui-dlgc__panel, .ui-dlgc[data-leaving], .ui-dlgc[data-leaving] .ui-dlgc__panel { animation-duration: 1ms; }
  .ui-dlgc__spin { animation-duration: 1.6s; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.5);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-dlgc-strong: var(--aui-ink, #ffffff);
  --ui-dlgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dlgc-text: rgba(255, 255, 255, 0.62);
  --ui-dlgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-dlgc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dlgc-wash: rgba(255, 255, 255, 0.06);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 24px 48px -12px rgba(0, 0, 0, 0.6));
  --ui-dlgc-btn: #232326;
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.12)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.18)), 0 1px 3px rgba(0, 0, 0, 0.45);
  --ui-dlgc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-dlgc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-dlgc-on-solid: var(--aui-on-primary, #161618);
  --ui-dlgc-danger: var(--aui-danger, #ff8a7a);
  --ui-dlgc-danger-bg: rgba(255, 107, 95, 0.14);
  --ui-dlgc-danger-bg-hover: rgba(255, 107, 95, 0.2);
  --ui-dlgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}

/* Hover of the dark chip follows its fill \u2013 also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-dlgc { --ui-dlgc-solid-hover: color-mix(in srgb, var(--ui-dlgc-solid) 91%, transparent); }
}
`;var bh=G(Je(),1),At=G(ie(),1);function yc({title:e,text:t,action:a,icon:n=M1,bare:l,tall:i,className:u,...o}){return(0,At.jsxs)(At.Fragment,{children:[(0,At.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:B1}),(0,At.jsxs)("div",{className:["ui-estc",u].filter(Boolean).join(" "),"data-bare":l||void 0,"data-tall":i||void 0,...o,children:[n!=null&&n!==!1&&(0,At.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,At.jsx)(D1,{icon:n})}),(0,At.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,At.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,At.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var A1=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function D1({icon:e}){return A1(e)?(0,At.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],l)=>(0,bh.createElement)(t,{...n,key:String(a??l),..."strokeWidth"in n?{strokeWidth:R1}:null}))}):(0,At.jsx)(At.Fragment,{children:e})}var R1=1.9,Rd={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},M1=[["path",{d:"M8 17H16",...Rd}],["path",{d:"M8 13H12",...Rd}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Rd}]],B1=`
/* Colors as variables \u2013 override them on .ui-estc (see Theming in the docs) */
.ui-estc {
  --ui-estc-title: var(--aui-ink, #000000);
  --ui-estc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-estc-frame: rgba(0, 0, 0, 0.02);
  --ui-estc-line: var(--aui-border, rgba(0, 0, 0, 0.06));

  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 48px 24px 52px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-estc-frame);
  box-shadow: inset 0 0 0 0.5px var(--ui-estc-line);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: center;
  -webkit-font-smoothing: antialiased;
}
/* bare: no frame \u2013 the panel or page around it is the frame */
.ui-estc[data-bare] {
  padding: 0;
  background: none;
  box-shadow: none;
}
/* tall: fills its parent's height, the content in the middle */
.ui-estc[data-tall] {
  justify-content: center;
  min-height: 100%;
}

.ui-estc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: var(--ui-estc-tile);
  color: var(--ui-estc-icon);
}
.ui-estc__icon > svg,
.ui-estc__icon > img {
  display: block;
  width: 18px;
  height: 18px;
}
.ui-estc__title {
  max-width: 100%;
  margin: 0;
  font-weight: 500;
  color: var(--ui-estc-title);
  overflow-wrap: anywhere;
}
.ui-estc__icon + .ui-estc__title { margin-top: 16px; }
.ui-estc__text {
  max-width: 430px;
  margin: 4px 0 0;
  color: var(--ui-estc-text);
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.ui-estc__action {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
}

/* Small screens: a tighter frame */
@media (max-width: 560px) {
  .ui-estc:not([data-bare]) {
    padding: 36px 18px 40px;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-estc {
  --ui-estc-title: var(--aui-ink, #ffffff);
  --ui-estc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-estc-frame: rgba(255, 255, 255, 0.03);
  --ui-estc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
}
`;var yh=G(Je(),1),fa=G(ie(),1);function wu({label:e,description:t,placement:a="start",size:n="md",className:l,id:i,disabled:u,ref:o,"aria-describedby":c,...r}){let m=(0,yh.useId)(),v=i??`${m}-input`,d=`${m}-desc`;return(0,fa.jsxs)("div",{className:["ui-swc",l].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":n==="sm"?"sm":"md","data-disabled":u||void 0,children:[(0,fa.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:L1}),(0,fa.jsxs)("label",{className:"ui-swc__row",htmlFor:v,children:[(0,fa.jsxs)("span",{className:"ui-swc__control",children:[(0,fa.jsx)("input",{...r,ref:o,id:v,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:u,"aria-describedby":[c,t?d:null].filter(Boolean).join(" ")||void 0}),(0,fa.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,fa.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,fa.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,fa.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,fa.jsx)("span",{className:"ui-swc__desc",id:d,children:t})]})]})]})}var L1=`
/* Colors and motion as variables \u2013 override them on .ui-swc (see Theming in the docs) */
.ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-swc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-swc-off: rgba(0, 0, 0, 0.12);
  --ui-swc-off-hover: rgba(0, 0, 0, 0.18);
  --ui-swc-on: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-swc-on-hover: rgba(0, 0, 0, 0.78);
  --ui-swc-thumb: #ffffff;
  --ui-swc-thumb-shadow: 0 1px 2px rgba(0, 0, 0, 0.18), 0 0 0 0.5px rgba(0, 0, 0, 0.04);
  --ui-swc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-swc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* The track: --w \xD7 --h, the thumb --h minus 4px */
  --w: 32px;
  --h: 20px;

  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-swc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-swc[data-size="sm"] { --w: 26px; --h: 16px; }

.ui-swc__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
/* At the end: the text first, the switch on the far right */
.ui-swc[data-placement="end"] .ui-swc__row { flex-direction: row-reverse; justify-content: space-between; gap: 16px; }
.ui-swc[data-disabled] .ui-swc__row { cursor: not-allowed; opacity: 0.5; }

/* The switch sits on the first line of the label, centered on it */
.ui-swc__control { position: relative; display: grid; flex: none; place-items: center; height: max(var(--h), 20px); }
.ui-swc__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-swc__track {
  position: relative;
  display: block;
  width: var(--w);
  height: var(--h);
  border-radius: 999px;
  background: var(--ui-swc-off);
  pointer-events: none;
  transition: background-color 200ms ease;
}
.ui-swc__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: calc(var(--h) - 4px);
  height: calc(var(--h) - 4px);
  border-radius: 999px;
  background: var(--ui-swc-thumb);
  box-shadow: var(--ui-swc-thumb-shadow);
  transition: transform 260ms var(--ui-swc-ease), width 160ms var(--ui-swc-ease);
}
.ui-swc__row:hover .ui-swc__input:not(:disabled):not(:checked) + .ui-swc__track { background: var(--ui-swc-off-hover); }
.ui-swc__input:checked + .ui-swc__track { background: var(--ui-swc-on); }
.ui-swc__row:hover .ui-swc__input:not(:disabled):checked + .ui-swc__track { background: var(--ui-swc-on-hover); }
.ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h))); }
/* Pressed: the thumb stretches toward where it's going */
.ui-swc__input:active:not(:disabled) + .ui-swc__track .ui-swc__thumb { width: calc(var(--h) + 1px); }
.ui-swc__input:active:not(:disabled):checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h) - 5px)); }
.ui-swc__input:focus-visible + .ui-swc__track { outline: 2px solid var(--ui-swc-focus); outline-offset: 2px; }

.ui-swc__text { display: grid; flex: 1; min-width: 0; }
.ui-swc__label { color: var(--ui-swc-ink); overflow-wrap: anywhere; }
.ui-swc__desc { font-size: 12px; line-height: 16px; color: var(--ui-swc-subtle); overflow-wrap: anywhere; }

/* Touch screens: a bigger switch and 15px text */
@media (pointer: coarse) {
  .ui-swc { --w: 40px; --h: 24px; font-size: 15px; line-height: 22px; }
  .ui-swc[data-size="sm"] { --w: 34px; --h: 20px; }
  .ui-swc__control { height: max(var(--h), 22px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-swc__track, .ui-swc__thumb { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-swc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-swc-off: rgba(255, 255, 255, 0.16);
  --ui-swc-off-hover: rgba(255, 255, 255, 0.22);
  --ui-swc-on: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-swc-on-hover: rgba(255, 255, 255, 0.8);
  --ui-swc-thumb: #ffffff;
  --ui-swc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { background: #161618; box-shadow: none; }
`;var pa=G(Je(),1),ue=G(ie(),1);function Ze({label:e,hint:t,error:a,prefix:n,suffix:l,size:i="md",optional:u=!1,clearable:o=!1,copyable:c=!1,counter:r=!1,onClear:m,onKeyDown:v,className:d,inputClassName:p,id:y,type:w="text",value:b,defaultValue:f,onChange:s,disabled:g,readOnly:h,maxLength:x,ref:z,"aria-describedby":S,...E}){let A=(0,pa.useId)(),T=y??`${A}-input`,M=`${A}-message`,ae=`${A}-count`,Z=(0,pa.useRef)(null),[ge,se]=(0,pa.useState)(String(f??"")),we=b!=null?String(b):ge,I=w==="password",[ne,X]=(0,pa.useState)(!1),[de,fe]=(0,pa.useState)(!1),H=(0,pa.useRef)(0);(0,pa.useEffect)(()=>()=>window.clearTimeout(H.current),[]);let q=!!a||E["aria-invalid"]===!0||E["aria-invalid"]==="true",qe=_c(a)?a:_c(t)?t:null,$=r&&typeof x=="number",C=e==null&&!E["aria-label"]&&!E["aria-labelledby"]&&typeof E.placeholder=="string"?E.placeholder:void 0;(0,pa.useEffect)(()=>{let U=Z.current?.form;if(!U||b!==void 0)return;let Me=()=>window.setTimeout(()=>se(Z.current?.value??""));return U.addEventListener("reset",Me),()=>U.removeEventListener("reset",Me)},[b]);let D=o&&!g&&!h&&we.length>0,j=U1.includes(i)?i:"md",ee=()=>{let U=Z.current;U&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(U,""),U.dispatchEvent(new Event("input",{bubbles:!0})),U.focus(),m?.())},P=async()=>{try{await navigator.clipboard.writeText(we)}catch{Z.current?.select();return}fe(!0),window.clearTimeout(H.current),H.current=window.setTimeout(()=>fe(!1),1600)};return(0,ue.jsxs)("div",{className:["ui-tfc",d].filter(Boolean).join(" "),"data-size":j,"data-invalid":q||void 0,"data-disabled":g||void 0,"data-readonly":h||void 0,children:[(0,ue.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:X1}),e!=null&&(0,ue.jsxs)("div",{className:"ui-tfc__head",children:[(0,ue.jsx)("label",{className:"ui-tfc__label",htmlFor:T,children:e}),u&&(0,ue.jsx)("span",{className:"ui-tfc__optional",children:"Optional"})]}),(0,ue.jsxs)("div",{className:"ui-tfc__box",onPointerDown:U=>{U.target===Z.current||U.target.closest("button")||(U.preventDefault(),Z.current?.focus())},children:[n!=null&&(0,ue.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof n=="string"?(0,ue.jsx)("span",{className:"ui-tfc__affix-text",children:n}):n}),(0,ue.jsx)("input",{...E,ref:U=>{Z.current=U,typeof z=="function"?z(U):z&&(z.current=U)},id:T,className:["ui-tfc__input",p].filter(Boolean).join(" "),type:I&&ne?"text":w,value:b,defaultValue:f,disabled:g,readOnly:h,maxLength:x,"aria-label":E["aria-label"]??C,"aria-invalid":q||void 0,"aria-describedby":[S,qe?M:null,$?ae:null].filter(Boolean).join(" ")||void 0,dir:E.dir??"auto","data-revealed":I?ne?"true":"false":void 0,onKeyDown:U=>{U.key==="Escape"&&D&&(U.preventDefault(),ee()),v?.(U)},onChange:U=>{b===void 0&&se(U.target.value),s?.(U)}}),l!=null&&(0,ue.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:l}),D&&(0,ue.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":"Clear",tabIndex:-1,onClick:ee,children:(0,ue.jsx)(H1,{})}),I&&!g&&(0,ue.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":ne?"Hide password":"Show password","aria-pressed":ne,onClick:()=>X(U=>!U),children:(0,ue.jsx)("span",{className:"ui-tfc__swap",children:ne?(0,ue.jsx)(q1,{}):(0,ue.jsx)(G1,{})},ne?"hide":"show")}),c&&(0,ue.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":de||void 0,"aria-label":de?"Copied":"Copy",onClick:P,disabled:g||!we,children:(0,ue.jsx)("span",{className:"ui-tfc__swap",children:de?(0,ue.jsx)(Y1,{}):(0,ue.jsx)(j1,{})},de?"done":"copy")}),c&&(0,ue.jsx)("span",{className:"ui-tfc__sr",role:"status",children:de?"Copied":""})]}),(qe||$)&&(0,ue.jsxs)("div",{className:"ui-tfc__foot",children:[(0,ue.jsx)("p",{className:"ui-tfc__message",id:M,dir:"auto","aria-live":_c(a)?"polite":void 0,children:qe},_c(a)?"error":"hint"),$&&(0,ue.jsxs)("span",{className:"ui-tfc__count",id:ae,"data-full":we.length===x||void 0,"data-over":we.length>x||void 0,children:[we.length,"/",x]})]})]})}var U1=["sm","md","lg"],_c=e=>e!=null&&typeof e!="boolean"&&e!=="";function H1(){return(0,ue.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,ue.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function G1(){return(0,ue.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ue.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,ue.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function q1(){return(0,ue.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ue.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,ue.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function j1(){return(0,ue.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ue.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,ue.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Y1(){return(0,ue.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ue.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var X1=`
/* Colors and motion as variables \u2013 override them on .ui-tfc (see Theming in the docs) */
.ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tfc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tfc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tfc-surface: var(--aui-surface, #ffffff);
  --ui-tfc-wash: rgba(0, 0, 0, 0.04);
  --ui-tfc-readonly: rgba(0, 0, 0, 0.02);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-danger: var(--aui-danger, #c4320a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tfc-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-tfc-success: var(--aui-success, #1e8a4f);
  --ui-tfc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tfc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tfc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tfc[data-size="sm"] { --h: 28px; --px: 8px; --fs: 13px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-tfc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tfc { --fs: 16px; }
  .ui-tfc[data-size="sm"] { --h: 34px; }
  .ui-tfc[data-size="md"] { --h: 38px; }
  .ui-tfc[data-size="lg"] { --h: 40px; }
}

.ui-tfc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tfc__label { min-width: 0; font-weight: 500; color: var(--ui-tfc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tfc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tfc-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer */
.ui-tfc__box {
  display: flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-block: 0;
  padding-inline: var(--px) calc(var(--px) - 4px);
  border-radius: var(--radius);
  background: var(--ui-tfc-surface);
  box-shadow: var(--ui-tfc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
/* Without a button at the end, both sides sit at the same distance */
.ui-tfc__box:not(:has(.ui-tfc__action)) { padding-inline-end: var(--px); }
.ui-tfc__box:hover { box-shadow: var(--ui-tfc-shadow-hover); }
.ui-tfc__box:focus-within { box-shadow: var(--ui-tfc-shadow-focus); }
.ui-tfc[data-invalid] .ui-tfc__box { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-invalid] .ui-tfc__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-readonly] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-tfc[data-disabled] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tfc[data-disabled] { opacity: 0.55; }
.ui-tfc[data-invalid] .ui-tfc__box { animation: ui-tfc-nudge 320ms var(--ui-tfc-ease); }

.ui-tfc__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tfc-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
/* Next to a prefix or suffix the value keeps at least 6em \u2013 they shrink first */
.ui-tfc__box:has(> .ui-tfc__affix) .ui-tfc__input { flex: 1 0 6em; min-width: 6em; }
.ui-tfc__input::placeholder { color: var(--ui-tfc-faint); opacity: 1; }
.ui-tfc__input:disabled { cursor: not-allowed; }
.ui-tfc__input[type="search"]::-webkit-search-cancel-button { display: none; }
.ui-tfc__input[type="number"] { -moz-appearance: textfield; font-variant-numeric: tabular-nums; }
.ui-tfc__input[type="number"]::-webkit-inner-spin-button,
.ui-tfc__input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
/* Revealing a password: the characters come out of a short blur */
.ui-tfc__input[data-revealed] { animation: ui-tfc-reveal 260ms var(--ui-tfc-ease); }
.ui-tfc__input[data-revealed="false"] { animation-name: ui-tfc-reveal-hide; }

/* Prefix and suffix: quiet text or an icon inside the box */
.ui-tfc__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 70%;
  font-size: var(--fs);
  color: var(--ui-tfc-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* Text right against the value, as if it were part of it ("https://" + "acme") */
.ui-tfc__affix[data-side="start"] { margin-inline-end: -6px; }
.ui-tfc__affix[data-side="end"] { max-width: 40%; margin-inline-start: -6px; }
/* A long prefix loses its start: "\u2026/workspaces/" stays next to the value */
.ui-tfc__affix-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text { direction: rtl; text-align: left; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text::after { content: "\\200E"; }
/* An icon keeps its distance */
.ui-tfc__affix[data-side]:has(> svg) { margin: 0; color: var(--ui-tfc-icon); }
.ui-tfc__affix > svg { display: block; width: 16px; height: 16px; flex: none; }

/* Clear, reveal and copy: small ghost buttons at the end */
.ui-tfc__action {
  display: grid;
  place-items: center;
  flex: none;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  position: relative;
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ui-tfc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tfc__action + .ui-tfc__action { margin-left: -4px; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-tfc__action { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-tfc__action::before { content: ""; position: absolute; inset: -4px; }
}
.ui-tfc__action:hover:not(:disabled) { background: var(--ui-tfc-wash); color: var(--ui-tfc-ink); }
.ui-tfc__action:focus-visible { outline: 2px solid var(--ui-tfc-focus); outline-offset: -2px; }
.ui-tfc__action:disabled { opacity: 0.4; cursor: default; }
.ui-tfc__action[data-copied] { color: var(--ui-tfc-success); }
.ui-tfc__action svg { display: block; }
.ui-tfc__swap { display: grid; animation: ui-tfc-swap 280ms var(--ui-tfc-ease); }
.ui-tfc__check { stroke-dasharray: 1; animation: ui-tfc-draw 320ms 60ms var(--ui-tfc-ease) both; }

/* Under the field: the hint, or the error in its place, and the count */
.ui-tfc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tfc__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tfc-subtle);
  overflow-wrap: anywhere;
  animation: ui-tfc-message 260ms var(--ui-tfc-ease);
}
.ui-tfc[data-invalid] .ui-tfc__message { color: var(--ui-tfc-danger); }
.ui-tfc__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tfc-faint); transition: color 140ms ease; }
.ui-tfc__count[data-over] { color: var(--ui-tfc-danger); }
.ui-tfc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.ui-tfc__count[data-full] { color: var(--ui-tfc-muted); }

@keyframes ui-tfc-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tfc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tfc-reveal {
  from { filter: blur(4px); opacity: 0.4; }
}
@keyframes ui-tfc-reveal-hide {
  from { filter: blur(3px); opacity: 0.5; }
}
@keyframes ui-tfc-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}
@keyframes ui-tfc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tfc *, .ui-tfc[data-invalid] .ui-tfc__box { animation-duration: 1ms !important; }
  .ui-tfc__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tfc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tfc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tfc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tfc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tfc-surface: var(--aui-surface, #1c1c1e);
  --ui-tfc-wash: rgba(255, 255, 255, 0.07);
  --ui-tfc-readonly: rgba(255, 255, 255, 0.03);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-danger: var(--aui-danger, #ff8a7a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tfc-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tfc-success: var(--aui-success, #7dcf9f);
  --ui-tfc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tfc[data-readonly] .ui-tfc__box,
:where(.dark, [data-theme="dark"]) .ui-tfc[data-disabled] .ui-tfc__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;var st=G(Je(),1),ga=G(ie(),1),_h=["Thinking","Searching the web","Reading sources","Writing response"],V1=Array.from({length:8},(e,t)=>t),Q1=e=>{if(e<60)return`${e}s`;let t=Math.floor(e/60);if(t<60)return`${t}m ${e%60}s`;let a=Math.floor(t/60);return a<24?`${a}h ${String(t%60).padStart(2,"0")}m`:`${Math.floor(a/24)}d ${a%24}h`};function xh({phases:e=_h,interval:t=2200,phase:a,loop:n=!1,done:l=!1,doneLabel:i=r=>`Thought for ${Q1(r)}`,size:u="md",variant:o="pill",className:c}){let r=Array.isArray(e)?e.map(I=>String(I??"")):[],m=r.length?r:_h.slice(0,1),v=Number.isFinite(t)&&t>0?Math.max(t,200):2200,[d,p]=(0,st.useState)(0),[y,w]=(0,st.useState)(()=>Date.now()),[b,f]=(0,st.useState)(null),s=b??Math.max(1,Math.round((Date.now()-y)/1e3));l&&b===null&&f(s),!l&&b!==null&&(f(null),w(Date.now()),p(0)),(0,st.useEffect)(()=>{if(l||a!==void 0&&Number.isFinite(a)||m.length<2)return;let I=window.setInterval(()=>{p(ne=>ne+1<m.length?ne+1:n?0:ne)},v);return()=>window.clearInterval(I)},[l,a,m.length,v,n]);let g=a!==void 0&&Number.isFinite(a)?Math.floor(a):d,h=Math.min(Math.max(g,0),Math.max(m.length-1,0)),x=String((l?typeof i=="function"?i(s):i:m[h])??""),[z,S]=(0,st.useState)({key:0,text:x}),[E,A]=(0,st.useState)(null);x!==z.text&&(A(z),S({key:z.key+1,text:x}));let T=(0,st.useRef)(null),M=(0,st.useRef)(null),ae=(0,st.useRef)(null),Z=(0,st.useRef)(!1),se=(0,st.useRef)(l).current&&l&&z.key===0,we=(0,st.useRef)(()=>{});return we.current=()=>{let I=T.current,ne=M.current,X=ae.current;if(!I||!ne||!X)return;let de=X.scrollWidth+1,fe=I.parentElement,H={width:ne.style.width,transition:ne.style.transition};ne.style.transition="none",ne.style.width=`${de}px`;let q=fe?getComputedStyle(fe):null,qe=fe&&q?fe.clientWidth-parseFloat(q.paddingLeft)-parseFloat(q.paddingRight):0,$=fe?Math.floor(qe-(I.offsetWidth-ne.offsetWidth)):de;ne.style.width=H.width,ne.getBoundingClientRect(),ne.style.transition=H.transition;let C=$>0&&de>$;I.toggleAttribute("data-cut",C),ne.style.width=`${C?$:de}px`},(0,st.useLayoutEffect)(()=>{let I=M.current;!I||se||(Z.current||(I.style.transition="none"),we.current(),Z.current||(I.getBoundingClientRect(),I.style.transition="",Z.current=!0))},[z.key,se]),(0,st.useEffect)(()=>{let I=T.current?.parentElement;if(se||!I||typeof ResizeObserver>"u")return;let ne=new ResizeObserver(()=>we.current());return ne.observe(I),()=>ne.disconnect()},[se]),(0,ga.jsxs)("span",{ref:T,className:["ui-tlc",c].filter(Boolean).join(" "),"data-size":u,"data-variant":o,"data-done":l||void 0,"data-still":se||void 0,role:"status","aria-live":"polite",children:[(0,ga.jsx)("style",{href:"ui-thinking-loader-clean",precedence:"default",children:K1}),(0,ga.jsxs)("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[(0,ga.jsx)("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:V1.map(I=>(0,ga.jsx)("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${I*45} 8 8)`,style:{animationDelay:`${(I-8)*100}ms`}},I))}),(0,ga.jsx)("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:(0,ga.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),(0,ga.jsxs)("span",{ref:M,className:"ui-tlc__text",children:[E&&(0,ga.jsx)("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>A(null),children:E.text},E.key),(0,ga.jsx)("span",{ref:ae,className:["ui-tlc__label",z.key>0&&"ui-tlc__label--in",!l&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":z.text,title:z.text,dir:"auto",children:z.text},z.key)]})]})}var K1=`
.ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tlc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tlc-accent: rgba(0, 96, 226, 0.765);
  --ui-tlc-bg: var(--aui-surface, #ffffff);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-tlc-shine: rgba(255, 255, 255, 0.82);
  --ui-tlc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tlc-h: 32px;
  --ui-tlc-font: 13px;
  --ui-tlc-lh: 20px;
  --ui-tlc-icon: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--ui-tlc-h);
  padding: 0 10px 0 8px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  background: var(--ui-tlc-bg);
  box-shadow: var(--ui-tlc-shadow);
  color: var(--ui-tlc-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tlc-font);
  font-weight: 500;
  line-height: var(--ui-tlc-lh);
  letter-spacing: -0.003em;
  max-width: 100%;
  vertical-align: middle;
  -webkit-font-smoothing: antialiased;
}
.ui-tlc[data-size="sm"] {
  --ui-tlc-h: 26px;
  --ui-tlc-font: 12px;
  --ui-tlc-lh: 16px;
  --ui-tlc-icon: 14px;
  gap: 5px;
  padding: 0 8px 0 6px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
}
.ui-tlc[data-variant="plain"] {
  height: auto;
  padding: 0;
  background: none;
  box-shadow: none;
}

/* Spinner and check share one square and swap with a little scale */
.ui-tlc__icon {
  position: relative;
  flex: none;
  width: var(--ui-tlc-icon);
  height: var(--ui-tlc-icon);
}
.ui-tlc__icon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: opacity 240ms ease, transform 420ms var(--ui-tlc-ease);
}
/* Thin rays in the accent blue \u2013 they fade one after another, so the spinner turns without rotating */
.ui-tlc__spinner line {
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.1;
  stroke-linecap: round;
  opacity: 0.2;
  animation: ui-tlc-ray 800ms linear infinite;
}
.ui-tlc__check {
  opacity: 0;
  transform: scale(0.6);
  fill: none;
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-tlc__check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.ui-tlc[data-done] .ui-tlc__spinner {
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
}
.ui-tlc[data-done] .ui-tlc__check {
  opacity: 1;
  transform: none;
}
.ui-tlc[data-done] .ui-tlc__check path {
  animation: ui-tlc-draw 360ms var(--ui-tlc-ease) 120ms forwards;
}

/* The text box glides to the width of the incoming label; labels roll through it */
/* min-width 0: in a narrow container the box gives way and the label ends in "\u2026" */
.ui-tlc__text {
  position: relative;
  display: block;
  min-width: 0;
  height: var(--ui-tlc-lh);
  overflow: hidden;
  transition: width 460ms var(--ui-tlc-ease);
}
.ui-tlc__label {
  position: absolute;
  top: 0;
  left: 0;
  line-height: var(--ui-tlc-lh);
  white-space: nowrap;
}
/* Finished from the start: the label sits in the flow and CSS cuts it with "\u2026" \u2013 no measuring */
.ui-tlc[data-still] .ui-tlc__text {
  width: auto;
  transition: none;
}
.ui-tlc[data-still] .ui-tlc__label {
  position: static;
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tlc[data-cut] .ui-tlc__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tlc[data-done] .ui-tlc__label {
  color: var(--ui-tlc-ink);
}
.ui-tlc__label--in {
  animation: ui-tlc-in 460ms var(--ui-tlc-ease) both;
}
.ui-tlc__label--out {
  animation: ui-tlc-out 320ms var(--ui-tlc-ease) both;
}

/* A darker band sweeping through the gray label while it works */
.ui-tlc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tlc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tlc-sweep 1.6s linear infinite;
  pointer-events: none;
}

@keyframes ui-tlc-ray {
  0% { opacity: 1; }
  100% { opacity: 0.2; }
}
@keyframes ui-tlc-in {
  from { opacity: 0; transform: translateY(70%); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tlc-out {
  from { opacity: 1; transform: none; filter: none; }
  to { opacity: 0; transform: translateY(-70%); filter: blur(3px); }
}
@keyframes ui-tlc-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes ui-tlc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tlc *,
  .ui-tlc *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tlc__spinner line { opacity: 0.6; }
  .ui-tlc__shine::after { display: none; }
  .ui-tlc__check path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tlc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tlc-accent: var(--aui-blue, #4fb0fe);
  --ui-tlc-bg: var(--aui-surface, #1c1c1e);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-tlc-shine: #ffffff;
}
`;var yl=G(Je(),1);var Te=G(ie(),1);function Z1(){return(0,Te.jsx)("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Te.jsx)("path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"})})}function bi({locale:e,title:t,description:a,open:n=!0,onOpenChange:l,headerAction:i,topControls:u,steps:o,footer:c}){let[r,m]=(0,yl.useState)(o[0]?.id??""),[v,d]=(0,yl.useState)(!1),[p,y]=(0,yl.useState)(null),w=wt[e].guide;(0,yl.useEffect)(()=>{!o.some(s=>s.id===r)&&o[0]&&m(o[0].id)},[o,r]);let b=o.find(s=>s.id===r)??o[0];if((0,yl.useEffect)(()=>{y(null)},[b?.imageSrc]),!b)return null;if(!n)return(0,Te.jsxs)("div",{className:"reins-guide-bar",children:[(0,Te.jsxs)("div",{className:"reins-guide-bar-left",children:[(0,Te.jsx)("span",{className:"reins-guide-bar-icon",children:(0,Te.jsx)(Z1,{})}),(0,Te.jsxs)("div",{style:{minWidth:0},children:[(0,Te.jsx)("div",{className:"reins-guide-bar-title",children:t}),(0,Te.jsx)("div",{className:"reins-guide-bar-hint",children:w.collapsedHint})]})]}),l&&(0,Te.jsx)(te,{variant:"secondary",size:"sm",onClick:()=>l(!0),children:w.expandBtn})]});let f=p?p>=1400?Math.min(920,Math.round(p/2.6)):Math.min(680,Math.round(p/1.55)):void 0;return(0,Te.jsxs)(ct,{children:[(0,Te.jsx)(Tt,{title:t,titleAs:"h2",description:a,action:(0,Te.jsxs)("div",{className:"reins-row",children:[i,l&&(0,Te.jsx)(te,{variant:"ghost",size:"sm",onClick:()=>l(!1),children:w.collapseBtn})]}),children:u}),(0,Te.jsx)(rt,{children:(0,Te.jsxs)("div",{className:"reins-stack",children:[o.length>1&&(0,Te.jsx)(cn,{"aria-label":`${t} ${w.switchAria}`,size:"sm",value:b.id,onChange:m,options:o.map((s,g)=>({value:s.id,label:`${g+1}. ${s.label}`}))}),(0,Te.jsxs)("div",{className:"reins-guide-cue",children:[(0,Te.jsx)("span",{children:b.cue}),b.action]}),b.imageSrc&&(0,Te.jsxs)(Te.Fragment,{children:[(0,Te.jsxs)("button",{type:"button",className:"reins-shot-btn",onClick:()=>d(!0),"aria-label":`${w.zoomAria}${b.imageAlt||b.label}`,children:[(0,Te.jsx)("img",{className:"reins-shot-img",src:b.imageSrc,alt:b.imageAlt||b.label,onLoad:s=>y(s.currentTarget.naturalWidth),style:f?{width:`${f}px`}:void 0}),(0,Te.jsx)("span",{className:"reins-shot-zoom-hint",children:w.zoomHint})]}),(0,Te.jsx)(rn,{open:v,onOpenChange:d,width:"min(92vw, 1020px)",title:b.label,description:typeof b.cue=="string"?b.cue:b.imageAlt,children:(0,Te.jsx)("img",{className:"reins-shot-full",src:b.imageSrc,alt:b.imageAlt||b.label})})]})]})}),c]})}var L=G(ie(),1);function J1(){return(0,L.jsx)("svg",{className:"reins-native-row-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,L.jsx)("path",{d:"M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z"})})}function I1(){return(0,L.jsxs)("svg",{className:"reins-native-row-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,L.jsx)("polyline",{points:"4 17 10 11 4 5"}),(0,L.jsx)("line",{x1:"12",y1:"19",x2:"20",y2:"19"})]})}function Sh({locale:e,status:t,loading:a,guideOpen:n,onGuideOpenChange:l,onReload:i}){let[u,o]=(0,yi.useState)(""),[c,r]=(0,yi.useState)(!1),[m,v]=(0,yi.useState)(""),[d,p]=(0,yi.useState)(!1),[y,w]=(0,yi.useState)(!1),b=wt[e].connect,f=t?.t3,s=t?.projects??[],g=[...t?.providers??[]].sort((S,E)=>+(E.status==="ready")-+(S.status==="ready")),h=g.filter(S=>S.status==="ready").length;async function x(){let S=u.trim();if(!S){K.error(b.pairEmptyToast);return}p(!0);try{await be("/api/reins/t3/pair",{method:"POST",body:JSON.stringify({pairingInput:S,origin:c&&m.trim()?m.trim():null})}),o(""),K.success(b.pairOkToast),await i()}catch(E){K.error(b.pairFailToast,{description:E instanceof Error?E.message:String(E)})}finally{p(!1)}}async function z(){await be("/api/reins/t3/disconnect",{method:"POST",body:"{}"}),K(b.clearedToast),await i()}return(0,L.jsxs)("div",{className:"reins-stack",children:[(0,L.jsxs)("div",{className:"reins-grid-2",children:[(0,L.jsxs)(ct,{children:[(0,L.jsx)(Tt,{title:b.statusTitle,titleAs:"h2",description:b.statusDesc,action:a?(0,L.jsx)(xh,{size:"sm",phases:[...b.probingPhases],done:!!f}):f?.connected?(0,L.jsx)(Ke,{tone:"success",dot:!0,children:b.connected}):f?.effectiveOrigin?(0,L.jsx)(Ke,{tone:"warning",dot:!0,children:b.pendingPair}):(0,L.jsx)(Ke,{tone:"danger",dot:!0,children:b.notFound})}),(0,L.jsx)(rt,{children:(0,L.jsxs)("div",{className:"reins-stack",children:[(0,L.jsx)(Ze,{label:b.endpointLabel,readOnly:!0,copyable:!0,value:f?.effectiveOrigin||b.noInstance}),(0,L.jsxs)("div",{className:"reins-kv-grid",children:[(0,L.jsxs)("div",{className:"reins-kv-box",children:[(0,L.jsx)("span",{className:"reins-kv-label",children:b.versionPid}),(0,L.jsxs)("span",{className:"reins-kv-val reins-mono",children:[f?.serverVersion?`v${f.serverVersion}`:"\u2014"," \xB7 PID ",f?.pid??"\u2014"]})]}),(0,L.jsxs)("div",{className:"reins-kv-box",children:[(0,L.jsx)("span",{className:"reins-kv-label",children:b.authState}),(0,L.jsx)("span",{className:"reins-kv-val",children:f?.paired?b.paired:f?.authPolicy||b.unpaired})]})]})]})}),(0,L.jsxs)(wa,{children:[(0,L.jsx)("span",{children:f?.lastError?`${b.hintPrefix}${f.lastError}`:b.wsSynced}),(0,L.jsxs)("div",{className:"reins-row",style:{marginInlineStart:"auto"},children:[(0,L.jsx)(te,{variant:"secondary",size:"sm",onClick:()=>void i(),children:b.refresh}),(0,L.jsx)(Vn,{open:y,onOpenChange:w,trigger:(0,L.jsx)(te,{variant:"destructive",size:"sm",children:b.clearCreds}),title:b.clearTitle,description:b.clearDesc,confirmLabel:b.confirmClear,cancelLabel:b.cancel,onConfirm:z})]})]})]}),(0,L.jsxs)(ct,{children:[(0,L.jsx)(Tt,{title:b.pairTitle,titleAs:"h2",description:b.pairDesc}),(0,L.jsx)(rt,{children:(0,L.jsxs)("div",{className:"reins-stack",children:[(0,L.jsx)(Ze,{label:b.pairLabel,value:u,onChange:S=>o(S.target.value),placeholder:"http://127.0.0.1:3773/#token=...",clearable:!0}),(0,L.jsx)(wu,{placement:"end",label:b.manualOriginLabel,description:b.manualOriginDesc,checked:c,onChange:S=>r(S.target.checked)}),c&&(0,L.jsx)(Ze,{label:b.originLabel,value:m,onChange:S=>v(S.target.value),placeholder:"http://127.0.0.1:3773"})]})}),(0,L.jsxs)(wa,{children:[(0,L.jsx)("span",{children:b.credsNote}),(0,L.jsx)(te,{loading:d,style:{marginInlineStart:"auto"},onClick:()=>void x(),children:b.pairSubmit})]})]})]}),(0,L.jsx)(bi,{locale:e,title:b.guideTitle,description:b.guideDesc,open:n,onOpenChange:l,steps:[{id:"step1",label:b.guideStep1,cue:b.guideStep1Cue,imageSrc:qt("t3-step1-settings",e),imageAlt:b.guideStep1Alt,action:(0,L.jsx)("a",{className:"reins-link-btn",href:"/",target:"_blank",rel:"noopener",children:b.guideStep1Action})},{id:"step2",label:b.guideStep2,cue:b.guideStep2Cue,imageSrc:qt("t3-step2-paste",e),imageAlt:b.guideStep2Alt}]}),(0,L.jsxs)(ct,{children:[(0,L.jsx)(Tt,{title:b.syncedTitle,titleAs:"h2",description:b.syncedDesc}),(0,L.jsx)(rt,{children:s.length===0&&g.length===0?(0,L.jsx)(yc,{bare:!0,title:b.emptyTitle,text:b.emptyText}):(0,L.jsxs)("div",{className:"reins-grid-2",children:[(0,L.jsxs)("div",{className:"reins-stack",style:{gap:7},children:[(0,L.jsxs)("div",{className:"reins-kv-label",children:[b.workspacesHeading," (",s.length,")"]}),(0,L.jsx)("div",{className:"reins-native-list",children:s.map(S=>(0,L.jsxs)("div",{className:"reins-native-row",children:[(0,L.jsxs)("div",{className:"reins-native-row-main",children:[(0,L.jsx)("span",{className:"reins-led","data-state":"ok"}),(0,L.jsx)(J1,{}),(0,L.jsx)("span",{className:"reins-native-row-title",children:S.title})]}),(0,L.jsx)("span",{className:"reins-native-row-path",title:S.workspaceRoot,children:S.workspaceRoot})]},S.projectId))})]}),(0,L.jsxs)("div",{className:"reins-stack",style:{gap:7},children:[(0,L.jsxs)("div",{className:"reins-kv-label",children:[b.harnessesHeading," (",h," / ",g.length,")"]}),(0,L.jsx)("div",{className:"reins-native-list",children:g.map(S=>{let E=S.status==="ready";return(0,L.jsxs)("div",{className:"reins-native-row",children:[(0,L.jsxs)("div",{className:"reins-native-row-main",children:[(0,L.jsx)("span",{className:"reins-led","data-state":E?"ok":"off"}),(0,L.jsx)(I1,{}),(0,L.jsx)("span",{className:"reins-native-row-title",children:S.displayName||S.instanceId})]}),(0,L.jsx)(Ke,{tone:E?"success":"neutral",size:"sm",children:S.status})]},S.instanceId)})})]})]})})]})]})}var Qn=G(Je(),1);var ma=G(Je(),1),$e=G(ie(),1);function ha({code:e,language:t,filename:a,showLineNumbers:n=!1,highlightLines:l,wrap:i=!1,maxHeight:u,copyable:o=!0,onCopy:c,className:r,style:m}){let v=typeof e=="string"?e:e==null?"":String(e),d=v.replace(/\r\n?/g,`
`).replace(/\n$/,""),p=$1(t),y=(0,ma.useMemo)(()=>n2(a2(d,p)),[d,p]),w=(0,ma.useMemo)(()=>new Set(Array.isArray(l)?l:[]),[l]),b=a||P1(t),f=(0,ma.useRef)(null),[s,g]=(0,ma.useState)(!1),[h,x]=(0,ma.useState)(!1);(0,ma.useLayoutEffect)(()=>{let A=f.current;if(!A)return;let T=()=>g(A.scrollWidth>A.clientWidth+1||A.scrollHeight>A.clientHeight+1);T();let M=new ResizeObserver(T);return M.observe(A),A.firstElementChild&&M.observe(A.firstElementChild),()=>M.disconnect()},[d,i,u,n]),(0,ma.useEffect)(()=>{if(!h)return;let A=window.setTimeout(()=>x(!1),1400);return()=>window.clearTimeout(A)},[h]);let z=()=>l2(v).then(A=>{A&&(x(!0),c?.(v))}),S=!!b||o,E=String(y.length).length;return(0,$e.jsxs)("figure",{className:["ui-codec",r].filter(Boolean).join(" "),"data-wrap":i||void 0,"data-numbers":n||void 0,style:{...m,"--ui-codec-digits":E},children:[(0,$e.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:i2}),S&&(0,$e.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,$e.jsx)("span",{className:"ui-codec__label",dir:"auto",title:b||void 0,children:b}),o&&(0,$e.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":h||void 0,"aria-label":h?"Copied":"Copy code",title:h?"Copied":"Copy code",onClick:z,children:[(0,$e.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,$e.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,$e.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,$e.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,$e.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),o&&(0,$e.jsx)("span",{className:"ui-codec__sr",role:"status",children:h?"Copied":""}),(0,$e.jsx)("div",{ref:f,className:"ui-codec__scroll",style:u!=null?{maxHeight:u}:void 0,tabIndex:s?0:void 0,role:s?"region":void 0,"aria-label":s?`${b||"Code"}, code`:void 0,children:(0,$e.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,$e.jsx)("code",{className:"ui-codec__code",children:y.map((A,T)=>(0,$e.jsxs)("span",{className:"ui-codec__line","data-marked":w.has(T+1)||void 0,children:[n&&(0,$e.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:T+1}),(0,$e.jsx)("span",{className:"ui-codec__text",children:A.map(([M,ae],Z)=>M?(0,$e.jsx)("span",{className:`ui-codec__t-${M}`,children:ae},Z):ae)})]},T))})})})]})}var W1={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},F1={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},$1=e=>e?W1[e.toLowerCase()]??null:null,P1=e=>e?F1[e.toLowerCase()]??e:"",Md="(?![\\s\\S])",Th=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Md})`,e2={js:[["com",`\\/\\/[^\\n]*|${Th}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Th}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Md})|'''[\\s\\S]*?(?:'''|${Md})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},wh=new Map;function t2(e){let t=wh.get(e);if(!t){let a=e2[e];t={re:new RegExp(a.map(([,n])=>`(${n})`).join("|"),"gm"),kinds:a.map(([n])=>n)},wh.set(e,t)}return t}function a2(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:n}=t2(t);a.lastIndex=0;let l=[],i=0,u;for(;u=a.exec(e);){if(!u[0]){a.lastIndex++;continue}u.index>i&&l.push([null,e.slice(i,u.index)]);let o=u.findIndex((c,r)=>r>0&&c!==void 0);l.push([n[o-1]??null,u[0]]),i=u.index+u[0].length}return i<e.length&&l.push([null,e.slice(i)]),l}function n2(e){let t=[[]];for(let[a,n]of e)n.split(`
`).forEach((l,i)=>{i&&t.push([]),l&&t[t.length-1].push([a,l])});return t}async function l2(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var i2=`
/* Colors as variables \u2013 override them on .ui-codec (see Theming in the docs) */
.ui-codec {
  --ui-codec-bg: #fafafa;
  --ui-codec-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-codec-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-codec-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-codec-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-codec-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-codec-wash: rgba(0, 0, 0, 0.04);
  --ui-codec-mark: rgba(0, 96, 226, 0.06);
  --ui-codec-mark-edge: rgba(0, 96, 226, 0.5);
  --ui-codec-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-codec-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-codec-mono: var(--aui-font-mono, ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace);
  /* Tokens */
  --ui-codec-com: rgba(0, 0, 0, 0.42);
  --ui-codec-str: #0b8576;
  --ui-codec-kw: #8a35d6;
  --ui-codec-num: #b25e00;
  --ui-codec-lit: #b25e00;
  --ui-codec-fn: #1f63c9;
  --ui-codec-key: rgba(0, 0, 0, 0.88);
  --ui-codec-var: #1f63c9;

  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-codec-bg);
  box-shadow: 0 0 0 0.5px var(--ui-codec-line);
  color: var(--ui-codec-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
.ui-codec *, .ui-codec *::before, .ui-codec *::after { box-sizing: border-box; }

/* Header: the name on the left, copy on the right \u2013 36px, the button as far from the right edge as from the top */
.ui-codec__head {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 6px 0 14px;
  box-shadow: inset 0 -0.5px 0 var(--ui-codec-line);
}
.ui-codec__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-codec-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-codec__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Copy: a quiet ghost button; the copy glyph blurs into a check */
.ui-codec__copy {
  all: unset;
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-codec-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-codec__copy svg {
  position: absolute;
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-codec-ease), filter 200ms ease;
}
.ui-codec__copy-icon rect { fill: currentColor; stroke: none; }
.ui-codec__copy .ui-codec__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-codec__copy[data-copied] { color: var(--ui-codec-ink); }
.ui-codec__copy[data-copied] .ui-codec__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-codec__copy[data-copied] .ui-codec__copy-done { opacity: 1; transform: none; filter: none; }
.ui-codec__copy:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-codec__copy:hover { background: var(--ui-codec-wash); color: var(--ui-codec-ink); }
}

/* The code: scrolls sideways (or wraps) and, past maxHeight, down \u2013 never wider than its container */
.ui-codec__scroll {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.16) transparent;
}
.ui-codec__scroll:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: -2px; }
.ui-codec__pre {
  margin: 0;
  padding: 10px 0;
  font-family: var(--ui-codec-mono);
  font-size: 12px;
  line-height: 20px;
  color: var(--ui-codec-ink);
  tab-size: 2;
  text-align: left;
}
.ui-codec__code { display: block; width: max-content; min-width: 100%; font: inherit; }
.ui-codec[data-wrap] .ui-codec__code { width: auto; }

.ui-codec__line { display: flex; min-height: 20px; padding: 0 14px; }
.ui-codec__text { flex: 1 0 auto; white-space: pre; }
.ui-codec[data-wrap] .ui-codec__text { flex: 1 1 auto; min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.ui-codec__line[data-marked] { background: var(--ui-codec-mark); box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge); }

/* Line numbers stay in place while long lines scroll sideways */
.ui-codec[data-numbers] .ui-codec__line { padding-left: 0; }
.ui-codec__ln {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: calc(var(--ui-codec-digits, 2) * 1ch + 30px);
  padding: 0 14px 0 16px;
  background: var(--ui-codec-bg);
  color: var(--ui-codec-faint);
  text-align: right;
  font-variant-numeric: tabular-nums;
  -webkit-user-select: none;
  user-select: none;
}
.ui-codec__line[data-marked] .ui-codec__ln {
  background: linear-gradient(var(--ui-codec-mark), var(--ui-codec-mark)), var(--ui-codec-bg);
  box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge);
  color: var(--ui-codec-muted);
}

.ui-codec__t-com { color: var(--ui-codec-com); }
.ui-codec__t-str { color: var(--ui-codec-str); }
.ui-codec__t-kw { color: var(--ui-codec-kw); }
.ui-codec__t-num { color: var(--ui-codec-num); }
.ui-codec__t-lit { color: var(--ui-codec-lit); }
.ui-codec__t-fn { color: var(--ui-codec-fn); }
.ui-codec__t-key { color: var(--ui-codec-key); }
.ui-codec__t-var { color: var(--ui-codec-var); }

/* Touch screens: a bigger hit area around the copy button, the look stays */
@media (pointer: coarse) {
  .ui-codec__copy::after { content: ""; position: absolute; inset: -6px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-codec__copy, .ui-codec__copy svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-codec {
  --ui-codec-bg: #1c1c1e;
  --ui-codec-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-codec-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-codec-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-codec-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-codec-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-codec-wash: rgba(255, 255, 255, 0.06);
  --ui-codec-mark: rgba(77, 141, 255, 0.1);
  --ui-codec-mark-edge: rgba(77, 141, 255, 0.6);
  --ui-codec-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-codec-com: rgba(255, 255, 255, 0.38);
  --ui-codec-str: #4fc3b4;
  --ui-codec-kw: #cfaef5;
  --ui-codec-num: #f2a15c;
  --ui-codec-lit: #f2a15c;
  --ui-codec-fn: #7cb4ff;
  --ui-codec-key: rgba(255, 255, 255, 0.9);
  --ui-codec-var: #7cb4ff;
}
:where(.dark, [data-theme="dark"]) .ui-codec__scroll { scrollbar-color: rgba(255, 255, 255, 0.18) transparent; }
`;var V=G(ie(),1);function Ch({locale:e,status:t,entries:a,onReload:n}){let l=wt[e].doctor,i=wt[e].connect.cancel,u=t?.service,[o,c]=(0,Qn.useState)(l.logsInit),[r,m]=(0,Qn.useState)(!1),[v,d]=(0,Qn.useState)(!1),[p,y]=(0,Qn.useState)(!1);async function w(h=!1){try{let x=await be("/api/reins/service/logs");c(`=== stdout (${x.logOutPath}) ===
${x.stdout||"(empty)"}

=== stderr (${x.logErrPath}) ===
${x.stderr||"(empty)"}`),m(!0),h&&K.success(l.logsUpdated)}catch(x){h&&K.error("Failed",{description:x instanceof Error?x.message:String(x)})}}(0,Qn.useEffect)(()=>{w(!1)},[]),(0,Qn.useEffect)(()=>{r||c(l.logsInit)},[e,r,l.logsInit]);async function b(){y(!0);try{await be("/api/reins/service/install",{method:"POST",body:"{}"}),K.success(l.installToast),setTimeout(()=>void n(),900)}catch(h){K.error("Failed",{description:h instanceof Error?h.message:String(h)})}finally{y(!1)}}async function f(){y(!0);try{await be("/api/reins/service/restart",{method:"POST",body:"{}"}),K.success(l.restartToast),setTimeout(()=>void n(),1200)}catch(h){K.error("Failed",{description:h instanceof Error?h.message:String(h)})}finally{y(!1)}}async function s(){await be("/api/reins/service/uninstall",{method:"POST",body:"{}"}),K(l.uninstallToast),setTimeout(()=>void n(),800)}let g=a.filter(h=>h.enabled).length;return(0,V.jsxs)("div",{className:"reins-stack",children:[(0,V.jsxs)(ct,{children:[(0,V.jsx)(Tt,{title:l.healthTitle,titleAs:"h2",description:l.healthDesc,action:(0,V.jsx)(te,{variant:"secondary",size:"sm",onClick:()=>void n().then(()=>K.success(l.recheckToast)),children:l.recheck})}),(0,V.jsx)(rt,{children:(0,V.jsxs)("div",{className:"reins-kv-grid",children:[(0,V.jsxs)("div",{className:"reins-kv-box",children:[(0,V.jsxs)("div",{className:"reins-kv-top",children:[(0,V.jsx)("span",{className:"reins-kv-label",children:l.proxyLabel}),(0,V.jsx)(Ke,{size:"sm",tone:"success",dot:!0,children:l.proxyOnline})]}),(0,V.jsx)("span",{className:"reins-kv-val reins-mono",children:t?.proxyOrigin||"\u2014"})]}),(0,V.jsxs)("div",{className:"reins-kv-box",children:[(0,V.jsxs)("div",{className:"reins-kv-top",children:[(0,V.jsx)("span",{className:"reins-kv-label",children:l.rpcLabel}),(0,V.jsx)(Ke,{size:"sm",tone:t?.t3.connected?"success":"warning",dot:!0,children:t?.t3.connected?l.rpcConnected:l.rpcDisconnected})]}),(0,V.jsx)("span",{className:"reins-kv-val reins-mono",children:t?.t3.effectiveOrigin||l.rpcMissing})]}),(0,V.jsxs)("div",{className:"reins-kv-box",children:[(0,V.jsxs)("div",{className:"reins-kv-top",children:[(0,V.jsx)("span",{className:"reins-kv-label",children:l.tunnelLabel}),(0,V.jsxs)(Ke,{size:"sm",tone:t?.tunnel.status==="running"?"success":"neutral",dot:!0,children:[t?.tunnel.mode||"off"," \xB7 ",t?.tunnel.status||"stopped"]})]}),(0,V.jsx)("span",{className:"reins-kv-val reins-mono",children:t?.tunnel.publicUrl||l.tunnelLocalOnly})]}),(0,V.jsxs)("div",{className:"reins-kv-box",children:[(0,V.jsxs)("div",{className:"reins-kv-top",children:[(0,V.jsx)("span",{className:"reins-kv-label",children:l.akEntriesLabel}),(0,V.jsx)(Ke,{size:"sm",tone:t?.accessKey.enabled?"success":"warning",dot:!0,children:t?.accessKey.enabled?l.akOn:l.akOff})]}),(0,V.jsxs)("span",{className:"reins-kv-val",children:[l.onlinePrefix,g," / ",a.length]})]})]})})]}),(0,V.jsxs)(ct,{children:[(0,V.jsx)(Tt,{title:l.daemonTitle,titleAs:"h2",description:l.daemonDesc,action:(0,V.jsx)(Ke,{tone:u?.running?"success":u?.installed?"warning":"neutral",live:!!u?.running,dot:!u?.running,children:u?.running?l.svcRunning:u?.installed?l.svcInstalled:l.svcUninstalled})}),(0,V.jsx)(rt,{children:(0,V.jsxs)("div",{className:"reins-stack",children:[(0,V.jsxs)("div",{className:"reins-kv-grid",children:[(0,V.jsxs)("div",{className:"reins-kv-box",children:[(0,V.jsx)("span",{className:"reins-kv-label",children:l.svcManager}),(0,V.jsx)("span",{className:"reins-kv-val reins-mono",children:u?.manager||"\u2014"})]}),(0,V.jsxs)("div",{className:"reins-kv-box",children:[(0,V.jsx)("span",{className:"reins-kv-label",children:l.svcPid}),(0,V.jsx)("span",{className:"reins-kv-val reins-mono",children:u?.pid??"\u2014"})]}),(0,V.jsxs)("div",{className:"reins-kv-box",children:[(0,V.jsx)("span",{className:"reins-kv-label",children:l.svcCli}),(0,V.jsx)("span",{className:"reins-kv-val reins-mono",children:u?.cliInstalled?u.cliPath:l.svcCliMissing})]})]}),(0,V.jsx)(ha,{language:"bash",filename:"daemon-logs",maxHeight:300,code:o,onCopy:()=>K.success(l.logsCopied)})]})}),(0,V.jsxs)(wa,{children:[(0,V.jsx)(te,{size:"sm",loading:p,onClick:()=>void b(),children:l.installBtn}),(0,V.jsx)(te,{variant:"secondary",size:"sm",loading:p,onClick:()=>void f(),children:l.restartBtn}),(0,V.jsx)(te,{variant:"ghost",size:"sm",onClick:()=>void w(!0),children:l.logsBtn}),(0,V.jsx)(Vn,{open:v,onOpenChange:d,trigger:(0,V.jsx)(te,{variant:"destructive",size:"sm",style:{marginInlineStart:"auto"},children:l.uninstallBtn}),title:l.uninstallTitle,description:l.uninstallDesc,confirmLabel:l.uninstallConfirm,cancelLabel:i,onConfirm:s})]})]})]})}var Ge=G(Je(),1);var yt=G(Je(),1),ke=G(ie(),1);function Kn({options:e,value:t,defaultValue:a=null,onChange:n,placeholder:l="Choose\u2026",label:i,hint:u,error:o,optional:c=!1,size:r="md",disabled:m=!1,name:v,required:d,id:p,className:y,"aria-label":w,ref:b}){let f=(0,yt.useId)(),s=p??`${f}-trigger`,g=`${f}-list`,h=`${f}-label`,x=`${f}-message`,z=N=>`${f}-option-${N}`,[S,E]=(0,yt.useState)(a),A=t!==void 0?t:S,T=e.find(N=>N.value===A)??null,[M,ae]=(0,yt.useState)(!1),[Z,ge]=(0,yt.useState)(-1),[se,we]=(0,yt.useState)(null),[I,ne]=(0,yt.useState)(null),X=(0,yt.useRef)(null),de=(0,yt.useRef)(null),fe=(0,yt.useRef)({text:"",at:0}),H=!!o,q=xc(o)?o:xc(u)?u:null,qe=u2.includes(r)?r:"md",$=N=>N>=0&&N<e.length&&!e[N].disabled,C=()=>e.findIndex(N=>!N.disabled),D=()=>{for(let N=e.length-1;N>=0;N--)if(!e[N].disabled)return N;return-1},j=(N,W)=>{for(let Le=N+W;Le>=0&&Le<e.length;Le+=W)if(!e[Le].disabled)return Le;return N},ee=N=>{if(m||!e.length)return;let W=e.findIndex(Le=>Le.value===A);ge(N??($(W)?W:C())),ae(!0)},P=(N=!0)=>{ae(!1),ne(null),we(null),N&&X.current?.focus({preventScroll:!0})},U=N=>{if(!$(N))return;let W=e[N];t===void 0&&E(W.value),W.value!==A&&n?.(W.value,W),P()},Me=()=>{let N=X.current;if(!N)return;let W=N.getBoundingClientRect(),Le=4,Ea=8,dn=window.innerHeight-W.bottom-Le-Ea,Na=W.top-Le-Ea,ea=Math.min(de.current?.scrollHeight??280,288),Y=dn<Math.min(ea,160)&&Na>dn,_i=Math.max(W.width,180),Cu=Math.min(Math.max(Ea,W.left),window.innerWidth-_i-Ea);we({top:Y?W.top-Le:W.bottom+Le,left:Cu,width:_i,maxHeight:Math.max(120,Math.min(288,Y?Na:dn)),up:Y})};(0,yt.useLayoutEffect)(()=>{if(!M)return;let N=de.current;N&&"showPopover"in N&&!N.matches(":popover-open")&&N.showPopover(),Me();let W=()=>Me();return window.addEventListener("resize",W),window.addEventListener("scroll",W,!0),()=>{window.removeEventListener("resize",W),window.removeEventListener("scroll",W,!0),N&&"hidePopover"in N&&N.matches(":popover-open")&&N.hidePopover()}},[M]),(0,yt.useEffect)(()=>{if(!M)return;let N=W=>{let Le=W.target;X.current?.contains(Le)||de.current?.contains(Le)||P(!1)};return document.addEventListener("pointerdown",N,!0),()=>document.removeEventListener("pointerdown",N,!0)},[M]),(0,yt.useLayoutEffect)(()=>{if(!M||Z<0)return;let N=de.current?.querySelector(`[data-index="${Z}"]`);N&&(ne({top:N.offsetTop,height:N.offsetHeight}),N.scrollIntoView({block:"nearest"}))},[Z,M,se]);let Ca=N=>{let W=Date.now();fe.current.text=W-fe.current.at>700?N:fe.current.text+N,fe.current.at=W;let Le=fe.current.text.toLowerCase(),Ea=M?Z:e.findIndex(ea=>ea.value===A),Na=[...e.keys()].map(ea=>(ea+Ea+(Le.length===1?1:0)+e.length)%e.length).find(ea=>$(ea)&&e[ea].label.toLowerCase().startsWith(Le));Na!==void 0&&(M?ge(Na):U(Na))},sn=N=>{if(!m){if(!M){N.key==="ArrowDown"||N.key==="ArrowUp"||N.key==="Enter"||N.key===" "?(N.preventDefault(),ee()):N.key.length===1&&!N.metaKey&&!N.ctrlKey&&!N.altKey&&Ca(N.key);return}switch(N.key){case"ArrowDown":N.preventDefault(),ge(W=>j(W,1));break;case"ArrowUp":N.preventDefault(),ge(W=>j(W,-1));break;case"Home":case"PageUp":N.preventDefault(),ge(C());break;case"End":case"PageDown":N.preventDefault(),ge(D());break;case"Enter":case" ":N.preventDefault(),N.key===" "&&Date.now()-fe.current.at<700?Ca(" "):U(Z);break;case"Escape":N.preventDefault(),P();break;case"Tab":P(!1);break;default:N.key.length===1&&!N.metaKey&&!N.ctrlKey&&!N.altKey&&Ca(N.key)}}};return(0,ke.jsxs)("div",{className:["ui-selc",y].filter(Boolean).join(" "),"data-size":qe,"data-open":M||void 0,"data-invalid":H||void 0,"data-disabled":m||void 0,children:[(0,ke.jsx)("style",{href:"ui-select-clean",precedence:"default",children:r2}),i!=null&&(0,ke.jsxs)("div",{className:"ui-selc__head",children:[(0,ke.jsx)("label",{className:"ui-selc__label",id:h,htmlFor:s,children:i}),c&&(0,ke.jsx)("span",{className:"ui-selc__optional",children:"Optional"})]}),(0,ke.jsxs)("button",{ref:N=>{X.current=N,typeof b=="function"?b(N):b&&(b.current=N)},id:s,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":M,"aria-controls":g,"aria-activedescendant":M&&Z>=0?z(Z):void 0,"aria-label":w,"aria-labelledby":w?void 0:i!=null?`${h} ${s}`:void 0,"aria-describedby":q?x:void 0,"aria-invalid":H||void 0,"aria-required":d||void 0,disabled:m,onClick:()=>M?P():ee(),onKeyDown:sn,children:[T?.icon&&(0,ke.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:T.icon}),(0,ke.jsx)("span",{className:"ui-selc__value","data-empty":T?void 0:"",title:T?.label,children:T?T.label:l}),(0,ke.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,ke.jsx)(o2,{})})]}),v&&(0,ke.jsx)("input",{type:"hidden",name:v,value:A??""}),M&&(0,ke.jsxs)("div",{ref:de,id:g,className:"ui-selc__list",role:"listbox","aria-labelledby":i!=null?h:void 0,"aria-label":i==null?w??l:void 0,popover:"manual","data-up":se?.up||void 0,style:se?{top:se.up?void 0:se.top,bottom:se.up?window.innerHeight-se.top:void 0,left:se.left,width:se.width,maxHeight:se.maxHeight}:void 0,onPointerLeave:()=>ge(-1),children:[I&&(0,ke.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${I.top}px)`,height:I.height}}),e.map((N,W)=>(0,ke.jsxs)("div",{id:z(W),className:"ui-selc__option",role:"option","data-index":W,"aria-selected":N.value===A,"aria-disabled":N.disabled||void 0,"data-active":W===Z||void 0,onPointerMove:()=>N.disabled||W===Z||ge(W),onPointerDown:Le=>Le.preventDefault(),onClick:()=>U(W),children:[N.icon&&(0,ke.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:N.icon}),(0,ke.jsxs)("span",{className:"ui-selc__text",children:[(0,ke.jsx)("span",{className:"ui-selc__option-label",children:N.label}),N.description&&(0,ke.jsx)("span",{className:"ui-selc__option-hint",children:N.description})]}),(0,ke.jsx)("span",{className:"ui-selc__check","aria-hidden":"true",children:N.value===A&&(0,ke.jsx)(c2,{})})]},N.value))]}),q&&(0,ke.jsx)("p",{className:"ui-selc__message",id:x,"aria-live":xc(o)?"polite":void 0,children:q},xc(o)?"error":"hint")]})}var u2=["sm","md","lg"],xc=e=>e!=null&&typeof e!="boolean"&&e!=="";function o2(){return(0,ke.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ke.jsx)("path",{d:"m7 10 5 5 5-5"})})}function c2(){return(0,ke.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ke.jsx)("path",{className:"ui-selc__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var r2=`
/* Colors and motion as variables \u2013 override them on .ui-selc (see Theming in the docs) */
.ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-selc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-selc-surface: var(--aui-surface, #ffffff);
  --ui-selc-menu: var(--aui-surface, #ffffff);
  --ui-selc-glow: rgba(0, 0, 0, 0.045);
  --ui-selc-readonly: rgba(0, 0, 0, 0.02);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 8px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px -2px rgba(0, 0, 0, 0.06);
  --ui-selc-danger: var(--aui-danger, #c4320a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-selc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-selc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-selc[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-selc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height and 16px text */
@media (pointer: coarse) {
  .ui-selc { --fs: 16px; }
  .ui-selc[data-size="sm"] { --h: 34px; }
  .ui-selc[data-size="md"] { --h: 38px; }
  .ui-selc[data-size="lg"] { --h: 40px; }
}

.ui-selc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-selc__label { min-width: 0; font-weight: 500; color: var(--ui-selc-title); overflow-wrap: anywhere; cursor: default; }
.ui-selc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); }

/* The field: the Text Field's look \u2013 white, a hairline edge that firms up on hover and while open */
.ui-selc__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: var(--h);
  min-width: 0;
  margin: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-selc-surface);
  box-shadow: var(--ui-selc-shadow);
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-selc-ink);
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-selc__trigger:hover { box-shadow: var(--ui-selc-shadow-hover); }
.ui-selc[data-open] .ui-selc__trigger { box-shadow: var(--ui-selc-shadow-open); }
.ui-selc__trigger:focus-visible { outline: 2px solid var(--ui-selc-focus); outline-offset: 2px; }
.ui-selc[data-invalid] .ui-selc__trigger { box-shadow: 0 0 0 1px var(--ui-selc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-selc__trigger:disabled { background: var(--ui-selc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-selc[data-disabled] { opacity: 0.55; }

.ui-selc__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__value[data-empty] { color: var(--ui-selc-faint); }
.ui-selc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); }
.ui-selc__icon > svg, .ui-selc__icon > img { display: block; width: 16px; height: 16px; }
.ui-selc__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); transition: transform 240ms var(--ui-selc-ease); }
.ui-selc[data-open] .ui-selc__chevron { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-selc__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: 10px;
  background: var(--ui-selc-menu);
  box-shadow: var(--ui-selc-shadow-menu);
  color: var(--ui-selc-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-selc-in 200ms var(--ui-selc-ease) both;
}
.ui-selc__list[data-up] { transform-origin: bottom center; }
.ui-selc__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-selc__glow {
  position: absolute;
  top: 0;
  left: 4px;
  right: 4px;
  border-radius: 6px;
  background: var(--ui-selc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-selc-ease), height 180ms var(--ui-selc-ease);
}

.ui-selc__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 6px 8px;
  box-sizing: border-box;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  user-select: none;
}
.ui-selc__option[aria-disabled] { color: var(--ui-selc-faint); cursor: default; }
.ui-selc__option[aria-disabled] .ui-selc__icon { opacity: 0.5; }
.ui-selc__text { display: grid; flex: 1; min-width: 0; }
.ui-selc__option-label { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__option[aria-selected="true"] .ui-selc__option-label { font-weight: 500; }
.ui-selc__option-hint { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-selc-subtle); }
.ui-selc__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-ink); }
.ui-selc__tick { stroke-dasharray: 1; animation: ui-selc-draw 280ms 40ms var(--ui-selc-ease) both; }
@media (pointer: coarse) {
  .ui-selc__option { min-height: 40px; font-size: 15px; }
}

.ui-selc__message { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); overflow-wrap: anywhere; animation: ui-selc-message 260ms var(--ui-selc-ease); }
.ui-selc[data-invalid] .ui-selc__message { color: var(--ui-selc-danger); }

@keyframes ui-selc-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
.ui-selc__list[data-up] { animation-name: ui-selc-in-up; }
@keyframes ui-selc-in-up {
  from { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ui-selc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes ui-selc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-selc *, .ui-selc__list { animation-duration: 1ms !important; }
  .ui-selc__glow, .ui-selc__chevron, .ui-selc__trigger { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-selc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-selc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-selc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-selc-surface: var(--aui-surface, #1c1c1e);
  --ui-selc-menu: var(--aui-surface, #1f1f22);
  --ui-selc-glow: rgba(255, 255, 255, 0.07);
  --ui-selc-readonly: rgba(255, 255, 255, 0.03);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 32px -8px rgba(0, 0, 0, 0.6);
  --ui-selc-danger: var(--aui-danger, #ff8a7a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var va=G(ie(),1);function Eh({orientation:e="horizontal",decorative:t=!0,label:a,className:n,...l}){let i=e==="vertical",u=!i&&a!=null&&a!==!1&&a!=="",o=u&&(typeof a=="string"||typeof a=="number")?String(a):void 0,c=t?u?{}:{role:"none"}:{role:"separator","aria-orientation":i?"vertical":void 0,"aria-label":o};return(0,va.jsxs)(va.Fragment,{children:[(0,va.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:s2}),(0,va.jsx)("div",{className:["ui-sepc",n].filter(Boolean).join(" "),"data-orientation":i?"vertical":"horizontal","data-label":u?"":void 0,...c,...l,children:u&&(0,va.jsxs)(va.Fragment,{children:[(0,va.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,va.jsx)("span",{className:"ui-sepc__label",children:a}),(0,va.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var s2=`
/* Colors as variables \u2013 override them on .ui-sepc (see Theming in the docs) */
.ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-sepc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-sepc-weight: 0.5px;
  flex: none;
  box-sizing: border-box;
}

/* A line across: a border, so it stays one crisp device pixel on any screen */
.ui-sepc[data-orientation="horizontal"]:not([data-label]) {
  width: 100%;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* Upright between tools: 16px high, centred in its row \u2013 set height to change it */
.ui-sepc[data-orientation="vertical"] {
  display: inline-block;
  align-self: center;
  width: 0;
  vertical-align: middle;
  height: 16px;
  border-inline-start: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* With a label: line \xB7 word \xB7 line, the word in the middle */
.ui-sepc[data-label] {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-sepc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-sepc__line {
  flex: 1 1 0;
  min-width: 12px;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}
/* A long label wraps inside the middle rather than pushing the lines out */
.ui-sepc__label {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 80%;
  text-align: center;
  overflow-wrap: anywhere;
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-sepc { --ui-sepc-line: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-sepc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
}
`;var R=G(ie(),1);function Nh({locale:e,schemas:t,projects:a,providers:n,entries:l,guides:i,guideOpen:u,onGuideOpenChange:o,onReload:c}){let r=wt[e].entries,m=wt[e].connect.cancel,[v,d]=(0,Ge.useState)("feishu"),[p,y]=(0,Ge.useState)(""),[w,b]=(0,Ge.useState)(""),[f,s]=(0,Ge.useState)("__auto__"),[g,h]=(0,Ge.useState)("__auto__"),[x,z]=(0,Ge.useState)(""),[S,E]=(0,Ge.useState)({}),[A,T]=(0,Ge.useState)(!1),[M,ae]=(0,Ge.useState)(null),[Z,ge]=(0,Ge.useState)(null),[se,we]=(0,Ge.useState)(null),[I,ne]=(0,Ge.useState)("/reins help"),[X,de]=(0,Ge.useState)(null),[fe,H]=(0,Ge.useState)(!1),[q,qe]=(0,Ge.useState)(!1),[$,C]=(0,Ge.useState)(!1),[D,j]=(0,Ge.useState)(!1),[ee,P]=(0,Ge.useState)(null);(0,Ge.useEffect)(()=>{!p&&t.length>0&&y(t[0].name)},[t,p]);let U=t.find(O=>O.name===p)??t[0];(0,Ge.useEffect)(()=>{if(!U)return;let O={};for(let ye of U.fields)ye.default!==void 0?O[ye.name]=ye.default:ye.type==="select"&&ye.options?.[0]?O[ye.name]=ye.options[0]:O[ye.name]="";E(O)},[U?.name,e]);async function Me(O,ye){await mc(O),K.success(ye)}async function Ca(){if(U){T(!0);try{let O={};for(let dt of U.fields){let za=S[dt.name];O[dt.name]=dt.type==="number"?Number(za||0):String(za??"")}let ye=await be("/api/reins/entries",{method:"POST",body:JSON.stringify({kind:U.name,name:w.trim()||`${U.name}-entry`,projectId:f==="__auto__"?null:f,providerInstanceId:g==="__auto__"?null:g,model:x.trim()||null,config:O})});ae(ye.secret||null),b(""),K.success(r.createdToast),await c()}catch(O){K.error(r.createFailToast,{description:O instanceof Error?O.message:String(O)})}finally{T(!1)}}}async function sn(O){try{let ye=O.enabled?"stop":"start";await be(`/api/reins/entries/${encodeURIComponent(O.id)}/${ye}`,{method:"POST",body:"{}"}),K.success(O.enabled?r.stoppedToast:r.startedToast),await c()}catch(ye){K.error(r.createFailToast,{description:ye instanceof Error?ye.message:String(ye)})}}async function N(){ee&&(await be(`/api/reins/entries/${encodeURIComponent(ee.id)}`,{method:"DELETE"}),Z?.id===ee.id&&ge(null),K(r.deletedToast,{description:ee.name}),P(null),await c())}async function W(O){ge(O);try{let[ye,dt]=await Promise.all([be(`/api/reins/entries/${encodeURIComponent(O.id)}/inspect`),be(`/api/reins/entries/${encodeURIComponent(O.id)}/simulate`,{method:"POST",body:JSON.stringify({text:I})})]);we(ye),de(dt)}catch(ye){K.error(r.createFailToast,{description:ye instanceof Error?ye.message:String(ye)})}}async function Le(){if(Z){H(!0);try{let O=await be(`/api/reins/entries/${encodeURIComponent(Z.id)}/simulate`,{method:"POST",body:JSON.stringify({text:I})});de(O)}catch(O){K.error(r.createFailToast,{description:O instanceof Error?O.message:String(O)})}finally{H(!1)}}}let Ea={feishu:[{id:"f1",label:r.fStep1,cue:r.fStep1Cue,imageSrc:qt("feishu-step1-official",e),imageAlt:r.fStep1,action:(0,R.jsx)("a",{className:"reins-link-btn",href:e==="en"?"https://open.larksuite.com/app":"https://open.feishu.cn/app",target:"_blank",rel:"noopener",children:r.fStep1Btn})},{id:"f2",label:r.fStep2,cue:r.fStep2Cue,imageSrc:qt("feishu-step3-start",e),imageAlt:r.fStep2,action:(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(te,{size:"sm",onClick:()=>void Me(i?.feishu.permissionsJson||"",r.copiedPerms),children:r.copyPermsBtn}),(0,R.jsx)(te,{variant:"secondary",size:"sm",onClick:()=>qe(!0),children:r.fStep2Btn})]})},{id:"f3",label:r.fStep3,cue:r.fStep3Cue,imageSrc:"/reins/assets/guides/feishu-step4-events.png",imageAlt:r.fStep3,action:(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(te,{variant:"secondary",size:"sm",onClick:()=>void Me("im.message.receive_v1","im.message.receive_v1"),children:"im.message.receive_v1"}),(0,R.jsx)(te,{variant:"secondary",size:"sm",onClick:()=>void Me("card.action.trigger","card.action.trigger"),children:"card.action.trigger"})]})}],webhook:[{id:"w1",label:r.wStep1,cue:r.wStep1Cue,imageSrc:qt("webhook-step1",e),imageAlt:r.wStep1},{id:"w2",label:r.wStep2,cue:r.wStep2Cue,action:(0,R.jsx)(te,{size:"sm",onClick:()=>C(!0),children:r.wViewExampleBtn})}],bots:[{id:"b1",label:r.bStep1,cue:r.bStep1Cue,imageSrc:qt("bots-telegram",e),imageAlt:r.bStep1},{id:"b2",label:r.bStep2,cue:r.bStep2Cue,imageSrc:qt("bots-slack",e),imageAlt:r.bStep2}]},dn=t.map(O=>({value:O.name,label:O.label})),Na=[{value:"__auto__",label:r.projectAuto},...a.map(O=>({value:O.projectId,label:O.title,description:O.workspaceRoot}))],ea=[{value:"__auto__",label:r.providerAuto},...n.map(O=>({value:O.instanceId,label:O.displayName||O.instanceId,description:O.status}))],Y=`curl -X POST http://127.0.0.1:18789/api/hooks/entry/<ENTRY_ID> \\
  -H "Authorization: Bearer <t3_ek_secret>" \\
  -H "Content-Type: application/json" \\
  -d '{"id":"run_42","event":"ci_failed","source":"github-actions","title":"Typecheck failed"}'`,_i=(0,R.jsxs)(ct,{children:[(0,R.jsx)(Tt,{title:r.listTitle,titleAs:"h2",description:r.listDesc,action:l.length>0?(0,R.jsx)(Ke,{size:"sm",children:l.length}):void 0}),(0,R.jsx)(rt,{children:l.length===0?(0,R.jsx)(yc,{bare:!0,title:r.emptyTitle,text:r.emptyText}):(0,R.jsx)("div",{children:l.map((O,ye)=>{let dt=O.runtimeStatus||(O.enabled?"enabled":"stopped"),za=dt==="ws_connected"||dt==="running"||O.enabled;return(0,R.jsxs)(Ge.Fragment,{children:[ye>0&&(0,R.jsx)(Eh,{}),(0,R.jsxs)("div",{className:"reins-list-item",children:[(0,R.jsxs)("div",{className:"reins-stack",style:{gap:6,flex:1,minWidth:200},children:[(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)("span",{className:"reins-led","data-state":za?"ok":"off"}),(0,R.jsx)("strong",{style:{fontSize:13.5},children:O.name}),(0,R.jsx)(Ke,{children:O.kind}),(0,R.jsx)(Ke,{tone:za?"success":"neutral",live:dt==="ws_connected",dot:!za,children:dt})]}),(0,R.jsx)(Ze,{readOnly:!0,copyable:!0,size:"sm",value:O.webhookUrl,"aria-label":"Webhook URL"})]}),(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(te,{size:"sm",variant:O.enabled?"secondary":"primary",onClick:()=>void sn(O),children:O.enabled?r.stop:r.start}),(0,R.jsx)(te,{size:"sm",variant:"secondary",onClick:()=>void W(O),children:r.inspectBtn}),(0,R.jsx)(te,{size:"sm",variant:"destructive",onClick:()=>P(O),children:r.deleteBtn})]})]})]},O.id)})})})]}),Cu=(0,R.jsxs)(ct,{children:[(0,R.jsx)(Tt,{title:r.newTitle,titleAs:"h2",description:r.newDesc}),(0,R.jsx)(rt,{children:(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsx)(Kn,{label:r.kindLabel,options:dn,value:p||null,onChange:y}),(0,R.jsx)(Ze,{label:r.nameLabel,value:w,onChange:O=>b(O.target.value),placeholder:r.namePlaceholder}),(0,R.jsx)(Kn,{label:r.projectLabel,options:Na,value:f,onChange:s}),(0,R.jsx)(Kn,{label:r.providerLabel,options:ea,value:g,onChange:h}),(0,R.jsx)(Ze,{label:r.modelLabel,optional:r.modelOptional,value:x,onChange:O=>z(O.target.value),placeholder:r.modelPlaceholder}),U?.fields.map(O=>{let ye=S[O.name]??"";return O.type==="select"?(0,R.jsx)(Kn,{label:O.label,hint:O.help,options:(O.options||[]).map(dt=>({value:dt,label:dt})),value:String(ye),onChange:dt=>E(za=>({...za,[O.name]:dt}))},O.name):(0,R.jsx)(Ze,{label:O.label,hint:O.help,type:O.type==="password"?"password":O.type==="number"?"number":"text",placeholder:O.placeholder,value:String(ye),onChange:dt=>E(za=>({...za,[O.name]:dt.target.value}))},O.name)}),M&&(0,R.jsx)(Ze,{label:r.webhookSecretLabel,readOnly:!0,copyable:!0,value:M})]})}),(0,R.jsxs)(wa,{children:[(0,R.jsx)("span",{children:r.secretNote}),(0,R.jsx)(te,{loading:A,style:{marginInlineStart:"auto"},onClick:()=>void Ca(),children:r.createBtn})]})]});return(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsx)(bi,{locale:e,title:r.guideTitle,description:r.guideDesc,open:u,onOpenChange:o,topControls:(0,R.jsx)("div",{style:{marginTop:10},children:(0,R.jsx)(cn,{"aria-label":r.channelSwitchAria,size:"sm",value:v,onChange:O=>d(O),options:[{value:"feishu",label:r.channels.feishu},{value:"webhook",label:r.channels.webhook},{value:"bots",label:r.channels.bots}]})}),headerAction:v==="feishu"?(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(te,{variant:"secondary",size:"sm",onClick:()=>j(!0),children:r.aiPromptBtn}),(0,R.jsx)(te,{size:"sm",onClick:()=>void Me(i?.feishu.permissionsJson||"",r.copiedPerms),children:r.copyPermsBtn})]}):void 0,steps:Ea[v]}),(0,R.jsx)("div",{className:"reins-grid-2",children:l.length>0?(0,R.jsxs)(R.Fragment,{children:[_i,Cu]}):(0,R.jsxs)(R.Fragment,{children:[Cu,_i]})}),(0,R.jsx)(Vn,{open:!!ee,onOpenChange:O=>{O||P(null)},title:r.deleteTitle,description:`${r.deleteDescPrefix}${ee?.name||""}${r.deleteDescSuffix}`,confirmLabel:r.confirmDelete,cancelLabel:m,onConfirm:N}),(0,R.jsx)(rn,{open:!!Z,onOpenChange:O=>{O||ge(null)},size:"lg",title:`${r.inspectPrefix}${Z?.name||""}`,description:r.inspectDesc,children:(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)("div",{style:{flex:1,minWidth:220},children:(0,R.jsx)(Ze,{"aria-label":"Simulate input",value:I,onChange:O=>ne(O.target.value),placeholder:r.simPlaceholder})}),(0,R.jsx)(te,{loading:fe,onClick:()=>void Le(),children:r.runSimBtn})]}),(0,R.jsx)(ha,{language:"json",filename:"dispatch-plan.json",maxHeight:180,code:X?JSON.stringify(X.plan,null,2):"{}"}),(0,R.jsx)(ha,{language:"json",filename:"feishu-card-v2.json",maxHeight:220,code:X?JSON.stringify(X.card,null,2):"{}"}),se&&(se.triggers.length>0||se.deliveries.length>0)&&(0,R.jsx)(ha,{language:"json",filename:"recent-events.json",maxHeight:180,code:JSON.stringify(se,null,2)})]})}),(0,R.jsx)(rn,{open:q,onOpenChange:qe,size:"lg",title:r.permsModalTitle,description:r.permsModalDesc,children:(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsx)(ha,{language:"json",filename:"feishu-permissions.json",maxHeight:260,code:i?.feishu.permissionsJson||"{}",onCopy:()=>K.success(r.copiedPerms)}),(0,R.jsx)(ha,{language:"bash",filename:"feishu-commands.txt",maxHeight:200,code:i?.feishu.commandCheatsheet.map(O=>`${O.cmd}  # ${O.desc}`).join(`
`)||""})]})}),(0,R.jsx)(rn,{open:$,onOpenChange:C,size:"lg",title:r.webhookModalTitle,description:r.webhookModalDesc,children:(0,R.jsx)(ha,{language:"bash",filename:"webhook-trigger.sh",wrap:!0,maxHeight:260,code:Y})}),(0,R.jsx)(rn,{open:D,onOpenChange:j,size:"lg",title:r.promptModalTitle,description:r.promptModalDesc,children:(0,R.jsx)(ha,{language:"bash",filename:"feishu-setup-prompt.txt",wrap:!0,maxHeight:320,code:i?.feishu.defaultAiPrompt||"...",onCopy:()=>K.success(r.copiedPrompt)})})]})}var Pe=G(Je(),1);var B=G(ie(),1);function zh({locale:e,status:t,guides:a,guideOpen:n,onGuideOpenChange:l,onReload:i}){let u=t?.tunnel,o=t?.accessKey,c=wt[e].tunnel,r=wt[e].toolbar,m=wt[e].connect.cancel,v=u?.suggestedHostname||"t3-macbook-air.your-domain.com",[d,p]=(0,Pe.useState)("off"),[y,w]=(0,Pe.useState)(""),[b,f]=(0,Pe.useState)(""),[s,g]=(0,Pe.useState)(""),[h,x]=(0,Pe.useState)("auto"),[z,S]=(0,Pe.useState)(!1),[E,A]=(0,Pe.useState)(!1),[T,M]=(0,Pe.useState)(!1),[ae,Z]=(0,Pe.useState)(!1),[ge,se]=(0,Pe.useState)(null),[we,I]=(0,Pe.useState)(""),[ne,X]=(0,Pe.useState)(!1),[de,fe]=(0,Pe.useState)("iPhone / Android App"),[H,q]=(0,Pe.useState)(null),[qe,$]=(0,Pe.useState)(!1),[C,D]=(0,Pe.useState)("quick"),[j,ee]=(0,Pe.useState)(!1);(0,Pe.useEffect)(()=>{u&&(p(u.mode),f(u.namedHostname||""),g(u.externalUrl||""),x(u.protocol||"auto"),S(!!u.autoStart),u.hasNamedToken&&!y&&w("\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"))},[u?.mode,u?.namedHostname,u?.externalUrl,u?.protocol,u?.autoStart,u?.hasNamedToken]);async function P(){A(!0);try{await be("/api/reins/tunnel",{method:"PUT",body:JSON.stringify({mode:d,namedToken:y,namedHostname:b,externalUrl:s,protocol:h,autoStart:z})}),K.success(c.savedToast),await i()}catch(Y){K.error(c.saveFailToast,{description:Y instanceof Error?Y.message:String(Y)})}finally{A(!1)}}async function U(){M(!0);try{await be("/api/reins/tunnel/start",{method:"POST",body:"{}"}),K.success(c.startedToast),setTimeout(()=>void i(),1500),await i()}catch(Y){K.error(c.startFailToast,{description:Y instanceof Error?Y.message:String(Y)})}finally{M(!1)}}async function Me(){await be("/api/reins/tunnel/stop",{method:"POST",body:"{}"}),K(c.stoppedToast),await i()}async function Ca(){Z(!0);try{let Y=await be("/api/reins/tunnel/install-cloudflared",{method:"POST",body:"{}"});K.success(c.cfReadyToast,{description:Y.version||Y.path}),await i()}catch(Y){K.error(c.installFailToast,{description:Y instanceof Error?Y.message:String(Y)})}finally{Z(!1)}}async function sn(){let Y=await be("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({generate:!0,enabled:!0})});Y.generatedKey&&se(Y.generatedKey),K.success(c.akGenToast),await i()}async function N(){try{await be("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({customKey:we,enabled:!0})}),I(""),K.success(c.akCustomToast),await i()}catch(Y){K.error(c.saveFailToast,{description:Y instanceof Error?Y.message:String(Y)})}}async function W(Y){await be("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({enabled:Y})}),K(Y?c.akToggleOn:c.akToggleOff),await i()}async function Le(){await be("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({clear:!0})}),se(null),K(c.akClearedToast),await i()}async function Ea(){$(!0);try{let Y=await be("/api/reins/t3/mobile-pairing-link",{method:"POST",body:JSON.stringify({label:de.trim()||"T3 Mobile App"})});q(Y),K.success(c.mobileGenToast)}catch(Y){K.error(c.mobileFailToast,{description:Y instanceof Error?Y.message:String(Y)})}finally{$(!1)}}let dn=[{value:"off",label:c.modes.offLabel,description:c.modes.offDesc},{value:"quick",label:c.modes.quickLabel,description:c.modes.quickDesc},{value:"named",label:c.modes.namedLabel,description:c.modes.namedDesc},{value:"external",label:c.modes.externalLabel,description:c.modes.externalDesc}],Na=[{value:"auto",label:c.protocols.autoLabel,description:c.protocols.autoDesc},{value:"http2",label:c.protocols.http2Label,description:c.protocols.http2Desc},{value:"quic",label:c.protocols.quicLabel,description:c.protocols.quicDesc}],ea={quick:[{id:"q1",label:c.qStep1,cue:c.qStep1Cue,imageSrc:qt("cf-quick-step1",e),imageAlt:c.qStep1},{id:"q2",label:c.qStep2,cue:c.qStep2Cue,imageSrc:qt("cf-quick-step2",e),imageAlt:c.qStep2}],named:[{id:"n1",label:c.nStep1,cue:c.nStep1Cue,action:(0,B.jsx)("a",{className:"reins-link-btn",href:"https://one.dash.cloudflare.com",target:"_blank",rel:"noopener",children:c.nStep1Btn})},{id:"n2",label:c.nStep2,cue:c.nStep2Cue,imageSrc:qt("cf-named-step3",e),imageAlt:c.nStep2}],ai:[{id:"a1",label:c.aStep1,cue:c.aStep1Cue,imageSrc:qt("cf-ai-step1",e),imageAlt:c.aStep1,action:(0,B.jsx)(te,{size:"sm",onClick:()=>ee(!0),children:c.aStep1Btn})}]};return(0,B.jsxs)("div",{className:"reins-stack",children:[u?.status==="running"&&u.publicUrl&&(0,B.jsxs)("div",{className:"reins-live-banner",children:[(0,B.jsxs)("div",{className:"reins-live-banner-left",children:[(0,B.jsx)("span",{className:"reins-led","data-state":"ok"}),(0,B.jsx)(Ke,{tone:"success",size:"sm",children:c.liveBannerBadge}),(0,B.jsx)("span",{className:"reins-live-url reins-selectable",children:u.publicUrl})]}),(0,B.jsxs)("div",{className:"reins-row",children:[(0,B.jsx)(te,{variant:"secondary",size:"sm",onClick:()=>void mc(u.publicUrl||"").then(()=>K.success(r.copiedUrl)),children:r.copyUrl}),(0,B.jsx)("a",{className:"reins-secondary-link",href:u.publicUrl,target:"_blank",rel:"noopener",children:r.openPublic})]})]}),(0,B.jsxs)("div",{className:"reins-grid-2",children:[(0,B.jsxs)(ct,{children:[(0,B.jsx)(Tt,{title:c.title,titleAs:"h2",description:c.desc,action:u?.status==="running"&&u.publicUrl?(0,B.jsx)(Ke,{tone:"success",dot:!0,children:c.running}):u?.status==="error"?(0,B.jsx)(Ke,{tone:"danger",dot:!0,children:c.error}):(0,B.jsx)(Ke,{tone:"neutral",dot:!0,children:u?.mode==="off"?c.closed:u?.status||c.ready})}),(0,B.jsx)(rt,{children:(0,B.jsxs)("div",{className:"reins-stack",children:[(0,B.jsx)(Kn,{label:c.modeLabel,options:dn,value:d,onChange:p}),d==="named"&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Ze,{label:c.tokenLabel,type:"password",value:y,onChange:Y=>w(Y.target.value),placeholder:"eyJh..."}),(0,B.jsx)(Ze,{label:c.hostnameLabel,hint:c.hostnameHint,value:b,onChange:Y=>f(Y.target.value),placeholder:v})]}),d==="external"&&(0,B.jsx)(Ze,{label:c.externalLabel,value:s,onChange:Y=>g(Y.target.value),placeholder:`https://${v}`}),(0,B.jsx)(Kn,{label:c.protocolLabel,options:Na,value:h,onChange:x}),(0,B.jsx)(wu,{placement:"end",label:c.autoStartLabel,checked:z,onChange:Y=>S(Y.target.checked)}),u?.publicUrl&&u.status!=="running"&&(0,B.jsx)(Ze,{label:c.publicUrlLabel,readOnly:!0,copyable:!0,value:u.publicUrl})]})}),(0,B.jsxs)(wa,{children:[(0,B.jsx)("span",{children:u?.cloudflaredAvailable?`cloudflared ${u.cloudflaredVersion||c.ready}`:c.cfMissing}),(0,B.jsxs)("div",{className:"reins-row",style:{marginInlineStart:"auto"},children:[(0,B.jsx)(te,{variant:"secondary",size:"sm",loading:E,onClick:()=>void P(),children:c.save}),u?.status==="running"?(0,B.jsx)(te,{variant:"destructive",size:"sm",onClick:()=>void Me(),children:c.stop}):(0,B.jsx)(te,{size:"sm",loading:T,onClick:()=>void U(),children:c.start}),(0,B.jsx)(te,{variant:"ghost",size:"sm",loading:ae,onClick:()=>void Ca(),children:c.checkBin})]})]})]}),(0,B.jsxs)("div",{className:"reins-stack",children:[(0,B.jsxs)(ct,{children:[(0,B.jsx)(Tt,{title:c.akTitle,titleAs:"h2",description:c.akDesc,action:(0,B.jsx)(Ke,{tone:o?.enabled?"success":"warning",dot:!0,children:o?.enabled?c.akProtected:c.akDisabled})}),(0,B.jsx)(rt,{children:(0,B.jsxs)("div",{className:"reins-stack",children:[(0,B.jsx)(wu,{placement:"end",label:c.akEnableLabel,description:o?.envOverrideActive?c.akEnvDesc:void 0,checked:!!o?.enabled,onChange:Y=>void W(Y.target.checked)}),ge&&(0,B.jsx)(Ze,{label:c.akGeneratedLabel,readOnly:!0,copyable:!0,value:ge}),(0,B.jsx)(Ze,{label:c.akCustomLabel,type:"password",value:we,onChange:Y=>I(Y.target.value),placeholder:c.akCustomPlaceholder})]})}),(0,B.jsxs)(wa,{children:[(0,B.jsx)(te,{size:"sm",onClick:()=>void sn(),children:c.akGenBtn}),(0,B.jsx)(te,{variant:"secondary",size:"sm",onClick:()=>void N(),children:c.akSaveBtn}),(0,B.jsx)(Vn,{open:ne,onOpenChange:X,trigger:(0,B.jsx)(te,{variant:"destructive",size:"sm",style:{marginInlineStart:"auto"},children:c.akClearBtn}),title:c.akClearTitle,description:c.akClearDesc,confirmLabel:c.akClearBtn,cancelLabel:m,onConfirm:Le})]})]}),(0,B.jsxs)(ct,{children:[(0,B.jsx)(Tt,{title:c.mobileTitle,titleAs:"h2",description:c.mobileDesc}),(0,B.jsx)(rt,{children:(0,B.jsxs)("div",{className:"reins-stack",children:[(0,B.jsx)(Ze,{label:c.mobileLabel,value:de,onChange:Y=>fe(Y.target.value),placeholder:"iPhone / Android App"}),H&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Ze,{label:c.mobilePairUrl,readOnly:!0,copyable:!0,value:H.pairingUrl}),(0,B.jsx)(Ze,{label:"Deep Link",readOnly:!0,copyable:!0,value:H.deepLinkUrl})]})]})}),(0,B.jsxs)(wa,{children:[(0,B.jsx)("span",{children:c.mobileNeedTunnel}),(0,B.jsx)(te,{variant:"secondary",size:"sm",loading:qe,style:{marginInlineStart:"auto"},onClick:()=>void Ea(),children:c.mobileGenBtn})]})]})]})]}),(0,B.jsx)(bi,{locale:e,title:c.guideTitle,description:c.guideDesc,open:n,onOpenChange:l,topControls:(0,B.jsx)("div",{style:{marginTop:10},children:(0,B.jsx)(cn,{"aria-label":c.guideModesAria,size:"sm",value:C,onChange:Y=>D(Y),options:[{value:"quick",label:c.guideQuick},{value:"named",label:c.guideNamed},{value:"ai",label:c.guideAi}]})}),steps:ea[C]}),(0,B.jsx)(rn,{open:j,onOpenChange:ee,size:"lg",title:c.promptModalTitle,description:c.promptModalDesc,children:(0,B.jsx)(ha,{language:"bash",filename:"cloudflare-setup-prompt.txt",wrap:!0,maxHeight:340,code:a?.cloudflare.defaultAiPrompt||"...",onCopy:()=>K.success(c.promptCopied)})})]})}var k=G(ie(),1);function d2({tab:e}){switch(e){case"bind":return(0,k.jsxs)("svg",{className:"reins-nav-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,k.jsx)("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2.5"}),(0,k.jsx)("rect",{x:"9",y:"9",width:"6",height:"6",rx:"1"}),(0,k.jsx)("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"})]});case"tunnel":return(0,k.jsxs)("svg",{className:"reins-nav-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,k.jsx)("circle",{cx:"12",cy:"12",r:"9.5"}),(0,k.jsx)("path",{d:"M2.5 12h19"}),(0,k.jsx)("path",{d:"M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19Z"})]});case"entries":return(0,k.jsxs)("svg",{className:"reins-nav-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,k.jsx)("path",{d:"M12 3 3 7.5 12 12l9-4.5L12 3Z"}),(0,k.jsx)("path",{d:"M3 12l9 4.5 9-4.5"}),(0,k.jsx)("path",{d:"M3 16.5 12 21l9-4.5"})]});case"doctor":return(0,k.jsx)("svg",{className:"reins-nav-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,k.jsx)("path",{d:"M3 12h4l2.5-6 4 12 2.5-6H21"})})}}function f2(){return(0,k.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,k.jsx)("path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"})})}function p2(){return(0,k.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,k.jsx)("path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}),(0,k.jsx)("path",{d:"M21 3v6h-6"})]})}function Ah(){return typeof navigator>"u"?!1:/Mac/i.test(navigator.platform||navigator.userAgent)}function g2(){return typeof window>"u"||!("__TAURI_INTERNALS__"in window)?!1:Ah()}function m2(e,t){if(!e)return t;try{let a=new URL(e);return a.port?`:${a.port}`:a.hostname}catch{return e}}function h2(){let[e,t]=(0,Ve.useState)(()=>rh()),[a,n]=(0,Ve.useState)(()=>dh()),[l,i]=(0,Ve.useState)("bind"),[u,o]=(0,Ve.useState)(!0),[c,r]=(0,Ve.useState)(!1),[m,v]=(0,Ve.useState)(null),[d,p]=(0,Ve.useState)(null),[y,w]=(0,Ve.useState)(null),[b,f]=(0,Ve.useState)([]),[s,g]=(0,Ve.useState)([]),h=(0,Ve.useRef)(!1),[x,z]=(0,Ve.useState)({bind:!1,tunnel:!1,entries:!1}),S=Ah(),E=g2(),A=S?"\u2318":"\u2303",T=wt[a];(0,Ve.useEffect)(()=>{gc(e)},[e]),(0,Ve.useEffect)(()=>{vc(a)},[a]);let M=(0,Ve.useCallback)(async(H=!1)=>{r(!0);try{let[q,qe,$,C]=await Promise.all([be("/api/reins/status"),be(`/api/reins/guides?lang=${a}`),be(`/api/reins/entries/schemas?lang=${a}`),be("/api/reins/entries")]);p(q),w(qe),f($.schemas||[]);let D=C.entries||[];g(D),v(null),h.current||(h.current=!0,z({bind:!q.t3.connected,tunnel:q.tunnel.mode==="off",entries:D.length===0})),H&&K.success(T.toolbar.refreshedToast)}catch(q){let qe=q instanceof Error?q.message:String(q);v(qe),K.error(T.syncError,{description:qe})}finally{o(!1),r(!1)}},[a,T.syncError,T.toolbar.refreshedToast]);(0,Ve.useEffect)(()=>{M(!1)},[M]),(0,Ve.useEffect)(()=>{let H=q=>{!(q.metaKey||q.ctrlKey)||q.altKey||q.shiftKey||(q.key==="1"?(q.preventDefault(),i("bind")):q.key==="2"?(q.preventDefault(),i("tunnel")):q.key==="3"?(q.preventDefault(),i("entries")):q.key==="4"?(q.preventDefault(),i("doctor")):q.key.toLowerCase()==="r"&&(q.preventDefault(),M(!0)))};return window.addEventListener("keydown",H),()=>window.removeEventListener("keydown",H)},[M]),(0,Ve.useEffect)(()=>{if(typeof window>"u"||!("__TAURI_INTERNALS__"in window))return;let H=q=>{let $=q.target?.closest?.("a[href]");if(!$||$.target!=="_blank")return;let C=$.href;/^https?:\/\//i.test(C)&&(q.preventDefault(),fetch("/api/reins/open-external",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:C})}))};return document.addEventListener("click",H),()=>document.removeEventListener("click",H)},[]);let ae=!!d?.t3.connected,Z=ae?"ok":d?.t3.effectiveOrigin?"warn":"err",ge=d?.tunnel.status==="running"&&!!d?.tunnel.publicUrl,se=ge?"ok":d?.tunnel.status==="error"?"err":"off",we=!!d?.accessKey.enabled,I=!!d?.service?.running,ne=[{id:"bind",shortcut:`${A}1`,label:T.nav.bind,sub:T.nav.bindSub,led:Z},{id:"tunnel",shortcut:`${A}2`,label:T.nav.tunnel,sub:T.nav.tunnelSub,led:se},{id:"entries",shortcut:`${A}3`,label:T.nav.entries,sub:T.nav.entriesSub,count:s.length||void 0},{id:"doctor",shortcut:`${A}4`,label:T.nav.doctor,sub:T.nav.doctorSub,led:I?"ok":"warn"}],X=ne.find(H=>H.id===l)??ne[0],de=l!=="doctor",fe=de?x[l]:!1;return(0,k.jsxs)("div",{className:"reins-shell","data-tauri-mac":E?"true":void 0,children:[(0,k.jsxs)("aside",{className:"reins-sidebar",children:[(0,k.jsxs)("div",{className:"reins-sidebar-brand","data-tauri-drag-region":!0,children:[(0,k.jsxs)("div",{className:"reins-brand-left","data-tauri-drag-region":!0,children:[(0,k.jsx)("span",{className:"reins-brand-mark","data-tauri-drag-region":!0,children:"T3"}),(0,k.jsxs)("div",{className:"reins-brand-stack","data-tauri-drag-region":!0,children:[(0,k.jsx)("span",{className:"reins-brand-title","data-tauri-drag-region":!0,children:"T3 Reins"}),(0,k.jsx)("span",{className:"reins-brand-sub","data-tauri-drag-region":!0,children:T.brandRole})]})]}),(0,k.jsx)("span",{className:"reins-version-pill",children:"v0.2.2"})]}),(0,k.jsxs)("nav",{className:"reins-nav-section","aria-label":T.nav.sectionLabel,children:[(0,k.jsx)("div",{className:"reins-nav-heading",children:T.nav.sectionLabel}),(0,k.jsx)("div",{className:"reins-nav-list",children:ne.map(H=>{let q=l===H.id;return(0,k.jsxs)("button",{type:"button",className:"reins-nav-item","data-active":q?"true":"false","aria-current":q?"page":void 0,onClick:()=>i(H.id),children:[(0,k.jsx)(d2,{tab:H.id}),(0,k.jsx)("span",{className:"reins-nav-label",children:H.label}),(0,k.jsx)("kbd",{className:"reins-kbd",children:H.shortcut}),H.count!==void 0&&(0,k.jsx)("span",{className:"reins-nav-count",children:H.count}),H.led&&(0,k.jsx)("span",{className:"reins-led","data-state":H.led})]},H.id)})})]}),(0,k.jsx)("div",{className:"reins-sidebar-spacer","data-tauri-drag-region":!0}),(0,k.jsxs)("div",{className:"reins-telemetry",children:[(0,k.jsx)("div",{className:"reins-telemetry-title",children:T.telemetry.title}),(0,k.jsxs)("div",{className:"reins-telemetry-row",children:[(0,k.jsxs)("span",{className:"reins-telemetry-key",children:[(0,k.jsx)("span",{className:"reins-led","data-state":Z}),T.telemetry.rpc]}),(0,k.jsx)("span",{className:"reins-telemetry-val",children:ae?m2(d?.t3.effectiveOrigin,T.telemetry.paired):d?.t3.effectiveOrigin?T.telemetry.unpaired:T.telemetry.missing})]}),(0,k.jsxs)("div",{className:"reins-telemetry-row",children:[(0,k.jsxs)("span",{className:"reins-telemetry-key",children:[(0,k.jsx)("span",{className:"reins-led","data-state":se}),T.telemetry.tunnel]}),(0,k.jsx)("span",{className:"reins-telemetry-val",children:ge?d?.tunnel.mode||T.telemetry.live:T.telemetry.local})]}),(0,k.jsxs)("div",{className:"reins-telemetry-row",children:[(0,k.jsxs)("span",{className:"reins-telemetry-key",children:[(0,k.jsx)("span",{className:"reins-led","data-state":we?"ok":"warn"}),T.telemetry.keyGate]}),(0,k.jsx)("span",{className:"reins-telemetry-val",children:we?T.telemetry.on:T.telemetry.off})]}),(0,k.jsxs)("div",{className:"reins-telemetry-row",children:[(0,k.jsxs)("span",{className:"reins-telemetry-key",children:[(0,k.jsx)("span",{className:"reins-led","data-state":I?"ok":"off"}),T.telemetry.daemon]}),(0,k.jsx)("span",{className:"reins-telemetry-val",children:I?d?.service?.manager||T.telemetry.on:T.telemetry.off})]})]}),(0,k.jsxs)("div",{className:"reins-sidebar-footer",children:[(0,k.jsx)("a",{className:"reins-sidebar-t3btn",href:"/",target:"_blank",rel:"noopener",children:T.openT3}),(0,k.jsxs)("div",{className:"reins-sidebar-switches",children:[(0,k.jsx)(cn,{"aria-label":"Language",variant:"tray",fullWidth:!0,size:"sm",value:a,onChange:H=>n(H),options:[{value:"en",label:"EN"},{value:"zh",label:"\u4E2D\u6587"}]}),(0,k.jsx)(cn,{"aria-label":"Theme",variant:"tray",fullWidth:!0,size:"sm",value:e,onChange:H=>t(H),options:[{value:"light",label:T.light},{value:"dark",label:T.dark}]})]})]})]}),(0,k.jsxs)("main",{className:"reins-workspace",children:[(0,k.jsxs)("header",{className:"reins-pane-header","data-tauri-drag-region":!0,children:[(0,k.jsxs)("div",{className:"reins-pane-titles","data-tauri-drag-region":!0,children:[(0,k.jsx)("h1",{className:"reins-pane-title","data-tauri-drag-region":!0,children:X.label}),(0,k.jsx)("span",{className:"reins-pane-divider","aria-hidden":"true"}),(0,k.jsx)("span",{className:"reins-pane-sub","data-tauri-drag-region":!0,children:X.sub})]}),(0,k.jsxs)("div",{className:"reins-pane-actions",children:[de&&(0,k.jsx)(te,{variant:fe?"primary":"secondary",size:"sm",icon:(0,k.jsx)(f2,{}),onClick:()=>z(H=>({...H,[l]:!H[l]})),children:fe?T.toolbar.hideGuide:T.toolbar.showGuide}),(0,k.jsx)(te,{variant:"secondary",size:"sm",icon:(0,k.jsx)(p2,{}),title:`${T.toolbar.refresh} (${A}R)`,loading:c,onClick:()=>void M(!0),children:T.toolbar.refresh})]})]}),(0,k.jsx)("div",{className:"reins-canvas-scroll",children:(0,k.jsxs)("div",{className:"reins-canvas-inner",children:[m&&!d&&(0,k.jsx)(ct,{children:(0,k.jsx)(rt,{children:(0,k.jsxs)("div",{className:"reins-muted",children:[T.loadProblem,m]})})}),l==="bind"&&(0,k.jsx)(Sh,{locale:a,status:d,loading:u,guideOpen:x.bind,onGuideOpenChange:H=>z(q=>({...q,bind:H})),onReload:()=>M(!1)}),l==="tunnel"&&(0,k.jsx)(zh,{locale:a,status:d,guides:y,guideOpen:x.tunnel,onGuideOpenChange:H=>z(q=>({...q,tunnel:H})),onReload:()=>M(!1)}),l==="entries"&&(0,k.jsx)(Nh,{locale:a,schemas:b,projects:d?.projects||[],providers:d?.providers||[],entries:s,guides:y,guideOpen:x.entries,onGuideOpenChange:H=>z(q=>({...q,entries:H})),onReload:()=>M(!1)}),l==="doctor"&&(0,k.jsx)(Ch,{locale:a,status:d,entries:s,onReload:()=>M(!1)})]})})]}),(0,k.jsx)(sh,{position:"bottom-right"})]})}var kh=document.getElementById("root");kh&&(0,Oh.createRoot)(kh).render((0,k.jsx)(h2,{}));})();
/*! Bundled license information:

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
