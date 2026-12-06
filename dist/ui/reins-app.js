"use strict";(()=>{var wh=Object.create;var Nd=Object.defineProperty;var Th=Object.getOwnPropertyDescriptor;var Eh=Object.getOwnPropertyNames;var Nh=Object.getPrototypeOf,zh=Object.prototype.hasOwnProperty;var _a=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Ch=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of Eh(t))!zh.call(e,l)&&l!==a&&Nd(e,l,{get:()=>t[l],enumerable:!(n=Th(t,l))||n.enumerable});return e};var U=(e,t,a)=>(a=e!=null?wh(Nh(e)):{},Ch(t||!e||!e.__esModule?Nd(a,"default",{value:e,enumerable:!0}):a,e));var qd=_a(X=>{"use strict";var go=Symbol.for("react.transitional.element"),Oh=Symbol.for("react.portal"),Ah=Symbol.for("react.fragment"),Mh=Symbol.for("react.strict_mode"),Rh=Symbol.for("react.profiler"),Dh=Symbol.for("react.consumer"),kh=Symbol.for("react.context"),Hh=Symbol.for("react.forward_ref"),Uh=Symbol.for("react.suspense"),Bh=Symbol.for("react.memo"),Md=Symbol.for("react.lazy"),Lh=Symbol.for("react.activity"),qh=Symbol.for("react.view_transition"),zd=Symbol.iterator;function Yh(e){return e===null||typeof e!="object"?null:(e=zd&&e[zd]||e["@@iterator"],typeof e=="function"?e:null)}var Rd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Dd=Object.assign,kd={};function dl(e,t,a){this.props=e,this.context=t,this.refs=kd,this.updater=a||Rd}dl.prototype.isReactComponent={};dl.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};dl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Hd(){}Hd.prototype=dl.prototype;function mo(e,t,a){this.props=e,this.context=t,this.refs=kd,this.updater=a||Rd}var po=mo.prototype=new Hd;po.constructor=mo;Dd(po,dl.prototype);po.isPureReactComponent=!0;var Cd=Array.isArray;function fo(){}var Ee={H:null,A:null,T:null,S:null},Ud=Object.prototype.hasOwnProperty;function ho(e,t,a){var n=a.ref;return{$$typeof:go,type:e,key:t,ref:n!==void 0?n:null,props:a}}function jh(e,t){return ho(e.type,t,e.props)}function vo(e){return typeof e=="object"&&e!==null&&e.$$typeof===go}function Gh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Od=/\/+/g;function so(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Gh(""+e.key):t.toString(36)}function Xh(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(fo,fo):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function sl(e,t,a,n,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case go:case Oh:u=!0;break;case Md:return u=e._init,sl(u(e._payload),t,a,n,l)}}if(u)return l=l(e),u=n===""?"."+so(e,0):n,Cd(l)?(a="",u!=null&&(a=u.replace(Od,"$&/")+"/"),sl(l,t,a,"",function(s){return s})):l!=null&&(vo(l)&&(l=jh(l,a+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(Od,"$&/")+"/")+u)),t.push(l)),1;u=0;var c=n===""?".":n+":";if(Cd(e))for(var o=0;o<e.length;o++)n=e[o],i=c+so(n,o),u+=sl(n,t,a,i,l);else if(o=Yh(e),typeof o=="function")for(e=o.call(e),o=0;!(n=e.next()).done;)n=n.value,i=c+so(n,o++),u+=sl(n,t,a,i,l);else if(i==="object"){if(typeof e.then=="function")return sl(Xh(e),t,a,n,l);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return u}function hu(e,t,a){if(e==null)return e;var n=[],l=0;return sl(e,n,"","",function(i){return t.call(a,i,l++)}),n}function Vh(e){if(e._status===-1){var t=e._result,a=t();a.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var Ad=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Bd(e){var t=Ee.T,a={};a.types=t!==null?t.types:null,Ee.T=a;try{var n=e(),l=Ee.S;l!==null&&l(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(fo,Ad)}catch(i){Ad(i)}finally{t!==null&&a.types!==null&&(t.types=a.types),Ee.T=t}}function Ld(e){var t=Ee.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else Bd(Ld.bind(null,e))}var Qh={map:hu,forEach:function(e,t,a){hu(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return hu(e,function(){t++}),t},toArray:function(e){return hu(e,function(t){return t})||[]},only:function(e){if(!vo(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};X.Activity=Lh;X.Children=Qh;X.Component=dl;X.Fragment=Ah;X.Profiler=Rh;X.PureComponent=mo;X.StrictMode=Mh;X.Suspense=Uh;X.ViewTransition=qh;X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ee;X.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ee.H.useMemoCache(e)}};X.addTransitionType=Ld;X.cache=function(e){return function(){return e.apply(null,arguments)}};X.cacheSignal=function(){return null};X.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=Dd({},e.props),l=e.key;if(t!=null)for(i in t.key!==void 0&&(l=""+t.key),t)!Ud.call(t,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&t.ref===void 0||(n[i]=t[i]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];n.children=u}return ho(e.type,l,n)};X.createContext=function(e){return e={$$typeof:kh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Dh,_context:e},e};X.createElement=function(e,t,a){var n,l={},i=null;if(t!=null)for(n in t.key!==void 0&&(i=""+t.key),t)Ud.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(l[n]=t[n]);var u=arguments.length-2;if(u===1)l.children=a;else if(1<u){for(var c=Array(u),o=0;o<u;o++)c[o]=arguments[o+2];l.children=c}if(e&&e.defaultProps)for(n in u=e.defaultProps,u)l[n]===void 0&&(l[n]=u[n]);return ho(e,i,l)};X.createRef=function(){return{current:null}};X.forwardRef=function(e){return{$$typeof:Hh,render:e}};X.isValidElement=vo;X.lazy=function(e){return{$$typeof:Md,_payload:{_status:-1,_result:e},_init:Vh}};X.memo=function(e,t){return{$$typeof:Bh,type:e,compare:t===void 0?null:t}};X.startTransition=Bd;X.unstable_useCacheRefresh=function(){return Ee.H.useCacheRefresh()};X.use=function(e){return Ee.H.use(e)};X.useActionState=function(e,t,a){return Ee.H.useActionState(e,t,a)};X.useCallback=function(e,t){return Ee.H.useCallback(e,t)};X.useContext=function(e){return Ee.H.useContext(e)};X.useDebugValue=function(){};X.useDeferredValue=function(e,t){return Ee.H.useDeferredValue(e,t)};X.useEffect=function(e,t){return Ee.H.useEffect(e,t)};X.useEffectEvent=function(e){return Ee.H.useEffectEvent(e)};X.useId=function(){return Ee.H.useId()};X.useImperativeHandle=function(e,t,a){return Ee.H.useImperativeHandle(e,t,a)};X.useInsertionEffect=function(e,t){return Ee.H.useInsertionEffect(e,t)};X.useLayoutEffect=function(e,t){return Ee.H.useLayoutEffect(e,t)};X.useMemo=function(e,t){return Ee.H.useMemo(e,t)};X.useOptimistic=function(e,t){return Ee.H.useOptimistic(e,t)};X.useReducer=function(e,t,a){return Ee.H.useReducer(e,t,a)};X.useRef=function(e){return Ee.H.useRef(e)};X.useState=function(e){return Ee.H.useState(e)};X.useSyncExternalStore=function(e,t,a){return Ee.H.useSyncExternalStore(e,t,a)};X.useTransition=function(){return Ee.H.useTransition()};X.version="19.3.1"});var Ve=_a((l2,Yd)=>{"use strict";Yd.exports=qd()});var Id=_a(De=>{"use strict";function xo(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,l=e[n];if(0<vu(l,t))e[n]=t,e[a]=l,a=n;else break e}}function xa(e){return e.length===0?null:e[0]}function yu(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,l=e.length,i=l>>>1;n<i;){var u=2*(n+1)-1,c=e[u],o=u+1,s=e[o];if(0>vu(c,a))o<l&&0>vu(s,c)?(e[n]=s,e[o]=a,n=o):(e[n]=c,e[u]=a,n=u);else if(o<l&&0>vu(s,a))e[n]=s,e[o]=a,n=o;else break e}}return t}function vu(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}De.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(jd=performance,De.unstable_now=function(){return jd.now()}):(bo=Date,Gd=bo.now(),De.unstable_now=function(){return bo.now()-Gd});var jd,bo,Gd,Ua=[],Pa=[],Zh=1,It=null,ht=3,So=!1,di=!1,fi=!1,wo=!1,Qd=typeof setTimeout=="function"?setTimeout:null,Zd=typeof clearTimeout=="function"?clearTimeout:null,Xd=typeof setImmediate<"u"?setImmediate:null;function bu(e){for(var t=xa(Pa);t!==null;){if(t.callback===null)yu(Pa);else if(t.startTime<=e)yu(Pa),t.sortIndex=t.expirationTime,xo(Ua,t);else break;t=xa(Pa)}}function To(e){if(fi=!1,bu(e),!di)if(xa(Ua)!==null)di=!0,gl||(gl=!0,fl());else{var t=xa(Pa);t!==null&&Eo(To,t.startTime-e)}}var gl=!1,gi=-1,Kd=5,Jd=-1;function Wd(){return wo?!0:!(De.unstable_now()-Jd<Kd)}function yo(){if(wo=!1,gl){var e=De.unstable_now();Jd=e;var t=!0;try{e:{di=!1,fi&&(fi=!1,Zd(gi),gi=-1),So=!0;var a=ht;try{t:{for(bu(e),It=xa(Ua);It!==null&&!(It.expirationTime>e&&Wd());){var n=It.callback;if(typeof n=="function"){It.callback=null,ht=It.priorityLevel;var l=n(It.expirationTime<=e);if(e=De.unstable_now(),typeof l=="function"){It.callback=l,bu(e),t=!0;break t}It===xa(Ua)&&yu(Ua),bu(e)}else yu(Ua);It=xa(Ua)}if(It!==null)t=!0;else{var i=xa(Pa);i!==null&&Eo(To,i.startTime-e),t=!1}}break e}finally{It=null,ht=a,So=!1}t=void 0}}finally{t?fl():gl=!1}}}var fl;typeof Xd=="function"?fl=function(){Xd(yo)}:typeof MessageChannel<"u"?(_o=new MessageChannel,Vd=_o.port2,_o.port1.onmessage=yo,fl=function(){Vd.postMessage(null)}):fl=function(){Qd(yo,0)};var _o,Vd;function Eo(e,t){gi=Qd(function(){e(De.unstable_now())},t)}De.unstable_IdlePriority=5;De.unstable_ImmediatePriority=1;De.unstable_LowPriority=4;De.unstable_NormalPriority=3;De.unstable_Profiling=null;De.unstable_UserBlockingPriority=2;De.unstable_cancelCallback=function(e){e.callback=null};De.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Kd=0<e?Math.floor(1e3/e):5};De.unstable_getCurrentPriorityLevel=function(){return ht};De.unstable_next=function(e){switch(ht){case 1:case 2:case 3:var t=3;break;default:t=ht}var a=ht;ht=t;try{return e()}finally{ht=a}};De.unstable_requestPaint=function(){wo=!0};De.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=ht;ht=e;try{return t()}finally{ht=a}};De.unstable_scheduleCallback=function(e,t,a){var n=De.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=a+l,e={id:Zh++,callback:t,priorityLevel:e,startTime:a,expirationTime:l,sortIndex:-1},a>n?(e.sortIndex=a,xo(Pa,e),xa(Ua)===null&&e===xa(Pa)&&(fi?(Zd(gi),gi=-1):fi=!0,Eo(To,a-n))):(e.sortIndex=l,xo(Ua,e),di||So||(di=!0,gl||(gl=!0,fl()))),e};De.unstable_shouldYield=Wd;De.unstable_wrapCallback=function(e){var t=ht;return function(){var a=ht;ht=t;try{return e.apply(this,arguments)}finally{ht=a}}}});var Fd=_a((u2,$d)=>{"use strict";$d.exports=Id()});var tf=_a(vt=>{"use strict";var Kh=Ve();function ef(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function en(){}var _t={d:{f:en,r:function(){throw Error(ef(522))},D:en,C:en,L:en,m:en,X:en,S:en,M:en},p:0,findDOMNode:null},Jh=Symbol.for("react.portal"),Wh=Symbol.for("react.recoverable"),Pd=Symbol.for("react.optimistic_key");function Ih(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Jh,key:n==null?null:n===Pd?Pd:""+n,children:e,containerInfo:t,implementation:a}}var mi=Kh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _u(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}vt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=_t;vt.browser=function(e){return{$$typeof:Wh,_reason:e}};vt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(ef(299));return Ih(e,t,null,a)};vt.flushSync=function(e){var t=mi.T,a=_t.p;try{if(mi.T=null,_t.p=2,e)return e()}finally{mi.T=t,_t.p=a,_t.d.f()}};vt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,_t.d.C(e,t))};vt.prefetchDNS=function(e){typeof e=="string"&&_t.d.D(e)};vt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,n=_u(a,t.crossOrigin),l=typeof t.integrity=="string"?t.integrity:void 0,i=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?_t.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:l,fetchPriority:i}):a==="script"&&_t.d.X(e,{crossOrigin:n,integrity:l,fetchPriority:i,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};vt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=_u(t.as,t.crossOrigin);_t.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&_t.d.M(e)};vt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,n=_u(a,t.crossOrigin);_t.d.L(e,a,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};vt.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=_u(t.as,t.crossOrigin);_t.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else _t.d.m(e)};vt.requestFormReset=function(e){_t.d.r(e)};vt.unstable_batchedUpdates=function(e,t){return e(t)};vt.useFormState=function(e,t,a){return mi.H.useFormState(e,t,a)};vt.useFormStatus=function(){return mi.H.useHostTransitionStatus()};vt.version="19.3.1"});var lf=_a((o2,nf)=>{"use strict";function af(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(af)}catch(e){console.error(e)}}af(),nf.exports=tf()});var Qp=_a(to=>{"use strict";var Fe=Fd(),V0=Ve(),$h=lf();function _(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Q0(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function tu(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Z0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function K0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function uf(e){if(tu(e)!==e)throw Error(_(188))}function Fh(e){var t=e.alternate;if(!t){if(t=tu(e),t===null)throw Error(_(188));return t!==e?null:e}for(var a=e,n=t;;){var l=a.return;if(l===null)break;var i=l.alternate;if(i===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===a)return uf(l),e;if(i===n)return uf(l),t;i=i.sibling}throw Error(_(188))}if(a.return!==n.return)a=l,n=i;else{for(var u=!1,c=l.child;c;){if(c===a){u=!0,a=l,n=i;break}if(c===n){u=!0,n=l,a=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===a){u=!0,a=i,n=l;break}if(c===n){u=!0,n=i,a=l;break}c=c.sibling}if(!u)throw Error(_(189))}}if(a.alternate!==n)throw Error(_(190))}if(a.tag!==3)throw Error(_(188));return a.stateNode.current===a?e:t}function J0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=J0(e),t!==null)return t;e=e.sibling}return null}function Rt(e,t,a,n,l,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,n,l,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Rt(e.child,t,a,n,l,i))return!0;e=e.sibling}return!1}function tl(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function cf(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function W0(e){var t=[null,null],a=tl(e);return a===null||I0(t,e,a.child,{foundSelf:!1}),t}function I0(e,t,a,n){for(;a!==null;){if(a===t)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&I0(e,t,a.child,n))return!0;a=a.sibling}return!1}function $e(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(_(559))}}var _l=null,nr=null;function Ph(e,t,a){return e===a?!0:e===t?(_l=e,!0):!1}function ev(e,t,a){return e===a?(nr=e,!1):e===t?(nr!==null&&(_l=e),!0):!1}function of(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function lr(e,t,a){for(var n=0,l=e;l;l=a(l))n++;l=0;for(var i=t;i;i=a(i))l++;for(;0<n-l;)e=a(e),n--;for(;0<l-n;)t=a(t),l--;for(;n--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var Se=Object.assign,tv=Symbol.for("react.element"),xu=Symbol.for("react.transitional.element"),xi=Symbol.for("react.portal"),xl=Symbol.for("react.fragment"),$0=Symbol.for("react.strict_mode"),ir=Symbol.for("react.profiler"),F0=Symbol.for("react.consumer"),za=Symbol.for("react.context"),ms=Symbol.for("react.forward_ref"),ur=Symbol.for("react.suspense"),cr=Symbol.for("react.suspense_list"),ps=Symbol.for("react.memo"),ln=Symbol.for("react.lazy");Symbol.for("react.scope");var or=Symbol.for("react.activity"),av=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var nv=Symbol.for("react.memo_cache_sentinel"),rr=Symbol.for("react.view_transition"),lv=Symbol.for("react.recoverable"),rf=Symbol.iterator;function pi(e){return e===null||typeof e!="object"?null:(e=rf&&e[rf]||e["@@iterator"],typeof e=="function"?e:null)}var iv=Symbol.for("react.client.reference");function sr(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===iv?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case xl:return"Fragment";case ir:return"Profiler";case $0:return"StrictMode";case ur:return"Suspense";case cr:return"SuspenseList";case or:return"Activity";case rr:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case xi:return"Portal";case za:return e.displayName||"Context";case F0:return(e._context.displayName||"Context")+".Consumer";case ms:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ps:return t=e.displayName||null,t!==null?t:sr(e.type)||"Memo";case ln:t=e._payload,e=e._init;try{return sr(e(t))}catch{}}return null}var Si=Array.isArray,Y=V0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de=$h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gn={pending:!1,data:null,method:null,action:null},dr=[],Sl=-1;function ka(e){return{current:e}}function st(e){0>Sl||(e.current=dr[Sl],dr[Sl]=null,Sl--)}function Ce(e,t){Sl++,dr[Sl]=e.current,e.current=t}var Ma=ka(null),qi=ka(null),mn=ka(null),cc=ka(null);function oc(e,t){switch(Ce(mn,t),Ce(qi,e),Ce(Ma,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?w0(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=w0(t),e=_p(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}st(Ma),Ce(Ma,e)}function Gl(){st(Ma),st(qi),st(mn)}function fr(e){var t=e.memoizedState;t!==null&&(Fl._currentValue=t.memoizedState,Ce(cc,e)),t=Ma.current;var a=_p(t,e.type);t!==a&&(Ce(qi,e),Ce(Ma,a))}function rc(e){qi.current===e&&(st(Ma),st(qi)),cc.current===e&&(st(cc),Fl._currentValue=Gn)}var No,sf;function an(e){if(No===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);No=t&&t[1]||"",sf=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+No+e+sf}var zo=!1;function Co(e,t){if(!e||zo)return"";zo=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(y){var d=y}Reflect.construct(e,[],h)}else{try{h.call()}catch(y){d=y}h=!1;try{var m=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),h=!0,new e}finally{h&&(m!==void 0?Object.defineProperty(e.prototype,"props",m):delete e.prototype.props)}}}else{try{throw Error()}catch(y){d=y}(h=e())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(y){if(y&&d&&typeof y.stack=="string")return[y.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var o=u.split(`
`),s=c.split(`
`);for(l=n=0;n<o.length&&!o[n].includes("DetermineComponentFrameRoot");)n++;for(;l<s.length&&!s[l].includes("DetermineComponentFrameRoot");)l++;if(n===o.length||l===s.length)for(n=o.length-1,l=s.length-1;1<=n&&0<=l&&o[n]!==s[l];)l--;for(;1<=n&&0<=l;n--,l--)if(o[n]!==s[l]){if(n!==1||l!==1)do if(n--,l--,0>l||o[n]!==s[l]){var g=`
`+o[n].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=n&&0<=l);break}}}finally{zo=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?an(a):""}function uv(e,t){switch(e.tag){case 26:case 27:case 5:return an(e.type);case 16:return an("Lazy");case 13:return e.child!==t&&t!==null?an("Suspense Fallback"):an("Suspense");case 19:return an("SuspenseList");case 0:case 15:return Co(e.type,!1);case 11:return Co(e.type.render,!1);case 1:return Co(e.type,!0);case 31:return an("Activity");case 30:return an("ViewTransition");default:return""}}function df(e){try{var t="",a=null;do t+=uv(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var gr=Object.prototype.hasOwnProperty,hs=Fe.unstable_scheduleCallback,Oo=Fe.unstable_cancelCallback,cv=Fe.unstable_shouldYield,ov=Fe.unstable_requestPaint,Xt=Fe.unstable_now,rv=Fe.unstable_getCurrentPriorityLevel,P0=Fe.unstable_ImmediatePriority,eg=Fe.unstable_UserBlockingPriority,sc=Fe.unstable_NormalPriority,sv=Fe.unstable_LowPriority,tg=Fe.unstable_IdlePriority,dv=Fe.log,fv=Fe.unstable_setDisableYieldValue,au=null,Vt=null;function on(e){if(typeof dv=="function"&&fv(e),Vt&&typeof Vt.setStrictMode=="function")try{Vt.setStrictMode(au,e)}catch{}}var Qt=Math.clz32?Math.clz32:pv,gv=Math.log,mv=Math.LN2;function pv(e){return e>>>=0,e===0?32:31-(gv(e)/mv|0)|0}var Su=256,wu=262144,Tu=4194304;function Bn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Uc(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var l=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=n&134217727;return c!==0?(n=c&~i,n!==0?l=Bn(n):(u&=c,u!==0?l=Bn(u):a||(a=c&~e,a!==0&&(l=Bn(a))))):(c=n&~i,c!==0?l=Bn(c):u!==0?l=Bn(u):a||(a=n&~e,a!==0&&(l=Bn(a)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:l}function nu(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ag(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-Qt(a),l=1<<n;t|=e[n],a&=~l}return t}function hv(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ng(){var e=Tu;return Tu<<=1,(Tu&62914560)===0&&(Tu=4194304),e}function Ao(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function lu(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function vv(e,t,a,n,l,i){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var c=e.entanglements,o=e.expirationTimes,s=e.hiddenUpdates;for(a=u&~a;0<a;){var g=31-Qt(a),h=1<<g;c[g]=0,o[g]=-1;var d=s[g];if(d!==null)for(s[g]=null,g=0;g<d.length;g++){var m=d[g];m!==null&&(m.lane&=-536870913)}a&=~h}n!==0&&lg(e,n,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function lg(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-Qt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function ig(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-Qt(a),l=1<<n;l&t|e[n]&t&&(e[n]|=t),a&=~l}}function ug(e,t){var a=t&-t;return a=(a&42)!==0?1:vs(a),(a&(e.suspendedLanes|t))!==0?0:a}function vs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function bs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function cg(){var e=de.p;return e!==0?e:(e=window.event,e===void 0?32:Gp(e.type))}function ff(e,t){var a=de.p;try{return de.p=e,t()}finally{de.p=a}}var Wa=Math.random().toString(36).slice(2),ot="__reactFiber$"+Wa,Dt="__reactProps$"+Wa,ti="__reactContainer$"+Wa,gf="__reactEvents$"+Wa,bv="__reactListeners$"+Wa,yv="__reactHandles$"+Wa,mf="__reactResources$"+Wa,iu="__reactMarker$"+Wa,dc="__reactLoad$"+Wa;function Bc(e){delete e[ot],delete e[Dt],delete e[bv],delete e[yv]}function Yn(e){var t;if(t=e[ot])return t;for(var a=e.parentNode;a;){if(t=a[ti]||a[ot]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=M0(e);e!==null;){if(a=e[ot])return a;e=M0(e)}return t}e=a,a=e.parentNode}return null}function ai(e){if(e=e[ot]||e[ti]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function wi(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(_(33))}function Rl(e){var t=e[mf];return t||(t=e[mf]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function at(e){e[iu]=!0}function og(e){e[dc]=void 0}var rg=new Set,sg={};function al(e,t){Xl(e,t),Xl(e+"Capture",t)}function Xl(e,t){for(sg[e]=t,e=0;e<t.length;e++)rg.add(t[e])}var _v=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),pf={},hf={};function xv(e){return gr.call(hf,e)?!0:gr.call(pf,e)?!1:_v.test(e)?hf[e]=!0:(pf[e]=!0,!1)}var oe=!1;function vf(){var e=oe;return oe=!1,e}function Gu(e,t,a){if(xv(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function Eu(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Ba(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,n)}}function qt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function dg(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Sv(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(u){a=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function mr(e){if(!e._valueTracker){var t=dg(e)?"checked":"value";e._valueTracker=Sv(e,t,""+e[t])}}function fg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=dg(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}var wv=/[\n"\\]/g;function ta(e){return e.replace(wv,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function pr(e,t,a,n,l,i,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+qt(t)):e.value!==""+qt(t)&&(e.value=""+qt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?Mo(e,qt(e.value)):Mo(e,qt(t)):a!=null?Mo(e,qt(a)):n!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+qt(c):e.removeAttribute("name")}function gg(e,t,a,n,l,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){mr(e);return}a=a!=null?""+qt(a):"",t=t!=null?""+qt(t):a,c||t===e.value||(e.value=t),e.defaultValue=t}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=c?e.checked:!!n,e.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),mr(e)}function Mo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Dl(e,t,a,n){if(e=e.options,t){t={};for(var l=0;l<a.length;l++)t["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=t.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&n&&(e[a].defaultSelected=!0)}else{for(a=""+qt(a),t=null,l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function mg(e,t,a){if(t!=null&&(t=""+qt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+qt(a):""}function pg(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(_(92));if(Si(n)){if(1<n.length)throw Error(_(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=qt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),mr(e)}function Vl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Tv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function bf(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Tv.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function hg(e,t,a){if(t!=null&&typeof t!="object")throw Error(_(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="",oe=!0);for(var l in t)n=t[l],t.hasOwnProperty(l)&&a[l]!==n&&(bf(e,l,n),oe=!0)}else for(var i in t)t.hasOwnProperty(i)&&bf(e,i,t[i])}function ys(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ev=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Nv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Xu(e){return Nv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ca(){}var hr=null;function _s(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wl=null,kl=null;function yf(e){var t=ai(e);if(t&&(e=t.stateNode)){var a=e[Dt]||null;e:switch(e=t.stateNode,t.type){case"input":if(pr(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ta(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var l=n[Dt]||null;if(!l)throw Error(_(90));pr(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&fg(n)}break e;case"textarea":mg(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Dl(e,!!a.multiple,t,!1)}}}var Ro=!1;function vg(e,t,a){if(Ro)return e(t,a);Ro=!0;try{var n=e(t);return n}finally{if(Ro=!1,(wl!==null||kl!==null)&&($c(),wl&&(t=wl,e=kl,kl=wl=null,yf(t),e)))for(t=0;t<e.length;t++)yf(e[t])}}function Yi(e,t){var a=e.stateNode;if(a===null)return null;var n=a[Dt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(_(231,t,typeof a));return a}var Xa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vr=!1;if(Xa)try{ml={},Object.defineProperty(ml,"passive",{get:function(){vr=!0}}),window.addEventListener("test",ml,ml),window.removeEventListener("test",ml,ml)}catch{vr=!1}var ml,rn=null,xs=null,Vu=null;function bg(){if(Vu)return Vu;var e,t=xs,a=t.length,n,l="value"in rn?rn.value:rn.textContent,i=l.length;for(e=0;e<a&&t[e]===l[e];e++);var u=a-e;for(n=1;n<=u&&t[a-n]===l[i-n];n++);return Vu=l.slice(e,1<n?1-n:void 0)}function Qu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Nu(){return!0}function _f(){return!1}function Tt(e){function t(a,n,l,i,u){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(a=e[c],this[c]=a?a(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Nu:_f,this.isPropagationStopped=_f,this}return Se(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Nu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Nu)},persist:function(){},isPersistent:Nu}),t}var On={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lc=Tt(On),uu=Se({},On,{view:0,detail:0}),zv=Tt(uu),Do,ko,hi,qc=Se({},uu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ss,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==hi&&(hi&&e.type==="mousemove"?(Do=e.screenX-hi.screenX,ko=e.screenY-hi.screenY):ko=Do=0,hi=e),Do)},movementY:function(e){return"movementY"in e?e.movementY:ko}}),xf=Tt(qc),Cv=Se({},qc,{dataTransfer:0}),Ov=Tt(Cv),Av=Se({},uu,{relatedTarget:0}),Ho=Tt(Av),Mv=Se({},On,{animationName:0,elapsedTime:0,pseudoElement:0}),Rv=Tt(Mv),Dv=Se({},On,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),kv=Tt(Dv),Hv=Se({},On,{data:0}),Sf=Tt(Hv),Uv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qv(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Lv[e])?!!t[e]:!1}function Ss(){return qv}var Yv=Se({},uu,{key:function(e){if(e.key){var t=Uv[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Qu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Bv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ss,charCode:function(e){return e.type==="keypress"?Qu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Qu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),jv=Tt(Yv),Gv=Se({},qc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wf=Tt(Gv),Xv=Se({},On,{submitter:0}),Vv=Tt(Xv),Qv=Se({},uu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ss}),Zv=Tt(Qv),Kv=Se({},On,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jv=Tt(Kv),Wv=Se({},qc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Iv=Tt(Wv),$v=Se({},On,{newState:0,oldState:0,source:0}),Fv=Tt($v),Pv=[9,13,27,32],ws=Xa&&"CompositionEvent"in window,Ni=null;Xa&&"documentMode"in document&&(Ni=document.documentMode);var eb=Xa&&"TextEvent"in window&&!Ni,yg=Xa&&(!ws||Ni&&8<Ni&&11>=Ni),Tf=" ",Ef=!1;function _g(e,t){switch(e){case"keyup":return Pv.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Tl=!1;function tb(e,t){switch(e){case"compositionend":return xg(t);case"keypress":return t.which!==32?null:(Ef=!0,Tf);case"textInput":return e=t.data,e===Tf&&Ef?null:e;default:return null}}function ab(e,t){if(Tl)return e==="compositionend"||!ws&&_g(e,t)?(e=bg(),Vu=xs=rn=null,Tl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return yg&&t.locale!=="ko"?null:t.data;default:return null}}var nb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!nb[e.type]:t==="textarea"}function Sg(e,t,a,n){wl?kl?kl.push(n):kl=[n]:wl=n,t=Dc(t,"onChange"),0<t.length&&(a=new Lc("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var zi=null,ji=null;function lb(e){vp(e,0)}function Yc(e){var t=wi(e);if(fg(t))return e}function zf(e,t){if(e==="change")return t}var wg=!1;Xa&&(Xa?(Cu="oninput"in document,Cu||(Uo=document.createElement("div"),Uo.setAttribute("oninput","return;"),Cu=typeof Uo.oninput=="function"),zu=Cu):zu=!1,wg=zu&&(!document.documentMode||9<document.documentMode));var zu,Cu,Uo;function Cf(){zi&&(zi.detachEvent("onpropertychange",Tg),ji=zi=null)}function Tg(e){if(e.propertyName==="value"&&Yc(ji)){var t=[];Sg(t,ji,e,_s(e)),vg(lb,t)}}function ib(e,t,a){e==="focusin"?(Cf(),zi=t,ji=a,zi.attachEvent("onpropertychange",Tg)):e==="focusout"&&Cf()}function ub(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yc(ji)}function cb(e,t){if(e==="click")return Yc(t)}function ob(e,t){if(e==="input"||e==="change")return Yc(t)}function rb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Kt=typeof Object.is=="function"?Object.is:rb;function Gi(e,t){if(Kt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!gr.call(t,l)||!Kt(e[l],t[l]))return!1}return!0}function br(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Of(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Af(e,t){var a=Of(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Of(a)}}function Eg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Eg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ng(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=br(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=br(e.document)}return t}function Ts(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var sb=Xa&&"documentMode"in document&&11>=document.documentMode,El=null,yr=null,Ci=null,_r=!1;function Mf(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;_r||El==null||El!==br(n)||(n=El,"selectionStart"in n&&Ts(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Ci&&Gi(Ci,n)||(Ci=n,n=Dc(yr,"onSelect"),0<n.length&&(t=new Lc("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=El)))}function Hn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Nl={animationend:Hn("Animation","AnimationEnd"),animationiteration:Hn("Animation","AnimationIteration"),animationstart:Hn("Animation","AnimationStart"),transitionrun:Hn("Transition","TransitionRun"),transitionstart:Hn("Transition","TransitionStart"),transitioncancel:Hn("Transition","TransitionCancel"),transitionend:Hn("Transition","TransitionEnd")},Bo={},zg={};Xa&&(zg=document.createElement("div").style,"AnimationEvent"in window||(delete Nl.animationend.animation,delete Nl.animationiteration.animation,delete Nl.animationstart.animation),"TransitionEvent"in window||delete Nl.transitionend.transition);function nl(e){if(Bo[e])return Bo[e];if(!Nl[e])return e;var t=Nl[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in zg)return Bo[e]=t[a];return e}var Cg=nl("animationend"),Og=nl("animationiteration"),Ag=nl("animationstart"),db=nl("transitionrun"),fb=nl("transitionstart"),gb=nl("transitioncancel"),Mg=nl("transitionend"),Rg=new Map,xr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");xr.push("scrollEnd");function va(e,t){Rg.set(e,t),al(t,[e])}var mb=0;function Va(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ha.identifierPrefix;var a=mb++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function Rf(e){if(e==null||typeof e=="string")return e;var t=null,a=jl;if(a!==null)for(var n=0;n<a.length;n++){var l=e[a[n]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function Ia(e,t){return e=Rf(e),t=Rf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var fc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ft=[],zl=0,Es=0;function jc(){for(var e=zl,t=Es=zl=0;t<e;){var a=Ft[t];Ft[t++]=null;var n=Ft[t];Ft[t++]=null;var l=Ft[t];Ft[t++]=null;var i=Ft[t];if(Ft[t++]=null,n!==null&&l!==null){var u=n.pending;u===null?l.next=l:(l.next=u.next,u.next=l),n.pending=l}i!==0&&Dg(a,l,i)}}function Gc(e,t,a,n){Ft[zl++]=e,Ft[zl++]=t,Ft[zl++]=a,Ft[zl++]=n,Es|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Ns(e,t,a,n){return Gc(e,t,a,n),gc(e)}function ll(e,t){return Gc(e,null,null,t),gc(e)}function Dg(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var l=!1,i=e.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-Qt(a),e=i.hiddenUpdates,n=e[l],n===null?e[l]=[t]:n.push(t),t.lane=a|536870912),i):null}function gc(e){if(50<Li)throw Li=0,tc=null,Error(_(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Cl={};function pb(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function At(e,t,a,n){return new pb(e,t,a,n)}function zs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ja(e,t){var a=e.alternate;return a===null?(a=At(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function kg(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Zu(e,t,a,n,l,i){var u=0;if(n=e,typeof n=="function")zs(n)&&(u=1);else if(typeof n=="string")u=j1(e,a,Ma.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(n){case or:return e=At(31,a,t,l),e.elementType=or,e.lanes=i,e;case xl:return Xn(a.children,l,i,t);case $0:u=8,l|=24;break;case ir:return e=At(12,a,t,l|2),e.elementType=ir,e.lanes=i,e;case ur:return e=At(13,a,t,l),e.elementType=ur,e.lanes=i,e;case cr:return e=At(19,a,t,l),e.elementType=cr,e.lanes=i,e;case av:case rr:return e=l|32,e=At(30,a,t,e),e.elementType=rr,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case za:u=10;break e;case F0:u=9;break e;case ms:u=11;break e;case ps:u=14;break e;case ln:u=16,n=null;break e}u=29,a=Error(_(130,e===null?"null":typeof e,"")),n=null}return t=At(u,a,t,l),t.elementType=e,t.type=n,t.lanes=i,t}function Xn(e,t,a,n){return e=At(7,e,n,t),e.lanes=a,e}function Lo(e,t,a){return e=At(6,e,null,t),e.lanes=a,e}function Hg(e){var t=At(18,null,null,0);return t.stateNode=e,t}function qo(e,t,a){return t=At(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Df=new WeakMap;function aa(e,t){if(typeof e=="object"&&e!==null){var a=Df.get(e);return a!==void 0?a:(t={value:e,source:t,stack:df(t)},Df.set(e,t),t)}return{value:e,source:t,stack:df(t)}}var Ol=[],Al=0,mc=null,Xi=0,Pt=[],ea=0,Tn=null,Oa=1,Aa="";function qa(e,t){Ol[Al++]=Xi,Ol[Al++]=mc,mc=e,Xi=t}function Ug(e,t,a){Pt[ea++]=Oa,Pt[ea++]=Aa,Pt[ea++]=Tn,Tn=e;var n=Oa;e=Aa;var l=32-Qt(n)-1;n&=~(1<<l),a+=1;var i=32-Qt(t)+l;if(30<i){var u=l-l%5;i=(n&(1<<u)-1).toString(32),n>>=u,l-=u,Oa=1<<32-Qt(t)+l|a<<l|n,Aa=i+e}else Oa=1<<i|a<<l|n,Aa=e}function Xc(e){e.return!==null&&(qa(e,1),Ug(e,1,0))}function Cs(e){for(;e===mc;)mc=Ol[--Al],Ol[Al]=null,Xi=Ol[--Al],Ol[Al]=null;for(;e===Tn;)Tn=Pt[--ea],Pt[ea]=null,Aa=Pt[--ea],Pt[ea]=null,Oa=Pt[--ea],Pt[ea]=null}function Bg(e,t){Pt[ea++]=Oa,Pt[ea++]=Aa,Pt[ea++]=Tn,Oa=t.id,Aa=t.overflow,Tn=e}var nt=null,ze=null,W=!1,pn=null,na=!1,Sr=Error(_(519));function En(e){var t=Error(_(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vi(aa(t,e)),Sr}function kf(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[ot]=e,t[Dt]=n,a){case"dialog":P("cancel",t),P("close",t);break;case"iframe":case"object":case"embed":P("load",t);break;case"video":case"audio":for(a=0;a<Ji.length;a++)P(Ji[a],t);break;case"source":P("error",t);break;case"img":case"image":case"link":P("error",t),P("load",t);break;case"details":P("toggle",t);break;case"input":P("invalid",t),gg(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":P("invalid",t);break;case"textarea":P("invalid",t),pg(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||yp(t.textContent,a)?(n.popover!=null&&(P("beforetoggle",t),P("toggle",t)),n.onScroll!=null&&P("scroll",t),n.onScrollEnd!=null&&P("scrollend",t),n.onClick!=null&&(t.onclick=Ca),t=!0):t=!1,t||En(e,!0)}function pc(e){for(nt=e.return;nt;)switch(nt.tag){case 5:case 31:case 13:na=!1;return;case 27:case 3:na=!0;return;default:nt=nt.return}}function pl(e){if(e!==nt)return!1;if(!W)return pc(e),W=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||us(e.type,e.memoizedProps)),a=!a),a&&ze&&En(e),pc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));ze=A0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));ze=A0(e)}else t===27?(t=ze,An(e.type)?(e=ss,ss=null,ze=e):ze=t):ze=nt?la(e.stateNode.nextSibling):null;return!0}function Kn(){ze=nt=null,W=!1}function Yo(){var e=pn;return e!==null&&(Ct===null?Ct=e:Ct.push.apply(Ct,e),pn=null),e}function Vi(e){pn===null?pn=[e]:pn.push(e)}var wr=ka(null),il=null,Ya=null;function sn(e,t,a){Ce(wr,t._currentValue),t._currentValue=a}function Ga(e){e._currentValue=wr.current,st(wr)}function Ku(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Tr(e,t,a,n){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=l;for(var o=0;o<t.length;o++)if(c.context===t[o]){i.lanes|=a,c=i.alternate,c!==null&&(c.lanes|=a),Ku(i.return,a,e),n||(u=null);break e}i=c.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(_(341));u.lanes|=a,i=u.alternate,i!==null&&(i.lanes|=a),Ku(u,a,e),u=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,u=l.alternate,u!==null&&(u.lanes|=a),Ku(l.return,a,e),u=l.child,u=u!==null?u.sibling:null):u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===e){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function Jn(e,t,a,n){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(_(387));if(u=u.memoizedProps,u!==null){var c=l.type;Kt(l.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(l===cc.current){if(u=l.alternate,u===null)throw Error(_(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Fl):e=[Fl])}l=l.return}return e!==null&&Tr(t,e,a,n),t.flags|=262144,e!==null}function hc(e){for(e=e.firstContext;e!==null;){if(!Kt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Wn(e){il=e,Ya=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function rt(e){return Lg(il,e)}function Ou(e,t){return il===null&&Wn(e),Lg(e,t)}function Lg(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Ya===null){if(e===null)throw Error(_(308));Ya=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ya=Ya.next=t;return a}var hb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},vb=Fe.unstable_scheduleCallback,bb=Fe.unstable_NormalPriority,Ze={$$typeof:za,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Os(){return{controller:new hb,data:new Map,refCount:0}}function cu(e){e.refCount--,e.refCount===0&&vb(bb,function(){e.controller.abort()})}function Hf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];a.indexOf(n)===-1&&a.push(n)}}}var Ti=null;function yb(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Oi=null,Er=0,In=0,Hl=null;function _b(e,t){if(Oi===null){var a=Oi=[];Er=0,In=nd(),Hl={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Er++,t.then(Uf,Uf),t}function Uf(){if(--Er===0&&(Ti=null,Oi!==null)){Hl!==null&&(Hl.status="fulfilled");var e=Oi;Oi=null,In=0,Hl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function xb(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var l=0;l<a.length;l++)(0,a[l])(t)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var Bf=Y.S;Y.S=function(e,t){if(ap=Xt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&_b(e,t),Ti!==null)for(var a=Wl;a!==null;)Hf(a,Ti),a=a.next;if(a=e.types,a!==null){for(var n=Wl;n!==null;)Hf(n,a),n=n.next;if(In!==0){n=Ti,n===null&&(n=Ti=[]);for(var l=0;l<a.length;l++){var i=a[l];n.indexOf(i)===-1&&n.push(i)}}}Bf!==null&&Bf(e,t)};var Vn=ka(null);function As(){var e=Vn.current;return e!==null?e:xe.pooledCache}function Ju(e,t){t===null?Ce(Vn,Vn.current):Ce(Vn,t.pool)}function qg(){var e=As();return e===null?null:{parent:Ze._currentValue,pool:e}}var ni=Error(_(460)),Ms=Error(_(474)),Vc=Error(_(542)),vc={then:function(){}};function Lf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Yg(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Ca,Ca),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Yf(e),e===void 0&&!("reason"in t)?Error(_(600)):e;default:if(typeof t.status=="string")t.then(Ca,Ca);else{if(e=xe,e!==null&&100<e.shellSuspendCounter)throw Error(_(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=n}},function(n){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Yf(e),e}throw Qn=t,ni}}function Ln(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Qn=a,ni):a}}var Qn=null;function qf(){if(Qn===null)throw Error(_(459));var e=Qn;return Qn=null,e}function Yf(e){if(e===ni||e===Vc)throw Error(_(483))}var Ul=null,Qi=0;function Au(e){var t=Qi;return Qi+=1,Ul===null&&(Ul=[]),Yg(Ul,e,t)}function tn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Mu(e,t){throw t.$$typeof===tv?Error(_(525)):(e=Object.prototype.toString.call(t),Error(_(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function jg(e){function t(f,r){if(e){var p=f.deletions;p===null?(f.deletions=[r],f.flags|=16):p.push(r)}}function a(f,r){if(!e)return null;for(;r!==null;)t(f,r),r=r.sibling;return null}function n(f){for(var r=new Map;f!==null;)f.key===null?r.set(f.index,f):r.set(f.key,f),f=f.sibling;return r}function l(f,r){return f=ja(f,r),f.index=0,f.sibling=null,f}function i(f,r,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<r?(f.flags|=2,r):p):(f.flags|=134217730,r)):(f.flags|=1048576,r)}function u(f){return e&&f.alternate===null&&(f.flags|=134217730),f}function c(f,r,p,v){return r===null||r.tag!==6?(r=Lo(p,f.mode,v),r.return=f,r):(r=l(r,p),r.return=f,r)}function o(f,r,p,v){var S=p.type;return S===xl?(f=g(f,r,p.props.children,v,p.key),tn(f,p),f):r!==null&&(r.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ln&&Ln(S)===r.type)?(r=l(r,p.props),tn(r,p),r.return=f,r):(r=Zu(p.type,p.key,p.props,null,f.mode,v),tn(r,p),r.return=f,r)}function s(f,r,p,v){return r===null||r.tag!==4||r.stateNode.containerInfo!==p.containerInfo||r.stateNode.implementation!==p.implementation?(r=qo(p,f.mode,v),r.return=f,r):(r=l(r,p.children||[]),r.return=f,r)}function g(f,r,p,v,S){return r===null||r.tag!==7?(r=Xn(p,f.mode,v,S),r.return=f,r):(r=l(r,p),r.return=f,r)}function h(f,r,p){if(typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint")return r=Lo(""+r,f.mode,p),r.return=f,r;if(typeof r=="object"&&r!==null){switch(r.$$typeof){case xu:return p=Zu(r.type,r.key,r.props,null,f.mode,p),tn(p,r),p.return=f,p;case xi:return r=qo(r,f.mode,p),r.return=f,r;case ln:return r=Ln(r),h(f,r,p)}if(Si(r)||pi(r))return r=Xn(r,f.mode,p,null),r.return=f,r;if(typeof r.then=="function")return h(f,Au(r),p);if(r.$$typeof===za)return h(f,Ou(f,r),p);Mu(f,r)}return null}function d(f,r,p,v){var S=r!==null?r.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return S!==null?null:c(f,r,""+p,v);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case xu:return p.key===S?o(f,r,p,v):null;case xi:return p.key===S?s(f,r,p,v):null;case ln:return p=Ln(p),d(f,r,p,v)}if(Si(p)||pi(p))return S!==null?null:g(f,r,p,v,null);if(typeof p.then=="function")return d(f,r,Au(p),v);if(p.$$typeof===za)return d(f,r,Ou(f,p),v);Mu(f,p)}return null}function m(f,r,p,v,S){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return f=f.get(p)||null,c(r,f,""+v,S);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case xu:return f=f.get(v.key===null?p:v.key)||null,o(r,f,v,S);case xi:return f=f.get(v.key===null?p:v.key)||null,s(r,f,v,S);case ln:return v=Ln(v),m(f,r,p,v,S)}if(Si(v)||pi(v))return f=f.get(p)||null,g(r,f,v,S,null);if(typeof v.then=="function")return m(f,r,p,Au(v),S);if(v.$$typeof===za)return m(f,r,p,Ou(r,v),S);Mu(r,v)}return null}function y(f,r,p,v){for(var S=null,C=null,z=r,N=r=0,M=null;z!==null&&N<p.length;N++){z.index>N?(M=z,z=null):M=z.sibling;var O=d(f,z,p[N],v);if(O===null){z===null&&(z=M);break}e&&z&&O.alternate===null&&t(f,z),r=i(O,r,N),C===null?S=O:C.sibling=O,C=O,z=M}if(N===p.length)return a(f,z),W&&qa(f,N),S;if(z===null){for(;N<p.length;N++)z=h(f,p[N],v),z!==null&&(r=i(z,r,N),C===null?S=z:C.sibling=z,C=z);return W&&qa(f,N),S}for(z=n(z);N<p.length;N++)M=m(z,f,N,p[N],v),M!==null&&(e&&(O=M.alternate,O!==null&&z.delete(O.key===null?N:O.key)),r=i(M,r,N),C===null?S=M:C.sibling=M,C=M);return e&&z.forEach(function(D){return t(f,D)}),W&&qa(f,N),S}function x(f,r,p,v){if(p==null)throw Error(_(151));for(var S=null,C=null,z=r,N=r=0,M=null,O=p.next();z!==null&&!O.done;N++,O=p.next()){z.index>N?(M=z,z=null):M=z.sibling;var D=d(f,z,O.value,v);if(D===null){z===null&&(z=M);break}e&&z&&D.alternate===null&&t(f,z),r=i(D,r,N),C===null?S=D:C.sibling=D,C=D,z=M}if(O.done)return a(f,z),W&&qa(f,N),S;if(z===null){for(;!O.done;N++,O=p.next())O=h(f,O.value,v),O!==null&&(r=i(O,r,N),C===null?S=O:C.sibling=O,C=O);return W&&qa(f,N),S}for(z=n(z);!O.done;N++,O=p.next())O=m(z,f,N,O.value,v),O!==null&&(e&&(M=O.alternate,M!==null&&z.delete(M.key===null?N:M.key)),r=i(O,r,N),C===null?S=O:C.sibling=O,C=O);return e&&z.forEach(function(Z){return t(f,Z)}),W&&qa(f,N),S}function T(f,r,p,v){if(typeof p=="object"&&p!==null&&p.type===xl&&p.key===null&&p.props.ref===void 0&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case xu:e:{for(var S=p.key;r!==null;){if(r.key===S){if(S=p.type,S===xl){if(r.tag===7){a(f,r.sibling),v=l(r,p.props.children),tn(v,p),v.return=f,f=v;break e}}else if(r.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ln&&Ln(S)===r.type){a(f,r.sibling),v=l(r,p.props),tn(v,p),v.return=f,f=v;break e}a(f,r);break}else t(f,r);r=r.sibling}p.type===xl?(v=Xn(p.props.children,f.mode,v,p.key),tn(v,p),v.return=f,f=v):(v=Zu(p.type,p.key,p.props,null,f.mode,v),tn(v,p),v.return=f,f=v)}return u(f);case xi:e:{for(S=p.key;r!==null;){if(r.key===S)if(r.tag===4&&r.stateNode.containerInfo===p.containerInfo&&r.stateNode.implementation===p.implementation){a(f,r.sibling),v=l(r,p.children||[]),v.return=f,f=v;break e}else{a(f,r);break}else t(f,r);r=r.sibling}v=qo(p,f.mode,v),v.return=f,f=v}return u(f);case ln:return p=Ln(p),T(f,r,p,v)}if(Si(p))return y(f,r,p,v);if(pi(p)){if(S=pi(p),typeof S!="function")throw Error(_(150));return p=S.call(p),x(f,r,p,v)}if(typeof p.then=="function")return T(f,r,Au(p),v);if(p.$$typeof===za)return T(f,r,Ou(f,p),v);Mu(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,r!==null&&r.tag===6?(a(f,r.sibling),v=l(r,p),v.return=f,f=v):(a(f,r),v=Lo(p,f.mode,v),v.return=f,f=v),u(f)):a(f,r)}return function(f,r,p,v){try{Qi=0;var S=T(f,r,p,v);return Ul=null,S}catch(z){if(z===ni||z===Vc)throw z;var C=At(29,z,null,f.mode);return C.lanes=v,C.return=f,C}finally{}}}var $n=jg(!0),Gg=jg(!1),un=!1;function Rs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Nr(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function hn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function vn(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(se&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,t=gc(e),Dg(e,null,a),t}return Gc(e,n,t,a),gc(e)}function Ai(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,ig(e,a)}}function jo(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,a=a.next}while(a!==null);i===null?l=i=t:i=i.next=t}else l=i=t;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var zr=!1;function Mi(){if(zr){var e=Hl;if(e!==null)throw e}}function Ri(e,t,a,n){zr=!1;var l=e.updateQueue;un=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var o=c,s=o.next;o.next=null,u===null?i=s:u.next=s,u=o;var g=e.alternate;g!==null&&(g=g.updateQueue,c=g.lastBaseUpdate,c!==u&&(c===null?g.firstBaseUpdate=s:c.next=s,g.lastBaseUpdate=o))}if(i!==null){var h=l.baseState;u=0,g=s=o=null,c=i;do{var d=c.lane&-536870913,m=d!==c.lane;if(m?(ae&d)===d:(n&d)===d){d!==0&&d===In&&(zr=!0),g!==null&&(g=g.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var y=e,x=c;d=t;var T=a;switch(x.tag){case 1:if(y=x.payload,typeof y=="function"){h=y.call(T,h,d);break e}h=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=x.payload,d=typeof y=="function"?y.call(T,h,d):y,d==null)break e;h=Se({},h,d);break e;case 2:un=!0}}d=c.callback,d!==null&&(e.flags|=64,m&&(e.flags|=8192),m=l.callbacks,m===null?l.callbacks=[d]:m.push(d))}else m={lane:d,tag:c.tag,payload:c.payload,callback:c.callback,next:null},g===null?(s=g=m,o=h):g=g.next=m,u|=d;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;m=c,c=m.next,m.next=null,l.lastBaseUpdate=m,l.shared.pending=null}}while(!0);g===null&&(o=h),l.baseState=o,l.firstBaseUpdate=s,l.lastBaseUpdate=g,i===null&&(l.shared.lanes=0),Cn|=u,e.lanes=u,e.memoizedState=h}}function Xg(e,t){if(typeof e!="function")throw Error(_(191,e));e.call(t)}function Vg(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Xg(a[e],t)}var Nn=ka(null),bc=ka(0);function jf(e,t){e=Ja,Ce(bc,e),Ce(Nn,t),Ja=e|t.baseLanes}function Cr(){Ce(bc,Ja),Ce(Nn,Nn.current)}function Ds(){Ja=bc.current,st(Nn),st(bc)}var gt=ka(null),bt=null;function bn(e){var t=e.alternate;Ce(dt,dt.current&1),Ce(gt,e),bt===null&&(t===null||Nn.current!==null||t.memoizedState!==null)&&(bt=e)}function Or(e){Ce(dt,dt.current),Ce(gt,e),bt===null&&(bt=e)}function Qg(e){e.tag===22?(Ce(dt,dt.current),Ce(gt,e),bt===null&&(bt=e)):yn()}function yn(){Ce(dt,dt.current),Ce(gt,gt.current)}function Yt(e){st(gt),bt===e&&(bt=null),st(dt)}var dt=ka(0);function Zi(e,t){Ce(gt,gt.current),Ce(dt,t)}function ks(e){st(dt),st(gt),bt===e&&(bt=null)}function yc(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||rs(a)||cd(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Qa=0,Q=null,be=null,Qe=null,_c=!1,Bl=!1,Fn=!1,xc=0,Ki=0,Ll=null,Sb=0;function Le(){throw Error(_(321))}function Hs(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Kt(e[a],t[a]))return!1;return!0}function Us(e,t,a,n,l,i){return Qa=i,Q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Y.H=e===null||e.memoizedState===null?Sm:wm,Fn=!1,i=a(n,l),Fn=!1,Bl&&(i=Kg(t,a,n,l)),Zg(e),i}function Zg(e){Y.H=Sc;var t=be!==null&&be.next!==null;if(Qa=0,Qe=be=Q=null,_c=!1,Ki=0,Ll=null,t)throw Error(_(300));e===null||Ke||(e=e.dependencies,e!==null&&hc(e)&&(Ke=!0))}function Kg(e,t,a,n){Q=e;var l=0;do{if(Bl&&(Ll=null),Ki=0,Bl=!1,25<=l)throw Error(_(301));if(l+=1,Qe=be=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}Y.H=Ab,i=t(a,n)}while(Bl);return i}function wb(){var e=Y.H,t=e.useState()[0];return t=typeof t.then=="function"?ou(t):t,e=e.useState()[0],(be!==null?be.memoizedState:null)!==e&&(Q.flags|=1024),t}function Bs(){var e=xc!==0;return xc=0,e}function Ls(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function qs(e){if(_c){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}_c=!1}Qa=0,Qe=be=Q=null,Bl=!1,Ki=xc=0,Ll=null}function wt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qe===null?Q.memoizedState=Qe=e:Qe=Qe.next=e,Qe}function je(){if(be===null){var e=Q.alternate;e=e!==null?e.memoizedState:null}else e=be.next;var t=Qe===null?Q.memoizedState:Qe.next;if(t!==null)Qe=t,be=e;else{if(e===null)throw Q.alternate===null?Error(_(467)):Error(_(310));be=e,e={memoizedState:be.memoizedState,baseState:be.baseState,baseQueue:be.baseQueue,queue:be.queue,next:null},Qe===null?Q.memoizedState=Qe=e:Qe=Qe.next=e}return Qe}function Qc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ou(e){var t=Ki;return Ki+=1,Ll===null&&(Ll=[]),e=Yg(Ll,e,t),t=Q,(Qe===null?t.memoizedState:Qe.next)===null&&(t=t.alternate,Y.H=t===null||t.memoizedState===null?Sm:wm),e}function Zc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ou(e);if(e.$$typeof===lv)return;if(e.$$typeof===za)return rt(e)}throw Error(_(438,String(e)))}function Ys(e){var t=null,a=Q.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=Q.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Qc(),Q.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=nv;return t.index++,a}function Za(e,t){return typeof t=="function"?t(e):t}function Wu(e){var t=je();return js(t,be,e)}function js(e,t,a){var n=e.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=a;var l=e.baseQueue,i=n.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}t.baseQueue=l=i,n.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var c=u=null,o=null,s=t,g=!1;do{var h=s.lane&-536870913;if(h!==s.lane?(ae&h)===h:(Qa&h)===h){var d=s.revertLane;if(d===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null}),h===In&&(g=!0);else if((Qa&d)===d){s=s.next,d===In&&(g=!0);continue}else h={lane:0,revertLane:s.revertLane,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},o===null?(c=o=h,u=i):o=o.next=h,Q.lanes|=d,Cn|=d;h=s.action,Fn&&a(i,h),i=s.hasEagerState?s.eagerState:a(i,h)}else d={lane:h,revertLane:s.revertLane,gesture:s.gesture,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},o===null?(c=o=d,u=i):o=o.next=d,Q.lanes|=h,Cn|=h;s=s.next}while(s!==null&&s!==t);if(o===null?u=i:o.next=c,!Kt(i,e.memoizedState)&&(Ke=!0,g&&(a=Hl,a!==null)))throw a;e.memoizedState=i,e.baseState=u,e.baseQueue=o,n.lastRenderedState=i}return l===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Go(e){var t=je(),a=t.queue;if(a===null)throw Error(_(311));a.lastRenderedReducer=e;var n=a.dispatch,l=a.pending,i=t.memoizedState;if(l!==null){a.pending=null;var u=l=l.next;do i=e(i,u.action),u=u.next;while(u!==l);Kt(i,t.memoizedState)||(Ke=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,n]}function Jg(e,t,a){var n=Q,l=je(),i=W;if(i){if(a===void 0)throw Error(_(407));a=a()}else a=t();var u=!Kt((be||l).memoizedState,a);if(u&&(l.memoizedState=a,Ke=!0),l=l.queue,Gs($g.bind(null,n,l,e),[e]),e=l.getSnapshot!==t||u||Qe!==null&&(Qe.memoizedState.tag&1)!==0,Ql(e?9:8,{destroy:void 0},Ig.bind(null,n,l,a,t),null),e){if(n.flags|=2048,xe===null)throw Error(_(349));i||(Qa&127)!==0||Wg(n,t,a)}return a}function Wg(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=Q.updateQueue,t===null?(t=Qc(),Q.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Ig(e,t,a,n){t.value=a,t.getSnapshot=n,Fg(t)&&Pg(e)}function $g(e,t,a){return a(function(){Fg(t)&&Pg(e)})}function Fg(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Kt(e,a)}catch{return!0}}function Pg(e){var t=ll(e,2);t!==null&&Mt(t,e,2)}function Ar(e){var t=wt();if(typeof e=="function"){var a=e;if(e=a(),Fn){on(!0);try{a()}finally{on(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:e},t}function em(e,t,a,n){return e.baseState=a,js(e,be,typeof n=="function"?n:Za)}function Tb(e,t,a,n,l){if(Jc(e))throw Error(_(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};Y.T!==null?a(!0):i.isTransition=!1,n(i),a=t.pending,a===null?(i.next=t.pending=i,tm(t,i)):(i.next=a.next,t.pending=a.next=i)}}function tm(e,t){var a=t.action,n=t.payload,l=e.state;if(t.isTransition){var i=Y.T,u={};u.types=i!==null?i.types:null,Y.T=u;try{var c=a(l,n),o=Y.S;o!==null&&o(u,c),Gf(e,t,c)}catch(s){Mr(e,t,s)}finally{i!==null&&u.types!==null&&(i.types=u.types),Y.T=i}}else try{i=a(l,n),Gf(e,t,i)}catch(s){Mr(e,t,s)}}function Gf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Xf(e,t,n)},function(n){return Mr(e,t,n)}):Xf(e,t,a)}function Xf(e,t,a){t.status="fulfilled",t.value=a,am(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,tm(e,a)))}function Mr(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,am(t),t=t.next;while(t!==n)}e.action=null}function am(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function nm(e,t){return t}function Vf(e,t){if(W){var a=xe.formState;if(a!==null){e:{var n=Q;if(W){if(ze){t:{for(var l=ze,i=na;l.nodeType!==8;){if(!i){l=null;break t}if(l=la(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){ze=la(l.nextSibling),n=l.data==="F!";break e}}En(n)}n=!1}n&&(t=a[0])}}return a=wt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nm,lastRenderedState:t},a.queue=n,a=ym.bind(null,Q,n),n.dispatch=a,n=Ar(!1),i=Zs.bind(null,Q,!1,n.queue),n=wt(),l={state:t,dispatch:null,action:e,pending:null},n.queue=l,a=Tb.bind(null,Q,l,i,a),l.dispatch=a,n.memoizedState=e,[t,a,!1]}function Qf(e){var t=je();return lm(t,be,e)}function lm(e,t,a){if(t=js(e,t,nm)[0],e=Wu(Za)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=ou(t)}catch(u){throw u===ni?Vc:u}else n=t;t=je();var l=t.queue,i=l.dispatch;return a!==t.memoizedState&&(Q.flags|=2048,Ql(9,{destroy:void 0},Eb.bind(null,l,a),null)),[n,i,e]}function Eb(e,t){e.action=t}function Zf(e){var t=je(),a=be;if(a!==null)return lm(t,a,e);je(),t=t.memoizedState,a=je();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Ql(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=Q.updateQueue,t===null&&(t=Qc(),Q.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function im(){return je().memoizedState}function Iu(e,t,a,n){var l=wt();Q.flags|=e,l.memoizedState=Ql(1|t,{destroy:void 0},a,n===void 0?null:n)}function Kc(e,t,a,n){var l=je();n=n===void 0?null:n;var i=l.memoizedState.inst;be!==null&&n!==null&&Hs(n,be.memoizedState.deps)?l.memoizedState=Ql(t,i,a,n):(Q.flags|=e,l.memoizedState=Ql(1|t,i,a,n))}function Kf(e,t){Iu(8390656,8,e,t)}function Gs(e,t){Kc(2048,8,e,t)}function Nb(e){Q.flags|=4;var t=Q.updateQueue;if(t===null)t=Qc(),Q.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function um(e){var t=je().memoizedState;return Nb({ref:t,nextImpl:e}),function(){if((se&2)!==0)throw Error(_(440));return t.impl.apply(void 0,arguments)}}function cm(e,t){return Kc(4,2,e,t)}function om(e,t){return Kc(4,4,e,t)}function rm(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function sm(e,t,a){a=a!=null?a.concat([e]):null,Kc(4,4,rm.bind(null,t,e),a)}function Xs(){}function dm(e,t){var a=je();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&Hs(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function fm(e,t){var a=je();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Hs(t,n[1]))return n[0];if(n=e(),Fn){on(!0);try{e()}finally{on(!1)}}return a.memoizedState=[n,t],n}function Vs(e,t,a){return a===void 0||(Qa&1073741824)!==0&&(ae&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=lp(),Q.lanes|=e,Cn|=e,a)}function gm(e,t,a,n){return Kt(a,t)?a:Nn.current!==null?(e=Vs(e,a,n),Kt(e,t)||(Ke=!0),e):(Qa&106)===0||(Qa&1073741824)!==0&&(ae&261930)===0?(Ke=!0,e.memoizedState=a):(e=lp(),Q.lanes|=e,Cn|=e,t)}function mm(e,t,a,n,l){var i=de.p;de.p=i!==0&&8>i?i:8;var u=Y.T,c={};c.types=u!==null?u.types:null,Y.T=c,Zs(e,!1,t,a);try{var o=l(),s=Y.S;if(s!==null&&s(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var g=xb(o,n);Di(e,t,g,Zt(e))}else Di(e,t,n,Zt(e))}catch(h){Di(e,t,{then:function(){},status:"rejected",reason:h},Zt())}finally{de.p=i,u!==null&&c.types!==null&&(u.types=c.types),Y.T=u}}function zb(){}function Rr(e,t,a,n){if(e.tag!==5)throw Error(_(476));var l=pm(e).queue;mm(e,l,t,Gn,a===null?zb:function(){return hm(e),a(n)})}function pm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Gn,baseState:Gn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:Gn},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function hm(e){var t=pm(e);t.next===null&&(t=e.alternate.memoizedState),Di(e,t.next.queue,{},Zt())}function Qs(){return rt(Fl)}function vm(){return je().memoizedState}function bm(){return je().memoizedState}function Cb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Zt();e=hn(a);var n=vn(t,e,a);n!==null&&(Mt(n,t,a),Ai(n,t,a)),t={cache:Os()},e.payload=t;return}t=t.return}}function Ob(e,t,a){var n=Zt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Jc(e)?_m(t,a):(a=Ns(e,t,a,n),a!==null&&(Mt(a,e,n),xm(a,t,n)))}function ym(e,t,a){var n=Zt();Di(e,t,a,n)}function Di(e,t,a,n){var l={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Jc(e))_m(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,c=i(u,a);if(l.hasEagerState=!0,l.eagerState=c,Kt(c,u))return Gc(e,t,l,0),xe===null&&jc(),!1}catch{}finally{}if(a=Ns(e,t,l,n),a!==null)return Mt(a,e,n),xm(a,t,n),!0}return!1}function Zs(e,t,a,n){if(n={lane:2,revertLane:nd(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Jc(e)){if(t)throw Error(_(479))}else t=Ns(e,a,n,2),t!==null&&Mt(t,e,2)}function Jc(e){var t=e.alternate;return e===Q||t!==null&&t===Q}function _m(e,t){Bl=_c=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function xm(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,ig(e,a)}}var Sc={readContext:rt,use:Zc,useCallback:Le,useContext:Le,useEffect:Le,useImperativeHandle:Le,useLayoutEffect:Le,useInsertionEffect:Le,useMemo:Le,useReducer:Le,useRef:Le,useState:Le,useDebugValue:Le,useDeferredValue:Le,useTransition:Le,useSyncExternalStore:Le,useId:Le,useHostTransitionStatus:Le,useFormState:Le,useActionState:Le,useOptimistic:Le,useMemoCache:Le,useCacheRefresh:Le,useEffectEvent:Le},Sm={readContext:rt,use:Zc,useCallback:function(e,t){return wt().memoizedState=[e,t===void 0?null:t],e},useContext:rt,useEffect:Kf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Iu(4194308,4,rm.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Iu(4194308,4,e,t)},useInsertionEffect:function(e,t){Iu(4,2,e,t)},useMemo:function(e,t){var a=wt();t=t===void 0?null:t;var n=e();if(Fn){on(!0);try{e()}finally{on(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=wt();if(a!==void 0){var l=a(t);if(Fn){on(!0);try{a(t)}finally{on(!1)}}}else l=t;return n.memoizedState=n.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},n.queue=e,e=e.dispatch=Ob.bind(null,Q,e),[n.memoizedState,e]},useRef:function(e){var t=wt();return e={current:e},t.memoizedState=e},useState:function(e){e=Ar(e);var t=e.queue,a=ym.bind(null,Q,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Xs,useDeferredValue:function(e,t){var a=wt();return Vs(a,e,t)},useTransition:function(){var e=Ar(!1);return e=mm.bind(null,Q,e.queue,!0,!1),wt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=Q,l=wt();if(W){if(a===void 0)throw Error(_(407));a=a()}else{if(a=t(),xe===null)throw Error(_(349));(ae&127)!==0||Wg(n,t,a)}l.memoizedState=a;var i={value:a,getSnapshot:t};return l.queue=i,Kf($g.bind(null,n,i,e),[e]),n.flags|=2048,Ql(9,{destroy:void 0},Ig.bind(null,n,i,a,t),null),a},useId:function(){var e=wt(),t=xe.identifierPrefix;if(W){var a=Aa,n=Oa;a=(n&~(1<<32-Qt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=xc++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Sb++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Qs,useFormState:Vf,useActionState:Vf,useOptimistic:function(e){var t=wt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Zs.bind(null,Q,!0,a),a.dispatch=t,[e,t]},useMemoCache:Ys,useCacheRefresh:function(){return wt().memoizedState=Cb.bind(null,Q)},useEffectEvent:function(e){var t=wt(),a={impl:e};return t.memoizedState=a,function(){if((se&2)!==0)throw Error(_(440));return a.impl.apply(void 0,arguments)}}},wm={readContext:rt,use:Zc,useCallback:dm,useContext:rt,useEffect:Gs,useImperativeHandle:sm,useInsertionEffect:cm,useLayoutEffect:om,useMemo:fm,useReducer:Wu,useRef:im,useState:function(){return Wu(Za)},useDebugValue:Xs,useDeferredValue:function(e,t){var a=je();return gm(a,be.memoizedState,e,t)},useTransition:function(){var e=Wu(Za)[0],t=je().memoizedState;return[typeof e=="boolean"?e:ou(e),t]},useSyncExternalStore:Jg,useId:vm,useHostTransitionStatus:Qs,useFormState:Qf,useActionState:Qf,useOptimistic:function(e,t){var a=je();return em(a,be,e,t)},useMemoCache:Ys,useCacheRefresh:bm,useEffectEvent:um},Ab={readContext:rt,use:Zc,useCallback:dm,useContext:rt,useEffect:Gs,useImperativeHandle:sm,useInsertionEffect:cm,useLayoutEffect:om,useMemo:fm,useReducer:Go,useRef:im,useState:function(){return Go(Za)},useDebugValue:Xs,useDeferredValue:function(e,t){var a=je();return be===null?Vs(a,e,t):gm(a,be.memoizedState,e,t)},useTransition:function(){var e=Go(Za)[0],t=je().memoizedState;return[typeof e=="boolean"?e:ou(e),t]},useSyncExternalStore:Jg,useId:vm,useHostTransitionStatus:Qs,useFormState:Zf,useActionState:Zf,useOptimistic:function(e,t){var a=je();return be!==null?em(a,be,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ys,useCacheRefresh:bm,useEffectEvent:um};function Xo(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:Se({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Dr={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Zt(),l=hn(n);l.payload=t,a!=null&&(l.callback=a),t=vn(e,l,n),t!==null&&(Mt(t,e,n),Ai(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Zt(),l=hn(n);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=vn(e,l,n),t!==null&&(Mt(t,e,n),Ai(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Zt(),n=hn(a);n.tag=2,t!=null&&(n.callback=t),t=vn(e,n,a),t!==null&&(Mt(t,e,a),Ai(t,e,a))}};function Jf(e,t,a,n,l,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,u):t.prototype&&t.prototype.isPureReactComponent?!Gi(a,n)||!Gi(l,i):!0}function Wf(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Dr.enqueueReplaceState(t,t.state,null)}function Pn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=Se({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}function Tm(e){fc(e)}function Em(e){console.error(e)}function Nm(e){fc(e)}function wc(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function If(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function kr(e,t,a){return a=hn(a),a.tag=3,a.payload={element:null},a.callback=function(){wc(e,t)},a}function zm(e){return e=hn(e),e.tag=3,e}function Cm(e,t,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var i=n.value;e.payload=function(){return l(i)},e.callback=function(){If(t,a,n)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){If(t,a,n),typeof l!="function"&&(_n===null?_n=new Set([this]):_n.add(this));var c=n.stack;this.componentDidCatch(n.value,{componentStack:c!==null?c:""})})}function Mb(e,t,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Jn(t,a,l,!0),a=gt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return bt===null?Mc():a.alternate===null&&qe===0&&(qe=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===vc?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),Io(e,n,l)),!1;case 22:return a.flags|=65536,n===vc?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),Io(e,n,l)),!1}throw Error(_(435,a.tag))}return Io(e,n,l),Mc(),!1}if(W)return t=gt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,n!==Sr&&(e=Error(_(422),{cause:n}),Vi(aa(e,a)))):(n!==Sr&&(t=Error(_(423),{cause:n}),Vi(aa(t,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,n=aa(n,a),l=kr(e.stateNode,n,l),jo(e,l),qe!==4&&(qe=2)),!1;var i=Error(_(520),{cause:n});if(i=aa(i,a),Bi===null?Bi=[i]:Bi.push(i),qe!==4&&(qe=2),t===null)return!0;n=aa(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=kr(a.stateNode,n,e),jo(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(_n===null||!_n.has(i))))return a.flags|=65536,l&=-l,a.lanes|=l,l=zm(l),Cm(l,e,a,n),jo(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Ks=Error(_(461)),Ke=!1;function Ie(e,t,a,n){t.child=e===null?Gg(t,null,a,n):$n(t,e.child,a,n)}function $f(e,t,a,n,l){a=a.render;var i=t.ref;if("ref"in n){var u={};for(var c in n)c!=="ref"&&(u[c]=n[c])}else u=n;return Wn(t),n=Us(e,t,a,u,i,l),c=Bs(),e!==null&&!Ke?(Ls(e,t,l),Ka(e,t,l)):(W&&c&&Xc(t),t.flags|=1,Ie(e,t,n,l),t.child)}function Ff(e,t,a,n,l){if(e===null){var i=a.type;return typeof i=="function"&&!zs(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,Om(e,t,i,n,l)):(e=Zu(a.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Ws(e,l)){var u=i.memoizedProps;if(a=a.compare,a=a!==null?a:Gi,a(u,n)&&e.ref===t.ref)return Ka(e,t,l)}return t.flags|=1,e=ja(i,n),e.ref=t.ref,e.return=t,t.child=e}function Om(e,t,a,n,l){if(e!==null){var i=e.memoizedProps;if(Gi(i,n)&&e.ref===t.ref)if(Ke=!1,t.pendingProps=n=i,Ws(e,l))(e.flags&131072)!==0&&(Ke=!0);else return t.lanes=e.lanes,Ka(e,t,l)}return Hr(e,t,a,n,l)}function Am(e,t,a,n){var l=n.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(n=t.child=e.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~i}else n=0,t.child=null;return Pf(e,t,i,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ju(t,i!==null?i.cachePool:null),i!==null?jf(t,i):Cr(),Qg(t);else return n=t.lanes=536870912,Pf(e,t,i!==null?i.baseLanes|a:a,a,n)}else i!==null?(Ju(t,i.cachePool),jf(t,i),yn(),t.memoizedState=null):(e!==null&&Ju(t,null),Cr(),yn());return Ie(e,t,l,a),t.child}function ki(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Pf(e,t,a,n,l){var i=As();return i=i===null?null:{parent:Ze._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&Ju(t,null),Cr(),Qg(t),e!==null&&Jn(e,t,n,!0),t.childLanes=l,null}function $u(e,t){return t=Wc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function e0(e,t,a){return $n(t,e.child,null,a),e=$u(t,t.pendingProps),e.flags|=2,Yt(t),t.memoizedState=null,e}function Rb(e,t,a){var n=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(W){if(n.mode==="hidden")return e=$u(t,n),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ki(null,e);if(Or(t),(e=ze)?(e=Ap(e,na),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Tn!==null?{id:Oa,overflow:Aa}:null,retryLane:536870912,hydrationErrors:null},a=Hg(e),a.return=t,t.child=a,nt=t,ze=null)):e=null,e===null)throw En(t);return t.lanes=536870912,null}return $u(t,n)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(Or(t),l)if(t.flags&256)t.flags&=-257,t=e0(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(_(558));else if(Ke||Jn(e,t,a,!1),l=(a&e.childLanes)!==0,Ke||l){if(Nn.current===null){if(n=xe,n!==null&&(u=ug(n,a),u!==0&&u!==i.retryLane))throw i.retryLane=u,ll(e,u),Mt(n,e,u),Ks;Mc()}t=e0(e,t,a)}else e=i.treeContext,ze=la(u.nextSibling),nt=t,W=!0,pn=null,na=!1,e!==null&&Bg(t,e),t=$u(t,n),t.flags|=134221824;return t}return e=ja(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function vl(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(_(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Hr(e,t,a,n,l){return Wn(t),a=Us(e,t,a,n,void 0,l),n=Bs(),e!==null&&!Ke?(Ls(e,t,l),Ka(e,t,l)):(W&&n&&Xc(t),t.flags|=1,Ie(e,t,a,l),t.child)}function t0(e,t,a,n,l,i){return Wn(t),t.updateQueue=null,a=Kg(t,n,a,l),Zg(e),n=Bs(),e!==null&&!Ke?(Ls(e,t,i),Ka(e,t,i)):(W&&n&&Xc(t),t.flags|=1,Ie(e,t,a,i),t.child)}function a0(e,t,a,n,l){if(Wn(t),t.stateNode===null){var i=Cl,u=a.contextType;typeof u=="object"&&u!==null&&(i=rt(u)),i=new a(n,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Dr,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=n,i.state=t.memoizedState,i.refs={},Rs(t),u=a.contextType,i.context=typeof u=="object"&&u!==null?rt(u):Cl,i.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(Xo(t,a,u,n),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&Dr.enqueueReplaceState(i,i.state,null),Ri(t,n,i,l),Mi(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,o=Pn(a,c);i.props=o;var s=i.context,g=a.contextType;u=Cl,typeof g=="object"&&g!==null&&(u=rt(g));var h=a.getDerivedStateFromProps;g=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,g||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||s!==u)&&Wf(t,i,n,u),un=!1;var d=t.memoizedState;i.state=d,Ri(t,n,i,l),Mi(),s=t.memoizedState,c||d!==s||un?(typeof h=="function"&&(Xo(t,a,h,n),s=t.memoizedState),(o=un||Jf(t,a,o,n,d,s,u))?(g||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=s),i.props=n,i.state=s,i.context=u,n=o):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{i=t.stateNode,Nr(e,t),u=t.memoizedProps,g=Pn(a,u),i.props=g,h=t.pendingProps,d=i.context,s=a.contextType,o=Cl,typeof s=="object"&&s!==null&&(o=rt(s)),c=a.getDerivedStateFromProps,(s=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==h||d!==o)&&Wf(t,i,n,o),un=!1,d=t.memoizedState,i.state=d,Ri(t,n,i,l),Mi();var m=t.memoizedState;u!==h||d!==m||un||e!==null&&e.dependencies!==null&&hc(e.dependencies)?(typeof c=="function"&&(Xo(t,a,c,n),m=t.memoizedState),(g=un||Jf(t,a,g,n,d,m,o)||e!==null&&e.dependencies!==null&&hc(e.dependencies))?(s||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,m,o),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,m,o)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=m),i.props=n,i.state=m,i.context=o,n=g):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),n=!1)}return i=n,vl(e,t),n=(t.flags&128)!==0,i||n?(i=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&n?(t.child=$n(t,e.child,null,l),t.child=$n(t,null,a,l)):Ie(e,t,a,l),t.memoizedState=i.state,e=t.child):e=Ka(e,t,l),e}function n0(e,t,a,n){return Kn(),t.flags|=256,Ie(e,t,a,n),t.child}var Ur={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Br(e){return{baseLanes:e,cachePool:qg()}}function Lr(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Gt),e}function Mm(e,t,a){var n=t.pendingProps,l=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(dt.current&2)!==0),u&&(l=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(W){if(l?bn(t):yn(),(e=ze)?(e=Ap(e,na),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Tn!==null?{id:Oa,overflow:Aa}:null,retryLane:536870912,hydrationErrors:null},a=Hg(e),a.return=t,t.child=a,nt=t,ze=null)):e=null,e===null)throw En(t);return cd(e)?t.lanes=32:t.lanes=536870912,null}return i=n.children,n=n.fallback,l?(yn(),l=t.mode,i=Wc({mode:"hidden",children:i},l),n=Xn(n,l,a,null),i.return=t,n.return=t,i.sibling=n,t.child=i,n=t.child,n.memoizedState=Br(a),n.childLanes=Lr(e,u,a),t.memoizedState=Ur,ki(null,n)):(bn(t),Js(t,i))}var c=e.memoizedState;if(c!==null){var o=c.dehydrated;if(o!==null)return Db(e,t,i,u,n,o,c,a)}return l?(yn(),l=n.fallback,i=t.mode,c=e.child,o=c.sibling,n=ja(c,{mode:"hidden",children:n.children}),n.subtreeFlags=c.subtreeFlags&1206910976,o!==null?l=ja(o,l):(l=Xn(l,i,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,ki(null,n),n=t.child,l=e.child.memoizedState,l===null?l=Br(a):(i=l.cachePool,i!==null?(c=Ze._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=qg(),l={baseLanes:l.baseLanes|a,cachePool:i}),n.memoizedState=l,n.childLanes=Lr(e,u,a),t.memoizedState=Ur,ki(e.child,n)):(bn(t),a=e.child,e=a.sibling,a=ja(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function Js(e,t){return t=Wc({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Wc(e,t){return e=At(22,e,null,t),e.lanes=0,e}function Ru(e,t,a){return $n(t,e.child,null,a),e=Js(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Db(e,t,a,n,l,i,u,c){if(a)return t.flags&256?(bn(t),t.flags&=-257,Ru(e,t,c)):t.memoizedState!==null?(yn(),t.child=e.child,t.flags|=128,null):(yn(),i=l.fallback,u=t.mode,l=Wc({mode:"visible",children:l.children},u),i=Xn(i,u,c,null),i.flags|=2,l.return=t,i.return=t,l.sibling=i,t.child=l,$n(t,e.child,null,c),l=t.child,l.memoizedState=Br(c),l.childLanes=Lr(e,n,c),t.memoizedState=Ur,ki(null,l));if(bn(t),cd(i)){if(n=i.nextSibling&&i.nextSibling.dataset,n)var o=n.dgst;return n=o,n!==""&&(l=Error(_(419)),l.stack="",l.digest=n,Vi({value:l,source:null,stack:null})),Ru(e,t,c)}if(Ke||Jn(e,t,c,!1),n=(c&e.childLanes)!==0,Ke||n){if(Nn.current!==null)return Ru(e,t,c);if(n=xe,n!==null&&(l=ug(n,c),l!==0&&l!==u.retryLane))throw u.retryLane=l,ll(e,l),Mt(n,e,l),Ks;return rs(i)||Mc(),Ru(e,t,c)}return rs(i)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,ze=la(i.nextSibling),nt=t,W=!0,pn=null,na=!1,e!==null&&Bg(t,e),t=Js(t,l.children),t.flags|=134221824,t)}function l0(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Ku(e.return,t,a)}function i0(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&yc(a)===null&&(t=e),e=e.sibling}return t}function Du(e,t,a,n,l,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=n,u.tail=a,u.tailMode=l,u.treeForkCount=i)}function Vo(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function qr(e,t,a){var n=t.pendingProps,l=n.revealOrder,i=n.tail;n=n.children;var u=dt.current;if(t.flags&128)return Zi(t,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,Zi(t,u),l==="backwards"&&e!==null?(Vo(e),Ie(e,t,n,a),Vo(e)):Ie(e,t,n,a),n=W?Xi:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&l0(e,a,t);else if(e.tag===19)l0(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":a=i0(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null,Vo(t)),Du(t,!0,l,null,i,n);break;case"unstable_legacy-backwards":for(a=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&yc(e)===null){t.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}Du(t,!0,a,null,i,n);break;case"together":Du(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:a=i0(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null),Du(t,!1,l,a,i,n)}return t.child}function u0(e,t,a){var n=t.pendingProps;return sn(t,t.type,n.value),Ie(e,t,n.children,a),t.child}function Ka(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Cn|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Jn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(_(153));if(t.child!==null){for(e=t.child,a=ja(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=ja(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Ws(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&hc(e)))}function kb(e,t,a){switch(t.tag){case 3:oc(t,t.stateNode.containerInfo),sn(t,Ze,e.memoizedState.cache),Kn();break;case 27:case 5:fr(t);break;case 4:oc(t,t.stateNode.containerInfo);break;case 10:sn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Or(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return bn(t),t.flags|=128,null;n=Jn(e,t,a,!1);var l=t.child.childLanes;return n||(a&l)!==0?Mm(e,t,a):(bn(t),e=Ka(e,t,a),e!==null?e.sibling:null)}bn(t);break;case 19:if(t.flags&128)return qr(e,t,a);if(l=(e.flags&128)!==0,n=(a&t.childLanes)!==0,n||(Jn(e,t,a,!1),n=(a&t.childLanes)!==0),l){if(n)return qr(e,t,a);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Zi(t,dt.current),n)break;return null;case 22:return t.lanes=0,Am(e,t,a,t.pendingProps);case 24:sn(t,Ze,e.memoizedState.cache)}return Ka(e,t,a)}function Rm(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ke=!0;else{if(!Ws(e,a)&&(t.flags&128)===0)return Ke=!1,kb(e,t,a);Ke=(e.flags&131072)!==0}else Ke=!1,W&&(t.flags&1048576)!==0&&Ug(t,Xi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Ln(t.elementType),t.type=e,typeof e=="function")zs(e)?(n=Pn(e,n),t.tag=1,t=a0(null,t,e,n,a)):(t.tag=0,t=Hr(null,t,e,n,a));else{if(e!=null){var l=e.$$typeof;if(l===ms){t.tag=11,t=$f(null,t,e,n,a);break e}else if(l===ps){t.tag=14,t=Ff(null,t,e,n,a);break e}else if(l===za){t.tag=10,t.type=e,t=u0(null,t,a);break e}}throw t=sr(e)||e,Error(_(306,t,""))}}return t;case 0:return Hr(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,l=Pn(n,t.pendingProps),a0(e,t,n,l,a);case 3:e:{if(oc(t,t.stateNode.containerInfo),e===null)throw Error(_(387));n=t.pendingProps;var i=t.memoizedState;l=i.element,Nr(e,t),Ri(t,n,null,a);var u=t.memoizedState;if(n=u.cache,sn(t,Ze,n),n!==i.cache&&Tr(t,[Ze],a,!0),Mi(),n=u.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=n0(e,t,n,a);break e}else if(n!==l){l=aa(Error(_(424)),t),Vi(l),t=n0(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ze=la(e.firstChild),nt=t,W=!0,pn=null,na=!0,a=Gg(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Kn(),n===l){t=Ka(e,t,a);break e}Ie(e,t,n,a)}t=t.child}return t;case 26:return vl(e,t),e===null?(a=D0(t.type,null,t.pendingProps,null))?t.memoizedState=a:W||(t.stateNode=xp(t.type,t.pendingProps,mn.current,t)):t.memoizedState=D0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return fr(t),e===null&&W&&(n=t.stateNode=Mp(t.type,t.pendingProps,mn.current),nt=t,na=!0,l=ze,An(t.type)?(ss=l,ze=la(n.firstChild)):ze=l),Ie(e,t,t.pendingProps.children,a),vl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&W&&((l=n=ze)&&(n=N1(n,t.type,t.pendingProps,na),n!==null?(t.stateNode=n,nt=t,ze=la(n.firstChild),na=!1,l=!0):l=!1),l||En(t)),fr(t),l=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,n=i.children,us(l,i)?n=null:u!==null&&us(l,u)&&(t.flags|=32),t.memoizedState!==null&&(l=Us(e,t,wb,null,null,a),Fl._currentValue=l),vl(e,t),Ie(e,t,n,a),t.child;case 6:return e===null&&W&&((e=a=ze)&&(a=z1(a,t.pendingProps,na),a!==null?(t.stateNode=a,nt=t,ze=null,e=!0):e=!1),e||En(t)),null;case 13:return Mm(e,t,a);case 4:return oc(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=$n(t,null,n,a):Ie(e,t,n,a),t.child;case 11:return $f(e,t,t.type,t.pendingProps,a);case 7:return n=t.pendingProps,vl(e,t),Ie(e,t,n,a),t.child;case 8:return Ie(e,t,t.pendingProps.children,a),t.child;case 12:return Ie(e,t,t.pendingProps.children,a),t.child;case 10:return u0(e,t,a);case 9:return l=t.type._context,n=t.pendingProps.children,Wn(t),l=rt(l),n=n(l),t.flags|=1,Ie(e,t,n,a),t.child;case 14:return Ff(e,t,t.type,t.pendingProps,a);case 15:return Om(e,t,t.type,t.pendingProps,a);case 19:return qr(e,t,a);case 31:return Rb(e,t,a);case 22:return Am(e,t,a,t.pendingProps);case 24:return Wn(t),n=rt(Ze),e===null?(l=As(),l===null&&(l=xe,i=Os(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=a),l=i),t.memoizedState={parent:n,cache:l},Rs(t),sn(t,Ze,l)):((e.lanes&a)!==0&&(Nr(e,t),Ri(t,null,null,a),Mi()),l=e.memoizedState,i=t.memoizedState,l.parent!==n?(l={parent:n,cache:n},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),sn(t,Ze,n)):(n=i.cache,sn(t,Ze,n),n!==l.cache&&Tr(t,[Ze],a,!0))),Ie(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=t.pendingProps,n.name!=null&&n.name!=="auto"?t.flags|=e===null?18882560:18874368:W&&Xc(t),e!==null&&e.memoizedProps.name!==n.name?t.flags|=4194816:vl(e,t),Ie(e,t,n.children,a),t.child;case 29:throw t.pendingProps}throw Error(_(156,t.tag))}function La(e){e.flags|=4}function Qo(e,t,a,n,l){var i;if((i=(e.mode&32)!==0)&&(i=a===null?U0(t,n):U0(t,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),i){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(cp())e.flags|=8192;else throw Qn=vc,Ms}else e.flags&=-16777217}function c0(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Hp(t))if(cp())e.flags|=8192;else throw Qn=vc,Ms}function ku(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ng():536870912,e.lanes|=t,Zl|=t)}function vi(e,t){if(!W)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function Ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&1206910976,n|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Hb(e,t,a){var n=t.pendingProps;switch(Cs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ne(t),null;case 1:return Ne(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ga(Ze),Gl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(pl(t)?La(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Yo())),Ne(t),null;case 26:var l=t.type,i=t.memoizedState;return e===null?(La(t),i!==null?(Ne(t),c0(t,i)):(Ne(t),Qo(t,l,null,n,a))):i?i!==e.memoizedState?(La(t),Ne(t),c0(t,i)):(Ne(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&La(t),Ne(t),Qo(t,l,e,n,a)),null;case 27:if(rc(t),a=mn.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&La(t);else{if(!n){if(t.stateNode===null)throw Error(_(166));return Ne(t),t.subtreeFlags&=-33554433,null}e=Ma.current,pl(t)?kf(t,e):(e=Mp(l,n,a),t.stateNode=e,La(t))}return Ne(t),t.subtreeFlags&=-33554433,null;case 5:if(rc(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&La(t);else{if(!n){if(t.stateNode===null)throw Error(_(166));return Ne(t),t.subtreeFlags&=-33554433,null}if(i=Ma.current,pl(t))kf(t,i);else{var u=Ii(mn.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?u.createElement("select",{is:n.is}):u.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?u.createElement(l,{is:n.is}):u.createElement(l)}}i[ot]=t,i[Dt]=n;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(ft(i,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&La(t)}}return Ne(t),t.subtreeFlags&=-33554433,Qo(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&La(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(_(166));if(e=mn.current,pl(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,l=nt,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}e[ot]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||yp(e.nodeValue,a)),e||En(t,!0)}else e=Ii(e).createTextNode(n),e[ot]=t,t.stateNode=e}return Ne(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=pl(t),a!==null){if(e===null){if(!n)throw Error(_(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(557));e[ot]=t}else Kn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),e=!1}else a=Yo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Yt(t),t):(Yt(t),null);if((t.flags&128)!==0)throw Error(_(558))}return Ne(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=pl(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(_(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(_(317));l[ot]=t}else Kn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),l=!1}else l=Yo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(Yt(t),t):(Yt(t),null)}return Yt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==l&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),ku(t,t.updateQueue),Ne(t),null);case 4:return Gl(),e===null&&ld(t.stateNode.containerInfo),t.flags|=67108864,Ne(t),null;case 10:return Ga(t.type),Ne(t),null;case 19:if(ks(t),n=t.memoizedState,n===null)return Ne(t),null;if(l=(t.flags&128)!==0,i=n.rendering,i===null)if(l)vi(n,!1);else{if(qe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=yc(e),i!==null){for(t.flags|=128,vi(n,!1),e=i.updateQueue,t.updateQueue=e,ku(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)kg(a,e),a=a.sibling;return Zi(t,dt.current&1|2),W&&qa(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Xt()>Oc&&(t.flags|=128,l=!0,vi(n,!1),t.lanes=4194304)}else{if(!l)if(e=yc(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,ku(t,e),vi(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!i.alternate&&!W)return Ne(t),null}else 2*Xt()-n.renderingStartTime>Oc&&a!==536870912&&(t.flags|=128,l=!0,vi(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}if(n.tail!==null){e=n.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Xt(),e.sibling=null,i=dt.current,i=l?i&1|2:i&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||W?Zi(t,i):(a=i,Ce(gt,t),Ce(dt,a),bt===null&&(bt=t)),W&&qa(t,n.treeForkCount),e}return Ne(t),null;case 22:case 23:return Yt(t),Ds(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Ne(t),t.subtreeFlags&6&&(t.flags|=8192)):Ne(t),a=t.updateQueue,a!==null&&ku(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&st(Vn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ga(Ze),Ne(t),null;case 25:return null;case 30:return t.flags|=33554432,Ne(t),null}throw Error(_(156,t.tag))}function Ub(e,t){switch(Cs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ga(Ze),Gl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return rc(t),null;case 31:if(t.memoizedState!==null){if(Yt(t),t.alternate===null)throw Error(_(340));Kn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Yt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(_(340));Kn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ks(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Gl(),null;case 10:return Ga(t.type),null;case 22:case 23:return Yt(t),Ds(),e!==null&&st(Vn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ga(Ze),null;case 25:return null;default:return null}}function Dm(e,t){switch(Cs(t),t.tag){case 3:Ga(Ze),Gl();break;case 26:case 27:case 5:rc(t);break;case 4:Gl();break;case 31:t.memoizedState!==null&&Yt(t);break;case 13:Yt(t);break;case 19:ks(t);break;case 10:Ga(t.type);break;case 22:case 23:Yt(t),Ds(),e!==null&&st(Vn);break;case 24:Ga(Ze)}}function ru(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&e)===e){n=void 0;var i=a.create,u=a.inst;n=i(),u.destroy=n}a=a.next}while(a!==l)}}catch(c){ve(t,t.return,c)}}function zn(e,t,a){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var i=l.next;n=i;do{if((n.tag&e)===e){var u=n.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,l=t;var o=a,s=c;try{s()}catch(g){ve(l,o,g)}}}n=n.next}while(n!==i)}}catch(g){ve(t,t.return,g)}}function km(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Vg(t,a)}catch(n){ve(e,e.return,n)}}}function Hm(e,t,a){a.props=Pn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){ve(e,t,n)}}function Ea(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var l=e.stateNode,i=Va(e.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=Ep(i)),n=l.ref;break;case 7:if(e.stateNode===null){var u=new Jt(e);Rt(e.child,!1,T1,u,void 0,void 0),e.stateNode=u}n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(c){ve(e,t,c)}}function ct(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){ve(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){ve(e,t,l)}else a.current=null}function Tc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)Op(e.stateNode,t[a])}function o0(e){for(var t=e.return;t!==null&&($s(t)&&Op(e.stateNode,t.stateNode),!Is(t));)t=t.return}function Hi(e){for(var t=e.return;t!==null&&($s(t)&&E1(e.stateNode,t.stateNode),!Is(t));)t=t.return}function Is(e){return e.tag===5||e.tag===3||e.tag===27}function $s(e){return e&&e.tag===7&&e.stateNode!==null}function Yr(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){ve(e,e.return,l)}}function Zo(e,t,a){try{var n=e.stateNode;u1(n,e.type,a,t),n[Dt]=t}catch(l){ve(e,e.return,l)}}function Um(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&An(e.type)||e.tag===4}function Ko(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Um(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&An(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function jr(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(l),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Ca)),Tc(e,n),oe=!0;else if(l!==4&&(l===27&&(Tc(e,n),n=null,An(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(jr(e,t,a,n),e=e.sibling;e!==null;)jr(e,t,a,n),e=e.sibling}function Ec(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?a.insertBefore(l,t):a.appendChild(l),Tc(e,n),oe=!0;else if(l!==4&&(l===27&&(Tc(e,n),n=null,An(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Ec(e,t,a,n),e=e.sibling;e!==null;)Ec(e,t,a,n),e=e.sibling}function Bm(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);ft(t,n,a),t[ot]=e,t[Dt]=a}catch(i){ve(e,e.return,i)}}var Nc=!1,jt=null;function r0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Nc=!0)}var Na=null;function s0(){var e=Na;return Na=null,e}var Ot=0;function li(e,t,a,n,l){return Ot=0,Lm(e.child,t,a,n,l)}function Lm(e,t,a,n,l){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(n!==null){var c=cs(u);n.push(c),c.view&&(i=!0)}else i||cs(u).view&&(i=!0);Nc=!0,Sp(u,Ot===0?t:t+"_"+Ot,a),Ot++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||Lm(e.child,t,a,n,l)&&(i=!0));e=e.sibling}return i}function Da(e,t){for(;e!==null;)e.tag===5?wp(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Da(e.child,t)),e=e.sibling}function Fu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Fu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(_(544));var a=t.name;t=Ia(t.default,t.share),t!=="none"&&(li(e,a,t,null,!1)||Da(e.child,!1))}e=e.sibling}}function Gr(e,t){if(e.tag===30){var a=e.stateNode,n=e.memoizedProps,l=Va(n,a),i=Ia(n.default,a.paired?n.share:n.enter);i!=="none"?li(e,l,i,null,!1)?(Fu(e),a.paired||t||Kl(e,n.onEnter)):Da(e.child,!1):Fu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Gr(e,t),e=e.sibling;else Fu(e)}function Xr(e){if(jt!==null&&jt.size!==0){var t=jt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var l=t.get(n);if(l!==void 0){var i=Ia(a.default,a.share);if(i!=="none"&&(li(e,n,i,null,!1)?(i=e.stateNode,l.paired=i,i.paired=l,Kl(e,a.onShare)):Da(e.child,!1)),t.delete(n),t.size===0)break}}}Xr(e)}e=e.sibling}}}function Vr(e){if(e.tag===30){var t=e.memoizedProps,a=Va(t,e.stateNode),n=jt!==null?jt.get(a):void 0,l=Ia(t.default,n!==void 0?t.share:t.exit);l!=="none"&&(li(e,a,l,null,!1)?n!==void 0?(l=e.stateNode,n.paired=l,l.paired=n,jt.delete(a),Kl(e,t.onShare)):Kl(e,t.onExit):Da(e.child,!1)),jt!==null&&Xr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Vr(e),e=e.sibling;else jt!==null&&Xr(e)}function qm(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Va(t,e.stateNode);t=Ia(t.default,t.update),e.flags&=-5,t!=="none"&&li(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&qm(e);e=e.sibling}}function Qr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Da(e.child,!1))}Qr(e)}e=e.sibling}}function Pu(e){if(e.tag===30)e.stateNode.paired=null,Da(e.child,!1),Qr(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Pu(e),e=e.sibling;else Qr(e)}function Ym(e){for(e=e.child;e!==null;)e.tag===30?Da(e.child,!1):(e.subtreeFlags&33554432)!==0&&Ym(e),e=e.sibling}function Fs(e,t,a,n,l,i,u){for(var c=!1;t!==null;){if(t.tag===5){var o=t.stateNode;if(i!==null&&Ot<i.length){var s=i[Ot],g=cs(o);(s.view||g.view)&&(c=!0);var h;if(h=(e.flags&4)===0)if(g.clip)h=!0;else{h=s.rect;var d=g.rect;h=h.y!==d.y||h.x!==d.x||h.height!==d.height||h.width!==d.width}h&&(e.flags|=4),g.abs?g=!s.abs:(s=s.rect,g=g.rect,g=s.height!==g.height||s.width!==g.width),g&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Sp(o,Ot===0?a:a+"_"+Ot,l),c&&(e.flags&4)!==0||(Na===null&&(Na=[]),Na.push(o,Ot===0?n:n+"_"+Ot,t.memoizedProps)),Ot++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:Fs(e,t.child,a,n,l,i,u)&&(c=!0));t=t.sibling}return c}function jm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=e.stateNode,l=Va(a,n),i=Ia(a.default,a.update);if(t){n=n.clones;var u=n===null?null:n.map(f1)}else u=e.memoizedState,e.memoizedState=null;n=e;var c=e.child;Ot=0,l=Fs(n,c,l,l,i,u,!1),(e.flags&4)!==0&&l&&(t||Kl(e,a.onUpdate))}else(e.subtreeFlags&33554432)!==0&&jm(e,t);e=e.sibling}}var et=!1,ge=!1,Sa=!1,Jo=!1,d0=typeof WeakSet=="function"?WeakSet:Set,tt=null,wa=!1,Ei=!1,zc=!1,Zr=!1;function Bb(e,t,a){if(e=e.containerInfo,ls=Pl,e=Ng(e),Ts(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var l=n.getSelection&&n.getSelection();if(l&&l.rangeCount!==0){n=l.anchorNode;var i=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{n.nodeType,u.nodeType}catch{n=null;break e}var c=0,o=-1,s=-1,g=0,h=0,d=e,m=null;t:for(;;){for(var y;d!==n||i!==0&&d.nodeType!==3||(o=c+i),d!==u||l!==0&&d.nodeType!==3||(s=c+l),d.nodeType===3&&(c+=d.nodeValue.length),(y=d.firstChild)!==null;)m=d,d=y;for(;;){if(d===e)break t;if(m===n&&++g===i&&(o=c),m===u&&++h===l&&(s=c),(y=d.nextSibling)!==null)break;d=m,m=d.parentNode}d=y}n=o===-1||s===-1?null:{start:o,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(is={focusedElem:e,selectionRange:n},Pl=!1,a=(a&335544064)===a,tt=t,t=a?9270:1024;tt!==null;){if(e=tt,a&&(n=e.deletions,n!==null))for(i=0;i<n.length;i++)a&&Vr(n[i]);if(e.alternate===null&&(e.flags&2)!==0)a&&r0(e),Hu(a);else{if(e.tag===22){if(n=e.alternate,e.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&Vr(n),Hu(a);continue}else if(n!==null&&n.memoizedState!==null){a&&r0(e),Hu(a);continue}}n=e.child,(e.subtreeFlags&t)!==0&&n!==null?(n.return=e,tt=n):(a&&qm(e),Hu(a))}}jt=null}function Hu(e){for(;tt!==null;){var t=tt,a=e,n=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&n!==null){a=void 0,l=n.memoizedProps,n=n.memoizedState;var i=t.stateNode;try{var u=Pn(t.type,l);a=i.getSnapshotBeforeUpdate(u,n),i.__reactInternalSnapshotBeforeUpdate=a}catch(c){ve(t,t.return,c)}}break;case 3:if((l&1024)!==0){if(n=t.stateNode.containerInfo,a=n.nodeType,a===9)os(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":os(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=Va(n.memoizedProps,n.stateNode),l=t.memoizedProps,l=Ia(l.default,l.update),l!=="none"&&li(n,a,l,n.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(_(163))}if(n=t.sibling,n!==null){n.return=t.return,tt=n;break}tt=t.return}}function Gm(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ta(e,a),n&4&&ru(5,a);break;case 1:if(Ta(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){ve(a,a.return,u)}else{var l=Pn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){ve(a,a.return,u)}}n&64&&km(a),n&512&&Ea(a,a.return);break;case 3:if(Ta(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Vg(e,t)}catch(u){ve(a,a.return,u)}}break;case 27:t===null&&n&4&&Bm(a);case 26:case 5:Ta(e,a),t===null&&n&4&&Yr(a),n&512&&Ea(a,a.return);break;case 12:Ta(e,a);break;case 31:Ta(e,a),n&4&&Zm(e,a);break;case 13:Ta(e,a),n&4&&Km(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Wb.bind(null,a),C1(e,a))));break;case 22:if(n=a.memoizedState!==null||et,!n){var i=t!==null&&t.memoizedState!==null||ge;t=et,l=ge,et=n,(ge=i)&&!l?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),ga(e,a,n)):Ta(e,a),et=t,ge=l}break;case 30:Ta(e,a),n&512&&Ea(a,a.return);break;case 7:n&512&&Ea(a,a.return);default:Ta(e,a)}}function Kr(e,t){for(e=e.child;e!==null;)Xm(e,t),e=e.sibling}function Xm(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var l=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(o){ve(e,e.return,o)}Jr(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,oe=!0}catch(o){ve(e,e.return,o)}break;case 18:try{var c=e.stateNode;t?z0(c,!0):z0(e.stateNode,!1)}catch(o){ve(e,e.return,o)}break;case 22:case 23:e.memoizedState===null&&Kr(e,t);break;default:Kr(e,t)}}function Jr(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,n=t;switch(a.tag){case 4:Xm(a,n);break e;case 22:a.memoizedState===null&&Jr(a,n);break e;default:Jr(a,n)}}e=e.sibling}}function Vm(e){var t=e.alternate;t!==null&&(e.alternate=null,Vm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Bc(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ke=null,zt=!1;function fa(e,t,a){for(a=a.child;a!==null;)Qm(e,t,a),a=a.sibling}function Qm(e,t,a){if(Vt&&typeof Vt.onCommitFiberUnmount=="function")try{Vt.onCommitFiberUnmount(au,a)}catch{}switch(a.tag){case 26:ge||ct(a,t),fa(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ge&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ge||ct(a,t),Hi(a);var n=ke,l=zt;An(a.type)&&(ke=a.stateNode,zt=!1),fa(e,t,a),Rp(a.stateNode,a.type,a.memoizedProps),ke=n,zt=l;break;case 5:ge||ct(a,t),Hi(a);case 6:if(a.tag===6&&Hi(a),n=ke,l=zt,ke=null,fa(e,t,a),ke=n,zt=l,ke!==null)if(zt)try{(ke.nodeType===9?ke.body:ke.nodeName==="HTML"?ke.ownerDocument.body:ke).removeChild(a.stateNode),oe=!0}catch(i){ve(a,t,i)}else try{ke.removeChild(a.stateNode),oe=!0}catch(i){ve(a,t,i)}break;case 18:ke!==null&&(zt?(e=ke,N0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),ei(e)):N0(ke,a.stateNode));break;case 4:n=ke,l=zt,ke=a.stateNode.containerInfo,zt=!0,fa(e,t,a),ke=n,zt=l;break;case 0:case 11:case 14:case 15:zn(2,a,t),ge||zn(4,a,t),fa(e,t,a);break;case 1:ge||(ct(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Hm(a,t,n)),fa(e,t,a);break;case 21:fa(e,t,a);break;case 22:ge=(n=ge)||a.memoizedState!==null,fa(e,t,a),ge=n;break;case 30:ct(a,t),fa(e,t,a);break;case 7:ge||ct(a,t),fa(e,t,a);break;default:fa(e,t,a)}}function Zm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ei(e)}catch(a){ve(t,t.return,a)}}}function Km(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ei(e)}catch(a){ve(t,t.return,a)}}function Lb(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new d0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new d0),t;default:throw Error(_(435,e.tag))}}function Uu(e,t){var a=Lb(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var l=Ib.bind(null,e,n);n.then(l,l)}})}function xt(e,t,a){var n=t.deletions;if(n!==null)for(var l=0;l<n.length;l++){var i=n[l],u=e,c=t,o=c;e:for(;o!==null;){switch(o.tag){case 27:if(An(o.type)){ke=o.stateNode,zt=!1;break e}break;case 5:ke=o.stateNode,zt=!1;break e;case 3:case 4:ke=o.stateNode.containerInfo,zt=!0;break e}o=o.return}if(ke===null)throw Error(_(160));Qm(u,c,i),ke=null,zt=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Jm(t,e,a),t=t.sibling}var ma=null;function Jm(e,t,a){var n=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(var i=0;i<n.length;i++){var u=n[i];u.ref.impl=u.nextImpl}xt(t,e,a),St(e),l&4&&(zn(3,e,e.return),ru(3,e),zn(5,e,e.return));break;case 1:xt(t,e,a),St(e),l&512&&(ge||n===null||ct(n,n.return)),l&64&&et&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(i=ma,xt(t,e,a),St(e),l&512&&(ge||n===null||ct(n,n.return)),l&4)if(l=n!==null?n.memoizedState:null,a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null)if(et)e.stateNode=xp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,l=i.ownerDocument||i;t:switch(t){case"title":n=l.getElementsByTagName("title")[0],(!n||n[iu]||n[ot]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=l.createElement(t),l.head.insertBefore(n,l.querySelector("head > title"))),ft(n,t,a),n[ot]=e,at(n),t=n;break e;case"link":if(i=H0("link","href",l).get(t+(a.href||""))){for(u=0;u<i.length;u++)if(n=i[u],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(u,1);break t}}n=l.createElement(t),ft(n,t,a),l.head.appendChild(n);break;case"meta":if(i=H0("meta","content",l).get(t+(a.content||""))){for(u=0;u<i.length;u++)if(n=i[u],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(u,1);break t}}n=l.createElement(t),ft(n,t,a),l.head.appendChild(n);break;default:throw Error(_(468,t))}n[ot]=e,at(n),t=n}e.stateNode=t}else et||ds(i,e.type,e.stateNode);else e.stateNode=k0(i,a,e.memoizedProps);else l!==a?(l===null?(t=n.stateNode,t===null||ge||t.parentNode.removeChild(t)):l.count--,a===null?et||ds(i,e.type,e.stateNode):k0(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Zo(e,e.memoizedProps,n.memoizedProps);break;case 27:xt(t,e,a),St(e),l&512&&(ge||n===null||ct(n,n.return)),n!==null&&l&4&&Zo(e,e.memoizedProps,n.memoizedProps);break;case 5:if(i=Sa,Sa=!1,xt(t,e,a),Sa=i,St(e),l&512&&(ge||n===null||ct(n,n.return)),e.flags&32){t=e.stateNode;try{Vl(t,""),oe=!0}catch(g){ve(e,e.return,g)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,Zo(e,t,n!==null?n.memoizedProps:t)),l&1024&&(Jo=!0);break;case 6:if(xt(t,e,a),St(e),l&4){if(e.stateNode===null)throw Error(_(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,oe=!0}catch(g){ve(e,e.return,g)}}break;case 3:if(oe=!1,nc=null,i=ma,ma=$i(t.containerInfo),xt(t,e,a),ma=i,St(e),l&4&&n!==null&&n.memoizedState.isDehydrated)try{ei(t.containerInfo)}catch(g){ve(e,e.return,g)}Jo&&(Jo=!1,Wm(e)),oe=!1;break;case 4:l=Sa,Sa=et,n=vf(),i=ma,ma=$i(e.stateNode.containerInfo),xt(t,e,a),St(e),ma=i,oe&&Ei&&(zc=!0),oe=n,Sa=l;break;case 12:xt(t,e,a),St(e);break;case 31:xt(t,e,a),St(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Uu(e,t)));break;case 13:xt(t,e,a),St(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Ic=Xt()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Uu(e,t)));break;case 22:i=e.memoizedState!==null,u=n!==null&&n.memoizedState!==null;var c=et,o=ge,s=Sa;et=c||i,Sa=s||i,ge=o||u,xt(t,e,a),ge=o,Sa=s,et=c,St(e),l&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||n===null||u||et||ge||(t=u||ge,a=et,n=ge,et=i||et,ge=t,nn(e,2),et=a,ge=n),!i&&Sa||Kr(e,i)),l&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Uu(e,a))));break;case 19:xt(t,e,a),St(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Uu(e,t)));break;case 30:l&512&&(ge||n===null||ct(n,n.return)),l=vf(),i=Ei,u=(a&335544064)===a,c=e.memoizedProps,Ei=u&&Ia(c.default,c.update)!=="none",xt(t,e,a),St(e),u&&n!==null&&oe&&(e.flags|=4),Ei=i,oe=l;break;case 21:break;case 7:l&512&&(ge||n===null||ct(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=e);default:xt(t,e,a),St(e)}}function St(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Um(n)){a=n;break}n=n.return}n=null;for(var l=e.return;l!==null;){if($s(l)){var i=l.stateNode;n===null?n=[i]:n.push(i)}if(Is(l))break;l=l.return}var u=n;if(a==null)throw Error(_(160));switch(a.tag){case 27:var c=a.stateNode,o=Ko(e);Ec(e,o,c,u);break;case 5:var s=a.stateNode;a.flags&32&&(Vl(s,""),a.flags&=-33);var g=Ko(e);Ec(e,g,s,u);break;case 3:case 4:var h=a.stateNode.containerInfo,d=Ko(e);jr(e,d,h,u);break;default:throw Error(_(161))}}catch(m){ve(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Wm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Wm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Pl=!0,t.reset(),Pl=!1),e=e.sibling}}function hl(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Im(t,e),t=t.sibling;else jm(t,!1)}function Im(e,t){var a=e.alternate;if(a===null)Gr(e,!1);else switch(e.tag){case 3:if(Zr=wa=!1,s0(),hl(t,e),!wa&&!zc){if(e=Na,e!==null)for(var n=0;n<e.length;n+=3){a=e[n];var l=e[n+1];wp(a,e[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Zr=!0}Na=null;break;case 5:hl(t,e);break;case 4:n=wa,wa=!1,hl(t,e),wa&&(zc=!0),wa=n;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Gr(e,!1):hl(t,e));break;case 30:n=wa,l=s0(),wa=!1,hl(t,e),wa&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;t=Va(i,u),u=Va(a.memoizedProps,u);var c=Ia(i.default,i.update);c==="none"?t=!1:(i=a.memoizedState,a.memoizedState=null,a=e.child,Ot=0,t=Fs(e,a,t,u,c,i,!0),Ot!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Kl(e,e.memoizedProps.onUpdate),Na=l):l!==null&&(l.push.apply(l,Na),Na=l),wa=(e.flags&32)!==0?!0:n;break;default:hl(t,e)}}function Ta(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Gm(e,t.alternate,t),t=t.sibling}function nn(e,t){for(e=e.child;e!==null;){var a=e,n=t;switch(a.tag){case 0:case 11:case 14:case 15:zn(4,a,a.return),nn(a,n);break;case 1:ct(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&Hm(a,a.return,l),nn(a,n);break;case 27:(n&2)!==0&&Rp(a.stateNode,a.type,a.memoizedProps);case 5:ct(a,a.return),a.tag!==5&&a.tag!==27||Hi(a),nn(a,n);break;case 6:Hi(a);break;case 26:ct(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||ge||l.parentNode.removeChild(l),nn(a,n);break;case 22:a.memoizedState===null&&nn(a,n);break;case 30:ct(a,a.return),nn(a,n);break;case 7:ct(a,a.return);default:nn(a,n)}e=e.sibling}}function ga(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var n=t.alternate,l=e,i=t,u=i.flags,c=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:ga(l,i,a),ru(4,i);break;case 1:if(ga(l,i,a),n=i,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(g){ve(n,n.return,g)}if(n=i,l=n.updateQueue,l!==null){var o=n.stateNode;try{var s=l.shared.hiddenCallbacks;if(s!==null)for(l.shared.hiddenCallbacks=null,l=0;l<s.length;l++)Xg(s[l],o)}catch(g){ve(n,n.return,g)}}c&&u&64&&km(i),Ea(i,i.return);break;case 27:(a&2)!==0&&Bm(i);case 5:i.tag!==5&&i.tag!==27||o0(i),ga(l,i,a),c&&n===null&&u&4&&Yr(i),Ea(i,i.return);break;case 6:o0(i);break;case 26:o=i.stateNode,i.memoizedState!==null||o===null||et||ds($i(o.ownerDocument),i.type,o),ga(l,i,a),c&&n===null&&u&4&&Yr(i),Ea(i,i.return);break;case 12:ga(l,i,a);break;case 31:ga(l,i,a),c&&u&4&&Zm(l,i);break;case 13:ga(l,i,a),c&&u&4&&Km(l,i);break;case 22:i.memoizedState===null&&ga(l,i,a),Ea(i,i.return);break;case 30:ga(l,i,a),Ea(i,i.return);break;case 7:Ea(i,i.return);default:ga(l,i,a)}t=t.sibling}}function Ps(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&cu(a))}function ed(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&cu(e))}function $t(e,t,a,n){var l=(a&335544064)===a;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)$m(e,t,a,n),t=t.sibling;else l&&Ym(t)}function $m(e,t,a,n){var l=(a&335544064)===a;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Pu(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:$t(e,t,a,n),i&2048&&ru(9,t);break;case 1:$t(e,t,a,n);break;case 3:$t(e,t,a,n),l&&Zr&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&cu(i)));break;case 12:if(i&2048){$t(e,t,a,n),i=t.stateNode;try{var u=t.memoizedProps,c=u.id,o=u.onPostCommit;typeof o=="function"&&o(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(s){ve(t,t.return,s)}}else $t(e,t,a,n);break;case 31:$t(e,t,a,n);break;case 13:$t(e,t,a,n);break;case 23:break;case 22:u=t.stateNode,c=t.alternate,t.memoizedState!==null?(l&&c!==null&&c.memoizedState===null&&Pu(c),u._visibility&2?$t(e,t,a,n):Ui(e,t)):(l&&c!==null&&c.memoizedState!==null&&Pu(t),u._visibility&2?$t(e,t,a,n):(u._visibility|=2,bl(e,t,a,n,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Ps(c,t);break;case 24:$t(e,t,a,n),i&2048&&ed(t.alternate,t);break;case 30:l&&(i=t.alternate,i!==null&&(Da(i.child,!0),Da(t.child,!0))),$t(e,t,a,n);break;default:$t(e,t,a,n)}}function bl(e,t,a,n,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,c=a,o=n,s=u.flags;switch(u.tag){case 0:case 11:case 15:bl(i,u,c,o,l),ru(8,u);break;case 23:break;case 22:var g=u.stateNode;u.memoizedState!==null?g._visibility&2?bl(i,u,c,o,l):Ui(i,u):(g._visibility|=2,bl(i,u,c,o,l)),l&&s&2048&&Ps(u.alternate,u);break;case 24:bl(i,u,c,o,l),l&&s&2048&&ed(u.alternate,u);break;default:bl(i,u,c,o,l)}t=t.sibling}}function Ui(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,l=n.flags;switch(n.tag){case 22:Ui(a,n),l&2048&&Ps(n.alternate,n);break;case 24:Ui(a,n),l&2048&&ed(n.alternate,n);break;default:Ui(a,n)}t=t.sibling}}var qn=8192;function Un(e,t,a){if(e.subtreeFlags&qn)for(e=e.child;e!==null;)Fm(e,t,a),e=e.sibling}function Fm(e,t,a){switch(e.tag){case 26:Un(e,t,a),e.flags&qn&&(e.memoizedState!==null?G1(a,ma,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&B0(a,e)));break;case 5:Un(e,t,a),e.flags&qn&&(e=e.stateNode,(t&335544128)===t&&B0(a,e));break;case 3:case 4:var n=ma;ma=$i(e.stateNode.containerInfo),Un(e,t,a),ma=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=qn,qn=16777216,Un(e,t,a),qn=n):Un(e,t,a));break;case 30:if((e.flags&qn)!==0&&(n=e.memoizedProps.name,n!=null&&n!=="auto")){var l=e.stateNode;l.paired=null,jt===null&&(jt=new Map),jt.set(n,l)}Un(e,t,a);break;default:Un(e,t,a)}}function Pm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function bi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];tt=n,tp(n,e)}Pm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ep(e),e=e.sibling}function ep(e){switch(e.tag){case 0:case 11:case 15:bi(e),e.flags&2048&&zn(9,e,e.return);break;case 3:bi(e);break;case 12:bi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ec(e)):bi(e);break;default:bi(e)}}function ec(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];tt=n,tp(n,e)}Pm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:zn(8,t,t.return),ec(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,ec(t));break;default:ec(t)}e=e.sibling}}function tp(e,t){for(;tt!==null;){var a=tt;switch(a.tag){case 0:case 11:case 15:zn(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:cu(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,tt=n;else e:for(a=e;tt!==null;){n=tt;var l=n.sibling,i=n.return;if(Vm(n),n===a){tt=null;break e}if(l!==null){l.return=i,tt=l;break e}tt=i}}}var qb={getCacheForType:function(e){var t=rt(Ze),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return rt(Ze).controller.signal}},Yb=typeof WeakMap=="function"?WeakMap:Map,se=0,xe=null,ee=null,ae=0,pe=0,Lt=null,dn=!1,ii=!1,td=!1,Ja=0,qe=0,Cn=0,Zn=0,Cc=0,Gt=0,Zl=0,Bi=null,Ct=null,Wr=!1,Ic=0,ap=0,Oc=1/0,Ac=null,_n=null,He=0,ha=null,el=null,Ra=0,Ir=0,$r=null,np=null,ql=null,Yl=null,jl=null,Li=0,tc=null;function Zt(){return(se&2)!==0&&ae!==0?ae&-ae:Y.T!==null?nd():cg()}function lp(){if(Gt===0)if((ae&536870912)===0||W){var e=wu;wu<<=1,(wu&3932160)===0&&(wu=262144),Gt=e}else Gt=536870912;return e=gt.current,e!==null&&(e.flags|=32),Gt}function Kl(e,t){if(t!=null){var a=e.stateNode,n=a.ref;n===null&&(n=a.ref=Ep(Va(e.memoizedProps,a))),Yl===null&&(Yl=[]),Yl.push(t.bind(null,n))}}function Mt(e,t,a){(e===xe&&(pe===2||pe===9)||e.cancelPendingCommit!==null)&&(Jl(e,0),fn(e,ae,Gt,!1)),lu(e,a),((se&2)===0||e!==xe)&&(e===xe&&((se&2)===0&&(Zn|=a),qe===4&&fn(e,ae,Gt,!1)),Ha(e))}function ip(e,t,a){if((se&6)!==0)throw Error(_(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||nu(e,t),l=n?Xb(e,t):Wo(e,t,!0),i=n;do{if(l===0){ii&&!n&&fn(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!jb(a)){l=Wo(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;l=Bi;var o=c.current.memoizedState.isDehydrated;if(o&&(Jl(c,u).flags|=256),u=Wo(c,u,!1),u!==2&&u!==6){if(td&&!o){c.errorRecoveryDisabledLanes|=i,Zn|=i,l=4;break e}i=Ct,Ct=l,i!==null&&(Ct===null?Ct=i:Ct.push.apply(Ct,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){Jl(e,0),fn(e,t,0,!0);break}e:{switch(n=e,i=l,i){case 0:case 1:throw Error(_(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:fn(n,t,Gt,!dn);break e;case 2:Ct=null;break;case 3:case 5:break;default:throw Error(_(329))}if((t&62914560)===t&&(l=Ic+300-Xt(),10<l)){if(fn(n,t,Gt,!dn),Uc(n,0,!0)!==0)break e;Ra=t,n.timeoutHandle=id(f0.bind(null,n,a,Ct,Ac,Wr,t,Gt,Zn,Zl,dn,i,"Throttled",-0,0),l);break e}f0(n,a,Ct,Ac,Wr,t,Gt,Zn,Zl,dn,i,null,-0,0)}}break}while(!0);Ha(e)}function f0(e,t,a,n,l,i,u,c,o,s,g,h,d,m){e.timeoutHandle=-1;var y=t.subtreeFlags,x=(i&335544064)===i;if(h=null,(x||y&8192||(y&16785408)===16785408)&&(h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ca},jt=null,Fm(t,i,h),x&&(y=h,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(y.count++,y.waitingForViewTransition=!0,y=Fi.bind(y),x.finished.then(y,y))),y=(i&62914560)===i?Ic-Xt():(i&4194048)===i?ap-Xt():0,y=X1(h,y),y!==null)){Ra=i,e.cancelPendingCommit=y(m0.bind(null,e,t,i,a,n,l,u,c,o,s,g,h,null,d,m)),fn(e,i,u,!s);return}m0(e,t,i,a,n,l,u,c,o,s,g,h)}function jb(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],i=l.getSnapshot;l=l.value;try{if(!Kt(i(),l))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function fn(e,t,a,n){t=ag(e,t),t&=~Cc,t&=~Zn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var l=t;0<l;){var i=31-Qt(l),u=1<<i;n[i]=-1,l&=~u}a!==0&&lg(e,a,t)}function $c(){return(se&6)===0?(su(0,!1),!1):!0}function ad(){if(ee!==null){if(pe===0)var e=ee.return;else e=ee,Ya=il=null,qs(e),Ul=null,Qi=0,e=ee;for(;e!==null;)Dm(e.alternate,e),e=e.return;ee=null}}function Jl(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,r1(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ra=0,ad(),xe=e,ee=a=ja(e.current,null),ae=t,pe=0,Lt=null,dn=!1,ii=nu(e,t),td=!1,Zl=Gt=Cc=Zn=Cn=qe=0,Ct=Bi=null,Wr=!1,Ja=ag(e,t),jc(),a}function up(e,t){Q=null,Y.H=Sc,t===ni||t===Vc?(t=qf(),pe=3):t===Ms?(t=qf(),pe=4):pe=t===Ks?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Lt=t,ee===null&&(qe=1,wc(e,aa(t,e.current)))}function cp(){var e=gt.current;return e===null?!0:(ae&4194048)===ae?bt===null:(ae&62914560)===ae||(ae&536870912)!==0?e===bt:!1}function op(){var e=Y.H;return Y.H=Sc,e===null?Sc:e}function rp(){var e=Y.A;return Y.A=qb,e}function Mc(){qe=4,dn||(ae&4194048)!==ae&&gt.current!==null||(ii=!0),(Cn&134217727)===0&&(Zn&134217727)===0||xe===null||fn(xe,ae,Gt,!1)}function Wo(e,t,a){var n=se;se|=2;var l=op(),i=rp();(xe!==e||ae!==t)&&(Ac=null,Jl(e,t)),t=!1;var u=qe;e:do try{if(pe!==0&&ee!==null){var c=ee,o=Lt;switch(pe){case 8:ad(),u=6;break e;case 3:case 2:case 9:case 6:gt.current===null&&(t=!0);var s=pe;if(pe=0,Lt=null,Ml(e,c,o,s),a&&ii){u=0;break e}break;default:s=pe,pe=0,Lt=null,Ml(e,c,o,s)}}Gb(),u=qe;break}catch(g){up(e,g)}while(!0);return t&&e.shellSuspendCounter++,Ya=il=null,se=n,Y.H=l,Y.A=i,ee===null&&(xe=null,ae=0,jc()),u}function Gb(){for(;ee!==null;)sp(ee)}function Xb(e,t){var a=se;se|=2;var n=op(),l=rp();xe!==e||ae!==t?(Ac=null,Oc=Xt()+500,Jl(e,t)):ii=nu(e,t);e:do try{if(pe!==0&&ee!==null){t=ee;var i=Lt;t:switch(pe){case 1:pe=0,Lt=null,Ml(e,t,i,1);break;case 2:case 9:if(Lf(i)){pe=0,Lt=null,g0(t);break}t=function(){pe!==2&&pe!==9||xe!==e||(pe=7),Ha(e)},i.then(t,t);break e;case 3:pe=7;break e;case 4:pe=5;break e;case 7:Lf(i)?(pe=0,Lt=null,g0(t)):(pe=0,Lt=null,Ml(e,t,i,7));break;case 5:var u=null;switch(ee.tag){case 26:u=ee.memoizedState;case 5:case 27:var c=ee;if(u?Hp(u):c.stateNode.complete){pe=0,Lt=null;var o=c.sibling;if(o!==null)ee=o;else{var s=c.return;s!==null?(ee=s,Fc(s)):ee=null}break t}}pe=0,Lt=null,Ml(e,t,i,5);break;case 6:pe=0,Lt=null,Ml(e,t,i,6);break;case 8:ad(),qe=6;break e;default:throw Error(_(462))}}Vb();break}catch(g){up(e,g)}while(!0);return Ya=il=null,Y.H=n,Y.A=l,se=a,ee!==null?0:(xe=null,ae=0,jc(),qe)}function Vb(){for(;ee!==null&&!cv();)sp(ee)}function sp(e){var t=Rm(e.alternate,e,Ja);e.memoizedProps=e.pendingProps,t===null?Fc(e):ee=t}function g0(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=t0(a,t,t.pendingProps,t.type,void 0,ae);break;case 11:t=t0(a,t,t.pendingProps,t.type.render,t.ref,ae);break;case 5:qs(t);var n=t;n===nt&&(W?(pc(n),n.tag===5&&n.stateNode!=null&&(ze=n.stateNode)):(pc(n),W=!0));default:Dm(a,t),t=ee=kg(t,Ja),t=Rm(a,t,Ja)}e.memoizedProps=e.pendingProps,t===null?Fc(e):ee=t}function Ml(e,t,a,n){Ya=il=null,qs(t),Ul=null,Qi=0;var l=t.return;try{if(Mb(e,l,t,a,ae)){qe=1,wc(e,aa(a,e.current)),ee=null;return}}catch(i){if(l!==null)throw ee=l,i;qe=1,wc(e,aa(a,e.current)),ee=null;return}t.flags&32768?(W||n===1?e=!0:ii||(ae&536870912)!==0?e=!1:(dn=e=!0,(n===2||n===9||n===3||n===6)&&(n=gt.current,n!==null&&n.tag===13&&(n.flags|=16384))),dp(t,e)):Fc(t)}function Fc(e){var t=e;do{if((t.flags&32768)!==0){dp(t,dn);return}e=t.return;var a=Hb(t.alternate,t,Ja);if(a!==null){ee=a;return}if(t=t.sibling,t!==null){ee=t;return}ee=t=e}while(t!==null);qe===0&&(qe=5)}function dp(e,t){do{var a=Ub(e.alternate,e);if(a!==null){a.flags&=32767,ee=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){ee=e;return}ee=e=a}while(e!==null);qe=6,ee=null}function m0(e,t,a,n,l,i,u,c,o,s,g,h){e.cancelPendingCommit=null;do Pc();while(He!==0);if((se&6)!==0)throw Error(_(327));if(t!==null){if(t===e.current)throw Error(_(177));e===xe&&(ee=xe=null,ae=0),el=t,ha=e,Ra=a,$r=l,np=n,Qb(e,t,a,u,c,o,h)}}function Qb(e,t,a,n,l,i,u){var c=t.lanes|t.childLanes;if(Ir=c,c|=Es,vv(e,a,c,n,l,i),Yl=null,(a&335544064)===a?(jl=yb(e),n=10262):(jl=null,n=10256),(t.subtreeFlags&n)!==0||(t.flags&n)!==0?(e.callbackNode=null,e.callbackPriority=0,$b(sc,function(){return ts(),null})):(e.callbackNode=null,e.callbackPriority=0),Nc=!1,n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=Y.T,Y.T=null,l=de.p,de.p=2,i=se,se|=4;try{Bb(e,t,a)}finally{se=i,de.p=l,Y.T=n}}He=1,Nc?ql=p1(u,e.containerInfo,jl,Fr,Pr,Kb,es,ts,Zb,null,null):(Fr(),Pr(),es())}function Zb(e){if(He!==0){var t=ha.onRecoverableError;t(e,{componentStack:null})}}function Kb(){He===3&&(He=0,Im(el,ha),He=4)}function Fr(){if(He===1){He=0;var e=ha,t=el,a=Ra,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=Y.T,Y.T=null;var l=de.p;de.p=2;var i=se;se|=4;try{Ei=zc=!1,Jm(t,e,a),a=is;var u=Ng(e.containerInfo),c=a.focusedElem,o=a.selectionRange;if(u!==c&&c&&c.ownerDocument&&Eg(c.ownerDocument.documentElement,c)){if(o!==null&&Ts(c)){var s=o.start,g=o.end;if(g===void 0&&(g=s),"selectionStart"in c)c.selectionStart=s,c.selectionEnd=Math.min(g,c.value.length);else{var h=c.ownerDocument||document,d=h&&h.defaultView||window;if(d.getSelection){var m=d.getSelection(),y=c.textContent.length,x=Math.min(o.start,y),T=o.end===void 0?x:Math.min(o.end,y);!m.extend&&x>T&&(u=T,T=x,x=u);var f=Af(c,x),r=Af(c,T);if(f&&r&&(m.rangeCount!==1||m.anchorNode!==f.node||m.anchorOffset!==f.offset||m.focusNode!==r.node||m.focusOffset!==r.offset)){var p=h.createRange();p.setStart(f.node,f.offset),m.removeAllRanges(),x>T?(m.addRange(p),m.extend(r.node,r.offset)):(p.setEnd(r.node,r.offset),m.addRange(p))}}}}for(h=[],m=c;m=m.parentNode;)m.nodeType===1&&h.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<h.length;c++){var v=h[c];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}Pl=!!ls,is=ls=null}finally{se=i,de.p=l,Y.T=n}}e.current=t,He=2}}function Pr(){if(He===2){He=0;var e=ha,t=el,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=Y.T,Y.T=null;var n=de.p;de.p=2;var l=se;se|=4;try{Gm(e,t.alternate,t)}finally{se=l,de.p=n,Y.T=a}}He=3}}function es(){if(He===4||He===3){He=0;var e=ql;ql=null,ov();var t=ha,a=el,n=Ra,l=np,i=(n&335544064)===n?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?He=5:(He=0,el=ha=null,fp(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(_n=null),bs(n),a=a.stateNode,Vt&&typeof Vt.onCommitFiberRoot=="function")try{Vt.onCommitFiberRoot(au,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Y.T,i=de.p,de.p=2,Y.T=null;try{for(var u=t.onRecoverableError,c=0;c<l.length;c++){var o=l[c];u(o.value,{componentStack:o.stack})}}finally{Y.T=a,de.p=i}}if(l=Yl,u=jl,jl=null,l!==null&&(Yl=null,u===null&&(u=[]),e!==null))for(o=0;o<l.length;o++)a=(0,l[o])(u),a!==void 0&&e.finished.finally(a);(Ra&3)!==0&&Pc(),Ha(t),i=t.pendingLanes,(n&261930)!==0&&(i&42)!==0?t===tc?Li++:(Li=0,tc=t):(Li=0,tc=null),su(0,!1)}}function fp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,cu(t)))}function Pc(){return ql!==null&&(ql.skipTransition(),ql=null),Fr(),Pr(),es(),ts()}function ts(){if(He!==5)return!1;var e=ha,t=Ir;Ir=0;var a=bs(Ra),n=Y.T,l=de.p;try{de.p=32>a?32:a,Y.T=null,a=$r,$r=null;var i=ha,u=Ra;if(He=0,el=ha=null,Ra=0,(se&6)!==0)throw Error(_(331));var c=se;if(se|=4,ep(i.current),$m(i,i.current,u,a),se=c,su(0,!1),Vt&&typeof Vt.onPostCommitFiberRoot=="function")try{Vt.onPostCommitFiberRoot(au,i)}catch{}return!0}finally{de.p=l,Y.T=n,fp(e,t)}}function p0(e,t,a){t=aa(a,t),t=kr(e.stateNode,t,2),e=vn(e,t,2),e!==null&&(lu(e,2),Ha(e))}function ve(e,t,a){if(e.tag===3)p0(e,e,a);else for(;t!==null;){if(t.tag===3){p0(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(_n===null||!_n.has(n))){e=aa(a,e),a=zm(2),n=vn(t,a,2),n!==null&&(Cm(a,n,t,e),lu(n,2),Ha(n));break}}t=t.return}}function Io(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Yb;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(a)||(td=!0,l.add(a),e=Jb.bind(null,e,t,a),t.then(e,e))}function Jb(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,xe===e&&(ae&a)===a&&((qe===4||qe===3&&(ae&62914560)===ae&&300>Xt()-Ic)&&(se&2)===0?Jl(e,0):Cc|=a,Zl===ae&&(Zl=0)),Ha(e)}function gp(e,t){t===0&&(t=ng()),e=ll(e,t),e!==null&&(lu(e,t),Ha(e))}function Wb(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),gp(e,a)}function Ib(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(_(314))}n!==null&&n.delete(t),gp(e,a)}function $b(e,t){return hs(e,t)}var Wl=null,yl=null,as=!1,Rc=!1,$o=!1,gn=0;function Ha(e){e!==yl&&e.next===null&&(yl===null?Wl=yl=e:yl=yl.next=e),Rc=!0,as||(as=!0,Pb())}function su(e,t){if(!$o&&Rc){$o=!0;do for(var a=!1,n=Wl;n!==null;){if(!t)if(e!==0){var l=n.pendingLanes;if(l===0)var i=0;else{var u=n.suspendedLanes,c=n.pingedLanes;i=(1<<31-Qt(42|e)+1)-1,i&=l&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,h0(n,i))}else i=ae,i=Uc(n,n===xe?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||nu(n,i)||(a=!0,h0(n,i));n=n.next}while(a);$o=!1}}function Fb(){mp()}function mp(){Rc=as=!1;var e=0;gn!==0&&o1()&&(e=gn);for(var t=Xt(),a=null,n=Wl;n!==null;){var l=n.next,i=pp(n,t);i===0?(n.next=null,a===null?Wl=l:a.next=l,l===null&&(yl=a)):(a=n,(e!==0||(i&3)!==0)&&(Rc=!0)),n=l}He!==0&&He!==5||su(e,!1),gn!==0&&(gn=0)}function pp(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-Qt(i),c=1<<u,o=l[u];o===-1?((c&a)===0||(c&n)!==0)&&(l[u]=hv(c,t)):o<=t&&(e.expiredLanes|=c),i&=~c}if(t=xe,a=ae,a=Uc(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(pe===2||pe===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Oo(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||nu(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Oo(n),bs(a)){case 2:case 8:a=eg;break;case 32:a=sc;break;case 268435456:a=tg;break;default:a=sc}return n=hp.bind(null,e),a=hs(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Oo(n),e.callbackPriority=2,e.callbackNode=null,2}function hp(e,t){if(He!==0&&He!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Pc()&&e.callbackNode!==a)return null;var n=ae;return n=Uc(e,e===xe?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(ip(e,n,t),pp(e,Xt()),e.callbackNode!=null&&e.callbackNode===a?hp.bind(null,e):null)}function h0(e,t){if(Pc())return null;ip(e,t,!0)}function Pb(){s1(function(){(se&6)!==0?hs(P0,Fb):mp()})}function nd(){if(gn===0){var e=In;e===0&&(e=Su,Su<<=1,(Su&261888)===0&&(Su=256)),gn=e}return gn}function v0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Xu(e)}function e1(e,t,a,n,l){if(t==="submit"&&a&&a.stateNode===l){var i=v0((l[Dt]||null).action),u=n.submitter;u&&(t=(t=u[Dt]||null)?v0(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var c=new Lc("action","action",null,n,l);e.push({event:c,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(gn!==0){var o=new FormData(l,u);Rr(a,{pending:!0,data:o,method:l.method,action:i},null,o)}}else typeof i=="function"&&(c.preventDefault(),o=new FormData(l,u),Rr(a,{pending:!0,data:o,method:l.method,action:i},i,o))},currentTarget:l}]})}}for(Bu=0;Bu<xr.length;Bu++)Lu=xr[Bu],b0=Lu.toLowerCase(),y0=Lu[0].toUpperCase()+Lu.slice(1),va(b0,"on"+y0);var Lu,b0,y0,Bu;va(Cg,"onAnimationEnd");va(Og,"onAnimationIteration");va(Ag,"onAnimationStart");va("dblclick","onDoubleClick");va("focusin","onFocus");va("focusout","onBlur");va(db,"onTransitionRun");va(fb,"onTransitionStart");va(gb,"onTransitionCancel");va(Mg,"onTransitionEnd");Xl("onMouseEnter",["mouseout","mouseover"]);Xl("onMouseLeave",["mouseout","mouseover"]);Xl("onPointerEnter",["pointerout","pointerover"]);Xl("onPointerLeave",["pointerout","pointerover"]);al("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));al("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));al("onBeforeInput",["compositionend","keypress","textInput","paste"]);al("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));al("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));al("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ji="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),t1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ji));function vp(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],l=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var u=n.length-1;0<=u;u--){var c=n[u],o=c.instance,s=c.currentTarget;if(c=c.listener,o!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=s;try{i(l)}catch(g){fc(g)}l.currentTarget=null,i=o}else for(u=0;u<n.length;u++){if(c=n[u],o=c.instance,s=c.currentTarget,c=c.listener,o!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=s;try{i(l)}catch(g){fc(g)}l.currentTarget=null,i=o}}}}function P(e,t){var a=t[gf];a===void 0&&(a=t[gf]=new Set);var n=e+"__bubble";a.has(n)||(bp(t,e,2,!1),a.add(n))}function Fo(e,t,a){var n=0;t&&(n|=4),bp(a,e,n,t)}var qu="_reactListening"+Math.random().toString(36).slice(2);function ld(e){if(!e[qu]){e[qu]=!0,rg.forEach(function(a){a!=="selectionchange"&&(t1.has(a)||Fo(a,!1,e),Fo(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[qu]||(t[qu]=!0,Fo("selectionchange",!1,t))}}function bp(e,t,a,n){switch(Gp(t)){case 2:var l=K1;break;case 8:l=J1;break;default:l=dd}a=l.bind(null,t,a,e),l=void 0,!vr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,a,{capture:!0,passive:l}):e.addEventListener(t,a,!0):l!==void 0?e.addEventListener(t,a,{passive:l}):e.addEventListener(t,a,!1)}function Po(e,t,a,n,l){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var c=n.stateNode.containerInfo;if(c===l)break;if(u===4)for(u=n.return;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;c!==null;){if(u=Yn(c),u===null)return;if(o=u.tag,o===5||o===6||o===26||o===27){n=i=u;continue e}c=c.parentNode}}n=n.return}vg(function(){var s=i,g=_s(a),h=[];e:{var d=Rg.get(e);if(d!==void 0){var m=Lc,y=e;switch(e){case"keypress":if(Qu(a)===0)break e;case"keydown":case"keyup":m=jv;break;case"focusin":y="focus",m=Ho;break;case"focusout":y="blur",m=Ho;break;case"beforeblur":case"afterblur":m=Ho;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=xf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Ov;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Zv;break;case Cg:case Og:case Ag:m=Rv;break;case Mg:m=Jv;break;case"scroll":case"scrollend":m=zv;break;case"wheel":m=Iv;break;case"copy":case"cut":case"paste":m=kv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=wf;break;case"submit":m=Vv;break;case"toggle":case"beforetoggle":m=Fv}var x=(t&4)!==0,T=!x&&(e==="scroll"||e==="scrollend"),f=x?d!==null?d+"Capture":null:d;x=[];for(var r=s,p;r!==null;){var v=r;if(p=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||p===null||f===null||(v=Yi(r,f),v!=null&&x.push(Wi(r,v,p))),T)break;r=r.return}0<x.length&&(d=new m(d,y,null,a,g),h.push({event:d,listeners:x}))}}if((t&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",m&&a!==hr&&(y=a.relatedTarget||a.fromElement)&&(Yn(y)||y[ti]))break e;(d||m)&&(y=g.window===g?g:(m=g.ownerDocument)?m.defaultView||m.parentWindow:window,d?(m=a.relatedTarget||a.toElement,d=s,m=m?Yn(m):null,m!==null&&(T=tu(m),x=m.tag,m!==T||x!==5&&x!==27&&x!==6)&&(m=null)):(d=null,m=s),d!==m&&(x=xf,v="onMouseLeave",f="onMouseEnter",r="mouse",(e==="pointerout"||e==="pointerover")&&(x=wf,v="onPointerLeave",f="onPointerEnter",r="pointer"),T=d==null?y:wi(d),p=m==null?y:wi(m),y=new x(v,r+"leave",d,a,g),y.target=T,y.relatedTarget=p,v=null,Yn(g)===s&&(x=new x(f,r+"enter",m,a,g),x.target=p,x.relatedTarget=T,v=x),T=v,x=d&&m?lr(d,m,a1):null,d!==null&&_0(h,y,d,x,!1),m!==null&&T!==null&&_0(h,T,m,x,!0)))}e:{if(d=s?wi(s):window,m=d.nodeName&&d.nodeName.toLowerCase(),m==="select"||m==="input"&&d.type==="file")var S=zf;else if(Nf(d))if(wg)S=ob;else{S=ub;var C=ib}else m=d.nodeName,!m||m.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?s&&ys(s.elementType)&&(S=zf):S=cb;if(S&&(S=S(e,s))){Sg(h,S,a,g);break e}C&&C(e,d,s)}switch(C=s?wi(s):window,e){case"focusin":(Nf(C)||C.contentEditable==="true")&&(El=C,yr=s,Ci=null);break;case"focusout":Ci=yr=El=null;break;case"mousedown":_r=!0;break;case"contextmenu":case"mouseup":case"dragend":_r=!1,Mf(h,a,g);break;case"selectionchange":if(sb)break;case"keydown":case"keyup":Mf(h,a,g)}var z;if(ws)e:{switch(e){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else Tl?_g(e,a)&&(N="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(N="onCompositionStart");N&&(yg&&a.locale!=="ko"&&(Tl||N!=="onCompositionStart"?N==="onCompositionEnd"&&Tl&&(z=bg()):(rn=g,xs="value"in rn?rn.value:rn.textContent,Tl=!0)),C=Dc(s,N),0<C.length&&(N=new Sf(N,e,null,a,g),h.push({event:N,listeners:C}),z?N.data=z:(z=xg(a),z!==null&&(N.data=z)))),(z=eb?tb(e,a):ab(e,a))&&(N=Dc(s,"onBeforeInput"),0<N.length&&(C=new Sf("onBeforeInput","beforeinput",null,a,g),h.push({event:C,listeners:N}),C.data=z)),e1(h,e,s,a,g)}vp(h,t)})}function Wi(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Dc(e,t){for(var a=t+"Capture",n=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Yi(e,a),l!=null&&n.unshift(Wi(e,l,i)),l=Yi(e,t),l!=null&&n.push(Wi(e,l,i))),e.tag===3)return n;e=e.return}return[]}function a1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _0(e,t,a,n,l){for(var i=t._reactName,u=[];a!==null&&a!==n;){var c=a,o=c.alternate,s=c.stateNode;if(c=c.tag,o!==null&&o===n)break;c!==5&&c!==26&&c!==27||s===null||(o=s,l?(s=Yi(a,i),s!=null&&u.unshift(Wi(a,s,o))):l||(s=Yi(a,i),s!=null&&u.push(Wi(a,s,o)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var n1=/\r\n?/g,l1=/\u0000|\uFFFD/g;function x0(e){return(typeof e=="string"?e:""+e).replace(n1,`
`).replace(l1,"")}function yp(e,t){return t=x0(t),x0(e)===t}function he(e,t,a,n,l,i){switch(a){case"children":if(typeof n=="string")t==="body"||t==="textarea"&&n===""||Vl(e,n);else if(typeof n=="number"||typeof n=="bigint")t!=="body"&&Vl(e,""+n);else return;break;case"className":Eu(e,"class",n);break;case"tabIndex":Eu(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Eu(e,a,n);break;case"style":hg(e,n,i);return;case"data":if(t!=="object"){Eu(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Xu(n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&he(e,t,"name",l.name,l,null),he(e,t,"formEncType",l.formEncType,l,null),he(e,t,"formMethod",l.formMethod,l,null),he(e,t,"formTarget",l.formTarget,l,null)):(he(e,t,"encType",l.encType,l,null),he(e,t,"method",l.method,l,null),he(e,t,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Xu(n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Ca);return;case"onScroll":n!=null&&P("scroll",e);return;case"onScrollEnd":n!=null&&P("scrollend",e);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(_(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(_(60));i?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Xu(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":P("beforetoggle",e),P("toggle",e),Gu(e,"popover",n);break;case"xlinkActuate":Ba(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ba(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ba(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ba(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ba(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ba(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ba(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ba(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ba(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Gu(e,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ev.get(a)||a,Gu(e,a,n);else return}oe=!0}function ns(e,t,a,n,l,i){switch(a){case"style":hg(e,n,i);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(_(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(_(60));i?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof n=="string")Vl(e,n);else if(typeof n=="number"||typeof n=="bigint")Vl(e,""+n);else return;break;case"onScroll":n!=null&&P("scroll",e);return;case"onScrollEnd":n!=null&&P("scrollend",e);return;case"onClick":n!=null&&(e.onclick=Ca);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!sg.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),i=a.slice(2,l?a.length-7:void 0),t=e[Dt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(i,t,l),typeof n=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(i,n,l);break e}oe=!0,a in e?e[a]=n:n===!0?e.setAttribute(a,""):Gu(e,a,n)}return}oe=!0}function ft(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":P("error",e),P("load",e);var n=!1,l=!1,i;for(i in a)if(a.hasOwnProperty(i)){var u=a[i];if(u!=null)switch(i){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(_(137,t));default:he(e,t,i,u,a,null)}}l&&he(e,t,"srcSet",a.srcSet,a,null),n&&he(e,t,"src",a.src,a,null);return;case"input":P("invalid",e);var c=i=u=l=null,o=null,s=null;for(n in a)if(a.hasOwnProperty(n)){var g=a[n];if(g!=null)switch(n){case"name":l=g;break;case"type":u=g;break;case"checked":o=g;break;case"defaultChecked":s=g;break;case"value":i=g;break;case"defaultValue":c=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(_(137,t));break;default:he(e,t,n,g,a,null)}}gg(e,i,c,o,s,u,l,!1);return;case"select":P("invalid",e),n=u=i=null;for(l in a)if(a.hasOwnProperty(l)&&(c=a[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":n=c;default:he(e,t,l,c,a,null)}t=i,a=u,e.multiple=!!n,t!=null?Dl(e,!!n,t,!1):a!=null&&Dl(e,!!n,a,!0);return;case"textarea":P("invalid",e),i=l=n=null;for(u in a)if(a.hasOwnProperty(u)&&(c=a[u],c!=null))switch(u){case"value":n=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(_(91));break;default:he(e,t,u,c,a,null)}pg(e,n,l,i);return;case"option":for(o in a)if(a.hasOwnProperty(o)&&(n=a[o],n!=null))switch(o){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:he(e,t,o,n,a,null)}return;case"dialog":P("beforetoggle",e),P("toggle",e),P("cancel",e),P("close",e);break;case"iframe":case"object":P("load",e);break;case"video":case"audio":for(n=0;n<Ji.length;n++)P(Ji[n],e);break;case"image":P("error",e),P("load",e);break;case"details":P("toggle",e);break;case"embed":case"source":case"link":P("error",e),P("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(s in a)if(a.hasOwnProperty(s)&&(n=a[s],n!=null))switch(s){case"children":case"dangerouslySetInnerHTML":throw Error(_(137,t));default:he(e,t,s,n,a,null)}return;default:if(ys(t)){for(g in a)a.hasOwnProperty(g)&&(n=a[g],n!==void 0&&ns(e,t,g,n,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(n=a[c],n!=null&&he(e,t,c,n,a,null))}var i1={};function u1(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,c=null,o=null,s=null,g=null;for(m in a){var h=a[m];if(a.hasOwnProperty(m)&&h!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":o=h;default:n.hasOwnProperty(m)||he(e,t,m,null,n,h)}}for(var d in n){var m=n[d];if(h=a[d],n.hasOwnProperty(d)&&(m!=null||h!=null))switch(d){case"type":m!==h&&(oe=!0),i=m;break;case"name":m!==h&&(oe=!0),l=m;break;case"checked":m!==h&&(oe=!0),s=m;break;case"defaultChecked":m!==h&&(oe=!0),g=m;break;case"value":m!==h&&(oe=!0),u=m;break;case"defaultValue":m!==h&&(oe=!0),c=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(_(137,t));break;default:m!==h&&he(e,t,d,m,n,h)}}pr(e,u,c,o,s,g,i,l);return;case"select":m=u=c=d=null;for(i in a)if(o=a[i],a.hasOwnProperty(i)&&o!=null)switch(i){case"value":break;case"multiple":m=o;default:n.hasOwnProperty(i)||he(e,t,i,null,n,o)}for(l in n)if(i=n[l],o=a[l],n.hasOwnProperty(l)&&(i!=null||o!=null))switch(l){case"value":i!==o&&(oe=!0),d=i;break;case"defaultValue":i!==o&&(oe=!0),c=i;break;case"multiple":i!==o&&(oe=!0),u=i;default:i!==o&&he(e,t,l,i,n,o)}t=c,a=u,n=m,d!=null?Dl(e,!!a,d,!1):!!n!=!!a&&(t!=null?Dl(e,!!a,t,!0):Dl(e,!!a,a?[]:"",!1));return;case"textarea":m=d=null;for(c in a)if(l=a[c],a.hasOwnProperty(c)&&l!=null&&!n.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:he(e,t,c,null,n,l)}for(u in n)if(l=n[u],i=a[u],n.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":l!==i&&(oe=!0),d=l;break;case"defaultValue":l!==i&&(oe=!0),m=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(_(91));break;default:l!==i&&he(e,t,u,l,n,i)}mg(e,d,m);return;case"option":for(var y in a)if(d=a[y],a.hasOwnProperty(y)&&d!=null&&!n.hasOwnProperty(y))switch(y){case"selected":e.selected=!1;break;default:he(e,t,y,null,n,d)}for(o in n)if(d=n[o],m=a[o],n.hasOwnProperty(o)&&d!==m&&(d!=null||m!=null))switch(o){case"selected":d!==m&&(oe=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:he(e,t,o,d,n,m)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in a)d=a[x],a.hasOwnProperty(x)&&d!=null&&!n.hasOwnProperty(x)&&he(e,t,x,null,n,d);for(s in n)if(d=n[s],m=a[s],n.hasOwnProperty(s)&&d!==m&&(d!=null||m!=null))switch(s){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(_(137,t));break;default:he(e,t,s,d,n,m)}return;default:if(ys(t)){for(var T in a)d=a[T],a.hasOwnProperty(T)&&d!==void 0&&!n.hasOwnProperty(T)&&ns(e,t,T,void 0,n,d);for(g in n)d=n[g],m=a[g],!n.hasOwnProperty(g)||d===m||d===void 0&&m===void 0||ns(e,t,g,d,n,m);return}}for(var f in a)d=a[f],a.hasOwnProperty(f)&&d!=null&&!n.hasOwnProperty(f)&&he(e,t,f,null,n,d);for(h in n)d=n[h],m=a[h],!n.hasOwnProperty(h)||d===m||d==null&&m==null||he(e,t,h,d,n,m)}function S0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function c1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var l=a[n],i=l.transferSize,u=l.initiatorType,c=l.duration;if(i&&c&&S0(u)){for(u=0,c=l.responseEnd,n+=1;n<a.length;n++){var o=a[n],s=o.startTime;if(s>c)break;var g=o.transferSize,h=o.initiatorType;g&&S0(h)&&(o=o.responseEnd,u+=g*(o<c?1:(c-s)/(o-s)))}if(--n,t+=8*(i+u)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ls=null,is=null;function Ii(e){return e.nodeType===9?e:e.ownerDocument}function w0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function _p(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function xp(e,t,a,n){return a=Ii(a).createElement(e),a[ot]=n,a[Dt]=t,ft(a,e,t),at(a),a}function us(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var er=null;function o1(){var e=window.event;return e&&e.type==="popstate"?e===er?!1:(er=e,!0):(er=null,!1)}var id=typeof setTimeout=="function"?setTimeout:void 0,r1=typeof clearTimeout=="function"?clearTimeout:void 0,T0=typeof Promise=="function"?Promise:void 0,E0=typeof requestAnimationFrame=="function"?requestAnimationFrame:id,s1=typeof queueMicrotask=="function"?queueMicrotask:typeof T0<"u"?function(e){return T0.resolve(null).then(e).catch(d1)}:id;function d1(e){setTimeout(function(){throw e})}function An(e){return e==="head"}function N0(e,t){var a=t,n=0;do{var l=a.nextSibling;if(e.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(l),ei(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")ar(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ar(a);for(var i=a.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[iu]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=u}}else a==="body"&&ar(e.ownerDocument.body);a=l}while(a);ei(t)}function z0(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function Sp(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var n=1;else for(var l=n=0;l<t.length;l++){var i=t[l];0<i.width&&0<i.height&&n++}n===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function wp(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Tp(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function cs(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Tp(t,a,e)}function f1(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var a=getComputedStyle(e);return Tp(t,a,e)}function g1(e){return e.documentElement.clientHeight}function m1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function p1(e,t,a,n,l,i,u,c,o){var s=t.nodeType===9?t:t.ownerDocument;try{var g=s.startViewTransition({update:function(){var d=s.defaultView,m=d.navigation&&d.navigation.transition,y=s.fonts.status;n();var x=[];if(y==="loaded"&&(g1(s),s.fonts.status==="loading"&&x.push(s.fonts.ready)),y=x.length,e!==null)for(var T=e.suspenseyImages,f=0,r=0;r<T.length;r++){var p=T[r];if(!p.complete){var v=p.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<d.innerHeight&&v.left<d.innerWidth){if(f+=Up(p),f>lc){x.length=y;break}p=new Promise(m1.bind(p)),x.push(p)}}}if(0<x.length)return d=Promise.race([Promise.all(x),new Promise(function(S){return setTimeout(S,500)})]).then(l,l),(m?Promise.allSettled([m.finished,d]):d).then(i,i);if(l(),m)return m.finished.then(i,i);i()},types:a});s.__reactViewTransition=g;var h=[];return g.ready.then(function(){for(var d=s.documentElement.getAnimations({subtree:!0}),m=0;m<d.length;m++){var y=d[m],x=y.effect,T=x.pseudoElement;if(T!=null&&T.startsWith("::view-transition")){h.push(y),y=x.getKeyframes();for(var f=T=void 0,r=!0,p=0;p<y.length;p++){var v=y[p],S=v.width;if(T===void 0)T=S;else if(T!==S){r=!1;break}if(S=v.height,f===void 0)f=S;else if(f!==S){r=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}r&&T!==void 0&&f!==void 0&&(x.setKeyframes(y),r=getComputedStyle(x.target,x.pseudoElement),r.width!==T||r.height!==f)&&(r=y[0],r.width=T,r.height=f,r=y[y.length-1],r.width=T,r.height=f,x.setKeyframes(y))}}u()},function(d){s.__reactViewTransition===g&&(s.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&o(d)}finally{n(),l(),u()}}),g.finished.finally(function(){for(var d=0;d<h.length;d++)h[d].cancel();s.__reactViewTransition===g&&(s.__reactViewTransition=null),c()}),g}catch{return n(),l(),u(),null}}function jn(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}jn.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Se({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};jn.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),n=[],l=0;l<a.length;l++){var i=a[l].effect;i!==null&&i.target===e&&i.pseudoElement===t&&n.push(a[l])}return n};jn.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ep(e){return{name:e,group:new jn("group",e),imagePair:new jn("image-pair",e),old:new jn("old",e),new:new jn("new",e)}}function Jt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Jt.prototype.addEventListener=function(e,t,a){var n=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Np(i,e,t,a)===-1){var u=this,c=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(c=function(o){u.removeEventListener(e,t,a),typeof t=="function"?t.call(this,o):t.handleEvent(o)}),n!==null&&(l=u.removeEventListener.bind(u,e,t,a),n.addEventListener("abort",l,{once:!0}),l=n.removeEventListener.bind(n,"abort",l)),n=Il(a),i.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:c,cleanup:l}),Rt(this._fragmentFiber.child,!1,h1,e,c,n)}this._eventListeners=i}};function h1(e,t,a,n){return $e(e).addEventListener(t,a,n),!1}Jt.prototype.removeEventListener=function(e,t,a){var n=this._eventListeners;if(n!==null&&(t=Np(n,e,t,a),t!==-1)){var l=n[t];a=l.attachedListener;var i=l.cleanup;l=Il(l.optionsOrUseCapture),Rt(this._fragmentFiber.child,!1,v1,e,a,l),n.splice(t,1),i!==null&&i()}};function v1(e,t,a,n){return $e(e).removeEventListener(t,a,n),!1}function Il(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function C0(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Np(e,t,a,n){if(e.length===0)return-1;n=C0(n);for(var l=0;l<e.length;l++){var i=e[l];if(i.type===t&&i.listener===a&&C0(i.optionsOrUseCapture)===n)return l}return-1}Jt.prototype.dispatchEvent=function(e){var t=tl(this._fragmentFiber);if(t===null)return!0;t=$e(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var n=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var i=a[l];n.addEventListener(i.type,i.attachedListener,Il(i.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),a)for(l=0;l<a.length;l++)i=a[l],n.removeEventListener(i.type,i.attachedListener,Il(i.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)};Jt.prototype.focus=function(e){Rt(this._fragmentFiber.child,!0,zp,e,void 0,void 0)};function zp(e,t){return e.tag===6?!1:(e=$e(e),O1(e,t))}Jt.prototype.focusLast=function(e){var t=[];Rt(this._fragmentFiber.child,!0,ud,t,void 0,void 0);for(var a=t.length-1;0<=a&&!zp(t[a],e);a--);};function ud(e,t){return t.push(e),!1}Jt.prototype.blur=function(){var e=tl(this._fragmentFiber);e!==null&&(e=$e(e),e=Ii(e).activeElement,e!==null&&Rt(this._fragmentFiber.child,!1,b1,e,void 0,void 0))};function b1(e,t){return e.tag===6?!1:(e=$e(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Jt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Rt(this._fragmentFiber.child,!1,y1,e,void 0,void 0)};function y1(e,t){return e.tag===6||(e=$e(e),t.observe(e)),!1}Jt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Rt(this._fragmentFiber.child,!1,_1,e,void 0,void 0);for(var a=t=0;a<pa.length;a++){var n=pa[a];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):pa[t++]=n}pa.length=t}};function _1(e,t){return e.tag===6||(e=$e(e),t.unobserve(e)),!1}var pa=[],tr=!1;function x1(e,t,a){pa.push({fragmentInstance:e,observer:t,instance:a}),tr||(tr=!0,A1(function(){tr=!1;var n=pa;pa=[];for(var l=0;l<n.length;l++){var i=n[l];i.observer.unobserve(i.instance)}}))}Jt.prototype.getClientRects=function(){var e=[];return Rt(this._fragmentFiber.child,!1,S1,e,void 0,void 0),e};function S1(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=$e(e),t.push.apply(t,e.getClientRects());return!1}Jt.prototype.getRootNode=function(e){var t=tl(this._fragmentFiber);return t===null?this:$e(t).getRootNode(e)};Jt.prototype.compareDocumentPosition=function(e){var t=tl(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Rt(this._fragmentFiber.child,!1,ud,a,void 0,void 0);var n=$e(t);if(a.length===0){if(a=n,cf(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var l=n=a.compareDocumentPosition(e);return a===e?l=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=W0(t)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=$e(a).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=$e(a[0]),l=$e(a[a.length-1]);var i=cf(this._fragmentFiber)?t.parentElement:n;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),c=l.compareDocumentPosition(e),o=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=n&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=n&&t===e||i&&l===e||o||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&t===e||!i&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||w1(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function w1(e,t,a,n,l){var i=Yn(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){a=!0;break e}i=i.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;e:{for(i=t,t=tl(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===a)&&(t=lr(a,i,of),t===null?t=!1:(Rt(t,!0,Ph,i,a),i=_l,_l=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===n)&&(t=lr(n,i,of),t===null?t=!1:(Rt(t,!0,ev,i,n),i=_l,nr=_l=null,t=i!==null)),t):!1}function O0(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Jt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(_(566));var t=[];Rt(this._fragmentFiber.child,!1,ud,t,void 0,void 0);var a=e!==!1;if(t.length===0){var n=W0(this._fragmentFiber);if(n=a?n[1]||n[0]||tl(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){e=$e(n),O0(e,a);return}if(n=$e(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=a?t.length-1:0;n!==(a?-1:t.length);){var l=t[n];l.tag===6?(l=$e(l),O0(l,a)):$e(l).scrollIntoView(e),n+=a?-1:1}};function T1(e,t){return e=$e(e),Cp(e,t),!1}function Cp(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Op(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.addEventListener(l.type,l.attachedListener,Il(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){for(var u=0,c=0;c<pa.length;c++){var o=pa[c];(o.fragmentInstance!==t||o.observer!==i||o.instance!==e)&&(pa[u++]=o)}pa.length=u,i.observe(e)}),Cp(e,t))}function E1(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.removeEventListener(l.type,l.attachedListener,Il(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?x1(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function os(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":os(a),Bc(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function N1(e,t,a,n){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[iu])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=la(e.nextSibling),e===null)break}return null}function z1(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=la(e.nextSibling),e===null))return null;return e}function Ap(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=la(e.nextSibling),e===null))return null;return e}function rs(e){return e.data==="$?"||e.data==="$~"}function cd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function C1(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function la(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var ss=null;function A0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return la(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function M0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function O1(e,t){function a(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return n}function A1(e){E0(function(){E0(function(t){return e(t)})})}function Mp(e,t,a){switch(t=Ii(a),e){case"html":if(e=t.documentElement,!e)throw Error(_(452));return e;case"head":if(e=t.head,!e)throw Error(_(453));return e;case"body":if(e=t.body,!e)throw Error(_(454));return e;default:throw Error(_(451))}}function Rp(e,t,a){for(var n in a){var l=a[n];a.hasOwnProperty(n)&&l!=null&&he(e,t,n,null,i1,l)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ca&&(e.onclick=null),Bc(e)}function ar(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Bc(e)}var ia=new Map,R0=new Set;function $i(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var $a=de.d;de.d={f:M1,r:R1,D:D1,C:k1,L:H1,m:U1,X:L1,S:B1,M:q1};function M1(){var e=$a.f(),t=$c();return e||t}function R1(e){var t=ai(e);t!==null&&t.tag===5&&t.type==="form"?hm(t):$a.r(e)}var ui=typeof document>"u"?null:document;function Dp(e,t,a){var n=ui;if(n&&typeof t=="string"&&t){var l=ta(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),R0.has(l)||(R0.add(l),e={rel:e,crossOrigin:a,href:t},n.querySelector(l)===null&&(t=n.createElement("link"),ft(t,"link",e),at(t),n.head.appendChild(t)))}}function D1(e){$a.D(e),Dp("dns-prefetch",e,null)}function k1(e,t){$a.C(e,t),Dp("preconnect",e,t)}function H1(e,t,a){$a.L(e,t,a);var n=ui;if(n&&e&&t){var l='link[rel="preload"][as="'+ta(t)+'"]';t==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+ta(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+ta(a.imageSizes)+'"]')):l+='[href="'+ta(e)+'"]';var i=l;switch(t){case"style":i=$l(e);break;case"script":i=ci(e)}if(!(ia.has(i)||(e=Se({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),ia.set(i,e),n.querySelector(l)!==null||t==="style"&&n.querySelector(du(i))||t==="script"&&n.querySelector(fu(i))))){var u=n.createElement("link");ft(u,"link",e),t==="style"&&(u[dc]=!0,u.onload=u.onerror=function(){og(u)}),at(u),n.head.appendChild(u)}}}function U1(e,t){$a.m(e,t);var a=ui;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+ta(n)+'"][href="'+ta(e)+'"]',i=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ci(e)}if(!ia.has(i)&&(e=Se({rel:"modulepreload",href:e},t),ia.set(i,e),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fu(i)))return}n=a.createElement("link"),ft(n,"link",e),at(n),a.head.appendChild(n)}}}function B1(e,t,a){$a.S(e,t,a);var n=ui;if(n&&e){var l=Rl(n).hoistableStyles,i=$l(e);t=t||"default";var u=l.get(i);if(!u){var c={loading:0,preload:null};if(u=n.querySelector(du(i)))c.loading=5;else{e=Se({rel:"stylesheet",href:e,"data-precedence":t},a),(a=ia.get(i))&&od(e,a);var o=u=n.createElement("link");at(o),ft(o,"link",e),o._p=new Promise(function(s,g){o.onload=s,o.onerror=g}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ac(u,t,n)}u={type:"stylesheet",instance:u,count:1,state:c},l.set(i,u)}}}function L1(e,t){$a.X(e,t);var a=ui;if(a&&e){var n=Rl(a).hoistableScripts,l=ci(e),i=n.get(l);i||(i=a.querySelector(fu(l)),i||(e=Se({src:e,async:!0},t),(t=ia.get(l))&&rd(e,t),i=a.createElement("script"),at(i),ft(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function q1(e,t){$a.M(e,t);var a=ui;if(a&&e){var n=Rl(a).hoistableScripts,l=ci(e),i=n.get(l);i||(i=a.querySelector(fu(l)),i||(e=Se({src:e,async:!0,type:"module"},t),(t=ia.get(l))&&rd(e,t),i=a.createElement("script"),at(i),ft(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function D0(e,t,a,n){var l=(l=mn.current)?$i(l):null;if(!l)throw Error(_(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=$l(a.href),t=Rl(l).hoistableStyles,n=t.get(a),n||(n={type:"style",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=$l(a.href);var i=Rl(l).hoistableStyles,u=i.get(e);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=l.querySelector(du(e)))?i._p||(u.instance=i,u.state.loading=5):(i=ia.get(e),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ia.set(e,i)),Y1(l,e,i,u.state))),t&&n===null)throw Error(_(528,""));return u}if(t&&n!==null)throw Error(_(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=ci(a),t=Rl(l).hoistableScripts,n=t.get(a),n||(n={type:"script",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(_(444,e))}}function $l(e){return'href="'+ta(e)+'"'}function du(e){return'link[rel="stylesheet"]['+e+"]"}function kp(e){return Se({},e,{"data-precedence":e.precedence,precedence:null})}function Y1(e,t,a,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[dc]!==!0){n.loading=1;return}}else t=e.createElement("link"),t[dc]=!0,t.onload=t.onerror=og.bind(null,t),ft(t,"link",a),at(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}function ci(e){return'[src="'+ta(e)+'"]'}function fu(e){return"script[async]"+e}function k0(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+ta(a.href)+'"]');if(n)return t.instance=n,at(n),n;var l=Se({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),at(n),ft(n,"style",l),ac(n,a.precedence,e),t.instance=n;case"stylesheet":l=$l(a.href);var i=e.querySelector(du(l));if(i)return t.state.loading|=4,t.instance=i,at(i),i;n=kp(a),(l=ia.get(l))&&od(n,l),i=(e.ownerDocument||e).createElement("link"),at(i);var u=i;return u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),ft(i,"link",n),t.state.loading|=4,ac(i,a.precedence,e),t.instance=i;case"script":return i=ci(a.src),(l=e.querySelector(fu(i)))?(t.instance=l,at(l),l):(n=a,(l=ia.get(i))&&(n=Se({},a),rd(n,l)),e=e.ownerDocument||e,l=e.createElement("script"),at(l),ft(l,"link",n),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(_(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,ac(n,a.precedence,e));return t.instance}function ac(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,i=l,u=0;u<n.length;u++){var c=n[u];if(c.dataset.precedence===t)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function od(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function rd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var nc=null;function H0(e,t,a){if(nc===null){var n=new Map,l=nc=new Map;l.set(a,n)}else l=nc,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),l=0;l<a.length;l++){var i=a[l];if(!(i[iu]||i[ot]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var c=n.get(u);c?c.push(i):n.set(u,[i])}}return n}function ds(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function j1(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function U0(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Hp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Up(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function B0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Up(t),e.suspenseyImages.push(t)),e=V1.bind(e),t.decode().then(e,e))}function G1(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=$l(n.href),i=t.querySelector(du(l));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Fi.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,at(i);return}i=t.ownerDocument||t,n=kp(n),(l=ia.get(l))&&od(n,l),i=i.createElement("link"),at(i);var u=i;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),ft(i,"link",n),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Fi.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var lc=0;function X1(e,t){return e.stylesheets&&e.count===0&&ic(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&ic(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&lc===0&&(lc=62500*c1());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ic(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>lc?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function Bp(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ic(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Fi(){this.count--,Bp(this)}function V1(){this.imgCount--,Bp(this)}var kc=null;function ic(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,kc=new Map,t.forEach(Q1,e),kc=null,Fi.call(e))}function Q1(e,t){if(!(t.state.loading&4)){var a=kc.get(e);if(a)var n=a.get(null);else{a=new Map,kc.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),n=u)}n&&a.set(null,n)}l=t.instance,u=l.getAttribute("data-precedence"),i=a.get(u)||n,i===n&&a.set(null,l),a.set(u,l),this.count++,n=Fi.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Fl={$$typeof:za,Provider:null,Consumer:null,_currentValue:Gn,_currentValue2:Gn,_threadCount:0};function Z1(e,t,a,n,l,i,u,c,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ao(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ao(0),this.hiddenUpdates=Ao(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.transitionTypes=null,this.incompleteTransitions=new Map}function Lp(e,t,a,n,l,i,u,c,o,s,g,h){return e=new Z1(e,t,a,u,o,s,g,h,c),t=1,i===!0&&(t|=24),i=At(3,null,null,t),e.current=i,i.stateNode=e,t=Os(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:t},Rs(i),e}function qp(e){return e?(e=Cl,e):Cl}function Yp(e,t,a,n,l,i){l=qp(l),n.context===null?n.context=l:n.pendingContext=l,n=hn(t),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=vn(e,n,t),a!==null&&(Mt(a,e,t),Ai(a,e,t))}function L0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function sd(e,t){L0(e,t),(e=e.alternate)&&L0(e,t)}function jp(e){if(e.tag===13||e.tag===31){var t=ll(e,67108864);t!==null&&Mt(t,e,67108864),sd(e,67108864)}}function q0(e){if(e.tag===13||e.tag===31){var t=Zt();t=vs(t);var a=ll(e,t);a!==null&&Mt(a,e,t),sd(e,t)}}var Pl=!0;function K1(e,t,a,n){var l=Y.T;Y.T=null;var i=de.p;try{de.p=2,dd(e,t,a,n)}finally{de.p=i,Y.T=l}}function J1(e,t,a,n){var l=Y.T;Y.T=null;var i=de.p;try{de.p=8,dd(e,t,a,n)}finally{de.p=i,Y.T=l}}function dd(e,t,a,n){if(Pl){var l=fs(n);if(l===null)Po(e,t,n,Hc,a),Y0(e,n);else if(I1(l,e,t,a,n))n.stopPropagation();else if(Y0(e,n),t&4&&-1<W1.indexOf(e)){for(;l!==null;){var i=ai(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Bn(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var o=1<<31-Qt(u);c.entanglements[1]|=o,u&=~o}Ha(i),(se&6)===0&&(Oc=Xt()+500,su(0,!1))}}break;case 31:case 13:c=ll(i,2),c!==null&&Mt(c,i,2),$c(),sd(i,2)}if(i=fs(n),i===null&&Po(e,t,n,Hc,a),i===l)break;l=i}l!==null&&n.stopPropagation()}else Po(e,t,n,null,a)}}function fs(e){return e=_s(e),fd(e)}var Hc=null;function fd(e){if(Hc=null,e=Yn(e),e!==null){var t=tu(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=Z0(t),e!==null)return e;e=null}else if(a===31){if(e=K0(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Hc=e,null}function Gp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(rv()){case P0:return 2;case eg:return 8;case sc:case sv:return 32;case tg:return 268435456;default:return 32}default:return 32}}var gs=!1,xn=null,Sn=null,wn=null,Pi=new Map,eu=new Map,cn=[],W1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Y0(e,t){switch(e){case"focusin":case"focusout":xn=null;break;case"dragenter":case"dragleave":Sn=null;break;case"mouseover":case"mouseout":wn=null;break;case"pointerover":case"pointerout":Pi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":eu.delete(t.pointerId)}}function yi(e,t,a,n,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[l]},t!==null&&(t=ai(t),t!==null&&jp(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function I1(e,t,a,n,l){switch(t){case"focusin":return xn=yi(xn,e,t,a,n,l),!0;case"dragenter":return Sn=yi(Sn,e,t,a,n,l),!0;case"mouseover":return wn=yi(wn,e,t,a,n,l),!0;case"pointerover":var i=l.pointerId;return Pi.set(i,yi(Pi.get(i)||null,e,t,a,n,l)),!0;case"gotpointercapture":return i=l.pointerId,eu.set(i,yi(eu.get(i)||null,e,t,a,n,l)),!0}return!1}function Xp(e){var t=Yn(e.target);if(t!==null){var a=tu(t);if(a!==null){if(t=a.tag,t===13){if(t=Z0(a),t!==null){e.blockedOn=t,ff(e.priority,function(){q0(a)});return}}else if(t===31){if(t=K0(a),t!==null){e.blockedOn=t,ff(e.priority,function(){q0(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function uc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=fs(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);hr=n,a.target.dispatchEvent(n),hr=null}else return t=ai(a),t!==null&&jp(t),e.blockedOn=a,!1;t.shift()}return!0}function j0(e,t,a){uc(e)&&a.delete(t)}function $1(){gs=!1,xn!==null&&uc(xn)&&(xn=null),Sn!==null&&uc(Sn)&&(Sn=null),wn!==null&&uc(wn)&&(wn=null),Pi.forEach(j0),eu.forEach(j0)}function Yu(e,t){e.blockedOn===t&&(e.blockedOn=null,gs||(gs=!0,Fe.unstable_scheduleCallback(Fe.unstable_NormalPriority,$1)))}var ju=null;function G0(e){ju!==e&&(ju=e,Fe.unstable_scheduleCallback(Fe.unstable_NormalPriority,function(){ju===e&&(ju=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],l=e[t+2];if(typeof n!="function"){if(fd(n||a)===null)continue;break}var i=ai(a);i!==null&&(e.splice(t,3),t-=3,Rr(i,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function ei(e){function t(o){return Yu(o,e)}xn!==null&&Yu(xn,e),Sn!==null&&Yu(Sn,e),wn!==null&&Yu(wn,e),Pi.forEach(t),eu.forEach(t);for(var a=0;a<cn.length;a++){var n=cn[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<cn.length&&(a=cn[0],a.blockedOn===null);)Xp(a),a.blockedOn===null&&cn.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],i=a[n+1],u=l[Dt]||null;if(typeof i=="function")u||G0(a);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[Dt]||null)c=u.formAction;else if(fd(l)!==null)continue}else c=u.action;typeof c=="function"?a[n+1]=c:(a.splice(n,3),n-=3),G0(a)}}}function Vp(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return l=u})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function gd(e){this._internalRoot=e}eo.prototype.render=gd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(_(409));var a=t.current,n=Zt();Yp(a,n,e,t,null,null)};eo.prototype.unmount=gd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Yp(e.current,2,null,e,null,null),$c(),t[ti]=null}};function eo(e){this._internalRoot=e}eo.prototype.unstable_scheduleHydration=function(e){if(e){var t=cg();e={blockedOn:null,target:e,priority:t};for(var a=0;a<cn.length&&t!==0&&t<cn[a].priority;a++);cn.splice(a,0,e),a===0&&Xp(e)}};var X0=V0.version;if(X0!=="19.3.1")throw Error(_(527,X0,"19.3.1"));de.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(_(188)):(e=Object.keys(e).join(","),Error(_(268,e)));return e=Fh(t),e=e!==null?J0(e):null,e=e===null?null:e.stateNode,e};var F1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Y,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(_i=__REACT_DEVTOOLS_GLOBAL_HOOK__,!_i.isDisabled&&_i.supportsFiber))try{au=_i.inject(F1),Vt=_i}catch{}var _i;to.createRoot=function(e,t){if(!Q0(e))throw Error(_(299));var a=!1,n="",l=Tm,i=Em,u=Nm;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=Lp(e,1,!1,null,null,a,n,null,l,i,u,Vp),e[ti]=t.current,ld(e),new gd(t)};to.hydrateRoot=function(e,t,a){if(!Q0(e))throw Error(_(299));var n=!1,l="",i=Tm,u=Em,c=Nm,o=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(o=a.formState)),t=Lp(e,1,!0,t,a??null,n,l,o,i,u,c,Vp),t.context=qp(null),a=t.current,n=Zt(),n=vs(n),l=hn(n),l.callback=null,vn(a,l,n),a=n,t.current.lanes=a,lu(t,a),Ha(t),e[ti]=t.current,ld(e),new eo(t)};to.version="19.3.1"});var Jp=_a((s2,Kp)=>{"use strict";function Zp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zp)}catch(e){console.error(e)}}Zp(),Kp.exports=Qp()});var Ip=_a(ao=>{"use strict";var P1=Symbol.for("react.transitional.element"),ey=Symbol.for("react.fragment");function Wp(e,t,a){var n=null;if(a!==void 0&&(n=""+a),t.key!==void 0&&(n=""+t.key),"key"in t){a={};for(var l in t)l!=="key"&&(a[l]=t[l])}else a=t;return t=a.ref,{$$typeof:P1,type:e,key:n,ref:t!==void 0?t:null,props:a}}ao.Fragment=ey;ao.jsx=Wp;ao.jsxs=Wp});var I=_a((f2,$p)=>{"use strict";$p.exports=Ip()});var Bt=U(Ve(),1),xh=U(Jp(),1);var Fp=U(Ve(),1),kt=U(I(),1);function Oe({tone:e="neutral",size:t="sm",dot:a,live:n,icon:l,count:i,max:u=99,className:c,children:o,...s}){let g=ty.includes(e)?e:"neutral",h=t==="md"?"md":"sm",d=typeof i=="number"&&Number.isFinite(i),m=d?null:n||a?"dot":l!=null&&l!==!1?"icon":null;return!d&&!m&&(o==null||o===!1||o==="")?null:(0,kt.jsxs)(kt.Fragment,{children:[(0,kt.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:uy}),(0,kt.jsxs)("span",{className:["ui-bdgc",c].filter(Boolean).join(" "),"data-tone":g,"data-size":h,"data-count":d?"":void 0,"data-lead":m??void 0,...s,children:[m==="dot"&&(0,kt.jsx)("span",{className:"ui-bdgc__dot","data-live":n?"":void 0,"aria-hidden":"true"}),m==="icon"&&(0,kt.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,kt.jsx)(ly,{icon:l})}),d?ay(i,u):(0,kt.jsx)("span",{className:"ui-bdgc__label",children:o})]})]})}var ty=["neutral","info","success","warning","danger","purple"],ay=(e,t)=>{let a=Math.max(0,Math.floor(e)),n=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),l=i=>new Intl.NumberFormat().format(i);return a>n?`${l(n)}+`:l(a)},ny=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function ly({icon:e}){return ny(e)?(0,kt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],l)=>(0,Fp.createElement)(t,{...n,key:String(a??l),..."strokeWidth"in n?{strokeWidth:iy}:null}))}):(0,kt.jsx)(kt.Fragment,{children:e})}var iy=2,uy=`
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
`;var Et=U(I(),1);function lt({as:e="div",interactive:t,selected:a,className:n,children:l,...i}){let u=["div","section","article","li"].includes(e)?e:"div";return(0,Et.jsxs)(Et.Fragment,{children:[(0,Et.jsx)("style",{href:"ui-card-clean",precedence:"default",children:cy}),(0,Et.jsx)(u,{className:["ui-crdc",n].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...i,children:l})]})}function yt({title:e,description:t,icon:a,action:n,titleAs:l="h3",className:i,children:u,...c}){let o=["h2","h3","h4","p"].includes(l)?l:"h3",s=g=>g!=null&&g!==!1&&g!=="";return(0,Et.jsxs)("div",{className:["ui-crdc__head",i].filter(Boolean).join(" "),...c,children:[s(a)&&(0,Et.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,Et.jsxs)("div",{className:"ui-crdc__titles",children:[s(e)&&(0,Et.jsx)(o,{className:"ui-crdc__title",children:e}),s(t)&&(0,Et.jsx)("p",{className:"ui-crdc__desc",children:t}),u]}),s(n)&&(0,Et.jsx)("div",{className:"ui-crdc__action",children:n})]})}function it({className:e,...t}){return(0,Et.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function ba({className:e,...t}){return(0,Et.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var cy=`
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
`;var Pe=U(Ve(),1),Wt=U(I(),1);function ul({options:e,value:t,defaultValue:a,onChange:n,size:l="md",variant:i="buttons",fullWidth:u=!1,kind:c="radio",disabled:o=!1,"aria-label":s,"aria-labelledby":g,className:h}){let d=(0,Pe.useMemo)(()=>{let E=new Set;return(Array.isArray(e)?e:[]).filter(A=>!A||A.value==null||E.has(String(A.value))?!1:(E.add(String(A.value)),!0))},[e]),m=l==="sm"||l==="lg"?l:"md",y=i==="tray"||i==="underline"?i:"buttons",[x,T]=(0,Pe.useState)(()=>a??d.find(E=>!E.disabled)?.value),f=t!==void 0?t:x,r=(0,Pe.useRef)(null),p=(0,Pe.useRef)(null),v=(0,Pe.useRef)(null),S=(0,Pe.useRef)(null),C=(0,Pe.useRef)(f);C.current=f;let z=(0,Pe.useRef)(!1),N=(0,Pe.useRef)(0),M=(0,Pe.useRef)(void 0),O=(0,Pe.useRef)(null),D=()=>Array.from(v.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),Z=d.findIndex(E=>E.value===f),K=Z>=0?Z:d.findIndex(E=>!E.disabled),Ae=E=>{let A=d.find(B=>B.value===E);!A||A.disabled||o||E===C.current||(C.current=E,t===void 0&&T(E),n?.(E))},fe=()=>{let E=D();if(!E.length||!v.current)return;let A=getComputedStyle(E[0]),B=parseFloat(A.paddingLeft)+parseFloat(A.paddingRight),ie=E.map(J=>J.firstElementChild.offsetWidth+B);u?(v.current.style.setProperty("--ui-segc-min",`${Math.max(...ie)}px`),E.forEach(J=>J.style.width="")):E.forEach((J,H)=>J.style.width=`${ie[H]}px`)},Re=E=>{let A=v.current,B=S.current;if(!A||!B)return;let ie=A.querySelector(":scope > .ui-segc__opt[data-active]");if(!ie||!ie.offsetWidth){B.style.opacity="0";return}let J=ie.offsetLeft,H=ie.offsetWidth;if(y==="underline"){let ue=ie.firstElementChild;J+=ue.offsetLeft,H=ue.offsetWidth}let Be=!B.dataset.ready||!E&&!z.current,b=parseFloat(B.style.left)||0;!Be&&J!==b&&(B.dataset.dir=J>b?"right":"left"),Be&&(B.style.transition="none"),B.style.opacity="1",B.style.left=`${J}px`,B.style.right=`${A.clientWidth-J-H}px`,Be&&(B.dataset.ready="1",B.offsetWidth,B.style.transition="")},F=()=>{let E=p.current;if(!E)return;let A=E.scrollWidth-E.clientWidth;r.current?.toggleAttribute("data-overflow",A>1),E.style.setProperty("--ui-segc-fade-l",E.scrollLeft>1?"24px":"0px"),E.style.setProperty("--ui-segc-fade-r",E.scrollLeft<A-1?"24px":"0px")},te=E=>{let A=p.current,B=v.current,ie=B?.querySelector(":scope > .ui-segc__opt[data-active]");if(!A||!B||!ie||A.scrollWidth<=A.clientWidth+1)return;let J=B.offsetLeft+ie.offsetLeft-(A.clientWidth-ie.offsetWidth)/2;A.scrollTo({left:Math.max(0,J),behavior:E?"smooth":"auto"})};(0,Pe.useLayoutEffect)(()=>{let E=v.current,A=p.current;if(!E||!A)return;let B=()=>{fe(),Re(!1),F()};B();let ie=requestAnimationFrame(()=>r.current?.setAttribute("data-ready","")),J=0,H=new ResizeObserver(()=>{cancelAnimationFrame(J),J=requestAnimationFrame(B)});return H.observe(A),H.observe(E),E.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(Be=>H.observe(Be)),()=>{H.disconnect(),cancelAnimationFrame(J),cancelAnimationFrame(ie)}},[d.length,u,y,m]),(0,Pe.useLayoutEffect)(()=>{if(M.current===f)return;let E=M.current===void 0;M.current=f,E||(z.current=!0,clearTimeout(N.current),N.current=window.setTimeout(()=>z.current=!1,240)),Re(!E),te(!E);let A=v.current;!E&&A&&A.contains(document.activeElement)&&D()[Z]?.focus({preventScroll:!0})},[f]),(0,Pe.useEffect)(()=>()=>clearTimeout(N.current),[]);let j=E=>{let A=d.filter(Be=>!Be.disabled);if(!A.length||o)return;let B=c==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],ie=c==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],J=A.findIndex(Be=>Be.value===C.current),H;B.includes(E.key)?H=A[(J-1+A.length)%A.length]:ie.includes(E.key)?H=A[(J+1)%A.length]:E.key==="Home"?H=A[0]:E.key==="End"&&(H=A[A.length-1]),H&&(E.preventDefault(),Ae(H.value),D()[d.indexOf(H)]?.focus())},ne=E=>{let A=-1,B=1/0;return D().forEach((ie,J)=>{let H=ie.getBoundingClientRect(),Be=E<H.left?H.left-E:E>H.right?E-H.right:0;Be<B&&(B=Be,A=J)}),d[A]},ce=()=>{O.current=null,r.current?.removeAttribute("data-pressed")},_e=E=>{if(o||E.button!==0)return;let A=ne(E.clientX);if(!A||A.disabled)return;let B=E.pointerType==="touch",ie=!B||A.value===C.current;if(O.current={id:E.pointerId,touch:B,drag:ie,x:E.clientX,moved:!1},ie&&r.current?.setAttribute("data-pressed",""),!B){Ae(A.value);try{E.currentTarget.setPointerCapture(E.pointerId)}catch{}}},Ue=E=>{let A=O.current;if(!A||A.id!==E.pointerId||!A.moved&&Math.abs(E.clientX-A.x)<(A.touch?8:3)||(A.moved=!0,!A.drag))return;let B=ne(E.clientX);B&&!B.disabled&&Ae(B.value)},pt=E=>{let A=O.current;if(!(!A||A.id!==E.pointerId)){if(A.touch&&!A.moved){let B=ne(E.clientX);B&&Ae(B.value)}ce()}},le=c==="tabs";return(0,Wt.jsxs)("div",{ref:r,className:["ui-segc",h].filter(Boolean).join(" "),"data-size":m,"data-variant":y,"data-full":u||void 0,"data-disabled":o||void 0,children:[(0,Wt.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:ry}),(0,Wt.jsx)("div",{ref:p,className:"ui-segc__scroller",onScroll:F,children:(0,Wt.jsxs)("div",{ref:v,className:"ui-segc__track",role:le?"tablist":"radiogroup","aria-label":s,"aria-labelledby":g,"aria-disabled":o||void 0,"aria-orientation":le?"horizontal":void 0,onKeyDown:j,onPointerDown:_e,onPointerMove:Ue,onPointerUp:pt,onPointerCancel:ce,onLostPointerCapture:ce,children:[(0,Wt.jsx)("span",{ref:S,className:"ui-segc__pill","aria-hidden":"true"}),d.map((E,A)=>{let B=A===Z,ie=E.label??(E.icon?null:String(E.value)),J=oy(E.count);return(0,Wt.jsx)("button",{type:"button",className:"ui-segc__opt",role:le?"tab":"radio","aria-checked":le?void 0:B,"aria-selected":le?B:void 0,"aria-controls":le?E.controls:void 0,"aria-label":E.ariaLabel,"data-active":B||void 0,disabled:E.disabled||o,tabIndex:A===K?0:-1,onClick:()=>Ae(E.value),children:(0,Wt.jsxs)("span",{className:"ui-segc__content",children:[E.icon&&(0,Wt.jsx)("span",{className:"ui-segc__icon",onErrorCapture:H=>H.target.style.visibility="hidden",children:E.icon}),ie!=null&&(0,Wt.jsx)("span",{className:"ui-segc__label",dir:"auto",children:ie}),J!=null&&J!==""&&(0,Wt.jsx)("span",{className:"ui-segc__count",children:J},String(J)),E.badge!=null&&(0,Wt.jsx)("span",{className:"ui-segc__badge",children:E.badge})]})},String(E.value))})]})})]})}var oy=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString("en-US"):null:e,ry=`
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
`;var no=U(Ve(),1),Mn=U(I(),1),sy=1,cl=[],pd=new Set;function hd(){for(let e of pd)e()}function vd(e){cl=cl.filter(t=>t.id!==e),hd()}function md(e,t,a){let n=sy++,l=a?.duration??3600;return cl=[...cl.slice(-3),{id:n,tone:e,title:t,description:a?.description,duration:l}],hd(),l>0&&Number.isFinite(l)&&window.setTimeout(()=>vd(n),l),n}var V=Object.assign((e,t)=>md("default",e,t),{success:(e,t)=>md("success",e,t),error:(e,t)=>md("error",e,t),dismiss:e=>{e===void 0?(cl=[],hd()):vd(e)}}),dy={default:"#3b82f6",success:"#22c55e",error:"#ef4444"};function Pp({position:e="bottom-right"}){let[,t]=(0,no.useState)(0);return(0,no.useEffect)(()=>{let a=()=>t(n=>n+1);return pd.add(a),()=>{pd.delete(a)}},[]),cl.length===0?null:(0,Mn.jsx)("div",{"data-position":e,role:"status","aria-live":"polite",style:{position:"fixed",right:20,bottom:20,zIndex:80,display:"flex",flexDirection:"column",gap:8,width:"min(360px, calc(100vw - 32px))",pointerEvents:"none"},children:cl.map(a=>(0,Mn.jsxs)("div",{onClick:()=>vd(a.id),style:{pointerEvents:"auto",cursor:"pointer",display:"flex",alignItems:"flex-start",gap:10,padding:"11px 14px",borderRadius:"var(--aui-radius)",background:"var(--reins-shot-bg)",color:"var(--reins-ink)",border:"1px solid var(--reins-border)",boxShadow:"0 10px 28px rgba(15, 23, 42, 0.16)",fontSize:13.5,lineHeight:1.45},children:[(0,Mn.jsx)("span",{"aria-hidden":"true",style:{width:8,height:8,borderRadius:"50%",marginTop:6,flexShrink:0,background:dy[a.tone]}}),(0,Mn.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,Mn.jsx)("div",{style:{fontWeight:600},children:a.title}),a.description&&(0,Mn.jsx)("div",{style:{fontSize:12.5,color:"var(--reins-muted)",marginTop:2},children:a.description})]})]},a.id))})}async function me(e,t={}){let a=await fetch(e,{...t,headers:{"Content-Type":"application/json",...t.headers||{}}}),n=await a.json().catch(()=>({}));if(!a.ok)throw a.status===401&&!window.location.pathname.startsWith("/reins/login")?(window.location.href=`/reins/login?next=${encodeURIComponent(window.location.pathname)}`,new Error("\u9700\u8981 Access Key \u9274\u6743")):new Error(n.error||`\u8BF7\u6C42\u5931\u8D25 (${a.status})`);return n}async function eh(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let a=document.execCommand("copy");return document.body.removeChild(t),a}}function th(){try{let a=localStorage.getItem("t3-reins-theme");if(a==="dark"||a==="light")return lo(a),a}catch{}let t=typeof window<"u"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light";return lo(t),t}function lo(e){let t=document.documentElement;e==="dark"?(t.classList.add("dark"),t.setAttribute("data-theme","dark")):(t.classList.remove("dark"),t.setAttribute("data-theme","light"));try{localStorage.setItem("t3-reins-theme",e)}catch{}}var ri=U(Ve(),1);var ua=U(Ve(),1),Ht=U(I(),1);function re({variant:e="primary",size:t="md",loading:a=!1,icon:n,iconRight:l,children:i,className:u,disabled:c,onClick:o,onPointerEnter:s,type:g="button",ref:h,...d}){let m=typeof i=="string"?i:void 0,y=i!=null&&i!==!1&&i!=="",x=!y&&!!(n||l),T=fy.includes(e)?e:"primary",f=gy.includes(t)?t:"md",r=(0,ua.useRef)(null),p=(0,ua.useRef)(0),[v,S]=(0,ua.useState)(!1);(0,ua.useEffect)(()=>S(!0),[]);let C=m??"label",z=a&&n?"spinner":nh(n),N=nh(l),M=`${C}|${z}|${N}`,O=(0,ua.useRef)(M);return(0,ua.useLayoutEffect)(()=>{let D=r.current;if(!D)return;let Z=D.getBoundingClientRect().width,K=p.current,Ae=O.current!==M;p.current=Z,O.current=M,!(!Ae||!K||Math.abs(K-Z)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||D.animate([{width:`${K}px`},{width:`${Z}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,Ht.jsxs)(Ht.Fragment,{children:[(0,Ht.jsx)("style",{href:"ui-button-clean",precedence:"default",children:hy}),(0,Ht.jsxs)("button",{type:g,className:["ui-buttonc",u].filter(Boolean).join(" "),"data-variant":T,"data-size":f,"data-loading":a||void 0,"data-icon-only":x||void 0,"data-icon-left":!x&&!!n||void 0,"data-icon-right":!x&&!!l||void 0,"data-ready":v||void 0,ref:D=>{r.current=D,typeof h=="function"?h(D):h&&(h.current=D)},disabled:c,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:D=>{if(a){D.preventDefault();return}o?.(D)},onPointerEnter:D=>{let Z=D.currentTarget.querySelector(".ui-buttonc__label");Z&&m&&!d.title&&(Z.title=Z.scrollWidth>Z.clientWidth+1?m:""),s?.(D)},...d,children:[n&&(0,Ht.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:ah,children:a?(0,Ht.jsx)(my,{}):n},`icon-${z}`),y&&(0,Ht.jsx)("span",{className:"ui-buttonc__label","data-text":m,dir:"auto",children:i},`label-${C}`),l&&(0,Ht.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:ah,children:l},`icon-right-${N}`)]})]})}var fy=["primary","secondary","ghost","destructive"],gy=["sm","md","lg"],ah=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},my=()=>(0,Ht.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,Ht.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,Ht.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),bd=new WeakMap,py=1;function nh(e){if(!(0,ua.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return bd.has(t)||bd.set(t,py++),bd.get(t)}var hy=`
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
`;var Me=U(Ve(),1),we=U(I(),1);function Rn({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:l,description:i,size:u="md",width:c,initialFocus:o,contained:s,children:g,footer:h,closeOnBackdrop:d=!0,closeButton:m=!0,closeLabel:y="Close",...x}){let[T,f,r]=uh(e,t,a);return(0,we.jsxs)(we.Fragment,{children:[ch(n,T,f,r),(0,we.jsx)(ih,{...x,open:T,onDismiss:()=>f(!1),title:l,description:i,size:u,width:c,initialFocus:o,contained:s,closeOnBackdrop:d,opener:r,close:m?{label:y,onClick:()=>f(!1)}:void 0,footer:h,children:g})]})}function Dn({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:l,description:i,size:u="sm",width:c,initialFocus:o,contained:s,children:g,confirmLabel:h="Confirm",cancelLabel:d="Cancel",onConfirm:m,onCancel:y,danger:x,...T}){let[f,r,p]=uh(e,t,a),[v,S]=(0,Me.useState)(!1),C=(0,Me.useRef)(null),z=()=>{v||(y?.(),r(!1))},N=async()=>{if(v)return;let M=m?.();if(!M||typeof M.then!="function")return r(!1);S(!0);try{await M,r(!1)}catch{}finally{S(!1)}};return(0,we.jsxs)(we.Fragment,{children:[ch(n,f,r,p),(0,we.jsx)(ih,{...T,alert:!0,open:f,onDismiss:z,title:l,description:i,size:u,width:c,initialFocus:o??C,contained:s,closeOnBackdrop:!1,busy:v,opener:p,footer:(0,we.jsxs)(we.Fragment,{children:[(0,we.jsx)("button",{ref:C,type:"button",className:"ui-dlgc__btn",disabled:v,onClick:z,children:d}),(0,we.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":x?"danger":"primary","data-busy":v||void 0,"aria-disabled":v||void 0,onClick:N,children:[(0,we.jsx)("span",{className:"ui-dlgc__btn-label",children:h}),v&&(0,we.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:g})]})}var _d=200;function ih({open:e,onDismiss:t,title:a,description:n,size:l="md",width:i,initialFocus:u,contained:c,closeOnBackdrop:o,opener:s,alert:g,busy:h,close:d,footer:m,children:y,className:x,style:T,...f}){let r=(0,Me.useId)(),p=`${r}-title`,v=`${r}-desc`,S=(0,Me.useRef)(null),C=(0,Me.useRef)(null),z=(0,Me.useRef)(t);z.current=t;let N=(0,Me.useRef)(h);N.current=h;let M=(0,Me.useRef)(e),[O,D]=(0,Me.useState)(e),[Z,K]=(0,Me.useState)(!1),[Ae,fe]=(0,Me.useState)(e);e!==Ae&&(fe(e),e?(D(!0),K(!1)):O&&K(!0)),(0,Me.useEffect)(()=>{if(!Z)return;let j=window.setTimeout(()=>{D(!1),K(!1)},lh()?0:_d);return()=>window.clearTimeout(j)},[Z]),(0,Me.useLayoutEffect)(()=>{let j=S.current;if(!O||!j)return;let ne=s.current??document.activeElement;s.current=null;let ce=!c;j.open||(ce?j.showModal():j.show()),ce&&yy(),(ce||!M.current)&&(u?.current??j.querySelector("[data-autofocus]")??yd(j.querySelector(".ui-dlgc__body"))??yd(j.querySelector(".ui-dlgc__foot"))??yd(j)??C.current)?.focus({preventScroll:!0}),M.current=!1;let _e=le=>{le.preventDefault(),N.current||z.current()},Ue=()=>{if(!j.open){if(!N.current)return z.current();ce?j.showModal():j.show()}},pt=le=>{le.key==="Escape"&&(le.stopPropagation(),!ce&&!le.defaultPrevented&&_e(le)),le.key==="Tab"&&!ce&&by(le,j)};return j.addEventListener("cancel",_e),j.addEventListener("close",Ue),j.addEventListener("keydown",pt),()=>{j.removeEventListener("cancel",_e),j.removeEventListener("close",Ue),j.removeEventListener("keydown",pt);let le=j.contains(document.activeElement);j.open&&j.close(),ce&&_y();let E=document.activeElement;ne?.isConnected&&(le||!E||E===document.body)&&ne.focus({preventScroll:!0})}},[O]);let Re=(0,Me.useRef)(!1),F=j=>{let ne=Re.current&&j.target===j.currentTarget;if(Re.current=!1,!(!ne||Z)){if(o&&!h)return z.current();lh()||C.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!O)return null;let te=i!=null?{"--ui-dlgc-w":typeof i=="number"?`${i}px`:i}:void 0;return(0,we.jsxs)("dialog",{...f,ref:S,className:["ui-dlgc",x].filter(Boolean).join(" "),style:T,role:g?"alertdialog":f.role,"aria-modal":c?!0:void 0,"aria-labelledby":p,"aria-describedby":io(n)?v:f["aria-describedby"],"aria-busy":h||void 0,"data-contained":c||void 0,"data-leaving":Z||void 0,onPointerDown:j=>Re.current=j.target===j.currentTarget,onClick:F,children:[(0,we.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:xy}),(0,we.jsxs)("div",{ref:C,className:"ui-dlgc__panel","data-size":l,"data-alert":g||void 0,tabIndex:-1,style:te,children:[(0,we.jsxs)("div",{className:"ui-dlgc__head",children:[(0,we.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,we.jsx)("h2",{className:"ui-dlgc__title",id:p,children:a}),io(n)&&(0,we.jsx)("p",{className:"ui-dlgc__desc",id:v,children:n})]}),d&&(0,we.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":d.label,title:d.label,onClick:d.onClick,children:(0,we.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,we.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),io(y)&&(0,we.jsx)("div",{className:"ui-dlgc__body",children:y}),io(m)&&(0,we.jsx)("div",{className:"ui-dlgc__foot",children:m})]})]})}function uh(e,t,a){let[n,l]=(0,Me.useState)(t??!1),i=(0,Me.useRef)(null),u=e!==void 0,c=u?e:n;return[c,s=>{s!==c&&(u||l(s),a?.(s))},i]}function ch(e,t,a,n){return(0,Me.isValidElement)(e)?(0,Me.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:l=>{e.props.onClick?.(l),!l.defaultPrevented&&(n.current=l.currentTarget,a(!0))}}):null}var io=e=>e!=null&&typeof e!="boolean"&&e!=="",lh=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,vy="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",oh=e=>e?[...e.querySelectorAll(vy)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],yd=e=>oh(e)[0]??null;function by(e,t){let a=oh(t);if(!a.length)return e.preventDefault();let n=a[0],l=a[a.length-1],i=document.activeElement,u=!i||!a.includes(i);e.shiftKey&&(i===n||u)?(e.preventDefault(),l.focus()):!e.shiftKey&&(i===l||u)&&(e.preventDefault(),n.focus())}var xd=0,gu=null;function yy(){if(xd++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;gu={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function _y(){if(--xd>0||!gu)return;xd=0;let e=document.documentElement;e.style.overflow=gu.overflow,e.style.scrollbarGutter=gu.gutter,gu=null}var xy=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${_d}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${_d}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;var rh=U(Ve(),1),Nt=U(I(),1);function uo({title:e,text:t,action:a,icon:n=Ey,bare:l,tall:i,className:u,...c}){return(0,Nt.jsxs)(Nt.Fragment,{children:[(0,Nt.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:Ny}),(0,Nt.jsxs)("div",{className:["ui-estc",u].filter(Boolean).join(" "),"data-bare":l||void 0,"data-tall":i||void 0,...c,children:[n!=null&&n!==!1&&(0,Nt.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,Nt.jsx)(wy,{icon:n})}),(0,Nt.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,Nt.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,Nt.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var Sy=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function wy({icon:e}){return Sy(e)?(0,Nt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],l)=>(0,rh.createElement)(t,{...n,key:String(a??l),..."strokeWidth"in n?{strokeWidth:Ty}:null}))}):(0,Nt.jsx)(Nt.Fragment,{children:e})}var Ty=1.9,Sd={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},Ey=[["path",{d:"M8 17H16",...Sd}],["path",{d:"M8 13H12",...Sd}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Sd}]],Ny=`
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
`;var sh=U(Ve(),1),ca=U(I(),1);function mu({label:e,description:t,placement:a="start",size:n="md",className:l,id:i,disabled:u,ref:c,"aria-describedby":o,...s}){let g=(0,sh.useId)(),h=i??`${g}-input`,d=`${g}-desc`;return(0,ca.jsxs)("div",{className:["ui-swc",l].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":n==="sm"?"sm":"md","data-disabled":u||void 0,children:[(0,ca.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:zy}),(0,ca.jsxs)("label",{className:"ui-swc__row",htmlFor:h,children:[(0,ca.jsxs)("span",{className:"ui-swc__control",children:[(0,ca.jsx)("input",{...s,ref:c,id:h,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:u,"aria-describedby":[o,t?d:null].filter(Boolean).join(" ")||void 0}),(0,ca.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,ca.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,ca.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,ca.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,ca.jsx)("span",{className:"ui-swc__desc",id:d,children:t})]})]})]})}var zy=`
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
`;var oa=U(Ve(),1),$=U(I(),1);function Ge({label:e,hint:t,error:a,prefix:n,suffix:l,size:i="md",optional:u=!1,clearable:c=!1,copyable:o=!1,counter:s=!1,onClear:g,onKeyDown:h,className:d,inputClassName:m,id:y,type:x="text",value:T,defaultValue:f,onChange:r,disabled:p,readOnly:v,maxLength:S,ref:C,"aria-describedby":z,...N}){let M=(0,oa.useId)(),O=y??`${M}-input`,D=`${M}-message`,Z=`${M}-count`,K=(0,oa.useRef)(null),[Ae,fe]=(0,oa.useState)(String(f??"")),Re=T!=null?String(T):Ae,F=x==="password",[te,j]=(0,oa.useState)(!1),[ne,ce]=(0,oa.useState)(!1),_e=(0,oa.useRef)(0);(0,oa.useEffect)(()=>()=>window.clearTimeout(_e.current),[]);let Ue=!!a||N["aria-invalid"]===!0||N["aria-invalid"]==="true",pt=co(a)?a:co(t)?t:null,le=s&&typeof S=="number",E=e==null&&!N["aria-label"]&&!N["aria-labelledby"]&&typeof N.placeholder=="string"?N.placeholder:void 0;(0,oa.useEffect)(()=>{let H=K.current?.form;if(!H||T!==void 0)return;let Be=()=>window.setTimeout(()=>fe(K.current?.value??""));return H.addEventListener("reset",Be),()=>H.removeEventListener("reset",Be)},[T]);let A=c&&!p&&!v&&Re.length>0,B=Cy.includes(i)?i:"md",ie=()=>{let H=K.current;H&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(H,""),H.dispatchEvent(new Event("input",{bubbles:!0})),H.focus(),g?.())},J=async()=>{try{await navigator.clipboard.writeText(Re)}catch{K.current?.select();return}ce(!0),window.clearTimeout(_e.current),_e.current=window.setTimeout(()=>ce(!1),1600)};return(0,$.jsxs)("div",{className:["ui-tfc",d].filter(Boolean).join(" "),"data-size":B,"data-invalid":Ue||void 0,"data-disabled":p||void 0,"data-readonly":v||void 0,children:[(0,$.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:ky}),e!=null&&(0,$.jsxs)("div",{className:"ui-tfc__head",children:[(0,$.jsx)("label",{className:"ui-tfc__label",htmlFor:O,children:e}),u&&(0,$.jsx)("span",{className:"ui-tfc__optional",children:"Optional"})]}),(0,$.jsxs)("div",{className:"ui-tfc__box",onPointerDown:H=>{H.target===K.current||H.target.closest("button")||(H.preventDefault(),K.current?.focus())},children:[n!=null&&(0,$.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof n=="string"?(0,$.jsx)("span",{className:"ui-tfc__affix-text",children:n}):n}),(0,$.jsx)("input",{...N,ref:H=>{K.current=H,typeof C=="function"?C(H):C&&(C.current=H)},id:O,className:["ui-tfc__input",m].filter(Boolean).join(" "),type:F&&te?"text":x,value:T,defaultValue:f,disabled:p,readOnly:v,maxLength:S,"aria-label":N["aria-label"]??E,"aria-invalid":Ue||void 0,"aria-describedby":[z,pt?D:null,le?Z:null].filter(Boolean).join(" ")||void 0,dir:N.dir??"auto","data-revealed":F?te?"true":"false":void 0,onKeyDown:H=>{H.key==="Escape"&&A&&(H.preventDefault(),ie()),h?.(H)},onChange:H=>{T===void 0&&fe(H.target.value),r?.(H)}}),l!=null&&(0,$.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:l}),A&&(0,$.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":"Clear",tabIndex:-1,onClick:ie,children:(0,$.jsx)(Oy,{})}),F&&!p&&(0,$.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":te?"Hide password":"Show password","aria-pressed":te,onClick:()=>j(H=>!H),children:(0,$.jsx)("span",{className:"ui-tfc__swap",children:te?(0,$.jsx)(My,{}):(0,$.jsx)(Ay,{})},te?"hide":"show")}),o&&(0,$.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":ne||void 0,"aria-label":ne?"Copied":"Copy",onClick:J,disabled:p||!Re,children:(0,$.jsx)("span",{className:"ui-tfc__swap",children:ne?(0,$.jsx)(Dy,{}):(0,$.jsx)(Ry,{})},ne?"done":"copy")}),o&&(0,$.jsx)("span",{className:"ui-tfc__sr",role:"status",children:ne?"Copied":""})]}),(pt||le)&&(0,$.jsxs)("div",{className:"ui-tfc__foot",children:[(0,$.jsx)("p",{className:"ui-tfc__message",id:D,dir:"auto","aria-live":co(a)?"polite":void 0,children:pt},co(a)?"error":"hint"),le&&(0,$.jsxs)("span",{className:"ui-tfc__count",id:Z,"data-full":Re.length===S||void 0,"data-over":Re.length>S||void 0,children:[Re.length,"/",S]})]})]})}var Cy=["sm","md","lg"],co=e=>e!=null&&typeof e!="boolean"&&e!=="";function Oy(){return(0,$.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,$.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Ay(){return(0,$.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,$.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,$.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function My(){return(0,$.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,$.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,$.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function Ry(){return(0,$.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,$.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,$.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Dy(){return(0,$.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,$.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var ky=`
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
`;var ut=U(Ve(),1),ra=U(I(),1),dh=["Thinking","Searching the web","Reading sources","Writing response"],Hy=Array.from({length:8},(e,t)=>t),Uy=e=>{if(e<60)return`${e}s`;let t=Math.floor(e/60);if(t<60)return`${t}m ${e%60}s`;let a=Math.floor(t/60);return a<24?`${a}h ${String(t%60).padStart(2,"0")}m`:`${Math.floor(a/24)}d ${a%24}h`};function fh({phases:e=dh,interval:t=2200,phase:a,loop:n=!1,done:l=!1,doneLabel:i=s=>`Thought for ${Uy(s)}`,size:u="md",variant:c="pill",className:o}){let s=Array.isArray(e)?e.map(F=>String(F??"")):[],g=s.length?s:dh.slice(0,1),h=Number.isFinite(t)&&t>0?Math.max(t,200):2200,[d,m]=(0,ut.useState)(0),[y,x]=(0,ut.useState)(()=>Date.now()),[T,f]=(0,ut.useState)(null),r=T??Math.max(1,Math.round((Date.now()-y)/1e3));l&&T===null&&f(r),!l&&T!==null&&(f(null),x(Date.now()),m(0)),(0,ut.useEffect)(()=>{if(l||a!==void 0&&Number.isFinite(a)||g.length<2)return;let F=window.setInterval(()=>{m(te=>te+1<g.length?te+1:n?0:te)},h);return()=>window.clearInterval(F)},[l,a,g.length,h,n]);let p=a!==void 0&&Number.isFinite(a)?Math.floor(a):d,v=Math.min(Math.max(p,0),Math.max(g.length-1,0)),S=String((l?typeof i=="function"?i(r):i:g[v])??""),[C,z]=(0,ut.useState)({key:0,text:S}),[N,M]=(0,ut.useState)(null);S!==C.text&&(M(C),z({key:C.key+1,text:S}));let O=(0,ut.useRef)(null),D=(0,ut.useRef)(null),Z=(0,ut.useRef)(null),K=(0,ut.useRef)(!1),fe=(0,ut.useRef)(l).current&&l&&C.key===0,Re=(0,ut.useRef)(()=>{});return Re.current=()=>{let F=O.current,te=D.current,j=Z.current;if(!F||!te||!j)return;let ne=j.scrollWidth+1,ce=F.parentElement,_e={width:te.style.width,transition:te.style.transition};te.style.transition="none",te.style.width=`${ne}px`;let Ue=ce?getComputedStyle(ce):null,pt=ce&&Ue?ce.clientWidth-parseFloat(Ue.paddingLeft)-parseFloat(Ue.paddingRight):0,le=ce?Math.floor(pt-(F.offsetWidth-te.offsetWidth)):ne;te.style.width=_e.width,te.getBoundingClientRect(),te.style.transition=_e.transition;let E=le>0&&ne>le;F.toggleAttribute("data-cut",E),te.style.width=`${E?le:ne}px`},(0,ut.useLayoutEffect)(()=>{let F=D.current;!F||fe||(K.current||(F.style.transition="none"),Re.current(),K.current||(F.getBoundingClientRect(),F.style.transition="",K.current=!0))},[C.key,fe]),(0,ut.useEffect)(()=>{let F=O.current?.parentElement;if(fe||!F||typeof ResizeObserver>"u")return;let te=new ResizeObserver(()=>Re.current());return te.observe(F),()=>te.disconnect()},[fe]),(0,ra.jsxs)("span",{ref:O,className:["ui-tlc",o].filter(Boolean).join(" "),"data-size":u,"data-variant":c,"data-done":l||void 0,"data-still":fe||void 0,role:"status","aria-live":"polite",children:[(0,ra.jsx)("style",{href:"ui-thinking-loader-clean",precedence:"default",children:By}),(0,ra.jsxs)("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[(0,ra.jsx)("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:Hy.map(F=>(0,ra.jsx)("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${F*45} 8 8)`,style:{animationDelay:`${(F-8)*100}ms`}},F))}),(0,ra.jsx)("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:(0,ra.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),(0,ra.jsxs)("span",{ref:D,className:"ui-tlc__text",children:[N&&(0,ra.jsx)("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>M(null),children:N.text},N.key),(0,ra.jsx)("span",{ref:Z,className:["ui-tlc__label",C.key>0&&"ui-tlc__label--in",!l&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":C.text,title:C.text,dir:"auto",children:C.text},C.key)]})]})}var By=`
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
`;var wd=U(Ve(),1);var Ut=U(I(),1);function oi({title:e,description:t,headerAction:a,topControls:n,steps:l,footer:i}){let[u,c]=(0,wd.useState)(l[0]?.id??""),[o,s]=(0,wd.useState)(!1),g=l.find(h=>h.id===u)??l[0];return g?(0,Ut.jsxs)(lt,{children:[(0,Ut.jsx)(yt,{title:e,titleAs:"h2",description:t,action:a,children:n}),(0,Ut.jsx)(it,{children:(0,Ut.jsxs)("div",{className:"reins-stack",children:[l.length>1&&(0,Ut.jsx)(ul,{"aria-label":`${e} \u6B65\u9AA4\u5207\u6362`,size:"sm",value:g.id,onChange:c,options:l.map((h,d)=>({value:h.id,label:`${d+1}. ${h.label}`}))}),(0,Ut.jsxs)("div",{className:"reins-guide-cue",children:[(0,Ut.jsx)("span",{children:g.cue}),g.action]}),(0,Ut.jsxs)("button",{type:"button",className:"reins-shot-btn",onClick:()=>s(!0),"aria-label":`\u653E\u5927\u67E5\u770B\u622A\u56FE\uFF1A${g.imageAlt}`,children:[(0,Ut.jsx)("img",{className:"reins-shot-img",src:g.imageSrc,alt:g.imageAlt}),(0,Ut.jsx)("span",{className:"reins-shot-zoom-hint",children:"\u70B9\u51FB\u67E5\u770B\u5927\u56FE"})]}),(0,Ut.jsx)(Rn,{open:o,onOpenChange:s,size:"lg",title:g.label,description:typeof g.cue=="string"?g.cue:g.imageAlt,children:(0,Ut.jsx)("img",{className:"reins-shot-full",src:g.imageSrc,alt:g.imageAlt})})]})}),i]}):null}var L=U(I(),1);function gh({status:e,loading:t,onReload:a}){let[n,l]=(0,ri.useState)(""),[i,u]=(0,ri.useState)(!1),[c,o]=(0,ri.useState)(""),[s,g]=(0,ri.useState)(!1),[h,d]=(0,ri.useState)(!1),m=e?.t3,y=e?.projects??[],x=e?.providers??[];async function T(){let r=n.trim();if(!r){V.error("\u8BF7\u5148\u7C98\u8D34\u914D\u5BF9\u94FE\u63A5\u6216 Token");return}g(!0);try{await me("/api/reins/t3/pair",{method:"POST",body:JSON.stringify({pairingInput:r,origin:i&&c.trim()?c.trim():null})}),l(""),V.success("\u5DF2\u914D\u5BF9\u5B98\u65B9 T3 Code"),await a()}catch(p){V.error("\u914D\u5BF9\u5931\u8D25",{description:p instanceof Error?p.message:String(p)})}finally{g(!1)}}async function f(){await me("/api/reins/t3/disconnect",{method:"POST",body:"{}"}),V("\u5DF2\u6E05\u9664 T3 Code \u914D\u5BF9\u51ED\u636E"),await a()}return(0,L.jsxs)("div",{className:"reins-stack",children:[(0,L.jsxs)("div",{className:"reins-grid-2",children:[(0,L.jsxs)(lt,{children:[(0,L.jsx)(yt,{title:"\u5B98\u65B9 T3 Code \u8FDE\u63A5\u72B6\u6001",titleAs:"h2",description:"\u901A\u8FC7\u53EA\u8BFB\u63A2\u6D4B ~/.t3/userdata \u81EA\u52A8\u53D1\u73B0\u672C\u5730\u5B9E\u4F8B\uFF0C\u4E0D\u4FEE\u6539\u6E90\u7801\u4E0E\u6570\u636E\u5E93\u3002",action:t?(0,L.jsx)(fh,{size:"sm",phases:["\u63A2\u6D4B\u672C\u673A\u670D\u52A1","\u8FDE\u63A5 WS RPC"],done:!!m}):m?.connected?(0,L.jsx)(Oe,{tone:"success",live:!0,children:"\u5DF2\u8FDE\u63A5"}):m?.effectiveOrigin?(0,L.jsx)(Oe,{tone:"warning",dot:!0,children:"\u5F85\u914D\u5BF9"}):(0,L.jsx)(Oe,{tone:"danger",dot:!0,children:"\u672A\u53D1\u73B0"})}),(0,L.jsx)(it,{children:(0,L.jsxs)("div",{className:"reins-stack",children:[(0,L.jsx)(Ge,{label:"\u5F53\u524D\u63A5\u5165\u5730\u5740",readOnly:!0,copyable:!0,value:m?.effectiveOrigin||"\u6682\u672A\u53D1\u73B0\u8FD0\u884C\u4E2D\u7684 T3 Code \u5B9E\u4F8B"}),(0,L.jsxs)("div",{className:"reins-kv-grid",children:[(0,L.jsxs)("div",{className:"reins-kv-box",children:[(0,L.jsx)("span",{className:"reins-kv-label",children:"\u7248\u672C / PID"}),(0,L.jsxs)("span",{className:"reins-kv-val",children:[m?.serverVersion?`v${m.serverVersion}`:"\u2014"," \xB7 PID ",m?.pid??"\u2014"]})]}),(0,L.jsxs)("div",{className:"reins-kv-box",children:[(0,L.jsx)("span",{className:"reins-kv-label",children:"\u9274\u6743\u72B6\u6001"}),(0,L.jsx)("span",{className:"reins-kv-val",children:m?.paired?"\u5DF2\u914D\u5BF9\u6388\u6743":m?.authPolicy||"\u672A\u914D\u5BF9"})]})]})]})}),(0,L.jsxs)(ba,{children:[(0,L.jsx)("span",{children:m?.lastError?`\u63D0\u793A\uFF1A${m.lastError}`:"WS RPC \u5B9E\u65F6\u540C\u6B65\u4E2D"}),(0,L.jsxs)("div",{className:"reins-row",style:{marginInlineStart:"auto"},children:[(0,L.jsx)(re,{variant:"secondary",size:"sm",onClick:()=>void a(),children:"\u5237\u65B0\u72B6\u6001"}),(0,L.jsx)(Dn,{open:h,onOpenChange:d,trigger:(0,L.jsx)(re,{variant:"destructive",size:"sm",children:"\u6E05\u9664\u51ED\u636E"}),title:"\u6E05\u9664\u5DF2\u4FDD\u5B58\u7684\u914D\u5BF9\u51ED\u636E\uFF1F",description:"\u6E05\u9664\u540E\u9700\u91CD\u65B0\u7C98\u8D34 T3 Code \u914D\u5BF9\u94FE\u63A5\u624D\u80FD\u6062\u590D\u98DE\u4E66/Webhook \u8C03\u7528\u3002",confirmLabel:"\u786E\u8BA4\u6E05\u9664",cancelLabel:"\u53D6\u6D88",onConfirm:f})]})]})]}),(0,L.jsxs)(lt,{children:[(0,L.jsx)(yt,{title:"\u7ED1\u5B9A / \u7C98\u8D34\u914D\u5BF9\u94FE\u63A5",titleAs:"h2",description:"\u5728\u4E0B\u9762\u7C98\u8D34\u4E00\u6B21\u914D\u5BF9\u94FE\u63A5\uFF0C\u5373\u53EF\u542F\u7528\u96A7\u9053\u4E0E\u98DE\u4E66\u4EE3\u7406\u8C03\u5EA6\u3002"}),(0,L.jsx)(it,{children:(0,L.jsxs)("div",{className:"reins-stack",children:[(0,L.jsx)(Ge,{label:"\u914D\u5BF9\u94FE\u63A5\u6216 Token",value:n,onChange:r=>l(r.target.value),placeholder:"http://127.0.0.1:3773/#token=...",clearable:!0}),(0,L.jsx)(mu,{placement:"end",label:"\u624B\u52A8\u6307\u5B9A T3 Code \u5730\u5740",description:"\u901A\u5E38\u81EA\u52A8\u8BC6\u522B\u5373\u53EF\uFF0C\u4EC5\u591A\u5F00\u6216\u81EA\u5B9A\u4E49\u7AEF\u53E3\u65F6\u5F00\u542F",checked:i,onChange:r=>u(r.target.checked)}),i&&(0,L.jsx)(Ge,{label:"T3 Code Origin",value:c,onChange:r=>o(r.target.value),placeholder:"http://127.0.0.1:3773"})]})}),(0,L.jsxs)(ba,{children:[(0,L.jsx)("span",{children:"\u51ED\u8BC1\u4EC5\u4FDD\u5B58\u5728\u672C\u673A ~/.t3-reins"}),(0,L.jsx)(re,{loading:s,style:{marginInlineStart:"auto"},onClick:()=>void T(),children:"\u7ACB\u5373\u914D\u5BF9\u8FDE\u63A5"})]})]})]}),(0,L.jsx)(oi,{title:"2 \u6B65\u5B8C\u6210\u914D\u5BF9\u5F15\u5BFC",description:"\u6309\u622A\u56FE\u70B9\u51FB\u4E00\u6B21\u5373\u53EF\u83B7\u53D6\u914D\u5BF9\u94FE\u63A5\u3002",steps:[{id:"step1",label:"\u590D\u5236\u914D\u5BF9\u94FE\u63A5",cue:"\u6253\u5F00 T3 Code \u2192 Settings \u2192 Sharing & access \u2192 \u70B9\u51FB Create pairing link",imageSrc:"/reins/assets/guides/t3-step1-settings.png",imageAlt:"T3 Code Settings \u4E2D\u70B9\u51FB Create pairing link \u622A\u56FE",action:(0,L.jsx)("a",{className:"reins-link-btn",href:"/",target:"_blank",rel:"noopener",children:"\u53BB T3 Code \u6253\u5F00\u8BBE\u7F6E \u2197"})},{id:"step2",label:"\u7C98\u8D34\u5E76\u8FDE\u63A5",cue:"\u5C06\u590D\u5236\u7684\u94FE\u63A5\u7C98\u8D34\u5230\u4E0A\u65B9\u300C\u914D\u5BF9\u94FE\u63A5\u6216 Token\u300D\u6846\u5E76\u70B9\u51FB\u8FDE\u63A5",imageSrc:"/reins/assets/guides/t3-step2-paste.png",imageAlt:"T3 Reins \u7C98\u8D34\u914D\u5BF9\u94FE\u63A5\u5B8C\u6210\u7ED1\u5B9A\u622A\u56FE"}]}),(0,L.jsxs)(lt,{children:[(0,L.jsx)(yt,{title:"\u5DF2\u540C\u6B65\u5DE5\u4F5C\u533A\u4E0E\u5F15\u64CE",titleAs:"h2",description:"\u53EF\u76F4\u63A5\u901A\u8FC7\u98DE\u4E66\u6216 Webhook \u8C03\u5EA6\u4EE5\u4E0B\u9879\u76EE\u4E0E Agent\u3002"}),(0,L.jsx)(it,{children:y.length===0&&x.length===0?(0,L.jsx)(uo,{bare:!0,title:"\u6682\u65E0\u5DF2\u540C\u6B65\u7684\u5DE5\u4F5C\u533A\u6216\u5F15\u64CE",text:"\u5148\u542F\u52A8\u672C\u673A T3 Code \u5E76\u5B8C\u6210\u4E0A\u65B9\u914D\u5BF9\uFF0C\u9879\u76EE\u4E0E\u6A21\u578B\u4F1A\u81EA\u52A8\u540C\u6B65\u5230\u8FD9\u91CC\u3002"}):(0,L.jsxs)("div",{className:"reins-stack",children:[(0,L.jsxs)("div",{children:[(0,L.jsxs)("div",{className:"reins-kv-label",style:{marginBottom:8},children:["Projects (",y.length,")"]}),(0,L.jsx)("div",{className:"reins-chip-row",children:y.map(r=>(0,L.jsxs)(Oe,{size:"md",dot:!0,children:[r.title," \xB7 ",r.workspaceRoot]},r.projectId))})]}),(0,L.jsxs)("div",{children:[(0,L.jsxs)("div",{className:"reins-kv-label",style:{marginBottom:8},children:["Harnesses / Providers (",x.length,")"]}),(0,L.jsx)("div",{className:"reins-chip-row",children:x.map(r=>(0,L.jsxs)(Oe,{size:"md",tone:r.status==="ready"?"success":"neutral",dot:!0,children:[r.displayName||r.instanceId," (",r.status,")"]},r.instanceId))})]})]})})]})]})}var si=U(Ve(),1);var sa=U(Ve(),1),Je=U(I(),1);function ya({code:e,language:t,filename:a,showLineNumbers:n=!1,highlightLines:l,wrap:i=!1,maxHeight:u,copyable:c=!0,onCopy:o,className:s,style:g}){let h=typeof e=="string"?e:e==null?"":String(e),d=h.replace(/\r\n?/g,`
`).replace(/\n$/,""),m=Yy(t),y=(0,sa.useMemo)(()=>Qy(Vy(d,m)),[d,m]),x=(0,sa.useMemo)(()=>new Set(Array.isArray(l)?l:[]),[l]),T=a||jy(t),f=(0,sa.useRef)(null),[r,p]=(0,sa.useState)(!1),[v,S]=(0,sa.useState)(!1);(0,sa.useLayoutEffect)(()=>{let M=f.current;if(!M)return;let O=()=>p(M.scrollWidth>M.clientWidth+1||M.scrollHeight>M.clientHeight+1);O();let D=new ResizeObserver(O);return D.observe(M),M.firstElementChild&&D.observe(M.firstElementChild),()=>D.disconnect()},[d,i,u,n]),(0,sa.useEffect)(()=>{if(!v)return;let M=window.setTimeout(()=>S(!1),1400);return()=>window.clearTimeout(M)},[v]);let C=()=>Zy(h).then(M=>{M&&(S(!0),o?.(h))}),z=!!T||c,N=String(y.length).length;return(0,Je.jsxs)("figure",{className:["ui-codec",s].filter(Boolean).join(" "),"data-wrap":i||void 0,"data-numbers":n||void 0,style:{...g,"--ui-codec-digits":N},children:[(0,Je.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:Ky}),z&&(0,Je.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,Je.jsx)("span",{className:"ui-codec__label",dir:"auto",title:T||void 0,children:T}),c&&(0,Je.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":v||void 0,"aria-label":v?"Copied":"Copy code",title:v?"Copied":"Copy code",onClick:C,children:[(0,Je.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,Je.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,Je.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,Je.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,Je.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),c&&(0,Je.jsx)("span",{className:"ui-codec__sr",role:"status",children:v?"Copied":""}),(0,Je.jsx)("div",{ref:f,className:"ui-codec__scroll",style:u!=null?{maxHeight:u}:void 0,tabIndex:r?0:void 0,role:r?"region":void 0,"aria-label":r?`${T||"Code"}, code`:void 0,children:(0,Je.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,Je.jsx)("code",{className:"ui-codec__code",children:y.map((M,O)=>(0,Je.jsxs)("span",{className:"ui-codec__line","data-marked":x.has(O+1)||void 0,children:[n&&(0,Je.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:O+1}),(0,Je.jsx)("span",{className:"ui-codec__text",children:M.map(([D,Z],K)=>D?(0,Je.jsx)("span",{className:`ui-codec__t-${D}`,children:Z},K):Z)})]},O))})})})]})}var Ly={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},qy={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},Yy=e=>e?Ly[e.toLowerCase()]??null:null,jy=e=>e?qy[e.toLowerCase()]??e:"",Td="(?![\\s\\S])",mh=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Td})`,Gy={js:[["com",`\\/\\/[^\\n]*|${mh}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${mh}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Td})|'''[\\s\\S]*?(?:'''|${Td})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},ph=new Map;function Xy(e){let t=ph.get(e);if(!t){let a=Gy[e];t={re:new RegExp(a.map(([,n])=>`(${n})`).join("|"),"gm"),kinds:a.map(([n])=>n)},ph.set(e,t)}return t}function Vy(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:n}=Xy(t);a.lastIndex=0;let l=[],i=0,u;for(;u=a.exec(e);){if(!u[0]){a.lastIndex++;continue}u.index>i&&l.push([null,e.slice(i,u.index)]);let c=u.findIndex((o,s)=>s>0&&o!==void 0);l.push([n[c-1]??null,u[0]]),i=u.index+u[0].length}return i<e.length&&l.push([null,e.slice(i)]),l}function Qy(e){let t=[[]];for(let[a,n]of e)n.split(`
`).forEach((l,i)=>{i&&t.push([]),l&&t[t.length-1].push([a,l])});return t}async function Zy(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var Ky=`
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
`;var G=U(I(),1);function hh({status:e,entries:t,onReload:a}){let n=e?.service,[l,i]=(0,si.useState)("\u70B9\u51FB\u300C\u5237\u65B0\u65E5\u5FD7\u300D\u52A0\u8F7D\u540E\u53F0\u8F93\u51FA..."),[u,c]=(0,si.useState)(!1),[o,s]=(0,si.useState)(!1);async function g(x=!1){try{let T=await me("/api/reins/service/logs");i(`=== stdout (${T.logOutPath}) ===
${T.stdout||"(empty)"}

=== stderr (${T.logErrPath}) ===
${T.stderr||"(empty)"}`),x&&V.success("\u8FD0\u884C\u65E5\u5FD7\u5DF2\u5237\u65B0")}catch(T){x&&V.error("\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25",{description:T instanceof Error?T.message:String(T)})}}(0,si.useEffect)(()=>{g(!1)},[]);async function h(){s(!0);try{await me("/api/reins/service/install",{method:"POST",body:"{}"}),V.success("\u5DF2\u6CE8\u518C\u5F00\u673A\u5E38\u9A7B\u670D\u52A1"),setTimeout(()=>void a(),900)}catch(x){V.error("\u5B89\u88C5\u5931\u8D25",{description:x instanceof Error?x.message:String(x)})}finally{s(!1)}}async function d(){s(!0);try{await me("/api/reins/service/restart",{method:"POST",body:"{}"}),V.success("\u6B63\u5728\u91CD\u542F\u540E\u53F0\u670D\u52A1"),setTimeout(()=>void a(),1200)}catch(x){V.error("\u91CD\u542F\u5931\u8D25",{description:x instanceof Error?x.message:String(x)})}finally{s(!1)}}async function m(){await me("/api/reins/service/uninstall",{method:"POST",body:"{}"}),V("\u5DF2\u505C\u6B62\u5E76\u5378\u8F7D\u5E38\u9A7B\u670D\u52A1"),setTimeout(()=>void a(),800)}let y=t.filter(x=>x.enabled).length;return(0,G.jsxs)("div",{className:"reins-stack",children:[(0,G.jsxs)(lt,{children:[(0,G.jsx)(yt,{title:"\u7EC4\u4EF6\u5065\u5EB7\u8BCA\u65AD",titleAs:"h2",description:"\u5B9E\u65F6\u68C0\u67E5\u4EE3\u7406\u7F51\u5173\u3001T3 Code \u8FDE\u63A5\u3001\u516C\u7F51\u96A7\u9053\u3001\u5BC6\u94A5\u9501\u4E0E\u63A5\u5165\u70B9\u3002",action:(0,G.jsx)(re,{variant:"secondary",size:"sm",onClick:()=>void a().then(()=>V.success("\u8BCA\u65AD\u5DF2\u5237\u65B0")),children:"\u91CD\u65B0\u68C0\u6D4B"})}),(0,G.jsx)(it,{children:(0,G.jsxs)("div",{className:"reins-kv-grid",children:[(0,G.jsxs)("div",{className:"reins-kv-box",children:[(0,G.jsx)("span",{className:"reins-kv-label",children:"\u672C\u5730\u7F51\u5173\u5730\u5740"}),(0,G.jsx)("span",{className:"reins-kv-val",children:e?.proxyOrigin||"\u2014"}),(0,G.jsx)(Oe,{tone:"success",dot:!0,style:{alignSelf:"flex-start"},children:"\u5728\u7EBF\u76D1\u542C"})]}),(0,G.jsxs)("div",{className:"reins-kv-box",children:[(0,G.jsx)("span",{className:"reins-kv-label",children:"\u5B98\u65B9 T3 Code RPC"}),(0,G.jsx)("span",{className:"reins-kv-val",children:e?.t3.effectiveOrigin||"\u672A\u53D1\u73B0"}),(0,G.jsx)(Oe,{tone:e?.t3.connected?"success":"warning",dot:!0,style:{alignSelf:"flex-start"},children:e?.t3.connected?"\u5DF2\u8FDE\u63A5":"\u672A\u8FDE\u63A5"})]}),(0,G.jsxs)("div",{className:"reins-kv-box",children:[(0,G.jsx)("span",{className:"reins-kv-label",children:"Cloudflare \u96A7\u9053"}),(0,G.jsx)("span",{className:"reins-kv-val",children:e?.tunnel.publicUrl||"\u4EC5\u672C\u5730\u8BBF\u95EE"}),(0,G.jsxs)(Oe,{tone:e?.tunnel.status==="running"?"success":"neutral",dot:!0,style:{alignSelf:"flex-start"},children:[e?.tunnel.mode||"off"," \xB7 ",e?.tunnel.status||"stopped"]})]}),(0,G.jsxs)("div",{className:"reins-kv-box",children:[(0,G.jsx)("span",{className:"reins-kv-label",children:"\u8FDC\u7A0B\u5BC6\u94A5\u9501 & \u63A5\u5165\u70B9"}),(0,G.jsxs)("span",{className:"reins-kv-val",children:["\u5728\u7EBF\u63A5\u5165\u70B9 ",y," / ",t.length]}),(0,G.jsx)(Oe,{tone:e?.accessKey.enabled?"success":"warning",dot:!0,style:{alignSelf:"flex-start"},children:e?.accessKey.enabled?"Access Key \u5DF2\u5F00\u542F":"Access Key \u672A\u5F00\u542F"})]})]})})]}),(0,G.jsxs)(lt,{children:[(0,G.jsx)(yt,{title:"\u7CFB\u7EDF\u5E38\u9A7B\u5B88\u62A4\u670D\u52A1",titleAs:"h2",description:"\u6CE8\u518C\u4E3A macOS launchd / Linux systemd \u7528\u6237\u670D\u52A1\uFF0C\u5F00\u673A\u81EA\u542F\u3001\u5D29\u6E83\u81EA\u52A8\u62C9\u8D77\u3002",action:(0,G.jsx)(Oe,{tone:n?.running?"success":n?.installed?"warning":"neutral",live:!!n?.running,dot:!n?.running,children:n?.running?"\u8FD0\u884C\u4E2D":n?.installed?"\u5DF2\u5B89\u88C5\u672A\u8FD0\u884C":"\u672A\u5B89\u88C5"})}),(0,G.jsx)(it,{children:(0,G.jsxs)("div",{className:"reins-stack",children:[(0,G.jsxs)("div",{className:"reins-kv-grid",children:[(0,G.jsxs)("div",{className:"reins-kv-box",children:[(0,G.jsx)("span",{className:"reins-kv-label",children:"\u670D\u52A1\u7BA1\u7406\u5668"}),(0,G.jsx)("span",{className:"reins-kv-val",children:n?.manager||"\u2014"})]}),(0,G.jsxs)("div",{className:"reins-kv-box",children:[(0,G.jsx)("span",{className:"reins-kv-label",children:"\u8FDB\u7A0B PID"}),(0,G.jsx)("span",{className:"reins-kv-val",children:n?.pid??"\u2014"})]}),(0,G.jsxs)("div",{className:"reins-kv-box",children:[(0,G.jsx)("span",{className:"reins-kv-label",children:"\u5168\u5C40 CLI"}),(0,G.jsx)("span",{className:"reins-kv-val",children:n?.cliInstalled?n.cliPath:"\u672A\u94FE\u63A5"})]})]}),(0,G.jsx)(ya,{language:"bash",filename:"daemon-logs",maxHeight:260,code:l,onCopy:()=>V.success("\u65E5\u5FD7\u5DF2\u590D\u5236")})]})}),(0,G.jsxs)(ba,{children:[(0,G.jsx)(re,{size:"sm",loading:o,onClick:()=>void h(),children:"\u5B89\u88C5\u5E76\u542F\u7528\u5F00\u673A\u5E38\u9A7B"}),(0,G.jsx)(re,{variant:"secondary",size:"sm",loading:o,onClick:()=>void d(),children:"\u91CD\u542F\u670D\u52A1"}),(0,G.jsx)(re,{variant:"ghost",size:"sm",onClick:()=>void g(!0),children:"\u5237\u65B0\u65E5\u5FD7"}),(0,G.jsx)(Dn,{open:u,onOpenChange:c,trigger:(0,G.jsx)(re,{variant:"destructive",size:"sm",style:{marginInlineStart:"auto"},children:"\u5378\u8F7D\u670D\u52A1"}),title:"\u505C\u6B62\u5E76\u5378\u8F7D\u540E\u53F0\u5E38\u9A7B\u670D\u52A1\uFF1F",description:"\u5378\u8F7D\u540E T3 Reins \u5C06\u4E0D\u4F1A\u5728\u5F00\u673A\u65F6\u81EA\u52A8\u8FD0\u884C\u3002",confirmLabel:"\u786E\u8BA4\u5378\u8F7D",cancelLabel:"\u53D6\u6D88",onConfirm:m})]})]})]})}var Ye=U(Ve(),1);var mt=U(Ve(),1),Te=U(I(),1);function kn({options:e,value:t,defaultValue:a=null,onChange:n,placeholder:l="Choose\u2026",label:i,hint:u,error:c,optional:o=!1,size:s="md",disabled:g=!1,name:h,required:d,id:m,className:y,"aria-label":x,ref:T}){let f=(0,mt.useId)(),r=m??`${f}-trigger`,p=`${f}-list`,v=`${f}-label`,S=`${f}-message`,C=w=>`${f}-option-${w}`,[z,N]=(0,mt.useState)(a),M=t!==void 0?t:z,O=e.find(w=>w.value===M)??null,[D,Z]=(0,mt.useState)(!1),[K,Ae]=(0,mt.useState)(-1),[fe,Re]=(0,mt.useState)(null),[F,te]=(0,mt.useState)(null),j=(0,mt.useRef)(null),ne=(0,mt.useRef)(null),ce=(0,mt.useRef)({text:"",at:0}),_e=!!c,Ue=oo(c)?c:oo(u)?u:null,pt=Jy.includes(s)?s:"md",le=w=>w>=0&&w<e.length&&!e[w].disabled,E=()=>e.findIndex(w=>!w.disabled),A=()=>{for(let w=e.length-1;w>=0;w--)if(!e[w].disabled)return w;return-1},B=(w,q)=>{for(let Xe=w+q;Xe>=0&&Xe<e.length;Xe+=q)if(!e[Xe].disabled)return Xe;return w},ie=w=>{if(g||!e.length)return;let q=e.findIndex(Xe=>Xe.value===M);Ae(w??(le(q)?q:E())),Z(!0)},J=(w=!0)=>{Z(!1),te(null),Re(null),w&&j.current?.focus({preventScroll:!0})},H=w=>{if(!le(w))return;let q=e[w];t===void 0&&N(q.value),q.value!==M&&n?.(q.value,q),J()},Be=()=>{let w=j.current;if(!w)return;let q=w.getBoundingClientRect(),Xe=4,ol=8,pu=window.innerHeight-q.bottom-Xe-ol,rl=q.top-Xe-ol,Fa=Math.min(ne.current?.scrollHeight??280,288),ro=pu<Math.min(Fa,160)&&rl>pu,Ed=Math.max(q.width,180),Sh=Math.min(Math.max(ol,q.left),window.innerWidth-Ed-ol);Re({top:ro?q.top-Xe:q.bottom+Xe,left:Sh,width:Ed,maxHeight:Math.max(120,Math.min(288,ro?rl:pu)),up:ro})};(0,mt.useLayoutEffect)(()=>{if(!D)return;let w=ne.current;w&&"showPopover"in w&&!w.matches(":popover-open")&&w.showPopover(),Be();let q=()=>Be();return window.addEventListener("resize",q),window.addEventListener("scroll",q,!0),()=>{window.removeEventListener("resize",q),window.removeEventListener("scroll",q,!0),w&&"hidePopover"in w&&w.matches(":popover-open")&&w.hidePopover()}},[D]),(0,mt.useEffect)(()=>{if(!D)return;let w=q=>{let Xe=q.target;j.current?.contains(Xe)||ne.current?.contains(Xe)||J(!1)};return document.addEventListener("pointerdown",w,!0),()=>document.removeEventListener("pointerdown",w,!0)},[D]),(0,mt.useLayoutEffect)(()=>{if(!D||K<0)return;let w=ne.current?.querySelector(`[data-index="${K}"]`);w&&(te({top:w.offsetTop,height:w.offsetHeight}),w.scrollIntoView({block:"nearest"}))},[K,D,fe]);let b=w=>{let q=Date.now();ce.current.text=q-ce.current.at>700?w:ce.current.text+w,ce.current.at=q;let Xe=ce.current.text.toLowerCase(),ol=D?K:e.findIndex(Fa=>Fa.value===M),rl=[...e.keys()].map(Fa=>(Fa+ol+(Xe.length===1?1:0)+e.length)%e.length).find(Fa=>le(Fa)&&e[Fa].label.toLowerCase().startsWith(Xe));rl!==void 0&&(D?Ae(rl):H(rl))},ue=w=>{if(!g){if(!D){w.key==="ArrowDown"||w.key==="ArrowUp"||w.key==="Enter"||w.key===" "?(w.preventDefault(),ie()):w.key.length===1&&!w.metaKey&&!w.ctrlKey&&!w.altKey&&b(w.key);return}switch(w.key){case"ArrowDown":w.preventDefault(),Ae(q=>B(q,1));break;case"ArrowUp":w.preventDefault(),Ae(q=>B(q,-1));break;case"Home":case"PageUp":w.preventDefault(),Ae(E());break;case"End":case"PageDown":w.preventDefault(),Ae(A());break;case"Enter":case" ":w.preventDefault(),w.key===" "&&Date.now()-ce.current.at<700?b(" "):H(K);break;case"Escape":w.preventDefault(),J();break;case"Tab":J(!1);break;default:w.key.length===1&&!w.metaKey&&!w.ctrlKey&&!w.altKey&&b(w.key)}}};return(0,Te.jsxs)("div",{className:["ui-selc",y].filter(Boolean).join(" "),"data-size":pt,"data-open":D||void 0,"data-invalid":_e||void 0,"data-disabled":g||void 0,children:[(0,Te.jsx)("style",{href:"ui-select-clean",precedence:"default",children:$y}),i!=null&&(0,Te.jsxs)("div",{className:"ui-selc__head",children:[(0,Te.jsx)("label",{className:"ui-selc__label",id:v,htmlFor:r,children:i}),o&&(0,Te.jsx)("span",{className:"ui-selc__optional",children:"Optional"})]}),(0,Te.jsxs)("button",{ref:w=>{j.current=w,typeof T=="function"?T(w):T&&(T.current=w)},id:r,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":D,"aria-controls":p,"aria-activedescendant":D&&K>=0?C(K):void 0,"aria-label":x,"aria-labelledby":x?void 0:i!=null?`${v} ${r}`:void 0,"aria-describedby":Ue?S:void 0,"aria-invalid":_e||void 0,"aria-required":d||void 0,disabled:g,onClick:()=>D?J():ie(),onKeyDown:ue,children:[O?.icon&&(0,Te.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:O.icon}),(0,Te.jsx)("span",{className:"ui-selc__value","data-empty":O?void 0:"",title:O?.label,children:O?O.label:l}),(0,Te.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,Te.jsx)(Wy,{})})]}),h&&(0,Te.jsx)("input",{type:"hidden",name:h,value:M??""}),D&&(0,Te.jsxs)("div",{ref:ne,id:p,className:"ui-selc__list",role:"listbox","aria-labelledby":i!=null?v:void 0,"aria-label":i==null?x??l:void 0,popover:"manual","data-up":fe?.up||void 0,style:fe?{top:fe.up?void 0:fe.top,bottom:fe.up?window.innerHeight-fe.top:void 0,left:fe.left,width:fe.width,maxHeight:fe.maxHeight}:void 0,onPointerLeave:()=>Ae(-1),children:[F&&(0,Te.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${F.top}px)`,height:F.height}}),e.map((w,q)=>(0,Te.jsxs)("div",{id:C(q),className:"ui-selc__option",role:"option","data-index":q,"aria-selected":w.value===M,"aria-disabled":w.disabled||void 0,"data-active":q===K||void 0,onPointerMove:()=>w.disabled||q===K||Ae(q),onPointerDown:Xe=>Xe.preventDefault(),onClick:()=>H(q),children:[w.icon&&(0,Te.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:w.icon}),(0,Te.jsxs)("span",{className:"ui-selc__text",children:[(0,Te.jsx)("span",{className:"ui-selc__option-label",children:w.label}),w.description&&(0,Te.jsx)("span",{className:"ui-selc__option-hint",children:w.description})]}),(0,Te.jsx)("span",{className:"ui-selc__check","aria-hidden":"true",children:w.value===M&&(0,Te.jsx)(Iy,{})})]},w.value))]}),Ue&&(0,Te.jsx)("p",{className:"ui-selc__message",id:S,"aria-live":oo(c)?"polite":void 0,children:Ue},oo(c)?"error":"hint")]})}var Jy=["sm","md","lg"],oo=e=>e!=null&&typeof e!="boolean"&&e!=="";function Wy(){return(0,Te.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Te.jsx)("path",{d:"m7 10 5 5 5-5"})})}function Iy(){return(0,Te.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Te.jsx)("path",{className:"ui-selc__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var $y=`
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
`;var da=U(I(),1);function vh({orientation:e="horizontal",decorative:t=!0,label:a,className:n,...l}){let i=e==="vertical",u=!i&&a!=null&&a!==!1&&a!=="",c=u&&(typeof a=="string"||typeof a=="number")?String(a):void 0,o=t?u?{}:{role:"none"}:{role:"separator","aria-orientation":i?"vertical":void 0,"aria-label":c};return(0,da.jsxs)(da.Fragment,{children:[(0,da.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:Fy}),(0,da.jsx)("div",{className:["ui-sepc",n].filter(Boolean).join(" "),"data-orientation":i?"vertical":"horizontal","data-label":u?"":void 0,...o,...l,children:u&&(0,da.jsxs)(da.Fragment,{children:[(0,da.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,da.jsx)("span",{className:"ui-sepc__label",children:a}),(0,da.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var Fy=`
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
`;var R=U(I(),1);function bh({schemas:e,projects:t,providers:a,entries:n,guides:l,onReload:i}){let[u,c]=(0,Ye.useState)(""),[o,s]=(0,Ye.useState)(""),[g,h]=(0,Ye.useState)("__auto__"),[d,m]=(0,Ye.useState)("__auto__"),[y,x]=(0,Ye.useState)(""),[T,f]=(0,Ye.useState)({}),[r,p]=(0,Ye.useState)(!1),[v,S]=(0,Ye.useState)(null),[C,z]=(0,Ye.useState)(null),[N,M]=(0,Ye.useState)(null),[O,D]=(0,Ye.useState)("/reins help"),[Z,K]=(0,Ye.useState)(null),[Ae,fe]=(0,Ye.useState)(!1),[Re,F]=(0,Ye.useState)(!1),[te,j]=(0,Ye.useState)(!1),[ne,ce]=(0,Ye.useState)(null);(0,Ye.useEffect)(()=>{!u&&e.length>0&&c(e[0].name)},[e,u]);let _e=e.find(b=>b.name===u)??e[0];(0,Ye.useEffect)(()=>{if(!_e)return;let b={};for(let ue of _e.fields)ue.default!==void 0?b[ue.name]=ue.default:ue.type==="select"&&ue.options?.[0]?b[ue.name]=ue.options[0]:b[ue.name]="";f(b)},[_e?.name]);async function Ue(b,ue){await eh(b),V.success(ue)}async function pt(){if(_e){p(!0);try{let b={};for(let w of _e.fields){let q=T[w.name];b[w.name]=w.type==="number"?Number(q||0):String(q??"")}let ue=await me("/api/reins/entries",{method:"POST",body:JSON.stringify({kind:_e.name,name:o.trim()||`${_e.name}-entry`,projectId:g==="__auto__"?null:g,providerInstanceId:d==="__auto__"?null:d,model:y.trim()||null,config:b})});S(ue.secret||null),s(""),V.success("\u63A5\u5165\u70B9\u521B\u5EFA\u6210\u529F"),await i()}catch(b){V.error("\u521B\u5EFA\u5931\u8D25",{description:b instanceof Error?b.message:String(b)})}finally{p(!1)}}}async function le(b){try{let ue=b.enabled?"stop":"start";await me(`/api/reins/entries/${encodeURIComponent(b.id)}/${ue}`,{method:"POST",body:"{}"}),V.success(b.enabled?"\u63A5\u5165\u70B9\u5DF2\u505C\u6B62":"\u63A5\u5165\u70B9\u5DF2\u542F\u52A8"),await i()}catch(ue){V.error("\u64CD\u4F5C\u5931\u8D25",{description:ue instanceof Error?ue.message:String(ue)})}}async function E(){ne&&(await me(`/api/reins/entries/${encodeURIComponent(ne.id)}`,{method:"DELETE"}),C?.id===ne.id&&z(null),V("\u5DF2\u5220\u9664\u63A5\u5165\u70B9",{description:ne.name}),ce(null),await i())}async function A(b){z(b);try{let[ue,w]=await Promise.all([me(`/api/reins/entries/${encodeURIComponent(b.id)}/inspect`),me(`/api/reins/entries/${encodeURIComponent(b.id)}/simulate`,{method:"POST",body:JSON.stringify({text:O})})]);M(ue),K(w)}catch(ue){V.error("\u8BFB\u53D6\u68C0\u67E5\u4FE1\u606F\u5931\u8D25",{description:ue instanceof Error?ue.message:String(ue)})}}async function B(){if(C){fe(!0);try{let b=await me(`/api/reins/entries/${encodeURIComponent(C.id)}/simulate`,{method:"POST",body:JSON.stringify({text:O})});K(b)}catch(b){V.error("\u6A21\u62DF\u5931\u8D25",{description:b instanceof Error?b.message:String(b)})}finally{fe(!1)}}}let ie=[{id:"f1",label:"\u521B\u5EFA\u673A\u5668\u4EBA",cue:"\u98DE\u4E66\u540E\u53F0\u521B\u5EFA\u300C\u4F01\u4E1A\u81EA\u5EFA\u5E94\u7528\u300D\u2192 \u6DFB\u52A0\u300C\u673A\u5668\u4EBA\u300D\u80FD\u529B \u2192 \u590D\u5236 App ID \u4E0E Secret",imageSrc:"/reins/assets/guides/feishu-step1-create.png",imageAlt:"\u98DE\u4E66\u5F00\u653E\u5E73\u53F0\u521B\u5EFA\u673A\u5668\u4EBA\u5E76\u590D\u5236\u51ED\u636E\u622A\u56FE",action:(0,R.jsx)("a",{className:"reins-link-btn",href:"https://open.feishu.cn/app",target:"_blank",rel:"noopener",children:"\u6253\u5F00\u98DE\u4E66\u5F00\u653E\u5E73\u53F0 \u2197"})},{id:"f2",label:"\u5BFC\u5165\u6743\u9650",cue:"\u6743\u9650\u7BA1\u7406 \u2192 \u70B9\u51FB\u300C\u6279\u91CF\u5BFC\u5165/\u5BFC\u51FA\u6743\u9650\u300D\u2192 \u4E00\u952E\u7C98\u8D34\u4E0B\u65B9\u6743\u9650 JSON",imageSrc:"/reins/assets/guides/feishu-step2-perms.png",imageAlt:"\u98DE\u4E66\u5F00\u653E\u5E73\u53F0\u6279\u91CF\u5BFC\u5165\u6743\u9650 JSON \u622A\u56FE",action:(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(re,{size:"sm",onClick:()=>void Ue(l?.feishu.permissionsJson||"","\u5DF2\u590D\u5236\u98DE\u4E66\u6743\u9650 JSON"),children:"\u590D\u5236\u6743\u9650 JSON"}),(0,R.jsx)(re,{variant:"secondary",size:"sm",onClick:()=>F(!0),children:"\u9884\u89C8\u5185\u5BB9"})]})},{id:"f3",label:"\u5728\u672C\u9875\u542F\u52A8",cue:"\u5148\u5728\u4E0B\u65B9\u9762\u677F\u521B\u5EFA\u98DE\u4E66\u63A5\u5165\u70B9\u5E76\u70B9\u300C\u542F\u52A8\u300D\uFF0C\u7B49\u72B6\u6001\u53D8\u4E3A\u5728\u7EBF\u957F\u8FDE\u63A5",imageSrc:"/reins/assets/guides/feishu-step3-start.png",imageAlt:"T3 Reins \u542F\u52A8\u98DE\u4E66 WebSocket \u957F\u8FDE\u63A5\u622A\u56FE"},{id:"f4",label:"\u8BA2\u9605\u957F\u8FDE\u63A5",cue:"\u56DE\u5230\u98DE\u4E66\u300C\u4E8B\u4EF6\u4E0E\u56DE\u8C03\u300D\u2192 \u9009\u300C\u4F7F\u7528\u957F\u8FDE\u63A5\u63A5\u6536\u4E8B\u4EF6\u300D\u2192 \u4FDD\u5B58\u5E76\u6DFB\u52A0\u4EE5\u4E0B\u4E8B\u4EF6",imageSrc:"/reins/assets/guides/feishu-step4-events.png",imageAlt:"\u98DE\u4E66\u4E8B\u4EF6\u914D\u7F6E\u9009\u62E9\u957F\u8FDE\u63A5\u5E76\u663E\u793A Connected \u622A\u56FE",action:(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(re,{variant:"secondary",size:"sm",onClick:()=>void Ue("im.message.receive_v1","\u5DF2\u590D\u5236 im.message.receive_v1"),children:"\u590D\u5236 im.message.receive_v1"}),(0,R.jsx)(re,{variant:"secondary",size:"sm",onClick:()=>void Ue("card.action.trigger","\u5DF2\u590D\u5236 card.action.trigger"),children:"\u590D\u5236 card.action.trigger"})]})}],J=e.map(b=>({value:b.name,label:b.label})),H=[{value:"__auto__",label:"\u81EA\u52A8\u5339\u914D\u9996\u4E2A\u9879\u76EE"},...t.map(b=>({value:b.projectId,label:b.title,description:b.workspaceRoot}))],Be=[{value:"__auto__",label:"\u81EA\u52A8\u9009\u62E9\u5C31\u7EEA\u5F15\u64CE"},...a.map(b=>({value:b.instanceId,label:b.displayName||b.instanceId,description:b.status}))];return(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsx)(oi,{title:"\u98DE\u4E66\u673A\u5668\u4EBA 4 \u6B65\u63A5\u5165\u5F15\u5BFC",description:"\u652F\u6301\u5B98\u65B9 WebSocket \u957F\u8FDE\u63A5\uFF0C\u65E0\u9700\u516C\u7F51 IP \u5373\u53EF\u53CC\u5411\u4EA4\u4E92\u4E0E\u5BA1\u6279\u3002",headerAction:(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(re,{variant:"secondary",size:"sm",onClick:()=>j(!0),children:"AI \u534F\u52A9\u6307\u4EE4"}),(0,R.jsx)(re,{size:"sm",onClick:()=>void Ue(l?.feishu.permissionsJson||"","\u5DF2\u590D\u5236\u98DE\u4E66\u6743\u9650 JSON"),children:"\u4E00\u952E\u590D\u5236\u6743\u9650 JSON"})]}),steps:ie}),(0,R.jsxs)("div",{className:"reins-grid-2",children:[(0,R.jsxs)(lt,{children:[(0,R.jsx)(yt,{title:"\u65B0\u5EFA\u63A5\u5165\u70B9",titleAs:"h2",description:"\u6DFB\u52A0\u98DE\u4E66\u957F\u8FDE\u63A5\u673A\u5668\u4EBA\u6216\u901A\u7528 Webhook\u3002"}),(0,R.jsx)(it,{children:(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsx)(kn,{label:"\u63A5\u5165\u70B9\u7C7B\u578B",options:J,value:u||null,onChange:c}),(0,R.jsx)(Ge,{label:"\u663E\u793A\u540D\u79F0",value:o,onChange:b=>s(b.target.value),placeholder:"\u56E2\u961F\u98DE\u4E66\u7814\u53D1\u52A9\u624B"}),(0,R.jsx)(kn,{label:"\u9ED8\u8BA4\u7ED1\u5B9A\u9879\u76EE",options:H,value:g,onChange:h}),(0,R.jsx)(kn,{label:"\u9ED8\u8BA4 Agent Harness",options:Be,value:d,onChange:m}),(0,R.jsx)(Ge,{label:"\u9ED8\u8BA4\u6A21\u578B",optional:!0,value:y,onChange:b=>x(b.target.value),placeholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u5F15\u64CE\u9ED8\u8BA4\u6A21\u578B"}),_e?.fields.map(b=>{let ue=T[b.name]??"";return b.type==="select"?(0,R.jsx)(kn,{label:b.label,hint:b.help,options:(b.options||[]).map(w=>({value:w,label:w})),value:String(ue),onChange:w=>f(q=>({...q,[b.name]:w}))},b.name):(0,R.jsx)(Ge,{label:b.label,hint:b.help,type:b.type==="password"?"password":b.type==="number"?"number":"text",placeholder:b.placeholder,value:String(ue),onChange:w=>f(q=>({...q,[b.name]:w.target.value}))},b.name)}),v&&(0,R.jsx)(Ge,{label:"Webhook Bearer Secret\uFF08\u4EC5\u663E\u793A\u4E00\u6B21\uFF09",readOnly:!0,copyable:!0,value:v})]})}),(0,R.jsxs)(ba,{children:[(0,R.jsx)("span",{children:"\u654F\u611F Secret \u5C06\u81EA\u52A8\u8131\u654F\u4FDD\u5B58"}),(0,R.jsx)(re,{loading:r,style:{marginInlineStart:"auto"},onClick:()=>void pt(),children:"\u521B\u5EFA\u63A5\u5165\u70B9"})]})]}),(0,R.jsxs)(lt,{children:[(0,R.jsx)(yt,{title:"\u5DF2\u914D\u7F6E\u63A5\u5165\u70B9",titleAs:"h2",description:"\u70B9\u51FB\u542F\u52A8\u5373\u53EF\u4FDD\u6301\u5B98\u65B9 Protobuf WebSocket \u957F\u8FDE\u63A5\u5728\u7EBF\u3002"}),(0,R.jsx)(it,{children:n.length===0?(0,R.jsx)(uo,{bare:!0,title:"\u8FD8\u6CA1\u6709\u63A5\u5165\u70B9",text:"\u5728\u5DE6\u4FA7\u9009\u62E9\u98DE\u4E66\u673A\u5668\u4EBA\u6216 Webhook \u521B\u5EFA\u540E\u5373\u53EF\u5728\u7EBF\u7BA1\u7406\u3002"}):(0,R.jsx)("div",{children:n.map((b,ue)=>{let w=b.runtimeStatus||(b.enabled?"enabled":"stopped"),q=w==="ws_connected"||w==="running"||b.enabled;return(0,R.jsxs)(Ye.Fragment,{children:[ue>0&&(0,R.jsx)(vh,{}),(0,R.jsxs)("div",{className:"reins-list-item",children:[(0,R.jsxs)("div",{className:"reins-stack",style:{gap:6,flex:1,minWidth:200},children:[(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)("strong",{style:{fontSize:14},children:b.name}),(0,R.jsx)(Oe,{children:b.kind}),(0,R.jsx)(Oe,{tone:q?"success":"neutral",live:w==="ws_connected",dot:!q,children:w})]}),(0,R.jsx)(Ge,{readOnly:!0,copyable:!0,size:"sm",value:b.webhookUrl,"aria-label":"Webhook URL"})]}),(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(re,{size:"sm",variant:b.enabled?"secondary":"primary",onClick:()=>void le(b),children:b.enabled?"\u505C\u6B62":"\u542F\u52A8"}),(0,R.jsx)(re,{size:"sm",variant:"secondary",onClick:()=>void A(b),children:"\u68C0\u67E5 / \u6A21\u62DF"}),(0,R.jsx)(re,{size:"sm",variant:"destructive",onClick:()=>ce(b),children:"\u5220\u9664"})]})]})]},b.id)})})})]})]}),(0,R.jsx)(Dn,{open:!!ne,onOpenChange:b=>{b||ce(null)},title:"\u5220\u9664\u6B64\u63A5\u5165\u70B9\uFF1F",description:`\u786E\u5B9A\u5220\u9664\u300C${ne?.name||""}\u300D\u5417\uFF1F\u5220\u9664\u540E\u5BF9\u5E94\u7684\u957F\u8FDE\u63A5\u4E0E Webhook \u5730\u5740\u5C06\u7ACB\u5373\u5931\u6548\u3002`,confirmLabel:"\u786E\u8BA4\u5220\u9664",cancelLabel:"\u53D6\u6D88",onConfirm:E}),(0,R.jsx)(Rn,{open:!!C,onOpenChange:b=>{b||z(null)},size:"lg",title:`\u63A5\u5165\u70B9\u68C0\u67E5 \xB7 ${C?.name||""}`,description:"\u6F14\u7EC3\u6307\u4EE4\u8DEF\u7531\u7ED3\u679C\u4E0E\u98DE\u4E66 Card 2.0 \u8F93\u51FA\u7ED3\u6784\u3002",children:(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)("div",{style:{flex:1,minWidth:220},children:(0,R.jsx)(Ge,{"aria-label":"\u6A21\u62DF\u8F93\u5165\u6587\u672C",value:O,onChange:b=>D(b.target.value),placeholder:"/reins help"})}),(0,R.jsx)(re,{loading:Ae,onClick:()=>void B(),children:"\u8FD0\u884C\u6A21\u62DF"})]}),(0,R.jsx)(ya,{language:"json",filename:"dispatch-plan.json",maxHeight:180,code:Z?JSON.stringify(Z.plan,null,2):"{}"}),(0,R.jsx)(ya,{language:"json",filename:"feishu-card-v2.json",maxHeight:220,code:Z?JSON.stringify(Z.card,null,2):"{}"}),N&&(N.triggers.length>0||N.deliveries.length>0)&&(0,R.jsx)(ya,{language:"json",filename:"recent-events.json",maxHeight:180,code:JSON.stringify(N,null,2)})]})}),(0,R.jsx)(Rn,{open:Re,onOpenChange:F,size:"lg",title:"\u98DE\u4E66\u6743\u9650 JSON \u4E0E\u6307\u4EE4\u901F\u67E5",description:"\u53EF\u76F4\u63A5\u590D\u5236\u5BFC\u5165\u98DE\u4E66\u5F00\u653E\u5E73\u53F0\u6743\u9650\u7BA1\u7406\u3002",children:(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsx)(ya,{language:"json",filename:"feishu-permissions.json",maxHeight:260,code:l?.feishu.permissionsJson||"{}",onCopy:()=>V.success("\u5DF2\u590D\u5236\u6743\u9650 JSON")}),(0,R.jsx)(ya,{language:"bash",filename:"feishu-commands.txt",maxHeight:200,code:l?.feishu.commandCheatsheet.map(b=>`${b.cmd}  # ${b.desc}`).join(`
`)||""})]})}),(0,R.jsx)(Rn,{open:te,onOpenChange:j,size:"lg",title:"\u98DE\u4E66\u914D\u7F6E AI \u534F\u52A9\u6307\u4EE4",description:"\u590D\u5236\u540E\u4EA4\u7ED9\u4EFB\u610F Coding Agent \u81EA\u52A8\u6838\u5BF9\u63A5\u5165\u70B9\u3002",children:(0,R.jsx)(ya,{language:"bash",filename:"feishu-setup-prompt.txt",wrap:!0,maxHeight:320,code:l?.feishu.defaultAiPrompt||"\u52A0\u8F7D\u4E2D...",onCopy:()=>V.success("\u5DF2\u590D\u5236\u98DE\u4E66 AI \u534F\u52A9\u6307\u4EE4")})})]})}var We=U(Ve(),1);var k=U(I(),1),Py=[{value:"off",label:"\u5173\u95ED \xB7 \u4EC5\u672C\u673A\u8BBF\u95EE",description:"\u4E0D\u66B4\u9732\u4EFB\u4F55\u516C\u7F51\u7AEF\u53E3"},{value:"quick",label:"Quick Tunnel \xB7 \u514D\u8D26\u53F7\u79D2\u542F",description:"\u751F\u6210\u4E34\u65F6 *.trycloudflare.com \u5730\u5740"},{value:"named",label:"Named Tunnel \xB7 \u56FA\u5B9A\u81EA\u5B9A\u4E49\u57DF\u540D",description:"\u7ED1\u5B9A\u4F60\u81EA\u5DF1\u7684 Cloudflare \u57DF\u540D"},{value:"external",label:"External URL \xB7 \u5DF2\u6709\u81EA\u5EFA\u53CD\u4EE3",description:"\u914D\u5408 Tailscale / Nginx / Caddy \u4F7F\u7528"}],e2=[{value:"auto",label:"Auto\uFF08\u63A8\u8350\uFF09",description:"\u4F18\u5148 QUIC\uFF0C\u53D7\u963B\u81EA\u52A8\u5207 HTTP/2"},{value:"http2",label:"HTTP/2",description:"UDP \u53D7\u9650\u65F6\u76F4\u63A5\u8D70 HTTP/2"},{value:"quic",label:"QUIC",description:"\u5F3A\u5236\u4F7F\u7528 QUIC"}];function yh({status:e,guides:t,onReload:a}){let n=e?.tunnel,l=e?.accessKey,[i,u]=(0,We.useState)("off"),[c,o]=(0,We.useState)(""),[s,g]=(0,We.useState)(""),[h,d]=(0,We.useState)(""),[m,y]=(0,We.useState)("auto"),[x,T]=(0,We.useState)(!1),[f,r]=(0,We.useState)(!1),[p,v]=(0,We.useState)(!1),[S,C]=(0,We.useState)(!1),[z,N]=(0,We.useState)(null),[M,O]=(0,We.useState)(""),[D,Z]=(0,We.useState)(!1),[K,Ae]=(0,We.useState)("iPhone / Android App"),[fe,Re]=(0,We.useState)(null),[F,te]=(0,We.useState)(!1),[j,ne]=(0,We.useState)("quick"),[ce,_e]=(0,We.useState)(!1);(0,We.useEffect)(()=>{n&&(u(n.mode),g(n.namedHostname||""),d(n.externalUrl||""),y(n.protocol||"auto"),T(!!n.autoStart),n.hasNamedToken&&!c&&o("\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"))},[n?.mode,n?.namedHostname,n?.externalUrl,n?.protocol,n?.autoStart,n?.hasNamedToken]);async function Ue(){r(!0);try{await me("/api/reins/tunnel",{method:"PUT",body:JSON.stringify({mode:i,namedToken:c,namedHostname:s,externalUrl:h,protocol:m,autoStart:x})}),V.success("\u96A7\u9053\u914D\u7F6E\u5DF2\u4FDD\u5B58"),await a()}catch(b){V.error("\u4FDD\u5B58\u5931\u8D25",{description:b instanceof Error?b.message:String(b)})}finally{r(!1)}}async function pt(){v(!0);try{await me("/api/reins/tunnel/start",{method:"POST",body:"{}"}),V.success("\u6B63\u5728\u62C9\u8D77 Cloudflare \u96A7\u9053"),setTimeout(()=>void a(),1500),await a()}catch(b){V.error("\u542F\u52A8\u5931\u8D25",{description:b instanceof Error?b.message:String(b)})}finally{v(!1)}}async function le(){await me("/api/reins/tunnel/stop",{method:"POST",body:"{}"}),V("\u96A7\u9053\u5DF2\u505C\u6B62"),await a()}async function E(){C(!0);try{let b=await me("/api/reins/tunnel/install-cloudflared",{method:"POST",body:"{}"});V.success("cloudflared \u5DF2\u5C31\u7EEA",{description:b.version||b.path}),await a()}catch(b){V.error("\u5B89\u88C5\u5931\u8D25",{description:b instanceof Error?b.message:String(b)})}finally{C(!1)}}async function A(){let b=await me("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({generate:!0,enabled:!0})});b.generatedKey&&N(b.generatedKey),V.success("\u5DF2\u751F\u6210\u5E76\u542F\u7528 Access Key"),await a()}async function B(){try{await me("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({customKey:M,enabled:!0})}),O(""),V.success("\u81EA\u5B9A\u4E49\u5BC6\u94A5\u5DF2\u542F\u7528"),await a()}catch(b){V.error("\u4FDD\u5B58\u5931\u8D25",{description:b instanceof Error?b.message:String(b)})}}async function ie(b){await me("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({enabled:b})}),V(b?"Access Key \u9501\u5DF2\u5F00\u542F":"Access Key \u9501\u5DF2\u5173\u95ED"),await a()}async function J(){await me("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({clear:!0})}),N(null),V("Access Key \u5DF2\u6E05\u9664"),await a()}async function H(){te(!0);try{let b=await me("/api/reins/t3/mobile-pairing-link",{method:"POST",body:JSON.stringify({label:K.trim()||"T3 Mobile App"})});Re(b),V.success("\u5DF2\u751F\u6210\u624B\u673A App \u914D\u5BF9\u94FE\u63A5")}catch(b){V.error("\u751F\u6210\u5931\u8D25",{description:b instanceof Error?b.message:String(b)})}finally{te(!1)}}let Be={quick:[{id:"q1",label:"\u5F00\u542F\u8BBF\u95EE\u5BC6\u94A5",cue:"\u516C\u7F51\u7A7F\u900F\u524D\u5148\u70B9\u51FB\u53F3\u4FA7\u300C\u968F\u673A\u751F\u6210\u65B0\u5BC6\u94A5\u300D\u5E76\u5F00\u542F\u9501\u5C4F\u4FDD\u62A4",imageSrc:"/reins/assets/guides/cf-quick-step1.png",imageAlt:"T3 Reins Access Key \u5F00\u542F\u622A\u56FE"},{id:"q2",label:"\u9009\u62E9 Quick \u542F\u52A8",cue:"\u6A21\u5F0F\u9009 Quick Tunnel \u2192 \u4FDD\u5B58\u5E76\u70B9\u51FB\u300C\u542F\u52A8\u96A7\u9053\u300D\uFF0C\u590D\u5236\u4E0A\u65B9\u516C\u7F51\u94FE\u63A5",imageSrc:"/reins/assets/guides/cf-quick-step2.png",imageAlt:"T3 Reins Quick Tunnel \u542F\u52A8\u4E0E\u516C\u7F51\u94FE\u63A5\u622A\u56FE"}],named:[{id:"n1",label:"Zero Trust \u5EFA\u96A7\u9053",cue:"\u5728 Cloudflare Zero Trust \u2192 Networks \u2192 Tunnels \u521B\u5EFA\u5E76\u590D\u5236 Token",imageSrc:"/reins/assets/guides/cf-named-step1.png",imageAlt:"Cloudflare Zero Trust \u521B\u5EFA Tunnel \u590D\u5236 Token \u622A\u56FE",action:(0,k.jsx)("a",{className:"reins-link-btn",href:"https://one.dash.cloudflare.com",target:"_blank",rel:"noopener",children:"\u6253\u5F00 Cloudflare \u2197"})},{id:"n2",label:"\u6307\u5411\u672C\u5730\u7AEF\u53E3",cue:"\u5728 Public Hostname \u4E2D\u9009 HTTP\uFF0C\u76EE\u6807\u586B\u5199 127.0.0.1:18789",imageSrc:"/reins/assets/guides/cf-named-step2.png",imageAlt:"Cloudflare Public Hostname \u6307\u5411 127.0.0.1:18789 \u622A\u56FE"},{id:"n3",label:"\u586B\u5165\u5E76\u540E\u53F0\u4FDD\u6D3B",cue:"\u56DE\u5230\u672C\u9875\u6A21\u5F0F\u9009 Named Tunnel\uFF0C\u7C98\u8D34 Token \u4E0E\u57DF\u540D\u540E\u70B9\u51FB\u300C\u542F\u52A8\u96A7\u9053\u300D",imageSrc:"/reins/assets/guides/cf-named-step3.png",imageAlt:"T3 Reins Named Tunnel \u586B\u5165 Token \u542F\u52A8\u622A\u56FE"}],ai:[{id:"a1",label:"\u4E00\u952E\u8BA9 AI \u914D\u7F6E",cue:"\u590D\u5236\u4E0B\u65B9\u6307\u4EE4\u4EA4\u7ED9\u4EFB\u610F AI Agent\uFF0C\u53EA\u9700\u5728\u6D4F\u89C8\u5668\u6388\u6743\u4E00\u6B21\u57DF\u540D\u5373\u53EF\u8DD1\u901A",imageSrc:"/reins/assets/guides/cf-ai-step1.png",imageAlt:"\u4E00\u952E\u590D\u5236 Cloudflare AI \u81EA\u52A8\u914D\u7F6E\u6307\u4EE4\u622A\u56FE",action:(0,k.jsx)(re,{size:"sm",onClick:()=>_e(!0),children:"\u67E5\u770B\u5E76\u590D\u5236 AI \u6307\u4EE4"})}]};return(0,k.jsxs)("div",{className:"reins-stack",children:[(0,k.jsxs)("div",{className:"reins-grid-2",children:[(0,k.jsxs)(lt,{children:[(0,k.jsx)(yt,{title:"Cloudflare \u96A7\u9053",titleAs:"h2",description:"\u65E0\u9700\u516C\u7F51 IP \u6216\u6539\u52A8 T3 Code\uFF0C\u5C06\u8FDC\u7A0B\u8BF7\u6C42\u5B89\u5168\u900F\u4F20\u5230\u672C\u673A\u3002",action:n?.status==="running"&&n.publicUrl?(0,k.jsx)(Oe,{tone:"success",live:!0,children:"\u8FD0\u884C\u4E2D"}):n?.status==="error"?(0,k.jsx)(Oe,{tone:"danger",dot:!0,children:"\u5F02\u5E38"}):(0,k.jsx)(Oe,{tone:"neutral",dot:!0,children:n?.mode==="off"?"\u5DF2\u5173\u95ED":n?.status||"\u5C31\u7EEA"})}),(0,k.jsx)(it,{children:(0,k.jsxs)("div",{className:"reins-stack",children:[(0,k.jsx)(kn,{label:"\u96A7\u9053\u6A21\u5F0F",options:Py,value:i,onChange:b=>u(b)}),i==="named"&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Ge,{label:"Tunnel Token",type:"password",value:c,onChange:b=>o(b.target.value),placeholder:"eyJh..."}),(0,k.jsx)(Ge,{label:"\u7ED1\u5B9A\u81EA\u5B9A\u4E49\u57DF\u540D",value:s,onChange:b=>g(b.target.value),placeholder:"t3.your-domain.com"})]}),i==="external"&&(0,k.jsx)(Ge,{label:"\u5916\u90E8\u53CD\u4EE3 HTTPS \u5730\u5740",value:h,onChange:b=>d(b.target.value),placeholder:"https://t3.your-domain.com"}),(0,k.jsx)(kn,{label:"\u4F20\u8F93\u534F\u8BAE",options:e2,value:m,onChange:b=>y(b)}),(0,k.jsx)(mu,{placement:"end",label:"\u542F\u52A8 T3 Reins \u65F6\u81EA\u52A8\u62C9\u8D77\u96A7\u9053",checked:x,onChange:b=>T(b.target.checked)}),n?.publicUrl&&(0,k.jsx)(Ge,{label:"\u5F53\u524D\u516C\u7F51\u5165\u53E3",readOnly:!0,copyable:!0,value:n.publicUrl})]})}),(0,k.jsxs)(ba,{children:[(0,k.jsx)("span",{children:n?.cloudflaredAvailable?`cloudflared ${n.cloudflaredVersion||"\u5C31\u7EEA"}`:"\u672A\u68C0\u6D4B\u5230 cloudflared"}),(0,k.jsxs)("div",{className:"reins-row",style:{marginInlineStart:"auto"},children:[(0,k.jsx)(re,{variant:"secondary",size:"sm",loading:f,onClick:()=>void Ue(),children:"\u4FDD\u5B58"}),n?.status==="running"?(0,k.jsx)(re,{variant:"destructive",size:"sm",onClick:()=>void le(),children:"\u505C\u6B62\u96A7\u9053"}):(0,k.jsx)(re,{size:"sm",loading:p,onClick:()=>void pt(),children:"\u542F\u52A8\u96A7\u9053"}),(0,k.jsx)(re,{variant:"ghost",size:"sm",loading:S,onClick:()=>void E(),children:"\u68C0\u67E5\u4E8C\u8FDB\u5236"})]})]})]}),(0,k.jsxs)("div",{className:"reins-stack",children:[(0,k.jsxs)(lt,{children:[(0,k.jsx)(yt,{title:"Access Key \u8FDC\u7A0B\u5BC6\u94A5\u9501",titleAs:"h2",description:"\u8FDC\u7A0B\u57DF\u540D\u8BBF\u5BA2\u987B\u9A8C\u8BC1\u5BC6\u94A5\uFF1B\u672C\u673A 127.0.0.1 \u514D\u5BC6\u76F4\u8FDE\u3002",action:(0,k.jsx)(Oe,{tone:l?.enabled?"success":"warning",dot:!0,children:l?.enabled?"\u4FDD\u62A4\u4E2D":"\u672A\u5F00\u542F"})}),(0,k.jsx)(it,{children:(0,k.jsxs)("div",{className:"reins-stack",children:[(0,k.jsx)(mu,{placement:"end",label:"\u542F\u7528\u516C\u7F51\u8BBF\u95EE\u5BC6\u94A5\u9A8C\u8BC1",description:l?.envOverrideActive?"\u5F53\u524D\u7531\u73AF\u5883\u53D8\u91CF T3_REINS_ACCESS_KEY \u63A5\u7BA1":void 0,checked:!!l?.enabled,onChange:b=>void ie(b.target.checked)}),z&&(0,k.jsx)(Ge,{label:"\u65B0\u751F\u6210\u7684 Access Key\uFF08\u4EC5\u663E\u793A\u4E00\u6B21\uFF09",readOnly:!0,copyable:!0,value:z}),(0,k.jsx)(Ge,{label:"\u8BBE\u7F6E\u81EA\u5B9A\u4E49\u5BC6\u7801\uFF08\u81F3\u5C11 8 \u4F4D\uFF09",type:"password",value:M,onChange:b=>O(b.target.value),placeholder:"\u8F93\u5165\u56FA\u5B9A\u8FDC\u7A0B\u5BC6\u7801"})]})}),(0,k.jsxs)(ba,{children:[(0,k.jsx)(re,{size:"sm",onClick:()=>void A(),children:"\u968F\u673A\u751F\u6210\u5BC6\u94A5"}),(0,k.jsx)(re,{variant:"secondary",size:"sm",onClick:()=>void B(),children:"\u4FDD\u5B58\u81EA\u5B9A\u4E49"}),(0,k.jsx)(Dn,{open:D,onOpenChange:Z,trigger:(0,k.jsx)(re,{variant:"destructive",size:"sm",style:{marginInlineStart:"auto"},children:"\u6E05\u9664"}),title:"\u786E\u8BA4\u6E05\u9664 Access Key\uFF1F",description:"\u6E05\u9664\u540E\u82E5\u96A7\u9053\u4ECD\u5F00\u542F\uFF0C\u8FDC\u7A0B\u6D4F\u89C8\u5668\u5C06\u65E0\u9700\u5BC6\u7801\u5373\u53EF\u6253\u5F00\u9762\u677F\u3002",confirmLabel:"\u786E\u8BA4\u6E05\u9664",cancelLabel:"\u53D6\u6D88",onConfirm:J})]})]}),(0,k.jsxs)(lt,{children:[(0,k.jsx)(yt,{title:"\u624B\u673A App \u76F4\u8FDE\u914D\u5BF9",titleAs:"h2",description:"\u4E3A iOS / Android \u5B98\u65B9 App \u751F\u6210\u4E00\u6B21\u6027\u914D\u5BF9\u94FE\u63A5\u3002"}),(0,k.jsx)(it,{children:(0,k.jsxs)("div",{className:"reins-stack",children:[(0,k.jsx)(Ge,{label:"\u8BBE\u5907\u5907\u6CE8\u540D",value:K,onChange:b=>Ae(b.target.value),placeholder:"iPhone / Android App"}),fe&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Ge,{label:"\u914D\u5BF9 URL",readOnly:!0,copyable:!0,value:fe.pairingUrl}),(0,k.jsx)(Ge,{label:"Deep Link",readOnly:!0,copyable:!0,value:fe.deepLinkUrl})]})]})}),(0,k.jsxs)(ba,{children:[(0,k.jsx)("span",{children:"\u9700\u5148\u542F\u52A8\u516C\u7F51\u96A7\u9053"}),(0,k.jsx)(re,{size:"sm",loading:F,style:{marginInlineStart:"auto"},onClick:()=>void H(),children:"\u751F\u6210\u624B\u673A\u914D\u5BF9\u7801"})]})]})]})]}),(0,k.jsx)(oi,{title:"\u96A7\u9053\u914D\u7F6E\u56FE\u6587\u6307\u5F15",description:"\u9009\u597D\u6A21\u5F0F\u540E\u5BF9\u7167\u622A\u56FE\u70B9\u51FB\u5373\u53EF\u3002",topControls:(0,k.jsx)("div",{style:{marginTop:10},children:(0,k.jsx)(ul,{"aria-label":"\u96A7\u9053\u6559\u7A0B\u6A21\u5F0F",size:"sm",value:j,onChange:b=>ne(b),options:[{value:"quick",label:"Quick \u96F6\u914D\u7F6E"},{value:"named",label:"Named \u56FA\u5B9A\u57DF\u540D"},{value:"ai",label:"AI \u81EA\u52A8\u914D\u7F6E"}]})}),steps:Be[j]}),(0,k.jsx)(Rn,{open:ce,onOpenChange:_e,size:"lg",title:"Cloudflare \u4E00\u952E AI \u914D\u7F6E\u6307\u4EE4",description:"\u590D\u5236\u540E\u53D1\u7ED9 Antigravity / Claude Code / Codex \u5373\u53EF\u81EA\u52A8\u8DD1\u901A\u3002",children:(0,k.jsx)(ya,{language:"bash",filename:"cloudflare-setup-prompt.txt",wrap:!0,maxHeight:340,code:t?.cloudflare.defaultAiPrompt||"\u52A0\u8F7D\u4E2D...",onCopy:()=>V.success("\u5DF2\u590D\u5236 AI \u914D\u7F6E\u6307\u4EE4")})})]})}var ye=U(I(),1);function t2(){let[e,t]=(0,Bt.useState)(()=>th()),[a,n]=(0,Bt.useState)("bind"),[l,i]=(0,Bt.useState)(!0),[u,c]=(0,Bt.useState)(null),[o,s]=(0,Bt.useState)(null),[g,h]=(0,Bt.useState)(null),[d,m]=(0,Bt.useState)([]),[y,x]=(0,Bt.useState)([]);(0,Bt.useEffect)(()=>{lo(e)},[e]);let T=(0,Bt.useCallback)(async()=>{try{let[S,C,z,N]=await Promise.all([me("/api/reins/status"),me("/api/reins/guides"),me("/api/reins/entries/schemas"),me("/api/reins/entries")]);s(S),h(C),m(z.schemas||[]),x(N.entries||[]),c(null)}catch(S){let C=S instanceof Error?S.message:String(S);c(C),V.error("\u540C\u6B65\u72B6\u6001\u5931\u8D25",{description:C})}finally{i(!1)}},[]);(0,Bt.useEffect)(()=>{T()},[T]);let f=!!o?.t3.connected,r=o?.tunnel.status==="running"&&!!o?.tunnel.publicUrl,p=!!o?.accessKey.enabled,v=!!o?.service?.running;return(0,ye.jsxs)("div",{className:"reins-shell",children:[(0,ye.jsx)("header",{className:"reins-topbar",children:(0,ye.jsxs)("div",{className:"reins-topbar-inner",children:[(0,ye.jsxs)("div",{className:"reins-brand",children:[(0,ye.jsx)("span",{className:"reins-brand-mark",children:"T3"}),(0,ye.jsx)("span",{className:"reins-brand-title",children:"T3 Reins"}),(0,ye.jsx)(Oe,{tone:"purple",children:"Sidecar"})]}),(0,ye.jsxs)("div",{className:"reins-status-bar",children:[(0,ye.jsx)(Oe,{tone:f?"success":o?.t3.effectiveOrigin?"warning":"danger",live:f,dot:!f,children:f?"T3 Code: \u5DF2\u8FDE\u63A5":o?.t3.effectiveOrigin?"T3 Code: \u5F85\u914D\u5BF9":"T3 Code: \u672A\u53D1\u73B0"}),(0,ye.jsx)(Oe,{tone:r?"info":"neutral",dot:!0,children:r?"\u96A7\u9053: \u5728\u7EBF":`\u96A7\u9053: ${o?.tunnel.mode||"\u5173\u95ED"}`}),(0,ye.jsx)(Oe,{tone:p?"success":"warning",dot:!0,children:p?"\u5BC6\u94A5\u9501: \u5DF2\u542F\u7528":"\u5BC6\u94A5\u9501: \u672A\u542F\u7528"}),(0,ye.jsx)(Oe,{tone:v?"success":"neutral",dot:!0,children:v?"\u5E38\u9A7B: \u8FD0\u884C\u4E2D":"\u5E38\u9A7B: \u672A\u8FD0\u884C"}),(0,ye.jsx)(ul,{"aria-label":"\u5916\u89C2\u6A21\u5F0F",size:"sm",value:e,onChange:S=>t(S),options:[{value:"light",label:"\u6D45\u8272"},{value:"dark",label:"\u6DF1\u8272"}]}),(0,ye.jsx)("a",{className:"reins-link-btn",href:"/",target:"_blank",rel:"noopener",children:"\u6253\u5F00 T3 Code \u2197"})]})]})}),(0,ye.jsxs)("main",{className:"reins-main",children:[(0,ye.jsx)("div",{className:"reins-nav-row",children:(0,ye.jsx)(ul,{"aria-label":"\u4E3B\u529F\u80FD\u533A",kind:"tabs",variant:"underline",value:a,onChange:S=>n(S),options:[{value:"bind",label:"1. \u8FDE\u63A5 T3 Code"},{value:"tunnel",label:"2. \u8FDC\u7A0B\u96A7\u9053 & \u5BC6\u94A5"},{value:"entries",label:"3. \u98DE\u4E66 & Webhook",count:y.length||void 0},{value:"doctor",label:"4. \u5B88\u62A4\u8FDB\u7A0B & \u8BCA\u65AD"}]})}),u&&!o&&(0,ye.jsx)(lt,{children:(0,ye.jsx)(it,{children:(0,ye.jsxs)("div",{className:"reins-muted",children:["\u52A0\u8F7D\u72B6\u6001\u9047\u5230\u95EE\u9898\uFF1A",u]})})}),a==="bind"&&(0,ye.jsx)(gh,{status:o,loading:l,onReload:T}),a==="tunnel"&&(0,ye.jsx)(yh,{status:o,guides:g,onReload:T}),a==="entries"&&(0,ye.jsx)(bh,{schemas:d,projects:o?.projects||[],providers:o?.providers||[],entries:y,guides:g,onReload:T}),a==="doctor"&&(0,ye.jsx)(hh,{status:o,entries:y,onReload:T})]}),(0,ye.jsx)(Pp,{position:"bottom-right"})]})}var _h=document.getElementById("root");_h&&(0,xh.createRoot)(_h).render((0,ye.jsx)(t2,{}));})();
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
