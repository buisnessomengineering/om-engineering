"use strict";(()=>{var QM=Object.create;var s0=Object.defineProperty;var jM=Object.getOwnPropertyDescriptor;var $M=Object.getOwnPropertyNames;var eb=Object.getPrototypeOf,tb=Object.prototype.hasOwnProperty;var Bn=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var ab=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of $M(e))!tb.call(t,i)&&i!==a&&s0(t,i,{get:()=>e[i],enumerable:!(n=jM(e,i))||n.enumerable});return t};var Qn=(t,e,a)=>(a=t!=null?QM(eb(t)):{},ab(e||!t||!t.__esModule?s0(a,"default",{value:t,enumerable:!0}):a,t));var g0=Bn(Nt=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function sh(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<Bu(i,e))t[n]=e,t[a]=i,a=n;else break e}}function On(t){return t.length===0?null:t[0]}function Nu(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>Bu(o,a))l<i&&0>Bu(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>Bu(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function Bu(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Nt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(o0=performance,Nt.unstable_now=function(){return o0.now()}):(ah=Date,l0=ah.now(),Nt.unstable_now=function(){return ah.now()-l0});var o0,ah,l0,jn=[],Ri=[],nb=1,ln=null,xa=3,rh=!1,Fo=!1,zo=!1,oh=!1,f0=typeof setTimeout=="function"?setTimeout:null,d0=typeof clearTimeout=="function"?clearTimeout:null,u0=typeof setImmediate<"u"?setImmediate:null;function Ou(t){for(var e=On(Ri);e!==null;){if(e.callback===null)Nu(Ri);else if(e.startTime<=t)Nu(Ri),e.sortIndex=e.expirationTime,sh(jn,e);else break;e=On(Ri)}}function lh(t){if(zo=!1,Ou(t),!Fo)if(On(jn)!==null)Fo=!0,fr||(fr=!0,cr());else{var e=On(Ri);e!==null&&uh(lh,e.startTime-t)}}var fr=!1,ko=-1,h0=5,p0=-1;function m0(){return oh?!0:!(Nt.unstable_now()-p0<h0)}function nh(){if(oh=!1,fr){var t=Nt.unstable_now();p0=t;var e=!0;try{e:{Fo=!1,zo&&(zo=!1,d0(ko),ko=-1),rh=!0;var a=xa;try{t:{for(Ou(t),ln=On(jn);ln!==null&&!(ln.expirationTime>t&&m0());){var n=ln.callback;if(typeof n=="function"){ln.callback=null,xa=ln.priorityLevel;var i=n(ln.expirationTime<=t);if(t=Nt.unstable_now(),typeof i=="function"){ln.callback=i,Ou(t),e=!0;break t}ln===On(jn)&&Nu(jn),Ou(t)}else Nu(jn);ln=On(jn)}if(ln!==null)e=!0;else{var s=On(Ri);s!==null&&uh(lh,s.startTime-t),e=!1}}break e}finally{ln=null,xa=a,rh=!1}e=void 0}}finally{e?cr():fr=!1}}}var cr;typeof u0=="function"?cr=function(){u0(nh)}:typeof MessageChannel<"u"?(ih=new MessageChannel,c0=ih.port2,ih.port1.onmessage=nh,cr=function(){c0.postMessage(null)}):cr=function(){f0(nh,0)};var ih,c0;function uh(t,e){ko=f0(function(){t(Nt.unstable_now())},e)}Nt.unstable_IdlePriority=5;Nt.unstable_ImmediatePriority=1;Nt.unstable_LowPriority=4;Nt.unstable_NormalPriority=3;Nt.unstable_Profiling=null;Nt.unstable_UserBlockingPriority=2;Nt.unstable_cancelCallback=function(t){t.callback=null};Nt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):h0=0<t?Math.floor(1e3/t):5};Nt.unstable_getCurrentPriorityLevel=function(){return xa};Nt.unstable_next=function(t){switch(xa){case 1:case 2:case 3:var e=3;break;default:e=xa}var a=xa;xa=e;try{return t()}finally{xa=a}};Nt.unstable_requestPaint=function(){oh=!0};Nt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=xa;xa=t;try{return e()}finally{xa=a}};Nt.unstable_scheduleCallback=function(t,e,a){var n=Nt.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:nb++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,sh(Ri,t),On(jn)===null&&t===On(Ri)&&(zo?(d0(ko),ko=-1):zo=!0,uh(lh,a-n))):(t.sortIndex=i,sh(jn,t),Fo||rh||(Fo=!0,fr||(fr=!0,cr()))),t};Nt.unstable_shouldYield=m0;Nt.unstable_wrapCallback=function(t){var e=xa;return function(){var a=xa;xa=e;try{return t.apply(this,arguments)}finally{xa=a}}}});var y0=Bn((kE,x0)=>{"use strict";x0.exports=g0()});var I0=Bn(We=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dh=Symbol.for("react.transitional.element"),ib=Symbol.for("react.portal"),sb=Symbol.for("react.fragment"),rb=Symbol.for("react.strict_mode"),ob=Symbol.for("react.profiler"),lb=Symbol.for("react.consumer"),ub=Symbol.for("react.context"),cb=Symbol.for("react.forward_ref"),fb=Symbol.for("react.suspense"),db=Symbol.for("react.memo"),b0=Symbol.for("react.lazy"),hb=Symbol.for("react.activity"),v0=Symbol.iterator;function pb(t){return t===null||typeof t!="object"?null:(t=v0&&t[v0]||t["@@iterator"],typeof t=="function"?t:null)}var C0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L0=Object.assign,A0={};function hr(t,e,a){this.props=t,this.context=e,this.refs=A0,this.updater=a||C0}hr.prototype.isReactComponent={};hr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};hr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function T0(){}T0.prototype=hr.prototype;function hh(t,e,a){this.props=t,this.context=e,this.refs=A0,this.updater=a||C0}var ph=hh.prototype=new T0;ph.constructor=hh;L0(ph,hr.prototype);ph.isPureReactComponent=!0;var _0=Array.isArray;function fh(){}var Rt={H:null,A:null,T:null,S:null},w0=Object.prototype.hasOwnProperty;function mh(t,e,a){var n=a.ref;return{$$typeof:dh,type:t,key:e,ref:n!==void 0?n:null,props:a}}function mb(t,e){return mh(t.type,e,t.props)}function gh(t){return typeof t=="object"&&t!==null&&t.$$typeof===dh}function gb(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var S0=/\/+/g;function ch(t,e){return typeof t=="object"&&t!==null&&t.key!=null?gb(""+t.key):e.toString(36)}function xb(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(fh,fh):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function dr(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case dh:case ib:r=!0;break;case b0:return r=t._init,dr(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+ch(t,0):n,_0(i)?(a="",r!=null&&(a=r.replace(S0,"$&/")+"/"),dr(i,e,a,"",function(u){return u})):i!=null&&(gh(i)&&(i=mb(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(S0,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(_0(t))for(var l=0;l<t.length;l++)n=t[l],s=o+ch(n,l),r+=dr(n,e,a,s,i);else if(l=pb(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+ch(n,l++),r+=dr(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return dr(xb(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function Fu(t,e,a){if(t==null)return t;var n=[],i=0;return dr(t,n,"","",function(s){return e.call(a,s,i++)}),n}function yb(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var M0=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},vb={map:Fu,forEach:function(t,e,a){Fu(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Fu(t,function(){e++}),e},toArray:function(t){return Fu(t,function(e){return e})||[]},only:function(t){if(!gh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};We.Activity=hb;We.Children=vb;We.Component=hr;We.Fragment=sb;We.Profiler=ob;We.PureComponent=hh;We.StrictMode=rb;We.Suspense=fb;We.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Rt;We.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Rt.H.useMemoCache(t)}};We.cache=function(t){return function(){return t.apply(null,arguments)}};We.cacheSignal=function(){return null};We.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=L0({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!w0.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return mh(t.type,i,n)};We.createContext=function(t){return t={$$typeof:ub,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:lb,_context:t},t};We.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)w0.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return mh(t,s,i)};We.createRef=function(){return{current:null}};We.forwardRef=function(t){return{$$typeof:cb,render:t}};We.isValidElement=gh;We.lazy=function(t){return{$$typeof:b0,_payload:{_status:-1,_result:t},_init:yb}};We.memo=function(t,e){return{$$typeof:db,type:t,compare:e===void 0?null:e}};We.startTransition=function(t){var e=Rt.T,a={};Rt.T=a;try{var n=t(),i=Rt.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(fh,M0)}catch(s){M0(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),Rt.T=e}};We.unstable_useCacheRefresh=function(){return Rt.H.useCacheRefresh()};We.use=function(t){return Rt.H.use(t)};We.useActionState=function(t,e,a){return Rt.H.useActionState(t,e,a)};We.useCallback=function(t,e){return Rt.H.useCallback(t,e)};We.useContext=function(t){return Rt.H.useContext(t)};We.useDebugValue=function(){};We.useDeferredValue=function(t,e){return Rt.H.useDeferredValue(t,e)};We.useEffect=function(t,e){return Rt.H.useEffect(t,e)};We.useEffectEvent=function(t){return Rt.H.useEffectEvent(t)};We.useId=function(){return Rt.H.useId()};We.useImperativeHandle=function(t,e,a){return Rt.H.useImperativeHandle(t,e,a)};We.useInsertionEffect=function(t,e){return Rt.H.useInsertionEffect(t,e)};We.useLayoutEffect=function(t,e){return Rt.H.useLayoutEffect(t,e)};We.useMemo=function(t,e){return Rt.H.useMemo(t,e)};We.useOptimistic=function(t,e){return Rt.H.useOptimistic(t,e)};We.useReducer=function(t,e,a){return Rt.H.useReducer(t,e,a)};We.useRef=function(t){return Rt.H.useRef(t)};We.useState=function(t){return Rt.H.useState(t)};We.useSyncExternalStore=function(t,e,a){return Rt.H.useSyncExternalStore(t,e,a)};We.useTransition=function(){return Rt.H.useTransition()};We.version="19.2.6"});var Cs=Bn((VE,E0)=>{"use strict";E0.exports=I0()});var D0=Bn(La=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _b=Cs();function R0(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Di(){}var Ca={d:{f:Di,r:function(){throw Error(R0(522))},D:Di,C:Di,L:Di,m:Di,X:Di,S:Di,M:Di},p:0,findDOMNode:null},Sb=Symbol.for("react.portal");function Mb(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Sb,key:n==null?null:""+n,children:t,containerInfo:e,implementation:a}}var Ho=_b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function zu(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}La.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ca;La.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(R0(299));return Mb(t,e,null,a)};La.flushSync=function(t){var e=Ho.T,a=Ca.p;try{if(Ho.T=null,Ca.p=2,t)return t()}finally{Ho.T=e,Ca.p=a,Ca.d.f()}};La.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Ca.d.C(t,e))};La.prefetchDNS=function(t){typeof t=="string"&&Ca.d.D(t)};La.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=zu(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Ca.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&Ca.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};La.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=zu(e.as,e.crossOrigin);Ca.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Ca.d.M(t)};La.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=zu(a,e.crossOrigin);Ca.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};La.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=zu(e.as,e.crossOrigin);Ca.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Ca.d.m(t)};La.requestFormReset=function(t){Ca.d.r(t)};La.unstable_batchedUpdates=function(t,e){return t(e)};La.useFormState=function(t,e,a){return Ho.H.useFormState(t,e,a)};La.useFormStatus=function(){return Ho.H.useHostTransitionStatus()};La.version="19.2.6"});var B0=Bn((qE,U0)=>{"use strict";function P0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(P0)}catch(t){console.error(t)}}P0(),U0.exports=D0()});var Y_=Bn(ff=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var aa=y0(),oy=Cs(),bb=B0();function te(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ly(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Tl(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function uy(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function cy(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function O0(t){if(Tl(t)!==t)throw Error(te(188))}function Cb(t){var e=t.alternate;if(!e){if(e=Tl(t),e===null)throw Error(te(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return O0(i),t;if(s===n)return O0(i),e;s=s.sibling}throw Error(te(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(te(189))}}if(a.alternate!==n)throw Error(te(190))}if(a.tag!==3)throw Error(te(188));return a.stateNode.current===a?t:e}function fy(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=fy(t),e!==null)return e;t=t.sibling}return null}var Ut=Object.assign,Lb=Symbol.for("react.element"),ku=Symbol.for("react.transitional.element"),Ko=Symbol.for("react.portal"),vr=Symbol.for("react.fragment"),dy=Symbol.for("react.strict_mode"),Jh=Symbol.for("react.profiler"),hy=Symbol.for("react.consumer"),ri=Symbol.for("react.context"),Wp=Symbol.for("react.forward_ref"),Qh=Symbol.for("react.suspense"),jh=Symbol.for("react.suspense_list"),Xp=Symbol.for("react.memo"),Pi=Symbol.for("react.lazy"),$h=Symbol.for("react.activity"),Ab=Symbol.for("react.memo_cache_sentinel"),N0=Symbol.iterator;function Vo(t){return t===null||typeof t!="object"?null:(t=N0&&t[N0]||t["@@iterator"],typeof t=="function"?t:null)}var Tb=Symbol.for("react.client.reference");function ep(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tb?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case vr:return"Fragment";case Jh:return"Profiler";case dy:return"StrictMode";case Qh:return"Suspense";case jh:return"SuspenseList";case $h:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Ko:return"Portal";case ri:return t.displayName||"Context";case hy:return(t._context.displayName||"Context")+".Consumer";case Wp:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Xp:return e=t.displayName||null,e!==null?e:ep(t.type)||"Memo";case Pi:e=t._payload,t=t._init;try{return ep(t(e))}catch{}}return null}var Jo=Array.isArray,Ne=oy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pt=bb.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Es={pending:!1,data:null,method:null,action:null},tp=[],_r=-1;function Hn(t){return{current:t}}function la(t){0>_r||(t.current=tp[_r],tp[_r]=null,_r--)}function It(t,e){_r++,tp[_r]=t.current,t.current=e}var kn=Hn(null),hl=Hn(null),qi=Hn(null),vc=Hn(null);function _c(t,e){switch(It(qi,e),It(hl,t),It(kn,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?qx(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=qx(e),t=P_(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}la(kn),It(kn,t)}function Fr(){la(kn),la(hl),la(qi)}function ap(t){t.memoizedState!==null&&It(vc,t);var e=kn.current,a=P_(e,t.type);e!==a&&(It(hl,t),It(kn,a))}function Sc(t){hl.current===t&&(la(kn),la(hl)),vc.current===t&&(la(vc),Cl._currentValue=Es)}var xh,F0;function As(t){if(xh===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);xh=e&&e[1]||"",F0=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+xh+t+F0}var yh=!1;function vh(t,e){if(!t||yh)return"";yh=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(p){var d=p}Reflect.construct(t,[],h)}else{try{h.call()}catch(p){d=p}t.call(h.prototype)}}else{try{throw Error()}catch(p){d=p}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(p){if(p&&d&&typeof p.stack=="string")return[p.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var f=`
`+l[n].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=n&&0<=i);break}}}finally{yh=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?As(a):""}function wb(t,e){switch(t.tag){case 26:case 27:case 5:return As(t.type);case 16:return As("Lazy");case 13:return t.child!==e&&e!==null?As("Suspense Fallback"):As("Suspense");case 19:return As("SuspenseList");case 0:case 15:return vh(t.type,!1);case 11:return vh(t.type.render,!1);case 1:return vh(t.type,!0);case 31:return As("Activity");default:return""}}function z0(t){try{var e="",a=null;do e+=wb(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var np=Object.prototype.hasOwnProperty,Yp=aa.unstable_scheduleCallback,_h=aa.unstable_cancelCallback,Ib=aa.unstable_shouldYield,Eb=aa.unstable_requestPaint,Za=aa.unstable_now,Rb=aa.unstable_getCurrentPriorityLevel,py=aa.unstable_ImmediatePriority,my=aa.unstable_UserBlockingPriority,Mc=aa.unstable_NormalPriority,Db=aa.unstable_LowPriority,gy=aa.unstable_IdlePriority,Pb=aa.log,Ub=aa.unstable_setDisableYieldValue,wl=null,Ka=null;function zi(t){if(typeof Pb=="function"&&Ub(t),Ka&&typeof Ka.setStrictMode=="function")try{Ka.setStrictMode(wl,t)}catch{}}var Ja=Math.clz32?Math.clz32:Nb,Bb=Math.log,Ob=Math.LN2;function Nb(t){return t>>>=0,t===0?32:31-(Bb(t)/Ob|0)|0}var Hu=256,Vu=262144,Gu=4194304;function Ts(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Zc(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=Ts(n):(r&=o,r!==0?i=Ts(r):a||(a=o&~t,a!==0&&(i=Ts(a))))):(o=n&~s,o!==0?i=Ts(o):r!==0?i=Ts(r):a||(a=n&~t,a!==0&&(i=Ts(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function Il(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Fb(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xy(){var t=Gu;return Gu<<=1,(Gu&62914560)===0&&(Gu=4194304),t}function Sh(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function El(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function zb(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var f=31-Ja(a),h=1<<f;o[f]=0,l[f]=-1;var d=u[f];if(d!==null)for(u[f]=null,f=0;f<d.length;f++){var p=d[f];p!==null&&(p.lane&=-536870913)}a&=~h}n!==0&&yy(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function yy(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Ja(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function vy(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-Ja(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function _y(t,e){var a=e&-e;return a=(a&42)!==0?1:Zp(a),(a&(t.suspendedLanes|e))!==0?0:a}function Zp(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Kp(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Sy(){var t=pt.p;return t!==0?t:(t=window.event,t===void 0?32:q_(t.type))}function k0(t,e){var a=pt.p;try{return pt.p=t,e()}finally{pt.p=a}}var ns=Math.random().toString(36).slice(2),da="__reactFiber$"+ns,Oa="__reactProps$"+ns,Kr="__reactContainer$"+ns,ip="__reactEvents$"+ns,kb="__reactListeners$"+ns,Hb="__reactHandles$"+ns,H0="__reactResources$"+ns,Rl="__reactMarker$"+ns;function Jp(t){delete t[da],delete t[Oa],delete t[ip],delete t[kb],delete t[Hb]}function Sr(t){var e=t[da];if(e)return e;for(var a=t.parentNode;a;){if(e=a[Kr]||a[da]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Kx(t);t!==null;){if(a=t[da])return a;t=Kx(t)}return e}t=a,a=t.parentNode}return null}function Jr(t){if(t=t[da]||t[Kr]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Qo(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(te(33))}function Rr(t){var e=t[H0];return e||(e=t[H0]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function oa(t){t[Rl]=!0}var My=new Set,by={};function ks(t,e){zr(t,e),zr(t+"Capture",e)}function zr(t,e){for(by[t]=e,t=0;t<e.length;t++)My.add(e[t])}var Vb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),V0={},G0={};function Gb(t){return np.call(G0,t)?!0:np.call(V0,t)?!1:Vb.test(t)?G0[t]=!0:(V0[t]=!0,!1)}function ic(t,e,a){if(Gb(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function qu(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function $n(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+n)}}function cn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Cy(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function qb(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function sp(t){if(!t._valueTracker){var e=Cy(t)?"checked":"value";t._valueTracker=qb(t,e,""+t[e])}}function Ly(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=Cy(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}function bc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Wb=/[\n"\\]/g;function hn(t){return t.replace(Wb,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function rp(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+cn(e)):t.value!==""+cn(e)&&(t.value=""+cn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?op(t,r,cn(e)):a!=null?op(t,r,cn(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+cn(o):t.removeAttribute("name")}function Ay(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){sp(t);return}a=a!=null?""+cn(a):"",e=e!=null?""+cn(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),sp(t)}function op(t,e,a){e==="number"&&bc(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Dr(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+cn(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function Ty(t,e,a){if(e!=null&&(e=""+cn(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+cn(a):""}function wy(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(te(92));if(Jo(n)){if(1<n.length)throw Error(te(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=cn(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),sp(t)}function kr(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var Xb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function q0(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||Xb.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Iy(t,e,a){if(e!=null&&typeof e!="object")throw Error(te(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&q0(t,i,n)}else for(var s in e)e.hasOwnProperty(s)&&q0(t,s,e[s])}function Qp(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Zb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function sc(t){return Zb.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function oi(){}var lp=null;function jp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Mr=null,Pr=null;function W0(t){var e=Jr(t);if(e&&(t=e.stateNode)){var a=t[Oa]||null;e:switch(t=e.stateNode,e.type){case"input":if(rp(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+hn(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[Oa]||null;if(!i)throw Error(te(90));rp(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&Ly(n)}break e;case"textarea":Ty(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&Dr(t,!!a.multiple,e,!1)}}}var Mh=!1;function Ey(t,e,a){if(Mh)return t(e,a);Mh=!0;try{var n=t(e);return n}finally{if(Mh=!1,(Mr!==null||Pr!==null)&&(of(),Mr&&(e=Mr,t=Pr,Pr=Mr=null,W0(e),t)))for(e=0;e<t.length;e++)W0(t[e])}}function pl(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Oa]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(te(231,e,typeof a));return a}var di=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),up=!1;if(di)try{pr={},Object.defineProperty(pr,"passive",{get:function(){up=!0}}),window.addEventListener("test",pr,pr),window.removeEventListener("test",pr,pr)}catch{up=!1}var pr,ki=null,$p=null,rc=null;function Ry(){if(rc)return rc;var t,e=$p,a=e.length,n,i="value"in ki?ki.value:ki.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return rc=i.slice(t,1<n?1-n:void 0)}function oc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Wu(){return!0}function X0(){return!1}function Na(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Wu:X0,this.isPropagationStopped=X0,this}return Ut(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Wu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Wu)},persist:function(){},isPersistent:Wu}),e}var Hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kc=Na(Hs),Dl=Ut({},Hs,{view:0,detail:0}),Kb=Na(Dl),bh,Ch,Go,Jc=Ut({},Dl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:em,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Go&&(Go&&t.type==="mousemove"?(bh=t.screenX-Go.screenX,Ch=t.screenY-Go.screenY):Ch=bh=0,Go=t),bh)},movementY:function(t){return"movementY"in t?t.movementY:Ch}}),Y0=Na(Jc),Jb=Ut({},Jc,{dataTransfer:0}),Qb=Na(Jb),jb=Ut({},Dl,{relatedTarget:0}),Lh=Na(jb),$b=Ut({},Hs,{animationName:0,elapsedTime:0,pseudoElement:0}),e1=Na($b),t1=Ut({},Hs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),a1=Na(t1),n1=Ut({},Hs,{data:0}),Z0=Na(n1),i1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},s1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},r1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function o1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=r1[t])?!!e[t]:!1}function em(){return o1}var l1=Ut({},Dl,{key:function(t){if(t.key){var e=i1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=oc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?s1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:em,charCode:function(t){return t.type==="keypress"?oc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?oc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),u1=Na(l1),c1=Ut({},Jc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),K0=Na(c1),f1=Ut({},Dl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:em}),d1=Na(f1),h1=Ut({},Hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),p1=Na(h1),m1=Ut({},Jc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),g1=Na(m1),x1=Ut({},Hs,{newState:0,oldState:0}),y1=Na(x1),v1=[9,13,27,32],tm=di&&"CompositionEvent"in window,el=null;di&&"documentMode"in document&&(el=document.documentMode);var _1=di&&"TextEvent"in window&&!el,Dy=di&&(!tm||el&&8<el&&11>=el),J0=" ",Q0=!1;function Py(t,e){switch(t){case"keyup":return v1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Uy(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var br=!1;function S1(t,e){switch(t){case"compositionend":return Uy(e);case"keypress":return e.which!==32?null:(Q0=!0,J0);case"textInput":return t=e.data,t===J0&&Q0?null:t;default:return null}}function M1(t,e){if(br)return t==="compositionend"||!tm&&Py(t,e)?(t=Ry(),rc=$p=ki=null,br=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Dy&&e.locale!=="ko"?null:e.data;default:return null}}var b1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function j0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!b1[t.type]:e==="textarea"}function By(t,e,a,n){Mr?Pr?Pr.push(n):Pr=[n]:Mr=n,e=Hc(e,"onChange"),0<e.length&&(a=new Kc("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var tl=null,ml=null;function C1(t){E_(t,0)}function Qc(t){var e=Qo(t);if(Ly(e))return t}function $0(t,e){if(t==="change")return e}var Oy=!1;di&&(di?(Yu="oninput"in document,Yu||(Ah=document.createElement("div"),Ah.setAttribute("oninput","return;"),Yu=typeof Ah.oninput=="function"),Xu=Yu):Xu=!1,Oy=Xu&&(!document.documentMode||9<document.documentMode));var Xu,Yu,Ah;function ex(){tl&&(tl.detachEvent("onpropertychange",Ny),ml=tl=null)}function Ny(t){if(t.propertyName==="value"&&Qc(ml)){var e=[];By(e,ml,t,jp(t)),Ey(C1,e)}}function L1(t,e,a){t==="focusin"?(ex(),tl=e,ml=a,tl.attachEvent("onpropertychange",Ny)):t==="focusout"&&ex()}function A1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Qc(ml)}function T1(t,e){if(t==="click")return Qc(e)}function w1(t,e){if(t==="input"||t==="change")return Qc(e)}function I1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ja=typeof Object.is=="function"?Object.is:I1;function gl(t,e){if(ja(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!np.call(e,i)||!ja(t[i],e[i]))return!1}return!0}function tx(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ax(t,e){var a=tx(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=tx(a)}}function Fy(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Fy(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function zy(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=bc(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=bc(t.document)}return e}function am(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var E1=di&&"documentMode"in document&&11>=document.documentMode,Cr=null,cp=null,al=null,fp=!1;function nx(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;fp||Cr==null||Cr!==bc(n)||(n=Cr,"selectionStart"in n&&am(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),al&&gl(al,n)||(al=n,n=Hc(cp,"onSelect"),0<n.length&&(e=new Kc("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Cr)))}function Ls(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Lr={animationend:Ls("Animation","AnimationEnd"),animationiteration:Ls("Animation","AnimationIteration"),animationstart:Ls("Animation","AnimationStart"),transitionrun:Ls("Transition","TransitionRun"),transitionstart:Ls("Transition","TransitionStart"),transitioncancel:Ls("Transition","TransitionCancel"),transitionend:Ls("Transition","TransitionEnd")},Th={},ky={};di&&(ky=document.createElement("div").style,"AnimationEvent"in window||(delete Lr.animationend.animation,delete Lr.animationiteration.animation,delete Lr.animationstart.animation),"TransitionEvent"in window||delete Lr.transitionend.transition);function Vs(t){if(Th[t])return Th[t];if(!Lr[t])return t;var e=Lr[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in ky)return Th[t]=e[a];return t}var Hy=Vs("animationend"),Vy=Vs("animationiteration"),Gy=Vs("animationstart"),R1=Vs("transitionrun"),D1=Vs("transitionstart"),P1=Vs("transitioncancel"),qy=Vs("transitionend"),Wy=new Map,dp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");dp.push("scrollEnd");function Ln(t,e){Wy.set(t,e),ks(e,[t])}var Cc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},un=[],Ar=0,nm=0;function jc(){for(var t=Ar,e=nm=Ar=0;e<t;){var a=un[e];un[e++]=null;var n=un[e];un[e++]=null;var i=un[e];un[e++]=null;var s=un[e];if(un[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&Xy(a,i,s)}}function $c(t,e,a,n){un[Ar++]=t,un[Ar++]=e,un[Ar++]=a,un[Ar++]=n,nm|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function im(t,e,a,n){return $c(t,e,a,n),Lc(t)}function Gs(t,e){return $c(t,null,null,e),Lc(t)}function Xy(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-Ja(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function Lc(t){if(50<fl)throw fl=0,Pp=null,Error(te(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Tr={};function U1(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xa(t,e,a,n){return new U1(t,e,a,n)}function sm(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ui(t,e){var a=t.alternate;return a===null?(a=Xa(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Yy(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function lc(t,e,a,n,i,s){var r=0;if(n=t,typeof t=="function")sm(t)&&(r=1);else if(typeof t=="string")r=NC(t,a,kn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case $h:return t=Xa(31,a,e,i),t.elementType=$h,t.lanes=s,t;case vr:return Rs(a.children,i,s,e);case dy:r=8,i|=24;break;case Jh:return t=Xa(12,a,e,i|2),t.elementType=Jh,t.lanes=s,t;case Qh:return t=Xa(13,a,e,i),t.elementType=Qh,t.lanes=s,t;case jh:return t=Xa(19,a,e,i),t.elementType=jh,t.lanes=s,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ri:r=10;break e;case hy:r=9;break e;case Wp:r=11;break e;case Xp:r=14;break e;case Pi:r=16,n=null;break e}r=29,a=Error(te(130,t===null?"null":typeof t,"")),n=null}return e=Xa(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function Rs(t,e,a,n){return t=Xa(7,t,n,e),t.lanes=a,t}function wh(t,e,a){return t=Xa(6,t,null,e),t.lanes=a,t}function Zy(t){var e=Xa(18,null,null,0);return e.stateNode=t,e}function Ih(t,e,a){return e=Xa(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var ix=new WeakMap;function pn(t,e){if(typeof t=="object"&&t!==null){var a=ix.get(t);return a!==void 0?a:(e={value:t,source:e,stack:z0(e)},ix.set(t,e),e)}return{value:t,source:e,stack:z0(e)}}var wr=[],Ir=0,Ac=null,xl=0,fn=[],dn=0,$i=null,Nn=1,Fn="";function ii(t,e){wr[Ir++]=xl,wr[Ir++]=Ac,Ac=t,xl=e}function Ky(t,e,a){fn[dn++]=Nn,fn[dn++]=Fn,fn[dn++]=$i,$i=t;var n=Nn;t=Fn;var i=32-Ja(n)-1;n&=~(1<<i),a+=1;var s=32-Ja(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,Nn=1<<32-Ja(e)+i|a<<i|n,Fn=s+t}else Nn=1<<s|a<<i|n,Fn=t}function rm(t){t.return!==null&&(ii(t,1),Ky(t,1,0))}function om(t){for(;t===Ac;)Ac=wr[--Ir],wr[Ir]=null,xl=wr[--Ir],wr[Ir]=null;for(;t===$i;)$i=fn[--dn],fn[dn]=null,Fn=fn[--dn],fn[dn]=null,Nn=fn[--dn],fn[dn]=null}function Jy(t,e){fn[dn++]=Nn,fn[dn++]=Fn,fn[dn++]=$i,Nn=e.id,Fn=e.overflow,$i=t}var ha=null,Pt=null,nt=!1,Wi=null,mn=!1,hp=Error(te(519));function es(t){var e=Error(te(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw yl(pn(e,t)),hp}function sx(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[da]=t,e[Oa]=n,a){case"dialog":Qe("cancel",e),Qe("close",e);break;case"iframe":case"object":case"embed":Qe("load",e);break;case"video":case"audio":for(a=0;a<Ml.length;a++)Qe(Ml[a],e);break;case"source":Qe("error",e);break;case"img":case"image":case"link":Qe("error",e),Qe("load",e);break;case"details":Qe("toggle",e);break;case"input":Qe("invalid",e),Ay(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Qe("invalid",e);break;case"textarea":Qe("invalid",e),wy(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||D_(e.textContent,a)?(n.popover!=null&&(Qe("beforetoggle",e),Qe("toggle",e)),n.onScroll!=null&&Qe("scroll",e),n.onScrollEnd!=null&&Qe("scrollend",e),n.onClick!=null&&(e.onclick=oi),e=!0):e=!1,e||es(t,!0)}function rx(t){for(ha=t.return;ha;)switch(ha.tag){case 5:case 31:case 13:mn=!1;return;case 27:case 3:mn=!0;return;default:ha=ha.return}}function mr(t){if(t!==ha)return!1;if(!nt)return rx(t),nt=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Fp(t.type,t.memoizedProps)),a=!a),a&&Pt&&es(t),rx(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(te(317));Pt=Zx(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(te(317));Pt=Zx(t)}else e===27?(e=Pt,is(t.type)?(t=Vp,Vp=null,Pt=t):Pt=e):Pt=ha?xn(t.stateNode.nextSibling):null;return!0}function Bs(){Pt=ha=null,nt=!1}function Eh(){var t=Wi;return t!==null&&(Ua===null?Ua=t:Ua.push.apply(Ua,t),Wi=null),t}function yl(t){Wi===null?Wi=[t]:Wi.push(t)}var pp=Hn(null),qs=null,li=null;function Bi(t,e,a){It(pp,e._currentValue),e._currentValue=a}function ci(t){t._currentValue=pp.current,la(pp)}function mp(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function gp(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),mp(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(te(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),mp(r,a,t),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Qr(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(te(387));if(r=r.memoizedProps,r!==null){var o=i.type;ja(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===vc.current){if(r=i.alternate,r===null)throw Error(te(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(Cl):t=[Cl])}i=i.return}t!==null&&gp(e,t,a,n),e.flags|=262144}function Tc(t){for(t=t.firstContext;t!==null;){if(!ja(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Os(t){qs=t,li=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function pa(t){return Qy(qs,t)}function Zu(t,e){return qs===null&&Os(t),Qy(t,e)}function Qy(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},li===null){if(t===null)throw Error(te(308));li=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else li=li.next=e;return a}var B1=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},O1=aa.unstable_scheduleCallback,N1=aa.unstable_NormalPriority,jt={$$typeof:ri,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function lm(){return{controller:new B1,data:new Map,refCount:0}}function Pl(t){t.refCount--,t.refCount===0&&O1(N1,function(){t.controller.abort()})}var nl=null,xp=0,Hr=0,Ur=null;function F1(t,e){if(nl===null){var a=nl=[];xp=0,Hr=Pm(),Ur={status:"pending",value:void 0,then:function(n){a.push(n)}}}return xp++,e.then(ox,ox),e}function ox(){if(--xp===0&&nl!==null){Ur!==null&&(Ur.status="fulfilled");var t=nl;nl=null,Hr=0,Ur=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function z1(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var lx=Ne.S;Ne.S=function(t,e){f_=Za(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&F1(t,e),lx!==null&&lx(t,e)};var Ds=Hn(null);function um(){var t=Ds.current;return t!==null?t:Tt.pooledCache}function uc(t,e){e===null?It(Ds,Ds.current):It(Ds,e.pool)}function jy(){var t=um();return t===null?null:{parent:jt._currentValue,pool:t}}var jr=Error(te(460)),cm=Error(te(474)),ef=Error(te(542)),wc={then:function(){}};function ux(t){return t=t.status,t==="fulfilled"||t==="rejected"}function $y(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(oi,oi),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,fx(t),t;default:if(typeof e.status=="string")e.then(oi,oi);else{if(t=Tt,t!==null&&100<t.shellSuspendCounter)throw Error(te(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,fx(t),t}throw Ps=e,jr}}function ws(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ps=a,jr):a}}var Ps=null;function cx(){if(Ps===null)throw Error(te(459));var t=Ps;return Ps=null,t}function fx(t){if(t===jr||t===ef)throw Error(te(483))}var Br=null,vl=0;function Ku(t){var e=vl;return vl+=1,Br===null&&(Br=[]),$y(Br,t,e)}function qo(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Ju(t,e){throw e.$$typeof===Lb?Error(te(525)):(t=Object.prototype.toString.call(e),Error(te(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function ev(t){function e(c,g){if(t){var v=c.deletions;v===null?(c.deletions=[g],c.flags|=16):v.push(g)}}function a(c,g){if(!t)return null;for(;g!==null;)e(c,g),g=g.sibling;return null}function n(c){for(var g=new Map;c!==null;)c.key!==null?g.set(c.key,c):g.set(c.index,c),c=c.sibling;return g}function i(c,g){return c=ui(c,g),c.index=0,c.sibling=null,c}function s(c,g,v){return c.index=v,t?(v=c.alternate,v!==null?(v=v.index,v<g?(c.flags|=67108866,g):v):(c.flags|=67108866,g)):(c.flags|=1048576,g)}function r(c){return t&&c.alternate===null&&(c.flags|=67108866),c}function o(c,g,v,y){return g===null||g.tag!==6?(g=wh(v,c.mode,y),g.return=c,g):(g=i(g,v),g.return=c,g)}function l(c,g,v,y){var L=v.type;return L===vr?f(c,g,v.props.children,y,v.key):g!==null&&(g.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Pi&&ws(L)===g.type)?(g=i(g,v.props),qo(g,v),g.return=c,g):(g=lc(v.type,v.key,v.props,null,c.mode,y),qo(g,v),g.return=c,g)}function u(c,g,v,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==v.containerInfo||g.stateNode.implementation!==v.implementation?(g=Ih(v,c.mode,y),g.return=c,g):(g=i(g,v.children||[]),g.return=c,g)}function f(c,g,v,y,L){return g===null||g.tag!==7?(g=Rs(v,c.mode,y,L),g.return=c,g):(g=i(g,v),g.return=c,g)}function h(c,g,v){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=wh(""+g,c.mode,v),g.return=c,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ku:return v=lc(g.type,g.key,g.props,null,c.mode,v),qo(v,g),v.return=c,v;case Ko:return g=Ih(g,c.mode,v),g.return=c,g;case Pi:return g=ws(g),h(c,g,v)}if(Jo(g)||Vo(g))return g=Rs(g,c.mode,v,null),g.return=c,g;if(typeof g.then=="function")return h(c,Ku(g),v);if(g.$$typeof===ri)return h(c,Zu(c,g),v);Ju(c,g)}return null}function d(c,g,v,y){var L=g!==null?g.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return L!==null?null:o(c,g,""+v,y);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ku:return v.key===L?l(c,g,v,y):null;case Ko:return v.key===L?u(c,g,v,y):null;case Pi:return v=ws(v),d(c,g,v,y)}if(Jo(v)||Vo(v))return L!==null?null:f(c,g,v,y,null);if(typeof v.then=="function")return d(c,g,Ku(v),y);if(v.$$typeof===ri)return d(c,g,Zu(c,v),y);Ju(c,v)}return null}function p(c,g,v,y,L){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return c=c.get(v)||null,o(g,c,""+y,L);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ku:return c=c.get(y.key===null?v:y.key)||null,l(g,c,y,L);case Ko:return c=c.get(y.key===null?v:y.key)||null,u(g,c,y,L);case Pi:return y=ws(y),p(c,g,v,y,L)}if(Jo(y)||Vo(y))return c=c.get(v)||null,f(g,c,y,L,null);if(typeof y.then=="function")return p(c,g,v,Ku(y),L);if(y.$$typeof===ri)return p(c,g,v,Zu(g,y),L);Ju(g,y)}return null}function x(c,g,v,y){for(var L=null,w=null,T=g,D=g=0,M=null;T!==null&&D<v.length;D++){T.index>D?(M=T,T=null):M=T.sibling;var C=d(c,T,v[D],y);if(C===null){T===null&&(T=M);break}t&&T&&C.alternate===null&&e(c,T),g=s(C,g,D),w===null?L=C:w.sibling=C,w=C,T=M}if(D===v.length)return a(c,T),nt&&ii(c,D),L;if(T===null){for(;D<v.length;D++)T=h(c,v[D],y),T!==null&&(g=s(T,g,D),w===null?L=T:w.sibling=T,w=T);return nt&&ii(c,D),L}for(T=n(T);D<v.length;D++)M=p(T,c,D,v[D],y),M!==null&&(t&&M.alternate!==null&&T.delete(M.key===null?D:M.key),g=s(M,g,D),w===null?L=M:w.sibling=M,w=M);return t&&T.forEach(function(P){return e(c,P)}),nt&&ii(c,D),L}function _(c,g,v,y){if(v==null)throw Error(te(151));for(var L=null,w=null,T=g,D=g=0,M=null,C=v.next();T!==null&&!C.done;D++,C=v.next()){T.index>D?(M=T,T=null):M=T.sibling;var P=d(c,T,C.value,y);if(P===null){T===null&&(T=M);break}t&&T&&P.alternate===null&&e(c,T),g=s(P,g,D),w===null?L=P:w.sibling=P,w=P,T=M}if(C.done)return a(c,T),nt&&ii(c,D),L;if(T===null){for(;!C.done;D++,C=v.next())C=h(c,C.value,y),C!==null&&(g=s(C,g,D),w===null?L=C:w.sibling=C,w=C);return nt&&ii(c,D),L}for(T=n(T);!C.done;D++,C=v.next())C=p(T,c,D,C.value,y),C!==null&&(t&&C.alternate!==null&&T.delete(C.key===null?D:C.key),g=s(C,g,D),w===null?L=C:w.sibling=C,w=C);return t&&T.forEach(function(B){return e(c,B)}),nt&&ii(c,D),L}function m(c,g,v,y){if(typeof v=="object"&&v!==null&&v.type===vr&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case ku:e:{for(var L=v.key;g!==null;){if(g.key===L){if(L=v.type,L===vr){if(g.tag===7){a(c,g.sibling),y=i(g,v.props.children),y.return=c,c=y;break e}}else if(g.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Pi&&ws(L)===g.type){a(c,g.sibling),y=i(g,v.props),qo(y,v),y.return=c,c=y;break e}a(c,g);break}else e(c,g);g=g.sibling}v.type===vr?(y=Rs(v.props.children,c.mode,y,v.key),y.return=c,c=y):(y=lc(v.type,v.key,v.props,null,c.mode,y),qo(y,v),y.return=c,c=y)}return r(c);case Ko:e:{for(L=v.key;g!==null;){if(g.key===L)if(g.tag===4&&g.stateNode.containerInfo===v.containerInfo&&g.stateNode.implementation===v.implementation){a(c,g.sibling),y=i(g,v.children||[]),y.return=c,c=y;break e}else{a(c,g);break}else e(c,g);g=g.sibling}y=Ih(v,c.mode,y),y.return=c,c=y}return r(c);case Pi:return v=ws(v),m(c,g,v,y)}if(Jo(v))return x(c,g,v,y);if(Vo(v)){if(L=Vo(v),typeof L!="function")throw Error(te(150));return v=L.call(v),_(c,g,v,y)}if(typeof v.then=="function")return m(c,g,Ku(v),y);if(v.$$typeof===ri)return m(c,g,Zu(c,v),y);Ju(c,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,g!==null&&g.tag===6?(a(c,g.sibling),y=i(g,v),y.return=c,c=y):(a(c,g),y=wh(v,c.mode,y),y.return=c,c=y),r(c)):a(c,g)}return function(c,g,v,y){try{vl=0;var L=m(c,g,v,y);return Br=null,L}catch(T){if(T===jr||T===ef)throw T;var w=Xa(29,T,null,c.mode);return w.lanes=y,w.return=c,w}}}var Ns=ev(!0),tv=ev(!1),Ui=!1;function fm(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yp(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Xi(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Yi(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(ht&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=Lc(t),Xy(t,null,a),e}return $c(t,n,e,a),Lc(t)}function il(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,vy(t,a)}}function Rh(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var vp=!1;function sl(){if(vp){var t=Ur;if(t!==null)throw t}}function rl(t,e,a,n){vp=!1;var i=t.updateQueue;Ui=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var h=i.baseState;r=0,f=u=l=null,o=s;do{var d=o.lane&-536870913,p=d!==o.lane;if(p?(tt&d)===d:(n&d)===d){d!==0&&d===Hr&&(vp=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,_=o;d=e;var m=a;switch(_.tag){case 1:if(x=_.payload,typeof x=="function"){h=x.call(m,h,d);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=_.payload,d=typeof x=="function"?x.call(m,h,d):x,d==null)break e;h=Ut({},h,d);break e;case 2:Ui=!0}}d=o.callback,d!==null&&(t.flags|=64,p&&(t.flags|=8192),p=i.callbacks,p===null?i.callbacks=[d]:p.push(d))}else p={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=p,l=h):f=f.next=p,r|=d;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;p=o,o=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(!0);f===null&&(l=h),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=f,s===null&&(i.shared.lanes=0),as|=r,t.lanes=r,t.memoizedState=h}}function av(t,e){if(typeof t!="function")throw Error(te(191,t));t.call(e)}function nv(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)av(a[t],e)}var Vr=Hn(null),Ic=Hn(0);function dx(t,e){t=gi,It(Ic,t),It(Vr,e),gi=t|e.baseLanes}function _p(){It(Ic,gi),It(Vr,Vr.current)}function dm(){gi=Ic.current,la(Vr),la(Ic)}var $a=Hn(null),gn=null;function Oi(t){var e=t.alternate;It(Zt,Zt.current&1),It($a,t),gn===null&&(e===null||Vr.current!==null||e.memoizedState!==null)&&(gn=t)}function Sp(t){It(Zt,Zt.current),It($a,t),gn===null&&(gn=t)}function iv(t){t.tag===22?(It(Zt,Zt.current),It($a,t),gn===null&&(gn=t)):Ni(t)}function Ni(){It(Zt,Zt.current),It($a,$a.current)}function Wa(t){la($a),gn===t&&(gn=null),la(Zt)}var Zt=Hn(0);function Ec(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||kp(a)||Hp(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var hi=0,Xe=null,Mt=null,Jt=null,Rc=!1,Or=!1,Fs=!1,Dc=0,_l=0,Nr=null,k1=0;function Wt(){throw Error(te(321))}function hm(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!ja(t[a],e[a]))return!1;return!0}function pm(t,e,a,n,i,s){return hi=s,Xe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ne.H=t===null||t.memoizedState===null?Bv:Lm,Fs=!1,s=a(n,i),Fs=!1,Or&&(s=rv(e,a,n,i)),sv(t),s}function sv(t){Ne.H=Sl;var e=Mt!==null&&Mt.next!==null;if(hi=0,Jt=Mt=Xe=null,Rc=!1,_l=0,Nr=null,e)throw Error(te(300));t===null||$t||(t=t.dependencies,t!==null&&Tc(t)&&($t=!0))}function rv(t,e,a,n){Xe=t;var i=0;do{if(Or&&(Nr=null),_l=0,Or=!1,25<=i)throw Error(te(301));if(i+=1,Jt=Mt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Ne.H=Ov,s=e(a,n)}while(Or);return s}function H1(){var t=Ne.H,e=t.useState()[0];return e=typeof e.then=="function"?Ul(e):e,t=t.useState()[0],(Mt!==null?Mt.memoizedState:null)!==t&&(Xe.flags|=1024),e}function mm(){var t=Dc!==0;return Dc=0,t}function gm(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function xm(t){if(Rc){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Rc=!1}hi=0,Jt=Mt=Xe=null,Or=!1,_l=Dc=0,Nr=null}function Aa(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Jt===null?Xe.memoizedState=Jt=t:Jt=Jt.next=t,Jt}function Kt(){if(Mt===null){var t=Xe.alternate;t=t!==null?t.memoizedState:null}else t=Mt.next;var e=Jt===null?Xe.memoizedState:Jt.next;if(e!==null)Jt=e,Mt=t;else{if(t===null)throw Xe.alternate===null?Error(te(467)):Error(te(310));Mt=t,t={memoizedState:Mt.memoizedState,baseState:Mt.baseState,baseQueue:Mt.baseQueue,queue:Mt.queue,next:null},Jt===null?Xe.memoizedState=Jt=t:Jt=Jt.next=t}return Jt}function tf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ul(t){var e=_l;return _l+=1,Nr===null&&(Nr=[]),t=$y(Nr,t,e),e=Xe,(Jt===null?e.memoizedState:Jt.next)===null&&(e=e.alternate,Ne.H=e===null||e.memoizedState===null?Bv:Lm),t}function af(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ul(t);if(t.$$typeof===ri)return pa(t)}throw Error(te(438,String(t)))}function ym(t){var e=null,a=Xe.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=Xe.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=tf(),Xe.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=Ab;return e.index++,a}function pi(t,e){return typeof e=="function"?e(t):e}function cc(t){var e=Kt();return vm(e,Mt,t)}function vm(t,e,a){var n=t.queue;if(n===null)throw Error(te(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,f=!1;do{var h=u.lane&-536870913;if(h!==u.lane?(tt&h)===h:(hi&h)===h){var d=u.revertLane;if(d===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),h===Hr&&(f=!0);else if((hi&d)===d){u=u.next,d===Hr&&(f=!0);continue}else h={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=h,r=s):l=l.next=h,Xe.lanes|=d,as|=d;h=u.action,Fs&&a(s,h),s=u.hasEagerState?u.eagerState:a(s,h)}else d={lane:h,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=d,r=s):l=l.next=d,Xe.lanes|=h,as|=h;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!ja(s,t.memoizedState)&&($t=!0,f&&(a=Ur,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function Dh(t){var e=Kt(),a=e.queue;if(a===null)throw Error(te(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);ja(s,e.memoizedState)||($t=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function ov(t,e,a){var n=Xe,i=Kt(),s=nt;if(s){if(a===void 0)throw Error(te(407));a=a()}else a=e();var r=!ja((Mt||i).memoizedState,a);if(r&&(i.memoizedState=a,$t=!0),i=i.queue,_m(cv.bind(null,n,i,t),[t]),i.getSnapshot!==e||r||Jt!==null&&Jt.memoizedState.tag&1){if(n.flags|=2048,Gr(9,{destroy:void 0},uv.bind(null,n,i,a,e),null),Tt===null)throw Error(te(349));s||(hi&127)!==0||lv(n,e,a)}return a}function lv(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=Xe.updateQueue,e===null?(e=tf(),Xe.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function uv(t,e,a,n){e.value=a,e.getSnapshot=n,fv(e)&&dv(t)}function cv(t,e,a){return a(function(){fv(e)&&dv(t)})}function fv(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!ja(t,a)}catch{return!0}}function dv(t){var e=Gs(t,2);e!==null&&Ba(e,t,2)}function Mp(t){var e=Aa();if(typeof t=="function"){var a=t;if(t=a(),Fs){zi(!0);try{a()}finally{zi(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pi,lastRenderedState:t},e}function hv(t,e,a,n){return t.baseState=a,vm(t,Mt,typeof n=="function"?n:pi)}function V1(t,e,a,n,i){if(sf(t))throw Error(te(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Ne.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,pv(e,s)):(s.next=a.next,e.pending=a.next=s)}}function pv(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=Ne.T,r={};Ne.T=r;try{var o=a(i,n),l=Ne.S;l!==null&&l(r,o),hx(t,e,o)}catch(u){bp(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Ne.T=s}}else try{s=a(i,n),hx(t,e,s)}catch(u){bp(t,e,u)}}function hx(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){px(t,e,n)},function(n){return bp(t,e,n)}):px(t,e,a)}function px(t,e,a){e.status="fulfilled",e.value=a,mv(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,pv(t,a)))}function bp(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,mv(e),e=e.next;while(e!==n)}t.action=null}function mv(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function gv(t,e){return e}function mx(t,e){if(nt){var a=Tt.formState;if(a!==null){e:{var n=Xe;if(nt){if(Pt){t:{for(var i=Pt,s=mn;i.nodeType!==8;){if(!s){i=null;break t}if(i=xn(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){Pt=xn(i.nextSibling),n=i.data==="F!";break e}}es(n)}n=!1}n&&(e=a[0])}}return a=Aa(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gv,lastRenderedState:e},a.queue=n,a=Dv.bind(null,Xe,n),n.dispatch=a,n=Mp(!1),s=Cm.bind(null,Xe,!1,n.queue),n=Aa(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=V1.bind(null,Xe,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function gx(t){var e=Kt();return xv(e,Mt,t)}function xv(t,e,a){if(e=vm(t,e,gv)[0],t=cc(pi)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=Ul(e)}catch(r){throw r===jr?ef:r}else n=e;e=Kt();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(Xe.flags|=2048,Gr(9,{destroy:void 0},G1.bind(null,i,a),null)),[n,s,t]}function G1(t,e){t.action=e}function xx(t){var e=Kt(),a=Mt;if(a!==null)return xv(e,a,t);Kt(),e=e.memoizedState,a=Kt();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function Gr(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=Xe.updateQueue,e===null&&(e=tf(),Xe.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function yv(){return Kt().memoizedState}function fc(t,e,a,n){var i=Aa();Xe.flags|=t,i.memoizedState=Gr(1|e,{destroy:void 0},a,n===void 0?null:n)}function nf(t,e,a,n){var i=Kt();n=n===void 0?null:n;var s=i.memoizedState.inst;Mt!==null&&n!==null&&hm(n,Mt.memoizedState.deps)?i.memoizedState=Gr(e,s,a,n):(Xe.flags|=t,i.memoizedState=Gr(1|e,s,a,n))}function yx(t,e){fc(8390656,8,t,e)}function _m(t,e){nf(2048,8,t,e)}function q1(t){Xe.flags|=4;var e=Xe.updateQueue;if(e===null)e=tf(),Xe.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function vv(t){var e=Kt().memoizedState;return q1({ref:e,nextImpl:t}),function(){if((ht&2)!==0)throw Error(te(440));return e.impl.apply(void 0,arguments)}}function _v(t,e){return nf(4,2,t,e)}function Sv(t,e){return nf(4,4,t,e)}function Mv(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function bv(t,e,a){a=a!=null?a.concat([t]):null,nf(4,4,Mv.bind(null,e,t),a)}function Sm(){}function Cv(t,e){var a=Kt();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&hm(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function Lv(t,e){var a=Kt();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&hm(e,n[1]))return n[0];if(n=t(),Fs){zi(!0);try{t()}finally{zi(!1)}}return a.memoizedState=[n,e],n}function Mm(t,e,a){return a===void 0||(hi&1073741824)!==0&&(tt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=h_(),Xe.lanes|=t,as|=t,a)}function Av(t,e,a,n){return ja(a,e)?a:Vr.current!==null?(t=Mm(t,a,n),ja(t,e)||($t=!0),t):(hi&42)===0||(hi&1073741824)!==0&&(tt&261930)===0?($t=!0,t.memoizedState=a):(t=h_(),Xe.lanes|=t,as|=t,e)}function Tv(t,e,a,n,i){var s=pt.p;pt.p=s!==0&&8>s?s:8;var r=Ne.T,o={};Ne.T=o,Cm(t,!1,e,a);try{var l=i(),u=Ne.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=z1(l,n);ol(t,e,f,Qa(t))}else ol(t,e,n,Qa(t))}catch(h){ol(t,e,{then:function(){},status:"rejected",reason:h},Qa())}finally{pt.p=s,r!==null&&o.types!==null&&(r.types=o.types),Ne.T=r}}function W1(){}function Cp(t,e,a,n){if(t.tag!==5)throw Error(te(476));var i=wv(t).queue;Tv(t,i,e,Es,a===null?W1:function(){return Iv(t),a(n)})}function wv(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Es,baseState:Es,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pi,lastRenderedState:Es},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pi,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Iv(t){var e=wv(t);e.next===null&&(e=t.alternate.memoizedState),ol(t,e.next.queue,{},Qa())}function bm(){return pa(Cl)}function Ev(){return Kt().memoizedState}function Rv(){return Kt().memoizedState}function X1(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Qa();t=Xi(a);var n=Yi(e,t,a);n!==null&&(Ba(n,e,a),il(n,e,a)),e={cache:lm()},t.payload=e;return}e=e.return}}function Y1(t,e,a){var n=Qa();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},sf(t)?Pv(e,a):(a=im(t,e,a,n),a!==null&&(Ba(a,t,n),Uv(a,e,n)))}function Dv(t,e,a){var n=Qa();ol(t,e,a,n)}function ol(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(sf(t))Pv(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,ja(o,r))return $c(t,e,i,0),Tt===null&&jc(),!1}catch{}if(a=im(t,e,i,n),a!==null)return Ba(a,t,n),Uv(a,e,n),!0}return!1}function Cm(t,e,a,n){if(n={lane:2,revertLane:Pm(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},sf(t)){if(e)throw Error(te(479))}else e=im(t,a,n,2),e!==null&&Ba(e,t,2)}function sf(t){var e=t.alternate;return t===Xe||e!==null&&e===Xe}function Pv(t,e){Or=Rc=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function Uv(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,vy(t,a)}}var Sl={readContext:pa,use:af,useCallback:Wt,useContext:Wt,useEffect:Wt,useImperativeHandle:Wt,useLayoutEffect:Wt,useInsertionEffect:Wt,useMemo:Wt,useReducer:Wt,useRef:Wt,useState:Wt,useDebugValue:Wt,useDeferredValue:Wt,useTransition:Wt,useSyncExternalStore:Wt,useId:Wt,useHostTransitionStatus:Wt,useFormState:Wt,useActionState:Wt,useOptimistic:Wt,useMemoCache:Wt,useCacheRefresh:Wt};Sl.useEffectEvent=Wt;var Bv={readContext:pa,use:af,useCallback:function(t,e){return Aa().memoizedState=[t,e===void 0?null:e],t},useContext:pa,useEffect:yx,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,fc(4194308,4,Mv.bind(null,e,t),a)},useLayoutEffect:function(t,e){return fc(4194308,4,t,e)},useInsertionEffect:function(t,e){fc(4,2,t,e)},useMemo:function(t,e){var a=Aa();e=e===void 0?null:e;var n=t();if(Fs){zi(!0);try{t()}finally{zi(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Aa();if(a!==void 0){var i=a(e);if(Fs){zi(!0);try{a(e)}finally{zi(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=Y1.bind(null,Xe,t),[n.memoizedState,t]},useRef:function(t){var e=Aa();return t={current:t},e.memoizedState=t},useState:function(t){t=Mp(t);var e=t.queue,a=Dv.bind(null,Xe,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:Sm,useDeferredValue:function(t,e){var a=Aa();return Mm(a,t,e)},useTransition:function(){var t=Mp(!1);return t=Tv.bind(null,Xe,t.queue,!0,!1),Aa().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=Xe,i=Aa();if(nt){if(a===void 0)throw Error(te(407));a=a()}else{if(a=e(),Tt===null)throw Error(te(349));(tt&127)!==0||lv(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,yx(cv.bind(null,n,s,t),[t]),n.flags|=2048,Gr(9,{destroy:void 0},uv.bind(null,n,s,a,e),null),a},useId:function(){var t=Aa(),e=Tt.identifierPrefix;if(nt){var a=Fn,n=Nn;a=(n&~(1<<32-Ja(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Dc++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=k1++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:bm,useFormState:mx,useActionState:mx,useOptimistic:function(t){var e=Aa();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Cm.bind(null,Xe,!0,a),a.dispatch=e,[t,e]},useMemoCache:ym,useCacheRefresh:function(){return Aa().memoizedState=X1.bind(null,Xe)},useEffectEvent:function(t){var e=Aa(),a={impl:t};return e.memoizedState=a,function(){if((ht&2)!==0)throw Error(te(440));return a.impl.apply(void 0,arguments)}}},Lm={readContext:pa,use:af,useCallback:Cv,useContext:pa,useEffect:_m,useImperativeHandle:bv,useInsertionEffect:_v,useLayoutEffect:Sv,useMemo:Lv,useReducer:cc,useRef:yv,useState:function(){return cc(pi)},useDebugValue:Sm,useDeferredValue:function(t,e){var a=Kt();return Av(a,Mt.memoizedState,t,e)},useTransition:function(){var t=cc(pi)[0],e=Kt().memoizedState;return[typeof t=="boolean"?t:Ul(t),e]},useSyncExternalStore:ov,useId:Ev,useHostTransitionStatus:bm,useFormState:gx,useActionState:gx,useOptimistic:function(t,e){var a=Kt();return hv(a,Mt,t,e)},useMemoCache:ym,useCacheRefresh:Rv};Lm.useEffectEvent=vv;var Ov={readContext:pa,use:af,useCallback:Cv,useContext:pa,useEffect:_m,useImperativeHandle:bv,useInsertionEffect:_v,useLayoutEffect:Sv,useMemo:Lv,useReducer:Dh,useRef:yv,useState:function(){return Dh(pi)},useDebugValue:Sm,useDeferredValue:function(t,e){var a=Kt();return Mt===null?Mm(a,t,e):Av(a,Mt.memoizedState,t,e)},useTransition:function(){var t=Dh(pi)[0],e=Kt().memoizedState;return[typeof t=="boolean"?t:Ul(t),e]},useSyncExternalStore:ov,useId:Ev,useHostTransitionStatus:bm,useFormState:xx,useActionState:xx,useOptimistic:function(t,e){var a=Kt();return Mt!==null?hv(a,Mt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ym,useCacheRefresh:Rv};Ov.useEffectEvent=vv;function Ph(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:Ut({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Lp={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Qa(),i=Xi(n);i.payload=e,a!=null&&(i.callback=a),e=Yi(t,i,n),e!==null&&(Ba(e,t,n),il(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Qa(),i=Xi(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=Yi(t,i,n),e!==null&&(Ba(e,t,n),il(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Qa(),n=Xi(a);n.tag=2,e!=null&&(n.callback=e),e=Yi(t,n,a),e!==null&&(Ba(e,t,a),il(e,t,a))}};function vx(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!gl(a,n)||!gl(i,s):!0}function _x(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&Lp.enqueueReplaceState(e,e.state,null)}function zs(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=Ut({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function Nv(t){Cc(t)}function Fv(t){console.error(t)}function zv(t){Cc(t)}function Pc(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function Sx(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Ap(t,e,a){return a=Xi(a),a.tag=3,a.payload={element:null},a.callback=function(){Pc(t,e)},a}function kv(t){return t=Xi(t),t.tag=3,t}function Hv(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){Sx(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){Sx(e,a,n),typeof i!="function"&&(Zi===null?Zi=new Set([this]):Zi.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function Z1(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&Qr(e,a,i,!0),a=$a.current,a!==null){switch(a.tag){case 31:case 13:return gn===null?Fc():a.alternate===null&&Xt===0&&(Xt=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===wc?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),qh(t,n,i)),!1;case 22:return a.flags|=65536,n===wc?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),qh(t,n,i)),!1}throw Error(te(435,a.tag))}return qh(t,n,i),Fc(),!1}if(nt)return e=$a.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==hp&&(t=Error(te(422),{cause:n}),yl(pn(t,a)))):(n!==hp&&(e=Error(te(423),{cause:n}),yl(pn(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=pn(n,a),i=Ap(t.stateNode,n,i),Rh(t,i),Xt!==4&&(Xt=2)),!1;var s=Error(te(520),{cause:n});if(s=pn(s,a),cl===null?cl=[s]:cl.push(s),Xt!==4&&(Xt=2),e===null)return!0;n=pn(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=Ap(a.stateNode,n,t),Rh(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Zi===null||!Zi.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=kv(i),Hv(i,t,a,n),Rh(a,i),!1}a=a.return}while(a!==null);return!1}var Am=Error(te(461)),$t=!1;function fa(t,e,a,n){e.child=t===null?tv(e,null,a,n):Ns(e,t.child,a,n)}function Mx(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return Os(e),n=pm(t,e,a,r,s,i),o=mm(),t!==null&&!$t?(gm(t,e,i),mi(t,e,i)):(nt&&o&&rm(e),e.flags|=1,fa(t,e,n,i),e.child)}function bx(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!sm(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,Vv(t,e,s,n,i)):(t=lc(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!Tm(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:gl,a(r,n)&&t.ref===e.ref)return mi(t,e,i)}return e.flags|=1,t=ui(s,n),t.ref=e.ref,t.return=e,e.child=t}function Vv(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(gl(s,n)&&t.ref===e.ref)if($t=!1,e.pendingProps=n=s,Tm(t,i))(t.flags&131072)!==0&&($t=!0);else return e.lanes=t.lanes,mi(t,e,i)}return Tp(t,e,a,n,i)}function Gv(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return Cx(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&uc(e,s!==null?s.cachePool:null),s!==null?dx(e,s):_p(),iv(e);else return n=e.lanes=536870912,Cx(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(uc(e,s.cachePool),dx(e,s),Ni(e),e.memoizedState=null):(t!==null&&uc(e,null),_p(),Ni(e));return fa(t,e,i,a),e.child}function jo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Cx(t,e,a,n,i){var s=um();return s=s===null?null:{parent:jt._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&uc(e,null),_p(),iv(e),t!==null&&Qr(t,e,n,!0),e.childLanes=i,null}function dc(t,e){return e=Uc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Lx(t,e,a){return Ns(e,t.child,null,a),t=dc(e,e.pendingProps),t.flags|=2,Wa(e),e.memoizedState=null,t}function K1(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(nt){if(n.mode==="hidden")return t=dc(e,n),e.lanes=536870912,jo(null,t);if(Sp(e),(t=Pt)?(t=B_(t,mn),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:$i!==null?{id:Nn,overflow:Fn}:null,retryLane:536870912,hydrationErrors:null},a=Zy(t),a.return=e,e.child=a,ha=e,Pt=null)):t=null,t===null)throw es(e);return e.lanes=536870912,null}return dc(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(Sp(e),i)if(e.flags&256)e.flags&=-257,e=Lx(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(te(558));else if($t||Qr(t,e,a,!1),i=(a&t.childLanes)!==0,$t||i){if(n=Tt,n!==null&&(r=_y(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,Gs(t,r),Ba(n,t,r),Am;Fc(),e=Lx(t,e,a)}else t=s.treeContext,Pt=xn(r.nextSibling),ha=e,nt=!0,Wi=null,mn=!1,t!==null&&Jy(e,t),e=dc(e,n),e.flags|=4096;return e}return t=ui(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function hc(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(te(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Tp(t,e,a,n,i){return Os(e),a=pm(t,e,a,n,void 0,i),n=mm(),t!==null&&!$t?(gm(t,e,i),mi(t,e,i)):(nt&&n&&rm(e),e.flags|=1,fa(t,e,a,i),e.child)}function Ax(t,e,a,n,i,s){return Os(e),e.updateQueue=null,a=rv(e,n,a,i),sv(t),n=mm(),t!==null&&!$t?(gm(t,e,s),mi(t,e,s)):(nt&&n&&rm(e),e.flags|=1,fa(t,e,a,s),e.child)}function Tx(t,e,a,n,i){if(Os(e),e.stateNode===null){var s=Tr,r=a.contextType;typeof r=="object"&&r!==null&&(s=pa(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Lp,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},fm(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?pa(r):Tr,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(Ph(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Lp.enqueueReplaceState(s,s.state,null),rl(e,n,s,i),sl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=zs(a,o);s.props=l;var u=s.context,f=a.contextType;r=Tr,typeof f=="object"&&f!==null&&(r=pa(f));var h=a.getDerivedStateFromProps;f=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&_x(e,s,n,r),Ui=!1;var d=e.memoizedState;s.state=d,rl(e,n,s,i),sl(),u=e.memoizedState,o||d!==u||Ui?(typeof h=="function"&&(Ph(e,a,h,n),u=e.memoizedState),(l=Ui||vx(e,a,l,n,d,u,r))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,yp(t,e),r=e.memoizedProps,f=zs(a,r),s.props=f,h=e.pendingProps,d=s.context,u=a.contextType,l=Tr,typeof u=="object"&&u!==null&&(l=pa(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==h||d!==l)&&_x(e,s,n,l),Ui=!1,d=e.memoizedState,s.state=d,rl(e,n,s,i),sl();var p=e.memoizedState;r!==h||d!==p||Ui||t!==null&&t.dependencies!==null&&Tc(t.dependencies)?(typeof o=="function"&&(Ph(e,a,o,n),p=e.memoizedState),(f=Ui||vx(e,a,f,n,d,p,l)||t!==null&&t.dependencies!==null&&Tc(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,p,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,p,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=p),s.props=n,s.state=p,s.context=l,n=f):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,hc(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=Ns(e,t.child,null,i),e.child=Ns(e,null,a,i)):fa(t,e,a,i),e.memoizedState=s.state,t=e.child):t=mi(t,e,i),t}function wx(t,e,a,n){return Bs(),e.flags|=256,fa(t,e,a,n),e.child}var Uh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Bh(t){return{baseLanes:t,cachePool:jy()}}function Oh(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Ya),t}function qv(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(Zt.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(nt){if(i?Oi(e):Ni(e),(t=Pt)?(t=B_(t,mn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:$i!==null?{id:Nn,overflow:Fn}:null,retryLane:536870912,hydrationErrors:null},a=Zy(t),a.return=e,e.child=a,ha=e,Pt=null)):t=null,t===null)throw es(e);return Hp(t)?e.lanes=32:e.lanes=536870912,null}var o=n.children;return n=n.fallback,i?(Ni(e),i=e.mode,o=Uc({mode:"hidden",children:o},i),n=Rs(n,i,a,null),o.return=e,n.return=e,o.sibling=n,e.child=o,n=e.child,n.memoizedState=Bh(a),n.childLanes=Oh(t,r,a),e.memoizedState=Uh,jo(null,n)):(Oi(e),wp(e,o))}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(s)e.flags&256?(Oi(e),e.flags&=-257,e=Nh(t,e,a)):e.memoizedState!==null?(Ni(e),e.child=t.child,e.flags|=128,e=null):(Ni(e),o=n.fallback,i=e.mode,n=Uc({mode:"visible",children:n.children},i),o=Rs(o,i,a,null),o.flags|=2,n.return=e,o.return=e,n.sibling=o,e.child=n,Ns(e,t.child,null,a),n=e.child,n.memoizedState=Bh(a),n.childLanes=Oh(t,r,a),e.memoizedState=Uh,e=jo(null,n));else if(Oi(e),Hp(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var u=r.dgst;r=u,n=Error(te(419)),n.stack="",n.digest=r,yl({value:n,source:null,stack:null}),e=Nh(t,e,a)}else if($t||Qr(t,e,a,!1),r=(a&t.childLanes)!==0,$t||r){if(r=Tt,r!==null&&(n=_y(r,a),n!==0&&n!==l.retryLane))throw l.retryLane=n,Gs(t,n),Ba(r,t,n),Am;kp(o)||Fc(),e=Nh(t,e,a)}else kp(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,Pt=xn(o.nextSibling),ha=e,nt=!0,Wi=null,mn=!1,t!==null&&Jy(e,t),e=wp(e,n.children),e.flags|=4096);return e}return i?(Ni(e),o=n.fallback,i=e.mode,l=t.child,u=l.sibling,n=ui(l,{mode:"hidden",children:n.children}),n.subtreeFlags=l.subtreeFlags&65011712,u!==null?o=ui(u,o):(o=Rs(o,i,a,null),o.flags|=2),o.return=e,n.return=e,n.sibling=o,e.child=n,jo(null,n),n=e.child,o=t.child.memoizedState,o===null?o=Bh(a):(i=o.cachePool,i!==null?(l=jt._currentValue,i=i.parent!==l?{parent:l,pool:l}:i):i=jy(),o={baseLanes:o.baseLanes|a,cachePool:i}),n.memoizedState=o,n.childLanes=Oh(t,r,a),e.memoizedState=Uh,jo(t.child,n)):(Oi(e),a=t.child,t=a.sibling,a=ui(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function wp(t,e){return e=Uc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Uc(t,e){return t=Xa(22,t,null,e),t.lanes=0,t}function Nh(t,e,a){return Ns(e,t.child,null,a),t=wp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Ix(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),mp(t.return,e,a)}function Fh(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function Wv(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=Zt.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,It(Zt,r),fa(t,e,n,a),n=nt?xl:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ix(t,a,e);else if(t.tag===19)Ix(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"forwards":for(a=e.child,i=null;a!==null;)t=a.alternate,t!==null&&Ec(t)===null&&(i=a),a=a.sibling;a=i,a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),Fh(e,!1,i,a,s,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Ec(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}Fh(e,!0,a,null,s,n);break;case"together":Fh(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function mi(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),as|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Qr(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(te(153));if(e.child!==null){for(t=e.child,a=ui(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=ui(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Tm(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Tc(t)))}function J1(t,e,a){switch(e.tag){case 3:_c(e,e.stateNode.containerInfo),Bi(e,jt,t.memoizedState.cache),Bs();break;case 27:case 5:ap(e);break;case 4:_c(e,e.stateNode.containerInfo);break;case 10:Bi(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Sp(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(Oi(e),e.flags|=128,null):(a&e.child.childLanes)!==0?qv(t,e,a):(Oi(e),t=mi(t,e,a),t!==null?t.sibling:null);Oi(e);break;case 19:var i=(t.flags&128)!==0;if(n=(a&e.childLanes)!==0,n||(Qr(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return Wv(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),It(Zt,Zt.current),n)break;return null;case 22:return e.lanes=0,Gv(t,e,a,e.pendingProps);case 24:Bi(e,jt,t.memoizedState.cache)}return mi(t,e,a)}function Xv(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)$t=!0;else{if(!Tm(t,a)&&(e.flags&128)===0)return $t=!1,J1(t,e,a);$t=(t.flags&131072)!==0}else $t=!1,nt&&(e.flags&1048576)!==0&&Ky(e,xl,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=ws(e.elementType),e.type=t,typeof t=="function")sm(t)?(n=zs(t,n),e.tag=1,e=Tx(null,e,t,n,a)):(e.tag=0,e=Tp(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===Wp){e.tag=11,e=Mx(null,e,t,n,a);break e}else if(i===Xp){e.tag=14,e=bx(null,e,t,n,a);break e}}throw e=ep(t)||t,Error(te(306,e,""))}}return e;case 0:return Tp(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=zs(n,e.pendingProps),Tx(t,e,n,i,a);case 3:e:{if(_c(e,e.stateNode.containerInfo),t===null)throw Error(te(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,yp(t,e),rl(e,n,null,a);var r=e.memoizedState;if(n=r.cache,Bi(e,jt,n),n!==s.cache&&gp(e,[jt],a,!0),sl(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=wx(t,e,n,a);break e}else if(n!==i){i=pn(Error(te(424)),e),yl(i),e=wx(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Pt=xn(t.firstChild),ha=e,nt=!0,Wi=null,mn=!0,a=tv(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Bs(),n===i){e=mi(t,e,a);break e}fa(t,e,n,a)}e=e.child}return e;case 26:return hc(t,e),t===null?(a=Qx(e.type,null,e.pendingProps,null))?e.memoizedState=a:nt||(a=e.type,t=e.pendingProps,n=Vc(qi.current).createElement(a),n[da]=e,n[Oa]=t,ma(n,a,t),oa(n),e.stateNode=n):e.memoizedState=Qx(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return ap(e),t===null&&nt&&(n=e.stateNode=O_(e.type,e.pendingProps,qi.current),ha=e,mn=!0,i=Pt,is(e.type)?(Vp=i,Pt=xn(n.firstChild)):Pt=i),fa(t,e,e.pendingProps.children,a),hc(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&nt&&((i=n=Pt)&&(n=CC(n,e.type,e.pendingProps,mn),n!==null?(e.stateNode=n,ha=e,Pt=xn(n.firstChild),mn=!1,i=!0):i=!1),i||es(e)),ap(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,Fp(i,s)?n=null:r!==null&&Fp(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=pm(t,e,H1,null,null,a),Cl._currentValue=i),hc(t,e),fa(t,e,n,a),e.child;case 6:return t===null&&nt&&((t=a=Pt)&&(a=LC(a,e.pendingProps,mn),a!==null?(e.stateNode=a,ha=e,Pt=null,t=!0):t=!1),t||es(e)),null;case 13:return qv(t,e,a);case 4:return _c(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=Ns(e,null,n,a):fa(t,e,n,a),e.child;case 11:return Mx(t,e,e.type,e.pendingProps,a);case 7:return fa(t,e,e.pendingProps,a),e.child;case 8:return fa(t,e,e.pendingProps.children,a),e.child;case 12:return fa(t,e,e.pendingProps.children,a),e.child;case 10:return n=e.pendingProps,Bi(e,e.type,n.value),fa(t,e,n.children,a),e.child;case 9:return i=e.type._context,n=e.pendingProps.children,Os(e),i=pa(i),n=n(i),e.flags|=1,fa(t,e,n,a),e.child;case 14:return bx(t,e,e.type,e.pendingProps,a);case 15:return Vv(t,e,e.type,e.pendingProps,a);case 19:return Wv(t,e,a);case 31:return K1(t,e,a);case 22:return Gv(t,e,a,e.pendingProps);case 24:return Os(e),n=pa(jt),t===null?(i=um(),i===null&&(i=Tt,s=lm(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},fm(e),Bi(e,jt,i)):((t.lanes&a)!==0&&(yp(t,e),rl(e,null,null,a),sl()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Bi(e,jt,n)):(n=s.cache,Bi(e,jt,n),n!==i.cache&&gp(e,[jt],a,!0))),fa(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(te(156,e.tag))}function ei(t){t.flags|=4}function zh(t,e,a,n,i){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(g_())t.flags|=8192;else throw Ps=wc,cm}else t.flags&=-16777217}function Ex(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!z_(e))if(g_())t.flags|=8192;else throw Ps=wc,cm}function Qu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?xy():536870912,t.lanes|=e,qr|=e)}function Wo(t,e){if(!nt)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function Dt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function Q1(t,e,a){var n=e.pendingProps;switch(om(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Dt(e),null;case 1:return Dt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),ci(jt),Fr(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(e)?ei(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Eh())),Dt(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(ei(e),s!==null?(Dt(e),Ex(e,s)):(Dt(e),zh(e,i,null,n,a))):s?s!==t.memoizedState?(ei(e),Dt(e),Ex(e,s)):(Dt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&ei(e),Dt(e),zh(e,i,t,n,a)),null;case 27:if(Sc(e),a=qi.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ei(e);else{if(!n){if(e.stateNode===null)throw Error(te(166));return Dt(e),null}t=kn.current,mr(e)?sx(e,t):(t=O_(i,n,a),e.stateNode=t,ei(e))}return Dt(e),null;case 5:if(Sc(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ei(e);else{if(!n){if(e.stateNode===null)throw Error(te(166));return Dt(e),null}if(s=kn.current,mr(e))sx(e,s);else{var r=Vc(qi.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[da]=e,s[Oa]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(ma(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&ei(e)}}return Dt(e),zh(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&ei(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(te(166));if(t=qi.current,mr(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=ha,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[da]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||D_(t.nodeValue,a)),t||es(e,!0)}else t=Vc(t).createTextNode(n),t[da]=e,e.stateNode=t}return Dt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=mr(e),a!==null){if(t===null){if(!n)throw Error(te(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(te(557));t[da]=e}else Bs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Dt(e),t=!1}else a=Eh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(Wa(e),e):(Wa(e),null);if((e.flags&128)!==0)throw Error(te(558))}return Dt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=mr(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(te(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(te(317));i[da]=e}else Bs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Dt(e),i=!1}else i=Eh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(Wa(e),e):(Wa(e),null)}return Wa(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Qu(e,e.updateQueue),Dt(e),null);case 4:return Fr(),t===null&&Um(e.stateNode.containerInfo),Dt(e),null;case 10:return ci(e.type),Dt(e),null;case 19:if(la(Zt),n=e.memoizedState,n===null)return Dt(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)Wo(n,!1);else{if(Xt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=Ec(t),s!==null){for(e.flags|=128,Wo(n,!1),t=s.updateQueue,e.updateQueue=t,Qu(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)Yy(a,t),a=a.sibling;return It(Zt,Zt.current&1|2),nt&&ii(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&Za()>Oc&&(e.flags|=128,i=!0,Wo(n,!1),e.lanes=4194304)}else{if(!i)if(t=Ec(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,Qu(e,t),Wo(n,!0),n.tail===null&&n.tailMode==="hidden"&&!s.alternate&&!nt)return Dt(e),null}else 2*Za()-n.renderingStartTime>Oc&&a!==536870912&&(e.flags|=128,i=!0,Wo(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Za(),t.sibling=null,a=Zt.current,It(Zt,i?a&1|2:a&1),nt&&ii(e,n.treeForkCount),t):(Dt(e),null);case 22:case 23:return Wa(e),dm(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Dt(e),e.subtreeFlags&6&&(e.flags|=8192)):Dt(e),a=e.updateQueue,a!==null&&Qu(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&la(Ds),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),ci(jt),Dt(e),null;case 25:return null;case 30:return null}throw Error(te(156,e.tag))}function j1(t,e){switch(om(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ci(jt),Fr(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Sc(e),null;case 31:if(e.memoizedState!==null){if(Wa(e),e.alternate===null)throw Error(te(340));Bs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Wa(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(te(340));Bs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return la(Zt),null;case 4:return Fr(),null;case 10:return ci(e.type),null;case 22:case 23:return Wa(e),dm(),t!==null&&la(Ds),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ci(jt),null;case 25:return null;default:return null}}function Yv(t,e){switch(om(e),e.tag){case 3:ci(jt),Fr();break;case 26:case 27:case 5:Sc(e);break;case 4:Fr();break;case 31:e.memoizedState!==null&&Wa(e);break;case 13:Wa(e);break;case 19:la(Zt);break;case 10:ci(e.type);break;case 22:case 23:Wa(e),dm(),t!==null&&la(Ds);break;case 24:ci(jt)}}function Bl(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){xt(e,e.return,o)}}function ts(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(f){xt(i,l,f)}}}n=n.next}while(n!==s)}}catch(f){xt(e,e.return,f)}}function Zv(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{nv(e,a)}catch(n){xt(t,t.return,n)}}}function Kv(t,e,a){a.props=zs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){xt(t,e,n)}}function ll(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(i){xt(t,e,i)}}function zn(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){xt(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){xt(t,e,i)}else a.current=null}function Jv(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){xt(t,t.return,i)}}function kh(t,e,a){try{var n=t.stateNode;yC(n,t.type,a,e),n[Oa]=e}catch(i){xt(t,t.return,i)}}function Qv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&is(t.type)||t.tag===4}function Hh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Qv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&is(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ip(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=oi));else if(n!==4&&(n===27&&is(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(Ip(t,e,a),t=t.sibling;t!==null;)Ip(t,e,a),t=t.sibling}function Bc(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(n!==4&&(n===27&&is(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Bc(t,e,a),t=t.sibling;t!==null;)Bc(t,e,a),t=t.sibling}function jv(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);ma(e,n,a),e[da]=t,e[Oa]=a}catch(s){xt(t,t.return,s)}}var si=!1,Qt=!1,Vh=!1,Rx=typeof WeakSet=="function"?WeakSet:Set,ra=null;function $1(t,e){if(t=t.containerInfo,Op=Xc,t=zy(t),am(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var r=0,o=-1,l=-1,u=0,f=0,h=t,d=null;t:for(;;){for(var p;h!==a||i!==0&&h.nodeType!==3||(o=r+i),h!==s||n!==0&&h.nodeType!==3||(l=r+n),h.nodeType===3&&(r+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===t)break t;if(d===a&&++u===i&&(o=r),d===s&&++f===n&&(l=r),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}a=o===-1||l===-1?null:{start:o,end:l}}else a=null}a=a||{start:0,end:0}}else a=null;for(Np={focusedElem:t,selectionRange:a},Xc=!1,ra=e;ra!==null;)if(e=ra,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ra=t;else for(;ra!==null;){switch(e=ra,s=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)i=t[a],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&s!==null){t=void 0,a=e,i=s.memoizedProps,s=s.memoizedState,n=a.stateNode;try{var x=zs(a.type,i);t=n.getSnapshotBeforeUpdate(x,s),n.__reactInternalSnapshotBeforeUpdate=t}catch(_){xt(a,a.return,_)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)zp(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":zp(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(te(163))}if(t=e.sibling,t!==null){t.return=e.return,ra=t;break}ra=e.return}}function $v(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:ai(t,a),n&4&&Bl(5,a);break;case 1:if(ai(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){xt(a,a.return,r)}else{var i=zs(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){xt(a,a.return,r)}}n&64&&Zv(a),n&512&&ll(a,a.return);break;case 3:if(ai(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{nv(t,e)}catch(r){xt(a,a.return,r)}}break;case 27:e===null&&n&4&&jv(a);case 26:case 5:ai(t,a),e===null&&n&4&&Jv(a),n&512&&ll(a,a.return);break;case 12:ai(t,a);break;case 31:ai(t,a),n&4&&a_(t,a);break;case 13:ai(t,a),n&4&&n_(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=lC.bind(null,a),AC(t,a))));break;case 22:if(n=a.memoizedState!==null||si,!n){e=e!==null&&e.memoizedState!==null||Qt,i=si;var s=Qt;si=n,(Qt=e)&&!s?ni(t,a,(a.subtreeFlags&8772)!==0):ai(t,a),si=i,Qt=s}break;case 30:break;default:ai(t,a)}}function e_(t){var e=t.alternate;e!==null&&(t.alternate=null,e_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Jp(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ft=null,Pa=!1;function ti(t,e,a){for(a=a.child;a!==null;)t_(t,e,a),a=a.sibling}function t_(t,e,a){if(Ka&&typeof Ka.onCommitFiberUnmount=="function")try{Ka.onCommitFiberUnmount(wl,a)}catch{}switch(a.tag){case 26:Qt||zn(a,e),ti(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Qt||zn(a,e);var n=Ft,i=Pa;is(a.type)&&(Ft=a.stateNode,Pa=!1),ti(t,e,a),dl(a.stateNode),Ft=n,Pa=i;break;case 5:Qt||zn(a,e);case 6:if(n=Ft,i=Pa,Ft=null,ti(t,e,a),Ft=n,Pa=i,Ft!==null)if(Pa)try{(Ft.nodeType===9?Ft.body:Ft.nodeName==="HTML"?Ft.ownerDocument.body:Ft).removeChild(a.stateNode)}catch(s){xt(a,e,s)}else try{Ft.removeChild(a.stateNode)}catch(s){xt(a,e,s)}break;case 18:Ft!==null&&(Pa?(t=Ft,Xx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Zr(t)):Xx(Ft,a.stateNode));break;case 4:n=Ft,i=Pa,Ft=a.stateNode.containerInfo,Pa=!0,ti(t,e,a),Ft=n,Pa=i;break;case 0:case 11:case 14:case 15:ts(2,a,e),Qt||ts(4,a,e),ti(t,e,a);break;case 1:Qt||(zn(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Kv(a,e,n)),ti(t,e,a);break;case 21:ti(t,e,a);break;case 22:Qt=(n=Qt)||a.memoizedState!==null,ti(t,e,a),Qt=n;break;default:ti(t,e,a)}}function a_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Zr(t)}catch(a){xt(e,e.return,a)}}}function n_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Zr(t)}catch(a){xt(e,e.return,a)}}function eC(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Rx),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Rx),e;default:throw Error(te(435,t.tag))}}function ju(t,e){var a=eC(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=uC.bind(null,t,n);n.then(i,i)}})}function Ra(t,e){var a=e.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],s=t,r=e,o=r;e:for(;o!==null;){switch(o.tag){case 27:if(is(o.type)){Ft=o.stateNode,Pa=!1;break e}break;case 5:Ft=o.stateNode,Pa=!1;break e;case 3:case 4:Ft=o.stateNode.containerInfo,Pa=!0;break e}o=o.return}if(Ft===null)throw Error(te(160));t_(s,r,i),Ft=null,Pa=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)i_(e,t),e=e.sibling}var Cn=null;function i_(t,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Ra(e,t),Da(t),n&4&&(ts(3,t,t.return),Bl(3,t),ts(5,t,t.return));break;case 1:Ra(e,t),Da(t),n&512&&(Qt||a===null||zn(a,a.return)),n&64&&si&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=Cn;if(Ra(e,t),Da(t),n&512&&(Qt||a===null||zn(a,a.return)),n&4){var s=a!==null?a.memoizedState:null;if(n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null){e:{n=t.type,a=t.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":s=i.getElementsByTagName("title")[0],(!s||s[Rl]||s[da]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=i.createElement(n),i.head.insertBefore(s,i.querySelector("head > title"))),ma(s,n,a),s[da]=t,oa(s),n=s;break e;case"link":var r=$x("link","href",i).get(n+(a.href||""));if(r){for(var o=0;o<r.length;o++)if(s=r[o],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(o,1);break t}}s=i.createElement(n),ma(s,n,a),i.head.appendChild(s);break;case"meta":if(r=$x("meta","content",i).get(n+(a.content||""))){for(o=0;o<r.length;o++)if(s=r[o],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(o,1);break t}}s=i.createElement(n),ma(s,n,a),i.head.appendChild(s);break;default:throw Error(te(468,n))}s[da]=t,oa(s),n=s}t.stateNode=n}else ey(i,t.type,t.stateNode);else t.stateNode=jx(i,n,t.memoizedProps);else s!==n?(s===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):s.count--,n===null?ey(i,t.type,t.stateNode):jx(i,n,t.memoizedProps)):n===null&&t.stateNode!==null&&kh(t,t.memoizedProps,a.memoizedProps)}break;case 27:Ra(e,t),Da(t),n&512&&(Qt||a===null||zn(a,a.return)),a!==null&&n&4&&kh(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Ra(e,t),Da(t),n&512&&(Qt||a===null||zn(a,a.return)),t.flags&32){i=t.stateNode;try{kr(i,"")}catch(x){xt(t,t.return,x)}}n&4&&t.stateNode!=null&&(i=t.memoizedProps,kh(t,i,a!==null?a.memoizedProps:i)),n&1024&&(Vh=!0);break;case 6:if(Ra(e,t),Da(t),n&4){if(t.stateNode===null)throw Error(te(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n}catch(x){xt(t,t.return,x)}}break;case 3:if(gc=null,i=Cn,Cn=Gc(e.containerInfo),Ra(e,t),Cn=i,Da(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Zr(e.containerInfo)}catch(x){xt(t,t.return,x)}Vh&&(Vh=!1,s_(t));break;case 4:n=Cn,Cn=Gc(t.stateNode.containerInfo),Ra(e,t),Da(t),Cn=n;break;case 12:Ra(e,t),Da(t);break;case 31:Ra(e,t),Da(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ju(t,n)));break;case 13:Ra(e,t),Da(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(rf=Za()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ju(t,n)));break;case 22:i=t.memoizedState!==null;var l=a!==null&&a.memoizedState!==null,u=si,f=Qt;if(si=u||i,Qt=f||l,Ra(e,t),Qt=f,si=u,Da(t),n&8192)e:for(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,i&&(a===null||l||si||Qt||Is(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){l=a=e;try{if(s=l.stateNode,i)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var h=l.memoizedProps.style,d=h!=null&&h.hasOwnProperty("display")?h.display:null;o.style.display=d==null||typeof d=="boolean"?"":(""+d).trim()}}catch(x){xt(l,l.return,x)}}}else if(e.tag===6){if(a===null){l=e;try{l.stateNode.nodeValue=i?"":l.memoizedProps}catch(x){xt(l,l.return,x)}}}else if(e.tag===18){if(a===null){l=e;try{var p=l.stateNode;i?Yx(p,!0):Yx(l.stateNode,!1)}catch(x){xt(l,l.return,x)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,ju(t,a))));break;case 19:Ra(e,t),Da(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ju(t,n)));break;case 30:break;case 21:break;default:Ra(e,t),Da(t)}}function Da(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(Qv(n)){a=n;break}n=n.return}if(a==null)throw Error(te(160));switch(a.tag){case 27:var i=a.stateNode,s=Hh(t);Bc(t,s,i);break;case 5:var r=a.stateNode;a.flags&32&&(kr(r,""),a.flags&=-33);var o=Hh(t);Bc(t,o,r);break;case 3:case 4:var l=a.stateNode.containerInfo,u=Hh(t);Ip(t,u,l);break;default:throw Error(te(161))}}catch(f){xt(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function s_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;s_(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function ai(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)$v(t,e.alternate,e),e=e.sibling}function Is(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:ts(4,e,e.return),Is(e);break;case 1:zn(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&Kv(e,e.return,a),Is(e);break;case 27:dl(e.stateNode);case 26:case 5:zn(e,e.return),Is(e);break;case 22:e.memoizedState===null&&Is(e);break;case 30:Is(e);break;default:Is(e)}t=t.sibling}}function ni(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:ni(i,s,a),Bl(4,s);break;case 1:if(ni(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(u){xt(n,n.return,u)}if(n=s,i=n.updateQueue,i!==null){var o=n.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)av(l[i],o)}catch(u){xt(n,n.return,u)}}a&&r&64&&Zv(s),ll(s,s.return);break;case 27:jv(s);case 26:case 5:ni(i,s,a),a&&n===null&&r&4&&Jv(s),ll(s,s.return);break;case 12:ni(i,s,a);break;case 31:ni(i,s,a),a&&r&4&&a_(i,s);break;case 13:ni(i,s,a),a&&r&4&&n_(i,s);break;case 22:s.memoizedState===null&&ni(i,s,a),ll(s,s.return);break;case 30:break;default:ni(i,s,a)}e=e.sibling}}function wm(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Pl(a))}function Im(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Pl(t))}function bn(t,e,a,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)r_(t,e,a,n),e=e.sibling}function r_(t,e,a,n){var i=e.flags;switch(e.tag){case 0:case 11:case 15:bn(t,e,a,n),i&2048&&Bl(9,e);break;case 1:bn(t,e,a,n);break;case 3:bn(t,e,a,n),i&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Pl(t)));break;case 12:if(i&2048){bn(t,e,a,n),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,o=s.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){xt(e,e.return,l)}}else bn(t,e,a,n);break;case 31:bn(t,e,a,n);break;case 13:bn(t,e,a,n);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?bn(t,e,a,n):ul(t,e):s._visibility&2?bn(t,e,a,n):(s._visibility|=2,xr(t,e,a,n,(e.subtreeFlags&10256)!==0||!1)),i&2048&&wm(r,e);break;case 24:bn(t,e,a,n),i&2048&&Im(e.alternate,e);break;default:bn(t,e,a,n)}}function xr(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:xr(s,r,o,l,i),Bl(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?xr(s,r,o,l,i):ul(s,r):(f._visibility|=2,xr(s,r,o,l,i)),i&&u&2048&&wm(r.alternate,r);break;case 24:xr(s,r,o,l,i),i&&u&2048&&Im(r.alternate,r);break;default:xr(s,r,o,l,i)}e=e.sibling}}function ul(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:ul(a,n),i&2048&&wm(n.alternate,n);break;case 24:ul(a,n),i&2048&&Im(n.alternate,n);break;default:ul(a,n)}e=e.sibling}}var $o=8192;function gr(t,e,a){if(t.subtreeFlags&$o)for(t=t.child;t!==null;)o_(t,e,a),t=t.sibling}function o_(t,e,a){switch(t.tag){case 26:gr(t,e,a),t.flags&$o&&t.memoizedState!==null&&FC(a,Cn,t.memoizedState,t.memoizedProps);break;case 5:gr(t,e,a);break;case 3:case 4:var n=Cn;Cn=Gc(t.stateNode.containerInfo),gr(t,e,a),Cn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=$o,$o=16777216,gr(t,e,a),$o=n):gr(t,e,a));break;default:gr(t,e,a)}}function l_(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Xo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];ra=n,c_(n,t)}l_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)u_(t),t=t.sibling}function u_(t){switch(t.tag){case 0:case 11:case 15:Xo(t),t.flags&2048&&ts(9,t,t.return);break;case 3:Xo(t);break;case 12:Xo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,pc(t)):Xo(t);break;default:Xo(t)}}function pc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];ra=n,c_(n,t)}l_(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ts(8,e,e.return),pc(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,pc(e));break;default:pc(e)}t=t.sibling}}function c_(t,e){for(;ra!==null;){var a=ra;switch(a.tag){case 0:case 11:case 15:ts(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Pl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,ra=n;else e:for(a=t;ra!==null;){n=ra;var i=n.sibling,s=n.return;if(e_(n),n===a){ra=null;break e}if(i!==null){i.return=s,ra=i;break e}ra=s}}}var tC={getCacheForType:function(t){var e=pa(jt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return pa(jt).controller.signal}},aC=typeof WeakMap=="function"?WeakMap:Map,ht=0,Tt=null,je=null,tt=0,gt=0,qa=null,Hi=!1,$r=!1,Em=!1,gi=0,Xt=0,as=0,Us=0,Rm=0,Ya=0,qr=0,cl=null,Ua=null,Ep=!1,rf=0,f_=0,Oc=1/0,Nc=null,Zi=null,ta=0,Ki=null,Wr=null,fi=0,Rp=0,Dp=null,d_=null,fl=0,Pp=null;function Qa(){return(ht&2)!==0&&tt!==0?tt&-tt:Ne.T!==null?Pm():Sy()}function h_(){if(Ya===0)if((tt&536870912)===0||nt){var t=Vu;Vu<<=1,(Vu&3932160)===0&&(Vu=262144),Ya=t}else Ya=536870912;return t=$a.current,t!==null&&(t.flags|=32),Ya}function Ba(t,e,a){(t===Tt&&(gt===2||gt===9)||t.cancelPendingCommit!==null)&&(Xr(t,0),Vi(t,tt,Ya,!1)),El(t,a),((ht&2)===0||t!==Tt)&&(t===Tt&&((ht&2)===0&&(Us|=a),Xt===4&&Vi(t,tt,Ya,!1)),Vn(t))}function p_(t,e,a){if((ht&6)!==0)throw Error(te(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Il(t,e),i=n?sC(t,e):Gh(t,e,!0),s=n;do{if(i===0){$r&&!n&&Vi(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!nC(a)){i=Gh(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=cl;var l=o.current.memoizedState.isDehydrated;if(l&&(Xr(o,r).flags|=256),r=Gh(o,r,!1),r!==2){if(Em&&!l){o.errorRecoveryDisabledLanes|=s,Us|=s,i=4;break e}s=Ua,Ua=i,s!==null&&(Ua===null?Ua=s:Ua.push.apply(Ua,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){Xr(t,0),Vi(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(te(345));case 4:if((e&4194048)!==e)break;case 6:Vi(n,e,Ya,!Hi);break e;case 2:Ua=null;break;case 3:case 5:break;default:throw Error(te(329))}if((e&62914560)===e&&(i=rf+300-Za(),10<i)){if(Vi(n,e,Ya,!Hi),Zc(n,0,!0)!==0)break e;fi=e,n.timeoutHandle=U_(Dx.bind(null,n,a,Ua,Nc,Ep,e,Ya,Us,qr,Hi,s,"Throttled",-0,0),i);break e}Dx(n,a,Ua,Nc,Ep,e,Ya,Us,qr,Hi,s,null,-0,0)}}break}while(!0);Vn(t)}function Dx(t,e,a,n,i,s,r,o,l,u,f,h,d,p){if(t.timeoutHandle=-1,h=e.subtreeFlags,h&8192||(h&16785408)===16785408){h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:oi},o_(e,s,h);var x=(s&62914560)===s?rf-Za():(s&4194048)===s?f_-Za():0;if(x=zC(h,x),x!==null){fi=s,t.cancelPendingCommit=x(Ux.bind(null,t,e,s,a,n,i,r,o,l,f,h,null,d,p)),Vi(t,s,r,!u);return}}Ux(t,e,s,a,n,i,r,o,l)}function nC(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!ja(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Vi(t,e,a,n){e&=~Rm,e&=~Us,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-Ja(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&yy(t,a,e)}function of(){return(ht&6)===0?(Ol(0,!1),!1):!0}function Dm(){if(je!==null){if(gt===0)var t=je.return;else t=je,li=qs=null,xm(t),Br=null,vl=0,t=je;for(;t!==null;)Yv(t.alternate,t),t=t.return;je=null}}function Xr(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,SC(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),fi=0,Dm(),Tt=t,je=a=ui(t.current,null),tt=e,gt=0,qa=null,Hi=!1,$r=Il(t,e),Em=!1,qr=Ya=Rm=Us=as=Xt=0,Ua=cl=null,Ep=!1,(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var i=31-Ja(n),s=1<<i;e|=t[i],n&=~s}return gi=e,jc(),a}function m_(t,e){Xe=null,Ne.H=Sl,e===jr||e===ef?(e=cx(),gt=3):e===cm?(e=cx(),gt=4):gt=e===Am?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,qa=e,je===null&&(Xt=1,Pc(t,pn(e,t.current)))}function g_(){var t=$a.current;return t===null?!0:(tt&4194048)===tt?gn===null:(tt&62914560)===tt||(tt&536870912)!==0?t===gn:!1}function x_(){var t=Ne.H;return Ne.H=Sl,t===null?Sl:t}function y_(){var t=Ne.A;return Ne.A=tC,t}function Fc(){Xt=4,Hi||(tt&4194048)!==tt&&$a.current!==null||($r=!0),(as&134217727)===0&&(Us&134217727)===0||Tt===null||Vi(Tt,tt,Ya,!1)}function Gh(t,e,a){var n=ht;ht|=2;var i=x_(),s=y_();(Tt!==t||tt!==e)&&(Nc=null,Xr(t,e)),e=!1;var r=Xt;e:do try{if(gt!==0&&je!==null){var o=je,l=qa;switch(gt){case 8:Dm(),r=6;break e;case 3:case 2:case 9:case 6:$a.current===null&&(e=!0);var u=gt;if(gt=0,qa=null,Er(t,o,l,u),a&&$r){r=0;break e}break;default:u=gt,gt=0,qa=null,Er(t,o,l,u)}}iC(),r=Xt;break}catch(f){m_(t,f)}while(!0);return e&&t.shellSuspendCounter++,li=qs=null,ht=n,Ne.H=i,Ne.A=s,je===null&&(Tt=null,tt=0,jc()),r}function iC(){for(;je!==null;)v_(je)}function sC(t,e){var a=ht;ht|=2;var n=x_(),i=y_();Tt!==t||tt!==e?(Nc=null,Oc=Za()+500,Xr(t,e)):$r=Il(t,e);e:do try{if(gt!==0&&je!==null){e=je;var s=qa;t:switch(gt){case 1:gt=0,qa=null,Er(t,e,s,1);break;case 2:case 9:if(ux(s)){gt=0,qa=null,Px(e);break}e=function(){gt!==2&&gt!==9||Tt!==t||(gt=7),Vn(t)},s.then(e,e);break e;case 3:gt=7;break e;case 4:gt=5;break e;case 7:ux(s)?(gt=0,qa=null,Px(e)):(gt=0,qa=null,Er(t,e,s,7));break;case 5:var r=null;switch(je.tag){case 26:r=je.memoizedState;case 5:case 27:var o=je;if(r?z_(r):o.stateNode.complete){gt=0,qa=null;var l=o.sibling;if(l!==null)je=l;else{var u=o.return;u!==null?(je=u,lf(u)):je=null}break t}}gt=0,qa=null,Er(t,e,s,5);break;case 6:gt=0,qa=null,Er(t,e,s,6);break;case 8:Dm(),Xt=6;break e;default:throw Error(te(462))}}rC();break}catch(f){m_(t,f)}while(!0);return li=qs=null,Ne.H=n,Ne.A=i,ht=a,je!==null?0:(Tt=null,tt=0,jc(),Xt)}function rC(){for(;je!==null&&!Ib();)v_(je)}function v_(t){var e=Xv(t.alternate,t,gi);t.memoizedProps=t.pendingProps,e===null?lf(t):je=e}function Px(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Ax(a,e,e.pendingProps,e.type,void 0,tt);break;case 11:e=Ax(a,e,e.pendingProps,e.type.render,e.ref,tt);break;case 5:xm(e);default:Yv(a,e),e=je=Yy(e,gi),e=Xv(a,e,gi)}t.memoizedProps=t.pendingProps,e===null?lf(t):je=e}function Er(t,e,a,n){li=qs=null,xm(e),Br=null,vl=0;var i=e.return;try{if(Z1(t,i,e,a,tt)){Xt=1,Pc(t,pn(a,t.current)),je=null;return}}catch(s){if(i!==null)throw je=i,s;Xt=1,Pc(t,pn(a,t.current)),je=null;return}e.flags&32768?(nt||n===1?t=!0:$r||(tt&536870912)!==0?t=!1:(Hi=t=!0,(n===2||n===9||n===3||n===6)&&(n=$a.current,n!==null&&n.tag===13&&(n.flags|=16384))),__(e,t)):lf(e)}function lf(t){var e=t;do{if((e.flags&32768)!==0){__(e,Hi);return}t=e.return;var a=Q1(e.alternate,e,gi);if(a!==null){je=a;return}if(e=e.sibling,e!==null){je=e;return}je=e=t}while(e!==null);Xt===0&&(Xt=5)}function __(t,e){do{var a=j1(t.alternate,t);if(a!==null){a.flags&=32767,je=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){je=t;return}je=t=a}while(t!==null);Xt=6,je=null}function Ux(t,e,a,n,i,s,r,o,l){t.cancelPendingCommit=null;do uf();while(ta!==0);if((ht&6)!==0)throw Error(te(327));if(e!==null){if(e===t.current)throw Error(te(177));if(s=e.lanes|e.childLanes,s|=nm,zb(t,a,s,r,o,l),t===Tt&&(je=Tt=null,tt=0),Wr=e,Ki=t,fi=a,Rp=s,Dp=i,d_=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,cC(Mc,function(){return L_(),null})):(t.callbackNode=null,t.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=Ne.T,Ne.T=null,i=pt.p,pt.p=2,r=ht,ht|=4;try{$1(t,e,a)}finally{ht=r,pt.p=i,Ne.T=n}}ta=1,S_(),M_(),b_()}}function S_(){if(ta===1){ta=0;var t=Ki,e=Wr,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=Ne.T,Ne.T=null;var n=pt.p;pt.p=2;var i=ht;ht|=4;try{i_(e,t);var s=Np,r=zy(t.containerInfo),o=s.focusedElem,l=s.selectionRange;if(r!==o&&o&&o.ownerDocument&&Fy(o.ownerDocument.documentElement,o)){if(l!==null&&am(o)){var u=l.start,f=l.end;if(f===void 0&&(f=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(f,o.value.length);else{var h=o.ownerDocument||document,d=h&&h.defaultView||window;if(d.getSelection){var p=d.getSelection(),x=o.textContent.length,_=Math.min(l.start,x),m=l.end===void 0?_:Math.min(l.end,x);!p.extend&&_>m&&(r=m,m=_,_=r);var c=ax(o,_),g=ax(o,m);if(c&&g&&(p.rangeCount!==1||p.anchorNode!==c.node||p.anchorOffset!==c.offset||p.focusNode!==g.node||p.focusOffset!==g.offset)){var v=h.createRange();v.setStart(c.node,c.offset),p.removeAllRanges(),_>m?(p.addRange(v),p.extend(g.node,g.offset)):(v.setEnd(g.node,g.offset),p.addRange(v))}}}}for(h=[],p=o;p=p.parentNode;)p.nodeType===1&&h.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<h.length;o++){var y=h[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Xc=!!Op,Np=Op=null}finally{ht=i,pt.p=n,Ne.T=a}}t.current=e,ta=2}}function M_(){if(ta===2){ta=0;var t=Ki,e=Wr,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Ne.T,Ne.T=null;var n=pt.p;pt.p=2;var i=ht;ht|=4;try{$v(t,e.alternate,e)}finally{ht=i,pt.p=n,Ne.T=a}}ta=3}}function b_(){if(ta===4||ta===3){ta=0,Eb();var t=Ki,e=Wr,a=fi,n=d_;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?ta=5:(ta=0,Wr=Ki=null,C_(t,t.pendingLanes));var i=t.pendingLanes;if(i===0&&(Zi=null),Kp(a),e=e.stateNode,Ka&&typeof Ka.onCommitFiberRoot=="function")try{Ka.onCommitFiberRoot(wl,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=Ne.T,i=pt.p,pt.p=2,Ne.T=null;try{for(var s=t.onRecoverableError,r=0;r<n.length;r++){var o=n[r];s(o.value,{componentStack:o.stack})}}finally{Ne.T=e,pt.p=i}}(fi&3)!==0&&uf(),Vn(t),i=t.pendingLanes,(a&261930)!==0&&(i&42)!==0?t===Pp?fl++:(fl=0,Pp=t):fl=0,Ol(0,!1)}}function C_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Pl(e)))}function uf(){return S_(),M_(),b_(),L_()}function L_(){if(ta!==5)return!1;var t=Ki,e=Rp;Rp=0;var a=Kp(fi),n=Ne.T,i=pt.p;try{pt.p=32>a?32:a,Ne.T=null,a=Dp,Dp=null;var s=Ki,r=fi;if(ta=0,Wr=Ki=null,fi=0,(ht&6)!==0)throw Error(te(331));var o=ht;if(ht|=4,u_(s.current),r_(s,s.current,r,a),ht=o,Ol(0,!1),Ka&&typeof Ka.onPostCommitFiberRoot=="function")try{Ka.onPostCommitFiberRoot(wl,s)}catch{}return!0}finally{pt.p=i,Ne.T=n,C_(t,e)}}function Bx(t,e,a){e=pn(a,e),e=Ap(t.stateNode,e,2),t=Yi(t,e,2),t!==null&&(El(t,2),Vn(t))}function xt(t,e,a){if(t.tag===3)Bx(t,t,a);else for(;e!==null;){if(e.tag===3){Bx(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Zi===null||!Zi.has(n))){t=pn(a,t),a=kv(2),n=Yi(e,a,2),n!==null&&(Hv(a,n,e,t),El(n,2),Vn(n));break}}e=e.return}}function qh(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new aC;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(Em=!0,i.add(a),t=oC.bind(null,t,e,a),e.then(t,t))}function oC(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Tt===t&&(tt&a)===a&&(Xt===4||Xt===3&&(tt&62914560)===tt&&300>Za()-rf?(ht&2)===0&&Xr(t,0):Rm|=a,qr===tt&&(qr=0)),Vn(t)}function A_(t,e){e===0&&(e=xy()),t=Gs(t,e),t!==null&&(El(t,e),Vn(t))}function lC(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),A_(t,a)}function uC(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(te(314))}n!==null&&n.delete(e),A_(t,a)}function cC(t,e){return Yp(t,e)}var zc=null,yr=null,Up=!1,kc=!1,Wh=!1,Gi=0;function Vn(t){t!==yr&&t.next===null&&(yr===null?zc=yr=t:yr=yr.next=t),kc=!0,Up||(Up=!0,dC())}function Ol(t,e){if(!Wh&&kc){Wh=!0;do for(var a=!1,n=zc;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-Ja(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,Ox(n,s))}else s=tt,s=Zc(n,n===Tt?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||Il(n,s)||(a=!0,Ox(n,s));n=n.next}while(a);Wh=!1}}function fC(){T_()}function T_(){kc=Up=!1;var t=0;Gi!==0&&_C()&&(t=Gi);for(var e=Za(),a=null,n=zc;n!==null;){var i=n.next,s=w_(n,e);s===0?(n.next=null,a===null?zc=i:a.next=i,i===null&&(yr=a)):(a=n,(t!==0||(s&3)!==0)&&(kc=!0)),n=i}ta!==0&&ta!==5||Ol(t,!1),Gi!==0&&(Gi=0)}function w_(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Ja(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=Fb(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=Tt,a=tt,a=Zc(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(gt===2||gt===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&_h(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Il(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&_h(n),Kp(a)){case 2:case 8:a=my;break;case 32:a=Mc;break;case 268435456:a=gy;break;default:a=Mc}return n=I_.bind(null,t),a=Yp(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&_h(n),t.callbackPriority=2,t.callbackNode=null,2}function I_(t,e){if(ta!==0&&ta!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(uf()&&t.callbackNode!==a)return null;var n=tt;return n=Zc(t,t===Tt?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(p_(t,n,e),w_(t,Za()),t.callbackNode!=null&&t.callbackNode===a?I_.bind(null,t):null)}function Ox(t,e){if(uf())return null;p_(t,e,!0)}function dC(){MC(function(){(ht&6)!==0?Yp(py,fC):T_()})}function Pm(){if(Gi===0){var t=Hr;t===0&&(t=Hu,Hu<<=1,(Hu&261888)===0&&(Hu=256)),Gi=t}return Gi}function Nx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:sc(""+t)}function Fx(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function hC(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=Nx((i[Oa]||null).action),r=n.submitter;r&&(e=(e=r[Oa]||null)?Nx(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new Kc("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Gi!==0){var l=r?Fx(i,r):new FormData(i);Cp(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=r?Fx(i,r):new FormData(i),Cp(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for($u=0;$u<dp.length;$u++)ec=dp[$u],zx=ec.toLowerCase(),kx=ec[0].toUpperCase()+ec.slice(1),Ln(zx,"on"+kx);var ec,zx,kx,$u;Ln(Hy,"onAnimationEnd");Ln(Vy,"onAnimationIteration");Ln(Gy,"onAnimationStart");Ln("dblclick","onDoubleClick");Ln("focusin","onFocus");Ln("focusout","onBlur");Ln(R1,"onTransitionRun");Ln(D1,"onTransitionStart");Ln(P1,"onTransitionCancel");Ln(qy,"onTransitionEnd");zr("onMouseEnter",["mouseout","mouseover"]);zr("onMouseLeave",["mouseout","mouseover"]);zr("onPointerEnter",["pointerout","pointerover"]);zr("onPointerLeave",["pointerout","pointerover"]);ks("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ks("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ks("onBeforeInput",["compositionend","keypress","textInput","paste"]);ks("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ks("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ks("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ml="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pC=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ml));function E_(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){Cc(f)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){Cc(f)}i.currentTarget=null,s=l}}}}function Qe(t,e){var a=e[ip];a===void 0&&(a=e[ip]=new Set);var n=t+"__bubble";a.has(n)||(R_(e,t,2,!1),a.add(n))}function Xh(t,e,a){var n=0;e&&(n|=4),R_(a,t,n,e)}var tc="_reactListening"+Math.random().toString(36).slice(2);function Um(t){if(!t[tc]){t[tc]=!0,My.forEach(function(a){a!=="selectionchange"&&(pC.has(a)||Xh(a,!1,t),Xh(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[tc]||(e[tc]=!0,Xh("selectionchange",!1,e))}}function R_(t,e,a,n){switch(q_(e)){case 2:var i=VC;break;case 8:i=GC;break;default:i=Fm}a=i.bind(null,e,a,t),i=void 0,!up||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function Yh(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Sr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}Ey(function(){var u=s,f=jp(a),h=[];e:{var d=Wy.get(t);if(d!==void 0){var p=Kc,x=t;switch(t){case"keypress":if(oc(a)===0)break e;case"keydown":case"keyup":p=u1;break;case"focusin":x="focus",p=Lh;break;case"focusout":x="blur",p=Lh;break;case"beforeblur":case"afterblur":p=Lh;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Y0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=Qb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=d1;break;case Hy:case Vy:case Gy:p=e1;break;case qy:p=p1;break;case"scroll":case"scrollend":p=Kb;break;case"wheel":p=g1;break;case"copy":case"cut":case"paste":p=a1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=K0;break;case"toggle":case"beforetoggle":p=y1}var _=(e&4)!==0,m=!_&&(t==="scroll"||t==="scrollend"),c=_?d!==null?d+"Capture":null:d;_=[];for(var g=u,v;g!==null;){var y=g;if(v=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||v===null||c===null||(y=pl(g,c),y!=null&&_.push(bl(g,y,v))),m)break;g=g.return}0<_.length&&(d=new p(d,x,null,a,f),h.push({event:d,listeners:_}))}}if((e&7)===0){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&a!==lp&&(x=a.relatedTarget||a.fromElement)&&(Sr(x)||x[Kr]))break e;if((p||d)&&(d=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,p?(x=a.relatedTarget||a.toElement,p=u,x=x?Sr(x):null,x!==null&&(m=Tl(x),_=x.tag,x!==m||_!==5&&_!==27&&_!==6)&&(x=null)):(p=null,x=u),p!==x)){if(_=Y0,y="onMouseLeave",c="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(_=K0,y="onPointerLeave",c="onPointerEnter",g="pointer"),m=p==null?d:Qo(p),v=x==null?d:Qo(x),d=new _(y,g+"leave",p,a,f),d.target=m,d.relatedTarget=v,y=null,Sr(f)===u&&(_=new _(c,g+"enter",x,a,f),_.target=v,_.relatedTarget=m,y=_),m=y,p&&x)t:{for(_=mC,c=p,g=x,v=0,y=c;y;y=_(y))v++;y=0;for(var L=g;L;L=_(L))y++;for(;0<v-y;)c=_(c),v--;for(;0<y-v;)g=_(g),y--;for(;v--;){if(c===g||g!==null&&c===g.alternate){_=c;break t}c=_(c),g=_(g)}_=null}else _=null;p!==null&&Hx(h,d,p,_,!1),x!==null&&m!==null&&Hx(h,m,x,_,!0)}}e:{if(d=u?Qo(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var w=$0;else if(j0(d))if(Oy)w=w1;else{w=A1;var T=L1}else p=d.nodeName,!p||p.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&Qp(u.elementType)&&(w=$0):w=T1;if(w&&(w=w(t,u))){By(h,w,a,f);break e}T&&T(t,d,u),t==="focusout"&&u&&d.type==="number"&&u.memoizedProps.value!=null&&op(d,"number",d.value)}switch(T=u?Qo(u):window,t){case"focusin":(j0(T)||T.contentEditable==="true")&&(Cr=T,cp=u,al=null);break;case"focusout":al=cp=Cr=null;break;case"mousedown":fp=!0;break;case"contextmenu":case"mouseup":case"dragend":fp=!1,nx(h,a,f);break;case"selectionchange":if(E1)break;case"keydown":case"keyup":nx(h,a,f)}var D;if(tm)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else br?Py(t,a)&&(M="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(M="onCompositionStart");M&&(Dy&&a.locale!=="ko"&&(br||M!=="onCompositionStart"?M==="onCompositionEnd"&&br&&(D=Ry()):(ki=f,$p="value"in ki?ki.value:ki.textContent,br=!0)),T=Hc(u,M),0<T.length&&(M=new Z0(M,t,null,a,f),h.push({event:M,listeners:T}),D?M.data=D:(D=Uy(a),D!==null&&(M.data=D)))),(D=_1?S1(t,a):M1(t,a))&&(M=Hc(u,"onBeforeInput"),0<M.length&&(T=new Z0("onBeforeInput","beforeinput",null,a,f),h.push({event:T,listeners:M}),T.data=D)),hC(h,t,u,a,f)}E_(h,e)})}function bl(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Hc(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=pl(t,a),i!=null&&n.unshift(bl(t,i,s)),i=pl(t,e),i!=null&&n.push(bl(t,i,s))),t.tag===3)return n;t=t.return}return[]}function mC(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Hx(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=pl(a,s),u!=null&&r.unshift(bl(a,u,l))):i||(u=pl(a,s),u!=null&&r.push(bl(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var gC=/\r\n?/g,xC=/\u0000|\uFFFD/g;function Vx(t){return(typeof t=="string"?t:""+t).replace(gC,`
`).replace(xC,"")}function D_(t,e){return e=Vx(e),Vx(t)===e}function St(t,e,a,n,i,s){switch(a){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||kr(t,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&kr(t,""+n);break;case"className":qu(t,"class",n);break;case"tabIndex":qu(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":qu(t,a,n);break;case"style":Iy(t,n,s);break;case"data":if(e!=="object"){qu(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=sc(""+n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&St(t,e,"name",i.name,i,null),St(t,e,"formEncType",i.formEncType,i,null),St(t,e,"formMethod",i.formMethod,i,null),St(t,e,"formTarget",i.formTarget,i,null)):(St(t,e,"encType",i.encType,i,null),St(t,e,"method",i.method,i,null),St(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=sc(""+n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=oi);break;case"onScroll":n!=null&&Qe("scroll",t);break;case"onScrollEnd":n!=null&&Qe("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(te(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(te(60));t.innerHTML=a}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=sc(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""+n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":Qe("beforetoggle",t),Qe("toggle",t),ic(t,"popover",n);break;case"xlinkActuate":$n(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":$n(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":$n(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":$n(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":$n(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":$n(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":$n(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":$n(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":$n(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":ic(t,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Yb.get(a)||a,ic(t,a,n))}}function Bp(t,e,a,n,i,s){switch(a){case"style":Iy(t,n,s);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(te(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(te(60));t.innerHTML=a}}break;case"children":typeof n=="string"?kr(t,n):(typeof n=="number"||typeof n=="bigint")&&kr(t,""+n);break;case"onScroll":n!=null&&Qe("scroll",t);break;case"onScrollEnd":n!=null&&Qe("scrollend",t);break;case"onClick":n!=null&&(t.onclick=oi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!by.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),e=a.slice(2,i?a.length-7:void 0),s=t[Oa]||null,s=s!=null?s[a]:null,typeof s=="function"&&t.removeEventListener(e,s,i),typeof n=="function")){typeof s!="function"&&s!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,n,i);break e}a in t?t[a]=n:n===!0?t.setAttribute(a,""):ic(t,a,n)}}}function ma(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Qe("error",t),Qe("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(te(137,e));default:St(t,e,s,r,a,null)}}i&&St(t,e,"srcSet",a.srcSet,a,null),n&&St(t,e,"src",a.src,a,null);return;case"input":Qe("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":i=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":u=f;break;case"value":s=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(te(137,e));break;default:St(t,e,n,f,a,null)}}Ay(t,s,o,l,u,r,i,!1);return;case"select":Qe("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:St(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?Dr(t,!!n,e,!1):a!=null&&Dr(t,!!n,a,!0);return;case"textarea":Qe("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(te(91));break;default:St(t,e,r,o,a,null)}wy(t,n,i,s);return;case"option":for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null)&&(l==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":St(t,e,l,n,a,null));return;case"dialog":Qe("beforetoggle",t),Qe("toggle",t),Qe("cancel",t),Qe("close",t);break;case"iframe":case"object":Qe("load",t);break;case"video":case"audio":for(n=0;n<Ml.length;n++)Qe(Ml[n],t);break;case"image":Qe("error",t),Qe("load",t);break;case"details":Qe("toggle",t);break;case"embed":case"source":case"link":Qe("error",t),Qe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(te(137,e));default:St(t,e,u,n,a,null)}return;default:if(Qp(e)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&Bp(t,e,f,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&St(t,e,o,n,a,null))}function yC(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,f=null;for(p in a){var h=a[p];if(a.hasOwnProperty(p)&&h!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=h;default:n.hasOwnProperty(p)||St(t,e,p,null,n,h)}}for(var d in n){var p=n[d];if(h=a[d],n.hasOwnProperty(d)&&(p!=null||h!=null))switch(d){case"type":s=p;break;case"name":i=p;break;case"checked":u=p;break;case"defaultChecked":f=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(te(137,e));break;default:p!==h&&St(t,e,d,p,n,h)}}rp(t,r,o,l,u,f,s,i);return;case"select":p=r=o=d=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":p=l;default:n.hasOwnProperty(s)||St(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":d=s;break;case"defaultValue":o=s;break;case"multiple":r=s;default:s!==l&&St(t,e,i,s,n,l)}e=o,a=r,n=p,d!=null?Dr(t,!!a,d,!1):!!n!=!!a&&(e!=null?Dr(t,!!a,e,!0):Dr(t,!!a,a?[]:"",!1));return;case"textarea":p=d=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:St(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":d=i;break;case"defaultValue":p=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(te(91));break;default:i!==s&&St(t,e,r,i,n,s)}Ty(t,d,p);return;case"option":for(var x in a)d=a[x],a.hasOwnProperty(x)&&d!=null&&!n.hasOwnProperty(x)&&(x==="selected"?t.selected=!1:St(t,e,x,null,n,d));for(l in n)d=n[l],p=a[l],n.hasOwnProperty(l)&&d!==p&&(d!=null||p!=null)&&(l==="selected"?t.selected=d&&typeof d!="function"&&typeof d!="symbol":St(t,e,l,d,n,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in a)d=a[_],a.hasOwnProperty(_)&&d!=null&&!n.hasOwnProperty(_)&&St(t,e,_,null,n,d);for(u in n)if(d=n[u],p=a[u],n.hasOwnProperty(u)&&d!==p&&(d!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(te(137,e));break;default:St(t,e,u,d,n,p)}return;default:if(Qp(e)){for(var m in a)d=a[m],a.hasOwnProperty(m)&&d!==void 0&&!n.hasOwnProperty(m)&&Bp(t,e,m,void 0,n,d);for(f in n)d=n[f],p=a[f],!n.hasOwnProperty(f)||d===p||d===void 0&&p===void 0||Bp(t,e,f,d,n,p);return}}for(var c in a)d=a[c],a.hasOwnProperty(c)&&d!=null&&!n.hasOwnProperty(c)&&St(t,e,c,null,n,d);for(h in n)d=n[h],p=a[h],!n.hasOwnProperty(h)||d===p||d==null&&p==null||St(t,e,h,d,n,p)}function Gx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function vC(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&Gx(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var f=l.transferSize,h=l.initiatorType;f&&Gx(h)&&(l=l.responseEnd,r+=f*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Op=null,Np=null;function Vc(t){return t.nodeType===9?t:t.ownerDocument}function qx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function P_(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Fp(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Zh=null;function _C(){var t=window.event;return t&&t.type==="popstate"?t===Zh?!1:(Zh=t,!0):(Zh=null,!1)}var U_=typeof setTimeout=="function"?setTimeout:void 0,SC=typeof clearTimeout=="function"?clearTimeout:void 0,Wx=typeof Promise=="function"?Promise:void 0,MC=typeof queueMicrotask=="function"?queueMicrotask:typeof Wx<"u"?function(t){return Wx.resolve(null).then(t).catch(bC)}:U_;function bC(t){setTimeout(function(){throw t})}function is(t){return t==="head"}function Xx(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),Zr(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")dl(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,dl(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Rl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&dl(t.ownerDocument.body);a=i}while(a);Zr(e)}function Yx(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function zp(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":zp(a),Jp(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function CC(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[Rl])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=xn(t.nextSibling),t===null)break}return null}function LC(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=xn(t.nextSibling),t===null))return null;return t}function B_(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=xn(t.nextSibling),t===null))return null;return t}function kp(t){return t.data==="$?"||t.data==="$~"}function Hp(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function AC(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function xn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Vp=null;function Zx(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return xn(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Kx(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function O_(t,e,a){switch(e=Vc(a),t){case"html":if(t=e.documentElement,!t)throw Error(te(452));return t;case"head":if(t=e.head,!t)throw Error(te(453));return t;case"body":if(t=e.body,!t)throw Error(te(454));return t;default:throw Error(te(451))}}function dl(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Jp(t)}var yn=new Map,Jx=new Set;function Gc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var xi=pt.d;pt.d={f:TC,r:wC,D:IC,C:EC,L:RC,m:DC,X:UC,S:PC,M:BC};function TC(){var t=xi.f(),e=of();return t||e}function wC(t){var e=Jr(t);e!==null&&e.tag===5&&e.type==="form"?Iv(e):xi.r(t)}var eo=typeof document>"u"?null:document;function N_(t,e,a){var n=eo;if(n&&typeof e=="string"&&e){var i=hn(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Jx.has(i)||(Jx.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),ma(e,"link",t),oa(e),n.head.appendChild(e)))}}function IC(t){xi.D(t),N_("dns-prefetch",t,null)}function EC(t,e){xi.C(t,e),N_("preconnect",t,e)}function RC(t,e,a){xi.L(t,e,a);var n=eo;if(n&&t&&e){var i='link[rel="preload"][as="'+hn(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+hn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+hn(a.imageSizes)+'"]')):i+='[href="'+hn(t)+'"]';var s=i;switch(e){case"style":s=Yr(t);break;case"script":s=to(t)}yn.has(s)||(t=Ut({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),yn.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(Nl(s))||e==="script"&&n.querySelector(Fl(s))||(e=n.createElement("link"),ma(e,"link",t),oa(e),n.head.appendChild(e)))}}function DC(t,e){xi.m(t,e);var a=eo;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+hn(n)+'"][href="'+hn(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=to(t)}if(!yn.has(s)&&(t=Ut({rel:"modulepreload",href:t},e),yn.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Fl(s)))return}n=a.createElement("link"),ma(n,"link",t),oa(n),a.head.appendChild(n)}}}function PC(t,e,a){xi.S(t,e,a);var n=eo;if(n&&t){var i=Rr(n).hoistableStyles,s=Yr(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(Nl(s)))o.loading=5;else{t=Ut({rel:"stylesheet",href:t,"data-precedence":e},a),(a=yn.get(s))&&Bm(t,a);var l=r=n.createElement("link");oa(l),ma(l,"link",t),l._p=new Promise(function(u,f){l.onload=u,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,mc(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function UC(t,e){xi.X(t,e);var a=eo;if(a&&t){var n=Rr(a).hoistableScripts,i=to(t),s=n.get(i);s||(s=a.querySelector(Fl(i)),s||(t=Ut({src:t,async:!0},e),(e=yn.get(i))&&Om(t,e),s=a.createElement("script"),oa(s),ma(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function BC(t,e){xi.M(t,e);var a=eo;if(a&&t){var n=Rr(a).hoistableScripts,i=to(t),s=n.get(i);s||(s=a.querySelector(Fl(i)),s||(t=Ut({src:t,async:!0,type:"module"},e),(e=yn.get(i))&&Om(t,e),s=a.createElement("script"),oa(s),ma(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function Qx(t,e,a,n){var i=(i=qi.current)?Gc(i):null;if(!i)throw Error(te(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=Yr(a.href),a=Rr(i).hoistableStyles,n=a.get(e),n||(n={type:"style",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Yr(a.href);var s=Rr(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(Nl(t)))&&!s._p&&(r.instance=s,r.state.loading=5),yn.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yn.set(t,a),s||OC(i,t,a,r.state))),e&&n===null)throw Error(te(528,""));return r}if(e&&n!==null)throw Error(te(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=to(a),a=Rr(i).hoistableScripts,n=a.get(e),n||(n={type:"script",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(te(444,t))}}function Yr(t){return'href="'+hn(t)+'"'}function Nl(t){return'link[rel="stylesheet"]['+t+"]"}function F_(t){return Ut({},t,{"data-precedence":t.precedence,precedence:null})}function OC(t,e,a,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),ma(e,"link",a),oa(e),t.head.appendChild(e))}function to(t){return'[src="'+hn(t)+'"]'}function Fl(t){return"script[async]"+t}function jx(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+hn(a.href)+'"]');if(n)return e.instance=n,oa(n),n;var i=Ut({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),oa(n),ma(n,"style",i),mc(n,a.precedence,t),e.instance=n;case"stylesheet":i=Yr(a.href);var s=t.querySelector(Nl(i));if(s)return e.state.loading|=4,e.instance=s,oa(s),s;n=F_(a),(i=yn.get(i))&&Bm(n,i),s=(t.ownerDocument||t).createElement("link"),oa(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),ma(s,"link",n),e.state.loading|=4,mc(s,a.precedence,t),e.instance=s;case"script":return s=to(a.src),(i=t.querySelector(Fl(s)))?(e.instance=i,oa(i),i):(n=a,(i=yn.get(s))&&(n=Ut({},a),Om(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),oa(i),ma(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(te(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,mc(n,a.precedence,t));return e.instance}function mc(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Bm(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Om(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var gc=null;function $x(t,e,a){if(gc===null){var n=new Map,i=gc=new Map;i.set(a,n)}else i=gc,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[Rl]||s[da]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function ey(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function NC(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function z_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function FC(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=Yr(n.href),s=e.querySelector(Nl(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=qc.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,oa(s);return}s=e.ownerDocument||e,n=F_(n),(i=yn.get(i))&&Bm(n,i),s=s.createElement("link"),oa(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),ma(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=qc.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Kh=0;function zC(t,e){return t.stylesheets&&t.count===0&&xc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&xc(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&Kh===0&&(Kh=62500*vC());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&xc(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>Kh?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function qc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)xc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Wc=null;function xc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Wc=new Map,e.forEach(kC,t),Wc=null,qc.call(t))}function kC(t,e){if(!(e.state.loading&4)){var a=Wc.get(t);if(a)var n=a.get(null);else{a=new Map,Wc.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=qc.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var Cl={$$typeof:ri,Provider:null,Consumer:null,_currentValue:Es,_currentValue2:Es,_threadCount:0};function HC(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sh(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sh(0),this.hiddenUpdates=Sh(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function k_(t,e,a,n,i,s,r,o,l,u,f,h){return t=new HC(t,e,a,r,l,u,f,h,o),e=1,s===!0&&(e|=24),s=Xa(3,null,null,e),t.current=s,s.stateNode=t,e=lm(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},fm(s),t}function H_(t){return t?(t=Tr,t):Tr}function V_(t,e,a,n,i,s){i=H_(i),n.context===null?n.context=i:n.pendingContext=i,n=Xi(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=Yi(t,n,e),a!==null&&(Ba(a,t,e),il(a,t,e))}function ty(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Nm(t,e){ty(t,e),(t=t.alternate)&&ty(t,e)}function G_(t){if(t.tag===13||t.tag===31){var e=Gs(t,67108864);e!==null&&Ba(e,t,67108864),Nm(t,67108864)}}function ay(t){if(t.tag===13||t.tag===31){var e=Qa();e=Zp(e);var a=Gs(t,e);a!==null&&Ba(a,t,e),Nm(t,e)}}var Xc=!0;function VC(t,e,a,n){var i=Ne.T;Ne.T=null;var s=pt.p;try{pt.p=2,Fm(t,e,a,n)}finally{pt.p=s,Ne.T=i}}function GC(t,e,a,n){var i=Ne.T;Ne.T=null;var s=pt.p;try{pt.p=8,Fm(t,e,a,n)}finally{pt.p=s,Ne.T=i}}function Fm(t,e,a,n){if(Xc){var i=Gp(n);if(i===null)Yh(t,e,n,Yc,a),ny(t,n);else if(WC(i,t,e,a,n))n.stopPropagation();else if(ny(t,n),e&4&&-1<qC.indexOf(t)){for(;i!==null;){var s=Jr(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Ts(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Ja(r);o.entanglements[1]|=l,r&=~l}Vn(s),(ht&6)===0&&(Oc=Za()+500,Ol(0,!1))}}break;case 31:case 13:o=Gs(s,2),o!==null&&Ba(o,s,2),of(),Nm(s,2)}if(s=Gp(n),s===null&&Yh(t,e,n,Yc,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else Yh(t,e,n,null,a)}}function Gp(t){return t=jp(t),zm(t)}var Yc=null;function zm(t){if(Yc=null,t=Sr(t),t!==null){var e=Tl(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=uy(e),t!==null)return t;t=null}else if(a===31){if(t=cy(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Yc=t,null}function q_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Rb()){case py:return 2;case my:return 8;case Mc:case Db:return 32;case gy:return 268435456;default:return 32}default:return 32}}var qp=!1,Ji=null,Qi=null,ji=null,Ll=new Map,Al=new Map,Fi=[],qC="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ny(t,e){switch(t){case"focusin":case"focusout":Ji=null;break;case"dragenter":case"dragleave":Qi=null;break;case"mouseover":case"mouseout":ji=null;break;case"pointerover":case"pointerout":Ll.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Al.delete(e.pointerId)}}function Yo(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Jr(e),e!==null&&G_(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function WC(t,e,a,n,i){switch(e){case"focusin":return Ji=Yo(Ji,t,e,a,n,i),!0;case"dragenter":return Qi=Yo(Qi,t,e,a,n,i),!0;case"mouseover":return ji=Yo(ji,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return Ll.set(s,Yo(Ll.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,Al.set(s,Yo(Al.get(s)||null,t,e,a,n,i)),!0}return!1}function W_(t){var e=Sr(t.target);if(e!==null){var a=Tl(e);if(a!==null){if(e=a.tag,e===13){if(e=uy(a),e!==null){t.blockedOn=e,k0(t.priority,function(){ay(a)});return}}else if(e===31){if(e=cy(a),e!==null){t.blockedOn=e,k0(t.priority,function(){ay(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function yc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Gp(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);lp=n,a.target.dispatchEvent(n),lp=null}else return e=Jr(a),e!==null&&G_(e),t.blockedOn=a,!1;e.shift()}return!0}function iy(t,e,a){yc(t)&&a.delete(e)}function XC(){qp=!1,Ji!==null&&yc(Ji)&&(Ji=null),Qi!==null&&yc(Qi)&&(Qi=null),ji!==null&&yc(ji)&&(ji=null),Ll.forEach(iy),Al.forEach(iy)}function ac(t,e){t.blockedOn===e&&(t.blockedOn=null,qp||(qp=!0,aa.unstable_scheduleCallback(aa.unstable_NormalPriority,XC)))}var nc=null;function sy(t){nc!==t&&(nc=t,aa.unstable_scheduleCallback(aa.unstable_NormalPriority,function(){nc===t&&(nc=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(zm(n||a)===null)continue;break}var s=Jr(a);s!==null&&(t.splice(e,3),e-=3,Cp(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Zr(t){function e(l){return ac(l,t)}Ji!==null&&ac(Ji,t),Qi!==null&&ac(Qi,t),ji!==null&&ac(ji,t),Ll.forEach(e),Al.forEach(e);for(var a=0;a<Fi.length;a++){var n=Fi[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Fi.length&&(a=Fi[0],a.blockedOn===null);)W_(a),a.blockedOn===null&&Fi.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[Oa]||null;if(typeof s=="function")r||sy(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[Oa]||null)o=r.formAction;else if(zm(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),sy(a)}}}function X_(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function km(t){this._internalRoot=t}cf.prototype.render=km.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(te(409));var a=e.current,n=Qa();V_(a,n,t,e,null,null)};cf.prototype.unmount=km.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;V_(t.current,2,null,t,null,null),of(),e[Kr]=null}};function cf(t){this._internalRoot=t}cf.prototype.unstable_scheduleHydration=function(t){if(t){var e=Sy();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Fi.length&&e!==0&&e<Fi[a].priority;a++);Fi.splice(a,0,t),a===0&&W_(t)}};var ry=oy.version;if(ry!=="19.2.6")throw Error(te(527,ry,"19.2.6"));pt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(te(188)):(t=Object.keys(t).join(","),Error(te(268,t)));return t=Cb(e),t=t!==null?fy(t):null,t=t===null?null:t.stateNode,t};var YC={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:Ne,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Zo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Zo.isDisabled&&Zo.supportsFiber))try{wl=Zo.inject(YC),Ka=Zo}catch{}var Zo;ff.createRoot=function(t,e){if(!ly(t))throw Error(te(299));var a=!1,n="",i=Nv,s=Fv,r=zv;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=k_(t,1,!1,null,null,a,n,null,i,s,r,X_),t[Kr]=e.current,Um(t),new km(e)};ff.hydrateRoot=function(t,e,a){if(!ly(t))throw Error(te(299));var n=!1,i="",s=Nv,r=Fv,o=zv,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=k_(t,1,!0,e,a??null,n,i,l,s,r,o,X_),e.context=H_(null),a=e.current,n=Qa(),n=Zp(n),i=Xi(n),i.callback=null,Yi(a,i,n),a=n,e.current.lanes=a,El(e,a),Vn(e),t[Kr]=e.current,Um(t),new cf(e)};ff.version="19.2.6"});var J_=Bn((XE,K_)=>{"use strict";function Z_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Z_)}catch(t){console.error(t)}}Z_(),K_.exports=Y_()});var YM=Bn(eh=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var PE=Symbol.for("react.transitional.element"),UE=Symbol.for("react.fragment");function XM(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var i in e)i!=="key"&&(a[i]=e[i])}else a=e;return e=a.ref,{$$typeof:PE,type:t,key:n,ref:e!==void 0?e:null,props:a}}eh.Fragment=UE;eh.jsx=XM;eh.jsxs=XM});var Uu=Bn((FP,ZM)=>{"use strict";ZM.exports=YM()});function r0(t){return window.images?.[t]||t}var JM=Qn(J_(),1);var Ss=Qn(Cs(),1);var df=[{key:"slitter",name:"Heavy Duty BOPP Tape Slitter",category:"Tape Slitting",video:"https://www.youtube.com/watch?v=-kGHSqnd9-I",model:"1315 mm",summary:"A jumbo roll of BOPP tape becomes two rows of smaller packaging rolls.",steps:[["Unwind","A wide roll feeds the tape over the guide roller."],["Slit","Discs divide the sheet into parallel strips. Follow the alternating strips to different heights."],["Rewind","Two shafts collect alternate strips. The tape rolls grow as the jumbo roll gets smaller."]]},{key:"coating",name:"BOPP Tape Coating Plant",category:"Coating & Printing",video:"https://www.youtube.com/watch?v=nb6ImS8eZlk",model:"",summary:"Follow clear BOPP film through the adhesive roller and drying tunnel to the coated roll.",steps:[["Film feed","A guide brings the film to the coating station."],["Coat & dry","A roller transfers adhesive from the pan. The film travels through the raised drying tunnel."],["Collect","The coated film leaves the tunnel and winds into a wide roll for slitting."]]},{key:"cover",name:"Copy Cover Roll Rewinding Machine",category:"Roll Rewinding",video:"https://www.youtube.com/watch?v=9ExhVqeBwLg",model:"",summary:"Turn a parent roll of book cover material into smaller rolls while keeping the full sheet width.",steps:[["Feed","The orange sheet unwinds from the parent roll."],["Guide","Parallel rollers keep the sheet flat across its full width."],["Wind","The sheet wraps around one core to make a smaller book cover roll."]]},{key:"mini",name:"Mini BOPP Tape Slitting Machine",category:"Tape Slitting",video:"https://www.youtube.com/watch?v=joJZYrVmF-c",model:"288 mm",summary:"A compact slitter divides a narrow BOPP roll and winds the strips onto two short shafts.",steps:[["Feed roll","A short supply roll feeds the compact roller assembly."],["Divide","A small bank of discs separates the tape into lanes."],["Twin shafts","The tape alternates between the upper and lower rows of cores."]]},{key:"stationery",name:"Stationery Tape Machine",category:"Tape Slitting",video:"https://www.youtube.com/watch?v=FIPrLSuaVf0",model:"",summary:"Make small stationery tape rolls by winding narrow strips onto closely spaced cores.",steps:[["Unwind","A continuous sheet feeds the guide rollers."],["Narrow cuts","Closely spaced cutters form the strips for small stationery rolls."],["Small cores","Each strip winds around a small core on one of two shafts."]]},{key:"core",name:"Heavy Duty Core Cutting Machine",category:"Core Cutting",video:"https://www.youtube.com/watch?v=tSqRYIGKwQE",model:"",summary:"Cut a long cardboard tube into individual cores for tape rolls.",steps:[["Tube","A cardboard tube sits on a rotating support shaft called a mandrel."],["Cut","A row of circular cutters moves towards the tube. Each disc marks a cut position."],["Separate","The cutters lift. The rings spread apart in this view so you can see the finished cores."]]},{key:"doctor",name:"Doctor Rewinding Machine",category:"Roll Rewinding",video:"https://www.youtube.com/watch?v=-JwMjmB4PSg",model:"",summary:"Rewind an uneven tape roll onto a fresh core to correct its edges.",steps:[["Supply","A single tape roll turns on a short spindle."],["Guide","The centre guide redirects the tape before it reaches the receiving core."],["Rewind","The corrected roll builds up on the other spindle."]]},{key:"table",name:"Table Roll Machine",category:"Roll Rewinding",video:"https://www.youtube.com/watch?v=cRnZYKQxeow",model:"",summary:"Rewind patterned table covering into individual rolls without splitting the printed design.",steps:[["Patterned sheet","The pattern is already on the material when it leaves the large roll."],["Guide","A pair of rollers supports the wide sheet. Follow the repeated pattern across the bed."],["Finish","The print stays continuous as the material wraps around the new roll."]]},{key:"bandage",name:"Gauze Bandage Rewinding Machine",category:"Roll Rewinding",video:"https://www.youtube.com/watch?v=XN3g5_oBV-I",model:"",summary:"Guide a continuous length of gauze over a series of rollers and wind it into a bandage roll.",steps:[["Gauze feed","Soft fabric leaves the supply roll."],["Roller path","The gauze runs over the long guide bed. The fine lines represent its weave."],["Bandage roll","The material builds up around the receiving shaft."]]},{key:"roto",name:"Roto Printing Machine",category:"Coating & Printing",video:"https://www.youtube.com/watch?v=CzySzjTq-Rk",model:"",summary:"Transfer a repeating design from an inked cylinder onto a moving sheet.",steps:[["Blank film","An unprinted sheet travels towards the print station."],["Print cylinder","The inked cylinder meets the moving sheet at a pressure roller."],["Printed roll","Repeating red shapes show where the design transfers to the film."]]},{key:"offline",name:"Offline Coating & Printing Machine",category:"Coating & Printing",video:"https://www.youtube.com/watch?v=7GCFH5Vmwg8",model:"740 mm",summary:"Feed a roll through a separate printing and coating line with a drying section.",steps:[["Print","A cylinder transfers the design to material fed from an existing roll."],["Coat & dry","The film passes a coating roller and enters the drying section."],["Rewind","The printed and coated sheet collects on one shaft."]]},{key:"online",name:"Two Colour Online Coating Machine",category:"Coating & Printing",video:"https://www.youtube.com/watch?v=-bRUvf097gE",model:"",summary:"See two print colours come together as the film moves along a continuous coating line.",steps:[["Two colours","Successive print stations add red and blue marks to the film."],["Coating line","The sheet continues to the coating station and through the drying hood."],["Collect","The finished film winds into a single roll. The colours illustrate print registration."]]}],YE=df.map(t=>t.key);var mf=Qn(Cs(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hf=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Q_=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var j_=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase());/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Hm=t=>{let e=j_(t);return e.charAt(0).toUpperCase()+e.slice(1)};var zl=Qn(Cs(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $_=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var ao=Qn(Cs(),1);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ZC=(0,ao.createContext)({});var eS=()=>(0,ao.useContext)(ZC);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tS=(0,zl.forwardRef)(({color:t,size:e,strokeWidth:a,absoluteStrokeWidth:n,className:i="",children:s,iconNode:r,...o},l)=>{let{size:u=24,strokeWidth:f=2,absoluteStrokeWidth:h=!1,color:d="currentColor",className:p=""}=eS()??{},x=n??h?Number(a??f)*24/Number(e??u):a??f;return(0,zl.createElement)("svg",{ref:l,...pf,width:e??u??pf.width,height:e??u??pf.height,stroke:t??d,strokeWidth:x,className:hf("lucide",p,i),...!s&&!$_(o)&&{"aria-hidden":"true"},...o},[...r.map(([_,m])=>(0,zl.createElement)(_,m)),...Array.isArray(s)?s:[s]])});/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bt=(t,e)=>{let a=(0,mf.forwardRef)(({className:n,...i},s)=>(0,mf.createElement)(tS,{ref:s,iconNode:e,className:hf(`lucide-${Q_(Hm(t))}`,`lucide-${t}`,n),...i}));return a.displayName=Hm(t),a};/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var KC=[["path",{d:"m16 3 4 4-4 4",key:"1x1c3m"}],["path",{d:"M20 7H4",key:"zbl0bi"}],["path",{d:"m8 21-4-4 4-4",key:"h9nckh"}],["path",{d:"M4 17h16",key:"g4d7ey"}]],kl=bt("arrow-right-left",KC);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var JC=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],Hl=bt("box",JC);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var QC=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],no=bt("chevron-left",QC);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jC=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],io=bt("chevron-right",jC);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $C=[["path",{d:"m12.296 3.464 3.02 3.956",key:"qash78"}],["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z",key:"1h7j8b"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"4lm6w1"}],["path",{d:"m6.18 5.276 3.1 3.899",key:"zjj9t3"}]],Vl=bt("clapperboard",$C);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eL=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2",key:"oqkarx"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2",key:"1eah9h"}]],Gl=bt("disc-3",eL);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tL=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],ss=bt("layers",tL);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var aL=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85",key:"1enhxb"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152",key:"1crzgf"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}]],ql=bt("orbit",aL);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nL=[["path",{d:"m14.622 17.897-10.68-2.913",key:"vj2p1u"}],["path",{d:"M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z",key:"18tc5c"}],["path",{d:"M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15",key:"ytzfxy"}]],Wl=bt("paintbrush",nL);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var iL=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Xl=bt("pause",iL);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var sL=[["path",{d:"M12 2v10",key:"mnfbl"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04",key:"obofu9"}]],Yl=bt("power",sL);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rL=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Zl=bt("rotate-ccw",rL);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var oL=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]],Kl=bt("scan",oL);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lL=[["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M8.12 8.12 12 12",key:"1alkpv"}],["path",{d:"M20 4 8.12 15.88",key:"xgtan2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M14.8 14.8 20 20",key:"ptml3r"}]],Jl=bt("scissors",lL);/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 *//**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var MS=0,yg=1,bS=2;var vg=1,CS=2,Yn=3,Ci=0,Ia=1,Zn=2,Ti=0,Js=1,_g=2,Sg=3,Mg=4,LS=5,ps=100,AS=101,TS=102,wS=103,IS=104,ES=200,RS=201,DS=202,PS=203,Bf=204,Of=205,US=206,BS=207,OS=208,NS=209,FS=210,zS=211,kS=212,HS=213,VS=214,id=0,sd=1,rd=2,Qs=3,od=4,ld=5,ud=6,cd=7,bg=0,GS=1,qS=2,wi=0,WS=1,XS=2,YS=3,ZS=4,KS=5,JS=6,QS=7;var Cg=300,ar=301,nr=302,To=303,fd=304,Au=306,Nf=1e3,hs=1001,Ff=1002,_n=1003,jS=1004;var Tu=1005;var En=1006,dd=1007;var vs=1008;var Un=1009,Lg=1010,Ag=1011,wo=1012,hd=1013,_s=1014,Kn=1015,Io=1016,pd=1017,md=1018,Eo=1020,Tg=35902,wg=35899,Ig=1021,Eg=1022,Sn=1023,_o=1026,Ro=1027,Rg=1028,gd=1029,Dg=1030,xd=1031;var yd=1033,wu=33776,Iu=33777,Eu=33778,Ru=33779,vd=35840,_d=35841,Sd=35842,Md=35843,bd=36196,Cd=37492,Ld=37496,Ad=37808,Td=37809,wd=37810,Id=37811,Ed=37812,Rd=37813,Dd=37814,Pd=37815,Ud=37816,Bd=37817,Od=37818,Nd=37819,Fd=37820,zd=37821,kd=36492,Hd=36494,Vd=36495,Gd=36283,qd=36284,Wd=36285,Xd=36286;var nu=2300,zf=2301,Uf=2302,cg=2400,fg=2401,dg=2402;var $S=3200,eM=3201;var Pg=0,tM=1,Ii="",wa="srgb",js="srgb-linear",iu="linear",yt="srgb";var Ks=7680;var hg=519,aM=512,nM=513,iM=514,Ug=515,sM=516,rM=517,oM=518,lM=519,pg=35044;var Bg="300 es",In=2e3,su=2001;var Li=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},ya=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aS=1234567,tu=Math.PI/180,So=180/Math.PI;function Do(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ya[t&255]+ya[t>>8&255]+ya[t>>16&255]+ya[t>>24&255]+"-"+ya[e&255]+ya[e>>8&255]+"-"+ya[e>>16&15|64]+ya[e>>24&255]+"-"+ya[a&63|128]+ya[a>>8&255]+"-"+ya[a>>16&255]+ya[a>>24&255]+ya[n&255]+ya[n>>8&255]+ya[n>>16&255]+ya[n>>24&255]).toLowerCase()}function at(t,e,a){return Math.max(e,Math.min(a,t))}function Og(t,e){return(t%e+e)%e}function uL(t,e,a,n,i){return n+(t-e)*(i-n)/(a-e)}function cL(t,e,a){return t!==e?(a-t)/(e-t):0}function au(t,e,a){return(1-a)*t+a*e}function fL(t,e,a,n){return au(t,e,1-Math.exp(-a*n))}function dL(t,e=1){return e-Math.abs(Og(t,e*2)-e)}function hL(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*(3-2*t))}function pL(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*t*(t*(t*6-15)+10))}function mL(t,e){return t+Math.floor(Math.random()*(e-t+1))}function gL(t,e){return t+Math.random()*(e-t)}function xL(t){return t*(.5-Math.random())}function yL(t){t!==void 0&&(aS=t);let e=aS+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vL(t){return t*tu}function _L(t){return t*So}function SL(t){return(t&t-1)===0&&t!==0}function ML(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function bL(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function CL(t,e,a,n,i){let s=Math.cos,r=Math.sin,o=s(a/2),l=r(a/2),u=s((e+n)/2),f=r((e+n)/2),h=s((e-n)/2),d=r((e-n)/2),p=s((n-e)/2),x=r((n-e)/2);switch(i){case"XYX":t.set(o*f,l*h,l*d,o*u);break;case"YZY":t.set(l*d,o*f,l*h,o*u);break;case"ZXZ":t.set(l*h,l*d,o*f,o*u);break;case"XZX":t.set(o*f,l*x,l*p,o*u);break;case"YXY":t.set(l*p,o*f,l*x,o*u);break;case"ZYZ":t.set(l*x,l*p,o*f,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yo(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ta(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Ng={DEG2RAD:tu,RAD2DEG:So,generateUUID:Do,clamp:at,euclideanModulo:Og,mapLinear:uL,inverseLerp:cL,lerp:au,damp:fL,pingpong:dL,smoothstep:hL,smootherstep:pL,randInt:mL,randFloat:gL,randFloatSpread:xL,seededRandom:yL,degToRad:vL,radToDeg:_L,isPowerOfTwo:SL,ceilPowerOfTwo:ML,floorPowerOfTwo:bL,setQuaternionFromProperEuler:CL,normalize:Ta,denormalize:yo},st=class t{constructor(e=0,a=0){t.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=at(this.x,e.x,a.x),this.y=at(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=at(this.x,e,a),this.y=at(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],f=n[i+2],h=n[i+3],d=s[r+0],p=s[r+1],x=s[r+2],_=s[r+3];if(o===0){e[a+0]=l,e[a+1]=u,e[a+2]=f,e[a+3]=h;return}if(o===1){e[a+0]=d,e[a+1]=p,e[a+2]=x,e[a+3]=_;return}if(h!==_||l!==d||u!==p||f!==x){let m=1-o,c=l*d+u*p+f*x+h*_,g=c>=0?1:-1,v=1-c*c;if(v>Number.EPSILON){let L=Math.sqrt(v),w=Math.atan2(L,c*g);m=Math.sin(m*w)/L,o=Math.sin(o*w)/L}let y=o*g;if(l=l*m+d*y,u=u*m+p*y,f=f*m+x*y,h=h*m+_*y,m===1-o){let L=1/Math.sqrt(l*l+u*u+f*f+h*h);l*=L,u*=L,f*=L,h*=L}}e[a]=l,e[a+1]=u,e[a+2]=f,e[a+3]=h}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],f=n[i+3],h=s[r],d=s[r+1],p=s[r+2],x=s[r+3];return e[a]=o*x+f*h+l*p-u*d,e[a+1]=l*x+f*d+u*h-o*p,e[a+2]=u*x+f*p+o*d-l*h,e[a+3]=f*x-o*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),f=o(i/2),h=o(s/2),d=l(n/2),p=l(i/2),x=l(s/2);switch(r){case"XYZ":this._x=d*f*h+u*p*x,this._y=u*p*h-d*f*x,this._z=u*f*x+d*p*h,this._w=u*f*h-d*p*x;break;case"YXZ":this._x=d*f*h+u*p*x,this._y=u*p*h-d*f*x,this._z=u*f*x-d*p*h,this._w=u*f*h+d*p*x;break;case"ZXY":this._x=d*f*h-u*p*x,this._y=u*p*h+d*f*x,this._z=u*f*x+d*p*h,this._w=u*f*h-d*p*x;break;case"ZYX":this._x=d*f*h-u*p*x,this._y=u*p*h+d*f*x,this._z=u*f*x-d*p*h,this._w=u*f*h+d*p*x;break;case"YZX":this._x=d*f*h+u*p*x,this._y=u*p*h+d*f*x,this._z=u*f*x-d*p*h,this._w=u*f*h-d*p*x;break;case"XZY":this._x=d*f*h-u*p*x,this._y=u*p*h-d*f*x,this._z=u*f*x+d*p*h,this._w=u*f*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],f=a[6],h=a[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-u)*p,this._z=(r-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(s+u)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(s-u)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(r-i)/p,this._x=(s+u)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,f=a._w;return this._x=n*f+r*o+i*u-s*l,this._y=i*f+r*l+s*o-n*u,this._z=s*f+r*u+n*l-i*o,this._w=r*f-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-a;return this._w=p*r+a*this._w,this._x=p*n+a*this._x,this._y=p*i+a*this._y,this._z=p*s+a*this._z,this.normalize(),this}let u=Math.sqrt(l),f=Math.atan2(u,o),h=Math.sin((1-a)*f)/u,d=Math.sin(a*f)/u;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class t{constructor(e=0,a=0,n=0){t.prototype.isVector3=!0,this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(nS.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(nS.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),f=2*(o*a-s*i),h=2*(s*n-r*a);return this.x=a+l*u+r*h-o*f,this.y=n+l*f+o*u-s*h,this.z=i+l*h+s*f-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=at(this.x,e.x,a.x),this.y=at(this.y,e.y,a.y),this.z=at(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=at(this.x,e,a),this.y=at(this.y,e,a),this.z=at(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vm.copy(this).projectOnVector(e),this.sub(Vm)}reflect(e){return this.sub(Vm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vm=new k,nS=new Ai,Ve=class t{constructor(e,a,n,i,s,r,o,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=a,f[4]=s,f[5]=l,f[6]=n,f[7]=r,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],f=n[4],h=n[7],d=n[2],p=n[5],x=n[8],_=i[0],m=i[3],c=i[6],g=i[1],v=i[4],y=i[7],L=i[2],w=i[5],T=i[8];return s[0]=r*_+o*g+l*L,s[3]=r*m+o*v+l*w,s[6]=r*c+o*y+l*T,s[1]=u*_+f*g+h*L,s[4]=u*m+f*v+h*w,s[7]=u*c+f*y+h*T,s[2]=d*_+p*g+x*L,s[5]=d*m+p*v+x*w,s[8]=d*c+p*y+x*T,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return a*r*f-a*o*u-n*s*f+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],h=f*r-o*u,d=o*l-f*s,p=u*s-r*l,x=a*h+n*d+i*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=h*_,e[1]=(i*u-f*n)*_,e[2]=(o*n-i*r)*_,e[3]=d*_,e[4]=(f*a-i*l)*_,e[5]=(i*s-o*a)*_,e[6]=p*_,e[7]=(n*l-u*a)*_,e[8]=(r*a-n*s)*_,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return this.premultiply(Gm.makeScale(e,a)),this}rotate(e){return this.premultiply(Gm.makeRotation(-e)),this}translate(e,a){return this.premultiply(Gm.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gm=new Ve;function Fg(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ru(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function uM(){let t=ru("canvas");return t.style.display="block",t}var iS={};function Mo(t){t in iS||(iS[t]=!0,console.warn(t))}function cM(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}var sS=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rS=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function LL(){let t={enabled:!0,workingColorSpace:js,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===yt&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===yt&&(i.r=vo(i.r),i.g=vo(i.g),i.b=vo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?iu:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[js]:{primaries:e,whitePoint:n,transfer:iu,toXYZ:sS,fromXYZ:rS,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:wa},outputColorSpaceConfig:{drawingBufferColorSpace:wa}},[wa]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:sS,fromXYZ:rS,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:wa}}}),t}var ot=LL();function bi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function vo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var so,kf=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{so===void 0&&(so=ru("canvas")),so.width=e.width,so.height=e.height;let i=so.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=so}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=ru("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=bi(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(bi(a[n]/255)*255):a[n]=bi(a[n]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},AL=0,bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:AL++}),this.uuid=Do(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(qm(i[r].image)):s.push(qm(i[r]))}else s=qm(i);n.url=s}return a||(e.images[this.uuid]=n),n}};function qm(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?kf.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var TL=0,Wm=new k,za=class t extends Li{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=hs,i=hs,s=En,r=vs,o=Sn,l=Un,u=t.DEFAULT_ANISOTROPY,f=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:TL++}),this.uuid=Do(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wm).x}get height(){return this.source.getSize(Wm).y}get depth(){return this.source.getSize(Wm).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nf:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case Ff:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nf:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case Ff:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};za.DEFAULT_IMAGE=null;za.DEFAULT_MAPPING=Cg;za.DEFAULT_ANISOTROPY=1;var Gt=class t{constructor(e=0,a=0,n=0,i=1){t.prototype.isVector4=!0,this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],f=l[4],h=l[8],d=l[1],p=l[5],x=l[9],_=l[2],m=l[6],c=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(u+p+c-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let v=(u+1)/2,y=(p+1)/2,L=(c+1)/2,w=(f+d)/4,T=(h+_)/4,D=(x+m)/4;return v>y&&v>L?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=T/n):y>L?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=w/i,s=D/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=T/s,i=D/s),this.set(n,i,s,a),this}let g=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(d-f)*(d-f));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(h-_)/g,this.z=(d-f)/g,this.w=Math.acos((u+p+c-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=at(this.x,e.x,a.x),this.y=at(this.y,e.y,a.y),this.z=at(this.z,e.z,a.z),this.w=at(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=at(this.x,e,a),this.y=at(this.y,e,a),this.z=at(this.z,e,a),this.w=at(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hf=class extends Li{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new Gt(0,0,e,a),this.scissorTest=!1,this.viewport=new Gt(0,0,e,a);let i={width:e,height:a,depth:n.depth},s=new za(i);this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let a={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new bo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Hf{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},ou=class extends za{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vf=class extends za{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class{constructor(e=new k(1/0,1/0,1/0),a=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(An.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(An.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=An.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,An):An.fromBufferAttribute(s,r),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gf.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gf.copy(n.boundingBox)),gf.applyMatrix4(e.matrixWorld),this.union(gf)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ql),xf.subVectors(this.max,Ql),ro.subVectors(e.a,Ql),oo.subVectors(e.b,Ql),lo.subVectors(e.c,Ql),rs.subVectors(oo,ro),os.subVectors(lo,oo),Ws.subVectors(ro,lo);let a=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ws.z,Ws.y,rs.z,0,-rs.x,os.z,0,-os.x,Ws.z,0,-Ws.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ws.y,Ws.x,0];return!Xm(a,ro,oo,lo,xf)||(a=[1,0,0,0,1,0,0,0,1],!Xm(a,ro,oo,lo,xf))?!1:(yf.crossVectors(rs,os),a=[yf.x,yf.y,yf.z],Xm(a,ro,oo,lo,xf))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new k,new k,new k,new k,new k,new k,new k,new k],An=new k,gf=new ms,ro=new k,oo=new k,lo=new k,rs=new k,os=new k,Ws=new k,Ql=new k,xf=new k,yf=new k,Xs=new k;function Xm(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){Xs.fromArray(t,s);let o=i.x*Math.abs(Xs.x)+i.y*Math.abs(Xs.y)+i.z*Math.abs(Xs.z),l=e.dot(Xs),u=a.dot(Xs),f=n.dot(Xs);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}var wL=new ms,jl=new k,Ym=new k,Co=class{constructor(e=new k,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):wL.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jl.subVectors(e,this.center);let a=jl.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(jl,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ym.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jl.copy(e.center).add(Ym)),this.expandByPoint(jl.copy(e.center).sub(Ym))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vi=new k,Zm=new k,vf=new k,ls=new k,Km=new k,_f=new k,Jm=new k,Gf=class{constructor(e=new k,a=new k(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=vi.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,a),vi.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){Zm.copy(e).add(a).multiplyScalar(.5),vf.copy(a).sub(e).normalize(),ls.copy(this.origin).sub(Zm);let s=e.distanceTo(a)*.5,r=-this.direction.dot(vf),o=ls.dot(this.direction),l=-ls.dot(vf),u=ls.lengthSq(),f=Math.abs(1-r*r),h,d,p,x;if(f>0)if(h=r*l-o,d=r*o-l,x=s*f,h>=0)if(d>=-x)if(d<=x){let _=1/f;h*=_,d*=_,p=h*(h+r*d+2*o)+d*(r*h+d+2*l)+u}else d=s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;else d<=-x?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=x?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Zm).addScaledVector(vf,d),p}intersectSphere(e,a){vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),i=vi.dot(vi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,i=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,i=(e.min.x-d.x)*u),f>=0?(s=(e.min.y-d.y)*f,r=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,r=(e.min.y-d.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,a,n,i,s){Km.subVectors(a,e),_f.subVectors(n,e),Jm.crossVectors(Km,_f);let r=this.direction.dot(Jm),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ls.subVectors(this.origin,e);let l=o*this.direction.dot(_f.crossVectors(ls,_f));if(l<0)return null;let u=o*this.direction.dot(Km.cross(ls));if(u<0||l+u>r)return null;let f=-o*ls.dot(Jm);return f<0?null:this.at(f/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class t{constructor(e,a,n,i,s,r,o,l,u,f,h,d,p,x,_,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,f,h,d,p,x,_,m)}set(e,a,n,i,s,r,o,l,u,f,h,d,p,x,_,m){let c=this.elements;return c[0]=e,c[4]=a,c[8]=n,c[12]=i,c[1]=s,c[5]=r,c[9]=o,c[13]=l,c[2]=u,c[6]=f,c[10]=h,c[14]=d,c[3]=p,c[7]=x,c[11]=_,c[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){let a=this.elements,n=e.elements,i=1/uo.setFromMatrixColumn(e,0).length(),s=1/uo.setFromMatrixColumn(e,1).length(),r=1/uo.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*f,p=r*h,x=o*f,_=o*h;a[0]=l*f,a[4]=-l*h,a[8]=u,a[1]=p+x*u,a[5]=d-_*u,a[9]=-o*l,a[2]=_-d*u,a[6]=x+p*u,a[10]=r*l}else if(e.order==="YXZ"){let d=l*f,p=l*h,x=u*f,_=u*h;a[0]=d+_*o,a[4]=x*o-p,a[8]=r*u,a[1]=r*h,a[5]=r*f,a[9]=-o,a[2]=p*o-x,a[6]=_+d*o,a[10]=r*l}else if(e.order==="ZXY"){let d=l*f,p=l*h,x=u*f,_=u*h;a[0]=d-_*o,a[4]=-r*h,a[8]=x+p*o,a[1]=p+x*o,a[5]=r*f,a[9]=_-d*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let d=r*f,p=r*h,x=o*f,_=o*h;a[0]=l*f,a[4]=x*u-p,a[8]=d*u+_,a[1]=l*h,a[5]=_*u+d,a[9]=p*u-x,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let d=r*l,p=r*u,x=o*l,_=o*u;a[0]=l*f,a[4]=_-d*h,a[8]=x*h+p,a[1]=h,a[5]=r*f,a[9]=-o*f,a[2]=-u*f,a[6]=p*h+x,a[10]=d-_*h}else if(e.order==="XZY"){let d=r*l,p=r*u,x=o*l,_=o*u;a[0]=l*f,a[4]=-h,a[8]=u*f,a[1]=d*h+_,a[5]=r*f,a[9]=p*h-x,a[2]=x*h-p,a[6]=o*f,a[10]=_*h+d}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(IL,e,EL)}lookAt(e,a,n){let i=this.elements;return en.subVectors(e,a),en.lengthSq()===0&&(en.z=1),en.normalize(),us.crossVectors(n,en),us.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),us.crossVectors(n,en)),us.normalize(),Sf.crossVectors(en,us),i[0]=us.x,i[4]=Sf.x,i[8]=en.x,i[1]=us.y,i[5]=Sf.y,i[9]=en.y,i[2]=us.z,i[6]=Sf.z,i[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],f=n[1],h=n[5],d=n[9],p=n[13],x=n[2],_=n[6],m=n[10],c=n[14],g=n[3],v=n[7],y=n[11],L=n[15],w=i[0],T=i[4],D=i[8],M=i[12],C=i[1],P=i[5],B=i[9],H=i[13],R=i[2],N=i[6],V=i[10],ae=i[14],Y=i[3],ue=i[7],pe=i[11],Ae=i[15];return s[0]=r*w+o*C+l*R+u*Y,s[4]=r*T+o*P+l*N+u*ue,s[8]=r*D+o*B+l*V+u*pe,s[12]=r*M+o*H+l*ae+u*Ae,s[1]=f*w+h*C+d*R+p*Y,s[5]=f*T+h*P+d*N+p*ue,s[9]=f*D+h*B+d*V+p*pe,s[13]=f*M+h*H+d*ae+p*Ae,s[2]=x*w+_*C+m*R+c*Y,s[6]=x*T+_*P+m*N+c*ue,s[10]=x*D+_*B+m*V+c*pe,s[14]=x*M+_*H+m*ae+c*Ae,s[3]=g*w+v*C+y*R+L*Y,s[7]=g*T+v*P+y*N+L*ue,s[11]=g*D+v*B+y*V+L*pe,s[15]=g*M+v*H+y*ae+L*Ae,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],f=e[2],h=e[6],d=e[10],p=e[14],x=e[3],_=e[7],m=e[11],c=e[15];return x*(+s*l*h-i*u*h-s*o*d+n*u*d+i*o*p-n*l*p)+_*(+a*l*p-a*u*d+s*r*d-i*r*p+i*u*f-s*l*f)+m*(+a*u*h-a*o*p-s*r*h+n*r*p+s*o*f-n*u*f)+c*(-i*o*f-a*l*h+a*o*d+i*r*h-n*r*d+n*l*f)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],h=e[9],d=e[10],p=e[11],x=e[12],_=e[13],m=e[14],c=e[15],g=h*m*u-_*d*u+_*l*p-o*m*p-h*l*c+o*d*c,v=x*d*u-f*m*u-x*l*p+r*m*p+f*l*c-r*d*c,y=f*_*u-x*h*u+x*o*p-r*_*p-f*o*c+r*h*c,L=x*h*l-f*_*l-x*o*d+r*_*d+f*o*m-r*h*m,w=a*g+n*v+i*y+s*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=g*T,e[1]=(_*d*s-h*m*s-_*i*p+n*m*p+h*i*c-n*d*c)*T,e[2]=(o*m*s-_*l*s+_*i*u-n*m*u-o*i*c+n*l*c)*T,e[3]=(h*l*s-o*d*s-h*i*u+n*d*u+o*i*p-n*l*p)*T,e[4]=v*T,e[5]=(f*m*s-x*d*s+x*i*p-a*m*p-f*i*c+a*d*c)*T,e[6]=(x*l*s-r*m*s-x*i*u+a*m*u+r*i*c-a*l*c)*T,e[7]=(r*d*s-f*l*s+f*i*u-a*d*u-r*i*p+a*l*p)*T,e[8]=y*T,e[9]=(x*h*s-f*_*s-x*n*p+a*_*p+f*n*c-a*h*c)*T,e[10]=(r*_*s-x*o*s+x*n*u-a*_*u-r*n*c+a*o*c)*T,e[11]=(f*o*s-r*h*s-f*n*u+a*h*u+r*n*p-a*o*p)*T,e[12]=L*T,e[13]=(f*_*i-x*h*i+x*n*d-a*_*d-f*n*m+a*h*m)*T,e[14]=(x*o*i-r*_*i-x*n*l+a*_*l+r*n*m-a*o*m)*T,e[15]=(r*h*i-f*o*i+f*n*l-a*h*l-r*n*d+a*o*d)*T,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,f=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,f*o+n,f*l-i*r,0,u*l-i*o,f*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,f=r+r,h=o+o,d=s*u,p=s*f,x=s*h,_=r*f,m=r*h,c=o*h,g=l*u,v=l*f,y=l*h,L=n.x,w=n.y,T=n.z;return i[0]=(1-(_+c))*L,i[1]=(p+y)*L,i[2]=(x-v)*L,i[3]=0,i[4]=(p-y)*w,i[5]=(1-(d+c))*w,i[6]=(m+g)*w,i[7]=0,i[8]=(x+v)*T,i[9]=(m-g)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements,s=uo.set(i[0],i[1],i[2]).length(),r=uo.set(i[4],i[5],i[6]).length(),o=uo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Tn.copy(this);let u=1/s,f=1/r,h=1/o;return Tn.elements[0]*=u,Tn.elements[1]*=u,Tn.elements[2]*=u,Tn.elements[4]*=f,Tn.elements[5]*=f,Tn.elements[6]*=f,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,a.setFromRotationMatrix(Tn),n.x=s,n.y=r,n.z=o,this}makePerspective(e,a,n,i,s,r,o=In,l=!1){let u=this.elements,f=2*s/(a-e),h=2*s/(n-i),d=(a+e)/(a-e),p=(n+i)/(n-i),x,_;if(l)x=s/(r-s),_=r*s/(r-s);else if(o===In)x=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===su)x=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=In,l=!1){let u=this.elements,f=2/(a-e),h=2/(n-i),d=-(a+e)/(a-e),p=-(n+i)/(n-i),x,_;if(l)x=1/(r-s),_=r/(r-s);else if(o===In)x=-2/(r-s),_=-(r+s)/(r-s);else if(o===su)x=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}},uo=new k,Tn=new Ot,IL=new k(0,0,0),EL=new k(1,1,1),us=new k,Sf=new k,en=new k,oS=new Ot,lS=new Ai,Rn=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],f=i[9],h=i[2],d=i[6],p=i[10];switch(a){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return oS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oS,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return lS.setFromEuler(this),this.setFromQuaternion(lS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var lu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},RL=0,uS=new k,co=new Ai,_i=new Ot,Mf=new k,$l=new k,DL=new k,PL=new Ai,cS=new k(1,0,0),fS=new k(0,1,0),dS=new k(0,0,1),hS={type:"added"},UL={type:"removed"},fo={type:"childadded",child:null},Qm={type:"childremoved",child:null},_a=class t extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:RL++}),this.uuid=Do(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new k,a=new Rn,n=new Ai,i=new k(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Ve}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return co.setFromAxisAngle(e,a),this.quaternion.multiply(co),this}rotateOnWorldAxis(e,a){return co.setFromAxisAngle(e,a),this.quaternion.premultiply(co),this}rotateX(e){return this.rotateOnAxis(cS,e)}rotateY(e){return this.rotateOnAxis(fS,e)}rotateZ(e){return this.rotateOnAxis(dS,e)}translateOnAxis(e,a){return uS.copy(e).applyQuaternion(this.quaternion),this.position.add(uS.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(cS,e)}translateY(e){return this.translateOnAxis(fS,e)}translateZ(e){return this.translateOnAxis(dS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?Mf.copy(e):Mf.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt($l,Mf,this.up):_i.lookAt(Mf,$l,this.up),this.quaternion.setFromRotationMatrix(_i),i&&(_i.extractRotation(i.matrixWorld),co.setFromRotationMatrix(_i),this.quaternion.premultiply(co.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hS),fo.child=e,this.dispatchEvent(fo),fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(UL),Qm.child=e,this.dispatchEvent(Qm),Qm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hS),fo.child=e,this.dispatchEvent(fo),fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($l,e,DL),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($l,PL,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),f=r(e.images),h=r(e.shapes),d=r(e.skeletons),p=r(e.animations),x=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=i,n;function r(o){let l=[];for(let u in o){let f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};_a.DEFAULT_UP=new k(0,1,0);_a.DEFAULT_MATRIX_AUTO_UPDATE=!0;_a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new k,Si=new k,jm=new k,Mi=new k,ho=new k,po=new k,pS=new k,$m=new k,eg=new k,tg=new k,ag=new Gt,ng=new Gt,ig=new Gt,ds=class t{constructor(e=new k,a=new k,n=new k){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),wn.subVectors(e,a),i.cross(wn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){wn.subVectors(i,a),Si.subVectors(n,a),jm.subVectors(e,a);let r=wn.dot(wn),o=wn.dot(Si),l=wn.dot(jm),u=Si.dot(Si),f=Si.dot(jm),h=r*u-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(u*l-o*f)*d,x=(r*f-o*l)*d;return s.set(1-p-x,x,p)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(r,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return ag.setScalar(0),ng.setScalar(0),ig.setScalar(0),ag.fromBufferAttribute(e,a),ng.fromBufferAttribute(e,n),ig.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ag,s.x),r.addScaledVector(ng,s.y),r.addScaledVector(ig,s.z),r}static isFrontFacing(e,a,n,i){return wn.subVectors(n,a),Si.subVectors(e,a),wn.cross(Si).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),wn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;ho.subVectors(i,n),po.subVectors(s,n),$m.subVectors(e,n);let l=ho.dot($m),u=po.dot($m);if(l<=0&&u<=0)return a.copy(n);eg.subVectors(e,i);let f=ho.dot(eg),h=po.dot(eg);if(f>=0&&h<=f)return a.copy(i);let d=l*h-f*u;if(d<=0&&l>=0&&f<=0)return r=l/(l-f),a.copy(n).addScaledVector(ho,r);tg.subVectors(e,s);let p=ho.dot(tg),x=po.dot(tg);if(x>=0&&p<=x)return a.copy(s);let _=p*u-l*x;if(_<=0&&u>=0&&x<=0)return o=u/(u-x),a.copy(n).addScaledVector(po,o);let m=f*x-p*h;if(m<=0&&h-f>=0&&p-x>=0)return pS.subVectors(s,i),o=(h-f)/(h-f+(p-x)),a.copy(i).addScaledVector(pS,o);let c=1/(m+_+d);return r=_*c,o=d*c,a.copy(n).addScaledVector(ho,r).addScaledVector(po,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},bf={h:0,s:0,l:0};function sg(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var $e=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=wa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=ot.workingColorSpace){return this.r=e,this.g=a,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=ot.workingColorSpace){if(e=Og(e,1),a=at(a,0,1),n=at(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=sg(r,s,e+1/3),this.g=sg(r,s,e),this.b=sg(r,s,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,a=wa){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,a);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=wa){let n=fM[e.toLowerCase()];return n!==void 0?this.setHex(n,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wa){return ot.workingToColorSpace(va.copy(this),e),Math.round(at(va.r*255,0,255))*65536+Math.round(at(va.g*255,0,255))*256+Math.round(at(va.b*255,0,255))}getHexString(e=wa){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=ot.workingColorSpace){ot.workingToColorSpace(va.copy(this),a);let n=va.r,i=va.g,s=va.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,f=(o+r)/2;if(o===r)l=0,u=0;else{let h=r-o;switch(u=f<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,a=ot.workingColorSpace){return ot.workingToColorSpace(va.copy(this),a),e.r=va.r,e.g=va.g,e.b=va.b,e}getStyle(e=wa){ot.workingToColorSpace(va.copy(this),e);let a=va.r,n=va.g,i=va.b;return e!==wa?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+a,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(cs),e.getHSL(bf);let n=au(cs.h,bf.h,a),i=au(cs.s,bf.s,a),s=au(cs.l,bf.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},va=new $e;$e.NAMES=fM;var BL=0,gs=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:BL++}),this.uuid=Do(),this.name="",this.type="Material",this.blending=Js,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bf,this.blendDst=Of,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bf&&(n.blendSrc=this.blendSrc),this.blendDst!==Of&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hg&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$s=class extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=bg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ea=new k,Cf=new st,OL=0,an=class{constructor(e,a,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OL++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=pg,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)Cf.fromBufferAttribute(this,a),Cf.applyMatrix3(e),this.setXY(a,Cf.x,Cf.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)ea.fromBufferAttribute(this,a),ea.applyMatrix3(e),this.setXYZ(a,ea.x,ea.y,ea.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)ea.fromBufferAttribute(this,a),ea.applyMatrix4(e),this.setXYZ(a,ea.x,ea.y,ea.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)ea.fromBufferAttribute(this,a),ea.applyNormalMatrix(e),this.setXYZ(a,ea.x,ea.y,ea.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)ea.fromBufferAttribute(this,a),ea.transformDirection(e),this.setXYZ(a,ea.x,ea.y,ea.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=yo(n,this.array)),n}setComponent(e,a,n){return this.normalized&&(n=Ta(n,this.array)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=yo(a,this.array)),a}setX(e,a){return this.normalized&&(a=Ta(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=yo(a,this.array)),a}setY(e,a){return this.normalized&&(a=Ta(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=yo(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Ta(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=yo(a,this.array)),a}setW(e,a){return this.normalized&&(a=Ta(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=Ta(a,this.array),n=Ta(n,this.array)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=Ta(a,this.array),n=Ta(n,this.array),i=Ta(i,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=Ta(a,this.array),n=Ta(n,this.array),i=Ta(i,this.array),s=Ta(s,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pg&&(e.usage=this.usage),e}};var uu=class extends an{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var cu=class extends an{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var na=class extends an{constructor(e,a,n){super(new Float32Array(e),a,n)}},NL=0,vn=new Ot,rg=new _a,mo=new k,tn=new ms,eu=new ms,ua=new k,Dn=class t extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NL++}),this.uuid=Do(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fg(e)?cu:uu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,a,n){return vn.makeTranslation(e,a,n),this.applyMatrix4(vn),this}scale(e,a,n){return vn.makeScale(e,a,n),this.applyMatrix4(vn),this}lookAt(e){return rg.lookAt(e),rg.updateMatrix(),this.applyMatrix4(rg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new na(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(ua),ua.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Co);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];eu.setFromBufferAttribute(o),this.morphTargetsRelative?(ua.addVectors(tn.min,eu.min),tn.expandByPoint(ua),ua.addVectors(tn.max,eu.max),tn.expandByPoint(ua)):(tn.expandByPoint(eu.min),tn.expandByPoint(eu.max))}tn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ua.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ua));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)ua.fromBufferAttribute(o,u),l&&(mo.fromBufferAttribute(e,u),ua.add(mo)),i=Math.max(i,n.distanceToSquared(ua))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new k,l[D]=new k;let u=new k,f=new k,h=new k,d=new st,p=new st,x=new st,_=new k,m=new k;function c(D,M,C){u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,M),h.fromBufferAttribute(n,C),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,M),x.fromBufferAttribute(s,C),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(_.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(P),o[D].add(_),o[M].add(_),o[C].add(_),l[D].add(m),l[M].add(m),l[C].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let D=0,M=g.length;D<M;++D){let C=g[D],P=C.start,B=C.count;for(let H=P,R=P+B;H<R;H+=3)c(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let v=new k,y=new k,L=new k,w=new k;function T(D){L.fromBufferAttribute(i,D),w.copy(L);let M=o[D];v.copy(M),v.sub(L.multiplyScalar(L.dot(M))).normalize(),y.crossVectors(w,M);let P=y.dot(l[D])<0?-1:1;r.setXYZW(D,v.x,v.y,v.z,P)}for(let D=0,M=g.length;D<M;++D){let C=g[D],P=C.start,B=C.count;for(let H=P,R=P+B;H<R;H+=3)T(e.getX(H+0)),T(e.getX(H+1)),T(e.getX(H+2))}}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new k,s=new k,r=new k,o=new k,l=new k,u=new k,f=new k,h=new k;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(a,x),s.fromBufferAttribute(a,_),r.fromBufferAttribute(a,m),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,m),o.add(f),l.add(f),u.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,p=a.count;d<p;d+=3)i.fromBufferAttribute(a,d+0),s.fromBufferAttribute(a,d+1),r.fromBufferAttribute(a,d+2),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)ua.fromBufferAttribute(e,a),ua.normalize(),e.setXYZ(a,ua.x,ua.y,ua.z)}toNonIndexed(){function e(o,l){let u=o.array,f=o.itemSize,h=o.normalized,d=new u.constructor(l.length*f),p=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*f;for(let c=0;c<f;c++)d[x++]=u[p++]}return new an(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let f=0,h=u.length;f<h;f++){let d=u[f],p=e(d,n);l.push(p)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let h=0,d=u.length;h<d;h++){let p=u[h];f.push(p.toJSON(e.data))}f.length>0&&(i[l]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let f=i[u];this.setAttribute(u,f.clone(a))}let s=e.morphAttributes;for(let u in s){let f=[],h=s[u];for(let d=0,p=h.length;d<p;d++)f.push(h[d].clone(a));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,f=r.length;u<f;u++){let h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mS=new Ot,Ys=new Gf,Lf=new Co,gS=new k,Af=new k,Tf=new k,wf=new k,og=new k,If=new k,xS=new k,Ef=new k,ca=class extends _a{constructor(e=new Dn,a=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){If.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let f=o[l],h=s[l];f!==0&&(og.fromBufferAttribute(h,e),r?If.addScaledVector(og,f):If.addScaledVector(og.sub(a),f))}a.add(If)}return a}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lf.copy(n.boundingSphere),Lf.applyMatrix4(s),Ys.copy(e.ray).recast(e.near),!(Lf.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Lf,gS)===null||Ys.origin.distanceToSquared(gS)>(e.far-e.near)**2))&&(mS.copy(s).invert(),Ys.copy(e.ray).applyMatrix4(mS),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,Ys)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,_=d.length;x<_;x++){let m=d[x],c=r[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,L=v;y<L;y+=3){let w=o.getX(y),T=o.getX(y+1),D=o.getX(y+2);i=Rf(this,c,e,n,u,f,h,w,T,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=x,c=_;m<c;m+=3){let g=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);i=Rf(this,r,e,n,u,f,h,g,v,y),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,_=d.length;x<_;x++){let m=d[x],c=r[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,L=v;y<L;y+=3){let w=y,T=y+1,D=y+2;i=Rf(this,c,e,n,u,f,h,w,T,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=x,c=_;m<c;m+=3){let g=m,v=m+1,y=m+2;i=Rf(this,r,e,n,u,f,h,g,v,y),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}}};function FL(t,e,a,n,i,s,r,o){let l;if(e.side===Ia?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Ci,o),l===null)return null;Ef.copy(o),Ef.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(Ef);return u<a.near||u>a.far?null:{distance:u,point:Ef.clone(),object:t}}function Rf(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,Af),t.getVertexPosition(l,Tf),t.getVertexPosition(u,wf);let f=FL(t,e,a,n,Af,Tf,wf,xS);if(f){let h=new k;ds.getBarycoord(xS,Af,Tf,wf,h),i&&(f.uv=ds.getInterpolatedAttribute(i,o,l,u,h,new st)),s&&(f.uv1=ds.getInterpolatedAttribute(s,o,l,u,h,new st)),r&&(f.normal=ds.getInterpolatedAttribute(r,o,l,u,h,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new k,materialIndex:0};ds.getNormal(Af,Tf,wf,d.normal),f.face=d,f.barycoord=h}return f}var Xn=class t extends Dn{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],h=[],d=0,p=0;x("z","y","x",-1,-1,n,a,e,r,s,0),x("z","y","x",1,-1,n,a,-e,r,s,1),x("x","z","y",1,1,e,n,a,i,r,2),x("x","z","y",1,-1,e,n,-a,i,r,3),x("x","y","z",1,-1,e,a,n,i,s,4),x("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new na(u,3)),this.setAttribute("normal",new na(f,3)),this.setAttribute("uv",new na(h,2));function x(_,m,c,g,v,y,L,w,T,D,M){let C=y/T,P=L/D,B=y/2,H=L/2,R=w/2,N=T+1,V=D+1,ae=0,Y=0,ue=new k;for(let pe=0;pe<V;pe++){let Ae=pe*P-H;for(let ke=0;ke<N;ke++){let Ke=ke*C-B;ue[_]=Ke*g,ue[m]=Ae*v,ue[c]=R,u.push(ue.x,ue.y,ue.z),ue[_]=0,ue[m]=0,ue[c]=w>0?1:-1,f.push(ue.x,ue.y,ue.z),h.push(ke/T),h.push(1-pe/D),ae+=1}}for(let pe=0;pe<D;pe++)for(let Ae=0;Ae<T;Ae++){let ke=d+Ae+N*pe,Ke=d+Ae+N*(pe+1),lt=d+(Ae+1)+N*(pe+1),Je=d+(Ae+1)+N*pe;l.push(ke,Ke,Je),l.push(Ke,lt,Je),Y+=6}o.addGroup(p,Y,M),p+=Y,d+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ir(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone():Array.isArray(i)?e[a][n]=i.slice():e[a][n]=i}}return e}function Sa(t){let e={};for(let a=0;a<t.length;a++){let n=ir(t[a]);for(let i in n)e[i]=n[i]}return e}function zL(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function zg(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var dM={clone:ir,merge:Sa},kL=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,HL=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kL,this.fragmentShader=HL,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=zL(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}},fu=class extends _a{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new k,yS=new st,vS=new st,Fa=class extends fu{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(tu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,a){return this.getViewBounds(e,yS,vS),a.subVectors(vS,yS)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(tu*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}},go=-90,xo=1,qf=class extends _a{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fa(go,xo,e,a);i.layers=this.layers,this.add(i);let s=new Fa(go,xo,e,a);s.layers=this.layers,this.add(s);let r=new Fa(go,xo,e,a);r.layers=this.layers,this.add(r);let o=new Fa(go,xo,e,a);o.layers=this.layers,this.add(o);let l=new Fa(go,xo,e,a);l.layers=this.layers,this.add(l);let u=new Fa(go,xo,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===su)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(a,s),e.setRenderTarget(n,1,i),e.render(a,r),e.setRenderTarget(n,2,i),e.render(a,o),e.setRenderTarget(n,3,i),e.render(a,l),e.setRenderTarget(n,4,i),e.render(a,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(a,f),e.setRenderTarget(h,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},du=class extends za{constructor(e=[],a=ar,n,i,s,r,o,l,u,f){super(e,a,n,i,s,r,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wf=class extends Wn{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new du(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Xn(5,5,5),s=new Pn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ia,blending:Ti});s.uniforms.tEquirect.value=a;let r=new ca(i,s),o=a.minFilter;return a.minFilter===vs&&(a.minFilter=En),new qf(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},qn=class extends _a{constructor(){super(),this.isGroup=!0,this.type="Group"}},VL={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let _ of e.hand.values()){let m=a.getJointPose(_,n),c=this._getHandJoint(u,_);m!==null&&(c.matrix.fromArray(m.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=m.radius),c.visible=m!==null}let f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=f.position.distanceTo(h.position),p=.02,x=.005;u.inputState.pinching&&d>p+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(VL)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}};var hu=class extends _a{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}};var lg=new k,GL=new k,qL=new Ve,Gn=class{constructor(e=new k(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=lg.subVectors(n,a).cross(GL.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){let n=e.delta(lg),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:a.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||qL.getNormalMatrix(e),i=this.coplanarPoint(lg).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new Co,WL=new st(.5,.5),Df=new k,Ao=class{constructor(e=new Gn,a=new Gn,n=new Gn,i=new Gn,s=new Gn,r=new Gn){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=In,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],f=s[4],h=s[5],d=s[6],p=s[7],x=s[8],_=s[9],m=s[10],c=s[11],g=s[12],v=s[13],y=s[14],L=s[15];if(i[0].setComponents(u-r,p-f,c-x,L-g).normalize(),i[1].setComponents(u+r,p+f,c+x,L+g).normalize(),i[2].setComponents(u+o,p+h,c+_,L+v).normalize(),i[3].setComponents(u-o,p-h,c-_,L-v).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(u-l,p-d,c-m,L-y).normalize();else if(i[4].setComponents(u-l,p-d,c-m,L-y).normalize(),a===In)i[5].setComponents(u+l,p+d,c+m,L+y).normalize();else if(a===su)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Zs.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let a=WL.distanceTo(e.center);return Zs.radius=.7071067811865476+a,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(Df.x=i.normal.x>0?e.max.x:e.min.x,Df.y=i.normal.y>0?e.max.y:e.min.y,Df.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Df)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var pu=class extends za{constructor(e,a,n,i,s,r,o,l,u){super(e,a,n,i,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},mu=class extends za{constructor(e,a,n=_s,i,s,r,o=_n,l=_n,u,f=_o,h=1){if(f!==_o&&f!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:a,depth:h};super(d,i,s,r,o,l,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}},gu=class extends za{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var xu=class t extends Dn{constructor(e=1,a=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;i=Math.floor(i),s=Math.floor(s);let f=[],h=[],d=[],p=[],x=0,_=[],m=n/2,c=0;g(),r===!1&&(e>0&&v(!0),a>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new na(h,3)),this.setAttribute("normal",new na(d,3)),this.setAttribute("uv",new na(p,2));function g(){let y=new k,L=new k,w=0,T=(a-e)/n;for(let D=0;D<=s;D++){let M=[],C=D/s,P=C*(a-e)+e;for(let B=0;B<=i;B++){let H=B/i,R=H*l+o,N=Math.sin(R),V=Math.cos(R);L.x=P*N,L.y=-C*n+m,L.z=P*V,h.push(L.x,L.y,L.z),y.set(N,T,V).normalize(),d.push(y.x,y.y,y.z),p.push(H,1-C),M.push(x++)}_.push(M)}for(let D=0;D<i;D++)for(let M=0;M<s;M++){let C=_[M][D],P=_[M+1][D],B=_[M+1][D+1],H=_[M][D+1];(e>0||M!==0)&&(f.push(C,P,H),w+=3),(a>0||M!==s-1)&&(f.push(P,B,H),w+=3)}u.addGroup(c,w,0),c+=w}function v(y){let L=x,w=new st,T=new k,D=0,M=y===!0?e:a,C=y===!0?1:-1;for(let B=1;B<=i;B++)h.push(0,m*C,0),d.push(0,C,0),p.push(.5,.5),x++;let P=x;for(let B=0;B<=i;B++){let R=B/i*l+o,N=Math.cos(R),V=Math.sin(R);T.x=M*V,T.y=m*C,T.z=M*N,h.push(T.x,T.y,T.z),d.push(0,C,0),w.x=N*.5+.5,w.y=V*.5*C+.5,p.push(w.x,w.y),x++}for(let B=0;B<i;B++){let H=L+B,R=P+B;y===!0?f.push(R,R+1,H):f.push(R+1,R,H),D+=3}u.addGroup(c,D,y===!0?1:2),c+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yu=class t extends Dn{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,f=l+1,h=e/o,d=a/l,p=[],x=[],_=[],m=[];for(let c=0;c<f;c++){let g=c*d-r;for(let v=0;v<u;v++){let y=v*h-s;x.push(y,-g,0),_.push(0,0,1),m.push(v/o),m.push(1-c/l)}}for(let c=0;c<l;c++)for(let g=0;g<o;g++){let v=g+u*c,y=g+u*(c+1),L=g+1+u*(c+1),w=g+1+u*c;p.push(v,y,w),p.push(y,L,w)}this.setIndex(p),this.setAttribute("position",new na(x,3)),this.setAttribute("normal",new na(_,3)),this.setAttribute("uv",new na(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},vu=class t extends Dn{constructor(e=.5,a=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:a,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],u=[],f=[],h=e,d=(a-e)/i,p=new k,x=new st;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let c=s+m/n*r;p.x=h*Math.cos(c),p.y=h*Math.sin(c),l.push(p.x,p.y,p.z),u.push(0,0,1),x.x=(p.x/a+1)/2,x.y=(p.y/a+1)/2,f.push(x.x,x.y)}h+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let c=0;c<n;c++){let g=c+m,v=g,y=g+n+1,L=g+n+2,w=g+1;o.push(v,y,w),o.push(y,L,w)}}this.setIndex(o),this.setAttribute("position",new na(l,3)),this.setAttribute("normal",new na(u,3)),this.setAttribute("uv",new na(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var _u=class t extends Dn{constructor(e=1,a=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],o=[],l=[],u=[],f=new k,h=new k,d=new k;for(let p=0;p<=n;p++)for(let x=0;x<=i;x++){let _=x/i*s,m=p/n*Math.PI*2;h.x=(e+a*Math.cos(m))*Math.cos(_),h.y=(e+a*Math.cos(m))*Math.sin(_),h.z=a*Math.sin(m),o.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(h,f).normalize(),l.push(d.x,d.y,d.z),u.push(x/i),u.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=i;x++){let _=(i+1)*p+x-1,m=(i+1)*(p-1)+x-1,c=(i+1)*(p-1)+x,g=(i+1)*p+x;r.push(_,m,g),r.push(m,c,g)}this.setIndex(r),this.setAttribute("position",new na(o,3)),this.setAttribute("normal",new na(l,3)),this.setAttribute("uv",new na(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Su=class extends gs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pg,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xf=class extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$S,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yf=class extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pf(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function XL(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var er=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zf=class extends er{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cg,endingEnd:cg}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case fg:s=e,o=2*a-n;break;case dg:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fg:r=e,l=2*n-a;break;case dg:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,f=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-a)/(i-a),_=x*x,m=_*x,c=-d*m+2*d*_-d*x,g=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*x+1,v=(-1-p)*m+(1.5+p)*_+.5*x,y=p*m-p*_;for(let L=0;L!==o;++L)s[L]=c*r[f+L]+g*r[u+L]+v*r[l+L]+y*r[h+L];return s}},Kf=class extends er{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=(n-a)/(i-a),h=1-f;for(let d=0;d!==o;++d)s[d]=r[u+d]*h+r[l+d]*f;return s}},Jf=class extends er{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},nn=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pf(a,this.TimeBufferType),this.values=Pf(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:Pf(e.times,Array),values:Pf(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let a;switch(e){case nu:a=this.InterpolantFactoryMethodDiscrete;break;case zf:a=this.InterpolantFactoryMethodLinear;break;case Uf:a=this.InterpolantFactoryMethodSmooth;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nu;case this.InterpolantFactoryMethodLinear:return zf;case this.InterpolantFactoryMethodSmooth:return Uf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&XL(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Uf,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let x=0;x!==n;++x){let _=a[h+x];if(_!==a[d+x]||_!==a[p+x]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let h=o*n,d=r*n;for(let p=0;p!==n;++p)a[d+p]=a[h+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,i}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=zf;var xs=class extends nn{constructor(e,a,n){super(e,a,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=nu;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qf=class extends nn{constructor(e,a,n,i){super(e,a,n,i)}};Qf.prototype.ValueTypeName="color";var jf=class extends nn{constructor(e,a,n,i){super(e,a,n,i)}};jf.prototype.ValueTypeName="number";var $f=class extends er{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let f=u+o;u!==f;u+=4)Ai.slerpFlat(s,0,r,u-o,r,u,l);return s}},Mu=class extends nn{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new $f(this.times,this.values,this.getValueSize(),e)}};Mu.prototype.ValueTypeName="quaternion";Mu.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends nn{constructor(e,a,n){super(e,a,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=nu;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ed=class extends nn{constructor(e,a,n,i){super(e,a,n,i)}};ed.prototype.ValueTypeName="vector";var td=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&i.onStart!==void 0&&i.onStart(f,r,o),s=!0},this.itemEnd=function(f){r++,i.onProgress!==void 0&&i.onProgress(f,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return u.push(f,h),this},this.removeHandler=function(f){let h=u.indexOf(f);return h!==-1&&u.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=u.length;h<d;h+=2){let p=u[h],x=u[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hM=new td,ad=class{constructor(e){this.manager=e!==void 0?e:hM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ad.DEFAULT_MATERIAL_NAME="__DEFAULT";var bu=class extends _a{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}},Cu=class extends bu{constructor(e,a,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_a.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(a)}copy(e,a){return super.copy(e,a),this.groundColor.copy(e.groundColor),this}},ug=new Ot,_S=new k,SS=new k,mg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera,n=this.matrix;_S.setFromMatrixPosition(e.matrixWorld),a.position.copy(_S),SS.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(SS),a.updateMatrixWorld(),ug.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ug,a.coordinateSystem,a.reversedDepth),a.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ug)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var tr=class extends fu{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},gg=class extends mg{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lu=class extends bu{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_a.DEFAULT_UP),this.updateMatrix(),this.target=new _a,this.shadow=new gg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var nd=class extends Fa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var kg="\\[\\]\\.:\\/",YL=new RegExp("["+kg+"]","g"),Hg="[^"+kg+"]",ZL="[^"+kg.replace("\\.","")+"]",KL=/((?:WC+[\/:])*)/.source.replace("WC",Hg),JL=/(WCOD+)?/.source.replace("WCOD",ZL),QL=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hg),jL=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hg),$L=new RegExp("^"+KL+JL+QL+jL+"$"),eA=["material","materials","bones","map"],xg=class{constructor(e,a,n){let i=n||Bt.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},Bt=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(YL,"")}static parseTrackName(e){let a=$L.exec(e);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);eA.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=xg;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a2=new Float32Array(1);function Vg(t,e,a,n){let i=tA(n);switch(a){case Ig:return t*e;case Rg:return t*e/i.components*i.byteLength;case gd:return t*e/i.components*i.byteLength;case Dg:return t*e*2/i.components*i.byteLength;case xd:return t*e*2/i.components*i.byteLength;case Eg:return t*e*3/i.components*i.byteLength;case Sn:return t*e*4/i.components*i.byteLength;case yd:return t*e*4/i.components*i.byteLength;case wu:case Iu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Eu:case Ru:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case _d:case Md:return Math.max(t,16)*Math.max(e,8)/4;case vd:case Sd:return Math.max(t,8)*Math.max(e,8)/2;case bd:case Cd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ld:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ad:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Td:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case wd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Id:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ud:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Od:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Nd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Fd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case zd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case kd:case Hd:case Vd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Gd:case qd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Wd:case Xd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function tA(t){switch(t){case Un:case Lg:return{byteLength:1,components:1};case wo:case Ag:case Io:return{byteLength:2,components:1};case pd:case md:return{byteLength:2,components:4};case _s:case hd:case Kn:return{byteLength:4,components:1};case Tg:case wg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function NM(){let t=null,e=!1,a=null,n=null;function i(s,r){a(s,r),n=t.requestAnimationFrame(i)}return{start:function(){e!==!0&&a!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function nA(t){let e=new WeakMap;function a(o,l){let u=o.array,f=o.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,f),o.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,u){let f=l.array,h=l.updateRanges;if(t.bindBuffer(u,o),h.length===0)t.bufferSubData(u,0,f);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){let x=h[d],_=h[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let _=h[p];t.bufferSubData(u,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}var iA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sA=`#ifdef USE_ALPHAHASH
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
#endif`,rA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cA=`#ifdef USE_AOMAP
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
#endif`,fA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dA=`#ifdef USE_BATCHING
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
#endif`,hA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xA=`#ifdef USE_IRIDESCENCE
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
#endif`,yA=`#ifdef USE_BUMPMAP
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
#endif`,vA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_A=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,MA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,CA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,LA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,AA=`#if defined( USE_COLOR_ALPHA )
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
#endif`,TA=`#define PI 3.141592653589793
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
} // validated`,wA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,IA=`vec3 transformedNormal = objectNormal;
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
#endif`,EA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,RA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,DA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,PA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,UA="gl_FragColor = linearToOutputTexel( gl_FragColor );",BA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,OA=`#ifdef USE_ENVMAP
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
#endif`,NA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,FA=`#ifdef USE_ENVMAP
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
#endif`,zA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kA=`#ifdef USE_ENVMAP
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
#endif`,HA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,GA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,WA=`#ifdef USE_GRADIENTMAP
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
}`,XA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ZA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,KA=`uniform bool receiveShadow;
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
#endif`,JA=`#ifdef USE_ENVMAP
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
#endif`,QA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$A=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tT=`PhysicalMaterial material;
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
#endif`,aT=`struct PhysicalMaterial {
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
}`,nT=`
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
#endif`,iT=`#if defined( RE_IndirectDiffuse )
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
#endif`,sT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hT=`#if defined( USE_POINTS_UV )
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
#endif`,pT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vT=`#ifdef USE_MORPHTARGETS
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
#endif`,_T=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ST=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,MT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,AT=`#ifdef USE_NORMALMAP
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
#endif`,TT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ET=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,DT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,UT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,OT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,VT=`float getShadowMask() {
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
}`,GT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qT=`#ifdef USE_SKINNING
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
#endif`,WT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XT=`#ifdef USE_SKINNING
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
#endif`,YT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ZT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,JT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,QT=`#ifdef USE_TRANSMISSION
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
#endif`,jT=`#ifdef USE_TRANSMISSION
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
#endif`,$T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ew=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iw=`uniform sampler2D t2D;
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
}`,sw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ow=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uw=`#include <common>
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
}`,cw=`#if DEPTH_PACKING == 3200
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
}`,fw=`#define DISTANCE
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
}`,dw=`#define DISTANCE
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
}`,hw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mw=`uniform float scale;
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
}`,gw=`uniform vec3 diffuse;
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
}`,xw=`#include <common>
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
}`,yw=`uniform vec3 diffuse;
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
}`,vw=`#define LAMBERT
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
}`,_w=`#define LAMBERT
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
}`,Sw=`#define MATCAP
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
}`,Mw=`#define MATCAP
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
}`,bw=`#define NORMAL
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
}`,Cw=`#define NORMAL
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
}`,Lw=`#define PHONG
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
}`,Aw=`#define PHONG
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
}`,Tw=`#define STANDARD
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
}`,ww=`#define STANDARD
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
}`,Iw=`#define TOON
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
}`,Ew=`#define TOON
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
}`,Rw=`uniform float size;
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
}`,Dw=`uniform vec3 diffuse;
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
}`,Pw=`#include <common>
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
}`,Uw=`uniform vec3 color;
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
}`,Bw=`uniform float rotation;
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
}`,Ow=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:iA,alphahash_pars_fragment:sA,alphamap_fragment:rA,alphamap_pars_fragment:oA,alphatest_fragment:lA,alphatest_pars_fragment:uA,aomap_fragment:cA,aomap_pars_fragment:fA,batching_pars_vertex:dA,batching_vertex:hA,begin_vertex:pA,beginnormal_vertex:mA,bsdfs:gA,iridescence_fragment:xA,bumpmap_pars_fragment:yA,clipping_planes_fragment:vA,clipping_planes_pars_fragment:_A,clipping_planes_pars_vertex:SA,clipping_planes_vertex:MA,color_fragment:bA,color_pars_fragment:CA,color_pars_vertex:LA,color_vertex:AA,common:TA,cube_uv_reflection_fragment:wA,defaultnormal_vertex:IA,displacementmap_pars_vertex:EA,displacementmap_vertex:RA,emissivemap_fragment:DA,emissivemap_pars_fragment:PA,colorspace_fragment:UA,colorspace_pars_fragment:BA,envmap_fragment:OA,envmap_common_pars_fragment:NA,envmap_pars_fragment:FA,envmap_pars_vertex:zA,envmap_physical_pars_fragment:JA,envmap_vertex:kA,fog_vertex:HA,fog_pars_vertex:VA,fog_fragment:GA,fog_pars_fragment:qA,gradientmap_pars_fragment:WA,lightmap_pars_fragment:XA,lights_lambert_fragment:YA,lights_lambert_pars_fragment:ZA,lights_pars_begin:KA,lights_toon_fragment:QA,lights_toon_pars_fragment:jA,lights_phong_fragment:$A,lights_phong_pars_fragment:eT,lights_physical_fragment:tT,lights_physical_pars_fragment:aT,lights_fragment_begin:nT,lights_fragment_maps:iT,lights_fragment_end:sT,logdepthbuf_fragment:rT,logdepthbuf_pars_fragment:oT,logdepthbuf_pars_vertex:lT,logdepthbuf_vertex:uT,map_fragment:cT,map_pars_fragment:fT,map_particle_fragment:dT,map_particle_pars_fragment:hT,metalnessmap_fragment:pT,metalnessmap_pars_fragment:mT,morphinstance_vertex:gT,morphcolor_vertex:xT,morphnormal_vertex:yT,morphtarget_pars_vertex:vT,morphtarget_vertex:_T,normal_fragment_begin:ST,normal_fragment_maps:MT,normal_pars_fragment:bT,normal_pars_vertex:CT,normal_vertex:LT,normalmap_pars_fragment:AT,clearcoat_normal_fragment_begin:TT,clearcoat_normal_fragment_maps:wT,clearcoat_pars_fragment:IT,iridescence_pars_fragment:ET,opaque_fragment:RT,packing:DT,premultiplied_alpha_fragment:PT,project_vertex:UT,dithering_fragment:BT,dithering_pars_fragment:OT,roughnessmap_fragment:NT,roughnessmap_pars_fragment:FT,shadowmap_pars_fragment:zT,shadowmap_pars_vertex:kT,shadowmap_vertex:HT,shadowmask_pars_fragment:VT,skinbase_vertex:GT,skinning_pars_vertex:qT,skinning_vertex:WT,skinnormal_vertex:XT,specularmap_fragment:YT,specularmap_pars_fragment:ZT,tonemapping_fragment:KT,tonemapping_pars_fragment:JT,transmission_fragment:QT,transmission_pars_fragment:jT,uv_pars_fragment:$T,uv_pars_vertex:ew,uv_vertex:tw,worldpos_vertex:aw,background_vert:nw,background_frag:iw,backgroundCube_vert:sw,backgroundCube_frag:rw,cube_vert:ow,cube_frag:lw,depth_vert:uw,depth_frag:cw,distanceRGBA_vert:fw,distanceRGBA_frag:dw,equirect_vert:hw,equirect_frag:pw,linedashed_vert:mw,linedashed_frag:gw,meshbasic_vert:xw,meshbasic_frag:yw,meshlambert_vert:vw,meshlambert_frag:_w,meshmatcap_vert:Sw,meshmatcap_frag:Mw,meshnormal_vert:bw,meshnormal_frag:Cw,meshphong_vert:Lw,meshphong_frag:Aw,meshphysical_vert:Tw,meshphysical_frag:ww,meshtoon_vert:Iw,meshtoon_frag:Ew,points_vert:Rw,points_frag:Dw,shadow_vert:Pw,shadow_frag:Uw,sprite_vert:Bw,sprite_frag:Ow},xe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Jn={basic:{uniforms:Sa([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Sa([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Sa([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Sa([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Sa([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Sa([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Sa([xe.points,xe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Sa([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Sa([xe.common,xe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Sa([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Sa([xe.sprite,xe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Sa([xe.common,xe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Sa([xe.lights,xe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Jn.physical={uniforms:Sa([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Yd={r:0,b:0,g:0},sr=new Rn,Nw=new Ot;function Fw(t,e,a,n,i,s,r){let o=new $e(0),l=s===!0?0:1,u,f,h=null,d=0,p=null;function x(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?a:e).get(y)),y}function _(v){let y=!1,L=x(v);L===null?c(o,l):L&&L.isColor&&(c(L,1),y=!0);let w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(v,y){let L=x(y);L&&(L.isCubeTexture||L.mapping===Au)?(f===void 0&&(f=new ca(new Xn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:ir(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Ia,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,T,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),sr.copy(y.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),f.material.uniforms.envMap.value=L,f.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Nw.makeRotationFromEuler(sr)),f.material.toneMapped=ot.getTransfer(L.colorSpace)!==yt,(h!==L||d!==L.version||p!==t.toneMapping)&&(f.material.needsUpdate=!0,h=L,d=L.version,p=t.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):L&&L.isTexture&&(u===void 0&&(u=new ca(new yu(2,2),new Pn({name:"BackgroundMaterial",uniforms:ir(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=L,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=ot.getTransfer(L.colorSpace)!==yt,L.matrixAutoUpdate===!0&&L.updateMatrix(),u.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||d!==L.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,h=L,d=L.version,p=t.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null))}function c(v,y){v.getRGB(Yd,zg(t)),n.buffers.color.setClear(Yd.r,Yd.g,Yd.b,y,r)}function g(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,c(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,c(o,l)},render:_,addToRenderList:m,dispose:g}}function zw(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,r=!1;function o(C,P,B,H,R){let N=!1,V=h(H,B,P);s!==V&&(s=V,u(s.object)),N=p(C,H,B,R),N&&x(C,H,B,R),R!==null&&e.update(R,t.ELEMENT_ARRAY_BUFFER),(N||r)&&(r=!1,y(C,P,B,H),R!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return t.createVertexArray()}function u(C){return t.bindVertexArray(C)}function f(C){return t.deleteVertexArray(C)}function h(C,P,B){let H=B.wireframe===!0,R=n[C.id];R===void 0&&(R={},n[C.id]=R);let N=R[P.id];N===void 0&&(N={},R[P.id]=N);let V=N[H];return V===void 0&&(V=d(l()),N[H]=V),V}function d(C){let P=[],B=[],H=[];for(let R=0;R<a;R++)P[R]=0,B[R]=0,H[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:H,object:C,attributes:{},index:null}}function p(C,P,B,H){let R=s.attributes,N=P.attributes,V=0,ae=B.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let pe=R[Y],Ae=N[Y];if(Ae===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(Ae=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(Ae=C.instanceColor)),pe===void 0||pe.attribute!==Ae||Ae&&pe.data!==Ae.data)return!0;V++}return s.attributesNum!==V||s.index!==H}function x(C,P,B,H){let R={},N=P.attributes,V=0,ae=B.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let pe=N[Y];pe===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(pe=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(pe=C.instanceColor));let Ae={};Ae.attribute=pe,pe&&pe.data&&(Ae.data=pe.data),R[Y]=Ae,V++}s.attributes=R,s.attributesNum=V,s.index=H}function _(){let C=s.newAttributes;for(let P=0,B=C.length;P<B;P++)C[P]=0}function m(C){c(C,0)}function c(C,P){let B=s.newAttributes,H=s.enabledAttributes,R=s.attributeDivisors;B[C]=1,H[C]===0&&(t.enableVertexAttribArray(C),H[C]=1),R[C]!==P&&(t.vertexAttribDivisor(C,P),R[C]=P)}function g(){let C=s.newAttributes,P=s.enabledAttributes;for(let B=0,H=P.length;B<H;B++)P[B]!==C[B]&&(t.disableVertexAttribArray(B),P[B]=0)}function v(C,P,B,H,R,N,V){V===!0?t.vertexAttribIPointer(C,P,B,R,N):t.vertexAttribPointer(C,P,B,H,R,N)}function y(C,P,B,H){_();let R=H.attributes,N=B.getAttributes(),V=P.defaultAttributeValues;for(let ae in N){let Y=N[ae];if(Y.location>=0){let ue=R[ae];if(ue===void 0&&(ae==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),ae==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),ue!==void 0){let pe=ue.normalized,Ae=ue.itemSize,ke=e.get(ue);if(ke===void 0)continue;let Ke=ke.buffer,lt=ke.type,Je=ke.bytesPerElement,Z=lt===t.INT||lt===t.UNSIGNED_INT||ue.gpuType===hd;if(ue.isInterleavedBufferAttribute){let $=ue.data,de=$.stride,me=ue.offset;if($.isInstancedInterleavedBuffer){for(let oe=0;oe<Y.locationSize;oe++)c(Y.location+oe,$.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let oe=0;oe<Y.locationSize;oe++)m(Y.location+oe);t.bindBuffer(t.ARRAY_BUFFER,Ke);for(let oe=0;oe<Y.locationSize;oe++)v(Y.location+oe,Ae/Y.locationSize,lt,pe,de*Je,(me+Ae/Y.locationSize*oe)*Je,Z)}else{if(ue.isInstancedBufferAttribute){for(let $=0;$<Y.locationSize;$++)c(Y.location+$,ue.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let $=0;$<Y.locationSize;$++)m(Y.location+$);t.bindBuffer(t.ARRAY_BUFFER,Ke);for(let $=0;$<Y.locationSize;$++)v(Y.location+$,Ae/Y.locationSize,lt,pe,Ae*Je,Ae/Y.locationSize*$*Je,Z)}}else if(V!==void 0){let pe=V[ae];if(pe!==void 0)switch(pe.length){case 2:t.vertexAttrib2fv(Y.location,pe);break;case 3:t.vertexAttrib3fv(Y.location,pe);break;case 4:t.vertexAttrib4fv(Y.location,pe);break;default:t.vertexAttrib1fv(Y.location,pe)}}}}g()}function L(){D();for(let C in n){let P=n[C];for(let B in P){let H=P[B];for(let R in H)f(H[R].object),delete H[R];delete P[B]}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let B in P){let H=P[B];for(let R in H)f(H[R].object),delete H[R];delete P[B]}delete n[C.id]}function T(C){for(let P in n){let B=n[P];if(B[C.id]===void 0)continue;let H=B[C.id];for(let R in H)f(H[R].object),delete H[R];delete B[C.id]}}function D(){M(),r=!0,s!==i&&(s=i,u(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:g}}function kw(t,e,a){let n;function i(u){n=u}function s(u,f){t.drawArrays(n,u,f),a.update(f,n,1)}function r(u,f,h){h!==0&&(t.drawArraysInstanced(n,u,f,h),a.update(f,n,h))}function o(u,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=f[x];a.update(p,n,1)}function l(u,f,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<u.length;x++)r(u[x],f[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,f,0,d,0,h);let x=0;for(let _=0;_<h;_++)x+=f[_]*d[_];a.update(x,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Hw(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==Sn&&n.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let D=T===Io&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Un&&n.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Kn&&!D)}function l(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",f=l(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let h=a.logarithmicDepthBuffer===!0,d=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,w=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:c,maxVertexUniforms:g,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:L,maxSamples:w}}function Vw(t){let e=this,a=null,n=0,i=!1,s=!1,r=new Gn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){a=f(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,c=t.get(h);if(!i||x===null||x.length===0||s&&!m)s?f(null):u();else{let g=s?0:n,v=g*4,y=c.clippingState||null;l.value=y,y=f(x,d,v,p);for(let L=0;L!==v;++L)y[L]=a[L];c.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,d,p,x){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let c=p+_*4,g=d.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<c)&&(m=new Float32Array(c));for(let v=0,y=p;v!==_;++v,y+=4)r.copy(h[v]).applyMatrix4(g,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Gw(t){let e=new WeakMap;function a(r,o){return o===To?r.mapping=ar:o===fd&&(r.mapping=nr),r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===To||o===fd)if(e.has(r)){let l=e.get(r).texture;return a(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let u=new Wf(l.height);return u.fromEquirectangularTexture(t,r),e.set(r,u),r.addEventListener("dispose",i),a(u.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Uo=4,pM=[.125,.215,.35,.446,.526,.582],lr=20,Gg=new tr,mM=new $e,qg=null,Wg=0,Xg=0,Yg=!1,or=(1+Math.sqrt(5))/2,Po=1/or,gM=[new k(-or,Po,0),new k(or,Po,0),new k(-Po,0,or),new k(Po,0,or),new k(0,or,-Po),new k(0,or,Po),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],qw=new k,Jd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=qw}=s;qg=this._renderer.getRenderTarget(),Wg=this._renderer.getActiveCubeFace(),Xg=this._renderer.getActiveMipmapLevel(),Yg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),a>0&&this._blur(l,0,0,a),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vM(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yM(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qg,Wg,Xg),this._renderer.xr.enabled=Yg,e.scissorTest=!1,Zd(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===ar||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qg=this._renderer.getRenderTarget(),Wg=this._renderer.getActiveCubeFace(),Xg=this._renderer.getActiveMipmapLevel(),Yg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=a||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Io,format:Sn,colorSpace:js,depthBuffer:!1},i=xM(e,a,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xM(e,a,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ww(s)),this._blurMaterial=Xw(s,e,a)}return i}_compileMaterial(e){let a=new ca(this._lodPlanes[0],e);this._renderer.compile(a,Gg)}_sceneToCubeUV(e,a,n,i,s){let l=new Fa(90,1,a,n),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(mM),h.toneMapping=wi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let _=new $s({name:"PMREM.Background",side:Ia,depthWrite:!1,depthTest:!1}),m=new ca(new Xn,_),c=!1,g=e.background;g?g.isColor&&(_.color.copy(g),e.background=null,c=!0):(_.color.copy(mM),c=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,u[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[v],s.y,s.z)):y===1?(l.up.set(0,0,u[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[v],s.z)):(l.up.set(0,u[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[v]));let L=this._cubeSize;Zd(i,y*L,v>2?L:0,L,L),h.setRenderTarget(i),c&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=g}_textureToCubeUV(e,a){let n=this._renderer,i=e.mapping===ar||e.mapping===nr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vM()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yM());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new ca(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Zd(a,0,0,3*l,2*l),n.setRenderTarget(a),n.render(r,Gg)}_applyPMREM(e){let a=this._renderer,n=a.autoClear;a.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=gM[(i-s-1)%gM.length];this._blur(e,s-1,s,r,o)}a.autoClear=n}_blur(e,a,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,a,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,a,n,i,s,r,o){let l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new ca(this._lodPlanes[i],u),d=u.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*lr-1),_=s/x,m=isFinite(s)?1+Math.floor(f*_):lr;m>lr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);let c=[],g=0;for(let T=0;T<lr;++T){let D=T/_,M=Math.exp(-D*D/2);c.push(M),T===0?g+=M:T<m&&(g+=2*M)}for(let T=0;T<c.length;T++)c[T]=c[T]/g;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=c,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let y=this._sizeLods[i],L=3*y*(i>v-Uo?i-v+Uo:0),w=4*(this._cubeSize-y);Zd(a,L,w,3*y,2*y),l.setRenderTarget(a),l.render(h,Gg)}};function Ww(t){let e=[],a=[],n=[],i=t,s=t-Uo+1+pM.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);a.push(o);let l=1/o;r>t-Uo?l=pM[r-t+Uo-1]:r===0&&(l=0),n.push(l);let u=1/(o-2),f=-u,h=1+u,d=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,x=6,_=3,m=2,c=1,g=new Float32Array(_*x*p),v=new Float32Array(m*x*p),y=new Float32Array(c*x*p);for(let w=0;w<p;w++){let T=w%3*2/3-1,D=w>2?0:-1,M=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];g.set(M,_*x*w),v.set(d,m*x*w);let C=[w,w,w,w,w,w];y.set(C,c*x*w)}let L=new Dn;L.setAttribute("position",new an(g,_)),L.setAttribute("uv",new an(v,m)),L.setAttribute("faceIndex",new an(y,c)),e.push(L),i>Uo&&i--}return{lodPlanes:e,sizeLods:a,sigmas:n}}function xM(t,e,a){let n=new Wn(t,e,a);return n.texture.mapping=Au,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zd(t,e,a,n,i){t.viewport.set(e,a,n,i),t.scissor.set(e,a,n,i)}function Xw(t,e,a){let n=new Float32Array(lr),i=new k(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:n0(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function yM(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:n0(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function vM(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:n0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function n0(){return`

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
	`}function Yw(t){let e=new WeakMap,a=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===To||l===fd,f=l===ar||l===nr;if(u||f){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return a===null&&(a=new Jd(t)),h=u?a.fromEquirectangular(o,h):a.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return u&&p&&p.height>0||f&&p&&i(p)?(a===null&&(a=new Jd(t)),h=u?a.fromEquirectangular(o):a.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let l=0,u=6;for(let f=0;f<u;f++)o[f]!==void 0&&l++;return l===u}function s(o){let l=o.target;l.removeEventListener("dispose",s);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function r(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:n,dispose:r}}function Zw(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&Mo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Kw(t,e,a,n){let i={},s=new WeakMap;function r(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",r),delete i[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,a.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,a.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],t.ARRAY_BUFFER)}function u(h){let d=[],p=h.index,x=h.attributes.position,_=0;if(p!==null){let g=p.array;_=p.version;for(let v=0,y=g.length;v<y;v+=3){let L=g[v+0],w=g[v+1],T=g[v+2];d.push(L,w,w,T,T,L)}}else if(x!==void 0){let g=x.array;_=x.version;for(let v=0,y=g.length/3-1;v<y;v+=3){let L=v+0,w=v+1,T=v+2;d.push(L,w,w,T,T,L)}}else return;let m=new(Fg(d)?cu:uu)(d,1);m.version=_;let c=s.get(h);c&&e.remove(c),s.set(h,m)}function f(h){let d=s.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&u(h)}else u(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function Jw(t,e,a){let n;function i(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,p){t.drawElements(n,p,s,d*r),a.update(p,n,1)}function u(d,p,x){x!==0&&(t.drawElementsInstanced(n,p,s,d*r,x),a.update(p,n,x))}function f(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,x);let m=0;for(let c=0;c<x;c++)m+=p[c];a.update(m,n,1)}function h(d,p,x,_){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let c=0;c<d.length;c++)u(d[c]/r,p[c],_[c]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,_,0,x);let c=0;for(let g=0;g<x;g++)c+=p[g]*_[g];a.update(c,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Qw(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function jw(t,e,a){let n=new WeakMap,i=new Gt;function s(r,o,l){let u=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==h){let M=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),_===!0&&(v=3);let y=o.attributes.position.count*v,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*L*4*h),T=new ou(w,y,L,h);T.type=Kn,T.needsUpdate=!0;let D=v*4;for(let C=0;C<h;C++){let P=m[C],B=c[C],H=g[C],R=y*L*4*C;for(let N=0;N<P.count;N++){let V=N*D;p===!0&&(i.fromBufferAttribute(P,N),w[R+V+0]=i.x,w[R+V+1]=i.y,w[R+V+2]=i.z,w[R+V+3]=0),x===!0&&(i.fromBufferAttribute(B,N),w[R+V+4]=i.x,w[R+V+5]=i.y,w[R+V+6]=i.z,w[R+V+7]=0),_===!0&&(i.fromBufferAttribute(H,N),w[R+V+8]=i.x,w[R+V+9]=i.y,w[R+V+10]=i.z,w[R+V+11]=H.itemSize===4?i.w:1)}}d={count:h,texture:T,size:new st(y,L)},n.set(o,d),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let p=0;for(let _=0;_<u.length;_++)p+=u[_];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function $w(t,e,a,n){let i=new WeakMap;function s(l){let u=n.render.frame,f=l.geometry,h=e.get(l,f);if(i.get(h)!==u&&(e.update(h),i.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==u&&(a.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&a.update(l.instanceColor,t.ARRAY_BUFFER),i.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==u&&(d.update(),i.set(d,u))}return h}function r(){i=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),a.remove(u.instanceMatrix),u.instanceColor!==null&&a.remove(u.instanceColor)}return{update:s,dispose:r}}var FM=new za,_M=new mu(1,1),zM=new ou,kM=new Vf,HM=new du,SM=[],MM=[],bM=new Float32Array(16),CM=new Float32Array(9),LM=new Float32Array(4);function Oo(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=SM[i];if(s===void 0&&(s=new Float32Array(i),SM[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function ia(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function sa(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function jd(t,e){let a=MM[e];a===void 0&&(a=new Int32Array(e),MM[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function eI(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function tI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(ia(a,e))return;t.uniform2fv(this.addr,e),sa(a,e)}}function aI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(ia(a,e))return;t.uniform3fv(this.addr,e),sa(a,e)}}function nI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(ia(a,e))return;t.uniform4fv(this.addr,e),sa(a,e)}}function iI(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(ia(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),sa(a,e)}else{if(ia(a,n))return;LM.set(n),t.uniformMatrix2fv(this.addr,!1,LM),sa(a,n)}}function sI(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(ia(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),sa(a,e)}else{if(ia(a,n))return;CM.set(n),t.uniformMatrix3fv(this.addr,!1,CM),sa(a,n)}}function rI(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(ia(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),sa(a,e)}else{if(ia(a,n))return;bM.set(n),t.uniformMatrix4fv(this.addr,!1,bM),sa(a,n)}}function oI(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function lI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(ia(a,e))return;t.uniform2iv(this.addr,e),sa(a,e)}}function uI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(ia(a,e))return;t.uniform3iv(this.addr,e),sa(a,e)}}function cI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(ia(a,e))return;t.uniform4iv(this.addr,e),sa(a,e)}}function fI(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function dI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(ia(a,e))return;t.uniform2uiv(this.addr,e),sa(a,e)}}function hI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(ia(a,e))return;t.uniform3uiv(this.addr,e),sa(a,e)}}function pI(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(ia(a,e))return;t.uniform4uiv(this.addr,e),sa(a,e)}}function mI(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?(_M.compareFunction=Ug,s=_M):s=FM,a.setTexture2D(e||s,i)}function gI(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||kM,i)}function xI(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTextureCube(e||HM,i)}function yI(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||zM,i)}function vI(t){switch(t){case 5126:return eI;case 35664:return tI;case 35665:return aI;case 35666:return nI;case 35674:return iI;case 35675:return sI;case 35676:return rI;case 5124:case 35670:return oI;case 35667:case 35671:return lI;case 35668:case 35672:return uI;case 35669:case 35673:return cI;case 5125:return fI;case 36294:return dI;case 36295:return hI;case 36296:return pI;case 35678:case 36198:case 36298:case 36306:case 35682:return mI;case 35679:case 36299:case 36307:return gI;case 35680:case 36300:case 36308:case 36293:return xI;case 36289:case 36303:case 36311:case 36292:return yI}}function _I(t,e){t.uniform1fv(this.addr,e)}function SI(t,e){let a=Oo(e,this.size,2);t.uniform2fv(this.addr,a)}function MI(t,e){let a=Oo(e,this.size,3);t.uniform3fv(this.addr,a)}function bI(t,e){let a=Oo(e,this.size,4);t.uniform4fv(this.addr,a)}function CI(t,e){let a=Oo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function LI(t,e){let a=Oo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function AI(t,e){let a=Oo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function TI(t,e){t.uniform1iv(this.addr,e)}function wI(t,e){t.uniform2iv(this.addr,e)}function II(t,e){t.uniform3iv(this.addr,e)}function EI(t,e){t.uniform4iv(this.addr,e)}function RI(t,e){t.uniform1uiv(this.addr,e)}function DI(t,e){t.uniform2uiv(this.addr,e)}function PI(t,e){t.uniform3uiv(this.addr,e)}function UI(t,e){t.uniform4uiv(this.addr,e)}function BI(t,e,a){let n=this.cache,i=e.length,s=jd(a,i);ia(n,s)||(t.uniform1iv(this.addr,s),sa(n,s));for(let r=0;r!==i;++r)a.setTexture2D(e[r]||FM,s[r])}function OI(t,e,a){let n=this.cache,i=e.length,s=jd(a,i);ia(n,s)||(t.uniform1iv(this.addr,s),sa(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||kM,s[r])}function NI(t,e,a){let n=this.cache,i=e.length,s=jd(a,i);ia(n,s)||(t.uniform1iv(this.addr,s),sa(n,s));for(let r=0;r!==i;++r)a.setTextureCube(e[r]||HM,s[r])}function FI(t,e,a){let n=this.cache,i=e.length,s=jd(a,i);ia(n,s)||(t.uniform1iv(this.addr,s),sa(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||zM,s[r])}function zI(t){switch(t){case 5126:return _I;case 35664:return SI;case 35665:return MI;case 35666:return bI;case 35674:return CI;case 35675:return LI;case 35676:return AI;case 5124:case 35670:return TI;case 35667:case 35671:return wI;case 35668:case 35672:return II;case 35669:case 35673:return EI;case 5125:return RI;case 36294:return DI;case 36295:return PI;case 36296:return UI;case 35678:case 36198:case 36298:case 36306:case 35682:return BI;case 35679:case 36299:case 36307:return OI;case 35680:case 36300:case 36308:case 36293:return NI;case 36289:case 36303:case 36311:case 36292:return FI}}var Kg=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=vI(a.type)}},Jg=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=zI(a.type)}},Qg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},Zg=/(\w+)(\])?(\[|\.)?/g;function AM(t,e){t.seq.push(e),t.map[e.id]=e}function kI(t,e,a){let n=t.name,i=n.length;for(Zg.lastIndex=0;;){let s=Zg.exec(n),r=Zg.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){AM(a,u===void 0?new Kg(o,t,e):new Jg(o,t,e));break}else{let h=a.map[o];h===void 0&&(h=new Qg(o),AM(a,h)),a=h}}}var Bo=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(a,i),r=e.getUniformLocation(a,s.name);kI(s,r,this)}}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};function TM(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var HI=37297,VI=0;function GI(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}var wM=new Ve;function qI(t){ot._getMatrix(wM,ot.workingColorSpace,t);let e=`mat3( ${wM.elements.map(a=>a.toFixed(4))} )`;switch(ot.getTransfer(t)){case iu:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function IM(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+GI(t.getShaderSource(e),o)}else return s}function WI(t,e){let a=qI(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function XI(t,e){let a;switch(e){case WS:a="Linear";break;case XS:a="Reinhard";break;case YS:a="Cineon";break;case ZS:a="ACESFilmic";break;case JS:a="AgX";break;case QS:a="Neutral";break;case KS:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var Kd=new k;function YI(){ot.getLuminanceCoefficients(Kd);let t=Kd.x.toFixed(4),e=Kd.y.toFixed(4),a=Kd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZI(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Du).join(`
`)}function KI(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function JI(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function Du(t){return t!==""}function EM(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function RM(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var QI=/^[ \t]*#include +<([\w\d./]+)>/gm;function jg(t){return t.replace(QI,$I)}var jI=new Map;function $I(t,e){let a=Ze[e];if(a===void 0){let n=jI.get(e);if(n!==void 0)a=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jg(a)}var eE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function DM(t){return t.replace(eE,tE)}function tE(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function PM(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function aE(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===vg?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===CS?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function nE(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case ar:case nr:e="ENVMAP_TYPE_CUBE";break;case Au:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iE(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===nr&&(e="ENVMAP_MODE_REFRACTION"),e}function sE(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case bg:e="ENVMAP_BLENDING_MULTIPLY";break;case GS:e="ENVMAP_BLENDING_MIX";break;case qS:e="ENVMAP_BLENDING_ADD";break}return e}function rE(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let a=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:n,maxMip:a}}function oE(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=aE(a),u=nE(a),f=iE(a),h=sE(a),d=rE(a),p=ZI(a),x=KI(s),_=i.createProgram(),m,c,g=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(m=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(Du).join(`
`),m.length>0&&(m+=`
`),c=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(Du).join(`
`),c.length>0&&(c+=`
`)):(m=[PM(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+f:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Du).join(`
`),c=[PM(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+f:"",a.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==wi?"#define TONE_MAPPING":"",a.toneMapping!==wi?Ze.tonemapping_pars_fragment:"",a.toneMapping!==wi?XI("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,WI("linearToOutputTexel",a.outputColorSpace),YI(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Du).join(`
`)),r=jg(r),r=EM(r,a),r=RM(r,a),o=jg(o),o=EM(o,a),o=RM(o,a),r=DM(r),o=DM(o),a.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,c=["#define varying in",a.glslVersion===Bg?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Bg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let v=g+m+r,y=g+c+o,L=TM(i,i.VERTEX_SHADER,v),w=TM(i,i.FRAGMENT_SHADER,y);i.attachShader(_,L),i.attachShader(_,w),a.index0AttributeName!==void 0?i.bindAttribLocation(_,0,a.index0AttributeName):a.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(P){if(t.debug.checkShaderErrors){let B=i.getProgramInfoLog(_)||"",H=i.getShaderInfoLog(L)||"",R=i.getShaderInfoLog(w)||"",N=B.trim(),V=H.trim(),ae=R.trim(),Y=!0,ue=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Y=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,_,L,w);else{let pe=IM(i,L,"vertex"),Ae=IM(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+pe+`
`+Ae)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(V===""||ae==="")&&(ue=!1);ue&&(P.diagnostics={runnable:Y,programLog:N,vertexShader:{log:V,prefix:m},fragmentShader:{log:ae,prefix:c}})}i.deleteShader(L),i.deleteShader(w),D=new Bo(i,_),M=JI(i,_)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(_,HI)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=VI++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=w,this}var lE=0,$g=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let a=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(a),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new e0(e),a.set(e,n)),n}},e0=class{constructor(e){this.id=lE++,this.code=e,this.usedTimes=0}};function uE(t,e,a,n,i,s,r){let o=new lu,l=new $g,u=new Set,f=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return u.add(M),M===0?"uv":`uv${M}`}function m(M,C,P,B,H){let R=B.fog,N=H.geometry,V=M.isMeshStandardMaterial?B.environment:null,ae=(M.isMeshStandardMaterial?a:e).get(M.envMap||V),Y=ae&&ae.mapping===Au?ae.image.height:null,ue=x[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let pe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ae=pe!==void 0?pe.length:0,ke=0;N.morphAttributes.position!==void 0&&(ke=1),N.morphAttributes.normal!==void 0&&(ke=2),N.morphAttributes.color!==void 0&&(ke=3);let Ke,lt,Je,Z;if(ue){let it=Jn[ue];Ke=it.vertexShader,lt=it.fragmentShader}else Ke=M.vertexShader,lt=M.fragmentShader,l.update(M),Je=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);let $=t.getRenderTarget(),de=t.state.buffers.depth.getReversed(),me=H.isInstancedMesh===!0,oe=H.isBatchedMesh===!0,Ge=!!M.map,zt=!!M.matcap,I=!!ae,ut=!!M.aoMap,Ue=!!M.lightMap,Ie=!!M.bumpMap,ve=!!M.normalMap,mt=!!M.displacementMap,Se=!!M.emissiveMap,Re=!!M.metalnessMap,Ct=!!M.roughnessMap,dt=M.anisotropy>0,A=M.clearcoat>0,S=M.dispersion>0,z=M.iridescence>0,ee=M.sheen>0,ne=M.transmission>0,J=dt&&!!M.anisotropyMap,Me=A&&!!M.clearcoatMap,he=A&&!!M.clearcoatNormalMap,K=A&&!!M.clearcoatRoughnessMap,j=z&&!!M.iridescenceMap,F=z&&!!M.iridescenceThicknessMap,X=ee&&!!M.sheenColorMap,fe=ee&&!!M.sheenRoughnessMap,re=!!M.specularMap,ie=!!M.specularColorMap,be=!!M.specularIntensityMap,E=ne&&!!M.transmissionMap,G=ne&&!!M.thicknessMap,le=!!M.gradientMap,ye=!!M.alphaMap,se=M.alphaTest>0,Q=!!M.alphaHash,Ce=!!M.extensions,Fe=wi;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Fe=t.toneMapping);let vt={shaderID:ue,shaderType:M.type,shaderName:M.name,vertexShader:Ke,fragmentShader:lt,defines:M.defines,customVertexShaderID:Je,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:oe,batchingColor:oe&&H._colorsTexture!==null,instancing:me,instancingColor:me&&H.instanceColor!==null,instancingMorph:me&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?t.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:js,alphaToCoverage:!!M.alphaToCoverage,map:Ge,matcap:zt,envMap:I,envMapMode:I&&ae.mapping,envMapCubeUVHeight:Y,aoMap:ut,lightMap:Ue,bumpMap:Ie,normalMap:ve,displacementMap:d&&mt,emissiveMap:Se,normalMapObjectSpace:ve&&M.normalMapType===tM,normalMapTangentSpace:ve&&M.normalMapType===Pg,metalnessMap:Re,roughnessMap:Ct,anisotropy:dt,anisotropyMap:J,clearcoat:A,clearcoatMap:Me,clearcoatNormalMap:he,clearcoatRoughnessMap:K,dispersion:S,iridescence:z,iridescenceMap:j,iridescenceThicknessMap:F,sheen:ee,sheenColorMap:X,sheenRoughnessMap:fe,specularMap:re,specularColorMap:ie,specularIntensityMap:be,transmission:ne,transmissionMap:E,thicknessMap:G,gradientMap:le,opaque:M.transparent===!1&&M.blending===Js&&M.alphaToCoverage===!1,alphaMap:ye,alphaTest:se,alphaHash:Q,combine:M.combine,mapUv:Ge&&_(M.map.channel),aoMapUv:ut&&_(M.aoMap.channel),lightMapUv:Ue&&_(M.lightMap.channel),bumpMapUv:Ie&&_(M.bumpMap.channel),normalMapUv:ve&&_(M.normalMap.channel),displacementMapUv:mt&&_(M.displacementMap.channel),emissiveMapUv:Se&&_(M.emissiveMap.channel),metalnessMapUv:Re&&_(M.metalnessMap.channel),roughnessMapUv:Ct&&_(M.roughnessMap.channel),anisotropyMapUv:J&&_(M.anisotropyMap.channel),clearcoatMapUv:Me&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:F&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:X&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:fe&&_(M.sheenRoughnessMap.channel),specularMapUv:re&&_(M.specularMap.channel),specularColorMapUv:ie&&_(M.specularColorMap.channel),specularIntensityMapUv:be&&_(M.specularIntensityMap.channel),transmissionMapUv:E&&_(M.transmissionMap.channel),thicknessMapUv:G&&_(M.thicknessMap.channel),alphaMapUv:ye&&_(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ve||dt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!N.attributes.uv&&(Ge||ye),fog:!!R,useFog:M.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:H.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:ke,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Ge&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===yt,decodeVideoTextureEmissive:Se&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zn,flipSided:M.side===Ia,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ce&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&M.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vt.vertexUv1s=u.has(1),vt.vertexUv2s=u.has(2),vt.vertexUv3s=u.has(3),u.clear(),vt}function c(M){let C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)C.push(P),C.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(g(C,M),v(C,M),C.push(t.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function g(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapCubeUVHeight),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.morphAttributeCount),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function v(M,C){o.disableAll(),C.supportsVertexTextures&&o.enable(0),C.instancing&&o.enable(1),C.instancingColor&&o.enable(2),C.instancingMorph&&o.enable(3),C.matcap&&o.enable(4),C.envMap&&o.enable(5),C.normalMapObjectSpace&&o.enable(6),C.normalMapTangentSpace&&o.enable(7),C.clearcoat&&o.enable(8),C.iridescence&&o.enable(9),C.alphaTest&&o.enable(10),C.vertexColors&&o.enable(11),C.vertexAlphas&&o.enable(12),C.vertexUv1s&&o.enable(13),C.vertexUv2s&&o.enable(14),C.vertexUv3s&&o.enable(15),C.vertexTangents&&o.enable(16),C.anisotropy&&o.enable(17),C.alphaHash&&o.enable(18),C.batching&&o.enable(19),C.dispersion&&o.enable(20),C.batchingColor&&o.enable(21),C.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let C=x[M.type],P;if(C){let B=Jn[C];P=dM.clone(B.uniforms)}else P=M.uniforms;return P}function L(M,C){let P;for(let B=0,H=f.length;B<H;B++){let R=f[B];if(R.cacheKey===C){P=R,++P.usedTimes;break}}return P===void 0&&(P=new oE(t,C,M,s),f.push(P)),P}function w(M){if(--M.usedTimes===0){let C=f.indexOf(M);f[C]=f[f.length-1],f.pop(),M.destroy()}}function T(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:c,getUniforms:y,acquireProgram:L,releaseProgram:w,releaseShaderCache:T,programs:f,dispose:D}}function cE(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function fE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function UM(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function BM(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(h,d,p,x,_,m){let c=t[e];return c===void 0?(c={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:_,group:m},t[e]=c):(c.id=h.id,c.object=h,c.geometry=d,c.material=p,c.groupOrder=x,c.renderOrder=h.renderOrder,c.z=_,c.group=m),e++,c}function o(h,d,p,x,_,m){let c=r(h,d,p,x,_,m);p.transmission>0?n.push(c):p.transparent===!0?i.push(c):a.push(c)}function l(h,d,p,x,_,m){let c=r(h,d,p,x,_,m);p.transmission>0?n.unshift(c):p.transparent===!0?i.unshift(c):a.unshift(c)}function u(h,d){a.length>1&&a.sort(h||fE),n.length>1&&n.sort(d||UM),i.length>1&&i.sort(d||UM)}function f(){for(let h=e,d=t.length;h<d;h++){let p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:f,sort:u}}function dE(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new BM,t.set(n,[r])):i>=s.length?(r=new BM,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function hE(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new k,color:new $e};break;case"SpotLight":a={position:new k,direction:new k,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new k,color:new $e,distance:0,decay:0};break;case"HemisphereLight":a={direction:new k,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":a={color:new $e,position:new k,halfWidth:new k,halfHeight:new k};break}return t[e.id]=a,a}}}function pE(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var mE=0;function gE(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function xE(t){let e=new hE,a=pE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new k);let i=new k,s=new Ot,r=new Ot;function o(u){let f=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,x=0,_=0,m=0,c=0,g=0,v=0,y=0,L=0,w=0,T=0;u.sort(gE);for(let M=0,C=u.length;M<C;M++){let P=u[M],B=P.color,H=P.intensity,R=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=B.r*H,h+=B.g*H,d+=B.b*H;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],H);T++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ae=P.shadow,Y=a.get(P);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=P.shadow.matrix,g++}n.directional[p]=V,p++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(B).multiplyScalar(H),V.distance=R,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;let ae=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,ae.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[_]=ae.matrix,P.castShadow){let Y=a.get(P);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=N,y++}_++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(B).multiplyScalar(H),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let ae=P.shadow,Y=a.get(P);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,Y.shadowCameraNear=ae.camera.near,Y.shadowCameraFar=ae.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=N,n.pointShadowMatrix[x]=P.shadow.matrix,v++}n.point[x]=V,x++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(H),V.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[c]=V,c++}}m>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==p||D.pointLength!==x||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==c||D.numDirectionalShadows!==g||D.numPointShadows!==v||D.numSpotShadows!==y||D.numSpotMaps!==L||D.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=c,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+L-w,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,D.directionalLength=p,D.pointLength=x,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=c,D.numDirectionalShadows=g,D.numPointShadows=v,D.numSpotShadows=y,D.numSpotMaps=L,D.numLightProbes=T,n.version=mE++)}function l(u,f){let h=0,d=0,p=0,x=0,_=0,m=f.matrixWorldInverse;for(let c=0,g=u.length;c<g;c++){let v=u[c];if(v.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(v.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(v.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function OM(t){let e=new xE(t),a=[],n=[];function i(f){u.camera=f,a.length=0,n.length=0}function s(f){a.push(f)}function r(f){n.push(f)}function o(){e.setup(a)}function l(f){e.setupView(a,f)}let u={lightsArray:a,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function yE(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new OM(t),e.set(i,[o])):s>=r.length?(o=new OM(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}var vE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_E=`uniform sampler2D shadow_pass;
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
}`;function SE(t,e,a){let n=new Ao,i=new st,s=new st,r=new Gt,o=new Xf({depthPacking:eM}),l=new Yf,u={},f=a.maxTextureSize,h={[Ci]:Ia,[Ia]:Ci,[Zn]:Zn},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:vE,fragmentShader:_E}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Dn;x.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ca(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vg;let c=this.type;this.render=function(w,T,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=t.getRenderTarget(),C=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),B=t.state;B.setBlending(Ti),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=c!==Yn&&this.type===Yn,R=c===Yn&&this.type!==Yn;for(let N=0,V=w.length;N<V;N++){let ae=w[N],Y=ae.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let ue=Y.getFrameExtents();if(i.multiply(ue),s.copy(Y.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/ue.x),i.x=s.x*ue.x,Y.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/ue.y),i.y=s.y*ue.y,Y.mapSize.y=s.y)),Y.map===null||H===!0||R===!0){let Ae=this.type!==Yn?{minFilter:_n,magFilter:_n}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Wn(i.x,i.y,Ae),Y.map.texture.name=ae.name+".shadowMap",Y.camera.updateProjectionMatrix()}t.setRenderTarget(Y.map),t.clear();let pe=Y.getViewportCount();for(let Ae=0;Ae<pe;Ae++){let ke=Y.getViewport(Ae);r.set(s.x*ke.x,s.y*ke.y,s.x*ke.z,s.y*ke.w),B.viewport(r),Y.updateMatrices(ae,Ae),n=Y.getFrustum(),y(T,D,Y.camera,ae,this.type)}Y.isPointLightShadow!==!0&&this.type===Yn&&g(Y,D),Y.needsUpdate=!1}c=this.type,m.needsUpdate=!1,t.setRenderTarget(M,C,P)};function g(w,T){let D=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Wn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(T,null,D,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(T,null,D,p,_,null)}function v(w,T,D,M){let C=null,P=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)C=P;else if(C=D.isPointLight===!0?l:o,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let B=C.uuid,H=T.uuid,R=u[B];R===void 0&&(R={},u[B]=R);let N=R[H];N===void 0&&(N=C.clone(),R[H]=N,T.addEventListener("dispose",L)),C=N}if(C.visible=T.visible,C.wireframe=T.wireframe,M===Yn?C.side=T.shadowSide!==null?T.shadowSide:T.side:C.side=T.shadowSide!==null?T.shadowSide:h[T.side],C.alphaMap=T.alphaMap,C.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,C.map=T.map,C.clipShadows=T.clipShadows,C.clippingPlanes=T.clippingPlanes,C.clipIntersection=T.clipIntersection,C.displacementMap=T.displacementMap,C.displacementScale=T.displacementScale,C.displacementBias=T.displacementBias,C.wireframeLinewidth=T.wireframeLinewidth,C.linewidth=T.linewidth,D.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=t.properties.get(C);B.light=D}return C}function y(w,T,D,M,C){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Yn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let H=e.update(w),R=w.material;if(Array.isArray(R)){let N=H.groups;for(let V=0,ae=N.length;V<ae;V++){let Y=N[V],ue=R[Y.materialIndex];if(ue&&ue.visible){let pe=v(w,ue,M,C);w.onBeforeShadow(t,w,T,D,H,pe,Y),t.renderBufferDirect(D,null,H,pe,w,Y),w.onAfterShadow(t,w,T,D,H,pe,Y)}}}else if(R.visible){let N=v(w,R,M,C);w.onBeforeShadow(t,w,T,D,H,N,null),t.renderBufferDirect(D,null,H,N,w,null),w.onAfterShadow(t,w,T,D,H,N,null)}}let B=w.children;for(let H=0,R=B.length;H<R;H++)y(B[H],T,D,M,C)}function L(w){w.target.removeEventListener("dispose",L);for(let D in u){let M=u[D],C=w.target.uuid;C in M&&(M[C].dispose(),delete M[C])}}}var ME={[id]:sd,[rd]:ud,[od]:cd,[Qs]:ld,[sd]:id,[ud]:rd,[cd]:od,[ld]:Qs};function bE(t,e){function a(){let E=!1,G=new Gt,le=null,ye=new Gt(0,0,0,0);return{setMask:function(se){le!==se&&!E&&(t.colorMask(se,se,se,se),le=se)},setLocked:function(se){E=se},setClear:function(se,Q,Ce,Fe,vt){vt===!0&&(se*=Fe,Q*=Fe,Ce*=Fe),G.set(se,Q,Ce,Fe),ye.equals(G)===!1&&(t.clearColor(se,Q,Ce,Fe),ye.copy(G))},reset:function(){E=!1,le=null,ye.set(-1,0,0,0)}}}function n(){let E=!1,G=!1,le=null,ye=null,se=null;return{setReversed:function(Q){if(G!==Q){let Ce=e.get("EXT_clip_control");Q?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),G=Q;let Fe=se;se=null,this.setClear(Fe)}},getReversed:function(){return G},setTest:function(Q){Q?$(t.DEPTH_TEST):de(t.DEPTH_TEST)},setMask:function(Q){le!==Q&&!E&&(t.depthMask(Q),le=Q)},setFunc:function(Q){if(G&&(Q=ME[Q]),ye!==Q){switch(Q){case id:t.depthFunc(t.NEVER);break;case sd:t.depthFunc(t.ALWAYS);break;case rd:t.depthFunc(t.LESS);break;case Qs:t.depthFunc(t.LEQUAL);break;case od:t.depthFunc(t.EQUAL);break;case ld:t.depthFunc(t.GEQUAL);break;case ud:t.depthFunc(t.GREATER);break;case cd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ye=Q}},setLocked:function(Q){E=Q},setClear:function(Q){se!==Q&&(G&&(Q=1-Q),t.clearDepth(Q),se=Q)},reset:function(){E=!1,le=null,ye=null,se=null,G=!1}}}function i(){let E=!1,G=null,le=null,ye=null,se=null,Q=null,Ce=null,Fe=null,vt=null;return{setTest:function(it){E||(it?$(t.STENCIL_TEST):de(t.STENCIL_TEST))},setMask:function(it){G!==it&&!E&&(t.stencilMask(it),G=it)},setFunc:function(it,ka,Ma){(le!==it||ye!==ka||se!==Ma)&&(t.stencilFunc(it,ka,Ma),le=it,ye=ka,se=Ma)},setOp:function(it,ka,Ma){(Q!==it||Ce!==ka||Fe!==Ma)&&(t.stencilOp(it,ka,Ma),Q=it,Ce=ka,Fe=Ma)},setLocked:function(it){E=it},setClear:function(it){vt!==it&&(t.clearStencil(it),vt=it)},reset:function(){E=!1,G=null,le=null,ye=null,se=null,Q=null,Ce=null,Fe=null,vt=null}}}let s=new a,r=new n,o=new i,l=new WeakMap,u=new WeakMap,f={},h={},d=new WeakMap,p=[],x=null,_=!1,m=null,c=null,g=null,v=null,y=null,L=null,w=null,T=new $e(0,0,0),D=0,M=!1,C=null,P=null,B=null,H=null,R=null,N=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ae=0,Y=t.getParameter(t.VERSION);Y.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=ae>=1):Y.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=ae>=2);let ue=null,pe={},Ae=t.getParameter(t.SCISSOR_BOX),ke=t.getParameter(t.VIEWPORT),Ke=new Gt().fromArray(Ae),lt=new Gt().fromArray(ke);function Je(E,G,le,ye){let se=new Uint8Array(4),Q=t.createTexture();t.bindTexture(E,Q),t.texParameteri(E,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(E,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ce=0;Ce<le;Ce++)E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY?t.texImage3D(G,0,t.RGBA,1,1,ye,0,t.RGBA,t.UNSIGNED_BYTE,se):t.texImage2D(G+Ce,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,se);return Q}let Z={};Z[t.TEXTURE_2D]=Je(t.TEXTURE_2D,t.TEXTURE_2D,1),Z[t.TEXTURE_CUBE_MAP]=Je(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[t.TEXTURE_2D_ARRAY]=Je(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Z[t.TEXTURE_3D]=Je(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),$(t.DEPTH_TEST),r.setFunc(Qs),Ie(!1),ve(yg),$(t.CULL_FACE),ut(Ti);function $(E){f[E]!==!0&&(t.enable(E),f[E]=!0)}function de(E){f[E]!==!1&&(t.disable(E),f[E]=!1)}function me(E,G){return h[E]!==G?(t.bindFramebuffer(E,G),h[E]=G,E===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=G),E===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=G),!0):!1}function oe(E,G){let le=p,ye=!1;if(E){le=d.get(G),le===void 0&&(le=[],d.set(G,le));let se=E.textures;if(le.length!==se.length||le[0]!==t.COLOR_ATTACHMENT0){for(let Q=0,Ce=se.length;Q<Ce;Q++)le[Q]=t.COLOR_ATTACHMENT0+Q;le.length=se.length,ye=!0}}else le[0]!==t.BACK&&(le[0]=t.BACK,ye=!0);ye&&t.drawBuffers(le)}function Ge(E){return x!==E?(t.useProgram(E),x=E,!0):!1}let zt={[ps]:t.FUNC_ADD,[AS]:t.FUNC_SUBTRACT,[TS]:t.FUNC_REVERSE_SUBTRACT};zt[wS]=t.MIN,zt[IS]=t.MAX;let I={[ES]:t.ZERO,[RS]:t.ONE,[DS]:t.SRC_COLOR,[Bf]:t.SRC_ALPHA,[FS]:t.SRC_ALPHA_SATURATE,[OS]:t.DST_COLOR,[US]:t.DST_ALPHA,[PS]:t.ONE_MINUS_SRC_COLOR,[Of]:t.ONE_MINUS_SRC_ALPHA,[NS]:t.ONE_MINUS_DST_COLOR,[BS]:t.ONE_MINUS_DST_ALPHA,[zS]:t.CONSTANT_COLOR,[kS]:t.ONE_MINUS_CONSTANT_COLOR,[HS]:t.CONSTANT_ALPHA,[VS]:t.ONE_MINUS_CONSTANT_ALPHA};function ut(E,G,le,ye,se,Q,Ce,Fe,vt,it){if(E===Ti){_===!0&&(de(t.BLEND),_=!1);return}if(_===!1&&($(t.BLEND),_=!0),E!==LS){if(E!==m||it!==M){if((c!==ps||y!==ps)&&(t.blendEquation(t.FUNC_ADD),c=ps,y=ps),it)switch(E){case Js:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case _g:t.blendFunc(t.ONE,t.ONE);break;case Sg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Mg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case Js:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case _g:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Sg:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mg:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}g=null,v=null,L=null,w=null,T.set(0,0,0),D=0,m=E,M=it}return}se=se||G,Q=Q||le,Ce=Ce||ye,(G!==c||se!==y)&&(t.blendEquationSeparate(zt[G],zt[se]),c=G,y=se),(le!==g||ye!==v||Q!==L||Ce!==w)&&(t.blendFuncSeparate(I[le],I[ye],I[Q],I[Ce]),g=le,v=ye,L=Q,w=Ce),(Fe.equals(T)===!1||vt!==D)&&(t.blendColor(Fe.r,Fe.g,Fe.b,vt),T.copy(Fe),D=vt),m=E,M=!1}function Ue(E,G){E.side===Zn?de(t.CULL_FACE):$(t.CULL_FACE);let le=E.side===Ia;G&&(le=!le),Ie(le),E.blending===Js&&E.transparent===!1?ut(Ti):ut(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),r.setFunc(E.depthFunc),r.setTest(E.depthTest),r.setMask(E.depthWrite),s.setMask(E.colorWrite);let ye=E.stencilWrite;o.setTest(ye),ye&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Se(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?$(t.SAMPLE_ALPHA_TO_COVERAGE):de(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(E){C!==E&&(E?t.frontFace(t.CW):t.frontFace(t.CCW),C=E)}function ve(E){E!==MS?($(t.CULL_FACE),E!==P&&(E===yg?t.cullFace(t.BACK):E===bS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):de(t.CULL_FACE),P=E}function mt(E){E!==B&&(V&&t.lineWidth(E),B=E)}function Se(E,G,le){E?($(t.POLYGON_OFFSET_FILL),(H!==G||R!==le)&&(t.polygonOffset(G,le),H=G,R=le)):de(t.POLYGON_OFFSET_FILL)}function Re(E){E?$(t.SCISSOR_TEST):de(t.SCISSOR_TEST)}function Ct(E){E===void 0&&(E=t.TEXTURE0+N-1),ue!==E&&(t.activeTexture(E),ue=E)}function dt(E,G,le){le===void 0&&(ue===null?le=t.TEXTURE0+N-1:le=ue);let ye=pe[le];ye===void 0&&(ye={type:void 0,texture:void 0},pe[le]=ye),(ye.type!==E||ye.texture!==G)&&(ue!==le&&(t.activeTexture(le),ue=le),t.bindTexture(E,G||Z[E]),ye.type=E,ye.texture=G)}function A(){let E=pe[ue];E!==void 0&&E.type!==void 0&&(t.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function S(){try{t.compressedTexImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function z(){try{t.compressedTexImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ee(){try{t.texSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ne(){try{t.texSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function J(){try{t.compressedTexSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Me(){try{t.compressedTexSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function he(){try{t.texStorage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function K(){try{t.texStorage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function j(){try{t.texImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function F(){try{t.texImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function X(E){Ke.equals(E)===!1&&(t.scissor(E.x,E.y,E.z,E.w),Ke.copy(E))}function fe(E){lt.equals(E)===!1&&(t.viewport(E.x,E.y,E.z,E.w),lt.copy(E))}function re(E,G){let le=u.get(G);le===void 0&&(le=new WeakMap,u.set(G,le));let ye=le.get(E);ye===void 0&&(ye=t.getUniformBlockIndex(G,E.name),le.set(E,ye))}function ie(E,G){let ye=u.get(G).get(E);l.get(G)!==ye&&(t.uniformBlockBinding(G,ye,E.__bindingPointIndex),l.set(G,ye))}function be(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},ue=null,pe={},h={},d=new WeakMap,p=[],x=null,_=!1,m=null,c=null,g=null,v=null,y=null,L=null,w=null,T=new $e(0,0,0),D=0,M=!1,C=null,P=null,B=null,H=null,R=null,Ke.set(0,0,t.canvas.width,t.canvas.height),lt.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:$,disable:de,bindFramebuffer:me,drawBuffers:oe,useProgram:Ge,setBlending:ut,setMaterial:Ue,setFlipSided:Ie,setCullFace:ve,setLineWidth:mt,setPolygonOffset:Se,setScissorTest:Re,activeTexture:Ct,bindTexture:dt,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:z,texImage2D:j,texImage3D:F,updateUBOMapping:re,uniformBlockBinding:ie,texStorage2D:he,texStorage3D:K,texSubImage2D:ee,texSubImage3D:ne,compressedTexSubImage2D:J,compressedTexSubImage3D:Me,scissor:X,viewport:fe,reset:be}}function CE(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new st,f=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,S){return p?new OffscreenCanvas(A,S):ru("canvas")}function _(A,S,z){let ee=1,ne=dt(A);if((ne.width>z||ne.height>z)&&(ee=z/Math.max(ne.width,ne.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(ee*ne.width),Me=Math.floor(ee*ne.height);h===void 0&&(h=x(J,Me));let he=S?x(J,Me):h;return he.width=J,he.height=Me,he.getContext("2d").drawImage(A,0,0,J,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+J+"x"+Me+")."),he}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function m(A){return A.generateMipmaps}function c(A){t.generateMipmap(A)}function g(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function v(A,S,z,ee,ne=!1){if(A!==null){if(t[A]!==void 0)return t[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=S;if(S===t.RED&&(z===t.FLOAT&&(J=t.R32F),z===t.HALF_FLOAT&&(J=t.R16F),z===t.UNSIGNED_BYTE&&(J=t.R8)),S===t.RED_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.R8UI),z===t.UNSIGNED_SHORT&&(J=t.R16UI),z===t.UNSIGNED_INT&&(J=t.R32UI),z===t.BYTE&&(J=t.R8I),z===t.SHORT&&(J=t.R16I),z===t.INT&&(J=t.R32I)),S===t.RG&&(z===t.FLOAT&&(J=t.RG32F),z===t.HALF_FLOAT&&(J=t.RG16F),z===t.UNSIGNED_BYTE&&(J=t.RG8)),S===t.RG_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.RG8UI),z===t.UNSIGNED_SHORT&&(J=t.RG16UI),z===t.UNSIGNED_INT&&(J=t.RG32UI),z===t.BYTE&&(J=t.RG8I),z===t.SHORT&&(J=t.RG16I),z===t.INT&&(J=t.RG32I)),S===t.RGB_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.RGB8UI),z===t.UNSIGNED_SHORT&&(J=t.RGB16UI),z===t.UNSIGNED_INT&&(J=t.RGB32UI),z===t.BYTE&&(J=t.RGB8I),z===t.SHORT&&(J=t.RGB16I),z===t.INT&&(J=t.RGB32I)),S===t.RGBA_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),z===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),z===t.UNSIGNED_INT&&(J=t.RGBA32UI),z===t.BYTE&&(J=t.RGBA8I),z===t.SHORT&&(J=t.RGBA16I),z===t.INT&&(J=t.RGBA32I)),S===t.RGB&&(z===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),z===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),S===t.RGBA){let Me=ne?iu:ot.getTransfer(ee);z===t.FLOAT&&(J=t.RGBA32F),z===t.HALF_FLOAT&&(J=t.RGBA16F),z===t.UNSIGNED_BYTE&&(J=Me===yt?t.SRGB8_ALPHA8:t.RGBA8),z===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),z===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(A,S){let z;return A?S===null||S===_s||S===Eo?z=t.DEPTH24_STENCIL8:S===Kn?z=t.DEPTH32F_STENCIL8:S===wo&&(z=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_s||S===Eo?z=t.DEPTH_COMPONENT24:S===Kn?z=t.DEPTH_COMPONENT32F:S===wo&&(z=t.DEPTH_COMPONENT16),z}function L(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==En?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function w(A){let S=A.target;S.removeEventListener("dispose",w),D(S),S.isVideoTexture&&f.delete(S)}function T(A){let S=A.target;S.removeEventListener("dispose",T),C(S)}function D(A){let S=n.get(A);if(S.__webglInit===void 0)return;let z=A.source,ee=d.get(z);if(ee){let ne=ee[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(A),Object.keys(ee).length===0&&d.delete(z)}n.remove(A)}function M(A){let S=n.get(A);t.deleteTexture(S.__webglTexture);let z=A.source,ee=d.get(z);delete ee[S.__cacheKey],r.memory.textures--}function C(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let ne=0;ne<S.__webglFramebuffer[ee].length;ne++)t.deleteFramebuffer(S.__webglFramebuffer[ee][ne]);else t.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)t.deleteFramebuffer(S.__webglFramebuffer[ee]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=A.textures;for(let ee=0,ne=z.length;ee<ne;ee++){let J=n.get(z[ee]);J.__webglTexture&&(t.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(z[ee])}n.remove(A)}let P=0;function B(){P=0}function H(){let A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function R(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function N(A,S){let z=n.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let ee=A.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,A,S);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+S)}function V(A,S){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Z(z,A,S);return}a.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+S)}function ae(A,S){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Z(z,A,S);return}a.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+S)}function Y(A,S){let z=n.get(A);if(A.version>0&&z.__version!==A.version){$(z,A,S);return}a.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+S)}let ue={[Nf]:t.REPEAT,[hs]:t.CLAMP_TO_EDGE,[Ff]:t.MIRRORED_REPEAT},pe={[_n]:t.NEAREST,[jS]:t.NEAREST_MIPMAP_NEAREST,[Tu]:t.NEAREST_MIPMAP_LINEAR,[En]:t.LINEAR,[dd]:t.LINEAR_MIPMAP_NEAREST,[vs]:t.LINEAR_MIPMAP_LINEAR},Ae={[aM]:t.NEVER,[lM]:t.ALWAYS,[nM]:t.LESS,[Ug]:t.LEQUAL,[iM]:t.EQUAL,[oM]:t.GEQUAL,[sM]:t.GREATER,[rM]:t.NOTEQUAL};function ke(A,S){if(S.type===Kn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===En||S.magFilter===dd||S.magFilter===Tu||S.magFilter===vs||S.minFilter===En||S.minFilter===dd||S.minFilter===Tu||S.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,ue[S.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,ue[S.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,ue[S.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,pe[S.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,pe[S.minFilter]),S.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_n||S.minFilter!==Tu&&S.minFilter!==vs||S.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ke(A,S){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",w));let ee=S.source,ne=d.get(ee);ne===void 0&&(ne={},d.set(ee,ne));let J=R(S);if(J!==A.__cacheKey){ne[J]===void 0&&(ne[J]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,z=!0),ne[J].usedTimes++;let Me=ne[A.__cacheKey];Me!==void 0&&(ne[A.__cacheKey].usedTimes--,Me.usedTimes===0&&M(S)),A.__cacheKey=J,A.__webglTexture=ne[J].texture}return z}function lt(A,S,z){return Math.floor(Math.floor(A/z)/S)}function Je(A,S,z,ee){let J=A.updateRanges;if(J.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,z,ee,S.data);else{J.sort((F,X)=>F.start-X.start);let Me=0;for(let F=1;F<J.length;F++){let X=J[Me],fe=J[F],re=X.start+X.count,ie=lt(fe.start,S.width,4),be=lt(X.start,S.width,4);fe.start<=re+1&&ie===be&&lt(fe.start+fe.count-1,S.width,4)===ie?X.count=Math.max(X.count,fe.start+fe.count-X.start):(++Me,J[Me]=fe)}J.length=Me+1;let he=t.getParameter(t.UNPACK_ROW_LENGTH),K=t.getParameter(t.UNPACK_SKIP_PIXELS),j=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let F=0,X=J.length;F<X;F++){let fe=J[F],re=Math.floor(fe.start/4),ie=Math.ceil(fe.count/4),be=re%S.width,E=Math.floor(re/S.width),G=ie,le=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,be),t.pixelStorei(t.UNPACK_SKIP_ROWS,E),a.texSubImage2D(t.TEXTURE_2D,0,be,E,G,le,z,ee,S.data)}A.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,he),t.pixelStorei(t.UNPACK_SKIP_PIXELS,K),t.pixelStorei(t.UNPACK_SKIP_ROWS,j)}}function Z(A,S,z){let ee=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=t.TEXTURE_3D);let ne=Ke(A,S),J=S.source;a.bindTexture(ee,A.__webglTexture,t.TEXTURE0+z);let Me=n.get(J);if(J.version!==Me.__version||ne===!0){a.activeTexture(t.TEXTURE0+z);let he=ot.getPrimaries(ot.workingColorSpace),K=S.colorSpace===Ii?null:ot.getPrimaries(S.colorSpace),j=S.colorSpace===Ii||he===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let F=_(S.image,!1,i.maxTextureSize);F=Ct(S,F);let X=s.convert(S.format,S.colorSpace),fe=s.convert(S.type),re=v(S.internalFormat,X,fe,S.colorSpace,S.isVideoTexture);ke(ee,S);let ie,be=S.mipmaps,E=S.isVideoTexture!==!0,G=Me.__version===void 0||ne===!0,le=J.dataReady,ye=L(S,F);if(S.isDepthTexture)re=y(S.format===Ro,S.type),G&&(E?a.texStorage2D(t.TEXTURE_2D,1,re,F.width,F.height):a.texImage2D(t.TEXTURE_2D,0,re,F.width,F.height,0,X,fe,null));else if(S.isDataTexture)if(be.length>0){E&&G&&a.texStorage2D(t.TEXTURE_2D,ye,re,be[0].width,be[0].height);for(let se=0,Q=be.length;se<Q;se++)ie=be[se],E?le&&a.texSubImage2D(t.TEXTURE_2D,se,0,0,ie.width,ie.height,X,fe,ie.data):a.texImage2D(t.TEXTURE_2D,se,re,ie.width,ie.height,0,X,fe,ie.data);S.generateMipmaps=!1}else E?(G&&a.texStorage2D(t.TEXTURE_2D,ye,re,F.width,F.height),le&&Je(S,F,X,fe)):a.texImage2D(t.TEXTURE_2D,0,re,F.width,F.height,0,X,fe,F.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){E&&G&&a.texStorage3D(t.TEXTURE_2D_ARRAY,ye,re,be[0].width,be[0].height,F.depth);for(let se=0,Q=be.length;se<Q;se++)if(ie=be[se],S.format!==Sn)if(X!==null)if(E){if(le)if(S.layerUpdates.size>0){let Ce=Vg(ie.width,ie.height,S.format,S.type);for(let Fe of S.layerUpdates){let vt=ie.data.subarray(Fe*Ce/ie.data.BYTES_PER_ELEMENT,(Fe+1)*Ce/ie.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,Fe,ie.width,ie.height,1,X,vt)}S.clearLayerUpdates()}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,ie.width,ie.height,F.depth,X,ie.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,re,ie.width,ie.height,F.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else E?le&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,ie.width,ie.height,F.depth,X,fe,ie.data):a.texImage3D(t.TEXTURE_2D_ARRAY,se,re,ie.width,ie.height,F.depth,0,X,fe,ie.data)}else{E&&G&&a.texStorage2D(t.TEXTURE_2D,ye,re,be[0].width,be[0].height);for(let se=0,Q=be.length;se<Q;se++)ie=be[se],S.format!==Sn?X!==null?E?le&&a.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,ie.width,ie.height,X,ie.data):a.compressedTexImage2D(t.TEXTURE_2D,se,re,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):E?le&&a.texSubImage2D(t.TEXTURE_2D,se,0,0,ie.width,ie.height,X,fe,ie.data):a.texImage2D(t.TEXTURE_2D,se,re,ie.width,ie.height,0,X,fe,ie.data)}else if(S.isDataArrayTexture)if(E){if(G&&a.texStorage3D(t.TEXTURE_2D_ARRAY,ye,re,F.width,F.height,F.depth),le)if(S.layerUpdates.size>0){let se=Vg(F.width,F.height,S.format,S.type);for(let Q of S.layerUpdates){let Ce=F.data.subarray(Q*se/F.data.BYTES_PER_ELEMENT,(Q+1)*se/F.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Q,F.width,F.height,1,X,fe,Ce)}S.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,X,fe,F.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,re,F.width,F.height,F.depth,0,X,fe,F.data);else if(S.isData3DTexture)E?(G&&a.texStorage3D(t.TEXTURE_3D,ye,re,F.width,F.height,F.depth),le&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,X,fe,F.data)):a.texImage3D(t.TEXTURE_3D,0,re,F.width,F.height,F.depth,0,X,fe,F.data);else if(S.isFramebufferTexture){if(G)if(E)a.texStorage2D(t.TEXTURE_2D,ye,re,F.width,F.height);else{let se=F.width,Q=F.height;for(let Ce=0;Ce<ye;Ce++)a.texImage2D(t.TEXTURE_2D,Ce,re,se,Q,0,X,fe,null),se>>=1,Q>>=1}}else if(be.length>0){if(E&&G){let se=dt(be[0]);a.texStorage2D(t.TEXTURE_2D,ye,re,se.width,se.height)}for(let se=0,Q=be.length;se<Q;se++)ie=be[se],E?le&&a.texSubImage2D(t.TEXTURE_2D,se,0,0,X,fe,ie):a.texImage2D(t.TEXTURE_2D,se,re,X,fe,ie);S.generateMipmaps=!1}else if(E){if(G){let se=dt(F);a.texStorage2D(t.TEXTURE_2D,ye,re,se.width,se.height)}le&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,X,fe,F)}else a.texImage2D(t.TEXTURE_2D,0,re,X,fe,F);m(S)&&c(ee),Me.__version=J.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function $(A,S,z){if(S.image.length!==6)return;let ee=Ke(A,S),ne=S.source;a.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+z);let J=n.get(ne);if(ne.version!==J.__version||ee===!0){a.activeTexture(t.TEXTURE0+z);let Me=ot.getPrimaries(ot.workingColorSpace),he=S.colorSpace===Ii?null:ot.getPrimaries(S.colorSpace),K=S.colorSpace===Ii||Me===he?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let j=S.isCompressedTexture||S.image[0].isCompressedTexture,F=S.image[0]&&S.image[0].isDataTexture,X=[];for(let Q=0;Q<6;Q++)!j&&!F?X[Q]=_(S.image[Q],!0,i.maxCubemapSize):X[Q]=F?S.image[Q].image:S.image[Q],X[Q]=Ct(S,X[Q]);let fe=X[0],re=s.convert(S.format,S.colorSpace),ie=s.convert(S.type),be=v(S.internalFormat,re,ie,S.colorSpace),E=S.isVideoTexture!==!0,G=J.__version===void 0||ee===!0,le=ne.dataReady,ye=L(S,fe);ke(t.TEXTURE_CUBE_MAP,S);let se;if(j){E&&G&&a.texStorage2D(t.TEXTURE_CUBE_MAP,ye,be,fe.width,fe.height);for(let Q=0;Q<6;Q++){se=X[Q].mipmaps;for(let Ce=0;Ce<se.length;Ce++){let Fe=se[Ce];S.format!==Sn?re!==null?E?le&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,0,0,Fe.width,Fe.height,re,Fe.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,be,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):E?le&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,0,0,Fe.width,Fe.height,re,ie,Fe.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,be,Fe.width,Fe.height,0,re,ie,Fe.data)}}}else{if(se=S.mipmaps,E&&G){se.length>0&&ye++;let Q=dt(X[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,ye,be,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(F){E?le&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,X[Q].width,X[Q].height,re,ie,X[Q].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,be,X[Q].width,X[Q].height,0,re,ie,X[Q].data);for(let Ce=0;Ce<se.length;Ce++){let vt=se[Ce].image[Q].image;E?le&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,0,0,vt.width,vt.height,re,ie,vt.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,be,vt.width,vt.height,0,re,ie,vt.data)}}else{E?le&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,re,ie,X[Q]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,be,re,ie,X[Q]);for(let Ce=0;Ce<se.length;Ce++){let Fe=se[Ce];E?le&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,0,0,re,ie,Fe.image[Q]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,be,re,ie,Fe.image[Q])}}}m(S)&&c(t.TEXTURE_CUBE_MAP),J.__version=ne.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function de(A,S,z,ee,ne,J){let Me=s.convert(z.format,z.colorSpace),he=s.convert(z.type),K=v(z.internalFormat,Me,he,z.colorSpace),j=n.get(S),F=n.get(z);if(F.__renderTarget=S,!j.__hasExternalTextures){let X=Math.max(1,S.width>>J),fe=Math.max(1,S.height>>J);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?a.texImage3D(ne,J,K,X,fe,S.depth,0,Me,he,null):a.texImage2D(ne,J,K,X,fe,0,Me,he,null)}a.bindFramebuffer(t.FRAMEBUFFER,A),Se(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,ne,F.__webglTexture,0,mt(S)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ee,ne,F.__webglTexture,J),a.bindFramebuffer(t.FRAMEBUFFER,null)}function me(A,S,z){if(t.bindRenderbuffer(t.RENDERBUFFER,A),S.depthBuffer){let ee=S.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,J=y(S.stencilBuffer,ne),Me=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=mt(S);Se(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,he,J,S.width,S.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,he,J,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,J,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Me,t.RENDERBUFFER,A)}else{let ee=S.textures;for(let ne=0;ne<ee.length;ne++){let J=ee[ne],Me=s.convert(J.format,J.colorSpace),he=s.convert(J.type),K=v(J.internalFormat,Me,he,J.colorSpace),j=mt(S);z&&Se(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,j,K,S.width,S.height):Se(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,j,K,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,K,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function oe(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(t.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);let ne=ee.__webglTexture,J=mt(S);if(S.depthTexture.format===_o)Se(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0);else if(S.depthTexture.format===Ro)Se(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ge(A){let S=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=ee}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let ee=A.texture.mipmaps;ee&&ee.length>0?oe(S.__webglFramebuffer[0],A):oe(S.__webglFramebuffer,A)}else if(z){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=t.createRenderbuffer(),me(S.__webglDepthbuffer[ee],A,!1);else{let ne=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[ee];t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,J)}}else{let ee=A.texture.mipmaps;if(ee&&ee.length>0?a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),me(S.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,J)}}a.bindFramebuffer(t.FRAMEBUFFER,null)}function zt(A,S,z){let ee=n.get(A);S!==void 0&&de(ee.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),z!==void 0&&Ge(A)}function I(A){let S=A.texture,z=n.get(A),ee=n.get(S);A.addEventListener("dispose",T);let ne=A.textures,J=A.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||(ee.__webglTexture===void 0&&(ee.__webglTexture=t.createTexture()),ee.__version=S.version,r.memory.textures++),J){z.__webglFramebuffer=[];for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[he]=[];for(let K=0;K<S.mipmaps.length;K++)z.__webglFramebuffer[he][K]=t.createFramebuffer()}else z.__webglFramebuffer[he]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let he=0;he<S.mipmaps.length;he++)z.__webglFramebuffer[he]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(Me)for(let he=0,K=ne.length;he<K;he++){let j=n.get(ne[he]);j.__webglTexture===void 0&&(j.__webglTexture=t.createTexture(),r.memory.textures++)}if(A.samples>0&&Se(A)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let he=0;he<ne.length;he++){let K=ne[he];z.__webglColorRenderbuffer[he]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[he]);let j=s.convert(K.format,K.colorSpace),F=s.convert(K.type),X=v(K.internalFormat,j,F,K.colorSpace,A.isXRRenderTarget===!0),fe=mt(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,fe,X,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.RENDERBUFFER,z.__webglColorRenderbuffer[he])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=t.createRenderbuffer(),me(z.__webglDepthRenderbuffer,A,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(J){a.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture),ke(t.TEXTURE_CUBE_MAP,S);for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)de(z.__webglFramebuffer[he][K],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+he,K);else de(z.__webglFramebuffer[he],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(S)&&c(t.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Me){for(let he=0,K=ne.length;he<K;he++){let j=ne[he],F=n.get(j),X=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(X,F.__webglTexture),ke(X,j),de(z.__webglFramebuffer,A,j,t.COLOR_ATTACHMENT0+he,X,0),m(j)&&c(X)}a.unbindTexture()}else{let he=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(he=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(he,ee.__webglTexture),ke(he,S),S.mipmaps&&S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)de(z.__webglFramebuffer[K],A,S,t.COLOR_ATTACHMENT0,he,K);else de(z.__webglFramebuffer,A,S,t.COLOR_ATTACHMENT0,he,0);m(S)&&c(he),a.unbindTexture()}A.depthBuffer&&Ge(A)}function ut(A){let S=A.textures;for(let z=0,ee=S.length;z<ee;z++){let ne=S[z];if(m(ne)){let J=g(A),Me=n.get(ne).__webglTexture;a.bindTexture(J,Me),c(J),a.unbindTexture()}}}let Ue=[],Ie=[];function ve(A){if(A.samples>0){if(Se(A)===!1){let S=A.textures,z=A.width,ee=A.height,ne=t.COLOR_BUFFER_BIT,J=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=n.get(A),he=S.length>1;if(he)for(let j=0;j<S.length;j++)a.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+j,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+j,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let K=A.texture.mipmaps;K&&K.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let j=0;j<S.length;j++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),he){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Me.__webglColorRenderbuffer[j]);let F=n.get(S[j]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,F,0)}t.blitFramebuffer(0,0,z,ee,0,0,z,ee,ne,t.NEAREST),l===!0&&(Ue.length=0,Ie.length=0,Ue.push(t.COLOR_ATTACHMENT0+j),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ue.push(J),Ie.push(J),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ie)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ue))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),he)for(let j=0;j<S.length;j++){a.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+j,t.RENDERBUFFER,Me.__webglColorRenderbuffer[j]);let F=n.get(S[j]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+j,t.TEXTURE_2D,F,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function mt(A){return Math.min(i.maxSamples,A.samples)}function Se(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Re(A){let S=r.render.frame;f.get(A)!==S&&(f.set(A,S),A.update())}function Ct(A,S){let z=A.colorSpace,ee=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==js&&z!==Ii&&(ot.getTransfer(z)===yt?(ee!==Sn||ne!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function dt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=N,this.setTexture2DArray=V,this.setTexture3D=ae,this.setTextureCube=Y,this.rebindTextures=zt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Se}function LE(t,e){function a(n,i=Ii){let s,r=ot.getTransfer(i);if(n===Un)return t.UNSIGNED_BYTE;if(n===pd)return t.UNSIGNED_SHORT_4_4_4_4;if(n===md)return t.UNSIGNED_SHORT_5_5_5_1;if(n===Tg)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===wg)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lg)return t.BYTE;if(n===Ag)return t.SHORT;if(n===wo)return t.UNSIGNED_SHORT;if(n===hd)return t.INT;if(n===_s)return t.UNSIGNED_INT;if(n===Kn)return t.FLOAT;if(n===Io)return t.HALF_FLOAT;if(n===Ig)return t.ALPHA;if(n===Eg)return t.RGB;if(n===Sn)return t.RGBA;if(n===_o)return t.DEPTH_COMPONENT;if(n===Ro)return t.DEPTH_STENCIL;if(n===Rg)return t.RED;if(n===gd)return t.RED_INTEGER;if(n===Dg)return t.RG;if(n===xd)return t.RG_INTEGER;if(n===yd)return t.RGBA_INTEGER;if(n===wu||n===Iu||n===Eu||n===Ru)if(r===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===wu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===wu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Iu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ru)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vd||n===_d||n===Sd||n===Md)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===vd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_d)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Md)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bd||n===Cd||n===Ld)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===bd||n===Cd)return r===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ld)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ad||n===Td||n===wd||n===Id||n===Ed||n===Rd||n===Dd||n===Pd||n===Ud||n===Bd||n===Od||n===Nd||n===Fd||n===zd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ad)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Td)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wd)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Id)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ed)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rd)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dd)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pd)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ud)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bd)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Od)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nd)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fd)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zd)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kd||n===Hd||n===Vd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===kd)return r===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gd||n===qd||n===Wd||n===Xd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Gd)return s.COMPRESSED_RED_RGTC1_EXT;if(n===qd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Eo?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var AE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TE=`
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

}`,t0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new gu(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new Pn({vertexShader:AE,fragmentShader:TE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new ca(new yu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a0=class extends Li{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,f=null,h=null,d=null,p=null,x=null,_=typeof XRWebGLBinding<"u",m=new t0,c={},g=a.getContextAttributes(),v=null,y=null,L=[],w=[],T=new st,D=null,M=new Fa;M.viewport=new Gt;let C=new Fa;C.viewport=new Gt;let P=[M,C],B=new nd,H=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=L[Z];return $===void 0&&($=new Lo,L[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=L[Z];return $===void 0&&($=new Lo,L[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=L[Z];return $===void 0&&($=new Lo,L[Z]=$),$.getHandSpace()};function N(Z){let $=w.indexOf(Z.inputSource);if($===-1)return;let de=L[$];de!==void 0&&(de.update(Z.inputSource,Z.frame,u||r),de.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",ae);for(let Z=0;Z<L.length;Z++){let $=w[Z];$!==null&&(w[Z]=null,L[Z].disconnect($))}H=null,R=null,m.reset();for(let Z in c)delete c[Z];e.setRenderTarget(v),p=null,d=null,h=null,i=null,y=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,a)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",V),i.addEventListener("inputsourceschange",ae),g.xrCompatible!==!0&&await a.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,me=null,oe=null;g.depth&&(oe=g.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,de=g.stencil?Ro:_o,me=g.stencil?Eo:_s);let Ge={colorFormat:a.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ge),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Wn(d.textureWidth,d.textureHeight,{format:Sn,type:Un,depthTexture:new mu(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,a,de),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Wn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),Je.setContext(i),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(Z){for(let $=0;$<Z.removed.length;$++){let de=Z.removed[$],me=w.indexOf(de);me>=0&&(w[me]=null,L[me].disconnect(de))}for(let $=0;$<Z.added.length;$++){let de=Z.added[$],me=w.indexOf(de);if(me===-1){for(let Ge=0;Ge<L.length;Ge++)if(Ge>=w.length){w.push(de),me=Ge;break}else if(w[Ge]===null){w[Ge]=de,me=Ge;break}if(me===-1)break}let oe=L[me];oe&&oe.connect(de)}}let Y=new k,ue=new k;function pe(Z,$,de){Y.setFromMatrixPosition($.matrixWorld),ue.setFromMatrixPosition(de.matrixWorld);let me=Y.distanceTo(ue),oe=$.projectionMatrix.elements,Ge=de.projectionMatrix.elements,zt=oe[14]/(oe[10]-1),I=oe[14]/(oe[10]+1),ut=(oe[9]+1)/oe[5],Ue=(oe[9]-1)/oe[5],Ie=(oe[8]-1)/oe[0],ve=(Ge[8]+1)/Ge[0],mt=zt*Ie,Se=zt*ve,Re=me/(-Ie+ve),Ct=Re*-Ie;if($.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ct),Z.translateZ(Re),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),oe[10]===-1)Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let dt=zt+Re,A=I+Re,S=mt-Ct,z=Se+(me-Ct),ee=ut*I/A*dt,ne=Ue*I/A*dt;Z.projectionMatrix.makePerspective(S,z,ee,ne,dt,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Ae(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let $=Z.near,de=Z.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(de=m.depthFar)),B.near=C.near=M.near=$,B.far=C.far=M.far=de,(H!==B.near||R!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),H=B.near,R=B.far),B.layers.mask=Z.layers.mask|6,M.layers.mask=B.layers.mask&3,C.layers.mask=B.layers.mask&5;let me=Z.parent,oe=B.cameras;Ae(B,me);for(let Ge=0;Ge<oe.length;Ge++)Ae(oe[Ge],me);oe.length===2?pe(B,M,C):B.projectionMatrix.copy(M.projectionMatrix),ke(Z,B,me)};function ke(Z,$,de){de===null?Z.matrix.copy($.matrixWorld):(Z.matrix.copy(de.matrixWorld),Z.matrix.invert(),Z.matrix.multiply($.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=So*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Z){return c[Z]};let Ke=null;function lt(Z,$){if(f=$.getViewerPose(u||r),x=$,f!==null){let de=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let me=!1;de.length!==B.cameras.length&&(B.cameras.length=0,me=!0);for(let I=0;I<de.length;I++){let ut=de[I],Ue=null;if(p!==null)Ue=p.getViewport(ut);else{let ve=h.getViewSubImage(d,ut);Ue=ve.viewport,I===0&&(e.setRenderTargetTextures(y,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(y))}let Ie=P[I];Ie===void 0&&(Ie=new Fa,Ie.layers.enable(I),Ie.viewport=new Gt,P[I]=Ie),Ie.matrix.fromArray(ut.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ut.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),I===0&&(B.matrix.copy(Ie.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),me===!0&&B.cameras.push(Ie)}let oe=i.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let I=h.getDepthInformation(de[0]);I&&I.isValid&&I.texture&&m.init(I,i.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<de.length;I++){let ut=de[I].camera;if(ut){let Ue=c[ut];Ue||(Ue=new gu,c[ut]=Ue);let Ie=h.getCameraImage(ut);Ue.sourceTexture=Ie}}}}for(let de=0;de<L.length;de++){let me=w[de],oe=L[de];me!==null&&oe!==void 0&&oe.update(me,$,u||r)}Ke&&Ke(Z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}let Je=new NM;Je.setAnimationLoop(lt),this.setAnimationLoop=function(Z){Ke=Z},this.dispose=function(){}}},rr=new Rn,wE=new Ot;function IE(t,e){function a(m,c){m.matrixAutoUpdate===!0&&m.updateMatrix(),c.value.copy(m.matrix)}function n(m,c){c.color.getRGB(m.fogColor.value,zg(t)),c.isFog?(m.fogNear.value=c.near,m.fogFar.value=c.far):c.isFogExp2&&(m.fogDensity.value=c.density)}function i(m,c,g,v,y){c.isMeshBasicMaterial||c.isMeshLambertMaterial?s(m,c):c.isMeshToonMaterial?(s(m,c),h(m,c)):c.isMeshPhongMaterial?(s(m,c),f(m,c)):c.isMeshStandardMaterial?(s(m,c),d(m,c),c.isMeshPhysicalMaterial&&p(m,c,y)):c.isMeshMatcapMaterial?(s(m,c),x(m,c)):c.isMeshDepthMaterial?s(m,c):c.isMeshDistanceMaterial?(s(m,c),_(m,c)):c.isMeshNormalMaterial?s(m,c):c.isLineBasicMaterial?(r(m,c),c.isLineDashedMaterial&&o(m,c)):c.isPointsMaterial?l(m,c,g,v):c.isSpriteMaterial?u(m,c):c.isShadowMaterial?(m.color.value.copy(c.color),m.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(m,c){m.opacity.value=c.opacity,c.color&&m.diffuse.value.copy(c.color),c.emissive&&m.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(m.map.value=c.map,a(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.bumpMap&&(m.bumpMap.value=c.bumpMap,a(c.bumpMap,m.bumpMapTransform),m.bumpScale.value=c.bumpScale,c.side===Ia&&(m.bumpScale.value*=-1)),c.normalMap&&(m.normalMap.value=c.normalMap,a(c.normalMap,m.normalMapTransform),m.normalScale.value.copy(c.normalScale),c.side===Ia&&m.normalScale.value.negate()),c.displacementMap&&(m.displacementMap.value=c.displacementMap,a(c.displacementMap,m.displacementMapTransform),m.displacementScale.value=c.displacementScale,m.displacementBias.value=c.displacementBias),c.emissiveMap&&(m.emissiveMap.value=c.emissiveMap,a(c.emissiveMap,m.emissiveMapTransform)),c.specularMap&&(m.specularMap.value=c.specularMap,a(c.specularMap,m.specularMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest);let g=e.get(c),v=g.envMap,y=g.envMapRotation;v&&(m.envMap.value=v,rr.copy(y),rr.x*=-1,rr.y*=-1,rr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),m.envMapRotation.value.setFromMatrix4(wE.makeRotationFromEuler(rr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=c.reflectivity,m.ior.value=c.ior,m.refractionRatio.value=c.refractionRatio),c.lightMap&&(m.lightMap.value=c.lightMap,m.lightMapIntensity.value=c.lightMapIntensity,a(c.lightMap,m.lightMapTransform)),c.aoMap&&(m.aoMap.value=c.aoMap,m.aoMapIntensity.value=c.aoMapIntensity,a(c.aoMap,m.aoMapTransform))}function r(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,c.map&&(m.map.value=c.map,a(c.map,m.mapTransform))}function o(m,c){m.dashSize.value=c.dashSize,m.totalSize.value=c.dashSize+c.gapSize,m.scale.value=c.scale}function l(m,c,g,v){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.size.value=c.size*g,m.scale.value=v*.5,c.map&&(m.map.value=c.map,a(c.map,m.uvTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function u(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.rotation.value=c.rotation,c.map&&(m.map.value=c.map,a(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function f(m,c){m.specular.value.copy(c.specular),m.shininess.value=Math.max(c.shininess,1e-4)}function h(m,c){c.gradientMap&&(m.gradientMap.value=c.gradientMap)}function d(m,c){m.metalness.value=c.metalness,c.metalnessMap&&(m.metalnessMap.value=c.metalnessMap,a(c.metalnessMap,m.metalnessMapTransform)),m.roughness.value=c.roughness,c.roughnessMap&&(m.roughnessMap.value=c.roughnessMap,a(c.roughnessMap,m.roughnessMapTransform)),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)}function p(m,c,g){m.ior.value=c.ior,c.sheen>0&&(m.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),m.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(m.sheenColorMap.value=c.sheenColorMap,a(c.sheenColorMap,m.sheenColorMapTransform)),c.sheenRoughnessMap&&(m.sheenRoughnessMap.value=c.sheenRoughnessMap,a(c.sheenRoughnessMap,m.sheenRoughnessMapTransform))),c.clearcoat>0&&(m.clearcoat.value=c.clearcoat,m.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(m.clearcoatMap.value=c.clearcoatMap,a(c.clearcoatMap,m.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,a(c.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(m.clearcoatNormalMap.value=c.clearcoatNormalMap,a(c.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ia&&m.clearcoatNormalScale.value.negate())),c.dispersion>0&&(m.dispersion.value=c.dispersion),c.iridescence>0&&(m.iridescence.value=c.iridescence,m.iridescenceIOR.value=c.iridescenceIOR,m.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(m.iridescenceMap.value=c.iridescenceMap,a(c.iridescenceMap,m.iridescenceMapTransform)),c.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=c.iridescenceThicknessMap,a(c.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),c.transmission>0&&(m.transmission.value=c.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),c.transmissionMap&&(m.transmissionMap.value=c.transmissionMap,a(c.transmissionMap,m.transmissionMapTransform)),m.thickness.value=c.thickness,c.thicknessMap&&(m.thicknessMap.value=c.thicknessMap,a(c.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=c.attenuationDistance,m.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(m.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(m.anisotropyMap.value=c.anisotropyMap,a(c.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=c.specularIntensity,m.specularColor.value.copy(c.specularColor),c.specularColorMap&&(m.specularColorMap.value=c.specularColorMap,a(c.specularColorMap,m.specularColorMapTransform)),c.specularIntensityMap&&(m.specularIntensityMap.value=c.specularIntensityMap,a(c.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,c){c.matcap&&(m.matcap.value=c.matcap)}function _(m,c){let g=e.get(c).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function EE(t,e,a,n){let i={},s={},r=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,v){let y=v.program;n.uniformBlockBinding(g,y)}function u(g,v){let y=i[g.id];y===void 0&&(x(g),y=f(g),i[g.id]=y,g.addEventListener("dispose",m));let L=v.program;n.updateUBOMapping(g,L);let w=e.render.frame;s[g.id]!==w&&(d(g),s[g.id]=w)}function f(g){let v=h();g.__bindingPointIndex=v;let y=t.createBuffer(),L=g.__size,w=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,L,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,y),y}function h(){for(let g=0;g<o;g++)if(r.indexOf(g)===-1)return r.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){let v=i[g.id],y=g.uniforms,L=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let w=0,T=y.length;w<T;w++){let D=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,C=D.length;M<C;M++){let P=D[M];if(p(P,w,M,L)===!0){let B=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],R=0;for(let N=0;N<H.length;N++){let V=H[N],ae=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,t.bufferSubData(t.UNIFORM_BUFFER,B+R,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,R),R+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,B,P.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(g,v,y,L){let w=g.value,T=v+"_"+y;if(L[T]===void 0)return typeof w=="number"||typeof w=="boolean"?L[T]=w:L[T]=w.clone(),!0;{let D=L[T];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return L[T]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function x(g){let v=g.uniforms,y=0,L=16;for(let T=0,D=v.length;T<D;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let C=0,P=M.length;C<P;C++){let B=M[C],H=Array.isArray(B.value)?B.value:[B.value];for(let R=0,N=H.length;R<N;R++){let V=H[R],ae=_(V),Y=y%L,ue=Y%ae.boundary,pe=Y+ue;y+=ue,pe!==0&&L-pe<ae.storage&&(y+=L-pe),B.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=ae.storage}}}let w=y%L;return w>0&&(y+=L-w),g.__size=y,g.__cache={},this}function _(g){let v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=48,v.storage=48):g.isMatrix4?(v.boundary=64,v.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),v}function m(g){let v=g.target;v.removeEventListener("dispose",m);let y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),t.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function c(){for(let g in i)t.deleteBuffer(i[g]);r=[],i={},s={}}return{bind:l,update:u,dispose:c}}var Qd=class{constructor(e={}){let{canvas:a=uM(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=new Uint32Array(4),_=new Int32Array(4),m=null,c=null,g=[],v=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,L=!1;this._outputColorSpace=wa;let w=0,T=0,D=null,M=-1,C=null,P=new Gt,B=new Gt,H=null,R=new $e(0),N=0,V=a.width,ae=a.height,Y=1,ue=null,pe=null,Ae=new Gt(0,0,V,ae),ke=new Gt(0,0,V,ae),Ke=!1,lt=new Ao,Je=!1,Z=!1,$=new Ot,de=new k,me=new Gt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function zt(){return D===null?Y:1}let I=n;function ut(b,U){return a.getContext(b,U)}try{let b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"180"}`),a.addEventListener("webglcontextlost",le,!1),a.addEventListener("webglcontextrestored",ye,!1),a.addEventListener("webglcontextcreationerror",se,!1),I===null){let U="webgl2";if(I=ut(U,b),I===null)throw ut(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ue,Ie,ve,mt,Se,Re,Ct,dt,A,S,z,ee,ne,J,Me,he,K,j,F,X,fe,re,ie,be;function E(){Ue=new Zw(I),Ue.init(),re=new LE(I,Ue),Ie=new Hw(I,Ue,e,re),ve=new bE(I,Ue),Ie.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),mt=new Qw(I),Se=new cE,Re=new CE(I,Ue,ve,Se,Ie,re,mt),Ct=new Gw(y),dt=new Yw(y),A=new nA(I),ie=new zw(I,A),S=new Kw(I,A,mt,ie),z=new $w(I,S,A,mt),F=new jw(I,Ie,Re),he=new Vw(Se),ee=new uE(y,Ct,dt,Ue,Ie,ie,he),ne=new IE(y,Se),J=new dE,Me=new yE(Ue),j=new Fw(y,Ct,dt,ve,z,p,l),K=new SE(y,z,Ie),be=new EE(I,mt,Ie,ve),X=new kw(I,Ue,mt),fe=new Jw(I,Ue,mt),mt.programs=ee.programs,y.capabilities=Ie,y.extensions=Ue,y.properties=Se,y.renderLists=J,y.shadowMap=K,y.state=ve,y.info=mt}E();let G=new a0(y,I);this.xr=G,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=Ue.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ue.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize(V,ae,!1))},this.getSize=function(b){return b.set(V,ae)},this.setSize=function(b,U,q=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,ae=U,a.width=Math.floor(b*Y),a.height=Math.floor(U*Y),q===!0&&(a.style.width=b+"px",a.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(V*Y,ae*Y).floor()},this.setDrawingBufferSize=function(b,U,q){V=b,ae=U,Y=q,a.width=Math.floor(b*q),a.height=Math.floor(U*q),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(Ae)},this.setViewport=function(b,U,q,W){b.isVector4?Ae.set(b.x,b.y,b.z,b.w):Ae.set(b,U,q,W),ve.viewport(P.copy(Ae).multiplyScalar(Y).round())},this.getScissor=function(b){return b.copy(ke)},this.setScissor=function(b,U,q,W){b.isVector4?ke.set(b.x,b.y,b.z,b.w):ke.set(b,U,q,W),ve.scissor(B.copy(ke).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(b){ve.setScissorTest(Ke=b)},this.setOpaqueSort=function(b){ue=b},this.setTransparentSort=function(b){pe=b},this.getClearColor=function(b){return b.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,q=!0){let W=0;if(b){let O=!1;if(D!==null){let ce=D.texture.format;O=ce===yd||ce===xd||ce===gd}if(O){let ce=D.texture.type,ge=ce===Un||ce===_s||ce===wo||ce===Eo||ce===pd||ce===md,Le=j.getClearColor(),_e=j.getClearAlpha(),Oe=Le.r,ze=Le.g,Ee=Le.b;ge?(x[0]=Oe,x[1]=ze,x[2]=Ee,x[3]=_e,I.clearBufferuiv(I.COLOR,0,x)):(_[0]=Oe,_[1]=ze,_[2]=Ee,_[3]=_e,I.clearBufferiv(I.COLOR,0,_))}else W|=I.COLOR_BUFFER_BIT}U&&(W|=I.DEPTH_BUFFER_BIT),q&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",le,!1),a.removeEventListener("webglcontextrestored",ye,!1),a.removeEventListener("webglcontextcreationerror",se,!1),j.dispose(),J.dispose(),Me.dispose(),Se.dispose(),Ct.dispose(),dt.dispose(),z.dispose(),ie.dispose(),be.dispose(),ee.dispose(),G.dispose(),G.removeEventListener("sessionstart",Ma),G.removeEventListener("sessionend",Ms),kt.stop()};function le(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let b=mt.autoReset,U=K.enabled,q=K.autoUpdate,W=K.needsUpdate,O=K.type;E(),mt.autoReset=b,K.enabled=U,K.autoUpdate=q,K.needsUpdate=W,K.type=O}function se(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){let U=b.target;U.removeEventListener("dispose",Q),Ce(U)}function Ce(b){Fe(b),Se.remove(b)}function Fe(b){let U=Se.get(b).programs;U!==void 0&&(U.forEach(function(q){ee.releaseProgram(q)}),b.isShaderMaterial&&ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,q,W,O,ce){U===null&&(U=oe);let ge=O.isMesh&&O.matrixWorld.determinant()<0,Le=Be(b,U,q,W,O);ve.setMaterial(W,ge);let _e=q.index,Oe=1;if(W.wireframe===!0){if(_e=S.getWireframeAttribute(q),_e===void 0)return;Oe=2}let ze=q.drawRange,Ee=q.attributes.position,et=ze.start*Oe,_t=(ze.start+ze.count)*Oe;ce!==null&&(et=Math.max(et,ce.start*Oe),_t=Math.min(_t,(ce.start+ce.count)*Oe)),_e!==null?(et=Math.max(et,0),_t=Math.min(_t,_e.count)):Ee!=null&&(et=Math.max(et,0),_t=Math.min(_t,Ee.count));let qt=_t-et;if(qt<0||qt===1/0)return;ie.setup(O,W,Le,q,_e);let Et,At=X;if(_e!==null&&(Et=A.get(_e),At=fe,At.setIndex(Et)),O.isMesh)W.wireframe===!0?(ve.setLineWidth(W.wireframeLinewidth*zt()),At.setMode(I.LINES)):At.setMode(I.TRIANGLES);else if(O.isLine){let De=W.linewidth;De===void 0&&(De=1),ve.setLineWidth(De*zt()),O.isLineSegments?At.setMode(I.LINES):O.isLineLoop?At.setMode(I.LINE_LOOP):At.setMode(I.LINE_STRIP)}else O.isPoints?At.setMode(I.POINTS):O.isSprite&&At.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))At.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let De=O._multiDrawStarts,Ht=O._multiDrawCounts,ft=O._multiDrawCount,Va=_e?A.get(_e).bytesPerElement:1,ur=Se.get(W).currentProgram.getUniforms();for(let Ga=0;Ga<ft;Ga++)ur.setValue(I,"_gl_DrawID",Ga),At.render(De[Ga]/Va,Ht[Ga])}else if(O.isInstancedMesh)At.renderInstances(et,qt,O.count);else if(q.isInstancedBufferGeometry){let De=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ht=Math.min(q.instanceCount,De);At.renderInstances(et,qt,Ht)}else At.render(et,qt)};function vt(b,U,q){b.transparent===!0&&b.side===Zn&&b.forceSinglePass===!1?(b.side=Ia,b.needsUpdate=!0,Ye(b,U,q),b.side=Ci,b.needsUpdate=!0,Ye(b,U,q),b.side=Zn):Ye(b,U,q)}this.compile=function(b,U,q=null){q===null&&(q=b),c=Me.get(q),c.init(U),v.push(c),q.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(c.pushLight(O),O.castShadow&&c.pushShadow(O))}),b!==q&&b.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(c.pushLight(O),O.castShadow&&c.pushShadow(O))}),c.setupLights();let W=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ce=O.material;if(ce)if(Array.isArray(ce))for(let ge=0;ge<ce.length;ge++){let Le=ce[ge];vt(Le,q,O),W.add(Le)}else vt(ce,q,O),W.add(ce)}),c=v.pop(),W},this.compileAsync=function(b,U,q=null){let W=this.compile(b,U,q);return new Promise(O=>{function ce(){if(W.forEach(function(ge){Se.get(ge).currentProgram.isReady()&&W.delete(ge)}),W.size===0){O(b);return}setTimeout(ce,10)}Ue.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let it=null;function ka(b){it&&it(b)}function Ma(){kt.stop()}function Ms(){kt.start()}let kt=new NM;kt.setAnimationLoop(ka),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(b){it=b,G.setAnimationLoop(b),b===null?kt.stop():kt.start()},G.addEventListener("sessionstart",Ma),G.addEventListener("sessionend",Ms),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(U),U=G.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,U,D),c=Me.get(b,v.length),c.init(U),v.push(c),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),lt.setFromProjectionMatrix($,In,U.reversedDepth),Z=this.localClippingEnabled,Je=he.init(this.clippingPlanes,Z),m=J.get(b,g.length),m.init(),g.push(m),G.enabled===!0&&G.isPresenting===!0){let ce=y.xr.getDepthSensingMesh();ce!==null&&we(ce,U,-1/0,y.sortObjects)}we(b,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ue,pe),Ge=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ge&&j.addToRenderList(m,b),this.info.render.frame++,Je===!0&&he.beginShadows();let q=c.state.shadowsArray;K.render(q,b,U),Je===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,O=m.transmissive;if(c.setupLights(),U.isArrayCamera){let ce=U.cameras;if(O.length>0)for(let ge=0,Le=ce.length;ge<Le;ge++){let _e=ce[ge];Lt(W,O,b,_e)}Ge&&j.render(b);for(let ge=0,Le=ce.length;ge<Le;ge++){let _e=ce[ge];qe(m,b,_e,_e.viewport)}}else O.length>0&&Lt(W,O,b,U),Ge&&j.render(b),qe(m,b,U);D!==null&&T===0&&(Re.updateMultisampleRenderTarget(D),Re.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(y,b,U),ie.resetDefaultState(),M=-1,C=null,v.pop(),v.length>0?(c=v[v.length-1],Je===!0&&he.setGlobalState(y.clippingPlanes,c.state.camera)):c=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function we(b,U,q,W){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)c.pushLight(b),b.castShadow&&c.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||lt.intersectsSprite(b)){W&&me.setFromMatrixPosition(b.matrixWorld).applyMatrix4($);let ge=z.update(b),Le=b.material;Le.visible&&m.push(b,ge,Le,q,me.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||lt.intersectsObject(b))){let ge=z.update(b),Le=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),me.copy(b.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),me.copy(ge.boundingSphere.center)),me.applyMatrix4(b.matrixWorld).applyMatrix4($)),Array.isArray(Le)){let _e=ge.groups;for(let Oe=0,ze=_e.length;Oe<ze;Oe++){let Ee=_e[Oe],et=Le[Ee.materialIndex];et&&et.visible&&m.push(b,ge,et,q,me.z,Ee)}}else Le.visible&&m.push(b,ge,Le,q,me.z,null)}}let ce=b.children;for(let ge=0,Le=ce.length;ge<Le;ge++)we(ce[ge],U,q,W)}function qe(b,U,q,W){let O=b.opaque,ce=b.transmissive,ge=b.transparent;c.setupLightsView(q),Je===!0&&he.setGlobalState(y.clippingPlanes,q),W&&ve.viewport(P.copy(W)),O.length>0&&He(O,U,q),ce.length>0&&He(ce,U,q),ge.length>0&&He(ge,U,q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Lt(b,U,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[W.id]===void 0&&(c.state.transmissionRenderTarget[W.id]=new Wn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Io:Un,minFilter:vs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ce=c.state.transmissionRenderTarget[W.id],ge=W.viewport||P;ce.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);let Le=y.getRenderTarget(),_e=y.getActiveCubeFace(),Oe=y.getActiveMipmapLevel();y.setRenderTarget(ce),y.getClearColor(R),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),Ge&&j.render(q);let ze=y.toneMapping;y.toneMapping=wi;let Ee=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),c.setupLightsView(W),Je===!0&&he.setGlobalState(y.clippingPlanes,W),He(b,q,W),Re.updateMultisampleRenderTarget(ce),Re.updateRenderTargetMipmap(ce),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let _t=0,qt=U.length;_t<qt;_t++){let Et=U[_t],At=Et.object,De=Et.geometry,Ht=Et.material,ft=Et.group;if(Ht.side===Zn&&At.layers.test(W.layers)){let Va=Ht.side;Ht.side=Ia,Ht.needsUpdate=!0,ct(At,q,W,De,Ht,ft),Ht.side=Va,Ht.needsUpdate=!0,et=!0}}et===!0&&(Re.updateMultisampleRenderTarget(ce),Re.updateRenderTargetMipmap(ce))}y.setRenderTarget(Le,_e,Oe),y.setClearColor(R,N),Ee!==void 0&&(W.viewport=Ee),y.toneMapping=ze}function He(b,U,q){let W=U.isScene===!0?U.overrideMaterial:null;for(let O=0,ce=b.length;O<ce;O++){let ge=b[O],Le=ge.object,_e=ge.geometry,Oe=ge.group,ze=ge.material;ze.allowOverride===!0&&W!==null&&(ze=W),Le.layers.test(q.layers)&&ct(Le,U,q,_e,ze,Oe)}}function ct(b,U,q,W,O,ce){b.onBeforeRender(y,U,q,W,O,ce),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(y,U,q,W,b,ce),O.transparent===!0&&O.side===Zn&&O.forceSinglePass===!1?(O.side=Ia,O.needsUpdate=!0,y.renderBufferDirect(q,U,W,O,b,ce),O.side=Ci,O.needsUpdate=!0,y.renderBufferDirect(q,U,W,O,b,ce),O.side=Zn):y.renderBufferDirect(q,U,W,O,b,ce),b.onAfterRender(y,U,q,W,O,ce)}function Ye(b,U,q){U.isScene!==!0&&(U=oe);let W=Se.get(b),O=c.state.lights,ce=c.state.shadowsArray,ge=O.state.version,Le=ee.getParameters(b,O.state,ce,U,q),_e=ee.getProgramCacheKey(Le),Oe=W.programs;W.environment=b.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(b.isMeshStandardMaterial?dt:Ct).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Oe===void 0&&(b.addEventListener("dispose",Q),Oe=new Map,W.programs=Oe);let ze=Oe.get(_e);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===ge)return Pe(b,Le),ze}else Le.uniforms=ee.getUniforms(b),b.onBeforeCompile(Le,y),ze=ee.acquireProgram(Le,_e),Oe.set(_e,ze),W.uniforms=Le.uniforms;let Ee=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=he.uniform),Pe(b,Le),W.needsLights=ga(b),W.lightsStateVersion=ge,W.needsLights&&(Ee.ambientLightColor.value=O.state.ambient,Ee.lightProbe.value=O.state.probe,Ee.directionalLights.value=O.state.directional,Ee.directionalLightShadows.value=O.state.directionalShadow,Ee.spotLights.value=O.state.spot,Ee.spotLightShadows.value=O.state.spotShadow,Ee.rectAreaLights.value=O.state.rectArea,Ee.ltc_1.value=O.state.rectAreaLTC1,Ee.ltc_2.value=O.state.rectAreaLTC2,Ee.pointLights.value=O.state.point,Ee.pointLightShadows.value=O.state.pointShadow,Ee.hemisphereLights.value=O.state.hemi,Ee.directionalShadowMap.value=O.state.directionalShadowMap,Ee.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ee.spotShadowMap.value=O.state.spotShadowMap,Ee.spotLightMatrix.value=O.state.spotLightMatrix,Ee.spotLightMap.value=O.state.spotLightMap,Ee.pointShadowMap.value=O.state.pointShadowMap,Ee.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=ze,W.uniformsList=null,ze}function rt(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Bo.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Pe(b,U){let q=Se.get(b);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Be(b,U,q,W,O){U.isScene!==!0&&(U=oe),Re.resetTextureUnits();let ce=U.fog,ge=W.isMeshStandardMaterial?U.environment:null,Le=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:js,_e=(W.isMeshStandardMaterial?dt:Ct).get(W.envMap||ge),Oe=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ze=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!q.morphAttributes.position,et=!!q.morphAttributes.normal,_t=!!q.morphAttributes.color,qt=wi;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(qt=y.toneMapping);let Et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,At=Et!==void 0?Et.length:0,De=Se.get(W),Ht=c.state.lights;if(Je===!0&&(Z===!0||b!==C)){let ba=b===C&&W.id===M;he.setState(W,b,ba)}let ft=!1;W.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Ht.state.version||De.outputColorSpace!==Le||O.isBatchedMesh&&De.batching===!1||!O.isBatchedMesh&&De.batching===!0||O.isBatchedMesh&&De.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&De.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&De.instancing===!1||!O.isInstancedMesh&&De.instancing===!0||O.isSkinnedMesh&&De.skinning===!1||!O.isSkinnedMesh&&De.skinning===!0||O.isInstancedMesh&&De.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&De.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&De.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&De.instancingMorph===!1&&O.morphTexture!==null||De.envMap!==_e||W.fog===!0&&De.fog!==ce||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==he.numPlanes||De.numIntersection!==he.numIntersection)||De.vertexAlphas!==Oe||De.vertexTangents!==ze||De.morphTargets!==Ee||De.morphNormals!==et||De.morphColors!==_t||De.toneMapping!==qt||De.morphTargetsCount!==At)&&(ft=!0):(ft=!0,De.__version=W.version);let Va=De.currentProgram;ft===!0&&(Va=Ye(W,U,O));let ur=!1,Ga=!1,No=!1,Vt=Va.getUniforms(),rn=De.uniforms;if(ve.useProgram(Va.program)&&(ur=!0,Ga=!0,No=!0),W.id!==M&&(M=W.id,Ga=!0),ur||C!==b){ve.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Vt.setValue(I,"projectionMatrix",b.projectionMatrix),Vt.setValue(I,"viewMatrix",b.matrixWorldInverse);let Ea=Vt.map.cameraPosition;Ea!==void 0&&Ea.setValue(I,de.setFromMatrixPosition(b.matrixWorld)),Ie.logarithmicDepthBuffer&&Vt.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Vt.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),C!==b&&(C=b,Ga=!0,No=!0)}if(O.isSkinnedMesh){Vt.setOptional(I,O,"bindMatrix"),Vt.setOptional(I,O,"bindMatrixInverse");let ba=O.skeleton;ba&&(ba.boneTexture===null&&ba.computeBoneTexture(),Vt.setValue(I,"boneTexture",ba.boneTexture,Re))}O.isBatchedMesh&&(Vt.setOptional(I,O,"batchingTexture"),Vt.setValue(I,"batchingTexture",O._matricesTexture,Re),Vt.setOptional(I,O,"batchingIdTexture"),Vt.setValue(I,"batchingIdTexture",O._indirectTexture,Re),Vt.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&Vt.setValue(I,"batchingColorTexture",O._colorsTexture,Re));let on=q.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&F.update(O,q,Va),(Ga||De.receiveShadow!==O.receiveShadow)&&(De.receiveShadow=O.receiveShadow,Vt.setValue(I,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(rn.envMap.value=_e,rn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),Ga&&(Vt.setValue(I,"toneMappingExposure",y.toneMappingExposure),De.needsLights&&wt(rn,No),ce&&W.fog===!0&&ne.refreshFogUniforms(rn,ce),ne.refreshMaterialUniforms(rn,W,Y,ae,c.state.transmissionRenderTarget[b.id]),Bo.upload(I,rt(De),rn,Re)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Bo.upload(I,rt(De),rn,Re),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Vt.setValue(I,"center",O.center),Vt.setValue(I,"modelViewMatrix",O.modelViewMatrix),Vt.setValue(I,"normalMatrix",O.normalMatrix),Vt.setValue(I,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let ba=W.uniformsGroups;for(let Ea=0,th=ba.length;Ea<th;Ea++){let bs=ba[Ea];be.update(bs,Va),be.bind(bs,Va)}}return Va}function wt(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function ga(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,U,q){let W=Se.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Se.get(b.texture).__webglTexture=U,Se.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let q=Se.get(b);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0};let Ei=I.createFramebuffer();this.setRenderTarget=function(b,U=0,q=0){D=b,w=U,T=q;let W=!0,O=null,ce=!1,ge=!1;if(b){let _e=Se.get(b);if(_e.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(_e.__webglFramebuffer===void 0)Re.setupRenderTarget(b);else if(_e.__hasExternalTextures)Re.rebindTextures(b,Se.get(b.texture).__webglTexture,Se.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ee=b.depthTexture;if(_e.__boundDepthTexture!==Ee){if(Ee!==null&&Se.has(Ee)&&(b.width!==Ee.image.width||b.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(b)}}let Oe=b.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ge=!0);let ze=Se.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?O=ze[U][q]:O=ze[U],ce=!0):b.samples>0&&Re.useMultisampledRTT(b)===!1?O=Se.get(b).__webglMultisampledFramebuffer:Array.isArray(ze)?O=ze[q]:O=ze,P.copy(b.viewport),B.copy(b.scissor),H=b.scissorTest}else P.copy(Ae).multiplyScalar(Y).floor(),B.copy(ke).multiplyScalar(Y).floor(),H=Ke;if(q!==0&&(O=Ei),ve.bindFramebuffer(I.FRAMEBUFFER,O)&&W&&ve.drawBuffers(b,O),ve.viewport(P),ve.scissor(B),ve.setScissorTest(H),ce){let _e=Se.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,q)}else if(ge){let _e=U;for(let Oe=0;Oe<b.textures.length;Oe++){let ze=Se.get(b.textures[Oe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Oe,ze.__webglTexture,q,_e)}}else if(b!==null&&q!==0){let _e=Se.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_e.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(b,U,q,W,O,ce,ge,Le=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){ve.bindFramebuffer(I.FRAMEBUFFER,_e);try{let Oe=b.textures[Le],ze=Oe.format,Ee=Oe.type;if(!Ie.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-W&&q>=0&&q<=b.height-O&&(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le),I.readPixels(U,q,W,O,re.convert(ze),re.convert(Ee),ce))}finally{let Oe=D!==null?Se.get(D).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(b,U,q,W,O,ce,ge,Le=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e)if(U>=0&&U<=b.width-W&&q>=0&&q<=b.height-O){ve.bindFramebuffer(I.FRAMEBUFFER,_e);let Oe=b.textures[Le],ze=Oe.format,Ee=Oe.type;if(!Ie.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,et),I.bufferData(I.PIXEL_PACK_BUFFER,ce.byteLength,I.STREAM_READ),b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le),I.readPixels(U,q,W,O,re.convert(ze),re.convert(Ee),0);let _t=D!==null?Se.get(D).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,_t);let qt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await cM(I,qt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,et),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ce),I.deleteBuffer(et),I.deleteSync(qt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,q=0){let W=Math.pow(2,-q),O=Math.floor(b.image.width*W),ce=Math.floor(b.image.height*W),ge=U!==null?U.x:0,Le=U!==null?U.y:0;Re.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,ge,Le,O,ce),ve.unbindTexture()};let Ha=I.createFramebuffer(),Yt=I.createFramebuffer();this.copyTextureToTexture=function(b,U,q=null,W=null,O=0,ce=null){ce===null&&(O!==0?(Mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=O,O=0):ce=0);let ge,Le,_e,Oe,ze,Ee,et,_t,qt,Et=b.isCompressedTexture?b.mipmaps[ce]:b.image;if(q!==null)ge=q.max.x-q.min.x,Le=q.max.y-q.min.y,_e=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,ze=q.min.y,Ee=q.isBox3?q.min.z:0;else{let on=Math.pow(2,-O);ge=Math.floor(Et.width*on),Le=Math.floor(Et.height*on),b.isDataArrayTexture?_e=Et.depth:b.isData3DTexture?_e=Math.floor(Et.depth*on):_e=1,Oe=0,ze=0,Ee=0}W!==null?(et=W.x,_t=W.y,qt=W.z):(et=0,_t=0,qt=0);let At=re.convert(U.format),De=re.convert(U.type),Ht;U.isData3DTexture?(Re.setTexture3D(U,0),Ht=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Re.setTexture2DArray(U,0),Ht=I.TEXTURE_2D_ARRAY):(Re.setTexture2D(U,0),Ht=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let ft=I.getParameter(I.UNPACK_ROW_LENGTH),Va=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ur=I.getParameter(I.UNPACK_SKIP_PIXELS),Ga=I.getParameter(I.UNPACK_SKIP_ROWS),No=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Et.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Oe),I.pixelStorei(I.UNPACK_SKIP_ROWS,ze),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ee);let Vt=b.isDataArrayTexture||b.isData3DTexture,rn=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let on=Se.get(b),ba=Se.get(U),Ea=Se.get(on.__renderTarget),th=Se.get(ba.__renderTarget);ve.bindFramebuffer(I.READ_FRAMEBUFFER,Ea.__webglFramebuffer),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,th.__webglFramebuffer);for(let bs=0;bs<_e;bs++)Vt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(b).__webglTexture,O,Ee+bs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(U).__webglTexture,ce,qt+bs)),I.blitFramebuffer(Oe,ze,ge,Le,et,_t,ge,Le,I.DEPTH_BUFFER_BIT,I.NEAREST);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||Se.has(b)){let on=Se.get(b),ba=Se.get(U);ve.bindFramebuffer(I.READ_FRAMEBUFFER,Ha),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yt);for(let Ea=0;Ea<_e;Ea++)Vt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,on.__webglTexture,O,Ee+Ea):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,on.__webglTexture,O),rn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ba.__webglTexture,ce,qt+Ea):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ba.__webglTexture,ce),O!==0?I.blitFramebuffer(Oe,ze,ge,Le,et,_t,ge,Le,I.COLOR_BUFFER_BIT,I.NEAREST):rn?I.copyTexSubImage3D(Ht,ce,et,_t,qt+Ea,Oe,ze,ge,Le):I.copyTexSubImage2D(Ht,ce,et,_t,Oe,ze,ge,Le);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else rn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Ht,ce,et,_t,qt,ge,Le,_e,At,De,Et.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Ht,ce,et,_t,qt,ge,Le,_e,At,Et.data):I.texSubImage3D(Ht,ce,et,_t,qt,ge,Le,_e,At,De,Et):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ce,et,_t,ge,Le,At,De,Et.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ce,et,_t,Et.width,Et.height,At,Et.data):I.texSubImage2D(I.TEXTURE_2D,ce,et,_t,ge,Le,At,De,Et);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Va),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ur),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ga),I.pixelStorei(I.UNPACK_SKIP_IMAGES,No),ce===0&&U.generateMipmaps&&I.generateMipmap(Ht),ve.unbindTexture()},this.initRenderTarget=function(b){Se.get(b).__webglFramebuffer===void 0&&Re.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Re.setTextureCube(b,0):b.isData3DTexture?Re.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Re.setTexture2DArray(b,0):Re.setTexture2D(b,0),ve.unbindTexture()},this.resetState=function(){w=0,T=0,D=null,ve.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),a.unpackColorSpace=ot._getUnpackColorSpace()}};var Pu=new k;function Mn(t,e,a,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Pu.copy(e),Pu[n]=0,Pu.normalize();let u=.5*r/(r+o),f=1-Pu.angleTo(t)/l;return Math.sign(Pu[a])===1?f*u:o/(r+o)+u+u*(1-f)}var $d=class t extends Xn{constructor(e=1,a=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,a/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:a,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,u=new k,f=new k(e,a,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,x=h.length/6,_=new k,m=.5/r;for(let c=0,g=0;c<h.length;c+=3,g+=2)switch(l.fromArray(h,c),u.copy(l),u.x-=Math.sign(u.x)*m,u.y-=Math.sign(u.y)*m,u.z-=Math.sign(u.z)*m,u.normalize(),h[c+0]=f.x*Math.sign(l.x)+u.x*s,h[c+1]=f.y*Math.sign(l.y)+u.y*s,h[c+2]=f.z*Math.sign(l.z)+u.z*s,d[c+0]=u.x,d[c+1]=u.y,d[c+2]=u.z,Math.floor(c/x)){case 0:_.set(1,0,0),p[g+0]=Mn(_,u,"z","y",s,n),p[g+1]=1-Mn(_,u,"y","z",s,a);break;case 1:_.set(-1,0,0),p[g+0]=1-Mn(_,u,"z","y",s,n),p[g+1]=1-Mn(_,u,"y","z",s,a);break;case 2:_.set(0,1,0),p[g+0]=1-Mn(_,u,"x","z",s,e),p[g+1]=Mn(_,u,"z","x",s,n);break;case 3:_.set(0,-1,0),p[g+0]=1-Mn(_,u,"x","z",s,e),p[g+1]=1-Mn(_,u,"z","x",s,n);break;case 4:_.set(0,0,1),p[g+0]=1-Mn(_,u,"x","y",s,e),p[g+1]=1-Mn(_,u,"y","x",s,a);break;case 5:_.set(0,0,-1),p[g+0]=Mn(_,u,"x","y",s,e),p[g+1]=1-Mn(_,u,"y","x",s,a);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}};function VM(t,e=!1){let a=["slitter","mini","stationery"].includes(t),n=t==="mini",i=t==="core",s=t==="doctor",r=["coating","online","offline"].includes(t),o=["roto","online","offline"].includes(t),l=t==="bandage",u=t==="table",f=t==="cover",h=["slitter","stationery","bandage","cover","offline"].includes(t),d=h?"#098594":i?"#144477":"#105bc9",p=h?"#06546a":"#093777",x=new qn,_=(K,j=.25,F=.38)=>new Su({color:K,metalness:j,roughness:F}),m=_("#163459"),c=_(d,.35,.27),g=_(p),v=_("#202f43"),y=_("#b6c6d8",.83,.21),L=_("#e1ebf5",.7,.24),w=_("#0c1827"),T=_("#efa326",.27,.23),D=_("#ffbc47",.25,.24),M=_("#fff0d4"),C=_("#ea3d31"),P=_("#f7fcff"),B=new $s({color:"#ffb438"});function H(K,j,F,X,fe,re=x){let ie=new ca(K,j);return ie.position.set(F,X,fe),re.add(ie),ie}function R(K,j,F,X,fe,re,ie,be=x,E=.033){return H(E&&!e?new $d(K,j,F,1,Math.min(E,K/4,j/4,F/4)):new Xn(K,j,F),ie,X,fe,re,be)}function N(K,j,F,X,fe,re,ie=x,be=56){let E=H(new xu(K,K,j,e?Math.min(32,be):be),re,F,X,fe,ie);return E.rotation.x=Math.PI/2,E}function V(K,j,F,X=x){let fe=new qn;return X.add(fe),fe.position.set(K,j,F),fe}function ae(K,j,F,X=.043,fe=x){N(X,.045,K,j,F,L,fe,6)}let Y=_("#ff721b"),ue=_("#e7edf2"),pe=_("#b7e3f4",.36),Ae=_("#e3f4ff"),ke=_("#bb7542"),Ke=_("#ef3839"),lt=_("#008fea"),Je=_("#ffe9bc"),Z=n?2.75:s?2.95:i?4.16:r?5.56:l?4.65:4.14,$=i?1.27:s?1.17:n?1.15:t==="stationery"?1.45:1.72,de=s?.76:2*$-.78,me=$-.17,oe=n?1.34:s?1.24:i?1.45:1.04,Ge=[],zt=n?.69:s?.75:1.03,I=Z-(n?.8:s?.91:1.07),ut=i||t==="stationery"||t==="slitter"?ue:c;function Ue(K,j,F,X,fe,re){R(K,j,.055,F,X,fe,re);for(let ie of[-1,1])for(let be of[-1,1])ae(F+ie*(K/2-.077),X+be*(j/2-.075),fe+.036,.025)}function Ie(K,j,F,X=1.06){R(X,1.05,.29,K,j,F-.14,ue),Ue(X-.08,.96,K,j,F+.019,Y),R(X-.29,.41,.06,K,j+.125,F+.06,w),R(X-.37,.294,.014,K,j+.127,F+.1,m);for(let fe=0;fe<3;fe++)R((X-.5)*(.93-.21*fe),.031,.02,K-(X-.5)*.105*fe,j+.21-.08*fe,F+.115,fe===0?B:pe);for(let[fe,re]of[w,B,C].entries())N(.092,.07,K+.225*(fe-1),j-.234,F+.09,v),N(.064,.084,K+.225*(fe-1),j-.234,F+.12,re)}function ve(K,j,F,X=.22){N(X,.105,K,j,F,m),N(X*.77,.17,K,j,F,y),N(X*.54,.22,K,j,F,v),ae(K,j,F+.12,X*.31)}function mt(K,j,F,X=.39,fe=ut){if(R(X,j-oe+.24,.21,K,(oe+j+.24)/2,F,fe),R(X+.14,.11,.33,K,oe+.06,F,g),ve(K,j,F+Math.sign(F)*.11,Math.min(.205,X*.5)),F>0)for(let re of[-1,1])ae(K+re*X*.29,oe+.22,F+.11,.037)}let Se=n?2:r?6:s?3:4;for(let K=0;K<=Se;K++)for(let j of[-1,1]){let F=(Z-.27)*(2*K/Se-1),X=j*($-.22);R(.37,.13,.36,F,.08,X,w),R(.23,.22,.23,F,.22,X,y),(r||l||u)&&R(.24,oe-.26,.24,F,oe/2+.13,X,c)}if(R(2*Z,.155,2*$,0,.33,0,g),r||l||u){for(let K of[-1,1])R(2*Z,.17,.22,0,oe-.16,K*($-.22),g);R(2.18,oe-.47,$*1.65,-Z+1.39,(oe+.32)/2,0,c)}else{R(2*Z-.11,oe-.43,2*$-.09,0,(oe+.31)/2,0,c);let K=(2*Z-.2)/Se;for(let j=0;j<Se;j++){let F=(j+.5-Se/2)*K;Ue(K-.047,oe-.55,F,(oe+.31)/2,$-.02,j===0&&i?ue:c);for(let X=-1;X<=1;X++)R(.47*K,.032,.023,F,(oe+.31)/2+.08*X,$+.017,m,x,0);(j===0&&a||j===Se-1)&&R(.21,.055,.05,F+.37*K,oe-.304,$+.057,y)}}R(Z*2,.133,2*$,0,oe-.067,0,y),R(Z*2-.08,.055,2*$-.08,0,oe+.013,0,g);let Re=[];function Ct(K,j,F,X=y,fe=-1,re=de+.22){let ie=V(K,j,0);N(F,re,0,0,0,X,ie);for(let be of[-1,1])N(.079,me-re/2+.21,0,0,be*((me+re/2+.2)/2),L,ie);for(let be of[-1,1])R(.034,.011,re,0,F*be,0,X===y?L:M,ie,0);return Ge.push(be=>{ie.rotation.z=be*zt/F*fe}),ie}function dt(K,j,F,X=y,fe=-1){let re=Ct(K,j,F,X,fe);for(let ie of[-1,1])mt(K,j,ie*me,Math.min(.41,1.7*F+.07));return re}function A(K,j,F,X){let fe=V(K,j,F);H(new _u(X,.039,8,36),v,0,0,0,fe);for(let re=0;re<3;re++)R(.043,X*2,.046,0,0,0,y,fe).rotation.z=re*Math.PI/3;N(.08,.29,0,0,-.09,L,fe),N(.051,.26,0,X,.12,w,fe)}if(i){let K=oe+1.02,j=V(0,K,0);j.rotation.y=Math.PI/2;for(let E of[-1,1]){let G=E*3.45;R(1.04,1.84,1.93,G,oe+.93,0,E===1?ue:c),R(1.09,.1,2,G,oe+1.9,0,y),R(.27,1.35,.29,G,oe+2.28,-.53,y),R(.34,.25,1.29,G,oe+2.97,-.12,c),N(.16,.78,0,0,G*.87,v,j)}Ie(-3.45,K,.985,.96),A(3.45,K,1.2,.36),N(.227,6.88,0,0,0,y,j);let F=10,X=.481,fe=[];for(let E=0;E<F;E++){let G=V(0,0,0,j);fe.push(G),N(.492,X,0,0,0,ke,G);for(let le of[-1,1])N(.486,.001,0,0,le*X*.499,Je,G),N(.38,.001,0,0,le*X*.5,_("#784829"),G),N(.324,.001,0,0,le*X*.501,v,G);R(.043,.013,X,0,.49,0,Je,G,0)}let re=V(0,1.35,0,j);N(.112,6.95,0,0,0,v,re);for(let E=1;E<F;E++){let G=(E-F/2)*X;N(.48,.034,0,0,G,L,re),N(.411,.05,0,0,G,y,re),N(.216,.14,0,0,G,m,re),R(.091,.013,.048,0,.479,G,w,re,0);for(let le=0;le<4;le++)N(.034,.051,Math.cos(le*1.57)*.29,Math.sin(le*1.57)*.29,G,v,re)}R(7.3,.19,.36,0,oe+3.07,-.13,c);let ie=[-1,1].map(E=>R(.166,.86,.16,3.37*E,oe+2.48,0,y)),be=E=>{let G=Math.min(1,Math.max(0,E));return G*G*(3-2*G)};Ge.push((E,G)=>{let le=be((G-.13)/.32)-be((G-.55)/.19);re.position.y=1.35-.555*le,re.rotation.z=E*2.36,ie.forEach(ye=>{ye.scale.y=(2.04-re.position.y)/.86,ye.position.y=K+(2.04+re.position.y)/2}),fe.forEach((ye,se)=>{ye.rotation.z=-Math.min(E,17)*2.3,ye.position.z=(se-(F-1)/2)*(X+.115*be((G-.75)/.22))})}),Re.push([-2.06,K,0],[0,K+1,0],[1.65,K,0])}else{let it=function(we,qe,Lt=!1){s||mt(we,qe,-me,n?.48:.65,ut),N(.107,me*2+.43,we,qe,0,y);for(let He of[-1,1]){let ct=He*(de*.5+.04);N(ie*.94,.064,we,qe,ct,M),N(ie*.78,.085,we,qe,ct,ke),N(.112,.128,we,qe,ct,m)}s||(N(.252,.36,we,qe,-me-.273,g),N(.183,.11,we,qe,-me-.495,y),!Lt&&a&&(R(.22,qe-oe+.12,.155,we,(qe+oe+.12)/2,me,ut),ve(we,qe,me+.07,.148)))},ka=function(we,qe,Lt,He,ct,Ye){let rt=V(we,qe,Lt);N(1,He,0,0,0,Ye,rt,60);let Pe=l||K||s?pe:M;for(let Be=0;Be<4;Be++){let wt=Be*Math.PI/2;R(.045,.012,He*.96,Math.sin(wt),Math.cos(wt),0,Pe,rt,0).rotation.z=-wt}for(let Be of[1,-1]){let wt=Be*(He/2+.0016);for(let ga of[.56,.79,.96])H(new vu(ga,ga+.014,42),Pe,0,0,wt,rt).rotation.y=Be<0?Math.PI:0;R(.035,.71,.006,0,.589,wt,Pe,rt,0),a&&ct&&(N(ie*.92,.008,we,qe,Lt+wt,ke),N(ie*.76,.012,we,qe,Lt+wt,ue),N(.104,.018,we,qe,Lt+wt,v))}Ge.push((Be,wt)=>{let ga=ct?Fe(wt):Ce(wt);rt.scale.set(ga,ga,1),rt.rotation.z=-2*Be*zt/(ga+(ct?ie:re))})},kt=function(we,qe,Lt,He="",ct=0,Ye=de,rt=0){let Pe=V(0,0,ct);R(1,.018,Ye,.5,0,0,Lt,Pe,0);let Be=qe[0]-we[0],wt=qe[1]-we[1],ga=He==="gauze"?.123:He?.54:.649,Ei=Math.ceil(Math.hypot(Be,wt)/ga)+2,Ha=[];for(let Yt=0;Yt<Ei;Yt++){let b=V(0,.015,0,Pe);if(Ha.push(b),He==="table"){R(.113,.012,Ye*.997,0,0,0,C,b,0);for(let U=-2;U<=2;U++)R(.105,.014,.106,0,.01,U*Ye*.19,P,b,0).rotation.y=.785}else if(He==="red"||He==="duo")for(let U=-2;U<=2;U++)R(.155,.014,Ye*.12,-.05,0,U*Ye*.19,Ke,b,0),R(.065,.015,Ye*.12,.067,0,U*Ye*.19,He==="duo"?lt:M,b,0);else R(He===""?.033:.012,.009,Ye*.96,0,0,0,l||K||s?pe:P,b,0)}if(He==="gauze")for(let Yt=-6;Yt<=6;Yt++)R(1,.009,.008,.5,.014,Yt*Ye/14,pe,Pe,0);Ge.push((Yt,b)=>{let U=typeof we[2]=="number"?we[2]:we[2](b),q=typeof qe[2]=="number"?qe[2]:qe[2](b),W=Math.atan2(wt,Be)+Math.asin((q-U)/Math.hypot(Be,wt)),O=Math.sqrt(Be*Be+wt*wt-(q-U)**2);Pe.position.set(we[0]-U*Math.sin(W),we[1]+U*Math.cos(W),ct),Pe.rotation.z=W,Pe.scale.x=O;let ce=(Yt*zt+ga*500-rt)%ga;Ha.forEach((ge,Le)=>{let _e=ce+Le*ga;ge.position.x=_e/O,ge.scale.x=1/O,ge.visible=_e>(He?.08:.014)&&_e<O-(He?.08:.014)})})};var ne=it,J=ka,Me=kt;let K=t==="stationery",j={slitter:10,mini:6,stationery:14}[t]||1,F=de/j,X=u?Je:l||s?P:K?Ae:f?Y:r||o?pe:D,fe=r?M:X,re=n?.686:s?.786:l?.86:.969,ie=n?.197:K?.151:s?.231:.293,be=a?n?.48:K?.432:.68:re,E=oe+re+.148,G=E+re*.87,le=oe+be+.144,ye=le+2*be+.127,se=n?-.13:-.31,Q=n?.142:.206,Ce=we=>Math.sqrt(re*re-(re*re-ie*ie)*we),Fe=we=>Math.sqrt(ie*ie+(be*be-ie*ie)*we),vt=a?2:1;if(s)R(2*Z-.13,2.95,.57,0,oe+1.47,-.71,c),Ue(5.42,2.67,0,oe+1.49,-.39,g),Ie(0,oe+.746,.03,1.42);else{let we=r?-Z+.67:Z-.61;i===!1&&a&&(we=-Z+.65);let qe=oe+(n?1.05:1.19);R(1.1,qe-oe+.51,.43,we,(qe+oe+.51)/2,-me,c),Ie(we,qe,-me+.23);let Lt=r?-Z+1.72:a?-Z+1.09:Z-1.08;R(1.23,1.1,.34,Lt,oe-.039,$+.07,g),Ie(Lt,oe-.028,$+.255),R(.083,.84,.09,we,qe+.895,-me,y);for(let He=0;He<3;He++)R(.137,.155,.143,we,qe+1.15+He*.16,-me,He===2?B:He===1?D:C)}it(-I,E,!0),ka(-I,E,0,de,!1,X);for(let we=0;we<vt;we++)it(I,a?we?ye:le:E);for(let we=0;we<j;we++)ka(I,a?we%2?ye:le:E,(we+.5-j/2)*F,F*(a?.939:1),!0,we%2&&a&&!K?T:fe);let Ma=[-I,E,Ce],Ms=[I,E,Fe];if(a){let we=n?-.98:-1.79;dt(we,G-Q,Q),dt(se,G-Q,Q,v);let qe=Ct(se,G+Q*1.22,.071,y,1);for(let Pe of[-1,1])ve(se,G+Q*1.22,Pe*(me+.09),.135);for(let Pe=1;Pe<j;Pe++){let Be=(Pe-j/2)*F;N(Q*1.26,.021,0,0,Be,L,qe),N(Q*.821,.055,0,0,Be,m,qe),N(.02,.063,0,.076,Be,ue,qe,8)}for(let Pe of[-1,1]){let Be=G+Q*2.9;R(.24,Be-oe,.16,se,(Be+oe)/2,Pe*me,g),ae(se,Be-.071,Pe*(me+.09))}let Lt=G+Q*2.91;R(.27,.09,2*me+.14,se,Lt,0,g);for(let Pe=0;Pe<10;Pe++)R(.21,.01,de/21,se,Lt+.05,0+(Pe-4.5)*de/10,D,x,0).rotation.y=-.3;let He=[we,G-Q,Q],ct=[se,G-Q,Q];kt(Ma,He,X),kt(He,ct,X,"",0,de,I+we);let Ye=n?.79:1.33,rt=[[Ye,G-(n?.48:.79)-Q,Q],[Ye,G+(n?.42:.58)-Q,Q]];for(let[Pe,Be]of rt)dt(Pe,Be,Q);for(let Pe=0;Pe<j;Pe++){let Be=(Pe+.5-j/2)*F,wt=Pe%2&&!K?T:X;kt([se,G,0],rt[Pe%2],wt,"",Be,F*.917,I+se),kt(rt[Pe%2],[I,Pe%2?ye:le,Fe],wt,"",Be,F*.917,I+Ye)}Re.push([-I,E,0],[se,G,0],[I,(le+ye)/2,0])}else if(s){Ct(0,G+.18,.276,L,-1,.89),ve(0,G+.18,.5,.179);let we=[0,G+.18,.28];kt(Ma,we,X),kt(we,Ms,X,"",0,de,I),Re.push([-I,E,0],[0,G,0],[I,E,0])}else if(r||o){let Lt=function(Ye,rt){dt(Ye,qe,.29,rt),Ct(Ye,G+.205,.196,y,1);for(let Pe of[-1,1])R(.315,.75,.172,Ye,G,Pe*me,ut),ve(Ye,G+.205,Pe*(me+.06),.156);R(.81,.21,de+.14,Ye,qe-.344,0,y),R(.737,.048,de+.05,Ye,qe-.226,0,rt)};var he=Lt;let we=t==="online"?[-3.1,-2.16]:t==="offline"?[-2.82]:t==="roto"?[0]:[],qe=G-.29,He=Ma,ct="";for(let[Ye,rt]of we.entries()){Lt(rt,Ye?lt:Ke);let Pe=[rt,qe,.293];kt(He,Pe,pe,ct,0,de,He[0]+I),ct=Ye?"duo":"red",He=Pe}if(r){let Ye=t==="online"?-1.24:-2;Lt(Ye,D),kt(He,[Ye,qe,.293],pe,ct,0,de,He[0]+I);let rt=Ye+.68,Pe=3.14,Be=G+.88;dt(rt,Be-.19,.19),dt(Pe,Be-.19,.19);let wt=[rt,Be-.19,.193],ga=[Pe,Be-.19,.193];kt([Ye,qe,.293],wt,M,ct,0,de,Ye+I),kt(wt,ga,M,ct,0,de,rt+I),kt(ga,Ms,M,ct,0,de,Pe+I);let Ei=t==="offline"?2:3,Ha=(Pe-rt)/Ei;for(let Yt=0;Yt<Ei;Yt++){let b=rt+(Yt+.5)*Ha;R(Ha-.023,.331,2*$,b,Be+.52,0,t==="offline"?ue:C),R(Ha-.023,.133,2*$,b,Be+.284,0,g),R(Ha*.83,.115,2*$-.5,b,Be+.717,0,y),R(.43,.11,.038,b,Be+.52,$,ue);for(let U=-2;U<=2;U++)R(Ha*.61,.036,.109,b,Be+.79,U*.344,v);for(let U of[-1,1])R(Ha-.14,.045,.058,b,Be+.189,U*de*.36,D)}for(let Yt=0;Yt<=Ei;Yt++){for(let b of[-1,1])R(.13,Be+.36-oe,.146,rt+Yt*Ha,(oe+Be+.36)/2,me*b,c);Yt&&Yt<Ei&&Ct(rt+Yt*Ha,Be-.126,.117)}Re.push([we[0]??Ye,G,0],[.81,Be,0],[I,E,0])}else kt(He,Ms,pe,ct,0,de,I),Re.push([-I,E,0],[0,G,0],[I,E,0])}else{let we=u?"table":l?"gauze":"",qe=l?[-2.22,-1.33,-.44,.44,1.33,2.22]:u?[-1.66,1.44]:[-1.67,-.29,1.21],Lt=Ma;for(let[He,ct]of qe.entries()){let Ye=l?.169:He===1?.272:.202,rt=G-Ye+(l?Math.sin(He/5*Math.PI)*.61:0);dt(ct,rt,Ye,f&&He===1?m:y);let Pe=[ct,rt,Ye+.007];if(kt(Lt,Pe,X,we,0,de,I+Lt[0]),Lt=Pe,(f||u)&&He===1){Ct(ct,G+.197,.183,u?m:y,1);for(let Be of[-1,1])R(.34,.891,.203,ct,G,Be*me,c),ve(ct,G+.195,Be*(me+.085),.164);if(u&&A(ct,rt,me+.32,.419),f){R(.39,.096,2*$,ct,G+.48,0,g);for(let Be of[-1,1])R(.11,.32,.11,ct,G+.62,Be*me,y)}}}kt(Lt,Ms,X,we,0,de,I+Lt[0]);for(let He of[-1,1])R(2*I-.93,.19,.163,0,G-.807,He*me,c);Re.push([-I,E,0],[u?1.06:0,G,0],[I,E,0])}}return{machine:x,targets:Re,angle:i?.48:a?.67:s?-.37:-.54,tilt:r?.365:i?.485:a?.539:.55,center:r?2.28:i?2.31:n?1.78:1.96,W:Z,D:$,update(K,j){Ge.forEach(F=>F(K,K/24)),B.color.set(j?"#31f597":"#ff9933")}}}function GM(t,e,a,n,i,s,r,o=1){let l=Math.hypot(e.W+.23,e.D+.25),u=(e.W+.12)*Math.abs(Math.sin(n))+(e.D+.16)*Math.abs(Math.cos(n)),f=Math.max((l+.309)/a,e.center*Math.cos(i)+u*Math.sin(i)+.36)*o,h=Ng.lerp(f,Math.max(2.04/a,1.84),s);t.left=-h*a,t.right=h*a,t.top=h,t.bottom=-h,t.updateProjectionMatrix(),t.position.set(19*Math.sin(n)*Math.cos(i),19*Math.sin(i),19*Math.cos(n)*Math.cos(i)).add(r),t.lookAt(r)}function qM(t,e){let a=new Float32Array(t*e),n=new Uint8ClampedArray(t*e*4),i=new Ot,s=new Ot,r=new Ot,o=new Ve,l=new $e,u=new Float32Array(2048);return function(h,d,p=!1){if(a.fill(3),n.fill(0),d.updateMatrixWorld(),h.updateMatrixWorld(),r.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),h.traverseVisible(x=>{if(!(x instanceof ca)||x.material.transparent)return;let _=x.geometry,m=_.attributes.position.array,c=_.attributes.normal.array,g=_.index?.array;i.multiplyMatrices(r,x.matrixWorld),s.multiplyMatrices(d.matrixWorldInverse,x.matrixWorld),o.getNormalMatrix(s);let v=i.elements,y=o.elements,L=x.material.metalness||0;l.copy(x.material.color).convertLinearToSRGB();let w=l.r*255,T=l.b*255,D=l.g*255;u.length<m.length*2&&(u=new Float32Array(m.length*2));let M=u,C=!x.material.isMeshBasicMaterial;for(let B=0,H=0;B<m.length;B+=3,H+=5){let R=m[B],N=m[B+1],V=m[B+2];M[H]=(1+v[0]*R+v[4]*N+v[8]*V+v[12])*t/2,M[H+1]=(1-v[1]*R-v[5]*N-v[9]*V-v[13])*e/2,M[H+2]=v[2]*R+v[6]*N+v[10]*V+v[14],R=c[B],N=c[B+1],V=c[B+2];let ae=y[0]*R+y[3]*N+y[6]*V,Y=y[1]*R+y[4]*N+y[7]*V,ue=y[2]*R+y[5]*N+y[8]*V,pe=Math.sqrt(ae*ae+Y*Y+ue*ue)||1;ae/=pe,Y/=pe,ue/=pe;let Ae=Math.max(0,-.36*ae+.81*Y+.46*ue),ke=Math.max(0,-.19*ae+.48*Y+.856*ue),Ke=2*Y*ue,lt=L>.58?Ke>.84||Ke>-.25&&Ke<-.05?.37:Ke<-.55?-.29:0:0;M[H+3]=C?.57+.57*Ae+.1*Math.max(0,ae)+lt:1,M[H+4]=C?(24+L*84)*ke**24+Math.max(0,.37-ue)*41:25}let P=g?.length??m.length/3;for(let B=0;B<P;B+=3){let H=(g?g[B]:B)*5,R=(g?g[B+1]:B+1)*5,N=(g?g[B+2]:B+2)*5,V=M[H],ae=M[H+1],Y=M[R],ue=M[R+1],pe=M[N],Ae=M[N+1],ke=Y-V,Ke=ue-ae,lt=pe-V,Je=Ae-ae,Z=ke*Je-Ke*lt;if(Z>=-1e-5)continue;let $=Math.max(0,Math.ceil(Math.min(V,Y,pe))),de=Math.min(t-1,Math.floor(Math.max(V,Y,pe))),me=Math.max(0,Math.ceil(Math.min(ae,ue,Ae))),oe=Math.min(e-1,Math.floor(Math.max(ae,ue,Ae)));if($>de||me>oe)continue;let Ge=Je/Z,zt=-Ke/Z,I=-lt/Z,ut=ke/Z,Ue=($-V)*Ge+(me-ae)*I,Ie=($-V)*zt+(me-ae)*ut,ve=M[H+2],mt=M[R+2]-ve,Se=M[N+2]-ve,Re=M[H+3],Ct=M[R+3]-Re,dt=M[N+3]-Re,A=M[H+4],S=M[R+4]-A,z=M[N+4]-A;for(let ee=me;ee<=oe;ee++,Ue+=I,Ie+=ut){let ne=Ue,J=Ie;for(let Me=ee*t+$,he=Me+de-$;Me<=he;Me++,ne+=Ge,J+=zt){if(ne<-1e-6||J<-1e-6||ne+J>1.000001)continue;let K=ve+ne*mt+J*Se;if(a[Me]<K)continue;a[Me]=K;let j=Re+ne*Ct+J*dt,F=A+ne*S+J*z,X=Me*4;n[X]=w*j+F,n[X+1]=D*j+F,n[X+2]=T*j+F,n[X+3]=255}}}}),p){let x=[1,3,7,15,27,54],_=d.top/e/50;for(let m=0;m<a.length;m++){if(a[m]>1)continue;let c=0;for(let v=0;v<x.length;v++){let y=x[v];for(let L of[1,-1,t,-t,t+1,1-t,t-1,-t-1]){let w=(a[m]-a[m+L*y])/_;w>y*.52&&w<180&&(c+=1-w/180)}}let g=Math.max(.51,1-.013*c);n[m*4]*=g,n[m*4+1]*=g,n[m*4+2]*=g}}return n}}function RE(t){let e=document.createElement("canvas");e.width=768,e.height=384;let a=e.getContext("2d");a.fillStyle="#798599",a.fillRect(0,0,768,384);for(let[i,s,r,o,l]of[[0,0,768,85,"#f5fbff"],[0,110,768,30,"#ffffff"],[0,148,768,10,"#172536"],[0,166,768,26,"#cbd9ef"],[0,204,768,50,"#354256"],[0,270,768,120,"#eff5fd"],[70,40,125,140,"#fff"],[540,30,54,190,"#fff"]])a.fillStyle=l,a.fillRect(i,s,r,o);let n=new pu(e);n.mapping=To,n.colorSpace=wa,t.environment=n,t.add(new Cu(16777215,11254738,1.18));for(let[i,s,r,o]of[[-4,8,6,2.05],[6,3,-6,2.25],[2,4,6,.45]]){let l=new Lu(16777215,o);l.position.set(i,s,r),t.add(l)}return n}function WM(t,e,a,n){let i=document.createElement("canvas");t.appendChild(i);let s=new hu,r=new tr(-6,6,4,-4,.01,200),o=i.getContext("webgl2",{antialias:!0,alpha:!0}),l=o?new Qd({canvas:i,context:o,alpha:!0,antialias:!0}):null;l?.setPixelRatio(Math.min(devicePixelRatio,1.85));let u=l?RE(s):null,f=VM(n,!l);s.add(f.machine);let h=l?null:i.getContext("2d"),d,p,x=1,_=f.tilt,m=!1,c=0,g=0,v=0,y=f.angle,L=-1,w=!0,T="",D=new k,M=new k(0,f.center,0);function C(){let R=t.clientWidth,N=t.clientHeight;if(!(!R||!N)){if(x=R/N,l)l.setSize(R,N,!1);else if(h){let V=Math.min(2,1160/R,698/N);i.width=Math.round(R*V),i.height=Math.round(N*V),p=h.createImageData(i.width,i.height),d=qM(i.width,i.height)}w=!0}}let P=new ResizeObserver(C);P.observe(t),C(),i.onpointerdown=R=>{m=!0,c=R.clientX,g=R.clientY,i.setPointerCapture(R.pointerId)},i.onpointermove=R=>{m&&(e.angle-=(R.clientX-c)*.008,_=Math.max(.091,Math.min(1.304,_+(R.clientY-g)*.007)),c=R.clientX,g=R.clientY,w=!0)},i.onpointerup=i.onpointercancel=()=>{m=!1};function B(){L!==e.reset&&(_=f.tilt,e.angle=0,L=e.reset,w=!0);let R=[e.time,e.running,e.stage,e.angle].join(",");if(!w&&R===T)return;T=R,D.set(0,f.center,0);let N=e.stage<0?0:1;N&&D.fromArray(f.targets[e.stage]);let V=f.angle+e.angle,ae=l?.145:.23;M.lerp(D,ae),v+=(N-v)*ae,y+=(V-y)*(m?.65:ae),w=M.distanceToSquared(D)>1e-6||Math.abs(v-N)>1e-4||Math.abs(y-V)>1e-4,GM(r,f,x,y,_,v,M),f.update(e.time,e.running),l?l.render(s,r):h&&d&&(p.data.set(d(f.machine,r)),h.putImageData(p,0,0)),i.style.filter=v>.6?"none":"drop-shadow(0 8px 6px #14294422)"}B();let H=DE(e,a,B);return()=>{H(),P.disconnect(),s.traverse(R=>{R instanceof ca&&(R.geometry.dispose(),R.material.dispose())}),u?.dispose(),l?.dispose(),l?.forceContextLoss(),i.remove()}}function DE(t,e,a){let n=performance.now(),i=0,s=0;function r(o){t.running&&(t.time+=Math.max(0,Math.min(.4,(o-n)/1e3))*t.speed,t.time>=24&&(t.time=24,t.running=!1,e()),o-i>100&&(e(),i=o)),n=o,a(),s=requestAnimationFrame(r)}return s=requestAnimationFrame(r),()=>cancelAnimationFrame(s)}var Te=Qn(Uu(),1),BE=df.map(t=>({...t,slug:t.key,demo:t.key}));function KM({products:t,slug:e="",auto:a=!1}){let[n,i]=(0,Ss.useState)(e),s=(t||BE).filter(u=>u.demo),r=s.find(u=>u.slug===n)||s[0];if(!r)return(0,Te.jsx)("p",{children:"No simulations are available for these machines."});let o=u=>s[(s.indexOf(r)+u+s.length)%s.length];function l(u){t?location.hash="/demo/"+u:i(u)}return(0,Te.jsxs)("div",{className:"sim",children:[(0,Te.jsxs)("div",{className:"switcher",children:[(0,Te.jsxs)("div",{className:"machineChoice",children:[(0,Te.jsx)(Hl,{size:19}),(0,Te.jsx)("select",{"aria-label":"Choose machine",value:r.slug,onChange:u=>l(u.target.value),children:s.map(u=>(0,Te.jsxs)("option",{value:u.slug,children:[u.name,u.model?" \xB7 "+u.model:""]},u.slug))})]}),s.length>1&&(0,Te.jsxs)("div",{className:"swap",children:[(0,Te.jsx)("button",{"aria-label":"Previous machine",title:o(-1).name,onClick:()=>l(o(-1).slug),children:(0,Te.jsx)(no,{size:19})}),(0,Te.jsxs)("span",{children:[s.indexOf(r)+1," / ",s.length]}),(0,Te.jsx)("button",{"aria-label":"Next machine",title:o(1).name,onClick:()=>l(o(1).slug),children:(0,Te.jsx)(io,{size:19})})]})]}),(0,Te.jsx)(OE,{product:r,auto:a&&r.slug===e,website:!!t},r.slug)]})}function OE({product:t,auto:e,website:a}){let n=df.find(d=>d.key===t.demo),i=n.steps,s=t.demo==="core",r=[ss,n.category==="Coating & Printing"?Wl:n.category==="Roll Rewinding"?kl:Jl,Gl],o=(0,Ss.useRef)(null),l=(0,Ss.useRef)({time:0,running:e,speed:1,stage:-1,reset:0,angle:0}).current,[,u]=(0,Ss.useState)(0),f=()=>u(d=>d+1);(0,Ss.useEffect)(()=>{let d=o.current;return WM(d,l,f,n.key)},[l,n.key]);function h(d){l.stage=d,l.angle=0,l.reset++;let p=o.current;p&&p.getBoundingClientRect().top<95&&p.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),f()}return(0,Te.jsxs)("div",{className:"player",children:[(0,Te.jsxs)("div",{className:"simHead",children:[(0,Te.jsxs)("div",{children:[(0,Te.jsxs)("div",{className:"kicker",children:["3D Demonstration ",t.model&&(0,Te.jsxs)("strong",{children:[" \xB7 ",t.model]})]}),(0,Te.jsx)("h1",{children:t.name})]}),(0,Te.jsx)("span",{className:"lamp "+(l.running?"running":""),role:"status",children:l.running?"Running":l.time>=24?"Cycle complete":l.time?"Paused":"Ready"})]}),(0,Te.jsxs)("div",{className:"stage",children:[(0,Te.jsx)("div",{ref:o,className:"viewport",role:"img","aria-label":t.name+" interactive model"}),(0,Te.jsxs)("button",{className:"viewAll",onClick:()=>{h(-1)},children:[(0,Te.jsx)(Kl,{size:17}),"Full view"]}),(0,Te.jsxs)("span",{className:"drag",children:[(0,Te.jsx)(ql,{size:16}),"Drag to rotate"]}),(0,Te.jsxs)("div",{className:"turn",children:[(0,Te.jsx)("button",{"aria-label":"Rotate left",onClick:()=>{l.angle-=.45,f()},children:(0,Te.jsx)(no,{size:18})}),(0,Te.jsx)("button",{"aria-label":"Rotate right",onClick:()=>{l.angle+=.45,f()},children:(0,Te.jsx)(io,{size:18})})]}),(0,Te.jsx)("small",{className:"simCredit",children:"Illustrative 3D model \xB7 Not to scale"})]}),(0,Te.jsxs)("aside",{className:"simDisclaimer",children:[(0,Te.jsx)("strong",{children:"Creative 3D demonstration only. This is not the actual product."}),(0,Te.jsx)("span",{lang:"hi",children:"\u092F\u0939 \u0915\u0947\u0935\u0932 \u090F\u0915 \u0930\u091A\u0928\u093E\u0924\u094D\u092E\u0915 3D \u0921\u0947\u092E\u094B \u0939\u0948\u0964 \u092F\u0939 \u0905\u0938\u0932\u0940 \u092E\u0936\u0940\u0928 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964"})]}),(0,Te.jsxs)("div",{className:"control",children:[(0,Te.jsxs)("button",{className:"btn start "+(l.running?"pause":""),onClick:()=>{l.time>=24&&(l.time=0),l.running=!l.running,f()},children:[l.running?(0,Te.jsx)(Xl,{size:19}):(0,Te.jsx)(Yl,{size:19}),l.running?"Pause Machine":l.time>=24?"Run Again":l.time?"Resume Machine":"Start Machine"]}),(0,Te.jsx)("button",{"aria-label":"Reset machine",title:"Reset machine",className:"icon reset",onClick:()=>{l.running=!1,l.time=0,l.speed=1,h(-1)},children:(0,Te.jsx)(Zl,{size:19})}),(0,Te.jsxs)("div",{className:"timeline",children:[(0,Te.jsxs)("div",{className:"row spread",children:[(0,Te.jsx)("b",{children:"Demo cycle"}),(0,Te.jsxs)("span",{children:[Math.floor(l.time/24*100),"%"]})]}),(0,Te.jsx)("input",{"aria-label":"Scrub demo cycle",type:"range",max:24,step:.01,value:l.time,onChange:d=>{l.running=!1,l.time=Number(d.target.value),f()}})]}),(0,Te.jsx)("div",{className:"speed",role:"group","aria-label":"Playback speed",children:[.5,1,2].map(d=>(0,Te.jsxs)("button",{"aria-pressed":l.speed===d,onClick:()=>{l.speed=d,f()},children:[d,"\xD7"]},d))})]}),(0,Te.jsxs)("div",{className:"studioLinks",children:[(0,Te.jsx)("span",{children:"Tap a stage to zoom in."}),a&&(0,Te.jsx)("a",{className:"text",href:"#/products/"+t.slug,children:"Machine details"}),t.video&&(0,Te.jsxs)("a",{href:t.video,className:"text trial",target:"_blank",rel:"noopener noreferrer",onClick:()=>{l.running=!1,f()},children:[(0,Te.jsx)(Vl,{size:19}),"Watch real trial"]})]}),(0,Te.jsx)("div",{className:"demoSteps",children:i.map(([d,p],x)=>{let _=r[x];return(0,Te.jsxs)("button",{"aria-pressed":l.stage===x,onClick:()=>{let m=l.stage===x?-1:x;s&&m!==-1&&(l.time=[2,11,24][m],l.running=!1),h(m)},children:[(0,Te.jsxs)("div",{children:[(0,Te.jsx)(_,{size:20}),d]}),(0,Te.jsx)("span",{children:p})]},d)})}),(0,Te.jsxs)("div",{className:"simNote",children:[s?"The final view spaces the cut rings apart. ":"","The animation illustrates the process. Timing, dimensions and component layout may vary by machine."]})]})}var sn=Qn(Uu(),1);(0,JM.createRoot)(document.getElementById("root")).render((0,sn.jsxs)("div",{className:"sample",children:[(0,sn.jsx)("header",{children:(0,sn.jsxs)("div",{className:"wrap row spread",children:[(0,sn.jsxs)("b",{className:"brand",children:[(0,sn.jsx)("img",{className:"omMark",src:r0("/om.webp"),alt:""}),(0,sn.jsxs)("span",{children:[(0,sn.jsx)("b",{children:"OM"}),(0,sn.jsx)("small",{children:"ENGINEERING"})]})]}),(0,sn.jsx)("span",{children:"Machine Studio"})]})}),(0,sn.jsx)("div",{className:"wrap",children:(0,sn.jsx)(KM,{})})]}));})();
