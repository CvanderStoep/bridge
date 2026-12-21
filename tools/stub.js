// Minimale nep-browser zodat de speeltafel-engine in jsc (macOS JavaScriptCore) draait.
var __mk=function(){const f=function(){return __mk()};return new Proxy(f,{get(t,k){if(k===Symbol.toPrimitive)return ()=>'';if(k==='length')return 0;if(k===Symbol.iterator)return function*(){};if(k==='then')return undefined;if(k in t)return t[k];return __mk()},set(){return true},apply(){return __mk()}})};
var window=globalThis;var self=globalThis;
var document={getElementById:()=>__mk(),querySelector:()=>__mk(),querySelectorAll:()=>[],createElement:()=>__mk(),addEventListener(){},body:__mk(),activeElement:null,documentElement:__mk()};
var location={protocol:'file:',hostname:'',href:'',search:''};
var localStorage={_d:{},getItem(k){return this._d[k]??null},setItem(k,v){this._d[k]=String(v)},removeItem(k){delete this._d[k]}};
var sessionStorage=localStorage;var navigator={userAgent:'jsc',clipboard:__mk()};
var performance={now:()=>Date.now()};
var setTimeout=function(f){return 0};var clearTimeout=function(){};var requestAnimationFrame=function(){return 0};var setInterval=function(){return 0};
var matchMedia=()=>({matches:false,addEventListener(){}});var getComputedStyle=()=>__mk();
var console={log:(...a)=>print(a.join(' ')),warn:()=>{},error:(...a)=>print('ERR',a.join(' '))};
var alert=()=>{},confirm=()=>false;var history={replaceState(){},pushState(){}};
var addEventListener=function(){};var URLSearchParams=function(){return {get:()=>null}};
var fetch=()=>Promise.reject();var Image=function(){return __mk()};
