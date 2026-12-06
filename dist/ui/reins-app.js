"use strict";(()=>{var Nh=Object.create;var Od=Object.defineProperty;var zh=Object.getOwnPropertyDescriptor;var Ah=Object.getOwnPropertyNames;var Oh=Object.getPrototypeOf,kh=Object.prototype.hasOwnProperty;var Na=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Dh=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of Ah(t))!kh.call(e,l)&&l!==a&&Od(e,l,{get:()=>t[l],enumerable:!(n=zh(t,l))||n.enumerable});return e};var L=(e,t,a)=>(a=e!=null?Nh(Oh(e)):{},Dh(t||!e||!e.__esModule?Od(a,"default",{value:e,enumerable:!0}):a,e));var Xd=Na(X=>{"use strict";var yo=Symbol.for("react.transitional.element"),Rh=Symbol.for("react.portal"),Mh=Symbol.for("react.fragment"),Bh=Symbol.for("react.strict_mode"),Lh=Symbol.for("react.profiler"),Uh=Symbol.for("react.consumer"),Hh=Symbol.for("react.context"),qh=Symbol.for("react.forward_ref"),Gh=Symbol.for("react.suspense"),jh=Symbol.for("react.memo"),Bd=Symbol.for("react.lazy"),Yh=Symbol.for("react.activity"),Xh=Symbol.for("react.view_transition"),kd=Symbol.iterator;function Vh(e){return e===null||typeof e!="object"?null:(e=kd&&e[kd]||e["@@iterator"],typeof e=="function"?e:null)}var Ld={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ud=Object.assign,Hd={};function yl(e,t,a){this.props=e,this.context=t,this.refs=Hd,this.updater=a||Ld}yl.prototype.isReactComponent={};yl.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};yl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function qd(){}qd.prototype=yl.prototype;function _o(e,t,a){this.props=e,this.context=t,this.refs=Hd,this.updater=a||Ld}var xo=_o.prototype=new qd;xo.constructor=_o;Ud(xo,yl.prototype);xo.isPureReactComponent=!0;var Dd=Array.isArray;function bo(){}var Ee={H:null,A:null,T:null,S:null},Gd=Object.prototype.hasOwnProperty;function So(e,t,a){var n=a.ref;return{$$typeof:yo,type:e,key:t,ref:n!==void 0?n:null,props:a}}function Qh(e,t){return So(e.type,t,e.props)}function To(e){return typeof e=="object"&&e!==null&&e.$$typeof===yo}function Zh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Rd=/\/+/g;function vo(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Zh(""+e.key):t.toString(36)}function Kh(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(bo,bo):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function bl(e,t,a,n,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case yo:case Rh:u=!0;break;case Bd:return u=e._init,bl(u(e._payload),t,a,n,l)}}if(u)return l=l(e),u=n===""?"."+vo(e,0):n,Dd(l)?(a="",u!=null&&(a=u.replace(Rd,"$&/")+"/"),bl(l,t,a,"",function(s){return s})):l!=null&&(To(l)&&(l=Qh(l,a+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(Rd,"$&/")+"/")+u)),t.push(l)),1;u=0;var c=n===""?".":n+":";if(Dd(e))for(var o=0;o<e.length;o++)n=e[o],i=c+vo(n,o),u+=bl(n,t,a,i,l);else if(o=Vh(e),typeof o=="function")for(e=o.call(e),o=0;!(n=e.next()).done;)n=n.value,i=c+vo(n,o++),u+=bl(n,t,a,i,l);else if(i==="object"){if(typeof e.then=="function")return bl(Kh(e),t,a,n,l);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return u}function Su(e,t,a){if(e==null)return e;var n=[],l=0;return bl(e,n,"","",function(i){return t.call(a,i,l++)}),n}function Jh(e){if(e._status===-1){var t=e._result,a=t();a.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var Md=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function jd(e){var t=Ee.T,a={};a.types=t!==null?t.types:null,Ee.T=a;try{var n=e(),l=Ee.S;l!==null&&l(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(bo,Md)}catch(i){Md(i)}finally{t!==null&&a.types!==null&&(t.types=a.types),Ee.T=t}}function Yd(e){var t=Ee.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else jd(Yd.bind(null,e))}var Ih={map:Su,forEach:function(e,t,a){Su(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Su(e,function(){t++}),t},toArray:function(e){return Su(e,function(t){return t})||[]},only:function(e){if(!To(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};X.Activity=Yh;X.Children=Ih;X.Component=yl;X.Fragment=Mh;X.Profiler=Lh;X.PureComponent=_o;X.StrictMode=Bh;X.Suspense=Gh;X.ViewTransition=Xh;X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ee;X.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ee.H.useMemoCache(e)}};X.addTransitionType=Yd;X.cache=function(e){return function(){return e.apply(null,arguments)}};X.cacheSignal=function(){return null};X.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=Ud({},e.props),l=e.key;if(t!=null)for(i in t.key!==void 0&&(l=""+t.key),t)!Gd.call(t,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&t.ref===void 0||(n[i]=t[i]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];n.children=u}return So(e.type,l,n)};X.createContext=function(e){return e={$$typeof:Hh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Uh,_context:e},e};X.createElement=function(e,t,a){var n,l={},i=null;if(t!=null)for(n in t.key!==void 0&&(i=""+t.key),t)Gd.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(l[n]=t[n]);var u=arguments.length-2;if(u===1)l.children=a;else if(1<u){for(var c=Array(u),o=0;o<u;o++)c[o]=arguments[o+2];l.children=c}if(e&&e.defaultProps)for(n in u=e.defaultProps,u)l[n]===void 0&&(l[n]=u[n]);return So(e,i,l)};X.createRef=function(){return{current:null}};X.forwardRef=function(e){return{$$typeof:qh,render:e}};X.isValidElement=To;X.lazy=function(e){return{$$typeof:Bd,_payload:{_status:-1,_result:e},_init:Jh}};X.memo=function(e,t){return{$$typeof:jh,type:e,compare:t===void 0?null:t}};X.startTransition=jd;X.unstable_useCacheRefresh=function(){return Ee.H.useCacheRefresh()};X.use=function(e){return Ee.H.use(e)};X.useActionState=function(e,t,a){return Ee.H.useActionState(e,t,a)};X.useCallback=function(e,t){return Ee.H.useCallback(e,t)};X.useContext=function(e){return Ee.H.useContext(e)};X.useDebugValue=function(){};X.useDeferredValue=function(e,t){return Ee.H.useDeferredValue(e,t)};X.useEffect=function(e,t){return Ee.H.useEffect(e,t)};X.useEffectEvent=function(e){return Ee.H.useEffectEvent(e)};X.useId=function(){return Ee.H.useId()};X.useImperativeHandle=function(e,t,a){return Ee.H.useImperativeHandle(e,t,a)};X.useInsertionEffect=function(e,t){return Ee.H.useInsertionEffect(e,t)};X.useLayoutEffect=function(e,t){return Ee.H.useLayoutEffect(e,t)};X.useMemo=function(e,t){return Ee.H.useMemo(e,t)};X.useOptimistic=function(e,t){return Ee.H.useOptimistic(e,t)};X.useReducer=function(e,t,a){return Ee.H.useReducer(e,t,a)};X.useRef=function(e){return Ee.H.useRef(e)};X.useState=function(e){return Ee.H.useState(e)};X.useSyncExternalStore=function(e,t,a){return Ee.H.useSyncExternalStore(e,t,a)};X.useTransition=function(){return Ee.H.useTransition()};X.version="19.3.1"});var Ze=Na((u2,Vd)=>{"use strict";Vd.exports=Xd()});var ef=Na(Me=>{"use strict";function No(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,l=e[n];if(0<Tu(l,t))e[n]=t,e[a]=l,a=n;else break e}}function za(e){return e.length===0?null:e[0]}function Cu(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,l=e.length,i=l>>>1;n<i;){var u=2*(n+1)-1,c=e[u],o=u+1,s=e[o];if(0>Tu(c,a))o<l&&0>Tu(s,c)?(e[n]=s,e[o]=a,n=o):(e[n]=c,e[u]=a,n=u);else if(o<l&&0>Tu(s,a))e[n]=s,e[o]=a,n=o;else break e}}return t}function Tu(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}Me.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Qd=performance,Me.unstable_now=function(){return Qd.now()}):(wo=Date,Zd=wo.now(),Me.unstable_now=function(){return wo.now()-Zd});var Qd,wo,Zd,Va=[],rn=[],Wh=1,ea=null,_t=3,zo=!1,bi=!1,yi=!1,Ao=!1,Id=typeof setTimeout=="function"?setTimeout:null,Wd=typeof clearTimeout=="function"?clearTimeout:null,Kd=typeof setImmediate<"u"?setImmediate:null;function wu(e){for(var t=za(rn);t!==null;){if(t.callback===null)Cu(rn);else if(t.startTime<=e)Cu(rn),t.sortIndex=t.expirationTime,No(Va,t);else break;t=za(rn)}}function Oo(e){if(yi=!1,wu(e),!bi)if(za(Va)!==null)bi=!0,xl||(xl=!0,_l());else{var t=za(rn);t!==null&&ko(Oo,t.startTime-e)}}var xl=!1,_i=-1,Fd=5,$d=-1;function Pd(){return Ao?!0:!(Me.unstable_now()-$d<Fd)}function Co(){if(Ao=!1,xl){var e=Me.unstable_now();$d=e;var t=!0;try{e:{bi=!1,yi&&(yi=!1,Wd(_i),_i=-1),zo=!0;var a=_t;try{t:{for(wu(e),ea=za(Va);ea!==null&&!(ea.expirationTime>e&&Pd());){var n=ea.callback;if(typeof n=="function"){ea.callback=null,_t=ea.priorityLevel;var l=n(ea.expirationTime<=e);if(e=Me.unstable_now(),typeof l=="function"){ea.callback=l,wu(e),t=!0;break t}ea===za(Va)&&Cu(Va),wu(e)}else Cu(Va);ea=za(Va)}if(ea!==null)t=!0;else{var i=za(rn);i!==null&&ko(Oo,i.startTime-e),t=!1}}break e}finally{ea=null,_t=a,zo=!1}t=void 0}}finally{t?_l():xl=!1}}}var _l;typeof Kd=="function"?_l=function(){Kd(Co)}:typeof MessageChannel<"u"?(Eo=new MessageChannel,Jd=Eo.port2,Eo.port1.onmessage=Co,_l=function(){Jd.postMessage(null)}):_l=function(){Id(Co,0)};var Eo,Jd;function ko(e,t){_i=Id(function(){e(Me.unstable_now())},t)}Me.unstable_IdlePriority=5;Me.unstable_ImmediatePriority=1;Me.unstable_LowPriority=4;Me.unstable_NormalPriority=3;Me.unstable_Profiling=null;Me.unstable_UserBlockingPriority=2;Me.unstable_cancelCallback=function(e){e.callback=null};Me.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Fd=0<e?Math.floor(1e3/e):5};Me.unstable_getCurrentPriorityLevel=function(){return _t};Me.unstable_next=function(e){switch(_t){case 1:case 2:case 3:var t=3;break;default:t=_t}var a=_t;_t=t;try{return e()}finally{_t=a}};Me.unstable_requestPaint=function(){Ao=!0};Me.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=_t;_t=e;try{return t()}finally{_t=a}};Me.unstable_scheduleCallback=function(e,t,a){var n=Me.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=a+l,e={id:Wh++,callback:t,priorityLevel:e,startTime:a,expirationTime:l,sortIndex:-1},a>n?(e.sortIndex=a,No(rn,e),za(Va)===null&&e===za(rn)&&(yi?(Wd(_i),_i=-1):yi=!0,ko(Oo,a-n))):(e.sortIndex=l,No(Va,e),bi||zo||(bi=!0,xl||(xl=!0,_l()))),e};Me.unstable_shouldYield=Pd;Me.unstable_wrapCallback=function(e){var t=_t;return function(){var a=_t;_t=t;try{return e.apply(this,arguments)}finally{_t=a}}}});var af=Na((o2,tf)=>{"use strict";tf.exports=ef()});var uf=Na(xt=>{"use strict";var Fh=Ze();function lf(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function sn(){}var wt={d:{f:sn,r:function(){throw Error(lf(522))},D:sn,C:sn,L:sn,m:sn,X:sn,S:sn,M:sn},p:0,findDOMNode:null},$h=Symbol.for("react.portal"),Ph=Symbol.for("react.recoverable"),nf=Symbol.for("react.optimistic_key");function ev(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$h,key:n==null?null:n===nf?nf:""+n,children:e,containerInfo:t,implementation:a}}var xi=Fh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Eu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}xt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=wt;xt.browser=function(e){return{$$typeof:Ph,_reason:e}};xt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(lf(299));return ev(e,t,null,a)};xt.flushSync=function(e){var t=xi.T,a=wt.p;try{if(xi.T=null,wt.p=2,e)return e()}finally{xi.T=t,wt.p=a,wt.d.f()}};xt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,wt.d.C(e,t))};xt.prefetchDNS=function(e){typeof e=="string"&&wt.d.D(e)};xt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,n=Eu(a,t.crossOrigin),l=typeof t.integrity=="string"?t.integrity:void 0,i=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?wt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:l,fetchPriority:i}):a==="script"&&wt.d.X(e,{crossOrigin:n,integrity:l,fetchPriority:i,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};xt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=Eu(t.as,t.crossOrigin);wt.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&wt.d.M(e)};xt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,n=Eu(a,t.crossOrigin);wt.d.L(e,a,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};xt.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=Eu(t.as,t.crossOrigin);wt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else wt.d.m(e)};xt.requestFormReset=function(e){wt.d.r(e)};xt.unstable_batchedUpdates=function(e,t){return e(t)};xt.useFormState=function(e,t,a){return xi.H.useFormState(e,t,a)};xt.useFormStatus=function(){return xi.H.useHostTransitionStatus()};xt.version="19.3.1"});var rf=Na((s2,of)=>{"use strict";function cf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cf)}catch(e){console.error(e)}}cf(),of.exports=uf()});var Im=Na(co=>{"use strict";var et=af(),J0=Ze(),tv=rf();function y(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function I0(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ou(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function W0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function F0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function sf(e){if(ou(e)!==e)throw Error(y(188))}function av(e){var t=e.alternate;if(!t){if(t=ou(e),t===null)throw Error(y(188));return t!==e?null:e}for(var a=e,n=t;;){var l=a.return;if(l===null)break;var i=l.alternate;if(i===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===a)return sf(l),e;if(i===n)return sf(l),t;i=i.sibling}throw Error(y(188))}if(a.return!==n.return)a=l,n=i;else{for(var u=!1,c=l.child;c;){if(c===a){u=!0,a=l,n=i;break}if(c===n){u=!0,n=l,a=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===a){u=!0,a=i,n=l;break}if(c===n){u=!0,n=i,a=l;break}c=c.sibling}if(!u)throw Error(y(189))}}if(a.alternate!==n)throw Error(y(190))}if(a.tag!==3)throw Error(y(188));return a.stateNode.current===a?e:t}function $0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=$0(e),t!==null)return t;e=e.sibling}return null}function Ut(e,t,a,n,l,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,n,l,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Ut(e.child,t,a,n,l,i))return!0;e=e.sibling}return!1}function dl(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function df(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function P0(e){var t=[null,null],a=dl(e);return a===null||eg(t,e,a.child,{foundSelf:!1}),t}function eg(e,t,a,n){for(;a!==null;){if(a===t)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&eg(e,t,a.child,n))return!0;a=a.sibling}return!1}function Pe(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(y(559))}}var zl=null,rr=null;function nv(e,t,a){return e===a?!0:e===t?(zl=e,!0):!1}function lv(e,t,a){return e===a?(rr=e,!1):e===t?(rr!==null&&(zl=e),!0):!1}function ff(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function sr(e,t,a){for(var n=0,l=e;l;l=a(l))n++;l=0;for(var i=t;i;i=a(i))l++;for(;0<n-l;)e=a(e),n--;for(;0<l-n;)t=a(t),l--;for(;n--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var Se=Object.assign,iv=Symbol.for("react.element"),Nu=Symbol.for("react.transitional.element"),zi=Symbol.for("react.portal"),Al=Symbol.for("react.fragment"),tg=Symbol.for("react.strict_mode"),dr=Symbol.for("react.profiler"),ag=Symbol.for("react.consumer"),Ma=Symbol.for("react.context"),_s=Symbol.for("react.forward_ref"),fr=Symbol.for("react.suspense"),gr=Symbol.for("react.suspense_list"),xs=Symbol.for("react.memo"),pn=Symbol.for("react.lazy");Symbol.for("react.scope");var pr=Symbol.for("react.activity"),uv=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var cv=Symbol.for("react.memo_cache_sentinel"),mr=Symbol.for("react.view_transition"),ov=Symbol.for("react.recoverable"),gf=Symbol.iterator;function Si(e){return e===null||typeof e!="object"?null:(e=gf&&e[gf]||e["@@iterator"],typeof e=="function"?e:null)}var rv=Symbol.for("react.client.reference");function hr(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===rv?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Al:return"Fragment";case dr:return"Profiler";case tg:return"StrictMode";case fr:return"Suspense";case gr:return"SuspenseList";case pr:return"Activity";case mr:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case zi:return"Portal";case Ma:return e.displayName||"Context";case ag:return(e._context.displayName||"Context")+".Consumer";case _s:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xs:return t=e.displayName||null,t!==null?t:hr(e.type)||"Memo";case pn:t=e._payload,e=e._init;try{return hr(e(t))}catch{}}return null}var Ai=Array.isArray,G=J0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de=tv.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$n={pending:!1,data:null,method:null,action:null},vr=[],Ol=-1;function ja(e){return{current:e}}function gt(e){0>Ol||(e.current=vr[Ol],vr[Ol]=null,Ol--)}function Ae(e,t){Ol++,vr[Ol]=e.current,e.current=t}var Ha=ja(null),Zi=ja(null),Tn=ja(null),gc=ja(null);function pc(e,t){switch(Ae(Tn,t),Ae(Zi,e),Ae(Ha,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?N0(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=N0(t),e=wm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}gt(Ha),Ae(Ha,e)}function Wl(){gt(Ha),gt(Zi),gt(Tn)}function br(e){var t=e.memoizedState;t!==null&&(ui._currentValue=t.memoizedState,Ae(gc,e)),t=Ha.current;var a=wm(t,e.type);t!==a&&(Ae(Zi,e),Ae(Ha,a))}function mc(e){Zi.current===e&&(gt(Ha),gt(Zi)),gc.current===e&&(gt(gc),ui._currentValue=$n)}var Do,pf;function fn(e){if(Do===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Do=t&&t[1]||"",pf=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Do+e+pf}var Ro=!1;function Mo(e,t){if(!e||Ro)return"";Ro=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var b=function(){throw Error()};if(Object.defineProperty(b.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(b,[])}catch(v){var d=v}Reflect.construct(e,[],b)}else{try{b.call()}catch(v){d=v}b=!1;try{var m=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),b=!0,new e}finally{b&&(m!==void 0?Object.defineProperty(e.prototype,"props",m):delete e.prototype.props)}}}else{try{throw Error()}catch(v){d=v}(b=e())&&typeof b.catch=="function"&&b.catch(function(){})}}catch(v){if(v&&d&&typeof v.stack=="string")return[v.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var o=u.split(`
`),s=c.split(`
`);for(l=n=0;n<o.length&&!o[n].includes("DetermineComponentFrameRoot");)n++;for(;l<s.length&&!s[l].includes("DetermineComponentFrameRoot");)l++;if(n===o.length||l===s.length)for(n=o.length-1,l=s.length-1;1<=n&&0<=l&&o[n]!==s[l];)l--;for(;1<=n&&0<=l;n--,l--)if(o[n]!==s[l]){if(n!==1||l!==1)do if(n--,l--,0>l||o[n]!==s[l]){var g=`
`+o[n].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=n&&0<=l);break}}}finally{Ro=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?fn(a):""}function sv(e,t){switch(e.tag){case 26:case 27:case 5:return fn(e.type);case 16:return fn("Lazy");case 13:return e.child!==t&&t!==null?fn("Suspense Fallback"):fn("Suspense");case 19:return fn("SuspenseList");case 0:case 15:return Mo(e.type,!1);case 11:return Mo(e.type.render,!1);case 1:return Mo(e.type,!0);case 31:return fn("Activity");case 30:return fn("ViewTransition");default:return""}}function mf(e){try{var t="",a=null;do t+=sv(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var yr=Object.prototype.hasOwnProperty,Ss=et.unstable_scheduleCallback,Bo=et.unstable_cancelCallback,dv=et.unstable_shouldYield,fv=et.unstable_requestPaint,Kt=et.unstable_now,gv=et.unstable_getCurrentPriorityLevel,ng=et.unstable_ImmediatePriority,lg=et.unstable_UserBlockingPriority,hc=et.unstable_NormalPriority,pv=et.unstable_LowPriority,ig=et.unstable_IdlePriority,mv=et.log,hv=et.unstable_setDisableYieldValue,ru=null,Jt=null;function vn(e){if(typeof mv=="function"&&hv(e),Jt&&typeof Jt.setStrictMode=="function")try{Jt.setStrictMode(ru,e)}catch{}}var It=Math.clz32?Math.clz32:yv,vv=Math.log,bv=Math.LN2;function yv(e){return e>>>=0,e===0?32:31-(vv(e)/bv|0)|0}var zu=256,Au=262144,Ou=4194304;function Kn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Yc(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var l=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=n&134217727;return c!==0?(n=c&~i,n!==0?l=Kn(n):(u&=c,u!==0?l=Kn(u):a||(a=c&~e,a!==0&&(l=Kn(a))))):(c=n&~i,c!==0?l=Kn(c):u!==0?l=Kn(u):a||(a=n&~e,a!==0&&(l=Kn(a)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:l}function su(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ug(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-It(a),l=1<<n;t|=e[n],a&=~l}return t}function _v(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cg(){var e=Ou;return Ou<<=1,(Ou&62914560)===0&&(Ou=4194304),e}function Lo(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function du(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function xv(e,t,a,n,l,i){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var c=e.entanglements,o=e.expirationTimes,s=e.hiddenUpdates;for(a=u&~a;0<a;){var g=31-It(a),b=1<<g;c[g]=0,o[g]=-1;var d=s[g];if(d!==null)for(s[g]=null,g=0;g<d.length;g++){var m=d[g];m!==null&&(m.lane&=-536870913)}a&=~b}n!==0&&og(e,n,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function og(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-It(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function rg(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-It(a),l=1<<n;l&t|e[n]&t&&(e[n]|=t),a&=~l}}function sg(e,t){var a=t&-t;return a=(a&42)!==0?1:Ts(a),(a&(e.suspendedLanes|t))!==0?0:a}function Ts(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ws(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function dg(){var e=de.p;return e!==0?e:(e=window.event,e===void 0?32:Zm(e.type))}function hf(e,t){var a=de.p;try{return de.p=e,t()}finally{de.p=a}}var nn=Math.random().toString(36).slice(2),dt="__reactFiber$"+nn,Ht="__reactProps$"+nn,ri="__reactContainer$"+nn,vf="__reactEvents$"+nn,Sv="__reactListeners$"+nn,Tv="__reactHandles$"+nn,bf="__reactResources$"+nn,fu="__reactMarker$"+nn,vc="__reactLoad$"+nn;function Xc(e){delete e[dt],delete e[Ht],delete e[Sv],delete e[Tv]}function Wn(e){var t;if(t=e[dt])return t;for(var a=e.parentNode;a;){if(t=a[ri]||a[dt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=B0(e);e!==null;){if(a=e[dt])return a;e=B0(e)}return t}e=a,a=e.parentNode}return null}function si(e){if(e=e[dt]||e[ri]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Oi(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(y(33))}function Gl(e){var t=e[bf];return t||(t=e[bf]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function lt(e){e[fu]=!0}function fg(e){e[vc]=void 0}var gg=new Set,pg={};function fl(e,t){Fl(e,t),Fl(e+"Capture",t)}function Fl(e,t){for(pg[e]=t,e=0;e<t.length;e++)gg.add(t[e])}var wv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),yf={},_f={};function Cv(e){return yr.call(_f,e)?!0:yr.call(yf,e)?!1:wv.test(e)?_f[e]=!0:(yf[e]=!0,!1)}var oe=!1;function xf(){var e=oe;return oe=!1,e}function Ju(e,t,a){if(Cv(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function ku(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Qa(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,n)}}function Xt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function mg(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ev(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(u){a=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function _r(e){if(!e._valueTracker){var t=mg(e)?"checked":"value";e._valueTracker=Ev(e,t,""+e[t])}}function hg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=mg(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}var Nv=/[\n"\\]/g;function ia(e){return e.replace(Nv,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function xr(e,t,a,n,l,i,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Xt(t)):e.value!==""+Xt(t)&&(e.value=""+Xt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?Uo(e,Xt(e.value)):Uo(e,Xt(t)):a!=null?Uo(e,Xt(a)):n!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+Xt(c):e.removeAttribute("name")}function vg(e,t,a,n,l,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){_r(e);return}a=a!=null?""+Xt(a):"",t=t!=null?""+Xt(t):a,c||t===e.value||(e.value=t),e.defaultValue=t}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=c?e.checked:!!n,e.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),_r(e)}function Uo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function jl(e,t,a,n){if(e=e.options,t){t={};for(var l=0;l<a.length;l++)t["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=t.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Xt(a),t=null,l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function bg(e,t,a){if(t!=null&&(t=""+Xt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Xt(a):""}function yg(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(y(92));if(Ai(n)){if(1<n.length)throw Error(y(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=Xt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),_r(e)}function $l(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var zv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Sf(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||zv.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function _g(e,t,a){if(t!=null&&typeof t!="object")throw Error(y(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="",oe=!0);for(var l in t)n=t[l],t.hasOwnProperty(l)&&a[l]!==n&&(Sf(e,l,n),oe=!0)}else for(var i in t)t.hasOwnProperty(i)&&Sf(e,i,t[i])}function Cs(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Av=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ov=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Iu(e){return Ov.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ba(){}var Sr=null;function Es(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var kl=null,Yl=null;function Tf(e){var t=si(e);if(t&&(e=t.stateNode)){var a=e[Ht]||null;e:switch(e=t.stateNode,t.type){case"input":if(xr(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ia(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var l=n[Ht]||null;if(!l)throw Error(y(90));xr(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&hg(n)}break e;case"textarea":bg(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&jl(e,!!a.multiple,t,!1)}}}var Ho=!1;function xg(e,t,a){if(Ho)return e(t,a);Ho=!0;try{var n=e(t);return n}finally{if(Ho=!1,(kl!==null||Yl!==null)&&(no(),kl&&(t=kl,e=Yl,Yl=kl=null,Tf(t),e)))for(t=0;t<e.length;t++)Tf(e[t])}}function Ki(e,t){var a=e.stateNode;if(a===null)return null;var n=a[Ht]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(y(231,t,typeof a));return a}var Fa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Tr=!1;if(Fa)try{Sl={},Object.defineProperty(Sl,"passive",{get:function(){Tr=!0}}),window.addEventListener("test",Sl,Sl),window.removeEventListener("test",Sl,Sl)}catch{Tr=!1}var Sl,bn=null,Ns=null,Wu=null;function Sg(){if(Wu)return Wu;var e,t=Ns,a=t.length,n,l="value"in bn?bn.value:bn.textContent,i=l.length;for(e=0;e<a&&t[e]===l[e];e++);var u=a-e;for(n=1;n<=u&&t[a-n]===l[i-n];n++);return Wu=l.slice(e,1<n?1-n:void 0)}function Fu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Du(){return!0}function wf(){return!1}function zt(e){function t(a,n,l,i,u){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(a=e[c],this[c]=a?a(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Du:wf,this.isPropagationStopped=wf,this}return Se(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Du)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Du)},persist:function(){},isPersistent:Du}),t}var Hn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vc=zt(Hn),gu=Se({},Hn,{view:0,detail:0}),kv=zt(gu),qo,Go,Ti,Qc=Se({},gu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ti&&(Ti&&e.type==="mousemove"?(qo=e.screenX-Ti.screenX,Go=e.screenY-Ti.screenY):Go=qo=0,Ti=e),qo)},movementY:function(e){return"movementY"in e?e.movementY:Go}}),Cf=zt(Qc),Dv=Se({},Qc,{dataTransfer:0}),Rv=zt(Dv),Mv=Se({},gu,{relatedTarget:0}),jo=zt(Mv),Bv=Se({},Hn,{animationName:0,elapsedTime:0,pseudoElement:0}),Lv=zt(Bv),Uv=Se({},Hn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Hv=zt(Uv),qv=Se({},Hn,{data:0}),Ef=zt(qv),Gv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xv(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Yv[e])?!!t[e]:!1}function zs(){return Xv}var Vv=Se({},gu,{key:function(e){if(e.key){var t=Gv[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Fu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?jv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zs,charCode:function(e){return e.type==="keypress"?Fu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Fu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Qv=zt(Vv),Zv=Se({},Qc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nf=zt(Zv),Kv=Se({},Hn,{submitter:0}),Jv=zt(Kv),Iv=Se({},gu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zs}),Wv=zt(Iv),Fv=Se({},Hn,{propertyName:0,elapsedTime:0,pseudoElement:0}),$v=zt(Fv),Pv=Se({},Qc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),eb=zt(Pv),tb=Se({},Hn,{newState:0,oldState:0,source:0}),ab=zt(tb),nb=[9,13,27,32],As=Fa&&"CompositionEvent"in window,Ri=null;Fa&&"documentMode"in document&&(Ri=document.documentMode);var lb=Fa&&"TextEvent"in window&&!Ri,Tg=Fa&&(!As||Ri&&8<Ri&&11>=Ri),zf=" ",Af=!1;function wg(e,t){switch(e){case"keyup":return nb.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Dl=!1;function ib(e,t){switch(e){case"compositionend":return Cg(t);case"keypress":return t.which!==32?null:(Af=!0,zf);case"textInput":return e=t.data,e===zf&&Af?null:e;default:return null}}function ub(e,t){if(Dl)return e==="compositionend"||!As&&wg(e,t)?(e=Sg(),Wu=Ns=bn=null,Dl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Tg&&t.locale!=="ko"?null:t.data;default:return null}}var cb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Of(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!cb[e.type]:t==="textarea"}function Eg(e,t,a,n){kl?Yl?Yl.push(n):Yl=[n]:kl=n,t=qc(t,"onChange"),0<t.length&&(a=new Vc("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Mi=null,Ji=null;function ob(e){xm(e,0)}function Zc(e){var t=Oi(e);if(hg(t))return e}function kf(e,t){if(e==="change")return t}var Ng=!1;Fa&&(Fa?(Mu="oninput"in document,Mu||(Yo=document.createElement("div"),Yo.setAttribute("oninput","return;"),Mu=typeof Yo.oninput=="function"),Ru=Mu):Ru=!1,Ng=Ru&&(!document.documentMode||9<document.documentMode));var Ru,Mu,Yo;function Df(){Mi&&(Mi.detachEvent("onpropertychange",zg),Ji=Mi=null)}function zg(e){if(e.propertyName==="value"&&Zc(Ji)){var t=[];Eg(t,Ji,e,Es(e)),xg(ob,t)}}function rb(e,t,a){e==="focusin"?(Df(),Mi=t,Ji=a,Mi.attachEvent("onpropertychange",zg)):e==="focusout"&&Df()}function sb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zc(Ji)}function db(e,t){if(e==="click")return Zc(t)}function fb(e,t){if(e==="input"||e==="change")return Zc(t)}function gb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ft=typeof Object.is=="function"?Object.is:gb;function Ii(e,t){if(Ft(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!yr.call(t,l)||!Ft(e[l],t[l]))return!1}return!0}function wr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Rf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mf(e,t){var a=Rf(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Rf(a)}}function Ag(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ag(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Og(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=wr(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=wr(e.document)}return t}function Os(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var pb=Fa&&"documentMode"in document&&11>=document.documentMode,Rl=null,Cr=null,Bi=null,Er=!1;function Bf(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Er||Rl==null||Rl!==wr(n)||(n=Rl,"selectionStart"in n&&Os(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Bi&&Ii(Bi,n)||(Bi=n,n=qc(Cr,"onSelect"),0<n.length&&(t=new Vc("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Rl)))}function Qn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Ml={animationend:Qn("Animation","AnimationEnd"),animationiteration:Qn("Animation","AnimationIteration"),animationstart:Qn("Animation","AnimationStart"),transitionrun:Qn("Transition","TransitionRun"),transitionstart:Qn("Transition","TransitionStart"),transitioncancel:Qn("Transition","TransitionCancel"),transitionend:Qn("Transition","TransitionEnd")},Xo={},kg={};Fa&&(kg=document.createElement("div").style,"AnimationEvent"in window||(delete Ml.animationend.animation,delete Ml.animationiteration.animation,delete Ml.animationstart.animation),"TransitionEvent"in window||delete Ml.transitionend.transition);function gl(e){if(Xo[e])return Xo[e];if(!Ml[e])return e;var t=Ml[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in kg)return Xo[e]=t[a];return e}var Dg=gl("animationend"),Rg=gl("animationiteration"),Mg=gl("animationstart"),mb=gl("transitionrun"),hb=gl("transitionstart"),vb=gl("transitioncancel"),Bg=gl("transitionend"),Lg=new Map,Nr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Nr.push("scrollEnd");function Ta(e,t){Lg.set(e,t),fl(t,[e])}var bb=0;function $a(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Sa.identifierPrefix;var a=bb++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function Lf(e){if(e==null||typeof e=="string")return e;var t=null,a=Il;if(a!==null)for(var n=0;n<a.length;n++){var l=e[a[n]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function ln(e,t){return e=Lf(e),t=Lf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var bc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},aa=[],Bl=0,ks=0;function Kc(){for(var e=Bl,t=ks=Bl=0;t<e;){var a=aa[t];aa[t++]=null;var n=aa[t];aa[t++]=null;var l=aa[t];aa[t++]=null;var i=aa[t];if(aa[t++]=null,n!==null&&l!==null){var u=n.pending;u===null?l.next=l:(l.next=u.next,u.next=l),n.pending=l}i!==0&&Ug(a,l,i)}}function Jc(e,t,a,n){aa[Bl++]=e,aa[Bl++]=t,aa[Bl++]=a,aa[Bl++]=n,ks|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Ds(e,t,a,n){return Jc(e,t,a,n),yc(e)}function pl(e,t){return Jc(e,null,null,t),yc(e)}function Ug(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var l=!1,i=e.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-It(a),e=i.hiddenUpdates,n=e[l],n===null?e[l]=[t]:n.push(t),t.lane=a|536870912),i):null}function yc(e){if(50<Qi)throw Qi=0,cc=null,Error(y(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ll={};function yb(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bt(e,t,a,n){return new yb(e,t,a,n)}function Rs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ia(e,t){var a=e.alternate;return a===null?(a=Bt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Hg(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function $u(e,t,a,n,l,i){var u=0;if(n=e,typeof n=="function")Rs(n)&&(u=1);else if(typeof n=="string")u=Qy(e,a,Ha.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(n){case pr:return e=Bt(31,a,t,l),e.elementType=pr,e.lanes=i,e;case Al:return Pn(a.children,l,i,t);case tg:u=8,l|=24;break;case dr:return e=Bt(12,a,t,l|2),e.elementType=dr,e.lanes=i,e;case fr:return e=Bt(13,a,t,l),e.elementType=fr,e.lanes=i,e;case gr:return e=Bt(19,a,t,l),e.elementType=gr,e.lanes=i,e;case uv:case mr:return e=l|32,e=Bt(30,a,t,e),e.elementType=mr,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Ma:u=10;break e;case ag:u=9;break e;case _s:u=11;break e;case xs:u=14;break e;case pn:u=16,n=null;break e}u=29,a=Error(y(130,e===null?"null":typeof e,"")),n=null}return t=Bt(u,a,t,l),t.elementType=e,t.type=n,t.lanes=i,t}function Pn(e,t,a,n){return e=Bt(7,e,n,t),e.lanes=a,e}function Vo(e,t,a){return e=Bt(6,e,null,t),e.lanes=a,e}function qg(e){var t=Bt(18,null,null,0);return t.stateNode=e,t}function Qo(e,t,a){return t=Bt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Uf=new WeakMap;function ua(e,t){if(typeof e=="object"&&e!==null){var a=Uf.get(e);return a!==void 0?a:(t={value:e,source:t,stack:mf(t)},Uf.set(e,t),t)}return{value:e,source:t,stack:mf(t)}}var Ul=[],Hl=0,_c=null,Wi=0,na=[],la=0,Rn=null,La=1,Ua="";function Ka(e,t){Ul[Hl++]=Wi,Ul[Hl++]=_c,_c=e,Wi=t}function Gg(e,t,a){na[la++]=La,na[la++]=Ua,na[la++]=Rn,Rn=e;var n=La;e=Ua;var l=32-It(n)-1;n&=~(1<<l),a+=1;var i=32-It(t)+l;if(30<i){var u=l-l%5;i=(n&(1<<u)-1).toString(32),n>>=u,l-=u,La=1<<32-It(t)+l|a<<l|n,Ua=i+e}else La=1<<i|a<<l|n,Ua=e}function Ic(e){e.return!==null&&(Ka(e,1),Gg(e,1,0))}function Ms(e){for(;e===_c;)_c=Ul[--Hl],Ul[Hl]=null,Wi=Ul[--Hl],Ul[Hl]=null;for(;e===Rn;)Rn=na[--la],na[la]=null,Ua=na[--la],na[la]=null,La=na[--la],na[la]=null}function jg(e,t){na[la++]=La,na[la++]=Ua,na[la++]=Rn,La=t.id,Ua=t.overflow,Rn=e}var it=null,ze=null,$=!1,wn=null,ca=!1,zr=Error(y(519));function Mn(e){var t=Error(y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fi(ua(t,e)),zr}function Hf(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[dt]=e,t[Ht]=n,a){case"dialog":te("cancel",t),te("close",t);break;case"iframe":case"object":case"embed":te("load",t);break;case"video":case"audio":for(a=0;a<tu.length;a++)te(tu[a],t);break;case"source":te("error",t);break;case"img":case"image":case"link":te("error",t),te("load",t);break;case"details":te("toggle",t);break;case"input":te("invalid",t),vg(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":te("invalid",t);break;case"textarea":te("invalid",t),yg(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||Tm(t.textContent,a)?(n.popover!=null&&(te("beforetoggle",t),te("toggle",t)),n.onScroll!=null&&te("scroll",t),n.onScrollEnd!=null&&te("scrollend",t),n.onClick!=null&&(t.onclick=Ba),t=!0):t=!1,t||Mn(e,!0)}function xc(e){for(it=e.return;it;)switch(it.tag){case 5:case 31:case 13:ca=!1;return;case 27:case 3:ca=!0;return;default:it=it.return}}function Tl(e){if(e!==it)return!1;if(!$)return xc(e),$=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||fs(e.type,e.memoizedProps)),a=!a),a&&ze&&Mn(e),xc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));ze=M0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));ze=M0(e)}else t===27?(t=ze,qn(e.type)?(e=hs,hs=null,ze=e):ze=t):ze=it?oa(e.stateNode.nextSibling):null;return!0}function nl(){ze=it=null,$=!1}function Zo(){var e=wn;return e!==null&&(Rt===null?Rt=e:Rt.push.apply(Rt,e),wn=null),e}function Fi(e){wn===null?wn=[e]:wn.push(e)}var Ar=ja(null),ml=null,Ja=null;function yn(e,t,a){Ae(Ar,t._currentValue),t._currentValue=a}function Wa(e){e._currentValue=Ar.current,gt(Ar)}function Pu(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Or(e,t,a,n){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=l;for(var o=0;o<t.length;o++)if(c.context===t[o]){i.lanes|=a,c=i.alternate,c!==null&&(c.lanes|=a),Pu(i.return,a,e),n||(u=null);break e}i=c.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(y(341));u.lanes|=a,i=u.alternate,i!==null&&(i.lanes|=a),Pu(u,a,e),u=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,u=l.alternate,u!==null&&(u.lanes|=a),Pu(l.return,a,e),u=l.child,u=u!==null?u.sibling:null):u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===e){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function ll(e,t,a,n){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(y(387));if(u=u.memoizedProps,u!==null){var c=l.type;Ft(l.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(l===gc.current){if(u=l.alternate,u===null)throw Error(y(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(ui):e=[ui])}l=l.return}return e!==null&&Or(t,e,a,n),t.flags|=262144,e!==null}function Sc(e){for(e=e.firstContext;e!==null;){if(!Ft(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function il(e){ml=e,Ja=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ft(e){return Yg(ml,e)}function Bu(e,t){return ml===null&&il(e),Yg(e,t)}function Yg(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Ja===null){if(e===null)throw Error(y(308));Ja=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ja=Ja.next=t;return a}var _b=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},xb=et.unstable_scheduleCallback,Sb=et.unstable_NormalPriority,Je={$$typeof:Ma,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Bs(){return{controller:new _b,data:new Map,refCount:0}}function pu(e){e.refCount--,e.refCount===0&&xb(Sb,function(){e.controller.abort()})}function qf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];a.indexOf(n)===-1&&a.push(n)}}}var ki=null;function Tb(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Li=null,kr=0,ul=0,Xl=null;function wb(e,t){if(Li===null){var a=Li=[];kr=0,ul=rd(),Xl={status:"pending",value:void 0,then:function(n){a.push(n)}}}return kr++,t.then(Gf,Gf),t}function Gf(){if(--kr===0&&(ki=null,Li!==null)){Xl!==null&&(Xl.status="fulfilled");var e=Li;Li=null,ul=0,Xl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Cb(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var l=0;l<a.length;l++)(0,a[l])(t)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var jf=G.S;G.S=function(e,t){if(um=Kt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&wb(e,t),ki!==null)for(var a=ni;a!==null;)qf(a,ki),a=a.next;if(a=e.types,a!==null){for(var n=ni;n!==null;)qf(n,a),n=n.next;if(ul!==0){n=ki,n===null&&(n=ki=[]);for(var l=0;l<a.length;l++){var i=a[l];n.indexOf(i)===-1&&n.push(i)}}}jf!==null&&jf(e,t)};var el=ja(null);function Ls(){var e=el.current;return e!==null?e:xe.pooledCache}function ec(e,t){t===null?Ae(el,el.current):Ae(el,t.pool)}function Xg(){var e=Ls();return e===null?null:{parent:Je._currentValue,pool:e}}var di=Error(y(460)),Us=Error(y(474)),Wc=Error(y(542)),Tc={then:function(){}};function Yf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Vg(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Ba,Ba),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Vf(e),e===void 0&&!("reason"in t)?Error(y(600)):e;default:if(typeof t.status=="string")t.then(Ba,Ba);else{if(e=xe,e!==null&&100<e.shellSuspendCounter)throw Error(y(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=n}},function(n){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Vf(e),e}throw tl=t,di}}function Jn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(tl=a,di):a}}var tl=null;function Xf(){if(tl===null)throw Error(y(459));var e=tl;return tl=null,e}function Vf(e){if(e===di||e===Wc)throw Error(y(483))}var Vl=null,$i=0;function Lu(e){var t=$i;return $i+=1,Vl===null&&(Vl=[]),Vg(Vl,e,t)}function dn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Uu(e,t){throw t.$$typeof===iv?Error(y(525)):(e=Object.prototype.toString.call(t),Error(y(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Qg(e){function t(f,r){if(e){var p=f.deletions;p===null?(f.deletions=[r],f.flags|=16):p.push(r)}}function a(f,r){if(!e)return null;for(;r!==null;)t(f,r),r=r.sibling;return null}function n(f){for(var r=new Map;f!==null;)f.key===null?r.set(f.index,f):r.set(f.key,f),f=f.sibling;return r}function l(f,r){return f=Ia(f,r),f.index=0,f.sibling=null,f}function i(f,r,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<r?(f.flags|=2,r):p):(f.flags|=134217730,r)):(f.flags|=1048576,r)}function u(f){return e&&f.alternate===null&&(f.flags|=134217730),f}function c(f,r,p,h){return r===null||r.tag!==6?(r=Vo(p,f.mode,h),r.return=f,r):(r=l(r,p),r.return=f,r)}function o(f,r,p,h){var _=p.type;return _===Al?(f=g(f,r,p.props.children,h,p.key),dn(f,p),f):r!==null&&(r.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===pn&&Jn(_)===r.type)?(r=l(r,p.props),dn(r,p),r.return=f,r):(r=$u(p.type,p.key,p.props,null,f.mode,h),dn(r,p),r.return=f,r)}function s(f,r,p,h){return r===null||r.tag!==4||r.stateNode.containerInfo!==p.containerInfo||r.stateNode.implementation!==p.implementation?(r=Qo(p,f.mode,h),r.return=f,r):(r=l(r,p.children||[]),r.return=f,r)}function g(f,r,p,h,_){return r===null||r.tag!==7?(r=Pn(p,f.mode,h,_),r.return=f,r):(r=l(r,p),r.return=f,r)}function b(f,r,p){if(typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint")return r=Vo(""+r,f.mode,p),r.return=f,r;if(typeof r=="object"&&r!==null){switch(r.$$typeof){case Nu:return p=$u(r.type,r.key,r.props,null,f.mode,p),dn(p,r),p.return=f,p;case zi:return r=Qo(r,f.mode,p),r.return=f,r;case pn:return r=Jn(r),b(f,r,p)}if(Ai(r)||Si(r))return r=Pn(r,f.mode,p,null),r.return=f,r;if(typeof r.then=="function")return b(f,Lu(r),p);if(r.$$typeof===Ma)return b(f,Bu(f,r),p);Uu(f,r)}return null}function d(f,r,p,h){var _=r!==null?r.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return _!==null?null:c(f,r,""+p,h);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Nu:return p.key===_?o(f,r,p,h):null;case zi:return p.key===_?s(f,r,p,h):null;case pn:return p=Jn(p),d(f,r,p,h)}if(Ai(p)||Si(p))return _!==null?null:g(f,r,p,h,null);if(typeof p.then=="function")return d(f,r,Lu(p),h);if(p.$$typeof===Ma)return d(f,r,Bu(f,p),h);Uu(f,p)}return null}function m(f,r,p,h,_){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return f=f.get(p)||null,c(r,f,""+h,_);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Nu:return f=f.get(h.key===null?p:h.key)||null,o(r,f,h,_);case zi:return f=f.get(h.key===null?p:h.key)||null,s(r,f,h,_);case pn:return h=Jn(h),m(f,r,p,h,_)}if(Ai(h)||Si(h))return f=f.get(p)||null,g(r,f,h,_,null);if(typeof h.then=="function")return m(f,r,p,Lu(h),_);if(h.$$typeof===Ma)return m(f,r,p,Bu(r,h),_);Uu(r,h)}return null}function v(f,r,p,h){for(var _=null,z=null,N=r,S=r=0,A=null;N!==null&&S<p.length;S++){N.index>S?(A=N,N=null):A=N.sibling;var k=d(f,N,p[S],h);if(k===null){N===null&&(N=A);break}e&&N&&k.alternate===null&&t(f,N),r=i(k,r,S),z===null?_=k:z.sibling=k,z=k,N=A}if(S===p.length)return a(f,N),$&&Ka(f,S),_;if(N===null){for(;S<p.length;S++)N=b(f,p[S],h),N!==null&&(r=i(N,r,S),z===null?_=N:z.sibling=N,z=N);return $&&Ka(f,S),_}for(N=n(N);S<p.length;S++)A=m(N,f,S,p[S],h),A!==null&&(e&&(k=A.alternate,k!==null&&N.delete(k.key===null?S:k.key)),r=i(A,r,S),z===null?_=A:z.sibling=A,z=A);return e&&N.forEach(function(D){return t(f,D)}),$&&Ka(f,S),_}function x(f,r,p,h){if(p==null)throw Error(y(151));for(var _=null,z=null,N=r,S=r=0,A=null,k=p.next();N!==null&&!k.done;S++,k=p.next()){N.index>S?(A=N,N=null):A=N.sibling;var D=d(f,N,k.value,h);if(D===null){N===null&&(N=A);break}e&&N&&D.alternate===null&&t(f,N),r=i(D,r,S),z===null?_=D:z.sibling=D,z=D,N=A}if(k.done)return a(f,N),$&&Ka(f,S),_;if(N===null){for(;!k.done;S++,k=p.next())k=b(f,k.value,h),k!==null&&(r=i(k,r,S),z===null?_=k:z.sibling=k,z=k);return $&&Ka(f,S),_}for(N=n(N);!k.done;S++,k=p.next())k=m(N,f,S,k.value,h),k!==null&&(e&&(A=k.alternate,A!==null&&N.delete(A.key===null?S:A.key)),r=i(k,r,S),z===null?_=k:z.sibling=k,z=k);return e&&N.forEach(function(Q){return t(f,Q)}),$&&Ka(f,S),_}function T(f,r,p,h){if(typeof p=="object"&&p!==null&&p.type===Al&&p.key===null&&p.props.ref===void 0&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Nu:e:{for(var _=p.key;r!==null;){if(r.key===_){if(_=p.type,_===Al){if(r.tag===7){a(f,r.sibling),h=l(r,p.props.children),dn(h,p),h.return=f,f=h;break e}}else if(r.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===pn&&Jn(_)===r.type){a(f,r.sibling),h=l(r,p.props),dn(h,p),h.return=f,f=h;break e}a(f,r);break}else t(f,r);r=r.sibling}p.type===Al?(h=Pn(p.props.children,f.mode,h,p.key),dn(h,p),h.return=f,f=h):(h=$u(p.type,p.key,p.props,null,f.mode,h),dn(h,p),h.return=f,f=h)}return u(f);case zi:e:{for(_=p.key;r!==null;){if(r.key===_)if(r.tag===4&&r.stateNode.containerInfo===p.containerInfo&&r.stateNode.implementation===p.implementation){a(f,r.sibling),h=l(r,p.children||[]),h.return=f,f=h;break e}else{a(f,r);break}else t(f,r);r=r.sibling}h=Qo(p,f.mode,h),h.return=f,f=h}return u(f);case pn:return p=Jn(p),T(f,r,p,h)}if(Ai(p))return v(f,r,p,h);if(Si(p)){if(_=Si(p),typeof _!="function")throw Error(y(150));return p=_.call(p),x(f,r,p,h)}if(typeof p.then=="function")return T(f,r,Lu(p),h);if(p.$$typeof===Ma)return T(f,r,Bu(f,p),h);Uu(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,r!==null&&r.tag===6?(a(f,r.sibling),h=l(r,p),h.return=f,f=h):(a(f,r),h=Vo(p,f.mode,h),h.return=f,f=h),u(f)):a(f,r)}return function(f,r,p,h){try{$i=0;var _=T(f,r,p,h);return Vl=null,_}catch(N){if(N===di||N===Wc)throw N;var z=Bt(29,N,null,f.mode);return z.lanes=h,z.return=f,z}finally{}}}var cl=Qg(!0),Zg=Qg(!1),mn=!1;function Hs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Dr(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Cn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function En(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(se&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,t=yc(e),Ug(e,null,a),t}return Jc(e,n,t,a),yc(e)}function Ui(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,rg(e,a)}}function Ko(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,a=a.next}while(a!==null);i===null?l=i=t:i=i.next=t}else l=i=t;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Rr=!1;function Hi(){if(Rr){var e=Xl;if(e!==null)throw e}}function qi(e,t,a,n){Rr=!1;var l=e.updateQueue;mn=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var o=c,s=o.next;o.next=null,u===null?i=s:u.next=s,u=o;var g=e.alternate;g!==null&&(g=g.updateQueue,c=g.lastBaseUpdate,c!==u&&(c===null?g.firstBaseUpdate=s:c.next=s,g.lastBaseUpdate=o))}if(i!==null){var b=l.baseState;u=0,g=s=o=null,c=i;do{var d=c.lane&-536870913,m=d!==c.lane;if(m?(le&d)===d:(n&d)===d){d!==0&&d===ul&&(Rr=!0),g!==null&&(g=g.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var v=e,x=c;d=t;var T=a;switch(x.tag){case 1:if(v=x.payload,typeof v=="function"){b=v.call(T,b,d);break e}b=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=x.payload,d=typeof v=="function"?v.call(T,b,d):v,d==null)break e;b=Se({},b,d);break e;case 2:mn=!0}}d=c.callback,d!==null&&(e.flags|=64,m&&(e.flags|=8192),m=l.callbacks,m===null?l.callbacks=[d]:m.push(d))}else m={lane:d,tag:c.tag,payload:c.payload,callback:c.callback,next:null},g===null?(s=g=m,o=b):g=g.next=m,u|=d;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;m=c,c=m.next,m.next=null,l.lastBaseUpdate=m,l.shared.pending=null}}while(!0);g===null&&(o=b),l.baseState=o,l.firstBaseUpdate=s,l.lastBaseUpdate=g,i===null&&(l.shared.lanes=0),Un|=u,e.lanes=u,e.memoizedState=b}}function Kg(e,t){if(typeof e!="function")throw Error(y(191,e));e.call(t)}function Jg(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Kg(a[e],t)}var Bn=ja(null),wc=ja(0);function Qf(e,t){e=an,Ae(wc,e),Ae(Bn,t),an=e|t.baseLanes}function Mr(){Ae(wc,an),Ae(Bn,Bn.current)}function qs(){an=wc.current,gt(Bn),gt(wc)}var ht=ja(null),St=null;function Nn(e){var t=e.alternate;Ae(pt,pt.current&1),Ae(ht,e),St===null&&(t===null||Bn.current!==null||t.memoizedState!==null)&&(St=e)}function Br(e){Ae(pt,pt.current),Ae(ht,e),St===null&&(St=e)}function Ig(e){e.tag===22?(Ae(pt,pt.current),Ae(ht,e),St===null&&(St=e)):zn()}function zn(){Ae(pt,pt.current),Ae(ht,ht.current)}function Vt(e){gt(ht),St===e&&(St=null),gt(pt)}var pt=ja(0);function Pi(e,t){Ae(ht,ht.current),Ae(pt,t)}function Gs(e){gt(pt),gt(ht),St===e&&(St=null)}function Cc(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ms(a)||gd(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Pa=0,J=null,_e=null,Ke=null,Ec=!1,Ql=!1,ol=!1,Nc=0,eu=0,Zl=null,Eb=0;function qe(){throw Error(y(321))}function js(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Ft(e[a],t[a]))return!1;return!0}function Ys(e,t,a,n,l,i){return Pa=i,J=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,G.H=e===null||e.memoizedState===null?Ep:Np,ol=!1,i=a(n,l),ol=!1,Ql&&(i=Fg(t,a,n,l)),Wg(e),i}function Wg(e){G.H=zc;var t=_e!==null&&_e.next!==null;if(Pa=0,Ke=_e=J=null,Ec=!1,eu=0,Zl=null,t)throw Error(y(300));e===null||Ie||(e=e.dependencies,e!==null&&Sc(e)&&(Ie=!0))}function Fg(e,t,a,n){J=e;var l=0;do{if(Ql&&(Zl=null),eu=0,Ql=!1,25<=l)throw Error(y(301));if(l+=1,Ke=_e=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}G.H=Mb,i=t(a,n)}while(Ql);return i}function Nb(){var e=G.H,t=e.useState()[0];return t=typeof t.then=="function"?mu(t):t,e=e.useState()[0],(_e!==null?_e.memoizedState:null)!==e&&(J.flags|=1024),t}function Xs(){var e=Nc!==0;return Nc=0,e}function Vs(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Qs(e){if(Ec){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ec=!1}Pa=0,Ke=_e=J=null,Ql=!1,eu=Nc=0,Zl=null}function Nt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ke===null?J.memoizedState=Ke=e:Ke=Ke.next=e,Ke}function Ye(){if(_e===null){var e=J.alternate;e=e!==null?e.memoizedState:null}else e=_e.next;var t=Ke===null?J.memoizedState:Ke.next;if(t!==null)Ke=t,_e=e;else{if(e===null)throw J.alternate===null?Error(y(467)):Error(y(310));_e=e,e={memoizedState:_e.memoizedState,baseState:_e.baseState,baseQueue:_e.baseQueue,queue:_e.queue,next:null},Ke===null?J.memoizedState=Ke=e:Ke=Ke.next=e}return Ke}function Fc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mu(e){var t=eu;return eu+=1,Zl===null&&(Zl=[]),e=Vg(Zl,e,t),t=J,(Ke===null?t.memoizedState:Ke.next)===null&&(t=t.alternate,G.H=t===null||t.memoizedState===null?Ep:Np),e}function $c(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return mu(e);if(e.$$typeof===ov)return;if(e.$$typeof===Ma)return ft(e)}throw Error(y(438,String(e)))}function Zs(e){var t=null,a=J.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=J.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Fc(),J.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=cv;return t.index++,a}function en(e,t){return typeof t=="function"?t(e):t}function tc(e){var t=Ye();return Ks(t,_e,e)}function Ks(e,t,a){var n=e.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=a;var l=e.baseQueue,i=n.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}t.baseQueue=l=i,n.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var c=u=null,o=null,s=t,g=!1;do{var b=s.lane&-536870913;if(b!==s.lane?(le&b)===b:(Pa&b)===b){var d=s.revertLane;if(d===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null}),b===ul&&(g=!0);else if((Pa&d)===d){s=s.next,d===ul&&(g=!0);continue}else b={lane:0,revertLane:s.revertLane,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},o===null?(c=o=b,u=i):o=o.next=b,J.lanes|=d,Un|=d;b=s.action,ol&&a(i,b),i=s.hasEagerState?s.eagerState:a(i,b)}else d={lane:b,revertLane:s.revertLane,gesture:s.gesture,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},o===null?(c=o=d,u=i):o=o.next=d,J.lanes|=b,Un|=b;s=s.next}while(s!==null&&s!==t);if(o===null?u=i:o.next=c,!Ft(i,e.memoizedState)&&(Ie=!0,g&&(a=Xl,a!==null)))throw a;e.memoizedState=i,e.baseState=u,e.baseQueue=o,n.lastRenderedState=i}return l===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Jo(e){var t=Ye(),a=t.queue;if(a===null)throw Error(y(311));a.lastRenderedReducer=e;var n=a.dispatch,l=a.pending,i=t.memoizedState;if(l!==null){a.pending=null;var u=l=l.next;do i=e(i,u.action),u=u.next;while(u!==l);Ft(i,t.memoizedState)||(Ie=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,n]}function $g(e,t,a){var n=J,l=Ye(),i=$;if(i){if(a===void 0)throw Error(y(407));a=a()}else a=t();var u=!Ft((_e||l).memoizedState,a);if(u&&(l.memoizedState=a,Ie=!0),l=l.queue,Js(tp.bind(null,n,l,e),[e]),e=l.getSnapshot!==t||u||Ke!==null&&(Ke.memoizedState.tag&1)!==0,Pl(e?9:8,{destroy:void 0},ep.bind(null,n,l,a,t),null),e){if(n.flags|=2048,xe===null)throw Error(y(349));i||(Pa&127)!==0||Pg(n,t,a)}return a}function Pg(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=J.updateQueue,t===null?(t=Fc(),J.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function ep(e,t,a,n){t.value=a,t.getSnapshot=n,ap(t)&&np(e)}function tp(e,t,a){return a(function(){ap(t)&&np(e)})}function ap(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Ft(e,a)}catch{return!0}}function np(e){var t=pl(e,2);t!==null&&Lt(t,e,2)}function Lr(e){var t=Nt();if(typeof e=="function"){var a=e;if(e=a(),ol){vn(!0);try{a()}finally{vn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:en,lastRenderedState:e},t}function lp(e,t,a,n){return e.baseState=a,Ks(e,_e,typeof n=="function"?n:en)}function zb(e,t,a,n,l){if(eo(e))throw Error(y(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};G.T!==null?a(!0):i.isTransition=!1,n(i),a=t.pending,a===null?(i.next=t.pending=i,ip(t,i)):(i.next=a.next,t.pending=a.next=i)}}function ip(e,t){var a=t.action,n=t.payload,l=e.state;if(t.isTransition){var i=G.T,u={};u.types=i!==null?i.types:null,G.T=u;try{var c=a(l,n),o=G.S;o!==null&&o(u,c),Zf(e,t,c)}catch(s){Ur(e,t,s)}finally{i!==null&&u.types!==null&&(i.types=u.types),G.T=i}}else try{i=a(l,n),Zf(e,t,i)}catch(s){Ur(e,t,s)}}function Zf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Kf(e,t,n)},function(n){return Ur(e,t,n)}):Kf(e,t,a)}function Kf(e,t,a){t.status="fulfilled",t.value=a,up(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,ip(e,a)))}function Ur(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,up(t),t=t.next;while(t!==n)}e.action=null}function up(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function cp(e,t){return t}function Jf(e,t){if($){var a=xe.formState;if(a!==null){e:{var n=J;if($){if(ze){t:{for(var l=ze,i=ca;l.nodeType!==8;){if(!i){l=null;break t}if(l=oa(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){ze=oa(l.nextSibling),n=l.data==="F!";break e}}Mn(n)}n=!1}n&&(t=a[0])}}return a=Nt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cp,lastRenderedState:t},a.queue=n,a=Tp.bind(null,J,n),n.dispatch=a,n=Lr(!1),i=$s.bind(null,J,!1,n.queue),n=Nt(),l={state:t,dispatch:null,action:e,pending:null},n.queue=l,a=zb.bind(null,J,l,i,a),l.dispatch=a,n.memoizedState=e,[t,a,!1]}function If(e){var t=Ye();return op(t,_e,e)}function op(e,t,a){if(t=Ks(e,t,cp)[0],e=tc(en)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=mu(t)}catch(u){throw u===di?Wc:u}else n=t;t=Ye();var l=t.queue,i=l.dispatch;return a!==t.memoizedState&&(J.flags|=2048,Pl(9,{destroy:void 0},Ab.bind(null,l,a),null)),[n,i,e]}function Ab(e,t){e.action=t}function Wf(e){var t=Ye(),a=_e;if(a!==null)return op(t,a,e);Ye(),t=t.memoizedState,a=Ye();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Pl(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=J.updateQueue,t===null&&(t=Fc(),J.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function rp(){return Ye().memoizedState}function ac(e,t,a,n){var l=Nt();J.flags|=e,l.memoizedState=Pl(1|t,{destroy:void 0},a,n===void 0?null:n)}function Pc(e,t,a,n){var l=Ye();n=n===void 0?null:n;var i=l.memoizedState.inst;_e!==null&&n!==null&&js(n,_e.memoizedState.deps)?l.memoizedState=Pl(t,i,a,n):(J.flags|=e,l.memoizedState=Pl(1|t,i,a,n))}function Ff(e,t){ac(8390656,8,e,t)}function Js(e,t){Pc(2048,8,e,t)}function Ob(e){J.flags|=4;var t=J.updateQueue;if(t===null)t=Fc(),J.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function sp(e){var t=Ye().memoizedState;return Ob({ref:t,nextImpl:e}),function(){if((se&2)!==0)throw Error(y(440));return t.impl.apply(void 0,arguments)}}function dp(e,t){return Pc(4,2,e,t)}function fp(e,t){return Pc(4,4,e,t)}function gp(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function pp(e,t,a){a=a!=null?a.concat([e]):null,Pc(4,4,gp.bind(null,t,e),a)}function Is(){}function mp(e,t){var a=Ye();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&js(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function hp(e,t){var a=Ye();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&js(t,n[1]))return n[0];if(n=e(),ol){vn(!0);try{e()}finally{vn(!1)}}return a.memoizedState=[n,t],n}function Ws(e,t,a){return a===void 0||(Pa&1073741824)!==0&&(le&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=om(),J.lanes|=e,Un|=e,a)}function vp(e,t,a,n){return Ft(a,t)?a:Bn.current!==null?(e=Ws(e,a,n),Ft(e,t)||(Ie=!0),e):(Pa&106)===0||(Pa&1073741824)!==0&&(le&261930)===0?(Ie=!0,e.memoizedState=a):(e=om(),J.lanes|=e,Un|=e,t)}function bp(e,t,a,n,l){var i=de.p;de.p=i!==0&&8>i?i:8;var u=G.T,c={};c.types=u!==null?u.types:null,G.T=c,$s(e,!1,t,a);try{var o=l(),s=G.S;if(s!==null&&s(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var g=Cb(o,n);Gi(e,t,g,Wt(e))}else Gi(e,t,n,Wt(e))}catch(b){Gi(e,t,{then:function(){},status:"rejected",reason:b},Wt())}finally{de.p=i,u!==null&&c.types!==null&&(u.types=c.types),G.T=u}}function kb(){}function Hr(e,t,a,n){if(e.tag!==5)throw Error(y(476));var l=yp(e).queue;bp(e,l,t,$n,a===null?kb:function(){return _p(e),a(n)})}function yp(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:$n,baseState:$n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:en,lastRenderedState:$n},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:en,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function _p(e){var t=yp(e);t.next===null&&(t=e.alternate.memoizedState),Gi(e,t.next.queue,{},Wt())}function Fs(){return ft(ui)}function xp(){return Ye().memoizedState}function Sp(){return Ye().memoizedState}function Db(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Wt();e=Cn(a);var n=En(t,e,a);n!==null&&(Lt(n,t,a),Ui(n,t,a)),t={cache:Bs()},e.payload=t;return}t=t.return}}function Rb(e,t,a){var n=Wt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},eo(e)?wp(t,a):(a=Ds(e,t,a,n),a!==null&&(Lt(a,e,n),Cp(a,t,n)))}function Tp(e,t,a){var n=Wt();Gi(e,t,a,n)}function Gi(e,t,a,n){var l={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(eo(e))wp(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,c=i(u,a);if(l.hasEagerState=!0,l.eagerState=c,Ft(c,u))return Jc(e,t,l,0),xe===null&&Kc(),!1}catch{}finally{}if(a=Ds(e,t,l,n),a!==null)return Lt(a,e,n),Cp(a,t,n),!0}return!1}function $s(e,t,a,n){if(n={lane:2,revertLane:rd(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},eo(e)){if(t)throw Error(y(479))}else t=Ds(e,a,n,2),t!==null&&Lt(t,e,2)}function eo(e){var t=e.alternate;return e===J||t!==null&&t===J}function wp(e,t){Ql=Ec=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Cp(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,rg(e,a)}}var zc={readContext:ft,use:$c,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe,useEffectEvent:qe},Ep={readContext:ft,use:$c,useCallback:function(e,t){return Nt().memoizedState=[e,t===void 0?null:t],e},useContext:ft,useEffect:Ff,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,ac(4194308,4,gp.bind(null,t,e),a)},useLayoutEffect:function(e,t){return ac(4194308,4,e,t)},useInsertionEffect:function(e,t){ac(4,2,e,t)},useMemo:function(e,t){var a=Nt();t=t===void 0?null:t;var n=e();if(ol){vn(!0);try{e()}finally{vn(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=Nt();if(a!==void 0){var l=a(t);if(ol){vn(!0);try{a(t)}finally{vn(!1)}}}else l=t;return n.memoizedState=n.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},n.queue=e,e=e.dispatch=Rb.bind(null,J,e),[n.memoizedState,e]},useRef:function(e){var t=Nt();return e={current:e},t.memoizedState=e},useState:function(e){e=Lr(e);var t=e.queue,a=Tp.bind(null,J,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Is,useDeferredValue:function(e,t){var a=Nt();return Ws(a,e,t)},useTransition:function(){var e=Lr(!1);return e=bp.bind(null,J,e.queue,!0,!1),Nt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=J,l=Nt();if($){if(a===void 0)throw Error(y(407));a=a()}else{if(a=t(),xe===null)throw Error(y(349));(le&127)!==0||Pg(n,t,a)}l.memoizedState=a;var i={value:a,getSnapshot:t};return l.queue=i,Ff(tp.bind(null,n,i,e),[e]),n.flags|=2048,Pl(9,{destroy:void 0},ep.bind(null,n,i,a,t),null),a},useId:function(){var e=Nt(),t=xe.identifierPrefix;if($){var a=Ua,n=La;a=(n&~(1<<32-It(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Nc++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Eb++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Fs,useFormState:Jf,useActionState:Jf,useOptimistic:function(e){var t=Nt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=$s.bind(null,J,!0,a),a.dispatch=t,[e,t]},useMemoCache:Zs,useCacheRefresh:function(){return Nt().memoizedState=Db.bind(null,J)},useEffectEvent:function(e){var t=Nt(),a={impl:e};return t.memoizedState=a,function(){if((se&2)!==0)throw Error(y(440));return a.impl.apply(void 0,arguments)}}},Np={readContext:ft,use:$c,useCallback:mp,useContext:ft,useEffect:Js,useImperativeHandle:pp,useInsertionEffect:dp,useLayoutEffect:fp,useMemo:hp,useReducer:tc,useRef:rp,useState:function(){return tc(en)},useDebugValue:Is,useDeferredValue:function(e,t){var a=Ye();return vp(a,_e.memoizedState,e,t)},useTransition:function(){var e=tc(en)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:mu(e),t]},useSyncExternalStore:$g,useId:xp,useHostTransitionStatus:Fs,useFormState:If,useActionState:If,useOptimistic:function(e,t){var a=Ye();return lp(a,_e,e,t)},useMemoCache:Zs,useCacheRefresh:Sp,useEffectEvent:sp},Mb={readContext:ft,use:$c,useCallback:mp,useContext:ft,useEffect:Js,useImperativeHandle:pp,useInsertionEffect:dp,useLayoutEffect:fp,useMemo:hp,useReducer:Jo,useRef:rp,useState:function(){return Jo(en)},useDebugValue:Is,useDeferredValue:function(e,t){var a=Ye();return _e===null?Ws(a,e,t):vp(a,_e.memoizedState,e,t)},useTransition:function(){var e=Jo(en)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:mu(e),t]},useSyncExternalStore:$g,useId:xp,useHostTransitionStatus:Fs,useFormState:Wf,useActionState:Wf,useOptimistic:function(e,t){var a=Ye();return _e!==null?lp(a,_e,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Zs,useCacheRefresh:Sp,useEffectEvent:sp};function Io(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:Se({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var qr={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Wt(),l=Cn(n);l.payload=t,a!=null&&(l.callback=a),t=En(e,l,n),t!==null&&(Lt(t,e,n),Ui(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Wt(),l=Cn(n);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=En(e,l,n),t!==null&&(Lt(t,e,n),Ui(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Wt(),n=Cn(a);n.tag=2,t!=null&&(n.callback=t),t=En(e,n,a),t!==null&&(Lt(t,e,a),Ui(t,e,a))}};function $f(e,t,a,n,l,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,u):t.prototype&&t.prototype.isPureReactComponent?!Ii(a,n)||!Ii(l,i):!0}function Pf(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&qr.enqueueReplaceState(t,t.state,null)}function rl(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=Se({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}function zp(e){bc(e)}function Ap(e){console.error(e)}function Op(e){bc(e)}function Ac(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function e0(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Gr(e,t,a){return a=Cn(a),a.tag=3,a.payload={element:null},a.callback=function(){Ac(e,t)},a}function kp(e){return e=Cn(e),e.tag=3,e}function Dp(e,t,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var i=n.value;e.payload=function(){return l(i)},e.callback=function(){e0(t,a,n)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){e0(t,a,n),typeof l!="function"&&(An===null?An=new Set([this]):An.add(this));var c=n.stack;this.componentDidCatch(n.value,{componentStack:c!==null?c:""})})}function Bb(e,t,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&ll(t,a,l,!0),a=ht.current,a!==null){switch(a.tag){case 31:case 13:case 19:return St===null?Uc():a.alternate===null&&Ge===0&&(Ge=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===Tc?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),ar(e,n,l)),!1;case 22:return a.flags|=65536,n===Tc?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),ar(e,n,l)),!1}throw Error(y(435,a.tag))}return ar(e,n,l),Uc(),!1}if($)return t=ht.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,n!==zr&&(e=Error(y(422),{cause:n}),Fi(ua(e,a)))):(n!==zr&&(t=Error(y(423),{cause:n}),Fi(ua(t,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,n=ua(n,a),l=Gr(e.stateNode,n,l),Ko(e,l),Ge!==4&&(Ge=2)),!1;var i=Error(y(520),{cause:n});if(i=ua(i,a),Vi===null?Vi=[i]:Vi.push(i),Ge!==4&&(Ge=2),t===null)return!0;n=ua(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=Gr(a.stateNode,n,e),Ko(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(An===null||!An.has(i))))return a.flags|=65536,l&=-l,a.lanes|=l,l=kp(l),Dp(l,e,a,n),Ko(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Ps=Error(y(461)),Ie=!1;function $e(e,t,a,n){t.child=e===null?Zg(t,null,a,n):cl(t,e.child,a,n)}function t0(e,t,a,n,l){a=a.render;var i=t.ref;if("ref"in n){var u={};for(var c in n)c!=="ref"&&(u[c]=n[c])}else u=n;return il(t),n=Ys(e,t,a,u,i,l),c=Xs(),e!==null&&!Ie?(Vs(e,t,l),tn(e,t,l)):($&&c&&Ic(t),t.flags|=1,$e(e,t,n,l),t.child)}function a0(e,t,a,n,l){if(e===null){var i=a.type;return typeof i=="function"&&!Rs(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,Rp(e,t,i,n,l)):(e=$u(a.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!td(e,l)){var u=i.memoizedProps;if(a=a.compare,a=a!==null?a:Ii,a(u,n)&&e.ref===t.ref)return tn(e,t,l)}return t.flags|=1,e=Ia(i,n),e.ref=t.ref,e.return=t,t.child=e}function Rp(e,t,a,n,l){if(e!==null){var i=e.memoizedProps;if(Ii(i,n)&&e.ref===t.ref)if(Ie=!1,t.pendingProps=n=i,td(e,l))(e.flags&131072)!==0&&(Ie=!0);else return t.lanes=e.lanes,tn(e,t,l)}return jr(e,t,a,n,l)}function Mp(e,t,a,n){var l=n.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(n=t.child=e.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~i}else n=0,t.child=null;return n0(e,t,i,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ec(t,i!==null?i.cachePool:null),i!==null?Qf(t,i):Mr(),Ig(t);else return n=t.lanes=536870912,n0(e,t,i!==null?i.baseLanes|a:a,a,n)}else i!==null?(ec(t,i.cachePool),Qf(t,i),zn(),t.memoizedState=null):(e!==null&&ec(t,null),Mr(),zn());return $e(e,t,l,a),t.child}function ji(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function n0(e,t,a,n,l){var i=Ls();return i=i===null?null:{parent:Je._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&ec(t,null),Mr(),Ig(t),e!==null&&ll(e,t,n,!0),t.childLanes=l,null}function nc(e,t){return t=to({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function l0(e,t,a){return cl(t,e.child,null,a),e=nc(t,t.pendingProps),e.flags|=2,Vt(t),t.memoizedState=null,e}function Lb(e,t,a){var n=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if($){if(n.mode==="hidden")return e=nc(t,n),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ji(null,e);if(Br(t),(e=ze)?(e=Mm(e,ca),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Rn!==null?{id:La,overflow:Ua}:null,retryLane:536870912,hydrationErrors:null},a=qg(e),a.return=t,t.child=a,it=t,ze=null)):e=null,e===null)throw Mn(t);return t.lanes=536870912,null}return nc(t,n)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(Br(t),l)if(t.flags&256)t.flags&=-257,t=l0(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(y(558));else if(Ie||ll(e,t,a,!1),l=(a&e.childLanes)!==0,Ie||l){if(Bn.current===null){if(n=xe,n!==null&&(u=sg(n,a),u!==0&&u!==i.retryLane))throw i.retryLane=u,pl(e,u),Lt(n,e,u),Ps;Uc()}t=l0(e,t,a)}else e=i.treeContext,ze=oa(u.nextSibling),it=t,$=!0,wn=null,ca=!1,e!==null&&jg(t,e),t=nc(t,n),t.flags|=134221824;return t}return e=Ia(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Cl(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(y(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function jr(e,t,a,n,l){return il(t),a=Ys(e,t,a,n,void 0,l),n=Xs(),e!==null&&!Ie?(Vs(e,t,l),tn(e,t,l)):($&&n&&Ic(t),t.flags|=1,$e(e,t,a,l),t.child)}function i0(e,t,a,n,l,i){return il(t),t.updateQueue=null,a=Fg(t,n,a,l),Wg(e),n=Xs(),e!==null&&!Ie?(Vs(e,t,i),tn(e,t,i)):($&&n&&Ic(t),t.flags|=1,$e(e,t,a,i),t.child)}function u0(e,t,a,n,l){if(il(t),t.stateNode===null){var i=Ll,u=a.contextType;typeof u=="object"&&u!==null&&(i=ft(u)),i=new a(n,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=qr,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=n,i.state=t.memoizedState,i.refs={},Hs(t),u=a.contextType,i.context=typeof u=="object"&&u!==null?ft(u):Ll,i.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(Io(t,a,u,n),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&qr.enqueueReplaceState(i,i.state,null),qi(t,n,i,l),Hi(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,o=rl(a,c);i.props=o;var s=i.context,g=a.contextType;u=Ll,typeof g=="object"&&g!==null&&(u=ft(g));var b=a.getDerivedStateFromProps;g=typeof b=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,g||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||s!==u)&&Pf(t,i,n,u),mn=!1;var d=t.memoizedState;i.state=d,qi(t,n,i,l),Hi(),s=t.memoizedState,c||d!==s||mn?(typeof b=="function"&&(Io(t,a,b,n),s=t.memoizedState),(o=mn||$f(t,a,o,n,d,s,u))?(g||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=s),i.props=n,i.state=s,i.context=u,n=o):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{i=t.stateNode,Dr(e,t),u=t.memoizedProps,g=rl(a,u),i.props=g,b=t.pendingProps,d=i.context,s=a.contextType,o=Ll,typeof s=="object"&&s!==null&&(o=ft(s)),c=a.getDerivedStateFromProps,(s=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==b||d!==o)&&Pf(t,i,n,o),mn=!1,d=t.memoizedState,i.state=d,qi(t,n,i,l),Hi();var m=t.memoizedState;u!==b||d!==m||mn||e!==null&&e.dependencies!==null&&Sc(e.dependencies)?(typeof c=="function"&&(Io(t,a,c,n),m=t.memoizedState),(g=mn||$f(t,a,g,n,d,m,o)||e!==null&&e.dependencies!==null&&Sc(e.dependencies))?(s||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,m,o),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,m,o)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=m),i.props=n,i.state=m,i.context=o,n=g):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),n=!1)}return i=n,Cl(e,t),n=(t.flags&128)!==0,i||n?(i=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&n?(t.child=cl(t,e.child,null,l),t.child=cl(t,null,a,l)):$e(e,t,a,l),t.memoizedState=i.state,e=t.child):e=tn(e,t,l),e}function c0(e,t,a,n){return nl(),t.flags|=256,$e(e,t,a,n),t.child}var Yr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xr(e){return{baseLanes:e,cachePool:Xg()}}function Vr(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Zt),e}function Bp(e,t,a){var n=t.pendingProps,l=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(pt.current&2)!==0),u&&(l=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if($){if(l?Nn(t):zn(),(e=ze)?(e=Mm(e,ca),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Rn!==null?{id:La,overflow:Ua}:null,retryLane:536870912,hydrationErrors:null},a=qg(e),a.return=t,t.child=a,it=t,ze=null)):e=null,e===null)throw Mn(t);return gd(e)?t.lanes=32:t.lanes=536870912,null}return i=n.children,n=n.fallback,l?(zn(),l=t.mode,i=to({mode:"hidden",children:i},l),n=Pn(n,l,a,null),i.return=t,n.return=t,i.sibling=n,t.child=i,n=t.child,n.memoizedState=Xr(a),n.childLanes=Vr(e,u,a),t.memoizedState=Yr,ji(null,n)):(Nn(t),ed(t,i))}var c=e.memoizedState;if(c!==null){var o=c.dehydrated;if(o!==null)return Ub(e,t,i,u,n,o,c,a)}return l?(zn(),l=n.fallback,i=t.mode,c=e.child,o=c.sibling,n=Ia(c,{mode:"hidden",children:n.children}),n.subtreeFlags=c.subtreeFlags&1206910976,o!==null?l=Ia(o,l):(l=Pn(l,i,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,ji(null,n),n=t.child,l=e.child.memoizedState,l===null?l=Xr(a):(i=l.cachePool,i!==null?(c=Je._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=Xg(),l={baseLanes:l.baseLanes|a,cachePool:i}),n.memoizedState=l,n.childLanes=Vr(e,u,a),t.memoizedState=Yr,ji(e.child,n)):(Nn(t),a=e.child,e=a.sibling,a=Ia(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function ed(e,t){return t=to({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function to(e,t){return e=Bt(22,e,null,t),e.lanes=0,e}function Hu(e,t,a){return cl(t,e.child,null,a),e=ed(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ub(e,t,a,n,l,i,u,c){if(a)return t.flags&256?(Nn(t),t.flags&=-257,Hu(e,t,c)):t.memoizedState!==null?(zn(),t.child=e.child,t.flags|=128,null):(zn(),i=l.fallback,u=t.mode,l=to({mode:"visible",children:l.children},u),i=Pn(i,u,c,null),i.flags|=2,l.return=t,i.return=t,l.sibling=i,t.child=l,cl(t,e.child,null,c),l=t.child,l.memoizedState=Xr(c),l.childLanes=Vr(e,n,c),t.memoizedState=Yr,ji(null,l));if(Nn(t),gd(i)){if(n=i.nextSibling&&i.nextSibling.dataset,n)var o=n.dgst;return n=o,n!==""&&(l=Error(y(419)),l.stack="",l.digest=n,Fi({value:l,source:null,stack:null})),Hu(e,t,c)}if(Ie||ll(e,t,c,!1),n=(c&e.childLanes)!==0,Ie||n){if(Bn.current!==null)return Hu(e,t,c);if(n=xe,n!==null&&(l=sg(n,c),l!==0&&l!==u.retryLane))throw u.retryLane=l,pl(e,l),Lt(n,e,l),Ps;return ms(i)||Uc(),Hu(e,t,c)}return ms(i)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,ze=oa(i.nextSibling),it=t,$=!0,wn=null,ca=!1,e!==null&&jg(t,e),t=ed(t,l.children),t.flags|=134221824,t)}function o0(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Pu(e.return,t,a)}function r0(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Cc(a)===null&&(t=e),e=e.sibling}return t}function qu(e,t,a,n,l,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=n,u.tail=a,u.tailMode=l,u.treeForkCount=i)}function Wo(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function Qr(e,t,a){var n=t.pendingProps,l=n.revealOrder,i=n.tail;n=n.children;var u=pt.current;if(t.flags&128)return Pi(t,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,Pi(t,u),l==="backwards"&&e!==null?(Wo(e),$e(e,t,n,a),Wo(e)):$e(e,t,n,a),n=$?Wi:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&o0(e,a,t);else if(e.tag===19)o0(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":a=r0(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null,Wo(t)),qu(t,!0,l,null,i,n);break;case"unstable_legacy-backwards":for(a=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Cc(e)===null){t.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}qu(t,!0,a,null,i,n);break;case"together":qu(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:a=r0(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null),qu(t,!1,l,a,i,n)}return t.child}function s0(e,t,a){var n=t.pendingProps;return yn(t,t.type,n.value),$e(e,t,n.children,a),t.child}function tn(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Un|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(ll(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(y(153));if(t.child!==null){for(e=t.child,a=Ia(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ia(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function td(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Sc(e)))}function Hb(e,t,a){switch(t.tag){case 3:pc(t,t.stateNode.containerInfo),yn(t,Je,e.memoizedState.cache),nl();break;case 27:case 5:br(t);break;case 4:pc(t,t.stateNode.containerInfo);break;case 10:yn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Br(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return Nn(t),t.flags|=128,null;n=ll(e,t,a,!1);var l=t.child.childLanes;return n||(a&l)!==0?Bp(e,t,a):(Nn(t),e=tn(e,t,a),e!==null?e.sibling:null)}Nn(t);break;case 19:if(t.flags&128)return Qr(e,t,a);if(l=(e.flags&128)!==0,n=(a&t.childLanes)!==0,n||(ll(e,t,a,!1),n=(a&t.childLanes)!==0),l){if(n)return Qr(e,t,a);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Pi(t,pt.current),n)break;return null;case 22:return t.lanes=0,Mp(e,t,a,t.pendingProps);case 24:yn(t,Je,e.memoizedState.cache)}return tn(e,t,a)}function Lp(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ie=!0;else{if(!td(e,a)&&(t.flags&128)===0)return Ie=!1,Hb(e,t,a);Ie=(e.flags&131072)!==0}else Ie=!1,$&&(t.flags&1048576)!==0&&Gg(t,Wi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Jn(t.elementType),t.type=e,typeof e=="function")Rs(e)?(n=rl(e,n),t.tag=1,t=u0(null,t,e,n,a)):(t.tag=0,t=jr(null,t,e,n,a));else{if(e!=null){var l=e.$$typeof;if(l===_s){t.tag=11,t=t0(null,t,e,n,a);break e}else if(l===xs){t.tag=14,t=a0(null,t,e,n,a);break e}else if(l===Ma){t.tag=10,t.type=e,t=s0(null,t,a);break e}}throw t=hr(e)||e,Error(y(306,t,""))}}return t;case 0:return jr(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,l=rl(n,t.pendingProps),u0(e,t,n,l,a);case 3:e:{if(pc(t,t.stateNode.containerInfo),e===null)throw Error(y(387));n=t.pendingProps;var i=t.memoizedState;l=i.element,Dr(e,t),qi(t,n,null,a);var u=t.memoizedState;if(n=u.cache,yn(t,Je,n),n!==i.cache&&Or(t,[Je],a,!0),Hi(),n=u.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=c0(e,t,n,a);break e}else if(n!==l){l=ua(Error(y(424)),t),Fi(l),t=c0(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ze=oa(e.firstChild),it=t,$=!0,wn=null,ca=!0,a=Zg(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(nl(),n===l){t=tn(e,t,a);break e}$e(e,t,n,a)}t=t.child}return t;case 26:return Cl(e,t),e===null?(a=U0(t.type,null,t.pendingProps,null))?t.memoizedState=a:$||(t.stateNode=Cm(t.type,t.pendingProps,Tn.current,t)):t.memoizedState=U0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return br(t),e===null&&$&&(n=t.stateNode=Bm(t.type,t.pendingProps,Tn.current),it=t,ca=!0,l=ze,qn(t.type)?(hs=l,ze=oa(n.firstChild)):ze=l),$e(e,t,t.pendingProps.children,a),Cl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&$&&((l=n=ze)&&(n=Oy(n,t.type,t.pendingProps,ca),n!==null?(t.stateNode=n,it=t,ze=oa(n.firstChild),ca=!1,l=!0):l=!1),l||Mn(t)),br(t),l=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,n=i.children,fs(l,i)?n=null:u!==null&&fs(l,u)&&(t.flags|=32),t.memoizedState!==null&&(l=Ys(e,t,Nb,null,null,a),ui._currentValue=l),Cl(e,t),$e(e,t,n,a),t.child;case 6:return e===null&&$&&((e=a=ze)&&(a=ky(a,t.pendingProps,ca),a!==null?(t.stateNode=a,it=t,ze=null,e=!0):e=!1),e||Mn(t)),null;case 13:return Bp(e,t,a);case 4:return pc(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=cl(t,null,n,a):$e(e,t,n,a),t.child;case 11:return t0(e,t,t.type,t.pendingProps,a);case 7:return n=t.pendingProps,Cl(e,t),$e(e,t,n,a),t.child;case 8:return $e(e,t,t.pendingProps.children,a),t.child;case 12:return $e(e,t,t.pendingProps.children,a),t.child;case 10:return s0(e,t,a);case 9:return l=t.type._context,n=t.pendingProps.children,il(t),l=ft(l),n=n(l),t.flags|=1,$e(e,t,n,a),t.child;case 14:return a0(e,t,t.type,t.pendingProps,a);case 15:return Rp(e,t,t.type,t.pendingProps,a);case 19:return Qr(e,t,a);case 31:return Lb(e,t,a);case 22:return Mp(e,t,a,t.pendingProps);case 24:return il(t),n=ft(Je),e===null?(l=Ls(),l===null&&(l=xe,i=Bs(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=a),l=i),t.memoizedState={parent:n,cache:l},Hs(t),yn(t,Je,l)):((e.lanes&a)!==0&&(Dr(e,t),qi(t,null,null,a),Hi()),l=e.memoizedState,i=t.memoizedState,l.parent!==n?(l={parent:n,cache:n},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),yn(t,Je,n)):(n=i.cache,yn(t,Je,n),n!==l.cache&&Or(t,[Je],a,!0))),$e(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=t.pendingProps,n.name!=null&&n.name!=="auto"?t.flags|=e===null?18882560:18874368:$&&Ic(t),e!==null&&e.memoizedProps.name!==n.name?t.flags|=4194816:Cl(e,t),$e(e,t,n.children,a),t.child;case 29:throw t.pendingProps}throw Error(y(156,t.tag))}function Za(e){e.flags|=4}function Fo(e,t,a,n,l){var i;if((i=(e.mode&32)!==0)&&(i=a===null?G0(t,n):G0(t,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),i){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(dm())e.flags|=8192;else throw tl=Tc,Us}else e.flags&=-16777217}function d0(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!qm(t))if(dm())e.flags|=8192;else throw tl=Tc,Us}function Gu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?cg():536870912,e.lanes|=t,ei|=t)}function wi(e,t){if(!$)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function Ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&1206910976,n|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function qb(e,t,a){var n=t.pendingProps;switch(Ms(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ne(t),null;case 1:return Ne(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Wa(Je),Wl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Tl(t)?Za(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Zo())),Ne(t),null;case 26:var l=t.type,i=t.memoizedState;return e===null?(Za(t),i!==null?(Ne(t),d0(t,i)):(Ne(t),Fo(t,l,null,n,a))):i?i!==e.memoizedState?(Za(t),Ne(t),d0(t,i)):(Ne(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&Za(t),Ne(t),Fo(t,l,e,n,a)),null;case 27:if(mc(t),a=Tn.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Za(t);else{if(!n){if(t.stateNode===null)throw Error(y(166));return Ne(t),t.subtreeFlags&=-33554433,null}e=Ha.current,Tl(t)?Hf(t,e):(e=Bm(l,n,a),t.stateNode=e,Za(t))}return Ne(t),t.subtreeFlags&=-33554433,null;case 5:if(mc(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Za(t);else{if(!n){if(t.stateNode===null)throw Error(y(166));return Ne(t),t.subtreeFlags&=-33554433,null}if(i=Ha.current,Tl(t))Hf(t,i);else{var u=nu(Tn.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?u.createElement("select",{is:n.is}):u.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?u.createElement(l,{is:n.is}):u.createElement(l)}}i[dt]=t,i[Ht]=n;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(mt(i,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Za(t)}}return Ne(t),t.subtreeFlags&=-33554433,Fo(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Za(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(y(166));if(e=Tn.current,Tl(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,l=it,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}e[dt]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Tm(e.nodeValue,a)),e||Mn(t,!0)}else e=nu(e).createTextNode(n),e[dt]=t,t.stateNode=e}return Ne(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=Tl(t),a!==null){if(e===null){if(!n)throw Error(y(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(557));e[dt]=t}else nl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),e=!1}else a=Zo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Vt(t),t):(Vt(t),null);if((t.flags&128)!==0)throw Error(y(558))}return Ne(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Tl(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(y(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(y(317));l[dt]=t}else nl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),l=!1}else l=Zo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(Vt(t),t):(Vt(t),null)}return Vt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==l&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Gu(t,t.updateQueue),Ne(t),null);case 4:return Wl(),e===null&&sd(t.stateNode.containerInfo),t.flags|=67108864,Ne(t),null;case 10:return Wa(t.type),Ne(t),null;case 19:if(Gs(t),n=t.memoizedState,n===null)return Ne(t),null;if(l=(t.flags&128)!==0,i=n.rendering,i===null)if(l)wi(n,!1);else{if(Ge!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Cc(e),i!==null){for(t.flags|=128,wi(n,!1),e=i.updateQueue,t.updateQueue=e,Gu(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Hg(a,e),a=a.sibling;return Pi(t,pt.current&1|2),$&&Ka(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Kt()>Bc&&(t.flags|=128,l=!0,wi(n,!1),t.lanes=4194304)}else{if(!l)if(e=Cc(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Gu(t,e),wi(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!i.alternate&&!$)return Ne(t),null}else 2*Kt()-n.renderingStartTime>Bc&&a!==536870912&&(t.flags|=128,l=!0,wi(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}if(n.tail!==null){e=n.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Kt(),e.sibling=null,i=pt.current,i=l?i&1|2:i&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||$?Pi(t,i):(a=i,Ae(ht,t),Ae(pt,a),St===null&&(St=t)),$&&Ka(t,n.treeForkCount),e}return Ne(t),null;case 22:case 23:return Vt(t),qs(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Ne(t),t.subtreeFlags&6&&(t.flags|=8192)):Ne(t),a=t.updateQueue,a!==null&&Gu(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&gt(el),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Wa(Je),Ne(t),null;case 25:return null;case 30:return t.flags|=33554432,Ne(t),null}throw Error(y(156,t.tag))}function Gb(e,t){switch(Ms(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Wa(Je),Wl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return mc(t),null;case 31:if(t.memoizedState!==null){if(Vt(t),t.alternate===null)throw Error(y(340));nl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Vt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(y(340));nl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Gs(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Wl(),null;case 10:return Wa(t.type),null;case 22:case 23:return Vt(t),qs(),e!==null&&gt(el),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Wa(Je),null;case 25:return null;default:return null}}function Up(e,t){switch(Ms(t),t.tag){case 3:Wa(Je),Wl();break;case 26:case 27:case 5:mc(t);break;case 4:Wl();break;case 31:t.memoizedState!==null&&Vt(t);break;case 13:Vt(t);break;case 19:Gs(t);break;case 10:Wa(t.type);break;case 22:case 23:Vt(t),qs(),e!==null&&gt(el);break;case 24:Wa(Je)}}function hu(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&e)===e){n=void 0;var i=a.create,u=a.inst;n=i(),u.destroy=n}a=a.next}while(a!==l)}}catch(c){be(t,t.return,c)}}function Ln(e,t,a){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var i=l.next;n=i;do{if((n.tag&e)===e){var u=n.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,l=t;var o=a,s=c;try{s()}catch(g){be(l,o,g)}}}n=n.next}while(n!==i)}}catch(g){be(t,t.return,g)}}function Hp(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Jg(t,a)}catch(n){be(e,e.return,n)}}}function qp(e,t,a){a.props=rl(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){be(e,t,n)}}function Da(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var l=e.stateNode,i=$a(e.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=Am(i)),n=l.ref;break;case 7:if(e.stateNode===null){var u=new $t(e);Ut(e.child,!1,zy,u,void 0,void 0),e.stateNode=u}n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(c){be(e,t,c)}}function st(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){be(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){be(e,t,l)}else a.current=null}function Oc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)Rm(e.stateNode,t[a])}function f0(e){for(var t=e.return;t!==null&&(nd(t)&&Rm(e.stateNode,t.stateNode),!ad(t));)t=t.return}function Yi(e){for(var t=e.return;t!==null&&(nd(t)&&Ay(e.stateNode,t.stateNode),!ad(t));)t=t.return}function ad(e){return e.tag===5||e.tag===3||e.tag===27}function nd(e){return e&&e.tag===7&&e.stateNode!==null}function Zr(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){be(e,e.return,l)}}function $o(e,t,a){try{var n=e.stateNode;sy(n,e.type,a,t),n[Ht]=t}catch(l){be(e,e.return,l)}}function Gp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&qn(e.type)||e.tag===4}function Po(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Gp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&qn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Kr(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(l),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Ba)),Oc(e,n),oe=!0;else if(l!==4&&(l===27&&(Oc(e,n),n=null,qn(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(Kr(e,t,a,n),e=e.sibling;e!==null;)Kr(e,t,a,n),e=e.sibling}function kc(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?a.insertBefore(l,t):a.appendChild(l),Oc(e,n),oe=!0;else if(l!==4&&(l===27&&(Oc(e,n),n=null,qn(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(kc(e,t,a,n),e=e.sibling;e!==null;)kc(e,t,a,n),e=e.sibling}function jp(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);mt(t,n,a),t[dt]=e,t[Ht]=a}catch(i){be(e,e.return,i)}}var Dc=!1,Qt=null;function g0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Dc=!0)}var Ra=null;function p0(){var e=Ra;return Ra=null,e}var Mt=0;function fi(e,t,a,n,l){return Mt=0,Yp(e.child,t,a,n,l)}function Yp(e,t,a,n,l){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(n!==null){var c=gs(u);n.push(c),c.view&&(i=!0)}else i||gs(u).view&&(i=!0);Dc=!0,Em(u,Mt===0?t:t+"_"+Mt,a),Mt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||Yp(e.child,t,a,n,l)&&(i=!0));e=e.sibling}return i}function Ga(e,t){for(;e!==null;)e.tag===5?Nm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ga(e.child,t)),e=e.sibling}function lc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(lc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(y(544));var a=t.name;t=ln(t.default,t.share),t!=="none"&&(fi(e,a,t,null,!1)||Ga(e.child,!1))}e=e.sibling}}function Jr(e,t){if(e.tag===30){var a=e.stateNode,n=e.memoizedProps,l=$a(n,a),i=ln(n.default,a.paired?n.share:n.enter);i!=="none"?fi(e,l,i,null,!1)?(lc(e),a.paired||t||ti(e,n.onEnter)):Ga(e.child,!1):lc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Jr(e,t),e=e.sibling;else lc(e)}function Ir(e){if(Qt!==null&&Qt.size!==0){var t=Qt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var l=t.get(n);if(l!==void 0){var i=ln(a.default,a.share);if(i!=="none"&&(fi(e,n,i,null,!1)?(i=e.stateNode,l.paired=i,i.paired=l,ti(e,a.onShare)):Ga(e.child,!1)),t.delete(n),t.size===0)break}}}Ir(e)}e=e.sibling}}}function Wr(e){if(e.tag===30){var t=e.memoizedProps,a=$a(t,e.stateNode),n=Qt!==null?Qt.get(a):void 0,l=ln(t.default,n!==void 0?t.share:t.exit);l!=="none"&&(fi(e,a,l,null,!1)?n!==void 0?(l=e.stateNode,n.paired=l,l.paired=n,Qt.delete(a),ti(e,t.onShare)):ti(e,t.onExit):Ga(e.child,!1)),Qt!==null&&Ir(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Wr(e),e=e.sibling;else Qt!==null&&Ir(e)}function Xp(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=$a(t,e.stateNode);t=ln(t.default,t.update),e.flags&=-5,t!=="none"&&fi(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Xp(e);e=e.sibling}}function Fr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ga(e.child,!1))}Fr(e)}e=e.sibling}}function ic(e){if(e.tag===30)e.stateNode.paired=null,Ga(e.child,!1),Fr(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ic(e),e=e.sibling;else Fr(e)}function Vp(e){for(e=e.child;e!==null;)e.tag===30?Ga(e.child,!1):(e.subtreeFlags&33554432)!==0&&Vp(e),e=e.sibling}function ld(e,t,a,n,l,i,u){for(var c=!1;t!==null;){if(t.tag===5){var o=t.stateNode;if(i!==null&&Mt<i.length){var s=i[Mt],g=gs(o);(s.view||g.view)&&(c=!0);var b;if(b=(e.flags&4)===0)if(g.clip)b=!0;else{b=s.rect;var d=g.rect;b=b.y!==d.y||b.x!==d.x||b.height!==d.height||b.width!==d.width}b&&(e.flags|=4),g.abs?g=!s.abs:(s=s.rect,g=g.rect,g=s.height!==g.height||s.width!==g.width),g&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Em(o,Mt===0?a:a+"_"+Mt,l),c&&(e.flags&4)!==0||(Ra===null&&(Ra=[]),Ra.push(o,Mt===0?n:n+"_"+Mt,t.memoizedProps)),Mt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:ld(e,t.child,a,n,l,i,u)&&(c=!0));t=t.sibling}return c}function Qp(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=e.stateNode,l=$a(a,n),i=ln(a.default,a.update);if(t){n=n.clones;var u=n===null?null:n.map(hy)}else u=e.memoizedState,e.memoizedState=null;n=e;var c=e.child;Mt=0,l=ld(n,c,l,l,i,u,!1),(e.flags&4)!==0&&l&&(t||ti(e,a.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Qp(e,t);e=e.sibling}}var at=!1,ge=!1,Aa=!1,er=!1,m0=typeof WeakSet=="function"?WeakSet:Set,nt=null,Oa=!1,Di=!1,Rc=!1,$r=!1;function jb(e,t,a){if(e=e.containerInfo,ss=ci,e=Og(e),Os(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var l=n.getSelection&&n.getSelection();if(l&&l.rangeCount!==0){n=l.anchorNode;var i=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{n.nodeType,u.nodeType}catch{n=null;break e}var c=0,o=-1,s=-1,g=0,b=0,d=e,m=null;t:for(;;){for(var v;d!==n||i!==0&&d.nodeType!==3||(o=c+i),d!==u||l!==0&&d.nodeType!==3||(s=c+l),d.nodeType===3&&(c+=d.nodeValue.length),(v=d.firstChild)!==null;)m=d,d=v;for(;;){if(d===e)break t;if(m===n&&++g===i&&(o=c),m===u&&++b===l&&(s=c),(v=d.nextSibling)!==null)break;d=m,m=d.parentNode}d=v}n=o===-1||s===-1?null:{start:o,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(ds={focusedElem:e,selectionRange:n},ci=!1,a=(a&335544064)===a,nt=t,t=a?9270:1024;nt!==null;){if(e=nt,a&&(n=e.deletions,n!==null))for(i=0;i<n.length;i++)a&&Wr(n[i]);if(e.alternate===null&&(e.flags&2)!==0)a&&g0(e),ju(a);else{if(e.tag===22){if(n=e.alternate,e.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&Wr(n),ju(a);continue}else if(n!==null&&n.memoizedState!==null){a&&g0(e),ju(a);continue}}n=e.child,(e.subtreeFlags&t)!==0&&n!==null?(n.return=e,nt=n):(a&&Xp(e),ju(a))}}Qt=null}function ju(e){for(;nt!==null;){var t=nt,a=e,n=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&n!==null){a=void 0,l=n.memoizedProps,n=n.memoizedState;var i=t.stateNode;try{var u=rl(t.type,l);a=i.getSnapshotBeforeUpdate(u,n),i.__reactInternalSnapshotBeforeUpdate=a}catch(c){be(t,t.return,c)}}break;case 3:if((l&1024)!==0){if(n=t.stateNode.containerInfo,a=n.nodeType,a===9)ps(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":ps(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=$a(n.memoizedProps,n.stateNode),l=t.memoizedProps,l=ln(l.default,l.update),l!=="none"&&fi(n,a,l,n.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(y(163))}if(n=t.sibling,n!==null){n.return=t.return,nt=n;break}nt=t.return}}function Zp(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:ka(e,a),n&4&&hu(5,a);break;case 1:if(ka(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){be(a,a.return,u)}else{var l=rl(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){be(a,a.return,u)}}n&64&&Hp(a),n&512&&Da(a,a.return);break;case 3:if(ka(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Jg(e,t)}catch(u){be(a,a.return,u)}}break;case 27:t===null&&n&4&&jp(a);case 26:case 5:ka(e,a),t===null&&n&4&&Zr(a),n&512&&Da(a,a.return);break;case 12:ka(e,a);break;case 31:ka(e,a),n&4&&Wp(e,a);break;case 13:ka(e,a),n&4&&Fp(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Pb.bind(null,a),Dy(e,a))));break;case 22:if(n=a.memoizedState!==null||at,!n){var i=t!==null&&t.memoizedState!==null||ge;t=at,l=ge,at=n,(ge=i)&&!l?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),ya(e,a,n)):ka(e,a),at=t,ge=l}break;case 30:ka(e,a),n&512&&Da(a,a.return);break;case 7:n&512&&Da(a,a.return);default:ka(e,a)}}function Pr(e,t){for(e=e.child;e!==null;)Kp(e,t),e=e.sibling}function Kp(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var l=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(o){be(e,e.return,o)}es(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,oe=!0}catch(o){be(e,e.return,o)}break;case 18:try{var c=e.stateNode;t?k0(c,!0):k0(e.stateNode,!1)}catch(o){be(e,e.return,o)}break;case 22:case 23:e.memoizedState===null&&Pr(e,t);break;default:Pr(e,t)}}function es(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,n=t;switch(a.tag){case 4:Kp(a,n);break e;case 22:a.memoizedState===null&&es(a,n);break e;default:es(a,n)}}e=e.sibling}}function Jp(e){var t=e.alternate;t!==null&&(e.alternate=null,Jp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Xc(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Be=null,Dt=!1;function ba(e,t,a){for(a=a.child;a!==null;)Ip(e,t,a),a=a.sibling}function Ip(e,t,a){if(Jt&&typeof Jt.onCommitFiberUnmount=="function")try{Jt.onCommitFiberUnmount(ru,a)}catch{}switch(a.tag){case 26:ge||st(a,t),ba(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ge&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ge||st(a,t),Yi(a);var n=Be,l=Dt;qn(a.type)&&(Be=a.stateNode,Dt=!1),ba(e,t,a),Lm(a.stateNode,a.type,a.memoizedProps),Be=n,Dt=l;break;case 5:ge||st(a,t),Yi(a);case 6:if(a.tag===6&&Yi(a),n=Be,l=Dt,Be=null,ba(e,t,a),Be=n,Dt=l,Be!==null)if(Dt)try{(Be.nodeType===9?Be.body:Be.nodeName==="HTML"?Be.ownerDocument.body:Be).removeChild(a.stateNode),oe=!0}catch(i){be(a,t,i)}else try{Be.removeChild(a.stateNode),oe=!0}catch(i){be(a,t,i)}break;case 18:Be!==null&&(Dt?(e=Be,O0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),oi(e)):O0(Be,a.stateNode));break;case 4:n=Be,l=Dt,Be=a.stateNode.containerInfo,Dt=!0,ba(e,t,a),Be=n,Dt=l;break;case 0:case 11:case 14:case 15:Ln(2,a,t),ge||Ln(4,a,t),ba(e,t,a);break;case 1:ge||(st(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&qp(a,t,n)),ba(e,t,a);break;case 21:ba(e,t,a);break;case 22:ge=(n=ge)||a.memoizedState!==null,ba(e,t,a),ge=n;break;case 30:st(a,t),ba(e,t,a);break;case 7:ge||st(a,t),ba(e,t,a);break;default:ba(e,t,a)}}function Wp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{oi(e)}catch(a){be(t,t.return,a)}}}function Fp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{oi(e)}catch(a){be(t,t.return,a)}}function Yb(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new m0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new m0),t;default:throw Error(y(435,e.tag))}}function Yu(e,t){var a=Yb(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var l=ey.bind(null,e,n);n.then(l,l)}})}function Ct(e,t,a){var n=t.deletions;if(n!==null)for(var l=0;l<n.length;l++){var i=n[l],u=e,c=t,o=c;e:for(;o!==null;){switch(o.tag){case 27:if(qn(o.type)){Be=o.stateNode,Dt=!1;break e}break;case 5:Be=o.stateNode,Dt=!1;break e;case 3:case 4:Be=o.stateNode.containerInfo,Dt=!0;break e}o=o.return}if(Be===null)throw Error(y(160));Ip(u,c,i),Be=null,Dt=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)$p(t,e,a),t=t.sibling}var _a=null;function $p(e,t,a){var n=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(var i=0;i<n.length;i++){var u=n[i];u.ref.impl=u.nextImpl}Ct(t,e,a),Et(e),l&4&&(Ln(3,e,e.return),hu(3,e),Ln(5,e,e.return));break;case 1:Ct(t,e,a),Et(e),l&512&&(ge||n===null||st(n,n.return)),l&64&&at&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(i=_a,Ct(t,e,a),Et(e),l&512&&(ge||n===null||st(n,n.return)),l&4)if(l=n!==null?n.memoizedState:null,a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null)if(at)e.stateNode=Cm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,l=i.ownerDocument||i;t:switch(t){case"title":n=l.getElementsByTagName("title")[0],(!n||n[fu]||n[dt]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=l.createElement(t),l.head.insertBefore(n,l.querySelector("head > title"))),mt(n,t,a),n[dt]=e,lt(n),t=n;break e;case"link":if(i=q0("link","href",l).get(t+(a.href||""))){for(u=0;u<i.length;u++)if(n=i[u],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(u,1);break t}}n=l.createElement(t),mt(n,t,a),l.head.appendChild(n);break;case"meta":if(i=q0("meta","content",l).get(t+(a.content||""))){for(u=0;u<i.length;u++)if(n=i[u],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(u,1);break t}}n=l.createElement(t),mt(n,t,a),l.head.appendChild(n);break;default:throw Error(y(468,t))}n[dt]=e,lt(n),t=n}e.stateNode=t}else at||vs(i,e.type,e.stateNode);else e.stateNode=H0(i,a,e.memoizedProps);else l!==a?(l===null?(t=n.stateNode,t===null||ge||t.parentNode.removeChild(t)):l.count--,a===null?at||vs(i,e.type,e.stateNode):H0(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&$o(e,e.memoizedProps,n.memoizedProps);break;case 27:Ct(t,e,a),Et(e),l&512&&(ge||n===null||st(n,n.return)),n!==null&&l&4&&$o(e,e.memoizedProps,n.memoizedProps);break;case 5:if(i=Aa,Aa=!1,Ct(t,e,a),Aa=i,Et(e),l&512&&(ge||n===null||st(n,n.return)),e.flags&32){t=e.stateNode;try{$l(t,""),oe=!0}catch(g){be(e,e.return,g)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,$o(e,t,n!==null?n.memoizedProps:t)),l&1024&&(er=!0);break;case 6:if(Ct(t,e,a),Et(e),l&4){if(e.stateNode===null)throw Error(y(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,oe=!0}catch(g){be(e,e.return,g)}}break;case 3:if(oe=!1,rc=null,i=_a,_a=lu(t.containerInfo),Ct(t,e,a),_a=i,Et(e),l&4&&n!==null&&n.memoizedState.isDehydrated)try{oi(t.containerInfo)}catch(g){be(e,e.return,g)}er&&(er=!1,Pp(e)),oe=!1;break;case 4:l=Aa,Aa=at,n=xf(),i=_a,_a=lu(e.stateNode.containerInfo),Ct(t,e,a),Et(e),_a=i,oe&&Di&&(Rc=!0),oe=n,Aa=l;break;case 12:Ct(t,e,a),Et(e);break;case 31:Ct(t,e,a),Et(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Yu(e,t)));break;case 13:Ct(t,e,a),Et(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(ao=Kt()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Yu(e,t)));break;case 22:i=e.memoizedState!==null,u=n!==null&&n.memoizedState!==null;var c=at,o=ge,s=Aa;at=c||i,Aa=s||i,ge=o||u,Ct(t,e,a),ge=o,Aa=s,at=c,Et(e),l&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||n===null||u||at||ge||(t=u||ge,a=at,n=ge,at=i||at,ge=t,gn(e,2),at=a,ge=n),!i&&Aa||Pr(e,i)),l&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Yu(e,a))));break;case 19:Ct(t,e,a),Et(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Yu(e,t)));break;case 30:l&512&&(ge||n===null||st(n,n.return)),l=xf(),i=Di,u=(a&335544064)===a,c=e.memoizedProps,Di=u&&ln(c.default,c.update)!=="none",Ct(t,e,a),Et(e),u&&n!==null&&oe&&(e.flags|=4),Di=i,oe=l;break;case 21:break;case 7:l&512&&(ge||n===null||st(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=e);default:Ct(t,e,a),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Gp(n)){a=n;break}n=n.return}n=null;for(var l=e.return;l!==null;){if(nd(l)){var i=l.stateNode;n===null?n=[i]:n.push(i)}if(ad(l))break;l=l.return}var u=n;if(a==null)throw Error(y(160));switch(a.tag){case 27:var c=a.stateNode,o=Po(e);kc(e,o,c,u);break;case 5:var s=a.stateNode;a.flags&32&&($l(s,""),a.flags&=-33);var g=Po(e);kc(e,g,s,u);break;case 3:case 4:var b=a.stateNode.containerInfo,d=Po(e);Kr(e,d,b,u);break;default:throw Error(y(161))}}catch(m){be(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pp(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ci=!0,t.reset(),ci=!1),e=e.sibling}}function wl(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)em(t,e),t=t.sibling;else Qp(t,!1)}function em(e,t){var a=e.alternate;if(a===null)Jr(e,!1);else switch(e.tag){case 3:if($r=Oa=!1,p0(),wl(t,e),!Oa&&!Rc){if(e=Ra,e!==null)for(var n=0;n<e.length;n+=3){a=e[n];var l=e[n+1];Nm(a,e[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),$r=!0}Ra=null;break;case 5:wl(t,e);break;case 4:n=Oa,Oa=!1,wl(t,e),Oa&&(Rc=!0),Oa=n;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Jr(e,!1):wl(t,e));break;case 30:n=Oa,l=p0(),Oa=!1,wl(t,e),Oa&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;t=$a(i,u),u=$a(a.memoizedProps,u);var c=ln(i.default,i.update);c==="none"?t=!1:(i=a.memoizedState,a.memoizedState=null,a=e.child,Mt=0,t=ld(e,a,t,u,c,i,!0),Mt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ti(e,e.memoizedProps.onUpdate),Ra=l):l!==null&&(l.push.apply(l,Ra),Ra=l),Oa=(e.flags&32)!==0?!0:n;break;default:wl(t,e)}}function ka(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Zp(e,t.alternate,t),t=t.sibling}function gn(e,t){for(e=e.child;e!==null;){var a=e,n=t;switch(a.tag){case 0:case 11:case 14:case 15:Ln(4,a,a.return),gn(a,n);break;case 1:st(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&qp(a,a.return,l),gn(a,n);break;case 27:(n&2)!==0&&Lm(a.stateNode,a.type,a.memoizedProps);case 5:st(a,a.return),a.tag!==5&&a.tag!==27||Yi(a),gn(a,n);break;case 6:Yi(a);break;case 26:st(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||ge||l.parentNode.removeChild(l),gn(a,n);break;case 22:a.memoizedState===null&&gn(a,n);break;case 30:st(a,a.return),gn(a,n);break;case 7:st(a,a.return);default:gn(a,n)}e=e.sibling}}function ya(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var n=t.alternate,l=e,i=t,u=i.flags,c=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:ya(l,i,a),hu(4,i);break;case 1:if(ya(l,i,a),n=i,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(g){be(n,n.return,g)}if(n=i,l=n.updateQueue,l!==null){var o=n.stateNode;try{var s=l.shared.hiddenCallbacks;if(s!==null)for(l.shared.hiddenCallbacks=null,l=0;l<s.length;l++)Kg(s[l],o)}catch(g){be(n,n.return,g)}}c&&u&64&&Hp(i),Da(i,i.return);break;case 27:(a&2)!==0&&jp(i);case 5:i.tag!==5&&i.tag!==27||f0(i),ya(l,i,a),c&&n===null&&u&4&&Zr(i),Da(i,i.return);break;case 6:f0(i);break;case 26:o=i.stateNode,i.memoizedState!==null||o===null||at||vs(lu(o.ownerDocument),i.type,o),ya(l,i,a),c&&n===null&&u&4&&Zr(i),Da(i,i.return);break;case 12:ya(l,i,a);break;case 31:ya(l,i,a),c&&u&4&&Wp(l,i);break;case 13:ya(l,i,a),c&&u&4&&Fp(l,i);break;case 22:i.memoizedState===null&&ya(l,i,a),Da(i,i.return);break;case 30:ya(l,i,a),Da(i,i.return);break;case 7:Da(i,i.return);default:ya(l,i,a)}t=t.sibling}}function id(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&pu(a))}function ud(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&pu(e))}function ta(e,t,a,n){var l=(a&335544064)===a;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)tm(e,t,a,n),t=t.sibling;else l&&Vp(t)}function tm(e,t,a,n){var l=(a&335544064)===a;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ic(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:ta(e,t,a,n),i&2048&&hu(9,t);break;case 1:ta(e,t,a,n);break;case 3:ta(e,t,a,n),l&&$r&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&pu(i)));break;case 12:if(i&2048){ta(e,t,a,n),i=t.stateNode;try{var u=t.memoizedProps,c=u.id,o=u.onPostCommit;typeof o=="function"&&o(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(s){be(t,t.return,s)}}else ta(e,t,a,n);break;case 31:ta(e,t,a,n);break;case 13:ta(e,t,a,n);break;case 23:break;case 22:u=t.stateNode,c=t.alternate,t.memoizedState!==null?(l&&c!==null&&c.memoizedState===null&&ic(c),u._visibility&2?ta(e,t,a,n):Xi(e,t)):(l&&c!==null&&c.memoizedState!==null&&ic(t),u._visibility&2?ta(e,t,a,n):(u._visibility|=2,El(e,t,a,n,(t.subtreeFlags&10256)!==0||!1))),i&2048&&id(c,t);break;case 24:ta(e,t,a,n),i&2048&&ud(t.alternate,t);break;case 30:l&&(i=t.alternate,i!==null&&(Ga(i.child,!0),Ga(t.child,!0))),ta(e,t,a,n);break;default:ta(e,t,a,n)}}function El(e,t,a,n,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,c=a,o=n,s=u.flags;switch(u.tag){case 0:case 11:case 15:El(i,u,c,o,l),hu(8,u);break;case 23:break;case 22:var g=u.stateNode;u.memoizedState!==null?g._visibility&2?El(i,u,c,o,l):Xi(i,u):(g._visibility|=2,El(i,u,c,o,l)),l&&s&2048&&id(u.alternate,u);break;case 24:El(i,u,c,o,l),l&&s&2048&&ud(u.alternate,u);break;default:El(i,u,c,o,l)}t=t.sibling}}function Xi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,l=n.flags;switch(n.tag){case 22:Xi(a,n),l&2048&&id(n.alternate,n);break;case 24:Xi(a,n),l&2048&&ud(n.alternate,n);break;default:Xi(a,n)}t=t.sibling}}var In=8192;function Zn(e,t,a){if(e.subtreeFlags&In)for(e=e.child;e!==null;)am(e,t,a),e=e.sibling}function am(e,t,a){switch(e.tag){case 26:Zn(e,t,a),e.flags&In&&(e.memoizedState!==null?Zy(a,_a,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&j0(a,e)));break;case 5:Zn(e,t,a),e.flags&In&&(e=e.stateNode,(t&335544128)===t&&j0(a,e));break;case 3:case 4:var n=_a;_a=lu(e.stateNode.containerInfo),Zn(e,t,a),_a=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=In,In=16777216,Zn(e,t,a),In=n):Zn(e,t,a));break;case 30:if((e.flags&In)!==0&&(n=e.memoizedProps.name,n!=null&&n!=="auto")){var l=e.stateNode;l.paired=null,Qt===null&&(Qt=new Map),Qt.set(n,l)}Zn(e,t,a);break;default:Zn(e,t,a)}}function nm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ci(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];nt=n,im(n,e)}nm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)lm(e),e=e.sibling}function lm(e){switch(e.tag){case 0:case 11:case 15:Ci(e),e.flags&2048&&Ln(9,e,e.return);break;case 3:Ci(e);break;case 12:Ci(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,uc(e)):Ci(e);break;default:Ci(e)}}function uc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];nt=n,im(n,e)}nm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ln(8,t,t.return),uc(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,uc(t));break;default:uc(t)}e=e.sibling}}function im(e,t){for(;nt!==null;){var a=nt;switch(a.tag){case 0:case 11:case 15:Ln(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:pu(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,nt=n;else e:for(a=e;nt!==null;){n=nt;var l=n.sibling,i=n.return;if(Jp(n),n===a){nt=null;break e}if(l!==null){l.return=i,nt=l;break e}nt=i}}}var Xb={getCacheForType:function(e){var t=ft(Je),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return ft(Je).controller.signal}},Vb=typeof WeakMap=="function"?WeakMap:Map,se=0,xe=null,ae=null,le=0,he=0,Yt=null,_n=!1,gi=!1,cd=!1,an=0,Ge=0,Un=0,al=0,Mc=0,Zt=0,ei=0,Vi=null,Rt=null,ts=!1,ao=0,um=0,Bc=1/0,Lc=null,An=null,Ue=0,Sa=null,sl=null,qa=0,as=0,ns=null,cm=null,Kl=null,Jl=null,Il=null,Qi=0,cc=null;function Wt(){return(se&2)!==0&&le!==0?le&-le:G.T!==null?rd():dg()}function om(){if(Zt===0)if((le&536870912)===0||$){var e=Au;Au<<=1,(Au&3932160)===0&&(Au=262144),Zt=e}else Zt=536870912;return e=ht.current,e!==null&&(e.flags|=32),Zt}function ti(e,t){if(t!=null){var a=e.stateNode,n=a.ref;n===null&&(n=a.ref=Am($a(e.memoizedProps,a))),Jl===null&&(Jl=[]),Jl.push(t.bind(null,n))}}function Lt(e,t,a){(e===xe&&(he===2||he===9)||e.cancelPendingCommit!==null)&&(ai(e,0),xn(e,le,Zt,!1)),du(e,a),((se&2)===0||e!==xe)&&(e===xe&&((se&2)===0&&(al|=a),Ge===4&&xn(e,le,Zt,!1)),Ya(e))}function rm(e,t,a){if((se&6)!==0)throw Error(y(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||su(e,t),l=n?Kb(e,t):tr(e,t,!0),i=n;do{if(l===0){gi&&!n&&xn(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!Qb(a)){l=tr(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;l=Vi;var o=c.current.memoizedState.isDehydrated;if(o&&(ai(c,u).flags|=256),u=tr(c,u,!1),u!==2&&u!==6){if(cd&&!o){c.errorRecoveryDisabledLanes|=i,al|=i,l=4;break e}i=Rt,Rt=l,i!==null&&(Rt===null?Rt=i:Rt.push.apply(Rt,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){ai(e,0),xn(e,t,0,!0);break}e:{switch(n=e,i=l,i){case 0:case 1:throw Error(y(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:xn(n,t,Zt,!_n);break e;case 2:Rt=null;break;case 3:case 5:break;default:throw Error(y(329))}if((t&62914560)===t&&(l=ao+300-Kt(),10<l)){if(xn(n,t,Zt,!_n),Yc(n,0,!0)!==0)break e;qa=t,n.timeoutHandle=dd(h0.bind(null,n,a,Rt,Lc,ts,t,Zt,al,ei,_n,i,"Throttled",-0,0),l);break e}h0(n,a,Rt,Lc,ts,t,Zt,al,ei,_n,i,null,-0,0)}}break}while(!0);Ya(e)}function h0(e,t,a,n,l,i,u,c,o,s,g,b,d,m){e.timeoutHandle=-1;var v=t.subtreeFlags,x=(i&335544064)===i;if(b=null,(x||v&8192||(v&16785408)===16785408)&&(b={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ba},Qt=null,am(t,i,b),x&&(v=b,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(v.count++,v.waitingForViewTransition=!0,v=iu.bind(v),x.finished.then(v,v))),v=(i&62914560)===i?ao-Kt():(i&4194048)===i?um-Kt():0,v=Ky(b,v),v!==null)){qa=i,e.cancelPendingCommit=v(b0.bind(null,e,t,i,a,n,l,u,c,o,s,g,b,null,d,m)),xn(e,i,u,!s);return}b0(e,t,i,a,n,l,u,c,o,s,g,b)}function Qb(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],i=l.getSnapshot;l=l.value;try{if(!Ft(i(),l))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function xn(e,t,a,n){t=ug(e,t),t&=~Mc,t&=~al,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var l=t;0<l;){var i=31-It(l),u=1<<i;n[i]=-1,l&=~u}a!==0&&og(e,a,t)}function no(){return(se&6)===0?(vu(0,!1),!1):!0}function od(){if(ae!==null){if(he===0)var e=ae.return;else e=ae,Ja=ml=null,Qs(e),Vl=null,$i=0,e=ae;for(;e!==null;)Up(e.alternate,e),e=e.return;ae=null}}function ai(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,gy(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),qa=0,od(),xe=e,ae=a=Ia(e.current,null),le=t,he=0,Yt=null,_n=!1,gi=su(e,t),cd=!1,ei=Zt=Mc=al=Un=Ge=0,Rt=Vi=null,ts=!1,an=ug(e,t),Kc(),a}function sm(e,t){J=null,G.H=zc,t===di||t===Wc?(t=Xf(),he=3):t===Us?(t=Xf(),he=4):he=t===Ps?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Yt=t,ae===null&&(Ge=1,Ac(e,ua(t,e.current)))}function dm(){var e=ht.current;return e===null?!0:(le&4194048)===le?St===null:(le&62914560)===le||(le&536870912)!==0?e===St:!1}function fm(){var e=G.H;return G.H=zc,e===null?zc:e}function gm(){var e=G.A;return G.A=Xb,e}function Uc(){Ge=4,_n||(le&4194048)!==le&&ht.current!==null||(gi=!0),(Un&134217727)===0&&(al&134217727)===0||xe===null||xn(xe,le,Zt,!1)}function tr(e,t,a){var n=se;se|=2;var l=fm(),i=gm();(xe!==e||le!==t)&&(Lc=null,ai(e,t)),t=!1;var u=Ge;e:do try{if(he!==0&&ae!==null){var c=ae,o=Yt;switch(he){case 8:od(),u=6;break e;case 3:case 2:case 9:case 6:ht.current===null&&(t=!0);var s=he;if(he=0,Yt=null,ql(e,c,o,s),a&&gi){u=0;break e}break;default:s=he,he=0,Yt=null,ql(e,c,o,s)}}Zb(),u=Ge;break}catch(g){sm(e,g)}while(!0);return t&&e.shellSuspendCounter++,Ja=ml=null,se=n,G.H=l,G.A=i,ae===null&&(xe=null,le=0,Kc()),u}function Zb(){for(;ae!==null;)pm(ae)}function Kb(e,t){var a=se;se|=2;var n=fm(),l=gm();xe!==e||le!==t?(Lc=null,Bc=Kt()+500,ai(e,t)):gi=su(e,t);e:do try{if(he!==0&&ae!==null){t=ae;var i=Yt;t:switch(he){case 1:he=0,Yt=null,ql(e,t,i,1);break;case 2:case 9:if(Yf(i)){he=0,Yt=null,v0(t);break}t=function(){he!==2&&he!==9||xe!==e||(he=7),Ya(e)},i.then(t,t);break e;case 3:he=7;break e;case 4:he=5;break e;case 7:Yf(i)?(he=0,Yt=null,v0(t)):(he=0,Yt=null,ql(e,t,i,7));break;case 5:var u=null;switch(ae.tag){case 26:u=ae.memoizedState;case 5:case 27:var c=ae;if(u?qm(u):c.stateNode.complete){he=0,Yt=null;var o=c.sibling;if(o!==null)ae=o;else{var s=c.return;s!==null?(ae=s,lo(s)):ae=null}break t}}he=0,Yt=null,ql(e,t,i,5);break;case 6:he=0,Yt=null,ql(e,t,i,6);break;case 8:od(),Ge=6;break e;default:throw Error(y(462))}}Jb();break}catch(g){sm(e,g)}while(!0);return Ja=ml=null,G.H=n,G.A=l,se=a,ae!==null?0:(xe=null,le=0,Kc(),Ge)}function Jb(){for(;ae!==null&&!dv();)pm(ae)}function pm(e){var t=Lp(e.alternate,e,an);e.memoizedProps=e.pendingProps,t===null?lo(e):ae=t}function v0(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=i0(a,t,t.pendingProps,t.type,void 0,le);break;case 11:t=i0(a,t,t.pendingProps,t.type.render,t.ref,le);break;case 5:Qs(t);var n=t;n===it&&($?(xc(n),n.tag===5&&n.stateNode!=null&&(ze=n.stateNode)):(xc(n),$=!0));default:Up(a,t),t=ae=Hg(t,an),t=Lp(a,t,an)}e.memoizedProps=e.pendingProps,t===null?lo(e):ae=t}function ql(e,t,a,n){Ja=ml=null,Qs(t),Vl=null,$i=0;var l=t.return;try{if(Bb(e,l,t,a,le)){Ge=1,Ac(e,ua(a,e.current)),ae=null;return}}catch(i){if(l!==null)throw ae=l,i;Ge=1,Ac(e,ua(a,e.current)),ae=null;return}t.flags&32768?($||n===1?e=!0:gi||(le&536870912)!==0?e=!1:(_n=e=!0,(n===2||n===9||n===3||n===6)&&(n=ht.current,n!==null&&n.tag===13&&(n.flags|=16384))),mm(t,e)):lo(t)}function lo(e){var t=e;do{if((t.flags&32768)!==0){mm(t,_n);return}e=t.return;var a=qb(t.alternate,t,an);if(a!==null){ae=a;return}if(t=t.sibling,t!==null){ae=t;return}ae=t=e}while(t!==null);Ge===0&&(Ge=5)}function mm(e,t){do{var a=Gb(e.alternate,e);if(a!==null){a.flags&=32767,ae=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){ae=e;return}ae=e=a}while(e!==null);Ge=6,ae=null}function b0(e,t,a,n,l,i,u,c,o,s,g,b){e.cancelPendingCommit=null;do io();while(Ue!==0);if((se&6)!==0)throw Error(y(327));if(t!==null){if(t===e.current)throw Error(y(177));e===xe&&(ae=xe=null,le=0),sl=t,Sa=e,qa=a,ns=l,cm=n,Ib(e,t,a,u,c,o,b)}}function Ib(e,t,a,n,l,i,u){var c=t.lanes|t.childLanes;if(as=c,c|=ks,xv(e,a,c,n,l,i),Jl=null,(a&335544064)===a?(Il=Tb(e),n=10262):(Il=null,n=10256),(t.subtreeFlags&n)!==0||(t.flags&n)!==0?(e.callbackNode=null,e.callbackPriority=0,ty(hc,function(){return cs(),null})):(e.callbackNode=null,e.callbackPriority=0),Dc=!1,n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=G.T,G.T=null,l=de.p,de.p=2,i=se,se|=4;try{jb(e,t,a)}finally{se=i,de.p=l,G.T=n}}Ue=1,Dc?Kl=yy(u,e.containerInfo,Il,ls,is,Fb,us,cs,Wb,null,null):(ls(),is(),us())}function Wb(e){if(Ue!==0){var t=Sa.onRecoverableError;t(e,{componentStack:null})}}function Fb(){Ue===3&&(Ue=0,em(sl,Sa),Ue=4)}function ls(){if(Ue===1){Ue=0;var e=Sa,t=sl,a=qa,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=G.T,G.T=null;var l=de.p;de.p=2;var i=se;se|=4;try{Di=Rc=!1,$p(t,e,a),a=ds;var u=Og(e.containerInfo),c=a.focusedElem,o=a.selectionRange;if(u!==c&&c&&c.ownerDocument&&Ag(c.ownerDocument.documentElement,c)){if(o!==null&&Os(c)){var s=o.start,g=o.end;if(g===void 0&&(g=s),"selectionStart"in c)c.selectionStart=s,c.selectionEnd=Math.min(g,c.value.length);else{var b=c.ownerDocument||document,d=b&&b.defaultView||window;if(d.getSelection){var m=d.getSelection(),v=c.textContent.length,x=Math.min(o.start,v),T=o.end===void 0?x:Math.min(o.end,v);!m.extend&&x>T&&(u=T,T=x,x=u);var f=Mf(c,x),r=Mf(c,T);if(f&&r&&(m.rangeCount!==1||m.anchorNode!==f.node||m.anchorOffset!==f.offset||m.focusNode!==r.node||m.focusOffset!==r.offset)){var p=b.createRange();p.setStart(f.node,f.offset),m.removeAllRanges(),x>T?(m.addRange(p),m.extend(r.node,r.offset)):(p.setEnd(r.node,r.offset),m.addRange(p))}}}}for(b=[],m=c;m=m.parentNode;)m.nodeType===1&&b.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<b.length;c++){var h=b[c];h.element.scrollLeft=h.left,h.element.scrollTop=h.top}}ci=!!ss,ds=ss=null}finally{se=i,de.p=l,G.T=n}}e.current=t,Ue=2}}function is(){if(Ue===2){Ue=0;var e=Sa,t=sl,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=G.T,G.T=null;var n=de.p;de.p=2;var l=se;se|=4;try{Zp(e,t.alternate,t)}finally{se=l,de.p=n,G.T=a}}Ue=3}}function us(){if(Ue===4||Ue===3){Ue=0;var e=Kl;Kl=null,fv();var t=Sa,a=sl,n=qa,l=cm,i=(n&335544064)===n?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?Ue=5:(Ue=0,sl=Sa=null,hm(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(An=null),ws(n),a=a.stateNode,Jt&&typeof Jt.onCommitFiberRoot=="function")try{Jt.onCommitFiberRoot(ru,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=G.T,i=de.p,de.p=2,G.T=null;try{for(var u=t.onRecoverableError,c=0;c<l.length;c++){var o=l[c];u(o.value,{componentStack:o.stack})}}finally{G.T=a,de.p=i}}if(l=Jl,u=Il,Il=null,l!==null&&(Jl=null,u===null&&(u=[]),e!==null))for(o=0;o<l.length;o++)a=(0,l[o])(u),a!==void 0&&e.finished.finally(a);(qa&3)!==0&&io(),Ya(t),i=t.pendingLanes,(n&261930)!==0&&(i&42)!==0?t===cc?Qi++:(Qi=0,cc=t):(Qi=0,cc=null),vu(0,!1)}}function hm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,pu(t)))}function io(){return Kl!==null&&(Kl.skipTransition(),Kl=null),ls(),is(),us(),cs()}function cs(){if(Ue!==5)return!1;var e=Sa,t=as;as=0;var a=ws(qa),n=G.T,l=de.p;try{de.p=32>a?32:a,G.T=null,a=ns,ns=null;var i=Sa,u=qa;if(Ue=0,sl=Sa=null,qa=0,(se&6)!==0)throw Error(y(331));var c=se;if(se|=4,lm(i.current),tm(i,i.current,u,a),se=c,vu(0,!1),Jt&&typeof Jt.onPostCommitFiberRoot=="function")try{Jt.onPostCommitFiberRoot(ru,i)}catch{}return!0}finally{de.p=l,G.T=n,hm(e,t)}}function y0(e,t,a){t=ua(a,t),t=Gr(e.stateNode,t,2),e=En(e,t,2),e!==null&&(du(e,2),Ya(e))}function be(e,t,a){if(e.tag===3)y0(e,e,a);else for(;t!==null;){if(t.tag===3){y0(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(An===null||!An.has(n))){e=ua(a,e),a=kp(2),n=En(t,a,2),n!==null&&(Dp(a,n,t,e),du(n,2),Ya(n));break}}t=t.return}}function ar(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Vb;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(a)||(cd=!0,l.add(a),e=$b.bind(null,e,t,a),t.then(e,e))}function $b(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,xe===e&&(le&a)===a&&((Ge===4||Ge===3&&(le&62914560)===le&&300>Kt()-ao)&&(se&2)===0?ai(e,0):Mc|=a,ei===le&&(ei=0)),Ya(e)}function vm(e,t){t===0&&(t=cg()),e=pl(e,t),e!==null&&(du(e,t),Ya(e))}function Pb(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),vm(e,a)}function ey(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(y(314))}n!==null&&n.delete(t),vm(e,a)}function ty(e,t){return Ss(e,t)}var ni=null,Nl=null,os=!1,Hc=!1,nr=!1,Sn=0;function Ya(e){e!==Nl&&e.next===null&&(Nl===null?ni=Nl=e:Nl=Nl.next=e),Hc=!0,os||(os=!0,ny())}function vu(e,t){if(!nr&&Hc){nr=!0;do for(var a=!1,n=ni;n!==null;){if(!t)if(e!==0){var l=n.pendingLanes;if(l===0)var i=0;else{var u=n.suspendedLanes,c=n.pingedLanes;i=(1<<31-It(42|e)+1)-1,i&=l&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,_0(n,i))}else i=le,i=Yc(n,n===xe?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||su(n,i)||(a=!0,_0(n,i));n=n.next}while(a);nr=!1}}function ay(){bm()}function bm(){Hc=os=!1;var e=0;Sn!==0&&fy()&&(e=Sn);for(var t=Kt(),a=null,n=ni;n!==null;){var l=n.next,i=ym(n,t);i===0?(n.next=null,a===null?ni=l:a.next=l,l===null&&(Nl=a)):(a=n,(e!==0||(i&3)!==0)&&(Hc=!0)),n=l}Ue!==0&&Ue!==5||vu(e,!1),Sn!==0&&(Sn=0)}function ym(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-It(i),c=1<<u,o=l[u];o===-1?((c&a)===0||(c&n)!==0)&&(l[u]=_v(c,t)):o<=t&&(e.expiredLanes|=c),i&=~c}if(t=xe,a=le,a=Yc(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(he===2||he===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Bo(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||su(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Bo(n),ws(a)){case 2:case 8:a=lg;break;case 32:a=hc;break;case 268435456:a=ig;break;default:a=hc}return n=_m.bind(null,e),a=Ss(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Bo(n),e.callbackPriority=2,e.callbackNode=null,2}function _m(e,t){if(Ue!==0&&Ue!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(io()&&e.callbackNode!==a)return null;var n=le;return n=Yc(e,e===xe?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(rm(e,n,t),ym(e,Kt()),e.callbackNode!=null&&e.callbackNode===a?_m.bind(null,e):null)}function _0(e,t){if(io())return null;rm(e,t,!0)}function ny(){py(function(){(se&6)!==0?Ss(ng,ay):bm()})}function rd(){if(Sn===0){var e=ul;e===0&&(e=zu,zu<<=1,(zu&261888)===0&&(zu=256)),Sn=e}return Sn}function x0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Iu(e)}function ly(e,t,a,n,l){if(t==="submit"&&a&&a.stateNode===l){var i=x0((l[Ht]||null).action),u=n.submitter;u&&(t=(t=u[Ht]||null)?x0(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var c=new Vc("action","action",null,n,l);e.push({event:c,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Sn!==0){var o=new FormData(l,u);Hr(a,{pending:!0,data:o,method:l.method,action:i},null,o)}}else typeof i=="function"&&(c.preventDefault(),o=new FormData(l,u),Hr(a,{pending:!0,data:o,method:l.method,action:i},i,o))},currentTarget:l}]})}}for(Xu=0;Xu<Nr.length;Xu++)Vu=Nr[Xu],S0=Vu.toLowerCase(),T0=Vu[0].toUpperCase()+Vu.slice(1),Ta(S0,"on"+T0);var Vu,S0,T0,Xu;Ta(Dg,"onAnimationEnd");Ta(Rg,"onAnimationIteration");Ta(Mg,"onAnimationStart");Ta("dblclick","onDoubleClick");Ta("focusin","onFocus");Ta("focusout","onBlur");Ta(mb,"onTransitionRun");Ta(hb,"onTransitionStart");Ta(vb,"onTransitionCancel");Ta(Bg,"onTransitionEnd");Fl("onMouseEnter",["mouseout","mouseover"]);Fl("onMouseLeave",["mouseout","mouseover"]);Fl("onPointerEnter",["pointerout","pointerover"]);Fl("onPointerLeave",["pointerout","pointerover"]);fl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fl("onBeforeInput",["compositionend","keypress","textInput","paste"]);fl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));fl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tu));function xm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],l=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var u=n.length-1;0<=u;u--){var c=n[u],o=c.instance,s=c.currentTarget;if(c=c.listener,o!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=s;try{i(l)}catch(g){bc(g)}l.currentTarget=null,i=o}else for(u=0;u<n.length;u++){if(c=n[u],o=c.instance,s=c.currentTarget,c=c.listener,o!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=s;try{i(l)}catch(g){bc(g)}l.currentTarget=null,i=o}}}}function te(e,t){var a=t[vf];a===void 0&&(a=t[vf]=new Set);var n=e+"__bubble";a.has(n)||(Sm(t,e,2,!1),a.add(n))}function lr(e,t,a){var n=0;t&&(n|=4),Sm(a,e,n,t)}var Qu="_reactListening"+Math.random().toString(36).slice(2);function sd(e){if(!e[Qu]){e[Qu]=!0,gg.forEach(function(a){a!=="selectionchange"&&(iy.has(a)||lr(a,!1,e),lr(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Qu]||(t[Qu]=!0,lr("selectionchange",!1,t))}}function Sm(e,t,a,n){switch(Zm(t)){case 2:var l=Fy;break;case 8:l=$y;break;default:l=vd}a=l.bind(null,t,a,e),l=void 0,!Tr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,a,{capture:!0,passive:l}):e.addEventListener(t,a,!0):l!==void 0?e.addEventListener(t,a,{passive:l}):e.addEventListener(t,a,!1)}function ir(e,t,a,n,l){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var c=n.stateNode.containerInfo;if(c===l)break;if(u===4)for(u=n.return;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;c!==null;){if(u=Wn(c),u===null)return;if(o=u.tag,o===5||o===6||o===26||o===27){n=i=u;continue e}c=c.parentNode}}n=n.return}xg(function(){var s=i,g=Es(a),b=[];e:{var d=Lg.get(e);if(d!==void 0){var m=Vc,v=e;switch(e){case"keypress":if(Fu(a)===0)break e;case"keydown":case"keyup":m=Qv;break;case"focusin":v="focus",m=jo;break;case"focusout":v="blur",m=jo;break;case"beforeblur":case"afterblur":m=jo;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Cf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Rv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Wv;break;case Dg:case Rg:case Mg:m=Lv;break;case Bg:m=$v;break;case"scroll":case"scrollend":m=kv;break;case"wheel":m=eb;break;case"copy":case"cut":case"paste":m=Hv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Nf;break;case"submit":m=Jv;break;case"toggle":case"beforetoggle":m=ab}var x=(t&4)!==0,T=!x&&(e==="scroll"||e==="scrollend"),f=x?d!==null?d+"Capture":null:d;x=[];for(var r=s,p;r!==null;){var h=r;if(p=h.stateNode,h=h.tag,h!==5&&h!==26&&h!==27||p===null||f===null||(h=Ki(r,f),h!=null&&x.push(au(r,h,p))),T)break;r=r.return}0<x.length&&(d=new m(d,v,null,a,g),b.push({event:d,listeners:x}))}}if((t&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",m&&a!==Sr&&(v=a.relatedTarget||a.fromElement)&&(Wn(v)||v[ri]))break e;(d||m)&&(v=g.window===g?g:(m=g.ownerDocument)?m.defaultView||m.parentWindow:window,d?(m=a.relatedTarget||a.toElement,d=s,m=m?Wn(m):null,m!==null&&(T=ou(m),x=m.tag,m!==T||x!==5&&x!==27&&x!==6)&&(m=null)):(d=null,m=s),d!==m&&(x=Cf,h="onMouseLeave",f="onMouseEnter",r="mouse",(e==="pointerout"||e==="pointerover")&&(x=Nf,h="onPointerLeave",f="onPointerEnter",r="pointer"),T=d==null?v:Oi(d),p=m==null?v:Oi(m),v=new x(h,r+"leave",d,a,g),v.target=T,v.relatedTarget=p,h=null,Wn(g)===s&&(x=new x(f,r+"enter",m,a,g),x.target=p,x.relatedTarget=T,h=x),T=h,x=d&&m?sr(d,m,uy):null,d!==null&&w0(b,v,d,x,!1),m!==null&&T!==null&&w0(b,T,m,x,!0)))}e:{if(d=s?Oi(s):window,m=d.nodeName&&d.nodeName.toLowerCase(),m==="select"||m==="input"&&d.type==="file")var _=kf;else if(Of(d))if(Ng)_=fb;else{_=sb;var z=rb}else m=d.nodeName,!m||m.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?s&&Cs(s.elementType)&&(_=kf):_=db;if(_&&(_=_(e,s))){Eg(b,_,a,g);break e}z&&z(e,d,s)}switch(z=s?Oi(s):window,e){case"focusin":(Of(z)||z.contentEditable==="true")&&(Rl=z,Cr=s,Bi=null);break;case"focusout":Bi=Cr=Rl=null;break;case"mousedown":Er=!0;break;case"contextmenu":case"mouseup":case"dragend":Er=!1,Bf(b,a,g);break;case"selectionchange":if(pb)break;case"keydown":case"keyup":Bf(b,a,g)}var N;if(As)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Dl?wg(e,a)&&(S="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(S="onCompositionStart");S&&(Tg&&a.locale!=="ko"&&(Dl||S!=="onCompositionStart"?S==="onCompositionEnd"&&Dl&&(N=Sg()):(bn=g,Ns="value"in bn?bn.value:bn.textContent,Dl=!0)),z=qc(s,S),0<z.length&&(S=new Ef(S,e,null,a,g),b.push({event:S,listeners:z}),N?S.data=N:(N=Cg(a),N!==null&&(S.data=N)))),(N=lb?ib(e,a):ub(e,a))&&(S=qc(s,"onBeforeInput"),0<S.length&&(z=new Ef("onBeforeInput","beforeinput",null,a,g),b.push({event:z,listeners:S}),z.data=N)),ly(b,e,s,a,g)}xm(b,t)})}function au(e,t,a){return{instance:e,listener:t,currentTarget:a}}function qc(e,t){for(var a=t+"Capture",n=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Ki(e,a),l!=null&&n.unshift(au(e,l,i)),l=Ki(e,t),l!=null&&n.push(au(e,l,i))),e.tag===3)return n;e=e.return}return[]}function uy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function w0(e,t,a,n,l){for(var i=t._reactName,u=[];a!==null&&a!==n;){var c=a,o=c.alternate,s=c.stateNode;if(c=c.tag,o!==null&&o===n)break;c!==5&&c!==26&&c!==27||s===null||(o=s,l?(s=Ki(a,i),s!=null&&u.unshift(au(a,s,o))):l||(s=Ki(a,i),s!=null&&u.push(au(a,s,o)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var cy=/\r\n?/g,oy=/\u0000|\uFFFD/g;function C0(e){return(typeof e=="string"?e:""+e).replace(cy,`
`).replace(oy,"")}function Tm(e,t){return t=C0(t),C0(e)===t}function ve(e,t,a,n,l,i){switch(a){case"children":if(typeof n=="string")t==="body"||t==="textarea"&&n===""||$l(e,n);else if(typeof n=="number"||typeof n=="bigint")t!=="body"&&$l(e,""+n);else return;break;case"className":ku(e,"class",n);break;case"tabIndex":ku(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":ku(e,a,n);break;case"style":_g(e,n,i);return;case"data":if(t!=="object"){ku(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Iu(n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&ve(e,t,"name",l.name,l,null),ve(e,t,"formEncType",l.formEncType,l,null),ve(e,t,"formMethod",l.formMethod,l,null),ve(e,t,"formTarget",l.formTarget,l,null)):(ve(e,t,"encType",l.encType,l,null),ve(e,t,"method",l.method,l,null),ve(e,t,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Iu(n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Ba);return;case"onScroll":n!=null&&te("scroll",e);return;case"onScrollEnd":n!=null&&te("scrollend",e);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(y(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(y(60));i?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Iu(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":te("beforetoggle",e),te("toggle",e),Ju(e,"popover",n);break;case"xlinkActuate":Qa(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Qa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Qa(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Qa(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Qa(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Qa(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Qa(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Qa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Qa(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Ju(e,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Av.get(a)||a,Ju(e,a,n);else return}oe=!0}function rs(e,t,a,n,l,i){switch(a){case"style":_g(e,n,i);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(y(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(y(60));i?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof n=="string")$l(e,n);else if(typeof n=="number"||typeof n=="bigint")$l(e,""+n);else return;break;case"onScroll":n!=null&&te("scroll",e);return;case"onScrollEnd":n!=null&&te("scrollend",e);return;case"onClick":n!=null&&(e.onclick=Ba);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!pg.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),i=a.slice(2,l?a.length-7:void 0),t=e[Ht]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(i,t,l),typeof n=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(i,n,l);break e}oe=!0,a in e?e[a]=n:n===!0?e.setAttribute(a,""):Ju(e,a,n)}return}oe=!0}function mt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":te("error",e),te("load",e);var n=!1,l=!1,i;for(i in a)if(a.hasOwnProperty(i)){var u=a[i];if(u!=null)switch(i){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(y(137,t));default:ve(e,t,i,u,a,null)}}l&&ve(e,t,"srcSet",a.srcSet,a,null),n&&ve(e,t,"src",a.src,a,null);return;case"input":te("invalid",e);var c=i=u=l=null,o=null,s=null;for(n in a)if(a.hasOwnProperty(n)){var g=a[n];if(g!=null)switch(n){case"name":l=g;break;case"type":u=g;break;case"checked":o=g;break;case"defaultChecked":s=g;break;case"value":i=g;break;case"defaultValue":c=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(y(137,t));break;default:ve(e,t,n,g,a,null)}}vg(e,i,c,o,s,u,l,!1);return;case"select":te("invalid",e),n=u=i=null;for(l in a)if(a.hasOwnProperty(l)&&(c=a[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":n=c;default:ve(e,t,l,c,a,null)}t=i,a=u,e.multiple=!!n,t!=null?jl(e,!!n,t,!1):a!=null&&jl(e,!!n,a,!0);return;case"textarea":te("invalid",e),i=l=n=null;for(u in a)if(a.hasOwnProperty(u)&&(c=a[u],c!=null))switch(u){case"value":n=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(y(91));break;default:ve(e,t,u,c,a,null)}yg(e,n,l,i);return;case"option":for(o in a)if(a.hasOwnProperty(o)&&(n=a[o],n!=null))switch(o){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:ve(e,t,o,n,a,null)}return;case"dialog":te("beforetoggle",e),te("toggle",e),te("cancel",e),te("close",e);break;case"iframe":case"object":te("load",e);break;case"video":case"audio":for(n=0;n<tu.length;n++)te(tu[n],e);break;case"image":te("error",e),te("load",e);break;case"details":te("toggle",e);break;case"embed":case"source":case"link":te("error",e),te("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(s in a)if(a.hasOwnProperty(s)&&(n=a[s],n!=null))switch(s){case"children":case"dangerouslySetInnerHTML":throw Error(y(137,t));default:ve(e,t,s,n,a,null)}return;default:if(Cs(t)){for(g in a)a.hasOwnProperty(g)&&(n=a[g],n!==void 0&&rs(e,t,g,n,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(n=a[c],n!=null&&ve(e,t,c,n,a,null))}var ry={};function sy(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,c=null,o=null,s=null,g=null;for(m in a){var b=a[m];if(a.hasOwnProperty(m)&&b!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":o=b;default:n.hasOwnProperty(m)||ve(e,t,m,null,n,b)}}for(var d in n){var m=n[d];if(b=a[d],n.hasOwnProperty(d)&&(m!=null||b!=null))switch(d){case"type":m!==b&&(oe=!0),i=m;break;case"name":m!==b&&(oe=!0),l=m;break;case"checked":m!==b&&(oe=!0),s=m;break;case"defaultChecked":m!==b&&(oe=!0),g=m;break;case"value":m!==b&&(oe=!0),u=m;break;case"defaultValue":m!==b&&(oe=!0),c=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(y(137,t));break;default:m!==b&&ve(e,t,d,m,n,b)}}xr(e,u,c,o,s,g,i,l);return;case"select":m=u=c=d=null;for(i in a)if(o=a[i],a.hasOwnProperty(i)&&o!=null)switch(i){case"value":break;case"multiple":m=o;default:n.hasOwnProperty(i)||ve(e,t,i,null,n,o)}for(l in n)if(i=n[l],o=a[l],n.hasOwnProperty(l)&&(i!=null||o!=null))switch(l){case"value":i!==o&&(oe=!0),d=i;break;case"defaultValue":i!==o&&(oe=!0),c=i;break;case"multiple":i!==o&&(oe=!0),u=i;default:i!==o&&ve(e,t,l,i,n,o)}t=c,a=u,n=m,d!=null?jl(e,!!a,d,!1):!!n!=!!a&&(t!=null?jl(e,!!a,t,!0):jl(e,!!a,a?[]:"",!1));return;case"textarea":m=d=null;for(c in a)if(l=a[c],a.hasOwnProperty(c)&&l!=null&&!n.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:ve(e,t,c,null,n,l)}for(u in n)if(l=n[u],i=a[u],n.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":l!==i&&(oe=!0),d=l;break;case"defaultValue":l!==i&&(oe=!0),m=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(y(91));break;default:l!==i&&ve(e,t,u,l,n,i)}bg(e,d,m);return;case"option":for(var v in a)if(d=a[v],a.hasOwnProperty(v)&&d!=null&&!n.hasOwnProperty(v))switch(v){case"selected":e.selected=!1;break;default:ve(e,t,v,null,n,d)}for(o in n)if(d=n[o],m=a[o],n.hasOwnProperty(o)&&d!==m&&(d!=null||m!=null))switch(o){case"selected":d!==m&&(oe=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:ve(e,t,o,d,n,m)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in a)d=a[x],a.hasOwnProperty(x)&&d!=null&&!n.hasOwnProperty(x)&&ve(e,t,x,null,n,d);for(s in n)if(d=n[s],m=a[s],n.hasOwnProperty(s)&&d!==m&&(d!=null||m!=null))switch(s){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(y(137,t));break;default:ve(e,t,s,d,n,m)}return;default:if(Cs(t)){for(var T in a)d=a[T],a.hasOwnProperty(T)&&d!==void 0&&!n.hasOwnProperty(T)&&rs(e,t,T,void 0,n,d);for(g in n)d=n[g],m=a[g],!n.hasOwnProperty(g)||d===m||d===void 0&&m===void 0||rs(e,t,g,d,n,m);return}}for(var f in a)d=a[f],a.hasOwnProperty(f)&&d!=null&&!n.hasOwnProperty(f)&&ve(e,t,f,null,n,d);for(b in n)d=n[b],m=a[b],!n.hasOwnProperty(b)||d===m||d==null&&m==null||ve(e,t,b,d,n,m)}function E0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function dy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var l=a[n],i=l.transferSize,u=l.initiatorType,c=l.duration;if(i&&c&&E0(u)){for(u=0,c=l.responseEnd,n+=1;n<a.length;n++){var o=a[n],s=o.startTime;if(s>c)break;var g=o.transferSize,b=o.initiatorType;g&&E0(b)&&(o=o.responseEnd,u+=g*(o<c?1:(c-s)/(o-s)))}if(--n,t+=8*(i+u)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ss=null,ds=null;function nu(e){return e.nodeType===9?e:e.ownerDocument}function N0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function wm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Cm(e,t,a,n){return a=nu(a).createElement(e),a[dt]=n,a[Ht]=t,mt(a,e,t),lt(a),a}function fs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ur=null;function fy(){var e=window.event;return e&&e.type==="popstate"?e===ur?!1:(ur=e,!0):(ur=null,!1)}var dd=typeof setTimeout=="function"?setTimeout:void 0,gy=typeof clearTimeout=="function"?clearTimeout:void 0,z0=typeof Promise=="function"?Promise:void 0,A0=typeof requestAnimationFrame=="function"?requestAnimationFrame:dd,py=typeof queueMicrotask=="function"?queueMicrotask:typeof z0<"u"?function(e){return z0.resolve(null).then(e).catch(my)}:dd;function my(e){setTimeout(function(){throw e})}function qn(e){return e==="head"}function O0(e,t){var a=t,n=0;do{var l=a.nextSibling;if(e.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(l),oi(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")or(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,or(a);for(var i=a.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[fu]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=u}}else a==="body"&&or(e.ownerDocument.body);a=l}while(a);oi(t)}function k0(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function Em(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var n=1;else for(var l=n=0;l<t.length;l++){var i=t[l];0<i.width&&0<i.height&&n++}n===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Nm(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function zm(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function gs(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return zm(t,a,e)}function hy(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var a=getComputedStyle(e);return zm(t,a,e)}function vy(e){return e.documentElement.clientHeight}function by(e){this.addEventListener("load",e),this.addEventListener("error",e)}function yy(e,t,a,n,l,i,u,c,o){var s=t.nodeType===9?t:t.ownerDocument;try{var g=s.startViewTransition({update:function(){var d=s.defaultView,m=d.navigation&&d.navigation.transition,v=s.fonts.status;n();var x=[];if(v==="loaded"&&(vy(s),s.fonts.status==="loading"&&x.push(s.fonts.ready)),v=x.length,e!==null)for(var T=e.suspenseyImages,f=0,r=0;r<T.length;r++){var p=T[r];if(!p.complete){var h=p.getBoundingClientRect();if(0<h.bottom&&0<h.right&&h.top<d.innerHeight&&h.left<d.innerWidth){if(f+=Gm(p),f>sc){x.length=v;break}p=new Promise(by.bind(p)),x.push(p)}}}if(0<x.length)return d=Promise.race([Promise.all(x),new Promise(function(_){return setTimeout(_,500)})]).then(l,l),(m?Promise.allSettled([m.finished,d]):d).then(i,i);if(l(),m)return m.finished.then(i,i);i()},types:a});s.__reactViewTransition=g;var b=[];return g.ready.then(function(){for(var d=s.documentElement.getAnimations({subtree:!0}),m=0;m<d.length;m++){var v=d[m],x=v.effect,T=x.pseudoElement;if(T!=null&&T.startsWith("::view-transition")){b.push(v),v=x.getKeyframes();for(var f=T=void 0,r=!0,p=0;p<v.length;p++){var h=v[p],_=h.width;if(T===void 0)T=_;else if(T!==_){r=!1;break}if(_=h.height,f===void 0)f=_;else if(f!==_){r=!1;break}delete h.width,delete h.height,h.transform==="none"&&delete h.transform}r&&T!==void 0&&f!==void 0&&(x.setKeyframes(v),r=getComputedStyle(x.target,x.pseudoElement),r.width!==T||r.height!==f)&&(r=v[0],r.width=T,r.height=f,r=v[v.length-1],r.width=T,r.height=f,x.setKeyframes(v))}}u()},function(d){s.__reactViewTransition===g&&(s.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&o(d)}finally{n(),l(),u()}}),g.finished.finally(function(){for(var d=0;d<b.length;d++)b[d].cancel();s.__reactViewTransition===g&&(s.__reactViewTransition=null),c()}),g}catch{return n(),l(),u(),null}}function Fn(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Fn.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Se({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Fn.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),n=[],l=0;l<a.length;l++){var i=a[l].effect;i!==null&&i.target===e&&i.pseudoElement===t&&n.push(a[l])}return n};Fn.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Am(e){return{name:e,group:new Fn("group",e),imagePair:new Fn("image-pair",e),old:new Fn("old",e),new:new Fn("new",e)}}function $t(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}$t.prototype.addEventListener=function(e,t,a){var n=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Om(i,e,t,a)===-1){var u=this,c=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(c=function(o){u.removeEventListener(e,t,a),typeof t=="function"?t.call(this,o):t.handleEvent(o)}),n!==null&&(l=u.removeEventListener.bind(u,e,t,a),n.addEventListener("abort",l,{once:!0}),l=n.removeEventListener.bind(n,"abort",l)),n=li(a),i.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:c,cleanup:l}),Ut(this._fragmentFiber.child,!1,_y,e,c,n)}this._eventListeners=i}};function _y(e,t,a,n){return Pe(e).addEventListener(t,a,n),!1}$t.prototype.removeEventListener=function(e,t,a){var n=this._eventListeners;if(n!==null&&(t=Om(n,e,t,a),t!==-1)){var l=n[t];a=l.attachedListener;var i=l.cleanup;l=li(l.optionsOrUseCapture),Ut(this._fragmentFiber.child,!1,xy,e,a,l),n.splice(t,1),i!==null&&i()}};function xy(e,t,a,n){return Pe(e).removeEventListener(t,a,n),!1}function li(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function D0(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Om(e,t,a,n){if(e.length===0)return-1;n=D0(n);for(var l=0;l<e.length;l++){var i=e[l];if(i.type===t&&i.listener===a&&D0(i.optionsOrUseCapture)===n)return l}return-1}$t.prototype.dispatchEvent=function(e){var t=dl(this._fragmentFiber);if(t===null)return!0;t=Pe(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var n=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var i=a[l];n.addEventListener(i.type,i.attachedListener,li(i.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),a)for(l=0;l<a.length;l++)i=a[l],n.removeEventListener(i.type,i.attachedListener,li(i.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)};$t.prototype.focus=function(e){Ut(this._fragmentFiber.child,!0,km,e,void 0,void 0)};function km(e,t){return e.tag===6?!1:(e=Pe(e),Ry(e,t))}$t.prototype.focusLast=function(e){var t=[];Ut(this._fragmentFiber.child,!0,fd,t,void 0,void 0);for(var a=t.length-1;0<=a&&!km(t[a],e);a--);};function fd(e,t){return t.push(e),!1}$t.prototype.blur=function(){var e=dl(this._fragmentFiber);e!==null&&(e=Pe(e),e=nu(e).activeElement,e!==null&&Ut(this._fragmentFiber.child,!1,Sy,e,void 0,void 0))};function Sy(e,t){return e.tag===6?!1:(e=Pe(e),e===t||e.contains(t)?(t.blur(),!0):!1)}$t.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ut(this._fragmentFiber.child,!1,Ty,e,void 0,void 0)};function Ty(e,t){return e.tag===6||(e=Pe(e),t.observe(e)),!1}$t.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Ut(this._fragmentFiber.child,!1,wy,e,void 0,void 0);for(var a=t=0;a<xa.length;a++){var n=xa[a];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):xa[t++]=n}xa.length=t}};function wy(e,t){return e.tag===6||(e=Pe(e),t.unobserve(e)),!1}var xa=[],cr=!1;function Cy(e,t,a){xa.push({fragmentInstance:e,observer:t,instance:a}),cr||(cr=!0,My(function(){cr=!1;var n=xa;xa=[];for(var l=0;l<n.length;l++){var i=n[l];i.observer.unobserve(i.instance)}}))}$t.prototype.getClientRects=function(){var e=[];return Ut(this._fragmentFiber.child,!1,Ey,e,void 0,void 0),e};function Ey(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=Pe(e),t.push.apply(t,e.getClientRects());return!1}$t.prototype.getRootNode=function(e){var t=dl(this._fragmentFiber);return t===null?this:Pe(t).getRootNode(e)};$t.prototype.compareDocumentPosition=function(e){var t=dl(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Ut(this._fragmentFiber.child,!1,fd,a,void 0,void 0);var n=Pe(t);if(a.length===0){if(a=n,df(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var l=n=a.compareDocumentPosition(e);return a===e?l=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=P0(t)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=Pe(a).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Pe(a[0]),l=Pe(a[a.length-1]);var i=df(this._fragmentFiber)?t.parentElement:n;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),c=l.compareDocumentPosition(e),o=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=n&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=n&&t===e||i&&l===e||o||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&t===e||!i&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ny(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ny(e,t,a,n,l){var i=Wn(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){a=!0;break e}i=i.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;e:{for(i=t,t=dl(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===a)&&(t=sr(a,i,ff),t===null?t=!1:(Ut(t,!0,nv,i,a),i=zl,zl=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===n)&&(t=sr(n,i,ff),t===null?t=!1:(Ut(t,!0,lv,i,n),i=zl,rr=zl=null,t=i!==null)),t):!1}function R0(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}$t.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(y(566));var t=[];Ut(this._fragmentFiber.child,!1,fd,t,void 0,void 0);var a=e!==!1;if(t.length===0){var n=P0(this._fragmentFiber);if(n=a?n[1]||n[0]||dl(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){e=Pe(n),R0(e,a);return}if(n=Pe(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=a?t.length-1:0;n!==(a?-1:t.length);){var l=t[n];l.tag===6?(l=Pe(l),R0(l,a)):Pe(l).scrollIntoView(e),n+=a?-1:1}};function zy(e,t){return e=Pe(e),Dm(e,t),!1}function Dm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Rm(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.addEventListener(l.type,l.attachedListener,li(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){for(var u=0,c=0;c<xa.length;c++){var o=xa[c];(o.fragmentInstance!==t||o.observer!==i||o.instance!==e)&&(xa[u++]=o)}xa.length=u,i.observe(e)}),Dm(e,t))}function Ay(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.removeEventListener(l.type,l.attachedListener,li(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?Cy(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function ps(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ps(a),Xc(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Oy(e,t,a,n){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[fu])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=oa(e.nextSibling),e===null)break}return null}function ky(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=oa(e.nextSibling),e===null))return null;return e}function Mm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=oa(e.nextSibling),e===null))return null;return e}function ms(e){return e.data==="$?"||e.data==="$~"}function gd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Dy(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function oa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var hs=null;function M0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return oa(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function B0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Ry(e,t){function a(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return n}function My(e){A0(function(){A0(function(t){return e(t)})})}function Bm(e,t,a){switch(t=nu(a),e){case"html":if(e=t.documentElement,!e)throw Error(y(452));return e;case"head":if(e=t.head,!e)throw Error(y(453));return e;case"body":if(e=t.body,!e)throw Error(y(454));return e;default:throw Error(y(451))}}function Lm(e,t,a){for(var n in a){var l=a[n];a.hasOwnProperty(n)&&l!=null&&ve(e,t,n,null,ry,l)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ba&&(e.onclick=null),Xc(e)}function or(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Xc(e)}var ra=new Map,L0=new Set;function lu(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var un=de.d;de.d={f:By,r:Ly,D:Uy,C:Hy,L:qy,m:Gy,X:Yy,S:jy,M:Xy};function By(){var e=un.f(),t=no();return e||t}function Ly(e){var t=si(e);t!==null&&t.tag===5&&t.type==="form"?_p(t):un.r(e)}var pi=typeof document>"u"?null:document;function Um(e,t,a){var n=pi;if(n&&typeof t=="string"&&t){var l=ia(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),L0.has(l)||(L0.add(l),e={rel:e,crossOrigin:a,href:t},n.querySelector(l)===null&&(t=n.createElement("link"),mt(t,"link",e),lt(t),n.head.appendChild(t)))}}function Uy(e){un.D(e),Um("dns-prefetch",e,null)}function Hy(e,t){un.C(e,t),Um("preconnect",e,t)}function qy(e,t,a){un.L(e,t,a);var n=pi;if(n&&e&&t){var l='link[rel="preload"][as="'+ia(t)+'"]';t==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+ia(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+ia(a.imageSizes)+'"]')):l+='[href="'+ia(e)+'"]';var i=l;switch(t){case"style":i=ii(e);break;case"script":i=mi(e)}if(!(ra.has(i)||(e=Se({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),ra.set(i,e),n.querySelector(l)!==null||t==="style"&&n.querySelector(bu(i))||t==="script"&&n.querySelector(yu(i))))){var u=n.createElement("link");mt(u,"link",e),t==="style"&&(u[vc]=!0,u.onload=u.onerror=function(){fg(u)}),lt(u),n.head.appendChild(u)}}}function Gy(e,t){un.m(e,t);var a=pi;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+ia(n)+'"][href="'+ia(e)+'"]',i=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=mi(e)}if(!ra.has(i)&&(e=Se({rel:"modulepreload",href:e},t),ra.set(i,e),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(yu(i)))return}n=a.createElement("link"),mt(n,"link",e),lt(n),a.head.appendChild(n)}}}function jy(e,t,a){un.S(e,t,a);var n=pi;if(n&&e){var l=Gl(n).hoistableStyles,i=ii(e);t=t||"default";var u=l.get(i);if(!u){var c={loading:0,preload:null};if(u=n.querySelector(bu(i)))c.loading=5;else{e=Se({rel:"stylesheet",href:e,"data-precedence":t},a),(a=ra.get(i))&&pd(e,a);var o=u=n.createElement("link");lt(o),mt(o,"link",e),o._p=new Promise(function(s,g){o.onload=s,o.onerror=g}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,oc(u,t,n)}u={type:"stylesheet",instance:u,count:1,state:c},l.set(i,u)}}}function Yy(e,t){un.X(e,t);var a=pi;if(a&&e){var n=Gl(a).hoistableScripts,l=mi(e),i=n.get(l);i||(i=a.querySelector(yu(l)),i||(e=Se({src:e,async:!0},t),(t=ra.get(l))&&md(e,t),i=a.createElement("script"),lt(i),mt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function Xy(e,t){un.M(e,t);var a=pi;if(a&&e){var n=Gl(a).hoistableScripts,l=mi(e),i=n.get(l);i||(i=a.querySelector(yu(l)),i||(e=Se({src:e,async:!0,type:"module"},t),(t=ra.get(l))&&md(e,t),i=a.createElement("script"),lt(i),mt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function U0(e,t,a,n){var l=(l=Tn.current)?lu(l):null;if(!l)throw Error(y(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=ii(a.href),t=Gl(l).hoistableStyles,n=t.get(a),n||(n={type:"style",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ii(a.href);var i=Gl(l).hoistableStyles,u=i.get(e);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=l.querySelector(bu(e)))?i._p||(u.instance=i,u.state.loading=5):(i=ra.get(e),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ra.set(e,i)),Vy(l,e,i,u.state))),t&&n===null)throw Error(y(528,""));return u}if(t&&n!==null)throw Error(y(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=mi(a),t=Gl(l).hoistableScripts,n=t.get(a),n||(n={type:"script",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(y(444,e))}}function ii(e){return'href="'+ia(e)+'"'}function bu(e){return'link[rel="stylesheet"]['+e+"]"}function Hm(e){return Se({},e,{"data-precedence":e.precedence,precedence:null})}function Vy(e,t,a,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[vc]!==!0){n.loading=1;return}}else t=e.createElement("link"),t[vc]=!0,t.onload=t.onerror=fg.bind(null,t),mt(t,"link",a),lt(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}function mi(e){return'[src="'+ia(e)+'"]'}function yu(e){return"script[async]"+e}function H0(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+ia(a.href)+'"]');if(n)return t.instance=n,lt(n),n;var l=Se({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),lt(n),mt(n,"style",l),oc(n,a.precedence,e),t.instance=n;case"stylesheet":l=ii(a.href);var i=e.querySelector(bu(l));if(i)return t.state.loading|=4,t.instance=i,lt(i),i;n=Hm(a),(l=ra.get(l))&&pd(n,l),i=(e.ownerDocument||e).createElement("link"),lt(i);var u=i;return u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),mt(i,"link",n),t.state.loading|=4,oc(i,a.precedence,e),t.instance=i;case"script":return i=mi(a.src),(l=e.querySelector(yu(i)))?(t.instance=l,lt(l),l):(n=a,(l=ra.get(i))&&(n=Se({},a),md(n,l)),e=e.ownerDocument||e,l=e.createElement("script"),lt(l),mt(l,"link",n),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(y(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,oc(n,a.precedence,e));return t.instance}function oc(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,i=l,u=0;u<n.length;u++){var c=n[u];if(c.dataset.precedence===t)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function pd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function md(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var rc=null;function q0(e,t,a){if(rc===null){var n=new Map,l=rc=new Map;l.set(a,n)}else l=rc,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),l=0;l<a.length;l++){var i=a[l];if(!(i[fu]||i[dt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var c=n.get(u);c?c.push(i):n.set(u,[i])}}return n}function vs(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Qy(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function G0(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function qm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Gm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function j0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Gm(t),e.suspenseyImages.push(t)),e=Jy.bind(e),t.decode().then(e,e))}function Zy(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=ii(n.href),i=t.querySelector(bu(l));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=iu.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,lt(i);return}i=t.ownerDocument||t,n=Hm(n),(l=ra.get(l))&&pd(n,l),i=i.createElement("link"),lt(i);var u=i;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),mt(i,"link",n),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=iu.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var sc=0;function Ky(e,t){return e.stylesheets&&e.count===0&&dc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&dc(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&sc===0&&(sc=62500*dy());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&dc(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>sc?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function jm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)dc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function iu(){this.count--,jm(this)}function Jy(){this.imgCount--,jm(this)}var Gc=null;function dc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Gc=new Map,t.forEach(Iy,e),Gc=null,iu.call(e))}function Iy(e,t){if(!(t.state.loading&4)){var a=Gc.get(e);if(a)var n=a.get(null);else{a=new Map,Gc.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),n=u)}n&&a.set(null,n)}l=t.instance,u=l.getAttribute("data-precedence"),i=a.get(u)||n,i===n&&a.set(null,l),a.set(u,l),this.count++,n=iu.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var ui={$$typeof:Ma,Provider:null,Consumer:null,_currentValue:$n,_currentValue2:$n,_threadCount:0};function Wy(e,t,a,n,l,i,u,c,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Lo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lo(0),this.hiddenUpdates=Lo(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ym(e,t,a,n,l,i,u,c,o,s,g,b){return e=new Wy(e,t,a,u,o,s,g,b,c),t=1,i===!0&&(t|=24),i=Bt(3,null,null,t),e.current=i,i.stateNode=e,t=Bs(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:t},Hs(i),e}function Xm(e){return e?(e=Ll,e):Ll}function Vm(e,t,a,n,l,i){l=Xm(l),n.context===null?n.context=l:n.pendingContext=l,n=Cn(t),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=En(e,n,t),a!==null&&(Lt(a,e,t),Ui(a,e,t))}function Y0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function hd(e,t){Y0(e,t),(e=e.alternate)&&Y0(e,t)}function Qm(e){if(e.tag===13||e.tag===31){var t=pl(e,67108864);t!==null&&Lt(t,e,67108864),hd(e,67108864)}}function X0(e){if(e.tag===13||e.tag===31){var t=Wt();t=Ts(t);var a=pl(e,t);a!==null&&Lt(a,e,t),hd(e,t)}}var ci=!0;function Fy(e,t,a,n){var l=G.T;G.T=null;var i=de.p;try{de.p=2,vd(e,t,a,n)}finally{de.p=i,G.T=l}}function $y(e,t,a,n){var l=G.T;G.T=null;var i=de.p;try{de.p=8,vd(e,t,a,n)}finally{de.p=i,G.T=l}}function vd(e,t,a,n){if(ci){var l=bs(n);if(l===null)ir(e,t,n,jc,a),V0(e,n);else if(e1(l,e,t,a,n))n.stopPropagation();else if(V0(e,n),t&4&&-1<Py.indexOf(e)){for(;l!==null;){var i=si(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Kn(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var o=1<<31-It(u);c.entanglements[1]|=o,u&=~o}Ya(i),(se&6)===0&&(Bc=Kt()+500,vu(0,!1))}}break;case 31:case 13:c=pl(i,2),c!==null&&Lt(c,i,2),no(),hd(i,2)}if(i=bs(n),i===null&&ir(e,t,n,jc,a),i===l)break;l=i}l!==null&&n.stopPropagation()}else ir(e,t,n,null,a)}}function bs(e){return e=Es(e),bd(e)}var jc=null;function bd(e){if(jc=null,e=Wn(e),e!==null){var t=ou(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=W0(t),e!==null)return e;e=null}else if(a===31){if(e=F0(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return jc=e,null}function Zm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gv()){case ng:return 2;case lg:return 8;case hc:case pv:return 32;case ig:return 268435456;default:return 32}default:return 32}}var ys=!1,On=null,kn=null,Dn=null,uu=new Map,cu=new Map,hn=[],Py="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function V0(e,t){switch(e){case"focusin":case"focusout":On=null;break;case"dragenter":case"dragleave":kn=null;break;case"mouseover":case"mouseout":Dn=null;break;case"pointerover":case"pointerout":uu.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":cu.delete(t.pointerId)}}function Ei(e,t,a,n,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[l]},t!==null&&(t=si(t),t!==null&&Qm(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function e1(e,t,a,n,l){switch(t){case"focusin":return On=Ei(On,e,t,a,n,l),!0;case"dragenter":return kn=Ei(kn,e,t,a,n,l),!0;case"mouseover":return Dn=Ei(Dn,e,t,a,n,l),!0;case"pointerover":var i=l.pointerId;return uu.set(i,Ei(uu.get(i)||null,e,t,a,n,l)),!0;case"gotpointercapture":return i=l.pointerId,cu.set(i,Ei(cu.get(i)||null,e,t,a,n,l)),!0}return!1}function Km(e){var t=Wn(e.target);if(t!==null){var a=ou(t);if(a!==null){if(t=a.tag,t===13){if(t=W0(a),t!==null){e.blockedOn=t,hf(e.priority,function(){X0(a)});return}}else if(t===31){if(t=F0(a),t!==null){e.blockedOn=t,hf(e.priority,function(){X0(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function fc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=bs(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Sr=n,a.target.dispatchEvent(n),Sr=null}else return t=si(a),t!==null&&Qm(t),e.blockedOn=a,!1;t.shift()}return!0}function Q0(e,t,a){fc(e)&&a.delete(t)}function t1(){ys=!1,On!==null&&fc(On)&&(On=null),kn!==null&&fc(kn)&&(kn=null),Dn!==null&&fc(Dn)&&(Dn=null),uu.forEach(Q0),cu.forEach(Q0)}function Zu(e,t){e.blockedOn===t&&(e.blockedOn=null,ys||(ys=!0,et.unstable_scheduleCallback(et.unstable_NormalPriority,t1)))}var Ku=null;function Z0(e){Ku!==e&&(Ku=e,et.unstable_scheduleCallback(et.unstable_NormalPriority,function(){Ku===e&&(Ku=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],l=e[t+2];if(typeof n!="function"){if(bd(n||a)===null)continue;break}var i=si(a);i!==null&&(e.splice(t,3),t-=3,Hr(i,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function oi(e){function t(o){return Zu(o,e)}On!==null&&Zu(On,e),kn!==null&&Zu(kn,e),Dn!==null&&Zu(Dn,e),uu.forEach(t),cu.forEach(t);for(var a=0;a<hn.length;a++){var n=hn[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<hn.length&&(a=hn[0],a.blockedOn===null);)Km(a),a.blockedOn===null&&hn.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],i=a[n+1],u=l[Ht]||null;if(typeof i=="function")u||Z0(a);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[Ht]||null)c=u.formAction;else if(bd(l)!==null)continue}else c=u.action;typeof c=="function"?a[n+1]=c:(a.splice(n,3),n-=3),Z0(a)}}}function Jm(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return l=u})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function yd(e){this._internalRoot=e}uo.prototype.render=yd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(y(409));var a=t.current,n=Wt();Vm(a,n,e,t,null,null)};uo.prototype.unmount=yd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Vm(e.current,2,null,e,null,null),no(),t[ri]=null}};function uo(e){this._internalRoot=e}uo.prototype.unstable_scheduleHydration=function(e){if(e){var t=dg();e={blockedOn:null,target:e,priority:t};for(var a=0;a<hn.length&&t!==0&&t<hn[a].priority;a++);hn.splice(a,0,e),a===0&&Km(e)}};var K0=J0.version;if(K0!=="19.3.1")throw Error(y(527,K0,"19.3.1"));de.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(y(188)):(e=Object.keys(e).join(","),Error(y(268,e)));return e=av(t),e=e!==null?$0(e):null,e=e===null?null:e.stateNode,e};var a1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:G,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ni=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ni.isDisabled&&Ni.supportsFiber))try{ru=Ni.inject(a1),Jt=Ni}catch{}var Ni;co.createRoot=function(e,t){if(!I0(e))throw Error(y(299));var a=!1,n="",l=zp,i=Ap,u=Op;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=Ym(e,1,!1,null,null,a,n,null,l,i,u,Jm),e[ri]=t.current,sd(e),new yd(t)};co.hydrateRoot=function(e,t,a){if(!I0(e))throw Error(y(299));var n=!1,l="",i=zp,u=Ap,c=Op,o=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(o=a.formState)),t=Ym(e,1,!0,t,a??null,n,l,o,i,u,c,Jm),t.context=Xm(null),a=t.current,n=Wt(),n=Ts(n),l=Cn(n),l.callback=null,En(a,l,n),a=n,t.current.lanes=a,du(t,a),Ya(t),e[ri]=t.current,sd(e),new uo(t)};co.version="19.3.1"});var $m=Na((f2,Fm)=>{"use strict";function Wm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wm)}catch(e){console.error(e)}}Wm(),Fm.exports=Im()});var eh=Na(oo=>{"use strict";var n1=Symbol.for("react.transitional.element"),l1=Symbol.for("react.fragment");function Pm(e,t,a){var n=null;if(a!==void 0&&(n=""+a),t.key!==void 0&&(n=""+t.key),"key"in t){a={};for(var l in t)l!=="key"&&(a[l]=t[l])}else a=t;return t=a.ref,{$$typeof:n1,type:e,key:n,ref:t!==void 0?t:null,props:a}}oo.Fragment=l1;oo.jsx=Pm;oo.jsxs=Pm});var P=Na((p2,th)=>{"use strict";th.exports=eh()});var yt=L(Ze(),1),Eh=L($m(),1);var ah=L(Ze(),1),qt=L(P(),1);function Oe({tone:e="neutral",size:t="sm",dot:a,live:n,icon:l,count:i,max:u=99,className:c,children:o,...s}){let g=i1.includes(e)?e:"neutral",b=t==="md"?"md":"sm",d=typeof i=="number"&&Number.isFinite(i),m=d?null:n||a?"dot":l!=null&&l!==!1?"icon":null;return!d&&!m&&(o==null||o===!1||o==="")?null:(0,qt.jsxs)(qt.Fragment,{children:[(0,qt.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:s1}),(0,qt.jsxs)("span",{className:["ui-bdgc",c].filter(Boolean).join(" "),"data-tone":g,"data-size":b,"data-count":d?"":void 0,"data-lead":m??void 0,...s,children:[m==="dot"&&(0,qt.jsx)("span",{className:"ui-bdgc__dot","data-live":n?"":void 0,"aria-hidden":"true"}),m==="icon"&&(0,qt.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,qt.jsx)(o1,{icon:l})}),d?u1(i,u):(0,qt.jsx)("span",{className:"ui-bdgc__label",children:o})]})]})}var i1=["neutral","info","success","warning","danger","purple"],u1=(e,t)=>{let a=Math.max(0,Math.floor(e)),n=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),l=i=>new Intl.NumberFormat().format(i);return a>n?`${l(n)}+`:l(a)},c1=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function o1({icon:e}){return c1(e)?(0,qt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],l)=>(0,ah.createElement)(t,{...n,key:String(a??l),..."strokeWidth"in n?{strokeWidth:r1}:null}))}):(0,qt.jsx)(qt.Fragment,{children:e})}var r1=2,s1=`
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
`;var At=L(P(),1);function ut({as:e="div",interactive:t,selected:a,className:n,children:l,...i}){let u=["div","section","article","li"].includes(e)?e:"div";return(0,At.jsxs)(At.Fragment,{children:[(0,At.jsx)("style",{href:"ui-card-clean",precedence:"default",children:d1}),(0,At.jsx)(u,{className:["ui-crdc",n].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...i,children:l})]})}function Tt({title:e,description:t,icon:a,action:n,titleAs:l="h3",className:i,children:u,...c}){let o=["h2","h3","h4","p"].includes(l)?l:"h3",s=g=>g!=null&&g!==!1&&g!=="";return(0,At.jsxs)("div",{className:["ui-crdc__head",i].filter(Boolean).join(" "),...c,children:[s(a)&&(0,At.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,At.jsxs)("div",{className:"ui-crdc__titles",children:[s(e)&&(0,At.jsx)(o,{className:"ui-crdc__title",children:e}),s(t)&&(0,At.jsx)("p",{className:"ui-crdc__desc",children:t}),u]}),s(n)&&(0,At.jsx)("div",{className:"ui-crdc__action",children:n})]})}function ct({className:e,...t}){return(0,At.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function wa({className:e,...t}){return(0,At.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var d1=`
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
`;var tt=L(Ze(),1),Pt=L(P(),1);function Xa({options:e,value:t,defaultValue:a,onChange:n,size:l="md",variant:i="buttons",fullWidth:u=!1,kind:c="radio",disabled:o=!1,"aria-label":s,"aria-labelledby":g,className:b}){let d=(0,tt.useMemo)(()=>{let w=new Set;return(Array.isArray(e)?e:[]).filter(O=>!O||O.value==null||w.has(String(O.value))?!1:(w.add(String(O.value)),!0))},[e]),m=l==="sm"||l==="lg"?l:"md",v=i==="tray"||i==="underline"?i:"buttons",[x,T]=(0,tt.useState)(()=>a??d.find(w=>!w.disabled)?.value),f=t!==void 0?t:x,r=(0,tt.useRef)(null),p=(0,tt.useRef)(null),h=(0,tt.useRef)(null),_=(0,tt.useRef)(null),z=(0,tt.useRef)(f);z.current=f;let N=(0,tt.useRef)(!1),S=(0,tt.useRef)(0),A=(0,tt.useRef)(void 0),k=(0,tt.useRef)(null),D=()=>Array.from(h.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),Q=d.findIndex(w=>w.value===f),I=Q>=0?Q:d.findIndex(w=>!w.disabled),Ce=w=>{let O=d.find(U=>U.value===w);!O||O.disabled||o||w===z.current||(z.current=w,t===void 0&&T(w),n?.(w))},me=()=>{let w=D();if(!w.length||!h.current)return;let O=getComputedStyle(w[0]),U=parseFloat(O.paddingLeft)+parseFloat(O.paddingRight),F=w.map(Z=>Z.firstElementChild.offsetWidth+U);u?(h.current.style.setProperty("--ui-segc-min",`${Math.max(...F)}px`),w.forEach(Z=>Z.style.width="")):w.forEach((Z,B)=>Z.style.width=`${F[B]}px`)},De=w=>{let O=h.current,U=_.current;if(!O||!U)return;let F=O.querySelector(":scope > .ui-segc__opt[data-active]");if(!F||!F.offsetWidth){U.style.opacity="0";return}let Z=F.offsetLeft,B=F.offsetWidth;if(v==="underline"){let on=F.firstElementChild;Z+=on.offsetLeft,B=on.offsetWidth}let He=!U.dataset.ready||!w&&!N.current,Ca=parseFloat(U.style.left)||0;!He&&Z!==Ca&&(U.dataset.dir=Z>Ca?"right":"left"),He&&(U.style.transition="none"),U.style.opacity="1",U.style.left=`${Z}px`,U.style.right=`${O.clientWidth-Z-B}px`,He&&(U.dataset.ready="1",U.offsetWidth,U.style.transition="")},W=()=>{let w=p.current;if(!w)return;let O=w.scrollWidth-w.clientWidth;r.current?.toggleAttribute("data-overflow",O>1),w.style.setProperty("--ui-segc-fade-l",w.scrollLeft>1?"24px":"0px"),w.style.setProperty("--ui-segc-fade-r",w.scrollLeft<O-1?"24px":"0px")},ne=w=>{let O=p.current,U=h.current,F=U?.querySelector(":scope > .ui-segc__opt[data-active]");if(!O||!U||!F||O.scrollWidth<=O.clientWidth+1)return;let Z=U.offsetLeft+F.offsetLeft-(O.clientWidth-F.offsetWidth)/2;O.scrollTo({left:Math.max(0,Z),behavior:w?"smooth":"auto"})};(0,tt.useLayoutEffect)(()=>{let w=h.current,O=p.current;if(!w||!O)return;let U=()=>{me(),De(!1),W()};U();let F=requestAnimationFrame(()=>r.current?.setAttribute("data-ready","")),Z=0,B=new ResizeObserver(()=>{cancelAnimationFrame(Z),Z=requestAnimationFrame(U)});return B.observe(O),B.observe(w),w.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(He=>B.observe(He)),()=>{B.disconnect(),cancelAnimationFrame(Z),cancelAnimationFrame(F)}},[d.length,u,v,m]),(0,tt.useLayoutEffect)(()=>{if(A.current===f)return;let w=A.current===void 0;A.current=f,w||(N.current=!0,clearTimeout(S.current),S.current=window.setTimeout(()=>N.current=!1,240)),De(!w),ne(!w);let O=h.current;!w&&O&&O.contains(document.activeElement)&&D()[Q]?.focus({preventScroll:!0})},[f]),(0,tt.useEffect)(()=>()=>clearTimeout(S.current),[]);let j=w=>{let O=d.filter(He=>!He.disabled);if(!O.length||o)return;let U=c==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],F=c==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],Z=O.findIndex(He=>He.value===z.current),B;U.includes(w.key)?B=O[(Z-1+O.length)%O.length]:F.includes(w.key)?B=O[(Z+1)%O.length]:w.key==="Home"?B=O[0]:w.key==="End"&&(B=O[O.length-1]),B&&(w.preventDefault(),Ce(B.value),D()[d.indexOf(B)]?.focus())},fe=w=>{let O=-1,U=1/0;return D().forEach((F,Z)=>{let B=F.getBoundingClientRect(),He=w<B.left?B.left-w:w>B.right?w-B.right:0;He<U&&(U=He,O=Z)}),d[O]},re=()=>{k.current=null,r.current?.removeAttribute("data-pressed")},je=w=>{if(o||w.button!==0)return;let O=fe(w.clientX);if(!O||O.disabled)return;let U=w.pointerType==="touch",F=!U||O.value===z.current;if(k.current={id:w.pointerId,touch:U,drag:F,x:w.clientX,moved:!1},F&&r.current?.setAttribute("data-pressed",""),!U){Ce(O.value);try{w.currentTarget.setPointerCapture(w.pointerId)}catch{}}},Ve=w=>{let O=k.current;if(!O||O.id!==w.pointerId||!O.moved&&Math.abs(w.clientX-O.x)<(O.touch?8:3)||(O.moved=!0,!O.drag))return;let U=fe(w.clientX);U&&!U.disabled&&Ce(U.value)},rt=w=>{let O=k.current;if(!(!O||O.id!==w.pointerId)){if(O.touch&&!O.moved){let U=fe(w.clientX);U&&Ce(U.value)}re()}},ie=c==="tabs";return(0,Pt.jsxs)("div",{ref:r,className:["ui-segc",b].filter(Boolean).join(" "),"data-size":m,"data-variant":v,"data-full":u||void 0,"data-disabled":o||void 0,children:[(0,Pt.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:g1}),(0,Pt.jsx)("div",{ref:p,className:"ui-segc__scroller",onScroll:W,children:(0,Pt.jsxs)("div",{ref:h,className:"ui-segc__track",role:ie?"tablist":"radiogroup","aria-label":s,"aria-labelledby":g,"aria-disabled":o||void 0,"aria-orientation":ie?"horizontal":void 0,onKeyDown:j,onPointerDown:je,onPointerMove:Ve,onPointerUp:rt,onPointerCancel:re,onLostPointerCapture:re,children:[(0,Pt.jsx)("span",{ref:_,className:"ui-segc__pill","aria-hidden":"true"}),d.map((w,O)=>{let U=O===Q,F=w.label??(w.icon?null:String(w.value)),Z=f1(w.count);return(0,Pt.jsx)("button",{type:"button",className:"ui-segc__opt",role:ie?"tab":"radio","aria-checked":ie?void 0:U,"aria-selected":ie?U:void 0,"aria-controls":ie?w.controls:void 0,"aria-label":w.ariaLabel,"data-active":U||void 0,disabled:w.disabled||o,tabIndex:O===I?0:-1,onClick:()=>Ce(w.value),children:(0,Pt.jsxs)("span",{className:"ui-segc__content",children:[w.icon&&(0,Pt.jsx)("span",{className:"ui-segc__icon",onErrorCapture:B=>B.target.style.visibility="hidden",children:w.icon}),F!=null&&(0,Pt.jsx)("span",{className:"ui-segc__label",dir:"auto",children:F}),Z!=null&&Z!==""&&(0,Pt.jsx)("span",{className:"ui-segc__count",children:Z},String(Z)),w.badge!=null&&(0,Pt.jsx)("span",{className:"ui-segc__badge",children:w.badge})]})},String(w.value))})]})})]})}var f1=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString("en-US"):null:e,g1=`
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
`;async function pe(e,t={}){let a=await fetch(e,{...t,headers:{"Content-Type":"application/json",...t.headers||{}}}),n=await a.json().catch(()=>({}));if(!a.ok)throw a.status===401&&!window.location.pathname.startsWith("/reins/login")?(window.location.href=`/reins/login?next=${encodeURIComponent(window.location.pathname)}`,new Error("\u9700\u8981 Access Key \u9274\u6743")):new Error(n.error||`\u8BF7\u6C42\u5931\u8D25 (${a.status})`);return n}async function nh(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let a=document.execCommand("copy");return document.body.removeChild(t),a}}function lh(){try{let a=localStorage.getItem("t3-reins-theme");if(a==="dark"||a==="light")return ro(a),a}catch{}let t=typeof window<"u"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light";return ro(t),t}function ro(e){let t=document.documentElement;e==="dark"?(t.classList.add("dark"),t.setAttribute("data-theme","dark")):(t.classList.remove("dark"),t.setAttribute("data-theme","light"));try{localStorage.setItem("t3-reins-theme",e)}catch{}}var so=L(Ze(),1),Gn=L(P(),1),p1=1,hl=[],xd=new Set;function Sd(){for(let e of xd)e()}function Td(e){hl=hl.filter(t=>t.id!==e),Sd()}function _d(e,t,a){let n=p1++,l=a?.duration??3600;return hl=[...hl.slice(-3),{id:n,tone:e,title:t,description:a?.description,duration:l}],Sd(),l>0&&Number.isFinite(l)&&window.setTimeout(()=>Td(n),l),n}var V=Object.assign((e,t)=>_d("default",e,t),{success:(e,t)=>_d("success",e,t),error:(e,t)=>_d("error",e,t),dismiss:e=>{e===void 0?(hl=[],Sd()):Td(e)}}),m1={default:"#3b82f6",success:"#22c55e",error:"#ef4444"};function ih({position:e="bottom-right"}){let[,t]=(0,so.useState)(0);return(0,so.useEffect)(()=>{let a=()=>t(n=>n+1);return xd.add(a),()=>{xd.delete(a)}},[]),hl.length===0?null:(0,Gn.jsx)("div",{"data-position":e,role:"status","aria-live":"polite",style:{position:"fixed",right:20,bottom:20,zIndex:80,display:"flex",flexDirection:"column",gap:8,width:"min(360px, calc(100vw - 32px))",pointerEvents:"none"},children:hl.map(a=>(0,Gn.jsxs)("div",{onClick:()=>Td(a.id),style:{pointerEvents:"auto",cursor:"pointer",display:"flex",alignItems:"flex-start",gap:10,padding:"11px 14px",borderRadius:"var(--aui-radius)",background:"var(--reins-shot-bg)",color:"var(--reins-ink)",border:"1px solid var(--reins-border)",boxShadow:"0 10px 28px rgba(15, 23, 42, 0.16)",fontSize:13.5,lineHeight:1.45},children:[(0,Gn.jsx)("span",{"aria-hidden":"true",style:{width:8,height:8,borderRadius:"50%",marginTop:6,flexShrink:0,background:m1[a.tone]}}),(0,Gn.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,Gn.jsx)("div",{style:{fontWeight:600},children:a.title}),a.description&&(0,Gn.jsx)("div",{style:{fontSize:12.5,color:"var(--reins-muted)",marginTop:2},children:a.description})]})]},a.id))})}function uh(){try{let a=localStorage.getItem("t3-reins-lang");if(a==="en"||a==="zh")return fo(a),a}catch{}let t=(typeof navigator<"u"?(navigator.language||"").toLowerCase():"zh").startsWith("zh")?"zh":"en";return fo(t),t}function fo(e){if(!(typeof document>"u")){document.documentElement.lang=e==="en"?"en":"zh-CN",window.location.pathname.startsWith("/reins/login")?document.title=e==="en"?"T3 Reins \xB7 Access Key Gate":"T3 Reins \xB7 \u8BBF\u95EE\u5BC6\u94A5\u9A8C\u8BC1":document.title=e==="en"?"T3 Reins \xB7 SuperAgent Control Plane":"T3 Reins \xB7 SuperAgent \u63A7\u5236\u9762";try{localStorage.setItem("t3-reins-lang",e)}catch{}}}function Gt(e,t){return`/reins/assets/guides/${e}-${t}.png`}var Ot={zh:{brandRole:"SuperAgent",light:"\u6D45\u8272",dark:"\u6DF1\u8272",openT3:"\u6253\u5F00 T3 Code \u2197",syncError:"\u540C\u6B65\u72B6\u6001\u5931\u8D25",loadProblem:"\u52A0\u8F7D\u72B6\u6001\u9047\u5230\u95EE\u9898\uFF1A",pills:{t3Connected:"T3 Code: \u5DF2\u8FDE\u63A5",t3Pending:"T3 Code: \u5F85\u914D\u5BF9",t3Missing:"T3 Code: \u672A\u53D1\u73B0",tunnelOnline:"\u96A7\u9053: \u5728\u7EBF",tunnelPrefix:"\u96A7\u9053: ",tunnelOff:"\u5173\u95ED",akOn:"\u5BC6\u94A5\u9501: \u5DF2\u542F\u7528",akOff:"\u5BC6\u94A5\u9501: \u672A\u542F\u7528",svcRunning:"\u5E38\u9A7B: \u8FD0\u884C\u4E2D",svcStopped:"\u5E38\u9A7B: \u672A\u8FD0\u884C"},tabs:{bind:"1. \u8FDE\u63A5 T3 Code",tunnel:"2. \u8FDC\u7A0B\u96A7\u9053 & \u5BC6\u94A5",entries:"3. \u591A\u6E20\u9053\u63A5\u5165\u70B9",doctor:"4. \u5B88\u62A4\u8FDB\u7A0B & \u8BCA\u65AD"},login:{title:"\u89E3\u9501\u8FDC\u7A0B\u8BBF\u95EE",desc:"\u8F93\u5165\u672C\u673A T3 Reins \u8BBE\u7F6E\u7684 Access Key \u5373\u53EF\u8FDB\u5165 T3 Code\u3002",gateBadge:"T3 Reins Remote Gate",disabledBadge:"\u5BC6\u94A5\u5C1A\u672A\u542F\u7528",label:"Access Key",emptyErr:"\u8BF7\u8F93\u5165 Access Key",invalidErr:"\u5BC6\u94A5\u65E0\u6548",submit:"\u9A8C\u8BC1\u5E76\u8FDB\u5165 T3 Code",okToast:"\u9A8C\u8BC1\u901A\u8FC7\uFF0C\u6B63\u5728\u8FDB\u5165 T3 Code",failToast:"\u9A8C\u8BC1\u5931\u8D25",footLeft:"SuperAgent \u8FDC\u7A0B\u7F51\u5173 \xB7 \u9274\u6743\u5165\u53E3",footLink:"\u63A7\u5236\u9762\u677F \u2192"},guide:{zoomHint:"\u70B9\u51FB\u67E5\u770B\u5927\u56FE",zoomAria:"\u653E\u5927\u67E5\u770B\u622A\u56FE\uFF1A",switchAria:"\u6B65\u9AA4\u5207\u6362"},connect:{statusTitle:"T3 Code \u8FD0\u884C\u65F6\u8FDE\u63A5",statusDesc:"\u53EA\u8BFB\u63A2\u6D4B ~/.t3/userdata \u672C\u5730\u5B9E\u4F8B\uFF0C\u901A\u8FC7 WS RPC \u5B9E\u65F6\u8C03\u5EA6\u4EFB\u52A1\uFF0C\u4E0D\u6539\u52A8\u5BBF\u4E3B\u6E90\u7801\u4E0E\u6570\u636E\u5E93\u3002",probingPhases:["\u63A2\u6D4B\u672C\u673A\u670D\u52A1","\u8FDE\u63A5 WS RPC"],connected:"\u5DF2\u8FDE\u63A5",pendingPair:"\u5F85\u914D\u5BF9",notFound:"\u672A\u53D1\u73B0",endpointLabel:"\u5F53\u524D\u63A5\u5165\u5730\u5740",noInstance:"\u6682\u672A\u53D1\u73B0\u8FD0\u884C\u4E2D\u7684 T3 Code \u5B9E\u4F8B",versionPid:"\u7248\u672C / PID",authState:"\u9274\u6743\u72B6\u6001",paired:"\u5DF2\u914D\u5BF9\u6388\u6743",unpaired:"\u672A\u914D\u5BF9",hintPrefix:"\u63D0\u793A\uFF1A",wsSynced:"WS RPC \u5B9E\u65F6\u540C\u6B65\u4E2D",refresh:"\u5237\u65B0\u72B6\u6001",clearCreds:"\u6E05\u9664\u51ED\u636E",clearTitle:"\u6E05\u9664\u5DF2\u4FDD\u5B58\u7684\u914D\u5BF9\u51ED\u636E\uFF1F",clearDesc:"\u6E05\u9664\u540E\u9700\u91CD\u65B0\u7C98\u8D34 T3 Code \u914D\u5BF9\u94FE\u63A5\u624D\u80FD\u6062\u590D\u591A\u6E20\u9053\u63A5\u5165\u8C03\u5EA6\u3002",confirmClear:"\u786E\u8BA4\u6E05\u9664",cancel:"\u53D6\u6D88",clearedToast:"\u5DF2\u6E05\u9664 T3 Code \u914D\u5BF9\u51ED\u636E",pairTitle:"\u7ED1\u5B9A / \u7C98\u8D34\u914D\u5BF9\u94FE\u63A5",pairDesc:"\u7C98\u8D34\u4E00\u6B21\u914D\u5BF9\u94FE\u63A5\uFF0C\u5373\u53EF\u542F\u7528\u96A7\u9053\u900F\u4F20\u4E0E SuperAgent \u591A\u6E20\u9053\u8C03\u5EA6\u3002",pairLabel:"\u914D\u5BF9\u94FE\u63A5\u6216 Token",pairEmptyToast:"\u8BF7\u5148\u7C98\u8D34\u914D\u5BF9\u94FE\u63A5\u6216 Token",pairOkToast:"\u5DF2\u914D\u5BF9\u672C\u5730 T3 Code",pairFailToast:"\u914D\u5BF9\u5931\u8D25",manualOriginLabel:"\u624B\u52A8\u6307\u5B9A T3 Code \u5730\u5740",manualOriginDesc:"\u901A\u5E38\u81EA\u52A8\u8BC6\u522B\u5373\u53EF\uFF0C\u4EC5\u591A\u5F00\u6216\u81EA\u5B9A\u4E49\u7AEF\u53E3\u65F6\u5F00\u542F",originLabel:"T3 Code Origin",credsNote:"\u51ED\u8BC1\u4EC5\u4FDD\u5B58\u5728\u672C\u673A ~/.t3-reins",pairSubmit:"\u7ACB\u5373\u914D\u5BF9\u8FDE\u63A5",guideTitle:"2 \u6B65\u5B8C\u6210\u914D\u5BF9\u5F15\u5BFC",guideDesc:"\u5BF9\u7167\u771F\u5B9E\u754C\u9762\u622A\u56FE\u70B9\u51FB\u4E00\u6B21\u5373\u53EF\u5B8C\u6210\u6388\u6743\u3002",guideStep1:"\u590D\u5236\u914D\u5BF9\u94FE\u63A5",guideStep1Cue:"\u6253\u5F00 T3 Code \u2192 Settings \u2192 Sharing & access \u2192 \u70B9\u51FB Create pairing link",guideStep1Alt:"T3 Code Settings Sharing & access \u771F\u5B9E\u754C\u9762\u622A\u56FE",guideStep1Action:"\u53BB T3 Code \u6253\u5F00\u8BBE\u7F6E \u2197",guideStep2:"\u7C98\u8D34\u5E76\u8FDE\u63A5",guideStep2Cue:"\u5C06\u590D\u5236\u7684\u94FE\u63A5\u7C98\u8D34\u5230\u4E0A\u65B9\u300C\u914D\u5BF9\u94FE\u63A5\u6216 Token\u300D\u6846\u5E76\u70B9\u51FB\u8FDE\u63A5",guideStep2Alt:"T3 Reins \u7C98\u8D34\u914D\u5BF9\u94FE\u63A5\u5B8C\u6210\u7ED1\u5B9A\u5B9E\u666F\u622A\u56FE",syncedTitle:"\u5DF2\u540C\u6B65\u5DE5\u4F5C\u533A\u4E0E\u5F15\u64CE",syncedDesc:"\u53EF\u4ECE\u4EFB\u610F\u6E20\u9053\u6216 Webhook \u8C03\u5EA6\u4EE5\u4E0B\u672C\u5730\u5DE5\u4F5C\u533A\u4E0E\u6267\u884C\u5F15\u64CE\uFF08Codex / Claude Code / Antigravity \u7B49\uFF09\u3002",emptyTitle:"\u6682\u65E0\u5DF2\u540C\u6B65\u7684\u5DE5\u4F5C\u533A\u6216\u5F15\u64CE",emptyText:"\u5148\u542F\u52A8\u672C\u673A T3 Code \u5E76\u5B8C\u6210\u4E0A\u65B9\u914D\u5BF9\uFF0C\u9879\u76EE\u4E0E\u6A21\u578B\u4F1A\u81EA\u52A8\u540C\u6B65\u5230\u8FD9\u91CC\u3002"},tunnel:{modes:{offLabel:"\u5173\u95ED \xB7 \u4EC5\u672C\u673A\u8BBF\u95EE",offDesc:"\u4E0D\u66B4\u9732\u4EFB\u4F55\u516C\u7F51\u7AEF\u53E3",quickLabel:"Quick Tunnel \xB7 \u514D\u8D26\u53F7\u79D2\u542F",quickDesc:"\u751F\u6210\u4E34\u65F6 *.trycloudflare.com \u5730\u5740",namedLabel:"Named Tunnel \xB7 \u56FA\u5B9A\u81EA\u5B9A\u4E49\u57DF\u540D",namedDesc:"\u7ED1\u5B9A\u4F60\u81EA\u5DF1\u7684 Cloudflare \u57DF\u540D",externalLabel:"External URL \xB7 \u5DF2\u6709\u81EA\u5EFA\u53CD\u4EE3",externalDesc:"\u914D\u5408 Tailscale / Nginx / Caddy \u4F7F\u7528"},protocols:{autoLabel:"Auto\uFF08\u63A8\u8350\uFF09",autoDesc:"\u4F18\u5148 QUIC\uFF0C\u53D7\u963B\u81EA\u52A8\u5207 HTTP/2",http2Label:"HTTP/2",http2Desc:"UDP \u53D7\u9650\u65F6\u76F4\u63A5\u8D70 HTTP/2",quicLabel:"QUIC",quicDesc:"\u5F3A\u5236\u4F7F\u7528 QUIC"},title:"Cloudflare \u96A7\u9053",desc:"\u65E0\u9700\u516C\u7F51 IP\uFF0C\u5C06\u8FDC\u7A0B Web \u4E0E\u624B\u673A App \u8BF7\u6C42\u5B89\u5168\u900F\u4F20\u81F3\u672C\u673A\u3002",running:"\u8FD0\u884C\u4E2D",error:"\u5F02\u5E38",closed:"\u5DF2\u5173\u95ED",ready:"\u5C31\u7EEA",modeLabel:"\u96A7\u9053\u6A21\u5F0F",tokenLabel:"Tunnel Token",hostnameLabel:"\u7ED1\u5B9A\u81EA\u5B9A\u4E49\u57DF\u540D",hostnameHint:"\u63A8\u8350\u683C\u5F0F\uFF1At3-<\u8BBE\u5907\u540D>.\u4F60\u7684\u57DF\u540D\uFF08\u591A\u8BBE\u5907\u4E0D\u51B2\u7A81\uFF0C\u4E14\u76F4\u63A5\u517C\u5BB9 Cloudflare \u514D\u8D39 *.\u57DF\u540D SSL \u8BC1\u4E66\uFF09",externalLabel:"\u5916\u90E8\u53CD\u4EE3 HTTPS \u5730\u5740",protocolLabel:"\u4F20\u8F93\u534F\u8BAE",autoStartLabel:"\u542F\u52A8 T3 Reins \u65F6\u81EA\u52A8\u62C9\u8D77\u96A7\u9053",publicUrlLabel:"\u5F53\u524D\u516C\u7F51\u5165\u53E3",cfMissing:"\u672A\u68C0\u6D4B\u5230 cloudflared",save:"\u4FDD\u5B58",stop:"\u505C\u6B62\u96A7\u9053",start:"\u542F\u52A8\u96A7\u9053",checkBin:"\u68C0\u67E5\u4E8C\u8FDB\u5236",savedToast:"\u96A7\u9053\u914D\u7F6E\u5DF2\u4FDD\u5B58",saveFailToast:"\u4FDD\u5B58\u5931\u8D25",startedToast:"\u6B63\u5728\u62C9\u8D77 Cloudflare \u96A7\u9053",startFailToast:"\u542F\u52A8\u5931\u8D25",stoppedToast:"\u96A7\u9053\u5DF2\u505C\u6B62",cfReadyToast:"cloudflared \u5DF2\u5C31\u7EEA",installFailToast:"\u5B89\u88C5\u5931\u8D25",akTitle:"Access Key \u8FDC\u7A0B\u5BC6\u94A5\u9501",akDesc:"\u8FDC\u7A0B\u57DF\u540D\u8BBF\u5BA2\u987B\u9A8C\u8BC1\u5BC6\u94A5\uFF1B\u672C\u673A 127.0.0.1 \u514D\u5BC6\u76F4\u8FDE\u3002",akProtected:"\u4FDD\u62A4\u4E2D",akDisabled:"\u672A\u5F00\u542F",akEnableLabel:"\u542F\u7528\u516C\u7F51\u8BBF\u95EE\u5BC6\u94A5\u9A8C\u8BC1",akEnvDesc:"\u5F53\u524D\u7531\u73AF\u5883\u53D8\u91CF T3_REINS_ACCESS_KEY \u63A5\u7BA1",akGeneratedLabel:"\u65B0\u751F\u6210\u7684 Access Key\uFF08\u4EC5\u663E\u793A\u4E00\u6B21\uFF09",akCustomLabel:"\u8BBE\u7F6E\u81EA\u5B9A\u4E49\u5BC6\u7801\uFF08\u81F3\u5C11 8 \u4F4D\uFF09",akCustomPlaceholder:"\u8F93\u5165\u56FA\u5B9A\u8FDC\u7A0B\u5BC6\u7801",akGenBtn:"\u968F\u673A\u751F\u6210\u5BC6\u94A5",akSaveBtn:"\u4FDD\u5B58\u81EA\u5B9A\u4E49",akClearBtn:"\u6E05\u9664",akClearTitle:"\u786E\u8BA4\u6E05\u9664 Access Key\uFF1F",akClearDesc:"\u6E05\u9664\u540E\u82E5\u96A7\u9053\u4ECD\u5F00\u542F\uFF0C\u8FDC\u7A0B\u6D4F\u89C8\u5668\u5C06\u65E0\u9700\u5BC6\u7801\u5373\u53EF\u6253\u5F00\u9762\u677F\u3002",akClearedToast:"Access Key \u5DF2\u6E05\u9664",akGenToast:"\u5DF2\u751F\u6210\u5E76\u542F\u7528 Access Key",akCustomToast:"\u81EA\u5B9A\u4E49\u5BC6\u94A5\u5DF2\u542F\u7528",akToggleOn:"Access Key \u9501\u5DF2\u5F00\u542F",akToggleOff:"Access Key \u9501\u5DF2\u5173\u95ED",mobileTitle:"\u624B\u673A\u7AEF\u76F4\u8FDE\u914D\u5BF9",mobileDesc:"\u4E3A iOS / Android \u79FB\u52A8\u7AEF\u751F\u6210\u4E00\u6B21\u6027\u76F4\u8FDE\u914D\u5BF9\u94FE\u63A5\u3002",mobileLabel:"\u8BBE\u5907\u5907\u6CE8\u540D",mobilePairUrl:"\u914D\u5BF9 URL",mobileNeedTunnel:"\u9700\u5148\u542F\u52A8\u516C\u7F51\u96A7\u9053",mobileGenBtn:"\u751F\u6210\u624B\u673A\u914D\u5BF9\u7801",mobileGenToast:"\u5DF2\u751F\u6210\u624B\u673A\u7AEF\u914D\u5BF9\u94FE\u63A5",mobileFailToast:"\u751F\u6210\u5931\u8D25",guideTitle:"\u96A7\u9053\u914D\u7F6E\u56FE\u6587\u6307\u5F15",guideDesc:"\u9009\u597D\u6A21\u5F0F\u540E\u5BF9\u7167\u771F\u5B9E\u622A\u56FE\u64CD\u4F5C\u5373\u53EF\u3002",guideModesAria:"\u96A7\u9053\u6559\u7A0B\u6A21\u5F0F",guideQuick:"Quick \u96F6\u914D\u7F6E",guideNamed:"Named \u56FA\u5B9A\u57DF\u540D",guideAi:"AI \u81EA\u52A8\u914D\u7F6E",qStep1:"\u5F00\u542F\u8BBF\u95EE\u5BC6\u94A5",qStep1Cue:"\u516C\u7F51\u7A7F\u900F\u524D\u5148\u70B9\u51FB\u53F3\u4FA7\u300C\u968F\u673A\u751F\u6210\u5BC6\u94A5\u300D\u5E76\u5F00\u542F\u9501\u5C4F\u4FDD\u62A4",qStep2:"\u9009\u62E9 Quick \u542F\u52A8",qStep2Cue:"\u6A21\u5F0F\u9009 Quick Tunnel \u2192 \u4FDD\u5B58\u5E76\u70B9\u51FB\u300C\u542F\u52A8\u96A7\u9053\u300D\uFF0C\u590D\u5236\u4E0A\u65B9\u516C\u7F51\u94FE\u63A5",nStep1:"Cloudflare \u5EFA\u96A7\u9053",nStep1Cue:"\u5728 Cloudflare Zero Trust \u521B\u5EFA\u96A7\u9053\u3001\u590D\u5236 Token \u5E76\u5C06 Public Hostname \u6307\u5411 127.0.0.1:18789",nStep1Btn:"\u6253\u5F00 Cloudflare \u2197",nStep2:"\u586B\u5165\u5E76\u540E\u53F0\u4FDD\u6D3B",nStep2Cue:"\u56DE\u5230\u672C\u9875\u6A21\u5F0F\u9009 Named Tunnel\uFF0C\u7C98\u8D34 Token \u4E0E\u57DF\u540D\u540E\u70B9\u51FB\u300C\u542F\u52A8\u96A7\u9053\u300D",aStep1:"\u4E00\u952E\u8BA9 AI \u914D\u7F6E",aStep1Cue:"\u590D\u5236\u4E0B\u65B9\u6307\u4EE4\u4EA4\u7ED9\u4EFB\u610F AI Agent\uFF0C\u53EA\u9700\u5728\u6D4F\u89C8\u5668\u6388\u6743\u4E00\u6B21\u57DF\u540D\u5373\u53EF\u8DD1\u901A",aStep1Btn:"\u67E5\u770B\u5E76\u590D\u5236 AI \u6307\u4EE4",promptModalTitle:"Cloudflare \u4E00\u952E AI \u914D\u7F6E\u6307\u4EE4",promptModalDesc:"\u590D\u5236\u540E\u53D1\u7ED9 Antigravity / Claude Code / Codex \u5373\u53EF\u81EA\u52A8\u8DD1\u901A\u3002",promptCopied:"\u5DF2\u590D\u5236 AI \u914D\u7F6E\u6307\u4EE4"},entries:{guideTitle:"SuperAgent \u591A\u6E20\u9053\u63A5\u5165\u5F15\u5BFC",guideDesc:"T3 Reins \u652F\u6301\u5C06\u98DE\u4E66\u3001Webhook\uFF08CI/\u544A\u8B66\uFF09\u3001Telegram\u3001Slack \u7B49\u591A\u8DEF\u8F93\u5165\u7EDF\u4E00\u8DEF\u7531\u81F3\u672C\u5730 T3 Code \u8C03\u5EA6\u6267\u884C\u3002",channelSwitchAria:"\u63A5\u5165\u6E20\u9053\u6559\u7A0B\u5207\u6362",channels:{feishu:"\u98DE\u4E66 / Lark",webhook:"Webhook (CI/\u544A\u8B66)",bots:"Telegram / Slack"},aiPromptBtn:"AI \u534F\u52A9\u6307\u4EE4",copyPermsBtn:"\u4E00\u952E\u590D\u5236\u98DE\u4E66\u6743\u9650 JSON",copiedPerms:"\u5DF2\u590D\u5236\u98DE\u4E66\u6743\u9650 JSON",fStep1:"\u521B\u5EFA\u673A\u5668\u4EBA",fStep1Cue:"\u98DE\u4E66\u5F00\u653E\u5E73\u53F0\u521B\u5EFA\u300C\u4F01\u4E1A\u81EA\u5EFA\u5E94\u7528\u300D\u5E76\u5F00\u542F\u673A\u5668\u4EBA\uFF0C\u5728\u51ED\u8BC1\u9875\u590D\u5236 App ID \u4E0E App Secret",fStep1Btn:"\u6253\u5F00\u98DE\u4E66\u5F00\u653E\u5E73\u53F0 \u2197",fStep2:"\u5728\u672C\u9875\u542F\u52A8",fStep2Cue:"\u5728\u4E0B\u65B9\u300C\u65B0\u5EFA\u63A5\u5165\u70B9\u300D\u9009\u98DE\u4E66/Lark\u3001\u5BFC\u5165\u6743\u9650\u540E\u5148\u70B9\u51FB\u300C\u542F\u52A8\u300D\uFF0C\u7B49\u72B6\u6001\u53D8\u4E3A\u5728\u7EBF\u957F\u8FDE\u63A5",fStep2Btn:"\u9884\u89C8\u6743\u9650 JSON",fStep3:"\u5F00\u542F\u957F\u8FDE\u63A5\u4E8B\u4EF6",fStep3Cue:"\u56DE\u5230\u98DE\u4E66\u300C\u4E8B\u4EF6\u4E0E\u56DE\u8C03\u300D\u2192 \u9009\u300C\u4F7F\u7528\u957F\u8FDE\u63A5\u63A5\u6536\u4E8B\u4EF6\u300D\u2192 \u4FDD\u5B58\u5E76\u6DFB\u52A0\u4EE5\u4E0B\u4E24\u9879\u8BA2\u9605",wStep1:"\u521B\u5EFA Webhook \u63A5\u5165\u70B9",wStep1Cue:"\u5728\u4E0B\u65B9\u9009 Generic Webhook\uFF0C\u914D\u7F6E\u6392\u67E5\u6307\u4EE4\u6A21\u677F\u4E0E\u81EA\u6CBB\u7EA7\u522B\uFF08analyze / hitl / auto\uFF09\u540E\u751F\u6210 Bearer Secret",wStep2:"\u5BF9\u63A5 GitHub Actions / Sentry",wStep2Cue:"\u5411\u751F\u6210\u7684 /api/hooks/entry/:id POST JSON \u8D1F\u8F7D\uFF0C\u7CFB\u7EDF\u81EA\u52A8\u9694\u79BB\u5916\u90E8\u8F93\u5165\u5E76\u89E6\u53D1\u5BF9\u5E94\u5F15\u64CE\u5206\u6790\u4FEE\u590D",wViewExampleBtn:"\u67E5\u770B curl \u8C03\u7528\u793A\u4F8B",bStep1:"\u914D\u7F6E Telegram Bot",bStep1Cue:"\u9009\u62E9 Telegram Bot \u63A5\u5165\u7C7B\u578B\uFF0C\u586B\u5165 BotFather Token \u4E0E Allowed Chat IDs \u767D\u540D\u5355\u5373\u53EF\u6302\u8F7D\u5165\u53E3",bStep2:"\u914D\u7F6E Slack App",bStep2Cue:"\u9009\u62E9 Slack App \u63A5\u5165\u7C7B\u578B\uFF0C\u586B\u5165 Bot Token \u4E0E Signing Secret \u540E\u5C06\u9891\u9053\u4E8B\u4EF6\u8DEF\u7531\u5230\u6307\u5B9A\u5DE5\u4F5C\u533A",newTitle:"\u65B0\u5EFA SuperAgent \u63A5\u5165\u70B9",newDesc:"\u6309 Schema \u6302\u8F7D\u98DE\u4E66\u3001\u901A\u7528 Webhook\uFF08CI/\u544A\u8B66\uFF09\u3001Telegram \u6216 Slack \u7B49\u89E6\u53D1\u6E20\u9053\u3002",kindLabel:"\u63A5\u5165\u70B9\u7C7B\u578B",nameLabel:"\u663E\u793A\u540D\u79F0",namePlaceholder:"\u4F8B\u5982\uFF1A\u56E2\u961F\u7814\u53D1\u52A9\u624B / GitHub CI \u81EA\u52A8\u6392\u67E5",projectLabel:"\u9ED8\u8BA4\u7ED1\u5B9A\u9879\u76EE",projectAuto:"\u81EA\u52A8\u5339\u914D\u9996\u4E2A\u9879\u76EE",providerLabel:"\u9ED8\u8BA4 Agent Harness",providerAuto:"\u81EA\u52A8\u9009\u62E9\u5C31\u7EEA\u5F15\u64CE",modelLabel:"\u9ED8\u8BA4\u6A21\u578B",modelOptional:!0,modelPlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u5F15\u64CE\u9ED8\u8BA4\u6A21\u578B",webhookSecretLabel:"Webhook Bearer Secret\uFF08\u4EC5\u663E\u793A\u4E00\u6B21\uFF09",secretNote:"\u654F\u611F\u51ED\u636E\u81EA\u52A8\u8131\u654F\u5B58\u50A8",createBtn:"\u521B\u5EFA\u63A5\u5165\u70B9",createdToast:"\u63A5\u5165\u70B9\u521B\u5EFA\u6210\u529F",createFailToast:"\u521B\u5EFA\u5931\u8D25",listTitle:"\u5DF2\u914D\u7F6E\u63A5\u5165\u70B9",listDesc:"\u7EDF\u4E00\u7BA1\u7406\u6240\u6709\u5728\u7EBF\u6D88\u606F\u4E0E\u4E8B\u4EF6\u63A5\u5165\u70B9\uFF0C\u652F\u6301\u8DEF\u7531\u6F14\u7EC3\u4E0E\u6295\u9012\u8FFD\u8E2A\u3002",emptyTitle:"\u8FD8\u6CA1\u6709\u63A5\u5165\u70B9",emptyText:"\u5728\u5DE6\u4FA7\u9009\u62E9\u4EFB\u610F\u6E20\u9053\u7C7B\u578B\u521B\u5EFA\u540E\uFF0C\u5373\u53EF\u5728\u6B64\u7EDF\u4E00\u542F\u505C\u4E0E\u6A21\u62DF\u68C0\u67E5\u3002",stop:"\u505C\u6B62",start:"\u542F\u52A8",stoppedToast:"\u63A5\u5165\u70B9\u5DF2\u505C\u6B62",startedToast:"\u63A5\u5165\u70B9\u5DF2\u542F\u52A8",inspectBtn:"\u68C0\u67E5 / \u6A21\u62DF",deleteBtn:"\u5220\u9664",deleteTitle:"\u5220\u9664\u6B64\u63A5\u5165\u70B9\uFF1F",deleteDescPrefix:"\u786E\u5B9A\u5220\u9664\u300C",deleteDescSuffix:"\u300D\u5417\uFF1F\u5220\u9664\u540E\u5BF9\u5E94\u7684\u957F\u8FDE\u63A5\u4E0E Webhook \u5730\u5740\u5C06\u7ACB\u5373\u5931\u6548\u3002",deletedToast:"\u5DF2\u5220\u9664\u63A5\u5165\u70B9",confirmDelete:"\u786E\u8BA4\u5220\u9664",inspectPrefix:"\u63A5\u5165\u70B9\u68C0\u67E5 \xB7 ",inspectDesc:"\u6F14\u7EC3\u6307\u4EE4\u8DEF\u7531\u8BA1\u5212\u3001\u5361\u7247\u7ED3\u6784\u4E0E\u6700\u8FD1\u89E6\u53D1\u6295\u9012\u8BB0\u5F55\u3002",simPlaceholder:"/reins help",runSimBtn:"\u8FD0\u884C\u6A21\u62DF",permsModalTitle:"\u98DE\u4E66\u6743\u9650 JSON \u4E0E\u6307\u4EE4\u901F\u67E5",permsModalDesc:"\u5728\u98DE\u4E66\u300C\u6743\u9650\u7BA1\u7406 \u2192 \u6279\u91CF\u5BFC\u5165/\u5BFC\u51FA\u6743\u9650\u300D\u4E00\u952E\u7C98\u8D34\u4F7F\u7528\u3002",webhookModalTitle:"Webhook \u8C03\u7528\u4E0E\u9694\u79BB\u793A\u4F8B",webhookModalDesc:"\u5916\u90E8\u8D1F\u8F7D\u4F1A\u88AB\u81EA\u52A8\u5305\u88F9\u5728 <EXTERNAL_MATERIALS> \u4E2D\uFF0C\u786E\u4FDD\u6307\u4EE4\u8FB9\u754C\u5B89\u5168\u3002",promptModalTitle:"\u98DE\u4E66\u914D\u7F6E AI \u534F\u52A9\u6307\u4EE4",promptModalDesc:"\u590D\u5236\u540E\u4EA4\u7ED9\u4EFB\u610F Coding Agent \u81EA\u52A8\u6838\u5BF9\u63A5\u5165\u70B9\u3002",copiedPrompt:"\u5DF2\u590D\u5236\u98DE\u4E66 AI \u534F\u52A9\u6307\u4EE4"},doctor:{healthTitle:"\u7EC4\u4EF6\u5065\u5EB7\u8BCA\u65AD",healthDesc:"\u5B9E\u65F6\u68C0\u67E5\u672C\u5730\u7F51\u5173\u3001T3 Code WS RPC\u3001\u516C\u7F51\u96A7\u9053\u3001\u5BC6\u94A5\u9501\u4E0E\u591A\u6E20\u9053\u63A5\u5165\u70B9\u3002",recheck:"\u91CD\u65B0\u68C0\u6D4B",recheckToast:"\u8BCA\u65AD\u5DF2\u5237\u65B0",proxyLabel:"\u672C\u5730\u7F51\u5173\u5730\u5740",proxyOnline:"\u5728\u7EBF\u76D1\u542C",rpcLabel:"T3 Code WS RPC",rpcMissing:"\u672A\u53D1\u73B0",rpcConnected:"\u5DF2\u8FDE\u63A5",rpcDisconnected:"\u672A\u8FDE\u63A5",tunnelLabel:"Cloudflare \u96A7\u9053",tunnelLocalOnly:"\u4EC5\u672C\u5730\u8BBF\u95EE",akEntriesLabel:"\u5BC6\u94A5\u9501 & \u5728\u7EBF\u63A5\u5165\u70B9",onlinePrefix:"\u5728\u7EBF\u63A5\u5165\u70B9 ",akOn:"Access Key \u5DF2\u5F00\u542F",akOff:"Access Key \u672A\u5F00\u542F",daemonTitle:"\u7CFB\u7EDF\u5E38\u9A7B\u5B88\u62A4\u670D\u52A1",daemonDesc:"\u6CE8\u518C\u4E3A macOS launchd / Linux systemd / Windows \u8BA1\u5212\u4EFB\u52A1\uFF0C\u5F00\u673A\u81EA\u542F\u3001\u5D29\u6E83\u81EA\u52A8\u62C9\u8D77\u3002",svcRunning:"\u8FD0\u884C\u4E2D",svcInstalled:"\u5DF2\u5B89\u88C5\u672A\u8FD0\u884C",svcUninstalled:"\u672A\u5B89\u88C5",svcManager:"\u670D\u52A1\u7BA1\u7406\u5668",svcPid:"\u8FDB\u7A0B PID",svcCli:"\u5168\u5C40 CLI",svcCliMissing:"\u672A\u94FE\u63A5",installBtn:"\u5B89\u88C5\u5E76\u542F\u7528\u5F00\u673A\u5E38\u9A7B",restartBtn:"\u91CD\u542F\u670D\u52A1",logsBtn:"\u5237\u65B0\u65E5\u5FD7",uninstallBtn:"\u5378\u8F7D\u670D\u52A1",uninstallTitle:"\u505C\u6B62\u5E76\u5378\u8F7D\u540E\u53F0\u5E38\u9A7B\u670D\u52A1\uFF1F",uninstallDesc:"\u5378\u8F7D\u540E T3 Reins \u5C06\u4E0D\u4F1A\u5728\u5F00\u673A\u65F6\u81EA\u52A8\u8FD0\u884C\u3002",uninstallConfirm:"\u786E\u8BA4\u5378\u8F7D",installToast:"\u5DF2\u6CE8\u518C\u5F00\u673A\u5E38\u9A7B\u670D\u52A1",restartToast:"\u6B63\u5728\u91CD\u542F\u540E\u53F0\u670D\u52A1",uninstallToast:"\u5DF2\u505C\u6B62\u5E76\u5378\u8F7D\u5E38\u9A7B\u670D\u52A1",logsCopied:"\u65E5\u5FD7\u5DF2\u590D\u5236",logsUpdated:"\u8FD0\u884C\u65E5\u5FD7\u5DF2\u5237\u65B0",logsInit:"\u70B9\u51FB\u300C\u5237\u65B0\u65E5\u5FD7\u300D\u52A0\u8F7D\u540E\u53F0\u8F93\u51FA..."}},en:{brandRole:"SuperAgent",light:"Light",dark:"Dark",openT3:"Open T3 Code \u2197",syncError:"Failed to sync state",loadProblem:"Failed to load status: ",pills:{t3Connected:"T3 Code: Connected",t3Pending:"T3 Code: Needs Pairing",t3Missing:"T3 Code: Not Found",tunnelOnline:"Tunnel: Live",tunnelPrefix:"Tunnel: ",tunnelOff:"off",akOn:"Access Key: On",akOff:"Access Key: Off",svcRunning:"Daemon: Running",svcStopped:"Daemon: Stopped"},tabs:{bind:"1. Connect T3 Code",tunnel:"2. Tunnel & Auth",entries:"3. Entry Points",doctor:"4. Daemon & Doctor"},login:{title:"Unlock Remote Access",desc:"Enter the Access Key configured on this T3 Reins host to open T3 Code.",gateBadge:"T3 Reins Remote Gate",disabledBadge:"Access Key Disabled",label:"Access Key",emptyErr:"Please enter your Access Key",invalidErr:"Invalid Access Key",submit:"Verify & Enter T3 Code",okToast:"Verified, redirecting to T3 Code",failToast:"Verification failed",footLeft:"SuperAgent Remote Gateway",footLink:"Control Plane \u2192"},guide:{zoomHint:"Click to expand",zoomAria:"Expand screenshot: ",switchAria:"Guide steps"},connect:{statusTitle:"T3 Code Runtime Connection",statusDesc:"Discovers ~/.t3/userdata read-only and orchestrates workspaces over WS RPC without modifying T3 Code.",probingPhases:["Probing local runtime","Connecting WS RPC"],connected:"Connected",pendingPair:"Needs Pairing",notFound:"Not Found",endpointLabel:"Active Endpoint",noInstance:"No running local T3 Code instance detected",versionPid:"Version / PID",authState:"Authorization",paired:"Paired",unpaired:"Not Paired",hintPrefix:"Note: ",wsSynced:"WS RPC live sync active",refresh:"Refresh",clearCreds:"Clear Credentials",clearTitle:"Clear saved pairing credentials?",clearDesc:"You will need a fresh pairing link from T3 Code before tunnels or entry points can dispatch runs.",confirmClear:"Clear Credentials",cancel:"Cancel",clearedToast:"Cleared T3 Code pairing credentials",pairTitle:"Pair Local T3 Code",pairDesc:"Paste a one-time pairing URL once to authorize remote tunnels and SuperAgent entry points.",pairLabel:"Pairing URL or Token",pairEmptyToast:"Paste a pairing URL or token first",pairOkToast:"Paired with local T3 Code",pairFailToast:"Pairing failed",manualOriginLabel:"Override T3 Code Origin",manualOriginDesc:"Auto-discovery works by default; toggle only for custom ports",originLabel:"T3 Code Origin",credsNote:"Credentials stay local in ~/.t3-reins",pairSubmit:"Pair & Connect",guideTitle:"2-Step Pairing Guide",guideDesc:"Follow the real captures below to grab your pairing link in seconds.",guideStep1:"Copy Pairing Link",guideStep1Cue:"Open T3 Code \u2192 Settings \u2192 Sharing & access \u2192 Create pairing link",guideStep1Alt:"Real screenshot of T3 Code Sharing & access settings",guideStep1Action:"Open T3 Code Settings \u2197",guideStep2:"Paste & Connect",guideStep2Cue:'Paste the link into "Pairing URL or Token" above and click Pair & Connect',guideStep2Alt:"Screenshot of pairing card in T3 Reins",syncedTitle:"Synced Workspaces & Harnesses",syncedDesc:"Any entry point can dispatch tasks to these workspaces and agent harnesses.",emptyTitle:"No synced workspaces or harnesses yet",emptyText:"Start local T3 Code and complete pairing above to sync projects and providers."},tunnel:{modes:{offLabel:"Off \xB7 Localhost Only",offDesc:"Do not expose any public endpoint",quickLabel:"Quick Tunnel \xB7 Zero Config",quickDesc:"Spin up a temporary *.trycloudflare.com URL",namedLabel:"Named Tunnel \xB7 Custom Domain",namedDesc:"Bind your own permanent Cloudflare domain",externalLabel:"External URL \xB7 Self-Managed Proxy",externalDesc:"Use existing Tailscale Funnel / Nginx / Caddy"},protocols:{autoLabel:"Auto (Recommended)",autoDesc:"Prefer QUIC with automatic HTTP/2 fallback",http2Label:"HTTP/2",http2Desc:"Use HTTP/2 directly when UDP is blocked",quicLabel:"QUIC",quicDesc:"Force QUIC transport"},title:"Cloudflare Tunnel",desc:"Expose local T3 Code cleanly for remote browsers and mobile apps without opening firewall ports.",running:"Running",error:"Error",closed:"Off",ready:"Ready",modeLabel:"Tunnel Mode",tokenLabel:"Tunnel Token",hostnameLabel:"Custom Hostname",hostnameHint:"Recommended: t3-<device>.your-domain.com (avoids multi-device collisions & works with free Cloudflare *.domain SSL)",externalLabel:"External HTTPS URL",protocolLabel:"Transport Protocol",autoStartLabel:"Auto-start tunnel when T3 Reins boots",publicUrlLabel:"Active Public URL",cfMissing:"cloudflared not installed",save:"Save",stop:"Stop Tunnel",start:"Start Tunnel",checkBin:"Check Binary",savedToast:"Tunnel configuration saved",saveFailToast:"Failed to save config",startedToast:"Starting Cloudflare tunnel",startFailToast:"Failed to start tunnel",stoppedToast:"Tunnel stopped",cfReadyToast:"cloudflared is ready",installFailToast:"Install check failed",akTitle:"Access Key Gate",akDesc:"Remote visitors must unlock with this key; 127.0.0.1 bypasses the lock.",akProtected:"Protected",akDisabled:"Off",akEnableLabel:"Require Access Key on public routes",akEnvDesc:"Managed via T3_REINS_ACCESS_KEY env override",akGeneratedLabel:"Generated Access Key (shown once)",akCustomLabel:"Custom Password (min 8 chars)",akCustomPlaceholder:"Enter custom remote password",akGenBtn:"Generate Random Key",akSaveBtn:"Save Custom",akClearBtn:"Clear",akClearTitle:"Clear Access Key?",akClearDesc:"If a public tunnel stays active, remote browsers can open the console without a key.",akClearedToast:"Access Key cleared",akGenToast:"Access Key generated & enabled",akCustomToast:"Custom Access Key enabled",akToggleOn:"Access Key gate enabled",akToggleOff:"Access Key gate disabled",mobileTitle:"Mobile Direct Pairing",mobileDesc:"Issue a one-time pairing link for iOS / Android DPoP clients.",mobileLabel:"Device Label",mobilePairUrl:"Pairing URL",mobileNeedTunnel:"Start a public tunnel first",mobileGenBtn:"Generate Mobile Link",mobileGenToast:"Generated mobile pairing link",mobileFailToast:"Failed to generate link",guideTitle:"Visual Tunnel Setup Guide",guideDesc:"Pick a mode and follow the real screenshots step by step.",guideModesAria:"Tunnel guide mode",guideQuick:"Quick Setup",guideNamed:"Custom Domain",guideAi:"AI Auto-Setup",qStep1:"Enable Access Key",qStep1Cue:"Generate an Access Key on the right card before opening a public tunnel",qStep2:"Launch Quick Tunnel",qStep2Cue:"Select Quick Tunnel -> Save -> Start Tunnel, then copy the generated HTTPS link",nStep1:"Create Cloudflare Tunnel",nStep1Cue:"In Cloudflare Zero Trust create a Cloudflared tunnel, copy token, and route HTTP to 127.0.0.1:18789",nStep1Btn:"Open Zero Trust \u2197",nStep2:"Save & Keep Alive",nStep2Cue:"Pick Named Tunnel in this card, paste your token & domain, and click Start Tunnel",aStep1:"1-Click AI Setup",aStep1Cue:"Copy the prompt below to any coding agent to configure cloudflared and DNS automatically",aStep1Btn:"Open AI Setup Prompt",promptModalTitle:"Cloudflare AI Setup Prompt",promptModalDesc:"Paste into Antigravity / Claude Code / Codex to automate setup.",promptCopied:"Copied AI setup prompt"},entries:{guideTitle:"SuperAgent Multi-Channel Entry Guide",guideDesc:"Route Feishu/Lark, CI/Alert Webhooks, Telegram, and Slack events into local T3 Code workspaces.",channelSwitchAria:"Entry channel guide",channels:{feishu:"Feishu / Lark",webhook:"Webhook (CI / Alerts)",bots:"Telegram / Slack"},aiPromptBtn:"AI Setup Prompt",copyPermsBtn:"Copy Feishu Scopes JSON",copiedPerms:"Copied Feishu scopes JSON",fStep1:"Create Bot App",fStep1Cue:"Create an enterprise app in Feishu/Lark Open Platform, enable Bot capability, and copy App ID & Secret",fStep1Btn:"Open Developer Console \u2197",fStep2:"Create & Start Here",fStep2Cue:"Create a Feishu entry below, import the permissions JSON in console, and click Start until connected",fStep2Btn:"View Scopes JSON",fStep3:"Enable Persistent Events",fStep3Cue:"In Events & Callbacks select Persistent connection, Save, and subscribe to these two keys",wStep1:"Create Webhook Entry",wStep1Cue:"Choose Generic Webhook below, configure template + autonomy (analyze / hitl / auto), and save the Bearer secret",wStep2:"Wire GitHub / Sentry",wStep2Cue:"POST JSON payloads to /api/hooks/entry/:id; external data is isolated inside <EXTERNAL_MATERIALS>",wViewExampleBtn:"View curl Example",bStep1:"Configure Telegram Bot",bStep1Cue:"Select Telegram Bot below, paste your BotFather token and Allowed Chat IDs to bind rooms to workspaces",bStep2:"Configure Slack App",bStep2Cue:"Select Slack App below, enter Bot Token & Signing Secret to route channel mentions to your agent",newTitle:"Create SuperAgent Entry Point",newDesc:"Attach Feishu/Lark, Generic Webhook (CI/Alerts), Telegram, or Slack triggers via schema.",kindLabel:"Channel Type",nameLabel:"Display Name",namePlaceholder:"e.g. Team Eng Bot / GitHub CI Auto-Triage",projectLabel:"Default Workspace",projectAuto:"Auto-match first project",providerLabel:"Default Agent Harness",providerAuto:"Auto-pick ready harness",modelLabel:"Default Model",modelOptional:!0,modelPlaceholder:"Leave blank for harness default",webhookSecretLabel:"Webhook Bearer Secret (shown once)",secretNote:"Secrets are redacted on storage",createBtn:"Create Entry Point",createdToast:"Entry point created",createFailToast:"Failed to create entry point",listTitle:"Configured Entry Points",listDesc:"Start, stop, inspect triggers, or dry-run Card 2.0 dispatch plans across all channels.",emptyTitle:"No entry points yet",emptyText:"Create a Feishu bot, Webhook, Telegram, or Slack channel on the left to begin.",stop:"Stop",start:"Start",stoppedToast:"Entry point stopped",startedToast:"Entry point started",inspectBtn:"Inspect / Simulate",deleteBtn:"Delete",deleteTitle:"Delete this entry point?",deleteDescPrefix:'Delete "',deleteDescSuffix:'"? Its active connection and webhook URL will stop accepting events immediately.',deletedToast:"Entry point deleted",confirmDelete:"Delete",inspectPrefix:"Inspector \xB7 ",inspectDesc:"Dry-run routing plans, Card 2.0 payloads, and recent triggers.",simPlaceholder:"/reins help",runSimBtn:"Run Simulate",permsModalTitle:"Feishu Scopes JSON & Command Cheatsheet",permsModalDesc:"Paste under Permissions -> Batch Import in Feishu/Lark Open Platform.",webhookModalTitle:"Webhook Payload & Security Example",webhookModalDesc:"Incoming JSON is wrapped inside <EXTERNAL_MATERIALS> before dispatching to an agent.",promptModalTitle:"Feishu AI Setup Prompt",promptModalDesc:"Hand to any coding agent to verify scopes and persistent connection.",copiedPrompt:"Copied Feishu AI setup prompt"},doctor:{healthTitle:"System Diagnostics",healthDesc:"Live checks across local proxy, T3 Code WS RPC, Cloudflare tunnel, Access Key, and entry points.",recheck:"Re-check",recheckToast:"Diagnostics refreshed",proxyLabel:"Local Gateway",proxyOnline:"Listening",rpcLabel:"T3 Code WS RPC",rpcMissing:"Not Found",rpcConnected:"Connected",rpcDisconnected:"Disconnected",tunnelLabel:"Cloudflare Tunnel",tunnelLocalOnly:"Localhost Only",akEntriesLabel:"Access Key & Entries",onlinePrefix:"Active entries ",akOn:"Access Key On",akOff:"Access Key Off",daemonTitle:"Background System Daemon",daemonDesc:"Runs as macOS launchd, Linux systemd user unit, or Windows Scheduled Task with auto-start and crash recovery.",svcRunning:"Running",svcInstalled:"Installed (Stopped)",svcUninstalled:"Not Installed",svcManager:"Service Manager",svcPid:"Process PID",svcCli:"Global CLI",svcCliMissing:"Not linked",installBtn:"Install & Enable Auto-Start",restartBtn:"Restart Daemon",logsBtn:"Refresh Logs",uninstallBtn:"Uninstall",uninstallTitle:"Stop & uninstall background daemon?",uninstallDesc:"T3 Reins will no longer auto-start on login.",uninstallConfirm:"Uninstall",installToast:"Background daemon installed",restartToast:"Restarting daemon...",uninstallToast:"Daemon stopped and uninstalled",logsCopied:"Logs copied",logsUpdated:"Logs refreshed",logsInit:'Click "Refresh Logs" to inspect daemon stdout/stderr...'}}};var vi=L(Ze(),1);var sa=L(Ze(),1),jt=L(P(),1);function ce({variant:e="primary",size:t="md",loading:a=!1,icon:n,iconRight:l,children:i,className:u,disabled:c,onClick:o,onPointerEnter:s,type:g="button",ref:b,...d}){let m=typeof i=="string"?i:void 0,v=i!=null&&i!==!1&&i!=="",x=!v&&!!(n||l),T=h1.includes(e)?e:"primary",f=v1.includes(t)?t:"md",r=(0,sa.useRef)(null),p=(0,sa.useRef)(0),[h,_]=(0,sa.useState)(!1);(0,sa.useEffect)(()=>_(!0),[]);let z=m??"label",N=a&&n?"spinner":oh(n),S=oh(l),A=`${z}|${N}|${S}`,k=(0,sa.useRef)(A);return(0,sa.useLayoutEffect)(()=>{let D=r.current;if(!D)return;let Q=D.getBoundingClientRect().width,I=p.current,Ce=k.current!==A;p.current=Q,k.current=A,!(!Ce||!I||Math.abs(I-Q)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||D.animate([{width:`${I}px`},{width:`${Q}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,jt.jsxs)(jt.Fragment,{children:[(0,jt.jsx)("style",{href:"ui-button-clean",precedence:"default",children:_1}),(0,jt.jsxs)("button",{type:g,className:["ui-buttonc",u].filter(Boolean).join(" "),"data-variant":T,"data-size":f,"data-loading":a||void 0,"data-icon-only":x||void 0,"data-icon-left":!x&&!!n||void 0,"data-icon-right":!x&&!!l||void 0,"data-ready":h||void 0,ref:D=>{r.current=D,typeof b=="function"?b(D):b&&(b.current=D)},disabled:c,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:D=>{if(a){D.preventDefault();return}o?.(D)},onPointerEnter:D=>{let Q=D.currentTarget.querySelector(".ui-buttonc__label");Q&&m&&!d.title&&(Q.title=Q.scrollWidth>Q.clientWidth+1?m:""),s?.(D)},...d,children:[n&&(0,jt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:ch,children:a?(0,jt.jsx)(b1,{}):n},`icon-${N}`),v&&(0,jt.jsx)("span",{className:"ui-buttonc__label","data-text":m,dir:"auto",children:i},`label-${z}`),l&&(0,jt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:ch,children:l},`icon-right-${S}`)]})]})}var h1=["primary","secondary","ghost","destructive"],v1=["sm","md","lg"],ch=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},b1=()=>(0,jt.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,jt.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,jt.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),wd=new WeakMap,y1=1;function oh(e){if(!(0,sa.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return wd.has(t)||wd.set(t,y1++),wd.get(t)}var _1=`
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
`;var ke=L(Ze(),1),Te=L(P(),1);function cn({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:l,description:i,size:u="md",width:c,initialFocus:o,contained:s,children:g,footer:b,closeOnBackdrop:d=!0,closeButton:m=!0,closeLabel:v="Close",...x}){let[T,f,r]=dh(e,t,a);return(0,Te.jsxs)(Te.Fragment,{children:[fh(n,T,f,r),(0,Te.jsx)(sh,{...x,open:T,onDismiss:()=>f(!1),title:l,description:i,size:u,width:c,initialFocus:o,contained:s,closeOnBackdrop:d,opener:r,close:m?{label:v,onClick:()=>f(!1)}:void 0,footer:b,children:g})]})}function jn({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:l,description:i,size:u="sm",width:c,initialFocus:o,contained:s,children:g,confirmLabel:b="Confirm",cancelLabel:d="Cancel",onConfirm:m,onCancel:v,danger:x,...T}){let[f,r,p]=dh(e,t,a),[h,_]=(0,ke.useState)(!1),z=(0,ke.useRef)(null),N=()=>{h||(v?.(),r(!1))},S=async()=>{if(h)return;let A=m?.();if(!A||typeof A.then!="function")return r(!1);_(!0);try{await A,r(!1)}catch{}finally{_(!1)}};return(0,Te.jsxs)(Te.Fragment,{children:[fh(n,f,r,p),(0,Te.jsx)(sh,{...T,alert:!0,open:f,onDismiss:N,title:l,description:i,size:u,width:c,initialFocus:o??z,contained:s,closeOnBackdrop:!1,busy:h,opener:p,footer:(0,Te.jsxs)(Te.Fragment,{children:[(0,Te.jsx)("button",{ref:z,type:"button",className:"ui-dlgc__btn",disabled:h,onClick:N,children:d}),(0,Te.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":x?"danger":"primary","data-busy":h||void 0,"aria-disabled":h||void 0,onClick:S,children:[(0,Te.jsx)("span",{className:"ui-dlgc__btn-label",children:b}),h&&(0,Te.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:g})]})}var Ed=200;function sh({open:e,onDismiss:t,title:a,description:n,size:l="md",width:i,initialFocus:u,contained:c,closeOnBackdrop:o,opener:s,alert:g,busy:b,close:d,footer:m,children:v,className:x,style:T,...f}){let r=(0,ke.useId)(),p=`${r}-title`,h=`${r}-desc`,_=(0,ke.useRef)(null),z=(0,ke.useRef)(null),N=(0,ke.useRef)(t);N.current=t;let S=(0,ke.useRef)(b);S.current=b;let A=(0,ke.useRef)(e),[k,D]=(0,ke.useState)(e),[Q,I]=(0,ke.useState)(!1),[Ce,me]=(0,ke.useState)(e);e!==Ce&&(me(e),e?(D(!0),I(!1)):k&&I(!0)),(0,ke.useEffect)(()=>{if(!Q)return;let j=window.setTimeout(()=>{D(!1),I(!1)},rh()?0:Ed);return()=>window.clearTimeout(j)},[Q]),(0,ke.useLayoutEffect)(()=>{let j=_.current;if(!k||!j)return;let fe=s.current??document.activeElement;s.current=null;let re=!c;j.open||(re?j.showModal():j.show()),re&&T1(),(re||!A.current)&&(u?.current??j.querySelector("[data-autofocus]")??Cd(j.querySelector(".ui-dlgc__body"))??Cd(j.querySelector(".ui-dlgc__foot"))??Cd(j)??z.current)?.focus({preventScroll:!0}),A.current=!1;let je=ie=>{ie.preventDefault(),S.current||N.current()},Ve=()=>{if(!j.open){if(!S.current)return N.current();re?j.showModal():j.show()}},rt=ie=>{ie.key==="Escape"&&(ie.stopPropagation(),!re&&!ie.defaultPrevented&&je(ie)),ie.key==="Tab"&&!re&&S1(ie,j)};return j.addEventListener("cancel",je),j.addEventListener("close",Ve),j.addEventListener("keydown",rt),()=>{j.removeEventListener("cancel",je),j.removeEventListener("close",Ve),j.removeEventListener("keydown",rt);let ie=j.contains(document.activeElement);j.open&&j.close(),re&&w1();let w=document.activeElement;fe?.isConnected&&(ie||!w||w===document.body)&&fe.focus({preventScroll:!0})}},[k]);let De=(0,ke.useRef)(!1),W=j=>{let fe=De.current&&j.target===j.currentTarget;if(De.current=!1,!(!fe||Q)){if(o&&!b)return N.current();rh()||z.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!k)return null;let ne=i!=null?{"--ui-dlgc-w":typeof i=="number"?`${i}px`:i}:void 0;return(0,Te.jsxs)("dialog",{...f,ref:_,className:["ui-dlgc",x].filter(Boolean).join(" "),style:T,role:g?"alertdialog":f.role,"aria-modal":c?!0:void 0,"aria-labelledby":p,"aria-describedby":go(n)?h:f["aria-describedby"],"aria-busy":b||void 0,"data-contained":c||void 0,"data-leaving":Q||void 0,onPointerDown:j=>De.current=j.target===j.currentTarget,onClick:W,children:[(0,Te.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:C1}),(0,Te.jsxs)("div",{ref:z,className:"ui-dlgc__panel","data-size":l,"data-alert":g||void 0,tabIndex:-1,style:ne,children:[(0,Te.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Te.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Te.jsx)("h2",{className:"ui-dlgc__title",id:p,children:a}),go(n)&&(0,Te.jsx)("p",{className:"ui-dlgc__desc",id:h,children:n})]}),d&&(0,Te.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":d.label,title:d.label,onClick:d.onClick,children:(0,Te.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Te.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),go(v)&&(0,Te.jsx)("div",{className:"ui-dlgc__body",children:v}),go(m)&&(0,Te.jsx)("div",{className:"ui-dlgc__foot",children:m})]})]})}function dh(e,t,a){let[n,l]=(0,ke.useState)(t??!1),i=(0,ke.useRef)(null),u=e!==void 0,c=u?e:n;return[c,s=>{s!==c&&(u||l(s),a?.(s))},i]}function fh(e,t,a,n){return(0,ke.isValidElement)(e)?(0,ke.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:l=>{e.props.onClick?.(l),!l.defaultPrevented&&(n.current=l.currentTarget,a(!0))}}):null}var go=e=>e!=null&&typeof e!="boolean"&&e!=="",rh=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,x1="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",gh=e=>e?[...e.querySelectorAll(x1)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],Cd=e=>gh(e)[0]??null;function S1(e,t){let a=gh(t);if(!a.length)return e.preventDefault();let n=a[0],l=a[a.length-1],i=document.activeElement,u=!i||!a.includes(i);e.shiftKey&&(i===n||u)?(e.preventDefault(),l.focus()):!e.shiftKey&&(i===l||u)&&(e.preventDefault(),n.focus())}var Nd=0,_u=null;function T1(){if(Nd++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;_u={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function w1(){if(--Nd>0||!_u)return;Nd=0;let e=document.documentElement;e.style.overflow=_u.overflow,e.style.scrollbarGutter=_u.gutter,_u=null}var C1=`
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
`;var ph=L(Ze(),1),kt=L(P(),1);function po({title:e,text:t,action:a,icon:n=A1,bare:l,tall:i,className:u,...c}){return(0,kt.jsxs)(kt.Fragment,{children:[(0,kt.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:O1}),(0,kt.jsxs)("div",{className:["ui-estc",u].filter(Boolean).join(" "),"data-bare":l||void 0,"data-tall":i||void 0,...c,children:[n!=null&&n!==!1&&(0,kt.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,kt.jsx)(N1,{icon:n})}),(0,kt.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,kt.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,kt.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var E1=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function N1({icon:e}){return E1(e)?(0,kt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],l)=>(0,ph.createElement)(t,{...n,key:String(a??l),..."strokeWidth"in n?{strokeWidth:z1}:null}))}):(0,kt.jsx)(kt.Fragment,{children:e})}var z1=1.9,zd={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},A1=[["path",{d:"M8 17H16",...zd}],["path",{d:"M8 13H12",...zd}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...zd}]],O1=`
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
`;var mh=L(Ze(),1),da=L(P(),1);function xu({label:e,description:t,placement:a="start",size:n="md",className:l,id:i,disabled:u,ref:c,"aria-describedby":o,...s}){let g=(0,mh.useId)(),b=i??`${g}-input`,d=`${g}-desc`;return(0,da.jsxs)("div",{className:["ui-swc",l].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":n==="sm"?"sm":"md","data-disabled":u||void 0,children:[(0,da.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:k1}),(0,da.jsxs)("label",{className:"ui-swc__row",htmlFor:b,children:[(0,da.jsxs)("span",{className:"ui-swc__control",children:[(0,da.jsx)("input",{...s,ref:c,id:b,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:u,"aria-describedby":[o,t?d:null].filter(Boolean).join(" ")||void 0}),(0,da.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,da.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,da.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,da.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,da.jsx)("span",{className:"ui-swc__desc",id:d,children:t})]})]})]})}var k1=`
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
`;var fa=L(Ze(),1),ee=L(P(),1);function Xe({label:e,hint:t,error:a,prefix:n,suffix:l,size:i="md",optional:u=!1,clearable:c=!1,copyable:o=!1,counter:s=!1,onClear:g,onKeyDown:b,className:d,inputClassName:m,id:v,type:x="text",value:T,defaultValue:f,onChange:r,disabled:p,readOnly:h,maxLength:_,ref:z,"aria-describedby":N,...S}){let A=(0,fa.useId)(),k=v??`${A}-input`,D=`${A}-message`,Q=`${A}-count`,I=(0,fa.useRef)(null),[Ce,me]=(0,fa.useState)(String(f??"")),De=T!=null?String(T):Ce,W=x==="password",[ne,j]=(0,fa.useState)(!1),[fe,re]=(0,fa.useState)(!1),je=(0,fa.useRef)(0);(0,fa.useEffect)(()=>()=>window.clearTimeout(je.current),[]);let Ve=!!a||S["aria-invalid"]===!0||S["aria-invalid"]==="true",rt=mo(a)?a:mo(t)?t:null,ie=s&&typeof _=="number",w=e==null&&!S["aria-label"]&&!S["aria-labelledby"]&&typeof S.placeholder=="string"?S.placeholder:void 0;(0,fa.useEffect)(()=>{let B=I.current?.form;if(!B||T!==void 0)return;let He=()=>window.setTimeout(()=>me(I.current?.value??""));return B.addEventListener("reset",He),()=>B.removeEventListener("reset",He)},[T]);let O=c&&!p&&!h&&De.length>0,U=D1.includes(i)?i:"md",F=()=>{let B=I.current;B&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(B,""),B.dispatchEvent(new Event("input",{bubbles:!0})),B.focus(),g?.())},Z=async()=>{try{await navigator.clipboard.writeText(De)}catch{I.current?.select();return}re(!0),window.clearTimeout(je.current),je.current=window.setTimeout(()=>re(!1),1600)};return(0,ee.jsxs)("div",{className:["ui-tfc",d].filter(Boolean).join(" "),"data-size":U,"data-invalid":Ve||void 0,"data-disabled":p||void 0,"data-readonly":h||void 0,children:[(0,ee.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:H1}),e!=null&&(0,ee.jsxs)("div",{className:"ui-tfc__head",children:[(0,ee.jsx)("label",{className:"ui-tfc__label",htmlFor:k,children:e}),u&&(0,ee.jsx)("span",{className:"ui-tfc__optional",children:"Optional"})]}),(0,ee.jsxs)("div",{className:"ui-tfc__box",onPointerDown:B=>{B.target===I.current||B.target.closest("button")||(B.preventDefault(),I.current?.focus())},children:[n!=null&&(0,ee.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof n=="string"?(0,ee.jsx)("span",{className:"ui-tfc__affix-text",children:n}):n}),(0,ee.jsx)("input",{...S,ref:B=>{I.current=B,typeof z=="function"?z(B):z&&(z.current=B)},id:k,className:["ui-tfc__input",m].filter(Boolean).join(" "),type:W&&ne?"text":x,value:T,defaultValue:f,disabled:p,readOnly:h,maxLength:_,"aria-label":S["aria-label"]??w,"aria-invalid":Ve||void 0,"aria-describedby":[N,rt?D:null,ie?Q:null].filter(Boolean).join(" ")||void 0,dir:S.dir??"auto","data-revealed":W?ne?"true":"false":void 0,onKeyDown:B=>{B.key==="Escape"&&O&&(B.preventDefault(),F()),b?.(B)},onChange:B=>{T===void 0&&me(B.target.value),r?.(B)}}),l!=null&&(0,ee.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:l}),O&&(0,ee.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":"Clear",tabIndex:-1,onClick:F,children:(0,ee.jsx)(R1,{})}),W&&!p&&(0,ee.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":ne?"Hide password":"Show password","aria-pressed":ne,onClick:()=>j(B=>!B),children:(0,ee.jsx)("span",{className:"ui-tfc__swap",children:ne?(0,ee.jsx)(B1,{}):(0,ee.jsx)(M1,{})},ne?"hide":"show")}),o&&(0,ee.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":fe||void 0,"aria-label":fe?"Copied":"Copy",onClick:Z,disabled:p||!De,children:(0,ee.jsx)("span",{className:"ui-tfc__swap",children:fe?(0,ee.jsx)(U1,{}):(0,ee.jsx)(L1,{})},fe?"done":"copy")}),o&&(0,ee.jsx)("span",{className:"ui-tfc__sr",role:"status",children:fe?"Copied":""})]}),(rt||ie)&&(0,ee.jsxs)("div",{className:"ui-tfc__foot",children:[(0,ee.jsx)("p",{className:"ui-tfc__message",id:D,dir:"auto","aria-live":mo(a)?"polite":void 0,children:rt},mo(a)?"error":"hint"),ie&&(0,ee.jsxs)("span",{className:"ui-tfc__count",id:Q,"data-full":De.length===_||void 0,"data-over":De.length>_||void 0,children:[De.length,"/",_]})]})]})}var D1=["sm","md","lg"],mo=e=>e!=null&&typeof e!="boolean"&&e!=="";function R1(){return(0,ee.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,ee.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function M1(){return(0,ee.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ee.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,ee.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function B1(){return(0,ee.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ee.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,ee.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function L1(){return(0,ee.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ee.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,ee.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function U1(){return(0,ee.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ee.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var H1=`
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
`;var ot=L(Ze(),1),ga=L(P(),1),hh=["Thinking","Searching the web","Reading sources","Writing response"],q1=Array.from({length:8},(e,t)=>t),G1=e=>{if(e<60)return`${e}s`;let t=Math.floor(e/60);if(t<60)return`${t}m ${e%60}s`;let a=Math.floor(t/60);return a<24?`${a}h ${String(t%60).padStart(2,"0")}m`:`${Math.floor(a/24)}d ${a%24}h`};function vh({phases:e=hh,interval:t=2200,phase:a,loop:n=!1,done:l=!1,doneLabel:i=s=>`Thought for ${G1(s)}`,size:u="md",variant:c="pill",className:o}){let s=Array.isArray(e)?e.map(W=>String(W??"")):[],g=s.length?s:hh.slice(0,1),b=Number.isFinite(t)&&t>0?Math.max(t,200):2200,[d,m]=(0,ot.useState)(0),[v,x]=(0,ot.useState)(()=>Date.now()),[T,f]=(0,ot.useState)(null),r=T??Math.max(1,Math.round((Date.now()-v)/1e3));l&&T===null&&f(r),!l&&T!==null&&(f(null),x(Date.now()),m(0)),(0,ot.useEffect)(()=>{if(l||a!==void 0&&Number.isFinite(a)||g.length<2)return;let W=window.setInterval(()=>{m(ne=>ne+1<g.length?ne+1:n?0:ne)},b);return()=>window.clearInterval(W)},[l,a,g.length,b,n]);let p=a!==void 0&&Number.isFinite(a)?Math.floor(a):d,h=Math.min(Math.max(p,0),Math.max(g.length-1,0)),_=String((l?typeof i=="function"?i(r):i:g[h])??""),[z,N]=(0,ot.useState)({key:0,text:_}),[S,A]=(0,ot.useState)(null);_!==z.text&&(A(z),N({key:z.key+1,text:_}));let k=(0,ot.useRef)(null),D=(0,ot.useRef)(null),Q=(0,ot.useRef)(null),I=(0,ot.useRef)(!1),me=(0,ot.useRef)(l).current&&l&&z.key===0,De=(0,ot.useRef)(()=>{});return De.current=()=>{let W=k.current,ne=D.current,j=Q.current;if(!W||!ne||!j)return;let fe=j.scrollWidth+1,re=W.parentElement,je={width:ne.style.width,transition:ne.style.transition};ne.style.transition="none",ne.style.width=`${fe}px`;let Ve=re?getComputedStyle(re):null,rt=re&&Ve?re.clientWidth-parseFloat(Ve.paddingLeft)-parseFloat(Ve.paddingRight):0,ie=re?Math.floor(rt-(W.offsetWidth-ne.offsetWidth)):fe;ne.style.width=je.width,ne.getBoundingClientRect(),ne.style.transition=je.transition;let w=ie>0&&fe>ie;W.toggleAttribute("data-cut",w),ne.style.width=`${w?ie:fe}px`},(0,ot.useLayoutEffect)(()=>{let W=D.current;!W||me||(I.current||(W.style.transition="none"),De.current(),I.current||(W.getBoundingClientRect(),W.style.transition="",I.current=!0))},[z.key,me]),(0,ot.useEffect)(()=>{let W=k.current?.parentElement;if(me||!W||typeof ResizeObserver>"u")return;let ne=new ResizeObserver(()=>De.current());return ne.observe(W),()=>ne.disconnect()},[me]),(0,ga.jsxs)("span",{ref:k,className:["ui-tlc",o].filter(Boolean).join(" "),"data-size":u,"data-variant":c,"data-done":l||void 0,"data-still":me||void 0,role:"status","aria-live":"polite",children:[(0,ga.jsx)("style",{href:"ui-thinking-loader-clean",precedence:"default",children:j1}),(0,ga.jsxs)("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[(0,ga.jsx)("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:q1.map(W=>(0,ga.jsx)("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${W*45} 8 8)`,style:{animationDelay:`${(W-8)*100}ms`}},W))}),(0,ga.jsx)("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:(0,ga.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),(0,ga.jsxs)("span",{ref:D,className:"ui-tlc__text",children:[S&&(0,ga.jsx)("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>A(null),children:S.text},S.key),(0,ga.jsx)("span",{ref:Q,className:["ui-tlc__label",z.key>0&&"ui-tlc__label--in",!l&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":z.text,title:z.text,dir:"auto",children:z.text},z.key)]})]})}var j1=`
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
`;var vl=L(Ze(),1);var vt=L(P(),1);function hi({locale:e,title:t,description:a,headerAction:n,topControls:l,steps:i,footer:u}){let[c,o]=(0,vl.useState)(i[0]?.id??""),[s,g]=(0,vl.useState)(!1),[b,d]=(0,vl.useState)(null),m=Ot[e].guide;(0,vl.useEffect)(()=>{!i.some(T=>T.id===c)&&i[0]&&o(i[0].id)},[i,c]);let v=i.find(T=>T.id===c)??i[0];if((0,vl.useEffect)(()=>{d(null)},[v?.imageSrc]),!v)return null;let x=b?b>=1400?Math.min(920,Math.round(b/2.6)):Math.min(680,Math.round(b/1.55)):void 0;return(0,vt.jsxs)(ut,{children:[(0,vt.jsx)(Tt,{title:t,titleAs:"h2",description:a,action:n,children:l}),(0,vt.jsx)(ct,{children:(0,vt.jsxs)("div",{className:"reins-stack",children:[i.length>1&&(0,vt.jsx)(Xa,{"aria-label":`${t} ${m.switchAria}`,size:"sm",value:v.id,onChange:o,options:i.map((T,f)=>({value:T.id,label:`${f+1}. ${T.label}`}))}),(0,vt.jsxs)("div",{className:"reins-guide-cue",children:[(0,vt.jsx)("span",{children:v.cue}),v.action]}),v.imageSrc&&(0,vt.jsxs)(vt.Fragment,{children:[(0,vt.jsxs)("button",{type:"button",className:"reins-shot-btn",onClick:()=>g(!0),"aria-label":`${m.zoomAria}${v.imageAlt||v.label}`,children:[(0,vt.jsx)("img",{className:"reins-shot-img",src:v.imageSrc,alt:v.imageAlt||v.label,onLoad:T=>d(T.currentTarget.naturalWidth),style:x?{width:`${x}px`}:void 0}),(0,vt.jsx)("span",{className:"reins-shot-zoom-hint",children:m.zoomHint})]}),(0,vt.jsx)(cn,{open:s,onOpenChange:g,width:"min(92vw, 1020px)",title:v.label,description:typeof v.cue=="string"?v.cue:v.imageAlt,children:(0,vt.jsx)("img",{className:"reins-shot-full",src:v.imageSrc,alt:v.imageAlt||v.label})})]})]})}),u]})}var q=L(P(),1);function bh({locale:e,status:t,loading:a,onReload:n}){let[l,i]=(0,vi.useState)(""),[u,c]=(0,vi.useState)(!1),[o,s]=(0,vi.useState)(""),[g,b]=(0,vi.useState)(!1),[d,m]=(0,vi.useState)(!1),v=Ot[e].connect,x=t?.t3,T=t?.projects??[],f=t?.providers??[];async function r(){let h=l.trim();if(!h){V.error(v.pairEmptyToast);return}b(!0);try{await pe("/api/reins/t3/pair",{method:"POST",body:JSON.stringify({pairingInput:h,origin:u&&o.trim()?o.trim():null})}),i(""),V.success(v.pairOkToast),await n()}catch(_){V.error(v.pairFailToast,{description:_ instanceof Error?_.message:String(_)})}finally{b(!1)}}async function p(){await pe("/api/reins/t3/disconnect",{method:"POST",body:"{}"}),V(v.clearedToast),await n()}return(0,q.jsxs)("div",{className:"reins-stack",children:[(0,q.jsxs)("div",{className:"reins-grid-2",children:[(0,q.jsxs)(ut,{children:[(0,q.jsx)(Tt,{title:v.statusTitle,titleAs:"h2",description:v.statusDesc,action:a?(0,q.jsx)(vh,{size:"sm",phases:[...v.probingPhases],done:!!x}):x?.connected?(0,q.jsx)(Oe,{tone:"success",live:!0,children:v.connected}):x?.effectiveOrigin?(0,q.jsx)(Oe,{tone:"warning",dot:!0,children:v.pendingPair}):(0,q.jsx)(Oe,{tone:"danger",dot:!0,children:v.notFound})}),(0,q.jsx)(ct,{children:(0,q.jsxs)("div",{className:"reins-stack",children:[(0,q.jsx)(Xe,{label:v.endpointLabel,readOnly:!0,copyable:!0,value:x?.effectiveOrigin||v.noInstance}),(0,q.jsxs)("div",{className:"reins-kv-grid",children:[(0,q.jsxs)("div",{className:"reins-kv-box",children:[(0,q.jsx)("span",{className:"reins-kv-label",children:v.versionPid}),(0,q.jsxs)("span",{className:"reins-kv-val",children:[x?.serverVersion?`v${x.serverVersion}`:"\u2014"," \xB7 PID ",x?.pid??"\u2014"]})]}),(0,q.jsxs)("div",{className:"reins-kv-box",children:[(0,q.jsx)("span",{className:"reins-kv-label",children:v.authState}),(0,q.jsx)("span",{className:"reins-kv-val",children:x?.paired?v.paired:x?.authPolicy||v.unpaired})]})]})]})}),(0,q.jsxs)(wa,{children:[(0,q.jsx)("span",{children:x?.lastError?`${v.hintPrefix}${x.lastError}`:v.wsSynced}),(0,q.jsxs)("div",{className:"reins-row",style:{marginInlineStart:"auto"},children:[(0,q.jsx)(ce,{variant:"secondary",size:"sm",onClick:()=>void n(),children:v.refresh}),(0,q.jsx)(jn,{open:d,onOpenChange:m,trigger:(0,q.jsx)(ce,{variant:"destructive",size:"sm",children:v.clearCreds}),title:v.clearTitle,description:v.clearDesc,confirmLabel:v.confirmClear,cancelLabel:v.cancel,onConfirm:p})]})]})]}),(0,q.jsxs)(ut,{children:[(0,q.jsx)(Tt,{title:v.pairTitle,titleAs:"h2",description:v.pairDesc}),(0,q.jsx)(ct,{children:(0,q.jsxs)("div",{className:"reins-stack",children:[(0,q.jsx)(Xe,{label:v.pairLabel,value:l,onChange:h=>i(h.target.value),placeholder:"http://127.0.0.1:3773/#token=...",clearable:!0}),(0,q.jsx)(xu,{placement:"end",label:v.manualOriginLabel,description:v.manualOriginDesc,checked:u,onChange:h=>c(h.target.checked)}),u&&(0,q.jsx)(Xe,{label:v.originLabel,value:o,onChange:h=>s(h.target.value),placeholder:"http://127.0.0.1:3773"})]})}),(0,q.jsxs)(wa,{children:[(0,q.jsx)("span",{children:v.credsNote}),(0,q.jsx)(ce,{loading:g,style:{marginInlineStart:"auto"},onClick:()=>void r(),children:v.pairSubmit})]})]})]}),(0,q.jsx)(hi,{locale:e,title:v.guideTitle,description:v.guideDesc,steps:[{id:"step1",label:v.guideStep1,cue:v.guideStep1Cue,imageSrc:Gt("t3-step1-settings",e),imageAlt:v.guideStep1Alt,action:(0,q.jsx)("a",{className:"reins-link-btn",href:"/",target:"_blank",rel:"noopener",children:v.guideStep1Action})},{id:"step2",label:v.guideStep2,cue:v.guideStep2Cue,imageSrc:Gt("t3-step2-paste",e),imageAlt:v.guideStep2Alt}]}),(0,q.jsxs)(ut,{children:[(0,q.jsx)(Tt,{title:v.syncedTitle,titleAs:"h2",description:v.syncedDesc}),(0,q.jsx)(ct,{children:T.length===0&&f.length===0?(0,q.jsx)(po,{bare:!0,title:v.emptyTitle,text:v.emptyText}):(0,q.jsxs)("div",{className:"reins-stack",children:[(0,q.jsxs)("div",{children:[(0,q.jsxs)("div",{className:"reins-kv-label",style:{marginBottom:8},children:["Projects (",T.length,")"]}),(0,q.jsx)("div",{className:"reins-chip-row",children:T.map(h=>(0,q.jsxs)(Oe,{size:"md",dot:!0,children:[h.title," \xB7 ",h.workspaceRoot]},h.projectId))})]}),(0,q.jsxs)("div",{children:[(0,q.jsxs)("div",{className:"reins-kv-label",style:{marginBottom:8},children:["Harnesses / Providers (",f.length,")"]}),(0,q.jsx)("div",{className:"reins-chip-row",children:f.map(h=>(0,q.jsxs)(Oe,{size:"md",tone:h.status==="ready"?"success":"neutral",dot:!0,children:[h.displayName||h.instanceId," (",h.status,")"]},h.instanceId))})]})]})})]})]})}var Yn=L(Ze(),1);var pa=L(Ze(),1),We=L(P(),1);function ma({code:e,language:t,filename:a,showLineNumbers:n=!1,highlightLines:l,wrap:i=!1,maxHeight:u,copyable:c=!0,onCopy:o,className:s,style:g}){let b=typeof e=="string"?e:e==null?"":String(e),d=b.replace(/\r\n?/g,`
`).replace(/\n$/,""),m=V1(t),v=(0,pa.useMemo)(()=>I1(J1(d,m)),[d,m]),x=(0,pa.useMemo)(()=>new Set(Array.isArray(l)?l:[]),[l]),T=a||Q1(t),f=(0,pa.useRef)(null),[r,p]=(0,pa.useState)(!1),[h,_]=(0,pa.useState)(!1);(0,pa.useLayoutEffect)(()=>{let A=f.current;if(!A)return;let k=()=>p(A.scrollWidth>A.clientWidth+1||A.scrollHeight>A.clientHeight+1);k();let D=new ResizeObserver(k);return D.observe(A),A.firstElementChild&&D.observe(A.firstElementChild),()=>D.disconnect()},[d,i,u,n]),(0,pa.useEffect)(()=>{if(!h)return;let A=window.setTimeout(()=>_(!1),1400);return()=>window.clearTimeout(A)},[h]);let z=()=>W1(b).then(A=>{A&&(_(!0),o?.(b))}),N=!!T||c,S=String(v.length).length;return(0,We.jsxs)("figure",{className:["ui-codec",s].filter(Boolean).join(" "),"data-wrap":i||void 0,"data-numbers":n||void 0,style:{...g,"--ui-codec-digits":S},children:[(0,We.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:F1}),N&&(0,We.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,We.jsx)("span",{className:"ui-codec__label",dir:"auto",title:T||void 0,children:T}),c&&(0,We.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":h||void 0,"aria-label":h?"Copied":"Copy code",title:h?"Copied":"Copy code",onClick:z,children:[(0,We.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,We.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,We.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,We.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,We.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),c&&(0,We.jsx)("span",{className:"ui-codec__sr",role:"status",children:h?"Copied":""}),(0,We.jsx)("div",{ref:f,className:"ui-codec__scroll",style:u!=null?{maxHeight:u}:void 0,tabIndex:r?0:void 0,role:r?"region":void 0,"aria-label":r?`${T||"Code"}, code`:void 0,children:(0,We.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,We.jsx)("code",{className:"ui-codec__code",children:v.map((A,k)=>(0,We.jsxs)("span",{className:"ui-codec__line","data-marked":x.has(k+1)||void 0,children:[n&&(0,We.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:k+1}),(0,We.jsx)("span",{className:"ui-codec__text",children:A.map(([D,Q],I)=>D?(0,We.jsx)("span",{className:`ui-codec__t-${D}`,children:Q},I):Q)})]},k))})})})]})}var Y1={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},X1={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},V1=e=>e?Y1[e.toLowerCase()]??null:null,Q1=e=>e?X1[e.toLowerCase()]??e:"",Ad="(?![\\s\\S])",yh=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Ad})`,Z1={js:[["com",`\\/\\/[^\\n]*|${yh}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${yh}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Ad})|'''[\\s\\S]*?(?:'''|${Ad})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},_h=new Map;function K1(e){let t=_h.get(e);if(!t){let a=Z1[e];t={re:new RegExp(a.map(([,n])=>`(${n})`).join("|"),"gm"),kinds:a.map(([n])=>n)},_h.set(e,t)}return t}function J1(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:n}=K1(t);a.lastIndex=0;let l=[],i=0,u;for(;u=a.exec(e);){if(!u[0]){a.lastIndex++;continue}u.index>i&&l.push([null,e.slice(i,u.index)]);let c=u.findIndex((o,s)=>s>0&&o!==void 0);l.push([n[c-1]??null,u[0]]),i=u.index+u[0].length}return i<e.length&&l.push([null,e.slice(i)]),l}function I1(e){let t=[[]];for(let[a,n]of e)n.split(`
`).forEach((l,i)=>{i&&t.push([]),l&&t[t.length-1].push([a,l])});return t}async function W1(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var F1=`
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
`;var Y=L(P(),1);function xh({locale:e,status:t,entries:a,onReload:n}){let l=Ot[e].doctor,i=Ot[e].connect.cancel,u=t?.service,[c,o]=(0,Yn.useState)(l.logsInit),[s,g]=(0,Yn.useState)(!1),[b,d]=(0,Yn.useState)(!1),[m,v]=(0,Yn.useState)(!1);async function x(h=!1){try{let _=await pe("/api/reins/service/logs");o(`=== stdout (${_.logOutPath}) ===
${_.stdout||"(empty)"}

=== stderr (${_.logErrPath}) ===
${_.stderr||"(empty)"}`),g(!0),h&&V.success(l.logsUpdated)}catch(_){h&&V.error("Failed",{description:_ instanceof Error?_.message:String(_)})}}(0,Yn.useEffect)(()=>{x(!1)},[]),(0,Yn.useEffect)(()=>{s||o(l.logsInit)},[e,s,l.logsInit]);async function T(){v(!0);try{await pe("/api/reins/service/install",{method:"POST",body:"{}"}),V.success(l.installToast),setTimeout(()=>void n(),900)}catch(h){V.error("Failed",{description:h instanceof Error?h.message:String(h)})}finally{v(!1)}}async function f(){v(!0);try{await pe("/api/reins/service/restart",{method:"POST",body:"{}"}),V.success(l.restartToast),setTimeout(()=>void n(),1200)}catch(h){V.error("Failed",{description:h instanceof Error?h.message:String(h)})}finally{v(!1)}}async function r(){await pe("/api/reins/service/uninstall",{method:"POST",body:"{}"}),V(l.uninstallToast),setTimeout(()=>void n(),800)}let p=a.filter(h=>h.enabled).length;return(0,Y.jsxs)("div",{className:"reins-stack",children:[(0,Y.jsxs)(ut,{children:[(0,Y.jsx)(Tt,{title:l.healthTitle,titleAs:"h2",description:l.healthDesc,action:(0,Y.jsx)(ce,{variant:"secondary",size:"sm",onClick:()=>void n().then(()=>V.success(l.recheckToast)),children:l.recheck})}),(0,Y.jsx)(ct,{children:(0,Y.jsxs)("div",{className:"reins-kv-grid",children:[(0,Y.jsxs)("div",{className:"reins-kv-box",children:[(0,Y.jsx)("span",{className:"reins-kv-label",children:l.proxyLabel}),(0,Y.jsx)("span",{className:"reins-kv-val",children:t?.proxyOrigin||"\u2014"}),(0,Y.jsx)(Oe,{tone:"success",dot:!0,style:{alignSelf:"flex-start"},children:l.proxyOnline})]}),(0,Y.jsxs)("div",{className:"reins-kv-box",children:[(0,Y.jsx)("span",{className:"reins-kv-label",children:l.rpcLabel}),(0,Y.jsx)("span",{className:"reins-kv-val",children:t?.t3.effectiveOrigin||l.rpcMissing}),(0,Y.jsx)(Oe,{tone:t?.t3.connected?"success":"warning",dot:!0,style:{alignSelf:"flex-start"},children:t?.t3.connected?l.rpcConnected:l.rpcDisconnected})]}),(0,Y.jsxs)("div",{className:"reins-kv-box",children:[(0,Y.jsx)("span",{className:"reins-kv-label",children:l.tunnelLabel}),(0,Y.jsx)("span",{className:"reins-kv-val",children:t?.tunnel.publicUrl||l.tunnelLocalOnly}),(0,Y.jsxs)(Oe,{tone:t?.tunnel.status==="running"?"success":"neutral",dot:!0,style:{alignSelf:"flex-start"},children:[t?.tunnel.mode||"off"," \xB7 ",t?.tunnel.status||"stopped"]})]}),(0,Y.jsxs)("div",{className:"reins-kv-box",children:[(0,Y.jsx)("span",{className:"reins-kv-label",children:l.akEntriesLabel}),(0,Y.jsxs)("span",{className:"reins-kv-val",children:[l.onlinePrefix,p," / ",a.length]}),(0,Y.jsx)(Oe,{tone:t?.accessKey.enabled?"success":"warning",dot:!0,style:{alignSelf:"flex-start"},children:t?.accessKey.enabled?l.akOn:l.akOff})]})]})})]}),(0,Y.jsxs)(ut,{children:[(0,Y.jsx)(Tt,{title:l.daemonTitle,titleAs:"h2",description:l.daemonDesc,action:(0,Y.jsx)(Oe,{tone:u?.running?"success":u?.installed?"warning":"neutral",live:!!u?.running,dot:!u?.running,children:u?.running?l.svcRunning:u?.installed?l.svcInstalled:l.svcUninstalled})}),(0,Y.jsx)(ct,{children:(0,Y.jsxs)("div",{className:"reins-stack",children:[(0,Y.jsxs)("div",{className:"reins-kv-grid",children:[(0,Y.jsxs)("div",{className:"reins-kv-box",children:[(0,Y.jsx)("span",{className:"reins-kv-label",children:l.svcManager}),(0,Y.jsx)("span",{className:"reins-kv-val",children:u?.manager||"\u2014"})]}),(0,Y.jsxs)("div",{className:"reins-kv-box",children:[(0,Y.jsx)("span",{className:"reins-kv-label",children:l.svcPid}),(0,Y.jsx)("span",{className:"reins-kv-val",children:u?.pid??"\u2014"})]}),(0,Y.jsxs)("div",{className:"reins-kv-box",children:[(0,Y.jsx)("span",{className:"reins-kv-label",children:l.svcCli}),(0,Y.jsx)("span",{className:"reins-kv-val",children:u?.cliInstalled?u.cliPath:l.svcCliMissing})]})]}),(0,Y.jsx)(ma,{language:"bash",filename:"daemon-logs",maxHeight:260,code:c,onCopy:()=>V.success(l.logsCopied)})]})}),(0,Y.jsxs)(wa,{children:[(0,Y.jsx)(ce,{size:"sm",loading:m,onClick:()=>void T(),children:l.installBtn}),(0,Y.jsx)(ce,{variant:"secondary",size:"sm",loading:m,onClick:()=>void f(),children:l.restartBtn}),(0,Y.jsx)(ce,{variant:"ghost",size:"sm",onClick:()=>void x(!0),children:l.logsBtn}),(0,Y.jsx)(jn,{open:b,onOpenChange:d,trigger:(0,Y.jsx)(ce,{variant:"destructive",size:"sm",style:{marginInlineStart:"auto"},children:l.uninstallBtn}),title:l.uninstallTitle,description:l.uninstallDesc,confirmLabel:l.uninstallConfirm,cancelLabel:i,onConfirm:r})]})]})]})}var Le=L(Ze(),1);var bt=L(Ze(),1),we=L(P(),1);function Xn({options:e,value:t,defaultValue:a=null,onChange:n,placeholder:l="Choose\u2026",label:i,hint:u,error:c,optional:o=!1,size:s="md",disabled:g=!1,name:b,required:d,id:m,className:v,"aria-label":x,ref:T}){let f=(0,bt.useId)(),r=m??`${f}-trigger`,p=`${f}-list`,h=`${f}-label`,_=`${f}-message`,z=E=>`${f}-option-${E}`,[N,S]=(0,bt.useState)(a),A=t!==void 0?t:N,k=e.find(E=>E.value===A)??null,[D,Q]=(0,bt.useState)(!1),[I,Ce]=(0,bt.useState)(-1),[me,De]=(0,bt.useState)(null),[W,ne]=(0,bt.useState)(null),j=(0,bt.useRef)(null),fe=(0,bt.useRef)(null),re=(0,bt.useRef)({text:"",at:0}),je=!!c,Ve=ho(c)?c:ho(u)?u:null,rt=$1.includes(s)?s:"md",ie=E=>E>=0&&E<e.length&&!e[E].disabled,w=()=>e.findIndex(E=>!E.disabled),O=()=>{for(let E=e.length-1;E>=0;E--)if(!e[E].disabled)return E;return-1},U=(E,K)=>{for(let Re=E+K;Re>=0&&Re<e.length;Re+=K)if(!e[Re].disabled)return Re;return E},F=E=>{if(g||!e.length)return;let K=e.findIndex(Re=>Re.value===A);Ce(E??(ie(K)?K:w())),Q(!0)},Z=(E=!0)=>{Q(!1),ne(null),De(null),E&&j.current?.focus({preventScroll:!0})},B=E=>{if(!ie(E))return;let K=e[E];t===void 0&&S(K.value),K.value!==A&&n?.(K.value,K),Z()},He=()=>{let E=j.current;if(!E)return;let K=E.getBoundingClientRect(),Re=4,Ea=8,H=window.innerHeight-K.bottom-Re-Ea,Vn=K.top-Re-Ea,C=Math.min(fe.current?.scrollHeight??280,288),ue=H<Math.min(C,160)&&Vn>H,Qe=Math.max(K.width,180),va=Math.min(Math.max(Ea,K.left),window.innerWidth-Qe-Ea);De({top:ue?K.top-Re:K.bottom+Re,left:va,width:Qe,maxHeight:Math.max(120,Math.min(288,ue?Vn:H)),up:ue})};(0,bt.useLayoutEffect)(()=>{if(!D)return;let E=fe.current;E&&"showPopover"in E&&!E.matches(":popover-open")&&E.showPopover(),He();let K=()=>He();return window.addEventListener("resize",K),window.addEventListener("scroll",K,!0),()=>{window.removeEventListener("resize",K),window.removeEventListener("scroll",K,!0),E&&"hidePopover"in E&&E.matches(":popover-open")&&E.hidePopover()}},[D]),(0,bt.useEffect)(()=>{if(!D)return;let E=K=>{let Re=K.target;j.current?.contains(Re)||fe.current?.contains(Re)||Z(!1)};return document.addEventListener("pointerdown",E,!0),()=>document.removeEventListener("pointerdown",E,!0)},[D]),(0,bt.useLayoutEffect)(()=>{if(!D||I<0)return;let E=fe.current?.querySelector(`[data-index="${I}"]`);E&&(ne({top:E.offsetTop,height:E.offsetHeight}),E.scrollIntoView({block:"nearest"}))},[I,D,me]);let Ca=E=>{let K=Date.now();re.current.text=K-re.current.at>700?E:re.current.text+E,re.current.at=K;let Re=re.current.text.toLowerCase(),Ea=D?I:e.findIndex(C=>C.value===A),Vn=[...e.keys()].map(C=>(C+Ea+(Re.length===1?1:0)+e.length)%e.length).find(C=>ie(C)&&e[C].label.toLowerCase().startsWith(Re));Vn!==void 0&&(D?Ce(Vn):B(Vn))},on=E=>{if(!g){if(!D){E.key==="ArrowDown"||E.key==="ArrowUp"||E.key==="Enter"||E.key===" "?(E.preventDefault(),F()):E.key.length===1&&!E.metaKey&&!E.ctrlKey&&!E.altKey&&Ca(E.key);return}switch(E.key){case"ArrowDown":E.preventDefault(),Ce(K=>U(K,1));break;case"ArrowUp":E.preventDefault(),Ce(K=>U(K,-1));break;case"Home":case"PageUp":E.preventDefault(),Ce(w());break;case"End":case"PageDown":E.preventDefault(),Ce(O());break;case"Enter":case" ":E.preventDefault(),E.key===" "&&Date.now()-re.current.at<700?Ca(" "):B(I);break;case"Escape":E.preventDefault(),Z();break;case"Tab":Z(!1);break;default:E.key.length===1&&!E.metaKey&&!E.ctrlKey&&!E.altKey&&Ca(E.key)}}};return(0,we.jsxs)("div",{className:["ui-selc",v].filter(Boolean).join(" "),"data-size":rt,"data-open":D||void 0,"data-invalid":je||void 0,"data-disabled":g||void 0,children:[(0,we.jsx)("style",{href:"ui-select-clean",precedence:"default",children:t2}),i!=null&&(0,we.jsxs)("div",{className:"ui-selc__head",children:[(0,we.jsx)("label",{className:"ui-selc__label",id:h,htmlFor:r,children:i}),o&&(0,we.jsx)("span",{className:"ui-selc__optional",children:"Optional"})]}),(0,we.jsxs)("button",{ref:E=>{j.current=E,typeof T=="function"?T(E):T&&(T.current=E)},id:r,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":D,"aria-controls":p,"aria-activedescendant":D&&I>=0?z(I):void 0,"aria-label":x,"aria-labelledby":x?void 0:i!=null?`${h} ${r}`:void 0,"aria-describedby":Ve?_:void 0,"aria-invalid":je||void 0,"aria-required":d||void 0,disabled:g,onClick:()=>D?Z():F(),onKeyDown:on,children:[k?.icon&&(0,we.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:k.icon}),(0,we.jsx)("span",{className:"ui-selc__value","data-empty":k?void 0:"",title:k?.label,children:k?k.label:l}),(0,we.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,we.jsx)(P1,{})})]}),b&&(0,we.jsx)("input",{type:"hidden",name:b,value:A??""}),D&&(0,we.jsxs)("div",{ref:fe,id:p,className:"ui-selc__list",role:"listbox","aria-labelledby":i!=null?h:void 0,"aria-label":i==null?x??l:void 0,popover:"manual","data-up":me?.up||void 0,style:me?{top:me.up?void 0:me.top,bottom:me.up?window.innerHeight-me.top:void 0,left:me.left,width:me.width,maxHeight:me.maxHeight}:void 0,onPointerLeave:()=>Ce(-1),children:[W&&(0,we.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${W.top}px)`,height:W.height}}),e.map((E,K)=>(0,we.jsxs)("div",{id:z(K),className:"ui-selc__option",role:"option","data-index":K,"aria-selected":E.value===A,"aria-disabled":E.disabled||void 0,"data-active":K===I||void 0,onPointerMove:()=>E.disabled||K===I||Ce(K),onPointerDown:Re=>Re.preventDefault(),onClick:()=>B(K),children:[E.icon&&(0,we.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:E.icon}),(0,we.jsxs)("span",{className:"ui-selc__text",children:[(0,we.jsx)("span",{className:"ui-selc__option-label",children:E.label}),E.description&&(0,we.jsx)("span",{className:"ui-selc__option-hint",children:E.description})]}),(0,we.jsx)("span",{className:"ui-selc__check","aria-hidden":"true",children:E.value===A&&(0,we.jsx)(e2,{})})]},E.value))]}),Ve&&(0,we.jsx)("p",{className:"ui-selc__message",id:_,"aria-live":ho(c)?"polite":void 0,children:Ve},ho(c)?"error":"hint")]})}var $1=["sm","md","lg"],ho=e=>e!=null&&typeof e!="boolean"&&e!=="";function P1(){return(0,we.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,we.jsx)("path",{d:"m7 10 5 5 5-5"})})}function e2(){return(0,we.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,we.jsx)("path",{className:"ui-selc__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var t2=`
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
`;var ha=L(P(),1);function Sh({orientation:e="horizontal",decorative:t=!0,label:a,className:n,...l}){let i=e==="vertical",u=!i&&a!=null&&a!==!1&&a!=="",c=u&&(typeof a=="string"||typeof a=="number")?String(a):void 0,o=t?u?{}:{role:"none"}:{role:"separator","aria-orientation":i?"vertical":void 0,"aria-label":c};return(0,ha.jsxs)(ha.Fragment,{children:[(0,ha.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:a2}),(0,ha.jsx)("div",{className:["ui-sepc",n].filter(Boolean).join(" "),"data-orientation":i?"vertical":"horizontal","data-label":u?"":void 0,...o,...l,children:u&&(0,ha.jsxs)(ha.Fragment,{children:[(0,ha.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,ha.jsx)("span",{className:"ui-sepc__label",children:a}),(0,ha.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var a2=`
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
`;var R=L(P(),1);function Th({locale:e,schemas:t,projects:a,providers:n,entries:l,guides:i,onReload:u}){let c=Ot[e].entries,o=Ot[e].connect.cancel,[s,g]=(0,Le.useState)("feishu"),[b,d]=(0,Le.useState)(""),[m,v]=(0,Le.useState)(""),[x,T]=(0,Le.useState)("__auto__"),[f,r]=(0,Le.useState)("__auto__"),[p,h]=(0,Le.useState)(""),[_,z]=(0,Le.useState)({}),[N,S]=(0,Le.useState)(!1),[A,k]=(0,Le.useState)(null),[D,Q]=(0,Le.useState)(null),[I,Ce]=(0,Le.useState)(null),[me,De]=(0,Le.useState)("/reins help"),[W,ne]=(0,Le.useState)(null),[j,fe]=(0,Le.useState)(!1),[re,je]=(0,Le.useState)(!1),[Ve,rt]=(0,Le.useState)(!1),[ie,w]=(0,Le.useState)(!1),[O,U]=(0,Le.useState)(null);(0,Le.useEffect)(()=>{!b&&t.length>0&&d(t[0].name)},[t,b]);let F=t.find(C=>C.name===b)??t[0];(0,Le.useEffect)(()=>{if(!F)return;let C={};for(let ue of F.fields)ue.default!==void 0?C[ue.name]=ue.default:ue.type==="select"&&ue.options?.[0]?C[ue.name]=ue.options[0]:C[ue.name]="";z(C)},[F?.name,e]);async function Z(C,ue){await nh(C),V.success(ue)}async function B(){if(F){S(!0);try{let C={};for(let Qe of F.fields){let va=_[Qe.name];C[Qe.name]=Qe.type==="number"?Number(va||0):String(va??"")}let ue=await pe("/api/reins/entries",{method:"POST",body:JSON.stringify({kind:F.name,name:m.trim()||`${F.name}-entry`,projectId:x==="__auto__"?null:x,providerInstanceId:f==="__auto__"?null:f,model:p.trim()||null,config:C})});k(ue.secret||null),v(""),V.success(c.createdToast),await u()}catch(C){V.error(c.createFailToast,{description:C instanceof Error?C.message:String(C)})}finally{S(!1)}}}async function He(C){try{let ue=C.enabled?"stop":"start";await pe(`/api/reins/entries/${encodeURIComponent(C.id)}/${ue}`,{method:"POST",body:"{}"}),V.success(C.enabled?c.stoppedToast:c.startedToast),await u()}catch(ue){V.error(c.createFailToast,{description:ue instanceof Error?ue.message:String(ue)})}}async function Ca(){O&&(await pe(`/api/reins/entries/${encodeURIComponent(O.id)}`,{method:"DELETE"}),D?.id===O.id&&Q(null),V(c.deletedToast,{description:O.name}),U(null),await u())}async function on(C){Q(C);try{let[ue,Qe]=await Promise.all([pe(`/api/reins/entries/${encodeURIComponent(C.id)}/inspect`),pe(`/api/reins/entries/${encodeURIComponent(C.id)}/simulate`,{method:"POST",body:JSON.stringify({text:me})})]);Ce(ue),ne(Qe)}catch(ue){V.error(c.createFailToast,{description:ue instanceof Error?ue.message:String(ue)})}}async function E(){if(D){fe(!0);try{let C=await pe(`/api/reins/entries/${encodeURIComponent(D.id)}/simulate`,{method:"POST",body:JSON.stringify({text:me})});ne(C)}catch(C){V.error(c.createFailToast,{description:C instanceof Error?C.message:String(C)})}finally{fe(!1)}}}let K={feishu:[{id:"f1",label:c.fStep1,cue:c.fStep1Cue,imageSrc:Gt("feishu-step1-official",e),imageAlt:c.fStep1,action:(0,R.jsx)("a",{className:"reins-link-btn",href:e==="en"?"https://open.larksuite.com/app":"https://open.feishu.cn/app",target:"_blank",rel:"noopener",children:c.fStep1Btn})},{id:"f2",label:c.fStep2,cue:c.fStep2Cue,imageSrc:Gt("feishu-step3-start",e),imageAlt:c.fStep2,action:(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(ce,{size:"sm",onClick:()=>void Z(i?.feishu.permissionsJson||"",c.copiedPerms),children:c.copyPermsBtn}),(0,R.jsx)(ce,{variant:"secondary",size:"sm",onClick:()=>je(!0),children:c.fStep2Btn})]})},{id:"f3",label:c.fStep3,cue:c.fStep3Cue,imageSrc:"/reins/assets/guides/feishu-step4-events.png",imageAlt:c.fStep3,action:(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(ce,{variant:"secondary",size:"sm",onClick:()=>void Z("im.message.receive_v1","im.message.receive_v1"),children:"im.message.receive_v1"}),(0,R.jsx)(ce,{variant:"secondary",size:"sm",onClick:()=>void Z("card.action.trigger","card.action.trigger"),children:"card.action.trigger"})]})}],webhook:[{id:"w1",label:c.wStep1,cue:c.wStep1Cue,imageSrc:Gt("webhook-step1",e),imageAlt:c.wStep1},{id:"w2",label:c.wStep2,cue:c.wStep2Cue,action:(0,R.jsx)(ce,{size:"sm",onClick:()=>rt(!0),children:c.wViewExampleBtn})}],bots:[{id:"b1",label:c.bStep1,cue:c.bStep1Cue,imageSrc:Gt("bots-telegram",e),imageAlt:c.bStep1},{id:"b2",label:c.bStep2,cue:c.bStep2Cue,imageSrc:Gt("bots-slack",e),imageAlt:c.bStep2}]},Re=t.map(C=>({value:C.name,label:C.label})),Ea=[{value:"__auto__",label:c.projectAuto},...a.map(C=>({value:C.projectId,label:C.title,description:C.workspaceRoot}))],H=[{value:"__auto__",label:c.providerAuto},...n.map(C=>({value:C.instanceId,label:C.displayName||C.instanceId,description:C.status}))];return(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsx)(hi,{locale:e,title:c.guideTitle,description:c.guideDesc,topControls:(0,R.jsx)("div",{style:{marginTop:10},children:(0,R.jsx)(Xa,{"aria-label":c.channelSwitchAria,size:"sm",value:s,onChange:C=>g(C),options:[{value:"feishu",label:c.channels.feishu},{value:"webhook",label:c.channels.webhook},{value:"bots",label:c.channels.bots}]})}),headerAction:s==="feishu"?(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(ce,{variant:"secondary",size:"sm",onClick:()=>w(!0),children:c.aiPromptBtn}),(0,R.jsx)(ce,{size:"sm",onClick:()=>void Z(i?.feishu.permissionsJson||"",c.copiedPerms),children:c.copyPermsBtn})]}):void 0,steps:K[s]}),(0,R.jsxs)("div",{className:"reins-grid-2",children:[(0,R.jsxs)(ut,{children:[(0,R.jsx)(Tt,{title:c.newTitle,titleAs:"h2",description:c.newDesc}),(0,R.jsx)(ct,{children:(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsx)(Xn,{label:c.kindLabel,options:Re,value:b||null,onChange:d}),(0,R.jsx)(Xe,{label:c.nameLabel,value:m,onChange:C=>v(C.target.value),placeholder:c.namePlaceholder}),(0,R.jsx)(Xn,{label:c.projectLabel,options:Ea,value:x,onChange:T}),(0,R.jsx)(Xn,{label:c.providerLabel,options:H,value:f,onChange:r}),(0,R.jsx)(Xe,{label:c.modelLabel,optional:c.modelOptional,value:p,onChange:C=>h(C.target.value),placeholder:c.modelPlaceholder}),F?.fields.map(C=>{let ue=_[C.name]??"";return C.type==="select"?(0,R.jsx)(Xn,{label:C.label,hint:C.help,options:(C.options||[]).map(Qe=>({value:Qe,label:Qe})),value:String(ue),onChange:Qe=>z(va=>({...va,[C.name]:Qe}))},C.name):(0,R.jsx)(Xe,{label:C.label,hint:C.help,type:C.type==="password"?"password":C.type==="number"?"number":"text",placeholder:C.placeholder,value:String(ue),onChange:Qe=>z(va=>({...va,[C.name]:Qe.target.value}))},C.name)}),A&&(0,R.jsx)(Xe,{label:c.webhookSecretLabel,readOnly:!0,copyable:!0,value:A})]})}),(0,R.jsxs)(wa,{children:[(0,R.jsx)("span",{children:c.secretNote}),(0,R.jsx)(ce,{loading:N,style:{marginInlineStart:"auto"},onClick:()=>void B(),children:c.createBtn})]})]}),(0,R.jsxs)(ut,{children:[(0,R.jsx)(Tt,{title:c.listTitle,titleAs:"h2",description:c.listDesc}),(0,R.jsx)(ct,{children:l.length===0?(0,R.jsx)(po,{bare:!0,title:c.emptyTitle,text:c.emptyText}):(0,R.jsx)("div",{children:l.map((C,ue)=>{let Qe=C.runtimeStatus||(C.enabled?"enabled":"stopped"),va=Qe==="ws_connected"||Qe==="running"||C.enabled;return(0,R.jsxs)(Le.Fragment,{children:[ue>0&&(0,R.jsx)(Sh,{}),(0,R.jsxs)("div",{className:"reins-list-item",children:[(0,R.jsxs)("div",{className:"reins-stack",style:{gap:6,flex:1,minWidth:200},children:[(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)("strong",{style:{fontSize:14},children:C.name}),(0,R.jsx)(Oe,{children:C.kind}),(0,R.jsx)(Oe,{tone:va?"success":"neutral",live:Qe==="ws_connected",dot:!va,children:Qe})]}),(0,R.jsx)(Xe,{readOnly:!0,copyable:!0,size:"sm",value:C.webhookUrl,"aria-label":"Webhook URL"})]}),(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)(ce,{size:"sm",variant:C.enabled?"secondary":"primary",onClick:()=>void He(C),children:C.enabled?c.stop:c.start}),(0,R.jsx)(ce,{size:"sm",variant:"secondary",onClick:()=>void on(C),children:c.inspectBtn}),(0,R.jsx)(ce,{size:"sm",variant:"destructive",onClick:()=>U(C),children:c.deleteBtn})]})]})]},C.id)})})})]})]}),(0,R.jsx)(jn,{open:!!O,onOpenChange:C=>{C||U(null)},title:c.deleteTitle,description:`${c.deleteDescPrefix}${O?.name||""}${c.deleteDescSuffix}`,confirmLabel:c.confirmDelete,cancelLabel:o,onConfirm:Ca}),(0,R.jsx)(cn,{open:!!D,onOpenChange:C=>{C||Q(null)},size:"lg",title:`${c.inspectPrefix}${D?.name||""}`,description:c.inspectDesc,children:(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsxs)("div",{className:"reins-row",children:[(0,R.jsx)("div",{style:{flex:1,minWidth:220},children:(0,R.jsx)(Xe,{"aria-label":"Simulate input",value:me,onChange:C=>De(C.target.value),placeholder:c.simPlaceholder})}),(0,R.jsx)(ce,{loading:j,onClick:()=>void E(),children:c.runSimBtn})]}),(0,R.jsx)(ma,{language:"json",filename:"dispatch-plan.json",maxHeight:180,code:W?JSON.stringify(W.plan,null,2):"{}"}),(0,R.jsx)(ma,{language:"json",filename:"feishu-card-v2.json",maxHeight:220,code:W?JSON.stringify(W.card,null,2):"{}"}),I&&(I.triggers.length>0||I.deliveries.length>0)&&(0,R.jsx)(ma,{language:"json",filename:"recent-events.json",maxHeight:180,code:JSON.stringify(I,null,2)})]})}),(0,R.jsx)(cn,{open:re,onOpenChange:je,size:"lg",title:c.permsModalTitle,description:c.permsModalDesc,children:(0,R.jsxs)("div",{className:"reins-stack",children:[(0,R.jsx)(ma,{language:"json",filename:"feishu-permissions.json",maxHeight:260,code:i?.feishu.permissionsJson||"{}",onCopy:()=>V.success(c.copiedPerms)}),(0,R.jsx)(ma,{language:"bash",filename:"feishu-commands.txt",maxHeight:200,code:i?.feishu.commandCheatsheet.map(C=>`${C.cmd}  # ${C.desc}`).join(`
`)||""})]})}),(0,R.jsx)(cn,{open:Ve,onOpenChange:rt,size:"lg",title:c.webhookModalTitle,description:c.webhookModalDesc,children:(0,R.jsx)(ma,{language:"bash",filename:"webhook-trigger.sh",wrap:!0,maxHeight:260,code:`curl -X POST http://127.0.0.1:18789/api/hooks/entry/<ENTRY_ID> \\
  -H "Authorization: Bearer <t3_ek_secret>" \\
  -H "Content-Type: application/json" \\
  -d '{"id":"run_42","event":"ci_failed","source":"github-actions","title":"Typecheck failed"}'`})}),(0,R.jsx)(cn,{open:ie,onOpenChange:w,size:"lg",title:c.promptModalTitle,description:c.promptModalDesc,children:(0,R.jsx)(ma,{language:"bash",filename:"feishu-setup-prompt.txt",wrap:!0,maxHeight:320,code:i?.feishu.defaultAiPrompt||"...",onCopy:()=>V.success(c.copiedPrompt)})})]})}var Fe=L(Ze(),1);var M=L(P(),1);function wh({locale:e,status:t,guides:a,onReload:n}){let l=t?.tunnel,i=t?.accessKey,u=Ot[e].tunnel,c=Ot[e].connect.cancel,o=l?.suggestedHostname||"t3-macbook-air.your-domain.com",[s,g]=(0,Fe.useState)("off"),[b,d]=(0,Fe.useState)(""),[m,v]=(0,Fe.useState)(""),[x,T]=(0,Fe.useState)(""),[f,r]=(0,Fe.useState)("auto"),[p,h]=(0,Fe.useState)(!1),[_,z]=(0,Fe.useState)(!1),[N,S]=(0,Fe.useState)(!1),[A,k]=(0,Fe.useState)(!1),[D,Q]=(0,Fe.useState)(null),[I,Ce]=(0,Fe.useState)(""),[me,De]=(0,Fe.useState)(!1),[W,ne]=(0,Fe.useState)("iPhone / Android App"),[j,fe]=(0,Fe.useState)(null),[re,je]=(0,Fe.useState)(!1),[Ve,rt]=(0,Fe.useState)("quick"),[ie,w]=(0,Fe.useState)(!1);(0,Fe.useEffect)(()=>{l&&(g(l.mode),v(l.namedHostname||""),T(l.externalUrl||""),r(l.protocol||"auto"),h(!!l.autoStart),l.hasNamedToken&&!b&&d("\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"))},[l?.mode,l?.namedHostname,l?.externalUrl,l?.protocol,l?.autoStart,l?.hasNamedToken]);async function O(){z(!0);try{await pe("/api/reins/tunnel",{method:"PUT",body:JSON.stringify({mode:s,namedToken:b,namedHostname:m,externalUrl:x,protocol:f,autoStart:p})}),V.success(u.savedToast),await n()}catch(H){V.error(u.saveFailToast,{description:H instanceof Error?H.message:String(H)})}finally{z(!1)}}async function U(){S(!0);try{await pe("/api/reins/tunnel/start",{method:"POST",body:"{}"}),V.success(u.startedToast),setTimeout(()=>void n(),1500),await n()}catch(H){V.error(u.startFailToast,{description:H instanceof Error?H.message:String(H)})}finally{S(!1)}}async function F(){await pe("/api/reins/tunnel/stop",{method:"POST",body:"{}"}),V(u.stoppedToast),await n()}async function Z(){k(!0);try{let H=await pe("/api/reins/tunnel/install-cloudflared",{method:"POST",body:"{}"});V.success(u.cfReadyToast,{description:H.version||H.path}),await n()}catch(H){V.error(u.installFailToast,{description:H instanceof Error?H.message:String(H)})}finally{k(!1)}}async function B(){let H=await pe("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({generate:!0,enabled:!0})});H.generatedKey&&Q(H.generatedKey),V.success(u.akGenToast),await n()}async function He(){try{await pe("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({customKey:I,enabled:!0})}),Ce(""),V.success(u.akCustomToast),await n()}catch(H){V.error(u.saveFailToast,{description:H instanceof Error?H.message:String(H)})}}async function Ca(H){await pe("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({enabled:H})}),V(H?u.akToggleOn:u.akToggleOff),await n()}async function on(){await pe("/api/reins/access-key/configure",{method:"POST",body:JSON.stringify({clear:!0})}),Q(null),V(u.akClearedToast),await n()}async function E(){je(!0);try{let H=await pe("/api/reins/t3/mobile-pairing-link",{method:"POST",body:JSON.stringify({label:W.trim()||"T3 Mobile App"})});fe(H),V.success(u.mobileGenToast)}catch(H){V.error(u.mobileFailToast,{description:H instanceof Error?H.message:String(H)})}finally{je(!1)}}let K=[{value:"off",label:u.modes.offLabel,description:u.modes.offDesc},{value:"quick",label:u.modes.quickLabel,description:u.modes.quickDesc},{value:"named",label:u.modes.namedLabel,description:u.modes.namedDesc},{value:"external",label:u.modes.externalLabel,description:u.modes.externalDesc}],Re=[{value:"auto",label:u.protocols.autoLabel,description:u.protocols.autoDesc},{value:"http2",label:u.protocols.http2Label,description:u.protocols.http2Desc},{value:"quic",label:u.protocols.quicLabel,description:u.protocols.quicDesc}],Ea={quick:[{id:"q1",label:u.qStep1,cue:u.qStep1Cue,imageSrc:Gt("cf-quick-step1",e),imageAlt:u.qStep1},{id:"q2",label:u.qStep2,cue:u.qStep2Cue,imageSrc:Gt("cf-quick-step2",e),imageAlt:u.qStep2}],named:[{id:"n1",label:u.nStep1,cue:u.nStep1Cue,action:(0,M.jsx)("a",{className:"reins-link-btn",href:"https://one.dash.cloudflare.com",target:"_blank",rel:"noopener",children:u.nStep1Btn})},{id:"n2",label:u.nStep2,cue:u.nStep2Cue,imageSrc:Gt("cf-named-step3",e),imageAlt:u.nStep2}],ai:[{id:"a1",label:u.aStep1,cue:u.aStep1Cue,imageSrc:Gt("cf-ai-step1",e),imageAlt:u.aStep1,action:(0,M.jsx)(ce,{size:"sm",onClick:()=>w(!0),children:u.aStep1Btn})}]};return(0,M.jsxs)("div",{className:"reins-stack",children:[(0,M.jsxs)("div",{className:"reins-grid-2",children:[(0,M.jsxs)(ut,{children:[(0,M.jsx)(Tt,{title:u.title,titleAs:"h2",description:u.desc,action:l?.status==="running"&&l.publicUrl?(0,M.jsx)(Oe,{tone:"success",live:!0,children:u.running}):l?.status==="error"?(0,M.jsx)(Oe,{tone:"danger",dot:!0,children:u.error}):(0,M.jsx)(Oe,{tone:"neutral",dot:!0,children:l?.mode==="off"?u.closed:l?.status||u.ready})}),(0,M.jsx)(ct,{children:(0,M.jsxs)("div",{className:"reins-stack",children:[(0,M.jsx)(Xn,{label:u.modeLabel,options:K,value:s,onChange:g}),s==="named"&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Xe,{label:u.tokenLabel,type:"password",value:b,onChange:H=>d(H.target.value),placeholder:"eyJh..."}),(0,M.jsx)(Xe,{label:u.hostnameLabel,hint:u.hostnameHint,value:m,onChange:H=>v(H.target.value),placeholder:o})]}),s==="external"&&(0,M.jsx)(Xe,{label:u.externalLabel,value:x,onChange:H=>T(H.target.value),placeholder:`https://${o}`}),(0,M.jsx)(Xn,{label:u.protocolLabel,options:Re,value:f,onChange:r}),(0,M.jsx)(xu,{placement:"end",label:u.autoStartLabel,checked:p,onChange:H=>h(H.target.checked)}),l?.publicUrl&&(0,M.jsx)(Xe,{label:u.publicUrlLabel,readOnly:!0,copyable:!0,value:l.publicUrl})]})}),(0,M.jsxs)(wa,{children:[(0,M.jsx)("span",{children:l?.cloudflaredAvailable?`cloudflared ${l.cloudflaredVersion||u.ready}`:u.cfMissing}),(0,M.jsxs)("div",{className:"reins-row",style:{marginInlineStart:"auto"},children:[(0,M.jsx)(ce,{variant:"secondary",size:"sm",loading:_,onClick:()=>void O(),children:u.save}),l?.status==="running"?(0,M.jsx)(ce,{variant:"destructive",size:"sm",onClick:()=>void F(),children:u.stop}):(0,M.jsx)(ce,{size:"sm",loading:N,onClick:()=>void U(),children:u.start}),(0,M.jsx)(ce,{variant:"ghost",size:"sm",loading:A,onClick:()=>void Z(),children:u.checkBin})]})]})]}),(0,M.jsxs)("div",{className:"reins-stack",children:[(0,M.jsxs)(ut,{children:[(0,M.jsx)(Tt,{title:u.akTitle,titleAs:"h2",description:u.akDesc,action:(0,M.jsx)(Oe,{tone:i?.enabled?"success":"warning",dot:!0,children:i?.enabled?u.akProtected:u.akDisabled})}),(0,M.jsx)(ct,{children:(0,M.jsxs)("div",{className:"reins-stack",children:[(0,M.jsx)(xu,{placement:"end",label:u.akEnableLabel,description:i?.envOverrideActive?u.akEnvDesc:void 0,checked:!!i?.enabled,onChange:H=>void Ca(H.target.checked)}),D&&(0,M.jsx)(Xe,{label:u.akGeneratedLabel,readOnly:!0,copyable:!0,value:D}),(0,M.jsx)(Xe,{label:u.akCustomLabel,type:"password",value:I,onChange:H=>Ce(H.target.value),placeholder:u.akCustomPlaceholder})]})}),(0,M.jsxs)(wa,{children:[(0,M.jsx)(ce,{size:"sm",onClick:()=>void B(),children:u.akGenBtn}),(0,M.jsx)(ce,{variant:"secondary",size:"sm",onClick:()=>void He(),children:u.akSaveBtn}),(0,M.jsx)(jn,{open:me,onOpenChange:De,trigger:(0,M.jsx)(ce,{variant:"destructive",size:"sm",style:{marginInlineStart:"auto"},children:u.akClearBtn}),title:u.akClearTitle,description:u.akClearDesc,confirmLabel:u.akClearBtn,cancelLabel:c,onConfirm:on})]})]}),(0,M.jsxs)(ut,{children:[(0,M.jsx)(Tt,{title:u.mobileTitle,titleAs:"h2",description:u.mobileDesc}),(0,M.jsx)(ct,{children:(0,M.jsxs)("div",{className:"reins-stack",children:[(0,M.jsx)(Xe,{label:u.mobileLabel,value:W,onChange:H=>ne(H.target.value),placeholder:"iPhone / Android App"}),j&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Xe,{label:u.mobilePairUrl,readOnly:!0,copyable:!0,value:j.pairingUrl}),(0,M.jsx)(Xe,{label:"Deep Link",readOnly:!0,copyable:!0,value:j.deepLinkUrl})]})]})}),(0,M.jsxs)(wa,{children:[(0,M.jsx)("span",{children:u.mobileNeedTunnel}),(0,M.jsx)(ce,{size:"sm",loading:re,style:{marginInlineStart:"auto"},onClick:()=>void E(),children:u.mobileGenBtn})]})]})]})]}),(0,M.jsx)(hi,{locale:e,title:u.guideTitle,description:u.guideDesc,topControls:(0,M.jsx)("div",{style:{marginTop:10},children:(0,M.jsx)(Xa,{"aria-label":u.guideModesAria,size:"sm",value:Ve,onChange:H=>rt(H),options:[{value:"quick",label:u.guideQuick},{value:"named",label:u.guideNamed},{value:"ai",label:u.guideAi}]})}),steps:Ea[Ve]}),(0,M.jsx)(cn,{open:ie,onOpenChange:w,size:"lg",title:u.promptModalTitle,description:u.promptModalDesc,children:(0,M.jsx)(ma,{language:"bash",filename:"cloudflare-setup-prompt.txt",wrap:!0,maxHeight:340,code:a?.cloudflare.defaultAiPrompt||"...",onCopy:()=>V.success(u.promptCopied)})})]})}var ye=L(P(),1);function n2(){let[e,t]=(0,yt.useState)(()=>lh()),[a,n]=(0,yt.useState)(()=>uh()),[l,i]=(0,yt.useState)("bind"),[u,c]=(0,yt.useState)(!0),[o,s]=(0,yt.useState)(null),[g,b]=(0,yt.useState)(null),[d,m]=(0,yt.useState)(null),[v,x]=(0,yt.useState)([]),[T,f]=(0,yt.useState)([]),r=Ot[a];(0,yt.useEffect)(()=>{ro(e)},[e]),(0,yt.useEffect)(()=>{fo(a)},[a]);let p=(0,yt.useCallback)(async()=>{try{let[S,A,k,D]=await Promise.all([pe("/api/reins/status"),pe(`/api/reins/guides?lang=${a}`),pe(`/api/reins/entries/schemas?lang=${a}`),pe("/api/reins/entries")]);b(S),m(A),x(k.schemas||[]),f(D.entries||[]),s(null)}catch(S){let A=S instanceof Error?S.message:String(S);s(A),V.error(r.syncError,{description:A})}finally{c(!1)}},[a,r.syncError]);(0,yt.useEffect)(()=>{p()},[p]),(0,yt.useEffect)(()=>{if(typeof window>"u"||!("__TAURI_INTERNALS__"in window))return;let S=A=>{let D=A.target?.closest?.("a[href]");if(!D||D.target!=="_blank")return;let Q=D.href;/^https?:\/\//i.test(Q)&&(A.preventDefault(),fetch("/api/reins/open-external",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:Q})}))};return document.addEventListener("click",S),()=>document.removeEventListener("click",S)},[]);let h=!!g?.t3.connected,_=g?.tunnel.status==="running"&&!!g?.tunnel.publicUrl,z=!!g?.accessKey.enabled,N=!!g?.service?.running;return(0,ye.jsxs)("div",{className:"reins-shell",children:[(0,ye.jsx)("header",{className:"reins-topbar",children:(0,ye.jsxs)("div",{className:"reins-topbar-inner",children:[(0,ye.jsxs)("div",{className:"reins-brand",children:[(0,ye.jsx)("span",{className:"reins-brand-mark",children:"T3"}),(0,ye.jsx)("span",{className:"reins-brand-title",children:"T3 Reins"}),(0,ye.jsx)(Oe,{tone:"purple",children:r.brandRole})]}),(0,ye.jsxs)("div",{className:"reins-status-bar",children:[(0,ye.jsx)(Oe,{tone:h?"success":g?.t3.effectiveOrigin?"warning":"danger",live:h,dot:!h,children:h?r.pills.t3Connected:g?.t3.effectiveOrigin?r.pills.t3Pending:r.pills.t3Missing}),(0,ye.jsx)(Oe,{tone:_?"info":"neutral",dot:!0,children:_?r.pills.tunnelOnline:`${r.pills.tunnelPrefix}${g?.tunnel.mode||r.pills.tunnelOff}`}),(0,ye.jsx)(Oe,{tone:z?"success":"warning",dot:!0,children:z?r.pills.akOn:r.pills.akOff}),(0,ye.jsx)(Oe,{tone:N?"success":"neutral",dot:!0,children:N?r.pills.svcRunning:r.pills.svcStopped}),(0,ye.jsx)(Xa,{"aria-label":"Language",size:"sm",value:a,onChange:S=>n(S),options:[{value:"en",label:"EN"},{value:"zh",label:"\u4E2D\u6587"}]}),(0,ye.jsx)(Xa,{"aria-label":"Theme",size:"sm",value:e,onChange:S=>t(S),options:[{value:"light",label:r.light},{value:"dark",label:r.dark}]}),(0,ye.jsx)("a",{className:"reins-link-btn",href:"/",target:"_blank",rel:"noopener",children:r.openT3})]})]})}),(0,ye.jsxs)("main",{className:"reins-main",children:[(0,ye.jsx)("div",{className:"reins-nav-row",children:(0,ye.jsx)(Xa,{"aria-label":"Main sections",kind:"tabs",variant:"underline",value:l,onChange:S=>i(S),options:[{value:"bind",label:r.tabs.bind},{value:"tunnel",label:r.tabs.tunnel},{value:"entries",label:r.tabs.entries,count:T.length||void 0},{value:"doctor",label:r.tabs.doctor}]})}),o&&!g&&(0,ye.jsx)(ut,{children:(0,ye.jsx)(ct,{children:(0,ye.jsxs)("div",{className:"reins-muted",children:[r.loadProblem,o]})})}),l==="bind"&&(0,ye.jsx)(bh,{locale:a,status:g,loading:u,onReload:p}),l==="tunnel"&&(0,ye.jsx)(wh,{locale:a,status:g,guides:d,onReload:p}),l==="entries"&&(0,ye.jsx)(Th,{locale:a,schemas:v,projects:g?.projects||[],providers:g?.providers||[],entries:T,guides:d,onReload:p}),l==="doctor"&&(0,ye.jsx)(xh,{locale:a,status:g,entries:T,onReload:p})]}),(0,ye.jsx)(ih,{position:"bottom-right"})]})}var Ch=document.getElementById("root");Ch&&(0,Eh.createRoot)(Ch).render((0,ye.jsx)(n2,{}));})();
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
