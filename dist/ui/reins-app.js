"use strict";(()=>{var kh=Object.create;var Ad=Object.defineProperty;var Ah=Object.getOwnPropertyDescriptor;var Mh=Object.getOwnPropertyNames;var Dh=Object.getPrototypeOf,Rh=Object.prototype.hasOwnProperty;var wa=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Bh=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Mh(t))!Rh.call(e,i)&&i!==a&&Ad(e,i,{get:()=>t[i],enumerable:!(n=Ah(t,i))||n.enumerable});return e};var j=(e,t,a)=>(a=e!=null?kh(Dh(e)):{},Bh(t||!e||!e.__esModule?Ad(a,"default",{value:e,enumerable:!0}):a,e));var Vd=wa(J=>{"use strict";var yc=Symbol.for("react.transitional.element"),Lh=Symbol.for("react.portal"),Uh=Symbol.for("react.fragment"),Hh=Symbol.for("react.strict_mode"),Gh=Symbol.for("react.profiler"),qh=Symbol.for("react.consumer"),jh=Symbol.for("react.context"),Yh=Symbol.for("react.forward_ref"),Xh=Symbol.for("react.suspense"),Vh=Symbol.for("react.memo"),Ld=Symbol.for("react.lazy"),Qh=Symbol.for("react.activity"),Kh=Symbol.for("react.view_transition"),Md=Symbol.iterator;function Zh(e){return e===null||typeof e!="object"?null:(e=Md&&e[Md]||e["@@iterator"],typeof e=="function"?e:null)}var Ud={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Hd=Object.assign,Gd={};function bi(e,t,a){this.props=e,this.context=t,this.refs=Gd,this.updater=a||Ud}bi.prototype.isReactComponent={};bi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};bi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function qd(){}qd.prototype=bi.prototype;function _c(e,t,a){this.props=e,this.context=t,this.refs=Gd,this.updater=a||Ud}var xc=_c.prototype=new qd;xc.constructor=_c;Hd(xc,bi.prototype);xc.isPureReactComponent=!0;var Dd=Array.isArray;function bc(){}var Oe={H:null,A:null,T:null,S:null},jd=Object.prototype.hasOwnProperty;function Sc(e,t,a){var n=a.ref;return{$$typeof:yc,type:e,key:t,ref:n!==void 0?n:null,props:a}}function Jh(e,t){return Sc(e.type,t,e.props)}function Tc(e){return typeof e=="object"&&e!==null&&e.$$typeof===yc}function Ih(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Rd=/\/+/g;function vc(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Ih(""+e.key):t.toString(36)}function Wh(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(bc,bc):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function vi(e,t,a,n,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(l){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case yc:case Lh:u=!0;break;case Ld:return u=e._init,vi(u(e._payload),t,a,n,i)}}if(u)return i=i(e),u=n===""?"."+vc(e,0):n,Dd(i)?(a="",u!=null&&(a=u.replace(Rd,"$&/")+"/"),vi(i,t,a,"",function(g){return g})):i!=null&&(Tc(i)&&(i=Jh(i,a+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(Rd,"$&/")+"/")+u)),t.push(i)),1;u=0;var o=n===""?".":n+":";if(Dd(e))for(var c=0;c<e.length;c++)n=e[c],l=o+vc(n,c),u+=vi(n,t,a,l,i);else if(c=Zh(e),typeof c=="function")for(e=c.call(e),c=0;!(n=e.next()).done;)n=n.value,l=o+vc(n,c++),u+=vi(n,t,a,l,i);else if(l==="object"){if(typeof e.then=="function")return vi(Wh(e),t,a,n,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return u}function Su(e,t,a){if(e==null)return e;var n=[],i=0;return vi(e,n,"","",function(l){return t.call(a,l,i++)}),n}function Fh(e){if(e._status===-1){var t=e._result,a=t();a.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var Bd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Yd(e){var t=Oe.T,a={};a.types=t!==null?t.types:null,Oe.T=a;try{var n=e(),i=Oe.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(bc,Bd)}catch(l){Bd(l)}finally{t!==null&&a.types!==null&&(t.types=a.types),Oe.T=t}}function Xd(e){var t=Oe.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else Yd(Xd.bind(null,e))}var $h={map:Su,forEach:function(e,t,a){Su(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Su(e,function(){t++}),t},toArray:function(e){return Su(e,function(t){return t})||[]},only:function(e){if(!Tc(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};J.Activity=Qh;J.Children=$h;J.Component=bi;J.Fragment=Uh;J.Profiler=Gh;J.PureComponent=_c;J.StrictMode=Hh;J.Suspense=Xh;J.ViewTransition=Kh;J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Oe;J.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Oe.H.useMemoCache(e)}};J.addTransitionType=Xd;J.cache=function(e){return function(){return e.apply(null,arguments)}};J.cacheSignal=function(){return null};J.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=Hd({},e.props),i=e.key;if(t!=null)for(l in t.key!==void 0&&(i=""+t.key),t)!jd.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(n[l]=t[l]);var l=arguments.length-2;if(l===1)n.children=a;else if(1<l){for(var u=Array(l),o=0;o<l;o++)u[o]=arguments[o+2];n.children=u}return Sc(e.type,i,n)};J.createContext=function(e){return e={$$typeof:jh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:qh,_context:e},e};J.createElement=function(e,t,a){var n,i={},l=null;if(t!=null)for(n in t.key!==void 0&&(l=""+t.key),t)jd.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=t[n]);var u=arguments.length-2;if(u===1)i.children=a;else if(1<u){for(var o=Array(u),c=0;c<u;c++)o[c]=arguments[c+2];i.children=o}if(e&&e.defaultProps)for(n in u=e.defaultProps,u)i[n]===void 0&&(i[n]=u[n]);return Sc(e,l,i)};J.createRef=function(){return{current:null}};J.forwardRef=function(e){return{$$typeof:Yh,render:e}};J.isValidElement=Tc;J.lazy=function(e){return{$$typeof:Ld,_payload:{_status:-1,_result:e},_init:Fh}};J.memo=function(e,t){return{$$typeof:Vh,type:e,compare:t===void 0?null:t}};J.startTransition=Yd;J.unstable_useCacheRefresh=function(){return Oe.H.useCacheRefresh()};J.use=function(e){return Oe.H.use(e)};J.useActionState=function(e,t,a){return Oe.H.useActionState(e,t,a)};J.useCallback=function(e,t){return Oe.H.useCallback(e,t)};J.useContext=function(e){return Oe.H.useContext(e)};J.useDebugValue=function(){};J.useDeferredValue=function(e,t){return Oe.H.useDeferredValue(e,t)};J.useEffect=function(e,t){return Oe.H.useEffect(e,t)};J.useEffectEvent=function(e){return Oe.H.useEffectEvent(e)};J.useId=function(){return Oe.H.useId()};J.useImperativeHandle=function(e,t,a){return Oe.H.useImperativeHandle(e,t,a)};J.useInsertionEffect=function(e,t){return Oe.H.useInsertionEffect(e,t)};J.useLayoutEffect=function(e,t){return Oe.H.useLayoutEffect(e,t)};J.useMemo=function(e,t){return Oe.H.useMemo(e,t)};J.useOptimistic=function(e,t){return Oe.H.useOptimistic(e,t)};J.useReducer=function(e,t,a){return Oe.H.useReducer(e,t,a)};J.useRef=function(e){return Oe.H.useRef(e)};J.useState=function(e){return Oe.H.useState(e)};J.useSyncExternalStore=function(e,t,a){return Oe.H.useSyncExternalStore(e,t,a)};J.useTransition=function(){return Oe.H.useTransition()};J.version="19.3.1"});var Qe=wa((h2,Qd)=>{"use strict";Qd.exports=Vd()});var tf=wa(Be=>{"use strict";function Nc(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,i=e[n];if(0<Tu(i,t))e[n]=t,e[a]=i,a=n;else break e}}function Ca(e){return e.length===0?null:e[0]}function Cu(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,i=e.length,l=i>>>1;n<l;){var u=2*(n+1)-1,o=e[u],c=u+1,g=e[c];if(0>Tu(o,a))c<i&&0>Tu(g,o)?(e[n]=g,e[c]=a,n=c):(e[n]=o,e[u]=a,n=u);else if(c<i&&0>Tu(g,a))e[n]=g,e[c]=a,n=c;else break e}}return t}function Tu(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}Be.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Kd=performance,Be.unstable_now=function(){return Kd.now()}):(wc=Date,Zd=wc.now(),Be.unstable_now=function(){return wc.now()-Zd});var Kd,wc,Zd,ja=[],ln=[],Ph=1,ea=null,ht=3,zc=!1,bl=!1,yl=!1,Oc=!1,Wd=typeof setTimeout=="function"?setTimeout:null,Fd=typeof clearTimeout=="function"?clearTimeout:null,Jd=typeof setImmediate<"u"?setImmediate:null;function wu(e){for(var t=Ca(ln);t!==null;){if(t.callback===null)Cu(ln);else if(t.startTime<=e)Cu(ln),t.sortIndex=t.expirationTime,Nc(ja,t);else break;t=Ca(ln)}}function kc(e){if(yl=!1,wu(e),!bl)if(Ca(ja)!==null)bl=!0,_i||(_i=!0,yi());else{var t=Ca(ln);t!==null&&Ac(kc,t.startTime-e)}}var _i=!1,_l=-1,$d=5,Pd=-1;function ef(){return Oc?!0:!(Be.unstable_now()-Pd<$d)}function Cc(){if(Oc=!1,_i){var e=Be.unstable_now();Pd=e;var t=!0;try{e:{bl=!1,yl&&(yl=!1,Fd(_l),_l=-1),zc=!0;var a=ht;try{t:{for(wu(e),ea=Ca(ja);ea!==null&&!(ea.expirationTime>e&&ef());){var n=ea.callback;if(typeof n=="function"){ea.callback=null,ht=ea.priorityLevel;var i=n(ea.expirationTime<=e);if(e=Be.unstable_now(),typeof i=="function"){ea.callback=i,wu(e),t=!0;break t}ea===Ca(ja)&&Cu(ja),wu(e)}else Cu(ja);ea=Ca(ja)}if(ea!==null)t=!0;else{var l=Ca(ln);l!==null&&Ac(kc,l.startTime-e),t=!1}}break e}finally{ea=null,ht=a,zc=!1}t=void 0}}finally{t?yi():_i=!1}}}var yi;typeof Jd=="function"?yi=function(){Jd(Cc)}:typeof MessageChannel<"u"?(Ec=new MessageChannel,Id=Ec.port2,Ec.port1.onmessage=Cc,yi=function(){Id.postMessage(null)}):yi=function(){Wd(Cc,0)};var Ec,Id;function Ac(e,t){_l=Wd(function(){e(Be.unstable_now())},t)}Be.unstable_IdlePriority=5;Be.unstable_ImmediatePriority=1;Be.unstable_LowPriority=4;Be.unstable_NormalPriority=3;Be.unstable_Profiling=null;Be.unstable_UserBlockingPriority=2;Be.unstable_cancelCallback=function(e){e.callback=null};Be.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$d=0<e?Math.floor(1e3/e):5};Be.unstable_getCurrentPriorityLevel=function(){return ht};Be.unstable_next=function(e){switch(ht){case 1:case 2:case 3:var t=3;break;default:t=ht}var a=ht;ht=t;try{return e()}finally{ht=a}};Be.unstable_requestPaint=function(){Oc=!0};Be.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=ht;ht=e;try{return t()}finally{ht=a}};Be.unstable_scheduleCallback=function(e,t,a){var n=Be.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,e={id:Ph++,callback:t,priorityLevel:e,startTime:a,expirationTime:i,sortIndex:-1},a>n?(e.sortIndex=a,Nc(ln,e),Ca(ja)===null&&e===Ca(ln)&&(yl?(Fd(_l),_l=-1):yl=!0,Ac(kc,a-n))):(e.sortIndex=i,Nc(ja,e),bl||zc||(bl=!0,_i||(_i=!0,yi()))),e};Be.unstable_shouldYield=ef;Be.unstable_wrapCallback=function(e){var t=ht;return function(){var a=ht;ht=t;try{return e.apply(this,arguments)}finally{ht=a}}}});var nf=wa((b2,af)=>{"use strict";af.exports=tf()});var of=wa(vt=>{"use strict";var ev=Qe();function uf(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function un(){}var xt={d:{f:un,r:function(){throw Error(uf(522))},D:un,C:un,L:un,m:un,X:un,S:un,M:un},p:0,findDOMNode:null},tv=Symbol.for("react.portal"),av=Symbol.for("react.recoverable"),lf=Symbol.for("react.optimistic_key");function nv(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:tv,key:n==null?null:n===lf?lf:""+n,children:e,containerInfo:t,implementation:a}}var xl=ev.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Eu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}vt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=xt;vt.browser=function(e){return{$$typeof:av,_reason:e}};vt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(uf(299));return nv(e,t,null,a)};vt.flushSync=function(e){var t=xl.T,a=xt.p;try{if(xl.T=null,xt.p=2,e)return e()}finally{xl.T=t,xt.p=a,xt.d.f()}};vt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,xt.d.C(e,t))};vt.prefetchDNS=function(e){typeof e=="string"&&xt.d.D(e)};vt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,n=Eu(a,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?xt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:l}):a==="script"&&xt.d.X(e,{crossOrigin:n,integrity:i,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};vt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=Eu(t.as,t.crossOrigin);xt.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&xt.d.M(e)};vt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,n=Eu(a,t.crossOrigin);xt.d.L(e,a,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};vt.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=Eu(t.as,t.crossOrigin);xt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else xt.d.m(e)};vt.requestFormReset=function(e){xt.d.r(e)};vt.unstable_batchedUpdates=function(e,t){return e(t)};vt.useFormState=function(e,t,a){return xl.H.useFormState(e,t,a)};vt.useFormStatus=function(){return xl.H.useHostTransitionStatus()};vt.version="19.3.1"});var rf=wa((_2,sf)=>{"use strict";function cf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cf)}catch(e){console.error(e)}}cf(),sf.exports=of()});var Wm=wa(cc=>{"use strict";var $e=nf(),I0=Qe(),iv=rf();function _(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function W0(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function cu(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function F0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function $0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function df(e){if(cu(e)!==e)throw Error(_(188))}function lv(e){var t=e.alternate;if(!t){if(t=cu(e),t===null)throw Error(_(188));return t!==e?null:e}for(var a=e,n=t;;){var i=a.return;if(i===null)break;var l=i.alternate;if(l===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===a)return df(i),e;if(l===n)return df(i),t;l=l.sibling}throw Error(_(188))}if(a.return!==n.return)a=i,n=l;else{for(var u=!1,o=i.child;o;){if(o===a){u=!0,a=i,n=l;break}if(o===n){u=!0,n=i,a=l;break}o=o.sibling}if(!u){for(o=l.child;o;){if(o===a){u=!0,a=l,n=i;break}if(o===n){u=!0,n=l,a=i;break}o=o.sibling}if(!u)throw Error(_(189))}}if(a.alternate!==n)throw Error(_(190))}if(a.tag!==3)throw Error(_(188));return a.stateNode.current===a?e:t}function P0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=P0(e),t!==null)return t;e=e.sibling}return null}function Dt(e,t,a,n,i,l){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,n,i,l)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Dt(e.child,t,a,n,i,l))return!0;e=e.sibling}return!1}function oi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function ff(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function eg(e){var t=[null,null],a=oi(e);return a===null||tg(t,e,a.child,{foundSelf:!1}),t}function tg(e,t,a,n){for(;a!==null;){if(a===t)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&tg(e,t,a.child,n))return!0;a=a.sibling}return!1}function Fe(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(_(559))}}var Ni=null,ss=null;function uv(e,t,a){return e===a?!0:e===t?(Ni=e,!0):!1}function ov(e,t,a){return e===a?(ss=e,!1):e===t?(ss!==null&&(Ni=e),!0):!1}function gf(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function rs(e,t,a){for(var n=0,i=e;i;i=a(i))n++;i=0;for(var l=t;l;l=a(l))i++;for(;0<n-i;)e=a(e),n--;for(;0<i-n;)t=a(t),i--;for(;n--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var Ee=Object.assign,cv=Symbol.for("react.element"),Nu=Symbol.for("react.transitional.element"),zl=Symbol.for("react.portal"),zi=Symbol.for("react.fragment"),ag=Symbol.for("react.strict_mode"),ds=Symbol.for("react.profiler"),ng=Symbol.for("react.consumer"),Aa=Symbol.for("react.context"),_r=Symbol.for("react.forward_ref"),fs=Symbol.for("react.suspense"),gs=Symbol.for("react.suspense_list"),xr=Symbol.for("react.memo"),rn=Symbol.for("react.lazy");Symbol.for("react.scope");var ps=Symbol.for("react.activity"),sv=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var rv=Symbol.for("react.memo_cache_sentinel"),ms=Symbol.for("react.view_transition"),dv=Symbol.for("react.recoverable"),pf=Symbol.iterator;function Sl(e){return e===null||typeof e!="object"?null:(e=pf&&e[pf]||e["@@iterator"],typeof e=="function"?e:null)}var fv=Symbol.for("react.client.reference");function hs(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===fv?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case zi:return"Fragment";case ds:return"Profiler";case ag:return"StrictMode";case fs:return"Suspense";case gs:return"SuspenseList";case ps:return"Activity";case ms:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case zl:return"Portal";case Aa:return e.displayName||"Context";case ng:return(e._context.displayName||"Context")+".Consumer";case _r:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xr:return t=e.displayName||null,t!==null?t:hs(e.type)||"Memo";case rn:t=e._payload,e=e._init;try{return hs(e(t))}catch{}}return null}var Ol=Array.isArray,Q=I0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,he=iv.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Jn={pending:!1,data:null,method:null,action:null},vs=[],Oi=-1;function Ha(e){return{current:e}}function rt(e){0>Oi||(e.current=vs[Oi],vs[Oi]=null,Oi--)}function Me(e,t){Oi++,vs[Oi]=e.current,e.current=t}var Ba=Ha(null),Kl=Ha(null),yn=Ha(null),po=Ha(null);function mo(e,t){switch(Me(yn,t),Me(Kl,e),Me(Ba,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?z0(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=z0(t),e=Cm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}rt(Ba),Me(Ba,e)}function Ii(){rt(Ba),rt(Kl),rt(yn)}function bs(e){var t=e.memoizedState;t!==null&&(ll._currentValue=t.memoizedState,Me(po,e)),t=Ba.current;var a=Cm(t,e.type);t!==a&&(Me(Kl,e),Me(Ba,a))}function ho(e){Kl.current===e&&(rt(Ba),rt(Kl)),po.current===e&&(rt(po),ll._currentValue=Jn)}var Mc,mf;function cn(e){if(Mc===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Mc=t&&t[1]||"",mf=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mc+e+mf}var Dc=!1;function Rc(e,t){if(!e||Dc)return"";Dc=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var f=function(){throw Error()};if(Object.defineProperty(f.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(f,[])}catch(y){var r=y}Reflect.construct(e,[],f)}else{try{f.call()}catch(y){r=y}f=!1;try{var m=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),f=!0,new e}finally{f&&(m!==void 0?Object.defineProperty(e.prototype,"props",m):delete e.prototype.props)}}}else{try{throw Error()}catch(y){r=y}(f=e())&&typeof f.catch=="function"&&f.catch(function(){})}}catch(y){if(y&&r&&typeof y.stack=="string")return[y.stack,r.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),u=l[0],o=l[1];if(u&&o){var c=u.split(`
`),g=o.split(`
`);for(i=n=0;n<c.length&&!c[n].includes("DetermineComponentFrameRoot");)n++;for(;i<g.length&&!g[i].includes("DetermineComponentFrameRoot");)i++;if(n===c.length||i===g.length)for(n=c.length-1,i=g.length-1;1<=n&&0<=i&&c[n]!==g[i];)i--;for(;1<=n&&0<=i;n--,i--)if(c[n]!==g[i]){if(n!==1||i!==1)do if(n--,i--,0>i||c[n]!==g[i]){var h=`
`+c[n].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=n&&0<=i);break}}}finally{Dc=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?cn(a):""}function gv(e,t){switch(e.tag){case 26:case 27:case 5:return cn(e.type);case 16:return cn("Lazy");case 13:return e.child!==t&&t!==null?cn("Suspense Fallback"):cn("Suspense");case 19:return cn("SuspenseList");case 0:case 15:return Rc(e.type,!1);case 11:return Rc(e.type.render,!1);case 1:return Rc(e.type,!0);case 31:return cn("Activity");case 30:return cn("ViewTransition");default:return""}}function hf(e){try{var t="",a=null;do t+=gv(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var ys=Object.prototype.hasOwnProperty,Sr=$e.unstable_scheduleCallback,Bc=$e.unstable_cancelCallback,pv=$e.unstable_shouldYield,mv=$e.unstable_requestPaint,Qt=$e.unstable_now,hv=$e.unstable_getCurrentPriorityLevel,ig=$e.unstable_ImmediatePriority,lg=$e.unstable_UserBlockingPriority,vo=$e.unstable_NormalPriority,vv=$e.unstable_LowPriority,ug=$e.unstable_IdlePriority,bv=$e.log,yv=$e.unstable_setDisableYieldValue,su=null,Kt=null;function gn(e){if(typeof bv=="function"&&yv(e),Kt&&typeof Kt.setStrictMode=="function")try{Kt.setStrictMode(su,e)}catch{}}var Zt=Math.clz32?Math.clz32:Sv,_v=Math.log,xv=Math.LN2;function Sv(e){return e>>>=0,e===0?32:31-(_v(e)/xv|0)|0}var zu=256,Ou=262144,ku=4194304;function Xn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Xo(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var i=0,l=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var o=n&134217727;return o!==0?(n=o&~l,n!==0?i=Xn(n):(u&=o,u!==0?i=Xn(u):a||(a=o&~e,a!==0&&(i=Xn(a))))):(o=n&~l,o!==0?i=Xn(o):u!==0?i=Xn(u):a||(a=n&~e,a!==0&&(i=Xn(a)))),i===0?0:t!==0&&t!==i&&(t&l)===0&&(l=i&-i,a=t&-t,l>=a||l===32&&(a&4194048)!==0)?t:i}function ru(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function og(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-Zt(a),i=1<<n;t|=e[n],a&=~i}return t}function Tv(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cg(){var e=ku;return ku<<=1,(ku&62914560)===0&&(ku=4194304),e}function Lc(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function du(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wv(e,t,a,n,i,l){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var o=e.entanglements,c=e.expirationTimes,g=e.hiddenUpdates;for(a=u&~a;0<a;){var h=31-Zt(a),f=1<<h;o[h]=0,c[h]=-1;var r=g[h];if(r!==null)for(g[h]=null,h=0;h<r.length;h++){var m=r[h];m!==null&&(m.lane&=-536870913)}a&=~f}n!==0&&sg(e,n,0),l!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=l&~(u&~t))}function sg(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-Zt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function rg(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-Zt(a),i=1<<n;i&t|e[n]&t&&(e[n]|=t),a&=~i}}function dg(e,t){var a=t&-t;return a=(a&42)!==0?1:Tr(a),(a&(e.suspendedLanes|t))!==0?0:a}function Tr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function wr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function fg(){var e=he.p;return e!==0?e:(e=window.event,e===void 0?32:Zm(e.type))}function vf(e,t){var a=he.p;try{return he.p=e,t()}finally{he.p=a}}var en=Math.random().toString(36).slice(2),ct="__reactFiber$"+en,Rt="__reactProps$"+en,cl="__reactContainer$"+en,bf="__reactEvents$"+en,Cv="__reactListeners$"+en,Ev="__reactHandles$"+en,yf="__reactResources$"+en,fu="__reactMarker$"+en,bo="__reactLoad$"+en;function Vo(e){delete e[ct],delete e[Rt],delete e[Cv],delete e[Ev]}function Kn(e){var t;if(t=e[ct])return t;for(var a=e.parentNode;a;){if(t=a[cl]||a[ct]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=L0(e);e!==null;){if(a=e[ct])return a;e=L0(e)}return t}e=a,a=e.parentNode}return null}function sl(e){if(e=e[ct]||e[cl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function kl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(_(33))}function Gi(e){var t=e[yf];return t||(t=e[yf]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function nt(e){e[fu]=!0}function gg(e){e[bo]=void 0}var pg=new Set,mg={};function ci(e,t){Wi(e,t),Wi(e+"Capture",t)}function Wi(e,t){for(mg[e]=t,e=0;e<t.length;e++)pg.add(t[e])}var Nv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),_f={},xf={};function zv(e){return ys.call(xf,e)?!0:ys.call(_f,e)?!1:Nv.test(e)?xf[e]=!0:(_f[e]=!0,!1)}var pe=!1;function Sf(){var e=pe;return pe=!1,e}function Ju(e,t,a){if(zv(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function Au(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Ya(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,n)}}function jt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function hg(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ov(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(u){a=""+u,l.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function _s(e){if(!e._valueTracker){var t=hg(e)?"checked":"value";e._valueTracker=Ov(e,t,""+e[t])}}function vg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=hg(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}var kv=/[\n"\\]/g;function la(e){return e.replace(kv,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function xs(e,t,a,n,i,l,u,o){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+jt(t)):e.value!==""+jt(t)&&(e.value=""+jt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?Uc(e,jt(e.value)):Uc(e,jt(t)):a!=null?Uc(e,jt(a)):n!=null&&e.removeAttribute("value"),i==null&&l!=null&&(e.defaultChecked=!!l),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+jt(o):e.removeAttribute("name")}function bg(e,t,a,n,i,l,u,o){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||a!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){_s(e);return}a=a!=null?""+jt(a):"",t=t!=null?""+jt(t):a,o||t===e.value||(e.value=t),e.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=o?e.checked:!!n,e.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),_s(e)}function Uc(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function qi(e,t,a,n){if(e=e.options,t){t={};for(var i=0;i<a.length;i++)t["$"+a[i]]=!0;for(a=0;a<e.length;a++)i=t.hasOwnProperty("$"+e[a].value),e[a].selected!==i&&(e[a].selected=i),i&&n&&(e[a].defaultSelected=!0)}else{for(a=""+jt(a),t=null,i=0;i<e.length;i++){if(e[i].value===a){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function yg(e,t,a){if(t!=null&&(t=""+jt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+jt(a):""}function _g(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(_(92));if(Ol(n)){if(1<n.length)throw Error(_(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=jt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),_s(e)}function Fi(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Av=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Tf(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Av.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function xg(e,t,a){if(t!=null&&typeof t!="object")throw Error(_(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="",pe=!0);for(var i in t)n=t[i],t.hasOwnProperty(i)&&a[i]!==n&&(Tf(e,i,n),pe=!0)}else for(var l in t)t.hasOwnProperty(l)&&Tf(e,l,t[l])}function Cr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Dv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Iu(e){return Dv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ma(){}var Ss=null;function Er(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ki=null,ji=null;function wf(e){var t=sl(e);if(t&&(e=t.stateNode)){var a=e[Rt]||null;e:switch(e=t.stateNode,t.type){case"input":if(xs(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+la(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var i=n[Rt]||null;if(!i)throw Error(_(90));xs(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&vg(n)}break e;case"textarea":yg(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&qi(e,!!a.multiple,t,!1)}}}var Hc=!1;function Sg(e,t,a){if(Hc)return e(t,a);Hc=!0;try{var n=e(t);return n}finally{if(Hc=!1,(ki!==null||ji!==null)&&(ic(),ki&&(t=ki,e=ji,ji=ki=null,wf(t),e)))for(t=0;t<e.length;t++)wf(e[t])}}function Zl(e,t){var a=e.stateNode;if(a===null)return null;var n=a[Rt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(_(231,t,typeof a));return a}var Ja=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ts=!1;if(Ja)try{xi={},Object.defineProperty(xi,"passive",{get:function(){Ts=!0}}),window.addEventListener("test",xi,xi),window.removeEventListener("test",xi,xi)}catch{Ts=!1}var xi,pn=null,Nr=null,Wu=null;function Tg(){if(Wu)return Wu;var e,t=Nr,a=t.length,n,i="value"in pn?pn.value:pn.textContent,l=i.length;for(e=0;e<a&&t[e]===i[e];e++);var u=a-e;for(n=1;n<=u&&t[a-n]===i[l-n];n++);return Wu=i.slice(e,1<n?1-n:void 0)}function Fu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Mu(){return!0}function Cf(){return!1}function Ct(e){function t(a,n,i,l,u){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=l,this.target=u,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(a=e[o],this[o]=a?a(l):l[o]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Mu:Cf,this.isPropagationStopped=Cf,this}return Ee(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Mu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Mu)},persist:function(){},isPersistent:Mu}),t}var Rn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qo=Ct(Rn),gu=Ee({},Rn,{view:0,detail:0}),Rv=Ct(gu),Gc,qc,Tl,Ko=Ee({},gu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Tl&&(Tl&&e.type==="mousemove"?(Gc=e.screenX-Tl.screenX,qc=e.screenY-Tl.screenY):qc=Gc=0,Tl=e),Gc)},movementY:function(e){return"movementY"in e?e.movementY:qc}}),Ef=Ct(Ko),Bv=Ee({},Ko,{dataTransfer:0}),Lv=Ct(Bv),Uv=Ee({},gu,{relatedTarget:0}),jc=Ct(Uv),Hv=Ee({},Rn,{animationName:0,elapsedTime:0,pseudoElement:0}),Gv=Ct(Hv),qv=Ee({},Rn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),jv=Ct(qv),Yv=Ee({},Rn,{data:0}),Nf=Ct(Yv),Xv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Qv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kv(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Qv[e])?!!t[e]:!1}function zr(){return Kv}var Zv=Ee({},gu,{key:function(e){if(e.key){var t=Xv[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Fu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Vv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zr,charCode:function(e){return e.type==="keypress"?Fu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Fu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Jv=Ct(Zv),Iv=Ee({},Ko,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zf=Ct(Iv),Wv=Ee({},Rn,{submitter:0}),Fv=Ct(Wv),$v=Ee({},gu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zr}),Pv=Ct($v),eb=Ee({},Rn,{propertyName:0,elapsedTime:0,pseudoElement:0}),tb=Ct(eb),ab=Ee({},Ko,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),nb=Ct(ab),ib=Ee({},Rn,{newState:0,oldState:0,source:0}),lb=Ct(ib),ub=[9,13,27,32],Or=Ja&&"CompositionEvent"in window,Dl=null;Ja&&"documentMode"in document&&(Dl=document.documentMode);var ob=Ja&&"TextEvent"in window&&!Dl,wg=Ja&&(!Or||Dl&&8<Dl&&11>=Dl),Of=" ",kf=!1;function Cg(e,t){switch(e){case"keyup":return ub.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Eg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ai=!1;function cb(e,t){switch(e){case"compositionend":return Eg(t);case"keypress":return t.which!==32?null:(kf=!0,Of);case"textInput":return e=t.data,e===Of&&kf?null:e;default:return null}}function sb(e,t){if(Ai)return e==="compositionend"||!Or&&Cg(e,t)?(e=Tg(),Wu=Nr=pn=null,Ai=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return wg&&t.locale!=="ko"?null:t.data;default:return null}}var rb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Af(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!rb[e.type]:t==="textarea"}function Ng(e,t,a,n){ki?ji?ji.push(n):ji=[n]:ki=n,t=qo(t,"onChange"),0<t.length&&(a=new Qo("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Rl=null,Jl=null;function db(e){Sm(e,0)}function Zo(e){var t=kl(e);if(vg(t))return e}function Mf(e,t){if(e==="change")return t}var zg=!1;Ja&&(Ja?(Ru="oninput"in document,Ru||(Yc=document.createElement("div"),Yc.setAttribute("oninput","return;"),Ru=typeof Yc.oninput=="function"),Du=Ru):Du=!1,zg=Du&&(!document.documentMode||9<document.documentMode));var Du,Ru,Yc;function Df(){Rl&&(Rl.detachEvent("onpropertychange",Og),Jl=Rl=null)}function Og(e){if(e.propertyName==="value"&&Zo(Jl)){var t=[];Ng(t,Jl,e,Er(e)),Sg(db,t)}}function fb(e,t,a){e==="focusin"?(Df(),Rl=t,Jl=a,Rl.attachEvent("onpropertychange",Og)):e==="focusout"&&Df()}function gb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zo(Jl)}function pb(e,t){if(e==="click")return Zo(t)}function mb(e,t){if(e==="input"||e==="change")return Zo(t)}function hb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var It=typeof Object.is=="function"?Object.is:hb;function Il(e,t){if(It(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!ys.call(t,i)||!It(e[i],t[i]))return!1}return!0}function ws(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Rf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Bf(e,t){var a=Rf(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Rf(a)}}function kg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?kg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ag(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ws(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=ws(e.document)}return t}function kr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var vb=Ja&&"documentMode"in document&&11>=document.documentMode,Mi=null,Cs=null,Bl=null,Es=!1;function Lf(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Es||Mi==null||Mi!==ws(n)||(n=Mi,"selectionStart"in n&&kr(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Bl&&Il(Bl,n)||(Bl=n,n=qo(Cs,"onSelect"),0<n.length&&(t=new Qo("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Mi)))}function jn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Di={animationend:jn("Animation","AnimationEnd"),animationiteration:jn("Animation","AnimationIteration"),animationstart:jn("Animation","AnimationStart"),transitionrun:jn("Transition","TransitionRun"),transitionstart:jn("Transition","TransitionStart"),transitioncancel:jn("Transition","TransitionCancel"),transitionend:jn("Transition","TransitionEnd")},Xc={},Mg={};Ja&&(Mg=document.createElement("div").style,"AnimationEvent"in window||(delete Di.animationend.animation,delete Di.animationiteration.animation,delete Di.animationstart.animation),"TransitionEvent"in window||delete Di.transitionend.transition);function si(e){if(Xc[e])return Xc[e];if(!Di[e])return e;var t=Di[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Mg)return Xc[e]=t[a];return e}var Dg=si("animationend"),Rg=si("animationiteration"),Bg=si("animationstart"),bb=si("transitionrun"),yb=si("transitionstart"),_b=si("transitioncancel"),Lg=si("transitionend"),Ug=new Map,Ns="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ns.push("scrollEnd");function _a(e,t){Ug.set(e,t),ci(t,[e])}var xb=0;function Ia(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ya.identifierPrefix;var a=xb++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function Uf(e){if(e==null||typeof e=="string")return e;var t=null,a=Ji;if(a!==null)for(var n=0;n<a.length;n++){var i=e[a[n]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function tn(e,t){return e=Uf(e),t=Uf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var yo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},aa=[],Ri=0,Ar=0;function Jo(){for(var e=Ri,t=Ar=Ri=0;t<e;){var a=aa[t];aa[t++]=null;var n=aa[t];aa[t++]=null;var i=aa[t];aa[t++]=null;var l=aa[t];if(aa[t++]=null,n!==null&&i!==null){var u=n.pending;u===null?i.next=i:(i.next=u.next,u.next=i),n.pending=i}l!==0&&Hg(a,i,l)}}function Io(e,t,a,n){aa[Ri++]=e,aa[Ri++]=t,aa[Ri++]=a,aa[Ri++]=n,Ar|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Mr(e,t,a,n){return Io(e,t,a,n),_o(e)}function ri(e,t){return Io(e,null,null,t),_o(e)}function Hg(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var i=!1,l=e.return;l!==null;)l.childLanes|=a,n=l.alternate,n!==null&&(n.childLanes|=a),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(i=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,i&&t!==null&&(i=31-Zt(a),e=l.hiddenUpdates,n=e[i],n===null?e[i]=[t]:n.push(t),t.lane=a|536870912),l):null}function _o(e){if(50<Ql)throw Ql=0,oo=null,Error(_(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Bi={};function Sb(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function At(e,t,a,n){return new Sb(e,t,a,n)}function Dr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ka(e,t){var a=e.alternate;return a===null?(a=At(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Gg(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function $u(e,t,a,n,i,l){var u=0;if(n=e,typeof n=="function")Dr(n)&&(u=1);else if(typeof n=="string")u=J1(e,a,Ba.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(n){case ps:return e=At(31,a,t,i),e.elementType=ps,e.lanes=l,e;case zi:return In(a.children,i,l,t);case ag:u=8,i|=24;break;case ds:return e=At(12,a,t,i|2),e.elementType=ds,e.lanes=l,e;case fs:return e=At(13,a,t,i),e.elementType=fs,e.lanes=l,e;case gs:return e=At(19,a,t,i),e.elementType=gs,e.lanes=l,e;case sv:case ms:return e=i|32,e=At(30,a,t,e),e.elementType=ms,e.lanes=l,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Aa:u=10;break e;case ng:u=9;break e;case _r:u=11;break e;case xr:u=14;break e;case rn:u=16,n=null;break e}u=29,a=Error(_(130,e===null?"null":typeof e,"")),n=null}return t=At(u,a,t,i),t.elementType=e,t.type=n,t.lanes=l,t}function In(e,t,a,n){return e=At(7,e,n,t),e.lanes=a,e}function Vc(e,t,a){return e=At(6,e,null,t),e.lanes=a,e}function qg(e){var t=At(18,null,null,0);return t.stateNode=e,t}function Qc(e,t,a){return t=At(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Hf=new WeakMap;function ua(e,t){if(typeof e=="object"&&e!==null){var a=Hf.get(e);return a!==void 0?a:(t={value:e,source:t,stack:hf(t)},Hf.set(e,t),t)}return{value:e,source:t,stack:hf(t)}}var Li=[],Ui=0,xo=null,Wl=0,na=[],ia=0,On=null,Da=1,Ra="";function Va(e,t){Li[Ui++]=Wl,Li[Ui++]=xo,xo=e,Wl=t}function jg(e,t,a){na[ia++]=Da,na[ia++]=Ra,na[ia++]=On,On=e;var n=Da;e=Ra;var i=32-Zt(n)-1;n&=~(1<<i),a+=1;var l=32-Zt(t)+i;if(30<l){var u=i-i%5;l=(n&(1<<u)-1).toString(32),n>>=u,i-=u,Da=1<<32-Zt(t)+i|a<<i|n,Ra=l+e}else Da=1<<l|a<<i|n,Ra=e}function Wo(e){e.return!==null&&(Va(e,1),jg(e,1,0))}function Rr(e){for(;e===xo;)xo=Li[--Ui],Li[Ui]=null,Wl=Li[--Ui],Li[Ui]=null;for(;e===On;)On=na[--ia],na[ia]=null,Ra=na[--ia],na[ia]=null,Da=na[--ia],na[ia]=null}function Yg(e,t){na[ia++]=Da,na[ia++]=Ra,na[ia++]=On,Da=t.id,Ra=t.overflow,On=e}var it=null,Ae=null,ae=!1,_n=null,oa=!1,zs=Error(_(519));function kn(e){var t=Error(_(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fl(ua(t,e)),zs}function Gf(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[ct]=e,t[Rt]=n,a){case"dialog":ie("cancel",t),ie("close",t);break;case"iframe":case"object":case"embed":ie("load",t);break;case"video":case"audio":for(a=0;a<tu.length;a++)ie(tu[a],t);break;case"source":ie("error",t);break;case"img":case"image":case"link":ie("error",t),ie("load",t);break;case"details":ie("toggle",t);break;case"input":ie("invalid",t),bg(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ie("invalid",t);break;case"textarea":ie("invalid",t),_g(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||wm(t.textContent,a)?(n.popover!=null&&(ie("beforetoggle",t),ie("toggle",t)),n.onScroll!=null&&ie("scroll",t),n.onScrollEnd!=null&&ie("scrollend",t),n.onClick!=null&&(t.onclick=Ma),t=!0):t=!1,t||kn(e,!0)}function So(e){for(it=e.return;it;)switch(it.tag){case 5:case 31:case 13:oa=!1;return;case 27:case 3:oa=!0;return;default:it=it.return}}function Si(e){if(e!==it)return!1;if(!ae)return So(e),ae=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||fr(e.type,e.memoizedProps)),a=!a),a&&Ae&&kn(e),So(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));Ae=B0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));Ae=B0(e)}else t===27?(t=Ae,Bn(e.type)?(e=hr,hr=null,Ae=e):Ae=t):Ae=it?ca(e.stateNode.nextSibling):null;return!0}function Pn(){Ae=it=null,ae=!1}function Kc(){var e=_n;return e!==null&&(Ot===null?Ot=e:Ot.push.apply(Ot,e),_n=null),e}function Fl(e){_n===null?_n=[e]:_n.push(e)}var Os=Ha(null),di=null,Qa=null;function mn(e,t,a){Me(Os,t._currentValue),t._currentValue=a}function Za(e){e._currentValue=Os.current,rt(Os)}function Pu(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function ks(e,t,a,n){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var l=i.dependencies;if(l!==null){var u=i.child;l=l.firstContext;e:for(;l!==null;){var o=l;l=i;for(var c=0;c<t.length;c++)if(o.context===t[c]){l.lanes|=a,o=l.alternate,o!==null&&(o.lanes|=a),Pu(l.return,a,e),n||(u=null);break e}l=o.next}}else if(i.tag===18){if(u=i.return,u===null)throw Error(_(341));u.lanes|=a,l=u.alternate,l!==null&&(l.lanes|=a),Pu(u,a,e),u=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,u=i.alternate,u!==null&&(u.lanes|=a),Pu(i.return,a,e),u=i.child,u=u!==null?u.sibling:null):u=i.child;if(u!==null)u.return=i;else for(u=i;u!==null;){if(u===e){u=null;break}if(i=u.sibling,i!==null){i.return=u.return,u=i;break}u=u.return}i=u}}function ei(e,t,a,n){e=null;for(var i=t,l=!1;i!==null;){if(!l){if((i.flags&524288)!==0)l=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var u=i.alternate;if(u===null)throw Error(_(387));if(u=u.memoizedProps,u!==null){var o=i.type;It(i.pendingProps.value,u.value)||(e!==null?e.push(o):e=[o])}}else if(i===po.current){if(u=i.alternate,u===null)throw Error(_(387));u.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(ll):e=[ll])}i=i.return}return e!==null&&ks(t,e,a,n),t.flags|=262144,e!==null}function To(e){for(e=e.firstContext;e!==null;){if(!It(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ti(e){di=e,Qa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function st(e){return Xg(di,e)}function Bu(e,t){return di===null&&ti(e),Xg(e,t)}function Xg(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Qa===null){if(e===null)throw Error(_(308));Qa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Qa=Qa.next=t;return a}var Tb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},wb=$e.unstable_scheduleCallback,Cb=$e.unstable_NormalPriority,Ze={$$typeof:Aa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Br(){return{controller:new Tb,data:new Map,refCount:0}}function pu(e){e.refCount--,e.refCount===0&&wb(Cb,function(){e.controller.abort()})}function qf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];a.indexOf(n)===-1&&a.push(n)}}}var Al=null;function Eb(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ll=null,As=0,ai=0,Yi=null;function Nb(e,t){if(Ll===null){var a=Ll=[];As=0,ai=sd(),Yi={status:"pending",value:void 0,then:function(n){a.push(n)}}}return As++,t.then(jf,jf),t}function jf(){if(--As===0&&(Al=null,Ll!==null)){Yi!==null&&(Yi.status="fulfilled");var e=Ll;Ll=null,ai=0,Yi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function zb(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<a.length;i++)(0,a[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var Yf=Q.S;Q.S=function(e,t){if(om=Qt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Nb(e,t),Al!==null)for(var a=al;a!==null;)qf(a,Al),a=a.next;if(a=e.types,a!==null){for(var n=al;n!==null;)qf(n,a),n=n.next;if(ai!==0){n=Al,n===null&&(n=Al=[]);for(var i=0;i<a.length;i++){var l=a[i];n.indexOf(l)===-1&&n.push(l)}}}Yf!==null&&Yf(e,t)};var Wn=Ha(null);function Lr(){var e=Wn.current;return e!==null?e:Ce.pooledCache}function eo(e,t){t===null?Me(Wn,Wn.current):Me(Wn,t.pool)}function Vg(){var e=Lr();return e===null?null:{parent:Ze._currentValue,pool:e}}var rl=Error(_(460)),Ur=Error(_(474)),Fo=Error(_(542)),wo={then:function(){}};function Xf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Qg(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Ma,Ma),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Qf(e),e===void 0&&!("reason"in t)?Error(_(600)):e;default:if(typeof t.status=="string")t.then(Ma,Ma);else{if(e=Ce,e!==null&&100<e.shellSuspendCounter)throw Error(_(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Qf(e),e}throw Fn=t,rl}}function Vn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fn=a,rl):a}}var Fn=null;function Vf(){if(Fn===null)throw Error(_(459));var e=Fn;return Fn=null,e}function Qf(e){if(e===rl||e===Fo)throw Error(_(483))}var Xi=null,$l=0;function Lu(e){var t=$l;return $l+=1,Xi===null&&(Xi=[]),Qg(Xi,e,t)}function on(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Uu(e,t){throw t.$$typeof===cv?Error(_(525)):(e=Object.prototype.toString.call(t),Error(_(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Kg(e){function t(d,s){if(e){var p=d.deletions;p===null?(d.deletions=[s],d.flags|=16):p.push(s)}}function a(d,s){if(!e)return null;for(;s!==null;)t(d,s),s=s.sibling;return null}function n(d){for(var s=new Map;d!==null;)d.key===null?s.set(d.index,d):s.set(d.key,d),d=d.sibling;return s}function i(d,s){return d=Ka(d,s),d.index=0,d.sibling=null,d}function l(d,s,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<s?(d.flags|=2,s):p):(d.flags|=134217730,s)):(d.flags|=1048576,s)}function u(d){return e&&d.alternate===null&&(d.flags|=134217730),d}function o(d,s,p,v){return s===null||s.tag!==6?(s=Vc(p,d.mode,v),s.return=d,s):(s=i(s,p),s.return=d,s)}function c(d,s,p,v){var x=p.type;return x===zi?(d=h(d,s,p.props.children,v,p.key),on(d,p),d):s!==null&&(s.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===rn&&Vn(x)===s.type)?(s=i(s,p.props),on(s,p),s.return=d,s):(s=$u(p.type,p.key,p.props,null,d.mode,v),on(s,p),s.return=d,s)}function g(d,s,p,v){return s===null||s.tag!==4||s.stateNode.containerInfo!==p.containerInfo||s.stateNode.implementation!==p.implementation?(s=Qc(p,d.mode,v),s.return=d,s):(s=i(s,p.children||[]),s.return=d,s)}function h(d,s,p,v,x){return s===null||s.tag!==7?(s=In(p,d.mode,v,x),s.return=d,s):(s=i(s,p),s.return=d,s)}function f(d,s,p){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return s=Vc(""+s,d.mode,p),s.return=d,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case Nu:return p=$u(s.type,s.key,s.props,null,d.mode,p),on(p,s),p.return=d,p;case zl:return s=Qc(s,d.mode,p),s.return=d,s;case rn:return s=Vn(s),f(d,s,p)}if(Ol(s)||Sl(s))return s=In(s,d.mode,p,null),s.return=d,s;if(typeof s.then=="function")return f(d,Lu(s),p);if(s.$$typeof===Aa)return f(d,Bu(d,s),p);Uu(d,s)}return null}function r(d,s,p,v){var x=s!==null?s.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return x!==null?null:o(d,s,""+p,v);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Nu:return p.key===x?c(d,s,p,v):null;case zl:return p.key===x?g(d,s,p,v):null;case rn:return p=Vn(p),r(d,s,p,v)}if(Ol(p)||Sl(p))return x!==null?null:h(d,s,p,v,null);if(typeof p.then=="function")return r(d,s,Lu(p),v);if(p.$$typeof===Aa)return r(d,s,Bu(d,p),v);Uu(d,p)}return null}function m(d,s,p,v,x){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return d=d.get(p)||null,o(s,d,""+v,x);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Nu:return d=d.get(v.key===null?p:v.key)||null,c(s,d,v,x);case zl:return d=d.get(v.key===null?p:v.key)||null,g(s,d,v,x);case rn:return v=Vn(v),m(d,s,p,v,x)}if(Ol(v)||Sl(v))return d=d.get(p)||null,h(s,d,v,x,null);if(typeof v.then=="function")return m(d,s,p,Lu(v),x);if(v.$$typeof===Aa)return m(d,s,p,Bu(s,v),x);Uu(s,v)}return null}function y(d,s,p,v){for(var x=null,b=null,S=s,O=s=0,B=null;S!==null&&O<p.length;O++){S.index>O?(B=S,S=null):B=S.sibling;var M=r(d,S,p[O],v);if(M===null){S===null&&(S=B);break}e&&S&&M.alternate===null&&t(d,S),s=l(M,s,O),b===null?x=M:b.sibling=M,b=M,S=B}if(O===p.length)return a(d,S),ae&&Va(d,O),x;if(S===null){for(;O<p.length;O++)S=f(d,p[O],v),S!==null&&(s=l(S,s,O),b===null?x=S:b.sibling=S,b=S);return ae&&Va(d,O),x}for(S=n(S);O<p.length;O++)B=m(S,d,O,p[O],v),B!==null&&(e&&(M=B.alternate,M!==null&&S.delete(M.key===null?O:M.key)),s=l(B,s,O),b===null?x=B:b.sibling=B,b=B);return e&&S.forEach(function(k){return t(d,k)}),ae&&Va(d,O),x}function w(d,s,p,v){if(p==null)throw Error(_(151));for(var x=null,b=null,S=s,O=s=0,B=null,M=p.next();S!==null&&!M.done;O++,M=p.next()){S.index>O?(B=S,S=null):B=S.sibling;var k=r(d,S,M.value,v);if(k===null){S===null&&(S=B);break}e&&S&&k.alternate===null&&t(d,S),s=l(k,s,O),b===null?x=k:b.sibling=k,b=k,S=B}if(M.done)return a(d,S),ae&&Va(d,O),x;if(S===null){for(;!M.done;O++,M=p.next())M=f(d,M.value,v),M!==null&&(s=l(M,s,O),b===null?x=M:b.sibling=M,b=M);return ae&&Va(d,O),x}for(S=n(S);!M.done;O++,M=p.next())M=m(S,d,O,M.value,v),M!==null&&(e&&(B=M.alternate,B!==null&&S.delete(B.key===null?O:B.key)),s=l(M,s,O),b===null?x=M:b.sibling=M,b=M);return e&&S.forEach(function(V){return t(d,V)}),ae&&Va(d,O),x}function E(d,s,p,v){if(typeof p=="object"&&p!==null&&p.type===zi&&p.key===null&&p.props.ref===void 0&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Nu:e:{for(var x=p.key;s!==null;){if(s.key===x){if(x=p.type,x===zi){if(s.tag===7){a(d,s.sibling),v=i(s,p.props.children),on(v,p),v.return=d,d=v;break e}}else if(s.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===rn&&Vn(x)===s.type){a(d,s.sibling),v=i(s,p.props),on(v,p),v.return=d,d=v;break e}a(d,s);break}else t(d,s);s=s.sibling}p.type===zi?(v=In(p.props.children,d.mode,v,p.key),on(v,p),v.return=d,d=v):(v=$u(p.type,p.key,p.props,null,d.mode,v),on(v,p),v.return=d,d=v)}return u(d);case zl:e:{for(x=p.key;s!==null;){if(s.key===x)if(s.tag===4&&s.stateNode.containerInfo===p.containerInfo&&s.stateNode.implementation===p.implementation){a(d,s.sibling),v=i(s,p.children||[]),v.return=d,d=v;break e}else{a(d,s);break}else t(d,s);s=s.sibling}v=Qc(p,d.mode,v),v.return=d,d=v}return u(d);case rn:return p=Vn(p),E(d,s,p,v)}if(Ol(p))return y(d,s,p,v);if(Sl(p)){if(x=Sl(p),typeof x!="function")throw Error(_(150));return p=x.call(p),w(d,s,p,v)}if(typeof p.then=="function")return E(d,s,Lu(p),v);if(p.$$typeof===Aa)return E(d,s,Bu(d,p),v);Uu(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,s!==null&&s.tag===6?(a(d,s.sibling),v=i(s,p),v.return=d,d=v):(a(d,s),v=Vc(p,d.mode,v),v.return=d,d=v),u(d)):a(d,s)}return function(d,s,p,v){try{$l=0;var x=E(d,s,p,v);return Xi=null,x}catch(S){if(S===rl||S===Fo)throw S;var b=At(29,S,null,d.mode);return b.lanes=v,b.return=d,b}finally{}}}var ni=Kg(!0),Zg=Kg(!1),dn=!1;function Hr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ms(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function xn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Sn(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(me&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=_o(e),Hg(e,null,a),t}return Io(e,n,t,a),_o(e)}function Ul(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,rg(e,a)}}function Zc(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};l===null?i=l=u:l=l.next=u,a=a.next}while(a!==null);l===null?i=l=t:l=l.next=t}else i=l=t;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Ds=!1;function Hl(){if(Ds){var e=Yi;if(e!==null)throw e}}function Gl(e,t,a,n){Ds=!1;var i=e.updateQueue;dn=!1;var l=i.firstBaseUpdate,u=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var c=o,g=c.next;c.next=null,u===null?l=g:u.next=g,u=c;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==u&&(o===null?h.firstBaseUpdate=g:o.next=g,h.lastBaseUpdate=c))}if(l!==null){var f=i.baseState;u=0,h=g=c=null,o=l;do{var r=o.lane&-536870913,m=r!==o.lane;if(m?(se&r)===r:(n&r)===r){r!==0&&r===ai&&(Ds=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var y=e,w=o;r=t;var E=a;switch(w.tag){case 1:if(y=w.payload,typeof y=="function"){f=y.call(E,f,r);break e}f=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=w.payload,r=typeof y=="function"?y.call(E,f,r):y,r==null)break e;f=Ee({},f,r);break e;case 2:dn=!0}}r=o.callback,r!==null&&(e.flags|=64,m&&(e.flags|=8192),m=i.callbacks,m===null?i.callbacks=[r]:m.push(r))}else m={lane:r,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(g=h=m,c=f):h=h.next=m,u|=r;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;m=o,o=m.next,m.next=null,i.lastBaseUpdate=m,i.shared.pending=null}}while(!0);h===null&&(c=f),i.baseState=c,i.firstBaseUpdate=g,i.lastBaseUpdate=h,l===null&&(i.shared.lanes=0),Dn|=u,e.lanes=u,e.memoizedState=f}}function Jg(e,t){if(typeof e!="function")throw Error(_(191,e));e.call(t)}function Ig(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Jg(a[e],t)}var An=Ha(null),Co=Ha(0);function Kf(e,t){e=Pa,Me(Co,e),Me(An,t),Pa=e|t.baseLanes}function Rs(){Me(Co,Pa),Me(An,An.current)}function Gr(){Pa=Co.current,rt(An),rt(Co)}var gt=Ha(null),bt=null;function Tn(e){var t=e.alternate;Me(dt,dt.current&1),Me(gt,e),bt===null&&(t===null||An.current!==null||t.memoizedState!==null)&&(bt=e)}function Bs(e){Me(dt,dt.current),Me(gt,e),bt===null&&(bt=e)}function Wg(e){e.tag===22?(Me(dt,dt.current),Me(gt,e),bt===null&&(bt=e)):wn()}function wn(){Me(dt,dt.current),Me(gt,gt.current)}function Yt(e){rt(gt),bt===e&&(bt=null),rt(dt)}var dt=Ha(0);function Pl(e,t){Me(gt,gt.current),Me(dt,t)}function qr(e){rt(dt),rt(gt),bt===e&&(bt=null)}function Eo(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||mr(a)||gd(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Wa=0,P=null,Te=null,Ke=null,No=!1,Vi=!1,ii=!1,zo=0,eu=0,Qi=null,Ob=0;function Ge(){throw Error(_(321))}function jr(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!It(e[a],t[a]))return!1;return!0}function Yr(e,t,a,n,i,l){return Wa=l,P=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Q.H=e===null||e.memoizedState===null?Np:zp,ii=!1,l=a(n,i),ii=!1,Vi&&(l=$g(t,a,n,i)),Fg(e),l}function Fg(e){Q.H=Oo;var t=Te!==null&&Te.next!==null;if(Wa=0,Ke=Te=P=null,No=!1,eu=0,Qi=null,t)throw Error(_(300));e===null||Je||(e=e.dependencies,e!==null&&To(e)&&(Je=!0))}function $g(e,t,a,n){P=e;var i=0;do{if(Vi&&(Qi=null),eu=0,Vi=!1,25<=i)throw Error(_(301));if(i+=1,Ke=Te=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}Q.H=Ub,l=t(a,n)}while(Vi);return l}function kb(){var e=Q.H,t=e.useState()[0];return t=typeof t.then=="function"?mu(t):t,e=e.useState()[0],(Te!==null?Te.memoizedState:null)!==e&&(P.flags|=1024),t}function Xr(){var e=zo!==0;return zo=0,e}function Vr(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Qr(e){if(No){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}No=!1}Wa=0,Ke=Te=P=null,Vi=!1,eu=zo=0,Qi=null}function wt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ke===null?P.memoizedState=Ke=e:Ke=Ke.next=e,Ke}function Xe(){if(Te===null){var e=P.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Ke===null?P.memoizedState:Ke.next;if(t!==null)Ke=t,Te=e;else{if(e===null)throw P.alternate===null?Error(_(467)):Error(_(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Ke===null?P.memoizedState=Ke=e:Ke=Ke.next=e}return Ke}function $o(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mu(e){var t=eu;return eu+=1,Qi===null&&(Qi=[]),e=Qg(Qi,e,t),t=P,(Ke===null?t.memoizedState:Ke.next)===null&&(t=t.alternate,Q.H=t===null||t.memoizedState===null?Np:zp),e}function Po(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return mu(e);if(e.$$typeof===dv)return;if(e.$$typeof===Aa)return st(e)}throw Error(_(438,String(e)))}function Kr(e){var t=null,a=P.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=P.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=$o(),P.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=rv;return t.index++,a}function Fa(e,t){return typeof t=="function"?t(e):t}function to(e){var t=Xe();return Zr(t,Te,e)}function Zr(e,t,a){var n=e.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=a;var i=e.baseQueue,l=n.pending;if(l!==null){if(i!==null){var u=i.next;i.next=l.next,l.next=u}t.baseQueue=i=l,n.pending=null}if(l=e.baseState,i===null)e.memoizedState=l;else{t=i.next;var o=u=null,c=null,g=t,h=!1;do{var f=g.lane&-536870913;if(f!==g.lane?(se&f)===f:(Wa&f)===f){var r=g.revertLane;if(r===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),f===ai&&(h=!0);else if((Wa&r)===r){g=g.next,r===ai&&(h=!0);continue}else f={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},c===null?(o=c=f,u=l):c=c.next=f,P.lanes|=r,Dn|=r;f=g.action,ii&&a(l,f),l=g.hasEagerState?g.eagerState:a(l,f)}else r={lane:f,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},c===null?(o=c=r,u=l):c=c.next=r,P.lanes|=f,Dn|=f;g=g.next}while(g!==null&&g!==t);if(c===null?u=l:c.next=o,!It(l,e.memoizedState)&&(Je=!0,h&&(a=Yi,a!==null)))throw a;e.memoizedState=l,e.baseState=u,e.baseQueue=c,n.lastRenderedState=l}return i===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Jc(e){var t=Xe(),a=t.queue;if(a===null)throw Error(_(311));a.lastRenderedReducer=e;var n=a.dispatch,i=a.pending,l=t.memoizedState;if(i!==null){a.pending=null;var u=i=i.next;do l=e(l,u.action),u=u.next;while(u!==i);It(l,t.memoizedState)||(Je=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function Pg(e,t,a){var n=P,i=Xe(),l=ae;if(l){if(a===void 0)throw Error(_(407));a=a()}else a=t();var u=!It((Te||i).memoizedState,a);if(u&&(i.memoizedState=a,Je=!0),i=i.queue,Jr(ap.bind(null,n,i,e),[e]),e=i.getSnapshot!==t||u||Ke!==null&&(Ke.memoizedState.tag&1)!==0,$i(e?9:8,{destroy:void 0},tp.bind(null,n,i,a,t),null),e){if(n.flags|=2048,Ce===null)throw Error(_(349));l||(Wa&127)!==0||ep(n,t,a)}return a}function ep(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=P.updateQueue,t===null?(t=$o(),P.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function tp(e,t,a,n){t.value=a,t.getSnapshot=n,np(t)&&ip(e)}function ap(e,t,a){return a(function(){np(t)&&ip(e)})}function np(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!It(e,a)}catch{return!0}}function ip(e){var t=ri(e,2);t!==null&&Mt(t,e,2)}function Ls(e){var t=wt();if(typeof e=="function"){var a=e;if(e=a(),ii){gn(!0);try{a()}finally{gn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fa,lastRenderedState:e},t}function lp(e,t,a,n){return e.baseState=a,Zr(e,Te,typeof n=="function"?n:Fa)}function Ab(e,t,a,n,i){if(tc(e))throw Error(_(485));if(e=t.action,e!==null){var l={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){l.listeners.push(u)}};Q.T!==null?a(!0):l.isTransition=!1,n(l),a=t.pending,a===null?(l.next=t.pending=l,up(t,l)):(l.next=a.next,t.pending=a.next=l)}}function up(e,t){var a=t.action,n=t.payload,i=e.state;if(t.isTransition){var l=Q.T,u={};u.types=l!==null?l.types:null,Q.T=u;try{var o=a(i,n),c=Q.S;c!==null&&c(u,o),Zf(e,t,o)}catch(g){Us(e,t,g)}finally{l!==null&&u.types!==null&&(l.types=u.types),Q.T=l}}else try{l=a(i,n),Zf(e,t,l)}catch(g){Us(e,t,g)}}function Zf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Jf(e,t,n)},function(n){return Us(e,t,n)}):Jf(e,t,a)}function Jf(e,t,a){t.status="fulfilled",t.value=a,op(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,up(e,a)))}function Us(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,op(t),t=t.next;while(t!==n)}e.action=null}function op(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function cp(e,t){return t}function If(e,t){if(ae){var a=Ce.formState;if(a!==null){e:{var n=P;if(ae){if(Ae){t:{for(var i=Ae,l=oa;i.nodeType!==8;){if(!l){i=null;break t}if(i=ca(i.nextSibling),i===null){i=null;break t}}l=i.data,i=l==="F!"||l==="F"?i:null}if(i){Ae=ca(i.nextSibling),n=i.data==="F!";break e}}kn(n)}n=!1}n&&(t=a[0])}}return a=wt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cp,lastRenderedState:t},a.queue=n,a=wp.bind(null,P,n),n.dispatch=a,n=Ls(!1),l=$r.bind(null,P,!1,n.queue),n=wt(),i={state:t,dispatch:null,action:e,pending:null},n.queue=i,a=Ab.bind(null,P,i,l,a),i.dispatch=a,n.memoizedState=e,[t,a,!1]}function Wf(e){var t=Xe();return sp(t,Te,e)}function sp(e,t,a){if(t=Zr(e,t,cp)[0],e=to(Fa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=mu(t)}catch(u){throw u===rl?Fo:u}else n=t;t=Xe();var i=t.queue,l=i.dispatch;return a!==t.memoizedState&&(P.flags|=2048,$i(9,{destroy:void 0},Mb.bind(null,i,a),null)),[n,l,e]}function Mb(e,t){e.action=t}function Ff(e){var t=Xe(),a=Te;if(a!==null)return sp(t,a,e);Xe(),t=t.memoizedState,a=Xe();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function $i(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=P.updateQueue,t===null&&(t=$o(),P.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function rp(){return Xe().memoizedState}function ao(e,t,a,n){var i=wt();P.flags|=e,i.memoizedState=$i(1|t,{destroy:void 0},a,n===void 0?null:n)}function ec(e,t,a,n){var i=Xe();n=n===void 0?null:n;var l=i.memoizedState.inst;Te!==null&&n!==null&&jr(n,Te.memoizedState.deps)?i.memoizedState=$i(t,l,a,n):(P.flags|=e,i.memoizedState=$i(1|t,l,a,n))}function $f(e,t){ao(8390656,8,e,t)}function Jr(e,t){ec(2048,8,e,t)}function Db(e){P.flags|=4;var t=P.updateQueue;if(t===null)t=$o(),P.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function dp(e){var t=Xe().memoizedState;return Db({ref:t,nextImpl:e}),function(){if((me&2)!==0)throw Error(_(440));return t.impl.apply(void 0,arguments)}}function fp(e,t){return ec(4,2,e,t)}function gp(e,t){return ec(4,4,e,t)}function pp(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function mp(e,t,a){a=a!=null?a.concat([e]):null,ec(4,4,pp.bind(null,t,e),a)}function Ir(){}function hp(e,t){var a=Xe();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&jr(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function vp(e,t){var a=Xe();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&jr(t,n[1]))return n[0];if(n=e(),ii){gn(!0);try{e()}finally{gn(!1)}}return a.memoizedState=[n,t],n}function Wr(e,t,a){return a===void 0||(Wa&1073741824)!==0&&(se&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=sm(),P.lanes|=e,Dn|=e,a)}function bp(e,t,a,n){return It(a,t)?a:An.current!==null?(e=Wr(e,a,n),It(e,t)||(Je=!0),e):(Wa&106)===0||(Wa&1073741824)!==0&&(se&261930)===0?(Je=!0,e.memoizedState=a):(e=sm(),P.lanes|=e,Dn|=e,t)}function yp(e,t,a,n,i){var l=he.p;he.p=l!==0&&8>l?l:8;var u=Q.T,o={};o.types=u!==null?u.types:null,Q.T=o,$r(e,!1,t,a);try{var c=i(),g=Q.S;if(g!==null&&g(o,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var h=zb(c,n);ql(e,t,h,Jt(e))}else ql(e,t,n,Jt(e))}catch(f){ql(e,t,{then:function(){},status:"rejected",reason:f},Jt())}finally{he.p=l,u!==null&&o.types!==null&&(u.types=o.types),Q.T=u}}function Rb(){}function Hs(e,t,a,n){if(e.tag!==5)throw Error(_(476));var i=_p(e).queue;yp(e,i,t,Jn,a===null?Rb:function(){return xp(e),a(n)})}function _p(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Jn,baseState:Jn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fa,lastRenderedState:Jn},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fa,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function xp(e){var t=_p(e);t.next===null&&(t=e.alternate.memoizedState),ql(e,t.next.queue,{},Jt())}function Fr(){return st(ll)}function Sp(){return Xe().memoizedState}function Tp(){return Xe().memoizedState}function Bb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Jt();e=xn(a);var n=Sn(t,e,a);n!==null&&(Mt(n,t,a),Ul(n,t,a)),t={cache:Br()},e.payload=t;return}t=t.return}}function Lb(e,t,a){var n=Jt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},tc(e)?Cp(t,a):(a=Mr(e,t,a,n),a!==null&&(Mt(a,e,n),Ep(a,t,n)))}function wp(e,t,a){var n=Jt();ql(e,t,a,n)}function ql(e,t,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(tc(e))Cp(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var u=t.lastRenderedState,o=l(u,a);if(i.hasEagerState=!0,i.eagerState=o,It(o,u))return Io(e,t,i,0),Ce===null&&Jo(),!1}catch{}finally{}if(a=Mr(e,t,i,n),a!==null)return Mt(a,e,n),Ep(a,t,n),!0}return!1}function $r(e,t,a,n){if(n={lane:2,revertLane:sd(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},tc(e)){if(t)throw Error(_(479))}else t=Mr(e,a,n,2),t!==null&&Mt(t,e,2)}function tc(e){var t=e.alternate;return e===P||t!==null&&t===P}function Cp(e,t){Vi=No=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Ep(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,rg(e,a)}}var Oo={readContext:st,use:Po,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useLayoutEffect:Ge,useInsertionEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useSyncExternalStore:Ge,useId:Ge,useHostTransitionStatus:Ge,useFormState:Ge,useActionState:Ge,useOptimistic:Ge,useMemoCache:Ge,useCacheRefresh:Ge,useEffectEvent:Ge},Np={readContext:st,use:Po,useCallback:function(e,t){return wt().memoizedState=[e,t===void 0?null:t],e},useContext:st,useEffect:$f,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,ao(4194308,4,pp.bind(null,t,e),a)},useLayoutEffect:function(e,t){return ao(4194308,4,e,t)},useInsertionEffect:function(e,t){ao(4,2,e,t)},useMemo:function(e,t){var a=wt();t=t===void 0?null:t;var n=e();if(ii){gn(!0);try{e()}finally{gn(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=wt();if(a!==void 0){var i=a(t);if(ii){gn(!0);try{a(t)}finally{gn(!1)}}}else i=t;return n.memoizedState=n.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},n.queue=e,e=e.dispatch=Lb.bind(null,P,e),[n.memoizedState,e]},useRef:function(e){var t=wt();return e={current:e},t.memoizedState=e},useState:function(e){e=Ls(e);var t=e.queue,a=wp.bind(null,P,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Ir,useDeferredValue:function(e,t){var a=wt();return Wr(a,e,t)},useTransition:function(){var e=Ls(!1);return e=yp.bind(null,P,e.queue,!0,!1),wt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=P,i=wt();if(ae){if(a===void 0)throw Error(_(407));a=a()}else{if(a=t(),Ce===null)throw Error(_(349));(se&127)!==0||ep(n,t,a)}i.memoizedState=a;var l={value:a,getSnapshot:t};return i.queue=l,$f(ap.bind(null,n,l,e),[e]),n.flags|=2048,$i(9,{destroy:void 0},tp.bind(null,n,l,a,t),null),a},useId:function(){var e=wt(),t=Ce.identifierPrefix;if(ae){var a=Ra,n=Da;a=(n&~(1<<32-Zt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=zo++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Ob++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Fr,useFormState:If,useActionState:If,useOptimistic:function(e){var t=wt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=$r.bind(null,P,!0,a),a.dispatch=t,[e,t]},useMemoCache:Kr,useCacheRefresh:function(){return wt().memoizedState=Bb.bind(null,P)},useEffectEvent:function(e){var t=wt(),a={impl:e};return t.memoizedState=a,function(){if((me&2)!==0)throw Error(_(440));return a.impl.apply(void 0,arguments)}}},zp={readContext:st,use:Po,useCallback:hp,useContext:st,useEffect:Jr,useImperativeHandle:mp,useInsertionEffect:fp,useLayoutEffect:gp,useMemo:vp,useReducer:to,useRef:rp,useState:function(){return to(Fa)},useDebugValue:Ir,useDeferredValue:function(e,t){var a=Xe();return bp(a,Te.memoizedState,e,t)},useTransition:function(){var e=to(Fa)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:mu(e),t]},useSyncExternalStore:Pg,useId:Sp,useHostTransitionStatus:Fr,useFormState:Wf,useActionState:Wf,useOptimistic:function(e,t){var a=Xe();return lp(a,Te,e,t)},useMemoCache:Kr,useCacheRefresh:Tp,useEffectEvent:dp},Ub={readContext:st,use:Po,useCallback:hp,useContext:st,useEffect:Jr,useImperativeHandle:mp,useInsertionEffect:fp,useLayoutEffect:gp,useMemo:vp,useReducer:Jc,useRef:rp,useState:function(){return Jc(Fa)},useDebugValue:Ir,useDeferredValue:function(e,t){var a=Xe();return Te===null?Wr(a,e,t):bp(a,Te.memoizedState,e,t)},useTransition:function(){var e=Jc(Fa)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:mu(e),t]},useSyncExternalStore:Pg,useId:Sp,useHostTransitionStatus:Fr,useFormState:Ff,useActionState:Ff,useOptimistic:function(e,t){var a=Xe();return Te!==null?lp(a,Te,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Kr,useCacheRefresh:Tp,useEffectEvent:dp};function Ic(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:Ee({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Gs={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Jt(),i=xn(n);i.payload=t,a!=null&&(i.callback=a),t=Sn(e,i,n),t!==null&&(Mt(t,e,n),Ul(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Jt(),i=xn(n);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=Sn(e,i,n),t!==null&&(Mt(t,e,n),Ul(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Jt(),n=xn(a);n.tag=2,t!=null&&(n.callback=t),t=Sn(e,n,a),t!==null&&(Mt(t,e,a),Ul(t,e,a))}};function Pf(e,t,a,n,i,l,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,u):t.prototype&&t.prototype.isPureReactComponent?!Il(a,n)||!Il(i,l):!0}function e0(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Gs.enqueueReplaceState(t,t.state,null)}function li(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=Ee({},a));for(var i in e)a[i]===void 0&&(a[i]=e[i])}return a}function Op(e){yo(e)}function kp(e){console.error(e)}function Ap(e){yo(e)}function ko(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function t0(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function qs(e,t,a){return a=xn(a),a.tag=3,a.payload={element:null},a.callback=function(){ko(e,t)},a}function Mp(e){return e=xn(e),e.tag=3,e}function Dp(e,t,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var l=n.value;e.payload=function(){return i(l)},e.callback=function(){t0(t,a,n)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){t0(t,a,n),typeof i!="function"&&(Cn===null?Cn=new Set([this]):Cn.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function Hb(e,t,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&ei(t,a,i,!0),a=gt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return bt===null?Ho():a.alternate===null&&qe===0&&(qe=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===wo?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),as(e,n,i)),!1;case 22:return a.flags|=65536,n===wo?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),as(e,n,i)),!1}throw Error(_(435,a.tag))}return as(e,n,i),Ho(),!1}if(ae)return t=gt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==zs&&(e=Error(_(422),{cause:n}),Fl(ua(e,a)))):(n!==zs&&(t=Error(_(423),{cause:n}),Fl(ua(t,a))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,n=ua(n,a),i=qs(e.stateNode,n,i),Zc(e,i),qe!==4&&(qe=2)),!1;var l=Error(_(520),{cause:n});if(l=ua(l,a),Vl===null?Vl=[l]:Vl.push(l),qe!==4&&(qe=2),t===null)return!0;n=ua(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=i&-i,a.lanes|=e,e=qs(a.stateNode,n,e),Zc(a,e),!1;case 1:if(t=a.type,l=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(Cn===null||!Cn.has(l))))return a.flags|=65536,i&=-i,a.lanes|=i,i=Mp(i),Dp(i,e,a,n),Zc(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Pr=Error(_(461)),Je=!1;function We(e,t,a,n){t.child=e===null?Zg(t,null,a,n):ni(t,e.child,a,n)}function a0(e,t,a,n,i){a=a.render;var l=t.ref;if("ref"in n){var u={};for(var o in n)o!=="ref"&&(u[o]=n[o])}else u=n;return ti(t),n=Yr(e,t,a,u,l,i),o=Xr(),e!==null&&!Je?(Vr(e,t,i),$a(e,t,i)):(ae&&o&&Wo(t),t.flags|=1,We(e,t,n,i),t.child)}function n0(e,t,a,n,i){if(e===null){var l=a.type;return typeof l=="function"&&!Dr(l)&&l.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=l,Rp(e,t,l,n,i)):(e=$u(a.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!td(e,i)){var u=l.memoizedProps;if(a=a.compare,a=a!==null?a:Il,a(u,n)&&e.ref===t.ref)return $a(e,t,i)}return t.flags|=1,e=Ka(l,n),e.ref=t.ref,e.return=t,t.child=e}function Rp(e,t,a,n,i){if(e!==null){var l=e.memoizedProps;if(Il(l,n)&&e.ref===t.ref)if(Je=!1,t.pendingProps=n=l,td(e,i))(e.flags&131072)!==0&&(Je=!0);else return t.lanes=e.lanes,$a(e,t,i)}return js(e,t,a,n,i)}function Bp(e,t,a,n){var i=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|a:a,e!==null){for(n=t.child=e.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~l}else n=0,t.child=null;return i0(e,t,l,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&eo(t,l!==null?l.cachePool:null),l!==null?Kf(t,l):Rs(),Wg(t);else return n=t.lanes=536870912,i0(e,t,l!==null?l.baseLanes|a:a,a,n)}else l!==null?(eo(t,l.cachePool),Kf(t,l),wn(),t.memoizedState=null):(e!==null&&eo(t,null),Rs(),wn());return We(e,t,i,a),t.child}function jl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function i0(e,t,a,n,i){var l=Lr();return l=l===null?null:{parent:Ze._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&eo(t,null),Rs(),Wg(t),e!==null&&ei(e,t,n,!0),t.childLanes=i,null}function no(e,t){return t=ac({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function l0(e,t,a){return ni(t,e.child,null,a),e=no(t,t.pendingProps),e.flags|=2,Yt(t),t.memoizedState=null,e}function Gb(e,t,a){var n=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ae){if(n.mode==="hidden")return e=no(t,n),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},jl(null,e);if(Bs(t),(e=Ae)?(e=Bm(e,oa),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:On!==null?{id:Da,overflow:Ra}:null,retryLane:536870912,hydrationErrors:null},a=qg(e),a.return=t,t.child=a,it=t,Ae=null)):e=null,e===null)throw kn(t);return t.lanes=536870912,null}return no(t,n)}var l=e.memoizedState;if(l!==null){var u=l.dehydrated;if(Bs(t),i)if(t.flags&256)t.flags&=-257,t=l0(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(_(558));else if(Je||ei(e,t,a,!1),i=(a&e.childLanes)!==0,Je||i){if(An.current===null){if(n=Ce,n!==null&&(u=dg(n,a),u!==0&&u!==l.retryLane))throw l.retryLane=u,ri(e,u),Mt(n,e,u),Pr;Ho()}t=l0(e,t,a)}else e=l.treeContext,Ae=ca(u.nextSibling),it=t,ae=!0,_n=null,oa=!1,e!==null&&Yg(t,e),t=no(t,n),t.flags|=134221824;return t}return e=Ka(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function wi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(_(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function js(e,t,a,n,i){return ti(t),a=Yr(e,t,a,n,void 0,i),n=Xr(),e!==null&&!Je?(Vr(e,t,i),$a(e,t,i)):(ae&&n&&Wo(t),t.flags|=1,We(e,t,a,i),t.child)}function u0(e,t,a,n,i,l){return ti(t),t.updateQueue=null,a=$g(t,n,a,i),Fg(e),n=Xr(),e!==null&&!Je?(Vr(e,t,l),$a(e,t,l)):(ae&&n&&Wo(t),t.flags|=1,We(e,t,a,l),t.child)}function o0(e,t,a,n,i){if(ti(t),t.stateNode===null){var l=Bi,u=a.contextType;typeof u=="object"&&u!==null&&(l=st(u)),l=new a(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Gs,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},Hr(t),u=a.contextType,l.context=typeof u=="object"&&u!==null?st(u):Bi,l.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(Ic(t,a,u,n),l.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(u=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),u!==l.state&&Gs.enqueueReplaceState(l,l.state,null),Gl(t,n,l,i),Hl(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var o=t.memoizedProps,c=li(a,o);l.props=c;var g=l.context,h=a.contextType;u=Bi,typeof h=="object"&&h!==null&&(u=st(h));var f=a.getDerivedStateFromProps;h=typeof f=="function"||typeof l.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(o||g!==u)&&e0(t,l,n,u),dn=!1;var r=t.memoizedState;l.state=r,Gl(t,n,l,i),Hl(),g=t.memoizedState,o||r!==g||dn?(typeof f=="function"&&(Ic(t,a,f,n),g=t.memoizedState),(c=dn||Pf(t,a,c,n,r,g,u))?(h||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=g),l.props=n,l.state=g,l.context=u,n=c):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,Ms(e,t),u=t.memoizedProps,h=li(a,u),l.props=h,f=t.pendingProps,r=l.context,g=a.contextType,c=Bi,typeof g=="object"&&g!==null&&(c=st(g)),o=a.getDerivedStateFromProps,(g=typeof o=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u!==f||r!==c)&&e0(t,l,n,c),dn=!1,r=t.memoizedState,l.state=r,Gl(t,n,l,i),Hl();var m=t.memoizedState;u!==f||r!==m||dn||e!==null&&e.dependencies!==null&&To(e.dependencies)?(typeof o=="function"&&(Ic(t,a,o,n),m=t.memoizedState),(h=dn||Pf(t,a,h,n,r,m,c)||e!==null&&e.dependencies!==null&&To(e.dependencies))?(g||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,m,c),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,m,c)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&r===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&r===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=m),l.props=n,l.state=m,l.context=c,n=h):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&r===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&r===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,wi(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=ni(t,e.child,null,i),t.child=ni(t,null,a,i)):We(e,t,a,i),t.memoizedState=l.state,e=t.child):e=$a(e,t,i),e}function c0(e,t,a,n){return Pn(),t.flags|=256,We(e,t,a,n),t.child}var Ys={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xs(e){return{baseLanes:e,cachePool:Vg()}}function Vs(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Vt),e}function Lp(e,t,a){var n=t.pendingProps,i=!1,l=(t.flags&128)!==0,u;if((u=l)||(u=e!==null&&e.memoizedState===null?!1:(dt.current&2)!==0),u&&(i=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(ae){if(i?Tn(t):wn(),(e=Ae)?(e=Bm(e,oa),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:On!==null?{id:Da,overflow:Ra}:null,retryLane:536870912,hydrationErrors:null},a=qg(e),a.return=t,t.child=a,it=t,Ae=null)):e=null,e===null)throw kn(t);return gd(e)?t.lanes=32:t.lanes=536870912,null}return l=n.children,n=n.fallback,i?(wn(),i=t.mode,l=ac({mode:"hidden",children:l},i),n=In(n,i,a,null),l.return=t,n.return=t,l.sibling=n,t.child=l,n=t.child,n.memoizedState=Xs(a),n.childLanes=Vs(e,u,a),t.memoizedState=Ys,jl(null,n)):(Tn(t),ed(t,l))}var o=e.memoizedState;if(o!==null){var c=o.dehydrated;if(c!==null)return qb(e,t,l,u,n,c,o,a)}return i?(wn(),i=n.fallback,l=t.mode,o=e.child,c=o.sibling,n=Ka(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,c!==null?i=Ka(c,i):(i=In(i,l,a,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,jl(null,n),n=t.child,i=e.child.memoizedState,i===null?i=Xs(a):(l=i.cachePool,l!==null?(o=Ze._currentValue,l=l.parent!==o?{parent:o,pool:o}:l):l=Vg(),i={baseLanes:i.baseLanes|a,cachePool:l}),n.memoizedState=i,n.childLanes=Vs(e,u,a),t.memoizedState=Ys,jl(e.child,n)):(Tn(t),a=e.child,e=a.sibling,a=Ka(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function ed(e,t){return t=ac({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ac(e,t){return e=At(22,e,null,t),e.lanes=0,e}function Hu(e,t,a){return ni(t,e.child,null,a),e=ed(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function qb(e,t,a,n,i,l,u,o){if(a)return t.flags&256?(Tn(t),t.flags&=-257,Hu(e,t,o)):t.memoizedState!==null?(wn(),t.child=e.child,t.flags|=128,null):(wn(),l=i.fallback,u=t.mode,i=ac({mode:"visible",children:i.children},u),l=In(l,u,o,null),l.flags|=2,i.return=t,l.return=t,i.sibling=l,t.child=i,ni(t,e.child,null,o),i=t.child,i.memoizedState=Xs(o),i.childLanes=Vs(e,n,o),t.memoizedState=Ys,jl(null,i));if(Tn(t),gd(l)){if(n=l.nextSibling&&l.nextSibling.dataset,n)var c=n.dgst;return n=c,n!==""&&(i=Error(_(419)),i.stack="",i.digest=n,Fl({value:i,source:null,stack:null})),Hu(e,t,o)}if(Je||ei(e,t,o,!1),n=(o&e.childLanes)!==0,Je||n){if(An.current!==null)return Hu(e,t,o);if(n=Ce,n!==null&&(i=dg(n,o),i!==0&&i!==u.retryLane))throw u.retryLane=i,ri(e,i),Mt(n,e,i),Pr;return mr(l)||Ho(),Hu(e,t,o)}return mr(l)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,Ae=ca(l.nextSibling),it=t,ae=!0,_n=null,oa=!1,e!==null&&Yg(t,e),t=ed(t,i.children),t.flags|=134221824,t)}function s0(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Pu(e.return,t,a)}function r0(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Eo(a)===null&&(t=e),e=e.sibling}return t}function Gu(e,t,a,n,i,l){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:l}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=n,u.tail=a,u.tailMode=i,u.treeForkCount=l)}function Wc(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function Qs(e,t,a){var n=t.pendingProps,i=n.revealOrder,l=n.tail;n=n.children;var u=dt.current;if(t.flags&128)return Pl(t,u),null;var o=(u&2)!==0;if(o?(u=u&1|2,t.flags|=128):u&=1,Pl(t,u),i==="backwards"&&e!==null?(Wc(e),We(e,t,n,a),Wc(e)):We(e,t,n,a),n=ae?Wl:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&s0(e,a,t);else if(e.tag===19)s0(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":a=r0(t.child),a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null,Wc(t)),Gu(t,!0,i,null,l,n);break;case"unstable_legacy-backwards":for(a=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Eo(e)===null){t.child=i;break}e=i.sibling,i.sibling=a,a=i,i=e}Gu(t,!0,a,null,l,n);break;case"together":Gu(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:a=r0(t.child),a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null),Gu(t,!1,i,a,l,n)}return t.child}function d0(e,t,a){var n=t.pendingProps;return mn(t,t.type,n.value),We(e,t,n.children,a),t.child}function $a(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Dn|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(ei(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(_(153));if(t.child!==null){for(e=t.child,a=Ka(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ka(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function td(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&To(e)))}function jb(e,t,a){switch(t.tag){case 3:mo(t,t.stateNode.containerInfo),mn(t,Ze,e.memoizedState.cache),Pn();break;case 27:case 5:bs(t);break;case 4:mo(t,t.stateNode.containerInfo);break;case 10:mn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bs(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return Tn(t),t.flags|=128,null;n=ei(e,t,a,!1);var i=t.child.childLanes;return n||(a&i)!==0?Lp(e,t,a):(Tn(t),e=$a(e,t,a),e!==null?e.sibling:null)}Tn(t);break;case 19:if(t.flags&128)return Qs(e,t,a);if(i=(e.flags&128)!==0,n=(a&t.childLanes)!==0,n||(ei(e,t,a,!1),n=(a&t.childLanes)!==0),i){if(n)return Qs(e,t,a);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Pl(t,dt.current),n)break;return null;case 22:return t.lanes=0,Bp(e,t,a,t.pendingProps);case 24:mn(t,Ze,e.memoizedState.cache)}return $a(e,t,a)}function Up(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Je=!0;else{if(!td(e,a)&&(t.flags&128)===0)return Je=!1,jb(e,t,a);Je=(e.flags&131072)!==0}else Je=!1,ae&&(t.flags&1048576)!==0&&jg(t,Wl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Vn(t.elementType),t.type=e,typeof e=="function")Dr(e)?(n=li(e,n),t.tag=1,t=o0(null,t,e,n,a)):(t.tag=0,t=js(null,t,e,n,a));else{if(e!=null){var i=e.$$typeof;if(i===_r){t.tag=11,t=a0(null,t,e,n,a);break e}else if(i===xr){t.tag=14,t=n0(null,t,e,n,a);break e}else if(i===Aa){t.tag=10,t.type=e,t=d0(null,t,a);break e}}throw t=hs(e)||e,Error(_(306,t,""))}}return t;case 0:return js(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,i=li(n,t.pendingProps),o0(e,t,n,i,a);case 3:e:{if(mo(t,t.stateNode.containerInfo),e===null)throw Error(_(387));n=t.pendingProps;var l=t.memoizedState;i=l.element,Ms(e,t),Gl(t,n,null,a);var u=t.memoizedState;if(n=u.cache,mn(t,Ze,n),n!==l.cache&&ks(t,[Ze],a,!0),Hl(),n=u.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=c0(e,t,n,a);break e}else if(n!==i){i=ua(Error(_(424)),t),Fl(i),t=c0(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ae=ca(e.firstChild),it=t,ae=!0,_n=null,oa=!0,a=Zg(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Pn(),n===i){t=$a(e,t,a);break e}We(e,t,n,a)}t=t.child}return t;case 26:return wi(e,t),e===null?(a=H0(t.type,null,t.pendingProps,null))?t.memoizedState=a:ae||(t.stateNode=Em(t.type,t.pendingProps,yn.current,t)):t.memoizedState=H0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return bs(t),e===null&&ae&&(n=t.stateNode=Lm(t.type,t.pendingProps,yn.current),it=t,oa=!0,i=Ae,Bn(t.type)?(hr=i,Ae=ca(n.firstChild)):Ae=i),We(e,t,t.pendingProps.children,a),wi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ae&&((i=n=Ae)&&(n=D1(n,t.type,t.pendingProps,oa),n!==null?(t.stateNode=n,it=t,Ae=ca(n.firstChild),oa=!1,i=!0):i=!1),i||kn(t)),bs(t),i=t.type,l=t.pendingProps,u=e!==null?e.memoizedProps:null,n=l.children,fr(i,l)?n=null:u!==null&&fr(i,u)&&(t.flags|=32),t.memoizedState!==null&&(i=Yr(e,t,kb,null,null,a),ll._currentValue=i),wi(e,t),We(e,t,n,a),t.child;case 6:return e===null&&ae&&((e=a=Ae)&&(a=R1(a,t.pendingProps,oa),a!==null?(t.stateNode=a,it=t,Ae=null,e=!0):e=!1),e||kn(t)),null;case 13:return Lp(e,t,a);case 4:return mo(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=ni(t,null,n,a):We(e,t,n,a),t.child;case 11:return a0(e,t,t.type,t.pendingProps,a);case 7:return n=t.pendingProps,wi(e,t),We(e,t,n,a),t.child;case 8:return We(e,t,t.pendingProps.children,a),t.child;case 12:return We(e,t,t.pendingProps.children,a),t.child;case 10:return d0(e,t,a);case 9:return i=t.type._context,n=t.pendingProps.children,ti(t),i=st(i),n=n(i),t.flags|=1,We(e,t,n,a),t.child;case 14:return n0(e,t,t.type,t.pendingProps,a);case 15:return Rp(e,t,t.type,t.pendingProps,a);case 19:return Qs(e,t,a);case 31:return Gb(e,t,a);case 22:return Bp(e,t,a,t.pendingProps);case 24:return ti(t),n=st(Ze),e===null?(i=Lr(),i===null&&(i=Ce,l=Br(),i.pooledCache=l,l.refCount++,l!==null&&(i.pooledCacheLanes|=a),i=l),t.memoizedState={parent:n,cache:i},Hr(t),mn(t,Ze,i)):((e.lanes&a)!==0&&(Ms(e,t),Gl(t,null,null,a),Hl()),i=e.memoizedState,l=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),mn(t,Ze,n)):(n=l.cache,mn(t,Ze,n),n!==i.cache&&ks(t,[Ze],a,!0))),We(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=t.pendingProps,n.name!=null&&n.name!=="auto"?t.flags|=e===null?18882560:18874368:ae&&Wo(t),e!==null&&e.memoizedProps.name!==n.name?t.flags|=4194816:wi(e,t),We(e,t,n.children,a),t.child;case 29:throw t.pendingProps}throw Error(_(156,t.tag))}function Xa(e){e.flags|=4}function Fc(e,t,a,n,i){var l;if((l=(e.mode&32)!==0)&&(l=a===null?j0(t,n):j0(t,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),l){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(fm())e.flags|=8192;else throw Fn=wo,Ur}else e.flags&=-16777217}function f0(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!qm(t))if(fm())e.flags|=8192;else throw Fn=wo,Ur}function qu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?cg():536870912,e.lanes|=t,Pi|=t)}function wl(e,t){if(!ae)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function ke(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Yb(e,t,a){var n=t.pendingProps;switch(Rr(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ke(t),null;case 1:return ke(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Za(Ze),Ii(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Si(t)?Xa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Kc())),ke(t),null;case 26:var i=t.type,l=t.memoizedState;return e===null?(Xa(t),l!==null?(ke(t),f0(t,l)):(ke(t),Fc(t,i,null,n,a))):l?l!==e.memoizedState?(Xa(t),ke(t),f0(t,l)):(ke(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&Xa(t),ke(t),Fc(t,i,e,n,a)),null;case 27:if(ho(t),a=yn.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Xa(t);else{if(!n){if(t.stateNode===null)throw Error(_(166));return ke(t),t.subtreeFlags&=-33554433,null}e=Ba.current,Si(t)?Gf(t,e):(e=Lm(i,n,a),t.stateNode=e,Xa(t))}return ke(t),t.subtreeFlags&=-33554433,null;case 5:if(ho(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Xa(t);else{if(!n){if(t.stateNode===null)throw Error(_(166));return ke(t),t.subtreeFlags&=-33554433,null}if(l=Ba.current,Si(t))Gf(t,l);else{var u=nu(yn.current);switch(l){case 1:l=u.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:l=u.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":l=u.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":l=u.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":l=u.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?u.createElement("select",{is:n.is}):u.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?u.createElement(i,{is:n.is}):u.createElement(i)}}l[ct]=t,l[Rt]=n;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)l.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=l;e:switch(ft(l,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Xa(t)}}return ke(t),t.subtreeFlags&=-33554433,Fc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Xa(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(_(166));if(e=yn.current,Si(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,i=it,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}e[ct]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||wm(e.nodeValue,a)),e||kn(t,!0)}else e=nu(e).createTextNode(n),e[ct]=t,t.stateNode=e}return ke(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=Si(t),a!==null){if(e===null){if(!n)throw Error(_(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(557));e[ct]=t}else Pn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ke(t),e=!1}else a=Kc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Yt(t),t):(Yt(t),null);if((t.flags&128)!==0)throw Error(_(558))}return ke(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Si(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(_(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(_(317));i[ct]=t}else Pn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ke(t),i=!1}else i=Kc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Yt(t),t):(Yt(t),null)}return Yt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==i&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),qu(t,t.updateQueue),ke(t),null);case 4:return Ii(),e===null&&rd(t.stateNode.containerInfo),t.flags|=67108864,ke(t),null;case 10:return Za(t.type),ke(t),null;case 19:if(qr(t),n=t.memoizedState,n===null)return ke(t),null;if(i=(t.flags&128)!==0,l=n.rendering,l===null)if(i)wl(n,!1);else{if(qe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=Eo(e),l!==null){for(t.flags|=128,wl(n,!1),e=l.updateQueue,t.updateQueue=e,qu(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Gg(a,e),a=a.sibling;return Pl(t,dt.current&1|2),ae&&Va(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Qt()>Lo&&(t.flags|=128,i=!0,wl(n,!1),t.lanes=4194304)}else{if(!i)if(e=Eo(l),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,qu(t,e),wl(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!l.alternate&&!ae)return ke(t),null}else 2*Qt()-n.renderingStartTime>Lo&&a!==536870912&&(t.flags|=128,i=!0,wl(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}if(n.tail!==null){e=n.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Qt(),e.sibling=null,l=dt.current,l=i?l&1|2:l&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||ae?Pl(t,l):(a=l,Me(gt,t),Me(dt,a),bt===null&&(bt=t)),ae&&Va(t,n.treeForkCount),e}return ke(t),null;case 22:case 23:return Yt(t),Gr(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(ke(t),t.subtreeFlags&6&&(t.flags|=8192)):ke(t),a=t.updateQueue,a!==null&&qu(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&rt(Wn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Za(Ze),ke(t),null;case 25:return null;case 30:return t.flags|=33554432,ke(t),null}throw Error(_(156,t.tag))}function Xb(e,t){switch(Rr(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Za(Ze),Ii(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ho(t),null;case 31:if(t.memoizedState!==null){if(Yt(t),t.alternate===null)throw Error(_(340));Pn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Yt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(_(340));Pn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return qr(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ii(),null;case 10:return Za(t.type),null;case 22:case 23:return Yt(t),Gr(),e!==null&&rt(Wn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Za(Ze),null;case 25:return null;default:return null}}function Hp(e,t){switch(Rr(t),t.tag){case 3:Za(Ze),Ii();break;case 26:case 27:case 5:ho(t);break;case 4:Ii();break;case 31:t.memoizedState!==null&&Yt(t);break;case 13:Yt(t);break;case 19:qr(t);break;case 10:Za(t.type);break;case 22:case 23:Yt(t),Gr(),e!==null&&rt(Wn);break;case 24:Za(Ze)}}function hu(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){n=void 0;var l=a.create,u=a.inst;n=l(),u.destroy=n}a=a.next}while(a!==i)}}catch(o){xe(t,t.return,o)}}function Mn(e,t,a){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var l=i.next;n=l;do{if((n.tag&e)===e){var u=n.inst,o=u.destroy;if(o!==void 0){u.destroy=void 0,i=t;var c=a,g=o;try{g()}catch(h){xe(i,c,h)}}}n=n.next}while(n!==l)}}catch(h){xe(t,t.return,h)}}function Gp(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Ig(t,a)}catch(n){xe(e,e.return,n)}}}function qp(e,t,a){a.props=li(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){xe(e,t,n)}}function Oa(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var i=e.stateNode,l=Ia(e.memoizedProps,i);(i.ref===null||i.ref.name!==l)&&(i.ref=km(l)),n=i.ref;break;case 7:if(e.stateNode===null){var u=new Wt(e);Dt(e.child,!1,A1,u,void 0,void 0),e.stateNode=u}n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(o){xe(e,t,o)}}function ot(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){xe(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){xe(e,t,i)}else a.current=null}function Ao(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)Rm(e.stateNode,t[a])}function g0(e){for(var t=e.return;t!==null&&(nd(t)&&Rm(e.stateNode,t.stateNode),!ad(t));)t=t.return}function Yl(e){for(var t=e.return;t!==null&&(nd(t)&&M1(e.stateNode,t.stateNode),!ad(t));)t=t.return}function ad(e){return e.tag===5||e.tag===3||e.tag===27}function nd(e){return e&&e.tag===7&&e.stateNode!==null}function Ks(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){xe(e,e.return,i)}}function $c(e,t,a){try{var n=e.stateNode;g1(n,e.type,a,t),n[Rt]=t}catch(i){xe(e,e.return,i)}}function jp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Bn(e.type)||e.tag===4}function Pc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||jp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Bn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zs(e,t,a,n){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(i),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Ma)),Ao(e,n),pe=!0;else if(i!==4&&(i===27&&(Ao(e,n),n=null,Bn(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(Zs(e,t,a,n),e=e.sibling;e!==null;)Zs(e,t,a,n),e=e.sibling}function Mo(e,t,a,n){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?a.insertBefore(i,t):a.appendChild(i),Ao(e,n),pe=!0;else if(i!==4&&(i===27&&(Ao(e,n),n=null,Bn(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Mo(e,t,a,n),e=e.sibling;e!==null;)Mo(e,t,a,n),e=e.sibling}function Yp(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);ft(t,n,a),t[ct]=e,t[Rt]=a}catch(l){xe(e,e.return,l)}}var Do=!1,Xt=null;function p0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Do=!0)}var ka=null;function m0(){var e=ka;return ka=null,e}var kt=0;function dl(e,t,a,n,i){return kt=0,Xp(e.child,t,a,n,i)}function Xp(e,t,a,n,i){for(var l=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(n!==null){var o=gr(u);n.push(o),o.view&&(l=!0)}else l||gr(u).view&&(l=!0);Do=!0,Nm(u,kt===0?t:t+"_"+kt,a),kt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Xp(e.child,t,a,n,i)&&(l=!0));e=e.sibling}return l}function Ua(e,t){for(;e!==null;)e.tag===5?zm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ua(e.child,t)),e=e.sibling}function io(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(io(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(_(544));var a=t.name;t=tn(t.default,t.share),t!=="none"&&(dl(e,a,t,null,!1)||Ua(e.child,!1))}e=e.sibling}}function Js(e,t){if(e.tag===30){var a=e.stateNode,n=e.memoizedProps,i=Ia(n,a),l=tn(n.default,a.paired?n.share:n.enter);l!=="none"?dl(e,i,l,null,!1)?(io(e),a.paired||t||el(e,n.onEnter)):Ua(e.child,!1):io(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Js(e,t),e=e.sibling;else io(e)}function Is(e){if(Xt!==null&&Xt.size!==0){var t=Xt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=t.get(n);if(i!==void 0){var l=tn(a.default,a.share);if(l!=="none"&&(dl(e,n,l,null,!1)?(l=e.stateNode,i.paired=l,l.paired=i,el(e,a.onShare)):Ua(e.child,!1)),t.delete(n),t.size===0)break}}}Is(e)}e=e.sibling}}}function Ws(e){if(e.tag===30){var t=e.memoizedProps,a=Ia(t,e.stateNode),n=Xt!==null?Xt.get(a):void 0,i=tn(t.default,n!==void 0?t.share:t.exit);i!=="none"&&(dl(e,a,i,null,!1)?n!==void 0?(i=e.stateNode,n.paired=i,i.paired=n,Xt.delete(a),el(e,t.onShare)):el(e,t.onExit):Ua(e.child,!1)),Xt!==null&&Is(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ws(e),e=e.sibling;else Xt!==null&&Is(e)}function Vp(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Ia(t,e.stateNode);t=tn(t.default,t.update),e.flags&=-5,t!=="none"&&dl(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Vp(e);e=e.sibling}}function Fs(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ua(e.child,!1))}Fs(e)}e=e.sibling}}function lo(e){if(e.tag===30)e.stateNode.paired=null,Ua(e.child,!1),Fs(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)lo(e),e=e.sibling;else Fs(e)}function Qp(e){for(e=e.child;e!==null;)e.tag===30?Ua(e.child,!1):(e.subtreeFlags&33554432)!==0&&Qp(e),e=e.sibling}function id(e,t,a,n,i,l,u){for(var o=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(l!==null&&kt<l.length){var g=l[kt],h=gr(c);(g.view||h.view)&&(o=!0);var f;if(f=(e.flags&4)===0)if(h.clip)f=!0;else{f=g.rect;var r=h.rect;f=f.y!==r.y||f.x!==r.x||f.height!==r.height||f.width!==r.width}f&&(e.flags|=4),h.abs?h=!g.abs:(g=g.rect,h=h.rect,h=g.height!==h.height||g.width!==h.width),h&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Nm(c,kt===0?a:a+"_"+kt,i),o&&(e.flags&4)!==0||(ka===null&&(ka=[]),ka.push(c,kt===0?n:n+"_"+kt,t.memoizedProps)),kt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:id(e,t.child,a,n,i,l,u)&&(o=!0));t=t.sibling}return o}function Kp(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=e.stateNode,i=Ia(a,n),l=tn(a.default,a.update);if(t){n=n.clones;var u=n===null?null:n.map(y1)}else u=e.memoizedState,e.memoizedState=null;n=e;var o=e.child;kt=0,i=id(n,o,i,i,l,u,!1),(e.flags&4)!==0&&i&&(t||el(e,a.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Kp(e,t);e=e.sibling}}var tt=!1,ve=!1,Ea=!1,es=!1,h0=typeof WeakSet=="function"?WeakSet:Set,at=null,Na=!1,Ml=!1,Ro=!1,$s=!1;function Vb(e,t,a){if(e=e.containerInfo,rr=ul,e=Ag(e),kr(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var l=i.anchorOffset,u=i.focusNode;i=i.focusOffset;try{n.nodeType,u.nodeType}catch{n=null;break e}var o=0,c=-1,g=-1,h=0,f=0,r=e,m=null;t:for(;;){for(var y;r!==n||l!==0&&r.nodeType!==3||(c=o+l),r!==u||i!==0&&r.nodeType!==3||(g=o+i),r.nodeType===3&&(o+=r.nodeValue.length),(y=r.firstChild)!==null;)m=r,r=y;for(;;){if(r===e)break t;if(m===n&&++h===l&&(c=o),m===u&&++f===i&&(g=o),(y=r.nextSibling)!==null)break;r=m,m=r.parentNode}r=y}n=c===-1||g===-1?null:{start:c,end:g}}else n=null}n=n||{start:0,end:0}}else n=null;for(dr={focusedElem:e,selectionRange:n},ul=!1,a=(a&335544064)===a,at=t,t=a?9270:1024;at!==null;){if(e=at,a&&(n=e.deletions,n!==null))for(l=0;l<n.length;l++)a&&Ws(n[l]);if(e.alternate===null&&(e.flags&2)!==0)a&&p0(e),ju(a);else{if(e.tag===22){if(n=e.alternate,e.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&Ws(n),ju(a);continue}else if(n!==null&&n.memoizedState!==null){a&&p0(e),ju(a);continue}}n=e.child,(e.subtreeFlags&t)!==0&&n!==null?(n.return=e,at=n):(a&&Vp(e),ju(a))}}Xt=null}function ju(e){for(;at!==null;){var t=at,a=e,n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var l=t.stateNode;try{var u=li(t.type,i);a=l.getSnapshotBeforeUpdate(u,n),l.__reactInternalSnapshotBeforeUpdate=a}catch(o){xe(t,t.return,o)}}break;case 3:if((i&1024)!==0){if(n=t.stateNode.containerInfo,a=n.nodeType,a===9)pr(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":pr(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=Ia(n.memoizedProps,n.stateNode),i=t.memoizedProps,i=tn(i.default,i.update),i!=="none"&&dl(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(_(163))}if(n=t.sibling,n!==null){n.return=t.return,at=n;break}at=t.return}}function Zp(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:za(e,a),n&4&&hu(5,a);break;case 1:if(za(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){xe(a,a.return,u)}else{var i=li(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){xe(a,a.return,u)}}n&64&&Gp(a),n&512&&Oa(a,a.return);break;case 3:if(za(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Ig(e,t)}catch(u){xe(a,a.return,u)}}break;case 27:t===null&&n&4&&Yp(a);case 26:case 5:za(e,a),t===null&&n&4&&Ks(a),n&512&&Oa(a,a.return);break;case 12:za(e,a);break;case 31:za(e,a),n&4&&Fp(e,a);break;case 13:za(e,a),n&4&&$p(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=a1.bind(null,a),B1(e,a))));break;case 22:if(n=a.memoizedState!==null||tt,!n){var l=t!==null&&t.memoizedState!==null||ve;t=tt,i=ve,tt=n,(ve=l)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),ha(e,a,n)):za(e,a),tt=t,ve=i}break;case 30:za(e,a),n&512&&Oa(a,a.return);break;case 7:n&512&&Oa(a,a.return);default:za(e,a)}}function Ps(e,t){for(e=e.child;e!==null;)Jp(e,t),e=e.sibling}function Jp(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=e.stateNode,l=e.memoizedProps.style,u=l!=null&&l.hasOwnProperty("display")?l.display:null;i.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(c){xe(e,e.return,c)}er(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,pe=!0}catch(c){xe(e,e.return,c)}break;case 18:try{var o=e.stateNode;t?M0(o,!0):M0(e.stateNode,!1)}catch(c){xe(e,e.return,c)}break;case 22:case 23:e.memoizedState===null&&Ps(e,t);break;default:Ps(e,t)}}function er(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,n=t;switch(a.tag){case 4:Jp(a,n);break e;case 22:a.memoizedState===null&&er(a,n);break e;default:er(a,n)}}e=e.sibling}}function Ip(e){var t=e.alternate;t!==null&&(e.alternate=null,Ip(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Vo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Le=null,zt=!1;function ma(e,t,a){for(a=a.child;a!==null;)Wp(e,t,a),a=a.sibling}function Wp(e,t,a){if(Kt&&typeof Kt.onCommitFiberUnmount=="function")try{Kt.onCommitFiberUnmount(su,a)}catch{}switch(a.tag){case 26:ve||ot(a,t),ma(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ve&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ve||ot(a,t),Yl(a);var n=Le,i=zt;Bn(a.type)&&(Le=a.stateNode,zt=!1),ma(e,t,a),Um(a.stateNode,a.type,a.memoizedProps),Le=n,zt=i;break;case 5:ve||ot(a,t),Yl(a);case 6:if(a.tag===6&&Yl(a),n=Le,i=zt,Le=null,ma(e,t,a),Le=n,zt=i,Le!==null)if(zt)try{(Le.nodeType===9?Le.body:Le.nodeName==="HTML"?Le.ownerDocument.body:Le).removeChild(a.stateNode),pe=!0}catch(l){xe(a,t,l)}else try{Le.removeChild(a.stateNode),pe=!0}catch(l){xe(a,t,l)}break;case 18:Le!==null&&(zt?(e=Le,A0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),ol(e)):A0(Le,a.stateNode));break;case 4:n=Le,i=zt,Le=a.stateNode.containerInfo,zt=!0,ma(e,t,a),Le=n,zt=i;break;case 0:case 11:case 14:case 15:Mn(2,a,t),ve||Mn(4,a,t),ma(e,t,a);break;case 1:ve||(ot(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&qp(a,t,n)),ma(e,t,a);break;case 21:ma(e,t,a);break;case 22:ve=(n=ve)||a.memoizedState!==null,ma(e,t,a),ve=n;break;case 30:ot(a,t),ma(e,t,a);break;case 7:ve||ot(a,t),ma(e,t,a);break;default:ma(e,t,a)}}function Fp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ol(e)}catch(a){xe(t,t.return,a)}}}function $p(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ol(e)}catch(a){xe(t,t.return,a)}}function Qb(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new h0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new h0),t;default:throw Error(_(435,e.tag))}}function Yu(e,t){var a=Qb(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var i=n1.bind(null,e,n);n.then(i,i)}})}function St(e,t,a){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var l=n[i],u=e,o=t,c=o;e:for(;c!==null;){switch(c.tag){case 27:if(Bn(c.type)){Le=c.stateNode,zt=!1;break e}break;case 5:Le=c.stateNode,zt=!1;break e;case 3:case 4:Le=c.stateNode.containerInfo,zt=!0;break e}c=c.return}if(Le===null)throw Error(_(160));Wp(u,o,l),Le=null,zt=!1,u=l.alternate,u!==null&&(u.return=null),l.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Pp(t,e,a),t=t.sibling}var va=null;function Pp(e,t,a){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(var l=0;l<n.length;l++){var u=n[l];u.ref.impl=u.nextImpl}St(t,e,a),Tt(e),i&4&&(Mn(3,e,e.return),hu(3,e),Mn(5,e,e.return));break;case 1:St(t,e,a),Tt(e),i&512&&(ve||n===null||ot(n,n.return)),i&64&&tt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(l=va,St(t,e,a),Tt(e),i&512&&(ve||n===null||ot(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null)if(tt)e.stateNode=Em(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,i=l.ownerDocument||l;t:switch(t){case"title":n=i.getElementsByTagName("title")[0],(!n||n[fu]||n[ct]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(t),i.head.insertBefore(n,i.querySelector("head > title"))),ft(n,t,a),n[ct]=e,nt(n),t=n;break e;case"link":if(l=q0("link","href",i).get(t+(a.href||""))){for(u=0;u<l.length;u++)if(n=l[u],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){l.splice(u,1);break t}}n=i.createElement(t),ft(n,t,a),i.head.appendChild(n);break;case"meta":if(l=q0("meta","content",i).get(t+(a.content||""))){for(u=0;u<l.length;u++)if(n=l[u],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){l.splice(u,1);break t}}n=i.createElement(t),ft(n,t,a),i.head.appendChild(n);break;default:throw Error(_(468,t))}n[ct]=e,nt(n),t=n}e.stateNode=t}else tt||vr(l,e.type,e.stateNode);else e.stateNode=G0(l,a,e.memoizedProps);else i!==a?(i===null?(t=n.stateNode,t===null||ve||t.parentNode.removeChild(t)):i.count--,a===null?tt||vr(l,e.type,e.stateNode):G0(l,a,e.memoizedProps)):a===null&&e.stateNode!==null&&$c(e,e.memoizedProps,n.memoizedProps);break;case 27:St(t,e,a),Tt(e),i&512&&(ve||n===null||ot(n,n.return)),n!==null&&i&4&&$c(e,e.memoizedProps,n.memoizedProps);break;case 5:if(l=Ea,Ea=!1,St(t,e,a),Ea=l,Tt(e),i&512&&(ve||n===null||ot(n,n.return)),e.flags&32){t=e.stateNode;try{Fi(t,""),pe=!0}catch(h){xe(e,e.return,h)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,$c(e,t,n!==null?n.memoizedProps:t)),i&1024&&(es=!0);break;case 6:if(St(t,e,a),Tt(e),i&4){if(e.stateNode===null)throw Error(_(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,pe=!0}catch(h){xe(e,e.return,h)}}break;case 3:if(pe=!1,so=null,l=va,va=iu(t.containerInfo),St(t,e,a),va=l,Tt(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ol(t.containerInfo)}catch(h){xe(e,e.return,h)}es&&(es=!1,em(e)),pe=!1;break;case 4:i=Ea,Ea=tt,n=Sf(),l=va,va=iu(e.stateNode.containerInfo),St(t,e,a),Tt(e),va=l,pe&&Ml&&(Ro=!0),pe=n,Ea=i;break;case 12:St(t,e,a),Tt(e);break;case 31:St(t,e,a),Tt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Yu(e,t)));break;case 13:St(t,e,a),Tt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(nc=Qt()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Yu(e,t)));break;case 22:l=e.memoizedState!==null,u=n!==null&&n.memoizedState!==null;var o=tt,c=ve,g=Ea;tt=o||l,Ea=g||l,ve=c||u,St(t,e,a),ve=c,Ea=g,tt=o,Tt(e),i&8192&&(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,!l||n===null||u||tt||ve||(t=u||ve,a=tt,n=ve,tt=l||tt,ve=t,sn(e,2),tt=a,ve=n),!l&&Ea||Ps(e,l)),i&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Yu(e,a))));break;case 19:St(t,e,a),Tt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Yu(e,t)));break;case 30:i&512&&(ve||n===null||ot(n,n.return)),i=Sf(),l=Ml,u=(a&335544064)===a,o=e.memoizedProps,Ml=u&&tn(o.default,o.update)!=="none",St(t,e,a),Tt(e),u&&n!==null&&pe&&(e.flags|=4),Ml=l,pe=i;break;case 21:break;case 7:i&512&&(ve||n===null||ot(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=e);default:St(t,e,a),Tt(e)}}function Tt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(jp(n)){a=n;break}n=n.return}n=null;for(var i=e.return;i!==null;){if(nd(i)){var l=i.stateNode;n===null?n=[l]:n.push(l)}if(ad(i))break;i=i.return}var u=n;if(a==null)throw Error(_(160));switch(a.tag){case 27:var o=a.stateNode,c=Pc(e);Mo(e,c,o,u);break;case 5:var g=a.stateNode;a.flags&32&&(Fi(g,""),a.flags&=-33);var h=Pc(e);Mo(e,h,g,u);break;case 3:case 4:var f=a.stateNode.containerInfo,r=Pc(e);Zs(e,r,f,u);break;default:throw Error(_(161))}}catch(m){xe(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function em(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;em(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ul=!0,t.reset(),ul=!1),e=e.sibling}}function Ti(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)tm(t,e),t=t.sibling;else Kp(t,!1)}function tm(e,t){var a=e.alternate;if(a===null)Js(e,!1);else switch(e.tag){case 3:if($s=Na=!1,m0(),Ti(t,e),!Na&&!Ro){if(e=ka,e!==null)for(var n=0;n<e.length;n+=3){a=e[n];var i=e[n+1];zm(a,e[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),$s=!0}ka=null;break;case 5:Ti(t,e);break;case 4:n=Na,Na=!1,Ti(t,e),Na&&(Ro=!0),Na=n;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Js(e,!1):Ti(t,e));break;case 30:n=Na,i=m0(),Na=!1,Ti(t,e),Na&&(e.flags|=4);var l=e.memoizedProps,u=e.stateNode;t=Ia(l,u),u=Ia(a.memoizedProps,u);var o=tn(l.default,l.update);o==="none"?t=!1:(l=a.memoizedState,a.memoizedState=null,a=e.child,kt=0,t=id(e,a,t,u,o,l,!0),kt!==(l===null?0:l.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(el(e,e.memoizedProps.onUpdate),ka=i):i!==null&&(i.push.apply(i,ka),ka=i),Na=(e.flags&32)!==0?!0:n;break;default:Ti(t,e)}}function za(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Zp(e,t.alternate,t),t=t.sibling}function sn(e,t){for(e=e.child;e!==null;){var a=e,n=t;switch(a.tag){case 0:case 11:case 14:case 15:Mn(4,a,a.return),sn(a,n);break;case 1:ot(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&qp(a,a.return,i),sn(a,n);break;case 27:(n&2)!==0&&Um(a.stateNode,a.type,a.memoizedProps);case 5:ot(a,a.return),a.tag!==5&&a.tag!==27||Yl(a),sn(a,n);break;case 6:Yl(a);break;case 26:ot(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||ve||i.parentNode.removeChild(i),sn(a,n);break;case 22:a.memoizedState===null&&sn(a,n);break;case 30:ot(a,a.return),sn(a,n);break;case 7:ot(a,a.return);default:sn(a,n)}e=e.sibling}}function ha(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var n=t.alternate,i=e,l=t,u=l.flags,o=(a&1)!==0;switch(l.tag){case 0:case 11:case 15:ha(i,l,a),hu(4,l);break;case 1:if(ha(i,l,a),n=l,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(h){xe(n,n.return,h)}if(n=l,i=n.updateQueue,i!==null){var c=n.stateNode;try{var g=i.shared.hiddenCallbacks;if(g!==null)for(i.shared.hiddenCallbacks=null,i=0;i<g.length;i++)Jg(g[i],c)}catch(h){xe(n,n.return,h)}}o&&u&64&&Gp(l),Oa(l,l.return);break;case 27:(a&2)!==0&&Yp(l);case 5:l.tag!==5&&l.tag!==27||g0(l),ha(i,l,a),o&&n===null&&u&4&&Ks(l),Oa(l,l.return);break;case 6:g0(l);break;case 26:c=l.stateNode,l.memoizedState!==null||c===null||tt||vr(iu(c.ownerDocument),l.type,c),ha(i,l,a),o&&n===null&&u&4&&Ks(l),Oa(l,l.return);break;case 12:ha(i,l,a);break;case 31:ha(i,l,a),o&&u&4&&Fp(i,l);break;case 13:ha(i,l,a),o&&u&4&&$p(i,l);break;case 22:l.memoizedState===null&&ha(i,l,a),Oa(l,l.return);break;case 30:ha(i,l,a),Oa(l,l.return);break;case 7:Oa(l,l.return);default:ha(i,l,a)}t=t.sibling}}function ld(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&pu(a))}function ud(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&pu(e))}function ta(e,t,a,n){var i=(a&335544064)===a;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)am(e,t,a,n),t=t.sibling;else i&&Qp(t)}function am(e,t,a,n){var i=(a&335544064)===a;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&lo(t);var l=t.flags;switch(t.tag){case 0:case 11:case 15:ta(e,t,a,n),l&2048&&hu(9,t);break;case 1:ta(e,t,a,n);break;case 3:ta(e,t,a,n),i&&$s&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),l&2048&&(l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&pu(l)));break;case 12:if(l&2048){ta(e,t,a,n),l=t.stateNode;try{var u=t.memoizedProps,o=u.id,c=u.onPostCommit;typeof c=="function"&&c(o,t.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(g){xe(t,t.return,g)}}else ta(e,t,a,n);break;case 31:ta(e,t,a,n);break;case 13:ta(e,t,a,n);break;case 23:break;case 22:u=t.stateNode,o=t.alternate,t.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&lo(o),u._visibility&2?ta(e,t,a,n):Xl(e,t)):(i&&o!==null&&o.memoizedState!==null&&lo(t),u._visibility&2?ta(e,t,a,n):(u._visibility|=2,Ci(e,t,a,n,(t.subtreeFlags&10256)!==0||!1))),l&2048&&ld(o,t);break;case 24:ta(e,t,a,n),l&2048&&ud(t.alternate,t);break;case 30:i&&(l=t.alternate,l!==null&&(Ua(l.child,!0),Ua(t.child,!0))),ta(e,t,a,n);break;default:ta(e,t,a,n)}}function Ci(e,t,a,n,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,u=t,o=a,c=n,g=u.flags;switch(u.tag){case 0:case 11:case 15:Ci(l,u,o,c,i),hu(8,u);break;case 23:break;case 22:var h=u.stateNode;u.memoizedState!==null?h._visibility&2?Ci(l,u,o,c,i):Xl(l,u):(h._visibility|=2,Ci(l,u,o,c,i)),i&&g&2048&&ld(u.alternate,u);break;case 24:Ci(l,u,o,c,i),i&&g&2048&&ud(u.alternate,u);break;default:Ci(l,u,o,c,i)}t=t.sibling}}function Xl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,i=n.flags;switch(n.tag){case 22:Xl(a,n),i&2048&&ld(n.alternate,n);break;case 24:Xl(a,n),i&2048&&ud(n.alternate,n);break;default:Xl(a,n)}t=t.sibling}}var Qn=8192;function Yn(e,t,a){if(e.subtreeFlags&Qn)for(e=e.child;e!==null;)nm(e,t,a),e=e.sibling}function nm(e,t,a){switch(e.tag){case 26:Yn(e,t,a),e.flags&Qn&&(e.memoizedState!==null?I1(a,va,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Y0(a,e)));break;case 5:Yn(e,t,a),e.flags&Qn&&(e=e.stateNode,(t&335544128)===t&&Y0(a,e));break;case 3:case 4:var n=va;va=iu(e.stateNode.containerInfo),Yn(e,t,a),va=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Qn,Qn=16777216,Yn(e,t,a),Qn=n):Yn(e,t,a));break;case 30:if((e.flags&Qn)!==0&&(n=e.memoizedProps.name,n!=null&&n!=="auto")){var i=e.stateNode;i.paired=null,Xt===null&&(Xt=new Map),Xt.set(n,i)}Yn(e,t,a);break;default:Yn(e,t,a)}}function im(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Cl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];at=n,um(n,e)}im(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)lm(e),e=e.sibling}function lm(e){switch(e.tag){case 0:case 11:case 15:Cl(e),e.flags&2048&&Mn(9,e,e.return);break;case 3:Cl(e);break;case 12:Cl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,uo(e)):Cl(e);break;default:Cl(e)}}function uo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];at=n,um(n,e)}im(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Mn(8,t,t.return),uo(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,uo(t));break;default:uo(t)}e=e.sibling}}function um(e,t){for(;at!==null;){var a=at;switch(a.tag){case 0:case 11:case 15:Mn(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:pu(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,at=n;else e:for(a=e;at!==null;){n=at;var i=n.sibling,l=n.return;if(Ip(n),n===a){at=null;break e}if(i!==null){i.return=l,at=i;break e}at=l}}}var Kb={getCacheForType:function(e){var t=st(Ze),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return st(Ze).controller.signal}},Zb=typeof WeakMap=="function"?WeakMap:Map,me=0,Ce=null,le=null,se=0,ye=0,qt=null,hn=!1,fl=!1,od=!1,Pa=0,qe=0,Dn=0,$n=0,Bo=0,Vt=0,Pi=0,Vl=null,Ot=null,tr=!1,nc=0,om=0,Lo=1/0,Uo=null,Cn=null,He=0,ya=null,ui=null,La=0,ar=0,nr=null,cm=null,Ki=null,Zi=null,Ji=null,Ql=0,oo=null;function Jt(){return(me&2)!==0&&se!==0?se&-se:Q.T!==null?sd():fg()}function sm(){if(Vt===0)if((se&536870912)===0||ae){var e=Ou;Ou<<=1,(Ou&3932160)===0&&(Ou=262144),Vt=e}else Vt=536870912;return e=gt.current,e!==null&&(e.flags|=32),Vt}function el(e,t){if(t!=null){var a=e.stateNode,n=a.ref;n===null&&(n=a.ref=km(Ia(e.memoizedProps,a))),Zi===null&&(Zi=[]),Zi.push(t.bind(null,n))}}function Mt(e,t,a){(e===Ce&&(ye===2||ye===9)||e.cancelPendingCommit!==null)&&(tl(e,0),vn(e,se,Vt,!1)),du(e,a),((me&2)===0||e!==Ce)&&(e===Ce&&((me&2)===0&&($n|=a),qe===4&&vn(e,se,Vt,!1)),Ga(e))}function rm(e,t,a){if((me&6)!==0)throw Error(_(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||ru(e,t),i=n?Wb(e,t):ts(e,t,!0),l=n;do{if(i===0){fl&&!n&&vn(e,t,0,!1);break}else{if(a=e.current.alternate,l&&!Jb(a)){i=ts(e,t,!1),l=!1;continue}if(i===2){if(l=t,e.errorRecoveryDisabledLanes&l)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var o=e;i=Vl;var c=o.current.memoizedState.isDehydrated;if(c&&(tl(o,u).flags|=256),u=ts(o,u,!1),u!==2&&u!==6){if(od&&!c){o.errorRecoveryDisabledLanes|=l,$n|=l,i=4;break e}l=Ot,Ot=i,l!==null&&(Ot===null?Ot=l:Ot.push.apply(Ot,l))}i=u}if(l=!1,i!==2)continue}}if(i===1){tl(e,0),vn(e,t,0,!0);break}e:{switch(n=e,l=i,l){case 0:case 1:throw Error(_(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:vn(n,t,Vt,!hn);break e;case 2:Ot=null;break;case 3:case 5:break;default:throw Error(_(329))}if((t&62914560)===t&&(i=nc+300-Qt(),10<i)){if(vn(n,t,Vt,!hn),Xo(n,0,!0)!==0)break e;La=t,n.timeoutHandle=dd(v0.bind(null,n,a,Ot,Uo,tr,t,Vt,$n,Pi,hn,l,"Throttled",-0,0),i);break e}v0(n,a,Ot,Uo,tr,t,Vt,$n,Pi,hn,l,null,-0,0)}}break}while(!0);Ga(e)}function v0(e,t,a,n,i,l,u,o,c,g,h,f,r,m){e.timeoutHandle=-1;var y=t.subtreeFlags,w=(l&335544064)===l;if(f=null,(w||y&8192||(y&16785408)===16785408)&&(f={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ma},Xt=null,nm(t,l,f),w&&(y=f,w=e.containerInfo,w=(w.nodeType===9?w:w.ownerDocument).__reactViewTransition,w!=null&&(y.count++,y.waitingForViewTransition=!0,y=lu.bind(y),w.finished.then(y,y))),y=(l&62914560)===l?nc-Qt():(l&4194048)===l?om-Qt():0,y=W1(f,y),y!==null)){La=l,e.cancelPendingCommit=y(y0.bind(null,e,t,l,a,n,i,u,o,c,g,h,f,null,r,m)),vn(e,l,u,!g);return}y0(e,t,l,a,n,i,u,o,c,g,h,f)}function Jb(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],l=i.getSnapshot;i=i.value;try{if(!It(l(),i))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function vn(e,t,a,n){t=og(e,t),t&=~Bo,t&=~$n,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var i=t;0<i;){var l=31-Zt(i),u=1<<l;n[l]=-1,i&=~u}a!==0&&sg(e,a,t)}function ic(){return(me&6)===0?(vu(0,!1),!1):!0}function cd(){if(le!==null){if(ye===0)var e=le.return;else e=le,Qa=di=null,Qr(e),Xi=null,$l=0,e=le;for(;e!==null;)Hp(e.alternate,e),e=e.return;le=null}}function tl(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,h1(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),La=0,cd(),Ce=e,le=a=Ka(e.current,null),se=t,ye=0,qt=null,hn=!1,fl=ru(e,t),od=!1,Pi=Vt=Bo=$n=Dn=qe=0,Ot=Vl=null,tr=!1,Pa=og(e,t),Jo(),a}function dm(e,t){P=null,Q.H=Oo,t===rl||t===Fo?(t=Vf(),ye=3):t===Ur?(t=Vf(),ye=4):ye=t===Pr?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,qt=t,le===null&&(qe=1,ko(e,ua(t,e.current)))}function fm(){var e=gt.current;return e===null?!0:(se&4194048)===se?bt===null:(se&62914560)===se||(se&536870912)!==0?e===bt:!1}function gm(){var e=Q.H;return Q.H=Oo,e===null?Oo:e}function pm(){var e=Q.A;return Q.A=Kb,e}function Ho(){qe=4,hn||(se&4194048)!==se&&gt.current!==null||(fl=!0),(Dn&134217727)===0&&($n&134217727)===0||Ce===null||vn(Ce,se,Vt,!1)}function ts(e,t,a){var n=me;me|=2;var i=gm(),l=pm();(Ce!==e||se!==t)&&(Uo=null,tl(e,t)),t=!1;var u=qe;e:do try{if(ye!==0&&le!==null){var o=le,c=qt;switch(ye){case 8:cd(),u=6;break e;case 3:case 2:case 9:case 6:gt.current===null&&(t=!0);var g=ye;if(ye=0,qt=null,Hi(e,o,c,g),a&&fl){u=0;break e}break;default:g=ye,ye=0,qt=null,Hi(e,o,c,g)}}Ib(),u=qe;break}catch(h){dm(e,h)}while(!0);return t&&e.shellSuspendCounter++,Qa=di=null,me=n,Q.H=i,Q.A=l,le===null&&(Ce=null,se=0,Jo()),u}function Ib(){for(;le!==null;)mm(le)}function Wb(e,t){var a=me;me|=2;var n=gm(),i=pm();Ce!==e||se!==t?(Uo=null,Lo=Qt()+500,tl(e,t)):fl=ru(e,t);e:do try{if(ye!==0&&le!==null){t=le;var l=qt;t:switch(ye){case 1:ye=0,qt=null,Hi(e,t,l,1);break;case 2:case 9:if(Xf(l)){ye=0,qt=null,b0(t);break}t=function(){ye!==2&&ye!==9||Ce!==e||(ye=7),Ga(e)},l.then(t,t);break e;case 3:ye=7;break e;case 4:ye=5;break e;case 7:Xf(l)?(ye=0,qt=null,b0(t)):(ye=0,qt=null,Hi(e,t,l,7));break;case 5:var u=null;switch(le.tag){case 26:u=le.memoizedState;case 5:case 27:var o=le;if(u?qm(u):o.stateNode.complete){ye=0,qt=null;var c=o.sibling;if(c!==null)le=c;else{var g=o.return;g!==null?(le=g,lc(g)):le=null}break t}}ye=0,qt=null,Hi(e,t,l,5);break;case 6:ye=0,qt=null,Hi(e,t,l,6);break;case 8:cd(),qe=6;break e;default:throw Error(_(462))}}Fb();break}catch(h){dm(e,h)}while(!0);return Qa=di=null,Q.H=n,Q.A=i,me=a,le!==null?0:(Ce=null,se=0,Jo(),qe)}function Fb(){for(;le!==null&&!pv();)mm(le)}function mm(e){var t=Up(e.alternate,e,Pa);e.memoizedProps=e.pendingProps,t===null?lc(e):le=t}function b0(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=u0(a,t,t.pendingProps,t.type,void 0,se);break;case 11:t=u0(a,t,t.pendingProps,t.type.render,t.ref,se);break;case 5:Qr(t);var n=t;n===it&&(ae?(So(n),n.tag===5&&n.stateNode!=null&&(Ae=n.stateNode)):(So(n),ae=!0));default:Hp(a,t),t=le=Gg(t,Pa),t=Up(a,t,Pa)}e.memoizedProps=e.pendingProps,t===null?lc(e):le=t}function Hi(e,t,a,n){Qa=di=null,Qr(t),Xi=null,$l=0;var i=t.return;try{if(Hb(e,i,t,a,se)){qe=1,ko(e,ua(a,e.current)),le=null;return}}catch(l){if(i!==null)throw le=i,l;qe=1,ko(e,ua(a,e.current)),le=null;return}t.flags&32768?(ae||n===1?e=!0:fl||(se&536870912)!==0?e=!1:(hn=e=!0,(n===2||n===9||n===3||n===6)&&(n=gt.current,n!==null&&n.tag===13&&(n.flags|=16384))),hm(t,e)):lc(t)}function lc(e){var t=e;do{if((t.flags&32768)!==0){hm(t,hn);return}e=t.return;var a=Yb(t.alternate,t,Pa);if(a!==null){le=a;return}if(t=t.sibling,t!==null){le=t;return}le=t=e}while(t!==null);qe===0&&(qe=5)}function hm(e,t){do{var a=Xb(e.alternate,e);if(a!==null){a.flags&=32767,le=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){le=e;return}le=e=a}while(e!==null);qe=6,le=null}function y0(e,t,a,n,i,l,u,o,c,g,h,f){e.cancelPendingCommit=null;do uc();while(He!==0);if((me&6)!==0)throw Error(_(327));if(t!==null){if(t===e.current)throw Error(_(177));e===Ce&&(le=Ce=null,se=0),ui=t,ya=e,La=a,nr=i,cm=n,$b(e,t,a,u,o,c,f)}}function $b(e,t,a,n,i,l,u){var o=t.lanes|t.childLanes;if(ar=o,o|=Ar,wv(e,a,o,n,i,l),Zi=null,(a&335544064)===a?(Ji=Eb(e),n=10262):(Ji=null,n=10256),(t.subtreeFlags&n)!==0||(t.flags&n)!==0?(e.callbackNode=null,e.callbackPriority=0,i1(vo,function(){return or(),null})):(e.callbackNode=null,e.callbackPriority=0),Do=!1,n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=Q.T,Q.T=null,i=he.p,he.p=2,l=me,me|=4;try{Vb(e,t,a)}finally{me=l,he.p=i,Q.T=n}}He=1,Do?Ki=S1(u,e.containerInfo,Ji,ir,lr,e1,ur,or,Pb,null,null):(ir(),lr(),ur())}function Pb(e){if(He!==0){var t=ya.onRecoverableError;t(e,{componentStack:null})}}function e1(){He===3&&(He=0,tm(ui,ya),He=4)}function ir(){if(He===1){He=0;var e=ya,t=ui,a=La,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=Q.T,Q.T=null;var i=he.p;he.p=2;var l=me;me|=4;try{Ml=Ro=!1,Pp(t,e,a),a=dr;var u=Ag(e.containerInfo),o=a.focusedElem,c=a.selectionRange;if(u!==o&&o&&o.ownerDocument&&kg(o.ownerDocument.documentElement,o)){if(c!==null&&kr(o)){var g=c.start,h=c.end;if(h===void 0&&(h=g),"selectionStart"in o)o.selectionStart=g,o.selectionEnd=Math.min(h,o.value.length);else{var f=o.ownerDocument||document,r=f&&f.defaultView||window;if(r.getSelection){var m=r.getSelection(),y=o.textContent.length,w=Math.min(c.start,y),E=c.end===void 0?w:Math.min(c.end,y);!m.extend&&w>E&&(u=E,E=w,w=u);var d=Bf(o,w),s=Bf(o,E);if(d&&s&&(m.rangeCount!==1||m.anchorNode!==d.node||m.anchorOffset!==d.offset||m.focusNode!==s.node||m.focusOffset!==s.offset)){var p=f.createRange();p.setStart(d.node,d.offset),m.removeAllRanges(),w>E?(m.addRange(p),m.extend(s.node,s.offset)):(p.setEnd(s.node,s.offset),m.addRange(p))}}}}for(f=[],m=o;m=m.parentNode;)m.nodeType===1&&f.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<f.length;o++){var v=f[o];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}ul=!!rr,dr=rr=null}finally{me=l,he.p=i,Q.T=n}}e.current=t,He=2}}function lr(){if(He===2){He=0;var e=ya,t=ui,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=Q.T,Q.T=null;var n=he.p;he.p=2;var i=me;me|=4;try{Zp(e,t.alternate,t)}finally{me=i,he.p=n,Q.T=a}}He=3}}function ur(){if(He===4||He===3){He=0;var e=Ki;Ki=null,mv();var t=ya,a=ui,n=La,i=cm,l=(n&335544064)===n?10262:10256;if((a.subtreeFlags&l)!==0||(a.flags&l)!==0?He=5:(He=0,ui=ya=null,vm(t,t.pendingLanes)),l=t.pendingLanes,l===0&&(Cn=null),wr(n),a=a.stateNode,Kt&&typeof Kt.onCommitFiberRoot=="function")try{Kt.onCommitFiberRoot(su,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=Q.T,l=he.p,he.p=2,Q.T=null;try{for(var u=t.onRecoverableError,o=0;o<i.length;o++){var c=i[o];u(c.value,{componentStack:c.stack})}}finally{Q.T=a,he.p=l}}if(i=Zi,u=Ji,Ji=null,i!==null&&(Zi=null,u===null&&(u=[]),e!==null))for(c=0;c<i.length;c++)a=(0,i[c])(u),a!==void 0&&e.finished.finally(a);(La&3)!==0&&uc(),Ga(t),l=t.pendingLanes,(n&261930)!==0&&(l&42)!==0?t===oo?Ql++:(Ql=0,oo=t):(Ql=0,oo=null),vu(0,!1)}}function vm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,pu(t)))}function uc(){return Ki!==null&&(Ki.skipTransition(),Ki=null),ir(),lr(),ur(),or()}function or(){if(He!==5)return!1;var e=ya,t=ar;ar=0;var a=wr(La),n=Q.T,i=he.p;try{he.p=32>a?32:a,Q.T=null,a=nr,nr=null;var l=ya,u=La;if(He=0,ui=ya=null,La=0,(me&6)!==0)throw Error(_(331));var o=me;if(me|=4,lm(l.current),am(l,l.current,u,a),me=o,vu(0,!1),Kt&&typeof Kt.onPostCommitFiberRoot=="function")try{Kt.onPostCommitFiberRoot(su,l)}catch{}return!0}finally{he.p=i,Q.T=n,vm(e,t)}}function _0(e,t,a){t=ua(a,t),t=qs(e.stateNode,t,2),e=Sn(e,t,2),e!==null&&(du(e,2),Ga(e))}function xe(e,t,a){if(e.tag===3)_0(e,e,a);else for(;t!==null;){if(t.tag===3){_0(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Cn===null||!Cn.has(n))){e=ua(a,e),a=Mp(2),n=Sn(t,a,2),n!==null&&(Dp(a,n,t,e),du(n,2),Ga(n));break}}t=t.return}}function as(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Zb;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(a)||(od=!0,i.add(a),e=t1.bind(null,e,t,a),t.then(e,e))}function t1(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ce===e&&(se&a)===a&&((qe===4||qe===3&&(se&62914560)===se&&300>Qt()-nc)&&(me&2)===0?tl(e,0):Bo|=a,Pi===se&&(Pi=0)),Ga(e)}function bm(e,t){t===0&&(t=cg()),e=ri(e,t),e!==null&&(du(e,t),Ga(e))}function a1(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),bm(e,a)}function n1(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(_(314))}n!==null&&n.delete(t),bm(e,a)}function i1(e,t){return Sr(e,t)}var al=null,Ei=null,cr=!1,Go=!1,ns=!1,bn=0;function Ga(e){e!==Ei&&e.next===null&&(Ei===null?al=Ei=e:Ei=Ei.next=e),Go=!0,cr||(cr=!0,u1())}function vu(e,t){if(!ns&&Go){ns=!0;do for(var a=!1,n=al;n!==null;){if(!t)if(e!==0){var i=n.pendingLanes;if(i===0)var l=0;else{var u=n.suspendedLanes,o=n.pingedLanes;l=(1<<31-Zt(42|e)+1)-1,l&=i&~(u&~o),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(a=!0,x0(n,l))}else l=se,l=Xo(n,n===Ce?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||ru(n,l)||(a=!0,x0(n,l));n=n.next}while(a);ns=!1}}function l1(){ym()}function ym(){Go=cr=!1;var e=0;bn!==0&&m1()&&(e=bn);for(var t=Qt(),a=null,n=al;n!==null;){var i=n.next,l=_m(n,t);l===0?(n.next=null,a===null?al=i:a.next=i,i===null&&(Ei=a)):(a=n,(e!==0||(l&3)!==0)&&(Go=!0)),n=i}He!==0&&He!==5||vu(e,!1),bn!==0&&(bn=0)}function _m(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var u=31-Zt(l),o=1<<u,c=i[u];c===-1?((o&a)===0||(o&n)!==0)&&(i[u]=Tv(o,t)):c<=t&&(e.expiredLanes|=o),l&=~o}if(t=Ce,a=se,a=Xo(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(ye===2||ye===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Bc(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||ru(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Bc(n),wr(a)){case 2:case 8:a=lg;break;case 32:a=vo;break;case 268435456:a=ug;break;default:a=vo}return n=xm.bind(null,e),a=Sr(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Bc(n),e.callbackPriority=2,e.callbackNode=null,2}function xm(e,t){if(He!==0&&He!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(uc()&&e.callbackNode!==a)return null;var n=se;return n=Xo(e,e===Ce?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(rm(e,n,t),_m(e,Qt()),e.callbackNode!=null&&e.callbackNode===a?xm.bind(null,e):null)}function x0(e,t){if(uc())return null;rm(e,t,!0)}function u1(){v1(function(){(me&6)!==0?Sr(ig,l1):ym()})}function sd(){if(bn===0){var e=ai;e===0&&(e=zu,zu<<=1,(zu&261888)===0&&(zu=256)),bn=e}return bn}function S0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Iu(e)}function o1(e,t,a,n,i){if(t==="submit"&&a&&a.stateNode===i){var l=S0((i[Rt]||null).action),u=n.submitter;u&&(t=(t=u[Rt]||null)?S0(t.formAction):u.getAttribute("formAction"),t!==null&&(l=t,u=null));var o=new Qo("action","action",null,n,i);e.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(bn!==0){var c=new FormData(i,u);Hs(a,{pending:!0,data:c,method:i.method,action:l},null,c)}}else typeof l=="function"&&(o.preventDefault(),c=new FormData(i,u),Hs(a,{pending:!0,data:c,method:i.method,action:l},l,c))},currentTarget:i}]})}}for(Xu=0;Xu<Ns.length;Xu++)Vu=Ns[Xu],T0=Vu.toLowerCase(),w0=Vu[0].toUpperCase()+Vu.slice(1),_a(T0,"on"+w0);var Vu,T0,w0,Xu;_a(Dg,"onAnimationEnd");_a(Rg,"onAnimationIteration");_a(Bg,"onAnimationStart");_a("dblclick","onDoubleClick");_a("focusin","onFocus");_a("focusout","onBlur");_a(bb,"onTransitionRun");_a(yb,"onTransitionStart");_a(_b,"onTransitionCancel");_a(Lg,"onTransitionEnd");Wi("onMouseEnter",["mouseout","mouseover"]);Wi("onMouseLeave",["mouseout","mouseover"]);Wi("onPointerEnter",["pointerout","pointerover"]);Wi("onPointerLeave",["pointerout","pointerover"]);ci("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ci("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ci("onBeforeInput",["compositionend","keypress","textInput","paste"]);ci("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ci("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ci("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),c1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tu));function Sm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],i=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var u=n.length-1;0<=u;u--){var o=n[u],c=o.instance,g=o.currentTarget;if(o=o.listener,c!==l&&i.isPropagationStopped())break e;l=o,i.currentTarget=g;try{l(i)}catch(h){yo(h)}i.currentTarget=null,l=c}else for(u=0;u<n.length;u++){if(o=n[u],c=o.instance,g=o.currentTarget,o=o.listener,c!==l&&i.isPropagationStopped())break e;l=o,i.currentTarget=g;try{l(i)}catch(h){yo(h)}i.currentTarget=null,l=c}}}}function ie(e,t){var a=t[bf];a===void 0&&(a=t[bf]=new Set);var n=e+"__bubble";a.has(n)||(Tm(t,e,2,!1),a.add(n))}function is(e,t,a){var n=0;t&&(n|=4),Tm(a,e,n,t)}var Qu="_reactListening"+Math.random().toString(36).slice(2);function rd(e){if(!e[Qu]){e[Qu]=!0,pg.forEach(function(a){a!=="selectionchange"&&(c1.has(a)||is(a,!1,e),is(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Qu]||(t[Qu]=!0,is("selectionchange",!1,t))}}function Tm(e,t,a,n){switch(Zm(t)){case 2:var i=ey;break;case 8:i=ty;break;default:i=vd}a=i.bind(null,t,a,e),i=void 0,!Ts||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,a,{capture:!0,passive:i}):e.addEventListener(t,a,!0):i!==void 0?e.addEventListener(t,a,{passive:i}):e.addEventListener(t,a,!1)}function ls(e,t,a,n,i){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var o=n.stateNode.containerInfo;if(o===i)break;if(u===4)for(u=n.return;u!==null;){var c=u.tag;if((c===3||c===4)&&u.stateNode.containerInfo===i)return;u=u.return}for(;o!==null;){if(u=Kn(o),u===null)return;if(c=u.tag,c===5||c===6||c===26||c===27){n=l=u;continue e}o=o.parentNode}}n=n.return}Sg(function(){var g=l,h=Er(a),f=[];e:{var r=Ug.get(e);if(r!==void 0){var m=Qo,y=e;switch(e){case"keypress":if(Fu(a)===0)break e;case"keydown":case"keyup":m=Jv;break;case"focusin":y="focus",m=jc;break;case"focusout":y="blur",m=jc;break;case"beforeblur":case"afterblur":m=jc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Ef;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Lv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Pv;break;case Dg:case Rg:case Bg:m=Gv;break;case Lg:m=tb;break;case"scroll":case"scrollend":m=Rv;break;case"wheel":m=nb;break;case"copy":case"cut":case"paste":m=jv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=zf;break;case"submit":m=Fv;break;case"toggle":case"beforetoggle":m=lb}var w=(t&4)!==0,E=!w&&(e==="scroll"||e==="scrollend"),d=w?r!==null?r+"Capture":null:r;w=[];for(var s=g,p;s!==null;){var v=s;if(p=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||p===null||d===null||(v=Zl(s,d),v!=null&&w.push(au(s,v,p))),E)break;s=s.return}0<w.length&&(r=new m(r,y,null,a,h),f.push({event:r,listeners:w}))}}if((t&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",r=e==="mouseout"||e==="pointerout",m&&a!==Ss&&(y=a.relatedTarget||a.fromElement)&&(Kn(y)||y[cl]))break e;(r||m)&&(y=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,r?(m=a.relatedTarget||a.toElement,r=g,m=m?Kn(m):null,m!==null&&(E=cu(m),w=m.tag,m!==E||w!==5&&w!==27&&w!==6)&&(m=null)):(r=null,m=g),r!==m&&(w=Ef,v="onMouseLeave",d="onMouseEnter",s="mouse",(e==="pointerout"||e==="pointerover")&&(w=zf,v="onPointerLeave",d="onPointerEnter",s="pointer"),E=r==null?y:kl(r),p=m==null?y:kl(m),y=new w(v,s+"leave",r,a,h),y.target=E,y.relatedTarget=p,v=null,Kn(h)===g&&(w=new w(d,s+"enter",m,a,h),w.target=p,w.relatedTarget=E,v=w),E=v,w=r&&m?rs(r,m,s1):null,r!==null&&C0(f,y,r,w,!1),m!==null&&E!==null&&C0(f,E,m,w,!0)))}e:{if(r=g?kl(g):window,m=r.nodeName&&r.nodeName.toLowerCase(),m==="select"||m==="input"&&r.type==="file")var x=Mf;else if(Af(r))if(zg)x=mb;else{x=gb;var b=fb}else m=r.nodeName,!m||m.toLowerCase()!=="input"||r.type!=="checkbox"&&r.type!=="radio"?g&&Cr(g.elementType)&&(x=Mf):x=pb;if(x&&(x=x(e,g))){Ng(f,x,a,h);break e}b&&b(e,r,g)}switch(b=g?kl(g):window,e){case"focusin":(Af(b)||b.contentEditable==="true")&&(Mi=b,Cs=g,Bl=null);break;case"focusout":Bl=Cs=Mi=null;break;case"mousedown":Es=!0;break;case"contextmenu":case"mouseup":case"dragend":Es=!1,Lf(f,a,h);break;case"selectionchange":if(vb)break;case"keydown":case"keyup":Lf(f,a,h)}var S;if(Or)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else Ai?Cg(e,a)&&(O="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(O="onCompositionStart");O&&(wg&&a.locale!=="ko"&&(Ai||O!=="onCompositionStart"?O==="onCompositionEnd"&&Ai&&(S=Tg()):(pn=h,Nr="value"in pn?pn.value:pn.textContent,Ai=!0)),b=qo(g,O),0<b.length&&(O=new Nf(O,e,null,a,h),f.push({event:O,listeners:b}),S?O.data=S:(S=Eg(a),S!==null&&(O.data=S)))),(S=ob?cb(e,a):sb(e,a))&&(O=qo(g,"onBeforeInput"),0<O.length&&(b=new Nf("onBeforeInput","beforeinput",null,a,h),f.push({event:b,listeners:O}),b.data=S)),o1(f,e,g,a,h)}Sm(f,t)})}function au(e,t,a){return{instance:e,listener:t,currentTarget:a}}function qo(e,t){for(var a=t+"Capture",n=[];e!==null;){var i=e,l=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||l===null||(i=Zl(e,a),i!=null&&n.unshift(au(e,i,l)),i=Zl(e,t),i!=null&&n.push(au(e,i,l))),e.tag===3)return n;e=e.return}return[]}function s1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function C0(e,t,a,n,i){for(var l=t._reactName,u=[];a!==null&&a!==n;){var o=a,c=o.alternate,g=o.stateNode;if(o=o.tag,c!==null&&c===n)break;o!==5&&o!==26&&o!==27||g===null||(c=g,i?(g=Zl(a,l),g!=null&&u.unshift(au(a,g,c))):i||(g=Zl(a,l),g!=null&&u.push(au(a,g,c)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var r1=/\r\n?/g,d1=/\u0000|\uFFFD/g;function E0(e){return(typeof e=="string"?e:""+e).replace(r1,`
`).replace(d1,"")}function wm(e,t){return t=E0(t),E0(e)===t}function _e(e,t,a,n,i,l){switch(a){case"children":if(typeof n=="string")t==="body"||t==="textarea"&&n===""||Fi(e,n);else if(typeof n=="number"||typeof n=="bigint")t!=="body"&&Fi(e,""+n);else return;break;case"className":Au(e,"class",n);break;case"tabIndex":Au(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Au(e,a,n);break;case"style":xg(e,n,l);return;case"data":if(t!=="object"){Au(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Iu(n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(a==="formAction"?(t!=="input"&&_e(e,t,"name",i.name,i,null),_e(e,t,"formEncType",i.formEncType,i,null),_e(e,t,"formMethod",i.formMethod,i,null),_e(e,t,"formTarget",i.formTarget,i,null)):(_e(e,t,"encType",i.encType,i,null),_e(e,t,"method",i.method,i,null),_e(e,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Iu(n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Ma);return;case"onScroll":n!=null&&ie("scroll",e);return;case"onScrollEnd":n!=null&&ie("scrollend",e);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(_(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(_(60));l?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Iu(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":ie("beforetoggle",e),ie("toggle",e),Ju(e,"popover",n);break;case"xlinkActuate":Ya(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ya(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ya(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ya(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ya(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ya(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ya(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ya(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ya(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Ju(e,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Mv.get(a)||a,Ju(e,a,n);else return}pe=!0}function sr(e,t,a,n,i,l){switch(a){case"style":xg(e,n,l);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(_(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(_(60));l?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof n=="string")Fi(e,n);else if(typeof n=="number"||typeof n=="bigint")Fi(e,""+n);else return;break;case"onScroll":n!=null&&ie("scroll",e);return;case"onScrollEnd":n!=null&&ie("scrollend",e);return;case"onClick":n!=null&&(e.onclick=Ma);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!mg.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),l=a.slice(2,i?a.length-7:void 0),t=e[Rt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(l,t,i),typeof n=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(l,n,i);break e}pe=!0,a in e?e[a]=n:n===!0?e.setAttribute(a,""):Ju(e,a,n)}return}pe=!0}function ft(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ie("error",e),ie("load",e);var n=!1,i=!1,l;for(l in a)if(a.hasOwnProperty(l)){var u=a[l];if(u!=null)switch(l){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(_(137,t));default:_e(e,t,l,u,a,null)}}i&&_e(e,t,"srcSet",a.srcSet,a,null),n&&_e(e,t,"src",a.src,a,null);return;case"input":ie("invalid",e);var o=l=u=i=null,c=null,g=null;for(n in a)if(a.hasOwnProperty(n)){var h=a[n];if(h!=null)switch(n){case"name":i=h;break;case"type":u=h;break;case"checked":c=h;break;case"defaultChecked":g=h;break;case"value":l=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(_(137,t));break;default:_e(e,t,n,h,a,null)}}bg(e,l,o,c,g,u,i,!1);return;case"select":ie("invalid",e),n=u=l=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":l=o;break;case"defaultValue":u=o;break;case"multiple":n=o;default:_e(e,t,i,o,a,null)}t=l,a=u,e.multiple=!!n,t!=null?qi(e,!!n,t,!1):a!=null&&qi(e,!!n,a,!0);return;case"textarea":ie("invalid",e),l=i=n=null;for(u in a)if(a.hasOwnProperty(u)&&(o=a[u],o!=null))switch(u){case"value":n=o;break;case"defaultValue":i=o;break;case"children":l=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(_(91));break;default:_e(e,t,u,o,a,null)}_g(e,n,i,l);return;case"option":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:_e(e,t,c,n,a,null)}return;case"dialog":ie("beforetoggle",e),ie("toggle",e),ie("cancel",e),ie("close",e);break;case"iframe":case"object":ie("load",e);break;case"video":case"audio":for(n=0;n<tu.length;n++)ie(tu[n],e);break;case"image":ie("error",e),ie("load",e);break;case"details":ie("toggle",e);break;case"embed":case"source":case"link":ie("error",e),ie("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in a)if(a.hasOwnProperty(g)&&(n=a[g],n!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(_(137,t));default:_e(e,t,g,n,a,null)}return;default:if(Cr(t)){for(h in a)a.hasOwnProperty(h)&&(n=a[h],n!==void 0&&sr(e,t,h,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&_e(e,t,o,n,a,null))}var f1={};function g1(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,l=null,u=null,o=null,c=null,g=null,h=null;for(m in a){var f=a[m];if(a.hasOwnProperty(m)&&f!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":c=f;default:n.hasOwnProperty(m)||_e(e,t,m,null,n,f)}}for(var r in n){var m=n[r];if(f=a[r],n.hasOwnProperty(r)&&(m!=null||f!=null))switch(r){case"type":m!==f&&(pe=!0),l=m;break;case"name":m!==f&&(pe=!0),i=m;break;case"checked":m!==f&&(pe=!0),g=m;break;case"defaultChecked":m!==f&&(pe=!0),h=m;break;case"value":m!==f&&(pe=!0),u=m;break;case"defaultValue":m!==f&&(pe=!0),o=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(_(137,t));break;default:m!==f&&_e(e,t,r,m,n,f)}}xs(e,u,o,c,g,h,l,i);return;case"select":m=u=o=r=null;for(l in a)if(c=a[l],a.hasOwnProperty(l)&&c!=null)switch(l){case"value":break;case"multiple":m=c;default:n.hasOwnProperty(l)||_e(e,t,l,null,n,c)}for(i in n)if(l=n[i],c=a[i],n.hasOwnProperty(i)&&(l!=null||c!=null))switch(i){case"value":l!==c&&(pe=!0),r=l;break;case"defaultValue":l!==c&&(pe=!0),o=l;break;case"multiple":l!==c&&(pe=!0),u=l;default:l!==c&&_e(e,t,i,l,n,c)}t=o,a=u,n=m,r!=null?qi(e,!!a,r,!1):!!n!=!!a&&(t!=null?qi(e,!!a,t,!0):qi(e,!!a,a?[]:"",!1));return;case"textarea":m=r=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:_e(e,t,o,null,n,i)}for(u in n)if(i=n[u],l=a[u],n.hasOwnProperty(u)&&(i!=null||l!=null))switch(u){case"value":i!==l&&(pe=!0),r=i;break;case"defaultValue":i!==l&&(pe=!0),m=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(_(91));break;default:i!==l&&_e(e,t,u,i,n,l)}yg(e,r,m);return;case"option":for(var y in a)if(r=a[y],a.hasOwnProperty(y)&&r!=null&&!n.hasOwnProperty(y))switch(y){case"selected":e.selected=!1;break;default:_e(e,t,y,null,n,r)}for(c in n)if(r=n[c],m=a[c],n.hasOwnProperty(c)&&r!==m&&(r!=null||m!=null))switch(c){case"selected":r!==m&&(pe=!0),e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:_e(e,t,c,r,n,m)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var w in a)r=a[w],a.hasOwnProperty(w)&&r!=null&&!n.hasOwnProperty(w)&&_e(e,t,w,null,n,r);for(g in n)if(r=n[g],m=a[g],n.hasOwnProperty(g)&&r!==m&&(r!=null||m!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(r!=null)throw Error(_(137,t));break;default:_e(e,t,g,r,n,m)}return;default:if(Cr(t)){for(var E in a)r=a[E],a.hasOwnProperty(E)&&r!==void 0&&!n.hasOwnProperty(E)&&sr(e,t,E,void 0,n,r);for(h in n)r=n[h],m=a[h],!n.hasOwnProperty(h)||r===m||r===void 0&&m===void 0||sr(e,t,h,r,n,m);return}}for(var d in a)r=a[d],a.hasOwnProperty(d)&&r!=null&&!n.hasOwnProperty(d)&&_e(e,t,d,null,n,r);for(f in n)r=n[f],m=a[f],!n.hasOwnProperty(f)||r===m||r==null&&m==null||_e(e,t,f,r,n,m)}function N0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function p1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],l=i.transferSize,u=i.initiatorType,o=i.duration;if(l&&o&&N0(u)){for(u=0,o=i.responseEnd,n+=1;n<a.length;n++){var c=a[n],g=c.startTime;if(g>o)break;var h=c.transferSize,f=c.initiatorType;h&&N0(f)&&(c=c.responseEnd,u+=h*(c<o?1:(o-g)/(c-g)))}if(--n,t+=8*(l+u)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var rr=null,dr=null;function nu(e){return e.nodeType===9?e:e.ownerDocument}function z0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Cm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Em(e,t,a,n){return a=nu(a).createElement(e),a[ct]=n,a[Rt]=t,ft(a,e,t),nt(a),a}function fr(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var us=null;function m1(){var e=window.event;return e&&e.type==="popstate"?e===us?!1:(us=e,!0):(us=null,!1)}var dd=typeof setTimeout=="function"?setTimeout:void 0,h1=typeof clearTimeout=="function"?clearTimeout:void 0,O0=typeof Promise=="function"?Promise:void 0,k0=typeof requestAnimationFrame=="function"?requestAnimationFrame:dd,v1=typeof queueMicrotask=="function"?queueMicrotask:typeof O0<"u"?function(e){return O0.resolve(null).then(e).catch(b1)}:dd;function b1(e){setTimeout(function(){throw e})}function Bn(e){return e==="head"}function A0(e,t){var a=t,n=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(i),ol(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")cs(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,cs(a);for(var l=a.firstChild;l;){var u=l.nextSibling,o=l.nodeName;l[fu]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&l.rel.toLowerCase()==="stylesheet"||a.removeChild(l),l=u}}else a==="body"&&cs(e.ownerDocument.body);a=i}while(a);ol(t)}function M0(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function Nm(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var n=1;else for(var i=n=0;i<t.length;i++){var l=t[i];0<l.width&&0<l.height&&n++}n===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function zm(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Om(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function gr(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Om(t,a,e)}function y1(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var a=getComputedStyle(e);return Om(t,a,e)}function _1(e){return e.documentElement.clientHeight}function x1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function S1(e,t,a,n,i,l,u,o,c){var g=t.nodeType===9?t:t.ownerDocument;try{var h=g.startViewTransition({update:function(){var r=g.defaultView,m=r.navigation&&r.navigation.transition,y=g.fonts.status;n();var w=[];if(y==="loaded"&&(_1(g),g.fonts.status==="loading"&&w.push(g.fonts.ready)),y=w.length,e!==null)for(var E=e.suspenseyImages,d=0,s=0;s<E.length;s++){var p=E[s];if(!p.complete){var v=p.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<r.innerHeight&&v.left<r.innerWidth){if(d+=jm(p),d>ro){w.length=y;break}p=new Promise(x1.bind(p)),w.push(p)}}}if(0<w.length)return r=Promise.race([Promise.all(w),new Promise(function(x){return setTimeout(x,500)})]).then(i,i),(m?Promise.allSettled([m.finished,r]):r).then(l,l);if(i(),m)return m.finished.then(l,l);l()},types:a});g.__reactViewTransition=h;var f=[];return h.ready.then(function(){for(var r=g.documentElement.getAnimations({subtree:!0}),m=0;m<r.length;m++){var y=r[m],w=y.effect,E=w.pseudoElement;if(E!=null&&E.startsWith("::view-transition")){f.push(y),y=w.getKeyframes();for(var d=E=void 0,s=!0,p=0;p<y.length;p++){var v=y[p],x=v.width;if(E===void 0)E=x;else if(E!==x){s=!1;break}if(x=v.height,d===void 0)d=x;else if(d!==x){s=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}s&&E!==void 0&&d!==void 0&&(w.setKeyframes(y),s=getComputedStyle(w.target,w.pseudoElement),s.width!==E||s.height!==d)&&(s=y[0],s.width=E,s.height=d,s=y[y.length-1],s.width=E,s.height=d,w.setKeyframes(y))}}u()},function(r){g.__reactViewTransition===h&&(g.__reactViewTransition=null);try{if(typeof r=="object"&&r!==null)switch(r.name){case"InvalidStateError":(r.message==="View transition was skipped because document visibility state is hidden."||r.message==="Skipping view transition because document visibility state has become hidden."||r.message==="Skipping view transition because viewport size changed."||r.message==="Transition was aborted because of invalid state")&&(r=null)}r!==null&&c(r)}finally{n(),i(),u()}}),h.finished.finally(function(){for(var r=0;r<f.length;r++)f[r].cancel();g.__reactViewTransition===h&&(g.__reactViewTransition=null),o()}),h}catch{return n(),i(),u(),null}}function Zn(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Zn.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ee({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Zn.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var l=a[i].effect;l!==null&&l.target===e&&l.pseudoElement===t&&n.push(a[i])}return n};Zn.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function km(e){return{name:e,group:new Zn("group",e),imagePair:new Zn("image-pair",e),old:new Zn("old",e),new:new Zn("new",e)}}function Wt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Wt.prototype.addEventListener=function(e,t,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var l=this._eventListeners;if(Am(l,e,t,a)===-1){var u=this,o=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(c){u.removeEventListener(e,t,a),typeof t=="function"?t.call(this,c):t.handleEvent(c)}),n!==null&&(i=u.removeEventListener.bind(u,e,t,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=nl(a),l.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:o,cleanup:i}),Dt(this._fragmentFiber.child,!1,T1,e,o,n)}this._eventListeners=l}};function T1(e,t,a,n){return Fe(e).addEventListener(t,a,n),!1}Wt.prototype.removeEventListener=function(e,t,a){var n=this._eventListeners;if(n!==null&&(t=Am(n,e,t,a),t!==-1)){var i=n[t];a=i.attachedListener;var l=i.cleanup;i=nl(i.optionsOrUseCapture),Dt(this._fragmentFiber.child,!1,w1,e,a,i),n.splice(t,1),l!==null&&l()}};function w1(e,t,a,n){return Fe(e).removeEventListener(t,a,n),!1}function nl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function D0(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Am(e,t,a,n){if(e.length===0)return-1;n=D0(n);for(var i=0;i<e.length;i++){var l=e[i];if(l.type===t&&l.listener===a&&D0(l.optionsOrUseCapture)===n)return i}return-1}Wt.prototype.dispatchEvent=function(e){var t=oi(this._fragmentFiber);if(t===null)return!0;t=Fe(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var n=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var l=a[i];n.addEventListener(l.type,l.attachedListener,nl(l.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),a)for(i=0;i<a.length;i++)l=a[i],n.removeEventListener(l.type,l.attachedListener,nl(l.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)};Wt.prototype.focus=function(e){Dt(this._fragmentFiber.child,!0,Mm,e,void 0,void 0)};function Mm(e,t){return e.tag===6?!1:(e=Fe(e),L1(e,t))}Wt.prototype.focusLast=function(e){var t=[];Dt(this._fragmentFiber.child,!0,fd,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Mm(t[a],e);a--);};function fd(e,t){return t.push(e),!1}Wt.prototype.blur=function(){var e=oi(this._fragmentFiber);e!==null&&(e=Fe(e),e=nu(e).activeElement,e!==null&&Dt(this._fragmentFiber.child,!1,C1,e,void 0,void 0))};function C1(e,t){return e.tag===6?!1:(e=Fe(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Wt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Dt(this._fragmentFiber.child,!1,E1,e,void 0,void 0)};function E1(e,t){return e.tag===6||(e=Fe(e),t.observe(e)),!1}Wt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Dt(this._fragmentFiber.child,!1,N1,e,void 0,void 0);for(var a=t=0;a<ba.length;a++){var n=ba[a];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):ba[t++]=n}ba.length=t}};function N1(e,t){return e.tag===6||(e=Fe(e),t.unobserve(e)),!1}var ba=[],os=!1;function z1(e,t,a){ba.push({fragmentInstance:e,observer:t,instance:a}),os||(os=!0,U1(function(){os=!1;var n=ba;ba=[];for(var i=0;i<n.length;i++){var l=n[i];l.observer.unobserve(l.instance)}}))}Wt.prototype.getClientRects=function(){var e=[];return Dt(this._fragmentFiber.child,!1,O1,e,void 0,void 0),e};function O1(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=Fe(e),t.push.apply(t,e.getClientRects());return!1}Wt.prototype.getRootNode=function(e){var t=oi(this._fragmentFiber);return t===null?this:Fe(t).getRootNode(e)};Wt.prototype.compareDocumentPosition=function(e){var t=oi(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Dt(this._fragmentFiber.child,!1,fd,a,void 0,void 0);var n=Fe(t);if(a.length===0){if(a=n,ff(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var i=n=a.compareDocumentPosition(e);return a===e?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=eg(t)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=Fe(a).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Fe(a[0]),i=Fe(a[a.length-1]);var l=ff(this._fragmentFiber)?t.parentElement:n;if(l==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=l.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,l=l.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),o=i.compareDocumentPosition(e),c=u&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&l&&u&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=n&&t===e||l&&i===e||c||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&t===e||!l&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||k1(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function k1(e,t,a,n,i){var l=Kn(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!l)e:{for(;l!==null;){if(l.tag===7&&(l===t||l.alternate===t)){a=!0;break e}l=l.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(l===null)return l=i.ownerDocument,i===l||i===l.documentElement||i===l.body;e:{for(l=t,t=oi(t);l!==null;){if(!(l.tag!==5&&l.tag!==3&&l.tag!==27||l!==t&&l.alternate!==t)){l=!0;break e}l=l.return}l=!1}return l}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!l)&&!(t=l===a)&&(t=rs(a,l,gf),t===null?t=!1:(Dt(t,!0,uv,l,a),l=Ni,Ni=null,t=l!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!l)&&!(t=l===n)&&(t=rs(n,l,gf),t===null?t=!1:(Dt(t,!0,ov,l,n),l=Ni,ss=Ni=null,t=l!==null)),t):!1}function R0(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Wt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(_(566));var t=[];Dt(this._fragmentFiber.child,!1,fd,t,void 0,void 0);var a=e!==!1;if(t.length===0){var n=eg(this._fragmentFiber);if(n=a?n[1]||n[0]||oi(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){e=Fe(n),R0(e,a);return}if(n=Fe(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=a?t.length-1:0;n!==(a?-1:t.length);){var i=t[n];i.tag===6?(i=Fe(i),R0(i,a)):Fe(i).scrollIntoView(e),n+=a?-1:1}};function A1(e,t){return e=Fe(e),Dm(e,t),!1}function Dm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Rm(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];e.addEventListener(i.type,i.attachedListener,nl(i.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(l){for(var u=0,o=0;o<ba.length;o++){var c=ba[o];(c.fragmentInstance!==t||c.observer!==l||c.instance!==e)&&(ba[u++]=c)}ba.length=u,l.observe(e)}),Dm(e,t))}function M1(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];e.removeEventListener(i.type,i.attachedListener,nl(i.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(l){typeof l.rootMargin=="string"?z1(t,l,e):l.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function pr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":pr(a),Vo(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function D1(e,t,a,n){for(;e.nodeType===1;){var i=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[fu])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=ca(e.nextSibling),e===null)break}return null}function R1(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ca(e.nextSibling),e===null))return null;return e}function Bm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ca(e.nextSibling),e===null))return null;return e}function mr(e){return e.data==="$?"||e.data==="$~"}function gd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function B1(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function ca(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var hr=null;function B0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return ca(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function L0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function L1(e,t){function a(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return n}function U1(e){k0(function(){k0(function(t){return e(t)})})}function Lm(e,t,a){switch(t=nu(a),e){case"html":if(e=t.documentElement,!e)throw Error(_(452));return e;case"head":if(e=t.head,!e)throw Error(_(453));return e;case"body":if(e=t.body,!e)throw Error(_(454));return e;default:throw Error(_(451))}}function Um(e,t,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&_e(e,t,n,null,f1,i)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ma&&(e.onclick=null),Vo(e)}function cs(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Vo(e)}var sa=new Map,U0=new Set;function iu(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var an=he.d;he.d={f:H1,r:G1,D:q1,C:j1,L:Y1,m:X1,X:Q1,S:V1,M:K1};function H1(){var e=an.f(),t=ic();return e||t}function G1(e){var t=sl(e);t!==null&&t.tag===5&&t.type==="form"?xp(t):an.r(e)}var gl=typeof document>"u"?null:document;function Hm(e,t,a){var n=gl;if(n&&typeof t=="string"&&t){var i=la(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),U0.has(i)||(U0.add(i),e={rel:e,crossOrigin:a,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),ft(t,"link",e),nt(t),n.head.appendChild(t)))}}function q1(e){an.D(e),Hm("dns-prefetch",e,null)}function j1(e,t){an.C(e,t),Hm("preconnect",e,t)}function Y1(e,t,a){an.L(e,t,a);var n=gl;if(n&&e&&t){var i='link[rel="preload"][as="'+la(t)+'"]';t==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+la(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+la(a.imageSizes)+'"]')):i+='[href="'+la(e)+'"]';var l=i;switch(t){case"style":l=il(e);break;case"script":l=pl(e)}if(!(sa.has(l)||(e=Ee({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),sa.set(l,e),n.querySelector(i)!==null||t==="style"&&n.querySelector(bu(l))||t==="script"&&n.querySelector(yu(l))))){var u=n.createElement("link");ft(u,"link",e),t==="style"&&(u[bo]=!0,u.onload=u.onerror=function(){gg(u)}),nt(u),n.head.appendChild(u)}}}function X1(e,t){an.m(e,t);var a=gl;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+la(n)+'"][href="'+la(e)+'"]',l=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=pl(e)}if(!sa.has(l)&&(e=Ee({rel:"modulepreload",href:e},t),sa.set(l,e),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(yu(l)))return}n=a.createElement("link"),ft(n,"link",e),nt(n),a.head.appendChild(n)}}}function V1(e,t,a){an.S(e,t,a);var n=gl;if(n&&e){var i=Gi(n).hoistableStyles,l=il(e);t=t||"default";var u=i.get(l);if(!u){var o={loading:0,preload:null};if(u=n.querySelector(bu(l)))o.loading=5;else{e=Ee({rel:"stylesheet",href:e,"data-precedence":t},a),(a=sa.get(l))&&pd(e,a);var c=u=n.createElement("link");nt(c),ft(c,"link",e),c._p=new Promise(function(g,h){c.onload=g,c.onerror=h}),c.addEventListener("load",function(){o.loading|=1}),c.addEventListener("error",function(){o.loading|=2}),o.loading|=4,co(u,t,n)}u={type:"stylesheet",instance:u,count:1,state:o},i.set(l,u)}}}function Q1(e,t){an.X(e,t);var a=gl;if(a&&e){var n=Gi(a).hoistableScripts,i=pl(e),l=n.get(i);l||(l=a.querySelector(yu(i)),l||(e=Ee({src:e,async:!0},t),(t=sa.get(i))&&md(e,t),l=a.createElement("script"),nt(l),ft(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(i,l))}}function K1(e,t){an.M(e,t);var a=gl;if(a&&e){var n=Gi(a).hoistableScripts,i=pl(e),l=n.get(i);l||(l=a.querySelector(yu(i)),l||(e=Ee({src:e,async:!0,type:"module"},t),(t=sa.get(i))&&md(e,t),l=a.createElement("script"),nt(l),ft(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(i,l))}}function H0(e,t,a,n){var i=(i=yn.current)?iu(i):null;if(!i)throw Error(_(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=il(a.href),t=Gi(i).hoistableStyles,n=t.get(a),n||(n={type:"style",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=il(a.href);var l=Gi(i).hoistableStyles,u=l.get(e);if(u||(i=i.ownerDocument||i,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,u),(l=i.querySelector(bu(e)))?l._p||(u.instance=l,u.state.loading=5):(l=sa.get(e),l||(l={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},sa.set(e,l)),Z1(i,e,l,u.state))),t&&n===null)throw Error(_(528,""));return u}if(t&&n!==null)throw Error(_(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=pl(a),t=Gi(i).hoistableScripts,n=t.get(a),n||(n={type:"script",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(_(444,e))}}function il(e){return'href="'+la(e)+'"'}function bu(e){return'link[rel="stylesheet"]['+e+"]"}function Gm(e){return Ee({},e,{"data-precedence":e.precedence,precedence:null})}function Z1(e,t,a,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[bo]!==!0){n.loading=1;return}}else t=e.createElement("link"),t[bo]=!0,t.onload=t.onerror=gg.bind(null,t),ft(t,"link",a),nt(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}function pl(e){return'[src="'+la(e)+'"]'}function yu(e){return"script[async]"+e}function G0(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+la(a.href)+'"]');if(n)return t.instance=n,nt(n),n;var i=Ee({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),nt(n),ft(n,"style",i),co(n,a.precedence,e),t.instance=n;case"stylesheet":i=il(a.href);var l=e.querySelector(bu(i));if(l)return t.state.loading|=4,t.instance=l,nt(l),l;n=Gm(a),(i=sa.get(i))&&pd(n,i),l=(e.ownerDocument||e).createElement("link"),nt(l);var u=l;return u._p=new Promise(function(o,c){u.onload=o,u.onerror=c}),ft(l,"link",n),t.state.loading|=4,co(l,a.precedence,e),t.instance=l;case"script":return l=pl(a.src),(i=e.querySelector(yu(l)))?(t.instance=i,nt(i),i):(n=a,(i=sa.get(l))&&(n=Ee({},a),md(n,i)),e=e.ownerDocument||e,i=e.createElement("script"),nt(i),ft(i,"link",n),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(_(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,co(n,a.precedence,e));return t.instance}function co(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,l=i,u=0;u<n.length;u++){var o=n[u];if(o.dataset.precedence===t)l=o;else if(l!==i)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function pd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function md(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var so=null;function q0(e,t,a){if(so===null){var n=new Map,i=so=new Map;i.set(a,n)}else i=so,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),i=0;i<a.length;i++){var l=a[i];if(!(l[fu]||l[ct]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var u=l.getAttribute(t)||"";u=e+u;var o=n.get(u);o?o.push(l):n.set(u,[l])}}return n}function vr(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function J1(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function j0(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function qm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function jm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Y0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=jm(t),e.suspenseyImages.push(t)),e=F1.bind(e),t.decode().then(e,e))}function I1(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=il(n.href),l=t.querySelector(bu(i));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=lu.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=l,nt(l);return}l=t.ownerDocument||t,n=Gm(n),(i=sa.get(i))&&pd(n,i),l=l.createElement("link"),nt(l);var u=l;u._p=new Promise(function(o,c){u.onload=o,u.onerror=c}),ft(l,"link",n),a.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=lu.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var ro=0;function W1(e,t){return e.stylesheets&&e.count===0&&fo(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&fo(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&ro===0&&(ro=62500*p1());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&fo(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>ro?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function Ym(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)fo(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function lu(){this.count--,Ym(this)}function F1(){this.imgCount--,Ym(this)}var jo=null;function fo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,jo=new Map,t.forEach($1,e),jo=null,lu.call(e))}function $1(e,t){if(!(t.state.loading&4)){var a=jo.get(e);if(a)var n=a.get(null);else{a=new Map,jo.set(e,a);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<i.length;l++){var u=i[l];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),n=u)}n&&a.set(null,n)}i=t.instance,u=i.getAttribute("data-precedence"),l=a.get(u)||n,l===n&&a.set(null,i),a.set(u,i),this.count++,n=lu.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),l?l.parentNode.insertBefore(i,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var ll={$$typeof:Aa,Provider:null,Consumer:null,_currentValue:Jn,_currentValue2:Jn,_threadCount:0};function P1(e,t,a,n,i,l,u,o,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Lc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lc(0),this.hiddenUpdates=Lc(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=l,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Xm(e,t,a,n,i,l,u,o,c,g,h,f){return e=new P1(e,t,a,u,c,g,h,f,o),t=1,l===!0&&(t|=24),l=At(3,null,null,t),e.current=l,l.stateNode=e,t=Br(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:a,cache:t},Hr(l),e}function Vm(e){return e?(e=Bi,e):Bi}function Qm(e,t,a,n,i,l){i=Vm(i),n.context===null?n.context=i:n.pendingContext=i,n=xn(t),n.payload={element:a},l=l===void 0?null:l,l!==null&&(n.callback=l),a=Sn(e,n,t),a!==null&&(Mt(a,e,t),Ul(a,e,t))}function X0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function hd(e,t){X0(e,t),(e=e.alternate)&&X0(e,t)}function Km(e){if(e.tag===13||e.tag===31){var t=ri(e,67108864);t!==null&&Mt(t,e,67108864),hd(e,67108864)}}function V0(e){if(e.tag===13||e.tag===31){var t=Jt();t=Tr(t);var a=ri(e,t);a!==null&&Mt(a,e,t),hd(e,t)}}var ul=!0;function ey(e,t,a,n){var i=Q.T;Q.T=null;var l=he.p;try{he.p=2,vd(e,t,a,n)}finally{he.p=l,Q.T=i}}function ty(e,t,a,n){var i=Q.T;Q.T=null;var l=he.p;try{he.p=8,vd(e,t,a,n)}finally{he.p=l,Q.T=i}}function vd(e,t,a,n){if(ul){var i=br(n);if(i===null)ls(e,t,n,Yo,a),Q0(e,n);else if(ny(i,e,t,a,n))n.stopPropagation();else if(Q0(e,n),t&4&&-1<ay.indexOf(e)){for(;i!==null;){var l=sl(i);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var u=Xn(l.pendingLanes);if(u!==0){var o=l;for(o.pendingLanes|=2,o.entangledLanes|=2;u;){var c=1<<31-Zt(u);o.entanglements[1]|=c,u&=~c}Ga(l),(me&6)===0&&(Lo=Qt()+500,vu(0,!1))}}break;case 31:case 13:o=ri(l,2),o!==null&&Mt(o,l,2),ic(),hd(l,2)}if(l=br(n),l===null&&ls(e,t,n,Yo,a),l===i)break;i=l}i!==null&&n.stopPropagation()}else ls(e,t,n,null,a)}}function br(e){return e=Er(e),bd(e)}var Yo=null;function bd(e){if(Yo=null,e=Kn(e),e!==null){var t=cu(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=F0(t),e!==null)return e;e=null}else if(a===31){if(e=$0(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Yo=e,null}function Zm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(hv()){case ig:return 2;case lg:return 8;case vo:case vv:return 32;case ug:return 268435456;default:return 32}default:return 32}}var yr=!1,En=null,Nn=null,zn=null,uu=new Map,ou=new Map,fn=[],ay="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Q0(e,t){switch(e){case"focusin":case"focusout":En=null;break;case"dragenter":case"dragleave":Nn=null;break;case"mouseover":case"mouseout":zn=null;break;case"pointerover":case"pointerout":uu.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ou.delete(t.pointerId)}}function El(e,t,a,n,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[i]},t!==null&&(t=sl(t),t!==null&&Km(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function ny(e,t,a,n,i){switch(t){case"focusin":return En=El(En,e,t,a,n,i),!0;case"dragenter":return Nn=El(Nn,e,t,a,n,i),!0;case"mouseover":return zn=El(zn,e,t,a,n,i),!0;case"pointerover":var l=i.pointerId;return uu.set(l,El(uu.get(l)||null,e,t,a,n,i)),!0;case"gotpointercapture":return l=i.pointerId,ou.set(l,El(ou.get(l)||null,e,t,a,n,i)),!0}return!1}function Jm(e){var t=Kn(e.target);if(t!==null){var a=cu(t);if(a!==null){if(t=a.tag,t===13){if(t=F0(a),t!==null){e.blockedOn=t,vf(e.priority,function(){V0(a)});return}}else if(t===31){if(t=$0(a),t!==null){e.blockedOn=t,vf(e.priority,function(){V0(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function go(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=br(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Ss=n,a.target.dispatchEvent(n),Ss=null}else return t=sl(a),t!==null&&Km(t),e.blockedOn=a,!1;t.shift()}return!0}function K0(e,t,a){go(e)&&a.delete(t)}function iy(){yr=!1,En!==null&&go(En)&&(En=null),Nn!==null&&go(Nn)&&(Nn=null),zn!==null&&go(zn)&&(zn=null),uu.forEach(K0),ou.forEach(K0)}function Ku(e,t){e.blockedOn===t&&(e.blockedOn=null,yr||(yr=!0,$e.unstable_scheduleCallback($e.unstable_NormalPriority,iy)))}var Zu=null;function Z0(e){Zu!==e&&(Zu=e,$e.unstable_scheduleCallback($e.unstable_NormalPriority,function(){Zu===e&&(Zu=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],i=e[t+2];if(typeof n!="function"){if(bd(n||a)===null)continue;break}var l=sl(a);l!==null&&(e.splice(t,3),t-=3,Hs(l,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function ol(e){function t(c){return Ku(c,e)}En!==null&&Ku(En,e),Nn!==null&&Ku(Nn,e),zn!==null&&Ku(zn,e),uu.forEach(t),ou.forEach(t);for(var a=0;a<fn.length;a++){var n=fn[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<fn.length&&(a=fn[0],a.blockedOn===null);)Jm(a),a.blockedOn===null&&fn.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],l=a[n+1],u=i[Rt]||null;if(typeof l=="function")u||Z0(a);else if(u){var o=null;if(l&&l.hasAttribute("formAction")){if(i=l,u=l[Rt]||null)o=u.formAction;else if(bd(i)!==null)continue}else o=u.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),Z0(a)}}}function Im(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(u){return i=u})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function yd(e){this._internalRoot=e}oc.prototype.render=yd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(_(409));var a=t.current,n=Jt();Qm(a,n,e,t,null,null)};oc.prototype.unmount=yd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Qm(e.current,2,null,e,null,null),ic(),t[cl]=null}};function oc(e){this._internalRoot=e}oc.prototype.unstable_scheduleHydration=function(e){if(e){var t=fg();e={blockedOn:null,target:e,priority:t};for(var a=0;a<fn.length&&t!==0&&t<fn[a].priority;a++);fn.splice(a,0,e),a===0&&Jm(e)}};var J0=I0.version;if(J0!=="19.3.1")throw Error(_(527,J0,"19.3.1"));he.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(_(188)):(e=Object.keys(e).join(","),Error(_(268,e)));return e=lv(t),e=e!==null?P0(e):null,e=e===null?null:e.stateNode,e};var ly={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Q,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Nl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Nl.isDisabled&&Nl.supportsFiber))try{su=Nl.inject(ly),Kt=Nl}catch{}var Nl;cc.createRoot=function(e,t){if(!W0(e))throw Error(_(299));var a=!1,n="",i=Op,l=kp,u=Ap;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=Xm(e,1,!1,null,null,a,n,null,i,l,u,Im),e[cl]=t.current,rd(e),new yd(t)};cc.hydrateRoot=function(e,t,a){if(!W0(e))throw Error(_(299));var n=!1,i="",l=Op,u=kp,o=Ap,c=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(l=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(c=a.formState)),t=Xm(e,1,!0,t,a??null,n,i,c,l,u,o,Im),t.context=Vm(null),a=t.current,n=Jt(),n=Tr(n),i=xn(n),i.callback=null,Sn(a,i,n),a=n,t.current.lanes=a,du(t,a),Ga(t),e[cl]=t.current,rd(e),new oc(t)};cc.version="19.3.1"});var Pm=wa((S2,$m)=>{"use strict";function Fm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Fm)}catch(e){console.error(e)}}Fm(),$m.exports=Wm()});var th=wa(sc=>{"use strict";var uy=Symbol.for("react.transitional.element"),oy=Symbol.for("react.fragment");function eh(e,t,a){var n=null;if(a!==void 0&&(n=""+a),t.key!==void 0&&(n=""+t.key),"key"in t){a={};for(var i in t)i!=="key"&&(a[i]=t[i])}else a=t;return t=a.ref,{$$typeof:uy,type:e,key:n,ref:t!==void 0?t:null,props:a}}sc.Fragment=oy;sc.jsx=eh;sc.jsxs=eh});var ue=wa((w2,ah)=>{"use strict";ah.exports=th()});var Ve=j(Qe(),1),zh=j(Pm(),1);var ra=j(Qe(),1),Bt=j(ue(),1);function K({variant:e="primary",size:t="md",loading:a=!1,icon:n,iconRight:i,children:l,className:u,disabled:o,onClick:c,onPointerEnter:g,type:h="button",ref:f,...r}){let m=typeof l=="string"?l:void 0,y=l!=null&&l!==!1&&l!=="",w=!y&&!!(n||i),E=cy.includes(e)?e:"primary",d=sy.includes(t)?t:"md",s=(0,ra.useRef)(null),p=(0,ra.useRef)(0),[v,x]=(0,ra.useState)(!1);(0,ra.useEffect)(()=>x(!0),[]);let b=m??"label",S=a&&n?"spinner":ih(n),O=ih(i),B=`${b}|${S}|${O}`,M=(0,ra.useRef)(B);return(0,ra.useLayoutEffect)(()=>{let k=s.current;if(!k)return;let V=k.getBoundingClientRect().width,F=p.current,fe=M.current!==B;p.current=V,M.current=B,!(!fe||!F||Math.abs(F-V)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||k.animate([{width:`${F}px`},{width:`${V}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,Bt.jsxs)(Bt.Fragment,{children:[(0,Bt.jsx)("style",{href:"ui-button-clean",precedence:"default",children:fy}),(0,Bt.jsxs)("button",{type:h,className:["ui-buttonc",u].filter(Boolean).join(" "),"data-variant":E,"data-size":d,"data-loading":a||void 0,"data-icon-only":w||void 0,"data-icon-left":!w&&!!n||void 0,"data-icon-right":!w&&!!i||void 0,"data-ready":v||void 0,ref:k=>{s.current=k,typeof f=="function"?f(k):f&&(f.current=k)},disabled:o,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:k=>{if(a){k.preventDefault();return}c?.(k)},onPointerEnter:k=>{let V=k.currentTarget.querySelector(".ui-buttonc__label");V&&m&&!r.title&&(V.title=V.scrollWidth>V.clientWidth+1?m:""),g?.(k)},...r,children:[n&&(0,Bt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:nh,children:a?(0,Bt.jsx)(ry,{}):n},`icon-${S}`),y&&(0,Bt.jsx)("span",{className:"ui-buttonc__label","data-text":m,dir:"auto",children:l},`label-${b}`),i&&(0,Bt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:nh,children:i},`icon-right-${O}`)]})]})}var cy=["primary","secondary","ghost","destructive"],sy=["sm","md","lg"],nh=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},ry=()=>(0,Bt.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,Bt.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,Bt.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),_d=new WeakMap,dy=1;function ih(e){if(!(0,ra.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return _d.has(t)||_d.set(t,dy++),_d.get(t)}var fy=`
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
`;var Pe=j(Qe(),1),Ft=j(ue(),1);function xa({options:e,value:t,defaultValue:a,onChange:n,size:i="md",variant:l="buttons",fullWidth:u=!1,kind:o="radio",disabled:c=!1,"aria-label":g,"aria-labelledby":h,className:f}){let r=(0,Pe.useMemo)(()=>{let C=new Set;return(Array.isArray(e)?e:[]).filter(L=>!L||L.value==null||C.has(String(L.value))?!1:(C.add(String(L.value)),!0))},[e]),m=i==="sm"||i==="lg"?i:"md",y=l==="tray"||l==="underline"?l:"buttons",[w,E]=(0,Pe.useState)(()=>a??r.find(C=>!C.disabled)?.value),d=t!==void 0?t:w,s=(0,Pe.useRef)(null),p=(0,Pe.useRef)(null),v=(0,Pe.useRef)(null),x=(0,Pe.useRef)(null),b=(0,Pe.useRef)(d);b.current=d;let S=(0,Pe.useRef)(!1),O=(0,Pe.useRef)(0),B=(0,Pe.useRef)(void 0),M=(0,Pe.useRef)(null),k=()=>Array.from(v.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),V=r.findIndex(C=>C.value===d),F=V>=0?V:r.findIndex(C=>!C.disabled),fe=C=>{let L=r.find(X=>X.value===C);!L||L.disabled||c||C===b.current||(b.current=C,t===void 0&&E(C),n?.(C))},ge=()=>{let C=k();if(!C.length||!v.current)return;let L=getComputedStyle(C[0]),X=parseFloat(L.paddingLeft)+parseFloat(L.paddingRight),ce=C.map(te=>te.firstElementChild.offsetWidth+X);u?(v.current.style.setProperty("--ui-segc-min",`${Math.max(...ce)}px`),C.forEach(te=>te.style.width="")):C.forEach((te,q)=>te.style.width=`${ce[q]}px`)},re=C=>{let L=v.current,X=x.current;if(!L||!X)return;let ce=L.querySelector(":scope > .ui-segc__opt[data-active]");if(!ce||!ce.offsetWidth){X.style.opacity="0";return}let te=ce.offsetLeft,q=ce.offsetWidth;if(y==="underline"){let yt=ce.firstElementChild;te+=yt.offsetLeft,q=yt.offsetWidth}let we=!X.dataset.ready||!C&&!S.current,Gt=parseFloat(X.style.left)||0;!we&&te!==Gt&&(X.dataset.dir=te>Gt?"right":"left"),we&&(X.style.transition="none"),X.style.opacity="1",X.style.left=`${te}px`,X.style.right=`${L.clientWidth-te-q}px`,we&&(X.dataset.ready="1",X.offsetWidth,X.style.transition="")},Z=()=>{let C=p.current;if(!C)return;let L=C.scrollWidth-C.clientWidth;s.current?.toggleAttribute("data-overflow",L>1),C.style.setProperty("--ui-segc-fade-l",C.scrollLeft>1?"24px":"0px"),C.style.setProperty("--ui-segc-fade-r",C.scrollLeft<L-1?"24px":"0px")},W=C=>{let L=p.current,X=v.current,ce=X?.querySelector(":scope > .ui-segc__opt[data-active]");if(!L||!X||!ce||L.scrollWidth<=L.clientWidth+1)return;let te=X.offsetLeft+ce.offsetLeft-(L.clientWidth-ce.offsetWidth)/2;L.scrollTo({left:Math.max(0,te),behavior:C?"smooth":"auto"})};(0,Pe.useLayoutEffect)(()=>{let C=v.current,L=p.current;if(!C||!L)return;let X=()=>{ge(),re(!1),Z()};X();let ce=requestAnimationFrame(()=>s.current?.setAttribute("data-ready","")),te=0,q=new ResizeObserver(()=>{cancelAnimationFrame(te),te=requestAnimationFrame(X)});return q.observe(L),q.observe(C),C.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(we=>q.observe(we)),()=>{q.disconnect(),cancelAnimationFrame(te),cancelAnimationFrame(ce)}},[r.length,u,y,m]),(0,Pe.useLayoutEffect)(()=>{if(B.current===d)return;let C=B.current===void 0;B.current=d,C||(S.current=!0,clearTimeout(O.current),O.current=window.setTimeout(()=>S.current=!1,240)),re(!C),W(!C);let L=v.current;!C&&L&&L.contains(document.activeElement)&&k()[V]?.focus({preventScroll:!0})},[d]),(0,Pe.useEffect)(()=>()=>clearTimeout(O.current),[]);let Y=C=>{let L=r.filter(we=>!we.disabled);if(!L.length||c)return;let X=o==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],ce=o==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],te=L.findIndex(we=>we.value===b.current),q;X.includes(C.key)?q=L[(te-1+L.length)%L.length]:ce.includes(C.key)?q=L[(te+1)%L.length]:C.key==="Home"?q=L[0]:C.key==="End"&&(q=L[L.length-1]),q&&(C.preventDefault(),fe(q.value),k()[r.indexOf(q)]?.focus())},oe=C=>{let L=-1,X=1/0;return k().forEach((ce,te)=>{let q=ce.getBoundingClientRect(),we=C<q.left?q.left-C:C>q.right?C-q.right:0;we<X&&(X=we,L=te)}),r[L]},z=()=>{M.current=null,s.current?.removeAttribute("data-pressed")},G=C=>{if(c||C.button!==0)return;let L=oe(C.clientX);if(!L||L.disabled)return;let X=C.pointerType==="touch",ce=!X||L.value===b.current;if(M.current={id:C.pointerId,touch:X,drag:ce,x:C.clientX,moved:!1},ce&&s.current?.setAttribute("data-pressed",""),!X){fe(L.value);try{C.currentTarget.setPointerCapture(C.pointerId)}catch{}}},Se=C=>{let L=M.current;if(!L||L.id!==C.pointerId||!L.moved&&Math.abs(C.clientX-L.x)<(L.touch?8:3)||(L.moved=!0,!L.drag))return;let X=oe(C.clientX);X&&!X.disabled&&fe(X.value)},Ue=C=>{let L=M.current;if(!(!L||L.id!==C.pointerId)){if(L.touch&&!L.moved){let X=oe(C.clientX);X&&fe(X.value)}z()}},ee=o==="tabs";return(0,Ft.jsxs)("div",{ref:s,className:["ui-segc",f].filter(Boolean).join(" "),"data-size":m,"data-variant":y,"data-full":u||void 0,"data-disabled":c||void 0,children:[(0,Ft.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:py}),(0,Ft.jsx)("div",{ref:p,className:"ui-segc__scroller",onScroll:Z,children:(0,Ft.jsxs)("div",{ref:v,className:"ui-segc__track",role:ee?"tablist":"radiogroup","aria-label":g,"aria-labelledby":h,"aria-disabled":c||void 0,"aria-orientation":ee?"horizontal":void 0,onKeyDown:Y,onPointerDown:G,onPointerMove:Se,onPointerUp:Ue,onPointerCancel:z,onLostPointerCapture:z,children:[(0,Ft.jsx)("span",{ref:x,className:"ui-segc__pill","aria-hidden":"true"}),r.map((C,L)=>{let X=L===V,ce=C.label??(C.icon?null:String(C.value)),te=gy(C.count);return(0,Ft.jsx)("button",{type:"button",className:"ui-segc__opt",role:ee?"tab":"radio","aria-checked":ee?void 0:X,"aria-selected":ee?X:void 0,"aria-controls":ee?C.controls:void 0,"aria-label":C.ariaLabel,"data-active":X||void 0,disabled:C.disabled||c,tabIndex:L===F?0:-1,onClick:()=>fe(C.value),children:(0,Ft.jsxs)("span",{className:"ui-segc__content",children:[C.icon&&(0,Ft.jsx)("span",{className:"ui-segc__icon",onErrorCapture:q=>q.target.style.visibility="hidden",children:C.icon}),ce!=null&&(0,Ft.jsx)("span",{className:"ui-segc__label",dir:"auto",children:ce}),te!=null&&te!==""&&(0,Ft.jsx)("span",{className:"ui-segc__count",children:te},String(te)),C.badge!=null&&(0,Ft.jsx)("span",{className:"ui-segc__badge",children:C.badge})]})},String(C.value))})]})})]})}var gy=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString("en-US"):null:e,py=`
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
`;async function be(e,t={}){let a=await fetch(e,{...t,headers:{"Content-Type":"application/json",...t.headers||{}}}),n=await a.json().catch(()=>({}));if(!a.ok)throw a.status===401&&!window.location.pathname.startsWith("/reins/login")?(window.location.href=`/reins/login?next=${encodeURIComponent(window.location.pathname)}`,new Error("\u9700\u8981 Access Key \u9274\u6743")):new Error(n.error||`\u8BF7\u6C42\u5931\u8D25 (${a.status})`);return n}async function ml(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let a=document.execCommand("copy");return document.body.removeChild(t),a}}function lh(){try{let a=localStorage.getItem("t3-reins-theme");if(a==="dark"||a==="light")return rc(a),a}catch{}let t=typeof window<"u"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light";return rc(t),t}function rc(e){let t=document.documentElement;e==="dark"?(t.classList.add("dark"),t.setAttribute("data-theme","dark")):(t.classList.remove("dark"),t.setAttribute("data-theme","light"));try{localStorage.setItem("t3-reins-theme",e)}catch{}}var dc=j(Qe(),1),Ln=j(ue(),1),my=1,fi=[],Sd=new Set;function Td(){for(let e of Sd)e()}function wd(e){fi=fi.filter(t=>t.id!==e),Td()}function xd(e,t,a){let n=my++,i=a?.duration??3600;return fi=[...fi.slice(-3),{id:n,tone:e,title:t,description:a?.description,duration:i}],Td(),i>0&&Number.isFinite(i)&&window.setTimeout(()=>wd(n),i),n}var I=Object.assign((e,t)=>xd("default",e,t),{success:(e,t)=>xd("success",e,t),error:(e,t)=>xd("error",e,t),dismiss:e=>{e===void 0?(fi=[],Td()):wd(e)}}),hy={default:"#3b82f6",success:"#22c55e",error:"#ef4444"};function uh({position:e="bottom-right"}){let[,t]=(0,dc.useState)(0);return(0,dc.useEffect)(()=>{let a=()=>t(n=>n+1);return Sd.add(a),()=>{Sd.delete(a)}},[]),fi.length===0?null:(0,Ln.jsx)("div",{"data-position":e,role:"status","aria-live":"polite",style:{position:"fixed",right:20,bottom:20,zIndex:80,display:"flex",flexDirection:"column",gap:8,width:"min(360px, calc(100vw - 32px))",pointerEvents:"none"},children:fi.map(a=>(0,Ln.jsxs)("div",{onClick:()=>wd(a.id),style:{pointerEvents:"auto",cursor:"pointer",display:"flex",alignItems:"flex-start",gap:10,padding:"11px 14px",borderRadius:"var(--aui-radius)",background:"var(--reins-shot-bg)",color:"var(--reins-ink)",border:"1px solid var(--reins-border)",boxShadow:"0 10px 28px rgba(15, 23, 42, 0.16)",fontSize:13.5,lineHeight:1.45},children:[(0,Ln.jsx)("span",{"aria-hidden":"true",style:{width:8,height:8,borderRadius:"50%",marginTop:6,flexShrink:0,background:hy[a.tone]}}),(0,Ln.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,Ln.jsx)("div",{style:{fontWeight:600},children:a.title}),a.description&&(0,Ln.jsx)("div",{style:{fontSize:12.5,color:"var(--reins-muted)",marginTop:2},children:a.description})]})]},a.id))})}function oh(){try{let a=localStorage.getItem("t3-reins-lang");if(a==="en"||a==="zh")return fc(a),a}catch{}let t=(typeof navigator<"u"?(navigator.language||"").toLowerCase():"zh").startsWith("zh")?"zh":"en";return fc(t),t}function fc(e){if(!(typeof document>"u")){document.documentElement.lang=e==="en"?"en":"zh-CN",window.location.pathname.startsWith("/reins/login")?document.title=e==="en"?"T3 Reins \xB7 Access Key Gate":"T3 Reins \xB7 \u8BBF\u95EE\u5BC6\u94A5\u9A8C\u8BC1":document.title=e==="en"?"T3 Reins \xB7 Control Plane":"T3 Reins \xB7 \u63A7\u5236\u4E2D\u5FC3";try{localStorage.setItem("t3-reins-lang",e)}catch{}}}function Lt(e,t){return`/reins/assets/guides/${e}-${t}.png`}var pt={zh:{brandRole:"\u63A7\u5236\u4E2D\u5FC3",light:"\u6D45\u8272",dark:"\u6DF1\u8272",openT3:"\u6253\u5F00 T3 Code \u2197",syncError:"\u540C\u6B65\u5931\u8D25",loadProblem:"\u52A0\u8F7D\u5F02\u5E38\uFF1A",nav:{sectionLabel:"\u63A7\u5236\u9762\u677F",bind:"\u6982\u89C8",tunnel:"\u7F51\u7EDC\u4E0E\u95E8\u7981",entries:"\u63A5\u5165\u6E20\u9053",doctor:"\u670D\u52A1\u4E0E\u65E5\u5FD7"},toolbar:{guideBtn:"\u6307\u5F15",refresh:"\u5237\u65B0",refreshedToast:"\u5DF2\u5237\u65B0",openPublic:"\u6253\u5F00 \u2197",copyUrl:"\u590D\u5236\u5730\u5740",copiedUrl:"\u5DF2\u590D\u5236\u5730\u5740",addChannel:"\u6DFB\u52A0\u6E20\u9053"},login:{title:"\u89E3\u9501\u8FDC\u7A0B\u8BBF\u95EE",desc:"\u8F93\u5165\u672C\u673A T3 Reins \u7684 Access Key \u8FDB\u5165 T3 Code\u3002",gateBadge:"Remote Gate",disabledBadge:"\u5BC6\u94A5\u672A\u542F\u7528",label:"Access Key",emptyErr:"\u8BF7\u8F93\u5165 Access Key",invalidErr:"\u5BC6\u94A5\u65E0\u6548",submit:"\u9A8C\u8BC1\u5E76\u8FDB\u5165",okToast:"\u9A8C\u8BC1\u901A\u8FC7\uFF0C\u6B63\u5728\u8DF3\u8F6C",failToast:"\u9A8C\u8BC1\u5931\u8D25",footLeft:"T3 Reins Remote Gate",footLink:"\u63A7\u5236\u4E2D\u5FC3 \u2192"},guide:{zoomHint:"\u70B9\u51FB\u653E\u5927",zoomAria:"\u653E\u5927\u622A\u56FE\uFF1A",switchAria:"\u6B65\u9AA4\u5207\u6362"},connect:{statusTitle:"T3 Code",probingPhases:["\u63A2\u6D4B\u5B9E\u4F8B","\u8FDE\u63A5 RPC"],connected:"\u5DF2\u8FDE\u63A5",pendingPair:"\u5F85\u914D\u5BF9",notFound:"\u672A\u8FD0\u884C",noInstance:"\u672A\u68C0\u6D4B\u5230\u8FD0\u884C\u4E2D\u7684 T3 Code",paired:"\u5DF2\u6388\u6743",unpaired:"\u672A\u914D\u5BF9",refresh:"\u5237\u65B0",rePairBtn:"\u66F4\u6362\u914D\u5BF9",disconnectBtn:"\u65AD\u5F00",clearTitle:"\u65AD\u5F00\u5F53\u524D T3 Code \u914D\u5BF9\uFF1F",clearDesc:"\u65AD\u5F00\u540E\u5C06\u505C\u6B62\u591A\u6E20\u9053\u8DEF\u7531\u8C03\u5EA6\uFF0C\u53EF\u968F\u65F6\u91CD\u65B0\u7C98\u8D34\u914D\u5BF9\u94FE\u63A5\u6062\u590D\u3002",confirmClear:"\u786E\u8BA4\u65AD\u5F00",cancel:"\u53D6\u6D88",clearedToast:"\u5DF2\u65AD\u5F00 T3 Code \u914D\u5BF9",pairTitle:"\u914D\u5BF9\u672C\u5730 T3 Code",pairDesc:"\u5728 T3 Code \u2192 Settings \u2192 Sharing & access \u590D\u5236\u4E00\u6B21\u914D\u5BF9\u94FE\u63A5\u7C98\u8D34\u5230\u8FD9\u91CC\u3002",pairLabel:"\u914D\u5BF9\u94FE\u63A5\u6216 Token",pairEmptyToast:"\u8BF7\u7C98\u8D34\u914D\u5BF9\u94FE\u63A5\u6216 Token",pairOkToast:"\u5DF2\u914D\u5BF9\u8FDE\u63A5 T3 Code",pairFailToast:"\u914D\u5BF9\u5931\u8D25",manualOriginLabel:"\u81EA\u5B9A\u4E49 Origin \u5730\u5740",originLabel:"T3 Code Origin",pairSubmit:"\u7ACB\u5373\u914D\u5BF9",guideBtn:"2 \u6B65\u622A\u56FE\u6307\u5F15",guideTitle:"2 \u6B65\u5B8C\u6210\u914D\u5BF9",guideDesc:"\u4ECE T3 Code \u8BBE\u7F6E\u9875\u590D\u5236\u4E00\u6B21\u914D\u5BF9\u94FE\u63A5\u5373\u53EF\u3002",guideStep1:"\u590D\u5236\u914D\u5BF9\u94FE\u63A5",guideStep1Cue:"\u6253\u5F00 T3 Code \u2192 Settings \u2192 Sharing & access \u2192 Create pairing link",guideStep1Alt:"T3 Code Settings Sharing & access \u622A\u56FE",guideStep1Action:"\u6253\u5F00 T3 Code \u2197",guideStep2:"\u7C98\u8D34\u5E76\u8FDE\u63A5",guideStep2Cue:"\u5C06\u94FE\u63A5\u7C98\u8D34\u81F3\u8F93\u5165\u6846\u70B9\u51FB\u914D\u5BF9\u5373\u53EF",guideStep2Alt:"T3 Reins \u914D\u5BF9\u5F39\u7A97\u622A\u56FE",tileTunnel:"\u516C\u7F51\u96A7\u9053",tileTunnelLocal:"\u4EC5\u672C\u673A",tileGate:"\u8BBF\u95EE\u5BC6\u94A5",tileGateOn:"\u5DF2\u52A0\u9501",tileGateOff:"\u672A\u5F00\u542F",tileChannels:"\u63A5\u5165\u6E20\u9053",activeCountSuffix:" \u4E2A\u5728\u7EBF",workspacesHeading:"\u5DE5\u4F5C\u533A",harnessesHeading:"Agent Harnesses",readySuffix:" \u5C31\u7EEA",showInactive:"\u5C55\u5F00\u672A\u542F\u7528",hideInactive:"\u6536\u8D77\u672A\u542F\u7528",emptyTitle:"\u6682\u65E0\u5DF2\u540C\u6B65\u6570\u636E",emptyText:"\u542F\u52A8\u672C\u673A T3 Code \u5E76\u5B8C\u6210\u914D\u5BF9\u540E\u4F1A\u81EA\u52A8\u5217\u51FA\u5DE5\u4F5C\u533A\u4E0E\u6A21\u578B\u5F15\u64CE\u3002"},tunnel:{modes:{offLabel:"Off \xB7 \u4EC5\u672C\u673A\u8BBF\u95EE",quickLabel:"Quick Tunnel \xB7 \u4E34\u65F6\u57DF\u540D",namedLabel:"Named Tunnel \xB7 \u81EA\u5B9A\u4E49\u57DF\u540D",externalLabel:"External URL \xB7 \u81EA\u5EFA\u53CD\u4EE3"},protocols:{autoLabel:"Auto (QUIC + HTTP/2)",http2Label:"HTTP/2",quicLabel:"QUIC"},sectionTunnel:"Cloudflare \u96A7\u9053",sectionGate:"Access Key \u8FDC\u7A0B\u95E8\u7981",running:"\u5728\u7EBF",error:"\u5F02\u5E38",closed:"\u672A\u5F00\u542F",ready:"\u5C31\u7EEA",offlineBanner:"\u516C\u7F51\u96A7\u9053\u672A\u5F00\u542F \xB7 \u4EC5\u672C\u673A\u8BBF\u95EE",modeLabel:"\u96A7\u9053\u6A21\u5F0F",tokenLabel:"Tunnel Token",hostnameLabel:"\u81EA\u5B9A\u4E49\u57DF\u540D",externalLabel:"\u5916\u90E8 HTTPS \u5730\u5740",protocolLabel:"\u4F20\u8F93\u534F\u8BAE",autoStartLabel:"\u968F\u540E\u53F0\u670D\u52A1\u81EA\u52A8\u62C9\u8D77",cfMissing:"\u672A\u68C0\u6D4B\u5230 cloudflared",save:"\u4FDD\u5B58",stop:"\u505C\u6B62\u96A7\u9053",start:"\u542F\u52A8\u96A7\u9053",checkBin:"\u68C0\u67E5\u4E8C\u8FDB\u5236",savedToast:"\u5DF2\u4FDD\u5B58\u96A7\u9053\u914D\u7F6E",saveFailToast:"\u4FDD\u5B58\u5931\u8D25",startedToast:"\u6B63\u5728\u542F\u52A8\u96A7\u9053",startFailToast:"\u542F\u52A8\u5931\u8D25",stoppedToast:"\u96A7\u9053\u5DF2\u505C\u6B62",cfReadyToast:"cloudflared \u5DF2\u5C31\u7EEA",installFailToast:"\u5B89\u88C5\u68C0\u67E5\u5931\u8D25",akEnableLabel:"\u516C\u7F51\u8BBF\u95EE\u5BC6\u94A5\u9A8C\u8BC1",akKeyConfigured:"\u5DF2\u542F\u7528\u5BC6\u94A5 \xB7 \u672C\u673A 127.0.0.1 \u514D\u5BC6",akKeyDisabled:"\u672A\u542F\u7528 \xB7 \u516C\u7F51\u53EF\u514D\u5BC6\u8FDB\u5165",akEnvDesc:"\u7531\u73AF\u5883\u53D8\u91CF T3_REINS_ACCESS_KEY \u63A5\u7BA1",akManageLabel:"\u5BC6\u94A5\u7BA1\u7406",akGeneratedLabel:"\u65B0\u5BC6\u94A5\uFF08\u4EC5\u672C\u6B21\u5C55\u793A\uFF0C\u8BF7\u59A5\u5584\u4FDD\u5B58\uFF09",akCustomTitle:"\u8BBE\u7F6E\u81EA\u5B9A\u4E49 Access Key",akCustomDesc:"\u8BBE\u7F6E\u4E0D\u5C11\u4E8E 8 \u4F4D\u7684\u56FA\u5B9A\u8FDC\u7A0B\u8BBF\u95EE\u5BC6\u7801\u3002",akCustomLabel:"\u81EA\u5B9A\u4E49\u5BC6\u7801",akCustomPlaceholder:"\u81F3\u5C11 8 \u4F4D\u5BC6\u7801",akGenBtn:"\u968F\u673A\u8F6E\u6362",akCustomBtn:"\u8BBE\u7F6E\u5BC6\u7801\u2026",akSaveBtn:"\u4FDD\u5B58\u5BC6\u7801",akClearBtn:"\u6E05\u9664",akClearTitle:"\u6E05\u9664 Access Key\uFF1F",akClearDesc:"\u82E5\u96A7\u9053\u5904\u4E8E\u5F00\u542F\u72B6\u6001\uFF0C\u6E05\u9664\u540E\u8FDC\u7A0B\u8BBF\u5BA2\u5C06\u65E0\u9700\u5BC6\u7801\u5373\u53EF\u6253\u5F00\u9762\u677F\u3002",akClearedToast:"Access Key \u5DF2\u6E05\u9664",akGenToast:"\u5DF2\u751F\u6210\u5E76\u542F\u7528\u65B0\u5BC6\u94A5",akCustomToast:"\u81EA\u5B9A\u4E49\u5BC6\u7801\u5DF2\u542F\u7528",akToggleOn:"Access Key \u95E8\u7981\u5DF2\u5F00\u542F",akToggleOff:"Access Key \u95E8\u7981\u5DF2\u5173\u95ED",mobileBtn:"\u624B\u673A\u914D\u5BF9",mobileTitle:"\u624B\u673A\u7AEF\u76F4\u8FDE\u914D\u5BF9",mobileDesc:"\u4E3A T3 Mobile (iOS / Android) \u751F\u6210\u4E00\u6B21\u6027\u76F4\u8FDE\u914D\u5BF9\u7801\u3002",mobileLabel:"\u8BBE\u5907\u5907\u6CE8\u540D",mobilePairUrl:"Pairing URL",mobileGenBtn:"\u751F\u6210\u914D\u5BF9\u7801",mobileGenToast:"\u5DF2\u751F\u6210\u624B\u673A\u914D\u5BF9\u94FE\u63A5",mobileFailToast:"\u751F\u6210\u5931\u8D25",guideTitle:"\u96A7\u9053\u914D\u7F6E\u6307\u5F15",guideDesc:"\u6309\u6A21\u5F0F\u67E5\u770B\u5B9E\u666F\u6B65\u9AA4\u6216\u590D\u5236 AI \u534F\u52A9\u6307\u4EE4\u3002",guideModesAria:"\u96A7\u9053\u6307\u5F15\u6A21\u5F0F",guideQuick:"Quick \u96F6\u914D\u7F6E",guideNamed:"Named \u57DF\u540D",guideAi:"AI \u81EA\u52A8\u914D\u7F6E",qStep1:"\u5F00\u542F\u5BC6\u94A5\u4FDD\u62A4",qStep1Cue:"\u5F00\u542F Access Key \u95E8\u7981\u9632\u6B62\u516C\u7F51\u88F8\u5954",qStep2:"\u542F\u52A8 Quick Tunnel",qStep2Cue:"\u6A21\u5F0F\u9009 Quick Tunnel \u2192 \u4FDD\u5B58 \u2192 \u542F\u52A8\u96A7\u9053\uFF0C\u5373\u53EF\u83B7\u53D6\u4E34\u65F6 HTTPS \u5165\u53E3",nStep1:"Cloudflare \u5EFA\u96A7\u9053",nStep1Cue:"\u5728 Zero Trust \u521B\u5EFA\u96A7\u9053\uFF0C\u5C06 Public Hostname \u6307\u5411 127.0.0.1:18789",nStep1Btn:"\u6253\u5F00 Zero Trust \u2197",nStep2:"\u7C98\u8D34 Token \u4E0E\u57DF\u540D",nStep2Cue:"\u6A21\u5F0F\u9009 Named Tunnel\uFF0C\u586B\u5199 Token \u4E0E\u57DF\u540D\u540E\u70B9\u51FB\u542F\u52A8",aStep1:"\u4E00\u952E AI \u914D\u7F6E",aStep1Cue:"\u590D\u5236\u4E0B\u65B9\u6307\u4EE4\u4EA4\u7ED9 Coding Agent\uFF0C\u4EC5\u9700\u6D4F\u89C8\u5668\u6388\u6743\u4E00\u6B21\u5373\u53EF\u5B8C\u6210",aStep1Btn:"\u590D\u5236 AI \u6307\u4EE4",promptModalTitle:"Cloudflare AI \u914D\u7F6E\u6307\u4EE4",promptModalDesc:"\u53D1\u7ED9 Antigravity / Claude Code / Codex \u81EA\u52A8\u5B8C\u6210\u914D\u7F6E\u3002",promptCopied:"\u5DF2\u590D\u5236 AI \u6307\u4EE4"},entries:{guideTitle:"\u591A\u6E20\u9053\u63A5\u5165\u6307\u5F15",guideDesc:"\u98DE\u4E66/Lark\u3001CI Webhook\u3001Telegram\u3001Slack \u5B9E\u666F\u914D\u7F6E\u6B65\u9AA4\u3002",channelSwitchAria:"\u6E20\u9053\u6307\u5F15\u5207\u6362",channels:{feishu:"\u98DE\u4E66 / Lark",webhook:"Webhook (CI/\u544A\u8B66)",bots:"Telegram / Slack"},aiPromptBtn:"AI \u534F\u52A9\u6307\u4EE4",copyPermsBtn:"\u590D\u5236\u98DE\u4E66\u6743\u9650 JSON",copiedPerms:"\u5DF2\u590D\u5236\u98DE\u4E66\u6743\u9650 JSON",fStep1:"\u521B\u5EFA\u4F01\u4E1A\u673A\u5668\u4EBA",fStep1Cue:"\u5728\u98DE\u4E66\u5F00\u653E\u5E73\u53F0\u5F00\u542F\u673A\u5668\u4EBA\u80FD\u529B\u5E76\u83B7\u53D6 App ID \u4E0E App Secret",fStep1Btn:"\u6253\u5F00\u98DE\u4E66\u5F00\u653E\u5E73\u53F0 \u2197",fStep2:"\u5BFC\u5165\u6743\u9650\u5E76\u542F\u52A8",fStep2Cue:"\u6279\u91CF\u5BFC\u5165\u6240\u9700\u6743\u9650 JSON \u540E\u5728\u672C\u9875\u70B9\u51FB\u542F\u52A8\u76F4\u5230\u663E\u793A\u5728\u7EBF",fStep2Btn:"\u67E5\u770B\u6743\u9650 JSON",fStep3:"\u5F00\u542F\u957F\u8FDE\u63A5\u4E8B\u4EF6",fStep3Cue:"\u4E8B\u4EF6\u4E0E\u56DE\u8C03\u9009\u62E9\u300C\u4F7F\u7528\u957F\u8FDE\u63A5\u63A5\u6536\u4E8B\u4EF6\u300D\u5E76\u8BA2\u9605\u4EE5\u4E0B\u4E24\u4E2A\u4E8B\u4EF6 Key",wStep1:"\u521B\u5EFA Webhook \u6E20\u9053",wStep1Cue:"\u9009\u62E9 Generic Webhook \u5E76\u914D\u7F6E\u81EA\u6CBB\u7EA7\u522B (analyze / hitl / auto)",wStep2:"\u5BF9\u63A5 CI / \u544A\u8B66\u7CFB\u7EDF",wStep2Cue:"\u5411 /api/hooks/entry/:id POST JSON\uFF0C\u5916\u90E8\u8F93\u5165\u4F1A\u81EA\u52A8\u9694\u79BB\u5728 <EXTERNAL_MATERIALS>",wViewExampleBtn:"\u67E5\u770B curl \u793A\u4F8B",bStep1:"Telegram Bot",bStep1Cue:"\u586B\u5165 BotFather Token \u4E0E Allowed Chat IDs \u5373\u53EF\u8DEF\u7531\u7FA4\u804A\u6307\u4EE4",bStep2:"Slack App",bStep2Cue:"\u586B\u5165 Bot Token \u4E0E Signing Secret \u5373\u53EF\u8DEF\u7531\u9891\u9053 @ \u63D0\u53CA",newTitle:"\u6DFB\u52A0\u63A5\u5165\u6E20\u9053",newDesc:"\u9009\u62E9\u6E20\u9053\u534F\u8BAE\u4E0E\u9ED8\u8BA4\u7ED1\u5B9A\u5DE5\u4F5C\u533A\u3002",kindLabel:"\u6E20\u9053\u7C7B\u578B",nameLabel:"\u663E\u793A\u540D\u79F0",namePlaceholder:"\u4F8B\u5982\uFF1A\u56E2\u961F\u7814\u53D1\u52A9\u624B / GitHub CI",projectLabel:"\u9ED8\u8BA4\u5DE5\u4F5C\u533A",projectAuto:"\u81EA\u52A8\u5339\u914D\u9996\u4E2A\u5DE5\u4F5C\u533A",providerLabel:"\u9ED8\u8BA4 Harness",providerAuto:"\u81EA\u52A8\u9009\u62E9\u5C31\u7EEA\u5F15\u64CE",modelLabel:"\u9ED8\u8BA4\u6A21\u578B",modelOptional:!0,modelPlaceholder:"\u7559\u7A7A\u4F7F\u7528\u5F15\u64CE\u9ED8\u8BA4\u6A21\u578B",webhookSecretLabel:"Webhook Bearer Secret\uFF08\u4EC5\u5C55\u793A\u4E00\u6B21\uFF09",copyHookToast:"\u5DF2\u590D\u5236 Webhook URL",dismissSecret:"\u6536\u8D77",createBtn:"\u521B\u5EFA\u6E20\u9053",createdToast:"\u6E20\u9053\u5DF2\u521B\u5EFA",createFailToast:"\u521B\u5EFA\u5931\u8D25",emptyTitle:"\u5C1A\u672A\u6DFB\u52A0\u63A5\u5165\u6E20\u9053",emptyText:"\u652F\u6301\u98DE\u4E66\u3001Webhook (CI/\u544A\u8B66)\u3001Telegram \u4E0E Slack\u3002",stop:"\u505C\u6B62",start:"\u542F\u52A8",stoppedToast:"\u6E20\u9053\u5DF2\u505C\u6B62",startedToast:"\u6E20\u9053\u5DF2\u542F\u52A8",inspectBtn:"\u8C03\u8BD5 / \u6A21\u62DF",deleteBtn:"\u5220\u9664",deleteTitle:"\u5220\u9664\u6B64\u63A5\u5165\u6E20\u9053\uFF1F",deleteDescPrefix:"\u786E\u5B9A\u5220\u9664\u300C",deleteDescSuffix:"\u300D\u5417\uFF1F\u5220\u9664\u540E\u5BF9\u5E94\u8FDE\u63A5\u4E0E Webhook \u5730\u5740\u7ACB\u5373\u5931\u6548\u3002",deletedToast:"\u5DF2\u5220\u9664\u6E20\u9053",confirmDelete:"\u5220\u9664",inspectPrefix:"\u8DEF\u7531\u8C03\u8BD5 \xB7 ",inspectDesc:"\u6D4B\u8BD5 Dispatch \u8DEF\u7531\u8BA1\u5212\u3001Card 2.0 \u7ED3\u6784\u4E0E\u8FD1\u671F\u89E6\u53D1\u65E5\u5FD7\u3002",simPlaceholder:"/reins help",runSimBtn:"\u8FD0\u884C\u6A21\u62DF",permsModalTitle:"\u98DE\u4E66\u6743\u9650 JSON \u4E0E\u6307\u4EE4\u901F\u67E5",permsModalDesc:"\u7C98\u8D34\u81F3\u98DE\u4E66\u300C\u6743\u9650\u7BA1\u7406 \u2192 \u6279\u91CF\u5BFC\u5165/\u5BFC\u51FA\u6743\u9650\u300D\u3002",webhookModalTitle:"Webhook \u8C03\u7528\u793A\u4F8B",webhookModalDesc:"\u6240\u6709\u5916\u90E8 JSON \u8D1F\u8F7D\u90FD\u4F1A\u9694\u79BB\u5C01\u88C5\u540E\u518D\u4EA4\u7531 Agent \u5904\u7406\u3002",promptModalTitle:"\u98DE\u4E66 AI \u534F\u52A9\u6307\u4EE4",promptModalDesc:"\u53D1\u7ED9\u4EFB\u610F Coding Agent \u81EA\u52A8\u6838\u5BF9\u63A5\u5165\u70B9\u3002",copiedPrompt:"\u5DF2\u590D\u5236\u98DE\u4E66 AI \u6307\u4EE4"},doctor:{sectionService:"\u540E\u53F0\u670D\u52A1\u4E0E\u76D1\u542C",daemonLabel:"\u7CFB\u7EDF\u5E38\u9A7B\u670D\u52A1",proxyLabel:"\u672C\u5730\u7F51\u5173 & CLI",proxyOnline:"\u76D1\u542C\u4E2D",rpcLabel:"T3 RPC",svcRunning:"\u8FD0\u884C\u4E2D",svcInstalled:"\u5DF2\u5B89\u88C5(\u5DF2\u505C\u6B62)",svcUninstalled:"\u672A\u5B89\u88C5",svcCliMissing:"CLI \u672A\u94FE\u63A5",installBtn:"\u5B89\u88C5\u81EA\u542F",restartBtn:"\u91CD\u542F\u670D\u52A1",logsBtn:"\u5237\u65B0",copyLogsBtn:"\u590D\u5236",uninstallBtn:"\u5378\u8F7D",uninstallTitle:"\u5378\u8F7D\u540E\u53F0\u5E38\u9A7B\u670D\u52A1\uFF1F",uninstallDesc:"\u5378\u8F7D\u540E T3 Reins \u5C06\u4E0D\u4F1A\u5728\u5F00\u673A\u65F6\u81EA\u52A8\u8FD0\u884C\u3002",uninstallConfirm:"\u786E\u8BA4\u5378\u8F7D",installToast:"\u5DF2\u5B89\u88C5\u5E76\u542F\u52A8\u540E\u53F0\u670D\u52A1",restartToast:"\u6B63\u5728\u91CD\u542F\u540E\u53F0\u670D\u52A1",uninstallToast:"\u5DF2\u5378\u8F7D\u540E\u53F0\u670D\u52A1",logsCopied:"\u5DF2\u590D\u5236\u65E5\u5FD7",logsUpdated:"\u65E5\u5FD7\u5DF2\u66F4\u65B0",stdoutTab:"stdout",stderrTab:"stderr",emptyLog:"(\u6682\u65E0\u8F93\u51FA)"}},en:{brandRole:"Control Plane",light:"Light",dark:"Dark",openT3:"Open T3 Code \u2197",syncError:"Sync failed",loadProblem:"Failed to load status: ",nav:{sectionLabel:"Control Plane",bind:"Overview",tunnel:"Network",entries:"Channels",doctor:"System"},toolbar:{guideBtn:"Guide",refresh:"Refresh",refreshedToast:"Refreshed",openPublic:"Open \u2197",copyUrl:"Copy URL",copiedUrl:"Copied URL",addChannel:"Add Channel"},login:{title:"Unlock Remote Access",desc:"Enter this host's T3 Reins Access Key to continue.",gateBadge:"Remote Gate",disabledBadge:"Key Disabled",label:"Access Key",emptyErr:"Enter Access Key",invalidErr:"Invalid Access Key",submit:"Unlock & Continue",okToast:"Verified, redirecting",failToast:"Verification failed",footLeft:"T3 Reins Remote Gate",footLink:"Control Plane \u2192"},guide:{zoomHint:"Click to expand",zoomAria:"Expand screenshot: ",switchAria:"Guide steps"},connect:{statusTitle:"T3 Code",probingPhases:["Probing runtime","Connecting RPC"],connected:"Connected",pendingPair:"Needs Pairing",notFound:"Offline",noInstance:"No running T3 Code instance found",paired:"Paired",unpaired:"Not Paired",refresh:"Refresh",rePairBtn:"Re-pair",disconnectBtn:"Disconnect",clearTitle:"Disconnect T3 Code?",clearDesc:"Channels and remote dispatch will pause until you paste a pairing link again.",confirmClear:"Disconnect",cancel:"Cancel",clearedToast:"Disconnected T3 Code credentials",pairTitle:"Pair Local T3 Code",pairDesc:"Copy a pairing URL from T3 Code \u2192 Settings \u2192 Sharing & access.",pairLabel:"Pairing URL or Token",pairEmptyToast:"Paste a pairing URL or token first",pairOkToast:"Paired with T3 Code",pairFailToast:"Pairing failed",manualOriginLabel:"Override Origin URL",originLabel:"T3 Code Origin",pairSubmit:"Pair & Connect",guideBtn:"2-Step Visual Guide",guideTitle:"2-Step Pairing Guide",guideDesc:"Copy a pairing link from T3 Code Settings to authorize.",guideStep1:"Copy Pairing Link",guideStep1Cue:"Open T3 Code \u2192 Settings \u2192 Sharing & access \u2192 Create pairing link",guideStep1Alt:"T3 Code Sharing & access settings",guideStep1Action:"Open T3 Code \u2197",guideStep2:"Paste & Connect",guideStep2Cue:"Paste the link into the pairing field and click Pair & Connect",guideStep2Alt:"Pairing dialog screenshot",tileTunnel:"Public Tunnel",tileTunnelLocal:"Local Only",tileGate:"Access Key",tileGateOn:"Protected",tileGateOff:"Off",tileChannels:"Channels",activeCountSuffix:" active",workspacesHeading:"Workspaces",harnessesHeading:"Agent Harnesses",readySuffix:" ready",showInactive:"Show inactive",hideInactive:"Hide inactive",emptyTitle:"No synced state",emptyText:"Start local T3 Code and complete pairing to list workspaces and harnesses."},tunnel:{modes:{offLabel:"Off \xB7 Localhost Only",quickLabel:"Quick Tunnel \xB7 Zero Config",namedLabel:"Named Tunnel \xB7 Custom Domain",externalLabel:"External URL \xB7 Self-Managed Proxy"},protocols:{autoLabel:"Auto (QUIC + HTTP/2)",http2Label:"HTTP/2",quicLabel:"QUIC"},sectionTunnel:"Cloudflare Tunnel",sectionGate:"Access Key Gate",running:"Live",error:"Error",closed:"Off",ready:"Ready",offlineBanner:"Public tunnel off \xB7 Localhost only",modeLabel:"Mode",tokenLabel:"Tunnel Token",hostnameLabel:"Hostname",externalLabel:"External HTTPS URL",protocolLabel:"Transport",autoStartLabel:"Auto-start with daemon",cfMissing:"cloudflared not found",save:"Save",stop:"Stop Tunnel",start:"Start Tunnel",checkBin:"Check Binary",savedToast:"Saved tunnel config",saveFailToast:"Save failed",startedToast:"Starting tunnel",startFailToast:"Start failed",stoppedToast:"Tunnel stopped",cfReadyToast:"cloudflared ready",installFailToast:"Check failed",akEnableLabel:"Require Access Key on public routes",akKeyConfigured:"Key active \xB7 127.0.0.1 bypasses lock",akKeyDisabled:"Disabled \xB7 Public routes unlocked",akEnvDesc:"Managed by T3_REINS_ACCESS_KEY env var",akManageLabel:"Key Management",akGeneratedLabel:"Generated Key (shown once)",akCustomTitle:"Set Custom Access Key",akCustomDesc:"Enter a remote password (minimum 8 characters).",akCustomLabel:"Password",akCustomPlaceholder:"At least 8 characters",akGenBtn:"Rotate Key",akCustomBtn:"Set Password\u2026",akSaveBtn:"Save Password",akClearBtn:"Clear",akClearTitle:"Clear Access Key?",akClearDesc:"If a public tunnel stays running, remote visitors can enter without a key.",akClearedToast:"Access Key cleared",akGenToast:"Rotated Access Key",akCustomToast:"Custom password enabled",akToggleOn:"Access Key enabled",akToggleOff:"Access Key disabled",mobileBtn:"Mobile Pair",mobileTitle:"Mobile Direct Pairing",mobileDesc:"Issue a one-time link for iOS / Android T3 Mobile clients.",mobileLabel:"Device Label",mobilePairUrl:"Pairing URL",mobileGenBtn:"Generate Link",mobileGenToast:"Generated mobile link",mobileFailToast:"Generation failed",guideTitle:"Tunnel Setup Guide",guideDesc:"Visual walkthrough and 1-click AI setup prompts.",guideModesAria:"Tunnel guide mode",guideQuick:"Quick Tunnel",guideNamed:"Custom Domain",guideAi:"AI Setup",qStep1:"Enable Access Key",qStep1Cue:"Turn on Access Key Gate before opening a public tunnel",qStep2:"Start Quick Tunnel",qStep2Cue:"Select Quick Tunnel -> Save -> Start Tunnel to get an instant HTTPS URL",nStep1:"Create Cloudflare Tunnel",nStep1Cue:"Create a tunnel in Zero Trust pointing Public Hostname to 127.0.0.1:18789",nStep1Btn:"Open Zero Trust \u2197",nStep2:"Save Token & Hostname",nStep2Cue:"Pick Named Tunnel, paste token & hostname, and click Start Tunnel",aStep1:"1-Click AI Setup",aStep1Cue:"Hand this prompt to a coding agent to configure cloudflared & DNS",aStep1Btn:"Open AI Prompt",promptModalTitle:"Cloudflare AI Setup Prompt",promptModalDesc:"Paste into Antigravity / Claude Code / Codex.",promptCopied:"Copied AI prompt"},entries:{guideTitle:"Channel Setup Guide",guideDesc:"Real captures for Feishu/Lark, CI Webhooks, Telegram & Slack.",channelSwitchAria:"Channel guide",channels:{feishu:"Feishu / Lark",webhook:"Webhook (CI / Alerts)",bots:"Telegram / Slack"},aiPromptBtn:"AI Prompt",copyPermsBtn:"Copy Scopes JSON",copiedPerms:"Copied Feishu scopes JSON",fStep1:"Create Bot App",fStep1Cue:"Create an enterprise app in Feishu/Lark, enable Bot, and copy App ID & Secret",fStep1Btn:"Open Console \u2197",fStep2:"Import Scopes & Start",fStep2Cue:"Batch-import scopes JSON and click Start on the channel row until connected",fStep2Btn:"View Scopes JSON",fStep3:"Enable Persistent Events",fStep3Cue:"Select Persistent connection in Events & Callbacks and subscribe to these 2 keys",wStep1:"Create Webhook Channel",wStep1Cue:"Choose Generic Webhook with autonomy mode (analyze / hitl / auto)",wStep2:"Connect CI / Alerts",wStep2Cue:"POST JSON to /api/hooks/entry/:id; external data is sandboxed inside <EXTERNAL_MATERIALS>",wViewExampleBtn:"View curl Example",bStep1:"Telegram Bot",bStep1Cue:"Enter BotFather token & Allowed Chat IDs to bind rooms to workspaces",bStep2:"Slack App",bStep2Cue:"Enter Bot Token & Signing Secret to route channel mentions",newTitle:"Add Channel",newDesc:"Attach a messaging bot or webhook endpoint.",kindLabel:"Channel Type",nameLabel:"Name",namePlaceholder:"e.g. Team Bot / GitHub CI",projectLabel:"Workspace",projectAuto:"Auto-match first project",providerLabel:"Harness",providerAuto:"Auto-pick ready harness",modelLabel:"Model",modelOptional:!0,modelPlaceholder:"Harness default",webhookSecretLabel:"Webhook Bearer Secret (shown once)",copyHookToast:"Copied Webhook URL",dismissSecret:"Dismiss",createBtn:"Create Channel",createdToast:"Channel created",createFailToast:"Create failed",emptyTitle:"No channels configured",emptyText:"Connect Feishu/Lark, CI Webhooks, Telegram, or Slack to dispatch tasks.",stop:"Stop",start:"Start",stoppedToast:"Channel stopped",startedToast:"Channel started",inspectBtn:"Inspect",deleteBtn:"Delete",deleteTitle:"Delete channel?",deleteDescPrefix:'Delete "',deleteDescSuffix:'"? Its active connection and webhook URL will stop immediately.',deletedToast:"Channel deleted",confirmDelete:"Delete",inspectPrefix:"Inspector \xB7 ",inspectDesc:"Simulate dispatch plans, Card 2.0 payloads & recent triggers.",simPlaceholder:"/reins help",runSimBtn:"Simulate",permsModalTitle:"Feishu Scopes JSON & Commands",permsModalDesc:"Paste under Permissions -> Batch Import.",webhookModalTitle:"Webhook curl Example",webhookModalDesc:"Payloads are isolated inside <EXTERNAL_MATERIALS> before dispatch.",promptModalTitle:"Feishu AI Setup Prompt",promptModalDesc:"Hand to any coding agent to verify scopes and events.",copiedPrompt:"Copied Feishu AI prompt"},doctor:{sectionService:"Daemon & Listeners",daemonLabel:"Background Service",proxyLabel:"Local Gateway & CLI",proxyOnline:"Listening",rpcLabel:"T3 RPC",svcRunning:"Running",svcInstalled:"Installed (Stopped)",svcUninstalled:"Not Installed",svcCliMissing:"CLI not linked",installBtn:"Install Auto-Start",restartBtn:"Restart",logsBtn:"Refresh",copyLogsBtn:"Copy",uninstallBtn:"Uninstall",uninstallTitle:"Uninstall background daemon?",uninstallDesc:"T3 Reins will no longer auto-start on login.",uninstallConfirm:"Uninstall",installToast:"Installed background daemon",restartToast:"Restarting daemon...",uninstallToast:"Daemon uninstalled",logsCopied:"Logs copied",logsUpdated:"Logs refreshed",stdoutTab:"stdout",stderrTab:"stderr",emptyLog:"(empty)"}}};var Hn=j(Qe(),1);var ch=j(Qe(),1),Ut=j(ue(),1);function $t({tone:e="neutral",size:t="sm",dot:a,live:n,icon:i,count:l,max:u=99,className:o,children:c,...g}){let h=vy.includes(e)?e:"neutral",f=t==="md"?"md":"sm",r=typeof l=="number"&&Number.isFinite(l),m=r?null:n||a?"dot":i!=null&&i!==!1?"icon":null;return!r&&!m&&(c==null||c===!1||c==="")?null:(0,Ut.jsxs)(Ut.Fragment,{children:[(0,Ut.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:Sy}),(0,Ut.jsxs)("span",{className:["ui-bdgc",o].filter(Boolean).join(" "),"data-tone":h,"data-size":f,"data-count":r?"":void 0,"data-lead":m??void 0,...g,children:[m==="dot"&&(0,Ut.jsx)("span",{className:"ui-bdgc__dot","data-live":n?"":void 0,"aria-hidden":"true"}),m==="icon"&&(0,Ut.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,Ut.jsx)(_y,{icon:i})}),r?by(l,u):(0,Ut.jsx)("span",{className:"ui-bdgc__label",children:c})]})]})}var vy=["neutral","info","success","warning","danger","purple"],by=(e,t)=>{let a=Math.max(0,Math.floor(e)),n=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),i=l=>new Intl.NumberFormat().format(l);return a>n?`${i(n)}+`:i(a)},yy=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function _y({icon:e}){return yy(e)?(0,Ut.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],i)=>(0,ch.createElement)(t,{...n,key:String(a??i),..."strokeWidth"in n?{strokeWidth:xy}:null}))}):(0,Ut.jsx)(Ut.Fragment,{children:e})}var xy=2,Sy=`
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
`;var De=j(Qe(),1),Ne=j(ue(),1);function Et({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:i,description:l,size:u="md",width:o,initialFocus:c,contained:g,children:h,footer:f,closeOnBackdrop:r=!0,closeButton:m=!0,closeLabel:y="Close",...w}){let[E,d,s]=dh(e,t,a);return(0,Ne.jsxs)(Ne.Fragment,{children:[fh(n,E,d,s),(0,Ne.jsx)(rh,{...w,open:E,onDismiss:()=>d(!1),title:i,description:l,size:u,width:o,initialFocus:c,contained:g,closeOnBackdrop:r,opener:s,close:m?{label:y,onClick:()=>d(!1)}:void 0,footer:f,children:h})]})}function Un({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:i,description:l,size:u="sm",width:o,initialFocus:c,contained:g,children:h,confirmLabel:f="Confirm",cancelLabel:r="Cancel",onConfirm:m,onCancel:y,danger:w,...E}){let[d,s,p]=dh(e,t,a),[v,x]=(0,De.useState)(!1),b=(0,De.useRef)(null),S=()=>{v||(y?.(),s(!1))},O=async()=>{if(v)return;let B=m?.();if(!B||typeof B.then!="function")return s(!1);x(!0);try{await B,s(!1)}catch{}finally{x(!1)}};return(0,Ne.jsxs)(Ne.Fragment,{children:[fh(n,d,s,p),(0,Ne.jsx)(rh,{...E,alert:!0,open:d,onDismiss:S,title:i,description:l,size:u,width:o,initialFocus:c??b,contained:g,closeOnBackdrop:!1,busy:v,opener:p,footer:(0,Ne.jsxs)(Ne.Fragment,{children:[(0,Ne.jsx)("button",{ref:b,type:"button",className:"ui-dlgc__btn",disabled:v,onClick:S,children:r}),(0,Ne.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":w?"danger":"primary","data-busy":v||void 0,"aria-disabled":v||void 0,onClick:O,children:[(0,Ne.jsx)("span",{className:"ui-dlgc__btn-label",children:f}),v&&(0,Ne.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:h})]})}var Ed=200;function rh({open:e,onDismiss:t,title:a,description:n,size:i="md",width:l,initialFocus:u,contained:o,closeOnBackdrop:c,opener:g,alert:h,busy:f,close:r,footer:m,children:y,className:w,style:E,...d}){let s=(0,De.useId)(),p=`${s}-title`,v=`${s}-desc`,x=(0,De.useRef)(null),b=(0,De.useRef)(null),S=(0,De.useRef)(t);S.current=t;let O=(0,De.useRef)(f);O.current=f;let B=(0,De.useRef)(e),[M,k]=(0,De.useState)(e),[V,F]=(0,De.useState)(!1),[fe,ge]=(0,De.useState)(e);e!==fe&&(ge(e),e?(k(!0),F(!1)):M&&F(!0)),(0,De.useEffect)(()=>{if(!V)return;let Y=window.setTimeout(()=>{k(!1),F(!1)},sh()?0:Ed);return()=>window.clearTimeout(Y)},[V]),(0,De.useLayoutEffect)(()=>{let Y=x.current;if(!M||!Y)return;let oe=g.current??document.activeElement;g.current=null;let z=!o;Y.open||(z?Y.showModal():Y.show()),z&&Cy(),(z||!B.current)&&(u?.current??Y.querySelector("[data-autofocus]")??Cd(Y.querySelector(".ui-dlgc__body"))??Cd(Y.querySelector(".ui-dlgc__foot"))??Cd(Y)??b.current)?.focus({preventScroll:!0}),B.current=!1;let G=ee=>{ee.preventDefault(),O.current||S.current()},Se=()=>{if(!Y.open){if(!O.current)return S.current();z?Y.showModal():Y.show()}},Ue=ee=>{ee.key==="Escape"&&(ee.stopPropagation(),!z&&!ee.defaultPrevented&&G(ee)),ee.key==="Tab"&&!z&&wy(ee,Y)};return Y.addEventListener("cancel",G),Y.addEventListener("close",Se),Y.addEventListener("keydown",Ue),()=>{Y.removeEventListener("cancel",G),Y.removeEventListener("close",Se),Y.removeEventListener("keydown",Ue);let ee=Y.contains(document.activeElement);Y.open&&Y.close(),z&&Ey();let C=document.activeElement;oe?.isConnected&&(ee||!C||C===document.body)&&oe.focus({preventScroll:!0})}},[M]);let re=(0,De.useRef)(!1),Z=Y=>{let oe=re.current&&Y.target===Y.currentTarget;if(re.current=!1,!(!oe||V)){if(c&&!f)return S.current();sh()||b.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!M)return null;let W=l!=null?{"--ui-dlgc-w":typeof l=="number"?`${l}px`:l}:void 0;return(0,Ne.jsxs)("dialog",{...d,ref:x,className:["ui-dlgc",w].filter(Boolean).join(" "),style:E,role:h?"alertdialog":d.role,"aria-modal":o?!0:void 0,"aria-labelledby":p,"aria-describedby":gc(n)?v:d["aria-describedby"],"aria-busy":f||void 0,"data-contained":o||void 0,"data-leaving":V||void 0,onPointerDown:Y=>re.current=Y.target===Y.currentTarget,onClick:Z,children:[(0,Ne.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:Ny}),(0,Ne.jsxs)("div",{ref:b,className:"ui-dlgc__panel","data-size":i,"data-alert":h||void 0,tabIndex:-1,style:W,children:[(0,Ne.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Ne.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Ne.jsx)("h2",{className:"ui-dlgc__title",id:p,children:a}),gc(n)&&(0,Ne.jsx)("p",{className:"ui-dlgc__desc",id:v,children:n})]}),r&&(0,Ne.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":r.label,title:r.label,onClick:r.onClick,children:(0,Ne.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Ne.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),gc(y)&&(0,Ne.jsx)("div",{className:"ui-dlgc__body",children:y}),gc(m)&&(0,Ne.jsx)("div",{className:"ui-dlgc__foot",children:m})]})]})}function dh(e,t,a){let[n,i]=(0,De.useState)(t??!1),l=(0,De.useRef)(null),u=e!==void 0,o=u?e:n;return[o,g=>{g!==o&&(u||i(g),a?.(g))},l]}function fh(e,t,a,n){return(0,De.isValidElement)(e)?(0,De.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:i=>{e.props.onClick?.(i),!i.defaultPrevented&&(n.current=i.currentTarget,a(!0))}}):null}var gc=e=>e!=null&&typeof e!="boolean"&&e!=="",sh=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,Ty="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",gh=e=>e?[...e.querySelectorAll(Ty)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],Cd=e=>gh(e)[0]??null;function wy(e,t){let a=gh(t);if(!a.length)return e.preventDefault();let n=a[0],i=a[a.length-1],l=document.activeElement,u=!l||!a.includes(l);e.shiftKey&&(l===n||u)?(e.preventDefault(),i.focus()):!e.shiftKey&&(l===i||u)&&(e.preventDefault(),n.focus())}var Nd=0,_u=null;function Cy(){if(Nd++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;_u={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function Ey(){if(--Nd>0||!_u)return;Nd=0;let e=document.documentElement;e.style.overflow=_u.overflow,e.style.scrollbarGutter=_u.gutter,_u=null}var Ny=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${Ed}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${Ed}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;var ph=j(Qe(),1),Nt=j(ue(),1);function pc({title:e,text:t,action:a,icon:n=Ay,bare:i,tall:l,className:u,...o}){return(0,Nt.jsxs)(Nt.Fragment,{children:[(0,Nt.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:My}),(0,Nt.jsxs)("div",{className:["ui-estc",u].filter(Boolean).join(" "),"data-bare":i||void 0,"data-tall":l||void 0,...o,children:[n!=null&&n!==!1&&(0,Nt.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,Nt.jsx)(Oy,{icon:n})}),(0,Nt.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,Nt.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,Nt.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var zy=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Oy({icon:e}){return zy(e)?(0,Nt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],i)=>(0,ph.createElement)(t,{...n,key:String(a??i),..."strokeWidth"in n?{strokeWidth:ky}:null}))}):(0,Nt.jsx)(Nt.Fragment,{children:e})}var ky=1.9,zd={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},Ay=[["path",{d:"M8 17H16",...zd}],["path",{d:"M8 13H12",...zd}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...zd}]],My=`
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
`;var mh=j(Qe(),1),da=j(ue(),1);function xu({label:e,description:t,placement:a="start",size:n="md",className:i,id:l,disabled:u,ref:o,"aria-describedby":c,...g}){let h=(0,mh.useId)(),f=l??`${h}-input`,r=`${h}-desc`;return(0,da.jsxs)("div",{className:["ui-swc",i].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":n==="sm"?"sm":"md","data-disabled":u||void 0,children:[(0,da.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:Dy}),(0,da.jsxs)("label",{className:"ui-swc__row",htmlFor:f,children:[(0,da.jsxs)("span",{className:"ui-swc__control",children:[(0,da.jsx)("input",{...g,ref:o,id:f,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:u,"aria-describedby":[c,t?r:null].filter(Boolean).join(" ")||void 0}),(0,da.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,da.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,da.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,da.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,da.jsx)("span",{className:"ui-swc__desc",id:r,children:t})]})]})]})}var Dy=`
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
`;var fa=j(Qe(),1),ne=j(ue(),1);function lt({label:e,hint:t,error:a,prefix:n,suffix:i,size:l="md",optional:u=!1,clearable:o=!1,copyable:c=!1,counter:g=!1,onClear:h,onKeyDown:f,className:r,inputClassName:m,id:y,type:w="text",value:E,defaultValue:d,onChange:s,disabled:p,readOnly:v,maxLength:x,ref:b,"aria-describedby":S,...O}){let B=(0,fa.useId)(),M=y??`${B}-input`,k=`${B}-message`,V=`${B}-count`,F=(0,fa.useRef)(null),[fe,ge]=(0,fa.useState)(String(d??"")),re=E!=null?String(E):fe,Z=w==="password",[W,Y]=(0,fa.useState)(!1),[oe,z]=(0,fa.useState)(!1),G=(0,fa.useRef)(0);(0,fa.useEffect)(()=>()=>window.clearTimeout(G.current),[]);let Se=!!a||O["aria-invalid"]===!0||O["aria-invalid"]==="true",Ue=mc(a)?a:mc(t)?t:null,ee=g&&typeof x=="number",C=e==null&&!O["aria-label"]&&!O["aria-labelledby"]&&typeof O.placeholder=="string"?O.placeholder:void 0;(0,fa.useEffect)(()=>{let q=F.current?.form;if(!q||E!==void 0)return;let we=()=>window.setTimeout(()=>ge(F.current?.value??""));return q.addEventListener("reset",we),()=>q.removeEventListener("reset",we)},[E]);let L=o&&!p&&!v&&re.length>0,X=Ry.includes(l)?l:"md",ce=()=>{let q=F.current;q&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(q,""),q.dispatchEvent(new Event("input",{bubbles:!0})),q.focus(),h?.())},te=async()=>{try{await navigator.clipboard.writeText(re)}catch{F.current?.select();return}z(!0),window.clearTimeout(G.current),G.current=window.setTimeout(()=>z(!1),1600)};return(0,ne.jsxs)("div",{className:["ui-tfc",r].filter(Boolean).join(" "),"data-size":X,"data-invalid":Se||void 0,"data-disabled":p||void 0,"data-readonly":v||void 0,children:[(0,ne.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:qy}),e!=null&&(0,ne.jsxs)("div",{className:"ui-tfc__head",children:[(0,ne.jsx)("label",{className:"ui-tfc__label",htmlFor:M,children:e}),u&&(0,ne.jsx)("span",{className:"ui-tfc__optional",children:"Optional"})]}),(0,ne.jsxs)("div",{className:"ui-tfc__box",onPointerDown:q=>{q.target===F.current||q.target.closest("button")||(q.preventDefault(),F.current?.focus())},children:[n!=null&&(0,ne.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof n=="string"?(0,ne.jsx)("span",{className:"ui-tfc__affix-text",children:n}):n}),(0,ne.jsx)("input",{...O,ref:q=>{F.current=q,typeof b=="function"?b(q):b&&(b.current=q)},id:M,className:["ui-tfc__input",m].filter(Boolean).join(" "),type:Z&&W?"text":w,value:E,defaultValue:d,disabled:p,readOnly:v,maxLength:x,"aria-label":O["aria-label"]??C,"aria-invalid":Se||void 0,"aria-describedby":[S,Ue?k:null,ee?V:null].filter(Boolean).join(" ")||void 0,dir:O.dir??"auto","data-revealed":Z?W?"true":"false":void 0,onKeyDown:q=>{q.key==="Escape"&&L&&(q.preventDefault(),ce()),f?.(q)},onChange:q=>{E===void 0&&ge(q.target.value),s?.(q)}}),i!=null&&(0,ne.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:i}),L&&(0,ne.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":"Clear",tabIndex:-1,onClick:ce,children:(0,ne.jsx)(By,{})}),Z&&!p&&(0,ne.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":W?"Hide password":"Show password","aria-pressed":W,onClick:()=>Y(q=>!q),children:(0,ne.jsx)("span",{className:"ui-tfc__swap",children:W?(0,ne.jsx)(Uy,{}):(0,ne.jsx)(Ly,{})},W?"hide":"show")}),c&&(0,ne.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":oe||void 0,"aria-label":oe?"Copied":"Copy",onClick:te,disabled:p||!re,children:(0,ne.jsx)("span",{className:"ui-tfc__swap",children:oe?(0,ne.jsx)(Gy,{}):(0,ne.jsx)(Hy,{})},oe?"done":"copy")}),c&&(0,ne.jsx)("span",{className:"ui-tfc__sr",role:"status",children:oe?"Copied":""})]}),(Ue||ee)&&(0,ne.jsxs)("div",{className:"ui-tfc__foot",children:[(0,ne.jsx)("p",{className:"ui-tfc__message",id:k,dir:"auto","aria-live":mc(a)?"polite":void 0,children:Ue},mc(a)?"error":"hint"),ee&&(0,ne.jsxs)("span",{className:"ui-tfc__count",id:V,"data-full":re.length===x||void 0,"data-over":re.length>x||void 0,children:[re.length,"/",x]})]})]})}var Ry=["sm","md","lg"],mc=e=>e!=null&&typeof e!="boolean"&&e!=="";function By(){return(0,ne.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,ne.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Ly(){return(0,ne.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ne.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,ne.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Uy(){return(0,ne.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ne.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,ne.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function Hy(){return(0,ne.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ne.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,ne.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Gy(){return(0,ne.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ne.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var qy=`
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
`;var ut=j(Qe(),1),ga=j(ue(),1),hh=["Thinking","Searching the web","Reading sources","Writing response"],jy=Array.from({length:8},(e,t)=>t),Yy=e=>{if(e<60)return`${e}s`;let t=Math.floor(e/60);if(t<60)return`${t}m ${e%60}s`;let a=Math.floor(t/60);return a<24?`${a}h ${String(t%60).padStart(2,"0")}m`:`${Math.floor(a/24)}d ${a%24}h`};function vh({phases:e=hh,interval:t=2200,phase:a,loop:n=!1,done:i=!1,doneLabel:l=g=>`Thought for ${Yy(g)}`,size:u="md",variant:o="pill",className:c}){let g=Array.isArray(e)?e.map(Z=>String(Z??"")):[],h=g.length?g:hh.slice(0,1),f=Number.isFinite(t)&&t>0?Math.max(t,200):2200,[r,m]=(0,ut.useState)(0),[y,w]=(0,ut.useState)(()=>Date.now()),[E,d]=(0,ut.useState)(null),s=E??Math.max(1,Math.round((Date.now()-y)/1e3));i&&E===null&&d(s),!i&&E!==null&&(d(null),w(Date.now()),m(0)),(0,ut.useEffect)(()=>{if(i||a!==void 0&&Number.isFinite(a)||h.length<2)return;let Z=window.setInterval(()=>{m(W=>W+1<h.length?W+1:n?0:W)},f);return()=>window.clearInterval(Z)},[i,a,h.length,f,n]);let p=a!==void 0&&Number.isFinite(a)?Math.floor(a):r,v=Math.min(Math.max(p,0),Math.max(h.length-1,0)),x=String((i?typeof l=="function"?l(s):l:h[v])??""),[b,S]=(0,ut.useState)({key:0,text:x}),[O,B]=(0,ut.useState)(null);x!==b.text&&(B(b),S({key:b.key+1,text:x}));let M=(0,ut.useRef)(null),k=(0,ut.useRef)(null),V=(0,ut.useRef)(null),F=(0,ut.useRef)(!1),ge=(0,ut.useRef)(i).current&&i&&b.key===0,re=(0,ut.useRef)(()=>{});return re.current=()=>{let Z=M.current,W=k.current,Y=V.current;if(!Z||!W||!Y)return;let oe=Y.scrollWidth+1,z=Z.parentElement,G={width:W.style.width,transition:W.style.transition};W.style.transition="none",W.style.width=`${oe}px`;let Se=z?getComputedStyle(z):null,Ue=z&&Se?z.clientWidth-parseFloat(Se.paddingLeft)-parseFloat(Se.paddingRight):0,ee=z?Math.floor(Ue-(Z.offsetWidth-W.offsetWidth)):oe;W.style.width=G.width,W.getBoundingClientRect(),W.style.transition=G.transition;let C=ee>0&&oe>ee;Z.toggleAttribute("data-cut",C),W.style.width=`${C?ee:oe}px`},(0,ut.useLayoutEffect)(()=>{let Z=k.current;!Z||ge||(F.current||(Z.style.transition="none"),re.current(),F.current||(Z.getBoundingClientRect(),Z.style.transition="",F.current=!0))},[b.key,ge]),(0,ut.useEffect)(()=>{let Z=M.current?.parentElement;if(ge||!Z||typeof ResizeObserver>"u")return;let W=new ResizeObserver(()=>re.current());return W.observe(Z),()=>W.disconnect()},[ge]),(0,ga.jsxs)("span",{ref:M,className:["ui-tlc",c].filter(Boolean).join(" "),"data-size":u,"data-variant":o,"data-done":i||void 0,"data-still":ge||void 0,role:"status","aria-live":"polite",children:[(0,ga.jsx)("style",{href:"ui-thinking-loader-clean",precedence:"default",children:Xy}),(0,ga.jsxs)("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[(0,ga.jsx)("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:jy.map(Z=>(0,ga.jsx)("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${Z*45} 8 8)`,style:{animationDelay:`${(Z-8)*100}ms`}},Z))}),(0,ga.jsx)("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:(0,ga.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),(0,ga.jsxs)("span",{ref:k,className:"ui-tlc__text",children:[O&&(0,ga.jsx)("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>B(null),children:O.text},O.key),(0,ga.jsx)("span",{ref:V,className:["ui-tlc__label",b.key>0&&"ui-tlc__label--in",!i&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":b.text,title:b.text,dir:"auto",children:b.text},b.key)]})]})}var Xy=`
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
`;var gi=j(Qe(),1);var Ht=j(ue(),1);function bh({as:e="div",interactive:t,selected:a,className:n,children:i,...l}){let u=["div","section","article","li"].includes(e)?e:"div";return(0,Ht.jsxs)(Ht.Fragment,{children:[(0,Ht.jsx)("style",{href:"ui-card-clean",precedence:"default",children:Vy}),(0,Ht.jsx)(u,{className:["ui-crdc",n].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...l,children:i})]})}function yh({title:e,description:t,icon:a,action:n,titleAs:i="h3",className:l,children:u,...o}){let c=["h2","h3","h4","p"].includes(i)?i:"h3",g=h=>h!=null&&h!==!1&&h!=="";return(0,Ht.jsxs)("div",{className:["ui-crdc__head",l].filter(Boolean).join(" "),...o,children:[g(a)&&(0,Ht.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,Ht.jsxs)("div",{className:"ui-crdc__titles",children:[g(e)&&(0,Ht.jsx)(c,{className:"ui-crdc__title",children:e}),g(t)&&(0,Ht.jsx)("p",{className:"ui-crdc__desc",children:t}),u]}),g(n)&&(0,Ht.jsx)("div",{className:"ui-crdc__action",children:n})]})}function _h({className:e,...t}){return(0,Ht.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}var Vy=`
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
`;var et=j(ue(),1);function hl({locale:e,title:t,description:a,asModal:n=!1,open:i=!0,onOpenChange:l,headerAction:u,topControls:o,steps:c,footer:g}){let[h,f]=(0,gi.useState)(c[0]?.id??""),[r,m]=(0,gi.useState)(!1),[y,w]=(0,gi.useState)(null),E=pt[e].guide;(0,gi.useEffect)(()=>{!c.some(v=>v.id===h)&&c[0]&&f(c[0].id)},[c,h]);let d=c.find(v=>v.id===h)??c[0];if((0,gi.useEffect)(()=>{w(null)},[d?.imageSrc]),!d)return null;let s=y?y>=1400?Math.min(860,Math.round(y/2.6)):Math.min(640,Math.round(y/1.55)):void 0,p=(0,et.jsxs)("div",{className:"reins-stack",children:[(o||u)&&(0,et.jsxs)("div",{className:"reins-row",style:{justifyContent:"space-between"},children:[o,u]}),c.length>1&&(0,et.jsx)(xa,{"aria-label":`${t} ${E.switchAria}`,size:"sm",value:d.id,onChange:f,options:c.map((v,x)=>({value:v.id,label:`${x+1}. ${v.label}`}))}),(0,et.jsxs)("div",{className:"reins-guide-cue",children:[(0,et.jsx)("span",{children:d.cue}),d.action]}),d.imageSrc&&(0,et.jsxs)(et.Fragment,{children:[(0,et.jsxs)("button",{type:"button",className:"reins-shot-btn",onClick:()=>m(!0),"aria-label":`${E.zoomAria}${d.imageAlt||d.label}`,children:[(0,et.jsx)("img",{className:"reins-shot-img",src:d.imageSrc,alt:d.imageAlt||d.label,onLoad:v=>w(v.currentTarget.naturalWidth),style:s?{width:`${s}px`}:void 0}),(0,et.jsx)("span",{className:"reins-shot-zoom-hint",children:E.zoomHint})]}),(0,et.jsx)(Et,{open:r,onOpenChange:m,width:"min(92vw, 1020px)",title:d.label,description:typeof d.cue=="string"?d.cue:d.imageAlt,children:(0,et.jsx)("img",{className:"reins-shot-full",src:d.imageSrc,alt:d.imageAlt||d.label})})]})]});return n?(0,et.jsx)(Et,{open:i,onOpenChange:v=>l?.(v),width:"min(92vw, 900px)",title:t,description:a,children:p}):(0,et.jsxs)(bh,{children:[(0,et.jsx)(yh,{title:t,titleAs:"h2",description:a,action:u,children:o}),(0,et.jsx)(_h,{children:p}),g]})}var D=j(ue(),1);function Qy(){return(0,D.jsx)("svg",{className:"reins-native-row-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,D.jsx)("path",{d:"M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z"})})}function Ky(){return(0,D.jsxs)("svg",{className:"reins-native-row-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,D.jsx)("polyline",{points:"4 17 10 11 4 5"}),(0,D.jsx)("line",{x1:"12",y1:"19",x2:"20",y2:"19"})]})}function Zy(e,t){if(!e)return t;try{return new URL(e).host}catch{return e}}function xh({locale:e,status:t,loading:a,entries:n,guideOpen:i,onGuideOpenChange:l,onNavigate:u,onReload:o}){let[c,g]=(0,Hn.useState)(""),[h,f]=(0,Hn.useState)(!1),[r,m]=(0,Hn.useState)(""),[y,w]=(0,Hn.useState)(!1),[E,d]=(0,Hn.useState)(!1),[s,p]=(0,Hn.useState)(!1),[v,x]=(0,Hn.useState)(!1),b=pt[e].connect,S=t?.t3,O=t?.tunnel,B=t?.accessKey,M=t?.projects??[],k=[...t?.providers??[]].sort((z,G)=>+(G.status==="ready")-+(z.status==="ready")),V=k.filter(z=>z.status==="ready"),F=k.length-V.length,fe=v||V.length===0?k:V,ge=S?.connected?"ok":S?.effectiveOrigin?"warn":"err",re=O?.status==="running"&&!!O?.publicUrl,Z=n.filter(z=>z.enabled).length;async function W(){let z=c.trim();if(!z){I.error(b.pairEmptyToast);return}w(!0);try{await be("/api/reins/t3/pair",{method:"POST",body:JSON.stringify({pairingInput:z,origin:h&&r.trim()?r.trim():null})}),g(""),d(!1),I.success(b.pairOkToast),await o()}catch(G){I.error(b.pairFailToast,{description:G instanceof Error?G.message:String(G)})}finally{w(!1)}}async function Y(){await be("/api/reins/t3/disconnect",{method:"POST",body:"{}"}),I(b.clearedToast),await o()}let oe=(0,D.jsxs)("div",{className:"reins-stack",children:[(0,D.jsx)(lt,{label:b.pairLabel,value:c,onChange:z=>g(z.target.value),placeholder:"http://127.0.0.1:3773/#token=...",clearable:!0,autoFocus:E}),(0,D.jsx)(xu,{placement:"end",label:b.manualOriginLabel,checked:h,onChange:z=>f(z.target.checked)}),h&&(0,D.jsx)(lt,{label:b.originLabel,value:r,onChange:z=>m(z.target.value),placeholder:"http://127.0.0.1:3773"}),(0,D.jsxs)("div",{className:"reins-row",style:{justifyContent:"flex-end"},children:[!S?.connected&&(0,D.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>l(!0),children:b.guideBtn}),(0,D.jsx)(K,{size:"sm",loading:y,onClick:()=>void W(),children:b.pairSubmit})]})]});return(0,D.jsxs)("div",{className:"reins-stack",children:[(0,D.jsxs)("div",{className:"reins-group",children:[(0,D.jsxs)("div",{className:"reins-setting-row",style:{minHeight:54},children:[(0,D.jsxs)("div",{className:"reins-setting-meta",children:[(0,D.jsxs)("div",{className:"reins-setting-title",children:[(0,D.jsx)("span",{className:"reins-led","data-state":ge}),(0,D.jsx)("span",{children:b.statusTitle}),a?(0,D.jsx)(vh,{size:"sm",phases:[...b.probingPhases],done:!!S}):S?.connected?(0,D.jsx)($t,{size:"sm",tone:"success",children:b.connected}):S?.effectiveOrigin?(0,D.jsx)($t,{size:"sm",tone:"warning",children:b.pendingPair}):(0,D.jsx)($t,{size:"sm",tone:"danger",children:b.notFound})]}),(0,D.jsxs)("div",{className:"reins-setting-sub reins-mono",children:[S?.effectiveOrigin||b.noInstance,S?.serverVersion?` \xB7 v${S.serverVersion}`:"",S?.pid?` \xB7 PID ${S.pid}`:"",S?.lastError?` \xB7 ${S.lastError}`:""]})]}),(0,D.jsxs)("div",{className:"reins-setting-ctrl",children:[S?.connected&&(0,D.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>d(!0),children:b.rePairBtn}),S?.paired&&(0,D.jsx)(Un,{open:s,onOpenChange:p,trigger:(0,D.jsx)(K,{variant:"destructive",size:"sm",children:b.disconnectBtn}),title:b.clearTitle,description:b.clearDesc,confirmLabel:b.confirmClear,cancelLabel:b.cancel,onConfirm:Y})]})]}),!S?.connected&&(0,D.jsx)("div",{style:{padding:"12px 14px",borderTop:"1px solid var(--reins-border-soft)"},children:oe})]}),(0,D.jsxs)("div",{className:"reins-stat-strip",children:[(0,D.jsxs)("button",{type:"button",className:"reins-stat-tile",onClick:()=>u("tunnel"),children:[(0,D.jsxs)("span",{className:"reins-stat-tile-left",children:[(0,D.jsxs)("span",{className:"reins-stat-tile-k",children:[(0,D.jsx)("span",{className:"reins-led","data-state":re?"ok":"off"}),b.tileTunnel]}),(0,D.jsx)("span",{className:"reins-stat-tile-v",children:re?Zy(O?.publicUrl,"Live"):b.tileTunnelLocal})]}),(0,D.jsx)("span",{className:"reins-stat-chevron","aria-hidden":"true",children:"\u203A"})]}),(0,D.jsxs)("button",{type:"button",className:"reins-stat-tile",onClick:()=>u("tunnel"),children:[(0,D.jsxs)("span",{className:"reins-stat-tile-left",children:[(0,D.jsxs)("span",{className:"reins-stat-tile-k",children:[(0,D.jsx)("span",{className:"reins-led","data-state":B?.enabled?"ok":"warn"}),b.tileGate]}),(0,D.jsx)("span",{className:"reins-stat-tile-v",children:B?.enabled?b.tileGateOn:b.tileGateOff})]}),(0,D.jsx)("span",{className:"reins-stat-chevron","aria-hidden":"true",children:"\u203A"})]}),(0,D.jsxs)("button",{type:"button",className:"reins-stat-tile",onClick:()=>u("entries"),children:[(0,D.jsxs)("span",{className:"reins-stat-tile-left",children:[(0,D.jsxs)("span",{className:"reins-stat-tile-k",children:[(0,D.jsx)("span",{className:"reins-led","data-state":Z>0?"ok":"off"}),b.tileChannels]}),(0,D.jsxs)("span",{className:"reins-stat-tile-v",children:[Z," / ",n.length,b.activeCountSuffix]})]}),(0,D.jsx)("span",{className:"reins-stat-chevron","aria-hidden":"true",children:"\u203A"})]})]}),M.length===0&&k.length===0?(0,D.jsx)("div",{className:"reins-group",style:{padding:"18px 14px"},children:(0,D.jsx)(pc,{bare:!0,title:b.emptyTitle,text:b.emptyText})}):(0,D.jsxs)("div",{className:"reins-grid-2",children:[(0,D.jsxs)("div",{className:"reins-stack",style:{gap:7},children:[(0,D.jsx)("div",{className:"reins-section-label",children:(0,D.jsxs)("span",{children:[b.workspacesHeading," (",M.length,")"]})}),(0,D.jsx)("div",{className:"reins-group",children:(0,D.jsx)("div",{className:"reins-native-list",children:M.map(z=>(0,D.jsxs)("div",{className:"reins-native-row",children:[(0,D.jsxs)("div",{className:"reins-native-row-main",children:[(0,D.jsx)("span",{className:"reins-led","data-state":"ok"}),(0,D.jsx)(Qy,{}),(0,D.jsx)("span",{className:"reins-native-row-title",children:z.title})]}),(0,D.jsx)("span",{className:"reins-native-row-path",title:z.workspaceRoot,children:z.workspaceRoot})]},z.projectId))})})]}),(0,D.jsxs)("div",{className:"reins-stack",style:{gap:7},children:[(0,D.jsxs)("div",{className:"reins-section-label",children:[(0,D.jsxs)("span",{children:[b.harnessesHeading," (",V.length,b.readySuffix,")"]}),F>0&&(0,D.jsx)(K,{variant:"ghost",size:"sm",onClick:()=>x(z=>!z),children:v?b.hideInactive:`${b.showInactive} (${F})`})]}),(0,D.jsx)("div",{className:"reins-group",children:(0,D.jsx)("div",{className:"reins-native-list",children:fe.map(z=>{let G=z.status==="ready";return(0,D.jsxs)("div",{className:"reins-native-row",children:[(0,D.jsxs)("div",{className:"reins-native-row-main",children:[(0,D.jsx)("span",{className:"reins-led","data-state":G?"ok":"off"}),(0,D.jsx)(Ky,{}),(0,D.jsx)("span",{className:"reins-native-row-title",children:z.displayName||z.instanceId})]}),(0,D.jsx)($t,{tone:G?"success":"neutral",size:"sm",children:z.status})]},z.instanceId)})})})]})]}),(0,D.jsx)(Et,{open:E,onOpenChange:d,width:"min(92vw, 480px)",title:b.pairTitle,description:b.pairDesc,children:oe}),(0,D.jsx)(hl,{locale:e,asModal:!0,open:i,onOpenChange:l,title:b.guideTitle,description:b.guideDesc,steps:[{id:"step1",label:b.guideStep1,cue:b.guideStep1Cue,imageSrc:Lt("t3-step1-settings",e),imageAlt:b.guideStep1Alt,action:(0,D.jsx)("a",{className:"reins-link-btn",href:"/",target:"_blank",rel:"noopener",children:b.guideStep1Action})},{id:"step2",label:b.guideStep2,cue:b.guideStep2Cue,imageSrc:Lt("t3-step2-paste",e),imageAlt:b.guideStep2Alt}]})]})}var pi=j(Qe(),1);var de=j(ue(),1);function Sh({locale:e,status:t,onReload:a}){let n=pt[e].doctor,i=pt[e].connect.cancel,l=t?.service,[u,o]=(0,pi.useState)("stdout"),[c,g]=(0,pi.useState)(null),[h,f]=(0,pi.useState)(!1),[r,m]=(0,pi.useState)(!1);async function y(v=!1){try{let x=await be("/api/reins/service/logs");g(x),v&&I.success(n.logsUpdated)}catch(x){v&&I.error("Failed",{description:x instanceof Error?x.message:String(x)})}}(0,pi.useEffect)(()=>{y(!1)},[]);async function w(){m(!0);try{await be("/api/reins/service/install",{method:"POST",body:"{}"}),I.success(n.installToast),setTimeout(()=>void a(),900)}catch(v){I.error("Failed",{description:v instanceof Error?v.message:String(v)})}finally{m(!1)}}async function E(){m(!0);try{await be("/api/reins/service/restart",{method:"POST",body:"{}"}),I.success(n.restartToast),setTimeout(()=>void a(),1200)}catch(v){I.error("Failed",{description:v instanceof Error?v.message:String(v)})}finally{m(!1)}}async function d(){await be("/api/reins/service/uninstall",{method:"POST",body:"{}"}),I(n.uninstallToast),setTimeout(()=>void a(),800)}let s=u==="stdout"?c?.stdout||n.emptyLog:c?.stderr||n.emptyLog,p=u==="stdout"?c?.logOutPath:c?.logErrPath;return(0,de.jsxs)("div",{className:"reins-stack",style:{flex:1},children:[(0,de.jsx)("div",{className:"reins-section-label",children:(0,de.jsx)("span",{children:n.sectionService})}),(0,de.jsxs)("div",{className:"reins-group",children:[(0,de.jsxs)("div",{className:"reins-setting-row",children:[(0,de.jsxs)("div",{className:"reins-setting-meta",children:[(0,de.jsxs)("div",{className:"reins-setting-title",children:[(0,de.jsx)("span",{className:"reins-led","data-state":l?.running?"ok":l?.installed?"warn":"off"}),(0,de.jsx)("span",{children:n.daemonLabel}),(0,de.jsx)($t,{size:"sm",tone:l?.running?"success":l?.installed?"warning":"neutral",children:l?.running?n.svcRunning:l?.installed?n.svcInstalled:n.svcUninstalled})]}),(0,de.jsxs)("div",{className:"reins-setting-sub reins-mono",children:[l?.manager||"\u2014"," \xB7 PID ",l?.pid??"\u2014"]})]}),(0,de.jsxs)("div",{className:"reins-setting-ctrl",children:[(0,de.jsx)(K,{variant:"secondary",size:"sm",loading:r,onClick:()=>void w(),children:n.installBtn}),(0,de.jsx)(K,{variant:"secondary",size:"sm",loading:r,onClick:()=>void E(),children:n.restartBtn}),(0,de.jsx)(Un,{open:h,onOpenChange:f,trigger:(0,de.jsx)(K,{variant:"destructive",size:"sm",children:n.uninstallBtn}),title:n.uninstallTitle,description:n.uninstallDesc,confirmLabel:n.uninstallConfirm,cancelLabel:i,onConfirm:d})]})]}),(0,de.jsx)("div",{className:"reins-setting-row",children:(0,de.jsxs)("div",{className:"reins-setting-meta",children:[(0,de.jsxs)("div",{className:"reins-setting-title",children:[(0,de.jsx)("span",{className:"reins-led","data-state":"ok"}),(0,de.jsx)("span",{children:n.proxyLabel}),(0,de.jsx)($t,{size:"sm",tone:"success",children:n.proxyOnline})]}),(0,de.jsxs)("div",{className:"reins-setting-sub reins-mono",children:[t?.proxyOrigin||"\u2014"," \xB7 ",l?.cliInstalled?l.cliPath:n.svcCliMissing," \xB7"," ",n.rpcLabel,": ",t?.t3.effectiveOrigin||"\u2014"]})]})})]}),(0,de.jsxs)("div",{className:"reins-log-panel dark","data-theme":"dark",children:[(0,de.jsxs)("div",{className:"reins-log-bar",children:[(0,de.jsx)(xa,{"aria-label":"Log stream",variant:"tray",size:"sm",value:u,onChange:v=>o(v),options:[{value:"stdout",label:n.stdoutTab},{value:"stderr",label:n.stderrTab}]}),(0,de.jsx)("span",{className:"reins-log-path",title:p,children:p||""}),(0,de.jsxs)("div",{className:"reins-row",children:[(0,de.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>void ml(s).then(()=>I.success(n.logsCopied)),children:n.copyLogsBtn}),(0,de.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>void y(!0),children:n.logsBtn})]})]}),(0,de.jsx)("pre",{className:"reins-log-pre",children:s})]})]})}var je=j(Qe(),1);var pa=j(Qe(),1),Ie=j(ue(),1);function qa({code:e,language:t,filename:a,showLineNumbers:n=!1,highlightLines:i,wrap:l=!1,maxHeight:u,copyable:o=!0,onCopy:c,className:g,style:h}){let f=typeof e=="string"?e:e==null?"":String(e),r=f.replace(/\r\n?/g,`
`).replace(/\n$/,""),m=Wy(t),y=(0,pa.useMemo)(()=>t2(e2(r,m)),[r,m]),w=(0,pa.useMemo)(()=>new Set(Array.isArray(i)?i:[]),[i]),E=a||Fy(t),d=(0,pa.useRef)(null),[s,p]=(0,pa.useState)(!1),[v,x]=(0,pa.useState)(!1);(0,pa.useLayoutEffect)(()=>{let B=d.current;if(!B)return;let M=()=>p(B.scrollWidth>B.clientWidth+1||B.scrollHeight>B.clientHeight+1);M();let k=new ResizeObserver(M);return k.observe(B),B.firstElementChild&&k.observe(B.firstElementChild),()=>k.disconnect()},[r,l,u,n]),(0,pa.useEffect)(()=>{if(!v)return;let B=window.setTimeout(()=>x(!1),1400);return()=>window.clearTimeout(B)},[v]);let b=()=>a2(f).then(B=>{B&&(x(!0),c?.(f))}),S=!!E||o,O=String(y.length).length;return(0,Ie.jsxs)("figure",{className:["ui-codec",g].filter(Boolean).join(" "),"data-wrap":l||void 0,"data-numbers":n||void 0,style:{...h,"--ui-codec-digits":O},children:[(0,Ie.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:n2}),S&&(0,Ie.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,Ie.jsx)("span",{className:"ui-codec__label",dir:"auto",title:E||void 0,children:E}),o&&(0,Ie.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":v||void 0,"aria-label":v?"Copied":"Copy code",title:v?"Copied":"Copy code",onClick:b,children:[(0,Ie.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,Ie.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,Ie.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,Ie.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,Ie.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),o&&(0,Ie.jsx)("span",{className:"ui-codec__sr",role:"status",children:v?"Copied":""}),(0,Ie.jsx)("div",{ref:d,className:"ui-codec__scroll",style:u!=null?{maxHeight:u}:void 0,tabIndex:s?0:void 0,role:s?"region":void 0,"aria-label":s?`${E||"Code"}, code`:void 0,children:(0,Ie.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,Ie.jsx)("code",{className:"ui-codec__code",children:y.map((B,M)=>(0,Ie.jsxs)("span",{className:"ui-codec__line","data-marked":w.has(M+1)||void 0,children:[n&&(0,Ie.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:M+1}),(0,Ie.jsx)("span",{className:"ui-codec__text",children:B.map(([k,V],F)=>k?(0,Ie.jsx)("span",{className:`ui-codec__t-${k}`,children:V},F):V)})]},M))})})})]})}var Jy={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},Iy={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},Wy=e=>e?Jy[e.toLowerCase()]??null:null,Fy=e=>e?Iy[e.toLowerCase()]??e:"",Od="(?![\\s\\S])",Th=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Od})`,$y={js:[["com",`\\/\\/[^\\n]*|${Th}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Th}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Od})|'''[\\s\\S]*?(?:'''|${Od})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},wh=new Map;function Py(e){let t=wh.get(e);if(!t){let a=$y[e];t={re:new RegExp(a.map(([,n])=>`(${n})`).join("|"),"gm"),kinds:a.map(([n])=>n)},wh.set(e,t)}return t}function e2(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:n}=Py(t);a.lastIndex=0;let i=[],l=0,u;for(;u=a.exec(e);){if(!u[0]){a.lastIndex++;continue}u.index>l&&i.push([null,e.slice(l,u.index)]);let o=u.findIndex((c,g)=>g>0&&c!==void 0);i.push([n[o-1]??null,u[0]]),l=u.index+u[0].length}return l<e.length&&i.push([null,e.slice(l)]),i}function t2(e){let t=[[]];for(let[a,n]of e)n.split(`
`).forEach((i,l)=>{l&&t.push([]),i&&t[t.length-1].push([a,i])});return t}async function a2(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var n2=`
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
`;var mt=j(Qe(),1),ze=j(ue(),1);function Gn({options:e,value:t,defaultValue:a=null,onChange:n,placeholder:i="Choose\u2026",label:l,hint:u,error:o,optional:c=!1,size:g="md",disabled:h=!1,name:f,required:r,id:m,className:y,"aria-label":w,ref:E}){let d=(0,mt.useId)(),s=m??`${d}-trigger`,p=`${d}-list`,v=`${d}-label`,x=`${d}-message`,b=N=>`${d}-option-${N}`,[S,O]=(0,mt.useState)(a),B=t!==void 0?t:S,M=e.find(N=>N.value===B)??null,[k,V]=(0,mt.useState)(!1),[F,fe]=(0,mt.useState)(-1),[ge,re]=(0,mt.useState)(null),[Z,W]=(0,mt.useState)(null),Y=(0,mt.useRef)(null),oe=(0,mt.useRef)(null),z=(0,mt.useRef)({text:"",at:0}),G=!!o,Se=hc(o)?o:hc(u)?u:null,Ue=i2.includes(g)?g:"md",ee=N=>N>=0&&N<e.length&&!e[N].disabled,C=()=>e.findIndex(N=>!N.disabled),L=()=>{for(let N=e.length-1;N>=0;N--)if(!e[N].disabled)return N;return-1},X=(N,$)=>{for(let Re=N+$;Re>=0&&Re<e.length;Re+=$)if(!e[Re].disabled)return Re;return N},ce=N=>{if(h||!e.length)return;let $=e.findIndex(Re=>Re.value===B);fe(N??(ee($)?$:C())),V(!0)},te=(N=!0)=>{V(!1),W(null),re(null),N&&Y.current?.focus({preventScroll:!0})},q=N=>{if(!ee(N))return;let $=e[N];t===void 0&&O($.value),$.value!==B&&n?.($.value,$),te()},we=()=>{let N=Y.current;if(!N)return;let $=N.getBoundingClientRect(),Re=4,Sa=8,nn=window.innerHeight-$.bottom-Re-Sa,Ta=$.top-Re-Sa,Pt=Math.min(oe.current?.scrollHeight??280,288),qn=nn<Math.min(Pt,160)&&Ta>nn,mi=Math.max($.width,180),vl=Math.min(Math.max(Sa,$.left),window.innerWidth-mi-Sa);re({top:qn?$.top-Re:$.bottom+Re,left:vl,width:mi,maxHeight:Math.max(120,Math.min(288,qn?Ta:nn)),up:qn})};(0,mt.useLayoutEffect)(()=>{if(!k)return;let N=oe.current;N&&"showPopover"in N&&!N.matches(":popover-open")&&N.showPopover(),we();let $=()=>we();return window.addEventListener("resize",$),window.addEventListener("scroll",$,!0),()=>{window.removeEventListener("resize",$),window.removeEventListener("scroll",$,!0),N&&"hidePopover"in N&&N.matches(":popover-open")&&N.hidePopover()}},[k]),(0,mt.useEffect)(()=>{if(!k)return;let N=$=>{let Re=$.target;Y.current?.contains(Re)||oe.current?.contains(Re)||te(!1)};return document.addEventListener("pointerdown",N,!0),()=>document.removeEventListener("pointerdown",N,!0)},[k]),(0,mt.useLayoutEffect)(()=>{if(!k||F<0)return;let N=oe.current?.querySelector(`[data-index="${F}"]`);N&&(W({top:N.offsetTop,height:N.offsetHeight}),N.scrollIntoView({block:"nearest"}))},[F,k,ge]);let Gt=N=>{let $=Date.now();z.current.text=$-z.current.at>700?N:z.current.text+N,z.current.at=$;let Re=z.current.text.toLowerCase(),Sa=k?F:e.findIndex(Pt=>Pt.value===B),Ta=[...e.keys()].map(Pt=>(Pt+Sa+(Re.length===1?1:0)+e.length)%e.length).find(Pt=>ee(Pt)&&e[Pt].label.toLowerCase().startsWith(Re));Ta!==void 0&&(k?fe(Ta):q(Ta))},yt=N=>{if(!h){if(!k){N.key==="ArrowDown"||N.key==="ArrowUp"||N.key==="Enter"||N.key===" "?(N.preventDefault(),ce()):N.key.length===1&&!N.metaKey&&!N.ctrlKey&&!N.altKey&&Gt(N.key);return}switch(N.key){case"ArrowDown":N.preventDefault(),fe($=>X($,1));break;case"ArrowUp":N.preventDefault(),fe($=>X($,-1));break;case"Home":case"PageUp":N.preventDefault(),fe(C());break;case"End":case"PageDown":N.preventDefault(),fe(L());break;case"Enter":case" ":N.preventDefault(),N.key===" "&&Date.now()-z.current.at<700?Gt(" "):q(F);break;case"Escape":N.preventDefault(),te();break;case"Tab":te(!1);break;default:N.key.length===1&&!N.metaKey&&!N.ctrlKey&&!N.altKey&&Gt(N.key)}}};return(0,ze.jsxs)("div",{className:["ui-selc",y].filter(Boolean).join(" "),"data-size":Ue,"data-open":k||void 0,"data-invalid":G||void 0,"data-disabled":h||void 0,children:[(0,ze.jsx)("style",{href:"ui-select-clean",precedence:"default",children:o2}),l!=null&&(0,ze.jsxs)("div",{className:"ui-selc__head",children:[(0,ze.jsx)("label",{className:"ui-selc__label",id:v,htmlFor:s,children:l}),c&&(0,ze.jsx)("span",{className:"ui-selc__optional",children:"Optional"})]}),(0,ze.jsxs)("button",{ref:N=>{Y.current=N,typeof E=="function"?E(N):E&&(E.current=N)},id:s,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":k,"aria-controls":p,"aria-activedescendant":k&&F>=0?b(F):void 0,"aria-label":w,"aria-labelledby":w?void 0:l!=null?`${v} ${s}`:void 0,"aria-describedby":Se?x:void 0,"aria-invalid":G||void 0,"aria-required":r||void 0,disabled:h,onClick:()=>k?te():ce(),onKeyDown:yt,children:[M?.icon&&(0,ze.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:M.icon}),(0,ze.jsx)("span",{className:"ui-selc__value","data-empty":M?void 0:"",title:M?.label,children:M?M.label:i}),(0,ze.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,ze.jsx)(l2,{})})]}),f&&(0,ze.jsx)("input",{type:"hidden",name:f,value:B??""}),k&&(0,ze.jsxs)("div",{ref:oe,id:p,className:"ui-selc__list",role:"listbox","aria-labelledby":l!=null?v:void 0,"aria-label":l==null?w??i:void 0,popover:"manual","data-up":ge?.up||void 0,style:ge?{top:ge.up?void 0:ge.top,bottom:ge.up?window.innerHeight-ge.top:void 0,left:ge.left,width:ge.width,maxHeight:ge.maxHeight}:void 0,onPointerLeave:()=>fe(-1),children:[Z&&(0,ze.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${Z.top}px)`,height:Z.height}}),e.map((N,$)=>(0,ze.jsxs)("div",{id:b($),className:"ui-selc__option",role:"option","data-index":$,"aria-selected":N.value===B,"aria-disabled":N.disabled||void 0,"data-active":$===F||void 0,onPointerMove:()=>N.disabled||$===F||fe($),onPointerDown:Re=>Re.preventDefault(),onClick:()=>q($),children:[N.icon&&(0,ze.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:N.icon}),(0,ze.jsxs)("span",{className:"ui-selc__text",children:[(0,ze.jsx)("span",{className:"ui-selc__option-label",children:N.label}),N.description&&(0,ze.jsx)("span",{className:"ui-selc__option-hint",children:N.description})]}),(0,ze.jsx)("span",{className:"ui-selc__check","aria-hidden":"true",children:N.value===B&&(0,ze.jsx)(u2,{})})]},N.value))]}),Se&&(0,ze.jsx)("p",{className:"ui-selc__message",id:x,"aria-live":hc(o)?"polite":void 0,children:Se},hc(o)?"error":"hint")]})}var i2=["sm","md","lg"],hc=e=>e!=null&&typeof e!="boolean"&&e!=="";function l2(){return(0,ze.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ze.jsx)("path",{d:"m7 10 5 5 5-5"})})}function u2(){return(0,ze.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ze.jsx)("path",{className:"ui-selc__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var o2=`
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
`;var U=j(ue(),1);function Ch({locale:e,schemas:t,projects:a,providers:n,entries:i,guides:l,guideOpen:u,onGuideOpenChange:o,createOpen:c,onCreateOpenChange:g,onReload:h}){let f=pt[e].entries,r=pt[e].toolbar,m=pt[e].connect.cancel,[y,w]=(0,je.useState)("feishu"),[E,d]=(0,je.useState)(""),[s,p]=(0,je.useState)(""),[v,x]=(0,je.useState)("__auto__"),[b,S]=(0,je.useState)("__auto__"),[O,B]=(0,je.useState)(""),[M,k]=(0,je.useState)({}),[V,F]=(0,je.useState)(!1),[fe,ge]=(0,je.useState)(null),[re,Z]=(0,je.useState)(null),[W,Y]=(0,je.useState)(null),[oe,z]=(0,je.useState)("/reins help"),[G,Se]=(0,je.useState)(null),[Ue,ee]=(0,je.useState)(!1),[C,L]=(0,je.useState)(!1),[X,ce]=(0,je.useState)(!1),[te,q]=(0,je.useState)(!1),[we,Gt]=(0,je.useState)(null);(0,je.useEffect)(()=>{!E&&t.length>0&&d(t[0].name)},[t,E]);let yt=t.find(A=>A.name===E)??t[0];(0,je.useEffect)(()=>{if(!yt)return;let A={};for(let R of yt.fields)R.default!==void 0?A[R.name]=R.default:R.type==="select"&&R.options?.[0]?A[R.name]=R.options[0]:A[R.name]="";k(A)},[yt?.name,e]);async function N(A,R){await ml(A),I.success(R)}async function $(){if(yt){F(!0);try{let A={};for(let _t of yt.fields){let hi=M[_t.name];A[_t.name]=_t.type==="number"?Number(hi||0):String(hi??"")}let R=await be("/api/reins/entries",{method:"POST",body:JSON.stringify({kind:yt.name,name:s.trim()||`${yt.name}-entry`,projectId:v==="__auto__"?null:v,providerInstanceId:b==="__auto__"?null:b,model:O.trim()||null,config:A})});ge(R.secret||null),p(""),g(!1),I.success(f.createdToast),await h()}catch(A){I.error(f.createFailToast,{description:A instanceof Error?A.message:String(A)})}finally{F(!1)}}}async function Re(A){try{let R=A.enabled?"stop":"start";await be(`/api/reins/entries/${encodeURIComponent(A.id)}/${R}`,{method:"POST",body:"{}"}),I.success(A.enabled?f.stoppedToast:f.startedToast),await h()}catch(R){I.error(f.createFailToast,{description:R instanceof Error?R.message:String(R)})}}async function Sa(){we&&(await be(`/api/reins/entries/${encodeURIComponent(we.id)}`,{method:"DELETE"}),re?.id===we.id&&Z(null),I(f.deletedToast,{description:we.name}),Gt(null),await h())}async function nn(A){Z(A);try{let[R,_t]=await Promise.all([be(`/api/reins/entries/${encodeURIComponent(A.id)}/inspect`),be(`/api/reins/entries/${encodeURIComponent(A.id)}/simulate`,{method:"POST",body:JSON.stringify({text:oe})})]);Y(R),Se(_t)}catch(R){I.error(f.createFailToast,{description:R instanceof Error?R.message:String(R)})}}async function Ta(){if(re){ee(!0);try{let A=await be(`/api/reins/entries/${encodeURIComponent(re.id)}/simulate`,{method:"POST",body:JSON.stringify({text:oe})});Se(A)}catch(A){I.error(f.createFailToast,{description:A instanceof Error?A.message:String(A)})}finally{ee(!1)}}}let Pt={feishu:[{id:"f1",label:f.fStep1,cue:f.fStep1Cue,imageSrc:Lt("feishu-step1-official",e),imageAlt:f.fStep1,action:(0,U.jsx)("a",{className:"reins-link-btn",href:e==="en"?"https://open.larksuite.com/app":"https://open.feishu.cn/app",target:"_blank",rel:"noopener",children:f.fStep1Btn})},{id:"f2",label:f.fStep2,cue:f.fStep2Cue,imageSrc:Lt("feishu-step3-start",e),imageAlt:f.fStep2,action:(0,U.jsxs)("div",{className:"reins-row",children:[(0,U.jsx)(K,{size:"sm",onClick:()=>void N(l?.feishu.permissionsJson||"",f.copiedPerms),children:f.copyPermsBtn}),(0,U.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>L(!0),children:f.fStep2Btn})]})},{id:"f3",label:f.fStep3,cue:f.fStep3Cue,imageSrc:"/reins/assets/guides/feishu-step4-events.png",imageAlt:f.fStep3,action:(0,U.jsxs)("div",{className:"reins-row",children:[(0,U.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>void N("im.message.receive_v1","im.message.receive_v1"),children:"im.message.receive_v1"}),(0,U.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>void N("card.action.trigger","card.action.trigger"),children:"card.action.trigger"})]})}],webhook:[{id:"w1",label:f.wStep1,cue:f.wStep1Cue,imageSrc:Lt("webhook-step1",e),imageAlt:f.wStep1},{id:"w2",label:f.wStep2,cue:f.wStep2Cue,action:(0,U.jsx)(K,{size:"sm",onClick:()=>ce(!0),children:f.wViewExampleBtn})}],bots:[{id:"b1",label:f.bStep1,cue:f.bStep1Cue,imageSrc:Lt("bots-telegram",e),imageAlt:f.bStep1},{id:"b2",label:f.bStep2,cue:f.bStep2Cue,imageSrc:Lt("bots-slack",e),imageAlt:f.bStep2}]},qn=t.map(A=>({value:A.name,label:A.label})),mi=[{value:"__auto__",label:f.projectAuto},...a.map(A=>({value:A.projectId,label:A.title,description:A.workspaceRoot}))],vl=[{value:"__auto__",label:f.providerAuto},...n.map(A=>({value:A.instanceId,label:A.displayName||A.instanceId,description:A.status}))];return(0,U.jsxs)("div",{className:"reins-stack",children:[fe&&(0,U.jsx)("div",{className:"reins-group",children:(0,U.jsxs)("div",{className:"reins-setting-row",children:[(0,U.jsx)("div",{style:{flex:1,minWidth:240},children:(0,U.jsx)(lt,{label:f.webhookSecretLabel,readOnly:!0,copyable:!0,value:fe})}),(0,U.jsx)(K,{variant:"ghost",size:"sm",onClick:()=>ge(null),children:f.dismissSecret})]})}),i.length===0?(0,U.jsx)("div",{className:"reins-group",style:{padding:"24px 16px"},children:(0,U.jsx)(pc,{bare:!0,title:f.emptyTitle,text:f.emptyText,action:(0,U.jsxs)("div",{className:"reins-row",children:[(0,U.jsx)(K,{size:"sm",onClick:()=>g(!0),children:r.addChannel}),(0,U.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>o(!0),children:r.guideBtn})]})})}):(0,U.jsx)("div",{className:"reins-group",children:i.map(A=>{let R=A.runtimeStatus||(A.enabled?"enabled":"stopped"),_t=R==="ws_connected"||R==="running"||A.enabled;return(0,U.jsxs)("div",{className:"reins-channel-row",children:[(0,U.jsxs)("div",{className:"reins-channel-left",children:[(0,U.jsx)("span",{className:"reins-led","data-state":_t?"ok":"off"}),(0,U.jsx)("span",{className:"reins-channel-name",children:A.name}),(0,U.jsx)($t,{size:"sm",children:A.kind}),(0,U.jsx)($t,{size:"sm",tone:_t?"success":"neutral",children:R})]}),(0,U.jsxs)("div",{className:"reins-channel-right",children:[(0,U.jsx)("button",{type:"button",className:"reins-hook-pill",title:A.webhookUrl,onClick:()=>void N(A.webhookUrl,f.copyHookToast),children:A.webhookUrl}),(0,U.jsx)(K,{size:"sm",variant:A.enabled?"secondary":"primary",onClick:()=>void Re(A),children:A.enabled?f.stop:f.start}),(0,U.jsx)(K,{size:"sm",variant:"secondary",onClick:()=>void nn(A),children:f.inspectBtn}),(0,U.jsx)(K,{size:"sm",variant:"destructive",onClick:()=>Gt(A),children:f.deleteBtn})]})]},A.id)})}),(0,U.jsx)(Et,{open:c,onOpenChange:g,width:"min(92vw, 520px)",title:f.newTitle,description:f.newDesc,children:(0,U.jsxs)("div",{className:"reins-stack",children:[(0,U.jsx)(Gn,{label:f.kindLabel,options:qn,value:E||null,onChange:d}),(0,U.jsx)(lt,{label:f.nameLabel,value:s,onChange:A=>p(A.target.value),placeholder:f.namePlaceholder}),(0,U.jsxs)("div",{className:"reins-grid-2",children:[(0,U.jsx)(Gn,{label:f.projectLabel,options:mi,value:v,onChange:x}),(0,U.jsx)(Gn,{label:f.providerLabel,options:vl,value:b,onChange:S})]}),(0,U.jsx)(lt,{label:f.modelLabel,optional:f.modelOptional,value:O,onChange:A=>B(A.target.value),placeholder:f.modelPlaceholder}),yt?.fields.map(A=>{let R=M[A.name]??"";return A.type==="select"?(0,U.jsx)(Gn,{label:A.label,hint:A.help,options:(A.options||[]).map(_t=>({value:_t,label:_t})),value:String(R),onChange:_t=>k(hi=>({...hi,[A.name]:_t}))},A.name):(0,U.jsx)(lt,{label:A.label,hint:A.help,type:A.type==="password"?"password":A.type==="number"?"number":"text",placeholder:A.placeholder,value:String(R),onChange:_t=>k(hi=>({...hi,[A.name]:_t.target.value}))},A.name)}),(0,U.jsxs)("div",{className:"reins-row",style:{justifyContent:"flex-end",marginTop:4},children:[(0,U.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>g(!1),children:m}),(0,U.jsx)(K,{size:"sm",loading:V,onClick:()=>void $(),children:f.createBtn})]})]})}),(0,U.jsx)(hl,{locale:e,asModal:!0,open:u,onOpenChange:o,title:f.guideTitle,description:f.guideDesc,topControls:(0,U.jsx)(xa,{"aria-label":f.channelSwitchAria,size:"sm",value:y,onChange:A=>w(A),options:[{value:"feishu",label:f.channels.feishu},{value:"webhook",label:f.channels.webhook},{value:"bots",label:f.channels.bots}]}),headerAction:y==="feishu"?(0,U.jsxs)("div",{className:"reins-row",children:[(0,U.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>q(!0),children:f.aiPromptBtn}),(0,U.jsx)(K,{size:"sm",onClick:()=>void N(l?.feishu.permissionsJson||"",f.copiedPerms),children:f.copyPermsBtn})]}):void 0,steps:Pt[y]}),(0,U.jsx)(Un,{open:!!we,onOpenChange:A=>{A||Gt(null)},title:f.deleteTitle,description:`${f.deleteDescPrefix}${we?.name||""}${f.deleteDescSuffix}`,confirmLabel:f.confirmDelete,cancelLabel:m,onConfirm:Sa}),(0,U.jsx)(Et,{open:!!re,onOpenChange:A=>{A||Z(null)},size:"lg",title:`${f.inspectPrefix}${re?.name||""}`,description:f.inspectDesc,children:(0,U.jsxs)("div",{className:"reins-stack",children:[(0,U.jsxs)("div",{className:"reins-row",children:[(0,U.jsx)("div",{style:{flex:1,minWidth:220},children:(0,U.jsx)(lt,{"aria-label":"Simulate input",value:oe,onChange:A=>z(A.target.value),placeholder:f.simPlaceholder})}),(0,U.jsx)(K,{loading:Ue,onClick:()=>void Ta(),children:f.runSimBtn})]}),(0,U.jsx)(qa,{language:"json",filename:"dispatch-plan.json",maxHeight:180,code:G?JSON.stringify(G.plan,null,2):"{}"}),(0,U.jsx)(qa,{language:"json",filename:"feishu-card-v2.json",maxHeight:220,code:G?JSON.stringify(G.card,null,2):"{}"}),W&&(W.triggers.length>0||W.deliveries.length>0)&&(0,U.jsx)(qa,{language:"json",filename:"recent-events.json",maxHeight:180,code:JSON.stringify(W,null,2)})]})}),(0,U.jsx)(Et,{open:C,onOpenChange:L,size:"lg",title:f.permsModalTitle,description:f.permsModalDesc,children:(0,U.jsxs)("div",{className:"reins-stack",children:[(0,U.jsx)(qa,{language:"json",filename:"feishu-permissions.json",maxHeight:260,code:l?.feishu.permissionsJson||"{}",onCopy:()=>I.success(f.copiedPerms)}),(0,U.jsx)(qa,{language:"bash",filename:"feishu-commands.txt",maxHeight:200,code:l?.feishu.commandCheatsheet.map(A=>`${A.cmd}  # ${A.desc}`).join(`
`)||""})]})}),(0,U.jsx)(Et,{open:X,onOpenChange:ce,size:"lg",title:f.webhookModalTitle,description:f.webhookModalDesc,children:(0,U.jsx)(qa,{language:"bash",filename:"webhook-trigger.sh",wrap:!0,maxHeight:260,code:`curl -X POST http://127.0.0.1:18789/api/hooks/entry/<ENTRY_ID> \\
  -H "Authorization: Bearer <t3_ek_secret>" \\
  -H "Content-Type: application/json" \\
  -d '{"id":"run_42","event":"ci_failed","source":"github-actions","title":"Typecheck failed"}'`})}),(0,U.jsx)(Et,{open:te,onOpenChange:q,size:"lg",title:f.promptModalTitle,description:f.promptModalDesc,children:(0,U.jsx)(qa,{language:"bash",filename:"feishu-setup-prompt.txt",wrap:!0,maxHeight:320,code:l?.feishu.defaultAiPrompt||"...",onCopy:()=>I.success(f.copiedPrompt)})})]})}var Ye=j(Qe(),1);var T=j(ue(),1);function Eh({locale:e,status:t,guides:a,guideOpen:n,onGuideOpenChange:i,onReload:l}){let u=t?.tunnel,o=t?.accessKey,c=pt[e].tunnel,g=pt[e].toolbar,h=pt[e].connect.cancel,f=u?.suggestedHostname||"t3-macbook-air.your-domain.com",[r,m]=(0,Ye.useState)("off"),[y,w]=(0,Ye.useState)(""),[E,d]=(0,Ye.useState)(""),[s,p]=(0,Ye.useState)(""),[v,x]=(0,Ye.useState)("auto"),[b,S]=(0,Ye.useState)(!1),[O,B]=(0,Ye.useState)(!1),[M,k]=(0,Ye.useState)(!1),[V,F]=(0,Ye.useState)(!1),[fe,ge]=(0,Ye.useState)(null),[re,Z]=(0,Ye.useState)(""),[W,Y]=(0,Ye.useState)(!1),[oe,z]=(0,Ye.useState)(!1),[G,Se]=(0,Ye.useState)(!1),[Ue,ee]=(0,Ye.useState)("iPhone / Android App"),[C,L]=(0,Ye.useState)(null),[X,ce]=(0,Ye.useState)(!1),[te,q]=(0,Ye.useState)("quick"),[we,Gt]=(0,Ye.useState)(!1);(0,Ye.useEffect)(()=>{u&&(m(u.mode),d(u.namedHostname||""),p(u.externalUrl||""),x(u.protocol||"auto"),S(!!u.autoStart),u.hasNamedToken&&!y&&w("\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"))},[u?.mode,u?.namedHostname,u?.externalUrl,u?.protocol,u?.autoStart,u?.hasNamedToken]);async function yt(){B(!0);try{await be("/api/reins/tunnel",{method:"PUT",body:JSON.stringify({mode:r,namedToken:y,namedHostname:E,externalUrl:s,protocol:v,autoStart:b})}),I.success(c.savedToast),await l()}catch(R){I.error(c.saveFailToast,{description:R instanceof Error?R.message:String(R)})}finally{B(!1)}}async function N(){k(!0);try{await be("/api/reins/tunnel/start",{method:"POST",body:"{}"}),I.success(c.startedToast),setTimeout(()=>void l(),1500),await l()}catch(R){I.error(c.startFailToast,{description:R instanceof Error?R.message:String(R)})}finally{k(!1)}}async function $(){await be("/api/reins/tunnel/stop",{method:"POST",body:"{}"}),I(c.stoppedToast),await l()}async function Re(){F(!0);try{let R=await be("/api/reins/tunnel/install-cloudflared",{method:"POST",body:"{}"});I.success(c.cfReadyToast,{description:R.version||R.path}),await l()}catch(R){I.error(c.installFailToast,{description:R instanceof Error?R.message:String(R)})}finally{F(!1)}}async function Sa(){let R=await be("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({generate:!0,enabled:!0})});R.generatedKey&&ge(R.generatedKey),I.success(c.akGenToast),await l()}async function nn(){try{await be("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({customKey:re,enabled:!0})}),Z(""),Y(!1),I.success(c.akCustomToast),await l()}catch(R){I.error(c.saveFailToast,{description:R instanceof Error?R.message:String(R)})}}async function Ta(R){await be("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({enabled:R})}),I(R?c.akToggleOn:c.akToggleOff),await l()}async function Pt(){await be("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({clear:!0})}),ge(null),I(c.akClearedToast),await l()}async function qn(){ce(!0);try{let R=await be("/api/reins/t3/mobile-pairing-link",{method:"POST",body:JSON.stringify({label:Ue.trim()||"T3 Mobile App"})});L(R),I.success(c.mobileGenToast)}catch(R){I.error(c.mobileFailToast,{description:R instanceof Error?R.message:String(R)})}finally{ce(!1)}}let mi=[{value:"off",label:c.modes.offLabel},{value:"quick",label:c.modes.quickLabel},{value:"named",label:c.modes.namedLabel},{value:"external",label:c.modes.externalLabel}],vl=[{value:"auto",label:c.protocols.autoLabel},{value:"http2",label:c.protocols.http2Label},{value:"quic",label:c.protocols.quicLabel}],kd={quick:[{id:"q1",label:c.qStep1,cue:c.qStep1Cue,imageSrc:Lt("cf-quick-step1",e),imageAlt:c.qStep1},{id:"q2",label:c.qStep2,cue:c.qStep2Cue,imageSrc:Lt("cf-quick-step2",e),imageAlt:c.qStep2}],named:[{id:"n1",label:c.nStep1,cue:c.nStep1Cue,action:(0,T.jsx)("a",{className:"reins-link-btn",href:"https://one.dash.cloudflare.com",target:"_blank",rel:"noopener",children:c.nStep1Btn})},{id:"n2",label:c.nStep2,cue:c.nStep2Cue,imageSrc:Lt("cf-named-step3",e),imageAlt:c.nStep2}],ai:[{id:"a1",label:c.aStep1,cue:c.aStep1Cue,imageSrc:Lt("cf-ai-step1",e),imageAlt:c.aStep1,action:(0,T.jsx)(K,{size:"sm",onClick:()=>Gt(!0),children:c.aStep1Btn})}]},A=u?.status==="running"&&!!u?.publicUrl;return(0,T.jsxs)("div",{className:"reins-stack",children:[A?(0,T.jsxs)("div",{className:"reins-live-banner",children:[(0,T.jsxs)("div",{className:"reins-live-banner-left",children:[(0,T.jsx)("span",{className:"reins-led","data-state":"ok"}),(0,T.jsx)($t,{tone:"success",size:"sm",children:c.running}),(0,T.jsx)("span",{className:"reins-live-url reins-selectable",children:u.publicUrl})]}),(0,T.jsxs)("div",{className:"reins-row",children:[(0,T.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>void ml(u.publicUrl||"").then(()=>I.success(g.copiedUrl)),children:g.copyUrl}),(0,T.jsx)("a",{className:"reins-secondary-link",href:u.publicUrl,target:"_blank",rel:"noopener",children:g.openPublic}),(0,T.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>Se(!0),children:c.mobileBtn})]})]}):(0,T.jsx)("div",{className:"reins-group",children:(0,T.jsxs)("div",{className:"reins-setting-row",children:[(0,T.jsx)("div",{className:"reins-setting-meta",children:(0,T.jsxs)("span",{className:"reins-setting-title",children:[(0,T.jsx)("span",{className:"reins-led","data-state":u?.status==="error"?"err":"off"}),(0,T.jsx)("span",{children:c.offlineBanner})]})}),(0,T.jsx)("div",{className:"reins-setting-ctrl",children:(0,T.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>Se(!0),children:c.mobileBtn})})]})}),(0,T.jsx)("div",{className:"reins-section-label",children:(0,T.jsx)("span",{children:c.sectionTunnel})}),(0,T.jsxs)("div",{className:"reins-group",children:[(0,T.jsxs)("div",{className:"reins-setting-row",children:[(0,T.jsx)("div",{className:"reins-setting-meta",children:(0,T.jsx)("span",{className:"reins-setting-title",children:c.modeLabel})}),(0,T.jsx)("div",{className:"reins-ctrl-w",children:(0,T.jsx)(Gn,{"aria-label":c.modeLabel,options:mi,value:r,onChange:m})})]}),r==="named"&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)("div",{className:"reins-setting-row",children:[(0,T.jsx)("div",{className:"reins-setting-meta",children:(0,T.jsx)("span",{className:"reins-setting-title",children:c.hostnameLabel})}),(0,T.jsx)("div",{className:"reins-ctrl-w",children:(0,T.jsx)(lt,{"aria-label":c.hostnameLabel,value:E,onChange:R=>d(R.target.value),placeholder:f})})]}),(0,T.jsxs)("div",{className:"reins-setting-row",children:[(0,T.jsx)("div",{className:"reins-setting-meta",children:(0,T.jsx)("span",{className:"reins-setting-title",children:c.tokenLabel})}),(0,T.jsx)("div",{className:"reins-ctrl-w",children:(0,T.jsx)(lt,{"aria-label":c.tokenLabel,type:"password",value:y,onChange:R=>w(R.target.value),placeholder:"eyJh..."})})]})]}),r==="external"&&(0,T.jsxs)("div",{className:"reins-setting-row",children:[(0,T.jsx)("div",{className:"reins-setting-meta",children:(0,T.jsx)("span",{className:"reins-setting-title",children:c.externalLabel})}),(0,T.jsx)("div",{className:"reins-ctrl-w",children:(0,T.jsx)(lt,{"aria-label":c.externalLabel,value:s,onChange:R=>p(R.target.value),placeholder:`https://${f}`})})]}),(0,T.jsxs)("div",{className:"reins-setting-row",children:[(0,T.jsx)("div",{className:"reins-setting-meta",children:(0,T.jsx)("span",{className:"reins-setting-title",children:c.protocolLabel})}),(0,T.jsx)("div",{className:"reins-ctrl-w",children:(0,T.jsx)(Gn,{"aria-label":c.protocolLabel,options:vl,value:v,onChange:x})})]}),(0,T.jsxs)("div",{className:"reins-setting-row",children:[(0,T.jsx)("div",{className:"reins-setting-meta",children:(0,T.jsx)("span",{className:"reins-setting-title",children:c.autoStartLabel})}),(0,T.jsx)("div",{className:"reins-setting-ctrl",children:(0,T.jsx)(xu,{"aria-label":c.autoStartLabel,checked:b,onChange:R=>S(R.target.checked)})})]}),(0,T.jsxs)("div",{className:"reins-group-foot",children:[(0,T.jsxs)("div",{className:"reins-row",children:[(0,T.jsx)("span",{className:"reins-mono",children:u?.cloudflaredAvailable?`cloudflared ${u.cloudflaredVersion||c.ready}`:c.cfMissing}),(0,T.jsx)(K,{variant:"ghost",size:"sm",loading:V,onClick:()=>void Re(),children:c.checkBin})]}),(0,T.jsxs)("div",{className:"reins-row",children:[(0,T.jsx)(K,{variant:"secondary",size:"sm",loading:O,onClick:()=>void yt(),children:c.save}),u?.status==="running"?(0,T.jsx)(K,{variant:"destructive",size:"sm",onClick:()=>void $(),children:c.stop}):(0,T.jsx)(K,{size:"sm",loading:M,onClick:()=>void N(),children:c.start})]})]})]}),(0,T.jsx)("div",{className:"reins-section-label",children:(0,T.jsx)("span",{children:c.sectionGate})}),(0,T.jsxs)("div",{className:"reins-group",children:[(0,T.jsxs)("div",{className:"reins-setting-row",children:[(0,T.jsxs)("div",{className:"reins-setting-meta",children:[(0,T.jsx)("span",{className:"reins-setting-title",children:c.akEnableLabel}),(0,T.jsx)("span",{className:"reins-setting-sub",children:o?.envOverrideActive?c.akEnvDesc:o?.enabled?c.akKeyConfigured:c.akKeyDisabled})]}),(0,T.jsx)("div",{className:"reins-setting-ctrl",children:(0,T.jsx)(xu,{"aria-label":c.akEnableLabel,checked:!!o?.enabled,onChange:R=>void Ta(R.target.checked)})})]}),fe&&(0,T.jsx)("div",{className:"reins-setting-row",children:(0,T.jsx)("div",{style:{width:"100%"},children:(0,T.jsx)(lt,{label:c.akGeneratedLabel,readOnly:!0,copyable:!0,value:fe})})}),(0,T.jsxs)("div",{className:"reins-setting-row",children:[(0,T.jsx)("div",{className:"reins-setting-meta",children:(0,T.jsx)("span",{className:"reins-setting-title",children:c.akManageLabel})}),(0,T.jsxs)("div",{className:"reins-setting-ctrl",children:[(0,T.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>void Sa(),children:c.akGenBtn}),(0,T.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>Y(!0),children:c.akCustomBtn}),(0,T.jsx)(Un,{open:oe,onOpenChange:z,trigger:(0,T.jsx)(K,{variant:"destructive",size:"sm",children:c.akClearBtn}),title:c.akClearTitle,description:c.akClearDesc,confirmLabel:c.akClearBtn,cancelLabel:h,onConfirm:Pt})]})]})]}),(0,T.jsx)(Et,{open:W,onOpenChange:Y,width:"min(92vw, 420px)",title:c.akCustomTitle,description:c.akCustomDesc,children:(0,T.jsxs)("div",{className:"reins-stack",children:[(0,T.jsx)(lt,{label:c.akCustomLabel,type:"password",value:re,onChange:R=>Z(R.target.value),placeholder:c.akCustomPlaceholder,autoFocus:!0}),(0,T.jsxs)("div",{className:"reins-row",style:{justifyContent:"flex-end"},children:[(0,T.jsx)(K,{variant:"secondary",size:"sm",onClick:()=>Y(!1),children:h}),(0,T.jsx)(K,{size:"sm",onClick:()=>void nn(),children:c.akSaveBtn})]})]})}),(0,T.jsx)(Et,{open:G,onOpenChange:Se,width:"min(92vw, 480px)",title:c.mobileTitle,description:c.mobileDesc,children:(0,T.jsxs)("div",{className:"reins-stack",children:[(0,T.jsx)(lt,{label:c.mobileLabel,value:Ue,onChange:R=>ee(R.target.value),placeholder:"iPhone / Android App"}),C&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(lt,{label:c.mobilePairUrl,readOnly:!0,copyable:!0,value:C.pairingUrl}),(0,T.jsx)(lt,{label:"Deep Link",readOnly:!0,copyable:!0,value:C.deepLinkUrl})]}),(0,T.jsx)("div",{className:"reins-row",style:{justifyContent:"flex-end"},children:(0,T.jsx)(K,{size:"sm",loading:X,onClick:()=>void qn(),children:c.mobileGenBtn})})]})}),(0,T.jsx)(hl,{locale:e,asModal:!0,open:n,onOpenChange:i,title:c.guideTitle,description:c.guideDesc,topControls:(0,T.jsx)(xa,{"aria-label":c.guideModesAria,size:"sm",value:te,onChange:R=>q(R),options:[{value:"quick",label:c.guideQuick},{value:"named",label:c.guideNamed},{value:"ai",label:c.guideAi}]}),steps:kd[te]}),(0,T.jsx)(Et,{open:we,onOpenChange:Gt,size:"lg",title:c.promptModalTitle,description:c.promptModalDesc,children:(0,T.jsx)(qa,{language:"bash",filename:"cloudflare-setup-prompt.txt",wrap:!0,maxHeight:340,code:a?.cloudflare.defaultAiPrompt||"...",onCopy:()=>I.success(c.promptCopied)})})]})}var H=j(ue(),1);function c2({tab:e}){switch(e){case"bind":return(0,H.jsxs)("svg",{className:"reins-nav-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,H.jsx)("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2.5"}),(0,H.jsx)("rect",{x:"9",y:"9",width:"6",height:"6",rx:"1"}),(0,H.jsx)("path",{d:"M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"})]});case"tunnel":return(0,H.jsxs)("svg",{className:"reins-nav-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,H.jsx)("circle",{cx:"12",cy:"12",r:"9.5"}),(0,H.jsx)("path",{d:"M2.5 12h19"}),(0,H.jsx)("path",{d:"M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19Z"})]});case"entries":return(0,H.jsxs)("svg",{className:"reins-nav-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,H.jsx)("path",{d:"M12 3 3 7.5 12 12l9-4.5L12 3Z"}),(0,H.jsx)("path",{d:"M3 12l9 4.5 9-4.5"}),(0,H.jsx)("path",{d:"M3 16.5 12 21l9-4.5"})]});case"doctor":return(0,H.jsx)("svg",{className:"reins-nav-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,H.jsx)("path",{d:"M3 12h4l2.5-6 4 12 2.5-6H21"})})}}function s2(){return(0,H.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,H.jsx)("path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"})})}function r2(){return(0,H.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,H.jsx)("path",{d:"M12 5v14M5 12h14"})})}function d2(){return(0,H.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,H.jsx)("path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}),(0,H.jsx)("path",{d:"M21 3v6h-6"})]})}function Oh(){return typeof navigator>"u"?!1:/Mac/i.test(navigator.platform||navigator.userAgent)}function f2(){return typeof window>"u"||!("__TAURI_INTERNALS__"in window)?!1:Oh()}function g2(){let[e,t]=(0,Ve.useState)(()=>lh()),[a,n]=(0,Ve.useState)(()=>oh()),[i,l]=(0,Ve.useState)("bind"),[u,o]=(0,Ve.useState)(!0),[c,g]=(0,Ve.useState)(!1),[h,f]=(0,Ve.useState)(null),[r,m]=(0,Ve.useState)(null),[y,w]=(0,Ve.useState)(null),[E,d]=(0,Ve.useState)([]),[s,p]=(0,Ve.useState)([]),[v,x]=(0,Ve.useState)({bind:!1,tunnel:!1,entries:!1}),[b,S]=(0,Ve.useState)(!1),O=Oh(),B=f2(),M=O?"\u2318":"\u2303",k=pt[a];(0,Ve.useEffect)(()=>{rc(e)},[e]),(0,Ve.useEffect)(()=>{fc(a)},[a]);let V=(0,Ve.useCallback)(async(z=!1)=>{g(!0);try{let[G,Se,Ue,ee]=await Promise.all([be("/api/reins/status"),be(`/api/reins/guides?lang=${a}`),be(`/api/reins/entries/schemas?lang=${a}`),be("/api/reins/entries")]);m(G),w(Se),d(Ue.schemas||[]),p(ee.entries||[]),f(null),z&&I.success(k.toolbar.refreshedToast)}catch(G){let Se=G instanceof Error?G.message:String(G);f(Se),I.error(k.syncError,{description:Se})}finally{o(!1),g(!1)}},[a,k.syncError,k.toolbar.refreshedToast]);(0,Ve.useEffect)(()=>{V(!1)},[V]),(0,Ve.useEffect)(()=>{let z=G=>{!(G.metaKey||G.ctrlKey)||G.altKey||G.shiftKey||(G.key==="1"?(G.preventDefault(),l("bind")):G.key==="2"?(G.preventDefault(),l("tunnel")):G.key==="3"?(G.preventDefault(),l("entries")):G.key==="4"?(G.preventDefault(),l("doctor")):G.key.toLowerCase()==="r"&&(G.preventDefault(),V(!0)))};return window.addEventListener("keydown",z),()=>window.removeEventListener("keydown",z)},[V]),(0,Ve.useEffect)(()=>{if(typeof window>"u"||!("__TAURI_INTERNALS__"in window))return;let z=G=>{let Ue=G.target?.closest?.("a[href]");if(!Ue||Ue.target!=="_blank")return;let ee=Ue.href;/^https?:\/\//i.test(ee)&&(G.preventDefault(),fetch("/api/reins/open-external",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:ee})}))};return document.addEventListener("click",z),()=>document.removeEventListener("click",z)},[]);let fe=!!r?.t3.connected?"ok":r?.t3.effectiveOrigin?"warn":"err",re=r?.tunnel.status==="running"&&!!r?.tunnel.publicUrl?"ok":r?.tunnel.status==="error"?"err":"off",Z=!!r?.service?.running,W=[{id:"bind",shortcut:`${M}1`,label:k.nav.bind,led:fe},{id:"tunnel",shortcut:`${M}2`,label:k.nav.tunnel,led:re},{id:"entries",shortcut:`${M}3`,label:k.nav.entries,count:s.length||void 0},{id:"doctor",shortcut:`${M}4`,label:k.nav.doctor,led:Z?"ok":"warn"}],Y=W.find(z=>z.id===i)??W[0],oe=i!=="doctor";return(0,H.jsxs)("div",{className:"reins-shell","data-tauri-mac":B?"true":void 0,children:[(0,H.jsxs)("aside",{className:"reins-sidebar",children:[(0,H.jsxs)("div",{className:"reins-sidebar-brand","data-tauri-drag-region":!0,children:[(0,H.jsxs)("div",{className:"reins-brand-left","data-tauri-drag-region":!0,children:[(0,H.jsx)("span",{className:"reins-brand-mark","data-tauri-drag-region":!0,children:"T3"}),(0,H.jsx)("span",{className:"reins-brand-title","data-tauri-drag-region":!0,children:"T3 Reins"})]}),(0,H.jsx)("span",{className:"reins-version-pill",children:"v0.3.0"})]}),(0,H.jsx)("nav",{className:"reins-nav-list","aria-label":k.nav.sectionLabel,children:W.map(z=>{let G=i===z.id;return(0,H.jsxs)("button",{type:"button",className:"reins-nav-item","data-active":G?"true":"false","aria-current":G?"page":void 0,onClick:()=>l(z.id),children:[(0,H.jsx)(c2,{tab:z.id}),(0,H.jsx)("span",{className:"reins-nav-label",children:z.label}),(0,H.jsx)("kbd",{className:"reins-kbd",children:z.shortcut}),z.count!==void 0&&(0,H.jsx)("span",{className:"reins-nav-count",children:z.count}),z.led&&(0,H.jsx)("span",{className:"reins-led","data-state":z.led})]},z.id)})}),(0,H.jsx)("div",{className:"reins-sidebar-spacer","data-tauri-drag-region":!0}),(0,H.jsxs)("div",{className:"reins-sidebar-footer",children:[(0,H.jsxs)("a",{className:"reins-sidebar-t3btn",href:"/",target:"_blank",rel:"noopener",children:[(0,H.jsx)("span",{className:"reins-led","data-state":fe}),(0,H.jsx)("span",{children:k.openT3})]}),(0,H.jsxs)("div",{className:"reins-sidebar-switches",children:[(0,H.jsx)(xa,{"aria-label":"Language",variant:"tray",fullWidth:!0,size:"sm",value:a,onChange:z=>n(z),options:[{value:"en",label:"EN"},{value:"zh",label:"\u4E2D\u6587"}]}),(0,H.jsx)(xa,{"aria-label":"Theme",variant:"tray",fullWidth:!0,size:"sm",value:e,onChange:z=>t(z),options:[{value:"light",label:k.light},{value:"dark",label:k.dark}]})]})]})]}),(0,H.jsxs)("main",{className:"reins-workspace",children:[(0,H.jsxs)("header",{className:"reins-pane-header","data-tauri-drag-region":!0,children:[(0,H.jsx)("h1",{className:"reins-pane-title","data-tauri-drag-region":!0,children:Y.label}),(0,H.jsxs)("div",{className:"reins-pane-actions",children:[i==="entries"&&(0,H.jsx)(K,{variant:"primary",size:"sm",icon:(0,H.jsx)(r2,{}),onClick:()=>S(!0),children:k.toolbar.addChannel}),oe&&(0,H.jsx)(K,{variant:"secondary",size:"sm",icon:(0,H.jsx)(s2,{}),onClick:()=>x(z=>({...z,[i]:!z[i]})),children:k.toolbar.guideBtn}),(0,H.jsx)(K,{variant:"secondary",size:"sm",icon:(0,H.jsx)(d2,{}),title:`${k.toolbar.refresh} (${M}R)`,loading:c,onClick:()=>void V(!0),children:k.toolbar.refresh})]})]}),(0,H.jsx)("div",{className:"reins-canvas-scroll",children:(0,H.jsxs)("div",{className:"reins-canvas-inner",children:[h&&!r&&(0,H.jsx)("div",{className:"reins-group",children:(0,H.jsx)("div",{className:"reins-setting-row",children:(0,H.jsxs)("span",{className:"reins-muted",children:[k.loadProblem,h]})})}),i==="bind"&&(0,H.jsx)(xh,{locale:a,status:r,loading:u,entries:s,guideOpen:v.bind,onGuideOpenChange:z=>x(G=>({...G,bind:z})),onNavigate:l,onReload:()=>V(!1)}),i==="tunnel"&&(0,H.jsx)(Eh,{locale:a,status:r,guides:y,guideOpen:v.tunnel,onGuideOpenChange:z=>x(G=>({...G,tunnel:z})),onReload:()=>V(!1)}),i==="entries"&&(0,H.jsx)(Ch,{locale:a,schemas:E,projects:r?.projects||[],providers:r?.providers||[],entries:s,guides:y,guideOpen:v.entries,onGuideOpenChange:z=>x(G=>({...G,entries:z})),createOpen:b,onCreateOpenChange:S,onReload:()=>V(!1)}),i==="doctor"&&(0,H.jsx)(Sh,{locale:a,status:r,onReload:()=>V(!1)})]})})]}),(0,H.jsx)(uh,{position:"bottom-right"})]})}var Nh=document.getElementById("root");Nh&&(0,zh.createRoot)(Nh).render((0,H.jsx)(g2,{}));})();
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
