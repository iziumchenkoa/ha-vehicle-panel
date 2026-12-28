/* BSD 2-Clause License

Copyright (c) 2010-2023, Volodymyr Agafonkin
Copyright (c) 2010-2011, CloudMade
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */
const vpLeaflet = () => { const local={}; (function(t){"use strict";function l(t){for(var e,i,n=1,o=arguments.length;n<o;n++)for(e in i=arguments[n])t[e]=i[e];return t}var R=Object.create||function(t){return N.prototype=t,new N};function N(){}function a(t,e){var i,n=Array.prototype.slice;return t.bind?t.bind.apply(t,n.call(arguments,1)):(i=n.call(arguments,2),function(){return t.apply(e,i.length?i.concat(n.call(arguments)):arguments)})}var D=0;function h(t){return"_leaflet_id"in t||(t._leaflet_id=++D),t._leaflet_id}function j(t,e,i){var n,o,s=function(){n=!1,o&&(r.apply(i,o),o=!1)},r=function(){n?o=arguments:(t.apply(i,arguments),setTimeout(s,e),n=!0)};return r}function H(t,e,i){var n=e[1],e=e[0],o=n-e;return t===n&&i?t:((t-e)%o+o)%o+e}function u(){return!1}function i(t,e){return!1===e?t:(e=Math.pow(10,void 0===e?6:e),Math.round(t*e)/e)}function W(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function F(t){return W(t).split(/\s+/)}function c(t,e){for(var i in Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?R(t.options):{}),e)t.options[i]=e[i];return t.options}function U(t,e,i){var n,o=[];for(n in t)o.push(encodeURIComponent(i?n.toUpperCase():n)+"="+encodeURIComponent(t[n]));return(e&&-1!==e.indexOf("?")?"&":"?")+o.join("&")}var V=/\{ *([\w_ -]+) *\}/g;function q(t,i){return t.replace(V,function(t,e){e=i[e];if(void 0===e)throw new Error("No value provided for variable "+t);return e="function"==typeof e?e(i):e})}var d=Array.isArray||function(t){return"[object Array]"===Object.prototype.toString.call(t)};function G(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var K="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function Y(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var X=0;function J(t){var e=+new Date,i=Math.max(0,16-(e-X));return X=e+i,window.setTimeout(t,i)}var $=window.requestAnimationFrame||Y("RequestAnimationFrame")||J,Q=window.cancelAnimationFrame||Y("CancelAnimationFrame")||Y("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function x(t,e,i){if(!i||$!==J)return $.call(window,a(t,e));t.call(e)}function r(t){t&&Q.call(window,t)}var tt={__proto__:null,extend:l,create:R,bind:a,get lastId(){return D},stamp:h,throttle:j,wrapNum:H,falseFn:u,formatNum:i,trim:W,splitWords:F,setOptions:c,getParamString:U,template:q,isArray:d,indexOf:G,emptyImageUrl:K,requestFn:$,cancelFn:Q,requestAnimFrame:x,cancelAnimFrame:r};function et(){}et.extend=function(t){function e(){c(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()}var i,n=e.__super__=this.prototype,o=R(n);for(i in(o.constructor=e).prototype=o,this)Object.prototype.hasOwnProperty.call(this,i)&&"prototype"!==i&&"__super__"!==i&&(e[i]=this[i]);if(t.statics&&l(e,t.statics),t.includes){var s=t.includes;if("undefined"!=typeof L&&L&&L.Mixin){s=d(s)?s:[s];for(var r=0;r<s.length;r++)s[r]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",(new Error).stack)}l.apply(null,[o].concat(t.includes))}return l(o,t),delete o.statics,delete o.includes,o.options&&(o.options=n.options?R(n.options):{},l(o.options,t.options)),o._initHooks=[],o.callInitHooks=function(){if(!this._initHooksCalled){n.callInitHooks&&n.callInitHooks.call(this),this._initHooksCalled=!0;for(var t=0,e=o._initHooks.length;t<e;t++)o._initHooks[t].call(this)}},e},et.include=function(t){var e=this.prototype.options;return l(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},et.mergeOptions=function(t){return l(this.prototype.options,t),this},et.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i="function"==typeof t?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};var e={on:function(t,e,i){if("object"==typeof t)for(var n in t)this._on(n,t[n],e);else for(var o=0,s=(t=F(t)).length;o<s;o++)this._on(t[o],e,i);return this},off:function(t,e,i){if(arguments.length)if("object"==typeof t)for(var n in t)this._off(n,t[n],e);else{t=F(t);for(var o=1===arguments.length,s=0,r=t.length;s<r;s++)o?this._off(t[s]):this._off(t[s],e,i)}else delete this._events;return this},_on:function(t,e,i,n){"function"!=typeof e?console.warn("wrong listener type: "+typeof e):!1===this._listens(t,e,i)&&(e={fn:e,ctx:i=i===this?void 0:i},n&&(e.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(e))},_off:function(t,e,i){var n,o,s;if(this._events&&(n=this._events[t]))if(1===arguments.length){if(this._firingCount)for(o=0,s=n.length;o<s;o++)n[o].fn=u;delete this._events[t]}else"function"!=typeof e?console.warn("wrong listener type: "+typeof e):!1!==(e=this._listens(t,e,i))&&(i=n[e],this._firingCount&&(i.fn=u,this._events[t]=n=n.slice()),n.splice(e,1))},fire:function(t,e,i){if(this.listens(t,i)){var n=l({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var o=this._events[t];if(o){this._firingCount=this._firingCount+1||1;for(var s=0,r=o.length;s<r;s++){var a=o[s],h=a.fn;a.once&&this.off(t,h,a.ctx),h.call(a.ctx||this,n)}this._firingCount--}}i&&this._propagateEvent(n)}return this},listens:function(t,e,i,n){"string"!=typeof t&&console.warn('"string" type argument expected');var o=e,s=("function"!=typeof e&&(n=!!e,i=o=void 0),this._events&&this._events[t]);if(s&&s.length&&!1!==this._listens(t,o,i))return!0;if(n)for(var r in this._eventParents)if(this._eventParents[r].listens(t,e,i,n))return!0;return!1},_listens:function(t,e,i){if(this._events){var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var o=0,s=n.length;o<s;o++)if(n[o].fn===e&&n[o].ctx===i)return o}return!1},once:function(t,e,i){if("object"==typeof t)for(var n in t)this._on(n,t[n],e,!0);else for(var o=0,s=(t=F(t)).length;o<s;o++)this._on(t[o],e,i,!0);return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[h(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[h(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,l({layer:t.target,propagatedFrom:t.target},t),!0)}},it=(e.addEventListener=e.on,e.removeEventListener=e.clearAllEventListeners=e.off,e.addOneTimeEventListener=e.once,e.fireEvent=e.fire,e.hasEventListeners=e.listens,et.extend(e));function p(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var nt=Math.trunc||function(t){return 0<t?Math.floor(t):Math.ceil(t)};function m(t,e,i){return t instanceof p?t:d(t)?new p(t[0],t[1]):null==t?t:"object"==typeof t&&"x"in t&&"y"in t?new p(t.x,t.y):new p(t,e,i)}function f(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}function _(t,e){return!t||t instanceof f?t:new f(t,e)}function s(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}function g(t,e){return t instanceof s?t:new s(t,e)}function v(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,void 0!==i&&(this.alt=+i)}function w(t,e,i){return t instanceof v?t:d(t)&&"object"!=typeof t[0]?3===t.length?new v(t[0],t[1],t[2]):2===t.length?new v(t[0],t[1]):null:null==t?t:"object"==typeof t&&"lat"in t?new v(t.lat,"lng"in t?t.lng:t.lon,t.alt):void 0===e?null:new v(t,e,i)}p.prototype={clone:function(){return new p(this.x,this.y)},add:function(t){return this.clone()._add(m(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract(m(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new p(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new p(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=nt(this.x),this.y=nt(this.y),this},distanceTo:function(t){var e=(t=m(t)).x-this.x,t=t.y-this.y;return Math.sqrt(e*e+t*t)},equals:function(t){return(t=m(t)).x===this.x&&t.y===this.y},contains:function(t){return t=m(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+i(this.x)+", "+i(this.y)+")"}},f.prototype={extend:function(t){var e,i;if(t){if(t instanceof p||"number"==typeof t[0]||"x"in t)e=i=m(t);else if(e=(t=_(t)).min,i=t.max,!e||!i)return this;this.min||this.max?(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)):(this.min=e.clone(),this.max=i.clone())}return this},getCenter:function(t){return m((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return m(this.min.x,this.max.y)},getTopRight:function(){return m(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return(t=("number"==typeof t[0]||t instanceof p?m:_)(t))instanceof f?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=_(t);var e=this.min,i=this.max,n=t.min,t=t.max,o=t.x>=e.x&&n.x<=i.x,t=t.y>=e.y&&n.y<=i.y;return o&&t},overlaps:function(t){t=_(t);var e=this.min,i=this.max,n=t.min,t=t.max,o=t.x>e.x&&n.x<i.x,t=t.y>e.y&&n.y<i.y;return o&&t},isValid:function(){return!(!this.min||!this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,t=Math.abs(e.y-i.y)*t;return _(m(e.x-n,e.y-t),m(i.x+n,i.y+t))},equals:function(t){return!!t&&(t=_(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight()))}},s.prototype={extend:function(t){var e,i,n=this._southWest,o=this._northEast;if(t instanceof v)i=e=t;else{if(!(t instanceof s))return t?this.extend(w(t)||g(t)):this;if(e=t._southWest,i=t._northEast,!e||!i)return this}return n||o?(n.lat=Math.min(e.lat,n.lat),n.lng=Math.min(e.lng,n.lng),o.lat=Math.max(i.lat,o.lat),o.lng=Math.max(i.lng,o.lng)):(this._southWest=new v(e.lat,e.lng),this._northEast=new v(i.lat,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,t=Math.abs(e.lng-i.lng)*t;return new s(new v(e.lat-n,e.lng-t),new v(i.lat+n,i.lng+t))},getCenter:function(){return new v((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new v(this.getNorth(),this.getWest())},getSouthEast:function(){return new v(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){t=("number"==typeof t[0]||t instanceof v||"lat"in t?w:g)(t);var e,i,n=this._southWest,o=this._northEast;return t instanceof s?(e=t.getSouthWest(),i=t.getNorthEast()):e=i=t,e.lat>=n.lat&&i.lat<=o.lat&&e.lng>=n.lng&&i.lng<=o.lng},intersects:function(t){t=g(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),t=t.getNorthEast(),o=t.lat>=e.lat&&n.lat<=i.lat,t=t.lng>=e.lng&&n.lng<=i.lng;return o&&t},overlaps:function(t){t=g(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),t=t.getNorthEast(),o=t.lat>e.lat&&n.lat<i.lat,t=t.lng>e.lng&&n.lng<i.lng;return o&&t},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return!!t&&(t=g(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e))},isValid:function(){return!(!this._southWest||!this._northEast)}};var ot={latLngToPoint:function(t,e){t=this.projection.project(t),e=this.scale(e);return this.transformation._transform(t,e)},pointToLatLng:function(t,e){e=this.scale(e),t=this.transformation.untransform(t,e);return this.projection.unproject(t)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){var e;return this.infinite?null:(e=this.projection.bounds,t=this.scale(t),new f(this.transformation.transform(e.min,t),this.transformation.transform(e.max,t)))},infinite:!(v.prototype={equals:function(t,e){return!!t&&(t=w(t),Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng))<=(void 0===e?1e-9:e))},toString:function(t){return"LatLng("+i(this.lat,t)+", "+i(this.lng,t)+")"},distanceTo:function(t){return st.distance(this,w(t))},wrap:function(){return st.wrapLatLng(this)},toBounds:function(t){var t=180*t/40075017,e=t/Math.cos(Math.PI/180*this.lat);return g([this.lat-t,this.lng-e],[this.lat+t,this.lng+e])},clone:function(){return new v(this.lat,this.lng,this.alt)}}),wrapLatLng:function(t){var e=this.wrapLng?H(t.lng,this.wrapLng,!0):t.lng;return new v(this.wrapLat?H(t.lat,this.wrapLat,!0):t.lat,e,t.alt)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,e=e.lng-i.lng;return 0==n&&0==e?t:(i=t.getSouthWest(),t=t.getNorthEast(),new s(new v(i.lat-n,i.lng-e),new v(t.lat-n,t.lng-e)))}},st=l({},ot,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,o=e.lat*i,s=Math.sin((e.lat-t.lat)*i/2),e=Math.sin((e.lng-t.lng)*i/2),t=s*s+Math.cos(n)*Math.cos(o)*e*e,i=2*Math.atan2(Math.sqrt(t),Math.sqrt(1-t));return this.R*i}}),rt=6378137,rt={R:rt,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,i=Math.max(Math.min(i,t.lat),-i),i=Math.sin(i*e);return new p(this.R*t.lng*e,this.R*Math.log((1+i)/(1-i))/2)},unproject:function(t){var e=180/Math.PI;return new v((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:new f([-(rt=rt*Math.PI),-rt],[rt,rt])};function at(t,e,i,n){d(t)?(this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3]):(this._a=t,this._b=e,this._c=i,this._d=n)}function ht(t,e,i,n){return new at(t,e,i,n)}at.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return t.x=(e=e||1)*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return new p((t.x/(e=e||1)-this._b)/this._a,(t.y/e-this._d)/this._c)}};var lt=l({},st,{code:"EPSG:3857",projection:rt,transformation:ht(lt=.5/(Math.PI*rt.R),.5,-lt,.5)}),ut=l({},lt,{code:"EPSG:900913"});function ct(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function dt(t,e){for(var i,n,o,s,r="",a=0,h=t.length;a<h;a++){for(i=0,n=(o=t[a]).length;i<n;i++)r+=(i?"L":"M")+(s=o[i]).x+" "+s.y;r+=e?b.svg?"z":"x":""}return r||"M0 0"}var _t=document.documentElement.style,pt="ActiveXObject"in window,mt=pt&&!document.addEventListener,n="msLaunchUri"in navigator&&!("documentMode"in document),ft=y("webkit"),gt=y("android"),vt=y("android 2")||y("android 3"),yt=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),yt=gt&&y("Google")&&yt<537&&!("AudioNode"in window),xt=!!window.opera,wt=!n&&y("chrome"),bt=y("gecko")&&!ft&&!xt&&!pt,Pt=!wt&&y("safari"),Lt=y("phantom"),o="OTransition"in _t,Tt=0===navigator.platform.indexOf("Win"),Mt=pt&&"transition"in _t,zt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!vt,_t="MozPerspective"in _t,Ct=!local.L_DISABLE_3D&&(Mt||zt||_t)&&!o&&!Lt,Zt="undefined"!=typeof orientation||y("mobile"),St=Zt&&ft,Et=Zt&&zt,kt=!window.PointerEvent&&window.MSPointerEvent,Ot=!(!window.PointerEvent&&!kt),At="ontouchstart"in window||!!window.TouchEvent,Bt=!local.L_NO_TOUCH&&(At||Ot),It=Zt&&xt,Rt=Zt&&bt,Nt=1<(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI),Dt=function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",u,e),window.removeEventListener("testPassiveEventSupport",u,e)}catch(t){}return t}(),jt=!!document.createElement("canvas").getContext,Ht=!(!document.createElementNS||!ct("svg").createSVGRect),Wt=!!Ht&&((Wt=document.createElement("div")).innerHTML="<svg/>","http://www.w3.org/2000/svg"===(Wt.firstChild&&Wt.firstChild.namespaceURI));function y(t){return 0<=navigator.userAgent.toLowerCase().indexOf(t)}var b={ie:pt,ielt9:mt,edge:n,webkit:ft,android:gt,android23:vt,androidStock:yt,opera:xt,chrome:wt,gecko:bt,safari:Pt,phantom:Lt,opera12:o,win:Tt,ie3d:Mt,webkit3d:zt,gecko3d:_t,any3d:Ct,mobile:Zt,mobileWebkit:St,mobileWebkit3d:Et,msPointer:kt,pointer:Ot,touch:Bt,touchNative:At,mobileOpera:It,mobileGecko:Rt,retina:Nt,passiveEvents:Dt,canvas:jt,svg:Ht,vml:!Ht&&function(){try{var t=document.createElement("div"),e=(t.innerHTML='<v:shape adj="1"/>',t.firstChild);return e.style.behavior="url(#default#VML)",e&&"object"==typeof e.adj}catch(t){return!1}}(),inlineSvg:Wt,mac:0===navigator.platform.indexOf("Mac"),linux:0===navigator.platform.indexOf("Linux")},Ft=b.msPointer?"MSPointerDown":"pointerdown",Ut=b.msPointer?"MSPointerMove":"pointermove",Vt=b.msPointer?"MSPointerUp":"pointerup",qt=b.msPointer?"MSPointerCancel":"pointercancel",Gt={touchstart:Ft,touchmove:Ut,touchend:Vt,touchcancel:qt},Kt={touchstart:function(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&O(e);ee(t,e)},touchmove:ee,touchend:ee,touchcancel:ee},Yt={},Xt=!1;function Jt(t,e,i){return"touchstart"!==e||Xt||(document.addEventListener(Ft,$t,!0),document.addEventListener(Ut,Qt,!0),document.addEventListener(Vt,te,!0),document.addEventListener(qt,te,!0),Xt=!0),Kt[e]?(i=Kt[e].bind(this,i),t.addEventListener(Gt[e],i,!1),i):(console.warn("wrong event specified:",e),u)}function $t(t){Yt[t.pointerId]=t}function Qt(t){Yt[t.pointerId]&&(Yt[t.pointerId]=t)}function te(t){delete Yt[t.pointerId]}function ee(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){for(var i in e.touches=[],Yt)e.touches.push(Yt[i]);e.changedTouches=[e],t(e)}}var ie=200;function ne(t,i){t.addEventListener("dblclick",i);var n,o=0;function e(t){var e;1!==t.detail?n=t.detail:"mouse"===t.pointerType||t.sourceCapabilities&&!t.sourceCapabilities.firesTouchEvents||((e=Ne(t)).some(function(t){return t instanceof HTMLLabelElement&&t.attributes.for})&&!e.some(function(t){return t instanceof HTMLInputElement||t instanceof HTMLSelectElement})||((e=Date.now())-o<=ie?2===++n&&i(function(t){var e,i,n={};for(i in t)e=t[i],n[i]=e&&e.bind?e.bind(t):e;return(t=n).type="dblclick",n.detail=2,n.isTrusted=!1,n._simulated=!0,n}(t)):n=1,o=e))}return t.addEventListener("click",e),{dblclick:i,simDblclick:e}}var oe,se,re,ae,he,le,ue=we(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),ce=we(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),de="webkitTransition"===ce||"OTransition"===ce?ce+"End":"transitionend";function _e(t){return"string"==typeof t?document.getElementById(t):t}function pe(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];return"auto"===(i=i&&"auto"!==i||!document.defaultView?i:(t=document.defaultView.getComputedStyle(t,null))?t[e]:null)?null:i}function P(t,e,i){t=document.createElement(t);return t.className=e||"",i&&i.appendChild(t),t}function T(t){var e=t.parentNode;e&&e.removeChild(t)}function me(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function fe(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function ge(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function ve(t,e){return void 0!==t.classList?t.classList.contains(e):0<(t=xe(t)).length&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(t)}function M(t,e){var i;if(void 0!==t.classList)for(var n=F(e),o=0,s=n.length;o<s;o++)t.classList.add(n[o]);else ve(t,e)||ye(t,((i=xe(t))?i+" ":"")+e)}function z(t,e){void 0!==t.classList?t.classList.remove(e):ye(t,W((" "+xe(t)+" ").replace(" "+e+" "," ")))}function ye(t,e){void 0===t.className.baseVal?t.className=e:t.className.baseVal=e}function xe(t){return void 0===(t=t.correspondingElement?t.correspondingElement:t).className.baseVal?t.className:t.className.baseVal}function C(t,e){if("opacity"in t.style)t.style.opacity=e;else if("filter"in t.style){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch(t){if(1===e)return}e=Math.round(100*e),i?(i.Enabled=100!==e,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}}function we(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function be(t,e,i){e=e||new p(0,0);t.style[ue]=(b.ie3d?"translate("+e.x+"px,"+e.y+"px)":"translate3d("+e.x+"px,"+e.y+"px,0)")+(i?" scale("+i+")":"")}function Z(t,e){t._leaflet_pos=e,b.any3d?be(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Pe(t){return t._leaflet_pos||new p(0,0)}function Le(){S(window,"dragstart",O)}function Te(){k(window,"dragstart",O)}function Me(t){for(;-1===t.tabIndex;)t=t.parentNode;t.style&&(ze(),le=(he=t).style.outlineStyle,t.style.outlineStyle="none",S(window,"keydown",ze))}function ze(){he&&(he.style.outlineStyle=le,le=he=void 0,k(window,"keydown",ze))}function Ce(t){for(;!((t=t.parentNode).offsetWidth&&t.offsetHeight||t===document.body););return t}function Ze(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}ae="onselectstart"in document?(re=function(){S(window,"selectstart",O)},function(){k(window,"selectstart",O)}):(se=we(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]),re=function(){var t;se&&(t=document.documentElement.style,oe=t[se],t[se]="none")},function(){se&&(document.documentElement.style[se]=oe,oe=void 0)});pt={__proto__:null,TRANSFORM:ue,TRANSITION:ce,TRANSITION_END:de,get:_e,getStyle:pe,create:P,remove:T,empty:me,toFront:fe,toBack:ge,hasClass:ve,addClass:M,removeClass:z,setClass:ye,getClass:xe,setOpacity:C,testProp:we,setTransform:be,setPosition:Z,getPosition:Pe,get disableTextSelection(){return re},get enableTextSelection(){return ae},disableImageDrag:Le,enableImageDrag:Te,preventOutline:Me,restoreOutline:ze,getSizedParentNode:Ce,getScale:Ze};function S(t,e,i,n){if(e&&"object"==typeof e)for(var o in e)ke(t,o,e[o],i);else for(var s=0,r=(e=F(e)).length;s<r;s++)ke(t,e[s],i,n);return this}var E="_leaflet_events";function k(t,e,i,n){if(1===arguments.length)Se(t),delete t[E];else if(e&&"object"==typeof e)for(var o in e)Oe(t,o,e[o],i);else if(e=F(e),2===arguments.length)Se(t,function(t){return-1!==G(e,t)});else for(var s=0,r=e.length;s<r;s++)Oe(t,e[s],i,n);return this}function Se(t,e){for(var i in t[E]){var n=i.split(/\d/)[0];e&&!e(n)||Oe(t,n,null,null,i)}}var Ee={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function ke(e,t,i,n){var o,s,r=t+h(i)+(n?"_"+h(n):"");e[E]&&e[E][r]||(s=o=function(t){return i.call(n||e,t||window.event)},!b.touchNative&&b.pointer&&0===t.indexOf("touch")?o=Jt(e,t,o):b.touch&&"dblclick"===t?o=ne(e,o):"addEventListener"in e?"touchstart"===t||"touchmove"===t||"wheel"===t||"mousewheel"===t?e.addEventListener(Ee[t]||t,o,!!b.passiveEvents&&{passive:!1}):"mouseenter"===t||"mouseleave"===t?e.addEventListener(Ee[t],o=function(t){t=t||window.event,We(e,t)&&s(t)},!1):e.addEventListener(t,s,!1):e.attachEvent("on"+t,o),e[E]=e[E]||{},e[E][r]=o)}function Oe(t,e,i,n,o){o=o||e+h(i)+(n?"_"+h(n):"");var s,r,i=t[E]&&t[E][o];i&&(!b.touchNative&&b.pointer&&0===e.indexOf("touch")?(n=t,r=i,Gt[s=e]?n.removeEventListener(Gt[s],r,!1):console.warn("wrong event specified:",s)):b.touch&&"dblclick"===e?(n=i,(r=t).removeEventListener("dblclick",n.dblclick),r.removeEventListener("click",n.simDblclick)):"removeEventListener"in t?t.removeEventListener(Ee[e]||e,i,!1):t.detachEvent("on"+e,i),t[E][o]=null)}function Ae(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function Be(t){return ke(t,"wheel",Ae),this}function Ie(t){return S(t,"mousedown touchstart dblclick contextmenu",Ae),t._leaflet_disable_click=!0,this}function O(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function Re(t){return O(t),Ae(t),this}function Ne(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function De(t,e){var i,n;return e?(n=(i=Ze(e)).boundingClientRect,new p((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)):new p(t.clientX,t.clientY)}var je=b.linux&&b.chrome?window.devicePixelRatio:b.mac?3*window.devicePixelRatio:0<window.devicePixelRatio?2*window.devicePixelRatio:1;function He(t){return b.edge?t.wheelDeltaY/2:t.deltaY&&0===t.deltaMode?-t.deltaY/je:t.deltaY&&1===t.deltaMode?20*-t.deltaY:t.deltaY&&2===t.deltaMode?60*-t.deltaY:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?20*-t.detail:t.detail?t.detail/-32765*60:0}function We(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch(t){return!1}return i!==t}var mt={__proto__:null,on:S,off:k,stopPropagation:Ae,disableScrollPropagation:Be,disableClickPropagation:Ie,preventDefault:O,stop:Re,getPropagationPath:Ne,getMousePosition:De,getWheelDelta:He,isExternalTarget:We,addListener:S,removeListener:k},Fe=it.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Pe(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=x(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=1e3*this._duration;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){t=this._startPos.add(this._offset.multiplyBy(t));e&&t._round(),Z(this._el,t),this.fire("step")},_complete:function(){r(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),A=it.extend({options:{crs:lt,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=c(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=a(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),void 0!==e.zoom&&(this._zoom=this._limitZoom(e.zoom)),e.center&&void 0!==e.zoom&&this.setView(w(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=ce&&b.any3d&&!b.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),S(this._proxy,de,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if((e=void 0===e?this._zoom:this._limitZoom(e),t=this._limitCenter(w(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&!0!==i)&&(void 0!==i.animate&&(i.zoom=l({animate:i.animate},i.zoom),i.pan=l({animate:i.animate,duration:i.duration},i.pan)),this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan)))return clearTimeout(this._sizeTimer),this;return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),o=this.getSize().divideBy(2),t=(t instanceof p?t:this.latLngToContainerPoint(t)).subtract(o).multiplyBy(1-1/n),n=this.containerPointToLatLng(o.add(t));return this.setView(n,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():g(t);var i=m(e.paddingTopLeft||e.padding||[0,0]),n=m(e.paddingBottomRight||e.padding||[0,0]),o=this.getBoundsZoom(t,!1,i.add(n));return(o="number"==typeof e.maxZoom?Math.min(e.maxZoom,o):o)===1/0?{center:t.getCenter(),zoom:o}:(e=n.subtract(i).divideBy(2),n=this.project(t.getSouthWest(),o),i=this.project(t.getNorthEast(),o),{center:this.unproject(n.add(i).divideBy(2).add(e),o),zoom:o})},fitBounds:function(t,e){if((t=g(t)).isValid())return t=this._getBoundsCenterZoom(t,e),this.setView(t.center,t.zoom,e);throw new Error("Bounds are not valid.")},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){var i;return e=e||{},(t=m(t).round()).x||t.y?(!0===e.animate||this.getSize().contains(t)?(this._panAnim||(this._panAnim=new Fe,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),!1!==e.animate?(M(this._mapPane,"leaflet-pan-anim"),i=this._getMapPanePos().subtract(t).round(),this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)):(this._rawPanBy(t),this.fire("move").fire("moveend"))):this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this):this.fire("moveend")},flyTo:function(n,o,t){if(!1===(t=t||{}).animate||!b.any3d)return this.setView(n,o,t);this._stop();var s=this.project(this.getCenter()),r=this.project(n),e=this.getSize(),a=this._zoom,h=(n=w(n),o=void 0===o?a:o,Math.max(e.x,e.y)),i=h*this.getZoomScale(a,o),l=r.distanceTo(s)||1,u=1.42,c=u*u;function d(t){t=(i*i-h*h+(t?-1:1)*c*c*l*l)/(2*(t?i:h)*c*l),t=Math.sqrt(t*t+1)-t;return t<1e-9?-18:Math.log(t)}function _(t){return(Math.exp(t)-Math.exp(-t))/2}function p(t){return(Math.exp(t)+Math.exp(-t))/2}var m=d(0);function f(t){return h*(p(m)*(_(t=m+u*t)/p(t))-_(m))/c}var g=Date.now(),v=(d(1)-m)/u,y=t.duration?1e3*t.duration:1e3*v*.8;return this._moveStart(!0,t.noMoveStart),function t(){var e=(Date.now()-g)/y,i=(1-Math.pow(1-e,1.5))*v;e<=1?(this._flyToFrame=x(t,this),this._move(this.unproject(s.add(r.subtract(s).multiplyBy(f(i)/l)),a),this.getScaleZoom(h/(e=i,h*(p(m)/p(m+u*e))),a),{flyTo:!0})):this._move(n,o)._moveEnd(!0)}.call(this),this},flyToBounds:function(t,e){t=this._getBoundsCenterZoom(t,e);return this.flyTo(t.center,t.zoom,e)},setMaxBounds:function(t){return t=g(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),t=this._limitCenter(i,this._zoom,g(t));return i.equals(t)||this.panTo(t,e),this._enforcingBounds=!1,this},panInside:function(t,e){var i=m((e=e||{}).paddingTopLeft||e.padding||[0,0]),n=m(e.paddingBottomRight||e.padding||[0,0]),o=this.project(this.getCenter()),t=this.project(t),s=this.getPixelBounds(),i=_([s.min.add(i),s.max.subtract(n)]),s=i.getSize();return i.contains(t)||(this._enforcingBounds=!0,n=t.subtract(i.getCenter()),i=i.extend(t).getSize().subtract(s),o.x+=n.x<0?-i.x:i.x,o.y+=n.y<0?-i.y:i.y,this.panTo(this.unproject(o),e),this._enforcingBounds=!1),this},invalidateSize:function(t){if(!this._loaded)return this;t=l({animate:!1,pan:!0},!0===t?{animate:!0}:t);var e=this.getSize(),i=(this._sizeChanged=!0,this._lastCenter=null,this.getSize()),n=e.divideBy(2).round(),o=i.divideBy(2).round(),n=n.subtract(o);return n.x||n.y?(t.animate&&t.pan?this.panBy(n):(t.pan&&this._rawPanBy(n),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(a(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i})):this},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){var e,i;return t=this._locateOptions=l({timeout:1e4,watch:!1},t),"geolocation"in navigator?(e=a(this._handleGeolocationResponse,this),i=a(this._handleGeolocationError,this),t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t)):this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){var e;this._container._leaflet_id&&(e=t.code,t=t.message||(1===e?"permission denied":2===e?"position unavailable":"timeout"),this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+t+"."}))},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e,i,n=new v(t.coords.latitude,t.coords.longitude),o=n.toBounds(2*t.coords.accuracy),s=this._locateOptions,r=(s.setView&&(e=this.getBoundsZoom(o),this.setView(n,s.maxZoom?Math.min(e,s.maxZoom):e)),{latlng:n,bounds:o,timestamp:t.timestamp});for(i in t.coords)"number"==typeof t.coords[i]&&(r[i]=t.coords[i]);this.fire("locationfound",r)}},addHandler:function(t,e){return e&&(e=this[t]=new e(this),this._handlers.push(e),this.options[t]&&e.enable()),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch(t){this._container._leaflet_id=void 0,this._containerId=void 0}for(var t in void 0!==this._locationWatchId&&this.stopLocate(),this._stop(),T(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(r(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload"),this._layers)this._layers[t].remove();for(t in this._panes)T(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){e=P("div","leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),e||this._mapPane);return t&&(this._panes[t]=e),e},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds();return new s(this.unproject(t.getBottomLeft()),this.unproject(t.getTopRight()))},getMinZoom:function(){return void 0===this.options.minZoom?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return void 0===this.options.maxZoom?void 0===this._layersMaxZoom?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=g(t),i=m(i||[0,0]);var n=this.getZoom()||0,o=this.getMinZoom(),s=this.getMaxZoom(),r=t.getNorthWest(),t=t.getSouthEast(),i=this.getSize().subtract(i),t=_(this.project(t,n),this.project(r,n)).getSize(),r=b.any3d?this.options.zoomSnap:1,a=i.x/t.x,i=i.y/t.y,t=e?Math.max(a,i):Math.min(a,i),n=this.getScaleZoom(t,n);return r&&(n=Math.round(n/(r/100))*(r/100),n=e?Math.ceil(n/r)*r:Math.floor(n/r)*r),Math.max(o,Math.min(s,n))},getSize:function(){return this._size&&!this._sizeChanged||(this._size=new p(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){t=this._getTopLeftPoint(t,e);return new f(t,t.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(void 0===t?this.getZoom():t)},getPane:function(t){return"string"==typeof t?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=void 0===e?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs,t=(e=void 0===e?this._zoom:e,i.zoom(t*i.scale(e)));return isNaN(t)?1/0:t},project:function(t,e){return e=void 0===e?this._zoom:e,this.options.crs.latLngToPoint(w(t),e)},unproject:function(t,e){return e=void 0===e?this._zoom:e,this.options.crs.pointToLatLng(m(t),e)},layerPointToLatLng:function(t){t=m(t).add(this.getPixelOrigin());return this.unproject(t)},latLngToLayerPoint:function(t){return this.project(w(t))._round()._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(w(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds(g(t))},distance:function(t,e){return this.options.crs.distance(w(t),w(e))},containerPointToLayerPoint:function(t){return m(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return m(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){t=this.containerPointToLayerPoint(m(t));return this.layerPointToLatLng(t)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(w(t)))},mouseEventToContainerPoint:function(t){return De(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){t=this._container=_e(t);if(!t)throw new Error("Map container not found.");if(t._leaflet_id)throw new Error("Map container is already initialized.");S(t,"scroll",this._onScroll,this),this._containerId=h(t)},_initLayout:function(){var t=this._container,e=(this._fadeAnimated=this.options.fadeAnimation&&b.any3d,M(t,"leaflet-container"+(b.touch?" leaflet-touch":"")+(b.retina?" leaflet-retina":"")+(b.ielt9?" leaflet-oldie":"")+(b.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":"")),pe(t,"position"));"absolute"!==e&&"relative"!==e&&"fixed"!==e&&"sticky"!==e&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Z(this._mapPane,new p(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(M(t.markerPane,"leaflet-zoom-hide"),M(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){Z(this._mapPane,new p(0,0));var n=!this._loaded,o=(this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset"),this._zoom!==e);this._moveStart(o,i)._move(t,e)._moveEnd(o),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){void 0===e&&(e=this._zoom);var o=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((o||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return r(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){Z(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={};var e=t?k:S;e((this._targets[h(this._container)]=this)._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),b.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){r(this._resizeRequest),this._resizeRequest=x(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i,n=[],o="mouseout"===e||"mouseover"===e,s=t.target||t.srcElement,r=!1;s;){if((i=this._targets[h(s)])&&("click"===e||"preclick"===e)&&this._draggableMoved(i)){r=!0;break}if(i&&i.listens(e,!0)){if(o&&!We(s,t))break;if(n.push(i),o)break}if(s===this._container)break;s=s.parentNode}return n=n.length||r||o||!this.listens(e,!0)?n:[this]},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e,i=t.target||t.srcElement;!this._loaded||i._leaflet_disable_events||"click"===t.type&&this._isClickDisabled(i)||("mousedown"===(e=t.type)&&Me(i),this._fireDOMEvent(t,e))},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){"click"===t.type&&((a=l({},t)).type="preclick",this._fireDOMEvent(a,a.type,i));var n=this._findEventTargets(t,e);if(i){for(var o=[],s=0;s<i.length;s++)i[s].listens(e,!0)&&o.push(i[s]);n=o.concat(n)}if(n.length){"contextmenu"===e&&O(t);var r,a=n[0],h={originalEvent:t};for("keypress"!==t.type&&"keydown"!==t.type&&"keyup"!==t.type&&(r=a.getLatLng&&(!a._radius||a._radius<=10),h.containerPoint=r?this.latLngToContainerPoint(a.getLatLng()):this.mouseEventToContainerPoint(t),h.layerPoint=this.containerPointToLayerPoint(h.containerPoint),h.latlng=r?a.getLatLng():this.layerPointToLatLng(h.layerPoint)),s=0;s<n.length;s++)if(n[s].fire(e,h,!0),h.originalEvent._stopped||!1===n[s].options.bubblingMouseEvents&&-1!==G(this._mouseEvents,e))return}},_draggableMoved:function(t){return(t=t.dragging&&t.dragging.enabled()?t:this).dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Pe(this._mapPane)||new p(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){return(t&&void 0!==e?this._getNewPixelOrigin(t,e):this.getPixelOrigin()).subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){i=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(i)},_latLngBoundsToNewLayerBounds:function(t,e,i){i=this._getNewPixelOrigin(i,e);return _([this.project(t.getSouthWest(),e)._subtract(i),this.project(t.getNorthWest(),e)._subtract(i),this.project(t.getSouthEast(),e)._subtract(i),this.project(t.getNorthEast(),e)._subtract(i)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){var n,o;return!i||(n=this.project(t,e),o=this.getSize().divideBy(2),o=new f(n.subtract(o),n.add(o)),o=this._getBoundsOffset(o,i,e),Math.abs(o.x)<=1&&Math.abs(o.y)<=1)?t:this.unproject(n.add(o),e)},_limitOffset:function(t,e){var i;return e?(i=new f((i=this.getPixelBounds()).min.add(t),i.max.add(t)),t.add(this._getBoundsOffset(i,e))):t},_getBoundsOffset:function(t,e,i){e=_(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),i=e.min.subtract(t.min),e=e.max.subtract(t.max);return new p(this._rebound(i.x,-e.x),this._rebound(i.y,-e.y))},_rebound:function(t,e){return 0<t+e?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=b.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){z(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){t=this._getCenterOffset(t)._trunc();return!(!0!==(e&&e.animate)&&!this.getSize().contains(t))&&(this.panBy(t,e),!0)},_createAnimProxy:function(){var t=this._proxy=P("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(t){var e=ue,i=this._proxy.style[e];be(this._proxy,this.project(t.center,t.zoom),this.getZoomScale(t.zoom,1)),i===this._proxy.style[e]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){T(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();be(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&0<=t.propertyName.indexOf("transform")&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(!this._animatingZoom){if(i=i||{},!this._zoomAnimated||!1===i.animate||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),n=this._getCenterOffset(t)._divideBy(1-1/n);if(!0!==i.animate&&!this.getSize().contains(n))return!1;x(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this)}return!0},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,M(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(a(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&z(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Ue(t){return new B(t)}var B=et.extend({options:{position:"topright"},initialize:function(t){c(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),t=t._controlCorners[i];return M(e,"leaflet-control"),-1!==i.indexOf("bottom")?t.insertBefore(e,t.firstChild):t.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map&&(T(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null),this},_refocusOnMap:function(t){this._map&&t&&0<t.screenX&&0<t.screenY&&this._map.getContainer().focus()}}),Ve=(A.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var i=this._controlCorners={},n="leaflet-",o=this._controlContainer=P("div",n+"control-container",this._container);function t(t,e){i[t+e]=P("div",n+t+" "+n+e,o)}t("top","left"),t("top","right"),t("bottom","left"),t("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)T(this._controlCorners[t]);T(this._controlContainer),delete this._controlCorners,delete this._controlContainer}}),B.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){for(var n in c(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1,t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),(this._map=t).on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return B.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);t=this._getLayer(h(t));return t&&this._layers.splice(this._layers.indexOf(t),1),this._map?this._update():this},expand:function(){M(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?(M(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):z(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return z(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=P("div",t),i=this.options.collapsed,n=(e.setAttribute("aria-haspopup",!0),Ie(e),Be(e),this._section=P("section",t+"-list")),o=(i&&(this._map.on("click",this.collapse,this),S(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this)),this._layersLink=P("a",t+"-toggle",e));o.href="#",o.title="Layers",o.setAttribute("role","button"),S(o,{keydown:function(t){13===t.keyCode&&this._expandSafely()},click:function(t){O(t),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=P("div",t+"-base",n),this._separator=P("div",t+"-separator",n),this._overlaysList=P("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&h(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(a(function(t,e){return this.options.sortFunction(t.layer,e.layer,t.name,e.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(this._container){me(this._baseLayersList),me(this._overlaysList),this._layerControlInputs=[];for(var t,e,i,n=0,o=0;o<this._layers.length;o++)i=this._layers[o],this._addItem(i),e=e||i.overlay,t=t||!i.overlay,n+=i.overlay?0:1;this.options.hideSingleBase&&(this._baseLayersList.style.display=(t=t&&1<n)?"":"none"),this._separator.style.display=e&&t?"":"none"}return this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(h(t.target)),t=e.overlay?"add"===t.type?"overlayadd":"overlayremove":"add"===t.type?"baselayerchange":null;t&&this._map.fire(t,e)},_createRadioElement:function(t,e){t='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",e=document.createElement("div");return e.innerHTML=t,e.firstChild},_addItem:function(t){var e,i=document.createElement("label"),n=this._map.hasLayer(t.layer),n=(t.overlay?((e=document.createElement("input")).type="checkbox",e.className="leaflet-control-layers-selector",e.defaultChecked=n):e=this._createRadioElement("leaflet-base-layers_"+h(this),n),this._layerControlInputs.push(e),e.layerId=h(t.layer),S(e,"click",this._onInputClick,this),document.createElement("span")),o=(n.innerHTML=" "+t.name,document.createElement("span"));return i.appendChild(o),o.appendChild(e),o.appendChild(n),(t.overlay?this._overlaysList:this._baseLayersList).appendChild(i),this._checkDisabledLayers(),i},_onInputClick:function(){if(!this._preventClick){var t,e,i=this._layerControlInputs,n=[],o=[];this._handlingClick=!0;for(var s=i.length-1;0<=s;s--)t=i[s],e=this._getLayer(t.layerId).layer,t.checked?n.push(e):t.checked||o.push(e);for(s=0;s<o.length;s++)this._map.hasLayer(o[s])&&this._map.removeLayer(o[s]);for(s=0;s<n.length;s++)this._map.hasLayer(n[s])||this._map.addLayer(n[s]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t,e,i=this._layerControlInputs,n=this._map.getZoom(),o=i.length-1;0<=o;o--)t=i[o],e=this._getLayer(t.layerId).layer,t.disabled=void 0!==e.options.minZoom&&n<e.options.minZoom||void 0!==e.options.maxZoom&&n>e.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section,e=(this._preventClick=!0,S(t,"click",O),this.expand(),this);setTimeout(function(){k(t,"click",O),e._preventClick=!1})}})),qe=B.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=P("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,o){i=P("a",i,n);return i.innerHTML=t,i.href="#",i.title=e,i.setAttribute("role","button"),i.setAttribute("aria-label",e),Ie(i),S(i,"click",Re),S(i,"click",o,this),S(i,"click",this._refocusOnMap,this),i},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";z(this._zoomInButton,e),z(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),!this._disabled&&t._zoom!==t.getMinZoom()||(M(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),!this._disabled&&t._zoom!==t.getMaxZoom()||(M(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}}),Ge=(A.mergeOptions({zoomControl:!0}),A.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new qe,this.addControl(this.zoomControl))}),B.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=P("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=P("div",e,i)),t.imperial&&(this._iScale=P("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,t=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(t)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t);this._updateScale(this._mScale,e<1e3?e+" m":e/1e3+" km",e/t)},_updateImperial:function(t){var e,i,t=3.2808399*t;5280<t?(i=this._getRoundNum(e=t/5280),this._updateScale(this._iScale,i+" mi",i/e)):(i=this._getRoundNum(t),this._updateScale(this._iScale,i+" ft",i/t))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),t=t/e;return e*(t=10<=t?10:5<=t?5:3<=t?3:2<=t?2:1)}})),Ke=B.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(b.inlineSvg?'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg> ':"")+"Leaflet</a>"},initialize:function(t){c(this,t),this._attributions={}},onAdd:function(t){for(var e in(t.attributionControl=this)._container=P("div","leaflet-control-attribution"),Ie(this._container),t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t&&(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update()),this},removeAttribution:function(t){return t&&this._attributions[t]&&(this._attributions[t]--,this._update()),this},_update:function(){if(this._map){var t,e=[];for(t in this._attributions)this._attributions[t]&&e.push(t);var i=[];this.options.prefix&&i.push(this.options.prefix),e.length&&i.push(e.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}}),n=(A.mergeOptions({attributionControl:!0}),A.addInitHook(function(){this.options.attributionControl&&(new Ke).addTo(this)}),B.Layers=Ve,B.Zoom=qe,B.Scale=Ge,B.Attribution=Ke,Ue.layers=function(t,e,i){return new Ve(t,e,i)},Ue.zoom=function(t){return new qe(t)},Ue.scale=function(t){return new Ge(t)},Ue.attribution=function(t){return new Ke(t)},et.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled||(this._enabled=!0,this.addHooks()),this},disable:function(){return this._enabled&&(this._enabled=!1,this.removeHooks()),this},enabled:function(){return!!this._enabled}})),ft=(n.addTo=function(t,e){return t.addHandler(e,this),this},{Events:e}),Ye=b.touch?"touchstart mousedown":"mousedown",Xe=it.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){c(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(S(this._dragStartTarget,Ye,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Xe._dragging===this&&this.finishDrag(!0),k(this._dragStartTarget,Ye,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){var e,i;this._enabled&&(this._moved=!1,ve(this._element,"leaflet-zoom-anim")||(t.touches&&1!==t.touches.length?Xe._dragging===this&&this.finishDrag():Xe._dragging||t.shiftKey||1!==t.which&&1!==t.button&&!t.touches||((Xe._dragging=this)._preventOutline&&Me(this._element),Le(),re(),this._moving||(this.fire("down"),i=t.touches?t.touches[0]:t,e=Ce(this._element),this._startPoint=new p(i.clientX,i.clientY),this._startPos=Pe(this._element),this._parentScale=Ze(e),i="mousedown"===t.type,S(document,i?"mousemove":"touchmove",this._onMove,this),S(document,i?"mouseup":"touchend touchcancel",this._onUp,this)))))},_onMove:function(t){var e;this._enabled&&(t.touches&&1<t.touches.length?this._moved=!0:!(e=new p((e=t.touches&&1===t.touches.length?t.touches[0]:t).clientX,e.clientY)._subtract(this._startPoint)).x&&!e.y||Math.abs(e.x)+Math.abs(e.y)<this.options.clickTolerance||(e.x/=this._parentScale.x,e.y/=this._parentScale.y,O(t),this._moved||(this.fire("dragstart"),this._moved=!0,M(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),M(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(e),this._moving=!0,this._lastEvent=t,this._updatePosition()))},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),Z(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){z(document.body,"leaflet-dragging"),this._lastTarget&&(z(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),k(document,"mousemove touchmove",this._onMove,this),k(document,"mouseup touchend touchcancel",this._onUp,this),Te(),ae();var e=this._moved&&this._moving;this._moving=!1,Xe._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function Je(t,e,i){for(var n,o,s,r,a,h,l,u=[1,4,2,8],c=0,d=t.length;c<d;c++)t[c]._code=si(t[c],e);for(s=0;s<4;s++){for(h=u[s],n=[],c=0,o=(d=t.length)-1;c<d;o=c++)r=t[c],a=t[o],r._code&h?a._code&h||((l=oi(a,r,h,e,i))._code=si(l,e),n.push(l)):(a._code&h&&((l=oi(a,r,h,e,i))._code=si(l,e),n.push(l)),n.push(r));t=n}return t}function $e(t,e){var i,n,o,s,r,a,h;if(!t||0===t.length)throw new Error("latlngs not passed");I(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);for(var l=w([0,0]),u=g(t),c=(u.getNorthWest().distanceTo(u.getSouthWest())*u.getNorthEast().distanceTo(u.getNorthWest())<1700&&(l=Qe(t)),t.length),d=[],_=0;_<c;_++){var p=w(t[_]);d.push(e.project(w([p.lat-l.lat,p.lng-l.lng])))}for(_=r=a=h=0,i=c-1;_<c;i=_++)n=d[_],o=d[i],s=n.y*o.x-o.y*n.x,a+=(n.x+o.x)*s,h+=(n.y+o.y)*s,r+=3*s;u=0===r?d[0]:[a/r,h/r],u=e.unproject(m(u));return w([u.lat+l.lat,u.lng+l.lng])}function Qe(t){for(var e=0,i=0,n=0,o=0;o<t.length;o++){var s=w(t[o]);e+=s.lat,i+=s.lng,n++}return w([e/n,i/n])}var ti,gt={__proto__:null,clipPolygon:Je,polygonCenter:$e,centroid:Qe};function ei(t,e){if(e&&t.length){var i=t=function(t,e){for(var i=[t[0]],n=1,o=0,s=t.length;n<s;n++)(function(t,e){var i=e.x-t.x,e=e.y-t.y;return i*i+e*e})(t[n],t[o])>e&&(i.push(t[n]),o=n);o<s-1&&i.push(t[s-1]);return i}(t,e=e*e),n=i.length,o=new(typeof Uint8Array!=void 0+""?Uint8Array:Array)(n);o[0]=o[n-1]=1,function t(e,i,n,o,s){var r,a,h,l=0;for(a=o+1;a<=s-1;a++)h=ri(e[a],e[o],e[s],!0),l<h&&(r=a,l=h);n<l&&(i[r]=1,t(e,i,n,o,r),t(e,i,n,r,s))}(i,o,e,0,n-1);var s,r=[];for(s=0;s<n;s++)o[s]&&r.push(i[s]);return r}return t.slice()}function ii(t,e,i){return Math.sqrt(ri(t,e,i,!0))}function ni(t,e,i,n,o){var s,r,a,h=n?ti:si(t,i),l=si(e,i);for(ti=l;;){if(!(h|l))return[t,e];if(h&l)return!1;a=si(r=oi(t,e,s=h||l,i,o),i),s===h?(t=r,h=a):(e=r,l=a)}}function oi(t,e,i,n,o){var s,r,a=e.x-t.x,e=e.y-t.y,h=n.min,n=n.max;return 8&i?(s=t.x+a*(n.y-t.y)/e,r=n.y):4&i?(s=t.x+a*(h.y-t.y)/e,r=h.y):2&i?(s=n.x,r=t.y+e*(n.x-t.x)/a):1&i&&(s=h.x,r=t.y+e*(h.x-t.x)/a),new p(s,r,o)}function si(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function ri(t,e,i,n){var o=e.x,e=e.y,s=i.x-o,r=i.y-e,a=s*s+r*r;return 0<a&&(1<(a=((t.x-o)*s+(t.y-e)*r)/a)?(o=i.x,e=i.y):0<a&&(o+=s*a,e+=r*a)),s=t.x-o,r=t.y-e,n?s*s+r*r:new p(o,e)}function I(t){return!d(t[0])||"object"!=typeof t[0][0]&&void 0!==t[0][0]}function ai(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),I(t)}function hi(t,e){var i,n,o,s,r,a;if(!t||0===t.length)throw new Error("latlngs not passed");I(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);for(var h=w([0,0]),l=g(t),u=(l.getNorthWest().distanceTo(l.getSouthWest())*l.getNorthEast().distanceTo(l.getNorthWest())<1700&&(h=Qe(t)),t.length),c=[],d=0;d<u;d++){var _=w(t[d]);c.push(e.project(w([_.lat-h.lat,_.lng-h.lng])))}for(i=d=0;d<u-1;d++)i+=c[d].distanceTo(c[d+1])/2;if(0===i)a=c[0];else for(n=d=0;d<u-1;d++)if(o=c[d],s=c[d+1],i<(n+=r=o.distanceTo(s))){a=[s.x-(r=(n-i)/r)*(s.x-o.x),s.y-r*(s.y-o.y)];break}l=e.unproject(m(a));return w([l.lat+h.lat,l.lng+h.lng])}var vt={__proto__:null,simplify:ei,pointToSegmentDistance:ii,closestPointOnSegment:function(t,e,i){return ri(t,e,i)},clipSegment:ni,_getEdgeIntersection:oi,_getBitCode:si,_sqClosestPointOnSegment:ri,isFlat:I,_flat:ai,polylineCenter:hi},yt={project:function(t){return new p(t.lng,t.lat)},unproject:function(t){return new v(t.y,t.x)},bounds:new f([-180,-90],[180,90])},xt={R:6378137,R_MINOR:6356752.314245179,bounds:new f([-20037508.34279,-15496570.73972],[20037508.34279,18764656.23138]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,o=this.R_MINOR/i,o=Math.sqrt(1-o*o),s=o*Math.sin(n),s=Math.tan(Math.PI/4-n/2)/Math.pow((1-s)/(1+s),o/2),n=-i*Math.log(Math.max(s,1e-10));return new p(t.lng*e*i,n)},unproject:function(t){for(var e,i=180/Math.PI,n=this.R,o=this.R_MINOR/n,s=Math.sqrt(1-o*o),r=Math.exp(-t.y/n),a=Math.PI/2-2*Math.atan(r),h=0,l=.1;h<15&&1e-7<Math.abs(l);h++)e=s*Math.sin(a),e=Math.pow((1-e)/(1+e),s/2),a+=l=Math.PI/2-2*Math.atan(r*e)-a;return new v(a*i,t.x*i/n)}},wt={__proto__:null,LonLat:yt,Mercator:xt,SphericalMercator:rt},Pt=l({},st,{code:"EPSG:3395",projection:xt,transformation:ht(bt=.5/(Math.PI*xt.R),.5,-bt,.5)}),li=l({},st,{code:"EPSG:4326",projection:yt,transformation:ht(1/180,1,-1/180,.5)}),Lt=l({},ot,{projection:yt,transformation:ht(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,e=e.lat-t.lat;return Math.sqrt(i*i+e*e)},infinite:!0}),o=(ot.Earth=st,ot.EPSG3395=Pt,ot.EPSG3857=lt,ot.EPSG900913=ut,ot.EPSG4326=li,ot.Simple=Lt,it.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[h(t)]=this},removeInteractiveTarget:function(t){return delete this._map._targets[h(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e,i=t.target;i.hasLayer(this)&&(this._map=i,this._zoomAnimated=i._zoomAnimated,this.getEvents&&(e=this.getEvents(),i.on(e,this),this.once("remove",function(){i.off(e,this)},this)),this.onAdd(i),this.fire("add"),i.fire("layeradd",{layer:this}))}})),ui=(A.include({addLayer:function(t){var e;if(t._layerAdd)return e=h(t),this._layers[e]||((this._layers[e]=t)._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t)),this;throw new Error("The provided object is not a Layer.")},removeLayer:function(t){var e=h(t);return this._layers[e]&&(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null),this},hasLayer:function(t){return h(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){for(var e=0,i=(t=t?d(t)?t:[t]:[]).length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){isNaN(t.options.maxZoom)&&isNaN(t.options.minZoom)||(this._zoomBoundLayers[h(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){t=h(t);this._zoomBoundLayers[t]&&(delete this._zoomBoundLayers[t],this._updateZoomLevels())},_updateZoomLevels:function(){var t,e=1/0,i=-1/0,n=this._getZoomSpan();for(t in this._zoomBoundLayers)var o=this._zoomBoundLayers[t].options,e=void 0===o.minZoom?e:Math.min(e,o.minZoom),i=void 0===o.maxZoom?i:Math.max(i,o.maxZoom);this._layersMaxZoom=i===-1/0?void 0:i,this._layersMinZoom=e===1/0?void 0:e,n!==this._getZoomSpan()&&this.fire("zoomlevelschange"),void 0===this.options.maxZoom&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),void 0===this.options.minZoom&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}}),o.extend({initialize:function(t,e){var i,n;if(c(this,e),this._layers={},t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){t=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[t]&&this._map.removeLayer(this._layers[t]),delete this._layers[t],this},hasLayer:function(t){return("number"==typeof t?t:this.getLayerId(t))in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e,i,n=Array.prototype.slice.call(arguments,1);for(e in this._layers)(i=this._layers[e])[t]&&i[t].apply(i,n);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:h})),ci=ui.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),ui.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?((t=t in this._layers?this._layers[t]:t).removeEventParent(this),ui.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t,e=new s;for(t in this._layers){var i=this._layers[t];e.extend(i.getBounds?i.getBounds():i.getLatLng())}return e}}),di=et.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){c(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(i)return i=this._createImg(i,e&&"IMG"===e.tagName?e:null),this._setIconStyles(i,t),!this.options.crossOrigin&&""!==this.options.crossOrigin||(i.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),i;if("icon"===t)throw new Error("iconUrl not set in Icon options (see the docs).");return null},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"],n=m(n="number"==typeof n?[n,n]:n),o=m("shadow"===e&&i.shadowAnchor||i.iconAnchor||n&&n.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),o&&(t.style.marginLeft=-o.x+"px",t.style.marginTop=-o.y+"px"),n&&(t.style.width=n.x+"px",t.style.height=n.y+"px")},_createImg:function(t,e){return(e=e||document.createElement("img")).src=t,e},_getIconUrl:function(t){return b.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});var _i=di.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return"string"!=typeof _i.imagePath&&(_i.imagePath=this._detectIconPath()),(this.options.imagePath||_i.imagePath)+di.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){function e(t,e,i){return(e=e.exec(t))&&e[i]}return(t=e(t,/^url\((['"])?(.+)\1\)$/,2))&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=P("div","leaflet-default-icon-path",document.body),e=pe(t,"background-image")||pe(t,"backgroundImage");return document.body.removeChild(t),(e=this._stripUrl(e))?e:(t=document.querySelector('link[href$="leaflet.css"]'))?t.href.substring(0,t.href.length-"leaflet.css".length-1):""}}),pi=n.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new Xe(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),M(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&z(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,s=Pe(e._icon),r=i.getPixelBounds(),a=i.getPixelOrigin(),a=_(r.min._subtract(a).add(o),r.max._subtract(a).subtract(o));a.contains(s)||(o=m((Math.max(a.max.x,s.x)-a.max.x)/(r.max.x-a.max.x)-(Math.min(a.min.x,s.x)-a.min.x)/(r.min.x-a.min.x),(Math.max(a.max.y,s.y)-a.max.y)/(r.max.y-a.max.y)-(Math.min(a.min.y,s.y)-a.min.y)/(r.min.y-a.min.y)).multiplyBy(n),i.panBy(o,{animate:!1}),this._draggable._newPos._add(o),this._draggable._startPos._add(o),Z(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=x(this._adjustPan.bind(this,t)))},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(r(this._panRequest),this._panRequest=x(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Pe(e._icon),o=e._map.layerPointToLatLng(n);i&&Z(i,n),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){r(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),mi=o.extend({options:{icon:new _i,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){c(this,e),this._latlng=w(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=w(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){var t;return this._icon&&this._map&&(t=this._map.latLngToLayerPoint(this._latlng).round(),this._setPos(t)),this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1,i=(i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),"IMG"===i.tagName&&(i.alt=t.alt||"")),M(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&S(i,"focus",this._panOnFocus,this),t.icon.createShadow(this._shadow)),o=!1;i!==this._shadow&&(this._removeShadow(),o=!0),i&&(M(i,e),i.alt=""),this._shadow=i,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),i&&o&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&k(this._icon,"focus",this._panOnFocus,this),T(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&T(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&Z(this._icon,t),this._shadow&&Z(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(t)},_initInteraction:function(){var t;this.options.interactive&&(M(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),pi&&(t=this.options.draggable,this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new pi(this),t&&this.dragging.enable()))},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&C(this._icon,t),this._shadow&&C(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t,e,i=this._map;i&&(t=(e=this.options.icon.options).iconSize?m(e.iconSize):m(0,0),e=e.iconAnchor?m(e.iconAnchor):m(0,0),i.panInside(this._latlng,{paddingTopLeft:e,paddingBottomRight:t.subtract(e)}))},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});var fi=o.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return c(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),gi=fi.extend({options:{fill:!0,radius:10},initialize:function(t,e){c(this,e),this._latlng=w(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=w(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return fi.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),t=[t+i,e+i];this._pxBounds=new f(this._point.subtract(t),this._point.add(t))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});var vi=gi.extend({initialize:function(t,e,i){if(c(this,e="number"==typeof e?l({},i,{radius:e}):e),this._latlng=w(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new s(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:fi.prototype.setStyle,_project:function(){var t,e,i,n,o,s=this._latlng.lng,r=this._latlng.lat,a=this._map,h=a.options.crs;h.distance===st.distance?(n=Math.PI/180,o=this._mRadius/st.R/n,t=a.project([r+o,s]),e=a.project([r-o,s]),e=t.add(e).divideBy(2),i=a.unproject(e).lat,n=Math.acos((Math.cos(o*n)-Math.sin(r*n)*Math.sin(i*n))/(Math.cos(r*n)*Math.cos(i*n)))/n,!isNaN(n)&&0!==n||(n=o/Math.cos(Math.PI/180*r)),this._point=e.subtract(a.getPixelOrigin()),this._radius=isNaN(n)?0:e.x-a.project([i,s-n]).x,this._radiusY=e.y-t.y):(o=h.unproject(h.project(this._latlng).subtract([this._mRadius,0])),this._point=a.latLngToLayerPoint(this._latlng),this._radius=this._point.x-a.latLngToLayerPoint(o).x),this._updateBounds()}});var yi=fi.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){c(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=ri,o=0,s=this._parts.length;o<s;o++)for(var r=this._parts[o],a=1,h=r.length;a<h;a++){var l,u,c=n(t,l=r[a-1],u=r[a],!0);c<e&&(e=c,i=n(t,l,u))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(this._map)return hi(this._defaultShape(),this._map.options.crs);throw new Error("Must add layer to map before using getCenter()")},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=w(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new s,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return I(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=I(t),n=0,o=t.length;n<o;n++)i?(e[n]=w(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new f;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),t=new p(t,t);this._rawPxBounds&&(this._pxBounds=new f([this._rawPxBounds.min.subtract(t),this._rawPxBounds.max.add(t)]))},_projectLatlngs:function(t,e,i){var n,o,s=t[0]instanceof v,r=t.length;if(s){for(o=[],n=0;n<r;n++)o[n]=this._map.latLngToLayerPoint(t[n]),i.extend(o[n]);e.push(o)}else for(n=0;n<r;n++)this._projectLatlngs(t[n],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],this._pxBounds&&this._pxBounds.intersects(t))if(this.options.noClip)this._parts=this._rings;else for(var e,i,n,o,s=this._parts,r=0,a=0,h=this._rings.length;r<h;r++)for(e=0,i=(o=this._rings[r]).length;e<i-1;e++)(n=ni(o[e],o[e+1],t,e,!0))&&(s[a]=s[a]||[],s[a].push(n[0]),n[1]===o[e+1]&&e!==i-2||(s[a].push(n[1]),a++))},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=ei(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,o,s,r,a,h=this._clickTolerance();if(this._pxBounds&&this._pxBounds.contains(t))for(i=0,s=this._parts.length;i<s;i++)for(n=0,o=(r=(a=this._parts[i]).length)-1;n<r;o=n++)if((e||0!==n)&&ii(t,a[o],a[n])<=h)return!0;return!1}});yi._flat=ai;var xi=yi.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(this._map)return $e(this._defaultShape(),this._map.options.crs);throw new Error("Must add layer to map before using getCenter()")},_convertLatLngs:function(t){var t=yi.prototype._convertLatLngs.call(this,t),e=t.length;return 2<=e&&t[0]instanceof v&&t[0].equals(t[e-1])&&t.pop(),t},_setLatLngs:function(t){yi.prototype._setLatLngs.call(this,t),I(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return(I(this._latlngs[0])?this._latlngs:this._latlngs[0])[0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,e=new p(e,e),t=new f(t.min.subtract(e),t.max.add(e));if(this._parts=[],this._pxBounds&&this._pxBounds.intersects(t))if(this.options.noClip)this._parts=this._rings;else for(var i,n=0,o=this._rings.length;n<o;n++)(i=Je(this._rings[n],t,!0)).length&&this._parts.push(i)},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e,i,n,o,s,r,a,h,l=!1;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(o=0,a=this._parts.length;o<a;o++)for(s=0,r=(h=(e=this._parts[o]).length)-1;s<h;r=s++)i=e[s],n=e[r],i.y>t.y!=n.y>t.y&&t.x<(n.x-i.x)*(t.y-i.y)/(n.y-i.y)+i.x&&(l=!l);return l||yi.prototype._containsPoint.call(this,t,!0)}});var wi=ci.extend({initialize:function(t,e){c(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e,i,n,o=d(t)?t:t.features;if(o){for(e=0,i=o.length;e<i;e++)((n=o[e]).geometries||n.geometry||n.features||n.coordinates)&&this.addData(n);return this}var s,r=this.options;return(!r.filter||r.filter(t))&&(s=bi(t,r))?(s.feature=Zi(t),s.defaultOptions=s.options,this.resetStyle(s),r.onEachFeature&&r.onEachFeature(t,s),this.addLayer(s)):this},resetStyle:function(t){return void 0===t?this.eachLayer(this.resetStyle,this):(t.options=l({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(e){return this.eachLayer(function(t){this._setLayerStyle(t,e)},this)},_setLayerStyle:function(t,e){t.setStyle&&("function"==typeof e&&(e=e(t.feature)),t.setStyle(e))}});function bi(t,e){var i,n,o,s,r="Feature"===t.type?t.geometry:t,a=r?r.coordinates:null,h=[],l=e&&e.pointToLayer,u=e&&e.coordsToLatLng||Li;if(!a&&!r)return null;switch(r.type){case"Point":return Pi(l,t,i=u(a),e);case"MultiPoint":for(o=0,s=a.length;o<s;o++)i=u(a[o]),h.push(Pi(l,t,i,e));return new ci(h);case"LineString":case"MultiLineString":return n=Ti(a,"LineString"===r.type?0:1,u),new yi(n,e);case"Polygon":case"MultiPolygon":return n=Ti(a,"Polygon"===r.type?1:2,u),new xi(n,e);case"GeometryCollection":for(o=0,s=r.geometries.length;o<s;o++){var c=bi({geometry:r.geometries[o],type:"Feature",properties:t.properties},e);c&&h.push(c)}return new ci(h);case"FeatureCollection":for(o=0,s=r.features.length;o<s;o++){var d=bi(r.features[o],e);d&&h.push(d)}return new ci(h);default:throw new Error("Invalid GeoJSON object.")}}function Pi(t,e,i,n){return t?t(e,i):new mi(i,n&&n.markersInheritOptions&&n)}function Li(t){return new v(t[1],t[0],t[2])}function Ti(t,e,i){for(var n,o=[],s=0,r=t.length;s<r;s++)n=e?Ti(t[s],e-1,i):(i||Li)(t[s]),o.push(n);return o}function Mi(t,e){return void 0!==(t=w(t)).alt?[i(t.lng,e),i(t.lat,e),i(t.alt,e)]:[i(t.lng,e),i(t.lat,e)]}function zi(t,e,i,n){for(var o=[],s=0,r=t.length;s<r;s++)o.push(e?zi(t[s],I(t[s])?0:e-1,i,n):Mi(t[s],n));return!e&&i&&0<o.length&&o.push(o[0].slice()),o}function Ci(t,e){return t.feature?l({},t.feature,{geometry:e}):Zi(e)}function Zi(t){return"Feature"===t.type||"FeatureCollection"===t.type?t:{type:"Feature",properties:{},geometry:t}}Tt={toGeoJSON:function(t){return Ci(this,{type:"Point",coordinates:Mi(this.getLatLng(),t)})}};function Si(t,e){return new wi(t,e)}mi.include(Tt),vi.include(Tt),gi.include(Tt),yi.include({toGeoJSON:function(t){var e=!I(this._latlngs);return Ci(this,{type:(e?"Multi":"")+"LineString",coordinates:zi(this._latlngs,e?1:0,!1,t)})}}),xi.include({toGeoJSON:function(t){var e=!I(this._latlngs),i=e&&!I(this._latlngs[0]),t=zi(this._latlngs,i?2:e?1:0,!0,t);return Ci(this,{type:(i?"Multi":"")+"Polygon",coordinates:t=e?t:[t]})}}),ui.include({toMultiPoint:function(e){var i=[];return this.eachLayer(function(t){i.push(t.toGeoJSON(e).geometry.coordinates)}),Ci(this,{type:"MultiPoint",coordinates:i})},toGeoJSON:function(e){var i,n,t=this.feature&&this.feature.geometry&&this.feature.geometry.type;return"MultiPoint"===t?this.toMultiPoint(e):(i="GeometryCollection"===t,n=[],this.eachLayer(function(t){t.toGeoJSON&&(t=t.toGeoJSON(e),i?n.push(t.geometry):"FeatureCollection"===(t=Zi(t)).type?n.push.apply(n,t.features):n.push(t))}),i?Ci(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n})}});var Mt=Si,Ei=o.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=g(e),c(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(M(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){T(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&fe(this._image),this},bringToBack:function(){return this._map&&ge(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=g(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t="IMG"===this._url.tagName,e=this._image=t?this._url:P("img");M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=u,e.onmousemove=u,e.onload=a(this.fire,this,"load"),e.onerror=a(this._overlayOnError,this,"error"),!this.options.crossOrigin&&""!==this.options.crossOrigin||(e.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t?this._url=e.src:(e.src=this._url,e.alt=this.options.alt)},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),t=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;be(this._image,t,e)},_reset:function(){var t=this._image,e=new f(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();Z(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){C(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&void 0!==this.options.zIndex&&null!==this.options.zIndex&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),ki=Ei.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t="VIDEO"===this._url.tagName,e=this._image=t?this._url:P("video");if(M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=u,e.onmousemove=u,e.onloadeddata=a(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],o=0;o<i.length;o++)n.push(i[o].src);this._url=0<i.length?n:[e.src]}else{d(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var s=0;s<this._url.length;s++){var r=P("source");r.src=this._url[s],e.appendChild(r)}}}});var Oi=Ei.extend({_initImage:function(){var t=this._image=this._url;M(t,"leaflet-image-layer"),this._zoomAnimated&&M(t,"leaflet-zoom-animated"),this.options.className&&M(t,this.options.className),t.onselectstart=u,t.onmousemove=u}});var Ai=o.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof v||d(t))?(this._latlng=w(t),c(this,e)):(c(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return(t=arguments.length?t:this._source._map).hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&C(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&C(this._container,1),this.bringToFront(),this.options.interactive&&(M(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(C(this._container,0),this._removeTimeout=setTimeout(a(T,void 0,this._container),200)):T(this._container),this.options.interactive&&(z(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=w(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&fe(this._container),this},bringToBack:function(){return this._map&&ge(this._container),this},_prepareOpen:function(t){if(!(i=this._source)._map)return!1;if(i instanceof ci){var e,i=null,n=this._source._layers;for(e in n)if(n[e]._map){i=n[e];break}if(!i)return!1;this._source=i}if(!t)if(i.getCenter)t=i.getCenter();else if(i.getLatLng)t=i.getLatLng();else{if(!i.getBounds)throw new Error("Unable to get source layer LatLng.");t=i.getBounds().getCenter()}return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e="function"==typeof this._content?this._content(this._source||this):this._content;if("string"==typeof e)t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){var t,e,i;this._map&&(e=this._map.latLngToLayerPoint(this._latlng),t=m(this.options.offset),i=this._getAnchor(),this._zoomAnimated?Z(this._container,e.add(i)):t=t.add(e).add(i),e=this._containerBottom=-t.y,i=this._containerLeft=-Math.round(this._containerWidth/2)+t.x,this._container.style.bottom=e+"px",this._container.style.left=i+"px")},_getAnchor:function(){return[0,0]}}),Bi=(A.include({_initOverlay:function(t,e,i,n){var o=e;return o instanceof t||(o=new t(n).setContent(e)),i&&o.setLatLng(i),o}}),o.include({_initOverlay:function(t,e,i,n){var o=i;return o instanceof t?(c(o,n),o._source=this):(o=e&&!n?e:new t(n,this)).setContent(i),o}}),Ai.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return!(t=arguments.length?t:this._source._map).hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,Ai.prototype.openOn.call(this,t)},onAdd:function(t){Ai.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof fi||this._source.on("preclick",Ae))},onRemove:function(t){Ai.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof fi||this._source.off("preclick",Ae))},getEvents:function(){var t=Ai.prototype.getEvents.call(this);return(void 0!==this.options.closeOnClick?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=P("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=P("div",t+"-content-wrapper",e);this._contentNode=P("div",t+"-content",i),Ie(e),Be(this._contentNode),S(e,"contextmenu",Ae),this._tipContainer=P("div",t+"-tip-container",e),this._tip=P("div",t+"-tip",this._tipContainer),this.options.closeButton&&((i=this._closeButton=P("a",t+"-close-button",e)).setAttribute("role","button"),i.setAttribute("aria-label","Close popup"),i.href="#close",i.innerHTML='<span aria-hidden="true">&#215;</span>',S(i,"click",function(t){O(t),this.close()},this))},_updateLayout:function(){var t=this._contentNode,e=t.style,i=(e.width="",e.whiteSpace="nowrap",t.offsetWidth),i=Math.min(i,this.options.maxWidth),i=(i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="",t.offsetHeight),n=this.options.maxHeight,o="leaflet-popup-scrolled";(n&&n<i?(e.height=n+"px",M):z)(t,o),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),e=this._getAnchor();Z(this._container,t.add(e))},_adjustPan:function(){var t,e,i,n,o,s,r,a;this.options.autoPan&&(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning?this._autopanning=!1:(t=this._map,e=parseInt(pe(this._container,"marginBottom"),10)||0,e=this._container.offsetHeight+e,a=this._containerWidth,(i=new p(this._containerLeft,-e-this._containerBottom))._add(Pe(this._container)),i=t.layerPointToContainerPoint(i),o=m(this.options.autoPanPadding),n=m(this.options.autoPanPaddingTopLeft||o),o=m(this.options.autoPanPaddingBottomRight||o),s=t.getSize(),r=0,i.x+a+o.x>s.x&&(r=i.x+a-s.x+o.x),i.x-r-n.x<(a=0)&&(r=i.x-n.x),i.y+e+o.y>s.y&&(a=i.y+e-s.y+o.y),i.y-a-n.y<0&&(a=i.y-n.y),(r||a)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([r,a]))))},_getAnchor:function(){return m(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}})),Ii=(A.mergeOptions({closePopupOnClick:!0}),A.include({openPopup:function(t,e,i){return this._initOverlay(Bi,t,e,i).openOn(this),this},closePopup:function(t){return(t=arguments.length?t:this._popup)&&t.close(),this}}),o.include({bindPopup:function(t,e){return this._popup=this._initOverlay(Bi,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof ci||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return!!this._popup&&this._popup.isOpen()},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){var e;this._popup&&this._map&&(Re(t),e=t.layer||t.target,this._popup._source!==e||e instanceof fi?(this._popup._source=e,this.openPopup(t.latlng)):this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng))},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){13===t.originalEvent.keyCode&&this._openPopup(t)}}),Ai.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){Ai.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){Ai.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=Ai.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=P("div",t),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+h(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i=this._map,n=this._container,o=i.latLngToContainerPoint(i.getCenter()),i=i.layerPointToContainerPoint(t),s=this.options.direction,r=n.offsetWidth,a=n.offsetHeight,h=m(this.options.offset),l=this._getAnchor(),i="top"===s?(e=r/2,a):"bottom"===s?(e=r/2,0):(e="center"===s?r/2:"right"===s?0:"left"===s?r:i.x<o.x?(s="right",0):(s="left",r+2*(h.x+l.x)),a/2);t=t.subtract(m(e,i,!0)).add(h).add(l),z(n,"leaflet-tooltip-right"),z(n,"leaflet-tooltip-left"),z(n,"leaflet-tooltip-top"),z(n,"leaflet-tooltip-bottom"),M(n,"leaflet-tooltip-"+s),Z(n,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&C(this._container,t)},_animateZoom:function(t){t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(t)},_getAnchor:function(){return m(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}})),Ri=(A.include({openTooltip:function(t,e,i){return this._initOverlay(Ii,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),o.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Ii,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){var e,i;!t&&this._tooltipHandlersAdded||(e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip},this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t)},openTooltip:function(t){return this._tooltip&&(this instanceof ci||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e="function"==typeof t.getElement&&t.getElement();e&&(S(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),S(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){t="function"==typeof t.getElement&&t.getElement();t&&t.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){var e;this._tooltip&&this._map&&(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag?(this._openOnceFlag=!0,(e=this)._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)})):(this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)))},_moveTooltip:function(t){var e=t.latlng;this._tooltip.options.sticky&&t.originalEvent&&(t=this._map.mouseEventToContainerPoint(t.originalEvent),t=this._map.containerPointToLayerPoint(t),e=this._map.layerPointToLatLng(t)),this._tooltip.setLatLng(e)}}),di.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var t=t&&"DIV"===t.tagName?t:document.createElement("div"),e=this.options;return e.html instanceof Element?(me(t),t.appendChild(e.html)):t.innerHTML=!1!==e.html?e.html:"",e.bgPos&&(e=m(e.bgPos),t.style.backgroundPosition=-e.x+"px "+-e.y+"px"),this._setIconStyles(t,"icon"),t},createShadow:function(){return null}}));di.Default=_i;var Ni=o.extend({options:{tileSize:256,opacity:1,updateWhenIdle:b.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){c(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),T(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(fe(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(ge(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){var t;return this._map&&(this._removeAllTiles(),(t=this._clampZoom(this._map.getZoom()))!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()),this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=j(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof p?t:new p(t,t)},_updateZIndex:function(){this._container&&void 0!==this.options.zIndex&&null!==this.options.zIndex&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e,i=this.getPane().children,n=-t(-1/0,1/0),o=0,s=i.length;o<s;o++)e=i[o].style.zIndex,i[o]!==this._container&&e&&(n=t(n,+e));isFinite(n)&&(this.options.zIndex=n+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!b.ielt9){C(this._container,this.options.opacity);var t,e=+new Date,i=!1,n=!1;for(t in this._tiles){var o,s=this._tiles[t];s.current&&s.loaded&&(o=Math.min(1,(e-s.loaded)/200),C(s.el,o),o<1?i=!0:(s.active?n=!0:this._onOpaqueTile(s),s.active=!0))}n&&!this._noPrune&&this._pruneTiles(),i&&(r(this._fadeFrame),this._fadeFrame=x(this._updateOpacity,this))}},_onOpaqueTile:u,_initContainer:function(){this._container||(this._container=P("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(void 0!==t){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(T(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],o=this._map;return n||((n=this._levels[t]={}).el=P("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,o.getCenter(),o.getZoom()),u(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n}},_onUpdateLevel:u,_onRemoveLevel:u,_onCreateLevel:u,_pruneTiles:function(){if(this._map){var t,e,i,n=this._map.getZoom();if(n>this.options.maxZoom||n<this.options.minZoom)this._removeAllTiles();else{for(t in this._tiles)(i=this._tiles[t]).retain=i.current;for(t in this._tiles)(i=this._tiles[t]).current&&!i.active&&(e=i.coords,this._retainParent(e.x,e.y,e.z,e.z-5)||this._retainChildren(e.x,e.y,e.z,e.z+2));for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)T(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var t=Math.floor(t/2),e=Math.floor(e/2),i=i-1,o=new p(+t,+e),o=(o.z=i,this._tileCoordsToKey(o)),o=this._tiles[o];return o&&o.active?o.retain=!0:(o&&o.loaded&&(o.retain=!0),n<i&&this._retainParent(t,e,i,n))},_retainChildren:function(t,e,i,n){for(var o=2*t;o<2*t+2;o++)for(var s=2*e;s<2*e+2;s++){var r=new p(o,s),r=(r.z=i+1,this._tileCoordsToKey(r)),r=this._tiles[r];r&&r.active?r.retain=!0:(r&&r.loaded&&(r.retain=!0),i+1<n&&this._retainChildren(o,s,i+1,n))}},_resetView:function(t){t=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),t,t)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return void 0!==e.minNativeZoom&&t<e.minNativeZoom?e.minNativeZoom:void 0!==e.maxNativeZoom&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var o=Math.round(e),o=void 0!==this.options.maxZoom&&o>this.options.maxZoom||void 0!==this.options.minZoom&&o<this.options.minZoom?void 0:this._clampZoom(o),s=this.options.updateWhenZooming&&o!==this._tileZoom;n&&!s||(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),void 0!==o&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),e=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();b.any3d?be(t.el,e,n):Z(t.el,e)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){this._map&&!this._map._animatingZoom&&this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),i=e.getZoomScale(i,this._tileZoom),t=e.project(t,this._tileZoom).floor(),e=e.getSize().divideBy(2*i);return new f(t.subtract(e),t.add(e))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(void 0===t&&(t=e.getCenter()),void 0!==this._tileZoom){var n,e=this._getTiledPixelBounds(t),o=this._pxBoundsToTileRange(e),s=o.getCenter(),r=[],e=this.options.keepBuffer,a=new f(o.getBottomLeft().subtract([e,-e]),o.getTopRight().add([e,-e]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(n in this._tiles){var h=this._tiles[n].coords;h.z===this._tileZoom&&a.contains(new p(h.x,h.y))||(this._tiles[n].current=!1)}if(1<Math.abs(i-this._tileZoom))this._setView(t,i);else{for(var l=o.min.y;l<=o.max.y;l++)for(var u=o.min.x;u<=o.max.x;u++){var c,d=new p(u,l);d.z=this._tileZoom,this._isValidTile(d)&&((c=this._tiles[this._tileCoordsToKey(d)])?c.current=!0:r.push(d))}if(r.sort(function(t,e){return t.distanceTo(s)-e.distanceTo(s)}),0!==r.length){this._loading||(this._loading=!0,this.fire("loading"));for(var _=document.createDocumentFragment(),u=0;u<r.length;u++)this._addTile(r[u],_);this._level.el.appendChild(_)}}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}return!this.options.bounds||(e=this._tileCoordsToBounds(t),g(this.options.bounds).overlaps(e))},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),i=n.add(i);return[e.unproject(n,t.z),e.unproject(i,t.z)]},_tileCoordsToBounds:function(t){t=this._tileCoordsToNwSe(t),t=new s(t[0],t[1]);return t=this.options.noWrap?t:this._map.wrapLatLngBounds(t)},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var t=t.split(":"),e=new p(+t[0],+t[1]);return e.z=+t[2],e},_removeTile:function(t){var e=this._tiles[t];e&&(T(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){M(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=u,t.onmousemove=u,b.ielt9&&this.options.opacity<1&&C(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),o=this.createTile(this._wrapCoords(t),a(this._tileReady,this,t));this._initTile(o),this.createTile.length<2&&x(a(this._tileReady,this,t,null,o)),Z(o,i),this._tiles[n]={el:o,coords:t,current:!0},e.appendChild(o),this.fire("tileloadstart",{tile:o,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);(i=this._tiles[n])&&(i.loaded=+new Date,this._map._fadeAnimated?(C(i.el,0),r(this._fadeFrame),this._fadeFrame=x(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||(M(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),b.ielt9||!this._map._fadeAnimated?x(this._pruneTiles,this):setTimeout(a(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new p(this._wrapX?H(t.x,this._wrapX):t.x,this._wrapY?H(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new f(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});var Di=Ni.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,(e=c(this,e)).detectRetina&&b.retina&&0<e.maxZoom?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),"string"==typeof e.subdomains&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&void 0===e&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return S(i,"load",a(this._tileOnLoad,this,e,i)),S(i,"error",a(this._tileOnError,this,e,i)),!this.options.crossOrigin&&""!==this.options.crossOrigin||(i.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),"string"==typeof this.options.referrerPolicy&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:b.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};return this._map&&!this._map.options.crs.infinite&&(t=this._globalTileRange.max.y-t.y,this.options.tms&&(e.y=t),e["-y"]=t),q(this._url,l(e,this.options))},_tileOnLoad:function(t,e){b.ielt9?setTimeout(a(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom;return(t=this.options.zoomReverse?e-t:t)+this.options.zoomOffset},_getSubdomain:function(t){t=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[t]},_abortLoading:function(){var t,e,i;for(t in this._tiles)this._tiles[t].coords.z!==this._tileZoom&&((i=this._tiles[t].el).onload=u,i.onerror=u,i.complete||(i.src=K,e=this._tiles[t].coords,T(i),delete this._tiles[t],this.fire("tileabort",{tile:i,coords:e})))},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",K),Ni.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(this._map&&(!i||i.getAttribute("src")!==K))return Ni.prototype._tileReady.call(this,t,e,i)}});function ji(t,e){return new Di(t,e)}var Hi=Di.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i,n=l({},this.defaultWmsParams);for(i in e)i in this.options||(n[i]=e[i]);var t=(e=c(this,e)).detectRetina&&b.retina?2:1,o=this.getTileSize();n.width=o.x*t,n.height=o.y*t,this.wmsParams=n},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=1.3<=this._wmsVersion?"crs":"srs";this.wmsParams[e]=this._crs.code,Di.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,i=_(i.project(e[0]),i.project(e[1])),e=i.min,i=i.max,e=(1.3<=this._wmsVersion&&this._crs===li?[e.y,e.x,i.y,i.x]:[e.x,e.y,i.x,i.y]).join(","),i=Di.prototype.getTileUrl.call(this,t);return i+U(this.wmsParams,i,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+e},setParams:function(t,e){return l(this.wmsParams,t),e||this.redraw(),this}});Di.WMS=Hi,ji.wms=function(t,e){return new Hi(t,e)};var Wi=o.extend({options:{padding:.1},initialize:function(t){c(this,t),h(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),M(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,e),n=n.multiplyBy(-i).add(o).subtract(this._map._getNewPixelOrigin(t,e));b.any3d?be(this._container,n,i):Z(this._container,n)},_reset:function(){for(var t in this._update(),this._updateTransform(this._center,this._zoom),this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new f(i,i.add(e.multiplyBy(1+2*t)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Fi=Wi.extend({options:{tolerance:0},getEvents:function(){var t=Wi.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Wi.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");S(t,"mousemove",this._onMouseMove,this),S(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),S(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){r(this._redrawRequest),delete this._ctx,T(this._container),k(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){for(var t in this._redrawBounds=null,this._layers)this._layers[t]._update();this._redraw()}},_update:function(){var t,e,i,n;this._map._animatingZoom&&this._bounds||(Wi.prototype._update.call(this),t=this._bounds,e=this._container,i=t.getSize(),n=b.retina?2:1,Z(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",b.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update"))},_reset:function(){Wi.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t);t=(this._layers[h(t)]=t)._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=t),this._drawLast=t,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,e=e.prev;i?i.prev=e:this._drawLast=e,e?e.next=i:this._drawFirst=i,delete t._order,delete this._layers[h(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if("string"==typeof t.options.dashArray){for(var e,i=t.options.dashArray.split(/[, ]+/),n=[],o=0;o<i.length;o++){if(e=Number(i[o]),isNaN(e))return;n.push(e)}t.options._dashArray=n}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||x(this._redraw,this))},_extendRedrawBounds:function(t){var e;t._pxBounds&&(e=(t.options.weight||0)+1,this._redrawBounds=this._redrawBounds||new f,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e])))},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t,e=this._redrawBounds;e?(t=e.getSize(),this._ctx.clearRect(e.min.x,e.min.y,t.x,t.y)):(this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore())},_draw:function(){var t,e,i=this._redrawBounds;this._ctx.save(),i&&(e=i.getSize(),this._ctx.beginPath(),this._ctx.rect(i.min.x,i.min.y,e.x,e.y),this._ctx.clip()),this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!i||t._pxBounds&&t._pxBounds.intersects(i))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,o,s,r=t._parts,a=r.length,h=this._ctx;if(a){for(h.beginPath(),i=0;i<a;i++){for(n=0,o=r[i].length;n<o;n++)s=r[i][n],h[n?"lineTo":"moveTo"](s.x,s.y);e&&h.closePath()}this._fillStroke(h,t)}}},_updateCircle:function(t){var e,i,n,o;this._drawing&&!t._empty()&&(e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),1!=(o=(Math.max(Math.round(t._radiusY),1)||n)/n)&&(i.save(),i.scale(1,o)),i.beginPath(),i.arc(e.x,e.y/o,n,0,2*Math.PI,!1),1!=o&&i.restore(),this._fillStroke(i,t))},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&0!==i.weight&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e,i,n=this._map.mouseEventToLayerPoint(t),o=this._drawFirst;o;o=o.next)(e=o.layer).options.interactive&&e._containsPoint(n)&&(("click"===t.type||"preclick"===t.type)&&this._map._draggableMoved(e)||(i=e));this._fireEvent(!!i&&[i],t)},_onMouseMove:function(t){var e;!this._map||this._map.dragging.moving()||this._map._animatingZoom||(e=this._map.mouseEventToLayerPoint(t),this._handleMouseHover(t,e))},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(z(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,o=this._drawFirst;o;o=o.next)(i=o.layer).options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&(M(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(!!this._hoveredLayer&&[this._hoveredLayer],t),this._mouseHoverThrottled=!0,setTimeout(a(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e,i,n=t._order;n&&(e=n.next,i=n.prev,e&&((e.prev=i)?i.next=e:e&&(this._drawFirst=e),n.prev=this._drawLast,(this._drawLast.next=n).next=null,this._drawLast=n,this._requestRedraw(t)))},_bringToBack:function(t){var e,i,n=t._order;n&&(e=n.next,(i=n.prev)&&((i.next=e)?e.prev=i:i&&(this._drawLast=i),n.prev=null,n.next=this._drawFirst,this._drawFirst.prev=n,this._drawFirst=n,this._requestRedraw(t)))}});function Ui(t){return b.canvas?new Fi(t):null}var Vi=function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch(t){}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}}(),zt={_initContainer:function(){this._container=P("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Wi.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=Vi("shape");M(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=Vi("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[h(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;T(e),t.removeInteractiveTarget(e),delete this._layers[h(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,o=t._container;o.stroked=!!n.stroke,o.filled=!!n.fill,n.stroke?(e=e||(t._stroke=Vi("stroke")),o.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=d(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(o.removeChild(e),t._stroke=null),n.fill?(i=i||(t._fill=Vi("fill")),o.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(o.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,23592600")},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){fe(t._container)},_bringToBack:function(t){ge(t._container)}},qi=b.vml?Vi:ct,Gi=Wi.extend({_initContainer:function(){this._container=qi("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=qi("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){T(this._container),k(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){var t,e,i;this._map._animatingZoom&&this._bounds||(Wi.prototype._update.call(this),e=(t=this._bounds).getSize(),i=this._container,this._svgSize&&this._svgSize.equals(e)||(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),Z(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update"))},_initPath:function(t){var e=t._path=qi("path");t.options.className&&M(e,t.options.className),t.options.interactive&&M(e,"leaflet-interactive"),this._updateStyle(t),this._layers[h(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){T(t._path),t.removeInteractiveTarget(t._path),delete this._layers[h(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,t=t.options;e&&(t.stroke?(e.setAttribute("stroke",t.color),e.setAttribute("stroke-opacity",t.opacity),e.setAttribute("stroke-width",t.weight),e.setAttribute("stroke-linecap",t.lineCap),e.setAttribute("stroke-linejoin",t.lineJoin),t.dashArray?e.setAttribute("stroke-dasharray",t.dashArray):e.removeAttribute("stroke-dasharray"),t.dashOffset?e.setAttribute("stroke-dashoffset",t.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),t.fill?(e.setAttribute("fill",t.fillColor||t.color),e.setAttribute("fill-opacity",t.fillOpacity),e.setAttribute("fill-rule",t.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,dt(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n="a"+i+","+(Math.max(Math.round(t._radiusY),1)||i)+" 0 1,0 ",e=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+n+2*i+",0 "+n+2*-i+",0 ";this._setPath(t,e)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){fe(t._path)},_bringToBack:function(t){ge(t._path)}});function Ki(t){return b.svg||b.vml?new Gi(t):null}b.vml&&Gi.include(zt),A.include({getRenderer:function(t){t=(t=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer)||(this._renderer=this._createRenderer());return this.hasLayer(t)||this.addLayer(t),t},_getPaneRenderer:function(t){var e;return"overlayPane"!==t&&void 0!==t&&(void 0===(e=this._paneRenderers[t])&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e)},_createRenderer:function(t){return this.options.preferCanvas&&Ui(t)||Ki(t)}});var Yi=xi.extend({initialize:function(t,e){xi.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return[(t=g(t)).getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});Gi.create=qi,Gi.pointsToPath=dt,wi.geometryToLayer=bi,wi.coordsToLatLng=Li,wi.coordsToLatLngs=Ti,wi.latLngToCoords=Mi,wi.latLngsToCoords=zi,wi.getFeature=Ci,wi.asFeature=Zi,A.mergeOptions({boxZoom:!0});var _t=n.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){S(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){k(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){T(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){0!==this._resetStateTimeout&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||1!==t.which&&1!==t.button)return!1;this._clearDeferredResetState(),this._resetState(),re(),Le(),this._startPoint=this._map.mouseEventToContainerPoint(t),S(document,{contextmenu:Re,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=P("div","leaflet-zoom-box",this._container),M(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var t=new f(this._point,this._startPoint),e=t.getSize();Z(this._box,t.min),this._box.style.width=e.x+"px",this._box.style.height=e.y+"px"},_finish:function(){this._moved&&(T(this._box),z(this._container,"leaflet-crosshair")),ae(),Te(),k(document,{contextmenu:Re,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){1!==t.which&&1!==t.button||(this._finish(),this._moved&&(this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(a(this._resetState,this),0),t=new s(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point)),this._map.fitBounds(t).fire("boxzoomend",{boxZoomBounds:t})))},_onKeyDown:function(t){27===t.keyCode&&(this._finish(),this._clearDeferredResetState(),this._resetState())}}),Ct=(A.addInitHook("addHandler","boxZoom",_t),A.mergeOptions({doubleClickZoom:!0}),n.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,i=t.originalEvent.shiftKey?i-n:i+n;"center"===e.options.doubleClickZoom?e.setZoom(i):e.setZoomAround(t.containerPoint,i)}})),Zt=(A.addInitHook("addHandler","doubleClickZoom",Ct),A.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0}),n.extend({addHooks:function(){var t;this._draggable||(t=this._map,this._draggable=new Xe(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))),M(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){z(this._map._container,"leaflet-grab"),z(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t,e=this._map;e._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity?(t=g(this._map.options.maxBounds),this._offsetLimit=_(this._map.latLngToContainerPoint(t.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(t.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))):this._offsetLimit=null,e.fire("movestart").fire("dragstart"),e.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){var e,i;this._map.options.inertia&&(e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos,this._positions.push(i),this._times.push(e),this._prunePositions(e)),this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;1<this._positions.length&&50<t-this._times[0];)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){var t,e;this._viscosity&&this._offsetLimit&&(t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit,t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t))},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,o=(n-e+i)%t+e-i,n=(n+e+i)%t-e-i,t=Math.abs(o+i)<Math.abs(n+i)?o:n;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=t},_onDragEnd:function(t){var e,i,n,o,s=this._map,r=s.options,a=!r.inertia||t.noInertia||this._times.length<2;s.fire("dragend",t),!a&&(this._prunePositions(+new Date),t=this._lastPos.subtract(this._positions[0]),a=(this._lastTime-this._times[0])/1e3,e=r.easeLinearity,a=(t=t.multiplyBy(e/a)).distanceTo([0,0]),i=Math.min(r.inertiaMaxSpeed,a),t=t.multiplyBy(i/a),n=i/(r.inertiaDeceleration*e),(o=t.multiplyBy(-n/2).round()).x||o.y)?(o=s._limitOffset(o,s.options.maxBounds),x(function(){s.panBy(o,{duration:n,easeLinearity:e,noMoveStart:!0,animate:!0})})):s.fire("moveend")}})),St=(A.addInitHook("addHandler","dragging",Zt),A.mergeOptions({keyboard:!0,keyboardPanDelta:80}),n.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),S(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),k(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){var t,e,i;this._focused||(i=document.body,t=document.documentElement,e=i.scrollTop||t.scrollTop,i=i.scrollLeft||t.scrollLeft,this._map._container.focus(),window.scrollTo(i,e))},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){for(var e=this._panKeys={},i=this.keyCodes,n=0,o=i.left.length;n<o;n++)e[i.left[n]]=[-1*t,0];for(n=0,o=i.right.length;n<o;n++)e[i.right[n]]=[t,0];for(n=0,o=i.down.length;n<o;n++)e[i.down[n]]=[0,t];for(n=0,o=i.up.length;n<o;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){for(var e=this._zoomKeys={},i=this.keyCodes,n=0,o=i.zoomIn.length;n<o;n++)e[i.zoomIn[n]]=t;for(n=0,o=i.zoomOut.length;n<o;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){S(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){k(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e,i,n=t.keyCode,o=this._map;if(n in this._panKeys)o._panAnim&&o._panAnim._inProgress||(i=this._panKeys[n],t.shiftKey&&(i=m(i).multiplyBy(3)),o.options.maxBounds&&(i=o._limitOffset(m(i),o.options.maxBounds)),o.options.worldCopyJump?(e=o.wrapLatLng(o.unproject(o.project(o.getCenter()).add(i))),o.panTo(e)):o.panBy(i));else if(n in this._zoomKeys)o.setZoom(o.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[n]);else{if(27!==n||!o._popup||!o._popup.options.closeOnEscapeKey)return;o.closePopup()}Re(t)}}})),Et=(A.addInitHook("addHandler","keyboard",St),A.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60}),n.extend({addHooks:function(){S(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){k(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=He(t),i=this._map.options.wheelDebounceTime,e=(this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date),Math.max(i-(+new Date-this._startTime),0));clearTimeout(this._timer),this._timer=setTimeout(a(this._performZoom,this),e),Re(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0,n=(t._stop(),this._delta/(4*this._map.options.wheelPxPerZoomLevel)),n=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,i=i?Math.ceil(n/i)*i:n,n=t._limitZoom(e+(0<this._delta?i:-i))-e;this._delta=0,this._startTime=null,n&&("center"===t.options.scrollWheelZoom?t.setZoom(e+n):t.setZoomAround(this._lastMousePos,e+n))}})),kt=(A.addInitHook("addHandler","scrollWheelZoom",Et),A.mergeOptions({tapHold:b.touchNative&&b.safari&&b.mobile,tapTolerance:15}),n.extend({addHooks:function(){S(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){k(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){var e;clearTimeout(this._holdTimeout),1===t.touches.length&&(e=t.touches[0],this._startPos=this._newPos=new p(e.clientX,e.clientY),this._holdTimeout=setTimeout(a(function(){this._cancel(),this._isTapValid()&&(S(document,"touchend",O),S(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),600),S(document,"touchend touchcancel contextmenu",this._cancel,this),S(document,"touchmove",this._onMove,this))},_cancelClickPrevent:function t(){k(document,"touchend",O),k(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),k(document,"touchend touchcancel contextmenu",this._cancel,this),k(document,"touchmove",this._onMove,this)},_onMove:function(t){t=t.touches[0];this._newPos=new p(t.clientX,t.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){t=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});t._simulated=!0,e.target.dispatchEvent(t)}})),Ot=(A.addInitHook("addHandler","tapHold",kt),A.mergeOptions({touchZoom:b.touch,bounceAtZoomLimits:!0}),n.extend({addHooks:function(){M(this._map._container,"leaflet-touch-zoom"),S(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){z(this._map._container,"leaflet-touch-zoom"),k(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e,i,n=this._map;!t.touches||2!==t.touches.length||n._animatingZoom||this._zooming||(e=n.mouseEventToContainerPoint(t.touches[0]),i=n.mouseEventToContainerPoint(t.touches[1]),this._centerPoint=n.getSize()._divideBy(2),this._startLatLng=n.containerPointToLatLng(this._centerPoint),"center"!==n.options.touchZoom&&(this._pinchStartLatLng=n.containerPointToLatLng(e.add(i)._divideBy(2))),this._startDist=e.distanceTo(i),this._startZoom=n.getZoom(),this._moved=!1,this._zooming=!0,n._stop(),S(document,"touchmove",this._onTouchMove,this),S(document,"touchend touchcancel",this._onTouchEnd,this),O(t))},_onTouchMove:function(t){if(t.touches&&2===t.touches.length&&this._zooming){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),o=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(o,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&o<1||this._zoom>e.getMaxZoom()&&1<o)&&(this._zoom=e._limitZoom(this._zoom)),"center"===e.options.touchZoom){if(this._center=this._startLatLng,1==o)return}else{i=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(1==o&&0===i.x&&0===i.y)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(i),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),r(this._animRequest);n=a(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=x(n,this,!0),O(t)}},_onTouchEnd:function(){this._moved&&this._zooming?(this._zooming=!1,r(this._animRequest),k(document,"touchmove",this._onTouchMove,this),k(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))):this._zooming=!1}})),Xi=(A.addInitHook("addHandler","touchZoom",Ot),A.BoxZoom=_t,A.DoubleClickZoom=Ct,A.Drag=Zt,A.Keyboard=St,A.ScrollWheelZoom=Et,A.TapHold=kt,A.TouchZoom=Ot,t.Bounds=f,t.Browser=b,t.CRS=ot,t.Canvas=Fi,t.Circle=vi,t.CircleMarker=gi,t.Class=et,t.Control=B,t.DivIcon=Ri,t.DivOverlay=Ai,t.DomEvent=mt,t.DomUtil=pt,t.Draggable=Xe,t.Evented=it,t.FeatureGroup=ci,t.GeoJSON=wi,t.GridLayer=Ni,t.Handler=n,t.Icon=di,t.ImageOverlay=Ei,t.LatLng=v,t.LatLngBounds=s,t.Layer=o,t.LayerGroup=ui,t.LineUtil=vt,t.Map=A,t.Marker=mi,t.Mixin=ft,t.Path=fi,t.Point=p,t.PolyUtil=gt,t.Polygon=xi,t.Polyline=yi,t.Popup=Bi,t.PosAnimation=Fe,t.Projection=wt,t.Rectangle=Yi,t.Renderer=Wi,t.SVG=Gi,t.SVGOverlay=Oi,t.TileLayer=Di,t.Tooltip=Ii,t.Transformation=at,t.Util=tt,t.VideoOverlay=ki,t.bind=a,t.bounds=_,t.canvas=Ui,t.circle=function(t,e,i){return new vi(t,e,i)},t.circleMarker=function(t,e){return new gi(t,e)},t.control=Ue,t.divIcon=function(t){return new Ri(t)},t.extend=l,t.featureGroup=function(t,e){return new ci(t,e)},t.geoJSON=Si,t.geoJson=Mt,t.gridLayer=function(t){return new Ni(t)},t.icon=function(t){return new di(t)},t.imageOverlay=function(t,e,i){return new Ei(t,e,i)},t.latLng=w,t.latLngBounds=g,t.layerGroup=function(t,e){return new ui(t,e)},t.map=function(t,e){return new A(t,e)},t.marker=function(t,e){return new mi(t,e)},t.point=m,t.polygon=function(t,e){return new xi(t,e)},t.polyline=function(t,e){return new yi(t,e)},t.popup=function(t,e){return new Bi(t,e)},t.rectangle=function(t,e){return new Yi(t,e)},t.setOptions=c,t.stamp=h,t.svg=Ki,t.svgOverlay=function(t,e,i){return new Oi(t,e,i)},t.tileLayer=ji,t.tooltip=function(t,e){return new Ii(t,e)},t.transformation=ht,t.version="1.9.4",t.videoOverlay=function(t,e,i){return new ki(t,e,i)},local.L);t.noConflict=function(){return local.L=Xi,this},local.L=t})({}); return local.L; };
/* Copyright (c) 2021 MapLibre contributors

Copyright (c) 2014, Mapbox

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 */
const vpMaplibreLayer = (L, lib) => { const out={}; (function(exports, leaflet, maplibre_gl) {
	Object.defineProperty(exports, "__esModule", { value: true });
	//#region \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
			key = keys[i];
			if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: ((k) => from[k]).bind(null, key),
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	//#endregion
	leaflet = __toESM(leaflet, 1);
	maplibre_gl = __toESM(maplibre_gl, 1);
	//#region src/leaflet-maplibre-gl.mjs
	var L = leaflet.default || leaflet;
	var MaplibreGL = L.Layer.extend({
		options: {
			updateInterval: 32,
			padding: .1,
			interactive: false,
			pane: "tilePane"
		},
		initialize: function(options) {
			L.setOptions(this, options);
			this._throttledUpdate = L.Util.throttle(this._update, this.options.updateInterval, this);
		},
		onAdd: function(map) {
			if (!this._container) this._initContainer();
			var paneName = this.getPaneName();
			map.getPane(paneName).appendChild(this._container);
			this._initGL();
			this._offset = this._map.containerPointToLayerPoint([0, 0]);
			if (map.options.zoomAnimation) L.DomEvent.on(map._proxy, L.DomUtil.TRANSITION_END, this._transitionEnd, this);
		},
		onRemove: function(map) {
			if (this._map._proxy && this._map.options.zoomAnimation) L.DomEvent.off(this._map._proxy, L.DomUtil.TRANSITION_END, this._transitionEnd, this);
			var paneName = this.getPaneName();
			map.getPane(paneName).removeChild(this._container);
			this._glMap.remove();
			this._glMap = null;
		},
		getEvents: function() {
			return {
				move: this._throttledUpdate,
				zoomanim: this._animateZoom,
				zoom: this._pinchZoom,
				zoomstart: this._zoomStart,
				zoomend: this._zoomEnd,
				resize: this._resize
			};
		},
		getAttribution: function() {
			if (this.options.attributionControl) return this.options.attributionControl.customAttribution;
			var map = this._glMap;
			if (map && this.options.attributionControl !== false) {
				var style = map.getStyle();
				if (style && style.sources) return Object.keys(style.sources).map(function(sourceId) {
					var source = map.getSource(sourceId);
					return source && typeof source.attribution === "string" ? source.attribution.trim() : null;
				}).filter(Boolean).join(", ");
			}
			return "";
		},
		getMaplibreMap: function() {
			return this._glMap;
		},
		getCanvas: function() {
			return this._glMap.getCanvas();
		},
		getSize: function() {
			return this._map.getSize().multiplyBy(1 + this.options.padding * 2);
		},
		getBounds: function() {
			var halfSize = this.getSize().multiplyBy(.5);
			var center = this._map.latLngToContainerPoint(this._map.getCenter());
			return L.latLngBounds(this._map.containerPointToLatLng(center.subtract(halfSize)), this._map.containerPointToLatLng(center.add(halfSize)));
		},
		getContainer: function() {
			return this._container;
		},
		getPaneName: function() {
			return this._map.getPane(this.options.pane) ? this.options.pane : "tilePane";
		},
		_roundPoint: function(p) {
			return {
				x: Math.round(p.x),
				y: Math.round(p.y)
			};
		},
		_initContainer: function() {
			var container = this._container = L.DomUtil.create("div", "leaflet-gl-layer");
			this._resizeContainer();
			var offset = this._map.getSize().multiplyBy(this.options.padding);
			var topLeft = this._map.containerPointToLayerPoint([0, 0]).subtract(offset);
			L.DomUtil.setPosition(container, this._roundPoint(topLeft));
		},
		_resizeContainer: function() {
			var size = this.getSize();
			this._container.style.width = size.x + "px";
			this._container.style.height = size.y + "px";
		},
		_initGL: function() {
			var center = this._map.getCenter();
			var options = L.extend({}, this.options, {
				container: this._container,
				center: [center.lng, center.lat],
				zoom: this._map.getZoom() - 1,
				attributionControl: false
			});
			this._glMap = new maplibre_gl.Map(options);
			var _map = this._map;
			var _currentAttribution = this.getAttribution();
			var _getAttribution = this.getAttribution.bind(this);
			this._glMap.on("load", function() {
				if (_map && _map.attributionControl) {
					_map.attributionControl.removeAttribution(_currentAttribution);
					_map.attributionControl.addAttribution(_getAttribution());
				}
			});
			if (this._glMap.setTransformConstrain) this._glMap.setTransformConstrain(function(center, zoom) {
				return {
					center,
					zoom
				};
			});
			else {
				var transform = this._glMap.transform;
				var transformProto = Object.getPrototypeOf(transform);
				var latRangeDescriptor = Object.getOwnPropertyDescriptor(transformProto, "latRange");
				if (!latRangeDescriptor || latRangeDescriptor.set || latRangeDescriptor.writable) transform.latRange = null;
				var maxValidLatitudeDescriptor = Object.getOwnPropertyDescriptor(transformProto, "maxValidLatitude");
				if (!maxValidLatitudeDescriptor || maxValidLatitudeDescriptor.set || maxValidLatitudeDescriptor.writable) transform.maxValidLatitude = Infinity;
				if (transform._helper && transform._helper._latRange) transform._helper._latRange = [-Infinity, Infinity];
			}
			this._transformGL(this._glMap);
			if (this._glMap._canvas.canvas) this._glMap._actualCanvas = this._glMap._canvas.canvas;
			else this._glMap._actualCanvas = this._glMap._canvas;
			var canvas = this._glMap._actualCanvas;
			L.DomUtil.addClass(canvas, "leaflet-image-layer");
			L.DomUtil.addClass(canvas, "leaflet-zoom-animated");
			if (this.options.interactive) L.DomUtil.addClass(canvas, "leaflet-interactive");
			if (this.options.className) L.DomUtil.addClass(canvas, this.options.className);
		},
		_update: function(e) {
			if (!this._map) return;
			this._offset = this._map.containerPointToLayerPoint([0, 0]);
			if (this._zooming) return;
			var container = this._container, gl = this._glMap, offset = this._map.getSize().multiplyBy(this.options.padding), topLeft = this._map.containerPointToLayerPoint([0, 0]).subtract(offset);
			L.DomUtil.setPosition(container, this._roundPoint(topLeft));
			this._transformGL(gl);
		},
		_transformGL: function(gl) {
			var center = this._map.getCenter();
			gl.jumpTo({
				center: [center.lng, center.lat],
				zoom: this._map.getZoom() - 1
			});
		},
		_pinchZoom: function(e) {
			this._glMap.jumpTo({
				zoom: this._map.getZoom() - 1,
				center: this._map.getCenter()
			});
		},
		_animateZoom: function(e) {
			var scale = this._map.getZoomScale(e.zoom);
			var padding = this._map.getSize().multiplyBy(this.options.padding * scale);
			var viewHalf = this.getSize()._divideBy(2);
			var topLeft = this._map.project(e.center, e.zoom)._subtract(viewHalf)._add(this._map._getMapPanePos().add(padding))._round();
			var offset = this._map.project(this._map.getBounds().getNorthWest(), e.zoom)._subtract(topLeft);
			L.DomUtil.setTransform(this._glMap._actualCanvas, offset.subtract(this._offset), scale);
		},
		_zoomStart: function(e) {
			this._zooming = true;
		},
		_zoomEnd: function() {
			var scale = this._map.getZoomScale(this._map.getZoom());
			L.DomUtil.setTransform(this._glMap._actualCanvas, null, scale);
			this._zooming = false;
			this._update();
		},
		_transitionEnd: function(e) {
			L.Util.requestAnimFrame(function() {
				var zoom = this._map.getZoom();
				var center = this._map.getCenter();
				var offset = this._map.latLngToContainerPoint(this._map.getBounds().getNorthWest());
				this._resizeContainer();
				L.DomUtil.setTransform(this._glMap._actualCanvas, offset, 1);
				this._glMap.once("moveend", L.Util.bind(function() {
					this._zoomEnd();
				}, this));
				this._glMap.jumpTo({
					center,
					zoom: zoom - 1
				});
			}, this);
		},
		_resize: function(e) {
			this._transitionEnd(e);
		}
	});
	var maplibreGL = function(options) {
		return new MaplibreGL(options);
	};
	if (Object.isExtensible(L)) {
		L.MaplibreGL = MaplibreGL;
		L.maplibreGL = maplibreGL;
	}
	//#endregion
	exports.MaplibreGL = MaplibreGL;
	exports.default = maplibreGL;
	exports.maplibreGL = maplibreGL;
})(out, L, lib); return out; };
const VP_MAP_CSS = "/* required styles */\n\n.leaflet-pane,\n.leaflet-tile,\n.leaflet-marker-icon,\n.leaflet-marker-shadow,\n.leaflet-tile-container,\n.leaflet-pane > svg,\n.leaflet-pane > canvas,\n.leaflet-zoom-box,\n.leaflet-image-layer,\n.leaflet-layer {\n\tposition: absolute;\n\tleft: 0;\n\ttop: 0;\n\t}\n.leaflet-container {\n\toverflow: hidden;\n\t}\n.leaflet-tile,\n.leaflet-marker-icon,\n.leaflet-marker-shadow {\n\t-webkit-user-select: none;\n\t   -moz-user-select: none;\n\t        user-select: none;\n\t  -webkit-user-drag: none;\n\t}\n/* Prevents IE11 from highlighting tiles in blue */\n.leaflet-tile::selection {\n\tbackground: transparent;\n}\n/* Safari renders non-retina tile on retina better with this, but Chrome is worse */\n.leaflet-safari .leaflet-tile {\n\timage-rendering: -webkit-optimize-contrast;\n\t}\n/* hack that prevents hw layers \"stretching\" when loading new tiles */\n.leaflet-safari .leaflet-tile-container {\n\twidth: 1600px;\n\theight: 1600px;\n\t-webkit-transform-origin: 0 0;\n\t}\n.leaflet-marker-icon,\n.leaflet-marker-shadow {\n\tdisplay: block;\n\t}\n/* .leaflet-container svg: reset svg max-width decleration shipped in Joomla! (joomla.org) 3.x */\n/* .leaflet-container img: map is broken in FF if you have max-width: 100% on tiles */\n.leaflet-container .leaflet-overlay-pane svg {\n\tmax-width: none !important;\n\tmax-height: none !important;\n\t}\n.leaflet-container .leaflet-marker-pane img,\n.leaflet-container .leaflet-shadow-pane img,\n.leaflet-container .leaflet-tile-pane img,\n.leaflet-container img.leaflet-image-layer,\n.leaflet-container .leaflet-tile {\n\tmax-width: none !important;\n\tmax-height: none !important;\n\twidth: auto;\n\tpadding: 0;\n\t}\n\n.leaflet-container img.leaflet-tile {\n\t/* See: https://bugs.chromium.org/p/chromium/issues/detail?id=600120 */\n\tmix-blend-mode: plus-lighter;\n}\n\n.leaflet-container.leaflet-touch-zoom {\n\t-ms-touch-action: pan-x pan-y;\n\ttouch-action: pan-x pan-y;\n\t}\n.leaflet-container.leaflet-touch-drag {\n\t-ms-touch-action: pinch-zoom;\n\t/* Fallback for FF which doesn't support pinch-zoom */\n\ttouch-action: none;\n\ttouch-action: pinch-zoom;\n}\n.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom {\n\t-ms-touch-action: none;\n\ttouch-action: none;\n}\n.leaflet-container {\n\t-webkit-tap-highlight-color: transparent;\n}\n.leaflet-container a {\n\t-webkit-tap-highlight-color: rgba(51, 181, 229, 0.4);\n}\n.leaflet-tile {\n\tfilter: inherit;\n\tvisibility: hidden;\n\t}\n.leaflet-tile-loaded {\n\tvisibility: inherit;\n\t}\n.leaflet-zoom-box {\n\twidth: 0;\n\theight: 0;\n\t-moz-box-sizing: border-box;\n\t     box-sizing: border-box;\n\tz-index: 800;\n\t}\n/* workaround for https://bugzilla.mozilla.org/show_bug.cgi?id=888319 */\n.leaflet-overlay-pane svg {\n\t-moz-user-select: none;\n\t}\n\n.leaflet-pane         { z-index: 400; }\n\n.leaflet-tile-pane    { z-index: 200; }\n.leaflet-overlay-pane { z-index: 400; }\n.leaflet-shadow-pane  { z-index: 500; }\n.leaflet-marker-pane  { z-index: 600; }\n.leaflet-tooltip-pane   { z-index: 650; }\n.leaflet-popup-pane   { z-index: 700; }\n\n.leaflet-map-pane canvas { z-index: 100; }\n.leaflet-map-pane svg    { z-index: 200; }\n\n.leaflet-vml-shape {\n\twidth: 1px;\n\theight: 1px;\n\t}\n.lvml {\n\tbehavior: url(#default#VML);\n\tdisplay: inline-block;\n\tposition: absolute;\n\t}\n\n\n/* control positioning */\n\n.leaflet-control {\n\tposition: relative;\n\tz-index: 800;\n\tpointer-events: visiblePainted; /* IE 9-10 doesn't have auto */\n\tpointer-events: auto;\n\t}\n.leaflet-top,\n.leaflet-bottom {\n\tposition: absolute;\n\tz-index: 1000;\n\tpointer-events: none;\n\t}\n.leaflet-top {\n\ttop: 0;\n\t}\n.leaflet-right {\n\tright: 0;\n\t}\n.leaflet-bottom {\n\tbottom: 0;\n\t}\n.leaflet-left {\n\tleft: 0;\n\t}\n.leaflet-control {\n\tfloat: left;\n\tclear: both;\n\t}\n.leaflet-right .leaflet-control {\n\tfloat: right;\n\t}\n.leaflet-top .leaflet-control {\n\tmargin-top: 10px;\n\t}\n.leaflet-bottom .leaflet-control {\n\tmargin-bottom: 10px;\n\t}\n.leaflet-left .leaflet-control {\n\tmargin-left: 10px;\n\t}\n.leaflet-right .leaflet-control {\n\tmargin-right: 10px;\n\t}\n\n\n/* zoom and fade animations */\n\n.leaflet-fade-anim .leaflet-popup {\n\topacity: 0;\n\t-webkit-transition: opacity 0.2s linear;\n\t   -moz-transition: opacity 0.2s linear;\n\t        transition: opacity 0.2s linear;\n\t}\n.leaflet-fade-anim .leaflet-map-pane .leaflet-popup {\n\topacity: 1;\n\t}\n.leaflet-zoom-animated {\n\t-webkit-transform-origin: 0 0;\n\t    -ms-transform-origin: 0 0;\n\t        transform-origin: 0 0;\n\t}\nsvg.leaflet-zoom-animated {\n\twill-change: transform;\n}\n\n.leaflet-zoom-anim .leaflet-zoom-animated {\n\t-webkit-transition: -webkit-transform 0.25s cubic-bezier(0,0,0.25,1);\n\t   -moz-transition:    -moz-transform 0.25s cubic-bezier(0,0,0.25,1);\n\t        transition:         transform 0.25s cubic-bezier(0,0,0.25,1);\n\t}\n.leaflet-zoom-anim .leaflet-tile,\n.leaflet-pan-anim .leaflet-tile {\n\t-webkit-transition: none;\n\t   -moz-transition: none;\n\t        transition: none;\n\t}\n\n.leaflet-zoom-anim .leaflet-zoom-hide {\n\tvisibility: hidden;\n\t}\n\n\n/* cursors */\n\n.leaflet-interactive {\n\tcursor: pointer;\n\t}\n.leaflet-grab {\n\tcursor: -webkit-grab;\n\tcursor:    -moz-grab;\n\tcursor:         grab;\n\t}\n.leaflet-crosshair,\n.leaflet-crosshair .leaflet-interactive {\n\tcursor: crosshair;\n\t}\n.leaflet-popup-pane,\n.leaflet-control {\n\tcursor: auto;\n\t}\n.leaflet-dragging .leaflet-grab,\n.leaflet-dragging .leaflet-grab .leaflet-interactive,\n.leaflet-dragging .leaflet-marker-draggable {\n\tcursor: move;\n\tcursor: -webkit-grabbing;\n\tcursor:    -moz-grabbing;\n\tcursor:         grabbing;\n\t}\n\n/* marker & overlays interactivity */\n.leaflet-marker-icon,\n.leaflet-marker-shadow,\n.leaflet-image-layer,\n.leaflet-pane > svg path,\n.leaflet-tile-container {\n\tpointer-events: none;\n\t}\n\n.leaflet-marker-icon.leaflet-interactive,\n.leaflet-image-layer.leaflet-interactive,\n.leaflet-pane > svg path.leaflet-interactive,\nsvg.leaflet-image-layer.leaflet-interactive path {\n\tpointer-events: visiblePainted; /* IE 9-10 doesn't have auto */\n\tpointer-events: auto;\n\t}\n\n/* visual tweaks */\n\n.leaflet-container {\n\tbackground: #ddd;\n\toutline-offset: 1px;\n\t}\n.leaflet-container a {\n\tcolor: #0078A8;\n\t}\n.leaflet-zoom-box {\n\tborder: 2px dotted #38f;\n\tbackground: rgba(255,255,255,0.5);\n\t}\n\n\n/* general typography */\n.leaflet-container {\n\tfont-family: \"Helvetica Neue\", Arial, Helvetica, sans-serif;\n\tfont-size: 12px;\n\tfont-size: 0.75rem;\n\tline-height: 1.5;\n\t}\n\n\n/* general toolbar styles */\n\n.leaflet-bar {\n\tbox-shadow: 0 1px 5px rgba(0,0,0,0.65);\n\tborder-radius: 4px;\n\t}\n.leaflet-bar a {\n\tbackground-color: #fff;\n\tborder-bottom: 1px solid #ccc;\n\twidth: 26px;\n\theight: 26px;\n\tline-height: 26px;\n\tdisplay: block;\n\ttext-align: center;\n\ttext-decoration: none;\n\tcolor: black;\n\t}\n.leaflet-bar a,\n.leaflet-control-layers-toggle {\n\tbackground-position: 50% 50%;\n\tbackground-repeat: no-repeat;\n\tdisplay: block;\n\t}\n.leaflet-bar a:hover,\n.leaflet-bar a:focus {\n\tbackground-color: #f4f4f4;\n\t}\n.leaflet-bar a:first-child {\n\tborder-top-left-radius: 4px;\n\tborder-top-right-radius: 4px;\n\t}\n.leaflet-bar a:last-child {\n\tborder-bottom-left-radius: 4px;\n\tborder-bottom-right-radius: 4px;\n\tborder-bottom: none;\n\t}\n.leaflet-bar a.leaflet-disabled {\n\tcursor: default;\n\tbackground-color: #f4f4f4;\n\tcolor: #bbb;\n\t}\n\n.leaflet-touch .leaflet-bar a {\n\twidth: 30px;\n\theight: 30px;\n\tline-height: 30px;\n\t}\n.leaflet-touch .leaflet-bar a:first-child {\n\tborder-top-left-radius: 2px;\n\tborder-top-right-radius: 2px;\n\t}\n.leaflet-touch .leaflet-bar a:last-child {\n\tborder-bottom-left-radius: 2px;\n\tborder-bottom-right-radius: 2px;\n\t}\n\n/* zoom control */\n\n.leaflet-control-zoom-in,\n.leaflet-control-zoom-out {\n\tfont: bold 18px 'Lucida Console', Monaco, monospace;\n\ttext-indent: 1px;\n\t}\n\n.leaflet-touch .leaflet-control-zoom-in, .leaflet-touch .leaflet-control-zoom-out  {\n\tfont-size: 22px;\n\t}\n\n\n/* layers control */\n\n.leaflet-control-layers {\n\tbox-shadow: 0 1px 5px rgba(0,0,0,0.4);\n\tbackground: #fff;\n\tborder-radius: 5px;\n\t}\n.leaflet-control-layers-toggle {\n\tbackground-image: url(images/layers.png);\n\twidth: 36px;\n\theight: 36px;\n\t}\n.leaflet-retina .leaflet-control-layers-toggle {\n\tbackground-image: url(images/layers-2x.png);\n\tbackground-size: 26px 26px;\n\t}\n.leaflet-touch .leaflet-control-layers-toggle {\n\twidth: 44px;\n\theight: 44px;\n\t}\n.leaflet-control-layers .leaflet-control-layers-list,\n.leaflet-control-layers-expanded .leaflet-control-layers-toggle {\n\tdisplay: none;\n\t}\n.leaflet-control-layers-expanded .leaflet-control-layers-list {\n\tdisplay: block;\n\tposition: relative;\n\t}\n.leaflet-control-layers-expanded {\n\tpadding: 6px 10px 6px 6px;\n\tcolor: #333;\n\tbackground: #fff;\n\t}\n.leaflet-control-layers-scrollbar {\n\toverflow-y: scroll;\n\toverflow-x: hidden;\n\tpadding-right: 5px;\n\t}\n.leaflet-control-layers-selector {\n\tmargin-top: 2px;\n\tposition: relative;\n\ttop: 1px;\n\t}\n.leaflet-control-layers label {\n\tdisplay: block;\n\tfont-size: 13px;\n\tfont-size: 1.08333em;\n\t}\n.leaflet-control-layers-separator {\n\theight: 0;\n\tborder-top: 1px solid #ddd;\n\tmargin: 5px -10px 5px -6px;\n\t}\n\n/* Default icon URLs */\n.leaflet-default-icon-path { /* used only in path-guessing heuristic, see L.Icon.Default */\n\tbackground-image: url(images/marker-icon.png);\n\t}\n\n\n/* attribution and scale controls */\n\n.leaflet-container .leaflet-control-attribution {\n\tbackground: #fff;\n\tbackground: rgba(255, 255, 255, 0.8);\n\tmargin: 0;\n\t}\n.leaflet-control-attribution,\n.leaflet-control-scale-line {\n\tpadding: 0 5px;\n\tcolor: #333;\n\tline-height: 1.4;\n\t}\n.leaflet-control-attribution a {\n\ttext-decoration: none;\n\t}\n.leaflet-control-attribution a:hover,\n.leaflet-control-attribution a:focus {\n\ttext-decoration: underline;\n\t}\n.leaflet-attribution-flag {\n\tdisplay: inline !important;\n\tvertical-align: baseline !important;\n\twidth: 1em;\n\theight: 0.6669em;\n\t}\n.leaflet-left .leaflet-control-scale {\n\tmargin-left: 5px;\n\t}\n.leaflet-bottom .leaflet-control-scale {\n\tmargin-bottom: 5px;\n\t}\n.leaflet-control-scale-line {\n\tborder: 2px solid #777;\n\tborder-top: none;\n\tline-height: 1.1;\n\tpadding: 2px 5px 1px;\n\twhite-space: nowrap;\n\t-moz-box-sizing: border-box;\n\t     box-sizing: border-box;\n\tbackground: rgba(255, 255, 255, 0.8);\n\ttext-shadow: 1px 1px #fff;\n\t}\n.leaflet-control-scale-line:not(:first-child) {\n\tborder-top: 2px solid #777;\n\tborder-bottom: none;\n\tmargin-top: -2px;\n\t}\n.leaflet-control-scale-line:not(:first-child):not(:last-child) {\n\tborder-bottom: 2px solid #777;\n\t}\n\n.leaflet-touch .leaflet-control-attribution,\n.leaflet-touch .leaflet-control-layers,\n.leaflet-touch .leaflet-bar {\n\tbox-shadow: none;\n\t}\n.leaflet-touch .leaflet-control-layers,\n.leaflet-touch .leaflet-bar {\n\tborder: 2px solid rgba(0,0,0,0.2);\n\tbackground-clip: padding-box;\n\t}\n\n\n/* popup */\n\n.leaflet-popup {\n\tposition: absolute;\n\ttext-align: center;\n\tmargin-bottom: 20px;\n\t}\n.leaflet-popup-content-wrapper {\n\tpadding: 1px;\n\ttext-align: left;\n\tborder-radius: 12px;\n\t}\n.leaflet-popup-content {\n\tmargin: 13px 24px 13px 20px;\n\tline-height: 1.3;\n\tfont-size: 13px;\n\tfont-size: 1.08333em;\n\tmin-height: 1px;\n\t}\n.leaflet-popup-content p {\n\tmargin: 17px 0;\n\tmargin: 1.3em 0;\n\t}\n.leaflet-popup-tip-container {\n\twidth: 40px;\n\theight: 20px;\n\tposition: absolute;\n\tleft: 50%;\n\tmargin-top: -1px;\n\tmargin-left: -20px;\n\toverflow: hidden;\n\tpointer-events: none;\n\t}\n.leaflet-popup-tip {\n\twidth: 17px;\n\theight: 17px;\n\tpadding: 1px;\n\n\tmargin: -10px auto 0;\n\tpointer-events: auto;\n\n\t-webkit-transform: rotate(45deg);\n\t   -moz-transform: rotate(45deg);\n\t    -ms-transform: rotate(45deg);\n\t        transform: rotate(45deg);\n\t}\n.leaflet-popup-content-wrapper,\n.leaflet-popup-tip {\n\tbackground: white;\n\tcolor: #333;\n\tbox-shadow: 0 3px 14px rgba(0,0,0,0.4);\n\t}\n.leaflet-container a.leaflet-popup-close-button {\n\tposition: absolute;\n\ttop: 0;\n\tright: 0;\n\tborder: none;\n\ttext-align: center;\n\twidth: 24px;\n\theight: 24px;\n\tfont: 16px/24px Tahoma, Verdana, sans-serif;\n\tcolor: #757575;\n\ttext-decoration: none;\n\tbackground: transparent;\n\t}\n.leaflet-container a.leaflet-popup-close-button:hover,\n.leaflet-container a.leaflet-popup-close-button:focus {\n\tcolor: #585858;\n\t}\n.leaflet-popup-scrolled {\n\toverflow: auto;\n\t}\n\n.leaflet-oldie .leaflet-popup-content-wrapper {\n\t-ms-zoom: 1;\n\t}\n.leaflet-oldie .leaflet-popup-tip {\n\twidth: 24px;\n\tmargin: 0 auto;\n\n\t-ms-filter: \"progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)\";\n\tfilter: progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678);\n\t}\n\n.leaflet-oldie .leaflet-control-zoom,\n.leaflet-oldie .leaflet-control-layers,\n.leaflet-oldie .leaflet-popup-content-wrapper,\n.leaflet-oldie .leaflet-popup-tip {\n\tborder: 1px solid #999;\n\t}\n\n\n/* div icon */\n\n.leaflet-div-icon {\n\tbackground: #fff;\n\tborder: 1px solid #666;\n\t}\n\n\n/* Tooltip */\n/* Base styles for the element that has a tooltip */\n.leaflet-tooltip {\n\tposition: absolute;\n\tpadding: 6px;\n\tbackground-color: #fff;\n\tborder: 1px solid #fff;\n\tborder-radius: 3px;\n\tcolor: #222;\n\twhite-space: nowrap;\n\t-webkit-user-select: none;\n\t-moz-user-select: none;\n\t-ms-user-select: none;\n\tuser-select: none;\n\tpointer-events: none;\n\tbox-shadow: 0 1px 3px rgba(0,0,0,0.4);\n\t}\n.leaflet-tooltip.leaflet-interactive {\n\tcursor: pointer;\n\tpointer-events: auto;\n\t}\n.leaflet-tooltip-top:before,\n.leaflet-tooltip-bottom:before,\n.leaflet-tooltip-left:before,\n.leaflet-tooltip-right:before {\n\tposition: absolute;\n\tpointer-events: none;\n\tborder: 6px solid transparent;\n\tbackground: transparent;\n\tcontent: \"\";\n\t}\n\n/* Directions */\n\n.leaflet-tooltip-bottom {\n\tmargin-top: 6px;\n}\n.leaflet-tooltip-top {\n\tmargin-top: -6px;\n}\n.leaflet-tooltip-bottom:before,\n.leaflet-tooltip-top:before {\n\tleft: 50%;\n\tmargin-left: -6px;\n\t}\n.leaflet-tooltip-top:before {\n\tbottom: 0;\n\tmargin-bottom: -12px;\n\tborder-top-color: #fff;\n\t}\n.leaflet-tooltip-bottom:before {\n\ttop: 0;\n\tmargin-top: -12px;\n\tmargin-left: -6px;\n\tborder-bottom-color: #fff;\n\t}\n.leaflet-tooltip-left {\n\tmargin-left: -6px;\n}\n.leaflet-tooltip-right {\n\tmargin-left: 6px;\n}\n.leaflet-tooltip-left:before,\n.leaflet-tooltip-right:before {\n\ttop: 50%;\n\tmargin-top: -6px;\n\t}\n.leaflet-tooltip-left:before {\n\tright: 0;\n\tmargin-right: -12px;\n\tborder-left-color: #fff;\n\t}\n.leaflet-tooltip-right:before {\n\tleft: 0;\n\tmargin-left: -12px;\n\tborder-right-color: #fff;\n\t}\n\n/* Printing */\n\n@media print {\n\t/* Prevent printers from removing background-images of controls. */\n\t.leaflet-control {\n\t\t-webkit-print-color-adjust: exact;\n\t\tprint-color-adjust: exact;\n\t\t}\n\t}\n";
const VP_LOGOS = {"audi":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Audi</title><path d=\"M19.848,7.848c-0.992,0-1.902,0.348-2.616,0.928c-0.714-0.58-1.624-0.928-2.616-0.928 c-0.992,0-1.902,0.348-2.616,0.928c-0.714-0.58-1.624-0.928-2.616-0.928c-0.992,0-1.902,0.348-2.616,0.928 c-0.714-0.58-1.624-0.928-2.616-0.928C1.859,7.848,0,9.707,0,12s1.859,4.152,4.152,4.152c0.992,0,1.902-0.348,2.616-0.928 c0.714,0.58,1.624,0.928,2.616,0.928c0.992,0,1.902-0.348,2.616-0.928c0.714,0.58,1.624,0.928,2.616,0.928 c0.992,0,1.902-0.348,2.616-0.928c0.714,0.58,1.624,0.928,2.616,0.928C22.141,16.152,24,14.293,24,12S22.141,7.848,19.848,7.848z M17.232,13.866c-0.376-0.526-0.598-1.17-0.598-1.866c0-0.696,0.222-1.34,0.598-1.866c0.376,0.526,0.598,1.17,0.598,1.866 C17.83,12.696,17.608,13.34,17.232,13.866z M12,13.866c-0.376-0.526-0.598-1.17-0.598-1.866c0-0.696,0.222-1.34,0.598-1.866 c0.376,0.526,0.598,1.17,0.598,1.866C12.598,12.696,12.376,13.34,12,13.866z M6.768,13.866C6.392,13.34,6.17,12.696,6.17,12 c0-0.696,0.222-1.34,0.598-1.866C7.144,10.66,7.366,11.304,7.366,12C7.366,12.696,7.144,13.34,6.768,13.866z M0.938,12 c0-1.775,1.439-3.214,3.214-3.214c0.736,0,1.414,0.248,1.956,0.665C5.56,10.154,5.232,11.039,5.232,12 c0,0.961,0.328,1.846,0.876,2.549c-0.542,0.416-1.22,0.665-1.956,0.665C2.377,15.214,0.938,13.775,0.938,12z M7.428,14.549 C7.976,13.846,8.304,12.961,8.304,12c0-0.961-0.328-1.846-0.876-2.549c0.542-0.416,1.22-0.665,1.956-0.665 c0.736,0,1.414,0.248,1.956,0.665c-0.549,0.704-0.876,1.588-0.876,2.549c0,0.961,0.328,1.846,0.876,2.549 c-0.542,0.416-1.22,0.665-1.956,0.665C8.648,15.214,7.97,14.966,7.428,14.549z M12.66,14.549c0.549-0.704,0.876-1.588,0.876-2.549 c0-0.961-0.328-1.846-0.876-2.55c0.542-0.416,1.22-0.665,1.956-0.665s1.414,0.248,1.956,0.665 c-0.549,0.704-0.876,1.588-0.876,2.549c0,0.961,0.328,1.846,0.876,2.549c-0.542,0.416-1.22,0.665-1.956,0.665 C13.88,15.214,13.202,14.966,12.66,14.549z M19.848,15.214c-0.736,0-1.414-0.248-1.956-0.665c0.548-0.704,0.876-1.588,0.876-2.549 c0-0.961-0.328-1.846-0.876-2.549c0.542-0.416,1.22-0.665,1.956-0.665c1.775,0,3.214,1.439,3.214,3.214 S21.623,15.214,19.848,15.214z\"/></svg>\n","bentley":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Bentley</title><path d=\"M11.535 8.114a5.407 5.407 0 0 0-1.49.34c-.131.05-.269.135-.414.079-.654-.153-1.331-.096-1.992-.025-.859.09-1.72-.003-2.579-.045a21.543 21.543 0 0 0-2.349.05c-.713.044-1.429-.01-2.138-.086-.088-.002-.178-.02-.265-.002-.135.088-.22.232-.308.363v.068c.185.158.404.262.625.358-.062.151-.101.31-.13.47.264.124.54.227.796.368-.029.095-.072.186-.083.285-.006.059.024.121.083.142.21.11.448.142.665.23.021.01.05.02.05.048.017.128.02.258.047.385a.173.173 0 0 0 .057.035c.287.095.588.131.881.196.034.11.022.249.106.336.375.196.82.1 1.213.228.098.096.075.29.223.344.296.09.614.01.918.05.069.079.077.193.144.273a.249.249 0 0 0 .169.076c.287.008.562-.087.846-.12.059.099.087.247.213.277.229.045.452-.042.665-.116.08.26.166.521.303.758.473.858 1.288 1.499 2.198 1.841.128.036.172.175.238.276.127-.048.252-.102.384-.134l.2.297c.119-.06.237-.122.356-.184.08.094.16.187.242.28l.31-.22c.09.078.173.164.254.251h.035c.096-.085.187-.177.282-.263.106.077.21.156.316.235.081-.095.163-.19.246-.284.12.06.238.123.357.184.063-.098.124-.196.185-.295.14.031.27.089.404.136.033-.068.065-.138.102-.204.053-.142.22-.164.336-.232.972-.447 1.78-1.286 2.099-2.318.162.06.345.134.517.064.09-.046.125-.144.168-.228.24.053.48.154.73.102.13-.039.194-.161.253-.271.23.03.456.095.69.075.104-.013.247 0 .318-.096.059-.096.067-.215.124-.312.315-.042.648.042.954-.072.096-.108.097-.27.184-.383.247-.018.495 0 .742-.018a.286.286 0 0 0 .215-.123c.056-.107.064-.23.1-.344.007-.024.02-.05.044-.061.241-.1.534-.022.755-.177.108-.12.021-.31.088-.443.207-.118.477-.088.669-.241.129-.11.032-.282.014-.42.225-.077.472-.119.657-.279-.052-.14-.113-.275-.17-.412A4.67 4.67 0 0 0 24 8.871v-.087a1.176 1.176 0 0 0-.272-.34c-.071-.053-.17-.01-.25-.018-.696.062-1.396.13-2.095.092-.417-.022-.833-.062-1.25-.062-.522 0-1.044-.015-1.564.027-.77.046-1.544.103-2.313.017-.657-.077-1.335-.115-1.981.053-.103.043-.211.009-.305-.037-.516-.234-1.077-.348-1.638-.402zm.521.155c.327.014.654.049.974.122.31.072.622.149.91.287-.103.065-.227.164-.354.11a5.088 5.088 0 0 0-1.716-.29c-.326.02-.652.046-.97.125-.204.04-.4.116-.606.149-.096-.026-.184-.073-.272-.119a5.653 5.653 0 0 1 2.034-.384zm11.467.278c.17-.01.308.126.395.26a2.31 2.31 0 0 1-1.093.252c-1.65.027-3.298.095-4.947.137 0 .027.002.054.004.081a2.744 2.744 0 0 1-.048-.154c.361-.05.72-.12 1.085-.142.668-.05 1.34-.068 2.01-.075a.394.394 0 0 0 .245-.072c-.533-.057-1.07-.026-1.604-.013-.371.027-.744.033-1.114.08-.495.06-.989.154-1.489.16-.312.005-.625.032-.937.01-.39-.007-.786-.042-1.17.045-.108.035-.239.073-.282.192-.093.188.01.398.095.569.103.217.279.425.247.682-.015.091-.092.151-.162.203a2.4 2.4 0 0 1-.198-.251c.04-.08.106-.155.088-.252-.033-.2-.178-.358-.314-.498-.196-.19-.414-.367-.547-.61-.039-.07-.066-.17.009-.227.22-.156.491-.209.752-.252.715-.1 1.436-.015 2.153.015.353.035.709.03 1.063 0 .838-.054 1.68-.138 2.52-.082.378.021.757.038 1.135.047.692.028 1.38-.062 2.07-.101a.308.308 0 0 1 .034-.004zM.55 8.55c.196-.002.392.027.587.04.542.048 1.086.079 1.63.056.674-.008 1.345-.088 2.019-.052.687.022 1.37.098 2.058.119.525-.018 1.049-.06 1.574-.084.533-.017 1.087-.011 1.59.187.097.04.217.093.24.207-.02.158-.14.28-.238.399-.175.216-.429.36-.57.605-.11.14-.126.35-.005.488a1.808 1.808 0 0 1-.219.243c-.083-.076-.16-.17-.15-.292.038-.346.347-.593.383-.94.031-.121-.031-.239-.108-.327a1.155 1.155 0 0 0-.468-.124c-.562-.048-1.126.027-1.689-.007-.557.004-1.107-.093-1.657-.167a26.874 26.874 0 0 0-2.115-.106c-.195-.003-.39.015-.585.032.063.052.14.087.225.078.733.01 1.466.022 2.197.085.307.029.61.084.916.131l-.023.084c-.536-.033-1.074-.028-1.611-.05-.965-.035-1.93-.065-2.895-.081-.411-.027-.841.017-1.234-.134-.11-.037-.213-.088-.317-.136.076-.093.153-.199.27-.24.065-.01.13-.014.195-.014zm11.455.114a4.324 4.324 0 0 1 1.597.296c.004.104-.029.218.024.313a1.245 1.245 0 0 0 .16.229c.18.212.41.383.588.597a.716.716 0 0 1 .157.272 3.76 3.76 0 0 0-1.267-.755 3.848 3.848 0 0 0-3.158.28c-.174.098-.332.22-.486.348l-.152.128a.502.502 0 0 1 .06-.147c.223-.315.556-.533.781-.846.11-.133.1-.31.083-.47a5.558 5.558 0 0 1 1.613-.245zm5.762.455c.016.044.03.088.044.132-.313.18-.688.135-1.032.09-.078-.007-.124-.074-.155-.139.38-.041.763-.038 1.143-.083zm-11.55.016c.386.006.771.025 1.154.064-.03.051-.054.124-.122.132-.203.035-.41.041-.614.049-.158.01-.303-.062-.44-.129l.023-.116zm1.207.055c.154.003.309.005.463.014.41.017.831-.016 1.23.105.099.034.208.08.259.178.039.172-.06.325-.144.464-.083.151-.197.293-.235.464-.048.16.05.294.124.423-.112.004-.25.051-.338-.04-.041-.082.007-.179.024-.263l-.16.143-.195-.012c-.015-.203.141-.35.221-.521-.138.123-.278.297-.483.281-.081.003-.143-.104-.093-.169.111-.141.255-.254.359-.402-.124.096-.25.195-.397.251a.464.464 0 0 1-.326-.038c.018-.204.234-.276.35-.417-.127.053-.24.154-.387.145-.058.002-.115-.016-.17-.029-.01-.173.171-.234.273-.337-.09.02-.177.062-.27.06-.062-.022-.11-.072-.164-.108.015-.066.035-.13.06-.192zm9.156 0c.018.078.087.178-.005.237-.1.125-.268.022-.39-.002.112.096.285.167.284.343-.096.017-.2.05-.295.01-.088-.036-.173-.081-.259-.122.027.027.055.053.084.078l.087.076c.057.051.113.104.16.164.016.068-.033.14-.106.139-.233.059-.415-.127-.584-.254.089.121.195.226.297.335.051.054.046.135.064.203-.084.011-.174.044-.256.008-.128-.052-.225-.155-.33-.243.091.16.23.305.216.502l-.208.008a10.001 10.001 0 0 1-.137-.132c.008.082.06.176.007.25-.062.07-.158.065-.246.063-.03 0-.059 0-.086.003.047-.119.14-.222.137-.356-.036-.35-.358-.587-.406-.932-.01-.149.154-.218.273-.261.554-.145 1.133-.073 1.7-.117zM.698 9.192c.77 0 1.54.04 2.31.047.963.021 1.926.028 2.888.053.2-.014.365.116.53.207l-.018.19a5.46 5.46 0 0 1-.089.043l.026-.073c-.899.024-1.796.085-2.695.112-.566.012-1.13.06-1.697.05A3.707 3.707 0 0 1 .89 9.705c-.115-.034-.247-.052-.338-.137-.001-.135.073-.264.145-.376zm22.62.022c.064.111.132.222.179.342-.43.14-.89.133-1.336.116-.828-.002-1.656-.055-2.484-.083-.699-.032-1.398-.06-2.097-.1.143-.102.305-.202.486-.196 1.751-.007 3.501-.078 5.252-.08zm-16.073.214c.077.005.136.074.194.12a.138.138 0 0 1 .05.116c-.078.06-.181.068-.273.092-.186.034-.37.09-.56.097-.067-.026-.14-.055-.185-.116-.016-.084.01-.2.104-.222.21-.042.425-.054.636-.085a.139.139 0 0 1 .034-.002zm9.465.008c.235 0 .47.03.7.073.109.021.106.15.134.234-.09.05-.177.13-.29.107-.163-.025-.323-.066-.485-.096-.087-.022-.187-.029-.258-.09.005-.108.116-.177.2-.228zm-4.785.138c.908-.02 1.842.29 2.495.935.358.365.62.856.612 1.377.01.47-.199.926-.507 1.274-.566.642-1.415.983-2.256 1.046a3.577 3.577 0 0 1-2.17-.514c-.345-.22-.66-.5-.867-.858a1.853 1.853 0 0 1-.227-1.365c.099-.415.356-.774.668-1.057.565-.51 1.318-.775 2.07-.83.06-.004.121-.006.182-.008zm5.64.023c.218-.005.435.025.653.035 1.44.088 2.882.14 4.322.224.093.014.198-.004.283.043.057.083.072.185.087.283-.302.185-.678.14-1.015.149-.425-.028-.85-.08-1.274-.121a15.638 15.638 0 0 0-.425-.036c-.872-.087-1.747-.139-2.615-.258a1.474 1.474 0 0 0-.016-.32zm-5.553.01c-.116 0-.23.005-.345.016-.805.077-1.627.39-2.161 1.02-.308.348-.518.809-.484 1.282.018.674.448 1.273.985 1.65.884.618 2.057.75 3.079.44.46-.149.903-.38 1.245-.727.428-.414.714-1.017.635-1.622-.065-.495-.35-.941-.723-1.265-.61-.536-1.425-.795-2.231-.794zm-5.915.175c.059 0 .118 0 .178.002.148.042.249.167.359.266-.027.077-.05.155-.072.234.072.057.149.108.23.15-.517.084-1.03.193-1.544.292l-.464.102-.465.098c-.31.063-.621.123-.934.174-.405.072-.828.05-1.222-.069-.113-.032-.141-.162-.095-.262.017-.1.141-.09.215-.105 1.276-.13 2.548-.295 3.82-.447.178-.019.38-.023.51-.163-.701.064-1.402.142-2.102.22l-1.051.113c-.35.036-.701.07-1.052.1-.394.04-.802.002-1.17-.153a1.65 1.65 0 0 1 .144-.328c1.393-.063 2.789-.092 4.18-.195.178-.008.356-.025.535-.029zm1.256.064a.56.56 0 0 1 .122.008c.084.025.162.067.24.105-.009.132-.138.166-.238.212-.125.051-.247.11-.375.153-.162.052-.325-.028-.474-.087.02-.068.028-.144.07-.203a.916.916 0 0 1 .297-.12c.117-.03.237-.064.358-.068zm9.248 0c.177-.004.35.054.517.106.064.026.144.036.192.092.032.06.04.13.064.192-.146.053-.302.145-.462.093a6.866 6.866 0 0 1-.632-.271c.018-.123.137-.18.245-.206a.718.718 0 0 1 .076-.006zm.887.172c.239-.004.474.041.711.066.758.085 1.517.168 2.276.246.543.068 1.09.108 1.632.19.013.107.126.312-.033.35a4.135 4.135 0 0 1-1.12.025c-1.182-.184-2.36-.394-3.544-.566a4.356 4.356 0 0 0-.024-.307c.034-.002.068-.004.102-.004zm-5.377.111c.253.001.504.032.748.103.282.084.568.226.73.482.111.16.124.368.087.554-.056.226-.263.365-.442.492l.004.042c.265.181.554.434.545.785.025.254-.11.492-.293.657-.129.098-.27.183-.422.241-.43.149-.892.168-1.342.138-.552-.069-1.13-.224-1.537-.627.07-.094.16-.17.224-.268a23.17 23.17 0 0 0 .006-1.615c-.066-.099-.157-.177-.231-.27.274-.375.732-.545 1.17-.64.247-.047.5-.075.753-.074zm4.163.063c.029 0 .058.001.086.008.169.065.332.144.494.225.036.024.09.036.106.082.004.08-.034.168-.113.197-.115.048-.253.078-.37.024-.191-.084-.365-.202-.544-.307.017-.042.025-.095.054-.13a.1.1 0 0 1 .038-.027.606.606 0 0 1 .249-.072zm-8.563 0a.555.555 0 0 1 .276.078c.065.031.079.14.017.18-.162.11-.332.21-.514.281-.143.047-.287-.007-.42-.053l-.04-.194c.168-.088.34-.173.514-.25a.36.36 0 0 1 .167-.042zm4.37.172a2.535 2.535 0 0 0-.282.015.623.623 0 0 0-.361.168c-.163.169-.176.422-.145.641a.563.563 0 0 0 .367.487c.233.079.49.075.725.01.254-.085.382-.362.376-.614.013-.213-.04-.462-.231-.586a.807.807 0 0 0-.449-.12zm5.287.085c.27.006.54.052.806.099.833.15 1.666.301 2.498.458.21.043.423.079.63.138-.028.125-.043.32-.202.344-.513.065-1.028-.05-1.52-.187-.814-.22-1.637-.414-2.45-.64a.435.435 0 0 0-.149-.007c.013-.052.017-.107.042-.154.064-.048.153-.045.229-.05h.116zm-10.387.055c.028.114.052.229.097.337-.634.195-1.267.39-1.904.572-.338.097-.67.223-1.02.27-.316.028-.64.013-.948-.066-.126-.034-.16-.17-.163-.284.89-.193 1.777-.399 2.67-.577.422-.085.839-.203 1.268-.252zm8.897.051a.266.266 0 0 1 .177.063c.15.099.297.2.448.296a.196.196 0 0 0-.014.043l-.01.047c-.009.032-.021.061-.05.077-.13.014-.269.043-.396-.006a2.215 2.215 0 0 1-.396-.324c-.046-.039-.041-.116-.002-.158a.093.093 0 0 1 .05-.027c.061-.003.128-.013.193-.01zm-7.713 0c.051 0 .102.004.152.01.069.017.116.122.047.169-.156.156-.318.354-.557.365-.08-.001-.16.002-.238-.015-.057-.038-.052-.12-.071-.176.173-.11.338-.231.516-.333a.63.63 0 0 1 .15-.02zm8.857.204c.162.017.316.07.473.108.766.225 1.533.447 2.298.674.143.043.289.079.426.138-.038.095-.074.203-.163.262a2.07 2.07 0 0 1-1.1-.072c-.27-.103-.527-.233-.792-.346-.48-.205-.958-.419-1.445-.61.103-.047.195-.121.303-.154zm-1.563.04c.105 0 .19.084.266.148.072.072.167.131.212.225.015.085-.055.159-.079.235-.104-.02-.234.02-.318-.066a1.57 1.57 0 0 1-.322-.397c-.016-.086.083-.138.163-.141l.032.001a.202.202 0 0 1 .046-.005zm-6.891.004a.423.423 0 0 1 .23.082 1.5 1.5 0 0 1-.34.455c-.074.09-.2.075-.3.045-.063-.047-.086-.13-.124-.196.123-.127.24-.262.389-.359a.32.32 0 0 1 .145-.027zm-1.326.12a.848.848 0 0 1 .108.002c.102.015.115.135.153.212-.178.06-.341.153-.508.236-.434.208-.857.435-1.29.645-.295.156-.643.13-.966.133-.09-.009-.191 0-.27-.052-.052-.067-.074-.152-.1-.232.245-.124.516-.18.77-.283.456-.172.924-.31 1.384-.47.238-.067.471-.179.72-.19zm7.692.011c.093.022.207.015.277.091.098.133.197.272.253.428-.018.12-.154.2-.272.195-.04-.253-.148-.485-.258-.714zm-5.888.003a2.99 2.99 0 0 0-.242.718c-.095-.022-.214-.046-.256-.147-.03-.05-.001-.105.022-.15a2.1 2.1 0 0 1 .225-.346c.071-.054.167-.054.251-.075zm7.515.028c.182.033.342.134.508.212.661.309 1.32.623 1.977.942-.013.07-.011.154-.059.214-.163.063-.344.037-.513.02-.206-.023-.42-.047-.601-.16-.507-.315-.98-.687-1.509-.966.115-.042.154-.159.197-.262zm-8.832.254c.09 0 .18.014.267.042-.194.232-.456.392-.695.571-.28.19-.538.417-.85.553a2.027 2.027 0 0 1-.761.104c-.112-.014-.161-.118-.166-.22.587-.32 1.187-.615 1.774-.933a.83.83 0 0 1 .43-.117zm8.426.018a.6.6 0 0 1 .321.134c.449.335.896.674 1.346 1.007.06.031.091.091.116.152-.126.054-.263.12-.403.078-.041-.01-.084-.018-.126-.027a.946.946 0 0 1-.364-.13c-.427-.27-.773-.65-1.206-.912.092-.082.12-.21.206-.293a.399.399 0 0 1 .11-.009zm-8.156.176c.114.178.334.117.508.165-.38.273-.666.652-1.042.93-.228.169-.583.234-.814.037.113-.175.29-.29.447-.423.3-.236.593-.483.901-.709zm7.554.125c.11.023.233.032.319.116.284.24.551.498.836.738.097.09.227.167.238.315-.095.035-.202.075-.302.033a.672.672 0 0 1-.071-.023c-.162-.063-.295-.183-.424-.297a9.813 9.813 0 0 0-.769-.679c.056-.069.114-.137.173-.203zm-7.068.176c.102.027.201.065.303.091.013.1.02.2.026.3-.174.175-.307.406-.541.51-.156.06-.327.081-.493.06-.057-.012-.097-.057-.138-.095.278-.292.54-.6.843-.866zm6.729.073c.151-.002.25.118.344.218.196.228.42.428.622.649-.043.057-.09.136-.18.106a.738.738 0 0 1-.311-.05c-.208-.1-.345-.293-.522-.433l.047-.49zm-3.103.132a1.564 1.564 0 0 0-.255.014c-.274.032-.537.235-.584.515-.03.271-.019.602.204.796.147.12.34.16.525.176.258.008.56-.033.72-.264.175-.264.176-.623.054-.908-.132-.24-.401-.322-.664-.33zm-3.303.33c.066.17.114.346.16.522-.12-.023-.302-.01-.37-.138-.033-.161.117-.274.21-.383zm6.349.15c.087.077.204.181.17.31-.067.117-.218.118-.335.13a33.1 33.1 0 0 0 .165-.44zm-6.69.321c.093.077.195.157.319.176.08.024.173.018.245.063.156.191.294.399.488.555.299.277.658.469.995.692-.058.24-.213.437-.339.644-.92-.353-1.719-1.07-2.085-1.995.126-.042.252-.087.376-.135zm6.993.063c.093.037.186.075.28.11-.185.51-.532.95-.94 1.301a3.133 3.133 0 0 1-1.012.6c-.08-.14-.166-.278-.236-.424-.02-.05-.052-.118-.01-.165.098-.098.227-.156.346-.224.248-.148.476-.327.686-.526.14-.134.228-.312.357-.456.11-.043.238-.024.347-.074.07-.036.124-.092.182-.142zm-7.67.07l.204.003c.174.43.422.837.76 1.157.207.187.408.384.649.527.23.152.482.262.73.38a1.417 1.417 0 0 1-.089.2 4.51 4.51 0 0 1-.699-.352c-.3-.177-.55-.421-.8-.66-.26-.253-.43-.58-.604-.894-.065-.114-.106-.239-.15-.361zm8.027.058l.22.02a3.174 3.174 0 0 1-.847 1.33c-.372.34-.785.665-1.272.82-.034-.07-.068-.14-.1-.212.305-.137.61-.289.87-.504.48-.388.91-.868 1.129-1.454zm-1.348.433c-.19.266-.485.42-.746.605-.12.093-.29.15-.339.31.011.094.087.164.13.245.108.186.215.374.302.57.048.124-.001.252-.048.367-.158-.043-.334-.115-.403-.275-.133-.241-.13-.544-.315-.76-.017.322.216.582.255.893-.016.109-.084.202-.136.297-.139-.078-.31-.156-.343-.329-.095-.256-.037-.563-.192-.797-.063.223.046.44.088.656.023.134.082.303-.023.417a2.76 2.76 0 0 1-.106.133c-.105-.075-.24-.145-.275-.28-.059-.26-.016-.53-.064-.79-.014-.033-.037-.059-.058-.086-.07.31.085.616.047.928-.042.112-.135.229-.26.25-.115-.08-.222-.2-.221-.35-.015-.271.087-.535.073-.807l-.073-.002c-.037.23-.018.465-.033.697a.487.487 0 0 1-.104.294c-.06.054-.127.1-.197.142-.063-.066-.135-.13-.173-.216-.034-.13.013-.26.04-.388.047-.192.115-.384.106-.584h-.066c-.083.259-.081.533-.154.794a.468.468 0 0 1-.273.295c-.054.024-.119-.014-.14-.066-.097-.123-.048-.289-.005-.423.086-.222.192-.439.24-.674l-.066-.027c-.14.26-.174.564-.32.821a.478.478 0 0 1-.311.24c-.045.015-.08-.022-.1-.057a.386.386 0 0 1-.005-.334c.112-.241.27-.46.38-.702.02-.066.056-.155.001-.213-.22-.226-.546-.3-.77-.522.233.138.459.296.716.386.923.372 1.99.383 2.915.011.39-.136.729-.387 1.026-.669Z\"/></svg>\n","bmw":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>BMW</title><path d=\"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 .78C18.196.78 23.219 5.803 23.219 12c0 6.196-5.022 11.219-11.219 11.219C5.803 23.219.781 18.196.781 12S5.804.78 12 .78zm-.678.63c-.33.014-.66.042-.992.078l-.107 2.944a9.95 9.95 0 0 1 .71-.094l.07-1.988-.013-.137.043.13.664 1.489h.606l.664-1.488.04-.131-.01.137.07 1.988c.232.022.473.054.71.094l-.109-2.944a14.746 14.746 0 0 0-.992-.078l-.653 1.625-.023.12-.023-.12-.655-1.625zm6.696 1.824l-1.543 2.428c.195.15.452.371.617.522l1.453-.754.092-.069-.069.094-.752 1.453c.163.175.398.458.53.63l2.43-1.544a16.135 16.135 0 0 0-.46-.568L18.777 6.44l-.105.092.078-.115.68-1.356-.48-.48-1.356.68-.115.078.091-.106 1.018-1.539c-.18-.152-.351-.291-.57-.46zM5.5 3.785c-.36.037-.638.283-1.393 1.125a18.97 18.97 0 0 0-.757.914l2.074 1.967c.687-.76.966-1.042 1.508-1.613.383-.405.6-.87.216-1.317-.208-.242-.558-.295-.85-.175l-.028.01.01-.026a.7.7 0 0 0-.243-.734.724.724 0 0 0-.537-.15zm.006.615c.136-.037.277.06.308.2.032.14-.056.272-.154.382-.22.25-1.031 1.098-1.031 1.098l-.402-.383c.417-.51.861-.974 1.062-1.158a.55.55 0 0 1 .217-.139zM12 4.883a7.114 7.114 0 0 0-7.08 6.388v.002a7.122 7.122 0 0 0 8.516 7.697 7.112 7.112 0 0 0 5.68-6.97A7.122 7.122 0 0 0 12 4.885v-.002zm-5.537.242c.047 0 .096.013.14.043.088.059.128.16.106.26-.026.119-.125.231-.205.318l-1.045 1.12-.42-.4s.787-.832 1.045-1.099c.102-.106.168-.17.238-.205a.331.331 0 0 1 .14-.037zM12 5.818A6.175 6.175 0 0 1 18.182 12H12v6.182A6.175 6.175 0 0 1 5.818 12H12V5.818Z\"/></svg>\n","chrysler":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Chrysler</title><path d=\"M23.9996 12.1455c0-.0003.0004-.0007.0004-.001l-.0007.0003c-.0039-.0173-.0638-.0248-.172-.0258l-1.595-.0216c-2.4391-.0216-6.9786-.0638-7.1847-.0638h-.0501a1.8954 1.8954 0 0 0-.7028.0982l-.0913.0275a3.2546 3.2546 0 0 1-.795.1718c-.2837.0108-1.3633.0088-1.4085.0088s-1.1258 0-1.4085-.0078a3.2434 3.2434 0 0 1-.795-.1718l-.0913-.0275a1.9045 1.9045 0 0 0-.7037-.0982h-.0441c-.2071 0-4.7466.0206-7.1847.0432l-1.6008.0196c-.1089 0-.1727.0088-.1718.0265l.0913.0226c.336.069.6771.1107 1.0198.1247.6527.0128 5.4346.1325 5.5495.1345.2584-.0067.5155.039.7557.1343h1.4968s-.6046.0353-.6134.0726h-.0373c-.1512 0-.6066 0-.8647-.0118 0 0-.0186.0726.2444.0726.0923.0618.1884.1207.2758.1698h1.2868s-.5055.0304-.5153.0677c-.0599 0-.2797-.0059-.4908-.0118l-.2945-.0088s-.0147.0638.2267.0648l.0412.0255c.4833.217.9953.3632 1.5204.4338.1992.0382.4004.0648.6027.0795 0 0 .2444.0216.2022.0206a9.6487 9.6487 0 0 1-1.701-.2218 4.3198 4.3198 0 0 1-1.276-.5398 1.3917 1.3917 0 0 0-.7381-.2316c-.1698-.0118-5.6486-.2277-5.6604-.2277a5.3434 5.3434 0 0 1-1.0434-.1404L0 12.1258c0 .0147.0383.055.0707.0844.1688.1502.8097.4613 1.1837.5526.6488.157 4.6445.6655 5.3542.745l.3926.0442c1.0728.1158 2.4214.264 3.1085.3337a.8442.8442 0 0 0 .3926-.0216A4.1449 4.1449 0 0 1 12 13.606a4.3124 4.3124 0 0 1 1.5027.2581.8354.8354 0 0 0 .3877.0216c.6871-.0687 2.0396-.2189 3.1035-.3367l.3975-.0442c.7096-.0785 4.7044-.5673 5.3532-.7244.3749-.0903 1.0149-.4024 1.1847-.5526.0303-.0274.067-.0653.0697-.0812l.001-.0001c0-.0004-.0004-.0007-.0004-.001zm-12.2646.9952c-.795 0-1.5812-.0108-1.8099-.0677-.5447-.1354-.7989-.3838-.8421-.4593-.0432-.0756-.0324-.0746.0353-.0746h5.7595c.0677 0 .0726.0069.0344.0746-.0383.0677-.2945.3239-.8412.4593-.2287.0569-1.0149.0658-1.8099.0677h-.5261zm12.1884-.9707a5.345 5.345 0 0 1-1.0443.1413c-.0118 0-5.4965.1963-5.6614.21a1.3917 1.3917 0 0 0-.7381.2316 4.3198 4.3198 0 0 1-1.276.5398 9.6487 9.6487 0 0 1-1.701.2218c-.0422 0 .2022-.0206.2022-.0206a5.1874 5.1874 0 0 0 .6017-.0795 5.5189 5.5189 0 0 0 1.5213-.4338l.0471-.0255c.2415 0 .2277-.0648.2277-.0648l-.2945.0088c-.2179.0059-.4417.0118-.4976.0118-.0098-.0373-.5114-.0677-.5114-.0677h1.2858a5.3585 5.3585 0 0 0 .2709-.1678c.263 0 .2454-.0726.2454-.0726-.2827.0069-.8088.0137-.902.0108-.0088-.0373-.5693-.0726-.5693-.0726h1.4458a1.9327 1.9327 0 0 1 .7597-.1335l5.5534-.1139a6.3607 6.3607 0 0 0 1.0198-.1247l.0684-.0169-.0536.018zm-11.9627.532h.0903l-.1747.1247v.0991h-.1325v-.0972l-.1884-.1266h.1541l.1286.0805.1226-.0805zm.8088.1826h.3023v.0412h-.4338v-.2248h.1315v.1836zm.5408 0h.3131v.0412h-.4427v-.2248h.4378v.0412h-.3082v.051h.3023v.0412h-.3023v.0502zm-2.5225-.1826h.1325v.2238h-.1354v-.0913h-.2778v.0913h-.1325v-.2238h.1325v.0903h.2778l.0029-.0903zm.5978.1256l.1698.0982h-.1492s-.1364-.0972-.1678-.1217c.1345.0049.157-.0098.157-.0324s-.106-.0353-.2267-.0285v.1826h-.1404v-.2228h.3053c.1502 0 .1963.0314.1963.0628 0 .0285-.055.054-.1443.0618zm2.7148-.0559c0-.0226-.106-.0353-.2267-.0285v.1845h-.1394v-.2228h.3013c.1502 0 .1963.0344.1963.0628 0 .0285-.055.054-.1443.0599l.1698.0982h-.1492s-.1364-.0972-.1678-.1217c.1335.0049.16-.0098.16-.0324zm-1.5576.0873c0 .0569-.1227.0756-.2513.0756a1.6114 1.6114 0 0 1-.2071-.0137l.0137-.0481a.9392.9392 0 0 0 .1894.0137c.108 0 .1148-.0128.1148-.0265 0-.0137-.0304-.0226-.0785-.0226l-.0982-.0118c-.0952-.0118-.1345-.0157-.1345-.0726s.1237-.0667.2032-.0667a1.814 1.814 0 0 1 .2081.0177l-.0108.0432a1.1384 1.1384 0 0 0-.1639-.0137c-.0844 0-.1031.0049-.1031.0196s.0275.0236.0697.0236l.1139.0079c.0894.0136.1326.0352.1346.0744zM9.875 12.81c0 .052.1266.0736.211.0736s.1639-.0088.1826-.0088l-.0137.0461c-.0236.002-.106.0108-.1963.0108-.1678 0-.318-.0402-.318-.1217s.1502-.1217.318-.1217c.0982 0 .1757.0098.1963.0098l.0137.0471a1.9641 1.9641 0 0 0-.1826-.0098c-.0883 0-.211.0225-.211.0746zm.9972-2.1996l-.5497-.4976h.3651l.2091.1767.2287.1963.0412.0373.0412-.0363.422-.371h.1423c-.1777.1698-.5094.4908-.5094.4908l-.0196.0186v.4319h-.3494v-.4281l-.0215-.0186zm5.3768.4466h-1.4732v-.9452h.3259v.8284h1.1474v.1168zm2.1858-.0059H16.938v-.9374h1.4782v.1168h-1.1631v.2915h1.1435v.1207h-1.1435v.2925h1.1817v.1159zm-12.4142.002h-.3327v-.9432h.3327v.4172h.9148V10.11h.3308v.9432h-.3308V10.64h-.9148v.4131zm2.5441-.003H8.229v-.9452h.8834c.168-.0107.3362.0186.4908.0854a.1964.1964 0 0 1 .1188.1678c-.001.108-.0805.214-.3612.2444l-.0805.0088.0618.0491c.0893.0726.3121.2945.4162.3926l.0097.003h-.3847c-.0569-.0628-.373-.3494-.5104-.4908a2.1988 2.1988 0 0 0 .3926-.0481.1433.1433 0 0 0 .0982-.1315.1152.1152 0 0 0-.052-.0913c-.0805-.0677-.265-.0677-.4809-.0677h-.266v.8235zm4.9056-.2424c0-.0569-.0491-.0834-.0982-.0982a1.2952 1.2952 0 0 0-.2032-.0363c-.1845-.0236-.2787-.0373-.3435-.0481a.9384.9384 0 0 1-.3406-.0982.1872.1872 0 0 1-.0932-.1727c-.001-.0991.0844-.162.2228-.2032.146-.0362.2962-.053.4466-.0501.2342.0027.468.0208.6998.054l-.0226.1139a3.124 3.124 0 0 0-.5408-.0501 1.2286 1.2286 0 0 0-.2945.0236c-.0609.0167-.0982.054-.0982.0982a.1091.1091 0 0 0 .0883.0982c.06.017.1214.0282.1835.0334.1031.0098.2483.0304.3867.0491a.8507.8507 0 0 1 .3308.0982.1906.1906 0 0 1 .0982.1698c.001.0962-.0864.1698-.2444.2208a2.0935 2.0935 0 0 1-.5889.0707l.001-.0069a4.8331 4.8331 0 0 1-.6743-.053l.0294-.1345c.2054.0451.415.0678.6252.0677a.8745.8745 0 0 0 .3514-.0481.112.112 0 0 0 .0787-.0982zm-10.2872-.2209c0-.158.1031-.2709.2778-.3543a1.622 1.622 0 0 1 .6782-.1276c.1911.0011.3819.0146.5712.0402l.0265.1286a5.1308 5.1308 0 0 0-.5212-.0353 1.2396 1.2396 0 0 0-.4397.0766c-.1325.052-.2434.1374-.2434.2689.001.1315.1109.2169.2434.2689.1407.0519.2897.0778.4397.0766a5.1308 5.1308 0 0 0 .5212-.0353l-.0344.1315a4.4382 4.4382 0 0 1-.5712.0402 1.6324 1.6324 0 0 1-.6704-.1247c-.1796-.0834-.2777-.2002-.2777-.3543zm16.4207.4731h-.3318v-.9462h.8834a1.0791 1.0791 0 0 1 .4908.0864.1964.1964 0 0 1 .1188.1669c-.001.1089-.0805.215-.3612.2454l-.0805.0079.0618.0491c.0893.0726.3121.2895.4162.3926v.001h-.3789c-.0569-.0628-.374-.3494-.5104-.4908a2.1177 2.1177 0 0 0 .3926-.0491.1424.1424 0 0 0 .0982-.1305.1152.1152 0 0 0-.052-.0913c-.0815-.0687-.265-.0687-.4809-.0687h-.266v.8273z\"/></svg>\n","citroen":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Citro&#235;n</title><path d=\"M12 0C6.684 0 2.292 5.38 2.292 12S6.652 24 12 24c5.347 0 9.708-5.38 9.708-12S17.316 0 12 0zM4.106 16.233c-.19-.604-.35-1.241-.414-1.878L12 8.18l8.371 6.175a12.334 12.334 0 0 1-.413 1.878v.032h-.032L12 10.345zm.923 2.101-.032-.032L12 13.114l7.003 5.188v.032c-1.655 2.897-4.202 4.616-6.987 4.616s-5.363-1.751-6.987-4.616zM12 5.347l-8.53 6.335v-.032c.063-2.674.954-5.284 2.61-7.385C7.67 2.324 9.772 1.21 12 1.21c2.228 0 4.36 1.114 5.92 3.055 1.56 1.942 2.515 4.616 2.61 7.417v.032l-.031-.032z\"/></svg>\n","cupra":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>CUPRA</title><path d=\"M 18.992,6.580 C 17.694,7.216 16.396,7.851 15.098,8.486 L 15.097,8.486 C 15.888,8.789 16.679,9.093 17.470,9.398 C 17.959,9.587 18.540,9.823 18.754,10.402 C 18.974,10.996 18.651,11.526 18.365,11.973 C 17.933,12.650 17.501,13.326 17.069,14.003 C 15.532,16.410 13.994,18.817 12.451,21.221 C 12.448,20.479 12.446,19.736 12.445,18.994 L 12.445,18.993 C 13.035,17.137 13.611,15.277 14.166,13.410 C 14.324,12.880 14.480,12.350 14.634,11.819 C 14.726,11.499 14.666,11.307 14.359,11.155 C 13.573,10.767 12.786,10.379 11.999,9.992 C 11.212,10.379 10.426,10.767 9.640,11.155 C 9.332,11.307 9.272,11.499 9.364,11.819 C 9.519,12.350 9.674,12.880 9.832,13.410 C 10.387,15.277 10.963,17.137 11.554,18.993 L 11.553,18.994 C 11.552,19.736 11.550,20.478 11.547,21.221 C 10.004,18.817 8.467,16.410 6.929,14.003 C 6.497,13.326 6.065,12.650 5.634,11.973 C 5.348,11.526 5.025,10.996 5.244,10.402 C 5.458,9.823 6.039,9.587 6.528,9.398 C 7.319,9.093 8.110,8.789 8.902,8.486 L 8.901,8.486 C 7.603,7.851 6.305,7.216 5.007,6.580 L 5.005,6.578 C 5.410,7.256 5.815,7.935 6.219,8.613 C 5.549,8.870 4.880,9.127 4.212,9.385 C 2.806,7.184 1.400,4.983 0.0,2.778 C 3.995,4.196 7.987,5.624 11.999,6.994 C 16.012,5.624 20.003,4.196 24.0,2.778 C 22.599,4.983 21.192,7.184 19.787,9.385 C 19.118,9.127 18.449,8.870 17.779,8.613 C 18.184,7.935 18.589,7.256 18.993,6.578\"/></svg>\n","dacia":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Dacia</title><path d=\"M0 8.646v2.23h8.252v2.248H0v2.23h9.112a.62.62 0 00.489-.201L12 12.819l2.399 2.334a.62.62 0 00.49.201H24v-2.23h-8.252v-2.248H24v-2.23h-9.112a.62.62 0 00-.489.201L12 11.181 9.601 8.847a.62.62 0 00-.49-.201Z\"/></svg>\n","dsautomobiles":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>DS Automobiles</title><path d=\"M2.207 0v15.85l9.465-7.371a.87.87 0 0 0 .328-.41.756.756 0 0 0 .201.327c.687.657 3.8 3.614 4.635 6.143a4.81 4.81 0 0 1 .266 1.527 3.354 3.354 0 0 1-.266 1.272c-.378.962-1.223 1.972-2.084 2.865-.368.375-1.97 1.912-2.477 2.418a.877.877 0 0 0-.232.424 5.673 5.673 0 0 0-.04.656V24l9.462-7.371a.756.756 0 0 0 .328-.555.657.657 0 0 0-.234-.476c-.684-.657-3.798-3.613-4.635-6.143a4.927 4.927 0 0 1-.262-1.53 3.505 3.505 0 0 1 .262-1.282c.38-.986 1.229-2.007 2.09-2.891a272.66 272.66 0 0 1 2.472-2.436.884.884 0 0 0 .235-.43 4.425 4.425 0 0 0 .043-.591V0l-9.461 7.371a.857.857 0 0 0-.328.41.867.867 0 0 0-.313-.41L2.207 0zm.457.8c.384.3.93.747 1.666 1.315A22.338 22.338 0 0 1 6.543 4.11c1.166 1.203 2.06 2.51 2.06 3.805 0 1.294-.894 2.6-2.06 3.803a21.95 21.95 0 0 1-2.213 2.008c-.736.571-1.287 1.025-1.672 1.314-.033.026-.033-.056-.033-.101 0-.046 0-.116.023-.14.809-.722 3.99-3.158 4.926-5.478a3.44 3.44 0 0 0 0-2.806C6.651 4.194 3.47 1.76 2.648 1.035c-.023-.02-.023-.109-.023-.139 0-.03 0-.122.04-.095zm18.19.481c.023-.02.026.017.023.033a.256.256 0 0 1-.063.217 2.792 2.792 0 0 1-.25.223c-1.297 1.094-3.393 2.977-4.1 4.758a3.502 3.502 0 0 0 0 2.83 10.67 10.67 0 0 0 1.186 2.176c.214.285.31.407.448.601a.74.74 0 0 1 .125.344h-.028a1.314 1.314 0 0 1-.138-.115 10.304 10.304 0 0 1-.604-.59c-1.182-1.186-2.03-2.563-2.03-3.844 0-1.281.89-2.578 2.06-3.768a24.138 24.138 0 0 1 2.214-1.972c.3-.237.555-.44.801-.623l.356-.27zm-8.387 6.735h1.57c.598 0 .824.596 1.143 1.21a12.962 12.962 0 0 0 1.715 2.272.588.588 0 0 1 .119.281c.016.06 0 .079-.063.03-1.938-1.41-4.015-3.17-4.373-3.465-.108-.089-.358-.328-.111-.328zm-2.588.015H11.5c.246 0 .01.22-.102.313-.949.657-2.38 1.852-4.27 3.344-.035.026-.03-.085-.023-.118a.48.48 0 0 1 .057-.162 10.555 10.555 0 0 0 1.73-2.351c.33-.615.402-1.026.987-1.026zm4.934 2.727a.328.328 0 0 1 .177.07c.02.02.266.276.4.424.273.286.545.613.83.941 1.035 1.216 1.946 2.553 1.946 3.864 0 1.195-.847 2.376-1.97 3.486-.283.28-.802.772-1.475 1.363-.092.08-.162.135-.159.073.004-.063 0-.199.053-.245 1.143-1.126 2.28-2.374 2.69-3.373a3.45 3.45 0 0 0 .299-1.314 4.408 4.408 0 0 0-.247-1.432c-.377-1.074-1.21-2.24-2.078-3.252a34.12 34.12 0 0 1-.466-.552c-.024-.033-.024-.056 0-.053zm4.607 5.4h1.844c.279 0 .01.263-.116.352-1.077.759-2.686 2.072-4.841 3.777-.06.046-.05-.092-.047-.135a.299.299 0 0 1 .037-.14 12.19 12.19 0 0 0 1.986-2.694c.365-.696.457-1.16 1.137-1.16z\"/></svg>\n","fiat":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Fiat</title><path d=\"M21.175 6.25c.489 1.148.726 2.442.726 3.956 0 .818-.068 1.69-.206 2.666-.286 2.01-1.048 4.11-1.75 5.494-.114.223-.205.371-.388.533-.32.282-.602.352-.706.291-.084-.05-.131-.302-.114-.673.014-.316.089-.55.204-.924a36.261 36.261 0 0 0 1.2-5.416c.385-2.664.37-5.06-.201-6.52a2.224 2.224 0 0 0-.22-.427c-.062-.09-.106-.136-.106-.136-1.181-1.183-4.37-1.776-7.56-1.776-3.19 0-6.378.593-7.558 1.776 0 0-.045.045-.106.136a2.122 2.122 0 0 0-.221.426c-.572 1.46-.586 3.857-.201 6.521.26 1.807.672 3.72 1.227 5.504.096.307.158.516.173.84.016.369-.03.62-.114.67-.104.06-.389-.01-.71-.295-.23-.205-.345-.405-.49-.701-.68-1.385-1.393-3.397-1.667-5.323a18.884 18.884 0 0 1-.206-2.666c0-1.514.238-2.807.726-3.954.367-.86.983-1.58 1.782-2.083a13.892 13.892 0 0 1 6.526-2.122 13.9 13.9 0 0 1 .815-.026h.02c.274 0 .548.01.818.026 2.282.138 4.539.873 6.525 2.122a4.583 4.583 0 0 1 1.782 2.082zm-4.763 14.526c-.088.019-.361.083-.632.157-.243.067-.483.12-.597.143a16.51 16.51 0 0 1-3.115.285h-.028c-1.117 0-2.177-.103-3.114-.285a9.23 9.23 0 0 1-.56-.133 14.987 14.987 0 0 0-.604-.148c-.418-.095-.796-.163-.817-.083-.025.093.162.288.401.472.056.042.195.14.357.22.15.073.32.128.386.15 1.098.355 2.346.502 3.941.502h.022c1.563 0 2.794-.142 3.877-.483.371-.117.59-.211.853-.42.22-.174.385-.353.361-.44-.02-.075-.348-.021-.731.063zm-2.508-10.313c-.145-.81-.32-1.432-.518-1.85l-.002-.004h-.021l-.682-.006h-.01l-.027 2.998h1.426l-.001-.01c0-.005-.056-.522-.165-1.128zm5.76 1.687c-.322 2.228-.88 4.623-1.66 6.701-.13.35-.248.48-.53.7a6.23 6.23 0 0 1-2.431 1.028c-.897.175-1.908.272-2.974.272h-.029a15.66 15.66 0 0 1-2.973-.272 6.23 6.23 0 0 1-2.433-1.028c-.282-.22-.399-.35-.527-.7-.782-2.078-1.34-4.473-1.661-6.701-.373-2.577-.35-4.847.18-6.202.067-.17.138-.292.19-.369.046-.065.078-.1.078-.1 1.068-1.07 4.06-1.652 7.16-1.652 3.101 0 6.093.582 7.16 1.653 0 0 .032.033.078.1.052.076.124.197.19.368.531 1.355.554 3.625.182 6.202zM8.904 7.565L6.222 7.55l.267 9.337 1.122.012-.016-4.25h1.014v-1.097H7.595V8.66h1.31V7.564zm1.876-.02l-1.365.003.181 9.35h1.157l.027-9.352zm3.448.014h-2.732l.108 9.334h1.092l.009-4.222h1.418l.002.007c.128.797.138 4.171.138 4.205v.015h1.063l.009-.479c.048-2.42.13-6.469-1.107-8.86zm4.32-.013l-3.344.013v1.077h.998v.01l-.042 8.252h1.132l.275-8.262h.981v-1.09zM23.975 12c0 6.617-5.372 12-11.976 12C5.397 24 .025 18.617.025 12S5.397 0 12 0c6.604 0 11.976 5.383 11.976 12zm-.33-.008C23.64 5.561 18.418.33 11.998.33 5.642.33.46 5.463.358 11.811a1.71 1.71 0 0 1 .684-.78c.655-.388.834-1.385.893-1.981l.012-.062c-.039.395-.07.79-.07 1.218 0 .832.07 1.718.21 2.708.412 2.9 1.813 6.007 2.637 6.958l.046.05.192.202.007.006c2.01 1.647 3.857 2.23 7.061 2.23h.022c3.203 0 5.05-.583 7.06-2.23l.009-.006.185-.197.052-.056c.826-.954 2.226-4.057 2.638-6.957.14-.99.209-1.876.209-2.708 0-.454-.021-.89-.064-1.309l.006.006c.06.597.379 2.141.995 2.586.21.152.375.317.503.503z\"/></svg>\n","ford":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Ford</title><path d=\"M12 8.236C5.872 8.236.905 9.93.905 12.002S5.872 15.767 12 15.767c6.127 0 11.094-1.693 11.094-3.765 0-2.073-4.967-3.766-11.094-3.766zm-5.698 6.24c-.656.005-1.233-.4-1.3-1.101a1.415 1.415 0 0 1 .294-1.02c.195-.254.525-.465.804-.517.09-.017.213-.006.264.054.079.093.056.194-.023.234-.213.109-.47.295-.597.55a.675.675 0 0 0 .034.696c.263.397.997.408 1.679-.225.169-.156.32-.304.473-.48.3-.344.4-.47.8-1.024.005-.006.006-.014.004-.018-.003-.007-.009-.01-.02-.01-.267.007-.5.087-.725.255-.065.048-.159.041-.2-.021-.046-.07-.013-.163.062-.215.363-.253.76-.298 1.166-.367 0 0 .028.002.051-.03.167-.213.292-.405.47-.621.178-.22.41-.42.586-.572.246-.212.404-.283.564-.37.043-.022-.005-.049-.018-.049-.896-.168-1.827-.386-2.717-.056-.616.23-.887.718-.757 1.045.093.231.397.27.683.13a1.55 1.55 0 0 0 .611-.544c.087-.134.27-.038.171.195-.26.611-.757 1.097-1.363 1.118-.516.016-.849-.363-.848-.831.002-.924 1.03-1.532 2.11-1.622 1.301-.108 2.533.239 3.825.395.989.12 1.938.123 2.932-.106.118-.025.2.05.193.168-.01.172-.143.337-.47.516-.373.204-.763.266-1.17.27-.984.008-1.901-.376-2.85-.582.002.041.012.091-.023.117-.525.388-1 .782-1.318 1.334-.011.013-.005.025.013.024.277-.015.525-.022.783-.042.045-.004.047-.015.043-.048a.64.64 0 0 1 .2-.558c.172-.153.387-.17.53-.06.16.126.147.353.058.523a.63.63 0 0 1-.382.31s-.03.006-.026.034c.006.043.2.151.217.18.017.027.008.07-.021.102a.123.123 0 0 1-.095.045c-.033 0-.053-.012-.096-.035a.92.92 0 0 1-.27-.217c-.024-.031-.037-.032-.099-.029-.279.017-.714.059-1.009.096-.071.008-.082.022-.096.047-.47.775-.972 1.61-1.523 2.17-.592.6-1.083.758-1.604.762zM19.05 10.71c-.091.158-1.849 2.834-1.96 3.11-.035.088-.04.155-.004.204.092.124.297.051.425-.038.381-.262.645-.58.937-.858.017-.013.046-.018.065 0 .043.04.106.091.15.137a.04.04 0 0 1 .002.057 5.873 5.873 0 0 1-.904.911c-.47.364-.939.457-1.172.224a.508.508 0 0 1-.14-.316c-.002-.057-.031-.06-.058-.034-.278.275-.76.579-1.198.362-.366-.18-.451-.618-.383-.986.001-.008-.006-.06-.051-.03a1.28 1.28 0 0 1-.3.162.853.853 0 0 1-.366.077.518.518 0 0 1-.451-.253.759.759 0 0 1-.095-.347c-.001-.011-.017-.032-.033-.005-.3.457-.579.899-.875 1.363-.016.022-.03.036-.06.037l-.587.001c-.036 0-.053-.028-.034-.063.104-.2.674-1.03 1.06-1.736.107-.194.085-.294.019-.337-.083-.054-.248.027-.387.133-.379.287-.697.735-.859.935-.095.117-.185.291-.433.56-.391.425-.91.669-1.408.5a.848.848 0 0 1-.546-.58c-.015-.052-.044-.066-.073-.032-.08.1-.245.249-.383.342-.015.011-.052.033-.084.017a.851.851 0 0 1-.152-.199.07.07 0 0 1 .016-.08c.197-.173.305-.271.391-.38.064-.08.113-.17.17-.315.12-.302.393-.866.938-1.158a1.81 1.81 0 0 1 .652-.219c.1-.01.183.002.213.08.011.033.039.105.056.158.011.032.003.057-.035.071-.32.122-.643.311-.865.61-.253.338-.321.746-.152.98.123.17.322.2.514.139.29-.092.538-.363.666-.663.138-.329.16-.717.058-1.059-.016-.059-.001-.104.037-.136.077-.063.184-.112.215-.128a.14.14 0 0 1 .182.045c.106.157.163.378.17.607.006.049.026.05.05.025.19-.202.366-.418.568-.58.185-.147.422-.267.643-.262.286.006.428.2.419.546-.001.044.03.04.051.011a1.19 1.19 0 0 1 .24-.264c.198-.163.4-.236.611-.222.26.02.468.257.425.527a.53.53 0 0 1-.281.406.362.362 0 0 1-.405-.044.336.336 0 0 1-.096-.322c.005-.025-.027-.048-.054-.02-.254.264-.273.606-.107.76.183.17.458.056.658-.075.366-.239.65-.563.979-.813.218-.166.467-.314.746-.351a.87.87 0 0 1 .454.052c.2.081.326.25.342.396.004.043.036.048.063.01.158-.246 1.005-1.517 1.075-1.65.02-.041.044-.047.089-.047h.606c.035 0 .051.02.036.047zm-2.32 2.204a.053.053 0 0 0-.003.04c.003.02.03.04.056.05.01.003.015.01.004.032-.075.16-.143.252-.237.391a1.472 1.472 0 0 1-.3.325c-.178.147-.424.307-.628.2-.09-.047-.13-.174-.127-.276.004-.288.132-.584.369-.875.288-.355.607-.539.816-.438.216.103.148.354.05.55zm-5.949-1.881a.398.398 0 0 1 .132-.345c.057-.05.133-.062.18-.022.052.045.027.157-.026.234a.43.43 0 0 1-.245.177c-.018.004-.034-.004-.041-.044zM12 7.5C5.34 7.5 0 9.497 0 12c0 2.488 5.383 4.5 12 4.5s12-2.02 12-4.5-5.383-4.5-12-4.5zm0 8.608C5.649 16.108.5 14.27.5 12.002.5 9.733 5.65 7.895 12 7.895s11.498 1.838 11.498 4.107c0 2.268-5.148 4.106-11.498 4.106z\"/></svg>\n","hyundai":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Hyundai</title><path d=\"M12 18.1622c-6.6275 0-12-2.7586-12-6.163 0-3.4028 5.3725-6.1614 12-6.1614 6.6278 0 12 2.7586 12 6.1614 0 3.4044-5.3722 6.163-12 6.163zM7.6023 7.17C3.701 7.9784.973 9.8302.973 11.9844c0 1.1929.8382 2.2932 2.248 3.1757.1174.0724.1941.0862.251.0826.1019-.006.1593-.0698.201-.146.028-.0485.0631-.1225.0972-.1968.4601-1.0834 2.0776-4.8333 4.2023-7.3758a1.1775 1.1775 0 0 0 .1048-.1461c.046-.084.0356-.1513.0006-.192-.0593-.0647-.2247-.065-.4756-.016zM9.742 8.8995c-1.1728 2.8492 1.0473 2.4961 1.6478 2.3637 1.0203-.2258 1.9944-.6128 2.7746-.925 2.2216-.8887 3.4012-1.7804 3.7925-2.123a1.9839 1.9839 0 0 0 .1076-.0988c.0557-.058.0976-.1192.0976-.2002 0-.0936-.081-.1687-.2374-.2231-.012-.0049-.0517-.021-.0641-.025-1.698-.5415-3.724-.8563-5.9016-.8563-.0168 0-.0586-.0022-.1169 0-.2608.0078-.5509.0664-.787.1888-.7777.4049-1.1163 1.4235-1.313 1.899zm10.5851.0037c-.0268.0487-.0612.1224-.0962.1974-.4599 1.0826-2.0774 4.831-4.2018 7.3733-.0515.063-.0796.1031-.1042.1467-.0492.0846-.0388.1535 0 .1935.0572.0641.2235.0654.474.0157 3.8998-.81 6.628-2.6606 6.628-4.8149 0-1.1925-.836-2.2928-2.2472-3.1745-.1161-.073-.1934-.0871-.25-.083-.1028.0067-.16.0699-.2026.1458zM14.258 15.099c1.173-2.849-1.0483-2.494-1.6467-2.3622-1.0218.225-1.996.613-2.7757.924-2.2226.8883-3.4017 1.782-3.7944 2.1234-.0468.0428-.0833.0742-.1066.0995-.0564.0573-.0967.1178-.0967.2007 0 .0923.08.1688.2362.2229.012.0048.0511.0213.0657.0255 1.696.54 3.722.8557 5.9.8557.0177 0 .0592.0016.1178 0 .2609-.0081.5522-.0677.7871-.1888.7781-.4052 1.1169-1.4234 1.3133-1.9007z\"/></svg>\n","jeep":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Jeep</title><path d=\"M4.1651 7.1687v5.2011c0 .6762-.444 1.0777-1.1628 1.0777-.7185 0-1.0992-.5283-1.0992-1.0992v-.9299H0v.9514c0 .972.296 2.7068 3.0235 2.7068 2.7272 0 3.1082-1.8614 3.1082-2.7488V7.1687Zm4.9177 2.1562c-1.7973 0-2.6003 1.6485-2.6003 3.0657 0 1.4168.9094 2.7912 2.7695 2.7912 1.6285.021 2.707-1.0361 2.707-1.8187h-1.7977s-.2113.5078-.8458.5078c-.6343 0-.9934-.3596-.9934-1.2265h3.6576c0-2.7277-1.3526-3.3195-2.897-3.3195zm5.8471 0c-1.7968 0-2.6007 1.6485-2.6007 3.0657 0 1.4168.9094 2.7912 2.7705 2.7912 1.628.021 2.7067-1.0361 2.7067-1.8187h-1.7978s-.2116.5078-.8454.5078c-.6348 0-.9942-.3596-.9942-1.2265h3.6574c0-2.7277-1.3523-3.3195-2.8965-3.3195zm6.7435.0635c-.9132 0-1.3186.4962-1.3401.522-.1283.1538-.2875.3165-.2875-.0782v-.2959h-1.8193v7.295h1.8398V14.822c0-.148.1478-.126.2543 0 .1063.1277.5711.4443 1.3752.4443C23.155 15.2663 24 13.9978 24 12.264c0-2.2415-1.4162-2.8757-2.3266-2.8756Zm-12.401 1.1203c.6766 0 .972.5073.972 1.0365H8.3843c0-.5718.2327-1.0365.8882-1.0365zm5.8468 0c.6767 0 .9724.5073.9724 1.0365H14.231c0-.5718.2332-1.0365.8883-1.0365zm5.9204.296c.9318 0 1.1.7189 1.1 1.4593 0 .74-.1272 1.7124-1.0141 1.7124-.8884 0-1.1212-.5709-1.1017-1.6486.022-1.0788.4441-1.523 1.0158-1.523zm2.2813 4.5664a.5855.5855 0 0 0-.5856.5857c0 .3233.2617.5856.5856.5856.3218 0 .585-.2623.585-.5856 0-.3233-.2632-.5857-.585-.5857zm0 .062a.524.524 0 0 1 .5236.5237c0 .2884-.2346.5246-.5236.5246a.5258.5258 0 0 1-.525-.5246c0-.289.2352-.5236.525-.5236zm-.2108.2024v.6208h.0725v-.2689h.1764l.1159.269h.0806l-.1216-.2873c.0386-.0133.0514-.0227.072-.0447.0266-.0287.0434-.0739.0434-.115 0-.1034-.0796-.174-.195-.174zm.0705.0676h.1722c.072 0 .1177.041.1177.1045 0 .072-.0485.1168-.1278.1168h-.1621z\"/></svg>\n","kia":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Kia</title><path d=\"M13.923 14.175c0 .046.015.072.041.072a.123.123 0 0 0 .058-.024l7.48-4.854a.72.72 0 0 1 .432-.13h1.644c.252 0 .422.168.422.42v3.139c0 .38-.084.6-.42.801l-1.994 1.2a.137.137 0 0 1-.067.024c-.024 0-.048-.019-.048-.088v-3.663c0-.043-.012-.071-.041-.071a.113.113 0 0 0-.058.024l-5.466 3.551a.733.733 0 0 1-.42.127h-3.624c-.254 0-.422-.168-.422-.422V9.757c0-.033-.015-.064-.044-.064a.118.118 0 0 0-.057.024L7.732 11.88c-.036.024-.046.041-.046.058 0 .014.008.029.032.055l2.577 2.575c.034.034.058.06.058.089 0 .024-.039.043-.084.043H7.94c-.183 0-.324-.026-.423-.125l-1.562-1.56a.067.067 0 0 0-.048-.024.103.103 0 0 0-.048.015l-2.61 1.57a.72.72 0 0 1-.423.122H.425C.168 14.7 0 14.53 0 14.279v-3.08c0-.38.084-.6.422-.8L2.43 9.192a.103.103 0 0 1 .052-.016c.032 0 .048.03.048.1V13.4c0 .043.01.063.041.063a.144.144 0 0 0 .06-.024L9.407 9.36a.733.733 0 0 1 .446-.124h3.648c.252 0 .422.168.422.42l-.002 4.518z\"/></svg>\n","maserati":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Maserati</title><path d=\"M9.678 21.213h4.67v.909h-4.67v-.909zm.87 2.787h2.93v-1.409h-2.93V24zm-.844-5.313c.575.523.881 1.28.83 2.056h2.944a2.575 2.575 0 0 1 .818-2.056H9.704zm-3.052-2.17v.683h10.696v-.683H6.652zm.478 3.087a3.833 3.833 0 0 0 1.74-.917H7.009l.121.917zm9.74 0l.121-.917h-1.86c.49.451 1.089.768 1.739.917zm-8.666-4.556A73.645 73.645 0 0 0 5.913 8.63c.644.102 1.283.237 1.913.405A18.885 18.885 0 0 0 3.51 5.583c1.226 2.378 2.378 5.987 2.965 9.465h1.73zm9.326 0c.587-3.478 1.74-7.087 2.961-9.465a18.877 18.877 0 0 0-4.308 3.452c.63-.169 1.268-.304 1.913-.405a65.966 65.966 0 0 0-2.292 6.418h1.726zM6.087 16.17h11.83v-.679H6.087v.679zm5.135-1.144c.312-.74.569-1.5.77-2.278.203.777.462 1.538.773 2.278h2.052c-1.743-2.87-2.234-6.665-2.343-10-.009-.343.13-.43.46-.283l1.053.474A15.501 15.501 0 0 1 11.991 0 15.494 15.494 0 0 1 10 5.217l1.052-.474c.33-.152.457-.06.457.283-.109 3.313-.6 7.109-2.34 10h2.053zm-5.135 3.191h11.83v-.678H6.087v.678z\"/></svg>\n","mazda":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Mazda</title><path d=\"M11.999 12.876c-.036 0-.105-.046-.222-.26a7.531 7.531 0 00-1.975-2.353A8.255 8.255 0 007.7 9.065a17.945 17.945 0 00-.345-.136c-1.012-.4-2.061-.813-3.035-1.377A8.982 8.982 0 014 7.362c.194-.34.42-.665.67-.962a6.055 6.055 0 011.253-1.131 7.126 7.126 0 011.618-.806c1.218-.434 2.677-.647 4.458-.649 1.783.002 3.241.215 4.459.65a7.097 7.097 0 011.619.805c.471.319.892.699 1.253 1.13.25.298.475.623.67.963-.103.064-.212.129-.32.192-.976.564-2.023.977-3.037 1.376l-.345.136a8.26 8.26 0 00-2.1 1.198 7.519 7.519 0 00-1.975 2.354c-.117.213-.187.259-.224.259m0 7.072c-1.544-.002-2.798-.129-3.83-.387-1.013-.252-1.855-.64-2.576-1.188a5.792 5.792 0 01-1.392-1.537 7.607 7.607 0 01-.81-1.768 10.298 10.298 0 01-.467-2.983c0-.674.047-1.313.135-1.901 1.106.596 2.153.895 3.08 1.16l.215.06c1.29.371 2.314.857 3.135 1.488.475.368.89.793 1.23 1.264.369.508.663 1.088.877 1.725.096.289.2.468.403.468.207 0 .308-.18.405-.468a6.124 6.124 0 012.107-2.988c.82-.632 1.845-1.118 3.135-1.489l.216-.06c.926-.265 1.973-.564 3.078-1.16.09.589.136 1.227.136 1.9 0 .458-.046 1.664-.465 2.984a7.626 7.626 0 01-.809 1.768 5.789 5.789 0 01-1.396 1.537c-.723.548-1.565.936-2.574 1.188-1.035.258-2.288.385-3.833.387m9.692-14.556c-1.909-2.05-4.99-2.99-9.692-2.995-4.7.005-7.781.944-9.69 2.994C.89 6.913 0 9.018 0 11.874c0 1.579.39 5.6 3.564 7.676 1.9 1.242 4.354 2.046 8.435 2.052 4.083-.006 6.536-.81 8.437-2.052C23.609 17.474 24 13.452 24 11.874c0-2.848-.897-4.968-2.31-6.483Z\"/></svg>\n","mercedes":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Mercedes</title><path d=\"M12 0c6.623 0 12 5.377 12 12s-5.377 12-12 12S0 18.623 0 12 5.377 0 12 0zM3.245 17.539A10.357 10.357 0 0012 22.36c3.681 0 6.917-1.924 8.755-4.821L12 14.203zm10.663-6.641l7.267 5.915A10.306 10.306 0 0022.36 12c0-5.577-4.417-10.131-9.94-10.352zm-2.328-9.25C6.057 1.869 1.64 6.423 1.64 12c0 1.737.428 3.374 1.185 4.813l7.267-5.915z\"/></svg>\n","mg":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>MG</title><path d=\"M23.835 8.428c-.015-.184-.034-.368-.053-.552-.016-.138-.034-.274-.052-.411a.592.592 0 0 0-.104-.243c-.087-.11-.175-.217-.266-.323l-.365-.429a42.198 42.198 0 0 0-2.509-2.638A42.774 42.774 0 0 0 17.3 1.064c-.11-.088-.222-.174-.336-.257a.664.664 0 0 0-.252-.1 21.852 21.852 0 0 0-1-.102 45.346 45.346 0 0 0-3.71-.158 45.291 45.291 0 0 0-4.286.211c-.142.015-.284.03-.426.048a.664.664 0 0 0-.253.1c-.113.085-.225.17-.337.258a42.775 42.775 0 0 0-3.185 2.768A42.467 42.467 0 0 0 .641 6.898c-.09.107-.18.215-.267.324a.609.609 0 0 0-.105.243c-.019.137-.035.273-.05.41-.02.185-.038.37-.056.553A41.387 41.387 0 0 0 0 12.001a41.35 41.35 0 0 0 .163 3.574l.057.552c.014.138.03.274.05.41.015.087.052.17.104.244a24.04 24.04 0 0 0 .633.753 42.577 42.577 0 0 0 2.507 2.636A42.394 42.394 0 0 0 6.7 22.938c.112.087.224.172.337.255a.663.663 0 0 0 .253.102l.426.048c.19.018.383.037.574.053 1.234.103 2.473.157 3.712.157 1.237 0 2.476-.054 3.71-.157.193-.016.384-.035.573-.053.144-.015.287-.031.427-.048a.66.66 0 0 0 .252-.102c.115-.083.227-.168.336-.255a42.392 42.392 0 0 0 3.187-2.767 42.424 42.424 0 0 0 2.509-2.637l.365-.43c.09-.106.18-.215.266-.323a.596.596 0 0 0 .104-.243c.018-.137.036-.273.052-.411A39.963 39.963 0 0 0 24 12c0-1.191-.058-2.384-.165-3.573m-1.805 6.601c-.013.156-.029.313-.044.469l-.044.348a.499.499 0 0 1-.089.205c-.073.092-.148.185-.225.276l-.31.363a35.829 35.829 0 0 1-2.126 2.234c-.86.827-1.762 1.61-2.7 2.346a7.787 7.787 0 0 1-.285.216.551.551 0 0 1-.214.087l-.362.04a38.171 38.171 0 0 1-3.63.178c-1.05 0-2.1-.045-3.146-.132l-.486-.045-.362-.041a.547.547 0 0 1-.214-.087 9.555 9.555 0 0 1-.285-.216c-.127-.099-.251-.2-.376-.3a35.855 35.855 0 0 1-2.324-2.046 36.03 36.03 0 0 1-2.125-2.234c-.182-.21-.361-.423-.536-.639a.515.515 0 0 1-.089-.205 33.972 33.972 0 0 1-.09-.817 34.723 34.723 0 0 1-.138-3.028c.003-1.01.047-2.02.138-3.029.015-.155.03-.311.048-.467.012-.118.026-.232.042-.348a.506.506 0 0 1 .089-.206 21.379 21.379 0 0 1 .536-.638 36.255 36.255 0 0 1 2.125-2.236 36.3 36.3 0 0 1 2.7-2.346c.094-.073.189-.146.285-.218a.553.553 0 0 1 .214-.084c.282-.035.565-.063.848-.086a38.642 38.642 0 0 1 3.146-.135 38.792 38.792 0 0 1 3.63.18c.122.012.243.026.362.04a.56.56 0 0 1 .214.085 26.752 26.752 0 0 1 .662.517 36.24 36.24 0 0 1 2.323 2.047c.74.715 1.45 1.46 2.126 2.236l.31.364c.077.09.152.181.225.274a.5.5 0 0 1 .089.205l.044.349c.015.155.031.312.044.467.091 1.009.14 2.019.14 3.029 0 1.01-.048 2.021-.14 3.028m-1.225-3c-.098-.01-.981-.012-1.456-.017-.622-.005-1.042 0-1.246-.001-.06 0-.068-.003-.135 0-.003.047-.003.071-.005.13-.002.043-.01.19-.018.384-.012.326-.026.787-.018 1.116l.001.114c.036.002.616.002 1.007.005.053 0 .057.001.11.003-.001.027 0 .052.001.097 0 .048-.055.74-.088.94-.1.149-.163.23-.367.456-.217.24-.256.3-.934.984-.704.712-2.035 1.867-2.513 2.263a9.84 9.84 0 0 0-.303.257s.007-.243-.002-.361c.018-4.565.013-7.807-.004-12.84.008-.114-.005-.209 0-.347.15.117.156.123.259.208.7.594 1.438 1.203 2.024 1.79.81.815 1.156 1.174 1.74 1.863.058.073.069.088.108.15.01.064.01.076.021.157.023.193.062.588.068.696.002.062.009.091.007.151.06.006.1 0 .16.004.352.006.77.008 1.167.006.133-.001.265-.003.39-.006.068 0 .072.002.128 0a1.427 1.427 0 0 0 0-.17 12.32 12.32 0 0 0-.097-1.292 2.536 2.536 0 0 0-.032-.267c-.05-.068-.081-.1-.128-.155A28.182 28.182 0 0 0 18.5 6.02c-1.795-1.721-2.75-2.375-2.75-2.375s-.077-.057-.134-.095c-.075-.014-.058-.01-.13-.02a31.483 31.483 0 0 0-2.608-.168c-.124-.004-.16-.007-.293-.001.006.15.002.153-.002.267.014 6.216-.02 10.641-.009 16.813v.188s.088.008.203.004c.734 0 2.167-.08 2.534-.14.142-.022.219-.027.319-.056.075-.043.115-.074.176-.126a36.5 36.5 0 0 0 2.616-2.267c.983-.941 1.876-1.96 2.09-2.2.09-.099.15-.176.256-.315.045-.166.034-.215.054-.347.093-1.076.167-1.752.167-2.977-.004-.064-.002-.095-.007-.169-.089-.005-.128-.004-.177-.008m-9.539-8.672c-.152.006-.43-.003-.942.026-.537.031-.85.064-.977.075-.073.007-.117.007-.17.013-.022.048-.019.042-.042.103-.779 1.95-1.788 4.655-2.627 6.666-.042.085-.128.3-.128.3s-.039-.064-.139-.267A85.298 85.298 0 0 0 4.67 7.276c-.046-.077-.128-.246-.128-.246s-.123.132-.204.204c-.173.155-.805.878-.93 1.046-.064.083-.085.107-.157.21-.03.117-.036.187-.058.316-.045.257-.153 1.364-.18 2.852.004 1.21.076 2.292.186 3.498l.031.322s.137.186.166.219c.605.71 1.046 1.217 1.463 1.643l.358.365s-.018-.257-.025-.39l-.024-.413c-.082-1.297-.244-3.484-.29-4.621-.008-.144.018-.824.018-.824l1.742 3.508s.13-.315.188-.447c.7-1.754 1.366-3.327 2.05-5.081.047-.11.294-.77.294-.77s.007.712 0 .866c-.034 4.924-.019 7.741-.012 10.444l.001.249c0 .138-.003.156-.003.247.181.03.163.03.261.042.317.04.313.051.686.075.385.024.806.035 1.142.043.086-.004.133-.004.175-.006.003-.08.003-.118.003-.193-.029-6.302.044-16.917.044-16.917s.003-.057 0-.162a2.544 2.544 0 0 0-.2.001\"/></svg>\n","mini":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Mini</title><path d=\"M0 9.1723h7.5563c.48-.749 1.1108-1.3428 1.8935-1.7828.7822-.4393 1.6314-.659 2.5484-.659.9163 0 1.7673.2203 2.5526.6615.7852.4412 1.4154 1.035 1.8892 1.7803H24l-.7483.7483h-6.3994a4.278 4.278 0 0 1 .299.8886h5.2333l-.7483.749h-4.3692c.0129.1932.019.3396.019.4393 0 .0997-.0061.2468-.019.44h3.4904l-.7489.7483h-2.8572a4.0661 4.0661 0 0 1-.299.8844h2.264l-.7582.7483H16.44c-.4738.7464-1.104 1.3421-1.8892 1.7858-.7853.4437-1.6363.6652-2.5526.6652-.917 0-1.7662-.2209-2.5484-.6627-.7827-.4425-1.4135-1.0388-1.8935-1.7883H5.6418l-.744-.7483h2.2597a4.093 4.093 0 0 1-.296-.8844H4.0062l-.7582-.7483h3.4898c-.0129-.1932-.019-.3403-.019-.44 0-.0997.0061-.2461.019-.4393h-4.36l-.7581-.749h5.2418a4.306 4.306 0 0 1 .296-.8886H.7483zm7.8437 1.0714c-.2382.5581-.3575 1.1428-.3575 1.7538 0 .6111.1193 1.1963.3575 1.7545.2381.5575.5594 1.0394.963 1.4443.4038.405.8838.7268 1.44.9662.5564.2393 1.1404.3587 1.7515.3587.6104 0 1.195-.1194 1.7532-.3587.5575-.2394 1.0388-.5613 1.4424-.9662.4037-.405.725-.8868.9656-1.4443.24-.5582.36-1.1434.36-1.7545 0-.611-.12-1.1957-.36-1.7538-.2406-.5582-.5619-1.0388-.9656-1.4425-.4036-.403-.8849-.7243-1.4424-.9637-.5582-.2393-1.1428-.3587-1.7532-.3587-.6111 0-1.1951.1194-1.7514.3587-.5563.2394-1.0363.5607-1.44.9637-.4037.4037-.725.8843-.9631 1.4425zm.5538 2.9421h.4677l-.0135-1.7729.5661 1.773.52-.0032.5557-1.7606v1.7637h.4991v-2.3766l-.7028-.0006-.603 1.8954-.6148-1.893-.6745-.0018zm3.133 0h.4953v-2.3766h-.4953zm1.0332 0h.477v-1.712l.9488 1.712h.5754v-2.3766h-.4677v1.7219l-.9489-1.7219h-.5846zm2.5483 0h.4862v-2.3766h-.4862z\"/></svg>\n","nissan":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Nissan</title><path d=\"M20.576 14.955l-.01.028c-1.247 3.643-4.685 6.086-8.561 6.086-3.876 0-7.32-2.448-8.562-6.09l-.01-.029H.71v.329l1.133.133c.7.08.847.39 1.038.78l.048.096c1.638 3.495 5.204 5.752 9.08 5.752 3.877 0 7.443-2.257 9.081-5.747l.048-.095c.19-.39.338-.7 1.038-.781l1.134-.134v-.328zM3.443 9.012c1.247-3.643 4.686-6.09 8.562-6.09 3.876 0 7.319 2.447 8.562 6.09l.01.028h2.728v-.328l-1.134-.133c-.7-.081-.847-.39-1.038-.781l-.047-.096C19.448 4.217 15.88 1.96 12.005 1.96c-3.881 0-7.443 2.257-9.081 5.752l-.048.095c-.19.39-.338.7-1.038.781l-1.133.133v.329h2.724zm13.862 1.586l-1.743 2.795h.752l.31-.5h2.033l.31.5h.747l-1.743-2.795zm1.033 1.766h-1.395l.7-1.124zm2.81-1.066l2.071 2.095H24v-2.795h-.614v2.085l-2.062-2.085h-.795v2.795h.619zM0 13.393h.619v-2.095l2.076 2.095h.781v-2.795h-.619v2.085L.795 10.598H0zm4.843-2.795h.619v2.795h-.62zm4.486 2.204c-.02.005-.096.005-.124.005H6.743v.572h2.5c.019 0 .167 0 .195-.005.51-.048.743-.472.743-.843 0-.381-.243-.79-.705-.833-.09-.01-.166-.01-.2-.01H7.643a.83.83 0 0 1-.181-.014c-.129-.034-.176-.148-.176-.243 0-.086.047-.2.18-.238a.68.68 0 0 1 .172-.014h2.357v-.562H7.6c-.1 0-.176.004-.238.014a.792.792 0 0 0-.695.805c0 .343.214.743.685.81.086.009.205.009.258.009H9.2c.029 0 .1 0 .114.005.181.023.243.157.243.276a.262.262 0 0 1-.228.266zm4.657 0c-.02.005-.096.005-.129.005H11.4v.572h2.5c.019 0 .167 0 .195-.005.51-.048.743-.472.743-.843 0-.381-.243-.79-.705-.833-.09-.01-.166-.01-.2-.01H12.3a.83.83 0 0 1-.181-.014c-.129-.034-.176-.148-.176-.243 0-.086.047-.2.18-.238a.68.68 0 0 1 .172-.014h2.357v-.562h-2.395c-.1 0-.176.004-.238.014a.792.792 0 0 0-.695.805c0 .343.214.743.686.81.085.009.204.009.257.009h1.59c.029 0 .1 0 .114.005.181.023.243.157.243.276a.267.267 0 0 1-.228.266Z\"/></svg>\n","opel":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Opel</title><path d=\"M12.291 4.57a7.46 7.46 0 0 0-7.338 5.006h.568a6.926 6.926 0 0 1 6.483-4.494 6.922 6.922 0 0 1 6.922 6.924c0 .116 0 .234-.01.351l.533.059c0-.134.01-.273.01-.4a7.46 7.46 0 0 0-7.168-7.446zM.869 10.113 0 10.566l13.25 1.44 3.63-1.893H.87zm3.682 1.483v.41a7.46 7.46 0 0 0 14.498 2.441h-.57a6.924 6.924 0 0 1-6.475 4.487 6.928 6.928 0 0 1-6.92-6.928v-.352l-.533-.058zm6.193.414-3.63 1.898h16.011l.873-.453v-.006l-13.254-1.44zm13.254 1.44H24l-.002-.007v.006z\"/></svg>\n","peugeot":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Peugeot</title><path d=\"M12.0001 0c3.499 0 7.1308.2987 10.8171.9349.055 1.4778.1175 3.762.0126 5.7004-.2349 4.3217-1.1861 7.676-2.9943 10.5564-1.8026 2.872-4.5938 5.3416-7.8354 6.8083-3.2416-1.4667-6.0331-3.9362-7.8356-6.8083-1.808-2.8804-2.7594-6.2348-2.9941-10.5564-.1053-1.9383-.0427-4.2226.0124-5.7004C4.8691.2987 8.5011 0 12.0001 0zm0 .4163c-3.4494 0-6.9514.2933-10.4139.8722-.076 2.1923-.076 3.9367-.0005 5.3243.2305 4.248 1.1619 7.5394 2.9309 10.3575 1.7688 2.8179 4.421 5.1457 7.4835 6.5718 3.0622-1.4261 5.7147-3.7539 7.4835-6.5718 1.769-2.8182 2.7001-6.1095 2.9309-10.3575.0755-1.3876.0755-3.132-.0005-5.3243C18.9515.7096 15.4493.4163 12.0001.4163zM11.97 13.0361s.0681.4045.0888.5218c.0116.0665.0141.0843-.0027.1495-.0477.1695-.3633 1.59-.5385 2.6258-.0822.4767-.1533.9498-.1947 1.3546-.0234.23-.0158.2851.0449.4892.172.5767.8082 2.0834.9304 2.3581a.3288.3288 0 0 1 .0257.0951l.0459.3553c-.2038-.3081-1.3115-2.3458-1.7465-3.4742-.0513-.1329-.0612-.1984-.0044-.4428.3025-1.2962 1.1211-3.4992 1.3511-4.0324zm-1.6153-3.1317c.0312.0913.2909.9805.3107 1.1919.016.1174.0133.149-.0284.2614-.2276.606-.9159 2.1129-1.1814 2.6161-.059.1107-.1145.1828-.2256.2958-.2535.2582-.7386.7462-1.039 1.0192-.1091.0993-.1385.1841-.1607.3126-.0358.2063-.0713.5584-.0812.7402-.0086.1599.0173.2347.1064.3931.5294.9451 2.2966 3.1194 2.8001 3.576.0365.0331.0632.0553.1402.1065.074.0494.3154.2061.3154.2061a.085.085 0 0 1 .0239.0257l.0874.1539c-.2256-.1123-.5874-.2928-.7742-.3929a.7527.7527 0 0 1-.1249-.0845c-.5896-.4902-2.3963-2.6064-2.9277-3.49-.1325-.2206-.1461-.292-.1283-.5008.0333-.3887.0849-.8774.1301-1.0916.0274-.1292.0558-.2051.1547-.3192.7533-.8648 2.2059-2.7743 2.6293-3.5908.0471-.0924.0511-.1245.0521-.2117.0027-.253-.078-.7457-.0992-.8702a.2385.2385 0 0 1-.0025-.0591l.0228-.2877zm4.931-.4748c.0812.0377.2137.0801.2732.1502.9366.9784 1.6856 1.9929 1.8356 2.2603.0289.0514.0486.1028.0558.1616.1683 1.4269.0237 2.9385-.3201 4.2535-.0311.1186-.0659.1794-.1799.2651-.7607.5713-2.5689 2.0716-3.176 2.6297a.996.996 0 0 0-.1718.2088c-.153.2511-.3419.6012-.462.825-.1234-.2696-.3924-.9273-.4847-1.1931-.0301-.0867-.0355-.1322-.0037-.2483.1505-.5512.862-2.1538 1.0005-2.4436-.0018.0372.0063.1347-.0079.1693-.0624.1895-.445 1.4526-.5227 2.0003-.0173.1218-.0158.1547 0 .2743.0341.2557.1868.7247.1868.7247.0174-.0414.1887-.3836.309-.4774.7089-.6984 2.1971-1.9725 3.0499-2.6638.0958-.0776.1315-.1295.1528-.2767.1056-.7254.1362-2.0275.0726-2.9751a1.012 1.012 0 0 0-.1708-.5003c-.231-.3417-.5072-.6651-.926-1.0805a.4152.4152 0 0 1-.1157-.2187c-.1222-.6524-.3949-1.8453-.3949-1.8453zm-7.9201 1.5091a.3306.3306 0 0 1 .1794-.0067c.267.0642.8322.2029 1.2594.3123.06.0153.1347.0714.1666.1245l.093.1549a.1822.1822 0 0 1 .0059.1774 21.7947 21.7947 0 0 1-.3055.5651l-.0886.1583c-.1631.2896-.3254.5691-.4176.7161-.0607.0971-.0945.1401-.2026.1784-.4203.148-.9423.3249-1.2525.4255-.0634.0205-.0849.0591-.0726.1295.0222.1282.0938.5636.1212.6906.0101.0469.0476.0843.1172.0709.1834-.0348.6715-.1544.6715-.1544s-.1439.1332-.23.2117a.1456.1456 0 0 1-.0545.0324c-.133.0445-.4578.1356-.559.1579-.079.017-.1293-.0141-.1496-.1035 0 0-.1385-.59-.1885-.7907a1.552 1.552 0 0 0-.0254-.0872c-.0375-.1161-.1276-.3444-.1784-.464a.108.108 0 0 1-.0087-.044c.0015-.1366.0267-.4415.0267-.4415s.2989.2804.4435.3817c.0326.023.0521.0277.0921.0175.1987-.0511.6555-.2024.9062-.2962a.3475.3475 0 0 0 .1463-.1048c.2594-.3135.5846-.8013.7725-1.1692a.2194.2194 0 0 0 .0146-.1631l-.0405-.1334c-.0118-.039-.0531-.083-.0911-.0976a34.0249 34.0249 0 0 0-1.1999-.4329l.0489-.0155zm8.7416-3.7975a.407.407 0 0 1 .2994.0069c.7409.3113 1.9867 1.0437 2.6792 1.5596.0669.0499.0935.0843.1111.1648.1626.7402.2243 1.8845.1219 2.8478-.0074.0692-.0212.1107-.0573.1846-.4388.8981-.9326 1.7434-1.4524 2.3954.0078-.0807.0446-.4617.0471-.6834a.0765.0765 0 0 1 .0304-.0605 9.0576 9.0576 0 0 0 .304-.2468c.0365-.0316.0568-.0553.0758-.086.2117-.3425.5903-1.0595.7428-1.4909a.787.787 0 0 0 .0429-.3281c-.0489-.6011-.1431-1.434-.2836-1.9776a.3337.3337 0 0 0-.1703-.2147c-.1212-.0623-.3588-.1707-.9-.3879a.7631.7631 0 0 1-.2068-.1238c-.3549-.2985-.9097-.7459-1.2549-1.0034a.4301.4301 0 0 0-.3527-.0749 21.4993 21.4993 0 0 0-.7517.1856c-.0612.0166-.0854.018-.1486.0106-.1009-.0117-.3007-.0275-.382-.0336.5871-.2761 1.152-.5142 1.5057-.6437zM8.274 12.0001c-.1836.3024-.403.6236-.5689.8243a.1988.1988 0 0 1-.0834.0588 14.1489 14.1489 0 0 1-.7063.2382l1.3586-1.1213zm-2.4267-.397l-.1083.7484-.3685-.4329c.0671-.1455.2633-.2829.4768-.3155zm-.6866-1.6986l-.133.0838c-.0333.0212-.0424.0304-.0563.0595a2.6968 2.6968 0 0 1-.0856.1616c-.0091.0158-.0336.0403-.0466.0504a16.6112 16.6112 0 0 1-.4773.3533c-.0089.0062-.0202.0035-.0279-.004-.0165-.0166-.0859-.0954-.0982-.1139a.0823.0823 0 0 1-.0151-.0489 2.0329 2.0329 0 0 1 .0062-.1337c.0039-.0509.0185-.0751.0805-.1394.0693-.0719.1449-.1475.2243-.2251.1947-.1641.6863-.5633 1.5642-1.1904a.1927.1927 0 0 0 .0437-.0423c.0921-.1244.354-.4644.4186-.5452a.1928.1928 0 0 1 .0308-.0311 2.4849 2.4849 0 0 1 .2595-.1833c.2445-.1542.7181-.4354.9834-.5898l-.1007.124c-.0056.0055-.0111.0106-.0167.0163a42.2875 42.2875 0 0 0-.5625.4314c-.0286.0227-.04.0425-.0466.0783-.0227.1266-.0605.367-.0716.5001-.0032.039-.02.0583-.0597.0744-.173.0704-.3781.1445-.5439.211-.0356.0141-.0454.0195-.0664.0356-.0166.0128-.2369.2098-.2369.2098s.479-.1181.6547-.1579c.042-.0094.06-.0069.0987.0114.0363.0168.0967.0408.1286.0524.0489.018.0748.0172.1288.0054.1979-.0442.5308-.1233.708-.1695.0921-.024.1424-.0489.2204-.1035.0849-.0591.2999-.2205.2999-.2205s-.004.0285-.0069.0443a.0591.0591 0 0 1-.0161.0318 3.986 3.986 0 0 1-.1581.1777c-.0871.0902-.1392.1223-.2485.168-.5035.21-1.3638.5362-2.0091.7598-.0423.0148-.0606.0269-.0919.059-.0341.0346-.0795.085-.0795.085s.5262.0383.6868.0568c.0521.0059.0893.023.1291.0573.132.1137.5691.5641.6999.7205 0 0-1.2426.2068-1.8184.3499-.0711.0175-.1066.0628-.1227.1198-.0476.1675-.1599.7062-.1599.7062s-.04-.0128-.0958-.045c-.0383-.022-.0577-.0403-.0997-.0847-.1362-.144-.3601-.4198-.4677-.5796-.0316-.0472-.0449-.1072-.0054-.1554.1167-.1438.3512-.4062.4805-.5411.0138-.0146.0313-.04.0499-.0766.0498-.1032.1038-.3175.1282-.4139zm8.0217-2.8166a.1805.1805 0 0 1 .1083.0148l.2564.1228a.0935.0935 0 0 1 .0503.0628c.0348.1468.0775.3412.1061.5065a.2993.2993 0 0 1-.036.1994c-.1061.1846-.324.5166-.446.695-.0271.04-.0304.0885-.022.1361.0553.3059.2858 1.374.2858 1.374l-.1451-.1322a.2102.2102 0 0 1-.0602-.0917c-.1032-.3022-.2962-.9335-.385-1.2406a.1588.1588 0 0 1 .0299-.145c.1513-.1838.3717-.4778.5005-.6641.036-.0524.0479-.1102.0267-.1534a4.6142 4.6142 0 0 0-.1273-.2369.1058.1058 0 0 0-.0597-.0489l-.174-.0558a.1452.1452 0 0 0-.093.0017c-.3791.1376-.8889.336-1.2009.4655-.0457.019-.0644.0205-.1197.0121-.0903-.0133-.3534-.0605-.4825-.0847a.0344.0344 0 0 1-.023-.0511l.153-.2654a.1474.1474 0 0 1 .0955-.0704c.4922-.1123 1.143-.2413 1.7619-.3505zM7.7369 8.3065a.0544.0544 0 0 1 .0548.0326c.0309.072.0225.1523-.0074.2209-.0116.028-.0474.0551-.0767.0616l-.2456.0546a.0227.0227 0 0 1-.0274-.0237l.023-.2886a.04.04 0 0 1 .0365-.0366l.2428-.0208zm2.7941-1.8543a.0366.0366 0 0 1 .0321.0549l-.5987 1.032a.2643.2643 0 0 1-.1552.126l-1.1227.3516a1.6503 1.6503 0 0 1-.3761.0712c-.249.0188-.9886.042-.9886.042l.0162-.0351a.0741.0741 0 0 1 .038-.0368l.35-.1487a.169.169 0 0 0 .0666-.0502l.5405-.6661c.0289-.0356.0666-.0697.1069-.0909.357-.1881.992-.4705 1.4368-.6192a.5085.5085 0 0 1 .1426-.0235l.5116-.0072zm-.6002-1.1984c1.2389-.109 2.9153-.1386 4.5168-.0173a.837.837 0 0 1 .2638.064c.5247.2209 1.4556.7042 2.4906 1.2969a.7764.7764 0 0 1 .1281.0917c.2742.2419.9689.9535.9689.9535l-.2167-.043a.2282.2282 0 0 1-.0844-.0351c-.4383-.2948-1.0782-.6785-1.6145-.949a.5915.5915 0 0 0-.2034-.0598 14.6895 14.6895 0 0 0-.8443-.0618c-.1138-.0047-.1913-.0237-.3026-.0803-.2127-.108-.728-.342-.9847-.44-.1098-.042-.1658-.0519-.2734-.0502-.441.0064-1.4457.0385-1.9588.0704a.2445.2445 0 0 1-.0521-.0025l-.2445-.0383c.6935-.1196 2.4077-.2725 3.1172-.3098l-.2887-.0966a.596.596 0 0 0-.1728-.0299c-.9698-.0218-2.3036-.0178-3.4321.067a.6098.6098 0 0 0-.2021.0504c-.3228.1419-1.11.5692-1.8994 1.0081-.2546.1416-.529.2952-.7731.4326 0 0 .0985-.1268.1175-.1515.0168-.0215.0219-.0255.0447-.0403.1018-.0684.4109-.2678.5343-.3585.2377-.1794.6128-.4956.8364-.6916a.6677.6677 0 0 0 .1288-.1529c.0723-.1171.1513-.2441.1999-.3145.0414-.0611.1123-.1038.2006-.1117zM4.655 2.404c.306-.0316.477.0875.477.3975v.1715c0 .3172-.171.4455-.477.4774a71.2552 71.2552 0 0 0-1.269.144v.4687c-.0886.0109-.1774.0218-.266.0331V2.5814a70.6625 70.6625 0 0 1 1.535-.1774zm14.2032-.0491a71.245 71.245 0 0 1 2.022.2263v.2444a68.7666 68.7666 0 0 0-.8741-.105v1.2707a94.0383 94.0383 0 0 0-.2663-.0299V2.6906a68.3322 68.3322 0 0 0-.8815-.0914v-.2443zM7.6494 2.1558v.2441a71.8527 71.8527 0 0 0-1.6641.1223v.3731a68.5725 68.5725 0 0 1 1.48-.1107v.2444a70.5409 70.5409 0 0 0-1.48.1104v.4094a69.7002 69.7002 0 0 1 1.6641-.1223v.2441a70.9377 70.9377 0 0 0-1.9245.145v-1.515a70.5346 70.5346 0 0 1 1.9245-.1448zm8.6326.4149c0-.3397.1683-.4097.5476-.384.3332.023.6658.0479.9988.0756.3295.0272.5469.1198.5469.4665v.6765c0 .3402-.1878.4015-.5469.3719a72.5525 72.5525 0 0 0-.9988-.0754c-.3628-.0245-.5476-.0946-.5476-.4546v-.6765zm-2.5812-.5284c.6426.0153 1.285.0395 1.9274.0726v.2441a70.7366 70.7366 0 0 0-1.6666-.0657v.3728c.4943.0139.9884.0327 1.4823.0567v.2444a70.4407 70.4407 0 0 0-1.4822-.0566v.4092a69.1564 69.1564 0 0 1 1.6666.066v.2441a71.29 71.29 0 0 0-1.9274-.0726v-1.515zm-3.344-.0013v1.0958c0 .3467-.1819.4228-.5484.4341a68.0289 68.0289 0 0 0-.9573.0361c-.3401.0153-.5479-.0494-.5479-.3926V2.1186l.2606-.0133v1.142c0 .0694.0595.126.1385.1223a70.1195 70.1195 0 0 1 1.2547-.0475c.0795-.0022.1323-.063.1323-.1324v-1.142c.089-.0025.1781-.0047.2675-.0067zm6.3245.3802c-.0792-.0054-.1387.0502-.1387.1295v.7491c0 .0694.0595.1423.1387.1478.4321.0287.8638.0613 1.2954.0978.0691.0059.1382-.0576.1382-.1268v-.7493c0-.0791-.0691-.1445-.1382-.1505a70.1864 70.1864 0 0 0-1.2954-.0976zm-5.1721-.3976c.479-.0035.958-.0017 1.4368.0047v.2441a72.1473 72.1473 0 0 0-1.536-.004c-.0693.0007-.1387.0608-.1387.1302v.759c0 .0694.0693.1381.1387.1374.4593-.004.9183-.0032 1.3776.002v-.4094a66.592 66.592 0 0 0-.7994-.0042v-.2443c.3534 0 .7068.0027 1.0602.0079v.8976a71.1228 71.1228 0 0 0-1.4896-.0064c-.3635.0025-.5484-.0603-.5484-.4136v-.6602c0-.3299.1651-.4383.4988-.4408zm-6.7546.6162l-.0206.0004a70.2289 70.2289 0 0 0-1.348.1522V3.35a71.0344 71.0344 0 0 1 1.348-.152c.0689-.0074.138-.0704.138-.1364v-.3068c0-.0694-.0691-.1218-.138-.1146l.0206-.0004z\"/></svg>\n","polestar":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Polestar</title><path d=\"m12.549 0-.457.555v11.191h11.19l.554-.457-9.4-1.89zM.719 12.26l-.555.457L9.563 14.6l1.886 9.4.457-.555V12.26Z\"/></svg>\n","porsche":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Porsche</title><path d=\"M11.972 0A25.68 25.68 0 0 0 9.93.091a27.858 27.858 0 0 0-4.248.685 23.565 23.565 0 0 0-2.975.966l-.06.022s.118 7.243.21 10.831a9.934 9.934 0 0 0 .569 3.098 14.899 14.899 0 0 0 1.622 3.214A12.884 12.884 0 0 0 7.56 21.66a11.234 11.234 0 0 0 1.192.873 15.214 15.214 0 0 0 2.038 1.031c.233.098.436.192.62.255A4.58 4.58 0 0 0 12 24a4.58 4.58 0 0 0 .59-.182c.182-.063.387-.156.62-.255a15.22 15.22 0 0 0 2.037-1.031 11.25 11.25 0 0 0 1.194-.873 12.88 12.88 0 0 0 2.511-2.752 14.889 14.889 0 0 0 1.622-3.214 9.934 9.934 0 0 0 .57-3.098c.091-3.588.21-10.827.21-10.827a.635.635 0 0 0-.057-.026 23.564 23.564 0 0 0-2.976-.966 27.856 27.856 0 0 0-4.248-.684A26.068 26.068 0 0 0 12.031 0zm0 .361h.057c.679.008 1.288.03 1.963.09a26.585 26.585 0 0 1 4.084.663 22.53 22.53 0 0 1 2.861.937.619.619 0 0 1 .057.025l-.038 2.274a.113.113 0 0 0-.019-.01 22.55 22.55 0 0 0-2.86-.937 26.61 26.61 0 0 0-4.085-.662c-.675-.06-1.281-.1-1.96-.108h-.058c-.679.009-1.29.048-1.965.108a26.608 26.608 0 0 0-4.084.665 22.547 22.547 0 0 0-2.861.938.116.116 0 0 0-.02.01l-.038-2.281.058-.022a22.527 22.527 0 0 1 2.86-.937A26.581 26.581 0 0 1 10.01.45c.675-.06 1.284-.08 1.963-.089zm.288.216a16.633 16.633 0 0 0-.902.008c-.121.005-.288.109-.29.23l-.007.648c-.002.132.172.236.305.239.462.01.87.002 1.318.03.033.003.062.023.062.056l-.003.13a.042.042 0 0 1-.045.046c-.521 0-1.066-.025-1.593.017-.028.002-.027-.005-.028.023l-.024.384-.002.03a16.318 16.318 0 0 1 1.882 0 .32.32 0 0 0 .305-.262l.006-.627c0-.129-.158-.224-.261-.23-.442-.028-.945-.013-1.394-.025a.046.046 0 0 1-.044-.05l.009-.145c0-.028.019-.036.047-.037.444-.016 1.107.005 1.562.019a.072.072 0 0 0 .06-.07V.674c0-.017-.032-.067-.063-.068V.605a33.113 33.113 0 0 0-.9-.028zm-1.88.064c-.423.008-1.341.125-1.862.19L8.515 2.64v.023l.47-.06a.014.014 0 0 0 .01-.006.014.014 0 0 0 .003-.01v-.523l.947-.102c.083-.015.18.046.256.169a.88.88 0 0 1 .114.339l.467-.035c.01 0 .03 0 .028-.01a.988.988 0 0 0-.307-.663.316.316 0 0 0 .197-.31 4.34 4.34 0 0 0-.022-.564.32.32 0 0 0-.3-.247zm3.59.019a.404.404 0 0 0-.413.332l-.01 1.195a.312.312 0 0 0 .24.289c.61.057 1.21.112 1.89.215.011 0 .032-.007.032-.017v-.416c0-.009-.02-.028-.027-.03-.454-.057-1.053-.137-1.589-.193a.076.076 0 0 1-.058-.07v-.812c0-.034.05-.052.084-.05.529.044 1.056.14 1.584.197.014.002.036-.007.037-.021l.01-.382a.037.037 0 0 0-.029-.033 36.382 36.382 0 0 0-1.75-.204zm1.98.237c-.012 0-.022.014-.022.025-.006.274-.045 1.457-.053 1.772v.027c.155.027.326.048.453.074.014.002.035-.008.035-.022-.002-.207 0-.448-.004-.636 0-.013.006-.014.02-.012a31.392 31.392 0 0 1 1.102.22c.008 0 .052.007.052.03-.003.217-.007.4-.013.617a.041.041 0 0 0 .027.04c.145.033.283.067.42.1.037.008.043.001.044-.012.022-.451.03-1.174.036-1.784 0-.008-.003-.02-.01-.022-.153-.035-.297-.072-.453-.105-.014-.003-.022.02-.023.035-.015.223-.009.43-.026.652 0 .008 0 .012-.009.01-.37-.076-.765-.158-1.132-.227-.01-.002-.006-.02-.005-.031l.003-.653a.033.033 0 0 0-.026-.03 23.196 23.196 0 0 0-.417-.068zM7.934.92a.303.303 0 0 0-.037 0c-.543.086-1.089.201-1.64.32a.5.5 0 0 0-.23.143.322.322 0 0 0-.102.205l.004 1.118a.434.434 0 0 0 .106.266.24.24 0 0 0 .204.11 38.518 38.518 0 0 1 1.633-.323.497.497 0 0 0 .268-.166.362.362 0 0 0 .098-.23L8.236 1.2a.28.28 0 0 0-.11-.198.303.303 0 0 0-.191-.08zm2.157.197a.076.076 0 0 1 .08.069l.003.189a.172.172 0 0 1-.14.166l-1.062.104-.009-.008V1.23l.009-.004 1.111-.108a.076.076 0 0 1 .008 0zm-2.52.29a.167.167 0 0 1 .078.022.117.117 0 0 1 .054.106l-.009.704a.125.125 0 0 1-.049.105.291.291 0 0 1-.12.047 61.16 61.16 0 0 1-.997.19.106.106 0 0 1-.088-.017.133.133 0 0 1-.03-.1v-.726a.143.143 0 0 1 .04-.097.243.243 0 0 1 .12-.06c.29-.054.67-.129.968-.172a.167.167 0 0 1 .033-.002zm10.81 0l-.001.001c-.008 0-.008.012-.008.019-.014.606-.03 1.167-.035 1.773 0 .013.006.03.018.033a22.245 22.245 0 0 1 2.158.7c.032.011.031-.013.031-.022.003-.138.01-.278.003-.416a.041.041 0 0 0-.025-.033 16.602 16.602 0 0 0-1.66-.541.028.028 0 0 1-.019-.026l.008-.18c0-.008.014-.01.022-.008a21.848 21.848 0 0 1 1.67.542c.01.003.01-.01.01-.019a5.121 5.121 0 0 0 0-.468.029.029 0 0 0-.02-.026 21.457 21.457 0 0 0-1.638-.523c-.008-.002-.018-.01-.018-.018v-.192c0-.008.013-.013.021-.01.564.144 1.184.36 1.615.519.038.014.06.008.06-.027 0-.157.006-.168-.002-.324-.002-.02-.004-.04-.022-.047a21.383 21.383 0 0 0-2.169-.707zm-12.97.064a.365.365 0 0 0-.084.009c-.65.166-1.303.414-1.956.652a.063.063 0 0 0-.03.052V3.65l.003.33s.471-.177.573-.21c.013-.004.013-.017.013-.031l-.01-.52c0-.015.002-.037.016-.04l1.625-.502a.306.306 0 0 0 .138-.101.237.237 0 0 0 .052-.156l-.017-.683a.272.272 0 0 0-.119-.197.365.365 0 0 0-.204-.068zm-.286.496c.036-.01.07.031.072.063a1.86 1.86 0 0 1 .012.25c-.001.045-.066.097-.11.11l-1.184.386c-.011.004-.031 0-.031-.012l.002-.358c0-.017.02-.031.036-.036a10.796 10.796 0 0 1 1.203-.403zm6.967.981c.653.01 1.246.03 1.9.088a26.591 26.591 0 0 1 4.083.663 22.501 22.501 0 0 1 2.861.937.107.107 0 0 1 .014.007 89.441 89.441 0 0 0-.007.448h-8.851zm-.317.002l-.001 4.618H8.827c-.043-.004-.015-.023.015-.052a1.71 1.71 0 0 1 .715-.312c.022-.002.028-.014-.003-.054a.898.898 0 0 0-.93-.212.985.985 0 0 0-.624.603.04.04 0 0 1-.04.031 6.734 6.734 0 0 1-.47.013c-.025 0-.037-.032-.035-.056a.737.737 0 0 1 .343-.484 1.1 1.1 0 0 1 .519-.178.04.04 0 0 0 .02-.063.515.515 0 0 0-.105-.093.758.758 0 0 0-.504-.077 1.053 1.053 0 0 0-.948.964c-.01.06.006.074-.053.094-.112.038-.322.064-.434.088-.02.003-.05-.043-.045-.063a1.309 1.309 0 0 1 .244-.522 1.006 1.006 0 0 1 .342-.291c.026-.013.05-.044.026-.064-.253-.22-.771.012-.98.241a1.37 1.37 0 0 0-.275.91c0 .016.014.041 0 .047a4.942 4.942 0 0 1-.4.15c-.012.003-.014-.028-.016-.04a.93.93 0 0 1 .147-.677.661.661 0 0 1 .244-.241c.01-.006.008-.018 0-.028-.115-.149-.569-.042-.708.094-.32.312-.297.615-.312 1.097-.001.023-.03.111-.056.123a.57.57 0 0 1-.184.07c-.021.006-.023.014-.028-.007a.39.39 0 0 0-.57-.222.356.356 0 0 0-.077.532c.015.017.02.034-.003.041a.42.42 0 0 0-.275.534.336.336 0 0 0 .296.21.628.628 0 0 0 .37-.108.043.043 0 0 1 .06.01.386.386 0 0 0 .531.124c.162-.107.234-.273.114-.559-.007-.016.02-.046.034-.054a6.615 6.615 0 0 1 3.144-.88 1.78 1.78 0 0 1 .456.101.094.094 0 0 1 .023.008l.002.941a.19.19 0 0 1-.034.025 1.005 1.005 0 0 0-.432.55c-.004.017-.006.021-.035.024-.193.019-.399.047-.591.062-.011.002-.032-.019-.028-.03a1.87 1.87 0 0 1 .725-.908.057.057 0 0 0 .01-.067.375.375 0 0 0-.168-.093 1.087 1.087 0 0 0-.895.362 1.418 1.418 0 0 0-.312.875c-.001.022.003.058-.019.065-.124.039-.261.074-.39.11-.015.004-.035-.011-.038-.027a1.006 1.006 0 0 1 .486-1.03c.051-.04-.038-.102-.102-.102a.963.963 0 0 0-.913.53 1.301 1.301 0 0 0-.03.793c.003.023.019.063-.006.069-.079.019-.265.09-.323.108-.021.007-.035-.003-.047-.03a1.041 1.041 0 0 1-.021-.488 1.102 1.102 0 0 1 .268-.493c.008-.01.011-.032 0-.037a.54.54 0 0 0-.378-.025.74.74 0 0 0-.477.38c-.159.297-.118.583.051 1.005.008.02.018.058 0 .07l-.137.08c-.017.013-.032.002-.044-.015-.055-.078-.124-.202-.21-.24a.415.415 0 0 0-.428.035.406.406 0 0 0-.12.431.875.875 0 0 0 .1.152c.01.014-.001.036-.013.047-.059.052-.14.09-.188.14a.395.395 0 0 0-.01.471.365.365 0 0 0 .45.123 1.624 1.624 0 0 0 .232-.122c.027-.018.045-.051.07-.025a.546.546 0 0 0 .224.153.427.427 0 0 0 .354-.062.305.305 0 0 0 .168-.338.875.875 0 0 0-.143-.27c-.033-.035-.035-.033 0-.054a7.435 7.435 0 0 1 1.66-.724 5.024 5.024 0 0 1 1.69-.207h.046l.003 1.949H3.206c-.054-2.133-.116-5.51-.156-7.836a.113.113 0 0 1 .014-.007 22.499 22.499 0 0 1 2.86-.937 26.59 26.59 0 0 1 4.084-.663 23.38 23.38 0 0 1 1.768-.086zm-3.088.816a1.237 1.237 0 0 0-.693.232c-.286.188-.456.773-.49.982a.044.044 0 0 1-.04.036 5.998 5.998 0 0 0-.676.125c-.007.001-.012-.01-.012-.017a.983.983 0 0 1 .258-.59 3.506 3.506 0 0 1 .493-.396c.013-.011.004-.045-.012-.051a1.035 1.035 0 0 0-.797.012 1.129 1.129 0 0 0-.675.867 2.062 2.062 0 0 0-.029.41c.002.017-.03.018-.045.023-.246.077-.504.167-.71.236-.01.004-.039.002-.039-.01a1.168 1.168 0 0 1 .175-.655c.12-.195.343-.305.505-.469.011-.012.028-.044.011-.051-.41-.165-.797.004-1.124.375a1.395 1.395 0 0 0-.2 1.124c.009.036 0 .075-.019.083a1.805 1.805 0 0 1-.23.089.025.025 0 0 1-.033-.02c-.093-.296-.44-.238-.597-.148a.361.361 0 0 0-.139.489.031.031 0 0 1-.01.044.442.442 0 0 0-.205.596.352.352 0 0 0 .428.137 1.208 1.208 0 0 0 .246-.129.027.027 0 0 1 .03.004.393.393 0 0 0 .566.08c.115-.082.16-.096.204-.244a.39.39 0 0 0-.09-.3c-.012-.01-.001-.04.013-.047A9.692 9.692 0 0 1 8.947 5.51a2.35 2.35 0 0 1 1.446.553.072.072 0 0 0 .062.031.098.098 0 0 0 .054-.056.66.66 0 0 0-.204-.678 1.21 1.21 0 0 0-.612-.344c-.012-.003-.02-.029-.01-.037a.968.968 0 0 1 .335-.22 3.587 3.587 0 0 1 .605-.05c.014-.001.035-.015.03-.028a.606.606 0 0 0-.527-.4 1.325 1.325 0 0 0-.693.1 1.118 1.118 0 0 0-.5.553.036.036 0 0 1-.032.02 12.139 12.139 0 0 0-.594-.007c-.014 0-.035 0-.035-.014a.943.943 0 0 1 .255-.517 1.989 1.989 0 0 1 .68-.386c.019-.006.04-.036.029-.051a.549.549 0 0 0-.201-.17 1.237 1.237 0 0 0-.347-.041zm3.405 1.607h8.845c-.012.686-.025 1.433-.04 2.195h-8.805zM8.681 7.801l6.666.003a.016.016 0 0 1 .017.013l-.002 5.138a2.354 2.354 0 0 1-.143.764 3.327 3.327 0 0 1-1.44 1.725 3.468 3.468 0 0 1-1.74.491 3.512 3.512 0 0 1-2.26-.86 3.078 3.078 0 0 1-1.105-2.31L8.667 7.82c0-.013.001-.019.014-.019zm6.994.086h5.217c-.012.645-.025 1.296-.034 1.926h-5.183V8.318zm-6.839.071c-.013 0-.014.005-.014.018l.007 4.753a2.97 2.97 0 0 0 1.054 2.225 3.333 3.333 0 0 0 2.153.827 3.284 3.284 0 0 0 1.66-.473 3.193 3.193 0 0 0 1.374-1.66 2.28 2.28 0 0 0 .136-.734l.002-4.94a.015.015 0 0 0-.016-.014zm4.436.304a.101.101 0 0 1 .001 0 .11.11 0 0 1 .087.071l.242.715a.079.079 0 0 1-.003.07.066.066 0 0 1-.054.024.065.065 0 0 1-.063-.044l-.038-.125h-.33l-.036.128c-.01.04-.04.044-.071.044a.063.063 0 0 1-.044-.028.057.057 0 0 1-.01-.052l.232-.728a.101.101 0 0 1 .087-.075zm-.763.007a.226.226 0 0 1 .023 0 .232.232 0 0 1 .235.157.046.046 0 0 1-.031.059.053.053 0 0 1-.07-.02.166.166 0 0 0-.132-.09.151.151 0 0 0-.133.1.498.498 0 0 0-.055.222.524.524 0 0 0 .046.228.159.159 0 0 0 .154.102.233.233 0 0 0 .166-.243v-.039h-.135a.057.057 0 0 1-.059-.063c0-.023.007-.05.059-.05h.192c.064 0 .073.048.073.09a.792.792 0 0 1-.011.152.399.399 0 0 1-.15.236.301.301 0 0 1-.15.043.257.257 0 0 1-.227-.145.618.618 0 0 1-.073-.31.577.577 0 0 1 .08-.304.226.226 0 0 1 .198-.125zm-2.988.002a.318.318 0 0 1 .004 0c.183.002.243.111.243.15 0 .035-.061.08-.095.039a.2.2 0 0 0-.157-.068.143.143 0 0 0-.15.096.114.114 0 0 0 .094.135.61.61 0 0 1 .267.08h-.001a.202.202 0 0 1 .081.18.247.247 0 0 1-.067.175.327.327 0 0 1-.247.088.297.297 0 0 1-.263-.14c-.004-.01-.01-.063.034-.078a.084.084 0 0 1 .082.026.239.239 0 0 0 .156.063.223.223 0 0 0 .148-.05.105.105 0 0 0 .024-.116.219.219 0 0 0-.193-.098.25.25 0 0 1-.172-.07.25.25 0 0 1-.069-.196.219.219 0 0 1 .1-.163.318.318 0 0 1 .181-.053zm1.649 0a.06.06 0 0 1 .001 0 .06.06 0 0 1 .006 0h.355a.06.06 0 1 1 0 .12l-.114.002v.682a.063.063 0 0 1-.125 0v-.683h-.116a.06.06 0 0 1-.007-.12zm.56 0a.06.06 0 0 1 .001 0 .06.06 0 0 1 .006 0h.354a.06.06 0 1 1 0 .12l-.114.002v.682a.063.063 0 0 1-.125 0v-.683h-.115a.06.06 0 0 1-.007-.12zm2.74 0a.06.06 0 0 1 .002 0 .06.06 0 0 1 .006 0h.353a.06.06 0 1 1 0 .12l-.112.002v.682a.063.063 0 0 1-.125 0v-.683h-.116a.06.06 0 0 1-.007-.12zm-.677.004a.063.063 0 0 1 .012 0h.19a.364.364 0 0 1 .208.058.278.278 0 0 1 .108.206.235.235 0 0 1-.071.198.305.305 0 0 1-.117.075l-.02.007.158.2a.086.086 0 0 1 .023.056c-.002.032-.023.05-.06.05a.066.066 0 0 1-.056-.027l-.187-.258h-.117v.23a.059.059 0 0 1-.063.067.06.06 0 0 1-.062-.067v-.726a.073.073 0 0 1 .016-.05.063.063 0 0 1 .038-.019zm-3.87.002a.06.06 0 0 1 .003 0h.357a.06.06 0 0 1 0 .121h-.116v.684a.063.063 0 0 1-.125 0v-.684h-.116a.06.06 0 0 1-.003-.12zm.583 0a.063.063 0 0 1 .002 0 .063.063 0 0 1 .065.064v.471a.258.258 0 0 0 .037.151.146.146 0 0 0 .127.056.138.138 0 0 0 .125-.056.265.265 0 0 0 .035-.15V8.34h.001a.063.063 0 0 1 .125 0v.432a.474.474 0 0 1-.056.262.25.25 0 0 1-.228.104.26.26 0 0 1-.23-.104.456.456 0 0 1-.061-.262V8.34a.063.063 0 0 1 .058-.063zm3.354.115v.328h.13a.18.18 0 0 0 .2-.174.15.15 0 0 0-.051-.109.178.178 0 0 0-.13-.045zm-.584.015l-.136.469h.278zm-1.14 1.005c.011 0 .021.002.022.011.002.018-.016.029-.042.042a.206.206 0 0 0-.094.08.31.31 0 0 0-.039.163.115.115 0 0 0 .063.079.298.298 0 0 0 .142.028.502.502 0 0 0 .215-.063.581.581 0 0 1 .276-.02.341.341 0 0 1 .194.063c.024.017.02.038.011.04-.014.005-.029-.012-.044-.01a.674.674 0 0 0-.142.03c-.06.027-.087.037-.116.09a.099.099 0 0 0-.007.073c.01.024.035.04.04.057a.446.446 0 0 0 .064.125.205.205 0 0 0 .03.023 2.668 2.668 0 0 1 .282.243.26.26 0 0 1 .04.093c.003.012-.007.03-.018.025a.255.255 0 0 1-.036-.029.178.178 0 0 0-.053-.039.368.368 0 0 0-.176-.025c-.027 0-.081.024-.05.036a.357.357 0 0 1 .132.116.43.43 0 0 1 .107.31c0 .006-.012.01-.015.006a.359.359 0 0 0-.102-.109.324.324 0 0 0-.21-.062c-.015.001-.06 0-.055.014a1.19 1.19 0 0 1 .123.191.562.562 0 0 1 .039.276c-.001.005-.02.01-.023.005a.61.61 0 0 0-.077-.076.349.349 0 0 0-.094-.06.29.29 0 0 0-.204.028.325.325 0 0 0-.13.132.492.492 0 0 0-.062.205.46.46 0 0 0 .042.257.368.368 0 0 0 .19.164.955.955 0 0 0 .334.044c.139.005.278-.016.417-.02a1.943 1.943 0 0 1 .396.003.88.88 0 0 1 .3.12 2.64 2.64 0 0 1 .215.183c.008.006.026-.003.035-.009a.462.462 0 0 0 .131-.233.346.346 0 0 0-.056-.246c-.047-.085-.116-.18-.17-.27a2.962 2.962 0 0 1-.202-.296.305.305 0 0 1-.017-.221.238.238 0 0 1 .107-.128c.011-.007.022.006.017.021a.184.184 0 0 0-.008.112.32.32 0 0 0 .089.14c.013.01.047-.005.055-.021.018-.043.007-.11.023-.154a.619.619 0 0 1 .108-.226 1.47 1.47 0 0 1 .36-.196c.033-.019.054-.105.091-.091.037.013.017.1-.011.142-.04.062-.087.1-.131.156a1.536 1.536 0 0 0-.157.247.222.222 0 0 0-.029.137.14.14 0 0 0 .073.094c.022.01.05-.01.07-.025a.385.385 0 0 0 .097-.103c.023-.038.01-.089.032-.128.006-.009.03-.007.037 0a.139.139 0 0 1 .044.084.393.393 0 0 1-.01.113c-.003.008-.024.027-.031.045a.244.244 0 0 1-.02.04c-.036.063-.078.116-.125.126-.01.001-.017.021-.01.03a.391.391 0 0 0 .113.132.198.198 0 0 0 .152.01c.027-.008.048-.027.079-.037.013-.004.005.004.005.017a.27.27 0 0 1-.015.086.19.19 0 0 1-.075.083.395.395 0 0 1-.166.05c-.027.005-.068.025-.058.051a.256.256 0 0 0 .042.085.122.122 0 0 0 .08.039.205.205 0 0 0 .125-.036c.04-.026.061-.074.096-.108.007-.006.026 0 .026.01a.36.36 0 0 1-.041.158.497.497 0 0 1-.128.138c-.015.013-.033.029-.033.049a.2.2 0 0 0 .044.084.134.134 0 0 0 .083.054.269.269 0 0 0 .1 0c.013 0 .01.023-.001.031a.253.253 0 0 1-.117.068.25.25 0 0 1-.128.008c-.081-.02-.134-.05-.214-.073a.23.23 0 0 0-.135-.009.227.227 0 0 0-.106.083.133.133 0 0 0-.03.064c-.006.063.025.13.005.192a1.415 1.415 0 0 1-.081.234 1.314 1.314 0 0 1-.115.165c-.04.054-.093.074-.12.133a.638.638 0 0 1-.038.063.515.515 0 0 0-.058.229.452.452 0 0 0 .085.209l.153.237a.149.149 0 0 1 .009.083.088.088 0 0 1-.044.07.893.893 0 0 0-.419.527l-.002.013v.004a.106.106 0 0 1-.021.042.334.334 0 0 1-.19.096c-.055.015-.11.029-.165.046a.077.077 0 0 0-.044.031.08.08 0 0 0 .009.097.137.137 0 0 1 .03.071.063.063 0 0 1-.013.042.108.108 0 0 1-.028.022.865.865 0 0 1-.216.087c-.05.011-.086-.002-.07-.059a3.075 3.075 0 0 1 .098-.293.42.42 0 0 1 .133-.14 2.289 2.289 0 0 1 .212-.162.411.411 0 0 0 .119-.126 3.299 3.299 0 0 1 .19-.275.163.163 0 0 0 .029-.129.246.246 0 0 0-.142-.185 1.052 1.052 0 0 0-.085-.034.534.534 0 0 1-.246-.175.09.09 0 0 0-.062-.04c-.063.002-.081.09-.083.138a1.17 1.17 0 0 0 .004.212.18.18 0 0 1 .004.072.055.055 0 0 1-.039.034 2.74 2.74 0 0 0-.565.279.24.24 0 0 0-.063.07l-.017.029a.187.187 0 0 1-.223.08.5.5 0 0 0-.044-.011.094.094 0 0 0-.064.017.162.162 0 0 0-.041.036.06.06 0 0 0-.01.019v.006a.057.057 0 0 0 0 .008.07.07 0 0 0 .004.017l.022.06a.066.066 0 0 1-.038.096.881.881 0 0 1-.203.055c-.04.005-.075-.01-.065-.057a1.1 1.1 0 0 1 .07-.237.094.094 0 0 1 .057-.06.79.79 0 0 0 .179-.14.266.266 0 0 1 .169-.073.512.512 0 0 0 .262-.1 1.73 1.73 0 0 0 .225-.186.37.37 0 0 0-.006-.46l-.02-.035c-.019-.03-.03-.073-.046-.104a.24.24 0 0 1-.039-.104c0-.068.027-.133.031-.201a.024.024 0 0 0-.016-.025.488.488 0 0 0-.137-.03 2.677 2.677 0 0 1-.56.006 1.423 1.423 0 0 1-.39-.18c-.053-.033-.085-.07-.139-.101-.014-.008-.015-.005-.028.006a.672.672 0 0 1-.459.125h-.002a1.766 1.766 0 0 1-.294-.077c-.073-.027-.19-.074-.26-.015-.029.025-.022.06-.022.093a1.244 1.244 0 0 1-.01.305.038.038 0 0 0 .003.032.044.044 0 0 0 .006.006.136.136 0 0 0 .036.02l.01.004c.028.01.033.023.05.058a.196.196 0 0 1 .016.062.159.159 0 0 1-.003.062.544.544 0 0 1-.009.039.207.207 0 0 0 .008.135.115.115 0 0 0 .042.053.073.073 0 0 0 .01.004.063.063 0 0 0 .01.003.068.068 0 0 0 .01 0h.01a.074.074 0 0 0 .02-.008l.004-.002a.05.05 0 0 1 .035-.012.046.046 0 0 1 .01.003.08.08 0 0 1 .063.074.484.484 0 0 1-.046.221.058.058 0 0 1-.077.03l-.018-.007a.445.445 0 0 1-.14-.117.19.19 0 0 1-.049-.112.12.12 0 0 0-.028-.082.09.09 0 0 0-.032-.016.144.144 0 0 1-.07-.046.268.268 0 0 1-.052-.219 1.5 1.5 0 0 0-.046-.64.149.149 0 0 1 .002-.108l.016-.043a.148.148 0 0 1 .007-.016.06.06 0 0 1 .042-.032.167.167 0 0 1 .029-.003 1.516 1.516 0 0 0 .45-.07.152.152 0 0 1 .062-.01.89.89 0 0 0 .073.002c.03 0 .06-.027.024-.05a.847.847 0 0 1-.084-.087.046.046 0 0 0-.052-.022.072.072 0 0 0-.01.005l-.009.005a.098.098 0 0 1-.152-.029.824.824 0 0 1-.087-.202.555.555 0 0 0-.109-.238.235.235 0 0 0-.19-.063.216.216 0 0 0-.13.098l-.063.088a.144.144 0 0 0-.031.067.107.107 0 0 0 0 .016.14.14 0 0 0 .008.032.133.133 0 0 1-.039.154l-.094.075a.087.087 0 0 0-.03.06.527.527 0 0 1-.012.06.13.13 0 0 0-.003.045.088.088 0 0 0 .002.012.081.081 0 0 0 .031.04.156.156 0 0 1 .013.012.074.074 0 0 1 .012.017.06.06 0 0 1-.012.07.219.219 0 0 1-.024.021.753.753 0 0 1-.19.108.098.098 0 0 1-.026.006c-.038.003-.05-.026-.052-.06-.003-.044-.003-.089-.003-.134a.207.207 0 0 1 .057-.137.36.36 0 0 0 .072-.225.197.197 0 0 1 .04-.13.305.305 0 0 0 .057-.09.257.257 0 0 1 .039-.066 3.861 3.861 0 0 0 .281-.384c.054-.086.155-.192.237-.073a.357.357 0 0 0 .078.084 2.395 2.395 0 0 0 .259.164c.094.053.109-.042.125-.121v-.003a.331.331 0 0 1 .038-.092 1.26 1.26 0 0 1 .202-.247c.043-.038.105-.076.15-.113.018-.016.023-.018.03-.04.009-.022.024-.05.034-.078.01-.027.015-.055.024-.076a.344.344 0 0 0 .044-.098v-.003a.023.023 0 0 0 0-.005v-.007l-.003-.007a.05.05 0 0 0-.021-.024.18.18 0 0 0-.102-.026h-.003a.384.384 0 0 0-.148.031.106.106 0 0 0-.054.054.226.226 0 0 1-.042.063.098.098 0 0 1-.13.006c-.024-.016-.014-.043 0-.063a.414.414 0 0 0 .035-.05.042.042 0 0 0 .005-.025v-.004l-.002-.005a.031.031 0 0 0-.005-.006.046.046 0 0 0-.045-.007.98.98 0 0 0-.083.027.064.064 0 0 1-.094-.047.174.174 0 0 1-.003-.055.055.055 0 0 1 .04-.05c.02-.006.05-.017.046-.042a.079.079 0 0 1 0-.023.052.052 0 0 1 .012-.024.14.14 0 0 1 .03-.025 3.869 3.869 0 0 0 .32-.234.05.05 0 0 1 .064-.01l.01.006a.223.223 0 0 0 .151.02.046.046 0 0 0 .041-.03.025.025 0 0 0 0-.005v-.005l-.002-.006-.003-.004a.071.071 0 0 0-.035-.021l-.058-.021a.269.269 0 0 1-.052-.025.053.053 0 0 1-.025-.059c.023-.113.147-.114.241-.105h.004a.505.505 0 0 0 .14-.022c.06-.021.106-.067.163-.094.057-.027.117-.057.176-.08.018-.006.033-.002.049-.009a.091.091 0 0 0 .035-.025.965.965 0 0 1 .142-.163.822.822 0 0 1 .236-.092.107.107 0 0 1 .03-.006zm-.425.557a.219.219 0 0 0-.105.026c-.009.005-.015.016-.008.024.018.021.049.03.07.05a.16.16 0 0 1 .035.046c.009.019.024.04.033.06a1.296 1.296 0 0 1 .045.123 1.227 1.227 0 0 1 .05.209c.01.057.007.117.01.175v.081c-.001.023-.001.047-.003.07a1.143 1.143 0 0 0-.004.098v.08c.002.07.013.12.044.12a.18.18 0 0 0 .084-.019.175.175 0 0 0 .085-.148 2.026 2.026 0 0 0-.003-.576.51.51 0 0 0-.188-.362.219.219 0 0 0-.144-.057zm3.96.161h5.177c-.017.825-.034 1.6-.05 2.263h-5.13l.004-1.862zm-.006 2.544h5.123a9.697 9.697 0 0 1-.545 2.911 14.495 14.495 0 0 1-1.56 3.118 12.45 12.45 0 0 1-2.415 2.669 10.809 10.809 0 0 1-1.147.848 14.592 14.592 0 0 1-1.96.999c-.224.096-.418.186-.596.247-.193.065-.358.125-.474.156v-.115l.003-7.295a3.552 3.552 0 0 0 .316-.023c.005.015.016.057.031.1a.333.333 0 0 0 .219.166.317.317 0 0 0 .306-.107.373.373 0 0 0 .388.067.235.235 0 0 0 .175-.227.43.43 0 0 0-.033-.208l-.036-.066a3.925 3.925 0 0 0 .744-.41l.02-.006c.373-.094 1.872-.631 2.791-.643a3.28 3.28 0 0 1 1.627.39 2.792 2.792 0 0 1 .682.56c.006.009.013.028.037.032a.036.036 0 0 0 .034-.022 1.139 1.139 0 0 0 .079-.516c-.02-.282-.3-.486-.383-.57-.003-.003-.01-.021.02-.041a.674.674 0 0 1 .105-.085.983.983 0 0 1 .562-.212c.03.003.02-.04.012-.076-.058-.25-.415-.412-.79-.354a.963.963 0 0 0-.613.417c-.007.011-.042.027-.056.013a2.926 2.926 0 0 0-.369-.107c-.045-.01-.021-.044-.019-.05a1.003 1.003 0 0 1 .304-.337 1.125 1.125 0 0 1 .494-.224c.022 0 .022-.03.016-.04a.55.55 0 0 0-.375-.302.844.844 0 0 0-.78.14 1.397 1.397 0 0 0-.445.673c-.014.02-.018.036-.036.032-.099-.02-.345-.007-.367-.022-.015-.007-.012-.03-.009-.045a.91.91 0 0 1 .222-.38.882.882 0 0 1 .364-.286.055.055 0 0 0 .01-.094.98.98 0 0 0-1.22.263 2.192 2.192 0 0 0-.304.696c-.002.009-.017.036-.036.036l-.508.112-.083.019-.022.023a3.29 3.29 0 0 0 .497-1.65zm-12.45.085h5.19v.09a3.145 3.145 0 0 0 .837 2.098H3.556a9.74 9.74 0 0 1-.342-2.188zm.415 2.443h5.863a2.566 2.566 0 0 0 .112.1 3.897 3.897 0 0 0 2.17.898v1.21h-7.22a13.789 13.789 0 0 1-.8-1.827 10.401 10.401 0 0 1-.125-.38zm10.584.29l-.01.012h-.002l-.002-.002a3.29 3.29 0 0 0 .015-.01zm1.738.185a.911.911 0 0 0-.507.155.934.934 0 0 0-.392.41 2.65 2.65 0 0 0-.172.775.063.063 0 0 1-.038.035 2.897 2.897 0 0 0-.335.087.026.026 0 0 1-.023-.02 1.105 1.105 0 0 1 .15-.727.886.886 0 0 1 .218-.263.037.037 0 0 0-.017-.068.98.98 0 0 0-.648.114.888.888 0 0 0-.452.667 1.589 1.589 0 0 0 .042.594c0 .006.006.027-.016.031-.076.037-.282.145-.355.18-.005.002-.019.005-.022-.006a.58.58 0 0 0-.268-.358.526.526 0 0 0-.446.022.548.548 0 0 0-.216.224.375.375 0 0 0 .127.455c.006.006.017.02 0 .025-.09.049-.092.06-.16.161a.428.428 0 0 0 .052.45.465.465 0 0 0 .7.082c.004-.003.018.005.025.02a.548.548 0 0 0 .143.151.463.463 0 0 0 .455 0 .413.413 0 0 0 .21-.415.378.378 0 0 0-.111-.262c-.013-.016 0-.024.034-.046a5.404 5.404 0 0 1 1.96-.666 3.121 3.121 0 0 1 1.076.022 1.504 1.504 0 0 1 .629.312 2.841 2.841 0 0 1 .406.402.164.164 0 0 0 .117-.025.66.66 0 0 0 .014-.517 1.604 1.604 0 0 0-.384-.59c-.003-.002-.003-.013-.003-.02-.004-.03.015-.045.052-.079a1.211 1.211 0 0 1 .562-.297c.027-.002.038-.022.02-.053a.656.656 0 0 0-.808-.298h-.001a.916.916 0 0 0-.454.416c-.006.011-.022.05-.037.038-.09-.008-.242-.032-.331-.04-.041-.002-.025-.039-.024-.045a.744.744 0 0 1 .194-.316 1.176 1.176 0 0 1 .444-.318.021.021 0 0 0 .016-.031.627.627 0 0 0-.465-.229.81.81 0 0 0-.617.238 1.255 1.255 0 0 0-.337.74c-.009.023-.02.035-.037.035a2 2 0 0 1-.278.025c-.015-.004-.014-.02-.014-.036a.91.91 0 0 1 .101-.406 1.491 1.491 0 0 1 .55-.582c.036-.025.038-.076.026-.082a.911.911 0 0 0-.355-.071zM4.707 17.692h7.069v2.19H6.213a11.237 11.237 0 0 1-.898-1.181 16.446 16.446 0 0 1-.609-1.01zm10.076 1.176a.497.497 0 0 0-.273.069.982.982 0 0 0-.475.56 1.09 1.09 0 0 0 .012.571c.003.007.012.024-.002.03-.078.03-.136.065-.213.096-.004 0-.024.005-.028-.005a.631.631 0 0 1 .088-.736c.017-.015.027-.035-.008-.047a.588.588 0 0 0-.531.193.677.677 0 0 0-.117.659.922.922 0 0 0 .099.261c.003.005.03.021.014.028l-.15.115c-.003.003-.014.008-.019 0a.486.486 0 0 0-.29-.238.341.341 0 0 0-.317.088.361.361 0 0 0 .147.602c.007.003.017.012.005.02a.587.587 0 0 0-.19.212.377.377 0 0 0 .085.406.37.37 0 0 0 .29.089.605.605 0 0 0 .357-.313c.002-.003.021-.017.031-.006a.531.531 0 0 0 .264.2.324.324 0 0 0 .323-.065.35.35 0 0 0 .111-.4.61.61 0 0 0-.201-.216c-.013-.01-.003-.035.023-.055a2.972 2.972 0 0 1 1.402-.62 1.801 1.801 0 0 1 1.025.166 1.547 1.547 0 0 1 .337.267c.013.007.05.02.063.008a.397.397 0 0 0 .035-.548.654.654 0 0 0-.206-.165.043.043 0 0 1-.007-.015.906.906 0 0 1 .301-.393 1.382 1.382 0 0 1 .295-.143c.022-.006.018-.02.007-.047-.128-.293-.635-.304-.874-.15a1.088 1.088 0 0 0-.346.396c-.005.01-.012.04-.025.031l-.213-.064c-.004 0-.004-.024-.002-.028a1.115 1.115 0 0 1 .696-.565c.015-.006.01-.02.007-.028-.11-.268-.661-.245-.93-.074a1.167 1.167 0 0 0-.493.714c-.003.02.006.037-.007.04a1.239 1.239 0 0 1-.23.055.024.024 0 0 1-.022-.023.642.642 0 0 1 .067-.392 2 2 0 0 1 .324-.408.043.043 0 0 0-.003-.063.497.497 0 0 0-.236-.07zm-3.006 1.296v3.417c-.098-.032-.214-.074-.342-.117-.178-.06-.373-.151-.597-.247a14.587 14.587 0 0 1-1.96-1 10.816 10.816 0 0 1-1.147-.847 12.861 12.861 0 0 1-1.266-1.206h5.31z\"/></svg>\n","ram":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Ram</title><path d=\"M11.46 22.432l-.515-1.14h-.024l-.579 1.14h1.118zm.222.755h-1.556L9.792 24H7.344l1.791-3.359h3.627L14.494 24h-2.448l-.364-.813zm9.516-1.122h-.105L20.048 24h-1.492l-1.042-1.926-.099.001L17.406 24h-2.239v-3.359h3.522l.627 1.056h.03l.686-1.056h3.403V24h-2.239l.002-1.935zm-18.319.1h.467c.501 0 .647-.161.65-.322.007-.311-.052-.553-.625-.553h-.492v.875zm.512.703h-.499V24H.564v-3.359h3.358c1.761 0 2.48.29 2.566 1.037.043.372-.161 1.043-.977 1.11L6.728 24H4.265l-.874-1.132zM11.844.412c-2.642.003-5.658.155-6.66.24-1.093.093-1.289.164-1.29 1.087l-.009.838c-.008.658-.02 1.587-.02 2.633 0 1.704.101 3.717.226 5.373.134 1.761.24 3.152 2.458 4.475 1.704 1.016 4.668 2.484 4.697 2.498.171.085.565.275.699.327a.531.531 0 0 0 .126 0c.137-.054.572-.27.786-.366.021-.009 2.077-.95 4.608-2.459 2.218-1.323 2.324-2.714 2.459-4.476.125-1.656.226-3.67.226-5.374 0-1.045-.012-1.974-.02-2.632l-.008-.838c-.004-.813-.158-.993-1.291-1.087-1.002-.083-4.018-.238-6.66-.241h-.327v.002zM12.173 0c2.632.003 5.647.139 6.7.243 1.337.131 1.662.194 1.662 1.496 0 1.027.047 5.619-.199 8.875-.138 1.806-.257 3.365-2.658 4.798a50.914 50.914 0 0 1-4.71 2.487c-.311.138-.721.37-.804.387a.884.884 0 0 1-.312 0c-.092-.019-.593-.265-.786-.36-.193-.094-3.067-1.525-4.726-2.514-2.401-1.432-2.52-2.991-2.658-4.798-.247-3.256-.2-7.849-.2-8.875 0-1.302.325-1.365 1.662-1.496C6.197.139 9.212.003 11.844 0h.329zM8.279 2.312c1.95 0 2.955 1.664 3.532 2.876l-.181.991c-1.01-2.1-2.215-3.436-3.674-3.436-1.577 0-2.465 2.012-2.693 2.351.407-1.034 1.591-2.782 3.016-2.782zm10.343 2.783c-.229-.339-1.116-2.351-2.693-2.351-1.459 0-2.663 1.336-3.674 3.436l-.182-.992c.576-1.212 1.581-2.876 3.532-2.876 1.426 0 2.611 1.748 3.017 2.783zm-3.444 4.12c-.163.071-.288.117-.288.117l.098-.846.522-.684c.161.769.149 1.203-.332 1.413zm-6.374 0c-.481-.21-.493-.644-.332-1.414l.522.684.098.846s-.126-.045-.288-.116zm8.367-4.41c-1.276-.025-2.381.961-3.127 3.352l.419.264-.173.998-.952.338-.187 1.292.462-.587.649-.132-.289.778-.895.499-.318 2.084.12.783-.92.356v.001l-.844-.357.12-.783-.318-2.084-.895-.499-.288-.778.649.132.462.587-.188-1.292-.952-.338-.173-.998.418-.264c-.745-2.39-1.85-3.376-3.127-3.352-1.02.02-1.778 1.209-1.693 2.466l.885.105c.317 1.773.612 4.025 1.28 4.025.203 0 .212-.319.212-.577 0-.627-.378-1.38-.378-2.575 0-.552.179-1.027.587-1.027.277 0 .402.074.532.315-.11.818-.114 1.52.525 1.953.141.095.446.382.446.382s.525 2.067.557 2.205c.03.126.104.298.161.403l.666 1.163s.199 1.249.241 1.465c.105.533.648.579 1.091.583h.123c.444-.003.986-.049 1.091-.583.042-.215.241-1.465.241-1.465l.666-1.163c.057-.105.132-.277.161-.403.032-.138.558-2.205.558-2.205s.305-.287.446-.382c.638-.433.635-1.135.524-1.953.131-.241.255-.315.532-.315.408 0 .587.475.587 1.027 0 1.196-.378 1.948-.378 2.575 0 .259.008.577.212.577.667 0 .963-2.252 1.279-4.025l.885-.105c.086-1.257-.672-2.446-1.692-2.466zm-4.953-3.33c1.928 0 5.848.197 6.1.222.326.029.541.074.614.153.073.074.095.158.107.344.012.173.023.858.023.859.007.612.018 1.475.018 2.446 0 .57-.004 1.176-.014 1.791l.132.086c.011-.644.015-1.281.015-1.877 0-.972-.011-1.836-.018-2.448 0-.001-.011-.684-.023-.866-.012-.189-.038-.323-.146-.43-.136-.13-.366-.157-.695-.192-.265-.026-4.175-.222-6.113-.223-.278.002-.571-.003-.854-.003-2.323 0-5.419.21-5.675.226-.379.025-.58.033-.717.189-.106.13-.137.323-.144.513-.005.185-.007.786-.007.787-.007.611-.018 1.476-.018 2.448 0 .587.004 1.214.015 1.848l.132-.086c-.01-.604-.013-1.201-.013-1.762 0-.971.011-1.835.018-2.447 0-.001.002-.603.008-.784.004-.176.041-.348.113-.431.074-.096.236-.12.621-.141.257-.016 3.349-.226 5.665-.226l.856.004zm7.121 6.071l-.146.277s-.582.061-.602.061c-.281 2.239-1.19 4.63-2.183 4.63-.327 0-.336-.507-.336-1.111 0-.257.036-.486.076-.687-.106.197-.289.918-.289 1.534 0 .72.405 1.116 1.097 1.116.702 0 1.289-.343 1.673-.981-.248.686-.732 1.281-1.767 1.903a45.997 45.997 0 0 1-4.298 2.27c-.181.081-.416.187-.601.266-.17-.079-.333-.161-.47-.228-.025-.012-2.769-1.371-4.34-2.308-.969-.581-1.455-1.14-1.716-1.772.382.551.915.85 1.565.85.692 0 1.097-.396 1.097-1.116 0-.616-.182-1.337-.289-1.534.041.201.076.43.076.687 0 .603-.009 1.111-.336 1.111-.993 0-1.905-2.402-2.185-4.641l-.564-.058-.18-.336s-.033 1.075.003 1.78c.036.706.11 1.312.337 2.17.043.164.093.318.15.462.198.946.658 1.729 1.974 2.509 1.58.942 4.322 2.3 4.349 2.313.149.073.349.173.527.254.194-.081.459-.201.658-.29.021-.01 1.971-.883 4.312-2.278 1.458-.864 1.865-1.731 2.029-2.82.013-.05.027-.1.039-.152.194-.868.274-1.322.31-2.028.032-.606.031-1.591.03-1.853z\"/></svg>\n","renault":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Renault</title><path d=\"M17.463 11.99l-4.097-7.692-.924 1.707 3.213 5.985-5.483 10.283L4.69 11.99 11.096 0H9.27L2.882 11.99 9.269 24h1.807zm3.655 0L14.711 0h-1.807L6.517 11.99l4.117 7.712.904-1.707-3.193-6.005 5.463-10.263L19.29 11.99 12.904 24h1.807Z\"/></svg>\n","seat":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>SEAT</title><path d=\"M0 10.325l23.98 4.46c-.021.657-.062 2.712-.103 3.903-.041 1.418-.35 2.281-.925 2.815-.801.72-1.747.884-4.007 1.007-5.219.288-10.54.247-17.219-.226-.699-.04-.966-.185-1.089-.267-.288-.205-.329-.431-.411-1.603-.062-.801-.164-3.123-.205-3.904 3.102.206 7.849.37 11.712.37.966 0 3.493.02 4.171.02.534 0 1.233-.143 1.582-.698L0 13.222zm.02-1.253c.021-.76.062-2.65.103-3.76.041-1.418.35-2.281.925-2.815.801-.72 1.747-.884 4.007-1.007 5.219-.288 10.54-.247 17.219.226.699.04.966.185 1.089.267.288.205.329.431.411 1.603.041.678.144 2.486.185 3.472-2.301-.123-6.206-.308-9.596-.35-3.39-.04-6.452.021-6.822.063-.74.102-1.089.452-1.192.595L24 10.634v2.568Z\"/></svg>\n","skoda":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>&#352;KODA</title><path d=\"M12 0C5.3726 0 0 5.3726 0 12s5.3726 12 12 12 12-5.3726 12-12S18.6274 0 12 0Zm0 22.9636C5.945 22.9636 1.0364 18.055 1.0364 12 1.0364 5.945 5.945 1.0364 12 1.0364S22.9636 5.945 22.9636 12 18.055 22.9636 12 22.9636Zm5.189-7.2325-.269.7263h-.984c.263-.7089 3.5783-8.6177-2.9362-13.9819a9.5254 9.5254 0 0 0-4.0531.4483c.2172.175 2.474 2.0276 3.5373 4.315l-.312.084c-.5861-.6387-2.7156-2.9833-4.7448-3.7379a9.6184 9.6184 0 0 0-2.8448 2.3597c.953.4875 3.4432 1.9748 4.3896 3.1302-.0542.0244-.267.139-.267.139-1.736-1.3195-4.8199-2.0043-4.9775-2.0383a9.5126 9.5126 0 0 0-1.2267 3.6098c4.7759.9613 6.0618 3.1715 6.2818 5.6721H7.878l-1.5545-.6776a.8563.8563 0 0 0-.2524-.0531H3.1767a9.587 9.587 0 0 0 1.9267 2.9155h1.2334c.1063 0 .1993-.0133.2923-.0664l1.2489-.6378h9.042l.269.7264a4.8386 4.8386 0 0 0 2.9466-1.4667 4.839 4.839 0 0 0-2.9467-1.4666zm-4.14-.5786a1.1863 1.1863 0 0 1-.5038-1.2162 1.1862 1.1862 0 0 1 .931-.9309 1.1863 1.1863 0 0 1 1.2161.5038c.3098.4636.2563 1.0924-.1473 1.496-.4032.4032-1.0318.4574-1.496.1473z\"/></svg>\n","smart":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>smart</title><path d=\"M10.85.846A11.138 11.138 0 0 0 0 11.979v.04a11.136 11.136 0 0 0 10.844 11.135h.283a10.983 10.983 0 0 0 4.041-.758.395.395 0 0 0 .256-.369v-5.564a.21.21 0 0 0-.274-.195c-1.202.489-2.215.957-3.96.957a5.222 5.222 0 0 1-5.22-5.22 5.22 5.22 0 0 1 5.22-5.22c1.745 0 2.758.467 3.96.955a.21.21 0 0 0 .274-.193V1.979a.395.395 0 0 0-.256-.37 10.983 10.983 0 0 0-4.037-.763Zm5.863 1.82v18.67a.238.238 0 0 0 .377.19c3.413-2.122 6.91-8.16 6.91-9.52 0-1.36-3.497-7.396-6.91-9.522a.238.238 0 0 0-.377.182Z\"/></svg>\n","subaru":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Subaru</title><path d=\"M12 4.983c3.004 0 6.224.612 8.786 2.239C22.451 8.286 24 9.9 24 12.002c0 2.456-2.097 4.242-4.106 5.287-2.391 1.238-5.216 1.728-7.894 1.728-3.003 0-6.217-.605-8.78-2.238C1.556 15.714 0 14.101 0 12.003 0 9.536 2.092 7.757 4.106 6.71 6.504 5.474 9.323 4.983 12 4.983zm-.025.746c-2.793 0-5.802.523-8.225 1.983-1.524.912-3.03 2.347-3.03 4.253 0 2.239 2.04 3.806 3.864 4.706 2.258 1.102 4.897 1.53 7.391 1.53 2.798 0 5.809-.523 8.232-1.983 1.517-.918 3.029-2.346 3.029-4.253 0-2.243-2.035-3.813-3.864-4.705-2.258-1.104-4.898-1.53-7.397-1.53zm-10.54 4.686l4.597-.784 1.384-3.003L8.794 9.63l4.596.784-4.596.792-1.378 3.01-1.384-3.01zm10.106 2.289l2.028-.356.605-1.359.606 1.359 2.028.356-2.028.35-.606 1.36-.605-1.36zm4.196-3.621l2.028-.35.605-1.365.606 1.364 2.028.35-2.028.357-.606 1.36-.606-1.36zM13.57 15.51l2.02-.35.607-1.365.612 1.365 2.027.35-2.027.357-.612 1.36-.606-1.36zm-6.23.491l2.028-.35.612-1.366.605 1.366 2.028.35-2.028.357-.605 1.359-.612-1.359zm10.196-3.353l2.022-.357.605-1.359.612 1.359 2.028.357-2.028.35-.612 1.357-.606-1.357Z\"/></svg>\n","tesla":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Tesla</title><path d=\"M12 5.362l2.475-3.026s4.245.09 8.471 2.054c-1.082 1.636-3.231 2.438-3.231 2.438-.146-1.439-1.154-1.79-4.354-1.79L12 24 8.619 5.034c-3.18 0-4.188.354-4.335 1.792 0 0-2.146-.795-3.229-2.43C5.28 2.431 9.525 2.34 9.525 2.34L12 5.362l-.004.002H12v-.002zm0-3.899c3.415-.03 7.326.528 11.328 2.28.535-.968.672-1.395.672-1.395C19.625.612 15.528.015 12 0 8.472.015 4.375.61 0 2.349c0 0 .195.525.672 1.396C4.674 1.989 8.585 1.435 12 1.46v.003z\"/></svg>\n","toyota":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Toyota</title><path d=\"M12 3.848C5.223 3.848 0 7.298 0 12c0 4.702 5.224 8.152 12 8.152S24 16.702 24 12c0-4.702-5.223-8.152-12-8.152zm7.334 3.839c0 1.08-1.725 1.913-4.488 2.246-.26-2.58-1.005-4.279-1.963-4.913 2.948.184 6.45 1.227 6.45 2.667zM12 16.401c-.96 0-1.746-1.5-1.808-4.389.577.047 1.18.072 1.808.072.628 0 1.23-.025 1.807-.072-.061 2.89-.847 4.389-1.807 4.389zm0-6.308c-.59 0-1.155-.019-1.69-.054.261-1.728.92-3.15 1.69-3.15.77 0 1.428 1.422 1.689 3.15-.535.034-1.099.054-1.689.054zm-.882-5.075c-.956.633-1.706 2.333-1.964 4.915C6.391 9.6 4.665 8.767 4.665 7.687c0-1.44 3.504-2.49 6.453-2.669zM2.037 11.68a5.265 5.265 0 011.048-3.164c.27 1.547 2.522 2.881 5.972 3.37V12c0 3.772.879 6.203 2.087 6.97-5.107-.321-9.107-3.48-9.107-7.29zm10.823 7.29c1.207-.767 2.087-3.198 2.087-6.97v-.115c3.447-.488 5.704-1.826 5.972-3.37a5.26 5.26 0 011.049 3.165c-.004 3.81-4.008 6.969-9.109 7.29z\"/></svg>\n","vauxhall":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Vauxhall</title><path d=\"M12.002 24C5.375 24.001.002 18.63 0 12.002-.001 5.375 5.37.002 11.998 0s12 5.37 12.002 11.998c.007 6.621-5.375 12.007-11.998 12.002zM15.8 5.371c.338.022.658.038.978.066a4.12 4.12 0 0 1 1.496.386.774.774 0 0 1 .413.414c.05.15.074.306.076.464 0 .14.034.213.185.25.351.091.699.204 1.044.314.395.096.694.42.759.822.053.28.062.568.028.853a6.958 6.958 0 0 1-.238.962c0 .053-.066.094-.1.138a.872.872 0 0 1-.132-.132c-.054-.09-.091-.194-.141-.288a.73.73 0 0 0-.612-.417 8.532 8.532 0 0 0-2.02.038.84.84 0 0 0-.206.1c.063.04.122.085.185.12a.496.496 0 0 0 .135.03l.815.154a.79.79 0 0 1 .627.477c.072.172.035.241-.144.263h-.213c-.562.044-1.123.072-1.681.135-.41.044-.561.244-.574.658-.029.911.023 1.823.154 2.725a2.565 2.565 0 0 0 1.326 2.023 29.746 29.746 0 0 0 3.214 1.567c.107.047.166.032.217-.075.16-.313.332-.646.482-.975.5-1.063.818-2.203.941-3.37a10.38 10.38 0 0 0-.085-2.647 11.046 11.046 0 0 0-1.204-3.65 10.912 10.912 0 0 0-3.449-3.741 10.347 10.347 0 0 0-4.954-1.828 11.097 11.097 0 0 0-3.299.182 10.662 10.662 0 0 0-6.356 3.995c-.15.174.092.232.239.207h5.989c.279 0 .313.063.172.313-1.07 1.882-2.14 3.763-3.208 5.645a.558.558 0 0 1-.542.313H1.432c-.226 0-.235 0-.238.232.004.855.109 1.707.314 2.537.035.17.137.32.282.417a3.393 3.393 0 0 0 1.966.627h4.01a.176.176 0 0 0 .201-.144c.035-.144.078-.286.12-.427.07-.187-.201-.136-.286-.14-.22 0-.44-.023-.659-.045-.208.015-.181-.195-.103-.332.354-.752.7-1.511 1.063-2.26.129-.291.37-.517.668-.628.266-.097.53-.213.79-.332.06-.029.097-.104.144-.154a.627.627 0 0 0-.179-.085c-.188-.018-.379-.015-.567-.034-.188-.019-.2-.097-.12-.232.383-.627.766-1.27 1.158-1.9a1 1 0 0 1 .599-.427 4.61 4.61 0 0 0 .536-.178.94.94 0 0 0 .213-.157l-.025-.057c-.176-.025-.351-.047-.527-.075-.175-.028-.185-.106-.1-.238.085-.132.141-.213.21-.314a4.293 4.293 0 0 1 1.254-1.351c.462-.276.97-.467 1.499-.565a.683.683 0 0 0 .289-.156c.743-.662 1.44-1.38 2.2-2.032-.137.67-.238 1.31-.344 1.96zM2.56 6.604l.022.134c.314 1.314.605 2.628.9 3.945.025.107.072.135.179.132h1.687a.279.279 0 0 0 .294-.17c.728-1.298 1.46-2.593 2.195-3.885.025-.043.044-.087.079-.153H6.778a.42.42 0 0 0-.417.244c-.52.922-1.047 1.84-1.567 2.76l-.091.14c-.22-.94-.433-1.865-.646-2.78-.094-.418-.06-.358-.455-.361l-1.04-.006zm.627 11.639c.958 1.52 2.473 2.693 4.076 3.502a.176.176 0 0 0 .22-.028c.364-.299.73-.594 1.097-.887l.386-.314a15.253 15.253 0 0 1-.777-.95.483.483 0 0 0-.295-.213l-3.876-.916-.83-.194zm14.938-11.26c-.088-.019-.14-.038-.191-.044-.263-.034-.53-.05-.787-.11a.825.825 0 0 0-.724.189c-.035.025-.072.072-.066.103a.141.141 0 0 0 .09.088c.314.097.628.197.957.27a.408.408 0 0 0 .314-.066c.145-.133.28-.277.404-.43h.003z\"/></svg>\n","volkswagen":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Volkswagen</title><path d=\"M12 0C5.36 0 0 5.36 0 12S5.36 24 12 24 24 18.64 24 12 18.64 0 12 0M12 1.41C13.2 1.41 14.36 1.63 15.43 2L12.13 9.13C12.09 9.17 12.09 9.26 12 9.26S11.91 9.17 11.87 9.13L8.57 2C9.64 1.63 10.8 1.42 12 1.42M6.9 2.74L10.72 10.97C10.8 11.14 10.89 11.19 11 11.19H13C13.12 11.19 13.2 11.14 13.29 10.97L17.06 2.74C18.64 3.64 20 4.93 20.96 6.47L15.6 16.84C15.56 16.93 15.5 16.97 15.47 16.97C15.39 16.97 15.39 16.89 15.34 16.84L13.29 12.3C13.2 12.13 13.12 12.09 13 12.09H11C10.89 12.09 10.8 12.13 10.71 12.3L8.66 16.84C8.61 16.89 8.62 16.97 8.53 16.97C8.44 16.97 8.44 16.89 8.4 16.84L3 6.47C3.94 4.93 5.32 3.64 6.9 2.74M2.06 8.53L8.23 20.53C8.31 20.7 8.4 20.83 8.62 20.83C8.83 20.83 8.91 20.7 9 20.53L11.87 14.14C11.91 14.06 11.96 14 12 14C12.09 14 12.09 14.1 12.13 14.14L15.04 20.53C15.13 20.7 15.21 20.83 15.43 20.83C15.64 20.83 15.73 20.7 15.81 20.53L22 8.53C22.37 9.6 22.59 10.76 22.59 12C22.54 17.79 17.79 22.59 12 22.59C6.21 22.59 1.46 17.79 1.46 12C1.46 10.8 1.67 9.65 2.06 8.53Z\"/></svg>\n","volvo":"<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>Volvo</title><path d=\"M10.873 12.584h.49l-.001-1.452h-.489v-.322h1.94v.322h-.483v1.451h.449c.415 0 .687-.274.687-.646h.32v.972h-2.913v-.325zm4.313.327h1.134l.962-1.779h.482v-.322h-1.45v.322h.419l-.701 1.295-.71-1.295h.51l-.002-.322h-2.104v.322h.482l.978 1.779zM5.073 10.81H2.968v.322h.481l.98 1.779h1.133l.962-1.779h.482v-.322h-1.45v.322h.418l-.7 1.295-.71-1.295h.509v-.322zm3.707-.044c.975 0 1.498.486 1.498 1.096 0 .618-.494 1.111-1.493 1.111-.999 0-1.497-.493-1.497-1.111 0-.61.517-1.096 1.492-1.096zm.017.33c-.333-.005-.527.348-.534.753-.006.39.15.784.506.79.366.007.524-.39.53-.772.008-.405-.168-.764-.502-.77zm10.738-.33c.974 0 1.497.486 1.497 1.096 0 .618-.493 1.111-1.492 1.111-1 0-1.498-.493-1.498-1.111 0-.61.518-1.096 1.493-1.096zm-.517 1.083c-.007.39.15.784.506.79.366.007.524-.39.53-.772.008-.405-.168-.764-.502-.77-.333-.006-.527.347-.534.752zm2.857-6.667L20.656 6.4A10.26 10.26 0 0 1 22.308 12c0 5.693-4.615 10.308-10.308 10.308S1.692 17.693 1.692 12 6.307 1.692 12 1.692c2.07 0 3.996.61 5.611 1.66l1.219-1.219A11.944 11.944 0 0 0 12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12c0-2.533-.785-4.882-2.125-6.818zM18.036.472v.337c.728.394 1.413.859 2.047 1.382l-1.71 1.71a10.29 10.29 0 0 1 1.735 1.732l1.708-1.708c.524.636.989 1.322 1.384 2.038h.328V.473h-5.492z\"/></svg>\n"};
// ── Constants, strings and formatting ──
// The panel's English strings (the other languages are frontend/i18n/<lang>.json, loaded on demand), its
// colours, and the helpers every tab uses: escaping, numbers, dates, the language.

export const VEHICLE_PANEL_VERSION = "2.7.0";

// Languages with a file in frontend/i18n/ (English is built in)
export const VP_LANGS = ["en", "fr", "de", "es", "it", "nl", "pt", "pl", "sr", "sr-Latn", "ro", "da", "sv", "bg", "ru", "uk", "hu", "sk", "cs", "sl", "lv", "el"];

const VP_TABS = ["overview", "map", "trips", "consumption", "fuel", "charging", "garage", "maintenance", "lease", "settings"];

export const VP_EN = {
  title: "Vehicles",
  s_close: "Close door",
  s_open: "Open door",
  s_fault: "Fault",
  s_archive: "Full CSV on server",

  tab_map: "Map",
  tab_charging: "Charging",
  tab_garage: "Garage",
  s_limit: "Low tyre pressure (bar, 0 = off)",
  s_actions: "Extra actions (comma-separated entity IDs)",
  s_style: "Vehicle details",
  compact: "Compact",
  s_bay: "Parking sensor",
  s_door: "Garage door",
  s_light: "Garage light",
  s_temp: "Garage temperature",
  s_motion: "Motion",
  s_co: "Carbon monoxide",
  s_alert: "CO alert (ppm)",
  s_mode: "Charging mode",
  s_services: "Connected services",
  s_wait: "Waiting",
  s_pause: "Paused",
  s_done: "Charged",
  s_off: "Disconnected",
  s_park: "Parked",
  s_free: "Free",
  s_history: "Rebuild the last 365 days",
  s_csv: "Download CSV",
  s_all: "All dates",
  s_days: "Last 30 days",
  s_map: "Basemap",
  details: "Details",
  fullscreen: "Full screen",
  exit_fullscreen: "Exit full screen",
  s_unknown: "Unavailable",
  s_hide: "Hide vehicle controls",
  s_hold: "Long press on name (entity)",
  s_tap: "Tap on name (entity)",

  tab_overview: "Overview",
  tab_trips: "Trips",
  tab_consumption: "Consumption",
  tab_fuel: "Fuel",
  tab_maintenance: "Maintenance",
  tab_lease: "Lease",
  tab_settings: "Settings",
  vehicles_count: "Vehicles: {n}",
  all_locked: "All locked",
  unlocked: "Unlocked",
  unlocked_count: "Unlocked: {n}",
  low_range: "Low range",
  charging: "Charging",
  plugged: "Plugged in",
  locked: "Locked",
  at_home: "At home",
  away: "Away",
  no_vehicle: "No vehicle yet: pick your cars in Settings → Devices & services → Vehicle Panel → Configure.",
  vehicle_missing: "This vehicle is no longer in Home Assistant: pick it again in the integration's options.",
  range: "km range",
  mileage: "Mileage",
  tyres: "Tyres",
  tyres_ok: "OK",
  tyres_check: "Check",
  fuel_level: "Fuel",
  battery: "Battery",
  data_plan: "Data plan",
  updated: "Updated {t}",
  location: "Location",
  today: "Today",
  this_week: "This week",
  last_7_days: "Last 7 days",
  no_history: "No history yet for the mileage of this vehicle.",
  consumption_title: "Consumption · {name}",
  weeks_8: "8 weeks",
  this_week_avg: "this week",
  no_consumption: "No consumption figures for this vehicle: add the Vehicle Consumption integration and pick its device in Settings.",
  cheapest_fuel: "Cheapest fuel",
  stations: "Stations: {n}",
  no_fuel: "No fuel prices: pick the stations of the Carburants France integration in the integration's options.",
  maintenance_title: "Maintenance",
  no_maintenance: "No maintenance entity: pick those of the Maintenance integration in the integration's options.",
  tyre_fl: "Front left",
  tyre_fr: "Front right",
  tyre_rl: "Rear left",
  tyre_rr: "Rear right",
  lease_title: "Lease · {name}",
  lease_on_track: "On track",
  lease_driven: "Driven: {v}",
  lease_projection: "Projection at the end of the contract",
  lease_ended: "Contract ended",
  no_lease: "No lease contract for this vehicle: set its mileage, length and start date in Settings.",
  settings_vehicles: "Vehicles",
  settings_general: "General",
  s_name: "Name",
  s_lease_km: "Lease mileage (km)",
  s_lease_months: "Lease length (months)",
  s_lease_start: "Lease start",
  s_lease_start_km: "Mileage at the start (km)",
  s_tank: "Tank (L)",
  s_picture: "Picture",
  s_consumption: "Vehicle Consumption device",
  s_data: "Orange Internet On the move device",
  s_low_range: "Low range alert (km)",
  phone_header: "Header on phones",
  phone_normal: "Normal",
  phone_tall: "Tall",
  s_location_admins: "Vehicles' location for administrators only",
  s_location_admins_hint: "The other users don't see the place, the map or the directions to the cars in this panel. Their trackers stay visible elsewhere in Home Assistant.",
  s_trips_admins: "Vehicles' trips for administrators only",
  s_trips_admins_hint: "The other users don't see the Trips tab, the lists of trips or the kilometres day by day in this panel. The totals of the past months stay shown, and the sensors stay visible elsewhere in Home Assistant.",
  s_auto: "Automatic",
  save: "Save",
  saved: "Saved",
  save_failed: "Could not save the settings",
  admin_only: "Only an administrator can change the settings.",
  pick_vehicles: "The vehicles, the fuel stations and the maintenance entities are picked in the integration's options.",
  pressed: "Done",
  directions: "Directions",
  driving: "Driving",
  outside: "{v} outside",
  doors_open: "Doors open",
  doors_closed: "Doors closed",
  full_cost: "full ≈ {v}",
  renews: "renews {d}",
  lock: "Lock",
  unlock: "Unlock",
  cheapest_at: "cheapest station {v}, {d}",
  overdue: "overdue",
  overdue_since: "overdue since {d}",
  in_days: "in {n} days",
  soon: "soon",
  done: "Done",
  km_left: "{n} km left",
  station_at: "{s} at {v}",
  tyre_low: "{tyre} tyre at {v}",
  lease_above: "{n} km above the pace",
  lease_below: "{n} km below the pace",
  service: "Service",
  service_in: "service in {n} km",
  service_overdue: "service {n} km overdue",
  service_unknown: "log the last service to follow the next one",
  last_at: "last at {n} km",
  log: "Log",
  to_check: "To check",
  all_good: "Nothing to check",
  now: "Now",
  yesterday: "Yesterday",
  all_cars: "all cars",
  driven: "Driven",
  spent: "Spent",
  average: "Average",
  last_trips: "Last trips",
  where_cars: "Where are the cars",
  recent_trips: "Recent trips",
  no_trips: "No trip yet.",
  this_month: "This month",
  this_month_n: "This month: {n}",
  vs_average: "{v} vs average",
  consumption: "Consumption",
  distance: "Distance",
  cost: "Cost",
  trips: "Trips",
  next_service: "Next service",
  every_km: "every {n} km",
  average_since: "Average since {d}: {v}",
  lowest_in: "lowest in {m}",
  months_12: "12 months",
  refuels: "Refuels",
  charges: "Charges",
  log_refuel: "Log a refuel",
  log_charge: "Log a charge",
  no_refuels: "No refuel yet.",
  trips_7_days: "Trips · last 7 days",
  stations_fuel: "Stations · {f}",
  no_station_fuel: "No followed station sells this fuel.",
  open: "Open",
  open_24: "Open 24/7",
  open_until: "Open · closes {t}",
  closed: "Closed",
  closed_opens: "Closed · opens {t}",
  out_since: "{f} out of stock since {d}",
  out_of_stock: "Out of stock",
  shortage: "Shortage",
  best_change: "Best price {v} against the month",
  avg_30: "30-day average {v}",
  lowest_30: "lowest {v}",
  target_price: "Target price",
  cheapest_now: "Cheapest now",
  below: "Below {v}",
  above: "Above {v}",
  under_target: "under your target since {t}",
  over_target: "{v} above your target",
  fill_up: "Fill up · {v}",
  nearest_open: "Nearest open station",
  charging_title: "Charging · {name}",
  full_at: "full at {t}",
  power: "Power",
  on: "on",
  off: "off",
  tyres_title: "Tyres · {name}",
  tyre_pos_low: "{tyre} low",
  tasks: "Tasks: {n}",
  lease_ends: "{v} · ends {d}",
  expected_today: "Expected today",
  month_of: "month {m} / {t}",
  left_month: "Left this month",
  of_v: "of {v}",
  per_month_end: "Per month to the end",
  pace: "at {v} a month",
  excess_cost: "Excess cost",
  lease_chart: "Mileage against the contract",
  legend_driven: "driven",
  legend_allowance: "allowance",
  legend_projection: "projection",
  ask_press: "Press “{name}” on {car}?",
  ask_lock: "Lock {car}?",
  ask_unlock: "Unlock {car}?",
  ask_done: "Mark “{name}” as done?",
  ask_toggle: "Switch “{name}”?",
  confirm: "Confirm",
  cancel: "Cancel",
  log_service: "Log a service",
  f_liters: "Litres",
  f_energy: "Energy (kWh)",
  f_cost: "Cost",
  f_price: "Price per unit",
  f_odometer: "Mileage (km)",
  f_interval: "Interval (km)",
  need_amount: "Enter the quantity.",
  action_failed: "That did not work: check the integration.",
  s_plate: "Plate",
  s_plate_department: "Department on the plate",
  s_plate_country: "Country on the plate",
  s_plate_ev: "Electric vehicle (green plate)",
  s_extra_km: "Price of an extra km",
  s_charger: "Home charger device",
  away_count: "Away: {n}",
  below_average: "Below average",
  above_average: "Above average",
  open_count: "Open: {n}",
  overdue_count: "Overdue: {n}",
  soon_count: "Due soon: {n}",
  // The stations map of the Fuel tab
  sm_title: "Stations map",
  sm_all_fuels: "All fuels",
  sm_near: "Stations within {r} km",
  sm_near_home: "Stations within {r} km of home",
  sm_city: "Stations: {q}",
  sm_search: "Town or postcode",
  sm_clear: "Clear the search",
  sm_radius: "Search radius",
  sm_locate: "Locate me: stations around me",
  sm_back: "Back to the followed stations",
  sm_you: "You are here",
  sm_none: "No station found.",
  sm_truncated: "Too many stations: the first {n} are shown.",
  sm_no_position: "Position unavailable.",
  sm_followed: "Followed station",
  sm_unavailable: "Prices are unavailable for now (the data source cannot be reached). They will come back with the next refresh.",
  sm_show_one: "Show the out of stock station",
  sm_show_all: "Show the {n} out of stock stations",
  sm_hide_out: "Hide out of stock stations",
  sm_no_price: "No price",
  sm_automate: "24/7 pay at pump",
  sm_opens_day: "Closed · opens {d} at {t}",
};

// Colours of the ha-* charter: accent, and the states (good, warning, error)
const VP_ACCENT = "#2F6FDE";
const VP_OK = "#1E8E5A";
const VP_WARN = "#C77700";
const VP_ERR = "#D93838";

const vpEsc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** The language of the panel: the full code when it has a file, then its base, then English (pt-BR → pt). */
export const vpLang = (code) => {
  const c = String(code || "en");
  if (VP_LANGS.includes(c)) return c;
  const base = c.split("-")[0];
  return VP_LANGS.includes(base) ? base : "en";
};

/** A string of `strings` (else English), its {placeholders} filled. */
export const vpT = (strings, key, vars) => {
  let s = strings?.[key] ?? VP_EN[key] ?? key;
  // A function as the replacement, so that "$&" or "$'" in a name from Home Assistant stays as it is
  for (const [k, v] of Object.entries(vars || {})) s = s.replace(`{${k}}`, () => String(v));
  return s;
};

/** A state's number, null when it has none (unavailable, unknown, text). */
const vpNum = (state) => {
  if (!state || ["unavailable", "unknown", ""].includes(state.state)) return null;
  const n = Number(state.state);
  return Number.isFinite(n) ? n : null;
};

/** A number in the language's format, with up to `digits` decimals; — when there is none. */
export const vpFmt = (n, lang, digits = 0) =>
  n == null || !Number.isFinite(n) ? "—" : Number(n).toLocaleString(lang, { maximumFractionDigits: digits, minimumFractionDigits: 0 });

/** Kilometres from a distance state in km, m or miles (the panel counts in km). */
const vpKm = (state) => {
  const n = vpNum(state);
  if (n == null) return null;
  const u = String(state.attributes?.unit_of_measurement || "km").toLowerCase();
  return u === "mi" ? n * 1.609344 : u === "m" ? n / 1000 : n;
};

/** "5 min ago", "in 3 days"… in the language. */
const vpRelative = (date, lang, now = Date.now()) => {
  const t = new Date(date).getTime();
  if (!Number.isFinite(t)) return "";
  const s = Math.round((t - now) / 1000);
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
  const a = Math.abs(s);
  if (a < 60) return rtf.format(Math.round(s), "second");
  if (a < 3600) return rtf.format(Math.round(s / 60), "minute");
  if (a < 86400) return rtf.format(Math.round(s / 3600), "hour");
  return rtf.format(Math.round(s / 86400), "day");
};

/** A state as Home Assistant shows it (its own formatting when the frontend gives one). */
const vpState = (hass, id) => {
  const s = hass?.states?.[id];
  if (!s) return "—";
  if (hass.formatEntityState) return hass.formatEntityState(s);
  const u = s.attributes?.unit_of_measurement;
  return `${s.state}${u ? ` ${u}` : ""}`;
};

/** The friendly name of an entity, without the device's name in front of it when it starts with it. */
const vpName = (hass, id, deviceName) => {
  const name = hass?.states?.[id]?.attributes?.friendly_name || id;
  if (deviceName && name.startsWith(`${deviceName} `)) return name.slice(deviceName.length + 1);
  return name;
};

// Language files already fetched (one request per language and page)
export const vpStringCache = new Map();
export const vpLoadStrings = (lang) => {
  if (lang === "en") return Promise.resolve(VP_EN);
  if (!vpStringCache.has(lang))
    vpStringCache.set(
      lang,
      fetch(`/vehicle_panel/i18n/${lang}.json?v=${VEHICLE_PANEL_VERSION}`)
        .then((r) => (r.ok ? r.json() : VP_EN))
        .catch(() => VP_EN),
    );
  return vpStringCache.get(lang);
};

// ── Each vehicle's entities ──
// Found in the registries the frontend already has (hass.devices, hass.entities): by translation key first (the
// keys of the connected-car integrations), then by the end of the entity ID (English and French slugs), then by
// device class. Renamed entities and entity IDs in another language are found the same way.

const vpDc = (v) => (s) => s?.attributes?.device_class === v;

const VP_ROLES = {
  mode: { domain: "select", keys: ["charge_mode", "charging_mode"], id: /(charge_mode|charging_mode|mode_de_charge)$/ },
  expiry: { domain: "sensor", keys: ["subscription_expiry_at"], id: /subscription_expiry_at$/ },
  active: { domain: "binary_sensor", keys: ["subscription_active"], id: /subscription_active$/ },
  mileage: {
    domain: "sensor",
    keys: ["mileage", "vehicle_state_odometer", "odometer", "odometer_km"],
    id: /(mileage|kilometrage|odometer|odometer_km)$/,
    test: (s) => s?.attributes?.device_class === "distance" && s?.attributes?.state_class === "total_increasing",
  },
  fuel_range: {
    domain: "sensor",
    keys: ["fuel_autonomy", "distance_to_empty_tank", "fuel_driving_range", "fuel_range", "combustion_range_km"],
    id: /(fuel_autonomy|autonomie_en_carburant|autonomie_carburant|range_liquid|fuel_range|range_gas|driving_range_gas)$/,
  },
  battery_range: {
    domain: "sensor",
    keys: ["battery_autonomy", "charge_state_battery_range", "charge_state_est_battery_range", "distance_to_empty_battery", "ev_range", "ev_driving_range", "battery_range", "electric_range_km", "autonomy"],
    id: /(battery_autonomy|autonomie_de_la_batterie|autonomie_batterie|range_electric|ev_range|electric_range)$/,
  },
  fuel_quantity: { domain: "sensor", keys: ["fuel_quantity", "fuel_amount", "fuel_level_liters"], id: /(fuel_quantity|quantite_de_carburant)$/, test: vpDc("volume") },
  fuel_level: { domain: "sensor", keys: ["fuel_level", "fuel"], id: /(fuel_level|tanklevelpercent)$/ },
  battery_level: {
    domain: "sensor",
    keys: ["battery_level", "charge_state_battery_level", "charge_state_usable_battery_level", "battery_charge_level", "ev_battery_level", "ev_battery_percentage", "battery_soc", "battery"],
    id: /(battery_level|niveau_de_batterie|niveau_de_la_batterie|state_of_charge|ev_battery_level|hvbattery_charge)$/,
    test: vpDc("battery"),
  },
  location: { domain: "device_tracker", keys: ["location", "vehicle", "parking_location", "position"], test: () => true },
  location_last_activity: { domain: "sensor", keys: ["location_last_activity"], id: /(location_last_activity|derniere_activite_de_localisation)$/ },
  plugged_in: { domain: "binary_sensor", keys: ["plugged_in", "charge_state_conn_charge_cable", "ev_is_plugged_in", "battery_plugged", "ev_battery_is_plugged_in"], id: /(plugged_in|branche)$/, test: vpDc("plug") },
  charging: { domain: "binary_sensor", keys: ["charging", "is_charging", "battery_charging", "ev_battery_is_charging", "chargingactive"], id: /(_charging|en_charge)$/, test: vpDc("battery_charging") },
  lock_status: { domain: "binary_sensor", keys: ["lock_status"], id: /(lock_status|verrouillage)$/, test: vpDc("lock") },
  lock: { domain: "lock", keys: ["vehicle_state_locked", "lock", "door_locks", "door_lock"], test: () => true },
  outside_temperature: {
    domain: "sensor",
    keys: ["outside_temperature", "outside_temp", "external_temperature", "ambient_temperature", "climate_state_outside_temp"],
    id: /(outside_temperature|outside_temp|temperature_exterieure|external_temperature)$/,
  },
  doors: { domain: "binary_sensor", keys: ["doors", "door_status", "doors_status", "door_lock_status"], id: /(doors?_status|_doors|portes)$/, test: vpDc("door") },
  charge_time: {
    domain: "sensor",
    keys: ["charging_remaining_time", "charge_state_minutes_to_full_charge", "time_to_full_charge", "estimated_charging_finish_time", "charging_end_time"],
    id: /(charging_remaining_time|time_to_full_charge|temps_de_charge_restant)$/,
  },
  charge_power: { domain: "sensor", keys: ["charging_power", "charge_state_charger_power", "charging_power_kw"], id: /(charging_power|puissance_de_charge)$/, test: vpDc("power") },
};

const VP_TYRES = ["front_left_pressure", "front_right_pressure", "rear_left_pressure", "rear_right_pressure"];
const VP_TYRE_IDS = [/front_left|avant_gauche/, /front_right|avant_droit/, /rear_left|arriere_gauche/, /rear_right|arriere_droit/];
// Bar per unit of the pressure units Home Assistant converts to
const VP_BAR = { pa: 1e-5, hpa: 1e-3, kpa: 0.01, cbar: 0.01, mbar: 1e-3, bar: 1, psi: 0.0689476 };
// Integrations whose image entities are not pictures of the car
const VP_PICTURE_SKIP = ["kia_uvo"];

/** Position of a tyre pressure sensor (index in VP_TYRES), -1 when neither its key nor its ID tells. */
export const vpTyrePos = (reg, id) => {
  const k = VP_TYRES.indexOf(reg?.translation_key);
  return k >= 0 ? k : VP_TYRE_IDS.findIndex((re) => re.test(id));
};

/** The registry entries of a device (hidden ones left out). */
const vpDeviceEntities = (hass, deviceId) =>
  deviceId && hass?.entities ? Object.values(hass.entities).filter((e) => e.device_id === deviceId && !e.hidden) : [];

/** The entity of a role among a device's entries: by translation key, then entity ID, then state. */
const vpFindRole = (hass, list, m) => {
  const inDomain = list.filter((e) => e.entity_id.split(".")[0] === m.domain);
  let hit = inDomain.find((e) => m.keys.includes(e.translation_key));
  if (!hit && m.id) hit = inDomain.find((e) => m.id.test(e.entity_id));
  if (!hit && m.test) hit = inDomain.find((e) => hass.states?.[e.entity_id] && m.test(hass.states[e.entity_id]));
  return hit?.entity_id;
};

/** The devices with an entity of an integration. */
const vpDevicesOf = (hass, platform) => {
  const ids = [];
  for (const e of Object.values(hass?.entities || {})) if (e.platform === platform && e.device_id && !ids.includes(e.device_id)) ids.push(e.device_id);
  return ids;
};

/** The device of an optional integration that matches a vehicle: its name or model word in the device's texts. */
const vpMatchDevice = (hass, platform, device) => {
  const words = [device?.name_by_user, device?.name, String(device?.model || "").split(" ")[0]].filter(Boolean).map((w) => w.toLowerCase());
  if (!words.length) return undefined;
  return vpDevicesOf(hass, platform).find((id) => {
    const d = hass.devices?.[id];
    const text = [d?.model, d?.name, d?.name_by_user].join(" ").toLowerCase();
    return words.some((w) => text.includes(w));
  });
};

/** The picture of the car: the Renault Picture sensor, an image entity of the car, or its tracker's picture. */
const vpPictureEntity = (hass, deviceId) => {
  const mine = vpDeviceEntities(hass, deviceId);
  const renault = mine.filter((e) => e.platform === "renault_picture");
  const r = renault.find((e) => e.entity_id.startsWith("sensor.")) || renault[0];
  if (r) return r.entity_id;
  const images = mine.filter((e) => e.entity_id.startsWith("image.") && !VP_PICTURE_SKIP.includes(e.platform) && !e.disabled_by);
  const image = images.find((e) => /render|picture|image|vehicle|car/.test(`${e.translation_key || ""} ${e.entity_id}`)) || images[0];
  if (image) return image.entity_id;
  const tracker = mine.find((e) => e.entity_id.startsWith("device_tracker.") && hass.states?.[e.entity_id]?.attributes?.entity_picture);
  return tracker?.entity_id || null;
};

const vpPictureUrl = (hass, id) => {
  const s = id ? hass?.states?.[id] : null;
  if (!s || s.state === "unavailable" || s.state === "unknown") return null;
  return s.attributes?.picture_large || s.attributes?.entity_picture || null;
};

/** The sensors of a Vehicle Consumption device, by what they measure. */
const vpConsumption = (hass, deviceId) => {
  const list = vpDeviceEntities(hass, deviceId).filter((e) => e.entity_id.startsWith("sensor.") && hass.states?.[e.entity_id]);
  if (!list.length) return null;
  const unit = (e) => String(hass.states[e.entity_id].attributes?.unit_of_measurement || "");
  const dc = (e) => hass.states[e.entity_id].attributes?.device_class;
  // The sensor whose attributes carry the months, trips, refuels and lease (translation key "consumption")
  const card = list.find((e) => e.translation_key === "consumption") || list.find((e) => Array.isArray(hass.states[e.entity_id].attributes?.months));
  const avg = list.find((e) => e !== card && /average/.test(`${e.translation_key || ""} ${e.entity_id}`) && /\/\s?100/.test(unit(e))) || list.find((e) => /\/\s?100/.test(unit(e)));
  return {
    device: deviceId,
    card: card?.entity_id,
    next_service: list.find((e) => e.translation_key === "next_service")?.entity_id,
    average: avg?.entity_id,
    cost: list.find((e) => dc(e) === "monetary")?.entity_id,
    distance: list.find((e) => dc(e) === "distance" && !/total|odometer|mileage/.test(e.entity_id))?.entity_id,
    trips: list.find((e) => /trip|trajet/.test(`${e.translation_key || ""} ${e.entity_id}`) && !unit(e))?.entity_id,
    all: list.map((e) => e.entity_id),
  };
};

/** The sensors of an Orange Internet On the move device: data left (and its percentage), expiry. */
const vpDataPlan = (hass, deviceId) => {
  const list = vpDeviceEntities(hass, deviceId).filter((e) => e.entity_id.startsWith("sensor.") && hass.states?.[e.entity_id]);
  if (!list.length) return null;
  const by = (re) => list.find((e) => re.test(`${e.translation_key || ""} ${e.entity_id}`))?.entity_id;
  return {
    device: deviceId,
    left: by(/left_data$|donnees_restantes$/),
    percent: by(/left_data_percentage|pourcentage/) || list.find((e) => hass.states[e.entity_id].attributes?.unit_of_measurement === "%")?.entity_id,
    expiry: by(/expiry_date|date_d_?expiration/),
  };
};

/** Everything the panel shows of a vehicle, from its settings (device id, optional devices and name). */
export const vpVehicle = (hass, cfg) => {
  const id = cfg?.device_id;
  const device = hass?.devices?.[id];
  if (!device) return { id, missing: true, cfg: cfg || {} };
  const list = vpDeviceEntities(hass, id);
  const ent = {};
  for (const [role, m] of Object.entries(VP_ROLES)) ent[role] = vpFindRole(hass, list, m);
  const tyres = list
    .filter((e) => e.entity_id.startsWith("sensor.") && (VP_TYRES.includes(e.translation_key) || hass.states?.[e.entity_id]?.attributes?.device_class === "pressure"))
    .map((e) => ({ id: e.entity_id, pos: vpTyrePos(e, e.entity_id) }))
    .sort((a, b) => (a.pos < 0 ? 9 : a.pos) - (b.pos < 0 ? 9 : b.pos));
  const buttons = list.filter((e) => e.entity_id.startsWith("button.") && !e.disabled_by).map((e) => e.entity_id);
  const consumptionDevice = cfg.consumption_device || vpMatchDevice(hass, "vehicle_consumption", device);
  const dataDevice = cfg.data_device || vpMatchDevice(hass, "orange_internet_on_the_move", device);
  const picture = cfg.picture_entity || vpPictureEntity(hass, id);
  const charger = cfg.charger_device && hass.devices?.[cfg.charger_device] ? vpDeviceEntities(hass, cfg.charger_device).map((e) => e.entity_id).filter((e) => hass.states?.[e]) : [];
  return {
    id,
    cfg,
    name: cfg.name || device.name_by_user || device.name || id,
    // The plate typed in the settings (a French one gets its dashes), else the device's name when it is a French plate
    plate: cfg.plate ? vpPlateOption(cfg.plate) : vpPlateFormat(device.name) || vpPlateFormat(device.name_by_user),
    model: [device.manufacturer, device.model].filter(Boolean).join(" "),
    ent,
    tyres,
    buttons,
    picture,
    consumption: consumptionDevice ? vpConsumption(hass, consumptionDevice) : null,
    data: dataDevice ? vpDataPlan(hass, dataDevice) : null,
    charger,
  };
};

/** The Stations sensors of Carburants France (one per config entry): their stations and fuels in the attributes. */
const vpStationSources = (hass) =>
  Object.values(hass?.entities || {})
    .filter((e) => e.platform === "carburants_france" && e.entity_id.startsWith("sensor.") && Array.isArray(hass.states?.[e.entity_id]?.attributes?.stations))
    .map((e) => e.entity_id);

/**
 * The Carburants France entities of a fuel ({key, name}), by translation key (best price, target price, low price):
 * by their fuel attribute, else by the fuel's key at the end of the entity ID (sp95 is not sp95_e10).
 */
const vpFuelEntities = (hass, fuel) => {
  const out = {};
  if (!fuel?.key) return out;
  const tail = new RegExp(`_${fuel.key}(?:_\\d+)?$`);
  const list = Object.values(hass?.entities || {}).filter(
    (e) => e.platform === "carburants_france" && ["best_price", "target_price", "low_price"].includes(e.translation_key) && hass.states?.[e.entity_id],
  );
  for (const e of list) if (hass.states[e.entity_id].attributes?.fuel === fuel.name) out[e.translation_key] ||= e.entity_id;
  for (const e of list) if (tail.test(e.entity_id)) out[e.translation_key] ||= e.entity_id;
  return out;
};

/** The sensors of the Maintenance integration that carry its items (attribute maintenance: true). */
const vpMaintenanceSources = (hass) =>
  Object.values(hass?.entities || {})
    .filter((e) => e.platform === "maintenance" && hass.states?.[e.entity_id]?.attributes?.maintenance === true)
    .map((e) => e.entity_id);

// ── What the tabs compute ──
// A vehicle's status (locked, charging, low range), its range and level, the lease projection, and the daily and
// weekly figures drawn from the recorder's history.

/** The range in km: the fuel range plus the battery range (a plug-in hybrid has both), null when neither. */
export const vpRange = (hass, v) => {
  const f = vpKm(hass.states?.[v.ent.fuel_range]);
  const b = vpKm(hass.states?.[v.ent.battery_range]);
  return f == null && b == null ? null : (f || 0) + (b || 0);
};

/** The level shown under the range, in %: the fuel level, else the battery level; its kind for the label. */
export const vpLevel = (hass, v) => {
  const fuel = vpNum(hass.states?.[v.ent.fuel_level]);
  if (fuel != null) return { kind: "fuel", pct: fuel };
  const tank = Number(v.cfg?.tank_l);
  const litres = vpNum(hass.states?.[v.ent.fuel_quantity]);
  if (litres != null && tank > 0) return { kind: "fuel", pct: Math.min(100, (litres / tank) * 100) };
  const battery = vpNum(hass.states?.[v.ent.battery_level]);
  return battery != null ? { kind: "battery", pct: battery } : null;
};

/** Locked: the lock entity (locked), else the lock binary sensor (off is locked); null when unknown. */
export const vpLocked = (hass, v) => {
  const lock = hass.states?.[v.ent.lock]?.state;
  if (lock === "locked") return true;
  if (lock === "unlocked" || lock === "open") return false;
  const bin = hass.states?.[v.ent.lock_status]?.state;
  return bin === "off" ? true : bin === "on" ? false : null;
};

/** The vehicle's status: its key, colour and whether something needs looking at. */
export const vpStatus = (hass, v, lowRange) => {
  if (v.missing) return { key: "vehicle_missing", tone: "err", color: VP_ERR };
  const range = vpRange(hass, v);
  const charging = hass.states?.[v.ent.charging]?.state === "on";
  const locked = vpLocked(hass, v);
  if (locked === false) return { key: "unlocked", tone: "warn", color: VP_WARN };
  if (range != null && range < lowRange && !charging) return { key: "low_range", tone: "warn", color: VP_WARN };
  if (charging) return { key: "charging", tone: "ok", color: VP_OK };
  if (hass.states?.[v.ent.plugged_in]?.state === "on") return { key: "plugged", tone: "ok", color: VP_OK };
  if (locked) return { key: "locked", tone: "ok", color: VP_OK };
  return { key: "", tone: "idle", color: "#6b7a89" };
};

/** Where the car is: its zone (home first), else away; null without a tracker. */
const vpWhere = (hass, v) => {
  const s = hass.states?.[v.ent.location];
  if (!s || ["unavailable", "unknown"].includes(s.state)) return null;
  if (s.state === "home") return { home: true, zone: null };
  if (s.state === "not_home") return { home: false, zone: null };
  const zone = Object.values(hass.states).find((z) => z.entity_id.startsWith("zone.") && z.entity_id.slice(5) === s.state);
  return { home: false, zone: zone?.attributes?.friendly_name || s.state };
};

/** The tyres: each pressure in bar with its position, and whether one is low (vehicle threshold, default 1.9 bar). */
const vpTyres = (hass, v) => {
  const list = v.tyres
    .map((t) => {
      const s = hass.states?.[t.id];
      const n = vpNum(s);
      return { ...t, bar: n == null ? null : n * (VP_BAR[String(s.attributes?.unit_of_measurement || "bar").toLowerCase()] || 1) };
    })
    .filter((t) => t.bar != null);
  if (!list.length) return null;
  return { list, low: list.some((t) => t.bar < (v.cfg?.tyre_limit ?? 1.9)) };
};

const VP_DAY = 86400000;
const vpMonths = (from, to) => (to - from) / (VP_DAY * 30.4375);

/** The lease contract at a date: driven, expected at that date, projection at the end, allowance per month. */
export const vpLease = (hass, v, now = Date.now()) => {
  const km = Number(v.cfg?.lease_km);
  const months = Number(v.cfg?.lease_months);
  const start = Date.parse(`${v.cfg?.lease_start || ""}T00:00:00`);
  const mileage = vpKm(hass.states?.[v.ent.mileage]);
  if (!(km > 0) || !(months > 0) || !Number.isFinite(start) || mileage == null) return null;
  const driven = Math.max(0, mileage - (Number(v.cfg?.lease_start_km) || 0));
  const elapsed = Math.min(months, Math.max(0, vpMonths(start, now)));
  const expected = (km * elapsed) / months;
  const projection = elapsed > 0.5 ? (driven / elapsed) * months : null;
  const left = months - elapsed;
  return {
    km,
    months,
    driven,
    elapsed,
    expected,
    projection,
    ended: left <= 0,
    ahead: projection != null && projection > km,
    allowance: left > 0 ? Math.max(0, (km - driven) / left) : 0,
  };
};

/** Daily distances (km) over the last `days` days, from the mileage history [{s, lu}] (oldest first). */
export const vpDaily = (points, days, now = Date.now()) => {
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const out = [];
  const values = (points || []).map((p) => ({ v: Number(p.s), t: (p.lu ?? 0) * 1000 })).filter((p) => Number.isFinite(p.v));
  const at = (t) => {
    let last = null;
    for (const p of values) if (p.t <= t) last = p.v;
    return last;
  };
  for (let i = days; i > 0; i--) {
    const to = end.getTime() - (i - 1) * VP_DAY;
    const from = to - VP_DAY;
    const a = at(from) ?? values.find((p) => p.t >= from && p.t < to)?.v ?? null;
    const b = at(to);
    out.push({ day: new Date(from), km: a != null && b != null ? Math.max(0, b - a) : null });
  }
  return out;
};

/** Weekly averages of a sensor over the last `weeks` weeks (oldest first), from its history [{s, lu}]. */
export const vpWeekly = (points, weeks, now = Date.now()) => {
  const out = [];
  const values = (points || []).map((p) => ({ v: Number(p.s), t: (p.lu ?? 0) * 1000 })).filter((p) => Number.isFinite(p.v));
  for (let i = weeks; i > 0; i--) {
    const to = now - (i - 1) * 7 * VP_DAY;
    const from = to - 7 * VP_DAY;
    const inWeek = values.filter((p) => p.t >= from && p.t < to).map((p) => p.v);
    out.push(inWeek.length ? inWeek.reduce((a, b) => a + b, 0) / inWeek.length : null);
  }
  return out;
};

/** The fuel stations sorted by price (cheapest first), those without a price left out. */
export const vpStations = (hass, ids) =>
  (ids || [])
    .map((id) => ({ id, price: vpNum(hass.states?.[id]) }))
    .filter((s) => s.price != null)
    .sort((a, b) => a.price - b.price);

/** A maintenance entity's urgency: overdue, soon or ok, from its status attribute or its date or remaining value. */
export const vpUrgency = (state, now = Date.now()) => {
  if (!state) return "ok";
  const a = state.attributes || {};
  const status = String(a.status || a.state || "").toLowerCase();
  if (/overdue|late|expired|retard/.test(status)) return "overdue";
  if (/soon|due|warn|bientot|bientôt/.test(status)) return "soon";
  const t = a.device_class === "timestamp" || a.device_class === "date" ? Date.parse(state.state) : Number.NaN;
  if (Number.isFinite(t)) return t < now ? "overdue" : t - now < 30 * VP_DAY ? "soon" : "ok";
  const n = vpNum(state);
  if (n != null && /^(d|days?|jours?|km)$/i.test(String(a.unit_of_measurement || ""))) {
    if (n <= 0) return "overdue";
    if (n <= (/km/i.test(a.unit_of_measurement) ? 1000 : 30)) return "soon";
  }
  return "ok";
};

// ── What the richer tabs compute ──
// The figures of the integrations the panel builds on: Vehicle Consumption (months, trips, refuels, lease),
// Carburants France (stations, opening hours, shortages, best price) and Maintenance (its items), and the list of
// what to check on the overview.

const VP_DAY_MS = 86400000;
// Labels of the tyre positions (index of VP_TYRES)
const VP_TYRE_KEYS = ["tyre_fl", "tyre_fr", "tyre_rl", "tyre_rr"];

/** The attributes of a vehicle's Vehicle Consumption sensor (months, trips, refuels, lease…), null without one. */
export const vpCard = (hass, v) => (v?.consumption?.card ? hass.states?.[v.consumption.card]?.attributes || null : null);

/** Whether the car is driving now (Vehicle Consumption sees its odometer move). */
const vpDriving = (hass, v) => vpCard(hass, v)?.driving === true;

const VP_WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
// Overseas departments by postcode; the rest of France is on Paris time
const VP_STATION_ZONES = { 971: "America/Guadeloupe", 972: "America/Martinique", 973: "America/Cayenne", 974: "Indian/Reunion", 975: "America/Miquelon", 976: "Indian/Mayotte" };
// One clock per time zone: making one takes far longer than reading it
const vpClocks = new Map();
const vpClock = (timeZone, now) => {
  if (!vpClocks.has(timeZone)) vpClocks.set(timeZone, new Intl.DateTimeFormat("en-US", { timeZone, hourCycle: "h23", weekday: "short", hour: "numeric", minute: "numeric" }));
  const at = Object.fromEntries(vpClocks.get(timeZone).formatToParts(now).map((p) => [p.type, p.value]));
  return { today: VP_WEEKDAYS.indexOf(at.weekday), min: Number(at.hour) * 60 + Number(at.minute) };
};
const vpHm = (s) => {
  const [h, m] = String(s || "").split(":").map(Number);
  return Number.isFinite(h) ? h * 60 + (Number.isFinite(m) ? m : 0) : null;
};

/**
 * Whether a station is open now, from its hours (day 1 = Monday) at its own local time, a range past midnight running
 * into the next day: when it closes, or when it opens next (`days` from today, `day` 0 = Monday). `pump`: cards are
 * taken at the pump at any time, `closes` then being the end of the staffed hours. Null when it gives no hours.
 */
export const vpOpen = (station, now = Date.now()) => {
  const pump = Boolean(station?.automate_24_24);
  const hours = Array.isArray(station?.hours) ? station.hours : [];
  if (!hours.length) return pump ? { open: true, always: true, pump } : null;
  const { today, min } = vpClock(VP_STATION_ZONES[String(station.postcode || "").slice(0, 3)] || "Europe/Paris", now);
  // The ranges of the day `n` days from today, in minutes
  const day = (n) => {
    const d = hours.find((h) => h.day === ((today + n + 7) % 7) + 1);
    return (d && !d.closed ? d.ranges || [] : []).map(([from, to]) => ({ from, to, a: vpHm(from), b: vpHm(to) })).filter((r) => r.a != null && r.b != null);
  };
  if (VP_WEEKDAYS.every((_, n) => day(n).some((r) => r.a === 0 && r.b >= 1439))) return { open: true, always: true };
  const current = day(-1).find((r) => r.b <= r.a && min < r.b) || day(0).find((r) => min >= r.a && (r.b <= r.a || min < r.b));
  if (pump) return { open: true, always: true, pump, ...(current ? { closes: current.to } : {}) };
  if (current) return { open: true, closes: current.to };
  const later = day(0).find((r) => r.a > min);
  if (later) return { open: false, opens: later.from };
  const days = [1, 2, 3, 4, 5, 6, 7].find((n) => day(n).length);
  return days ? { open: false, opens: day(days)[0].from, days, day: (today + days) % 7 } : { open: false };
};

/** The fuels and stations of every Carburants France entry (a station followed twice counted once). */
export const vpFuelData = (hass) => {
  const fuels = [];
  const stations = new Map();
  for (const id of vpStationSources(hass)) {
    const a = hass.states[id].attributes;
    for (const f of a.fuels || []) if (f?.key && !fuels.some((x) => x.key === f.key)) fuels.push(f);
    for (const s of a.stations || []) if (s?.station_id != null && !stations.has(s.station_id)) stations.set(s.station_id, s);
  }
  return { fuels, stations: [...stations.values()] };
};

/** The stations selling a fuel: in stock by price (cheapest first), then those out of stock. */
export const vpStationsFor = (data, fuel, now = Date.now()) =>
  data.stations
    .filter((s) => s.fuels?.[fuel])
    .map((s) => {
      const f = s.fuels[fuel];
      const lat = Number(s.latitude);
      const lon = Number(s.longitude);
      return {
        id: s.station_id,
        name: s.station_name || s.brand || s.address || String(s.station_id),
        brand: s.brand || "",
        logo: /^https:\/\//.test(String(s.logo || "")) ? s.logo : null,
        distance: Number.isFinite(Number(s.distance)) && s.distance != null ? Number(s.distance) : null,
        lat: Number.isFinite(lat) ? lat : null,
        lon: Number.isFinite(lon) ? lon : null,
        price: Number.isFinite(Number(f.price)) && f.price != null ? Number(f.price) : null,
        available: f.available !== false && !f.rupture,
        rupture: !!f.rupture || f.available === false,
        since: f.rupture_since || null,
        open: vpOpen(s, now),
      };
    })
    .sort((a, b) => (a.available !== b.available ? (a.available ? -1 : 1) : (a.price ?? 99) - (b.price ?? 99)));

// The fuels of Carburants France each fuel type of Vehicle Consumption can take, the usual one first
const VP_FUEL_KEYS = { petrol: ["e10", "sp95", "sp98"], diesel: ["gazole"], lpg: ["gplc"], e85: ["e85", "e10"] };

/** The fuel a car takes among those followed: from its Vehicle Consumption fuel type, else the first followed. */
export const vpCarFuel = (hass, v, data) => {
  const keys = VP_FUEL_KEYS[vpCard(hass, v)?.fuel_type] || [];
  return keys.map((k) => data.fuels.find((f) => f.key === k)).find(Boolean) || data.fuels[0] || null;
};

/** The cheapest station selling a fuel, in stock and open now when its hours tell. */
const vpCheapestFor = (data, fuel, now = Date.now()) =>
  fuel ? vpStationsFor(data, fuel.key, now).find((s) => s.available && s.price != null && s.open?.open !== false) || null : null;

/** The price sensor of a station and a fuel (for its 30-day line), from its station_id and fuel attributes. */
const vpPriceSensor = (hass, stationId, fuelName) =>
  Object.values(hass?.entities || {}).find((e) => {
    if (e.platform !== "carburants_france" || e.translation_key !== "price") return false;
    const a = hass.states?.[e.entity_id]?.attributes;
    return a && String(a.station_id) === String(stationId) && a.fuel === fuelName;
  })?.entity_id;

/** The best price of a fuel ({key, name}) and its 30-day figures, the target price and whether the price is under it. */
export const vpBest = (hass, fuel) => {
  const ids = vpFuelEntities(hass, fuel);
  const best = hass.states?.[ids.best_price];
  const target = vpNum(hass.states?.[ids.target_price]);
  const a = best?.attributes || {};
  return {
    price: vpNum(best),
    average: a.average_30d ?? null,
    lowest: a.lowest_30d ?? null,
    change: a.change_30d ?? null,
    target,
    targetId: ids.target_price,
    low: ids.low_price ? hass.states?.[ids.low_price]?.state === "on" : target != null && vpNum(best) != null && vpNum(best) <= target,
    lowSince: ids.low_price ? hass.states?.[ids.low_price]?.last_changed : null,
  };
};

/** A link to the directions to a point in Google Maps (numbers only, so never anything else than an https URL). */
export const vpDirections = (lat, lon) =>
  Number.isFinite(lat) && Number.isFinite(lon) ? `https://www.google.com/maps/dir/?api=1&destination=${lat.toFixed(6)},${lon.toFixed(6)}` : null;

/** The Maintenance items of the vehicle category, the most urgent first, without duplicates across entries. */
export const vpMaintenanceItems = (hass) => {
  const out = [];
  for (const id of vpMaintenanceSources(hass))
    for (const item of hass.states[id].attributes.items || [])
      if (item?.category === "vehicle" && !item.ignored && !out.some((x) => x.id === item.id)) out.push(item);
  const rank = { overdue: 0, soon: 1, ok: 2, unavailable: 3 };
  return out.sort((a, b) => (rank[a.status] ?? 3) - (rank[b.status] ?? 3) || (a.days_left ?? 1e6) - (b.days_left ?? 1e6));
};

/** Whether an item can be marked done from the panel (a task, or a consumable with a reset). */
const vpCanDone = (item) => !!item && (String(item.id).startsWith("task:") || item.can_reset === true);

/** The next service of Vehicle Consumption: km left (negative once overdue), interval, last service. */
const vpService = (hass, v) => {
  const s = hass.states?.[v?.consumption?.next_service];
  if (!s) return null;
  const a = s.attributes || {};
  return { left: vpNum(s), interval: a.interval ?? null, last: a.last_service ?? null, lastKm: a.last_service_odometer ?? null, overdue: a.overdue === true || (vpNum(s) ?? 1) < 0 };
};

const vpMonthsBetween = (from, to) => (to - from) / (VP_DAY_MS * 30.4375);

/**
 * The lease of a vehicle: the status of Vehicle Consumption when it has the lease, else computed from the panel's
 * settings. Null without a contract (such a car is not on the Lease tab).
 */
export const vpLeaseInfo = (hass, v, now = Date.now()) => {
  if (!v || v.missing) return null;
  const vc = vpCard(hass, v)?.lease;
  const price = Number(v.cfg?.extra_km_price);
  if (vc && vc.allowance > 0 && vc.driven != null) {
    const start = Date.parse(`${vc.start}T00:00:00`);
    const end = Date.parse(`${vc.end}T00:00:00`);
    const overage = vc.overage ?? (vc.projected != null ? Math.max(0, vc.projected - vc.allowance) : null);
    return {
      km: vc.allowance,
      months: vc.months,
      month: vc.month,
      start,
      end,
      driven: vc.driven,
      expected: vc.prorata,
      balance: vc.balance ?? vc.driven - vc.prorata,
      projection: vc.projected,
      pace: vc.pace,
      perMonth: vc.per_month_left,
      overage,
      cost: vc.overage_cost ?? (price > 0 && overage != null ? overage * price : null),
      ended: vc.ended === true,
    };
  }
  const l = vpLease(hass, v, now);
  if (!l) return null;
  const start = Date.parse(`${v.cfg.lease_start}T00:00:00`);
  const endDate = new Date(start);
  endDate.setMonth(endDate.getMonth() + l.months);
  const overage = l.projection != null ? Math.max(0, l.projection - l.km) : null;
  return {
    km: l.km,
    months: l.months,
    month: Math.min(l.months, Math.floor(l.elapsed) + 1),
    start,
    end: endDate.getTime(),
    driven: l.driven,
    expected: l.expected,
    balance: l.driven - l.expected,
    projection: l.projection,
    pace: l.elapsed > 0.5 ? l.driven / l.elapsed : null,
    perMonth: l.ended ? null : l.allowance,
    overage,
    cost: price > 0 && overage != null ? overage * price : null,
    ended: l.ended,
  };
};

/** Whether a lease is above its pace and heads over its allowance. */
const vpLeaseOver = (l) => !l.ended && l.balance > 0 && l.projection > l.km;

/** The month key YYYY-MM of a date (local time). */
const vpMonthKey = (t) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

/**
 * Kilometres driven this month: Vehicle Consumption's month, else the mileage statistics (the month's first
 * reading). Null when neither tells.
 */
export const vpMonthDriven = (hass, v, stats, now = Date.now()) => {
  const card = vpCard(hass, v);
  if (card?.month && card.month.month === vpMonthKey(now) && card.month.distance != null) return card.month.distance;
  const rows = stats?.[v.ent?.mileage];
  const mileage = vpKm(hass.states?.[v.ent?.mileage]);
  if (!rows?.length || mileage == null) return null;
  const startOfMonth = new Date(now);
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);
  const before = rows.filter((r) => Number(r.start) < startOfMonth.getTime()).at(-1);
  return before?.state != null ? Math.max(0, mileage - Number(before.state)) : null;
};

/**
 * The mileage against the contract, for the chart: the driven km at each month end (from the monthly statistics of
 * the mileage sensor), the allowance line and the projection to the end. Points as [time, km driven].
 */
export const vpLeaseCurve = (hass, v, lease, stats, now = Date.now()) => {
  const rows = (stats?.[v.ent?.mileage] || []).filter((r) => r.state != null && Number(r.start) >= lease.start - 31 * VP_DAY_MS);
  const startKm = Number(v.cfg?.lease_start_km);
  const mileage = vpKm(hass.states?.[v.ent?.mileage]);
  const origin = Number.isFinite(startKm) && startKm > 0 ? startKm : mileage != null ? mileage - lease.driven : null;
  const driven = [[lease.start, 0]];
  if (origin != null)
    for (const r of rows) {
      const t = Number(r.end ?? Number(r.start) + 30 * VP_DAY_MS);
      if (t > lease.start && t < now) driven.push([t, Math.max(0, Number(r.state) - origin)]);
    }
  driven.push([Math.min(now, lease.end), lease.driven]);
  const projection = lease.projection != null && now < lease.end ? [[now, lease.driven], [lease.end, lease.projection]] : null;
  return { driven, projection, allowance: [[lease.start, 0], [lease.end, lease.km]] };
};

/** Months elapsed between two times (for the axis of the lease chart). */
const vpSpanMonths = (from, to) => Math.max(1, Math.round(vpMonthsBetween(from, to)));

/** The trips of every vehicle with Vehicle Consumption, newest first, the one being driven marked live. */
const vpAllTrips = (hass, vehicles) => {
  const out = [];
  for (const v of vehicles) {
    const card = vpCard(hass, v);
    if (!card) continue;
    const live = card.driving && card.trip && !card.trip.end ? card.trip : null;
    if (live) out.push({ ...live, vehicle: v, live: true });
    for (const t of card.trips || []) if (!live || t.start !== live.start) out.push({ ...t, vehicle: v });
  }
  return out.sort((a, b) => (b.live ? 1 : 0) - (a.live ? 1 : 0) || String(b.start).localeCompare(String(a.start)));
};

/** The last 7 days of the trips of every vehicle: distance, cost and average consumption. */
export const vpWeek = (hass, vehicles, now = Date.now()) => {
  const from = now - 7 * VP_DAY_MS;
  let distance = 0;
  let fuel = 0;
  let energy = 0;
  let cost = null;
  let n = 0;
  for (const t of vpAllTrips(hass, vehicles)) {
    if (Date.parse(t.start) < from) continue;
    n++;
    distance += Number(t.distance) || 0;
    fuel += Number(t.fuel) || 0;
    energy += Number(t.energy) || 0;
    if (t.cost != null) cost = (cost || 0) + Number(t.cost);
  }
  // The average of the main energy: fuel when any was used, else electricity
  const used = fuel > 0 ? fuel : energy;
  return n ? { distance, cost, average: distance >= 5 && used > 0 ? (used / distance) * 100 : null, unit: fuel > 0 ? "L/100" : "kWh/100", trips: n } : null;
};

/** Electric vehicles may report zero fuel alongside their actual energy consumption. */
const vpUsesEnergy = (card, row) => (row.kind ?? card?.kind) === "electric" || (row.fuel_consumption == null && row.energy_consumption != null);

/**
 * A vehicle's card as the user may see it: with the trips hidden, the last complete month instead of the current one
 * (whose totals tell its first trip) and no trips.
 */
const vpShownCard = (ctx, v) => {
  const card = vpCard(ctx.hass, v);
  if (!card || !ctx.hideTrips) return card;
  const months = (card.months || []).filter((m) => m.month < vpMonthKey(ctx.now));
  return { ...card, months, month: months.at(-1) || {}, trips: [], trip: null };
};

/** The values of the 12-month chart for a metric: consumption, distance, cost or CO₂ (oldest first). */
const vpMonthly = (card, metric) =>
  (card?.months || []).slice(-12).map((m) => ({
    month: m.month,
    value:
      metric === "distance" ? m.distance : metric === "cost" ? m.cost : metric === "co2" ? m.co2 : ((vpUsesEnergy(card, m) ? m.energy_consumption : m.fuel_consumption) ?? null),
  }));

/** The position of a low tyre (key of its label), the first one under the vehicle threshold (default 1.9 bar). */
const vpLowTyre = (hass, v) => {
  const ty = vpTyres(hass, v);
  const low = ty?.list.find((t) => t.bar < (v.cfg?.tyre_limit ?? 1.9));
  return low ? { key: low.pos >= 0 ? VP_TYRE_KEYS[low.pos] : null, bar: low.bar, id: low.id } : null;
};

/**
 * What to check, the most urgent first: overdue and soon maintenance (with Done), a car with a low range (with the
 * directions to the cheapest open station), an unlocked car (with Lock), a low tyre, a lease above the pace and the
 * next service (with Log).
 */
export const vpChecks = (hass, vehicles, settings, now = Date.now()) => {
  const out = [];
  for (const item of vpMaintenanceItems(hass))
    if (item.status === "overdue" || item.status === "soon") out.push({ tone: item.status === "overdue" ? "err" : "warn", kind: "maintenance", item });
  const data = vpFuelData(hass);
  for (const v of vehicles) {
    if (v.missing) continue;
    const range = vpRange(hass, v);
    const charging = hass.states?.[v.ent.charging]?.state === "on";
    if (range != null && range < settings.low_range && !charging) out.push({ tone: "warn", kind: "range", v, range, station: vpCheapestFor(data, vpCarFuel(hass, v, data), now) });
    if (vpLocked(hass, v) === false && !vpDriving(hass, v)) out.push({ tone: "warn", kind: "unlocked", v });
    const tyre = vpLowTyre(hass, v);
    if (tyre) out.push({ tone: "warn", kind: "tyre", v, tyre });
    const lease = vpLeaseInfo(hass, v, now);
    if (lease && vpLeaseOver(lease)) out.push({ tone: "warn", kind: "lease", v, lease });
    const service = vpService(hass, v);
    if (service?.left != null && (service.overdue || service.left < 1500)) out.push({ tone: service.overdue ? "err" : "info", kind: "service", v, service });
  }
  const rank = { err: 0, warn: 1, info: 2 };
  return out.sort((a, b) => rank[a.tone] - rank[b.tone]);
};

// ── French licence plate (SVG, 520 × 110 mm proportions) ──
// Copied from ha-vehicle-card (the repositories stay independent): change both by hand.
// Department → traditional public-domain emblem drawn in the territorial band.
// Official modern region logos are protected designs and are not reproduced;
// departments whose region has no traditional emblem show the number only.

const VP_DEPT_EMBLEM = {};
(() => {
  const m = {
    bzh: ['22', '29', '35', '56'],
    occ: ['09', '11', '12', '30', '31', '32', '34', '46', '48', '65', '66', '81', '82'],
    idf: ['75', '77', '78', '91', '92', '93', '94', '95'],
    prv: ['04', '05', '06', '13', '83', '84'],
    cor: ['2A', '2B', '20'],
    bgn: ['21', '25', '39', '58', '70', '71', '89', '90'],
  };
  for (const k in m) for (let i = 0; i < m[k].length; i++) VP_DEPT_EMBLEM[m[k][i]] = k;
})();

function vpStar(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.4 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `<polygon points="${pts.join(' ')}"/>`;
}

// Gwenn-ha-du: 9 stripes, ermine canton.
function vpBreizhFlag(x, y, w, h) {
  let out = `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>`;
  const sh = h / 9;
  for (let i = 0; i < 9; i += 2) out += `<rect x="${x}" y="${(y + i * sh).toFixed(2)}" width="${w}" height="${sh.toFixed(2)}" fill="#000"/>`;
  const cw = w * 0.42, ch = sh * 5;
  out += `<rect x="${x}" y="${y}" width="${cw.toFixed(2)}" height="${ch.toFixed(2)}" fill="#fff"/>`;
  for (let r = 0; r < 3; r++) for (let c2 = 0; c2 < 3; c2++) {
    if ((r + c2) % 2) continue;
    out += `<circle cx="${(x + cw * (c2 + 0.5) / 3).toFixed(2)}" cy="${(y + ch * (r + 0.5) / 3).toFixed(2)}" r="${(sh * 0.45).toFixed(2)}" fill="#000"/>`;
  }
  return `${out}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#fff" stroke-width="0.8"/></g>`;
}

// Croix occitane: yellow cross pattée with 12 pommels on red.
function vpOccitanFlag(x, y, w, h) {
  const cx = x + w / 2, cy = y + h / 2, s = Math.min(w, h);
  const arm = s * 0.16, L = s * 0.4, flare = s * 0.3, r = s * 0.055;
  let out = `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#c8102e"/><g transform="translate(${cx} ${cy})" fill="#ffd200">`;
  for (let i = 0; i < 4; i++) {
    out += `<g transform="rotate(${i * 90})"><path d="M ${-arm / 2} 0 L ${-flare / 2} ${-L} L ${flare / 2} ${-L} L ${arm / 2} 0 Z"/>`;
    out += `<circle cx="${-flare / 2}" cy="${-L - r * 1.4}" r="${r}"/><circle cx="0" cy="${-L - r * 1.4}" r="${r}"/><circle cx="${flare / 2}" cy="${-L - r * 1.4}" r="${r}"/></g>`;
  }
  return `${out}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#fff" stroke-width="0.8"/></g>`;
}

// Heraldic fleur-de-lys, drawn in a 10 × 12 box centred on (0, 0).
const VP_LYS = '<path d="M0,-6 C1.4,-4 1.4,-1.6 0,0.6 C-1.4,-1.6 -1.4,-4 0,-6 Z' +
  ' M-4.6,-2.4 C-2.4,-2.6 -1.2,-1 -0.9,0.6 L-3,0.6 C-4.6,-0.2 -5.2,-1.2 -4.6,-2.4 Z' +
  ' M4.6,-2.4 C2.4,-2.6 1.2,-1 0.9,0.6 L3,0.6 C4.6,-0.2 5.2,-1.2 4.6,-2.4 Z' +
  ' M-3.4,1.4 H3.4 V2.6 H-3.4 Z M-1,3.4 C-0.4,4.6 0.4,4.6 1,3.4 L1.2,5.6 H-1.2 Z"/>';

// Île-de-France: azure, three gold fleurs-de-lys (2 + 1).
function vpIdfFlag(x, y, w, h) {
  let out = `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#003da5"/><g fill="#ffd200">`;
  const pts = [[0.27, 0.3], [0.73, 0.3], [0.5, 0.73]];
  for (let i = 0; i < 3; i++) out += `<g transform="translate(${(x + w * pts[i][0]).toFixed(2)} ${(y + h * pts[i][1]).toFixed(2)}) scale(${(h / 23).toFixed(3)})">${VP_LYS}</g>`;
  return `${out}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#fff" stroke-width="0.8"/></g>`;
}

// Provence: or, four pallets gules.
function vpProvenceFlag(x, y, w, h) {
  let out = `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd200"/>`;
  const pw = w / 9;
  for (let i = 0; i < 4; i++) out += `<rect x="${(x + pw * (2 * i + 1)).toFixed(2)}" y="${y}" width="${pw.toFixed(2)}" height="${h}" fill="#c8102e"/>`;
  return `${out}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#fff" stroke-width="0.8"/></g>`;
}

// Corsica: white, black Moor's head with white bandana.
function vpCorsicaFlag(x, y, w, h) {
  const s = h / 32;
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>` +
    `<g transform="translate(${(x + w / 2).toFixed(2)} ${(y + h / 2).toFixed(2)}) scale(${s.toFixed(3)})">` +
    '<path fill="#000" d="M0,-11 C6,-11 9,-6.5 9,-1.5 C9,3.5 7,7 5,8.5 L5,11 L-3,11 C-3,9.5 -3.4,8.4 -4.2,7.4 L-7,7.4 L-5.2,4.8 C-7.4,4.2 -8.6,2.6 -8.2,0.8 L-9.6,-0.4 L-8,-1.2 L-8.8,-3 L-7,-3.2 C-6,-8 -3.6,-11 0,-11 Z"/>' +
    '<path fill="#fff" d="M-8.6,-5.6 L8.8,-8 L9.2,-4.6 L-8.2,-2.2 Z M8,-7.6 L12,-9.8 L12.4,-6.6 L8.4,-4.4 Z"/>' +
    `</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#bbb" stroke-width="0.8"/></g>`;
}

// Burgundy (ancient): bendy of six, or and azure, within a bordure gules.
function vpBurgundyFlag(x, y, w, h) {
  let out = `<g><clipPath id="vp-bgn"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>` +
    `<g clip-path="url(#vp-bgn)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd200"/>`;
  const bw = (w + h) / 6;
  for (let i = 0; i < 7; i += 2) {
    const x0 = x - h + i * bw;
    out += `<path d="M${x0.toFixed(2)} ${y + h} l${h} ${-h} l${bw.toFixed(2)} 0 l${-h} ${h} Z" fill="#003da5"/>`;
  }
  return `${out}</g><rect x="${(x + 1).toFixed(2)}" y="${(y + 1).toFixed(2)}" width="${w - 2}" height="${h - 2}" fill="none" stroke="#c8102e" stroke-width="2.4"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#fff" stroke-width="0.8"/></g>`;
}

function vpDeptEmblem(dept, x, y, w, h) {
  switch (VP_DEPT_EMBLEM[dept]) {
    case 'bzh': return vpBreizhFlag(x, y, w, h);
    case 'occ': return vpOccitanFlag(x, y, w, h);
    case 'idf': return vpIdfFlag(x, y, w, h);
    case 'prv': return vpProvenceFlag(x, y, w, h);
    case 'cor': return vpCorsicaFlag(x, y, w, h);
    case 'bgn': return vpBurgundyFlag(x, y, w, h);
    default: return '';
  }
}

// ── European countries ──
// The international registration code of each country and whether it is in the EU.
// An EU plate carries the euroband (a ring of 12 stars + the code); a non-EU one a
// national band: a simple flag drawn where feasible, else the code alone. As with the
// French regions above, a coat of arms or an intricate flag is not reproduced — only
// the field colours are, or nothing.
const VP_COUNTRIES = {
  A: { name: "Österreich", eu: 1 }, B: { name: "Belgique", eu: 1 }, BG: { name: "България", eu: 1 },
  HR: { name: "Hrvatska", eu: 1 }, CY: { name: "Κύπρος", eu: 1 }, CZ: { name: "Česko", eu: 1 },
  DK: { name: "Danmark", eu: 1 }, EST: { name: "Eesti", eu: 1 }, FIN: { name: "Suomi", eu: 1 },
  F: { name: "France", eu: 1 }, D: { name: "Deutschland", eu: 1 }, GR: { name: "Ελλάδα", eu: 1 },
  H: { name: "Magyarország", eu: 1 }, IRL: { name: "Éire", eu: 1 }, I: { name: "Italia", eu: 1 },
  LV: { name: "Latvija", eu: 1 }, LT: { name: "Lietuva", eu: 1 }, L: { name: "Luxembourg", eu: 1 },
  M: { name: "Malta", eu: 1 }, NL: { name: "Nederland", eu: 1 }, PL: { name: "Polska", eu: 1 },
  P: { name: "Portugal", eu: 1 }, RO: { name: "România", eu: 1 }, SK: { name: "Slovensko", eu: 1 },
  SLO: { name: "Slovenija", eu: 1 }, E: { name: "España", eu: 1 }, S: { name: "Sverige", eu: 1 },
  // Non-EU Europe: a band flag where it is simple stripes or a cross, else the code alone.
  UA: { name: "Україна", flag: ["h", "#0057b7", "#ffd700"] },
  CH: { name: "Schweiz", flag: ["cross", "#d52b1e", "#ffffff"] },
  N: { name: "Norge", flag: ["nordic", "#ba0c2f", "#ffffff", "#00205b"] },
  IS: { name: "Ísland", flag: ["nordic", "#02529c", "#ffffff", "#dc1e35"] },
  MC: { name: "Monaco", flag: ["h", "#ce1126", "#ffffff"] },
  MD: { name: "Moldova", flag: ["v", "#0046ae", "#ffd200", "#cc092f"] },
  SRB: { name: "Србија", flag: ["h", "#c6363c", "#0c4076", "#ffffff"] },
  MK: { name: "Македонија", flag: ["h", "#d20000", "#ffe600"] },
  AL: { name: "Shqipëria", flag: ["h", "#e41e20"] },
  BIH: { name: "Bosna i Hercegovina", flag: ["h", "#002395"] },
  MNE: { name: "Crna Gora", flag: ["h", "#c40308"] },
  RUS: { name: "Россия", flag: ["h", "#ffffff", "#0039a6", "#d52b1e"] },
  BY: { name: "Беларусь", flag: ["h", "#c8313e", "#4aa657"] },
  TR: { name: "Türkiye", flag: ["h", "#e30a17"] },
  GE: { name: "საქართველო", flag: ["cross", "#ffffff", "#ff0000"] },
  AM: { name: "Հայաստան", flag: ["h", "#d90012", "#0033a0", "#f2a800"] },
  AZ: { name: "Azərbaycan", flag: ["h", "#00b5e2", "#ef3340", "#509e2f"] },
  AND: { name: "Andorra", flag: ["v", "#10069f", "#fedf00", "#d50032"] },
  FL: { name: "Liechtenstein", flag: ["h", "#002b7f", "#cf142b"] },
  RSM: { name: "San Marino", flag: ["h", "#ffffff", "#5eb6e4"] },
  GB: { name: "United Kingdom" },
};

// [code, name] pairs for the country selector, sorted by name.
const VP_COUNTRY_OPTIONS = Object.keys(VP_COUNTRIES)
  .map((code) => [code, VP_COUNTRIES[code].name])
  .sort((a, b) => a[1].localeCompare(b[1]));

// A small national flag, drawn in the euroband where the stars would be: equal horizontal
// ("h") or vertical ("v") stripes, a Nordic cross ("nordic", off-centre) or a centred
// cross ("cross"). One colour means a plain field (a flag whose arms are not reproduced).
function vpFlagSwatch(spec, x, y, w, h) {
  if (!spec?.length) return "";
  const kind = spec[0], cols = spec.slice(1);
  const frame = (inner) => `<g>${inner}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#fff" stroke-width="0.8"/></g>`;
  if (kind === "h") {
    const n = cols.length, sh = h / n;
    return frame(cols.map((c, i) => `<rect x="${x}" y="${(y + i * sh).toFixed(2)}" width="${w}" height="${(sh + 0.4).toFixed(2)}" fill="${c}"/>`).join(""));
  }
  if (kind === "v") {
    const n = cols.length, sw = w / n;
    return frame(cols.map((c, i) => `<rect x="${(x + i * sw).toFixed(2)}" y="${y}" width="${(sw + 0.4).toFixed(2)}" height="${h}" fill="${c}"/>`).join(""));
  }
  if (kind === "nordic" || kind === "cross") {
    const field = cols[0], a = cols[1], b = cols[2];
    const t = h * (kind === "cross" ? 0.26 : 0.22), cx = kind === "cross" ? x + w / 2 : x + w * 0.38, cy = y + h / 2;
    const bar = (col, th) => `<rect x="${x}" y="${(cy - th / 2).toFixed(2)}" width="${w}" height="${th.toFixed(2)}" fill="${col}"/><rect x="${(cx - th / 2).toFixed(2)}" y="${y}" width="${th.toFixed(2)}" height="${h}" fill="${col}"/>`;
    let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${field}"/>` + bar(a, t);
    if (b) o += bar(b, t * 0.45);
    return frame(o);
  }
  return "";
}

// Regulation dimensions (arrêté du 9 février 2009, 520 × 110 mm plate, 1 unit = 1 mm):
// usable area 510 × 100 (5 mm border), blue bands 45 × 100 flush with the usable
// edges (spacing 0), characters ≈ 76 mm high with ≥ 5 mm clearance to bands/edges.
export function vpPlateSvg(plate, dept, country, ev) {
  const blue = '#003da5', yellow = '#ffd200';
  // Electric vehicle: Ukraine (and some others) draw the registration in green; off, it stays black.
  const ink = ev ? '#008a3e' : '#111';
  const code = country && VP_COUNTRIES[country] ? country : 'F';
  const c = VP_COUNTRIES[code];
  const isFR = code === 'F';
  // Left band emblem: the euro ring of 12 stars for an EU country, else its national flag.
  let emblem = '';
  if (c.eu) {
    let stars = '';
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      stars += vpStar(27.5 + 13 * Math.cos(a), 31 + 13 * Math.sin(a), 3.4);
    }
    emblem = '<g fill="' + yellow + '">' + stars + '</g>';
  } else if (c.flag) {
    emblem = vpFlagSwatch(c.flag, 12, 13, 31, 24);
  }
  // Country code under the emblem: one letter keeps the regulation size, a longer code is fitted.
  const codeText = '<text x="27.5" y="96" text-anchor="middle" fill="#fff" font-size="' + (code.length > 1 ? 34 : 42) + '" font-weight="700" font-family="Arial,sans-serif"' +
    (code.length > 1 ? ' textLength="34" lengthAdjust="spacingAndGlyphs"' : '') + '>' + vpEsc(code) + '</text>';
  // The right territorial band carries a French department emblem; other countries have none.
  let right = '';
  if (isFR && dept) {
    const d = String(dept).toUpperCase();
    const e = vpDeptEmblem(d, 474, 11, 37, 26);
    right = e +
      '<text x="492.5" y="' + (e ? 90 : 72) + '" text-anchor="middle" fill="#fff" font-size="' + (e ? 42 : 50) + '" font-weight="700"' +
      ' font-family="\'Roboto Condensed\',\'Arial Narrow\',Arial,sans-serif" textLength="' + (d.length > 2 ? 37 : 32) + '" lengthAdjust="spacingAndGlyphs">' + vpEsc(d) + '</text>';
  }
  return '<svg class="plate" viewBox="0 0 520 110" role="img" aria-label="' + vpEsc(plate) + '" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="0" y="0" width="520" height="110" rx="8" fill="#111"/>' +
    '<rect x="5" y="5" width="510" height="100" rx="4" fill="#fff"/>' +
    // Euroband: 45 × 100, flush with the usable area (left edge, 0 mm spacing).
    '<path d="M9 5 H50 V105 H9 a4 4 0 0 1 -4 -4 V9 a4 4 0 0 1 4 -4 Z" fill="' + blue + '"/>' +
    emblem +
    codeText +
    // Territorial band: 45 × 100, flush with the usable area (right edge). France only.
    (isFR ? '<path d="M470 5 H511 a4 4 0 0 1 4 4 V101 a4 4 0 0 1 -4 4 H470 Z" fill="' + blue + '"/>' : '') + right +
    // Registration: ≈ 76 mm cap height, centred between the bands (50 → 470) with ≥ 5 mm clearance.
    '<text x="260" y="93" text-anchor="middle" fill="' + ink + '" font-size="107" font-weight="700"' +
    ' font-family="\'Roboto Condensed\',\'Arial Narrow\',\'DIN Condensed\',Arial,sans-serif" textLength="' + Math.min(400, Math.max(1, String(plate).length) * 57) + '" lengthAdjust="spacingAndGlyphs">' + vpEsc(plate) + '</text>' +
    '</svg>';
}

// French SIV plate "GW782EN" → "GW-782-EN"
export function vpPlateFormat(text) {
  const m = String(text || '').replace(/[\s-]/g, '').toUpperCase().match(/^([A-Z]{2})(\d{3})([A-Z]{2})$/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

// The plate option, typed by hand for an integration that does not give it: a French SIV plate gets its dashes,
// any other registration is shown as typed (in capitals).
export function vpPlateOption(text) {
  const t = String(text == null ? '' : text).trim().toUpperCase();
  return t ? (vpPlateFormat(t) || t) : null;
}

// ── The price totem ──
// The totem of the Carburants France card (copied, the repositories stay independent: change both by hand): a red
// PRIX head over one black row per fuel, its pump colour on the left, its short name and the cheapest price in
// yellow digits, on a pole.

// Short names at the pump, and the pump colours (EN 16942)
const VP_TOTEM_LABELS = { gazole: "Gazole", sp95: "SP95", sp98: "SP98", e10: "SP95-E10", e85: "E85", gplc: "GPLc" };
const VP_FUEL_COLORS = { gazole: "#E8A000", sp95: "#00A651", sp98: "#00703C", e10: "#009A3E", e85: "#0057A8", gplc: "#C62828" };

/** The totem's SVG: rows [{key, name, price}] (price null: dashes). */
export const vpTotemSvg = (rows, lang) => {
  const fmt = new Intl.NumberFormat(lang, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  const list = rows.length ? rows : [{ key: "", name: "", price: null }];
  const h = 10 + list.length * 9.6;
  const body = list
    .map((r, i) => {
      const y = 9.6 + i * 9.6;
      const label = VP_TOTEM_LABELS[r.key] || String(r.name || r.key || "").slice(0, 8);
      return (
        `<rect class="vp-trow" x="-19.5" y="${y}" width="39" height="8" rx="1"/><rect x="-19.5" y="${y}" width="2" height="8" fill="${vpEsc(VP_FUEL_COLORS[r.key] || "#8a96a3")}"/>` +
        `<text class="vp-tlabel" x="-16" y="${y + 5.3}">${vpEsc(label)}</text>` +
        `<text class="vp-tprice${r.price == null ? " none" : ""}" x="18.4" y="${y + 5.9}" text-anchor="end">${r.price == null ? "----" : vpEsc(fmt.format(r.price))}</text>`
      );
    })
    .join("");
  return (
    `<svg class="totem" viewBox="-23 -1 46 ${h + 24}" role="img" aria-hidden="true">` +
    `<rect class="vp-tpole" x="-2" y="${h - 2}" width="4" height="25"/><rect class="vp-tbase" x="-9" y="${h + 21}" width="18" height="2.4" rx="1"/>` +
    `<rect class="vp-tbox" x="-22" y="0" width="44" height="${h + 1}" rx="3"/><rect class="vp-thead" x="-22" y="0" width="44" height="7" rx="3"/><rect class="vp-thead" x="-22" y="4" width="44" height="3"/>` +
    `<text class="vp-tprix" y="5.3" text-anchor="middle">PRIX</text>${body}</svg>`
  );
};

// ── The scene of a vehicle tile ──
// The roadside picture of each vehicle tile (the scene of the vehicle card: lamp, hills, bush, the car's picture or a
// drawn car), and the drawn car itself. Day or night: Home Assistant's dark mode.

// The city car, seen from the side, its nose to the right: a paint and a path each, from back to front, in a frame of its
// own (x 53 to 490, wheels on y = 288). No gradient, no clip and no id: several pictures share a page safely.
const VP_CITY_CAR = [
  ["#0c1726", "M138 84L139 84 156 114Q217 111 269 113C304 114 313 126 369 158L374 159 376 161Q413 165 447 173Q468 177 476 190L485 202 488 213 487 218Q491 228 485 244L487 251 490 256 490 258 467 263 454 261C449 277 434 288 415 288Q392 288 382 273L369 269 366 265 338 265 333 266 185 265 162 265 159 270 146 274Q134 288 115 288C95 288 81 276 76 255L69 254Q56 246 54 239L52.5 213 62 206 63 187 61 186 63 181 72 170 82 156 94 147 99 147 114 132 127 123 108 125Q102 121 132 117L154 114Z"],
  ["#34ab4b", "M295 117 288.6 115.2 282.6 114.1 276.1 113.4 261.5 112.7 246.3 112.4 222.8 112.2 198.4 112.5 181.7 112.9 156 114 153.7 110 151.9 110 154 114 132 117Z"],
  ["#2aa349", "M305.4 121.1 299.9 118.7 294.3 116.8 291.5 116 139.3 116 124.2 118.1 115.2 119.9 109.5 121.6 108.3 122.1 107.3 123 309.4 123Z"],
  ["#209a47", "M320.3 129 307.3 122 108.6 122 107.5 122.7 107.1 123.3 107 123.9 107.3 124.4 108 125 127 123 118.3 129Z"],
  ["#169245", "M330.4 135 318.6 128 119.8 128 114 132 111 135Z"],
  ["#159444", "M340.3 141 328.7 134 112 134 105 141Z"],
  ["#199a43", "M350.2 147 338.6 140 106 140 99 147Z"],
  ["#1c9f43", "M360.4 153 348.5 146 100 146 99 147 94 147 86 153Z"],
  ["#1fa542", "M369 158 358.6 152 87.3 152 82 156 79.9 159 374 159Z"],
  ["#2baf45", "M406.1 165 386.5 162.2 376 161 374 159 369 158 80.6 158 75.6 165Z"],
  ["#41be4b", "M438.1 171 417.3 166.9 399.5 164 76.3 164 71.2 171Z"],
  ["#55cd51", "M457.9 176 452.7 174.3 449.9 173.6 433.5 170 72 170 66.3 177 460.3 177Z"],
  ["#3fc24b", "M470 183 466.8 180.5 462.6 178.1 457.9 176 67.1 176 63 181 62.2 183Z"],
  ["#28b745", "M475.3 189 472 184.8 468.8 182 62.6 182 61 186 63 187 62.9 189Z"],
  ["#18ad41", "M479.8 195 474.6 188 62.9 188 62.6 195Z"],
  ["#16a841", "M479 194 62.6 194 62.3 201 484.2 201Z"],
  ["#14a340", "M485 202 483.5 200 62.3 200 62 206 60.6 207 486.4 207Z"],
  ["#139e40", "M486.1 206 62 206 52.9 212.7 52.9 213 488 213Z"],
  ["#119940", "M487 218 488 213 487.7 212 53.9 212 52.9 212.7 53.1 219 487.4 219Z"],
  ["#0f9440", "M53.2 225 488.5 225 487.9 221 487 218 53 218Z"],
  ["#0e8f3f", "M53.5 231 488.3 231 488.6 225.9 488.4 224 53.2 224Z"],
  ["#0c8a3f", "M53.9 237 487.2 237 488 233.3 488.4 230 53.5 230Z"],
  ["#0a853f", "M54 239 54.8 241 56 243 485.4 243 487.5 236 53.8 236Z"],
  ["#09803f", "M55.4 242 57.7 245.2 61.8 249 486.4 249 485 244 485.7 242Z"],
  ["#077b3e", "M60.6 248 65.5 251.7 69 254 76 255 162.1 255 193 253 304.3 255 489.4 255 487 251 486.1 248Z"],
  ["#05763e", "M76 255 77.6 260.5 177.6 254 69 254ZM360 256 485.9 258.9 490 258 490 256 488.8 254 248.7 254Z"],
  ["None", "M77.6 260.5 84.9 260 77.4 260Z"],
  ["#112334", "M155 117 159 117 157.2 113.9 156 114 139 84 138 84 154 114 153.4 114.1Z"],
  ["#112134", "M117.5 124 127 123 125.6 124 126 124 102 144 99 147 98.4 147 90 154 116 156 151 126 292 130 297 131.2 303.3 133.5 315.5 139.2 330.8 147.7 342.7 154.7 356 163 369 162 318 130 314.9 128.2 308.5 125 302.2 122.4 299 121.2 292.5 119.4 286.1 118.1 282.8 117.6 276.3 117.1 241.6 116.2 212.6 115.9 185.9 116.3 161.7 117.3 139.7 118.9 120.2 121.2 107.1 123.3 107 123.9 107.1 124Z"],
  ["#a2e779", "M124.7 119.4 135 118.3 145.7 117.3 168.1 115.8 191.9 114.8 204.3 114.5 230.3 114.3 257.7 114.6 275.9 115.1 279.7 115.3 287.1 116.1 290.7 116.8 297.5 118.5 300.7 119.5 303.9 120.7 307 122.1 310 123.5 312.9 125.1 315.7 126.9 318.5 128.9 370.5 160.9 371.5 159.1 370 158.2 369 158 357.7 151.4 323.7 131 317.2 127.2 311.1 123.9 305.4 121.1 299.9 118.7 294.3 116.8 288.6 115.2 282.6 114.1 276.1 113.4 269 113 257.8 112.6 243.9 112.4 217.1 112.3 204.3 112.5 179.7 113.3 156.5 114.5 141.4 115.7 127.9 117.6 120.8 118.7 115.2 119.9 110.3 121.3Z"],
  ["#24434c", "M98 148L124 126 146 124 117 149Z"],
  ["#1c3149", "M124 159L126 153 148 128Q152 123 161 123L266 122Q289 122 306 132L355 164 331 166Z"],
  ["#0c1828", "M331 167 355.1 165 355.5 164.8 355.9 164.5 356 164 355.9 163.5 355.5 163.2 306.5 131.2 301.5 128.5 296.1 126.2 290.6 124.3 287.7 123.5 281.9 122.3 278.8 121.8 275.7 121.5 269.3 121.1 266 121 161 122 157.3 122.2 154.9 122.7 152.9 123.3 151 124.2 149.4 125.3 147.9 126.6 125.2 152.3 123.1 158.7 123 159.1 123.2 159.6 123.5 159.9 124 160ZM126.9 153.5 149.3 128 151.2 126.4 152.8 125.5 154.5 124.9 156.5 124.4 158.6 124.1 161 124 269.2 123.1 275.5 123.5 278.5 123.8 284.4 124.8 287.3 125.5 292.8 127.1 295.4 128 300.6 130.2 305.5 132.9 352 163.2 331 165 125.4 158Z"],
  ["#172238", "M126 157L148 130 150 158ZM212 123H240L247 162H218Z"],
  ["#668291", "M159 157L178 134H193L177 158ZM264 160L284 132 296 135 276 161Z", 0.43],
  ["#91d587", "M333 165.5 120 158.5 120 159.5 333 166.5Z"],
  ["#a3e672", "M79 171Q147 168 160 178L182 194Q186 186 203 188L365 195Q421 174 468 203Q452 183 422 181L327 176 115 170Z", 0.5],
  ["#cdf5ac", "M93.9 171.8 105.1 172.1 119.8 172.8 124.2 173.2 132 174.1 138.8 175.3 141.8 176 142.2 174 135.9 172.7 132.3 172.1 124.4 171.2 115.3 170.5 99.7 169.9 87.9 169.8 75 170 75 172ZM397.3 180.3 414.1 181.7 421.4 182.5 428.1 183.5 434.1 184.5 439.4 185.7 444 186.9 447.8 188.2 451 189.7 453.5 191.1 455.3 192.8 456.7 191.2 454.6 189.5 452 187.9 448.5 186.4 444.5 185 439.8 183.7 434.4 182.6 428.4 181.5 421.7 180.6 414.3 179.7 406.2 179 388 177.8 367 177 367 179 377.8 179.3Z"],
  ["#108643", "M160 253 161 221 148 202 140.8 198.5 133.8 195.7 127 193.6 120.3 192.2 113.9 191.5 107.6 191.5 101.5 192.2 95.6 193.7 89.9 195.8 84.3 198.6 79 202.2 73.8 206.4 68.8 211.4 64 217 64 250.7 67.4 253ZM468 255 468 226 450 203 442.9 199.2 436 196.2 429.2 194 422.6 192.5 416.1 191.7 409.7 191.7 403.5 192.5 397.4 194 391.5 196.3 385.7 199.3 380.1 203.1 374.6 207.7 369.2 212.9 364 219 364 255Z"],
  ["#115335", "M120.7 159 119.6 162.2 118.7 165.2 118 168.3 117.4 171.4 117.1 174.4 117 177.5 117.1 180.5 117.4 183.5 117.8 186.4 118.5 189.4 119.4 192.3 120.4 195.2 121.6 194.8 120.5 191.9 119.7 189.1 119.1 186.2 118.6 183.3 118.3 180.4 118.3 177.5 118.4 174.5 118.7 171.6 119.2 168.6 119.9 165.6 120.8 162.5 121.8 159.5 123.1 156.4 124.6 153.3 123.4 152.7 122 155.9ZM235.9 179.7 237.1 190 237.5 195.5 238.1 207.3 238.2 213.6 238.2 227 238 234.1 237.4 249 238.6 249 239.3 234.1 239.5 227 239.5 213.6 239.1 201.2 238.3 189.9 237.8 184.5 236.4 174.7 235.6 170.1 224.6 120.9 223.4 121.1 234.3 170.4ZM362.2 177.4 363.4 182.3 364.2 187.8 364.6 194 364.6 200.9 364.3 208.4 363.5 216.6 362.3 225.4 360.7 234.9 358.8 245.1 356.4 255.9 357.6 256.1 360 245.3 362 235.1 363.5 225.6 364.7 216.7 365.5 208.5 365.9 200.9 365.9 194 365.5 187.7 364.6 182.1 363.4 177.1 361.8 172.7 359.7 168.9 357.3 165.9 354.4 163.5 353.6 164.5 356.4 166.8 358.7 169.7 360.6 173.2Z"],
  ["#1c2a39", "M164 255L197 245 335 248 360 254 367 264H161Z"],
  ["#455166", "M174 255L196 249 336 252 352 256Z"],
  ["#1d2735", "M469 245 467.6 233 463.7 221.6 457.2 211.3 448.7 202.8 438.4 196.3 427 192.4 415 191 403 192.4 391.6 196.3 381.3 202.8 372.8 211.3 366.3 221.6 362.4 233 361 245 361 264 452.9 264 454 261 467 263 469 262.6ZM160.8 267 162 265 169 265 169 245 168.2 232.9 164.7 221.3 158.8 210.8 150.6 201.8 140.7 194.9 129.5 190.4 117.5 188.5 105.4 189.3 93.8 192.8 83.3 198.7 74.3 206.9 67.4 216.8 62.9 228 61 240 61 248.3 63.9 250.6 69 254 76 255 77.2 259.4 78.7 263.4 80.3 267Z"],
  ["#0d1523", "M464 248 462.8 237.1 459.1 226.7 453.3 217.4 445.6 209.7 436.3 203.9 425.9 200.2 415 199 404.1 200.2 393.7 203.9 384.4 209.7 376.7 217.4 370.9 226.7 367.2 237.1 366 248 366 264 452.9 264 454 261 464 262.5ZM159 270 162 265 164 265 164 248 162.8 237.1 159.1 226.7 153.3 217.4 145.6 209.7 136.3 203.9 125.9 200.2 115 199 104.1 200.2 93.7 203.9 84.4 209.7 76.7 217.4 70.9 226.7 67.2 237.1 66 248 66 252.1 69 254 76 255 77.2 259.4 78.7 263.4 80.4 267.2 82 270Z"],
  ["#75ce6d", "M376.5 207.8 381 203.7 385.9 200.2 391.2 197.4 397 195.2 403.2 193.7 409.8 192.9 416.9 192.7 424.5 193.2 432.5 194.4 440.9 196.2 449.8 198.7 450.2 197.3 441.3 194.8 432.8 192.9 424.7 191.7 417 191.2 409.8 191.4 402.9 192.2 396.5 193.8 390.6 196 385.1 198.9 380 202.6 375.4 206.8 371.3 211.8 367.6 217.4 364.3 223.7 365.7 224.3 368.9 218.1 372.5 212.7ZM165.2 224.6 163.4 219.6 161.1 215 158.5 210.8 155.4 207 152 203.7 148.2 200.8 143.9 198.3 139.3 196.2 134.3 194.6 128.9 193.4 123.1 192.6 117 192.3 117 193.7 123 194.1 128.7 194.9 133.9 196 138.8 197.6 143.2 199.6 147.3 202 151 204.8 154.3 208 157.3 211.7 159.8 215.7 162 220.2 163.8 225.1 165.2 230.4 166.3 236.1 167.7 235.9 166.7 230.1Z"],
  ["#151d2b", "M73 187 86 165 104 147 94 147 90 150 77 163 72 170 63 181 61 186 63 187 63 187.8Z"],
  ["#152234", "M458 181Q476 187 482 201L467 198Z"],
  ["#122230", "M475 243 485.2 244.8 485 244 487.1 237.4 488 233.3 488.5 229.5 488.5 224.2 487.9 221 487 218 487.2 217 475 217Z"],
  ["#f3faff", "M483 225 483 233 485 233 485 224 484.9 223.5 484.5 223.1 484 223 478 223 477.5 223.1 477.1 223.5 477 224 477 241 479 241 479 225Z"],
  ["#364451", "M478.3 260.5 490 258 490 256 487 251 472 251 464 260Z"],
  ["#0b6335", "M241 182Q255 175 271 183L267 187H246Z"],
  ["#71cd6e", "M265.8 183.3 266.3 182.8 266.5 182 266.3 181.2 265.8 180.7 265 180.5 247 180.5 246.2 180.7 245.7 181.2 245.5 182 245.7 182.8 246.2 183.3 247 183.5 265 183.5Z"],
  ["#102130", "M316 167L326 158Q317 145 330 147Q344 149 345 160L361 164 359 169 334 166Z"],
  ["#bcc8ce", "M323 154Q326 143 341 155Z"],
  ["#ef3a32", "M63 183L69 175 76 175 71 183ZM75 169L93 150H99L81 169Z"],
  ["#fff5cf", "M462 184L476 191 481 198 470 195Z"],
  ["#121c2c", "M75 248a40 40 0 1 0 80 0a40 40 0 1 0 -80 0ZM375 248a40 40 0 1 0 80 0a40 40 0 1 0 -80 0Z"],
  ["#354153", "M84 248a31 31 0 1 0 62 0a31 31 0 1 0 -62 0ZM384 248a31 31 0 1 0 62 0a31 31 0 1 0 -62 0Z"],
  ["#bcc8ce", "M85 248a30 30 0 1 0 60 0a30 30 0 1 0 -60 0ZM385 248a30 30 0 1 0 60 0a30 30 0 1 0 -60 0Z"],
  ["#101825", "M87 248a28 28 0 1 0 56 0a28 28 0 1 0 -56 0ZM387 248a28 28 0 1 0 56 0a28 28 0 1 0 -56 0Z"],
  ["#bcc8ce", "M114 219 116 219 117 230 113 230ZM125.2 220.8 127 221.6 123.7 232.1 120 230.6ZM134.8 226.8 136.2 228.2 129.1 236.7 126.3 233.9ZM141.4 236 142.2 237.8 132.4 243 130.9 239.3ZM144 247 144 249 133 250 133 246ZM142.2 258.2 141.4 260 130.9 256.7 132.4 253ZM136.2 267.8 134.8 269.2 126.3 262.1 129.1 259.3ZM127 274.4 125.2 275.2 120 265.4 123.7 263.9ZM116 277 114 277 113 266 117 266ZM104.8 275.2 103 274.4 106.3 263.9 110 265.4ZM95.2 269.2 93.8 267.8 100.9 259.3 103.7 262.1ZM88.6 260 87.8 258.2 97.6 253 99.1 256.7ZM86 249 86 247 97 246 97 250ZM87.8 237.8 88.6 236 99.1 239.3 97.6 243ZM93.8 228.2 95.2 226.8 103.7 233.9 100.9 236.7ZM103 221.6 104.8 220.8 110 230.6 106.3 232.1ZM414 219 416 219 417 230 413 230ZM425.2 220.8 427 221.6 423.7 232.1 420 230.6ZM434.8 226.8 436.2 228.2 429.1 236.7 426.3 233.9ZM441.4 236 442.2 237.8 432.4 243 430.9 239.3ZM444 247 444 249 433 250 433 246ZM442.2 258.2 441.4 260 430.9 256.7 432.4 253ZM436.2 267.8 434.8 269.2 426.3 262.1 429.1 259.3ZM427 274.4 425.2 275.2 420 265.4 423.7 263.9ZM416 277 414 277 413 266 417 266ZM404.8 275.2 403 274.4 406.3 263.9 410 265.4ZM395.2 269.2 393.8 267.8 400.9 259.3 403.7 262.1ZM388.6 260 387.8 258.2 397.6 253 399.1 256.7ZM386 249 386 247 397 246 397 250ZM387.8 237.8 388.6 236 399.1 239.3 397.6 243ZM393.8 228.2 395.2 226.8 403.7 233.9 400.9 236.7ZM403 221.6 404.8 220.8 410 230.6 406.3 232.1Z"],
  ["#404e5b", "M95.5 248a19.5 19.5 0 1 0 39 0a19.5 19.5 0 1 0 -39 0ZM395.5 248a19.5 19.5 0 1 0 39 0a19.5 19.5 0 1 0 -39 0Z"],
  ["#bcc8ce", "M96.5 248a18.5 18.5 0 1 0 37 0a18.5 18.5 0 1 0 -37 0ZM396.5 248a18.5 18.5 0 1 0 37 0a18.5 18.5 0 1 0 -37 0Z"],
  ["#172333", "M104 248a11 11 0 1 0 22 0a11 11 0 1 0 -22 0ZM404 248a11 11 0 1 0 22 0a11 11 0 1 0 -22 0Z"],
  ["#a2afb7", "M107 248a8 8 0 1 0 16 0a8 8 0 1 0 -16 0ZM407 248a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z"],
  ["#132030", "M110 248a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM410 248a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"],
  ["#ffffff", "M115 244l2 4-2 4-2-4ZM115 245.8l-1.1 2.2 1.1 2.2 1.1-2.2ZM415 244l2 4-2 4-2-4ZM415 245.8l-1.1 2.2 1.1 2.2 1.1-2.2Z"],
];
// A green of the bodywork in another colour, as light or as dark; the glass, the wheels and the lights keep theirs.
const vpRepaint = (hex, paint) => {
  const rgb = (h) => [1, 3, 5].map((i) => Number.parseInt(h.slice(i, i + 2), 16));
  const [r, g, b] = rgb(hex);
  if (g <= r || g <= b * 1.15) return hex;
  const light = (Math.max(r, g, b) + Math.min(r, g, b)) / 510;
  const share = light > 0.39 ? (light - 0.39) / 0.61 : (0.39 - light) / 0.39;
  return `#${rgb(paint).map((v) => Math.round(v + ((light > 0.39 ? 255 : 0) - v) * share).toString(16).padStart(2, "0")).join("")}`;
};
// The car, its rear bumper at `x`, `w` wide, its wheels on `y`; `paint`: another colour than its green.
const vpCityCar = (x, y, w, { paint } = {}) => {
  const k = w / 437;
  const parts = VP_CITY_CAR.map(([fill, d, opacity]) => `<path d="${d}" fill="${paint ? vpRepaint(fill, paint) : fill}"${opacity ? ` opacity="${opacity}"` : ""}/>`);
  return `<g transform="translate(${(x - 53 * k).toFixed(2)} ${(y - 288 * k).toFixed(2)}) scale(${k.toFixed(4)} ${k.toFixed(4)})">${parts.join("")}</g>`;
};

// The second and the third vehicle without a picture have a colour of their own.
const VP_PAINTS = { 2: "#2f7fc1", 3: "#8a5cd6" };
/** The car drawn when the vehicle has no picture: 40 wide at the scale 1, from its rear bumper. */
const vpDrawnCar = (x, y, scale, slot = 1) => vpCityCar(x - scale, y + 1.4 * scale, 42 * scale, { paint: VP_PAINTS[slot] });

const VP_CLOUD = "M-14,4 C-17,4 -18,0 -14.5,-1 C-14,-5 -8,-6 -6,-3 C-4,-8 4,-8 5,-2 C9,-3 12,0 10,4 Z";

/** The roadside scene of a vehicle tile (200 × 80): `img` the car's picture, else the drawn car. */
const vpTileScene = (img, uid) =>
  `<svg class="vp-tscene" viewBox="0 0 200 80" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">` +
  `<defs><radialGradient id="${uid}-glow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>` +
  '<g class="vp-night"><circle class="vp-star" cx="20" cy="10" r=".7"/><circle class="vp-star" cx="96" cy="8" r=".7"/><circle class="vp-star" cx="170" cy="20" r=".7"/>' +
  '<circle class="vp-moon" cx="148" cy="12" r="5.5"/><circle class="vp-moon-cut" cx="150.5" cy="10" r="4.5"/></g>' +
  '<g class="vp-day"><circle class="vp-sun-halo" cx="148" cy="12" r="9"/><circle class="vp-sun" cx="148" cy="12" r="6"/><g transform="translate(148 12) scale(0.6)"><path d="M0 -12v-4M0 12v4M-12 0h-4M12 0h4M-8.5 -8.5l-2.8 -2.8M8.5 -8.5l2.8 -2.8M-8.5 8.5l-2.8 2.8M8.5 8.5l2.8 2.8" fill="none" stroke="#ffb512" stroke-width="2.2" stroke-linecap="round"/><path d="M-7 -3Q-5 -8 1 -8" fill="none" stroke="#fff5bf" stroke-linecap="round" stroke-width="1.5"/></g></g>' +
  `<path class="vp-cloud" transform="translate(66 14)" d="${VP_CLOUD}"/><path class="vp-cloud" transform="translate(114 24) scale(.75)" d="${VP_CLOUD}"/>` +
  '<path class="vp-hill far" d="M0,80 C30,70 60,64 100,66 C140,68 170,60 200,62 L200,80Z"/><path class="vp-hill" d="M0,80 C40,74 90,75 200,72 L200,80Z"/>' +
  `<g class="vp-lamp"><circle class="vp-halo" cx="46" cy="40" r="16" fill="url(#${uid}-glow)"/><rect class="vp-pole" x="38.4" y="38" width="1.4" height="42"/>` +
  '<path class="vp-arm" d="M39 39 Q39 36 43 36 H47"/><rect class="vp-head" x="43" y="36" width="7" height="2.4" rx="1"/></g>' +
  '<g class="vp-bush"><circle cx="196" cy="72" r="6"/><circle cx="189" cy="75" r="5"/></g>' +
  (img ? `<image href="${vpEsc(img)}" x="54" y="20" width="124" height="66" preserveAspectRatio="xMidYMax meet"/>` : vpDrawnCar(76, 77, 2.1)) +
  "</svg>";

const VP_SCENE_STYLE = `
  .vp-night, .night .vp-day { display:none; } .night .vp-night { display:inline; }
  .vp-sun { fill:#ffd65a; } .vp-sun-halo { fill:#ffd65a; opacity:.28; }
  .vp-moon { fill:#f3eed2; } .vp-moon-cut { fill:#0f2040; } .vp-star { fill:#fff; opacity:.85; }
  .vp-cloud { fill:#fff; opacity:.92; } .night .vp-cloud { opacity:.1; }
  .vp-hill.far { fill:#a7d39f; } .vp-hill { fill:#86c27f; } .night .vp-hill.far { fill:#1d3a4a; } .night .vp-hill { fill:#17303d; }
  .vp-bush { fill:#4f9a3a; } .night .vp-bush { fill:#1e3d2a; }
  .vp-pole, .vp-head { fill:#5f6b7a; } .vp-arm { fill:none; stroke:#5f6b7a; stroke-width:1.2; }
  .night .vp-pole, .night .vp-head { fill:#7d8793; } .night .vp-arm { stroke:#7d8793; }
  .vp-halo { display:none; } .night .vp-halo { display:inline; }
`;

// ── The panel's stylesheet ──
// The ha-* charter: a 90 px illustrated bar, pill tabs, rounded tiles with a soft shadow, big figures, buttons
// outlined or tinted (never filled), light and dark themes.

const VP_STYLE = `
  :host { display:block; min-height:100%; color:var(--primary-text-color);
          --vp-accent:${VP_ACCENT}; --vp-ok:${VP_OK}; --vp-warn:${VP_WARN}; --vp-err:${VP_ERR};
          --vp-card:var(--card-background-color, #fff); --vp-muted:var(--secondary-text-color, #5b6470);
          --vp-soft:color-mix(in srgb, var(--primary-text-color, #1f2328) 5%, var(--vp-card));
          --vp-shadow:0 1px 2px rgba(31,35,40,.05), 0 6px 18px color-mix(in srgb, var(--vp-accent) 9%, transparent);
          background:color-mix(in srgb, var(--vp-accent) 4%, var(--primary-background-color, #f3f6fc)); }
  /* a theme that paints a page background behind every page (ha-panel-background): let it show */
  :host([theme-background]) { background:transparent; }
  * { box-sizing:border-box; }
  button { font:inherit; }
  ${VP_SCENE_STYLE}
  /* The top bar: what is behind over the whole width, the scene on the right, the ground, the title on the left */
  .banner { position:relative; height:90px; overflow:hidden; color:#0d2a45; container:vp-bar / inline-size; }
  .banner.night { color:#fff; }
  .vp-back, .vp-bscene { position:absolute; bottom:10px; height:80px; overflow:visible; pointer-events:none; }
  .vp-back { left:0; width:100%; } .vp-bscene { right:8px; width:min(500px, calc(100% - 392px)); }
  .htext { position:absolute; left:8px; top:0; bottom:10px; right:calc(min(500px, 100% - 392px) + 12px); display:flex; align-items:center; gap:12px; min-width:0; }
  .htext ha-menu-button { flex:none; color:inherit; }
  .hicon { width:46px; height:46px; border-radius:50%; flex:none; display:grid; place-items:center; --c:#5c6b7c; color:color-mix(in srgb, var(--c) 88%, #0d2a45);
           background:#fff; box-shadow:0 2px 8px color-mix(in srgb, var(--vp-accent) 20%, transparent); }
  .night .hicon { color:color-mix(in srgb, var(--c) 45%, #fff); background:rgba(255,255,255,.14); box-shadow:inset 0 0 0 1px rgba(255,255,255,.2); }
  .hicon svg { width:24px; height:24px; }
  .tt { min-width:0; display:flex; flex-direction:column; gap:2px; }
  .trow { display:flex; align-items:center; gap:8px; min-width:0; }
  .htitle { font-size:21px; font-weight:800; letter-spacing:-.01em; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .hsub { font-size:13px; color:#3b5b78; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .night .hsub { color:rgba(255,255,255,.78); }
  .hrow { display:flex; align-items:center; gap:8px; min-width:0; } .hsub { min-width:0; }
  .halert { --c:var(--vp-warn); display:inline-flex; align-items:center; gap:4px; flex:none; padding:1px 8px 1px 5px; border-radius:999px; font-size:11.5px; line-height:15px;
            font-weight:700; white-space:nowrap; background:#fff; color:color-mix(in srgb, var(--c) 70%, #0d2a45); }
  .halert svg { width:13px; height:13px; }
  .night .halert { background:color-mix(in srgb, var(--c) 30%, rgba(8,18,38,.55)); color:color-mix(in srgb, var(--c) 35%, #fff); }
  .pill { --c:#6b7a89; display:inline-flex; align-items:center; gap:5px; flex:none; padding:3px 10px; border-radius:999px; font-size:12px; font-weight:700;
          background:#fff; color:color-mix(in srgb, var(--c) 70%, #0d2a45); box-shadow:0 1px 4px rgba(31,35,40,.1); }
  .night .pill { background:color-mix(in srgb, var(--c) 30%, rgba(8,18,38,.55)); color:color-mix(in srgb, var(--c) 35%, #fff); box-shadow:none; }
  .pill .dot { width:7px; height:7px; border-radius:50%; background:var(--c); }
  .pill.ok, .hicon.ok { --c:var(--vp-ok); } .pill.warn, .hicon.warn { --c:var(--vp-warn); } .pill.err, .hicon.err { --c:var(--vp-err); } .pill.info, .hicon.info { --c:var(--vp-accent); }
  /* No room for a long line and the alert's text: its icon alone */
  @container vp-bar (max-width: 1160px) { .halert.short { padding:2px 4px; } .halert.short > span { display:none; } }
  @container vp-bar (max-width: 640px) { .vp-bscene { display:none; } .htext { right:8px; } }
  @container vp-bar (max-width: 520px) { .hsub { display:none; } .halert.short { padding:1px 8px 1px 5px; } .halert.short > span { display:inline; } }
  /* Tabs under the bar: grey text without an outline, the active one in the accent, underlined */
  .tabs { display:flex; gap:6px; padding:10px 16px; overflow-x:auto; scrollbar-width:none; background:var(--vp-card);
          border-bottom:1px solid var(--divider-color, rgba(0,0,0,.08)); position:sticky; top:0; z-index:2; }
  .tab { border:0; border-radius:0; padding:8px 14px; font-size:13.5px; cursor:pointer; white-space:nowrap; background:transparent; color:var(--vp-muted); }
  .tab:hover { color:var(--primary-text-color); }
  .tab.active { color:color-mix(in srgb, var(--vp-accent) 80%, var(--primary-text-color)); font-weight:700; box-shadow:inset 0 -2px 0 var(--vp-accent); }
  .tab:focus-visible, .btn:focus-visible, input:focus-visible, select:focus-visible { outline:2px solid var(--vp-accent); outline-offset:1px; }
  main { max-width:1200px; margin:0 auto; padding:18px 16px 32px; display:flex; flex-direction:column; gap:16px; }
  .grid2 { display:grid; grid-template-columns:minmax(0,1.55fr) minmax(0,1fr); gap:16px; align-items:start; }
  .col { display:flex; flex-direction:column; gap:16px; min-width:0; }
  .cards { display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:16px; }
  @media (max-width: 860px) { .grid2 { grid-template-columns:minmax(0,1fr); } }
  .c { background:var(--vp-card); border-radius:20px; padding:16px; box-shadow:var(--vp-shadow); min-width:0; display:flex; flex-direction:column; gap:12px; }
  .h { display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; }
  .h b { font-size:15px; } .h span { font-size:12px; color:var(--vp-muted); }
  .h span.good { color:var(--vp-ok); } .h span.warn { color:var(--vp-warn); } .h span.err { color:var(--vp-err); }
  .t { background:var(--vp-soft); border-radius:10px; padding:9px 12px; font-size:13px; }
  .r { display:flex; justify-content:space-between; align-items:center; gap:10px; }
  .m { color:var(--vp-muted); } .s { font-size:12px; }
  .note { font-size:14px; color:var(--vp-muted); }
  .good { color:var(--vp-ok); } .warn { color:var(--vp-warn); } .err { color:var(--vp-err); }
  .big { font-size:34px; font-weight:800; letter-spacing:-.02em; line-height:1; }
  .mid { font-size:22px; font-weight:800; letter-spacing:-.02em; }
  .bar { height:8px; border-radius:4px; background:color-mix(in srgb, var(--primary-text-color) 9%, transparent); overflow:hidden; position:relative; }
  .bar > i { display:block; height:100%; border-radius:4px; background:var(--vp-accent); }
  .bar.thick { height:12px; border-radius:6px; } .bar.thick > i { border-radius:6px; }
  .bar .mark { position:absolute; top:-4px; bottom:-4px; width:2px; background:var(--primary-text-color); }
  .minis { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:8px; }
  .mini { background:var(--vp-soft); border-radius:10px; padding:8px 10px; font-size:12px; min-width:0; }
  .mini b { display:block; font-size:13.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  /* A vehicle tile: the roadside scene on top, then its name, status and figures */
  .veh { padding:10px 10px 16px; }
  .scene { position:relative; height:104px; border-radius:14px; overflow:hidden; background:linear-gradient(180deg, #dcebfa, #eaf3fc); }
  .scene.night { background:linear-gradient(180deg, #13284a, #1b3358); }
  .vp-tscene { position:absolute; right:0; bottom:0; height:100%; width:100%; }
  .vrow { display:flex; align-items:center; gap:10px; padding:0 6px; }
  .vrow .n { font-size:16px; font-weight:700; } .vrow .st { font-size:12.5px; font-weight:600; }
  .vrow .dot { width:10px; height:10px; border-radius:50%; margin-left:auto; flex:none; }
  .vbody { padding:0 6px; display:flex; flex-direction:column; gap:12px; }
  .acts { display:flex; flex-wrap:wrap; gap:8px; }
  /* No filled button (ha-* charter): an outline on a see-through face, a light accent face when hovered; the main
     action of a block (.accent) has an accent outline and text, a risky one (.err) the same in red. */
  .btn { box-sizing:border-box; border:1px solid color-mix(in srgb, var(--primary-text-color, #212121) 18%, transparent); border-radius:18px; background:transparent; color:var(--primary-text-color);
         padding:6px 14px; min-height:34px; font-size:13px; font-weight:500; cursor:pointer; }
  .btn:hover { background:color-mix(in srgb, var(--vp-accent) 8%, transparent); border-color:color-mix(in srgb, var(--vp-accent) 40%, transparent); }
  .btn.accent { color:color-mix(in srgb, var(--vp-accent) 40%, var(--primary-text-color)); border-color:color-mix(in srgb, var(--vp-accent) 60%, transparent); }
  .btn.done { color:color-mix(in srgb, var(--vp-ok) 40%, var(--primary-text-color)); border-color:color-mix(in srgb, var(--vp-ok) 60%, transparent); }
  /* Bars of a chart: the last one in the accent, a peak in amber */
  .chart { display:flex; align-items:flex-end; gap:8px; height:110px; }
  .chart > div { flex:1; border-radius:6px 6px 2px 2px; background:color-mix(in srgb, var(--vp-accent) 22%, var(--vp-card)); min-height:3px; }
  .chart > div.now { background:var(--vp-accent); } .chart > div.peak { background:var(--vp-warn); opacity:.85; } .chart > div.none { background:var(--vp-soft); }
  /* The month before in place of the current one (trips for administrators only) */
  .chart > div.ghost { box-sizing:border-box; background:none; border:1.5px dashed var(--vp-accent); border-bottom:0; }
  .mini.ghost { background:none; outline:1.5px dashed color-mix(in srgb, var(--vp-accent) 45%, transparent); outline-offset:-1.5px; }
  .axis { display:flex; gap:8px; font-size:11px; color:var(--vp-muted); } .axis > span { flex:1; text-align:center; }
  .tyres { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th { text-align:left; font-size:11.5px; color:var(--vp-muted); font-weight:600; text-transform:uppercase; letter-spacing:.04em; padding:8px 10px; border-bottom:1px solid var(--divider-color, rgba(0,0,0,.1)); }
  td { padding:9px 10px; border-bottom:1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
  tr.best td { background:color-mix(in srgb, var(--vp-ok) 9%, transparent); }
  /* Settings */
  .form { display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:12px; }
  label.f { display:flex; flex-direction:column; gap:4px; font-size:12.5px; color:var(--vp-muted); }
  label.f input, label.f select { font:inherit; font-size:14px; color:var(--primary-text-color); background:var(--vp-soft); border:1px solid var(--divider-color, rgba(0,0,0,.12));
           border-radius:10px; padding:8px 10px; min-height:38px; }
  /* Chips of a tile, the plate, the pulsing dot of a car being driven */
  .chips { display:flex; flex-wrap:wrap; gap:6px; }
  .chip { --c:var(--vp-muted); display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:600;
          color:color-mix(in srgb, var(--c) 85%, var(--primary-text-color)); background:color-mix(in srgb, var(--c) 11%, transparent); }
  .chip.ok { --c:var(--vp-ok); } .chip.warn { --c:var(--vp-warn); } .chip.err { --c:var(--vp-err); } .chip.info { --c:var(--vp-accent); }
  .pulse { width:8px; height:8px; border-radius:50%; background:var(--vp-ok); box-shadow:0 0 0 0 color-mix(in srgb, var(--vp-ok) 60%, transparent); animation:vp-pulse 1.6s infinite; }
  @keyframes vp-pulse { 70% { box-shadow:0 0 0 7px transparent; } 100% { box-shadow:0 0 0 0 transparent; } }
  @media (prefers-reduced-motion: reduce) { .pulse { animation:none; } }
  .vrow .n { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .plate { height:26px; width:auto; max-width:48%; flex:none; display:block; filter:drop-shadow(0 1px 1px rgba(0,0,0,.25)); }
  .minis.two { grid-template-columns:repeat(2, minmax(0,1fr)); }
  .minis.six { grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); }
  .mini > span.m { display:block; } .mini b + span.m { font-size:11.5px; margin-top:2px; }
  .mini .good { color:var(--vp-ok); }
  /* Lists of lines: what to check, trips, refuels, stations, maintenance */
  .list { display:flex; flex-direction:column; gap:8px; }
  .item { --c:var(--vp-accent); display:flex; align-items:center; gap:10px; padding:9px 12px; border-radius:10px; background:var(--vp-soft); font-size:13px; min-width:0; }
  .item .dot { width:9px; height:9px; border-radius:50%; flex:none; background:var(--c); }
  .item .txt { flex:1; min-width:0; } .item .txt .sub { display:block; font-size:12px; color:var(--vp-muted); }
  .item.err { --c:var(--vp-err); background:color-mix(in srgb, var(--vp-err) 9%, var(--vp-card)); } .item.err .txt > b:first-child { color:var(--vp-err); }
  .item.warn { --c:var(--vp-warn); background:color-mix(in srgb, var(--vp-warn) 10%, var(--vp-card)); } .item.warn .txt > b:first-child { color:var(--vp-warn); }
  .item.good { --c:var(--vp-ok); } .item.good .txt > b:first-child { color:var(--vp-ok); }
  .item.best { background:color-mix(in srgb, var(--vp-ok) 10%, var(--vp-card)); }
  .item .btn { flex:none; }
  .cap { font-size:11.5px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:var(--vp-muted); }
  .tag { --c:var(--vp-muted); padding:3px 10px; border-radius:999px; font-size:12px !important; font-weight:700; color:color-mix(in srgb, var(--c) 85%, var(--primary-text-color)) !important;
         background:color-mix(in srgb, var(--c) 13%, transparent); white-space:nowrap; }
  .tag.ok { --c:var(--vp-ok); } .tag.warn { --c:var(--vp-warn); } .tag.err { --c:var(--vp-err); }
  /* A segmented switch (vehicle, fuel, chart metric) and the charger's options */
  .seg, .opts { display:inline-flex; flex-wrap:wrap; gap:4px; align-items:center; }
  .seg button, .opts button { box-sizing:border-box; border:1px solid transparent; border-radius:999px; background:transparent; color:var(--vp-muted); padding:4px 11px; font-size:12.5px; font-weight:600; cursor:pointer; min-height:30px; }
  .seg button:hover, .opts button:hover { color:var(--primary-text-color); }
  /* The chosen option: an accent outline and text, no filled face. */
  .seg button.on, .opts button.on { color:color-mix(in srgb, var(--vp-accent) 40%, var(--primary-text-color)); border-color:color-mix(in srgb, var(--vp-accent) 60%, transparent); }
  main > .seg { align-self:flex-start; }
  .opts { background:var(--vp-soft); border-radius:999px; padding:2px; } .opts b { padding:0 8px; font-size:13px; }
  /* Stations: the brand's logo (or its initial), the 30-day line */
  .logo { width:32px; height:32px; border-radius:9px; flex:none; display:grid; place-items:center; object-fit:contain; background:#fff; color:var(--vp-accent);
          font-weight:800; box-shadow:inset 0 0 0 1px var(--divider-color, rgba(0,0,0,.1)); }
  img.logo { padding:4px; } img.logo.own { padding:0; } img.logo.dark { background:#1f2a37; }
  .spark { width:90px; height:24px; flex:none; } .spark polyline { fill:none; stroke:var(--vp-muted); stroke-width:1.6; stroke-linejoin:round; }
  .spark.down polyline { stroke:var(--vp-ok); }
  .station .price { white-space:nowrap; }
  @media (max-width: 600px) { .spark { display:none; } }
  /* Tyres around a car seen from above */
  .tyremap { display:grid; grid-template-columns:minmax(0,1fr) 64px minmax(0,1fr); grid-template-rows:auto auto; gap:12px 14px; align-items:center; }
  .tyremap .topcar { grid-column:2; grid-row:1 / span 2; width:64px; height:128px; }
  .tyremap > :nth-child(1) { grid-column:1; grid-row:1; } .tyremap > :nth-child(3) { grid-column:3; grid-row:1; }
  .tyremap > :nth-child(4) { grid-column:1; grid-row:2; } .tyremap > :nth-child(5) { grid-column:3; grid-row:2; }
  .topcar rect { fill:color-mix(in srgb, var(--vp-accent) 12%, var(--vp-card)); stroke:color-mix(in srgb, var(--vp-accent) 45%, transparent); stroke-width:2; }
  .topcar rect.glass { fill:color-mix(in srgb, var(--vp-accent) 25%, var(--vp-card)); stroke:none; }
  .t.low { background:color-mix(in srgb, var(--vp-warn) 12%, var(--vp-card)); color:var(--vp-warn); }
  /* The mileage against the lease contract */
  .lchart { width:100%; height:180px; display:block; }
  .lchart polyline { fill:none; stroke-width:2.5; vector-effect:non-scaling-stroke; stroke-linejoin:round; }
  .lchart .drive { stroke:var(--vp-accent); } .lchart .allow { stroke:var(--vp-muted); stroke-dasharray:6 5; opacity:.7; } .lchart .proj { stroke:var(--vp-warn); stroke-dasharray:4 4; }
  .legend { display:flex; gap:14px; flex-wrap:wrap; font-size:12px; color:var(--vp-muted); }
  .legend span { display:inline-flex; align-items:center; gap:5px; } .legend i { width:9px; height:9px; border-radius:50%; }
  .legend i.drive { background:var(--vp-accent); } .legend i.allow { background:var(--vp-muted); } .legend i.proj { background:var(--vp-warn); }
  .r.wrap { flex-wrap:wrap; }
  .pick { font:inherit; font-size:13px; color:var(--primary-text-color); background:var(--vp-soft); border:1px solid var(--divider-color, rgba(0,0,0,.12)); border-radius:10px; padding:5px 8px; min-height:32px; max-width:100%; }
  .vp-map { border-radius:14px; overflow:hidden; height:340px; } .vp-map.tall { height:clamp(340px, 62vh, 760px); } .vp-map.stations { height:400px; }
  /* The dialog asked before an action */
  .scrim { position:fixed; inset:0; background:rgba(10,18,30,.42); z-index:10; }
  /* At the top of the page, as the cards' popups, not centred. */
  .dialog { position:fixed; z-index:11; left:50%; top:24px; transform:translateX(-50%); width:min(420px, calc(100vw - 32px));
            max-height:calc(100vh - 48px); overflow:auto; box-sizing:border-box; background:var(--vp-card);
            border-radius:20px; padding:18px; box-shadow:0 18px 50px rgba(0,0,0,.28); display:flex; flex-direction:column; gap:12px; }
  .dialog .form { grid-template-columns:repeat(2, minmax(0,1fr)); }
  .acts.end { justify-content:flex-end; }
  .btn.err { color:color-mix(in srgb, var(--vp-err) 40%, var(--primary-text-color)); border-color:color-mix(in srgb, var(--vp-err) 60%, transparent); }
  .btn.err:hover { background:color-mix(in srgb, var(--vp-err) 8%, transparent); }
  a.btn { display:inline-flex; align-items:center; text-decoration:none; }
  label.f input[type="number"] { width:100%; }
  /* The price totem of the Fuel tab (from the Carburants France card) */
  .totemrow { display:flex; gap:16px; align-items:flex-start; }
  .totemrow .list { flex:1; min-width:0; }
  .totem { width:132px; flex:none; }
  .vp-tpole { fill:#5f6b7a; } .vp-tbase { fill:#8a96a3; }
  .vp-tbox { fill:#1d3a5e; } .vp-thead { fill:#e5484d; }
  .vp-tprix { font:700 4.4px sans-serif; fill:#fff; letter-spacing:.3px; }
  .vp-trow { fill:#0b0f14; }
  .vp-tlabel { font:3.3px sans-serif; fill:#cfd6de; }
  .vp-tprice { font:700 5px ui-monospace, Menlo, monospace; fill:#ffd65a; } .vp-tprice.none { fill:#8a96a3; }
  @media (max-width: 520px) { .totem { width:96px; } }
  label.check { display:flex; align-items:flex-start; gap:10px; font-size:13.5px; cursor:pointer; grid-column:span 2; }
  label.check input { width:18px; height:18px; margin:1px 0 0; accent-color:var(--vp-accent); flex:none; }
  label.check small { display:block; font-size:12px; color:var(--vp-muted); margin-top:2px; }
  @media (max-width: 600px) { label.check { grid-column:auto; } }
  label.cb { display:flex; align-items:center; gap:8px; align-self:center; font-size:12.5px; color:var(--vp-muted); cursor:pointer; }
  label.cb input { width:18px; height:18px; margin:0; accent-color:var(--vp-accent); flex:none; }
`;

// ── The overview and the settings ──
// Each view returns the HTML of its tab from a context: hass, the resolved vehicles, the settings, the history
// fetched for the charts, the language (lang) and its strings (t). The other tabs are in tabs.js.

const VP_ICON_CAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 16v-4l2-5h14l2 5v4Z"/><circle cx="7" cy="16" r="2"/><circle cx="17" cy="16" r="2"/></svg>';

const vpPct = (n) => Math.max(0, Math.min(100, n));
const vpBar = (pct, color, extra = "") => `<div class="bar ${extra}"><i style="width:${vpPct(pct).toFixed(1)}%;background:${color}"></i></div>`;

/** A chart of bars (values may be null): the last bar in the accent, the highest in amber when it stands out.
 * `ghost`: the last bar only stands in for a value not shown, dashed. */
const vpChart = (values, labels, ghost = false) => {
  const known = values.filter((v) => v != null);
  const max = Math.max(...known, 0) || 1;
  const peak = values.indexOf(Math.max(...known));
  const bars = values
    .map((v, i) => {
      if (v == null) return '<div class="none" style="height:3px"></div>';
      const cls = i === values.length - 1 ? (ghost ? "ghost" : "now") : i === peak && v > max * 0.98 && values.length > 2 ? "peak" : "";
      return `<div class="${cls}" style="height:${Math.max(3, (v / max) * 100).toFixed(1)}%"></div>`;
    })
    .join("");
  return `<div class="chart">${bars}</div>${labels ? `<div class="axis">${labels.map((l) => `<span>${vpEsc(l)}</span>`).join("")}</div>` : ""}`;
};

/** A link button to the directions to a point (only built from coordinates: always an https link). */
const vpDirLink = (ctx, lat, lon) => {
  const url = vpDirections(lat, lon);
  return url ? `<a class="btn" href="${vpEsc(url)}" target="_blank" rel="noopener noreferrer" data-stop>${vpEsc(ctx.t("directions"))}</a>` : "";
};

/** A money amount with the currency of Vehicle Consumption (or the euro). */
const vpMoney = (ctx, n, digits = 2, currency = "EUR") => {
  if (n == null || !Number.isFinite(Number(n))) return "—";
  try {
    return new Intl.NumberFormat(ctx.lang, { style: "currency", currency: currency || "EUR", maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);
  } catch {
    return `${vpFmt(n, ctx.lang, digits)} €`;
  }
};

/** The label of a vehicle's button: its friendly name without the device's name in front. */
const vpButtonLabel = (ctx, v, id) => {
  const d = ctx.hass.devices?.[v.id];
  return vpName(ctx.hass, id, d?.name_by_user || d?.name).replace(/^./, (c) => c.toUpperCase());
};

/** A tile's status chips: lock, place and last update, driving, outside temperature, doors, charging. */
const vpChips = (ctx, v) => {
  const { hass, t, lang } = ctx;
  const chips = [];
  const locked = vpLocked(hass, v);
  if (locked != null) chips.push(`<span class="chip ${locked ? "ok" : "warn"}">${vpEsc(t(locked ? "locked" : "unlocked"))}</span>`);
  const card = vpCard(hass, v);
  if (vpDriving(hass, v))
    chips.push(`<span class="chip info"><span class="pulse"></span>${vpEsc(t("driving"))}${card?.trip?.distance != null && !ctx.hideTrips ? ` · ${vpFmt(card.trip.distance, lang)} km` : ""}</span>`);
  const where = vpWhere(hass, v);
  const last = hass.states[v.ent.location_last_activity]?.state || hass.states[v.ent.location]?.last_updated;
  if (where) chips.push(`<span class="chip">${vpEsc([where.home ? t("at_home") : where.zone || t("away"), last ? vpRelative(last, lang, ctx.now) : ""].filter(Boolean).join(" · "))}</span>`);
  const temp = vpNum(hass.states[v.ent.outside_temperature]);
  if (temp != null) chips.push(`<span class="chip">${vpEsc(t("outside", { v: `${vpFmt(temp, lang)} ${hass.states[v.ent.outside_temperature].attributes?.unit_of_measurement || "°C"}` }))}</span>`);
  const doors = hass.states[v.ent.doors]?.state;
  if (doors === "on" || doors === "off") chips.push(`<span class="chip ${doors === "on" ? "warn" : ""}">${vpEsc(t(doors === "on" ? "doors_open" : "doors_closed"))}</span>`);
  if (hass.states[v.ent.charging]?.state === "on") {
    const kw = hass.states[v.ent.charge_power] ? vpState(hass, v.ent.charge_power) : "";
    chips.push(`<span class="chip ok">${vpEsc([t("charging"), kw].filter(Boolean).join(" · "))}</span>`);
  } else if (hass.states[v.ent.plugged_in]?.state === "on") chips.push(`<span class="chip ok">${vpEsc(t("plugged"))}</span>`);
  return chips.length ? `<div class="chips">${chips.join("")}</div>` : "";
};

/** A vehicle tile of the overview: its scene, name and plate, chips, range and gauge, figures and buttons. */
const vpVehicleTile = (ctx, v) => {
  const { hass, t, lang } = ctx;
  if (v.missing) return `<div class="c"><div class="note err">${vpEsc(t("vehicle_missing"))}</div></div>`;
  const st = vpStatus(hass, v, ctx.settings.low_range);
  const range = vpRange(hass, v);
  const level = vpLevel(hass, v);
  const mileage = vpKm(hass.states[v.ent.mileage]);
  const low = st.key === "low_range";
  const data = vpFuelData(hass);
  const fuel = vpCarFuel(hass, v, data);
  const cheapest = vpCheapestFor(data, fuel, ctx.now);
  const best = fuel ? (vpBest(hass, fuel).price ?? cheapest?.price ?? null) : null;
  const tank = Number(v.cfg.tank_l);
  const full = level?.kind === "fuel" && tank > 0 && best != null ? (tank * (100 - level.pct) * best) / 100 : null;
  const minis = [`<div class="mini"><span class="m">${vpEsc(t("mileage"))}</span><b>${mileage != null ? `${vpFmt(mileage, lang)} km` : "—"}</b></div>`];
  if (level)
    minis.push(
      `<div class="mini"><span class="m">${vpEsc(t(level.kind === "fuel" ? "fuel_level" : "battery"))}</span><b class="${level.pct < 20 ? "warn" : ""}">${vpFmt(level.pct, lang)} %</b>${full != null ? `<span class="m">${vpEsc(t("full_cost", { v: vpMoney(ctx, full, 0) }))}</span>` : ""}</div>`,
    );
  if (v.data?.left) {
    const pct = v.data.percent ? `${vpFmt(vpNum(hass.states[v.data.percent]), lang)} %` : "";
    const exp = Date.parse(hass.states[v.data.expiry]?.state || "");
    const renews = Number.isFinite(exp) ? t("renews", { d: new Intl.DateTimeFormat(lang, { month: "short", day: "numeric" }).format(exp) }) : "";
    minis.push(`<div class="mini"><span class="m">${vpEsc(t("data_plan"))}</span><b>${vpEsc(vpState(hass, v.data.left))}</b>${pct || renews ? `<span class="m">${vpEsc([pct, renews].filter(Boolean).join(" · "))}</span>` : ""}</div>`);
  }
  const lockState = hass.states[v.ent.lock]?.state;
  const acts = [];
  if (lockState === "unlocked") acts.push(`<button class="btn err" data-act="lock" data-id="${vpEsc(v.ent.lock)}" data-v="${vpEsc(v.id)}">${vpEsc(t("lock"))}</button>`);
  else if (lockState === "locked") acts.push(`<button class="btn" data-act="unlock" data-id="${vpEsc(v.ent.lock)}" data-v="${vpEsc(v.id)}">${vpEsc(t("unlock"))}</button>`);
  for (const id of v.buttons) {
    const label = vpButtonLabel(ctx, v, id);
    acts.push(`<button class="btn accent" data-act="press" data-id="${vpEsc(id)}" data-v="${vpEsc(v.id)}" data-label="${vpEsc(label)}">${vpEsc(ctx.pressed === id ? t("pressed") : label)}</button>`);
  }
  acts.push(...vpExtras(ctx,v));
  return `<div class="c veh" data-vehicle="${vpEsc(v.id)}">
    <div class="scene ${ctx.night ? "night" : ""}">${vpTileScene(vpPictureUrl(hass, v.picture), `${ctx.uid}-${vpEsc(v.id)}`)}</div>
    <div class="vrow">${vpLogo(hass,v)}<div class="n" ${vpGesture(v)}>${vpEsc(v.name)}</div>${v.plate ? vpPlateSvg(v.plate, v.cfg.plate_department, v.cfg.plate_country, v.cfg.plate_ev) : ""}</div>
    <div class="vbody">
      ${v.cfg.style === "compact" ? "" : vpChips(ctx, v)}
      ${range != null ? `<div class="r" style="justify-content:flex-start;align-items:baseline;gap:6px"><span class="big">${vpFmt(range, lang)}</span><span class="m">${vpEsc(t("range"))}</span></div>` : ""}
      ${vpGauges(ctx,v)}
      ${low ? `<div class="s warn">${vpEsc([t("low_range"), cheapest ? t("cheapest_at", { v: `${vpFmt(cheapest.price, lang, 3)} €/L`, d: cheapest.distance != null ? `${vpFmt(cheapest.distance, lang, 1)} km` : cheapest.name }) : ""].filter(Boolean).join(" · "))}</div>` : ""}
      <div class="minis two">${minis.join("")}</div>
      ${vpServices(ctx,v)}${v.cfg.style !== "hide" && acts.length ? `<div class="acts">${acts.join("")}</div>` : ""}
    </div>
  </div>`;
};

/** One line of the list of what to check, with its action. */
const vpCheckRow = (ctx, c) => {
  const { t, lang } = ctx;
  let text = "";
  let act = "";
  if (c.kind === "maintenance") {
    const i = c.item;
    const when = i.status === "overdue" ? t("overdue") : i.days_left != null ? t("in_days", { n: i.days_left }) : i.percent != null ? `${i.percent} %` : t("soon");
    text = `<b>${vpEsc(i.device && i.short ? i.short : i.name)}</b>${i.device ? ` · ${vpEsc(i.device)}` : ""} · ${vpEsc(when)}`;
    if (vpCanDone(i)) act = `<button class="btn accent" data-act="done" data-id="${vpEsc(i.id)}" data-label="${vpEsc(i.name)}">${vpEsc(t("done"))}</button>`;
  } else if (c.kind === "range") {
    const s = c.station;
    text = `<b>${vpEsc(c.v.name)}</b> · ${vpEsc(t("km_left", { n: vpFmt(c.range, lang) }))}${s ? ` · ${vpEsc(t("station_at", { s: s.name, v: `${vpFmt(s.price, lang, 3)} €/L` }))}` : ""}`;
    if (s) act = vpDirLink(ctx, s.lat, s.lon);
  } else if (c.kind === "unlocked") {
    text = `<b>${vpEsc(c.v.name)}</b> · ${vpEsc(t("unlocked"))}`;
    if (c.v.ent.lock) act = `<button class="btn err" data-act="lock" data-id="${vpEsc(c.v.ent.lock)}" data-v="${vpEsc(c.v.id)}">${vpEsc(t("lock"))}</button>`;
  } else if (c.kind === "tyre") {
    text = `<b>${vpEsc(c.v.name)}</b> · ${vpEsc(t("tyre_low", { tyre: c.tyre.key ? t(c.tyre.key) : t("tyres"), v: `${vpFmt(c.tyre.bar, lang, 1)} bar` }))}`;
    act = `<button class="btn" data-tab="maintenance">${vpEsc(t("tab_maintenance"))}</button>`;
  } else if (c.kind === "lease") {
    text = `<b>${vpEsc(c.v.name)}</b> · ${vpEsc(t("lease_above", { n: vpFmt(c.lease.balance, lang) }))}`;
    act = `<button class="btn" data-tab="lease">${vpEsc(t("tab_lease"))}</button>`;
  } else if (c.kind === "service") {
    text = `<b>${vpEsc(c.v.name)}</b> · ${vpEsc(c.service.overdue ? t("service_overdue", { n: vpFmt(-c.service.left, lang) }) : t("service_in", { n: vpFmt(c.service.left, lang) }))}`;
    act = `<button class="btn accent" data-act="log" data-v="${vpEsc(c.v.id)}">${vpEsc(t("log"))}</button>`;
  }
  return `<div class="item ${c.tone}"><span class="dot"></span><span class="txt">${text}</span>${act}</div>`;
};

/** What to check, with its actions; a quiet line when there is nothing. */
const vpChecksCard = (ctx) => {
  const list = vpChecks(ctx.hass, ctx.vehicles, ctx.settings, ctx.now);
  return `<div class="c"><div class="h"><b>${vpEsc(ctx.t("to_check"))}</b><span>${list.length || ""}</span></div>
    ${list.length ? `<div class="list">${list.map((c) => vpCheckRow(ctx, c)).join("")}</div>` : `<div class="note good">${vpEsc(ctx.t("all_good"))}</div>`}</div>`;
};

/** A trip as a line: when, distance, then its duration, consumption and cost. */
const vpTripRow = (ctx, trip, withCar) => {
  const { t, lang } = ctx;
  const start = Date.parse(trip.start);
  const end = trip.end ? Date.parse(trip.end) : ctx.now;
  const minutes = Math.max(1, Math.round((end - start) / 60000));
  const dur = minutes >= 60 ? `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}` : `${minutes} min`;
  const day = new Date(start);
  const today = new Date(ctx.now);
  const yesterday = new Date(ctx.now - 86400000);
  const time = new Intl.DateTimeFormat(lang, { hour: "2-digit", minute: "2-digit" }).format(day);
  const same = (a, b) => a.toDateString() === b.toDateString();
  const when = trip.live ? t("now") : same(day, today) ? `${t("today")} ${time}` : same(day, yesterday) ? `${t("yesterday")} ${time}` : `${new Intl.DateTimeFormat(lang, { weekday: "short", day: "numeric" }).format(day)} ${time}`;
  const card = vpCard(ctx.hass, trip.vehicle);
  const energy = vpUsesEnergy(card, trip);
  const cons = energy ? trip.energy_consumption : trip.fuel_consumption;
  const unit = energy ? "kWh/100 km" : "L/100 km";
  const sub = [trip.live ? t("driving") : "", dur, cons != null ? `${vpFmt(cons, lang, 1)} ${unit}` : ""].filter(Boolean).join(" · ");
  const currency = card?.currency;
  return `<div class="item ${trip.live ? "info" : ""}">${withCar ? '<span class="dot"></span>' : ""}<span class="txt">${withCar ? `<b>${vpEsc(trip.vehicle.name)}</b> · ` : ""}<b>${vpEsc(when)}</b> · ${vpFmt(trip.distance, lang, trip.distance < 10 ? 1 : 0)} km<span class="sub">${vpEsc(sub)}</span></span><b>${trip.live || trip.cost == null ? "—" : vpEsc(vpMoney(ctx, trip.cost, 2, currency))}</b></div>`;
};

/** The last 7 days of every car (distance, spending, average) and the last trips: nothing when the trips are hidden,
 * a week of one trip telling that trip. */
const vpWeekCard = (ctx) => {
  if (ctx.hideTrips) return "";
  const { t, lang } = ctx;
  const week = vpWeek(ctx.hass, ctx.vehicles, ctx.now);
  const trips = vpAllTrips(ctx.hass, ctx.vehicles).slice(0, 4);
  if (!week && !trips.length) return "";
  const many = ctx.vehicles.filter((v) => vpCard(ctx.hass, v)).length > 1;
  return `<div class="c"><div class="h"><b>${vpEsc(t("last_7_days"))}</b><span>${many ? vpEsc(t("all_cars")) : ""}</span></div>
    ${week ? `<div class="minis"><div class="mini"><span class="m">${vpEsc(t("driven"))}</span><b>${vpFmt(week.distance, lang)} km</b></div><div class="mini"><span class="m">${vpEsc(t("spent"))}</span><b>${vpEsc(vpMoney(ctx, week.cost, 0))}</b></div><div class="mini"><span class="m">${vpEsc(t("average"))}</span><b>${week.average != null ? `${vpFmt(week.average, lang, 1)} ${week.unit}` : "—"}</b></div></div>` : ""}
    ${trips.length ? `<div class="cap">${vpEsc(t("last_trips"))}</div><div class="list">${trips.map((tr) => vpTripRow(ctx, tr, true)).join("")}</div>` : ""}</div>`;
};

/** Where the cars are: the map (VpCarMap, put there by the panel), then each car's place and directions. */
const vpMapCard = (ctx, withMap = true) => {
  const { hass, t, lang } = ctx;
  const cars = ctx.vehicles.filter((v) => !v.missing && hass.states[v.ent.location]);
  if (!cars.length) return "";
  const rows = cars
    .map((v) => {
      const s = hass.states[v.ent.location];
      const where = vpWhere(hass, v);
      const lat = Number(s.attributes?.latitude);
      const lon = Number(s.attributes?.longitude);
      const range = vpRange(hass, v);
      return `<div class="item"><span class="txt"><b>${vpEsc(v.name)}</b> · ${vpEsc(where ? (where.home ? t("at_home") : where.zone || t("away")) : "—")}<span class="sub">${vpEsc([range != null ? `${vpFmt(range, lang)} km` : "", vpRelative(s.last_updated, lang, ctx.now)].filter(Boolean).join(" · "))}</span></span>${where?.home ? "" : vpDirLink(ctx, lat, lon)}</div>`;
    })
    .join("");
  return `<div class="c"><div class="h"><b>${vpEsc(t("where_cars"))}</b></div>${withMap ? '<div class="vp-map"></div>' : ""}<div class="list">${rows}</div></div>`;
};

const vpOverview = (ctx) => {
  const vs = ctx.vehicles;
  const tiles = `<div class="cards" style="grid-template-columns:repeat(auto-fill, minmax(${vs.length > 1 ? 290 : 400}px, 1fr))">${vs.map((v) => vpVehicleTile(ctx, v)).join("")}</div>`;
  return `<div class="grid2"><div class="col">${tiles}${vpMapCard(ctx)}</div><div class="col">${vpChecksCard(ctx)}${vpWeekCard(ctx)}</div></div>`;
};

const vpOptions = (list, current, autoLabel) =>
  `<option value="">${vpEsc(autoLabel)}</option>${list.map(([value, label]) => `<option value="${vpEsc(value)}" ${value === current ? "selected" : ""}>${vpEsc(label)}</option>`).join("")}`;

/** The Settings tab: each vehicle's name, plate, lease, tank and optional devices, and the low range alert. */
const vpSettingsTab = (ctx) => {
  const { hass, t } = ctx;
  if (!hass.user?.is_admin) return `<div class="c"><div class="note">${vpEsc(t("admin_only"))}</div></div>`;
  const devicesOf = (test) =>
    Object.values(hass.devices || {})
      .filter((d) => Object.values(hass.entities || {}).some((e) => e.device_id === d.id && test(e)))
      .map((d) => [d.id, d.name_by_user || d.name || d.id]);
  const images = Object.keys(hass.states)
    .filter((id) => id.startsWith("image.") || hass.states[id].attributes?.entity_picture)
    .map((id) => [id, hass.states[id].attributes?.friendly_name || id]);
  const field = (v, key, label, type = "number", extra = "") =>
    `<label class="f">${vpEsc(t(label))}<input type="${type}" ${type === "number" ? 'min="0" inputmode="decimal"' : ""} ${extra} data-v="${vpEsc(v.id)}" data-k="${key}" value="${vpEsc(v.cfg[key] ?? "")}"></label>`;
  const select = (v, key, label, list) => `<label class="f">${vpEsc(t(label))}<select data-v="${vpEsc(v.id)}" data-k="${key}">${vpOptions(list, v.cfg[key], t("s_auto"))}</select></label>`;
  const check = (v, key, label) => `<label class="cb"><input type="checkbox" data-v="${vpEsc(v.id)}" data-k="${key}"${v.cfg[key] ? " checked" : ""}><span>${vpEsc(t(label))}</span></label>`;
  // A home charger: a device with an entity of an EV charger integration, or any device with a charging sensor
  const chargers = devicesOf((e) => /charg|wallbox|easee|zaptec|ocpp|go_e|tesla_wall|ohme|myenergi|alfen|peblar/.test(`${e.platform} ${e.translation_key || ""}`));
  const choices = (domain, dc) => Object.entries(hass.states)
    .filter(([id, state]) => id.startsWith(domain + ".") && (!dc || dc.includes(state.attributes?.device_class)))
    .map(([id, state]) => [id, state.attributes?.friendly_name || id]);
  const forms = ctx.vehicles
    .map(
      (v) => `<div class="c"><div class="h"><b>${vpEsc(v.missing ? v.id : v.name)}</b><span>${vpEsc(v.model || "")}</span></div><div class="form">
      ${field(v, "name", "s_name", "text")}${field(v, "plate", "s_plate", "text", 'maxlength="12" autocapitalize="characters"')}${field(v, "plate_department", "s_plate_department", "text", 'maxlength="3" autocapitalize="characters"')}${select(v, "plate_country", "s_plate_country", VP_COUNTRY_OPTIONS)}${check(v, "plate_ev", "s_plate_ev")}
      ${field(v, "lease_km", "s_lease_km")}${field(v, "lease_months", "s_lease_months")}
      ${field(v, "lease_start", "s_lease_start", "date")}
      ${field(v, "lease_start_km", "s_lease_start_km")}${field(v, "extra_km_price", "s_extra_km", "number", 'step="0.01"')}${field(v, "tank_l", "s_tank")}
      ${select(v, "picture_entity", "s_picture", images)}
      ${select(v, "consumption_device", "s_consumption", devicesOf((e) => e.platform === "vehicle_consumption"))}
      ${select(v, "data_device", "s_data", devicesOf((e) => e.platform === "orange_internet_on_the_move"))}
      ${select(v, "charger_device", "s_charger", chargers)}
      ${field(v,"tyre_limit","s_limit","number",'step="0.1" placeholder="1.9"')}
      ${select(v,"style","s_style",[["compact",t("compact")],["hide",t("s_hide")]])}
      ${field(v,"actions","s_actions","text")}${field(v,"tap","s_tap","text")}${field(v,"hold","s_hold","text")}
      </div><div class="cap">${vpEsc(t("tab_garage"))}</div><div class="form">
      ${select(v,"bay","s_bay",choices("binary_sensor"))}${select(v,"door","s_door",[...choices("cover"),...choices("binary_sensor",["garage_door","door","opening"])])}
      ${select(v,"light","s_light",choices("light"))}${select(v,"temp","s_temp",choices("sensor",["temperature"]))}
      ${select(v,"motion","s_motion",choices("binary_sensor",["motion","occupancy"]))}${select(v,"co","s_co",choices("sensor",["carbon_monoxide"]))}
      ${field(v,"co_limit","s_alert","number",'placeholder="35"')}
    </div></div>`,
    )
    .join("");
  return `<div class="h"><b>${vpEsc(t("settings_vehicles"))}</b></div>${forms}
    <div class="c"><div class="h"><b>${vpEsc(t("settings_general"))}</b></div><div class="form">
      <label class="f">${vpEsc(t("s_low_range"))}<input type="number" min="0" max="2000" data-g="low_range" value="${vpEsc(ctx.settings.low_range)}"></label>
      <label class="f">${vpEsc(t("phone_header"))}<select data-g="phone_header">${["normal", "tall"].map((k) => `<option value="${k}"${k === (ctx.settings.phone_header || "normal") ? " selected" : ""}>${vpEsc(t(`phone_${k}`))}</option>`).join("")}</select></label>
      <label class="check"><input type="checkbox" data-g="location_admins_only" ${ctx.settings.location_admins_only ? "checked" : ""}><span>${vpEsc(t("s_location_admins"))}<small>${vpEsc(t("s_location_admins_hint"))}</small></span></label>
      <label class="check"><input type="checkbox" data-g="trips_admins_only" ${ctx.settings.trips_admins_only ? "checked" : ""}><span>${vpEsc(t("s_trips_admins"))}<small>${vpEsc(t("s_trips_admins_hint"))}</small></span></label></div>
      <div class="note">${vpEsc(t("pick_vehicles"))}</div>
      <div class="acts"><button class="btn accent" data-save>${vpEsc(ctx.saveState ? t(ctx.saveState) : t("save"))}</button></div></div>`;
};

/** The header's status: unlocked first, then low range, then all locked; the worst tone for the pill. */
const vpHeadStatus = (ctx) => {
  const { hass, t } = ctx;
  const vs = ctx.vehicles.filter((v) => !v.missing);
  const unlocked = vs.filter((v) => vpLocked(hass, v) === false).length;
  if (unlocked) return { tone: "warn", text: vs.length > 1 ? t("unlocked_count", { n: unlocked }) : t("unlocked") };
  if (vs.some((v) => vpStatus(hass, v, ctx.settings.low_range).key === "low_range")) return { tone: "warn", text: t("low_range") };
  if (vs.some((v) => vpDriving(hass, v))) return { tone: "ok", text: t("driving") };
  if (vs.some((v) => hass.states[v.ent.charging]?.state === "on")) return { tone: "ok", text: t("charging") };
  if (vs.length && vs.every((v) => vpLocked(hass, v))) return { tone: "ok", text: t("all_locked") };
  return null;
};

// ── The stations of the Fuel tab's map ──
// What the map of the Carburants France card (carburants-france-map-card) says of a station, copied here as the
// repositories stay independent (change both by hand): its logo, the price on its pin, its opening and its details.

// The logos served by Carburants France (frontend/brands): file, then the names it stands for when they differ, in
// lower case without accents nor punctuation. A name of 4 letters or more also matches the start of a longer one.
const VP_BRAND_FILES =
  "total_access:totalaccess,totalenergiesaccess 8_a_huit:8ahuit,8a8,huitahuit avia agip aldi_nord:aldi atac auchan bp bricomarche carrefour " +
  "casino:casino,petitcasino colruyt cora costco dyneff elan elf eni esso fulli g20 geant_casino:geantcasino,geant gulf " +
  "hyper_u:hyperu,superu,uexpress,systemeu,marcheu,utile,u intermarche leader_price:leaderprice leclerc:eleclerc,leclerc lidl " +
  "match:match,supermarchematch maximarche migrol monoprix netto proxi renault roady rompetrol shell spar totalenergies:totalenergies,total vito weldom";
// The longest name first: "totalaccess" before "total"
const VP_BRANDS = VP_BRAND_FILES.split(" ")
  .flatMap((b) => {
    const [file, names] = b.split(":");
    return (names || file).split(",").map((name) => ({ name, file }));
  })
  .sort((a, b) => b.name.length - a.name.length);
// Logos that failed to load: their initials straight away the next time
const vpFailedLogos = new Set();

/** A station's logo: the one Carburants France ships for its brand or its name, else the one found on the web. */
export const vpStationLogo = (s) => {
  for (const text of [s.brand, s.station_name]) {
    const key = String(text || "").normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, "");
    const hit = key && VP_BRANDS.find((b) => key === b.name || (b.name.length >= 4 && key.startsWith(b.name)));
    // Total Access's logo is a tile of its own, Roady's is white
    if (hit) return { src: `/carburants_france_static/brands/${hit.file}.png`, cls: { total_access: "own", roady: "dark" }[hit.file] || "" };
  }
  return /^https:\/\//.test(String(s.logo || "")) ? { src: s.logo, cls: "" } : null;
};

const vpInitials = (name) => {
  const words = String(name || "").replace(/[^\p{L}\p{N} ]/gu, " ").trim().split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : (words[0] || "").slice(0, 2)).toUpperCase() || "⛽";
};

/** The colour behind a brand's initials, always the same one for a brand. */
const vpBrandColor = (name) => {
  const colors = ["#1565c0", "#2e7d32", "#c62828", "#6a1b9a", "#b45309", "#00838f", "#4e342e", "#283593"];
  return colors[[...String(name || "")].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0) % colors.length];
};

/** The badge of a fuel in its pump colour, with its EU identifier (EN 16942) unless its name says it. */
const vpFuelBadge = (f) => {
  const label = { gazole: "Gazole", sp95: "SP95", sp98: "SP98", e10: "SP95", e85: "E85", gplc: "GPLc" }[f.key];
  if (!label) return `<span>${vpEsc(f.name)}</span>`;
  const code = { gazole: "B7", sp95: "E5", sp98: "E5", e10: "E10" }[f.key];
  return `<span class="fbadge ${vpEsc(f.key)}" style="--fb:${VP_FUEL_COLORS[f.key]}" title="${vpEsc(f.name)}">${label}${code ? `<i>${code}</i>` : ""}</span>`;
};

/** The lowest price in stock of each fuel. */
export const vpLowest = (stations, fuels) => {
  const best = {};
  for (const { key } of fuels)
    for (const s of stations) {
      const f = s.fuels?.[key];
      if (f?.available && Number.isFinite(f.price) && !(best[key] <= f.price)) best[key] = f.price;
    }
  return best;
};

/** The stations with a position; those out of every fuel are left out (and counted) unless asked for. */
export const vpOnMap = (data, all) => {
  const placed = data.stations.filter((s) => Number.isFinite(s.latitude) && Number.isFinite(s.longitude));
  const stocked = placed.filter((s) => data.fuels.some((f) => s.fuels?.[f.key]?.available));
  return { shown: all ? placed : stocked, hidden: placed.length - stocked.length };
};

/** The fuel a pin shows: the one picked, else the cheapest in stock, else one that is out (a shortage first). */
export const vpPinFuel = (s, fuels, picked) => {
  if (picked) return { ...picked, ...s.fuels?.[picked.key], sold: Boolean(s.fuels?.[picked.key]) };
  const sold = fuels.filter((f) => s.fuels?.[f.key]).map((f) => ({ ...f, ...s.fuels[f.key], sold: true }));
  return sold.filter((f) => f.available).sort((a, b) => a.price - b.price)[0] || sold.find((f) => f.rupture) || sold[0] || { sold: false };
};

const vpEuros = (n, lang) => `${new Intl.NumberFormat(lang, { minimumFractionDigits: 3, maximumFractionDigits: 3 }).format(n)} €`;

/** A station's pin: its logo, its name and its price, in green for the best one, in amber when it is out of stock. */
export const vpStationPin = (ctx, s, { fuels, picked, best, count }) => {
  const f = vpPinFuel(s, fuels, picked);
  const cls = !f.sold ? "none" : !f.available ? (f.rupture ? "out" : "") : count > 1 && best[f.key] === f.price ? "best" : "";
  const price = !f.sold ? "—" : f.available ? vpEuros(f.price, ctx.lang) : ctx.t(f.rupture ? "out_of_stock" : "sm_no_price");
  const logo = vpStationLogo(s);
  const name = s.brand || s.station_name;
  const initials = vpEsc(vpInitials(name));
  const mark = logo && !vpFailedLogos.has(logo.src)
    ? `<img class="${logo.cls}" src="${vpEsc(logo.src)}" alt="" referrerpolicy="no-referrer" data-initials="${initials}" data-color="${vpBrandColor(name)}">`
    : `<span class="ini" style="background:${vpBrandColor(name)}">${initials}</span>`;
  return `<div class="fpin ${cls}" title="${vpEsc([s.station_name, f.name].filter(Boolean).join(" · "))}">${mark}<span class="ptext"><b>${vpEsc(s.station_name)}</b><span class="price">${!picked && f.available ? `${vpFuelBadge(f)} ` : ""}${vpEsc(price)}</span></span></div>`;
};

/** What to say of a station's opening (vpOpen): {key, text}, null when it gives no hours. */
export const vpOpeningText = (ctx, o) => {
  const { t, lang } = ctx;
  if (!o) return null;
  if (o.open) {
    if (o.closes) return { key: "open", text: t("open_until", { t: o.closes }) };
    return o.pump ? { key: "pump", text: t("sm_automate") } : { key: "open", text: t("open_24") };
  }
  if (!o.opens) return { key: "closed", text: t("closed") };
  if (!(o.days > 1)) return { key: "closed", text: t("closed_opens", { t: o.opens }) };
  // 5 January 2026 is a Monday
  const day = new Intl.DateTimeFormat(lang, { weekday: "short", timeZone: "UTC" }).format(Date.UTC(2026, 0, 5 + o.day, 12));
  return { key: "closed", text: t("sm_opens_day", { d: day, t: o.opens }) };
};

/** A station's details: brand, address, distance, opening, every price with its age, and the way there. */
export const vpStationPopup = (ctx, s, { fuels, best, count, searched }) => {
  const { t, lang, now } = ctx;
  const opening = vpOpeningText(ctx, vpOpen(s, now));
  const rows = fuels
    .filter((f) => s.fuels?.[f.key])
    .map((f) => {
      const x = s.fuels[f.key];
      const value = x.available ? `<b class="${count > 1 && best[f.key] === x.price ? "good" : ""}">${vpEuros(x.price, lang)}</b>` : `<span class="${x.rupture ? "warn" : "m"}">${vpEsc(t(x.rupture ? "out_of_stock" : "sm_no_price"))}</span>`;
      const since = x.available ? x.updated : x.rupture ? x.rupture_since : x.rupture_end;
      return `<tr><td>${vpFuelBadge(f)}</td><td>${value}</td><td class="m">${vpEsc(since ? vpRelative(since, lang, now) : "")}</td></tr>`;
    })
    .join("");
  const city = String(s.city || "");
  const place = city && city === city.toUpperCase() ? city.toLowerCase().replace(/(^|[\s'-])\p{L}/gu, (m) => m.toUpperCase()) : city;
  const address = [s.address, place].filter(Boolean).join(", ");
  const distance = s.distance != null && Number.isFinite(Number(s.distance)) ? `${new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(s.distance)} km` : "";
  return `<div class="n">${vpEsc(s.station_name)}</div>${s.brand ? `<div class="m">${vpEsc(s.brand)}</div>` : ""}${searched && s.followed ? `<div class="followed">★ ${vpEsc(t("sm_followed"))}</div>` : ""}
    <div class="m">${vpEsc([address, distance].filter(Boolean).join(" · "))}</div>${opening ? `<div class="opening ${opening.key}">${vpEsc(opening.text)}</div>` : ""}
    ${rows ? `<table><tbody>${rows}</tbody></table>` : ""}<div class="acts">${vpDirLink(ctx, s.latitude, s.longitude)}</div>`;
};

// ── Trips, Consumption, Fuel, Maintenance and Lease ──
// The tabs drawn from the integrations the panel builds on (Vehicle Consumption, Carburants France, Maintenance, a
// home charger), each falling back to the plain entities picked in the setup when the integration is missing.

const vpNote = (text) => `<div class="c"><div class="note">${vpEsc(text)}</div></div>`;
const vpSeg = (attr, list, current) =>
  `<div class="seg">${list.map(([k, label]) => `<button class="${k === current ? "on" : ""}" aria-pressed="${k === current}" data-${attr}="${vpEsc(k)}">${vpEsc(label)}</button>`).join("")}</div>`;
const vpMini = (label, value, sub, cls = "") =>
  `<div class="mini"><span class="m">${vpEsc(label)}</span><b class="${cls}">${value}</b>${sub ? `<span class="m ${cls === "good" ? "good" : ""}">${vpEsc(sub)}</span>` : ""}</div>`;
const vpMonthName = (lang, key, style = "short") => new Intl.DateTimeFormat(lang, { month: style }).format(new Date(`${key}-15T12:00:00`));

/** The 7-day bars of a vehicle's mileage, with today and the week. */
const vpDailyBars = (ctx, v) => {
  const { t, lang } = ctx;
  const days = new Intl.DateTimeFormat(lang, { weekday: "short" });
  const daily = v.ent.mileage ? vpDaily(ctx.history[v.ent.mileage], 7, ctx.now) : [];
  const known = daily.filter((d) => d.km != null);
  if (!known.length) return { html: `<div class="note">${vpEsc(t("no_history"))}</div>`, week: null };
  const week = known.reduce((a, d) => a + d.km, 0);
  return {
    week,
    html: `${vpChart(
      daily.map((d) => d.km),
      daily.map((d) => days.format(d.day)),
    )}<div class="r s"><span>${vpEsc(t("today"))} <b>${vpFmt(daily.at(-1)?.km, lang)} km</b></span><span>${vpEsc(t("this_week"))} <b>${vpFmt(week, lang)} km</b></span></div>`,
  };
};

const vpTrips = (ctx) => {
  const { hass, t, lang } = ctx;
  return `<div class="equipment">${ctx.vehicles
    .filter((v) => !v.missing)
    .map((v) => {
      const where = vpWhere(hass, v);
      const last = hass.states[v.ent.location_last_activity]?.state || hass.states[v.ent.location]?.last_updated;
      const card = vpCard(hass, v);
      const live = card?.driving && card.trip && !card.trip.end ? { ...card.trip, live: true, vehicle: v } : null;
      const trips = [...(live ? [live] : []), ...(card?.trips || []).filter((tr) => !live || tr.start !== live.start).map((tr) => ({ ...tr, vehicle: v }))].filter(tr => vpInPeriod(ctx,tr));
      return `<div class="c"><div class="h"><b>${vpEsc(v.name)}</b><span>${vpEsc(t("last_7_days"))}</span></div>
        ${where ? `<div class="t r"><span>${vpEsc(t("location"))}</span><b>${vpEsc(where.home ? t("at_home") : where.zone || t("away"))}</b></div>` : ""}
        ${last ? `<div class="s m">${vpEsc(t("updated", { t: vpRelative(last, lang, ctx.now) }))}</div>` : ""}
        ${vpDailyBars(ctx, v).html}${vpHistoryTools(ctx,v,card)}
        ${trips.length ? `<div class="cap">${vpEsc(t("recent_trips"))}</div><div class="list">${trips.map((tr) => vpTripDetails(ctx,tr)).join("")}</div>` : ""}</div>`;
    })
    .join("")}</div>`;
};

/** The consumption of a car without the card sensor of Vehicle Consumption: its 8-week average and its sensors. */
const vpLegacyConsumption = (ctx, v) => {
  const { hass, t, lang } = ctx;
  const c = v.consumption;
  const dev = hass.devices?.[c.device];
  const tiles = c.all.filter((id) => !ctx.hideTrips || !/trip|trajet|_(month|week)$/.test(hass.entities?.[id]?.translation_key || id)).map((id) => vpMini(vpName(hass, id, dev?.name_by_user || dev?.name), vpEsc(vpState(hass, id)))).join("");
  const weeks = c.average ? vpWeekly(ctx.history[c.average], 8, ctx.now) : [];
  const unit = hass.states[c.average]?.attributes?.unit_of_measurement || "";
  return `${c.average ? `<div class="c"><div class="h"><b>${vpEsc(t("consumption_title", { name: v.name }))}</b><span>${vpEsc(t("weeks_8"))}</span></div>${vpChart(weeks)}<div class="s"><b>${vpFmt(vpNum(hass.states[c.average]), lang, 1)}</b> ${vpEsc(unit)} · ${vpEsc(t("this_week_avg"))}</div></div>` : ""}
    <div class="c"><div class="h"><b>${vpEsc(v.name)}</b></div><div class="minis" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">${tiles}</div></div>`;
};

const vpConsumptionTab = (ctx) => {
  const { hass, t, lang } = ctx;
  const with_ = ctx.vehicles.filter((v) => v.consumption);
  if (!with_.length) return vpNote(t("no_consumption"));
  const v = with_.find((x) => x.id === ctx.cveh) || with_[0];
  const pick = with_.length > 1 ? vpSeg("cveh", with_.map((x) => [x.id, x.name]), v.id) : "";
  const card = vpShownCard(ctx, v);
  if (!card) return pick + vpLegacyConsumption(ctx, v);
  const cur = card.currency;
  const m = card.month || {};
  const energy = vpUsesEnergy(card, m);
  const unit = energy ? "kWh/100" : "L/100";
  const cons = energy ? m.energy_consumption : m.fuel_consumption;
  const avg = energy ? card.total?.energy_consumption : card.total?.fuel_consumption;
  const diff = cons != null && avg != null ? cons - avg : null;
  const monthKey = vpMonthKey(ctx.now);
  const tripsMonth = (card.trips || []).filter((tr) => vpMonthKey(Date.parse(tr.start)) === monthKey).length;
  const service = vpService(hass, v);
  // Trips hidden: the last complete month in place of the current one, named and dashed
  const past = ctx.hideTrips && m.month ? vpMonthName(lang, m.month, "long").replace(/^./, (c) => c.toUpperCase()) : "";
  const month = (...tile) => (ctx.hideTrips ? vpMini(...tile).replace('class="mini"', 'class="mini ghost"') : vpMini(...tile));
  const tiles = [
    month(past || t(ctx.hideTrips ? "consumption" : "this_month"), cons != null ? `${vpFmt(cons, lang, 1)} ${unit}` : "—", diff != null ? t("vs_average", { v: `${diff > 0 ? "+" : diff < 0 ? "−" : ""}${vpFmt(Math.abs(diff), lang, 1)}` }) : "", diff != null && diff <= 0 ? "good" : ""),
    month(t("distance"), `${vpFmt(m.distance, lang)} km`, past),
    month(t("cost"), vpEsc(vpMoney(ctx, m.cost, 0, cur)), m.cost_per_km != null ? `${vpMoney(ctx, m.cost_per_km, 3, cur)}/km` : past),
    month("CO₂", m.co2 != null ? `${vpFmt(m.co2, lang)} kg` : "—", m.co2_per_km != null ? `${vpFmt(m.co2_per_km, lang)} g/km` : ""),
    ctx.hideTrips ? "" : vpMini(t("trips"), vpFmt(tripsMonth, lang)),
    service?.left != null
      ? vpMini(t("next_service"), `${vpFmt(Math.abs(service.left), lang)} km`, service.overdue ? t("overdue") : service.interval ? t("every_km", { n: vpFmt(service.interval, lang) }) : "", service.overdue ? "err" : "")
      : "",
  ].join("");
  const metric = ctx.metric || "consumption";
  const months = vpMonthly(card, metric);
  const known = months.filter((x) => x.value != null);
  const drawn = ctx.hideTrips && months.length ? [...months.slice(-11), { month: monthKey, value: months.at(-1).value }] : months;
  const lowest = known.length ? known.reduce((a, b) => (b.value < a.value ? b : a)) : null;
  const since = card.total?.since ? new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" }).format(Date.parse(card.total.since)) : "";
  const foot = [since && avg != null ? t("average_since", { d: since, v: `${vpFmt(avg, lang, 1)} ${unit}` }) : "", metric === "consumption" && lowest ? t("lowest_in", { m: vpMonthName(lang, lowest.month, "long") }) : ""].filter(Boolean).join(" · ");
  const chart = `<div class="c"><div class="h"><b>${vpEsc(t("months_12"))}</b>${vpSeg(
    "metric",
    [
      ["consumption", t("consumption")],
      ["distance", t("distance")],
      ["cost", t("cost")],
      ["co2", "CO₂"],
    ],
    metric,
  )}</div>${known.length ? vpChart(drawn.map((x) => x.value), drawn.map((x) => vpMonthName(lang, x.month)), ctx.hideTrips) : `<div class="note">${vpEsc(t("no_history"))}</div>`}${foot ? `<div class="s m">${vpEsc(foot)}</div>` : ""}</div>`;
  const trips = (card.trips || []).slice(0, 6).map((tr) => ({ ...tr, vehicle: v }));
  const tripsCard = `<div class="c"><div class="h"><b>${vpEsc(t("recent_trips"))}</b><span>${vpEsc(t("this_month_n", { n: tripsMonth }))}</span></div>${trips.length ? `<div class="list">${trips.map((tr) => vpTripDetails(ctx,tr)).join("")}</div>` : `<div class="note">${vpEsc(t("no_trips"))}</div>`}</div>`;
  const eventCard = (charges) => {
  const events = ((charges ? card.charges : card.refuels) || []);
  const day = new Intl.DateTimeFormat(lang, { month: "short", day: "numeric" });
  return `<div class="c"><div class="h"><b>${vpEsc(t(charges ? "charges" : "refuels"))}</b>${card.entry_id ? `<button class="btn accent" data-act="${charges ? "charge" : "refuel"}" data-v="${vpEsc(v.id)}">${vpEsc(t(charges ? "log_charge" : "log_refuel"))}</button>` : ""}</div>
    ${
      events.length
        ? `<div class="list">${events
            .map((e) => {
              const amount = e.liters != null ? `${vpFmt(e.liters, lang, 1)} L` : `${vpFmt(e.energy, lang, 1)} kWh`;
              const sub = [e.odometer != null ? `${vpFmt(e.odometer, lang)} km` : "", e.price != null ? `${vpFmt(e.price, lang, 3)} ${e.liters != null ? "€/L" : "€/kWh"}` : ""].filter(Boolean).join(" · ");
              return `<div class="item"><span class="txt"><b>${vpEsc(day.format(Date.parse(e.time)))}</b> · ${amount}<span class="sub">${vpEsc(sub)}</span></span><b>${vpEsc(vpMoney(ctx, e.cost, 2, cur))}</b></div>`;
            })
            .join("")}</div>`
        : `<div class="note">${vpEsc(t("no_refuels"))}</div>`
    }</div>`;
  };
  const refuels = (card.kind !== "electric" || card.refuels?.length ? eventCard(false) : "") +
    (card.kind === "electric" || ["hybrid","plugin_hybrid"].includes(card.kind) || card.charges?.length || v.ent.battery_range || v.ent.charging ? eventCard(true) : "");
  const bars = vpDailyBars(ctx, v);
  const week = `<div class="c"><div class="h"><b>${vpEsc(t("trips_7_days"))}</b><span>${bars.week != null ? `${vpFmt(bars.week, lang)} km` : ""}</span></div>${bars.html}</div>`;
  return `${pick}<div class="c">${vpGauges(ctx,v)}<div class="minis six">${tiles}</div></div>
    <div class="grid2"><div class="col">${chart}${ctx.hideTrips ? "" : tripsCard}</div><div class="col">${refuels}${ctx.hideTrips ? "" : week}</div></div>`;
};

/** A 30-day price line of a station (from the history of its price sensor). */
const vpSpark = (points) => {
  const values = (points || []).map((p) => Number(p.s)).filter(Number.isFinite);
  if (values.length < 2) return '<svg class="spark" viewBox="0 0 90 24"></svg>';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const d = values.map((v, i) => `${((i / (values.length - 1)) * 88 + 1).toFixed(1)},${(21 - ((v - min) / span) * 18).toFixed(1)}`).join(" ");
  const down = values.at(-1) < values[0];
  return `<svg class="spark ${down ? "down" : ""}" viewBox="0 0 90 24" aria-hidden="true"><polyline points="${d}"/></svg>`;
};

/** A station's opening, as the line under its name. */
const vpOpenText = (ctx, s) => vpOpeningText(ctx, s.open)?.text || "";

/** The stations of a fuel of Carburants France, with the fuel switch and the best price's figures. */
const vpStationsCard = (ctx, data, fuel) => {
  const { hass, t, lang } = ctx;
  const list = vpStationsFor(data, fuel.key, ctx.now);
  const best = vpBest(hass, fuel);
  const rows = list
    .slice(0, 10)
    .map((s, i) => {
      const known = vpStationLogo({ brand: s.brand, station_name: s.name, logo: s.logo });
      const logo = known && !vpFailedLogos.has(known.src) ? `<img class="logo ${known.cls}" src="${vpEsc(known.src)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : `<span class="logo">${vpEsc((s.brand || s.name).slice(0, 1).toUpperCase())}</span>`;
      if (!s.available) {
        const since = s.since ? new Intl.DateTimeFormat(lang, { month: "short", day: "numeric" }).format(Date.parse(s.since)) : "";
        return `<div class="item warn station">${logo}<span class="txt"><b>${vpEsc(s.name)}</b><span class="sub">${vpEsc(since ? t("out_since", { f: fuel.name, d: since }) : t("out_of_stock"))}</span></span><b class="warn">${vpEsc(t("shortage"))}</b></div>`;
      }
      const sub = [vpOpenText(ctx, s), s.distance != null ? `${vpFmt(s.distance, lang, 1)} km` : ""].filter(Boolean).join(" · ");
      const sensor = vpPriceSensor(hass, s.id, fuel.name);
      return `<div class="item station ${i === 0 ? "best" : ""}">${logo}<span class="txt"><b>${vpEsc(s.name)}</b><span class="sub ${s.open && !s.open.open ? "m" : ""}">${vpEsc(sub)}</span></span>${vpSpark(ctx.history[sensor])}<b class="price ${i === 0 ? "good" : ""}">${s.price != null ? `${vpFmt(s.price, lang, 3)} €/L` : "—"}</b>${vpDirLink(ctx, s.lat, s.lon)}</div>`;
    })
    .join("");
  const foot = [
    best.change != null ? t("best_change", { v: `${best.change > 0 ? "+" : best.change < 0 ? "−" : ""}${vpFmt(Math.abs(best.change), lang, 3)} €` }) : "",
    best.average != null ? t("avg_30", { v: `${vpFmt(best.average, lang, 3)} €` }) : "",
    best.lowest != null ? t("lowest_30", { v: `${vpFmt(best.lowest, lang, 3)} €` }) : "",
  ]
    .filter(Boolean)
    .join(" · ");
  const seg = data.fuels.length > 1 ? vpSeg("fuel", data.fuels.map((f) => [f.key, f.name]), fuel.key) : "";
  return `<div class="c"><div class="h"><b>${vpEsc(t("stations_fuel", { f: fuel.name }))}</b>${seg}</div>${rows ? `<div class="list">${rows}</div>` : `<div class="note">${vpEsc(t("no_station_fuel"))}</div>`}${foot ? `<div class="s m">${vpEsc(foot)}</div>` : ""}</div>`;
};

/** The map of the stations (VpStationsMap fills its slot): what it shows, the fuel of its pins and its base map. */
const vpStationsMapCard = (ctx, data) => {
  const { hass, t } = ctx;
  // Installed is enough: without any station followed, the map still finds those around or in a town
  if (!data.stations.length && !hass.config?.components?.includes("carburants_france")) return "";
  const { results, error, all } = ctx.stationsMap;
  const shown = results || data;
  const title = !results ? t("sm_title") : results.mode === "city" ? t("sm_city", { q: results.place || results.query }) : t(results.home ? "sm_near_home" : "sm_near", { r: results.radius });
  const down = Object.values(hass.entities || {}).some((e) => e.platform === "carburants_france" && e.translation_key === "stations" && ["unavailable", "unknown"].includes(hass.states[e.entity_id]?.state));
  const note = error || (results ? (!results.stations.length ? t("sm_none") : results.truncated ? t("sm_truncated", { n: results.stations.length }) : "") : down ? t("sm_unavailable") : "");
  const fuels = shown.fuels.length > 1 ? vpSeg("mfuel", [["all", t("sm_all_fuels")], ...shown.fuels.map((f) => [f.key, f.name])], shown.fuels.some((f) => f.key === ctx.mapFuel) ? ctx.mapFuel : "all") : "";
  const bases = Object.entries(VP_STATION_LAYERS).map(([k, l]) => `<option value="${k}" ${k === ctx.fuelBase ? "selected" : ""}>${vpEsc(l.name)}</option>`).join("");
  // The note always has its place, so that the map keeps its own when one comes or goes
  return `<div class="c"><div class="h"><b>${vpEsc(title)}</b><span class="tag">${vpEsc(t("stations", { n: vpOnMap(shown, all).shown.length }))}</span></div>
    <div class="r wrap">${fuels || "<i></i>"}<select class="pick" data-fbase aria-label="${vpEsc(t("s_map"))}" title="${vpEsc(t("s_map"))}">${bases}</select></div>
    <div class="note" role="status" ${note ? "" : "hidden"}>${vpEsc(note)}</div><div class="vp-map stations"></div></div>`;
};

/** The cheapest price of every fuel followed on the station's totem, with where to find it and the way there. */
const vpTotemCard = (ctx, data) => {
  const { t, lang } = ctx;
  if (!data.fuels.length) return "";
  const rows = data.fuels.slice(0, 6).map((f) => ({ ...f, station: vpStationsFor(data, f.key, ctx.now).find((s) => s.available && s.price != null) || null }));
  const lines = rows
    .map((r) => {
      const s = r.station;
      const sub = s ? [s.name, vpOpenText(ctx, s), s.distance != null ? `${vpFmt(s.distance, lang, 1)} km` : ""].filter(Boolean).join(" · ") : t("out_of_stock");
      return `<div class="item"><span class="dot" style="background:${vpEsc(VP_FUEL_COLORS[r.key] || "#8a96a3")}"></span><span class="txt"><b>${vpEsc(r.name)}</b><span class="sub">${vpEsc(sub)}</span></span>${s ? vpDirLink(ctx, s.lat, s.lon) : ""}</div>`;
    })
    .join("");
  return `<div class="c"><div class="h"><b>${vpEsc(t("cheapest_now"))}</b></div><div class="totemrow">${vpTotemSvg(
    rows.map((r) => ({ key: r.key, name: r.name, price: r.station?.price ?? null })),
    lang,
  )}<div class="list">${lines}</div></div></div>`;
};

/** When a charge ends: a timestamp sensor, or minutes left. */
const vpChargeEnd = (ctx, v) => {
  const s = ctx.hass.states[v.ent.charge_time];
  if (!s) return null;
  const at = Date.parse(s.state);
  if (s.attributes?.device_class === "timestamp" && Number.isFinite(at)) return at;
  const n = vpNum(s);
  if (n == null) return null;
  const u = String(s.attributes?.unit_of_measurement || "min");
  return ctx.now + n * (u === "h" ? 3600000 : u === "s" ? 1000 : 60000);
};

/** Charging: each electric or plug-in car, and the home charger's controls (switches, modes, current). */
const vpChargingCard = (ctx, v) => {
  const { hass, t, lang } = ctx;
  const battery = vpNum(hass.states[v.ent.battery_level]);
  const charging = hass.states[v.ent.charging]?.state === "on";
  const end = charging ? vpChargeEnd(ctx, v) : null;
  const time = new Intl.DateTimeFormat(lang, { hour: "2-digit", minute: "2-digit" });
  const minis = [];
  if (battery != null) minis.push(vpMini(t("battery"), `${vpFmt(battery, lang)} %`, end ? t("full_at", { t: time.format(end) }) : ""));
  if (hass.states[v.ent.charge_power]) minis.push(vpMini(t("power"), vpEsc(vpState(hass, v.ent.charge_power))));
  const ctrls = [];
  const priority = (id) => /session|cost|duration|energy|time|power|energie|cout/.test(hass.entities[id]?.translation_key || id) ? 0 : 1;
  for (const id of [...v.charger].sort((a,b)=>priority(a)-priority(b))) {
    const s = hass.states[id];
    const domain = id.split(".")[0];
    const name = vpName(hass, id, hass.devices?.[v.cfg.charger_device]?.name_by_user || hass.devices?.[v.cfg.charger_device]?.name);
    if (domain === "sensor" && minis.length < 6 && vpNum(s) != null) minis.push(vpMini(name, vpEsc(vpState(hass, id))));
    else if (domain === "switch" && ["on", "off"].includes(s.state))
      ctrls.push(`<button class="btn ${s.state === "on" ? "accent" : ""}" data-act="toggle" data-id="${vpEsc(id)}" data-label="${vpEsc(name)}">${vpEsc(name)} · ${vpEsc(t(s.state === "on" ? "on" : "off"))}</button>`);
    else if (domain === "select" && Array.isArray(s.attributes?.options))
      ctrls.push(`<span class="opts">${s.attributes.options.map((o) => `<button class="${o === s.state ? "on" : ""}" data-act="select" data-id="${vpEsc(id)}" data-o="${vpEsc(o)}">${vpEsc(o)}</button>`).join("")}</span>`);
    else if (domain === "number" && vpNum(s) != null)
      ctrls.push(`<span class="opts"><button data-act="number" data-id="${vpEsc(id)}" data-o="-1" aria-label="−">−</button><b>${vpEsc(vpState(hass, id))}</b><button data-act="number" data-id="${vpEsc(id)}" data-o="1" aria-label="+">+</button></span>`);
  }
  const pill = charging ? `<span class="tag ok">${vpEsc([t("charging"), hass.states[v.ent.charge_power] ? vpState(hass, v.ent.charge_power) : ""].filter(Boolean).join(" · "))}</span>` : hass.states[v.ent.plugged_in]?.state === "on" ? `<span class="tag">${vpEsc(t("plugged"))}</span>` : "";
  return `<div class="c"><div class="h"><b>${vpEsc(t("charging_title", { name: v.name }))}</b>${pill}</div>${minis.length ? `<div class="minis">${minis.join("")}</div>` : ""}${v.cfg.style !== "hide" && ctrls.length ? `<div class="acts">${ctrls.join("")}</div>` : ""}</div>`;
};

const vpFuelTab = (ctx) => {
  const { hass, t, lang } = ctx;
  const data = vpFuelData(hass);
  const fuel = data.fuels.find((f) => f.key === ctx.fuel) || data.fuels[0];
  const legacy = vpStations(hass, ctx.settings.fuel_entities);
  let left = "";
  if (fuel) left = vpStationsCard(ctx, data, fuel);
  else if (legacy.length)
    left = `<div class="c"><div class="h"><b>${vpEsc(t("cheapest_fuel"))}</b><span>${vpEsc(t("stations", { n: legacy.length }))}</span></div><table><tbody>${legacy
      .map((s, i) => `<tr class="${i === 0 ? "best" : ""}"><td>${vpEsc(vpName(hass, s.id))}</td><td style="text-align:right"><b>${vpEsc(vpState(hass, s.id))}</b></td><td class="s m" style="text-align:right">${vpEsc(vpRelative(hass.states[s.id].last_changed, lang, ctx.now))}</td></tr>`)
      .join("")}</tbody></table></div>`;
  else left = vpNote(t("no_fuel"));
  // Charging has its own tab.
  const best = fuel ? vpBest(hass, fuel) : null;
  let right = vpTotemCard(ctx, data);
  if (best?.target != null && best.price != null) {
    const at = best.low && best.lowSince ? new Date(best.lowSince) : null;
    const since = at ? (at.toDateString() === new Date(ctx.now).toDateString() ? new Intl.DateTimeFormat(lang, { hour: "2-digit", minute: "2-digit" }) : new Intl.DateTimeFormat(lang, { month: "short", day: "numeric" })).format(at) : "";
    right += `<div class="c"><div class="h"><b>${vpEsc(t("target_price"))}</b><span class="tag ${best.low ? "ok" : ""}">${vpEsc(t(best.low ? "below" : "above", { v: `${vpFmt(best.target, lang, 3)} €` }))}</span></div>
      <div class="s m">${vpEsc([`${fuel.name} · ${vpFmt(best.price, lang, 3)} €/L`, best.low ? (since ? t("under_target", { t: since }) : "") : t("over_target", { v: `${vpFmt(best.price - best.target, lang, 3)} €` })].filter(Boolean).join(" · "))}</div></div>`;
  }
  right += ctx.vehicles
    .filter((v) => !v.missing)
    .map((v) => {
      const level = vpLevel(hass, v);
      const range = vpRange(hass, v);
      const tank = Number(v.cfg.tank_l);
      const litres = level?.kind === "fuel" && tank > 0 ? (tank * (100 - level.pct)) / 100 : null;
      const low = range != null && range < ctx.settings.low_range;
      // The car's own fuel (from Vehicle Consumption), not the one picked above
      const carFuel = vpCarFuel(hass, v, data);
      const sells = carFuel ? vpStationsFor(data, carFuel.key, ctx.now).filter((s) => s.available && s.price != null) : [];
      const cheapest = sells[0]?.price ?? legacy[0]?.price ?? null;
      const nearest = sells.filter((s) => s.open?.open !== false && s.distance != null).sort((a, b) => a.distance - b.distance)[0];
      return `<div class="c"><div class="h"><b>${vpEsc(v.name)}</b><span class="${low ? "warn" : ""}">${range != null ? `${vpFmt(range, lang)} km` : ""}</span></div>
        ${level ? vpBar(level.pct, level.pct < 20 ? "var(--vp-warn)" : "var(--vp-accent)", "thick") : ""}
        ${litres != null ? `<div class="t r"><span>${vpEsc(t("fill_up", { v: `${vpFmt(litres, lang)} L` }))}</span><b>${cheapest != null ? `≈ ${vpEsc(vpMoney(ctx, litres * cheapest, 0))}` : "—"}</b></div>` : ""}
        ${low && nearest ? `<div class="t r"><span>${vpEsc(t("nearest_open"))}</span><b>${vpEsc(nearest.name)} · ${vpFmt(nearest.distance, lang, 1)} km</b></div>` : ""}</div>`;
    })
    .join("");
  return `<div class="grid2"><div class="col">${vpStationsMapCard(ctx, data)}${left}</div><div class="col">${right}</div></div>`;
};

/** The tyres of a car around a car seen from above, a low one in amber. */
const vpTyresCard = (ctx, v) => {
  const { hass, t, lang } = ctx;
  const ty = vpTyres(hass, v);
  if (!ty) return "";
  const at = (pos) => ty.list.find((x) => x.pos === pos);
  const cell = (pos) => {
    const x = at(pos);
    return x ? `<div class="t r ${x.bar < (v.cfg?.tyre_limit ?? 1.9) ? "low" : ""}"><span>${vpEsc(t(VP_TYRE_KEYS[pos]))}</span><b>${vpFmt(x.bar, lang, 1)} bar</b></div>` : "<div></div>";
  };
  const lows = ty.list.filter((x) => x.bar < (v.cfg?.tyre_limit ?? 1.9));
  const tag = lows.length === 1 && lows[0].pos >= 0 ? t("tyre_pos_low", { tyre: t(VP_TYRE_KEYS[lows[0].pos]) }) : t(ty.low ? "tyres_check" : "tyres_ok");
  const other = ty.list.filter((x) => x.pos < 0);
  return `<div class="c"><div class="h"><b>${vpEsc(t("tyres_title", { name: v.name }))}</b><span class="tag ${ty.low ? "warn" : "ok"}">${vpEsc(tag)}</span></div>
    <div class="tyremap">${cell(0)}<svg class="topcar" viewBox="0 0 60 120" aria-hidden="true"><rect x="6" y="4" width="48" height="112" rx="20"/><rect class="glass" x="13" y="28" width="34" height="20" rx="6"/><rect class="glass" x="13" y="84" width="34" height="14" rx="5"/></svg>${cell(1)}${cell(2)}${cell(3)}</div>
    ${other.length ? `<div class="list">${other.map((x) => `<div class="t r"><span>${vpEsc(vpName(hass, x.id))}</span><b>${vpFmt(x.bar, lang, 1)} bar</b></div>`).join("")}</div>` : ""}</div>`;
};

const vpMaintenanceTab = (ctx) => {
  const { hass, t, lang } = ctx;
  const rows = [];
  for (const i of vpMaintenanceItems(hass)) {
    const tone = i.status === "overdue" ? "err" : i.status === "soon" ? "warn" : i.status === "ok" ? "good" : "";
    const due = i.due ? new Intl.DateTimeFormat(lang, { month: "short", day: "numeric" }).format(Date.parse(i.due)) : "";
    const when =
      i.status === "overdue"
        ? i.due
          ? t("overdue_since", { d: due })
          : t("overdue")
        : i.days_left != null
          ? [t("in_days", { n: i.days_left }), due].join(" · ")
          : i.percent != null
            ? `${i.percent} %`
            : i.state === "ok"
              ? t("tyres_ok")
              : "";
    rows.push(
      `<div class="item ${tone}"><span class="dot"></span><span class="txt"><b>${vpEsc(i.device && i.short ? i.short : i.name)}</b>${i.device ? ` · ${vpEsc(i.device)}` : ""}<span class="sub">${vpEsc(when)}</span></span>${vpCanDone(i) ? `<button class="btn accent" data-act="done" data-id="${vpEsc(i.id)}" data-label="${vpEsc(i.name)}">${vpEsc(t("done"))}</button>` : ""}</div>`,
    );
  }
  for (const v of ctx.vehicles) {
    const s = vpService(hass, v);
    if (!s) continue;
    const sub =
      s.left == null
        ? t("service_unknown")
        : [s.overdue ? t("service_overdue", { n: vpFmt(-s.left, lang) }) : t("service_in", { n: vpFmt(s.left, lang) }), s.lastKm != null ? t("last_at", { n: vpFmt(s.lastKm, lang) }) : ""].filter(Boolean).join(" · ");
    rows.push(
      `<div class="item ${s.overdue ? "err" : "info"}"><span class="dot"></span><span class="txt"><b>${vpEsc(t("service"))}</b> · ${vpEsc(v.name)}<span class="sub">${vpEsc(sub)}</span></span><button class="btn accent" data-act="log" data-v="${vpEsc(v.id)}">${vpEsc(t("log"))}</button></div>`,
    );
  }
  for (const id of ctx.settings.maintenance_entities || []) {
    if (!hass.states[id]) continue;
    const u = vpUrgency(hass.states[id], ctx.now);
    rows.push(`<div class="item ${u === "overdue" ? "err" : u === "soon" ? "warn" : ""}"><span class="dot"></span><span class="txt"><b>${vpEsc(vpName(hass, id))}</b><span class="sub">${vpEsc(vpState(hass, id))}</span></span></div>`);
  }
  const list = rows.length
    ? `<div class="c"><div class="h"><b>${vpEsc(t("maintenance_title"))}</b><span>${vpEsc(t("tasks", { n: rows.length }))}</span></div><div class="list">${rows.join("")}</div></div>`
    : vpNote(t("no_maintenance"));
  const tyres = ctx.vehicles
    .filter((v) => !v.missing)
    .map((v) => vpTyresCard(ctx, v))
    .join("");
  return `<div class="grid2"><div class="col">${list}</div><div class="col">${tyres}</div></div>`;
};

/** The mileage against the contract: driven (solid), the allowance (grey dashes), the projection (amber dashes). */
const vpLeaseChart = (ctx, v, l) => {
  const { t } = ctx;
  const c = vpLeaseCurve(ctx.hass, v, l, ctx.stats, ctx.now);
  const W = 600;
  const H = 180;
  const top = Math.max(l.km, l.projection || 0) * 1.05 || 1;
  const x = (tm) => (((tm - l.start) / (l.end - l.start || 1)) * (W - 4) + 2).toFixed(1);
  const y = (km) => (H - 4 - (km / top) * (H - 10)).toFixed(1);
  const pts = (list) => list.map(([tm, km]) => `${x(tm)},${y(km)}`).join(" ");
  return `<div class="cap">${vpEsc(t("lease_chart"))}</div>
    <svg class="lchart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
      <polyline class="allow" points="${pts(c.allowance)}"/>${c.projection ? `<polyline class="proj" points="${pts(c.projection)}"/>` : ""}<polyline class="drive" points="${pts(c.driven)}"/></svg>
    <div class="legend"><span><i class="drive"></i>${vpEsc(t("legend_driven"))}</span><span><i class="allow"></i>${vpEsc(t("legend_allowance"))}</span>${c.projection ? `<span><i class="proj"></i>${vpEsc(t("legend_projection"))}</span>` : ""}</div>`;
};

/** The lease of a car: the gap to the pace, the allowance bar, what is left, the projection, the excess cost, the chart. */
const vpLeaseCard = (ctx, v, l) => {
  const { t, lang } = ctx;
  const km = (n) => `${vpFmt(n, lang)} km`;
  const above = l.balance > 0;
  const tag = l.ended ? t("lease_ended") : Math.abs(l.balance) < 1 ? t("lease_on_track") : t(above ? "lease_above" : "lease_below", { n: vpFmt(Math.abs(l.balance), lang) });
  const monthly = l.km / l.months;
  const driven = ctx.hideTrips ? null : vpMonthDriven(ctx.hass, v, ctx.stats, ctx.now);
  const ends = new Intl.DateTimeFormat(lang, { month: "short", year: "numeric" }).format(l.end);
  const minis = [
    vpMini(t("expected_today"), km(l.expected), t("month_of", { m: l.month, t: l.months })),
    driven != null && !l.ended ? vpMini(t("left_month"), km(Math.max(0, monthly - driven)), t("of_v", { v: vpFmt(monthly, lang) }), monthly - driven < 0 ? "warn" : "") : "",
    l.perMonth != null ? vpMini(t("per_month_end"), km(l.perMonth)) : "",
    vpMini(t("lease_projection"), l.projection != null ? km(l.projection) : "—", l.pace != null ? t("pace", { v: km(l.pace) }) : "", l.projection > l.km ? "warn" : ""),
    l.overage > 0 && l.cost != null ? vpMini(t("excess_cost"), `≈ ${vpEsc(vpMoney(ctx, l.cost, 0))}`, `${km(l.overage)} × ${vpFmt(l.cost / l.overage, lang, 2)} €`, "warn") : "",
  ].join("");
  return `<div class="c"><div class="h"><b>${vpEsc(t("lease_title", { name: v.name }))}</b><span class="tag ${l.ended ? "" : above && l.projection > l.km ? "warn" : "ok"}">${vpEsc(tag)}</span></div>
    <div class="bar thick"><i style="width:${vpPct((l.driven / l.km) * 100).toFixed(1)}%"></i><span class="mark" style="left:${vpPct((l.expected / l.km) * 100).toFixed(1)}%"></span></div>
    <div class="r s m"><span>${vpEsc(t("lease_driven", { v: km(l.driven) }))}</span><span>${vpEsc(t("lease_ends", { v: km(l.km), d: ends }))}</span></div>
    <div class="minis">${minis}</div>
    ${vpLeaseChart(ctx, v, l)}</div>`;
};

/** The Lease tab: only the cars with a contract (the tab is hidden when none has one). */
const vpLeaseTab = (ctx) => {
  const cards = ctx.vehicles
    .map((v) => [v, vpLeaseInfo(ctx.hass, v, ctx.now)])
    .filter(([, l]) => l)
    .map(([v, l]) => vpLeaseCard(ctx, v, l));
  if (!cards.length) return vpNote(ctx.t("no_lease"));
  return `<div class="cards" style="grid-template-columns:repeat(auto-fit, minmax(min(100%,440px), 1fr))">${cards.join("")}</div>`;
};

// ── Folded top bar ──
// As on the dashboards' illustrated headers (ha-dashboard-header): past 24 px of scroll the 90 px top bar and the
// text tabs fold into one 64 px bar — the panel's icon, title and line, the tabs as round icon pills, the status pill
// and the round buttons — sticky at the top; back under 8 px they unfold. The content does not move: the folded bar
// keeps the room of the top bar and tabs under it. On a narrow panel the pills get a row of their own under the bar,
// the status pill turns to a dot and only the first round button is kept. The folded bar mirrors the top bar and the
// tabs (their text, counts, active tab and buttons): a click on a pill or a button clicks the original.
const VP_FOLD_CSS = `
  .pf-sense { position:relative; height:0; }
  .pf-sense, .pf-fold, .pf-top, .pf-tabs { overflow-anchor:none; }
  .pf-sense > i { position:absolute; left:0; width:1px; height:1px; pointer-events:none; visibility:hidden; }
  .pf-sense > .pf-s1 { top:24px; } .pf-sense > .pf-s2 { top:8px; }
  .pf-fold { display:none; position:sticky; top:0; z-index:6; container-type:inline-size; color:var(--primary-text-color);
             background:var(--card-background-color, #fff); border-bottom:1px solid var(--divider-color, rgba(0,0,0,.12));
             box-shadow:0 2px 8px rgba(0,0,0,.08); }
  :host([pf-folded]) .pf-fold { display:block; }
  .pf-fold.pf-measure { display:block; position:absolute; visibility:hidden; }
  :host([pf-folded]) .pf-top, :host([pf-folded]) .pf-tabs { display:none !important; }
  .pf-bar { display:flex; flex-wrap:wrap; align-items:center; column-gap:12px; min-height:64px; padding:0 16px; box-sizing:border-box; }
  .pf-menu { flex:none; display:flex; margin-inline:-8px -4px; color:var(--primary-text-color); }
  .pf-menu[hidden] { display:none; }
  .pf-ic { flex:none; width:40px; height:40px; border-radius:50%; display:grid; place-items:center; color:var(--pf-accent);
           background:color-mix(in srgb, currentColor 14%, transparent); }
  .pf-ic svg, .pf-ic img { width:22px; height:22px; fill:currentColor; }
  .pf-ic ha-icon, .pf-ic ha-svg-icon { --mdc-icon-size:22px; }
  .pf-names { display:flex; flex-direction:column; flex:0 1 auto; min-width:0; max-width:260px; }
  .pf-t { font-size:17px; font-weight:700; line-height:1.2; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .pf-s { font-size:12.5px; line-height:1.3; color:var(--secondary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .pf-s:empty { display:none; }
  .pf-pills { display:flex; gap:6px; flex:1 1 0; min-width:0; overflow-x:auto; scrollbar-width:none; padding:8px 6px 6px 2px; }
  .pf-pills::-webkit-scrollbar { display:none; }
  .pf-pill { all:unset; position:relative; flex:none; width:48px; height:40px; box-sizing:border-box; border-radius:999px; cursor:pointer;
             display:grid; place-items:center; color:var(--primary-text-color); border:1px solid var(--divider-color, rgba(0,0,0,.12)); }
  .pf-pill:hover { background:color-mix(in srgb, currentColor 6%, transparent); }
  .pf-pill[aria-selected="true"] { color:var(--pf-accent); border:1.5px solid var(--pf-accent); }
  .pf-pill:focus-visible { outline:2px solid var(--pf-accent); outline-offset:2px; }
  .pf-pill svg { width:20px; height:20px; fill:currentColor; flex:none; }
  .pf-pill ha-icon { --mdc-icon-size:20px; display:flex; }
  .pf-pill .pf-l { font-size:14px; font-weight:700; }
  .pf-pill b { position:absolute; top:-5px; right:-5px; min-width:18px; height:18px; padding:0 4px; box-sizing:border-box; border-radius:999px;
               font-size:11px; font-weight:700; line-height:14px; text-align:center; color:#fff; background:var(--pf-accent);
               border:2px solid var(--card-background-color, #fff); }
  .pf-end { display:flex; align-items:center; gap:8px; flex:0 1 auto; min-width:0; margin-inline-start:auto; }
  .pf-end > :not(.pf-stat):not(.pf-acts) { min-width:0; max-width:220px; }
  .pf-stat { display:inline-flex; align-items:center; gap:6px; padding:5px 11px; border-radius:999px; font-size:12px; font-weight:600;
             white-space:nowrap; color:var(--pf-c); background:color-mix(in srgb, var(--pf-c) 14%, transparent); }
  .pf-stat > i { width:8px; height:8px; border-radius:50%; background:currentColor; flex:none; }
  .pf-stat:empty, .pf-stat[hidden] { display:none; }
  .pf-acts { display:flex; gap:8px; }
  .pf-acts > * { all:unset; box-sizing:border-box; cursor:pointer; width:40px; height:40px; border-radius:50%; display:grid; place-items:center;
                 color:var(--primary-text-color); border:1px solid var(--divider-color, rgba(0,0,0,.12)); }
  .pf-acts > *:hover { background:color-mix(in srgb, currentColor 6%, transparent); }
  .pf-acts > *:focus-visible { outline:2px solid var(--pf-accent); outline-offset:2px; }
  .pf-acts > *[disabled] { opacity:.6; cursor:default; }
  .pf-acts svg { width:20px; height:20px; fill:currentColor; }
  .pf-acts > .on { color:var(--pf-on, var(--pf-accent)); border:1.5px solid currentColor; }
  .pf-acts ha-icon { --mdc-icon-size:20px; display:flex; }
  .pf-acts .spin svg, .pf-acts .spinning svg { animation:pf-spin 1s linear infinite; }
  @keyframes pf-spin { to { transform:rotate(360deg); } }
  .pf-extra:empty { display:none; }
  .pf-subs { position:absolute; left:0; right:0; top:100%; display:flex; gap:4px; padding:0 12px; overflow-x:auto; scrollbar-width:none;
             background:var(--card-background-color, #fff); border-bottom:1px solid var(--divider-color, rgba(0,0,0,.12));
             box-shadow:0 2px 8px rgba(0,0,0,.08); }
  .pf-subs[hidden] { display:none; }
  .pf-subs::-webkit-scrollbar { display:none; }
  .pf-sub { all:unset; flex:none; display:inline-flex; align-items:center; gap:6px; padding:9px 10px 7px; cursor:pointer; font-size:13px;
            font-weight:500; color:var(--secondary-text-color); border-bottom:2px solid transparent; white-space:nowrap; --mdc-icon-size:18px; }
  .pf-sub:hover { color:var(--primary-text-color); }
  .pf-sub[aria-selected="true"] { color:var(--primary-text-color); border-bottom-color:var(--pf-accent); }
  .pf-sub[aria-selected="true"] ha-icon { color:var(--pf-accent); }
  .pf-sub:focus-visible { outline:2px solid var(--pf-accent); outline-offset:-2px; }
  @container (max-width: 600px) {
    .pf-bar { min-height:0; padding:12px 12px 0 16px; column-gap:10px; row-gap:2px; }
    .pf-names { flex:1 1 0; max-width:none; }
    .pf-t { font-size:17px; }
    .pf-pills { order:9; flex:1 0 100%; margin:0 -12px 0 -16px; padding:6px 12px 10px; }
    .pf-stat { width:26px; height:26px; padding:0; justify-content:center; }
    .pf-stat > span { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
    .pf-acts > *:not(:first-child) { display:none; }
    .pf-end > :not(.pf-stat):not(.pf-acts) { max-width:120px; }
    .pf-amenu .pf-acts > *, .pf-amenu .pf-acts > *:not(:first-child) { display:none; }
    .pf-amenu .pf-acts > .on { display:grid; position:relative; }
    .pf-amenu .pf-acts > .on::after { content:""; position:absolute; right:-3px; bottom:-3px; width:14px; height:14px; border-radius:50%;
      background:var(--card-background-color, #fff) no-repeat center / 12px
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23888' d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
      box-shadow:0 0 0 1px var(--divider-color, rgba(0,0,0,.12)); }
    .pf-amenu.pf-open .pf-acts { position:absolute; z-index:3; right:8px; top:8px; flex-direction:column; padding:6px; border-radius:26px;
      background:var(--card-background-color, #fff); box-shadow:0 6px 18px rgba(0,0,0,.18); }
    .pf-amenu.pf-open .pf-acts > * { display:grid; }
    .pf-amenu.pf-open .pf-acts > .on::after { display:none; }
  }
`;

/**
 * Folds the panel's top bar on scroll. `o`: `top` and `tabs` (the top bar and the tab row), `tab` (a tab, in the
 * row), `key` (a tab's id, from the button), `icons` (id → SVG path), `badge` (a tab's count, in it), `name`, `sub`,
 * `icon`, `status` (in the top bar), `acts` (its round buttons), `accent` (CSS colour), `extra` (an element shown
 * under the bar when folded, such as a sub-tab row: moved there while folded), `side` (an element moved before the
 * status pill while folded, such as an account picker), `subtab` (the sub-tabs of the tab shown, in the page:
 * mirrored in a row under the folded bar), `mount` (the node the folded bar goes before, when not the top bar), `menu` (() => ({ hass, narrow,
 * show })) for Home Assistant's menu button, `css` (the panel's own rules while folded; the folded bar's height is
 * `--pf-h` on the panel), `actsMenu` (narrow: only the active button `.on`, which opens the others, such as alarm
 * modes), `folded` (start folded: the page was drawn again while folded), `badgeColors` (the counts take the colours of the tabs' own badges), `skip` (() => true while the top bar must not fold). Returns { sync, detach }, or null when the panel has no top bar.
 */

function vpPanelFold(host, o) {
  const root = host.shadowRoot;
  const q = (sel) => (sel ? root?.querySelector?.(sel) : null);
  const top = q(o.top);
  const tabs = q(o.tabs);
  host.removeAttribute?.("pf-folded");
  if (!root || !top || !tabs || typeof root.querySelector !== "function") return null;
  if (!root.getElementById?.("pf-style")) {
    const style = document.createElement("style");
    style.id = "pf-style";
    style.textContent = VP_FOLD_CSS + (o.css || "");
    root.appendChild(style);
  }
  top.classList.add("pf-top");
  tabs.classList.add("pf-tabs");
  const sense = document.createElement("div");
  sense.className = "pf-sense";
  sense.setAttribute("aria-hidden", "true");
  sense.innerHTML = '<i class="pf-s1"></i><i class="pf-s2"></i>';
  const fold = document.createElement("div");
  fold.className = "pf-fold";
  fold.style.setProperty("--pf-accent", o.accent);
  if (o.actsMenu) fold.classList.add("pf-amenu");
  fold.innerHTML = `<div class="pf-bar"><span class="pf-menu" hidden></span><span class="pf-ic" aria-hidden="true"></span>
    <div class="pf-names"><span class="pf-t"></span><span class="pf-s"></span></div>
    <div class="pf-pills" role="tablist"></div>
    <div class="pf-end"><span class="pf-stat" role="status"></span><div class="pf-acts"></div></div></div><div class="pf-extra"></div><div class="pf-subs" role="tablist" hidden></div>`;
  const at = o.mount || top;
  at.parentNode.insertBefore(sense, at);
  at.parentNode.insertBefore(fold, at);
  const el = (c) => fold.querySelector(c);
  // Home Assistant's menu button, in a shadow root of its own: the panel's own look-ups of its menu button never
  // find this one
  const menuBtn = document.createElement("ha-menu-button");
  el(".pf-menu").attachShadow?.({ mode: "open" })?.append(menuBtn);
  // A copy keeps the icons of its ha-icon elements, which panels often set as a property (not copied by cloneNode)
  const copyIcons = (from, to) => {
    const a = from.matches?.("ha-icon") ? [from] : [...from.querySelectorAll("ha-icon")];
    const b = to.matches?.("ha-icon") ? [to] : [...to.querySelectorAll("ha-icon")];
    a.forEach((n, i) => {
      const icon = n.icon || n.getAttribute("icon");
      if (b[i] && icon) b[i].setAttribute("icon", icon);
    });
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
  let folded = false;
  let queued = false;
  let extraHome = null;
  let sideHome = null;

  const tabButtons = () => [...tabs.querySelectorAll(o.tab)];
  const tabLabel = (b) => {
    const clone = b.cloneNode(true);
    for (const n of clone.querySelectorAll?.(`${o.badge || ".badge"}, ha-menu-button, svg`) || []) n.remove();
    return (b.getAttribute("aria-label") || clone.textContent || "").trim();
  };
  const isActive = (b) => b.classList.contains("active") || b.getAttribute("aria-selected") === "true";

  const sync = () => {
    queued = false;
    if (!folded) return;
    const iconBox = q(o.icon);
    const icon = iconBox?.querySelector("svg, ha-icon, ha-svg-icon, img");
    const iconCopy = icon?.cloneNode(true);
    if (iconCopy) copyIcons(icon, iconCopy);
    el(".pf-ic").replaceChildren(...(iconCopy ? [iconCopy] : []));
    // The icon keeps the colour of its state, as in the top bar
    el(".pf-ic").style.color = iconBox && !o.iconAccent ? getComputedStyle(iconBox).color : "";
    el(".pf-t").textContent = (q(o.name)?.textContent || "").trim();
    el(".pf-s").textContent = (q(o.sub)?.textContent || "").trim();
    const st = q(o.status);
    const stat = el(".pf-stat");
    const text = (st?.textContent || "").trim();
    stat.hidden = !text;
    if (text) {
      stat.style.setProperty("--pf-c", getComputedStyle(st).color || "var(--pf-accent)");
      stat.setAttribute("aria-label", text);
      stat.innerHTML = `<i></i><span>${esc(text)}</span>`;
    }
    const focused = root.activeElement?.closest?.(".pf-pill")?.dataset.i;
    const shown = tabs.hidden ? [] : tabButtons();
    el(".pf-pills").innerHTML = (shown.length > 1 ? shown : [])
      .map((b, i) => {
        const id = o.key(b);
        const label = tabLabel(b);
        const badgeEl = b.querySelector(o.badge || ".badge");
        const count = (badgeEl?.textContent || "").trim();
        // The count in the colour of its tab's own badge (its tone), where the panel colours them
        let tone = "";
        if (count && o.badgeColors) {
          const cs = getComputedStyle(badgeEl);
          tone = ` style="background:${cs.backgroundColor};color:${cs.color}"`;
        }
        const path = o.icons[id];
        const own = path ? null : b.querySelector("svg, ha-icon");
        const ownIcon = own?.localName === "ha-icon" ? own.icon || own.getAttribute("icon") : null;
        const glyph = !path
          ? own
            ? ownIcon
              ? `<ha-icon icon="${esc(ownIcon)}" aria-hidden="true"></ha-icon>`
              : own.outerHTML
            : `<span class="pf-l" aria-hidden="true">${esc(label.slice(0, 1))}</span>`
          : path.startsWith("mdi:")
            ? `<ha-icon icon="${esc(path)}" aria-hidden="true"></ha-icon>`
            : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
        const on = isActive(b);
        return `<button class="pf-pill" role="tab" data-i="${i}" aria-selected="${on}" tabindex="${on ? 0 : -1}" title="${esc(label)}" aria-label="${esc(count ? `${label} (${count})` : label)}">${glyph}${count ? `<b aria-hidden="true"${tone}>${esc(count)}</b>` : ""}</button>`;
      })
      .join("");
    if (focused !== undefined) el(`.pf-pill[data-i="${focused}"]`)?.focus({ preventScroll: true });
    // The active pill in sight in a scrolling row, without scrolling the page
    const row = el(".pf-pills");
    const act = el(".pf-pill[aria-selected=true]");
    if (act && (act.offsetLeft < row.scrollLeft || act.offsetLeft + act.offsetWidth > row.scrollLeft + row.clientWidth)) {
      row.scrollLeft = Math.max(0, act.offsetLeft - 16);
    }
    // The sub-tabs of the tab shown (in the page, under the top bar), mirrored in a row under the folded bar
    const subs = o.subtab ? [...root.querySelectorAll(o.subtab)].filter((b) => !fold.contains(b)) : [];
    const subRow = el(".pf-subs");
    subRow.hidden = subs.length < 2;
    subRow.innerHTML = subs.length < 2 ? "" : subs
      .map((b, i) => {
        const on = isActive(b);
        const hi = b.querySelector("ha-icon");
        const ic = hi && (hi.icon || hi.getAttribute("icon"));
        return `<button class="pf-sub" role="tab" data-s="${i}" aria-selected="${on}" tabindex="${on ? 0 : -1}">${ic ? `<ha-icon icon="${esc(ic)}" aria-hidden="true"></ha-icon>` : ""}${esc(tabLabel(b))}</button>`;
      })
      .join("");
    subRow.onclick = (ev) => {
      const sb = ev.target.closest?.(".pf-sub");
      if (sb) subs[Number(sb.dataset.s)]?.click();
    };
    const acts = el(".pf-acts");
    acts.textContent = "";
    for (const a of o.acts ? root.querySelectorAll(o.acts) : []) {
      if (a.offsetParent === null && !top.contains(a)) continue;
      const c = a.cloneNode(true);
      copyIcons(a, c);
      c.removeAttribute("id");
      // An active button (`.on`) keeps the colour of its state
      if (c.classList.contains("on")) c.style.setProperty("--pf-on", getComputedStyle(a).color);
      if (c.tagName !== "A") {
        // The panel's own click handlers see the original only (its data-* stay off the copy)
        for (const n of [c, ...c.querySelectorAll("*")]) for (const at of [...n.attributes]) if (at.name.startsWith("data-")) n.removeAttribute(at.name);
        c.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          // Narrow, with `actsMenu`: the active button opens the list of the others first
          if (o.actsMenu && fold.clientWidth <= 600 && (!fold.classList.contains("pf-open") || c.classList.contains("on"))) {
            fold.classList.toggle("pf-open");
            return;
          }
          fold.classList.remove("pf-open");
          a.click();
        });
      }
      acts.appendChild(c);
    }
    const m = o.menu?.();
    el(".pf-menu").hidden = !m?.show;
    if (m) {
      menuBtn.hass = m.hass;
      menuBtn.narrow = m.narrow;
    }
  };
  const queue = () => {
    if (queued || !folded) return;
    queued = true;
    requestAnimationFrame(sync);
  };

  const setFolded = (v) => {
    if (v === folded) return;
    if (v) {
      const t = top.getBoundingClientRect();
      const b = tabs.getBoundingClientRect();
      if (!t.height || o.skip?.()) return; // top bar hidden (Settings): the tabs alone stay sticky
      const extra = q(o.extra);
      // The room of the top bar and the tabs (and an extra row), by their heights: the tabs may be stuck at the top
      // already (a jump down the page), where their position says nothing of the room they take in the page
      const room = t.height + b.height + (extra ? extra.getBoundingClientRect().height : 0);
      folded = true;
      sync();
      if (extra) {
        extraHome = [extra.parentNode, extra.nextSibling];
        el(".pf-extra").appendChild(extra);
      }
      const side = q(o.side);
      if (side) {
        sideHome = [side.parentNode, side.nextSibling];
        el(".pf-end").prepend(side);
      }
      // Measured out of the flow first, so that the content never moves (nor the browser's scroll anchoring with it)
      fold.style.width = `${t.width}px`;
      fold.classList.add("pf-measure");
      const h = fold.offsetHeight;
      fold.classList.remove("pf-measure");
      fold.style.width = "";
      fold.style.marginBottom = `${Math.round(room - h)}px`;
      host.style.setProperty("--pf-h", `${h}px`);
      host.setAttribute("pf-folded", "");
    } else {
      folded = false;
      const extra = el(".pf-extra").firstElementChild;
      if (extra && extraHome) extraHome[0].insertBefore(extra, extraHome[1] && extraHome[1].parentNode === extraHome[0] ? extraHome[1] : null);
      extraHome = null;
      const side = sideHome && el(".pf-end").firstElementChild;
      if (side && !side.matches(".pf-stat")) sideHome[0].insertBefore(side, sideHome[1] && sideHome[1].parentNode === sideHome[0] ? sideHome[1] : null);
      sideHome = null;
      host.removeAttribute("pf-folded");
      fold.style.marginBottom = "";
    }
  };

  el(".pf-pills").addEventListener("click", (ev) => {
    const p = ev.target.closest?.(".pf-pill");
    if (p) tabButtons()[Number(p.dataset.i)]?.click();
  });
  el(".pf-pills").addEventListener("keydown", (ev) => {
    const step = ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? -1 : 0;
    const p = ev.target.closest?.(".pf-pill");
    if (!step || !p) return;
    ev.preventDefault();
    const all = [...el(".pf-pills").children];
    all[(Number(p.dataset.i) + step + all.length) % all.length]?.focus();
  });

  // The list of buttons opened (narrow, `actsMenu`) closes at a click elsewhere
  const closeMenu = (ev) => {
    if (fold.classList.contains("pf-open") && !ev.composedPath().includes(el(".pf-acts"))) fold.classList.remove("pf-open");
  };
  if (o.actsMenu) root.addEventListener("click", closeMenu, true);
  let io = null;
  if (typeof IntersectionObserver === "function") {
    const [s1, s2] = sense.children;
    io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const above = !e.isIntersecting && e.boundingClientRect.top < (e.rootBounds?.top ?? 0);
        if (e.target === s1 && above) setFolded(true);
        if (e.target === s2 && e.isIntersecting) setFolded(false);
      }
    });
    io.observe(s1);
    io.observe(s2);
  }
  const mo = typeof MutationObserver === "function" ? new MutationObserver(queue) : null;
  mo?.observe(top, { subtree: true, childList: true, characterData: true, attributes: true });
  mo?.observe(tabs, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class", "aria-selected", "hidden"] });
  // Drawn again while folded (a panel that rewrites its page): folded straight away, without a frame unfolded
  if (o.folded) setFolded(true);
  return {
    sync: queue,
    detach() {
      root.removeEventListener?.("click", closeMenu, true);
      io?.disconnect();
      mo?.disconnect();
      setFolded(false);
      sense.remove();
      fold.remove();
      host.removeAttribute("pf-folded");
    },
  };
}

// ── Phones: the header ──
// Home Assistant keeps a panel clear of the screen's edges (the status bar, a camera or a status capsule at the side) by
// padding around it. The header, the tabs and the folded bar are drawn up to the edges all the same, their content
// staying clear: the padding is measured on the element around the panel and handed to the styles as `--ph-t`, `--ph-r`
// and `--ph-l` (0 where there is none). With `phone_header: tall`, a panel under 600 px gets a 128 px header, the scene
// under the title and the buttons (`ph-tall` on the panel).
export const vpPhone = (host, choice) => {
  const around = host.parentElement;
  const style = around && typeof getComputedStyle === "function" ? getComputedStyle(around) : null;
  const px = (side) => Math.max(0, Math.round(Number.parseFloat(style?.[`padding${side}`]) || 0));
  // Not laid out yet (its first render): the page's width, until the next measure
  const width = host.clientWidth || globalThis.innerWidth || 0;
  for (const [name, side] of [["t", "Top"], ["r", "Right"], ["l", "Left"]]) host.style?.setProperty?.(`--ph-${name}`, `${px(side)}px`);
  host.toggleAttribute?.("ph-tall", choice === "tall" && width > 0 && width < 600);
};

/** Keeps the header measured: when the panel comes in, when the window changes, and on `_phone()` after a new setting. */
const vpPhoneWatch = (Panel, choice) => {
  const { connectedCallback, disconnectedCallback } = Panel.prototype;
  Panel.prototype._phone = function () {
    vpPhone(this, choice(this));
  };
  Panel.prototype.connectedCallback = function (...args) {
    this._onPhone ??= () => this._phone();
    globalThis.addEventListener?.("resize", this._onPhone);
    this._phone();
    return connectedCallback?.apply(this, args);
  };
  Panel.prototype.disconnectedCallback = function (...args) {
    globalThis.removeEventListener?.("resize", this._onPhone);
    return disconnectedCallback?.apply(this, args);
  };
};

const VP_PHONE_CSS = `
  .banner { margin:calc(-1 * var(--ph-t,0px)) calc(-1 * var(--ph-r,0px)) 0 calc(-1 * var(--ph-l,0px)); }
  /* A see-through border at the sides: the row's background runs under it, no tab does. */
  .tabs, .pf-fold { margin-inline:calc(-1 * var(--ph-l,0px)) calc(-1 * var(--ph-r,0px)); border-inline:0 solid transparent;
    border-left-width:var(--ph-l,0px); border-right-width:var(--ph-r,0px); }
  .pf-fold { padding-top:var(--ph-t,0px); }
  .banner { height:calc(90px + var(--ph-t,0px)); }
  :host(:not([theme-background])) { box-shadow:var(--ph-r,0px) 0 0 0 color-mix(in srgb, var(--vp-accent) 4%, var(--primary-background-color, #f3f6fc)); }
  .vp-bscene { right:calc(8px + var(--ph-r,0px)); }
  .htext { top:var(--ph-t,0px); left:calc(8px + var(--ph-l,0px)); right:calc(min(500px, 100% - 392px) + 12px + var(--ph-r,0px)); }
  @container vp-bar (max-width: 640px) { .htext { right:calc(8px + var(--ph-r,0px)); } }
  :host([ph-tall]) .banner { height:calc(128px + var(--ph-t,0px)); }
  :host([ph-tall]) .htext { bottom:72px; }
  :host([ph-tall]) .hsub { display:block; }
  :host([ph-tall]) .halert { padding:2px 4px; } :host([ph-tall]) .halert > span { display:none; }
  /* The map fades out under the title */
  :host([ph-tall]) .banner.at-map::after { content:""; position:absolute; inset:0 0 72px; background:linear-gradient(#f6faff 80%, transparent); }
  :host([ph-tall]) .banner.at-map.night::after { background:linear-gradient(#111c30 80%, transparent); }
  :host([ph-tall]) .htext { z-index:1; }
  :host([ph-tall]) .vp-bscene { display:block; right:calc(4px + var(--ph-r,0px)); height:62px; width:calc(100% - 8px - var(--ph-r,0px) - var(--ph-l,0px)); max-width:500px; }
`;

/**
 * ev-charger-card / ev-charger-mini-card: an EV charger, illustrated. The wallbox, its cable and the car, with energy flowing
 * while it charges; the session in three tiles; pause / start, the current limit and the cable lock.
 * https://github.com/juju35/ha-ev-charger-card
 */

// Colour of each state: on the badge, the pill, the LED ring, the cable and the battery bar.
const EV_ACCENTS = { charging: "#2f80ed", waiting: "#e8a33d", done: "#2e9d5a", idle: "#9aa3ae", error: "#e5484d", offline: "#9aa3ae" };
const EV_ICONS = {
  charging: "mdi:ev-station",
  waiting: "mdi:ev-plug-type2",
  done: "mdi:battery-charging-100",
  idle: "mdi:ev-station",
  error: "mdi:alert-circle-outline",
  offline: "mdi:lan-disconnect",
};

// The cars, seen from the side, rear to the wallbox: each one is its wheels (rear and front axle, radius, wheel arch,
// sill), its body and window outlines, its lights, door lines, handles and mirror, drawn by `evCar` with the same
// paint, glass, aero wheels and shadows. The charging port sits on the rear wing, at the same place on every car,
// where the cable ends.
const EV_VEHICLES = {
  // A small retro hatchback, drawn on its own (evCityCar): the default one.
  retro_city: null,
  // A fastback saloon: long bonnet, sloping roof, body-coloured roof above the windows.
  sedan: {
    R: 242, F: 378, r: 19, sill: 146, top: 87, shadow: [310, 124],
    body: "M204 146 C199 146 197 143 197 139 L197 126 C197 120 198 115 201 112 L214 108.5 C238 99 262 90 292 88 C306 87.2 318 87.6 328 89.5 C340 92 352 99 362 105.5 C384 107.5 404 110 413 114 C419 117 421 122 421 128 L421 138 C421 143 418 146 413 146",
    glass: "M219 108.2 C240 99.6 263 90.9 292 89 C306 88.2 318 88.6 327.6 90.4 C339 93 350 99.4 357.6 105.2 L356.6 107.8 Z",
    refl: "M232 102.6 C252 95.6 272 92 292 90.8",
    pillars: "M313 89.6 L316 107.6",
    shoulder: "M214 109.5 C262 110 340 109 362 107.5 C388 109.5 405 112 413 115",
    crease: "M206 122 C260 121 330 121.5 400 123",
    doors: "M316 108.5 C315.5 120 316 132 317.5 140 M268 108.5 C266 116 265.5 120 266 124",
    handles: [292, 333, 112.4],
    mirror: "M350 104.5 C352 101 357 100.5 360 102 L360 106.5 L351 106.5 Z",
    head: "M403 115.4 C409 116.2 415 117.6 419.5 120",
    tail: "M197.6 116 C202 112.5 207 110.6 214 109.2",
    sideskirt: "M262 141.5 L356 141.5",
  },
  // A five-door hatchback: short bonnet, long roof, an upright tailgate, a body-coloured rear pillar.
  hatch: {
    R: 240, F: 368, r: 18.5, sill: 146, top: 88, shadow: [302, 108],
    body: "M207 146 C202 146 200 143 200 139 L200 116 C200 108 202 101.5 206 97 L211 92.6 C218 89.6 232 88.4 252 88.2 L300 88 C312 88.2 320 90.4 328 94.6 C336 99 344 104 350 107.4 C370 109.2 388 111.8 396 115 C401 117.6 403.6 122 403.6 128 L403.6 138 C403.6 143 401 146 397 146",
    glass: "M214 103 L216 96.6 C221 93 234 92.2 254 92 L298 91.9 C308 92.1 314 93.8 320 97 C327 101 334 104.6 339 107.6 L214 107.6 Z",
    refl: "M220 100 C238 94 262 93 288 92.6",
    pillars: "M268 92 L269.5 107.6",
    cpillar: "M232 92.4 C228.6 98 227.6 103 227.6 107.6",
    shoulder: "M204 109 L340 109 C364 110.6 384 113 396 116",
    crease: "M204 124 C250 123 320 123.4 394 125",
    doors: "M270 108.4 C269.6 120 270 131 271 140 M236 108.4 C235 114 235 118 236 123",
    handles: [248, 302, 112],
    mirror: "M334 104 C336 100.6 341 100 344 101.6 L344 106.4 L335 106.4 Z",
    head: "M384 114 C390 115 396 116.8 400.6 119.6",
    tail: "M200.6 113 L200.6 103.6 C201.4 100.6 203.4 98.4 206 97.2",
  },
  // An estate: a long flat roof down to an upright tailgate, a rear quarter window behind the rear doors.
  estate: {
    R: 242, F: 380, r: 19, sill: 146, top: 88, shadow: [310, 124],
    body: "M204 146 C199.5 146 197.5 143 197.5 139 L197.5 116 C197.5 108 199 102 202 97.6 L207 92 C214 89.6 226 89 244 88.8 L310 88.4 C324 88.6 334 91 344 96 C352 100 360 104.6 367 107.6 C388 109.4 404 112 412.6 115.6 C418.6 118.6 421 123 421 129 L421 138.6 C420.6 143.4 418 146 413 146",
    glass: "M209 104 L211 96.4 C216 93.4 228 92.8 246 92.6 L308 92.3 C320 92.5 330 94.6 338 98.6 C346 102.6 352 105.6 356.6 108.4 L209 108.4 Z",
    refl: "M216 100 C240 94.4 270 93.2 300 93",
    pillars: "M304 92.4 L305.4 108.4",
    cpillar: "M250 92.6 L250.4 108.4",
    shoulder: "M202 110 L356 110 C384 111.6 404 114 412.6 117",
    crease: "M202 124 C260 123 330 123.4 404 125",
    doors: "M305.4 109.4 C305 120 305.4 131 306.4 140 M251 109.4 C250 115 249.8 119 250.4 123.6",
    handles: [280, 330, 113.2],
    mirror: "M352 104.6 C354 101.2 359 100.6 362 102.2 L362 107.2 L353 107.2 Z",
    head: "M402 115.6 C409 116.4 415.4 118 419.6 121",
    tail: "M198.2 114 L198.2 104 C199 100.4 201 98 204 96.6",
    sideskirt: "M264 141.5 L358 141.5",
  },
  // A fastback crossover: tall, one rounded roofline in black glass from the windscreen down to a small lip on the
  // hatch, a short sloping bonnet, grey aero wheel covers.
  crossover: {
    R: 243, F: 378, r: 20, sill: 144, top: 82, shadow: [310, 124], aero: true,
    body: "M205 146 C200 146 198 143 198 139 L198 120 C198 113 200 108.5 204 105.6 L210.4 103 C222 98.4 236 89.4 252 85.6 C268 82.6 284 82 300 81.8 C326 81.6 346 88 374 101 C392 103.4 406 106.5 413.6 110.4 C419 113.4 421.4 118.4 421.4 125 L421 138.6 C420.6 143.4 418 146 413 146",
    glass: "M212.6 103.4 C225 97 238 89.6 253 86.4 C268 83.4 284 82.8 300 82.6 C326 82.4 345 88.8 371.6 101.4 L370 102.6 C320 102 268 101.8 214 103.6 Z",
    panes: "M318 102 L318 87 C334 87.2 349 92.8 362 100.6 L361 102 Z M311.6 102 L311.6 86.2 C292 86 270 89 254 95.2 L252 102 Z M247.6 98.4 C238 100.4 230 101.8 223 102.4 L247 102.4 Z",
    refl: "M236 94 C258 87 282 84.2 306 83.8",
    pillars: "M314.8 85.4 L314.8 102.4",
    shoulder: "M210 104.8 C260 105.2 330 104.4 374 102.4 C392 104.8 405 107.4 413 111",
    crease: "M204 122 C260 121 330 121.4 402 123",
    doors: "M316 103.6 C315.6 116 316 128 317.4 137 M250 103.6 C249 110 248.6 115 249.2 120",
    handles: [290, 336, 107.6],
    mirror: "M362 99.8 C364 96.8 368.6 96.4 371.4 97.8 L371.4 102.4 L363 102.4 Z",
    head: "M402 108.4 C409 109 415.4 110.8 419.2 114.4",
    tail: "M198.8 113.6 C200.4 109.6 203.6 106.4 208.4 104.6 L215 103.4",
    sideskirt: "M267 140.6 L354 140.6",
  },
  // A coupé SUV: an SUV's height and cladding under a roof sloping down to the tailgate.
  coupe_suv: {
    R: 244, F: 376, r: 20.5, sill: 143, top: 80, shadow: [310, 124], cladding: true,
    body: "M205 146 C200 146 198 143 198 139 L198 114 C198 108 199.6 104 202.6 101.6 L209 99.4 C222 94.4 238 86 262 82.6 C278 80.8 300 80.6 318 81.2 C330 81.6 338 83 346 87 C354 91 362 96.6 368 101 C388 103 404 106 412 110 C418 113 421 118 421 124 L421 139 C421 143 418 146 414 146",
    glass: "M212 101.4 C224 96 240 88.6 262 85.8 C278 84 300 84 318 84.6 C328 85 335 86.6 342 90 C350 94 356 98.5 361 102.6 L213 102.6 Z",
    refl: "M226 97 C246 89.4 272 86 300 85.6",
    pillars: "M252 87.4 L252.4 102.6 M305 84.6 L307 102.6",
    shoulder: "M206 104.2 L362 104.2 C386 106 404 108.5 413 112",
    crease: "M203 121 C260 120 330 120.5 404 122",
    doors: "M306 104 C305.6 116 305.8 126 306.6 136 M254 104 C253 112 253 116 254 120",
    handles: [282, 333, 108.6],
    mirror: "M356 99.5 C358 96 363 95.5 366 97 L366 102 L357 102 Z",
    head: "M402 110.5 C409 111.6 415 113.4 419.8 116.6",
    tail: "M198.6 112 L198.6 105 C199.6 102.6 202 101 205 100.2",
  },
  // A small urban SUV: short and tall, roof rails, black wheel-arch cladding.
  small_suv: {
    R: 240, F: 356, r: 19.5, sill: 143, top: 82, shadow: [296, 104], cladding: true,
    body: "M207 146 C202 146 200 143 200 139 L200 110 C200 102 202 96 206 92 L211 87.4 C218 84 230 82.6 248 82.4 L290 82.2 C300 82.4 307 84 314 88.4 C322 93.4 330 99 336 102.6 C356 104.4 372 107.6 380 111.6 C386 114.6 389 119 389 125 L389 139 C389 143 386 146 382 146",
    glass: "M213 98 L215 91.4 C220 87.6 232 86.6 250 86.4 L288 86.3 C297 86.5 303 88 309 91.6 C316 96 322 99.6 327 102.4 L213 102.4 Z",
    refl: "M220 95 C236 89.6 258 87.6 284 87.2",
    pillars: "M272 86.4 L273.4 102.4",
    cpillar: "M232 86.6 C229 92 228 97 228 102.4",
    rails: "M222 84.6 C230 82.4 240 81.6 252 81.4 L292 81.2",
    shoulder: "M204 104.4 L330 104.4 C352 106 372 108.6 381 112.6",
    crease: "M204 121 C250 120 310 120.4 382 122",
    doors: "M274 103.6 C273.6 116 274 126 274.8 136 M232 103.6 C231 110 231 114 232 119",
    handles: [250, 300, 108.2],
    mirror: "M322 98.4 C324 95 329 94.4 332 96 L332 101 L323 101 Z",
    head: "M370 110.4 C376 111.4 381 113.2 385.6 116.4",
    tail: "M200.6 110 L200.6 99",
  },
  // A crossover SUV: taller, roof rails, black wheel-arch and sill cladding.
  suv: {
    R: 244, F: 376, r: 20.5, sill: 143, top: 80, shadow: [310, 124], cladding: true,
    body: "M205 146 C200 146 198 143 198 139 L198 112 C198 104 201 98 206 95 L214 89 C222 84.5 236 82 260 81 L318 80.5 C330 80.5 338 82 346 86 C354 90 362 96 368 101 C388 103 404 106 412 110 C418 113 421 118 421 124 L421 139 C421 143 418 146 414 146",
    glass: "M214 99 L217 92 C224 88 238 86 262 85.4 L318 85 C328 85 335 86.5 342 90 C350 94 356 98.5 361 102.6 L215 102.6 Z",
    refl: "M222 96 C240 90 268 88 300 87.6",
    pillars: "M248 85.6 L250 102.6 M305 85.2 L307 102.6",
    rails: "M228 83.2 C238 81.4 250 80.4 262 80 L326 79.8",
    shoulder: "M202 104.5 L362 104.5 C386 106 404 108.5 413 112",
    crease: "M203 121 C260 120 330 120.5 404 122",
    doors: "M306 104 C305.6 116 305.8 126 306.6 136 M252 104 C251 112 251 116 252 120",
    handles: [282, 333, 108.6],
    mirror: "M356 99.5 C358 96 363 95.5 366 97 L366 102 L357 102 Z",
    head: "M402 110.5 C409 111.6 415 113.4 419.8 116.6",
    tail: "M198.6 110 L198.6 99.5 C199.5 97 201.5 95.5 204 94.6",
  },
  // A city car: short, upright, two short overhangs.
  city: {
    R: 238, F: 350, r: 17.5, sill: 146, top: 83, shadow: [293, 100],
    body: "M207 146 C202 146 200 143 200 139 L200 112 C200 104 202 98 206 94 L211 89 C217 85 228 83.5 246 83.2 L292 83 C302 83.2 309 85 316 89.5 C323 94 330 99.5 336 104 C356 106 372 109 380 113 C384 116 386 120 386 126 L386 138 C386 143 383 146 379 146",
    glass: "M214 100 L216 93 C221 89 232 87.5 248 87.4 L290 87.3 C299 87.5 305 89 310.5 92.5 C317 97 322.5 100.5 327 104 L214 104 Z",
    refl: "M220 97 C236 91 258 89.4 284 88.6",
    pillars: "M270 87.4 L271.5 104",
    shoulder: "M204 106 L330 106 C352 107.5 370 110 380 114",
    crease: "M205 121 C250 120 310 120.5 380 122",
    doors: "M272 105 C271.6 118 272 130 273 140 M232 105 C231 112 231 116 232 121",
    handles: [250, 300, 109.6],
    mirror: "M322 100.5 C324 97 329 96.5 332 98 L332 103 L323 103 Z",
    head: "M372 111.8 C378 112.8 382 114.4 385.4 117",
    tail: "M200.6 110 L200.6 101",
  },
  // An MPV / van: a tall box, a short bonnet, a sliding rear door and an upright tailgate.
  van: {
    R: 240, F: 374, r: 19, sill: 145, top: 72, shadow: [309, 122],
    body: "M205 146 C200.5 146 198.5 143 198.5 139 L198.5 86 C198.5 79 202 74.4 210 73.6 L330 72.4 C340 72.6 346 74.4 350 78 C356 84 364 93 370 100.6 C388 102.8 404 106 411.6 110 C417.6 113 420 118 420 124 L420 138.6 C420 143.4 417.4 146 412.6 146",
    glass: "M206 98 L206 82 C206 79 208 77.6 212 77.4 L330 76.4 C337 76.4 341 77.8 344 80.6 C350 86.6 356 93.6 362 100.8 L206 100.8 Z",
    refl: "M214 92 C240 82 280 79 320 78.4",
    pillars: "M262 77 L262.6 100.8 M318 76.6 L320 100.8",
    shoulder: "M202 103.4 L362 103.4 C388 105 404 108 412 111.6",
    crease: "M202 122 C260 121 330 121.4 404 123",
    doors: "M321 101.8 C320.6 116 321 128 322 138 M262.6 101.8 L262.6 138",
    handles: [296, 334, 107.4],
    mirror: "M358 96 C360 92.6 365 92 368 93.6 L368 99 L359 99 Z",
    head: "M400 109.6 C407 110.6 413.6 112.6 418 116",
    tail: "M199.2 112 L199.2 92",
    sideskirt: "M262 141 L352 141",
  },
};
// A number per card on the page: the ids of its illustration's gradients, masks and paths stay its own.
const EV_CABLE = "M78 133 C78 180, 150 186, 184 162 S 207 128 213 121";
const EV_CABLE_NOSE = "M78 133 C78 180, 150 190, 176 162 S 184 132 198 130";
const EV_CABLE_HANGING = "M78 133 C78 172, 118 174, 120 150 C121 138, 112 132, 104 132";

const evN = (n) => +n.toFixed(1);
// The paints of `color`; none: white in a light theme, graphite in a dark one.
const EV_COLORS = { white: "#f3f5f8", silver: "#c9ced5", grey: "#6b727c", black: "#2a2d32", blue: "#2f5d9e", red: "#b3262e", green: "#3f6b55" };
const evMix = (a, b, t) =>
  `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("")}`;
const evPaint = (color, dark) => {
  const trim = dark ? "#121417" : "#1d2126";
  if (!EV_COLORS[color]) {
    return dark
      ? { hi: "#7b838e", base: "#4b525c", crease: "#3c424a", low: "#2a2e34", line: "#22262b", trim }
      : { hi: "#ffffff", base: "#f3f5f8", crease: "#dde2e8", low: "#c3cad3", line: "#aab2bc", trim };
  }
  // A dark theme dims the paint a little, as a garage at night.
  const base = dark ? evMix(EV_COLORS[color], "#000000", 0.18) : EV_COLORS[color];
  return { hi: evMix(base, "#ffffff", 0.4), base, crease: evMix(base, "#000000", 0.1), low: evMix(base, "#000000", 0.3), line: evMix(base, "#000000", 0.35), trim };
};
// The cut of a wheel arch in the body's outline, from the front of the arch to its rear, over the top.
const evArch = (cx, cy, r, sill) => {
  const dx = Math.sqrt(r * r - (sill - cy) ** 2);
  return `L${evN(cx + dx)} ${sill} A${r} ${r} 0 1 0 ${evN(cx - dx)} ${sill}`;
};
// A wheel: the tyre and its sidewall, the brake disc behind the spokes, then either five twin spokes and the rim's
// polished lip, or (`aero`) a flat cover with five openings; the centre cap.
const evWheel = (cx, cy, r, k, dark, aero) => {
  const rr = r * 0.7;
  const at = (rad, a) => `${evN(cx + rad * Math.cos(a))} ${evN(cy + rad * Math.sin(a))}`;
  const circle = (rad, attrs) => `<circle cx="${cx}" cy="${cy}" r="${evN(rad)}" ${attrs}/>`;
  const five = (f) => [0, 1, 2, 3, 4].map((i) => f((i * 2 * Math.PI) / 5 - Math.PI / 2 + 0.2)).join(" ");
  const face = aero
    ? `${circle(rr, `fill="url(#aw${k})"`)}<path d="${five((a) => `M${at(rr * 0.9, a - 0.36)} A${evN(rr * 0.9)} ${evN(rr * 0.9)} 0 0 1 ${at(rr * 0.9, a + 0.36)} L${at(rr * 0.52, a + 0.22)} A${evN(rr * 0.52)} ${evN(rr * 0.52)} 0 0 0 ${at(rr * 0.52, a - 0.22)} Z`)}" fill="#0b0c0e" opacity=".85"/>`
    : `<path d="${five((a) => [-0.19, 0.19].map((o) => `M${at(rr * 0.28, a + o - 0.2)} L${at(rr * 0.97, a + o - 0.095)} L${at(rr * 0.97, a + o + 0.095)} L${at(rr * 0.28, a + o + 0.2)} Z`).join(" "))}" fill="url(#rim${k})"/>${circle(rr * 0.97, `fill="none" stroke="url(#rim${k})" stroke-width="${evN(r * 0.09)}"`)}`;
  return `<g>${circle(r, `fill="url(#ty${k})"`)}${circle(r - 1.4, 'fill="none" stroke="#3a3f46" stroke-opacity=".7" stroke-width=".7"')}${circle(rr + 0.9, 'fill="#08090b"')}${circle(rr * 0.78, `fill="${dark ? "#2c3036" : "#3d4248"}"`)}${circle(rr * 0.78, 'fill="none" stroke="#5a6068" stroke-width=".6" stroke-opacity=".7"')}${face}${circle(rr * 0.3, `fill="url(#hub${k})"`)}${circle(rr * 0.12, 'fill="#9aa2ac" opacity=".7"')}${circle(rr + 0.2, 'fill="none" stroke="#fff" stroke-opacity=".28" stroke-width=".5"')}</g>`;
};
// A car of EV_VEHICLES: contact shadows, wheel wells, the body (with its curvature, arch lips and lower trim), the
// windows with their trim, the lines and details, the lights, the charging port (in the colour of the state) and the
// wheels; and its faint reflection on the floor.
const evCar = (v, { uid, dark, acc, color }) => {
  const k = `v${uid}`;
  const p = evPaint(color, dark);
  const glass = dark ? ["#2a323c", "#12171d", "#07090c"] : ["#5d6b7c", "#252d38", "#11161c"];
  const cy = 159 - v.r;
  // Tight arches: a premium car shows little gap between its tyres and its wings.
  const ar = v.r + 2.6;
  const body = `${v.body} ${evArch(v.F, cy, ar, v.sill)} ${evArch(v.R, cy, ar, v.sill)} Z`;
  const axles = [v.R, v.F];
  const arc = (cx, rad, y, sweep) => {
    const dx = Math.sqrt(rad ** 2 - (y - cy) ** 2);
    return `M${evN(cx - dx)} ${y} A${evN(rad)} ${evN(rad)} 0 1 ${sweep} ${evN(cx + dx)} ${y}`;
  };
  const well = (cx) => `<path d="${arc(cx, ar, v.sill, 1)} Z" fill="url(#wl${k})"/>`;
  // The lip of each arch: a shadow on its edge, a highlight just above.
  const lip = (cx) =>
    `<path d="${arc(cx, ar + 0.6, v.sill, 1)}" fill="none" stroke="#000" stroke-opacity="${dark ? 0.5 : 0.22}" stroke-width="1.4"/><path d="${arc(cx, ar + 2, v.sill - 1, 1)}" fill="none" stroke="${p.hi}" stroke-opacity="${dark ? 0.25 : 0.6}" stroke-width=".9"/>`;
  // Black plastic around the wheel arches (SUVs).
  const cladding = (cx) => {
    const y = v.sill + 3;
    const ro = ar + 3.2;
    const di = Math.sqrt(ar ** 2 - (y - cy) ** 2);
    return `<path d="M${evN(cx - ro + 0.2)} ${y} A${evN(ro)} ${evN(ro)} 0 0 1 ${evN(cx + ro - 0.2)} ${y} L${evN(cx + di)} ${y} A${evN(ar)} ${evN(ar)} 0 0 0 ${evN(cx - di)} ${y} Z" fill="${p.trim}" opacity=".9"/>`;
  };
  const lowY = v.cladding ? 136 : 140;
  // A lamp: its dark housing, the LED line and its glow.
  const lamp = (d, led, glow) =>
    `<path d="${d}" stroke="#16191d" stroke-width="4.4" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${led}" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${glow}" stroke-width="5" stroke-linecap="round" fill="none" opacity="${dark ? 0.5 : 0.3}" filter="url(#bl${uid})"/>`;
  const car = `
    ${axles.map(well).join("")}
    <path d="${body}" fill="url(#bd${k})"/>
    <g clip-path="url(#bc${k})">
      <rect x="190" y="70" width="240" height="90" fill="url(#cv${k})"/>
      <rect x="190" y="${lowY}" width="240" height="12" fill="${p.trim}" opacity="${v.cladding ? 0.9 : dark ? 0.6 : 0.16}"/>
      ${axles.map(lip).join("")}
    </g>
    <path d="${body}" fill="none" stroke="${p.line}" stroke-opacity=".7" stroke-width=".6"/>
    ${v.sideskirt ? `<path d="${v.sideskirt}" stroke="${p.trim}" stroke-width="4" stroke-linecap="round" opacity="${dark ? 0.8 : 0.55}"/>` : ""}
    ${v.cladding ? axles.map(cladding).join("") : ""}
    ${v.rails ? `<path d="${v.rails}" stroke="${p.trim}" stroke-width="2" stroke-linecap="round" fill="none" opacity=".9"/><path d="${v.rails}" stroke="#fff" stroke-opacity="${dark ? 0.15 : 0.35}" stroke-width=".6" fill="none" transform="translate(0 -.6)"/>` : ""}
    <path d="${v.glass}" fill="url(#gl${k})" stroke="${dark ? "#6f7781" : "#aeb6bf"}" stroke-width=".9" stroke-linejoin="round"/>
    ${v.panes ? `<path d="${v.panes}" fill="#fff" opacity="${dark ? 0.05 : 0.08}"/>` : ""}
    <g clip-path="url(#gc${k})"><path d="M190 120 L300 70 L330 70 L220 120 Z" fill="#fff" opacity="${dark ? 0.05 : 0.1}"/><path d="M${v.R + 64} 120 l50 -50 h10 l-50 50 z" fill="#fff" opacity="${dark ? 0.04 : 0.07}"/></g>
    <path d="${v.refl}" stroke="url(#rf${k})" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="${v.pillars}" stroke="#0c0e11" stroke-width="3"/>
    ${v.cpillar ? `<path d="${v.cpillar}" stroke="${p.base}" stroke-width="5"/>` : ""}
    <path d="${v.shoulder}" stroke="url(#sl${k})" stroke-width="1.3" fill="none"/>
    <path d="${v.shoulder}" stroke="#000" stroke-opacity="${dark ? 0.25 : 0.08}" stroke-width=".8" fill="none" transform="translate(0 1.6)"/>
    <path d="${v.crease}" stroke="${p.hi}" stroke-opacity="${dark ? 0.2 : 0.6}" stroke-width=".9" fill="none"/>
    <path d="${v.crease}" stroke="${p.line}" stroke-opacity=".5" stroke-width=".6" fill="none" transform="translate(0 1)"/>
    <path d="${v.doors}" stroke="${p.line}" stroke-opacity=".75" stroke-width=".6" fill="none"/>
    ${v.handles.slice(0, 2).map((x) => `<rect x="${x}" y="${v.handles[2]}" width="12" height="2" rx="1" fill="${p.line}" opacity=".75"/><rect x="${x + 1}" y="${v.handles[2] + 2}" width="10" height=".6" rx=".3" fill="#fff" opacity="${dark ? 0.15 : 0.7}"/>`).join("")}
    <path d="${v.mirror}" fill="url(#gl${k})"/>
    ${lamp(v.head, dark ? "#fff6dc" : "#ffffff", "#ffd98a")}${lamp(v.tail, "#ff4d55", "#e5484d")}
    <rect x="207" y="112.5" width="12" height="9.5" rx="3" fill="#15181c" stroke="#000" stroke-opacity=".3" stroke-width=".6"/>
    <circle cx="213" cy="117.2" r="2.3" fill="${acc}"/><circle cx="213" cy="117.2" r="5.5" fill="${acc}" opacity=".4" filter="url(#bl${uid})"/>
    ${axles.map((x) => evWheel(x, cy, v.r, k, dark, v.aero)).join("")}`;
  return `
    <defs>
      <linearGradient id="bd${k}" x1="0" x2="0" y1="${v.top}" y2="147" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${p.hi}"/><stop offset=".3" stop-color="${p.base}"/><stop offset=".44" stop-color="${p.crease}"/><stop offset=".5" stop-color="${p.base}"/><stop offset=".78" stop-color="${p.base}"/><stop offset=".9" stop-color="${p.low}"/><stop offset="1" stop-color="${p.crease}"/></linearGradient>
      <linearGradient id="cv${k}" x1="${v.body.match(/^M(\d+)/)[1] - 8}" x2="${v.shadow[0] * 2 - v.body.match(/^M(\d+)/)[1] + 16}" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#000" stop-opacity="${dark ? 0.35 : 0.14}"/><stop offset=".12" stop-color="#000" stop-opacity="0"/><stop offset=".88" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${dark ? 0.35 : 0.14}"/></linearGradient>
      <linearGradient id="gl${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${glass[0]}"/><stop offset=".55" stop-color="${glass[1]}"/><stop offset="1" stop-color="${glass[2]}"/></linearGradient>
      <linearGradient id="rf${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="${dark ? 0.12 : 0.28}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="sl${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity="${dark ? 0.25 : 0.95}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="rim${k}" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="${dark ? "#d5dae0" : "#f4f6f8"}"/><stop offset=".5" stop-color="${dark ? "#8f97a1" : "#b9c0c8"}"/><stop offset="1" stop-color="${dark ? "#5b626b" : "#7d858f"}"/></linearGradient>
      <radialGradient id="aw${k}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="${dark ? "#8d949d" : "#a9b0b8"}"/><stop offset=".7" stop-color="${dark ? "#5f666f" : "#7c848e"}"/><stop offset="1" stop-color="${dark ? "#40464d" : "#5c636c"}"/></radialGradient>
      <radialGradient id="ty${k}"><stop offset=".72" stop-color="#1c1f23"/><stop offset=".9" stop-color="#2a2e33"/><stop offset="1" stop-color="#121417"/></radialGradient>
      <radialGradient id="hub${k}" cx=".4" cy=".35"><stop offset="0" stop-color="#7a828c"/><stop offset="1" stop-color="#23272c"/></radialGradient>
      <radialGradient id="wl${k}" cy=".9" r=".9"><stop offset="0" stop-color="#050607" stop-opacity="0"/><stop offset=".5" stop-color="#0a0b0d"/><stop offset="1" stop-color="#16191d"/></radialGradient>
      <linearGradient id="fade${k}" x1="0" x2="0" y1="159" y2="182" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="${dark ? 0.22 : 0.14}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="mk${k}" maskUnits="userSpaceOnUse" x="180" y="159" width="250" height="31"><rect x="180" y="159" width="250" height="31" fill="url(#fade${k})"/></mask>
      <clipPath id="bc${k}"><path d="${body}"/></clipPath>
      <clipPath id="gc${k}"><path d="${v.glass}"/></clipPath>
    </defs>
    <g mask="url(#mk${k})"><g transform="matrix(1 0 0 -1 0 318)">${car}</g></g>
    <ellipse cx="${v.shadow[0]}" cy="158" rx="${v.shadow[1]}" ry="5.5" fill="url(#sh${uid})"/>
    ${axles.map((x) => `<ellipse cx="${x}" cy="158.6" rx="${evN(ar - 1)}" ry="2.2" fill="#000" opacity="${dark ? 0.65 : 0.4}"/>`).join("")}
    ${car}`;
};
// The retro city car, the default one, on its gradients: seen from the side, nose to the right, in a frame of its own (x 53 to
// 490, wheels on y = 288). `@` stands for the card's id.
const EV_CITY_CAR = [
  '<linearGradient id="city-green@" x2="0" y2="1"><stop stop-color="#6cd756"/><stop offset=".29" stop-color="#139044"/><stop offset=".43" stop-color="#21a842"/><stop offset=".51" stop-color="#56cd51"/><stop offset=".6" stop-color="#18af41"/><stop offset="1" stop-color="#04723e"/></linearGradient>',
  '<linearGradient id="city-window@" x2=".3" y2="1"><stop stop-color="#112039"/><stop offset="1" stop-color="#28465b"/></linearGradient>',
  '<linearGradient id="city-metal@" x2=".4" y2="1"><stop stop-color="#f6f9fa"/><stop offset=".55" stop-color="#95a7b0"/><stop offset="1" stop-color="#d5dde1"/></linearGradient>',
  '<clipPath id="city-cut@"><path d="M 138 84 L 139 84 156 114 Q 217 111 269 113 C 304 114 313 126 369 158 L 374 159 376 161 Q 413 165 447 173 Q 468 177 476 190 L 485 202 488 213 487 218 Q 491 228 485 244 L 487 251 490 256 490 258 467 263 454 261 C 449 277 434 288 415 288 Q 392 288 382 273 L 369 269 366 265 338 265 333 266 185 265 162 265 159 270 146 274 Q 134 288 115 288 C 95 288 81 276 76 255 L 69 254 Q 56 246 54 239 L 52.5 213 62 206 63 187 61 186 63 181 72 170 82 156 94 147 99 147 114 132 127 123 108 125 Q 102 121 132 117 L 154 114 Z"/></clipPath><g clip-path="url(#city-cut@)">',
  '<path d="M50 80H491V290H50Z" fill="#0c1726"/>',
  '<path d="M50 80H491V259L360 256 193 253 54 262Z" fill="url(#city-green@)"/>',
  '<path d="M136 83L155 117H159L139 83Z" fill="#112334"/>',
  '<path d="M103 124Q159 113 273 117Q296 117 318 130L369 162 356 163Q307 132 292 130L151 126 116 156 90 154 126 124Z" fill="#112134"/>',
  '<path d="M105 121Q171 111 272 114Q300 114 319 128L371 160" fill="none" stroke="#a2e779" stroke-width="2"/>',
  '<path d="M98 148L124 126 146 124 117 149Z" fill="#24434c"/>',
  '<path d="M124 159L126 153 148 128Q152 123 161 123L266 122Q289 122 306 132L355 164 331 166Z" fill="url(#city-window@)" stroke="#0c1828" stroke-width="2"/>',
  '<path d="M126 157L148 130 150 158ZM212 123H240L247 162H218Z" fill="#172238"/>',
  '<path d="M159 157L178 134H193L177 158ZM264 160L284 132 296 135 276 161Z" fill="#668291" opacity=".43"/>',
  '<path d="M120 159L333 166" stroke="#91d587" fill="none"/>',
  '<path d="M79 171Q147 168 160 178L182 194Q186 186 203 188L365 195Q421 174 468 203Q452 183 422 181L327 176 115 170Z" fill="#a3e672" opacity=".5"/>',
  '<path d="M75 171Q122 170 142 175M367 178Q445 180 456 192" fill="none" stroke="#cdf5ac" stroke-width="2"/>',
  '<path d="M64 217Q97 175 148 202L161 221 160 253H64ZM364 219Q400 174 450 203L468 226V255H364Z" fill="#108643"/>',
  '<path d="M124 153Q113 175 121 195M224 121L234 166Q241 195 238 249M354 164Q375 178 357 256" fill="none" stroke="#115335" stroke-width="1.25"/>',
  '<path d="M164 255L197 245 335 248 360 254 367 264H161Z" fill="#1c2a39"/>',
  '<path d="M174 255L196 249 336 252 352 256Z" fill="#455166"/>',
  '<path d="M61 253V240A54 54 0 0 1 169 245V267H61ZM361 264V245A54 54 0 0 1 469 245V264Z" fill="#1d2735"/>',
  '<path d="M66 261V248A49 49 0 0 1 164 248V270H66ZM366 264V248A49 49 0 0 1 464 248V264Z" fill="#0d1523"/>',
  '<path d="M167 236Q161 194 117 193M365 224Q386 178 450 198" fill="none" stroke="#75ce6d" stroke-width="1.5"/>',
  '<path d="M61 188L61 179 93 147H104L86 165 73 187Z" fill="#151d2b"/>',
  '<path d="M458 181Q476 187 482 201L467 198Z" fill="#152234"/>',
  '<path d="M475 217H492V246L475 243Z" fill="#122230"/>',
  '<path d="M478 241V224H484V233" fill="none" stroke="#f3faff" stroke-width="2"/>',
  '<path d="M464 260L472 251H490V261Z" fill="#364451"/>',
  '<path d="M241 182Q255 175 271 183L267 187H246Z" fill="#0b6335"/>',
  '<path d="M247 182H265" stroke="#71cd6e" stroke-width="3" stroke-linecap="round"/>',
  '<path d="M316 167L326 158Q317 145 330 147Q344 149 345 160L361 164 359 169 334 166Z" fill="#102130"/>',
  '<path d="M323 154Q326 143 341 155Z" fill="url(#city-metal@)"/>',
  '<path d="M63 183L69 175 76 175 71 183ZM75 169L93 150H99L81 169Z" fill="#ef3a32"/>',
  '<path d="M462 184L476 191 481 198 470 195Z" fill="#fff5cf"/>',
].join("");
const EV_CITY_WHEEL =
  '<circle r="40" fill="#121c2c"/><circle r="36" fill="none" stroke="#293447"/><circle r="31" fill="#354153"/><circle r="29" fill="#101825" stroke="url(#city-metal@)" stroke-width="2"/>' +
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((i) => `<path d="M-1 -29H1L2 -18H-2Z" fill="url(#city-metal@)" transform="rotate(${i * 22.5})"/>`).join("") +
  '<circle r="19" fill="url(#city-metal@)" stroke="#404e5b"/><circle r="11" fill="#172333"/><circle r="8" fill="#a2afb7"/><circle r="5" fill="#132030"/><path d="M0 -4L2 0 0 4 -2 0Z" fill="none" stroke="#fff"/>';
// Its greens in another paint, as light or as dark; the glass, the wheels and the lights keep their colours.
const evRepaint = (hex, paint) => {
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  if (g <= r || g <= b * 1.15) return hex;
  const light = (Math.max(r, g, b) + Math.min(r, g, b)) / 510;
  return light > 0.39 ? evMix(paint, "#ffffff", (light - 0.39) / 0.61) : evMix(paint, "#000000", (0.39 - light) / 0.39);
};
// Its nose to the wallbox, where its charging port is, in the colour of the state.
const evCityCar = ({ uid, dark, acc, color }) => {
  const wheels = [115, 415].map((x) => `<g transform="translate(${x} 248)">${EV_CITY_WHEEL}</g>`).join("");
  const paint = EV_COLORS[color] && evPaint(color, dark).base;
  const art = `${EV_CITY_CAR}${wheels}</g>`;
  return `<ellipse cx="312" cy="158" rx="118" ry="5" fill="url(#sh${uid})"/><g transform="translate(454.65 8.74) scale(-.5217 .5217)">${(paint ? art.replace(/#[0-9a-f]{6}\b/g, (hex) => evRepaint(hex, paint)) : art).replaceAll("@", uid)}</g><rect x="196" y="124" width="9" height="11" rx="3" fill="#15181c"/><circle cx="200.500" cy="129.500" r="2.300" fill="${acc}"/><circle cx="200.500" cy="129.500" r="5.500" fill="${acc}" opacity=".4" filter="url(#bl${uid})"/>`;
};
// The backdrop, in the 200 × 80 frame of the header (the flight and train boards' sky behind it): the sun or the moon
// and stars, a low hill, and the rendered façade of the house the wallbox hangs on — its plinth and its wall lamp (lit
// at night), its left edge fading softly into the sky under the text. The concrete strip under it is the banner's.
const EV_STARS = [[96, 8], [130, 14], [170, 6], [186, 22], [150, 4]];
const evWall = (uid, night) => {
  const n = (dayC, nightC) => (night ? nightC : dayC);
  const sky = night
    ? `<g fill="#fff">${EV_STARS.map(([x, y], i) => `<circle class="${i % 2 ? "" : "tw"}" cx="${x}" cy="${y}" r=".6" opacity=".8"/>`).join("")}</g><circle cx="112" cy="12" r="4.5" fill="#f3eed2"/>`
    : '<circle cx="112" cy="12" r="6" fill="#ffd65a"/>';
  const grain = Array.from({ length: 30 }, (_, i) => `<circle cx="${((i * 17) % 78) - 8}" cy="${((i * 29) % 66) + 3}" r=".7"/>`).join("");
  return `
    ${sky}
    <path d="M0 80C40 70 80 66 120 68L200 66V80Z" fill="${n("#a7d39f", "#1d3a4a")}"/>
    <defs>
      <linearGradient id="wf${uid}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".22" stop-color="#fff"/></linearGradient>
      <mask id="wm${uid}" maskUnits="userSpaceOnUse" x="-10" y="0" width="80" height="80"><rect x="0" y="0" width="70" height="80" fill="url(#wf${uid})"/></mask>
    </defs>
    <g mask="url(#wm${uid})">
      <rect x="-10" y="0" width="80" height="80" fill="${n("#efe3cf", "#3a3530")}"/>
      <g fill="${n("#e3d3b9", "#443e38")}">${grain}</g>
      <rect x="-10" y="70" width="80" height="10" fill="${n("#b9ab96", "#2a2724")}"/>
      <rect x="-10" y="69" width="80" height="1.4" fill="${n("#d4c6ae", "#4a443c")}"/>
    </g>
    <rect x="66" y="0" width="4" height="80" fill="${n("#dccab0", "#2e2a26")}"/>
    <g transform="translate(56 22)"><rect x="-2" y="-3" width="4" height="6" rx="1" fill="${n("#5f6b7a", "#6b6258")}"/><circle r="1.4" fill="${n("#fff", "#ffd27a")}"/>${night ? '<circle r="10" fill="#ffd27a" opacity=".18"/>' : ""}</g>`;
};

// The illustration: the wall and the floor, the wallbox and its LED ring, the cable (with energy flowing along it while
// charging) and the car (`vehicle`, painted `color`) with its charging port, on the house wall. Drawn at the right of
// the card's header in a 200 × 80 frame (the card's 430 × 190 drawing cropped into it). No car when none is plugged in: the cable hangs.
const evScene = ({ state, dark, night, backdrop = true, uid, label, animate, vehicle, color }) => {
  const acc = EV_ACCENTS[state];
  const car = state !== "idle" && state !== "offline";

  const paint = dark ? ["#4a515b", "#30353c", "#666e79"] : ["#fbfcfe", "#dfe4ea", "#b9c1cb"];
  const glass = dark ? ["#232a33", "#0d1116"] : ["#6d7a8b", "#28313d"];
  const model = EV_VEHICLES[vehicle];
  const plugged = model ? EV_CABLE : EV_CABLE_NOSE;
  const cable = car ? plugged : EV_CABLE_HANGING;
  const flowing = animate && state === "charging";
  // Still (no animation): the particles stay along the cable, each frozen at a quarter of the way.
  const particles = state === "charging"
    ? [0, 1, 2, 3]
        .map((i) => {
          const motion = flowing
            ? `<animateMotion dur="1.8s" begin="${i * 0.45}s" repeatCount="indefinite"><mpath href="#c${uid}"/></animateMotion>`
            : `<animateMotion dur="1s" fill="freeze" calcMode="linear" keyPoints="${0.15 + i * 0.25};${0.15 + i * 0.25}" keyTimes="0;1"><mpath href="#c${uid}"/></animateMotion>`;
          return `<circle r="3" fill="#fff">${motion}</circle><circle r="6" fill="${acc}" opacity=".55" filter="url(#bl${uid})">${motion}</circle>`;
        })
        .join("")
    : "";
  const look = { uid, dark, acc, color };
  const drawn = model ? evCar(model, look) : evCityCar(look);
  const carSvg = car ? drawn : "";
  return `
  <svg class="scene" viewBox="0 0 200 80" role="img" aria-label="${vpEsc(label)}" preserveAspectRatio="xMaxYMax meet">
    ${backdrop ? evWall(uid, night) : ""}
    <svg x="0" y="2" width="200" height="78" viewBox="40 26 392 152" preserveAspectRatio="xMidYMax meet" overflow="visible">
    <defs>
      <linearGradient id="p${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${paint[0]}"/><stop offset=".55" stop-color="${paint[0]}"/><stop offset="1" stop-color="${paint[1]}"/></linearGradient>
      <radialGradient id="sh${uid}"><stop offset="0" stop-color="#000" stop-opacity="${dark ? 0.55 : 0.28}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <radialGradient id="halo${uid}"><stop offset="0" stop-color="${acc}" stop-opacity=".28"/><stop offset="1" stop-color="${acc}" stop-opacity="0"/></radialGradient>
      <filter id="bl${uid}" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2.5"/></filter>
      <filter id="ds${uid}" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000" flood-opacity="${dark ? 0.4 : 0.12}"/></filter>
    </defs>
    ${state === "idle" || state === "offline" ? "" : `<circle cx="78" cy="74" r="46" fill="url(#halo${uid})"/>`}
    <ellipse cx="78" cy="156" rx="30" ry="4" fill="url(#sh${uid})"/>
    <rect x="56" y="32" width="44" height="6" rx="3" fill="#000" opacity=".12"/>
    <g filter="url(#ds${uid})">
      <rect x="52" y="30" width="52" height="102" rx="18" fill="url(#p${uid})" stroke="${paint[2]}" stroke-width="1"/>
      <rect x="59" y="40" width="38" height="66" rx="13" fill="${glass[1]}"/>
      <path d="M62 46 Q78 40 94 46" stroke="#fff" stroke-opacity=".18" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="78" cy="73" r="14" fill="none" stroke="${acc}" stroke-opacity=".25" stroke-width="7"/>
      <circle class="${flowing ? "ring" : state === "error" && animate ? "ring err" : ""}" cx="78" cy="73" r="14" fill="none" stroke="${acc}" stroke-width="2.6"/>
      <path d="M80.5 64.5l-7 10.5h5.2l-2 8 7.3-11.2h-5.3z" fill="${acc}"/>
      <rect x="70" y="114" width="16" height="4" rx="2" fill="${paint[2]}"/>
    </g>
    <path id="c${uid}" d="${cable}" fill="none" stroke="${dark ? "#0f1216" : "#2f3540"}" stroke-width="6.5" stroke-linecap="round"/>
    <path d="${cable}" fill="none" stroke="#fff" stroke-opacity="${dark ? 0.08 : 0.22}" stroke-width="1.6" stroke-linecap="round" transform="translate(-1 -1.5)"/>
    ${backdrop ? "" : `<rect x="150" y="158.5" width="280" height="1" fill="${dark ? "#fff" : "#000"}" opacity="${dark ? 0.1 : 0.08}"/>`}
    ${particles}${carSvg}
    </svg>
  </svg>`;
};

// ── Garage ───────────────────────────────────────────────────────────────────
// One loop of the door's animation while it moves (s).
const GA_LOOP = 4;
const gaDoor = (st) => {
  if (!st || ["unavailable", "unknown"].includes(st.state)) return null;
  const s = st.state;
  if (st.entity_id.startsWith("binary_sensor.")) return { state: s === "on" ? "open" : "closed", open: s === "on" ? 1 : 0 };
  const pos = Number(st.attributes?.current_position);
  const known = Number.isFinite(pos) ? pos / 100 : null;
  const state = ["open", "opening", "closing", "closed"].includes(s) ? s : "closed";
  const open = known ?? (state === "closed" ? 0 : state === "open" ? 1 : 0.5);
  return { state, open };
};

// The hills behind the whole banner (full width), the moon and a few stars by night.
const gaHills = (night) => {
  const [far, near] = night ? ["#1f3346", "#1a2c3c"] : ["#cfe1c4", "#b9d6a8"];
  const sky = night
    ? '<circle cx="232" cy="12" r="6.5" fill="#eef1f6"/><circle cx="235" cy="10" r="5.8" fill="#13203a"/><g fill="#c9d3e6"><circle cx="190" cy="10" r=".9"/><circle cx="205" cy="24" r=".7"/><circle cx="168" cy="20" r=".7"/><circle cx="252" cy="26" r=".8"/></g>'
    : '<g fill="#fff" opacity=".8"><ellipse cx="200" cy="16" rx="14" ry="4"/><ellipse cx="210" cy="13" rx="8" ry="4"/></g>';
  return `${sky}<path d="M0 64 Q40 54 90 60 T190 56 T290 59 T380 54 V80 H0 Z" fill="${far}"/><path d="M0 70 Q60 62 130 67 T260 65 T380 66 V80 H0 Z" fill="${near}"/>`;
};

// A car seen from the front, its bottom at y 80, centred on `cx`, `s` its scale.
const gaCar = (cx, s, uid) =>
  `<g transform="translate(${cx} 80) scale(${s}) translate(-129 -80)">
    <ellipse cx="129" cy="79.6" rx="34" ry="1.6" fill="#000" opacity=".35"/>
    <path d="M106 66 L110.5 57 Q111.2 56.1 112.4 56.1 H145.6 Q146.8 56.1 147.5 57 L152 66 Z" fill="url(#ga${uid}c)"/>
    <path d="M109.6 65.1 L113.4 58.1 H144.6 L148.4 65.1 Z" fill="#b9cde3"/><path d="M114 65.1 L119 58.1 H124 L119 65.1 Z" fill="#fff" opacity=".35"/>
    <rect x="94.5" y="62.5" width="7" height="3.6" rx="1.6" fill="#4c5a7a"/><rect x="156.5" y="62.5" width="7" height="3.6" rx="1.6" fill="#4c5a7a"/>
    <path d="M99 66.5 Q99 65.1 101 65.1 H157 Q159 65.1 159 66.5 V75 Q159 76.5 157.5 76.5 H100.5 Q99 76.5 99 75 Z" fill="url(#ga${uid}c)"/>
    <path d="M100 66.9 H158" stroke="#9fb0cf" stroke-width=".6"/>
    <path class="hl" d="M102 68.5 H114 L113 72.5 H103 Z M156 68.5 H144 L145 72.5 H155 Z" fill="#fff6d6"/>
    <rect x="117" y="68.5" width="24" height="5" rx="1.6" fill="#2a3140"/>
    <path d="M118 69.7 H140 M118 70.9 H140 M118 72.1 H140" stroke="#4a5366" stroke-width=".5"/>
    <rect x="123" y="74.1" width="12" height="2.4" rx=".5" fill="#f4f6f9"/><rect x="123" y="74.1" width="1.6" height="2.4" fill="#2f5fb3"/>
    <rect x="101.5" y="76" width="9" height="4" rx="1" fill="#161a22"/><rect x="147.5" y="76" width="9" height="4" rx="1" fill="#161a22"/>
  </g>`;

// The garage, 230 × 80, drawn to the banner's right edge: a tree, the house's rendered wall and tiled roof with its
// gutter and downpipe, the sectional door raised to `open` (0 closed – 1 open; sliding up or down while `moving`), and
// inside the workbench, the tool board, the ceiling light (its cone only when `light`) and the `cars` parked, seen
// from the front. By night (the dark theme) the scene is dimmed and the lights stay bright: the wall lamp, the
// ceiling light when on, the cars' headlights.
const gaScene = ({ night, open, moving, light, cars, animate, uid }) => {
  const o = Math.min(1, Math.max(0, open ?? 0));
  const defs = `<defs>
    <linearGradient id="ga${uid}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1ece3"/><stop offset="1" stop-color="#e2dacd"/></linearGradient>
    <linearGradient id="ga${uid}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8db0"/><stop offset="1" stop-color="#4c5a7a"/></linearGradient>
    <linearGradient id="ga${uid}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light ? "#4a5263" : "#3a4252"}"/><stop offset="1" stop-color="${light ? "#343b49" : "#262c38"}"/></linearGradient>
    <clipPath id="ga${uid}o"><rect x="78" y="46" width="102" height="34"/></clipPath>
  </defs>`;
  const tree = `<g transform="translate(16 80) scale(.95)"><path d="M-2 0 L-1.5 -20 Q0 -24 1.5 -20 L2 0 Z" fill="#7a5a3c"/><path d="M0 -14 l-6 -6 M0 -17 l5 -5" stroke="#7a5a3c" stroke-width="1.4"/>
    <circle cx="-7" cy="-24" r="8" fill="#6aa258"/><circle cx="6" cy="-26" r="8.5" fill="#79b265"/><circle cx="0" cy="-33" r="9" fill="#86bd70"/><circle cx="-3" cy="-36" r="4" fill="#9bcb84" opacity=".8"/></g>
    <path d="M30 80 l-2 -5 M30 80 l0 -6 M30 80 l2.5 -5 M44 80 l-2 -5 M44 80 l0 -6 M44 80 l2.5 -5" stroke="#5f9a3a" stroke-width="1.2" stroke-linecap="round"/>`;
  const joints = [42, 50, 58, 66, 74].map((y) => `<line x1="58" y1="${y}" x2="200" y2="${y}"/>`).join("");
  const tiles = Array.from({ length: 21 }, (_, i) => `<path d="M${(50 + i * 7.9).toFixed(1)} 35 L129 13"/>`).join("");
  const house = `
    <rect x="58" y="34" width="142" height="46" fill="url(#ga${uid}w)"/><g stroke="#d9d0c1" stroke-width=".5">${joints}</g>
    <path d="M50 35 L129 13 L208 35 Z" fill="#59647a"/><g stroke="#4b5568" stroke-width=".5">${tiles}</g>
    <path d="M60 31.5 H198 M70 28.6 H188 M82 25.3 H176 M95 21.7 H163" stroke="#4b5568" stroke-width=".6"/>
    <rect x="48" y="34.5" width="162" height="2.4" rx="1" fill="#8d96a6"/><rect x="200" y="36" width="2.2" height="44" fill="#8d96a6"/>
    <rect x="75" y="43" width="108" height="37" fill="#d2c9ba"/>`;
  const inside = `<g clip-path="url(#ga${uid}o)">
    <rect x="78" y="46" width="102" height="34" fill="url(#ga${uid}i)"/>
    <rect x="82" y="62" width="16" height="2" fill="#5a6170"/><rect x="84" y="56" width="3" height="6" fill="#c27a3a"/><rect x="89" y="57.5" width="4" height="4.5" fill="#4f7fbf"/>
    <rect x="160" y="58" width="16" height="13" rx="1" fill="#454d5c"/><g fill="#8a93a3"><circle cx="163" cy="61" r=".7"/><circle cx="166.5" cy="65" r=".7"/><circle cx="170" cy="61" r=".7"/><circle cx="173.5" cy="65" r=".7"/></g>
    ${light ? '<path d="M124 61 H134 L172 80 H86 Z" fill="#ffe0a0" opacity=".16"/><path d="M126 61 H132 L152 80 H106 Z" fill="#ffe0a0" opacity=".14"/>' : ""}
    ${cars === 1 ? gaCar(129, 1, uid) : cars > 1 ? gaCar(105, 0.66, uid) + gaCar(153, 0.66, uid) : ""}
    <rect x="121" y="59.2" width="16" height="1.8" rx=".9" fill="${light ? "#fff3c4" : "#8d96a6"}"/>
  </g>`;
  // The door: 34 px of panels sliding up into the ceiling, 13 px of them still showing when fully open.
  const lift = (h) => (34 - h).toFixed(1);
  const shown = 13 + 21 * (1 - o);
  const grooves = [52.8, 59.6, 66.4, 73.2].map((y) => `<line x1="78" y1="${y}" x2="180" y2="${y}"/>`).join("");
  const windows = Array.from({ length: 6 }, (_, i) => `<rect x="${(82 + i * 16.6).toFixed(1)}" y="55.2" width="12" height="2.4" rx=".4"/>`).join("");
  const slide =
    animate && moving
      ? `<animateTransform attributeName="transform" type="translate" values="${moving === "opening" ? `0 0;0 -${lift(13)}` : `0 -${lift(13)};0 0`}" dur="${GA_LOOP}s" repeatCount="indefinite"/>`
      : "";
  const door = `<g clip-path="url(#ga${uid}o)"><g class="door" transform="translate(0 -${moving && animate ? 0 : lift(shown)})">${slide}
    <rect x="78" y="46" width="102" height="34" fill="#cfd5de"/><g stroke="#aeb7c4" stroke-width=".8">${grooves}</g>
    <g fill="#9fb7cf">${windows}</g><rect x="78" y="79" width="102" height="1" fill="#8d96a6"/><rect x="128" y="77.4" width="2" height="1.6" fill="#59647a"/>
  </g></g>`;
  const lamp = `<rect x="188" y="52" width="5" height="7" rx="1" fill="#3a4252"/><rect x="189" y="53.2" width="3" height="4" fill="${night ? "#ffe7a6" : "#d9dee6"}"/>`;
  const bushes = '<circle cx="190" cy="76" r="5" fill="#6aa258"/><circle cx="196" cy="77" r="4" fill="#79b265"/><circle cx="64" cy="77" r="4.2" fill="#6aa258"/><circle cx="69" cy="78" r="3" fill="#86bd70"/>';
  const base = `${defs}${tree}${house}${inside}${door}${lamp}${bushes}`;
  if (!night) return base;
  // By night: everything dimmed (and a little bluer) by a filter, the sky left as it is, then the lights drawn again
  // on top.
  const glow = `<circle cx="190.5" cy="55" r="7" fill="#ffd27a" opacity=".25"/><rect x="189" y="53.2" width="3" height="4" fill="#ffe7a6"/>${
    light && o > 0.2 ? `<g clip-path="url(#ga${uid}o)"><rect x="121" y="59.2" width="16" height="1.8" rx=".9" fill="#fff3c4"/></g>` : ""
  }`;
  const dim = `<filter id="ga${uid}n"><feComponentTransfer><feFuncR type="linear" slope=".5"/><feFuncG type="linear" slope=".55"/><feFuncB type="linear" slope=".68"/></feComponentTransfer></filter>`;
  return `<defs>${dim}</defs><g filter="url(#ga${uid}n)">${base}</g>${glow}`;
};
const EV_STATE_RULES = [
  ["error", /(error|fault|failure|failed|defect|fallo|guasto|ventilat|ventilac)/],
  ["done", /(complete|finish|full|charged|done|termin)/],
  // Before charging: "not_charging", "charging_stopped" are no charge.
  ["waiting", /(^|_)not_charging|charging_(stopped|paused|suspended)|vehicle_connected|vehiculo_conectado|veicolo_collegato|conectada_no_carga/],
  ["charging", /(^|_)(charging|in_progress|laden|ladend|charge_en_cours|en_charge|cargando|in_carica)($|_)/],
  ["idle", /(disconnected|not_connected|no_conectad|unplugged|no_car|no_ev|no_vehicle|awaiting_car(?!_demand)|waiting_for_(car|vehicle)(?!_demand)|esperando_vehiculo|attesa_del_veicolo|ready_for_car|^ready$|available|idle|standby|^off$)/],
  ["waiting", /(connected|plugged|ready|wait|paus|suspend|schedul|preparing|delay|eco|smart|occupied|authori|pending|requesting|reserv)/],
];
const evNorm = (s) =>
  String(s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
// Normalised state of a raw status, undefined when it is no charger status.
const evStateOf = (raw) => {
  const n = evNorm(raw);
  if (!n || n === "unknown" || n === "unavailable") return undefined;
  return EV_STATE_RULES.find(([, re]) => re.test(n))?.[0];
};

// Presentation shared within this panel only.
const vpLogo = (hass, v) => {
  const name = (hass.devices[v.id].manufacturer || "")
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
  const key = { vw: "volkswagen", mercedesbenz: "mercedes", ds: "dsautomobiles" }[name] || name;
  return Object.hasOwn(VP_LOGOS, key) ? `<span class="make">${VP_LOGOS[key]}</span>` : "";
};
const vpGauges = (ctx, v) => {
  const { hass, t, lang } = ctx;
  const level = vpLevel(hass, v);
  return [
    ["fuel_level", "fuel_range", level?.kind === "fuel" ? level.pct : null],
    ["battery", "battery_range", vpNum(hass.states[v.ent.battery_level])],
  ]
    .map(([key, role, value]) => {
      const km = vpKm(hass.states[v.ent[role]]);
      if (value == null && km == null) return "";
      const label = [value == null ? "" : vpFmt(value, lang) + " %", km == null ? "" : vpFmt(km, lang) + " km"].filter(Boolean).join(" · ");
      return `<div class="meter"><div class="h"><span>${vpEsc(t(key))}</span><b>${vpEsc(label)}</b></div>${value == null ? "" : vpBar(value, value < 20 ? "var(--vp-warn)" : key === "battery" ? "#23ab83" : "var(--vp-accent)")}</div>`;
    })
    .join("");
};
const vpServices = ({ hass, now, t, lang }, v) => {
  const date = Date.parse(hass.states[v.ent.expiry]?.state);
  const state = hass.states[v.ent.active]?.state;
  if (!Number.isFinite(date) && !["on", "off"].includes(state)) return "";
  const days = Math.ceil((date - now) / 86400000);
  const info = Number.isFinite(days) ? new Date(date).toLocaleDateString(lang) + " · " + new Intl.RelativeTimeFormat(lang).format(days, "day") : "";
  return `<div class="s ${days <= 30 || state === "off" ? "warn" : ""}">${vpEsc([t("s_services"), ["on", "off"].includes(state) ? t(state) : "", info].filter(Boolean).join(" · "))}</div>`;
};
const vpGesture = (v) =>
  v.cfg.style !== "hide" && (v.cfg.tap || v.cfg.hold) ? `role="button" tabindex="0" data-act="gesture" data-v="${vpEsc(v.id)}"` : "";
/** The sensor of the charging power: the car's, else the home charger's (not its limits). */
const vpPowerSensor = (hass, v) =>
  [v.ent.charge_power, ...v.charger.filter((id) => hass.states[id]?.attributes?.device_class === "power" && !/max|min|limit|avail|rated|nominal/.test(hass.entities[id]?.translation_key || id))].find((id) => vpNum(hass.states[id]) != null);
const vpAction = (v, id, label, service = "") =>
  `<button class="btn" data-act="extra" data-id="${vpEsc(id)}" data-label="${vpEsc(label)}" data-v="${vpEsc(v.id)}" data-o="${service}">${vpEsc(label)}</button>`;
const vpExtras = ({ hass, t }, v) => {
  const buttons = (v.cfg.actions || "")
    .split(",")
    .map((x) => x.trim())
    .filter((id) => hass.states[id])
    .map((id) => vpAction(v, id, vpName(hass, id)));
  const mode = hass.states[v.ent.mode];
  if (Array.isArray(mode?.attributes?.options))
    buttons.push(
      `<span class="opts">${vpEsc(t("s_mode"))} ${mode.attributes.options.map((o) => `<button class="${mode.state === o ? "on" : ""}" data-act="select" data-id="${vpEsc(v.ent.mode)}" data-o="${vpEsc(o)}">${vpEsc(o)}</button>`).join("")}</span>`,
    );
  return buttons;
};
const vpRunExtra = (panel, v, id, service) => {
  const state = panel.hass.states[id];
  if (!state || !v) return;
  const domain = id.split(".")[0];
  // Only an explicit garage command may move a cover. A generic shortcut opens its details.
  if (domain === "cover" && !["open_cover","close_cover"].includes(service))
    return panel.dispatchEvent(new CustomEvent("hass-more-info", {detail:{entityId:id}, bubbles:true, composed:true}));
  if (["lock", "cover", "climate"].includes(domain) && ["unknown","unavailable"].includes(state.state)) return;
  const action = {
    light: "toggle",
    switch: "toggle",
    script: "turn_on",
    scene: "turn_on",
    button: "press",
    input_button: "press",
    climate: state.state === "off" ? "turn_on" : "turn_off",
    lock: state.state === "locked" ? "unlock" : "lock",
    cover: service,
  }[domain];
  if (!action) return panel.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
  const label = panel.hass.localize?.("component." + domain + ".services." + action + ".name") || action;
  panel._open({
    text: panel._t("ask_press", { name: label + " · " + vpName(panel.hass, id), car: v.name }),
    run: () => panel.hass.callService(domain, action, { entity_id: id }),
  });
};
const vpInPeriod = (ctx, tr) => !ctx.period || Date.parse(tr.start) >= ctx.now - ctx.period * 86400000;
const vpHistoryTools = (ctx, v, card) => {
  if (!card) return "";
  const { t } = ctx;
  return `<div class="acts">${vpSeg(
    "period",
    [
      ["0", t("s_all")],
      ["7", t("last_7_days")],
      ["30", t("s_days")],
    ],
    String(ctx.period || 0),
  )}
  <button class="btn" data-act="csv" data-v="${vpEsc(v.id)}">${vpEsc(t("s_csv"))}</button>
  ${card.entry_id && ctx.hass.user?.is_admin ? `<button class="btn" data-act="archive" data-v="${vpEsc(v.id)}">${vpEsc(t("s_archive"))}</button><button class="btn" data-act="rebuild" data-v="${vpEsc(v.id)}">${vpEsc(t("s_history"))}</button>` : ""}</div>`;
};
const vpTripDetails = (ctx, tr) =>
  `<details data-trip="${vpEsc(tr.start)}"><summary>${vpTripRow(ctx, tr, false)}</summary><div class="s">${vpEsc([new Date(tr.start).toLocaleString(ctx.lang), tr.end ? new Date(tr.end).toLocaleString(ctx.lang) : "", ...["fuel", "energy", "co2", "odometer"].map((k, i) => (tr[k] != null ? tr[k] + [" L", " kWh", " kg CO₂", " km"][i] : ""))].filter(Boolean).join(" · "))}</div></details>`;
const vpCSV = (ctx, card) => {
  const keys = [
    "start",
    "end",
    "time",
    "distance",
    "fuel",
    "liters",
    "energy",
    "cost",
    "price",
    "co2",
    "odometer",
    "fuel_consumption",
    "energy_consumption",
  ];
  const rows = [["type", ...keys]];
  for (const kind of ["trips", "refuels", "charges"])
    for (const row of card[kind] || []) {
      if (vpInPeriod(ctx, { start: row.start || row.time })) rows.push([kind, ...keys.map((k) => row[k] ?? "")]);
    }
  return rows
    .map((row) =>
      row
        .map(
          (x) =>
            '"' +
            String(x)
              .replace(/^[\s]*[=+@-]/, "'$&")
              .replaceAll('"', '""') +
            '"',
        )
        .join(","),
    )
    .join("\r\n");
};
const vpIsEV = (v) => !v.missing && !!(v.ent.charging || v.ent.plugged_in || v.ent.battery_range || v.ent.mode || v.ent.charge_power || v.charger.length);
const vpHasGarage = (v) => !v.missing && ["door", "light", "temp", "motion", "co", "bay"].some((k) => v.cfg[k]);
const vpEVState = (hass, v) => {
  const value = (id) => hass.states[id]?.state;
  const status = v.charger.find((id) => id.startsWith("sensor.") && /status|state|etat/.test(hass.entities[id]?.translation_key || id));
  const raw = String(value(status) || "").toLowerCase();
  if (/paused|suspended/.test(raw)) return "paused";
  const resolved = evStateOf(raw);
  if (resolved) return resolved;
  if (raw === "charging" || value(v.ent.charging) === "on") return "charging";
  if (/waiting|connected|preparing/.test(raw) || value(v.ent.plugged_in) === "on") return "waiting";
  return value(v.ent.plugged_in) === "off" ? "idle" : "offline";
};
/** The string of a charging state. */
const vpEVLabel = (state) => ({ error: "s_fault", charging: "charging", waiting: "s_wait", paused: "s_pause", done: "s_done", idle: "s_off" })[state] || "s_unknown";
const vpAnimate = () => !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const vpCharging = (ctx) =>
  `<div class="col">${ctx.vehicles
    .filter(vpIsEV)
    .map((v, i) => {
      const { hass, t, night } = ctx;
      const state = vpEVState(hass, v);
      const label = t(vpEVLabel(state));
      const scene = evScene({ state: state === "paused" ? "waiting" : state, dark: night, night, uid: ctx.uid + "ev" + i, label, animate: vpAnimate() });
      const actions = v.charger
        .filter((id) => id.startsWith("button.") && hass.states[id].state !== "unavailable")
        .filter((id) => {
          const key = hass.entities[id]?.translation_key || id;
          return state === "charging"
            ? /stop|pause/.test(key)
            : state === "done"
              ? /unlock|release/.test(key)
              : ["waiting", "paused"].includes(state) && /start|resume/.test(key);
        })
        .map((id) => vpAction(v, id, vpName(hass, id)));
      return `<div class="equipment"><div class="c"><div class="illustration ${night ? "night" : ""}">${scene}</div><div class="h"><b>${vpEsc(v.name)}</b><span class="tag">${vpEsc(label)}</span></div>${vpGauges(ctx, v)}<div class="acts">${v.cfg.style === "hide" ? "" : actions.join("") + vpExtras(ctx, v).join("")}</div></div>${vpChargingCard(ctx, v)}</div>`;
    })
    .join("")}</div>`;
const vpGarage = (ctx) =>
  `<div class="equipment">${ctx.vehicles
    .filter(vpHasGarage)
    .map((v, i) => {
      const { hass, t, night } = ctx;
      const read = (k) => hass.states[v.cfg[k]];
      const door = gaDoor(read("door"));
      const bay = read("bay"),
        parked = bay?.state === "on";
      const light = read("light")?.state === "on";
      const co = read("co");
      const ppm = co?.attributes?.unit_of_measurement?.toLowerCase() === "ppm" ? vpNum(co) : null;
      const high = ppm != null && ppm >= (v.cfg.co_limit ?? 35);
      const scene = gaScene({
        night,
        open: door?.open,
        moving: ["opening", "closing"].includes(door?.state) ? door.state : null,
        light,
        cars: parked ? 1 : 0,
        animate: vpAnimate(),
        uid: ctx.uid + "ga" + i,
      });
      const controls = [];
      if (v.cfg.door?.startsWith("cover.") && ["open", "closed"].includes(door?.state))
        controls.push(
          vpAction(
            v,
            v.cfg.door,
            t(door.state === "open" ? "s_close" : "s_open"),
            door.state === "open" ? "close_cover" : "open_cover",
          ),
        );
      if (read("light")) controls.push(vpAction(v, v.cfg.light, t("s_light")));
      const metrics = ["bay", "door", "light", "temp", "co", "motion"]
        .filter((k) => v.cfg[k])
        .map((k) => {
          const st = read(k);
          const value =
            !st || ["unknown", "unavailable"].includes(st.state)
              ? t("s_unknown")
              : k === "bay"
                ? t(parked ? "s_park" : "s_free")
                : hass.formatEntityState?.(st) || (["on", "off", "open", "closed"].includes(st.state) ? t(st.state) : vpState(hass, v.cfg[k]));
          return vpMini(
            t("s_" + k),
            vpEsc(value),
            st?.last_changed ? vpRelative(st.last_changed, ctx.lang, ctx.now) : "",
            k === "co" && high ? "err" : "",
          );
        });
      return `<div class="c ${high ? "co-alert" : ""}"><div class="illustration ${night ? "night" : ""}"><svg viewBox="0 0 230 80">${scene}</svg></div><div class="h"><b>${vpEsc(v.name)}</b>${high ? '<strong class="err">⚠ CO</strong>' : ""}</div><div class="minis two">${metrics.join("")}</div><div class="acts">${controls.join("")}</div></div>`;
    })
    .join("")}</div>`;

// ── Icons of the top bar ──
// Material Design Icons (Apache 2.0), as paths: drawn in the scenes and beside the title of each tab.
const VP_HK_ICONS = {
  map: "M15,19L9,16.89V5L15,7.11M20.5,3C20.44,3 20.39,3 20.34,3L15,5.1L9,3L3.36,4.9C3.15,4.97 3,5.15 3,5.38V20.5A0.5,0.5 0 0,0 3.5,21C3.55,21 3.61,21 3.66,20.97L9,18.9L15,21L20.64,19.1C20.85,19 21,18.85 21,18.62V3.5A0.5,0.5 0 0,0 20.5,3Z",
  trips: "M18,15A3,3 0 0,1 21,18A3,3 0 0,1 18,21C16.69,21 15.58,20.17 15.17,19H14V17H15.17C15.58,15.83 16.69,15 18,15M18,17A1,1 0 0,0 17,18A1,1 0 0,0 18,19A1,1 0 0,0 19,18A1,1 0 0,0 18,17M18,8A1.43,1.43 0 0,0 19.43,6.57C19.43,5.78 18.79,5.14 18,5.14C17.21,5.14 16.57,5.78 16.57,6.57A1.43,1.43 0 0,0 18,8M18,2.57A4,4 0 0,1 22,6.57C22,9.56 18,14 18,14C18,14 14,9.56 14,6.57A4,4 0 0,1 18,2.57M8.83,17H10V19H8.83C8.42,20.17 7.31,21 6,21A3,3 0 0,1 3,18C3,16.69 3.83,15.58 5,15.17V14H7V15.17C7.85,15.47 8.53,16.15 8.83,17M6,17A1,1 0 0,0 5,18A1,1 0 0,0 6,19A1,1 0 0,0 7,18A1,1 0 0,0 6,17M6,3A3,3 0 0,1 9,6C9,7.31 8.17,8.42 7,8.83V10H5V8.83C3.83,8.42 3,7.31 3,6A3,3 0 0,1 6,3M6,5A1,1 0 0,0 5,6A1,1 0 0,0 6,7A1,1 0 0,0 7,6A1,1 0 0,0 6,5M11,19V17H13V19H11M7,13H5V11H7V13Z",
  consumption: "M16,11.78L20.24,4.45L21.97,5.45L16.74,14.5L10.23,10.75L5.46,19H22V21H2V3H4V17.54L9.5,8L16,11.78Z",
  fuel: "M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M12,10H6V5H12M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14C17,12.89 16.1,12 15,12H14V5C14,3.89 13.1,3 12,3H6C4.89,3 4,3.89 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23Z",
  charging: "M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z",
  garage: "M19,20H17V11H7V20H5V9L12,5L19,9V20M8,12H16V14H8V12M8,15H16V17H8V15M16,18V20H8V18H16Z",
  maintenance: "M22.61,19L13.53,9.91C14.46,7.57 14,4.81 12.09,2.91C9.79,0.61 6.21,0.4 3.66,2.26L7.5,6.11L6.08,7.5L2.25,3.69C0.39,6.23 0.6,9.82 2.9,12.11C4.76,13.97 7.47,14.46 9.79,13.59L18.9,22.7C19.29,23.09 19.92,23.09 20.31,22.7L22.61,20.4C23,20 23,19.39 22.61,19M19.61,20.59L10.15,11.13C9.54,11.58 8.86,11.85 8.15,11.95C6.79,12.15 5.36,11.74 4.32,10.7C3.37,9.76 2.93,8.5 3,7.26L6.09,10.35L10.33,6.11L7.24,3C8.5,2.95 9.73,3.39 10.68,4.33C11.76,5.41 12.17,6.9 11.92,8.29C11.8,9 11.5,9.66 11.04,10.25L20.5,19.7L19.61,20.59Z",
  lease: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z",
  settings: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z",
  lock: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z",
  unlock: "M18 1C15.24 1 13 3.24 13 6V8H4C2.9 8 2 8.89 2 10V20C2 21.11 2.9 22 4 22H16C17.11 22 18 21.11 18 20V10C18 8.9 17.11 8 16 8H15V6C15 4.34 16.34 3 18 3C19.66 3 21 4.34 21 6V8H23V6C23 3.24 20.76 1 18 1M10 13C11.1 13 12 13.89 12 15C12 16.11 11.11 17 10 17C8.9 17 8 16.11 8 15C8 13.9 8.9 13 10 13Z",
  bolt: "M7,2V13H10V22L17,10H13L17,2H7Z",
  car: "M5,11L6.5,6.5H17.5L19,11M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M18.92,6C18.72,5.42 18.16,5 17.5,5H6.5C5.84,5 5.28,5.42 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6Z",
  home: "M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z",
  distance: "M6.5,8.11C5.61,8.11 4.89,7.39 4.89,6.5A1.61,1.61 0 0,1 6.5,4.89C7.39,4.89 8.11,5.61 8.11,6.5V6.5A1.61,1.61 0 0,1 6.5,8.11M6.5,2C4,2 2,4 2,6.5C2,9.87 6.5,14.86 6.5,14.86C6.5,14.86 11,9.87 11,6.5C11,4 9,2 6.5,2M17.5,8.11A1.61,1.61 0 0,1 15.89,6.5C15.89,5.61 16.61,4.89 17.5,4.89C18.39,4.89 19.11,5.61 19.11,6.5A1.61,1.61 0 0,1 17.5,8.11M17.5,2C15,2 13,4 13,6.5C13,9.87 17.5,14.86 17.5,14.86C17.5,14.86 22,9.87 22,6.5C22,4 20,2 17.5,2M17.5,16C16.23,16 15.1,16.8 14.68,18H9.32C8.77,16.44 7.05,15.62 5.5,16.17C3.93,16.72 3.11,18.44 3.66,20C4.22,21.56 5.93,22.38 7.5,21.83C8.35,21.53 9,20.85 9.32,20H14.69C15.24,21.56 16.96,22.38 18.5,21.83C20.08,21.28 20.9,19.56 20.35,18C19.92,16.8 18.78,16 17.5,16V16M17.5,20.5A1.5,1.5 0 0,1 16,19A1.5,1.5 0 0,1 17.5,17.5A1.5,1.5 0 0,1 19,19A1.5,1.5 0 0,1 17.5,20.5Z",
  down: "M16,18L18.29,15.71L13.41,10.83L9.41,14.83L2,7.41L3.41,6L9.41,12L13.41,8L19.71,14.29L22,12V18H16Z",
  garageOpen: "M19,20H17V11H7V20H5V9L12,5L19,9V20M8,12H16V14H8V12Z",
  tyre: "M19.66 9.64L19.3 8.7L21.16 8C20.24 5.88 18.6 4.18 16.54 3.14L15.74 4.92L14.82 4.5L15.62 2.7C14.5 2.26 13.28 2 12 2C10.94 2 9.92 2.22 8.96 2.5L9.64 4.34L8.7 4.7L8 2.84C5.88 3.76 4.18 5.4 3.14 7.46L4.92 8.26L4.5 9.18L2.7 8.38C2.26 9.5 2 10.72 2 12C2 13.06 2.22 14.08 2.5 15.04L4.34 14.36L4.7 15.3L2.84 16C3.76 18.12 5.4 19.82 7.46 20.86L8.26 19.08L9.18 19.5L8.38 21.3C9.5 21.74 10.72 22 12 22C13.06 22 14.08 21.78 15.04 21.5L14.36 19.66L15.3 19.3L16 21.16C18.12 20.24 19.82 18.6 20.86 16.54L19.08 15.74L19.5 14.82L21.3 15.62C21.74 14.5 22 13.28 22 12C22 10.94 21.78 9.92 21.5 8.96L19.66 9.64M14.3 17.54C11.24 18.8 7.72 17.36 6.46 14.3S6.64 7.72 9.7 6.46 16.28 6.64 17.54 9.7C18.82 12.76 17.36 16.28 14.3 17.54Z",
  wrench: "M22.7,19L13.6,9.9C14.5,7.6 14,4.9 12.1,3C10.1,1 7.1,0.6 4.7,1.7L9,6L6,9L1.6,4.7C0.4,7.1 0.9,10.1 2.9,12.1C4.8,14 7.5,14.5 9.8,13.6L18.9,22.7C19.3,23.1 19.9,23.1 20.3,22.7L22.6,20.4C23.1,20 23.1,19.3 22.7,19Z",
  driver: "M18,1.83C17.5,1.83 17,2 16.59,2.41C13.72,5.28 8,11 8,11L9.5,12.5L6,16H4L2,20L4,22L8,20V18L11.5,14.5L13,16C13,16 18.72,10.28 21.59,7.41C22.21,6.5 22.37,5.37 21.59,4.59L19.41,2.41C19,2 18.5,1.83 18,1.83M18,4L20,6L13,13L11,11L18,4Z",
  hammer: "M2 19.63L13.43 8.2L12.72 7.5L14.14 6.07L12 3.89C13.2 2.7 15.09 2.7 16.27 3.89L19.87 7.5L18.45 8.91H21.29L22 9.62L18.45 13.21L17.74 12.5V9.62L16.27 11.04L15.56 10.33L4.13 21.76L2 19.63Z",
  wiper: "M12,4C5,4 2,9 2,9L9,16C9,16 9.5,15.1 10.4,14.5L10.7,16.5C10.3,16.8 10,17.4 10,18A2,2 0 0,0 12,20A2,2 0 0,0 14,18C14,17.1 13.5,16.4 12.7,16.1L12.3,14C14.1,14.2 15,16 15,16L22,9C22,9 19,4 12,4M15.1,13.1C14.3,12.5 13.3,12 12,12L11,6.1C11.3,6 11.7,6 12,6C15.7,6 18.1,7.7 19.3,8.9L15.1,13.1M8.9,13.1L4.7,8.9C5.5,8 7,7 9,6.4L10,12.4C9.6,12.6 9.2,12.8 8.9,13.1Z",
  oil: "M22,12.5C22,12.5 24,14.67 24,16A2,2 0 0,1 22,18A2,2 0 0,1 20,16C20,14.67 22,12.5 22,12.5M6,6H10A1,1 0 0,1 11,7A1,1 0 0,1 10,8H9V10H11C11.74,10 12.39,10.4 12.73,11L19.24,7.24L22.5,9.13C23,9.4 23.14,10 22.87,10.5C22.59,10.97 22,11.14 21.5,10.86L19.4,9.65L15.75,15.97C15.41,16.58 14.75,17 14,17H5A2,2 0 0,1 3,15V12A2,2 0 0,1 5,10H7V8H6A1,1 0 0,1 5,7A1,1 0 0,1 6,6M5,12V15H14L16.06,11.43L12.6,13.43L11.69,12H5M0.38,9.21L2.09,7.5C2.5,7.11 3.11,7.11 3.5,7.5C3.89,7.89 3.89,8.5 3.5,8.91L1.79,10.62C1.4,11 0.77,11 0.38,10.62C0,10.23 0,9.6 0.38,9.21Z",
  check: "M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7M7.5,13.5L9,12L11,14L15.5,9.5L17,11L11,17L7.5,13.5Z",
  task: "M20.96 16.45C20.97 16.3 21 16.15 21 16V16.5L20.96 16.45M11 16C11 16.71 11.15 17.39 11.42 18H6V19C6 19.55 5.55 20 5 20H4C3.45 20 3 19.55 3 19V11L5.08 5C5.28 4.42 5.84 4 6.5 4H17.5C18.16 4 18.72 4.42 18.92 5L21 11V16C21 13.24 18.76 11 16 11S11 13.24 11 16M8 13.5C8 12.67 7.33 12 6.5 12S5 12.67 5 13.5 5.67 15 6.5 15 8 14.33 8 13.5M19 10L17.5 5.5H6.5L5 10H19M22.87 21.19L18.76 17.08C19.17 16.04 18.94 14.82 18.08 13.97C17.18 13.06 15.83 12.88 14.74 13.38L16.68 15.32L15.33 16.68L13.34 14.73C12.8 15.82 13.05 17.17 13.93 18.08C14.79 18.94 16 19.16 17.05 18.76L21.16 22.86C21.34 23.05 21.61 23.05 21.79 22.86L22.83 21.83C23.05 21.65 23.05 21.33 22.87 21.19Z",
  carBack: "M6,11L7,7H17L18,11M18.92,6C18.71,5.4 18.14,5 17.5,5H6.5C5.86,5 5.29,5.4 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V18H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6M7,16H5V14H7V16M19,16H17V14H19V16M14,16H10V14H14V16Z",
};

// ── What the top bar's scenes are drawn with ──
// Shapes, the sky, trees, the house, a car on the road and the white labels. A scene is a string of SVG in a 500 × 80
// frame, its ground at y 80; what is behind it runs over the whole width of the bar (see header.js).

// The ids of a scene's gradients: the same ones each time a scene is drawn (else the page would change at every state)
let hkPrefix = "hk";
let hkCount = 0;
const hkStart = (prefix) => {
  hkPrefix = prefix;
  hkCount = 0;
};
const hkId = () => `${hkPrefix}h${hkCount++}_`;

const HK_TONES = { ok: "#2f9e44", warn: "#f08c00", err: "#e03131", info: "#1c7ed6", idle: "#7b8794" };
const hkDefs = (s) => `<defs>${s}</defs>`;
const hkGrad = (id, a, b, h) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const hkR = (x, y, w, h, fill, rx = 0, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${rx ? ` rx="${rx}"` : ""} ${more}/>`;
const hkC = (x, y, r, fill, more = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const hkF = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
const hkL = (d, stroke, w = 1.4, more = "") => `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const hkA = (cls, c) => `<g class="${cls}">${c}</g>`;
const hkShade = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="1.8" fill="#0b1d33" opacity=".2"/>`;
const hkGlow = (x, y, rx, ry, c, o = 0.5) => {
  const u = hkId();
  return `${hkDefs(`<radialGradient id="${u}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`)}<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${u})"/>`;
};
const hkIcon = (name, x, y, size, fill) => `<g transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})"><path d="${VP_HK_ICONS[name]}" fill="${fill}"/></g>`;

/** The width of a text in em, near enough to size a label. */
const hkWidth = (s) => [...String(s)].reduce((a, c) => a + (/[ilj.,' :1·|]/.test(c) ? 0.3 : /[mwMW%@]/.test(c) ? 0.88 : /[A-Z0-9€]/.test(c) ? 0.62 : c > "\u2e7f" ? 1 : 0.56), 0);

/**
 * A text of the scene, from Home Assistant or the panel's strings (escaped here), squeezed into `max` when wider.
 * `o`: anchor (start, middle, end), weight, max.
 */
const hkT = (x, y, size, fill, text, o = {}) => {
  const fit = o.max && hkWidth(text) * size > o.max ? ` textLength="${o.max}" lengthAdjust="spacingAndGlyphs"` : "";
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${o.weight || 700}" fill="${fill}" text-anchor="${o.anchor || "middle"}"${fit}>${vpEsc(text)}</text>`;
};

/** A white label (dark by night): a round icon in the colour of its tone, and a short text; centred on `cx`. */
const hkTag = (cx, y, icon, text, tone, n) => {
  const w = text ? hkWidth(text) * 9.2 + 25 : 16;
  const x = cx - w / 2;
  return `<g>${hkR(x, y + 0.8, w, 16, "#0b1d33", 8, 'opacity=".16"')}${hkR(x, y, w, 16, n ? "#22314a" : "#fff", 8, n ? 'stroke="#fff" stroke-opacity=".2" stroke-width=".8"' : "")}${hkC(x + 8, y + 8, 6, HK_TONES[tone])}${hkIcon(icon, x + 8, y + 8, 8.6, "#fff")}${text ? hkT(x + 17.5, y + 11.4, 9.2, n ? "#fff" : "#1d2f45", text, { anchor: "start" }) : ""}</g>`;
};
const hkTile = (x, y, w, h, n, stroke) => hkR(x, y + 1.2, w, h, "#0b1d33", 6, 'opacity=".14"') + hkR(x, y, w, h, n ? "#1f2c43" : "#fff", 6, stroke ? `stroke="${stroke}" stroke-width="1.6"` : n ? 'stroke="#fff" stroke-opacity=".14"' : 'stroke="#c9d6e4" stroke-width=".8"');

/** A round check, exclamation mark or cross. */
const hkMark = (x, y, tone) => {
  const sign = tone === "ok" ? "M-3 .2l2.2 2.3l4.2 -4.8" : tone === "err" ? "M-2.7 -2.7l5.4 5.4M2.7 -2.7l-5.4 5.4" : "M0 -3.6V.8M0 3.5v.1";
  return `<g transform="translate(${x} ${y})"><g class="${tone === "ok" ? "" : "hk-pulse"}">${hkC(0, 0, 7, "#fff")}${hkC(0, 0, 5.4, HK_TONES[tone])}${hkL(sign, "#fff", 1.8, 'transform="scale(.8)"')}</g></g>`;
};

/** A gauge open at the bottom, `p` from 0 to 1. */
const hkGauge = (cx, cy, r, p, color, w, back) => {
  const at = (q) => {
    const a = Math.PI * (0.8 + 1.4 * q);
    return `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  };
  const arc = (q) => `M${at(0)}A${r} ${r} 0 ${1.4 * q > 1 ? 1 : 0} 1 ${at(q)}`;
  return hkL(arc(1), back, w) + (p > 0.01 ? hkL(arc(Math.min(1, p)), color, w) : "");
};
const hkSpeed = (x, n) => hkA("hk-dash", hkL(`M${x} 48h20M${x + 6} 58h26M${x} 68h16`, n ? "#8fb2dc" : "#fff", 1.8));

/**
 * A car standing on the ground `gy`, centred on `cx`: its picture, `w` the width of the whole image, or the drawn
 * car. The MyRenault renders keep the same margins around every car (wheels at 82 % of the height); another picture
 * is taken as cut out close to the car.
 */
const hkCar = (car, cx, gy, w, ride) => {
  if (!car) return "";
  const num = (v) => Number(v.toFixed(1));
  const box = car.renault ? [cx - w * 0.485, gy - w * 0.4645, w, w * 0.5625] : [cx - w * 0.36, gy - w * 0.42, w * 0.72, w * 0.43];
  const drawn = w * 0.0165;
  const art = car.img
    ? `<image href="${vpEsc(car.img)}" x="${num(box[0])}" y="${num(box[1])}" width="${num(box[2])}" height="${num(box[3])}" preserveAspectRatio="xMidYMax meet"/>`
    : vpDrawnCar(cx - 20 * drawn, gy - 1.4 * drawn, drawn, car.slot);
  return ride ? hkA("hk-ride", art) : art;
};

// Drawings kept as they were made, one per line
const hkHouse=(x,y,s,n)=>{const u=hkId(),lit=n,R=(n?["#b8461c","#93300f"]:["#ff6a2a","#f6461a"]);
 const g=(k,a,b,h)=>hkGrad(u+k,a,b,h);
 const W=n?["#2a4666","#2c3e56"]:["#3f6790","#48607f"],V=n?["#233b58","#26374d"]:["#375a80","#405874"];
 const win=(x0,w)=>{const p=(w-40)/2;return `<rect x="${x0}" y="412" width="${w}" height="138" rx="4" fill="${n?"#7a4b0b":"#a5680f"}"/><rect x="${x0+12}" y="423" width="${p}" height="118" fill="url(#${u}g)"/><rect x="${x0+28+p}" y="423" width="${p}" height="118" fill="url(#${u}g)"/><path d="M${x0+12} 482H${x0+w-12}" stroke="${n?"#7a4b0b":"#a5680f"}" stroke-width="5"/><path d="M${x0+24} 536L${x0+p} 440M${x0+40+p} 536L${x0+w-22} 440" stroke="#fff" stroke-width="9" opacity="${lit?.4:.18}"/>`};
 const st=n?"#5b7fc0":"#cfe0ff";
 const pv=[756,820,948,1012].map(a=>`<path d="M${a} 197h62l60 103h-62Z" fill="url(#${u}p)" stroke="${st}" stroke-width="5"/>`).join("")+`<path d="M786 249H913M978 249H1105" stroke="${st}" stroke-width="4"/>`;
 const edge=(n?"#d0662f":"#ff9a4a"),low=(n?"#7a270b":"#dd3a10");
 const door=`<path d="M880 414H1010V668H880Z" fill="#1b3350"/><rect x="882" y="420" width="112" height="250" fill="url(#${u}d)"/><rect x="917" y="465" width="42" height="44" fill="${lit?"#ffe680":"#8fb0c0"}"/><circle cx="894" cy="556" r="8" fill="#e6c25a"/>`;
 return hkDefs(g("w",...W)+g("v",...V)+g("r",...R)+g("p",...(n?["#1a3f88","#12306c"]:["#1f63dc","#1450bd"]))+g("c",...(n?["#666c76","#858b95"]:["#8f8f8f","#b9b9b9"]),1)+g("g",...(lit?["#fff0a0","#ffd94a"]:n?["#33475e","#22334a"]:["#cfe6f5","#93bfdf"]))+g("d",...(n?["#0f9c86","#0a7f6d"]:["#17d0b4","#0bb79c"])))+
 `<g transform="translate(${(x-863*s).toFixed(2)} ${(y-690*s).toFixed(2)}) scale(${s})"><ellipse cx="863" cy="692" rx="470" ry="16" fill="#0b2239" opacity=".22"/><path d="M445 350L638 190L820 350V690H445Z" fill="url(#${u}w)"/><path d="M820 345H1285V690H820Z" fill="url(#${u}v)"/><path d="M820 345H1285V378H820Z" fill="#0c1f38" opacity=".3"/><path d="M445 420h375M445 480h375M445 560h375M445 620h375M820 420h465M820 560h465M820 620h465" stroke="#0c1f38" stroke-width="3" opacity=".13"/><path d="M676 82H772V190H730L676 160Z" fill="url(#${u}c)"/><rect x="661" y="45" width="126" height="38" rx="7" fill="${n?"#767c86":"#a6a6a6"}"/><path d="M638 160H1085L1312 345V356H832Z" fill="url(#${u}r)"/><path d="M700 212h440M765 270h447M812 322h465" stroke="#5c1500" stroke-width="3" opacity=".14"/><path d="M830 342H1312V357H830Z" fill="${low}"/><path d="M414 345L638 163L834 340V357H820L638 197L446 357H414Z" fill="url(#${u}r)"/><path d="M416 344L638 164L832 341" stroke="${edge}" stroke-width="6" fill="none"/>${pv}<circle cx="638" cy="286" r="25" fill="${lit?"#ffe27a":"#17304f"}" stroke="#5a7796" stroke-width="5"/>${win(531,210)}${win(1057,178)}${door}<rect x="855" y="669" width="177" height="21" rx="3" fill="#8593a3"/></g>`+(n?`<radialGradient id="${u}h"><stop offset="0" stop-color="#ffd45a" stop-opacity=".38"/><stop offset="1" stop-color="#ffd45a" stop-opacity="0"/></radialGradient><ellipse cx="${x-230*s}" cy="${y-205*s}" rx="${250*s}" ry="${200*s}" fill="url(#${u}h)"/><ellipse cx="${x+285*s}" cy="${y-205*s}" rx="${230*s}" ry="${200*s}" fill="url(#${u}h)"/>`:"")};

const hkCloud=(x,y,s,t="day",op=1)=>{const u=hkId(),T={day:["#ffffff","#cfe1f2","#b7cfe6"],night:["#5a6f92","#36486a","#2c3c5b"],warm:["#fffaf0","#ffd9b0","#f3bf92"]}[t];
 return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><defs><linearGradient id="${u}" gradientUnits="userSpaceOnUse" x1="0" y1="-20" x2="0" y2="8"><stop offset="0" stop-color="${T[0]}"/><stop offset=".45" stop-color="${T[0]}"/><stop offset="1" stop-color="${T[1]}"/></linearGradient></defs><g fill="url(#${u})"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g><path d="M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="${t==="day"?1:.22}"/><path d="M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" stroke="${T[2]}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/></g>`};

const hkSun=(x,y,r=7.5,k="#ffb400")=>{const u=hkId();return hkDefs(`<radialGradient id="${u}"><stop offset="0" stop-color="#ffdf70" stop-opacity=".75"/><stop offset=".4" stop-color="#ffdf70" stop-opacity=".3"/><stop offset="1" stop-color="#ffdf70" stop-opacity="0"/></radialGradient><radialGradient id="${u}b" cx=".38" cy=".35"><stop offset="0" stop-color="#fff3ad"/><stop offset="1" stop-color="${k}"/></radialGradient>`)+`<circle cx="${x}" cy="${y}" r="${r*3}" fill="url(#${u})"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${u}b)"/>`};

const hkMoon=(x,y,r=6.5)=>{const u=hkId();return hkDefs(`<radialGradient id="${u}"><stop offset="0" stop-color="#dfe8ff" stop-opacity=".4"/><stop offset="1" stop-color="#dfe8ff" stop-opacity="0"/></radialGradient>`)+`<circle cx="${x}" cy="${y}" r="${r*3}" fill="url(#${u})"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f1ecd2"/><g fill="#d6cfae" opacity=".8"><circle cx="${x-2}" cy="${y-1.5}" r="${r*.24}"/><circle cx="${x+2.2}" cy="${y+1.4}" r="${r*.3}"/><circle cx="${x-.6}" cy="${y+3.4}" r="${r*.15}"/></g>`};

const hkTree=(x,y,s,n)=>{const u=hkId();return hkDefs(hkGrad(u,...(n?["#3c6b45","#234a35"]:["#a8cf3f","#6fae28"])))+`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="13" ry="2" fill="#0b2239" opacity=".2"/><path d="M-1.8 0L-1.2 -17H1.2L1.8 0Z" fill="${n?"#4a3020":"#6e4027"}"/><g fill="url(#${u})"><circle cx="-8" cy="-22" r="8"/><circle cx="8" cy="-21" r="8.5"/><circle cx="-4" cy="-31" r="9"/><circle cx="6" cy="-32" r="8"/><circle cx="0" cy="-24" r="9"/></g><path d="M0 -14V-28M0 -20L-5 -25M0 -22L5 -27" stroke="${n?"#4a3020":"#6e4027"}" stroke-width="1.3" stroke-linecap="round"/><g fill="none" stroke="${n?"#5c8f60":"#d3ea7a"}" stroke-width="1.2" stroke-linecap="round" opacity=".8"><path d="M-10 -34a7 7 0 0 1 5 -4.500M3 -38a6 6 0 0 1 6 0M-14 -25a6 6 0 0 1 2 -3"/></g></g>`};

const hkBush=(x,y,s,n)=>{const u=hkId();return hkDefs(hkGrad(u,...(n?["#35633f","#204632"]:["#8cc63a","#5a9e24"])))+`<g transform="translate(${x} ${y}) scale(${s})" fill="url(#${u})"><circle cx="-6" cy="-3.500" r="4.500"/><circle cx="0" cy="-6" r="5.500"/><circle cx="6.500" cy="-4" r="5"/><rect x="-10.500" y="-4" width="22" height="4" rx="2"/></g>`};

// ── The top bar's scene of each tab ──
// One place per tab: in front of the house, the map, a country road, the dashboard, the fuel station, the charger under
// a solar carport, the garage, the workshop, the showroom, the car's plan. Each takes what it shows from header.js
// (plain values, a missing one left out) and `n`, whether it is night; it returns { back, behind, scene }: what runs
// over the whole width behind it, what is drawn left of the scene too, and the scene (500 × 80, the ground at y 80).

const HK_NIGHT = "linear-gradient(90deg, #1b2f52 0%, #15284a 40%, #0f1f3d 75%, #0a1830 100%)";
const HK_DAY = "linear-gradient(90deg, #f1f8ff 0%, #e2f1fd 40%, #c3e2f9 75%, #a9d5f4 100%)";
// The sky or the wall of each tab, by day and by night, and its ground (a class of VP_HEADER_STYLE)
const HK_PLACES = {
  overview: [HK_DAY, HK_NIGHT, "road"],
  map: ["#f6faff", "#111c30", "road"],
  trips: ["linear-gradient(90deg, #fff8ec 0%, #fdeed6 45%, #fbdcb4 78%, #f8c893 100%)", "linear-gradient(90deg, #2a2748 0%, #2b2a50 45%, #3b2f58 78%, #5a3b5e 100%)", "road"],
  consumption: ["linear-gradient(90deg, #effaf5 0%, #ddf3e9 45%, #bfe6d8 100%)", "linear-gradient(90deg, #15332f 0%, #122b2c 45%, #0c1f26 100%)", "dash"],
  fuel: [HK_DAY, HK_NIGHT, "slabs"],
  charging: ["linear-gradient(90deg, #f0fbff 0%, #dcf4fb 45%, #b6e4f3 100%)", "linear-gradient(90deg, #12304a 0%, #0f2740 45%, #0a1a30 100%)", "slabs"],
  garage: ["linear-gradient(90deg, #f6f7ff 0%, #e8ecfd 45%, #ccd8f8 100%)", "linear-gradient(90deg, #20264c 0%, #1b2145 45%, #121735 100%)", "slabs"],
  maintenance: ["linear-gradient(90deg, #fbf6ee 0%, #f6ead8 45%, #eedcc0 100%)", "linear-gradient(90deg, #33291f 0%, #2b2320 45%, #211c1f 100%)", "checks"],
  lease: ["linear-gradient(90deg, #f7f5ff 0%, #ece7fc 45%, #d6cdf5 100%)", "linear-gradient(90deg, #2a2348 0%, #231d40 45%, #181330 100%)", "polished"],
  settings: ["linear-gradient(90deg, #f0f5fb 0%, #dfeaf7 45%, #c6daf0 100%)", "linear-gradient(90deg, #17294a 0%, #132444 45%, #0d1a36 100%)", "ink"],
};

/** Hills over the whole width: [path in a 900 × 80 frame, colour by day, by night]. */
const hkHills = (n, list) =>
  `<svg width="100%" height="80" viewBox="0 0 900 80" preserveAspectRatio="none">${list.map(([d, day, night]) => hkF(d, n ? night : day)).join("")}</svg>`;
/** A pattern over the whole width, above the ground and up to the top of a tall header. */
const hkPattern = (w, h, content, y = 0) => {
  const u = hkId();
  return `${hkDefs(`<pattern id="${u}" y="${y}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${content}</pattern>`)}<rect x="0" y="-80" width="100%" height="160" fill="url(#${u})"/>`;
};
const HK_STARS = [[-210, 12], [-262, 30], [-130, 9], [-74, 24], [-32, 9], [6, 12], [48, 8], [94, 10], [138, 22], [180, 8], [226, 18], [268, 6], [314, 22], [350, 11]];
const hkStars = (n) => (n ? `<g fill="#fff" opacity=".8">${HK_STARS.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${(0.6 + (i % 3) * 0.2).toFixed(1)}"/>`).join("")}</g>` : "");
const hkOrb = (n, x, y, r, color) => (n ? hkMoon(x, y, 7) : hkSun(x, y, r, color));
const HK_GREEN = [["M0 70Q90 56 190 64T380 54T560 60T900 50V80H0Z", "#bfe3b4", "#214454"], ["M0 77Q120 66 260 72T500 66T900 70V80H0Z", "#8fcb70", "#22503d"]];

// ── In front of the house: the cars, each with its range and its lock ──
const hkOverview = (d, n) => {
  const sky = n ? "night" : "day";
  const three = d.cars.length > 2;
  // Up to three cars: [centre, picture width, label's top]
  const places = three ? [[220, 118, 14], [326, 118, 14], [432, 118, 14]] : [[238, 152, 3], [402, 150, 8]];
  const lamp = `${n ? hkGlow(316, 26, 26, 30, "#ffd27a", 0.55) : ""}${hkR(305, 20, 2.2, 60, n ? "#7d8793" : "#5f6b7a", 1)}${hkL("M306 21q0 -5 6 -5h4", n ? "#7d8793" : "#5f6b7a", 2)}${hkR(312, 14.6, 10, 3.4, n ? "#ffe7a6" : "#5f6b7a", 1.5)}`;
  return {
    back: hkHills(n, HK_GREEN),
    scene: [
      hkStars(n),
      hkOrb(n, 478, 15, 8.5),
      hkA("hk-drift", hkCloud(188, 17, 0.7, sky) + (three ? "" : hkCloud(344, 20, 0.6, sky))),
      hkTree(22, 80, 1.35, n),
      hkTree(158, 80, 1.05, n),
      hkHouse(92, 80, 0.107, n),
      three ? "" : lamp,
      hkBush(176, 80, 1, n),
      hkBush(488, 80, 1.2, n),
      ...d.cars.map((c, i) => {
        const [x, w] = places[i];
        return (c.driving ? hkSpeed(x + w * 0.36, n) : "") + hkCar(c, x, 85, w, c.driving);
      }),
      ...d.cars.map((c, i) => (c.icon ? hkTag(places[i][0], places[i][2], c.icon, c.label, c.tone, n) : "")),
    ].join(""),
  };
};

// ── The map: the cars are its pins, those away joined to the home by the way ──
const HK_BLOCKS = [[32, 24, 22, 12], [60, 22, 16, 15], [138, 52, 26, 12], [170, 56, 18, 13], [168, 18, 30, 12], [258, 18, 24, 10], [263, 54, 22, 14], [368, 2, 26, 8], [142, -2, 20, 10]];
const hkMap = (d, n) => {
  const k = (day, night) => (n ? night : day);
  const blue = k("#2f6fde", "#7fb0ff");
  const u = hkId();
  const [land, clear] = k(["#f6faff", "#f6faff"], ["#111c30", "#111c30"]);
  const streets =
    hkR(-392, -80, 900, 160, k("#eaeee6", "#17243a")) +
    hkF("M-92 -80H100L38 20L-62 34L-106 6Z", k("#bfe3ae", "#1f4a3a")) +
    hkF("M298 34L438 22L468 80H308Z", k("#bfe3ae", "#1f4a3a")) +
    hkL("M-392 58C-272 40 -182 74 -62 60S108 30 208 44S388 8 520 18", k("#9fd0f0", "#1f4f7d"), 13) +
    hkL("M-392 14H520M-392 40L520 70M-272 -40L-212 80M-142 -40L-156 80M-32 -40L18 80M128 -40L100 80M218 -40L248 80M348 -40L324 80M468 -40L488 80M38 4L520 -12", k("#fff", "#3a4c69"), 4.4) +
    hkL("M-392 78L28 20L520 48", k("#ffd98a", "#8a6a2c"), 6) +
    `<g fill="${k("#d5dad2", "#24344f")}">${HK_BLOCKS.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/>`).join("")}</g>` +
    // It fades into the colour of the bar, under the title
    hkDefs(`<linearGradient id="${u}"><stop offset="0" stop-color="${land}"/><stop offset=".78" stop-color="${land}"/><stop offset="1" stop-color="${clear}" stop-opacity="0"/></linearGradient>`) +
    `<rect x="-420" y="-80" width="496" height="160" fill="url(#${u})"/>`;
  const pin = (c, x, y) =>
    hkF(`M${x - 7} ${y - 11}L${x} ${y}L${x + 7} ${y - 11}Z`, blue) + hkR(x - 39, y - 54, 78, 45, blue, 11) + hkR(x - 37.2, y - 52.2, 74.4, 41.4, k("#fff", "#dfe8f5"), 9.4) + hkCar(c, x, y - 14, 90);
  const home = d.cars.filter((c) => c.home).slice(0, 2);
  const away = d.cars.filter((c) => !c.home).slice(0, home.length > 1 ? 1 : 2);
  const homeX = home.length > 1 ? [92, 180] : [128];
  const awayX = away.length > 1 ? [276, 372] : [360];
  const way = "M128 66C170 34 220 76 262 52S330 40 356 56";
  const compass = `<g transform="translate(464 34)">${hkC(0, 0, 18, k("#fff", "#22314a"), 'stroke="#0b1d33" stroke-opacity=".15"')}${hkF("M0 -14L4.5 0H-4.5Z", "#e03131")}${hkF("M0 14L4.5 0H-4.5Z", k("#9aa8b8", "#8fa2bd"))}${hkC(0, 0, 1.8, "#fff")}</g>`;
  return {
    back: "",
    scene: [
      streets,
      away.length ? hkL(way, "#fff", 5) + hkA("hk-way", hkL(way, blue, 2.8)) : "",
      hkC(128, 68, 12, "#fff") + hkC(128, 68, 10, blue) + hkIcon("home", 128, 67.6, 13, k("#fff", "#10203a")),
      ...home.map((c, i) => pin(c, homeX[i], 56)),
      ...away.map((c, i) => pin(c, awayX[i], 63)),
      away.length === 1 && away[0].distance ? hkTag(home.length > 1 ? 270 : 244, home.length > 1 ? 58 : 12, "distance", away[0].distance, "info", n) : "",
      compass,
    ].join(""),
  };
};

// ── A country road: the last trips on the signs, the kilometres of the day on the milestone ──
const hkTrips = (d, n) => {
  const pole = n ? "#7d8793" : "#8a93a0";
  const cloud = n ? "night" : "warm";
  const sign = (y, color, [label, value], right) =>
    hkF(right ? `M22 ${y}h78l9 8.5l-9 8.5H22Z` : `M100 ${y}H22l-9 8.5l9 8.5h78Z`, color, 'stroke="#fff" stroke-width="1.4"') +
    hkT(right ? 27 : 24, y + 12, 9.2, "#fff", label, { anchor: "start", max: 38 }) +
    hkT(right ? 98 : 95, y + 12, 9.2, "#fff", value, { anchor: "end", max: 32 });
  return {
    back: hkHills(n, [
      ["M330 80L430 22L476 50L548 8L620 54L668 30L740 62L820 34L900 60V80Z", "#d7b9b4", "#3f4468"],
      ["M548 8L530 18.5l9 3l7 -5l8 6l9 -3ZM430 22L414 31.5l9 1l7 -4l9 5l7 -1Z", "#fff", "#b8bfd8"],
      ["M0 72Q120 58 260 66T520 58T760 62T900 56V80H0Z", "#c3d58a", "#2f4a50"],
      ["M0 77Q160 68 330 74T640 68T900 72V80H0Z", "#9cc663", "#28503f"],
    ]),
    scene: [
      hkStars(n),
      hkOrb(n, 470, 20, 10, "#ff9a3c"),
      hkA("hk-drift", hkCloud(196, 15, 0.7, cloud) + hkCloud(352, 12, 0.55, cloud)),
      d.signs.length ? hkR(59, 6, 4, 74, pole, 1.5) : "",
      d.signs[0] ? sign(10, "#1f7a3f", d.signs[0], true) : "",
      d.signs[1] ? sign(31, "#1c5fb0", d.signs[1], false) : "",
      hkBush(28, 80, 1, n),
      hkTree(446, 80, 1.15, n),
      hkTree(474, 80, 1.5, n),
      d.driving ? hkSpeed(282, n) : "",
      hkCar(d.car, 216, 85, 154, d.driving),
      d.km
        ? hkShade(378, 80, 24) +
          hkF("M356 80V46Q356 24 378 24T400 46V80Z", n ? "#c9cfd8" : "#fbfaf4") +
          hkF("M356 47Q356 24 378 24T400 47Z", "#e23b34") +
          hkT(378, 41, 10, "#fff", "KM") +
          hkT(378, 64, 17, "#1d2733", d.km, { max: 38 }) +
          hkT(378, 74.5, 7, "#4a5867", d.when, { max: 38 })
        : "",
    ].join(""),
  };
};

// ── The dashboard: the consumption and the range on the cluster, the weeks or months on the screen ──
const hkConsumption = (d, n) => {
  const color = d.high ? "#ffa94d" : "#4cd98a";
  const dial = (x, p, c, text, unit) =>
    hkC(x, 41, 31, "#131d2b", 'stroke="#33445c" stroke-width="1.6"') + hkGauge(x, 41, 26, p, c, 4.5, "#26354a") + hkT(x, 45, 15, "#fff", text, { max: 38 }) + hkT(x, 56, 6.6, "#a9bacf", unit, { max: 38 });
  const top = Math.max(...d.bars.map((v) => v ?? 0), d.line || 0) || 1;
  const step = 156 / Math.max(1, d.bars.length);
  const chart = d.bars
    .map((v, i) => {
      const h = v == null ? 1.5 : Math.max(2, (v / top) * 38);
      const last = i === d.bars.length - 1;
      return hkR((320 + i * step).toFixed(1), (61 - h).toFixed(1), (step * 0.68).toFixed(1), h.toFixed(1), last ? (d.high ? HK_TONES.warn : HK_TONES.ok) : n ? "#3f5f86" : "#b4d0ee", 2);
    })
    .join("");
  const line = d.line ? hkL(`M318 ${(61 - (d.line / top) * 38).toFixed(1)}H476`, n ? "#ff9a9a" : "#e03131", 1.1, 'stroke-dasharray="3 3" opacity=".75"') : "";
  const shell = n ? "#0d131c" : "#2b333f";
  return {
    back: hkHills(n, [["M0 66Q140 50 300 60T600 50T900 56V80H0Z", "#aadcb8", "#1d4a40"], ["M0 75Q200 64 420 70T900 66V80H0Z", "#86c88f", "#1a4034"]]),
    scene: [
      hkF("M-4 80Q0 2 40 2H244Q284 2 288 80Z", shell) + hkR(6, 6, 272, 70, "#0b111a", 32),
      dial(46, d.level, color, d.value, d.unit),
      dial(238, d.rangeLevel, "#5aa9ff", d.range, d.rangeUnit),
      hkCar(d.car, 142, 66, 96),
      d.diff ? hkT(142, 19, 8, color, d.diff, { max: 74 }) : "",
      hkShade(396, 80, 60) + hkR(388, 66, 16, 14, shell) + hkR(308, 3, 176, 66, shell, 7) + hkR(312, 7, 168, 58, n ? "#17263a" : "#f7fbff", 4),
      hkT(319, 17.5, 8, n ? "#dbe7f5" : "#24405f", d.period, { anchor: "start", max: 90 }),
      hkT(473, 17.5, 8, d.high ? (n ? "#ffc078" : "#a85800") : n ? "#7fe0a3" : "#1b7a3e", d.value, { anchor: "end", max: 50 }),
      chart + line,
    ].join(""),
  };
};

// ── The fuel station: the totem with the followed fuels, the car to fill at the pump ──
const hkFuel = (d, n) => {
  const k = (day, night) => (n ? night : day);
  const u = hkId();
  const pump = (x) =>
    hkShade(x + 13, 80, 18) +
    hkR(x, 30, 27, 50, k("#f7f9fb", "#c5ccd6"), 3) +
    hkR(x, 30, 27, 7, "#d6262b", 3) +
    hkR(x + 3.5, 40, 20, 13, "#14202e", 1.5) +
    hkT(x + 21.5, 49.4, 7, "#7dffb0", d.pump, { anchor: "end", max: 16.5 }) +
    ["#E8A000", "#009A3E", "#0057A8"].map((c, i) => hkR(x + 3.5 + i * 7.5, 57, 5, 9, c, 1)).join("") +
    hkR(x - 3, 77, 33, 3, k("#aab4bf", "#4a5563"), 1);
  const row = (r, i) => {
    const y = 16.5 + i * 11.6;
    return (
      hkR(11, y, 66, 10.4, r.shown ? (d.good ? "#0f5a2e" : "#33404f") : "#0c1219", 1.5) +
      hkR(11, y, 3, 10.4, VP_FUEL_COLORS[r.key] || "#8a96a3") +
      hkT(16.5, y + 7.6, 6.4, "#fff", VP_TOTEM_LABELS[r.key] || r.name, { anchor: "start", max: 31 }) +
      hkT(75.5, y + 8.2, 8.4, "#ffe14d", r.price, { anchor: "end", max: 26 })
    );
  };
  const h = 16 + d.rows.length * 11.6;
  const totem = d.rows.length
    ? hkShade(44, 80, 26) + hkR(39, h, 10, 80 - h, k("#6b7684", "#8b95a3")) + hkR(8, 2, 72, h, "#1a222d", 5, 'stroke="#fff" stroke-width="1.2"') + hkF("M8 14V7q0 -5 5 -5H75q5 0 5 5v7Z", "#d6262b") + hkT(44, 11.4, 8.5, "#fff", "PRIX") + d.rows.map(row).join("")
    : hkTree(44, 80, 1.5, n);
  const shop =
    hkR(398, 34, 92, 46, k("#eef2f6", "#39465a")) +
    hkR(394, 28, 100, 8, k("#d6262b", "#a02226"), 1.5) +
    hkR(404, 41, 48, 28, k("#a9d8f5", "#ffdf8f"), 1.5) +
    hkR(460, 42, 22, 38, k("#7fb9de", "#ffd46b"), 1) +
    hkL("M428 41V69M404 60H452M471 42V80", k("#fff", "#6b5a36"), 1.4) +
    [408, 416, 433, 441].map((x, i) => hkR(x, 61, 6, 8, ["#f08c00", "#2f9e44", "#1c7ed6", "#e03131"][i], 1)).join("");
  const canopy =
    (n ? hkDefs(`<linearGradient id="${u}" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".22"/><stop offset="1" stop-color="#ffe9a8" stop-opacity=".06"/></linearGradient>`) + hkF("M130 18H372L396 80H106Z", `url(#${u})`) : "") +
    hkR(134, 14, 6, 66, k("#c3ccd6", "#6b7787")) +
    hkR(364, 14, 6, 66, k("#c3ccd6", "#6b7787")) +
    hkR(104, 3, 288, 13, k("#fff", "#dfe5ec"), 2) +
    hkR(104, 11, 288, 5, "#d6262b") +
    [160, 205, 250, 295, 340].map((x) => hkR(x - 9, 16, 18, 2.4, k("#e3e9ef", "#fff3b8"), 1)).join("");
  return {
    back: hkHills(n, [["M0 72Q150 60 330 66T640 60T900 62V80H0Z", "#b5dbab", "#1d3a4a"]]),
    scene: [
      hkStars(n),
      n ? hkMoon(484, 14, 6) : hkSun(484, 14, 7.5),
      hkCloud(430, 15, 0.5, n ? "night" : "day"),
      totem,
      shop,
      canopy,
      pump(148),
      pump(330),
      hkCar(d.car, 256, 84, 136),
      d.car ? hkL("M330 48C318 40 316 74 306 60", "#1b232e", 2.6) : "",
      d.tag ? hkTag(256, 17, d.tag.icon, d.tag.text, d.tag.tone, n) : "",
    ].join(""),
  };
};

// ── The charger and its car, under a solar carport, beside the battery ──
const hkCharging = (d, n) => {
  const k = (day, night) => (n ? night : day);
  const color = { charging: "#2f80ed", waiting: "#e8a33d", done: "#2e9d5a", error: "#e5484d" }[d.state] || "#9aa3ae";
  const u = hkId();
  const steel = k("#8b97a5", "#7d8a9b");
  // The charger's own drawing (equipment.js), its energy already on the way when it appears
  const charger = evScene({ state: d.state, dark: n, night: n, backdrop: false, uid: hkId(), label: "", animate: d.animate })
    .replace('<svg class="scene" viewBox="0 0 200 80" role="img" aria-label=""', '<svg x="150" y="3.2" width="226" height="90" overflow="visible" viewBox="0 0 200 80"')
    .replace(/begin="([\d.]+)s"/g, (_, s) => `begin="${(s - 1.8).toFixed(2)}s"`);
  const fill = (76 * Math.min(100, Math.max(0, d.pct ?? 0))) / 100;
  const battery =
    hkShade(56, 80, 34) +
    hkR(24, 6, 26, 7, steel, 2) +
    hkR(62, 6, 26, 7, steel, 2) +
    hkR(14, 11, 84, 66, k("#fff", "#22314a"), 8, `stroke="${steel}" stroke-width="2.6"`) +
    hkDefs(`<clipPath id="${u}"><rect x="18" y="15" width="76" height="58" rx="5"/></clipPath>`) +
    `<g clip-path="url(#${u})">${hkA(d.state === "charging" ? "hk-glow" : "", hkR(18, 15, fill.toFixed(1), 58, color, 0, 'opacity=".28"'))}${hkR(18, 64.9, fill.toFixed(1), 9, color)}</g>` +
    hkT(56, d.note ? 47 : 51, 22, k("#16304d", "#fff"), d.pct == null ? "—" : `${Math.round(d.pct)} %`, { weight: 800, max: 70 }) +
    (d.note ? hkT(56, 60, 8, k("#42526a", "#c3cfde"), d.note, { max: 70 }) : "");
  const cells = Array.from({ length: 11 }, (_, i) => `M${(172 + i * 23.6).toFixed(1)} ${(13.8 - i * 1.08).toFixed(1)}v6`).join("");
  const carport =
    hkR(402, 10, 5, 70, k("#8d99a7", "#5f6d80")) + hkF("M146 15L430 2V8L146 21Z", k("#1d56c4", "#1a3f88")) + hkL(cells, k("#cfe0ff", "#5b7fc0"), 0.9) + hkL("M146 21L430 8", k("#dfe6ee", "#7d8a9b"), 1.6) + hkR(150, 21, 60, 59, k("#efe3cf", "#3a3a44")) + hkR(150, 72, 60, 8, k("#b9ab96", "#2a2c36"));
  return {
    back: hkHills(n, [["M0 70Q130 58 300 65T620 58T900 60V80H0Z", "#b9e0c0", "#1c4452"], ["M0 77Q220 68 480 73T900 70V80H0Z", "#93cf90", "#1d4d40"]]),
    scene: [hkStars(n), hkOrb(n, 118, 17, 9), n ? "" : hkA("hk-dash", hkL("M130 22L166 14", "#ffb400", 1.6)), battery, carport, hkA("hk-live", charger), hkBush(424, 80, 1, n), hkTree(462, 80, 1.55, n)].join(""),
  };
};

// ── The front of the garage: a door per car, following its sensor, the parked car seen inside ──
const hkGarage = (d, n) => {
  const k = (day, night) => (n ? night : day);
  const panel = k("#e3e8ee", "#7c879a");
  const groove = k("#b4bdc9", "#5b6577");
  const one = d.bays.length < 2;
  const bay = (b, x) => {
    const u = hkId();
    // What shows of the door: 54 px closed, its last 8 px when open
    const shown = 8 + 46 * (1 - b.open);
    const inside =
      b.open > 0
        ? hkR(x, 26, 142, 54, k("#3c4658", "#232a38")) +
          (b.light ? hkF(`M${x + 32} 34H${x + 110}L${x + 142} 80H${x}Z`, "#ffe6a8", 'opacity=".28"') : "") +
          hkR(x + 48, 35, 46, 2.6, b.light ? "#fff3c4" : "#8d96a6", 1) +
          hkR(x + 4, 48, 26, 2, "#7b879b") +
          hkR(x + 6, 40, 5, 8, "#f08c00", 1) +
          hkR(x + 13, 42, 6, 6, "#4dabf7", 1) +
          hkR(x + 21, 41, 5, 7, "#e03131", 1) +
          hkR(x + 4, 61, 24, 2, "#7b879b") +
          hkR(x + 8, 53, 14, 8, "#8d6e4f", 1) +
          `<g stroke="#c8d0dc" stroke-width="1.4" fill="none"><circle cx="${x + 128}" cy="49" r="6"/><circle cx="${x + 128}" cy="63" r="6"/></g>` +
          (b.parked ? hkCar(b.car, x + 72, 81, 112) : "")
        : "";
    const door =
      hkR(x, 26, 142, shown.toFixed(1), panel) +
      hkL([1, 2, 3, 4].map((i) => (26 + shown - i * 10.8 > 27 ? `M${x} ${(26 + shown - i * 10.8).toFixed(1)}h142` : "")).join(""), groove, 1) +
      (b.open > 0 ? hkR(x, (25 + shown).toFixed(1), 142, 1.2, groove) : [0, 1, 2, 3, 4].map((i) => hkR(x + 9 + i * 26.4, 29, 18, 5.4, k("#8fc3e6", b.light ? "#ffd98a" : "#59647a"), 1)).join("") + hkR(x + 64, 74, 14, 2, k("#59647a", "#2b3240"), 1));
    return `${hkR(x - 4, 23, 150, 57, k("#fff", "#6b7183"))}${hkDefs(`<clipPath id="${u}"><rect x="${x}" y="26" width="142" height="54"/></clipPath>`)}${inside}<g clip-path="url(#${u})">${door}</g>`;
  };
  const label = (b, x) => (b.label ? hkTag(x + 71, b.open > 0 ? 3 : 46, b.open > 0 ? "garageOpen" : "garage", b.label, b.open > 0 ? "warn" : "ok", n) : "");
  // A single garage has a window in place of the second door
  const window_ = hkR(300, 32, 98, 32, k("#fff", "#6b7183"), 2) + hkR(304, 36, 90, 24, k("#a9d8f5", "#ffdf8f"), 1) + hkL("M334 36V60M364 36V60", k("#fff", "#6b7183"), 2) + hkR(296, 64, 106, 3, k("#d9cfbd", "#3a3d4a"), 1) + hkBush(322, 80, 1.1, n) + hkBush(372, 80, 1.1, n);
  const lit = n || d.light;
  return {
    back: hkHills(n, [["M0 70Q150 56 320 64T640 56T900 60V80H0Z", "#c4dfc0", "#22405a"]]),
    scene: [
      hkStars(n),
      hkOrb(n, 480, 15, 8),
      hkTree(18, 80, 1.3, n) + hkTree(472, 80, 1.35, n),
      hkR(40, 18, 404, 62, k("#f3ece0", "#4a4d5c")) + hkL("M40 32h404M40 46h404M40 60h404", k("#e2d8c6", "#40434f"), 0.8),
      hkF("M26 20L60 -4H424L458 20Z", k("#5b6780", "#333c50")) + hkL("M36 13H448M46 6H438M56 -1H428", k("#4b5670", "#28303f"), 0.9) + hkR(26, 18.6, 432, 3.4, k("#8d97a8", "#59647a"), 1),
      d.bays[0] ? bay(d.bays[0], 64) : "",
      one ? window_ : bay(d.bays[1], 278),
      lit ? hkGlow(242, 44, 24, 24, "#ffd27a", n ? 0.7 : 0.35) : "",
      hkR(237, 36, 10, 14, k("#3a4252", "#20262f"), 2) + hkR(239.4, 39, 5.2, 8, lit ? "#ffe7a6" : "#dfe5ec", 1),
      d.temp ? hkR(228, 57, 28, 13, k("#fff", "#dfe5ee"), 3, 'stroke="#aeb8c5" stroke-width=".8"') + hkT(242, 66.4, 7.6, "#1d2f45", d.temp, { max: 24 }) : "",
      hkBush(430, 80, 0.95, n) + hkBush(52, 80, 0.85, n),
      d.bays[0] ? label(d.bays[0], 64) : "",
      one ? "" : label(d.bays[1], 278),
    ].join(""),
  };
};

// ── The workshop: the car concerned on the lift, its tyres, the task due on the tool board ──
const hkMaintenance = (d, n) => {
  const k = (day, night) => (n ? night : day);
  const post = (x) => hkR(x, 4, 11, 76, "#1f6fd1", 1.5) + hkR(x + 2.4, 6, 2, 72, "#fff", 0, 'opacity=".25"') + hkR(x - 5, 76, 21, 4, "#174f96", 1) + hkR(x - 1, 50, 13, 8, "#f5b921", 1);
  const tyre = (y) => hkR(16, y, 52, 14, k("#262b31", "#15181c"), 6) + hkL(`M22 ${y + 4.5}h40M22 ${y + 9.5}h40`, k("#4b525b", "#343a42"), 1.3);
  const tool = k("#6b7787", "#b9c3d0");
  const trolley =
    hkShade(326, 80, 26) +
    hkR(300, 34, 52, 40, "#d6322f", 3) +
    [38, 47, 56, 65].map((y) => hkR(303.5, y, 45, 7, "#b32522", 1.2) + hkR(318, y + 2.4, 16, 1.8, "#f3d2d1", 0.9)).join("") +
    hkC(308, 77, 3.4, "#22262b") +
    hkC(344, 77, 3.4, "#22262b") +
    hkR(298, 31.4, 56, 3.4, "#8f1d1b", 1) +
    hkL("M306 31V20M304 19q2 -4 4 0", k("#7b8794", "#aeb8c5"), 2.4) +
    hkR(315, 18, 12, 13.4, "#f08c00", 1.6) +
    hkR(318.5, 14.4, 5, 4, "#7a4300", 1) +
    hkR(333, 24, 15, 7.4, "#1c7ed6", 1.5);
  const board =
    hkR(372, 5, 116, 40, k("#fff", "#3b3431"), 4, `stroke="${k("#c49a68", "#6b533c")}" stroke-width="2"`) +
    hkIcon("wrench", 388, 25, 24, tool) +
    hkIcon("driver", 412, 25, 24, "#e8590c") +
    hkIcon("hammer", 437, 25, 24, k("#7a5a3c", "#c59a6b")) +
    hkIcon(d.task, 465, 26, 27, d.tone === "ok" || !d.tone ? tool : HK_TONES[d.tone]) +
    (d.tone ? hkMark(484, 9, d.tone) : "");
  const bench =
    hkR(368, 54, 124, 5, k("#c98f52", "#7a5636"), 1.5) +
    hkR(374, 59, 6, 21, k("#a06e3a", "#5b4029")) +
    hkR(480, 59, 6, 21, k("#a06e3a", "#5b4029")) +
    hkR(388, 62, 34, 14, k("#4b5867", "#2b333d"), 2) +
    hkR(434, 60.5, 38, 15.5, k("#2f9e44", "#256e35"), 2) +
    hkR(438, 58.6, 5, 2, "#1b232e") +
    hkR(463, 58.6, 5, 2, "#e03131") +
    hkT(453, 71, 7, "#fff", "12 V");
  return {
    back: hkPattern(22, 12, `<path d="M0 .5H22M0 6.5H22M5 .5V6.5M16 6.5V12.5" stroke="${k("#b58a5a", "#000")}" opacity="${k(0.2, 0.3)}" fill="none"/>`) + `<rect x="0" y="72" width="100%" height="8" fill="${k("#d9a86c", "#4a3420")}" opacity=".55"/>`,
    scene: [
      hkShade(42, 80, 34) + tyre(66) + tyre(51.5) + tyre(37),
      d.tyre ? hkTag(42, 14, "tyre", d.tyre.text, d.tyre.tone, n) : "",
      (n ? hkF("M150 0H234L262 80H122Z", "#ffe6a8", 'opacity=".1"') : "") + hkR(166, 0, 52, 3.4, k("#fff", "#fff3c4"), 1),
      post(104) + post(270) + hkF("M110 55H138L142 60H110ZM275 55H247L243 60H275Z", "#174f96") + hkR(110, 58, 165, 4, "#f5b921", 1),
      hkCar(d.car, 193, 59, 142),
      trolley,
      board,
      bench,
    ].join(""),
  };
};

// ── The showroom: the leased car, its contract, the time and the kilometres side by side, the key ──
const hkLease = (d, n) => {
  const k = (day, night) => (n ? night : day);
  const text = k("#24304a", "#fff");
  const muted = k("#4d5870", "#c9c5e0");
  const tone = d.over ? HK_TONES.warn : HK_TONES.ok;
  const bar = (y, [label, value, p], color) =>
    hkT(299, y, 8.4, text, label, { anchor: "start", max: 50 }) + hkT(409, y, 8.4, text, value, { anchor: "end", max: 56 }) + hkR(299, y + 3.6, 110, 7, k("#e6e2f2", "#443b6b"), 3.5) + hkR(299, y + 3.6, (110 * Math.min(1, Math.max(0, p))).toFixed(1), 7, color, 3.5);
  const spot = (x) => hkF(`M${x - 5} 0H${x + 5}L${x + 34} 76H${x - 34}Z`, k("#fff", "#e7dcff"), `opacity="${k(0.45, 0.09)}"`) + hkF(`M${x - 6} -2h12l-2.5 6h-7Z`, k("#5b5278", "#9b90c4"));
  const plinth = `<ellipse cx="120" cy="79" rx="104" ry="7" fill="${k("#8f82bd", "#6a5fa0")}"/><ellipse cx="120" cy="76" rx="104" ry="7" fill="${k("#efebfb", "#8d82c2")}"/><ellipse cx="120" cy="76" rx="84" ry="5" fill="none" stroke="${k("#c3b8e6", "#b3a9e2")}"/>`;
  const contract = `<g transform="rotate(-3 258 42)">${hkR(234, 6, 48, 70, k("#fff", "#e9e6f5"), 3, 'stroke="#b9b0d6" stroke-width=".9"')}${hkR(234, 6, 48, 13, "#6741d9", 3)}${hkT(258, 15.6, 8.6, "#fff", d.title, { max: 42 })}${hkL("M240 26h36M240 32h36M240 38h26M240 46h36M240 52h20", "#a9a3c2", 1.8)}${hkL("M243 68q4 -9 7 -2t6 -3q3 -4 4 1t9 -2", "#1c4fa8", 1.6)}</g>`;
  const key = hkA("hk-sway", `${hkL("M456 4v12", muted, 1.4)}${hkC(456, 20, 6, "none", `stroke="${k("#8d97a8", "#c3cbd8")}" stroke-width="2.2"`)}<g transform="translate(456 24)">${hkR(-15, 2, 30, 46, k("#2b3040", "#11151f"), 9, 'stroke="#fff" stroke-opacity=".25"')}${hkIcon("lock", 0, 13, 10, "#fff")}${hkIcon("unlock", 0, 25.5, 10, "#fff")}${hkIcon("carBack", 0, 38, 10, "#fff")}</g>`);
  return {
    // The panes of the shop front, each with its reflection
    back: hkPattern(82, 160, `<rect width="76" height="152" fill="${k("#fff", "#3a3263")}" opacity=".5"/><path d="M12 152L62 0H76L26 152Z" fill="#fff" opacity="${k(0.6, 0.05)}"/>`, -80) + `<rect x="0" y="72" width="100%" height="8" fill="${k("#b9aede", "#453c70")}" opacity=".6"/>`,
    scene: [
      spot(56) + spot(120) + spot(184),
      plinth,
      hkCar(d.car, 120, 79, 160),
      hkShade(258, 80, 22) + contract,
      hkTile(291, 6, 126, 68, n, d.over ? HK_TONES.warn : ""),
      bar(18, d.time, "#7950f2"),
      bar(39, d.distance, tone),
      hkT(299, 66, 8.2, d.over ? k("#a85800", "#ffc078") : k("#1b7a3e", "#7fe0a3"), d.note, { anchor: "start", max: 110 }),
      key,
    ].join(""),
  };
};

// ── The car's plan on graph paper, sliders, gears and its plate ──
const hkSettings = (d, n) => {
  const k = (day, night) => (n ? night : day);
  const ink = k("#1c5296", "#bcd8ff");
  const v = EV_VEHICLES.estate;
  const spokes = (x) => [0, 1, 2, 3, 4].map((i) => i * 1.257 - 1.57).map((a) => `M${(x + 3 * Math.cos(a)).toFixed(1)} ${(146 + 3 * Math.sin(a)).toFixed(1)}L${(x + 11 * Math.cos(a)).toFixed(1)} ${(146 + 11 * Math.sin(a)).toFixed(1)}`).join("");
  const wheel = (x) => hkC(x, 146, v.r, k("#e6f0fb", "#17294a"), `stroke="${ink}" stroke-width="1.8"`) + hkC(x, 146, 11, "none", `stroke="${ink}" stroke-width="1.2"`) + hkC(x, 146, 3, ink) + hkL(spokes(x), ink, 1.2);
  const slider = (y, p, color) => hkR(313, y, 78, 4, k("#d3deeb", "#3a4c6e"), 2) + hkR(313, y, 78 * p, 4, color, 2) + hkC(313 + 78 * p, y + 2, 5.4, k("#fff", "#e6eefb"), `stroke="${color}" stroke-width="2.4"`);
  const grid = (size, opacity) => hkPattern(size, size, `<path d="M0 .5H${size}M.5 0V${size}" stroke="${k("#4a7ab8", "#7fa8e6")}" opacity="${opacity}" fill="none"/>`);
  return {
    back: grid(10, k(0.16, 0.12)) + grid(50, k(0.26, 0.2)),
    scene: [
      `<g transform="translate(-150.7 -71.8) scale(.92)">${hkF(`${v.body}Z`, k("#fff", "#24406b"), 'opacity=".55"')}${hkL(`${v.body}Z`, ink, 1.9)}${hkL(v.glass, ink)}${hkL(v.pillars + v.cpillar, ink, 1.6)}${hkL(v.doors + v.shoulder + v.crease + v.head + v.tail, ink, 0.9)}${wheel(v.R)}${wheel(v.F)}</g>`,
      hkL("M31 5H237M31 1.5v7M237 1.5v7M250 10V79M246.5 10h7M246.5 79h7", ink, 1),
      d.name ? hkR(104, 0, 60, 10, k("#dce9f8", "#152848")) + hkT(134, 8, 8.4, ink, d.name, { max: 54 }) : "",
      hkTile(300, 6, 104, 68, n) + slider(19, 0.35, "#1c7ed6") + slider(36, 0.7, "#2f9e44") + slider(53, 0.5, "#f08c00"),
      hkA("hk-spin", hkIcon("settings", 454, 28, 50, k("#4a6fa3", "#8fb2e6"))) + hkA("hk-spin hk-back", hkIcon("settings", 487, 53, 28, k("#7f9cc4", "#5f80b3"))),
      d.plate ? vpPlateSvg(d.plate, d.department, d.country, d.ev).replace('<svg class="plate"', '<svg x="414" y="60" width="78" height="16.5"') : "",
    ].join(""),
  };
};

const HK_SCENES = { overview: hkOverview, map: hkMap, trips: hkTrips, consumption: hkConsumption, fuel: hkFuel, charging: hkCharging, garage: hkGarage, maintenance: hkMaintenance, lease: hkLease, settings: hkSettings };

const VP_HEADER_STYLE = `
  /* The ground: a 10 px strip edge to edge, one per place */
  .ground { position:absolute; left:0; right:0; bottom:0; height:10px; }
  .ground.road { background:repeating-linear-gradient(90deg, rgba(255,255,255,.9) 0 12px, transparent 12px 21px) 0 5px / 100% 1.5px no-repeat, #6f7882; box-shadow:inset 0 1.4px 0 #c1c7ce; }
  .night .ground.road { background:repeating-linear-gradient(90deg, rgba(255,255,255,.5) 0 12px, transparent 12px 21px) 0 5px / 100% 1.5px no-repeat, #2e343d; box-shadow:inset 0 1.4px 0 #565f6b; }
  .ground.dash { background:repeating-linear-gradient(90deg, rgba(255,159,67,.85) 0 7px, transparent 7px 11px) 0 5px / 100% 1.2px no-repeat, #3a4350; box-shadow:inset 0 1.4px 0 #5a6573; }
  .night .ground.dash { background-color:#1d242e; box-shadow:inset 0 1.4px 0 #3a4656; }
  .ground.slabs { background:repeating-linear-gradient(90deg, #98a2ad 0 75px, #818c98 75px 76px); box-shadow:inset 0 1.4px 0 #c3cad2; }
  .night .ground.slabs { background:repeating-linear-gradient(90deg, #333b46 0 75px, #272e38 75px 76px); box-shadow:inset 0 1.4px 0 #4d5765; }
  .ground.checks { background:conic-gradient(#5f6872 25%, #eceff2 0 50%, #5f6872 0 75%, #eceff2 0) 0 0 / 20px 10px; box-shadow:inset 0 1px 0 rgba(0,0,0,.2); }
  .night .ground.checks { background:conic-gradient(#1a1d22 25%, #2c3037 0 50%, #1a1d22 0 75%, #2c3037 0) 0 0 / 20px 10px; }
  .ground.polished { background:#cfc8e2; box-shadow:inset 0 1.4px 0 #f3f0fb; } .night .ground.polished { background:#3a3358; box-shadow:inset 0 1.4px 0 #5d5484; }
  .ground.ink { background:#5b7fae; box-shadow:inset 0 1.4px 0 #86a6d0; } .night .ground.ink { background:#24406b; box-shadow:inset 0 1.4px 0 #3f5f90; }
  .hk-dash path { stroke-dasharray:3 4; animation:hk-dash 1.4s linear infinite; } .hk-way path { stroke-dasharray:6 5; animation:hk-way 1.6s linear infinite; }
  .hk-pulse { transform-box:fill-box; transform-origin:center; animation:hk-pulse 1.8s ease-in-out infinite; }
  .hk-spin { transform-box:fill-box; transform-origin:center; animation:hk-spin 12s linear infinite; } .hk-back { animation-direction:reverse; animation-duration:9s; }
  .hk-sway { transform-box:fill-box; transform-origin:50% 0; animation:hk-sway 3.6s ease-in-out infinite; }
  .hk-drift { animation:hk-drift 9s ease-in-out infinite alternate; } .hk-ride { animation:hk-ride 5s ease-in-out infinite alternate; } .hk-glow { animation:hk-glow 2.6s ease-in-out infinite; }
  @keyframes hk-dash { to { stroke-dashoffset:-14; } } @keyframes hk-way { to { stroke-dashoffset:-22; } } @keyframes hk-pulse { 50% { transform:scale(1.12); } }
  @keyframes hk-spin { to { transform:rotate(360deg); } } @keyframes hk-sway { 0%, 100% { transform:rotate(-5deg); } 50% { transform:rotate(5deg); } }
  @keyframes hk-drift { to { transform:translateX(10px); } } @keyframes hk-ride { to { transform:translateX(5px); } } @keyframes hk-glow { 50% { opacity:.45; } }
  @media (prefers-reduced-motion: reduce) { .banner [class^="hk-"], .banner [class^="hk-"] path { animation:none; } }
`;

// ── The top bar ──
// Each tab has its own: its name, a status pill, a line of figures and its scene (header-scenes.js), all from the same
// computations as the tab itself. A car left unlocked or low on range is told on every tab, beside the line.

const vpKmText = (n, lang) => `${vpFmt(n, lang)} km`;
const vpHour = (date, lang) => new Intl.DateTimeFormat(lang, { hour: "2-digit", minute: "2-digit" }).format(new Date(date));
const vpLow = (ctx, v) => {
  const range = vpRange(ctx.hass, v);
  return range != null && range < ctx.settings.low_range && ctx.hass.states[v.ent.charging]?.state !== "on";
};
const vpJoin = (...parts) => parts.filter(Boolean).join(" · ");
const vpCars = (ctx) => ctx.vehicles.filter((v) => !v.missing);

/** A car as the scenes draw it: its picture, whether it is a MyRenault render, its colour when drawn. */
const vpSceneCar = (ctx, v) =>
  v && {
    img: vpPictureUrl(ctx.hass, v.picture),
    renault: ctx.hass.entities?.[v.picture]?.platform === "renault_picture",
    slot: Math.max(0, ctx.vehicles.indexOf(v)) % 3 + 1,
  };

// What each tab's bar says: { status: { tone, text }, sub, scene } (the scene's values, see header-scenes.js)
const VP_HEADS = {
  overview: (ctx) => {
    const { hass, t, lang } = ctx;
    const cars = vpCars(ctx);
    return {
      status: vpHeadStatus(ctx),
      sub: vpJoin(t("vehicles_count", { n: cars.length }), cars.map((v) => v.name).join(", ")),
      scene: {
        cars: cars.slice(0, 3).map((v) => {
          const range = vpRange(hass, v);
          const key = vpStatus(hass, v, ctx.settings.low_range).key;
          const electric = vpLevel(hass, v)?.kind === "battery";
          const icon = { unlocked: "unlock", low_range: electric ? "bolt" : "fuel", charging: "bolt", plugged: "bolt", locked: "lock" }[key] || (range != null ? "car" : null);
          return { ...vpSceneCar(ctx, v), driving: vpDriving(hass, v), icon, label: range != null ? vpKmText(range, lang) : "", tone: { unlocked: "warn", low_range: "warn", charging: "info", plugged: "info", locked: "ok" }[key] || "idle" };
        }),
      },
    };
  },

  map: (ctx) => {
    const { hass, t, lang } = ctx;
    const home = hass.states["zone.home"]?.attributes;
    const cars = vpCars(ctx)
      .map((v) => ({ v, where: vpWhere(hass, v), at: hass.states[v.ent.location]?.attributes }))
      .filter((x) => x.where);
    const away = cars.filter((x) => !x.where.home);
    return {
      status: away.length ? { tone: "info", text: t("away_count", { n: away.length }) } : cars.length ? { tone: "ok", text: t("at_home") } : null,
      sub: cars.map(({ v, where }) => `${v.name}: ${where.home ? t("at_home") : where.zone || t("away")}`).join(" · "),
      scene: {
        cars: cars.map(({ v, where, at }) => {
          const km = where.home ? null : vpCrow(home, at);
          return { ...vpSceneCar(ctx, v), home: where.home, distance: km != null ? `${vpFmt(km, lang, km < 10 ? 1 : 0)} km` : "" };
        }),
      },
    };
  },

  trips: (ctx) => {
    const { hass, t, lang } = ctx;
    const cars = vpCars(ctx);
    const trips = vpAllTrips(hass, cars);
    const live = trips[0]?.live ? trips[0] : null;
    const ended = trips.filter((tr) => !tr.live);
    const today = new Date(ctx.now).toDateString();
    const days = cars.map((v) => (v.ent.mileage ? vpDaily(ctx.history[v.ent.mileage], 7, ctx.now).at(-1)?.km : null)).filter((km) => km != null);
    const driven = days.length
      ? days.reduce((a, b) => a + b, 0)
      : trips.length
        ? trips.filter((tr) => new Date(tr.start).toDateString() === today).reduce((a, tr) => a + (Number(tr.distance) || 0), 0)
        : null;
    const day = new Intl.DateTimeFormat(lang, { month: "short", day: "numeric" });
    const signs = ended.slice(0, 2).map((tr) => [ctx.now - Date.parse(tr.start) < 2 * 86400000 ? vpHour(tr.start, lang) : day.format(new Date(tr.start)), vpKmText(tr.distance, lang)]);
    const minutes = live ? Math.max(0, Math.round((ctx.now - Date.parse(live.start)) / 60000)) : 0;
    const last = ended[0];
    return {
      status: live ? { tone: "ok", text: t("driving") } : driven != null ? { tone: "idle", text: `${t("today")} · ${vpKmText(driven, lang)}` } : null,
      sub: live
        ? vpJoin(live.vehicle.name, vpKmText(live.distance, lang), `${minutes} min`)
        : last
          ? vpJoin(last.vehicle.name, vpKmText(last.distance, lang), vpRelative(last.end || last.start, lang, ctx.now))
          : cars.map((v) => v.name).join(", "),
      scene: {
        driving: Boolean(live),
        car: vpSceneCar(ctx, live?.vehicle || last?.vehicle || cars[0]),
        signs,
        km: live ? vpFmt(live.distance, lang) : driven != null ? vpFmt(driven, lang) : "",
        when: t(live ? "driving" : "today"),
      },
    };
  },

  consumption: (ctx) => {
    const { hass, t, lang } = ctx;
    const cars = ctx.vehicles.filter((v) => v.consumption);
    const v = cars.find((x) => x.id === ctx.cveh) || cars[0];
    const card = vpShownCard(ctx, v);
    const month = card?.month || {};
    const energy = card ? vpUsesEnergy(card, month) : false;
    const of = (row) => (energy ? row?.energy_consumption : row?.fuel_consumption);
    const sensor = v?.consumption.average ? hass.states[v.consumption.average] : null;
    const average = card ? (of(card.total) ?? null) : null;
    const value = (card ? of(month) : null) ?? average ?? vpNum(sensor);
    const unit = card ? (energy ? "kWh/100 km" : "L/100 km") : sensor?.attributes?.unit_of_measurement || "L/100 km";
    const diff = card && of(month) != null && average ? of(month) - average : null;
    const high = diff != null && diff > average * 0.03;
    const weeks = v?.consumption.average ? vpWeekly(ctx.history[v.consumption.average], 8, ctx.now) : [];
    const weekly = weeks.filter((x) => x != null).length > 2;
    const bars = weekly ? weeks : card ? vpMonthly(card, "consumption").map((m) => m.value) : [];
    const range = v ? vpRange(hass, v) : null;
    const level = v ? vpLevel(hass, v) : null;
    return {
      status: diff == null ? null : high ? { tone: "warn", text: t("above_average") } : { tone: "ok", text: t(diff < 0 ? "below_average" : "average") },
      sub: v ? vpJoin(v.name, value != null ? `${vpFmt(value, lang, 1)} ${unit}` : "") : "",
      scene: {
        car: vpSceneCar(ctx, v),
        high,
        value: vpFmt(value, lang, 1),
        unit,
        // Half the dial for the average, or for 7 L (18 kWh) without one
        level: value == null ? 0 : value / (2 * (average || (energy ? 18 : 7))),
        diff: diff == null ? "" : `${diff > 0 ? "+" : diff < 0 ? "−" : ""}${vpFmt(Math.abs(diff), lang, 1)} ${energy ? "kWh" : "L"}`,
        range: vpFmt(range, lang),
        rangeUnit: t("range"),
        rangeLevel: level ? level.pct / 100 : 0,
        bars,
        line: average,
        period: bars.length ? t(weekly ? "weeks_8" : "months_12") : "",
      },
    };
  },

  fuel: (ctx) => {
    const { hass, t, lang } = ctx;
    const cars = vpCars(ctx);
    const data = vpFuelData(hass);
    const fuel = data.fuels.find((f) => f.key === ctx.fuel) || data.fuels[0];
    const cheapest = (f) => vpStationsFor(data, f.key, ctx.now).find((s) => s.available && s.price != null);
    const station = fuel ? cheapest(fuel) : null;
    const price = station?.price ?? vpStations(hass, ctx.settings.fuel_entities)[0]?.price ?? null;
    const best = fuel ? vpBest(hass, fuel) : null;
    const under = best?.low === true;
    const burns = cars.filter((v) => vpLevel(hass, v)?.kind !== "battery");
    const low = burns.find((v) => vpLow(ctx, v));
    const euros = (n) => vpFmt(n, lang, 3);
    // The fuel shown on the tab always has its row
    const rows = data.fuels.length > 4 && data.fuels.indexOf(fuel) > 3 ? [...data.fuels.slice(0, 3), fuel] : data.fuels.slice(0, 4);
    const target = best?.target != null ? t("below", { v: `${euros(best.target)} €` }) : "";
    const pct = low ? vpLevel(hass, low)?.pct : null;
    return {
      status: low ? { tone: "warn", text: t("low_range") } : under && target ? { tone: "ok", text: target } : null,
      sub: vpJoin(fuel?.name, price != null ? `${euros(price)} €/L` : "", station?.distance != null ? `${vpFmt(station.distance, lang, 1)} km` : ""),
      scene: {
        good: under,
        rows: rows.map((f) => ({ key: f.key, name: f.name, price: cheapest(f) ? euros(cheapest(f).price) : "----", shown: f === fuel })),
        pump: price != null ? euros(price) : "----",
        car: vpSceneCar(ctx, low || burns[0]),
        tag: low ? { icon: "fuel", tone: "warn", text: vpJoin(pct != null ? `${vpFmt(pct, lang)} %` : "", vpKmText(vpRange(hass, low), lang)) } : under && target ? { icon: "down", tone: "ok", text: target } : null,
      },
    };
  },

  charging: (ctx) => {
    const { hass, t, lang } = ctx;
    const rank = ["error", "charging", "paused", "waiting", "done", "idle", "offline"];
    const cars = ctx.vehicles.filter(vpIsEV);
    const [first] = cars.map((v) => ({ v, state: vpEVState(hass, v) })).sort((a, b) => rank.indexOf(a.state) - rank.indexOf(b.state));
    if (!first) return { status: null, sub: "", scene: { state: "offline", animate: false } };
    const { v, state } = first;
    const pct = vpNum(hass.states[v.ent.battery_level]);
    const sensor = vpPowerSensor(hass, v);
    const power = sensor ? vpState(hass, sensor) : "";
    const end = state === "charging" ? vpChargeEnd(ctx, v) : null;
    const range = vpKm(hass.states[v.ent.battery_range]);
    const text = t(vpEVLabel(state));
    return {
      status: { tone: { error: "err", charging: "info", done: "ok", waiting: "warn", paused: "warn" }[state] || "idle", text },
      sub: vpJoin(v.name, pct != null ? `${vpFmt(pct, lang)} %` : "", state === "charging" ? power : range != null ? vpKmText(range, lang) : "", end ? t("full_at", { t: vpHour(end, lang) }) : ""),
      scene: { state: state === "paused" ? "waiting" : state, pct, note: state === "charging" && power ? power : text, animate: vpAnimate() },
    };
  },

  garage: (ctx) => {
    const { hass, t } = ctx;
    const known = (id) => id && hass.states[id] && !["unknown", "unavailable"].includes(hass.states[id].state);
    const bays = [];
    for (const v of ctx.vehicles.filter(vpHasGarage)) {
      const door = gaDoor(hass.states[v.cfg.door]);
      const parked = hass.states[v.cfg.bay]?.state === "on";
      // Two cars behind the same door: one door, with the car that is there
      const same = v.cfg.door ? bays.find((b) => b.door === v.cfg.door) : null;
      if (same) {
        if (parked && !same.parked) Object.assign(same, { v, parked });
        continue;
      }
      // Without a door sensor, the bay is open to see whether the car is there
      const open = door ? door.open : v.cfg.bay ? 1 : 0;
      bays.push({ v, door: v.cfg.door, known: Boolean(door), open, parked, light: hass.states[v.cfg.light]?.state === "on" });
    }
    const cars = ctx.vehicles.filter(vpHasGarage);
    const temp = cars.map((v) => v.cfg.temp).find(known);
    const co = cars.find((v) => {
      const s = hass.states[v.cfg.co];
      return s?.attributes?.unit_of_measurement?.toLowerCase() === "ppm" && vpNum(s) != null && vpNum(s) >= (v.cfg.co_limit ?? 35);
    });
    const doors = bays.filter((b) => b.known);
    const opened = doors.filter((b) => b.open > 0);
    const parked = cars.filter((v) => hass.states[v.cfg.bay]?.state === "on");
    const name = (b) => (doors.length > 1 ? `${b.v.name} · ` : "");
    return {
      status: co
        ? { tone: "err", text: `CO · ${vpState(hass, co.cfg.co)}` }
        : opened.length
          ? { tone: "warn", text: opened.length === 1 ? `${name(opened[0])}${t("open")}` : t("open_count", { n: opened.length }) }
          : doors.length
            ? { tone: "ok", text: t("closed") }
            : null,
      sub: vpJoin(parked.length ? `${parked.map((v) => v.name).join(", ")}: ${t("s_park")}` : cars.some((v) => known(v.cfg.bay)) ? t("s_free") : "", temp ? vpState(hass, temp) : ""),
      scene: {
        // An open door first, so that it is always seen
        bays: [...bays].sort((a, b) => Number(b.known && b.open > 0) - Number(a.known && a.open > 0)).slice(0, 2).map((b) => ({ open: b.open, parked: b.parked, light: b.light, car: vpSceneCar(ctx, b.v), label: b.known ? t(b.open > 0 ? "open" : "closed") : "" })),
        light: cars.some((v) => hass.states[v.cfg.light]?.state === "on"),
        temp: temp ? `${vpFmt(vpNum(hass.states[temp]), ctx.lang)}°` : "",
      },
    };
  },

  maintenance: (ctx) => {
    const { hass, t, lang } = ctx;
    const cars = vpCars(ctx);
    const services = cars.map((v) => ({ v, s: vpService(hass, v) })).filter((x) => x.s?.left != null);
    const plain = (ctx.settings.maintenance_entities || []).filter((id) => hass.states[id]).map((id) => ({ name: hass.states[id].attributes?.friendly_name || id, status: vpUrgency(hass.states[id], ctx.now) }));
    const items = [...vpMaintenanceItems(hass), ...plain];
    const late = items.filter((i) => i.status === "overdue");
    const soon = items.filter((i) => i.status === "soon");
    const lateService = services.find((x) => x.s.overdue);
    const count = late.length + services.filter((x) => x.s.overdue).length;
    const urgent = late[0] || (lateService ? null : soon[0]);
    const flat = cars.find((v) => vpLowTyre(hass, v));
    const mine = urgent?.device ? cars.find((v) => [v.name, hass.devices?.[v.id]?.name].includes(urgent.device)) : null;
    const v = mine || (urgent ? null : lateService?.v) || flat || cars[0];
    const tyres = v ? vpTyres(hass, v) : null;
    const low = v ? vpLowTyre(hass, v) : null;
    const lowText = flat ? vpLowTyre(hass, flat) : null;
    const next = [...services].sort((a, b) => a.s.left - b.s.left)[0];
    const bar = (n) => `${vpFmt(n, lang, 1)} bar`;
    const any = items.length || services.length || tyres;
    const tone = count ? "err" : soon.length || flat ? "warn" : any ? "ok" : null;
    const what = String(`${urgent?.id || ""} ${urgent?.name || ""}`).toLowerCase();
    const task = [["wiper", /wiper|essuie|wisch/], ["tyre", /tyre|tire|pneu|reifen/], ["oil", /\boil|huile|vidange|öl/], ["check", /inspect|contr[oô]l|\bct\b|t[uü]v/]].find(([, re]) => re.test(what))?.[0] || "task";
    return {
      status: count ? { tone: "err", text: t("overdue_count", { n: count }) } : soon.length ? { tone: "warn", text: t("soon_count", { n: soon.length }) } : flat ? { tone: "warn", text: t("tyres_check") } : any ? { tone: "ok", text: t("all_good") } : null,
      sub: vpJoin(
        urgent ? vpJoin(urgent.device && urgent.short ? urgent.short : urgent.name, urgent.device) : "",
        lateService && !urgent ? `${lateService.v.name}: ${t("service_overdue", { n: vpFmt(-lateService.s.left, lang) })}` : "",
        lowText ? (lowText.key ? t("tyre_low", { tyre: t(lowText.key), v: bar(lowText.bar) }) : `${flat.name}: ${bar(lowText.bar)}`) : "",
        !urgent && !lateService && !lowText && next ? `${next.v.name}: ${t("service_in", { n: vpFmt(next.s.left, lang) })}` : "",
      ),
      scene: {
        car: vpSceneCar(ctx, v),
        tyre: tyres ? { text: bar(low ? low.bar : Math.min(...tyres.list.map((x) => x.bar))), tone: low ? "warn" : "ok" } : null,
        task: items.length || services.length ? task : "task",
        tone,
      },
    };
  },

  lease: (ctx) => {
    const { hass, t, lang } = ctx;
    const [first] = ctx.vehicles
      .map((v) => ({ v, l: vpLeaseInfo(hass, v, ctx.now) }))
      .filter((x) => x.l)
      .sort((a, b) => Number(vpLeaseOver(b.l)) - Number(vpLeaseOver(a.l)));
    if (!first) return { status: null, sub: "", scene: { title: t("tab_lease"), time: ["", "", 0], distance: ["", "", 0], note: "" } };
    const { v, l } = first;
    const over = vpLeaseOver(l);
    const text = l.ended ? t("lease_ended") : Math.abs(l.balance) < 1 ? t("lease_on_track") : t(l.balance > 0 ? "lease_above" : "lease_below", { n: vpFmt(Math.abs(l.balance), lang) });
    const ends = new Intl.DateTimeFormat(lang, { month: "short", year: "numeric" }).format(l.end);
    return {
      status: { tone: l.ended ? "idle" : over ? "warn" : "ok", text },
      sub: vpJoin(v.name, `${vpFmt(l.driven, lang)} / ${vpKmText(l.km, lang)}`),
      scene: {
        car: vpSceneCar(ctx, v),
        over,
        title: t("tab_lease"),
        time: [ends, t("month_of", { m: l.month, t: l.months }), l.month / l.months],
        distance: [t("distance"), vpKmText(l.driven, lang), l.driven / l.km],
        note: text,
      },
    };
  },

  settings: (ctx) => {
    const cars = vpCars(ctx);
    const plate = cars.find((v) => v.plate);
    return {
      status: null,
      sub: vpJoin(ctx.t("vehicles_count", { n: cars.length }), cars.map((v) => v.name).join(", ")),
      scene: { name: (plate || cars[0])?.name || "", plate: plate?.plate, department: plate?.cfg.plate_department, country: plate?.cfg.plate_country, ev: plate?.cfg.plate_ev },
    };
  },
};

/** The distance as the crow flies between two points (their latitude and longitude attributes), in km. */
const vpCrow = (a, b) => {
  const [la, lo, lb, lp] = [a?.latitude, a?.longitude, b?.latitude, b?.longitude].map((x) => (x == null ? Number.NaN : (Number(x) * Math.PI) / 180));
  const h = Math.sin((lb - la) / 2) ** 2 + Math.cos(la) * Math.cos(lb) * Math.sin((lp - lo) / 2) ** 2;
  return Number.isFinite(h) ? 12742 * Math.asin(Math.min(1, Math.sqrt(h))) : null;
};

/** A car unlocked, else low on range: told on the tabs whose own status says something else. */
const vpHeadAlert = (ctx, tab) => {
  if (tab === "overview") return null;
  const { hass, t } = ctx;
  const cars = vpCars(ctx);
  const say = (list, icon, one, many) => ({ icon, text: list.length === 1 ? `${list[0].name} · ${t(one)}` : many });
  const unlocked = cars.filter((v) => vpLocked(hass, v) === false);
  if (unlocked.length) return say(unlocked, "unlock", "unlocked", t("unlocked_count", { n: unlocked.length }));
  const low = tab === "fuel" ? [] : cars.filter((v) => vpLow(ctx, v));
  return low.length ? say(low, vpLevel(hass, low[0])?.kind === "battery" ? "bolt" : "fuel", "low_range", t("low_range")) : null;
};

const vpPath = (name) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${VP_HK_ICONS[name]}"/></svg>`;

/** The top bar of a tab. */
const vpHeader = (ctx, tab) => {
  const { t, night } = ctx;
  hkStart(`${ctx.uid}${tab}`);
  const { status, sub, scene } = VP_HEADS[tab](ctx);
  const alert = vpHeadAlert(ctx, tab);
  const [day, dark, ground] = HK_PLACES[tab];
  const place = HK_SCENES[tab](scene, night);
  return `<div class="banner at-${tab} ${night ? "night" : ""}" style="background:${night ? dark : day}"><svg class="vp-back" width="100%" height="80" aria-hidden="true">${place.back}</svg><div class="ground ${ground}"></div>
        <svg class="vp-bscene" viewBox="0 0 500 80" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${place.scene}</svg>
        <div class="htext"><ha-menu-button></ha-menu-button>
          <div class="hicon ${status?.tone || "idle"}">${tab === "overview" ? VP_ICON_CAR : vpPath(tab)}</div>
          <div class="tt"><div class="trow"><span class="htitle">${vpEsc(t(tab === "overview" ? "title" : `tab_${tab}`))}</span>${status ? `<span class="pill ${status.tone}"><span class="dot"></span>${vpEsc(status.text)}</span>` : ""}</div>
          <div class="hrow"><span class="hsub">${vpEsc(sub)}</span>${alert ? `<span class="halert ${sub.length + alert.text.length > 44 ? "short" : ""}" title="${vpEsc(alert.text)}" role="img" aria-label="${vpEsc(alert.text)}">${vpPath(alert.icon)}<span>${vpEsc(alert.text)}</span></span>` : ""}</div></div></div></div>`;
};

// ── The map of the cars ──
// The map of the vehicle card (ha-vehicle-card): a pin per car with its picture, name and range, its details on a
// tap, home, zoom and full screen. One map for the whole panel, moved into the `.vp-map` of the tab shown, so it is
// neither loaded nor drawn again when the page changes around it.
const VP_EXTRA_STYLE = `
.equipment{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start;max-width:1060px;width:100%;margin:auto}
@media(max-width:720px){.equipment .minis{grid-template-columns:repeat(2,minmax(0,1fr))}.equipment .mini b{font-size:15px}.equipment{grid-template-columns:minmax(0,1fr)}}
.equipment .mini{padding:14px}.equipment .mini b{font-size:18px;margin-top:5px}
.seg{flex-wrap:wrap}

.make svg{display:block;width:24px;height:24px;fill:currentColor}
.meter{margin:8px 0}.meter .h{font-size:13px;margin:0 0 6px}
.illustration{overflow:hidden;border-radius:12px;background:linear-gradient(#89bfe9,#edf6fa 85%,#a7b3bd 85%);margin-bottom:14px}
.illustration>svg,.illustration>.scene{display:block;width:100%;height:auto;position:static}
.illustration.night{background:linear-gradient(#13284a,#1b3358 85%,#2c323b 85%)}
.illustration.night>.scene{background:none}
.co-alert{outline:2px solid #d93838}
[data-act=gesture],summary{cursor:pointer}
summary .item{display:inline-flex;width:calc(100% - 24px)}
details[open] .s{margin:8px 20px}
@media(max-width:600px){.grid2 .cards{grid-template-columns:1fr!important}.acts{flex-wrap:wrap}}
`;

const VP_CAR_MAP_STYLE = `
.vp-carmap { position:relative; z-index:0; height:100%; background:var(--secondary-background-color, #e5e5e5); }
.vp-carmap:fullscreen { width:100%; height:100%; }
.vp-carmap.pseudo { position:fixed; inset:0; z-index:9999; box-sizing:border-box; padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom); }
.vp-canvas { height:100%; }
.vp-canvas.leaflet-container { font:inherit; background:none; }
.vp-canvas.dark .leaflet-tile-pane { filter:invert(1) hue-rotate(180deg) brightness(.95) contrast(.9); }
.vp-canvas .leaflet-bar { border-color:var(--divider-color, rgba(0,0,0,.2)); }
.vp-canvas .leaflet-bar a { display:flex; align-items:center; justify-content:center; background:var(--card-background-color, #fff); color:var(--primary-text-color, #212121); border-bottom-color:var(--divider-color, #ccc); }
.vp-canvas .leaflet-bar a:hover, .vp-canvas .leaflet-bar a:focus { background:color-mix(in srgb, var(--primary-text-color, #212121) 8%, var(--card-background-color, #fff)); }
.vp-canvas .leaflet-bar a.leaflet-disabled { color:var(--disabled-text-color, #bdbdbd); }
.vp-canvas .leaflet-control-attribution { font-size:11px; background:color-mix(in srgb, var(--card-background-color, #fff) 90%, transparent); color:var(--primary-text-color, #212121); }
.vp-canvas .leaflet-control-attribution a { color:color-mix(in srgb, var(--vp-accent) 50%, var(--primary-text-color, #212121)); }
.vp-canvas .pin { position:absolute; transform:translate(-50%, calc(-100% - 8px - var(--up, 0px))); display:flex; align-items:center; gap:6px; padding:3px 10px 3px 4px; border-radius:18px; white-space:nowrap; cursor:pointer;
  background:var(--card-background-color, #fff); color:var(--primary-text-color, #212121); border:2px solid var(--vp-accent); box-shadow:0 2px 6px rgba(0,0,0,.3); }
.vp-canvas .pin.tip::after { content:""; position:absolute; left:50%; bottom:-9px; transform:translateX(-50%); border:7px solid transparent; border-top:8px solid var(--vp-accent); border-bottom:0; }
.vp-canvas .leaflet-marker-pane .pin img { flex:none; width:50px !important; height:28px !important; max-width:none !important; object-fit:contain; }
.vp-canvas .pin svg { flex:none; width:24px; height:24px; margin-left:6px; color:var(--vp-accent); }
.vp-canvas .pin span { display:flex; flex-direction:column; line-height:1.15; font-size:11px; color:var(--secondary-text-color, #727272); }
.vp-canvas .pin b { font-size:12px; font-weight:500; color:var(--primary-text-color, #212121); }
.vp-canvas .home { position:absolute; transform:translate(-50%, -50%); box-sizing:border-box; width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:var(--vp-accent); border:2px solid #fff; box-shadow:0 1px 4px rgba(0,0,0,.35); }
.vp-canvas .leaflet-popup-content-wrapper, .vp-canvas .leaflet-popup-tip { background:var(--card-background-color, #fff); color:var(--primary-text-color, #212121); }
.vp-canvas .leaflet-popup-content { margin:12px 14px; font-size:13px; }
.vp-canvas .leaflet-popup-content .who { display:flex; align-items:center; gap:10px; padding-right:12px; }
.vp-canvas .leaflet-popup-content .photo { flex:none; width:84px; height:52px; object-fit:contain; }
.vp-canvas .leaflet-popup-content .n { font-size:15px; font-weight:500; }
.vp-canvas .leaflet-popup-content .acts { margin-top:10px; flex-wrap:nowrap; }
.vp-canvas .leaflet-popup-content .btn { flex:1; justify-content:center; color:var(--primary-text-color); }
`;

const VP_OSM = '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
const VP_IGN = "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}";
// Base maps: `ha` is the vector map of Home Assistant's own map card; `osm` its raster tiles. Both go through Home
// Assistant (its map tiles proxy), the others come from their provider. photo: never darkened by the dark theme.
const VP_LAYERS = {
  ha: { name: "Home Assistant", attribution: VP_OSM },
  osm: { name: "OpenStreetMap", attribution: VP_OSM },
  france: { name: "OSM France", url: "https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png", attribution: `${VP_OSM} · OpenStreetMap France` },
  ign: { name: "IGN", url: `${VP_IGN}&LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&FORMAT=image/png`, attribution: "© IGN" },
  aerial: { name: "IGN · Ortho", url: `${VP_IGN}&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&FORMAT=image/jpeg`, attribution: "© IGN", photo: true },
};
// The stations map also has the other base maps of the Carburants France card. native: the last zoom level they serve.
const VP_STATION_LAYERS = {
  ...VP_LAYERS,
  topo: { name: "OpenTopoMap", url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", native: 17, attribution: `${VP_OSM}, SRTM · © <a href="https://opentopomap.org" target="_blank" rel="noopener">OpenTopoMap</a> (CC-BY-SA)` },
  cyclosm: { name: "CyclOSM", url: "https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png", attribution: `<a href="https://www.cyclosm.org" target="_blank" rel="noopener">CyclOSM</a> · ${VP_OSM}` },
  satellite: { name: "Satellite (Esri)", url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", photo: true, attribution: "Tiles © Esri — Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, GIS User Community" },
};
// The access token of the tiles proxy rotates every 30 minutes, two being valid at once
const VP_TOKEN_MS = 20 * 60 * 1000;
const VP_VENDOR = "/vehicle_panel/vendor";

/** The Map tab: the base map picked, the map, then each car's place. */
const vpAtlas = (ctx) => {
  if (!ctx.vehicles.some((v) => v.ent?.location)) return "";
  const choices = Object.entries(VP_LAYERS).map(([k, l]) => [k, l.name]);
  return `<div class="c"><div class="h"><b>${vpEsc(ctx.t("s_map"))}</b>${vpSeg("base", choices, ctx.base)}</div>
  <div class="vp-map tall"></div></div>${vpMapCard(ctx, false)}`;
};

// MapLibre GL draws the vector map: loaded once, only when that base map is shown
let vpMaplibrePromise = null;
const vpMaplibre = () => {
  vpMaplibrePromise ||= Promise.all([
    import(`${VP_VENDOR}/maplibre-gl.js?v=${VEHICLE_PANEL_VERSION}`),
    fetch(`${VP_VENDOR}/maplibre-gl.css?v=${VEHICLE_PANEL_VERSION}`).then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.text();
    }),
  ])
    .then(([lib, css]) => {
      lib.setWorkerUrl(`${VP_VENDOR}/maplibre-gl-worker.js?v=${VEHICLE_PANEL_VERSION}`);
      return { lib, css };
    })
    .catch((err) => {
      vpMaplibrePromise = null;
      throw err;
    });
  return vpMaplibrePromise;
};

/** Where a car is: home's own point when it is there, so that a stale or missing position does not matter. */
const vpCarPoint = (hass, v) => {
  const tracker = hass.states[v.ent?.location];
  if (!tracker || ["unknown", "unavailable"].includes(tracker.state)) return null;
  const at = tracker.state === "home" ? vpHomePoint(hass) : null;
  return at || vpPoint(tracker.attributes);
};
const vpPoint = (a) => {
  const ok = Number.isFinite(a?.latitude) && Number.isFinite(a?.longitude) && Math.abs(a.latitude) <= 90 && Math.abs(a.longitude) <= 180;
  return ok ? [a.latitude, a.longitude] : null;
};
const vpHomePoint = (hass) => vpPoint(hass.states["zone.home"]?.attributes) || vpPoint(hass.config);

const vpFillHtml = (el, html) => {
  if (el._vpHtml === html) return;
  el._vpHtml = html;
  const next = document.createElement("template");
  next.innerHTML = html;
  vpMorph(el, next.content);
};

class VpCarMap {
  constructor(panel) {
    this.panel = panel;
    // Where the page puts it, and the room left around the pins: they sit above their point and are about 150 px wide
    this.slot = ".vp-map:not(.stations)";
    this.padding = { paddingTopLeft: [90, 100], paddingBottomRight: [90, 30] };
    this.markers = new Map();
    this.el = document.createElement("div");
    this.el.className = "vp-carmap";
    this.el.innerHTML = `<style>${VP_MAP_CSS}${VP_CAR_MAP_STYLE}</style><style class="gl"></style><div class="vp-canvas"></div>`;
    this.canvas = this.el.querySelector(".vp-canvas");
  }

  /** Puts the map in the slot of the page and brings it up to date; without a slot, it waits for the next one. */
  show(ctx) {
    this.ctx = ctx;
    const slot = this.panel.shadowRoot.querySelector?.(this.slot);
    if (!slot) {
      if (this.pseudo) this._setPseudo(false);
      this.el.remove();
      return;
    }
    if (this.el.parentNode !== slot) {
      slot.replaceChildren(this.el);
      this.fitted = false;
    }
    if (!this.map) this._create();
    this._wheel();
    this._loadBase();
    this._draw();
    this._labelFullscreen();
  }

  _create() {
    const L = (this.L = vpLeaflet());
    // No fade: a tile is shown as soon as it is there
    const map = (this.map = L.map(this.canvas, { zoomControl: false, scrollWheelZoom: false, fadeAnimation: false, zoomSnap: 0.25 }));
    // Bottom corners stack upwards: the full screen button, then the zoom above it
    const full = new L.Control({ position: "bottomright" });
    full.onAdd = () => {
      const bar = L.DomUtil.create("div", "leaflet-bar");
      this.fullLink = L.DomUtil.create("a", "", bar);
      this.fullLink.href = "#";
      this.fullLink.setAttribute("role", "button");
      L.DomEvent.disableClickPropagation(bar);
      L.DomEvent.on(this.fullLink, "click", (ev) => {
        L.DomEvent.preventDefault(ev);
        this._toggleFullscreen();
      });
      this._tools?.(bar);
      return bar;
    };
    full.addTo(map);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    this._onFull = () => this._fullscreenChanged();
    this._onKey = (ev) => {
      if (ev.key === "Escape" && this.pseudo) this._setPseudo(false);
    };
    document.addEventListener("fullscreenchange", this._onFull);
    document.addEventListener("webkitfullscreenchange", this._onFull);
    document.addEventListener("keydown", this._onKey);
    this._listenPinch();
    this.resize = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
      if (!this.fitted) this._fit();
    });
    this.resize.observe(this.canvas);
  }

  // ── Pinch on a trackpad ──
  // Leaflet follows two fingers on a touch screen only. On a trackpad, Chrome and Firefox send a wheel with ctrlKey,
  // Safari gesture events of its own; the plain wheel still scrolls the page where _wheel() leaves it to.
  _listenPinch() {
    const { el } = this;
    el.addEventListener("wheel", (ev) => {
      if (!ev.ctrlKey) return;
      ev.preventDefault();
      ev.stopPropagation();
      if (!this.pinch) this._pinchStart(ev);
      const px = ev.deltaMode ? ev.deltaY * 16 : ev.deltaY;
      // A notch of a mouse's wheel (Ctrl held) is worth less than its hundred pixels
      this._pinchTo(this.pinch.zoom - Math.max(-25, Math.min(25, px)) * 0.015);
      clearTimeout(this.pinchTimer);
      this.pinchTimer = setTimeout(() => this._pinchEnd(), 150);
    }, { capture: true, passive: false });
    // Safari on an iPhone or an iPad sends them too, with the touches that Leaflet already follows
    if ("ontouchstart" in window) return;
    const gesture = (type, run) => el.addEventListener(type, (ev) => {
      ev.preventDefault();
      run(ev);
    });
    gesture("gesturestart", (ev) => this._pinchStart(ev));
    gesture("gesturechange", (ev) => this.pinch && this._pinchTo(this.pinch.from + Math.log2(ev.scale)));
    gesture("gestureend", () => this._pinchEnd());
  }

  _pinchStart(ev) {
    const { map } = this;
    map._stop();
    const at = map.mouseEventToContainerPoint(ev);
    this.pinch = { from: map.getZoom(), zoom: map.getZoom(), around: map.containerPointToLatLng(at), off: at.subtract(map.getSize().divideBy(2)) };
    map._moveStart(true, false);
  }

  /** Another zoom, what is under the pointer staying there; drawn once a frame, as Leaflet does for two fingers. */
  _pinchTo(zoom) {
    const { map, pinch } = this;
    if (!Number.isFinite(zoom)) return;
    pinch.zoom = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), zoom));
    pinch.center = map.unproject(map.project(pinch.around, pinch.zoom).subtract(pinch.off), pinch.zoom);
    pinch.frame ||= requestAnimationFrame(() => {
      pinch.frame = null;
      if (this.pinch === pinch && this.map) map._move(pinch.center, pinch.zoom, { pinch: true, round: false });
    });
  }

  /** The end of a pinch: on to the nearest zoom step. */
  _pinchEnd() {
    const { map, pinch } = this;
    this.pinch = null;
    if (!pinch || !map) return;
    cancelAnimationFrame(pinch.frame);
    if (pinch.center) map._animateZoom(pinch.center, map._limitZoom(pinch.zoom), true, map.options.zoomSnap);
    else map._moveEnd(false);
  }

  remove() {
    clearInterval(this.timer);
    clearTimeout(this.pinchTimer);
    this.pinch = null;
    this.resize?.disconnect();
    document.removeEventListener("fullscreenchange", this._onFull);
    document.removeEventListener("webkitfullscreenchange", this._onFull);
    document.removeEventListener("keydown", this._onKey);
    this.map?.remove();
    this.map = null;
    this.el.remove();
  }

  // ── Base map ──
  _token() {
    return this.ctx.hass.callWS({ type: "map_tiles/access_token" }).then((r) => r.token);
  }

  _loadBase() {
    const { base, night } = this.ctx;
    const layer = VP_STATION_LAYERS[base];
    // Only the vector map has a dark version of its own; the raster ones are darkened, aerial pictures left as they are
    const vector = base === "ha" && !this.noVector;
    this.canvas.classList.toggle("dark", night && !layer.photo && !vector);
    const key = vector ? `${base}|${night}` : `${base}|raster`;
    if (key === this.baseKey) return;
    this.baseKey = key;
    clearInterval(this.timer);
    this.tiles?.remove();
    this.tiles = null;
    const current = () => this.map && this.baseKey === key;
    if (vector) {
      this._vector(night, current).catch((err) => {
        if (!current()) return;
        console.info("vehicle-panel: Home Assistant's vector map is unavailable, using raster tiles", err);
        this.noVector = true;
        this._loadBase();
      });
      return;
    }
    const add = (url) => {
      this.tiles = this.L.tileLayer(url, { maxZoom: 19, maxNativeZoom: layer.native, attribution: layer.attribution }).addTo(this.map);
    };
    if (layer.url) return add(layer.url);
    const proxied = () => this._token().then((token) => `/api/map_tiles/raster/{z}/{x}/{y}.png?token=${encodeURIComponent(token)}`);
    proxied()
      .then((url) => {
        if (!current()) return;
        add(url);
        // The tiles shown stay: the new address is for the next ones
        this.timer = setInterval(() => proxied().then((next) => current() && this.tiles.setUrl(next, true), () => {}), VP_TOKEN_MS);
      })
      .catch(() => {
        // Asked again at the next update
        if (current()) this.baseKey = null;
      });
  }

  /** Home Assistant's own style, as its map card draws it: the token goes in a header, so the tiles stay cached. */
  async _vector(night, current) {
    if (!document.createElement("canvas").getContext("webgl2")) throw new Error("WebGL2 not supported");
    const [{ lib, css }, token, style] = await Promise.all([
      vpMaplibre(),
      this._token(),
      fetch(`/static/map/${night ? "dark" : "light"}.json`).then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      }),
    ]);
    if (!current()) return;
    this.el.querySelector(".gl").textContent = css;
    let header = token;
    const absolute = (url) => new URL(url, location.href).href;
    if (typeof style.sprite === "string") style.sprite = absolute(style.sprite);
    else if (Array.isArray(style.sprite)) style.sprite = style.sprite.map((s) => ({ ...s, url: absolute(s.url) }));
    this.tiles = vpMaplibreLayer(this.L, lib)
      .maplibreGL({
        style,
        attributionControl: { customAttribution: VP_OSM },
        transformRequest: (url) => {
          const full = new URL(url, location.href);
          const own = full.origin === location.origin && full.pathname.startsWith("/api/map_tiles/");
          return own ? { url: full.href, headers: { "X-Map-Tiles-Token": header } } : { url: full.href };
        },
      })
      .addTo(this.map);
    this.timer = setInterval(() => this._token().then((t) => (header = t), () => {}), VP_TOKEN_MS);
  }

  // ── Cars ──
  _draw() {
    const { ctx, L, map } = this;
    const { hass, t, lang } = ctx;
    const old = this.markers;
    this.markers = new Map();
    const points = [];
    const stack = new Map();
    for (const v of ctx.vehicles) {
      const at = vpCarPoint(hass, v);
      if (!at) continue;
      points.push(at);
      // Cars parked at the same place: one pin above the other
      const n = stack.get(String(at)) || 0;
      stack.set(String(at), n + 1);
      const photo = vpPictureUrl(hass, v.picture);
      const km = vpRange(hass, v);
      const html = `<div class="pin ${n ? "" : "tip"}" style="--up:${n * 42}px" title="${vpEsc(v.name)}">${photo ? `<img src="${vpEsc(photo)}" alt="">` : VP_ICON_CAR}<span><b>${vpEsc(v.name)}</b>${km == null ? "" : `${vpFmt(km, lang)} km`}</span></div>`;
      let m = old.get(v.id);
      if (m) old.delete(v.id);
      else {
        m = L.marker(at, { riseOnHover: true });
        m.body = document.createElement("div");
        m.bindPopup(m.body, { minWidth: 230, maxWidth: 270, autoPanPadding: [10, 10] });
      }
      this.markers.set(v.id, m);
      // The token of a picture changes every few minutes: the pin is the same
      const key = html.replace(/token=[^&"]*/g, "");
      if (m.key !== key) {
        m.key = key;
        m.setIcon(L.divIcon({ className: "", html, iconSize: null, iconAnchor: [0, 0], popupAnchor: [0, -40 - n * 42] }));
      }
      m.setLatLng(at);
      vpFillHtml(m.body, this._popup(v, at, photo));
      if (!map.hasLayer(m)) this.pending = [...(this.pending || []), m];
    }
    for (const m of old.values()) m.remove();
    this._drawHome(points);
    // Another set of cars: all of them in sight again
    this._place(points, [...this.markers.keys()].join());
  }

  /** The home's marker, its point added to those to show. */
  _drawHome(points) {
    const { L, map } = this;
    const { hass, t } = this.ctx;
    const home = vpHomePoint(hass);
    if (home) {
      points.push(home);
      this.home ||= L.marker(home, {
        icon: L.divIcon({ className: "", html: '<div class="home"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#fff" d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z"/></svg></div>', iconSize: null, iconAnchor: [0, 0] }),
        zIndexOffset: -1000,
        keyboard: false,
        title: t("at_home"),
      });
      this.home.setLatLng(home);
      if (!map.hasLayer(this.home)) (this.pending ||= []).push(this.home);
    }
  }

  /** The new markers added, once the map is framed on the points when what it shows (`set`) has changed. */
  _place(points, set) {
    const { L, map } = this;
    this.bounds = points.length ? L.latLngBounds(points) : null;
    if (set !== this.set) this.fitted = false;
    this.set = set;
    if (!this.fitted) this._fit();
    for (const m of this.pending || []) m.addTo(map);
    this.pending = null;
  }

  _fit() {
    if (!this.canvas.clientWidth) return; // Not laid out yet: the resize observer comes back
    this.map.invalidateSize({ animate: false });
    if (this.bounds) this.map.fitBounds(this.bounds, { ...this.padding, maxZoom: 15, animate: false });
    // Nothing to show: the map stays where it is, or shows France at first
    else if (!this.framed) this.map.setView([46.5, 2], 5, { animate: false });
    this.fitted = this.framed = true;
  }

  _popup(v, at, photo) {
    const { ctx } = this;
    const { hass, t, lang } = ctx;
    const where = vpWhere(hass, v);
    const last = hass.states[v.ent.location_last_activity]?.state;
    const when = Number.isFinite(Date.parse(last)) ? last : hass.states[v.ent.location].last_updated;
    const mileage = hass.states[v.ent.mileage] ? vpState(hass, v.ent.mileage) : "";
    return `<div class="who">${photo ? `<img class="photo" src="${vpEsc(photo)}" alt="">` : ""}<div><div class="n">${vpEsc(v.name)}</div>${v.model && v.model !== v.name ? `<div class="m">${vpEsc(v.model)}</div>` : ""}
      <div class="m">${vpEsc([where ? (where.home ? t("at_home") : where.zone || t("away")) : "", vpRelative(when, lang, ctx.now)].filter(Boolean).join(" · "))}</div></div></div>
      ${vpGauges(ctx, v)}${mileage ? `<div class="meter"><div class="h"><span>${vpEsc(t("mileage"))}</span><b>${vpEsc(mileage)}</b></div></div>` : ""}
      <div class="acts">${vpDirLink(ctx, ...at)}<button class="btn" data-act="more" data-id="${vpEsc(v.ent.location)}">${vpEsc(t("details"))}</button></div>`;
  }

  // ── Full screen ── (natively where the browser allows it, else, on an iPhone, over the whole window)
  _native() {
    for (const s of [":fullscreen", ":-webkit-full-screen"]) {
      try {
        if (this.el.matches(s)) return true;
      } catch {
        // Selector unknown to this browser
      }
    }
    return false;
  }

  _toggleFullscreen() {
    if (this.pseudo) return this._setPseudo(false);
    if (this._native()) return this.exitFullscreen();
    const ask = this.el.requestFullscreen || this.el.webkitRequestFullscreen;
    if (!ask) return this._setPseudo(true);
    Promise.resolve(ask.call(this.el)).catch(() => this._setPseudo(true));
  }

  exitFullscreen() {
    if (this.pseudo) this._setPseudo(false);
    else if (this._native()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  }

  _setPseudo(on) {
    this.pseudo = on;
    this.el.classList.toggle("pseudo", on);
    this._fullscreenChanged();
  }

  _fullscreenChanged() {
    const on = Boolean(this.pseudo || this._native());
    if (on === Boolean(this.full)) return;
    this.full = on;
    // The size follows in a moment (resize observer): the cars are framed again then
    this.fitted = false;
    this._wheel();
    this._labelFullscreen();
  }

  /** The wheel zooms on the Map tab and in full screen; on the overview it scrolls the page. */
  _wheel() {
    const on = this.full || this.el.parentNode?.classList.contains("tall");
    this.map.scrollWheelZoom[on ? "enable" : "disable"]();
  }

  _labelFullscreen() {
    const label = this.ctx.t(this.full ? "exit_fullscreen" : "fullscreen");
    if (this.fullLink.title === label) return;
    this.fullLink.title = label;
    this.fullLink.setAttribute("aria-label", label);
    const path = this.full
      ? "M14,14H19V16H16V19H14V14M5,14H10V19H8V16H5V14M8,5H10V10H5V8H8V5M19,8V10H14V5H16V8H19Z"
      : "M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z";
    this.fullLink.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="${path}"/></svg>`;
  }
}

// ── The map of the stations ──
// The Fuel tab's map, with what the map card of Carburants France does: a pin per station with its logo and price, its
// details on a tap, the stations of a town or around you (asked from the integration, nothing is added to it), those
// out of stock on demand, zoom and full screen. The base maps, home and full screen are those of the cars' map.

const VP_RADII = [1, 2, 5, 10, 15, 20, 30, 50];
const vpIcon = (path, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="currentColor" d="${path}"/></svg>`;
const VP_SEARCH = "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z";
const VP_CLOSE = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";
const VP_LOCATE = "M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M3.05,13H1V11H3.05C3.5,6.83 6.83,3.5 11,3.05V1H13V3.05C17.17,3.5 20.5,6.83 20.95,11H23V13H20.95C20.5,17.17 17.17,20.5 13,20.95V23H11V20.95C6.83,20.5 3.5,17.17 3.05,13M12,5A7,7 0 0,0 5,12A7,7 0 0,0 12,19A7,7 0 0,0 19,12A7,7 0 0,0 12,5Z";

const VP_STATIONS_MAP_STYLE = `
.fpin { position:absolute; transform:translate(-50%, -50%); display:flex; align-items:center; gap:5px; padding:3px 8px 3px 3px; border-radius:16px; white-space:nowrap; cursor:pointer; font-size:13px; font-weight:500; font-variant-numeric:tabular-nums;
  background:var(--card-background-color, #fff); color:var(--primary-text-color, #212121); border:2px solid var(--secondary-text-color, #727272); box-shadow:0 1px 4px rgba(0,0,0,.35); }
.fpin.best { border-color:var(--vp-ok); } .fpin.best .price { color:color-mix(in srgb, var(--vp-ok) 70%, var(--primary-text-color)); }
.fpin.out { border-color:var(--vp-warn); } .fpin.out .price { color:color-mix(in srgb, var(--vp-warn) 70%, var(--primary-text-color)); }
.fpin.none { opacity:.6; }
.vp-canvas .leaflet-marker-pane .fpin img { flex:none; box-sizing:border-box; width:auto !important; height:22px !important; max-width:52px !important; max-height:22px !important; padding:3px 5px !important; border-radius:6px; object-fit:contain; background:#fff; }
.vp-canvas .leaflet-marker-pane .fpin img.own { width:22px !important; padding:0 !important; border-radius:0; background:none; }
.vp-canvas .leaflet-marker-pane .fpin img.dark { background:#1f2a37; }
.fpin .ini { flex:none; width:22px; height:22px; border-radius:50%; display:grid; place-items:center; color:#fff; font-size:10px; font-weight:700; }
.fpin .ptext { display:flex; flex-direction:column; line-height:1.15; min-width:0; }
.fpin .ptext b { max-width:130px; overflow:hidden; text-overflow:ellipsis; font-size:11px; font-weight:500; }
.fbadge { display:inline-flex; align-items:center; gap:4px; height:18px; padding:0 7px; border-radius:9px; background:var(--fb); color:#fff; font-size:11px; font-weight:700; line-height:1; white-space:nowrap; vertical-align:middle; }
.fbadge.gazole { color:#1a1a1a; }
.fbadge:has(i) { padding-right:2px; }
.fbadge i { display:inline-grid; place-items:center; box-sizing:border-box; min-width:14px; height:14px; padding:0 2px; border-radius:7px; background:#fff; color:#1a1a1a; font-size:9px; font-style:normal; }
.fpin .fbadge { height:14px; padding:0 5px; gap:2px; font-size:9px; } .fpin .fbadge:has(i) { padding-right:2px; }
.fpin .fbadge i { min-width:11px; height:11px; font-size:7px; }
.me { position:absolute; transform:translate(-50%, -50%); box-sizing:border-box; width:22px; height:22px; border-radius:50%; background:var(--vp-accent); border:3px solid #fff; box-shadow:0 0 0 6px color-mix(in srgb, var(--vp-accent) 25%, transparent), 0 1px 4px rgba(0,0,0,.35); }
.vp-canvas path.area { stroke:var(--vp-accent); stroke-width:1.5; stroke-opacity:.7; fill:var(--vp-accent); fill-opacity:.06; }
.vp-canvas .leaflet-popup-content table { margin-top:6px; } .vp-canvas .leaflet-popup-content td { padding:3px 8px 3px 0; border:0; } .vp-canvas .leaflet-popup-content td:last-child { padding-right:0; text-align:right; font-size:11px; }
.opening { margin-top:4px; font-size:12px; --c:var(--vp-ok); color:color-mix(in srgb, var(--c) 75%, var(--primary-text-color)); } .opening.pump { --c:var(--vp-accent); } .opening.closed { --c:var(--vp-err); }
.followed { margin-top:2px; font-size:12px; color:color-mix(in srgb, var(--vp-accent) 75%, var(--primary-text-color)); }
.outs { box-sizing:border-box; height:30px; padding:0 11px; border-radius:18px; border:1px solid color-mix(in srgb, var(--primary-text-color, #212121) 18%, transparent); background:color-mix(in srgb, var(--card-background-color, #fff) 95%, transparent); color:var(--primary-text-color, #212121); box-shadow:0 1px 4px rgba(0,0,0,.3); font-size:13px; font-weight:500; cursor:pointer; }
.outs[hidden] { display:none; }
.vp-canvas .leaflet-bar a.locate { color:var(--vp-accent); }
.vp-canvas .leaflet-bar a.locate.on { background:color-mix(in srgb, var(--vp-accent) 18%, var(--card-background-color, #fff)); }
.locate.busy svg { animation:vp-locate 1s ease-in-out infinite; }
@keyframes vp-locate { 50% { opacity:.3; } }
@media (prefers-reduced-motion: reduce) { .locate.busy svg { animation:none; opacity:.5; } }
.search { position:absolute; z-index:1000; top:10px; left:10px; box-sizing:border-box; width:230px; max-width:calc(100% - 20px); height:34px; display:flex; align-items:center; gap:6px; padding:0 4px 0 10px; border-radius:17px;
  background:color-mix(in srgb, var(--card-background-color, #fff) 95%, transparent); color:var(--secondary-text-color); box-shadow:0 1px 4px rgba(0,0,0,.3); }
.pseudo .search { top:calc(10px + env(safe-area-inset-top)); }
.search:focus-within { outline:2px solid var(--vp-accent); outline-offset:-2px; }
.search > svg { flex:none; }
.search input { flex:1; width:0; min-width:0; border:0; outline:0; background:none; font:inherit; font-size:13px; color:var(--primary-text-color); }
.search input::placeholder { color:var(--secondary-text-color); opacity:1; }
.search input::-webkit-search-cancel-button { display:none; }
.search button { flex:none; width:22px; height:22px; display:grid; place-items:center; padding:0; border:0; border-radius:50%; background:none; color:inherit; cursor:pointer; }
.search button[hidden] { display:none; }
.search select { flex:none; height:26px; padding:0 4px; border:0; border-radius:13px; font:inherit; font-size:12px; background:var(--secondary-background-color, #eee); color:var(--primary-text-color); cursor:pointer; }
`;

export class VpStationsMap extends VpCarMap {
  constructor(panel) {
    super(panel);
    this.slot = ".vp-map.stations";
    // The pins are centred on their point and about 170 px wide
    this.padding = { paddingTopLeft: [100, 56], paddingBottomRight: [100, 48] };
    this.radius = 5;
    this.seq = 0;
    this.el.querySelector("style").append(VP_STATIONS_MAP_STYLE);
    // A logo that does not load becomes its initials (error does not bubble: caught on its way down)
    this.canvas.addEventListener("error", (ev) => this._logoFailed(ev.target), true);
    this._searchbar();
  }

  show(ctx) {
    super.show({ ...ctx, base: ctx.fuelBase });
    // Another tab: the details do not stay open
    if (!this.el.parentNode) this.map?.closePopup();
  }

  remove() {
    clearTimeout(this.typing);
    this.seq++;
    document.removeEventListener("pointerdown", this._onDown, true);
    document.removeEventListener("pointerup", this._onUp, true);
    super.remove();
  }

  /** What the page says around the map changes with it (title, number of stations, note). */
  _changed() {
    if (this.map) this.panel._render();
  }

  _logoFailed(img) {
    if (img.tagName !== "IMG" || !img.closest(".fpin")) return;
    vpFailedLogos.add(img.getAttribute("src"));
    const badge = document.createElement("span");
    badge.className = "ini";
    badge.style.background = img.dataset.color;
    badge.textContent = img.dataset.initials;
    img.replaceWith(badge);
  }

  // ── Search ──
  _searchbar() {
    const bar = document.createElement("div");
    bar.className = "search";
    bar.innerHTML = `${vpIcon(VP_SEARCH, 16)}<input type="search" autocomplete="off" spellcheck="false"><button type="button" hidden>${vpIcon(VP_CLOSE, 16)}</button><select>${VP_RADII.map((r) => `<option value="${r}" ${r === this.radius ? "selected" : ""}>${r} km</option>`).join("")}</select>`;
    this.el.append(bar);
    this.input = bar.querySelector("input");
    this.clear = bar.querySelector("button");
    this.radii = bar.querySelector("select");
    // Not a field of the panel's settings
    for (const type of ["input", "change"]) bar.addEventListener(type, (ev) => ev.stopPropagation());
    this.input.addEventListener("input", () => this._typed());
    this.input.addEventListener("keydown", (ev) => {
      const query = this.input.value.trim();
      if (ev.key === "Enter" && query) {
        clearTimeout(this.typing);
        this._town(query);
      } else if (ev.key === "Escape" && this.input.value) {
        // Clears the field without leaving the full screen
        ev.preventDefault();
        ev.stopPropagation();
        this._clearTown();
      }
    });
    this.clear.addEventListener("click", () => {
      this._clearTown();
      this.input.focus({ preventScroll: true });
    });
    this.radii.addEventListener("change", () => {
      this.radius = Number(this.radii.value);
      if (this.position) this._around();
    });
  }

  _typed() {
    clearTimeout(this.typing);
    const query = this.input.value.trim();
    this.clear.hidden = !this.input.value;
    if (!query) return this._leaveTown();
    // A town typed turns "Locate me" off at once
    if (this._near()) this._reset();
    // One request per pause in the typing, not per letter
    if (query.length > 1) this.typing = setTimeout(() => this._town(query), 600);
  }

  _clearTown() {
    clearTimeout(this.typing);
    this.input.value = "";
    this.clear.hidden = true;
    this._leaveTown();
  }

  /** The field is empty: its town goes, and what was said of a search that failed. */
  _leaveTown() {
    if (this.results?.mode === "city" || this.busy === "city" || this.error) this._reset();
  }

  _near() {
    return this.results?.mode === "near" || this.busy === "near";
  }

  /** Back to the stations followed; the answer of a search still running is ignored. */
  _reset() {
    this.seq++;
    this.results = this.busy = this.error = this.position = null;
    this._changed();
  }

  _town(query) {
    this.position = null;
    this._search("city", { query }, { query });
  }

  _around() {
    const { latitude, longitude, home } = this.position;
    const { radius } = this;
    this._search("near", { latitude, longitude, radius }, { latitude, longitude, radius, home });
  }

  async _toggleNear() {
    if (this._near()) return this._reset();
    this._clearTown();
    const seq = ++this.seq;
    this.busy = "near";
    this.error = null;
    this._changed();
    const position = await this._locate();
    if (seq !== this.seq) return;
    if (position) {
      this.position = position;
      this._around();
      return;
    }
    this.busy = null;
    this.error = this.ctx.t("sm_no_position");
    this._changed();
  }

  /** The browser's position (HTTPS or the companion app), else the user's person, else home; null without any. */
  async _locate() {
    const here = await new Promise((resolve) => {
      if (!navigator.geolocation) return resolve(null);
      navigator.geolocation.getCurrentPosition((p) => resolve(p.coords), () => resolve(null), { timeout: 10000, maximumAge: 60000 });
    });
    if (here) return { latitude: here.latitude, longitude: here.longitude };
    const { states, user } = this.ctx.hass;
    const person = Object.values(states).find((s) => s.entity_id.startsWith("person.") && user?.id && s.attributes.user_id === user.id && s.attributes.latitude != null);
    const at = (person || states["zone.home"])?.attributes;
    return at?.latitude == null ? null : { latitude: at.latitude, longitude: at.longitude, home: !person };
  }

  /** Asks Carburants France, which knows the names and the logos; the last request asked is the one shown. */
  async _search(mode, params, about) {
    const seq = ++this.seq;
    this.busy = mode;
    this.error = null;
    this._changed();
    const { hass } = this.ctx;
    const fuels = vpFuelData(hass).fuels.map((f) => f.key);
    try {
      const { stations, fuels: sold, place, truncated } = await hass.callWS({ type: "carburants_france/search", ...params, ...(fuels.length ? { fuels } : {}) });
      if (seq !== this.seq) return;
      this.results = { ...about, mode, stations, fuels: sold, place, truncated };
      this.all = false;
    } catch (err) {
      if (seq !== this.seq) return;
      this.error = String(err?.message || err);
      // The map never shows another search than the one asked: another radius goes back to the one shown, and a town
      // not found leaves the stations followed
      if (mode === "near" && this.results?.mode === "near") this.radii.value = this.radius = this.results.radius;
      else this.results = null;
    }
    this.busy = null;
    this._changed();
  }

  // ── Map ──
  _create() {
    super._create();
    const outs = new this.L.Control({ position: "bottomleft" });
    outs.onAdd = () => {
      this.outs = this.L.DomUtil.create("button", "outs");
      this.outs.type = "button";
      this.L.DomEvent.disableClickPropagation(this.outs);
      this.outs.addEventListener("click", () => {
        this.all = !this.all;
        this._changed();
      });
      return this.outs;
    };
    outs.addTo(this.map);
    // A tap elsewhere (pressed and released outside the map) closes the details and hides those out of stock again
    const outside = (ev) => !ev.composedPath().includes(this.el);
    this._onDown = (ev) => {
      this.pressedOut = outside(ev);
    };
    this._onUp = (ev) => {
      if (!this.pressedOut || !outside(ev) || !this.el.isConnected) return;
      this.map.closePopup();
      if (!this.all) return;
      this.all = false;
      // After the click that this tap makes: the page does not move under it
      setTimeout(() => this._changed(), 0);
    };
    document.addEventListener("pointerdown", this._onDown, true);
    document.addEventListener("pointerup", this._onUp, true);
  }

  /** "Locate me", under the full screen button. */
  _tools(bar) {
    const { L } = this;
    this.locate = L.DomUtil.create("a", "locate", bar);
    this.locate.href = "#";
    this.locate.setAttribute("role", "button");
    this.locate.innerHTML = vpIcon(VP_LOCATE);
    L.DomEvent.on(this.locate, "click", (ev) => {
      L.DomEvent.preventDefault(ev);
      this._toggleNear();
    });
  }

  _labels() {
    const { t } = this.ctx;
    const near = this._near();
    const label = (el, text) => {
      if (el.title === text) return;
      el.title = text;
      el.setAttribute("aria-label", text);
    };
    label(this.input, t("sm_search"));
    this.input.placeholder = this.input.title;
    label(this.clear, t("sm_clear"));
    label(this.radii, t("sm_radius"));
    label(this.locate, t(near ? "sm_back" : "sm_locate"));
    this.locate.classList.toggle("on", near);
    this.locate.classList.toggle("busy", this.busy === "near");
    this.locate.setAttribute("aria-pressed", String(near));
  }

  _draw() {
    const { ctx, results } = this;
    const { hass, t } = ctx;
    this._labels();
    // Home Assistant updates many times a second: drawn again when the stations or their looks changed, and every
    // minute for the opening hours
    const seen = [results, this.all, ctx.mapFuel, ctx.lang, t("sm_title"), Math.floor(ctx.now / 60000), hass.states["zone.home"], ...vpStationSources(hass).map((id) => hass.states[id])];
    if (this.fitted && this.seen?.length === seen.length && seen.every((x, i) => x === this.seen[i])) return;
    this.seen = seen;
    const { L, map } = this;
    const data = results || vpFuelData(hass);
    const { shown, hidden } = vpOnMap(data, this.all);
    const said = { fuels: data.fuels, picked: data.fuels.find((f) => f.key === ctx.mapFuel), best: vpLowest(shown, data.fuels), count: shown.length, searched: Boolean(results) };
    this.outs.hidden = !hidden;
    this.outs.textContent = this.all ? t("sm_hide_out") : hidden === 1 ? t("sm_show_one") : t("sm_show_all", { n: hidden });
    this.pending = [];
    const points = [];
    const old = this.markers;
    this.markers = new Map();
    for (const s of shown) {
      const at = [s.latitude, s.longitude];
      points.push(at);
      let m = old.get(s.station_id);
      if (m) old.delete(s.station_id);
      else {
        m = L.marker(at, { riseOnHover: true });
        m.body = document.createElement("div");
        // The details are written when they are opened, not for every station, and kept clear of the search field
        m.bindPopup(() => {
          m.fill();
          return m.body;
        }, { minWidth: 220, maxWidth: 280, autoPanPaddingTopLeft: [10, 54], autoPanPaddingBottomRight: [10, 10] });
      }
      this.markers.set(s.station_id, m);
      m.fill = () => vpFillHtml(m.body, vpStationPopup(this.ctx, s, said));
      const html = vpStationPin(ctx, s, said);
      if (m.key !== html) {
        m.key = html;
        m.setIcon(L.divIcon({ className: "", html, iconSize: null, iconAnchor: [0, 0], popupAnchor: [0, -14] }));
      }
      m.setZIndexOffset(html.startsWith('<div class="fpin best"') ? 1000 : 0);
      m.setLatLng(at);
      if (m.isPopupOpen()) m.fill();
      if (!map.hasLayer(m)) this.pending.push(m);
    }
    for (const m of old.values()) m.remove();
    this._drawArea(points);
    this._place(points, [results?.mode, results?.radius, ...this.markers.keys()].join());
  }

  /** Around you: the area searched and where from. Otherwise home, only with the stations followed. */
  _drawArea(points) {
    const { L, map, results } = this;
    const near = results?.mode === "near" ? results : null;
    if (this.area?.near !== near) {
      this.area?.layer.remove();
      this.area = null;
    }
    if (results) this.home?.remove();
    else this._drawHome(points);
    if (!near) return;
    const at = [near.latitude, near.longitude];
    const metres = near.radius * 1000;
    if (!this.area) {
      const layer = L.layerGroup([
        // Its colours are in the styles: an SVG attribute does not take the theme's variables
        L.circle(at, { radius: metres, interactive: false, className: "area" }),
        L.marker(at, { icon: L.divIcon({ className: "", html: `<div class="me" title="${vpEsc(this.ctx.t(near.home ? "at_home" : "sm_you"))}"></div>`, iconSize: null, iconAnchor: [0, 0] }), zIndexOffset: -1000, keyboard: false }),
      ]);
      this.area = { near, layer };
    }
    if (!map.hasLayer(this.area.layer)) this.pending.push(this.area.layer);
    const box = L.latLng(at).toBounds(metres * 2);
    points.push(box.getSouthWest(), box.getNorthEast());
  }
}

// ── Drawing the page again in place ──
// A state of Home Assistant changes many times a minute, and a line such as "12 seconds ago" with it. Rewriting the
// whole page each time makes it blink (pictures, map, animations, focus), so only what differs is changed.

// Nodes another part of the panel fills (the map, Home Assistant's menu button): their content is left alone
const VP_FILLED = "ha-menu-button, .vp-map";
// What the folding bar adds to the page (see vpPanelFold): not in the panel's HTML
const VP_FOLD_NODES = "#pf-style, .pf-sense, .pf-fold";

const vpKind = (n) => {
  if (n.nodeType !== 1) return n.nodeName;
  const own = n.classList.contains("vp-map") ? "map" : "";
  return [n.namespaceURI, n.nodeName, own, n.getAttribute("data-vehicle") || "", n.getAttribute("data-trip") || ""].join("|");
};

/** A picture changed once the new one is loaded, so that its place is never empty meanwhile. */
const vpSwapPicture = (el, name, url) => {
  if (el._vpNext === url) return;
  el._vpNext = url;
  const img = new Image();
  img.onload = () => {
    if (el._vpNext === url) el.setAttribute(name, url);
  };
  img.onerror = () => {
    if (el._vpNext === url) el._vpNext = null;
  };
  img.src = url;
};

const vpMorphAttributes = (el, next) => {
  for (const { name, value } of [...next.attributes]) {
    let wanted = value;
    // The classes of the folding bar stay
    if (name === "class") wanted = [value.trim(), ...[...el.classList].filter((c) => c.startsWith("pf-"))].join(" ");
    const current = el.getAttribute(name);
    if (current === wanted || (name === "class" && current?.trim() === wanted)) {
      // Back to the picture shown: one still loading is no longer wanted
      if (name === "href" && el._vpNext) el._vpNext = null;
      continue;
    }
    if (name === "href" && el.localName === "image") vpSwapPicture(el, name, value);
    else el.setAttribute(name, wanted);
    if (name === "value" && el.localName === "input") el.value = value;
  }
  for (const { name } of [...el.attributes]) {
    // A trip opened by the user stays open
    if (!next.hasAttribute(name) && !(name === "open" && el.localName === "details")) el.removeAttribute(name);
  }
};

/** Makes the children of `node` those of `next`, keeping the nodes that are already there. */
const vpMorph = (node, next) => {
  const old = [...node.childNodes].filter((n) => !n.matches?.(VP_FOLD_NODES));
  const wanted = [...next.childNodes];
  wanted.forEach((w, i) => {
    const n = old[i];
    if (!n) {
      node.appendChild(w);
    } else if (vpKind(n) !== vpKind(w) || (n.matches?.(".illustration, .hk-live") && !n.isEqualNode(w))) {
      // A charger or garage scene is drawn again when it changes, so that its animations start from the beginning
      n.replaceWith(w);
    } else if (n.nodeType !== 1) {
      if (n.data !== w.data) n.data = w.data;
    } else if (!n.matches(VP_FILLED)) {
      vpMorphAttributes(n, w);
      vpMorph(n, w);
    }
  });
  for (const n of old.slice(wanted.length)) n.remove();
};

// ── The sidebar panel ──

// Contrast (ha-* charter: soft-shadowed cards): the cards stand out from the page and their rows from the cards, in a
// light theme (deeper soft shadow, rows tinted from the text colour) as in a dark one (cards raised a step with a thin
// edge). An adopted stylesheet, so it survives every render and comes after the panel's own styles.
const HA_PANEL_CONTRAST_CSS = `:host { --ha-card-box-shadow:0 1px 3px rgba(31,35,40,.10), 0 12px 30px rgba(47,111,222,.16); --secondary-background-color:color-mix(in srgb, var(--primary-text-color, #1f2328) 7%, var(--card-background-color, #fff)); --vp-soft:var(--secondary-background-color); --vp-shadow:var(--ha-card-box-shadow); }
:host(.contrast-dark) { --card-background-color:color-mix(in srgb, #fff 12%, var(--primary-background-color, #111)); --ha-card-background:var(--card-background-color); --secondary-background-color:color-mix(in srgb, #fff 19%, var(--primary-background-color, #111)); --ha-card-box-shadow:inset 0 0 0 1px rgba(255,255,255,.08), 0 10px 26px rgba(0,0,0,.45); }
.c { box-shadow:var(--ha-card-box-shadow); }`;

/** Applies the contrast stylesheet once the shadow root exists, and follows Home Assistant's dark mode. */
function haPanelContrast(el, hass) {
  el.classList?.toggle("contrast-dark", Boolean(hass?.themes?.darkMode));
  const root = el.shadowRoot;
  if (el._contrastSheet) return;
  if (!root) {
    // The shadow root comes with the first render: try again right after it
    setTimeout(() => el.shadowRoot && !el._contrastSheet && haPanelContrast(el, hass), 0);
    return;
  }
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(HA_PANEL_CONTRAST_CSS);
    root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    el._contrastSheet = sheet;
  } catch (_err) {
    // No constructable stylesheet (tests): the panel keeps its own styles
  }
}

const VP_VIEWS = { overview: vpOverview, map: vpAtlas, charging: vpCharging, garage: vpGarage, trips: vpTrips, consumption: vpConsumptionTab, fuel: vpFuelTab, maintenance: vpMaintenanceTab, lease: vpLeaseTab, settings: vpSettingsTab };
// The history behind the charts is fetched again after this long
const VP_HISTORY_TTL = 10 * 60 * 1000;

export class VehiclePanel extends HTMLElement {
  constructor() {
    super();
    this._settings = null;
    this._strings = null;
    this._history = {};
    this._historyAt = 0;
    this._draft = null;
    this._uid = `vp${Math.random().toString(36).slice(2, 7)}`;
  }

  set hass(hass) {
    haPanelContrast(this, hass);
    const first = !this._hass;
    this._hass = hass;
    if (first) this._init();
    this._render();
    this._menu();
  }

  get hass() {
    return this._hass;
  }

  set narrow(v) {
    this._narrow = v;
    this._menu();
  }

  /** Home Assistant's menu button (shown on a narrow screen or with the sidebar hidden) needs hass and narrow. */
  _menu() {
    const menu = this.shadowRoot?.querySelector?.("ha-menu-button");
    if (!menu) return;
    menu.hass = this._hass;
    menu.narrow = this._narrow;
  }

  set route(route) {
    this._route = route;
    this._render();
  }

  set panel(panel) {
    this._panel = panel;
  }

  _lang() {
    return vpLang(this._hass?.locale?.language || this._hass?.language);
  }

  _t(key, vars) {
    return vpT(this._strings, key, vars);
  }

  _tab() {
    const seg = String(this._route?.path || "").split("/").filter(Boolean)[0];
    return VP_TABS.includes(seg) ? seg : "overview";
  }

  async _init() {
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("pointerdown",ev=>{
        clearTimeout(this._holdTimer);
        this._held = false;
        this._origin = [ev.clientX, ev.clientY];
        const el=ev.target.closest?.('[data-act="gesture"]');
        const v=el && this._vehicle(el.dataset.v);
        if (v?.cfg.hold) this._holdTimer = setTimeout(() => {
          if (!el.isConnected || this._dialog) return;
          this._held = true;
          vpRunExtra(this, v, v.cfg.hold);
        }, 600);
      });
      this.shadowRoot.addEventListener("pointermove", (ev) => {
        if (this._origin && Math.hypot(ev.clientX - this._origin[0], ev.clientY - this._origin[1]) > 10) clearTimeout(this._holdTimer);
      });
      for (const type of ["pointerup", "pointercancel", "pointerleave"]) this.shadowRoot.addEventListener(type, () => {
        this._origin = null;
        clearTimeout(this._holdTimer);
      });
      this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
      // A brand's logo in the list of stations that does not load: its initial instead (error does not bubble)
      this.shadowRoot.addEventListener("error", (ev) => {
        if (!ev.target.matches?.("img.logo")) return;
        vpFailedLogos.add(ev.target.getAttribute("src"));
        this._render();
      }, true);
      this.shadowRoot.addEventListener("input", (ev) => this._onInput(ev));
      this.shadowRoot.addEventListener("change", (ev) => this._onInput(ev));
      this.shadowRoot.addEventListener("keydown", (ev) => {
        if(ev.target.dataset?.act==="gesture" && ["Enter"," "].includes(ev.key)){ev.preventDefault();this._act(ev.target);}
        if (!this._dialog) return;
        if (ev.key === "Escape") this._close();
        else if (ev.key === "Enter" && ev.composedPath()[0]?.tagName === "INPUT") this._confirm();
      });
    }
    const lang = this._lang();
    const [strings, res] = await Promise.all([vpLoadStrings(lang), this._hass.callWS({ type: "vehicle_panel/settings" }).catch(() => null)]);
    this._strings = strings;
    this._settings = res?.settings || { vehicles: [], fuel_entities: [], maintenance_entities: [], low_range: 100 };
    this._sig = null;
    this._render();
    this._fetchHistory();
    this._subscribe();
  }

  /** The settings saved elsewhere, followed while the panel is on the page. */
  _subscribe() {
    if (this._unsub || !this._settings || this.isConnected === false || !this._hass?.connection?.subscribeMessage) return;
    const sub = this._hass.connection.subscribeMessage((msg) => this._onSettings(msg.settings), { type: "vehicle_panel/subscribe_settings" });
    this._unsub = sub;
    // Not known by the integration until Home Assistant restarts after an update
    sub.catch(() => {
      if (this._unsub === sub) this._unsub = null;
    });
  }

  _onSettings(settings) {
    if (!settings || JSON.stringify(settings) === JSON.stringify(this._settings)) return;
    this._settings = settings;
    // What an administrator is typing in the Settings tab is kept
    if (!this._draft) this._settingsDirty = true;
    this._sig = null;
    this._render();
    this._historyAt = 0;
    this._fetchHistory();
  }

  /**
   * The vehicles of the settings. When their location is for administrators only, another user's panel drops the
   * trackers (no place, map or directions to the cars): the panel only, the trackers stay readable elsewhere.
   */
  _vehicles() {
    const hide = this._settings?.location_admins_only === true && !this._hass?.user?.is_admin;
    return (this._settings?.vehicles || []).map((cfg) => {
      const v = vpVehicle(this._hass, this._draftOf(cfg));
      return hide && !v.missing ? { ...v, ent: { ...v.ent, location: undefined, location_last_activity: undefined } } : v;
    });
  }

  /** Trips for administrators only: another user's panel has no Trips tab, list of trips nor kilometres of the week. */
  _hideTrips() {
    return this._settings?.trips_admins_only === true && !this._hass?.user?.is_admin;
  }

  _draftOf(cfg) {
    return this._draft?.vehicles?.[cfg.device_id] ? { ...cfg, ...this._draft.vehicles[cfg.device_id] } : cfg;
  }

  /**
   * The recorder's data behind the charts: the mileage (8 days), the average consumption (8 weeks), the 30-day price
   * of the stations of the fuel shown, and the monthly mileage statistics (this month, and the lease contracts).
   */
  async _fetchHistory() {
    if (!this._hass?.callWS || Date.now() - this._historyAt < VP_HISTORY_TTL) return;
    this._historyAt = Date.now();
    const vs = this._vehicles().filter((v) => !v.missing);
    const now = Date.now();
    const ask = async (ids, days) => {
      if (!ids.length) return {};
      try {
        return await this._hass.callWS({
          type: "history/history_during_period",
          start_time: new Date(now - days * 86400000).toISOString(),
          end_time: new Date(now).toISOString(),
          entity_ids: ids,
          minimal_response: true,
          no_attributes: true,
          significant_changes_only: false,
        });
      } catch {
        return {};
      }
    };
    const data = vpFuelData(this._hass);
    const fuel = data.fuels.find((f) => f.key === this._fuel) || data.fuels[0];
    const prices = fuel ? vpStationsFor(data, fuel.key, now).map((s) => vpPriceSensor(this._hass, s.id, fuel.name)).filter(Boolean) : [];
    const monthStart = new Date(now);
    monthStart.setDate(1);
    monthStart.setHours(0, 0, 0, 0);
    const from = Math.min(monthStart.getTime() - 86400000, ...vs.map((v) => vpLeaseInfo(this._hass, v, now)?.start).filter(Number.isFinite));
    const mileages = vs.map((v) => v.ent.mileage).filter(Boolean);
    const stats = mileages.length
      ? this._hass
          .callWS({ type: "recorder/statistics_during_period", start_time: new Date(from - 31 * 86400000).toISOString(), period: "month", statistic_ids: mileages, types: ["state"], units: { distance: "km" } })
          .catch(() => ({}))
      : Promise.resolve({});
    const [miles, cons, price, st] = await Promise.all([ask(this._hideTrips() ? [] : mileages, 8), ask(vs.map((v) => v.consumption?.average).filter(Boolean), 56), ask(prices, 30), stats]);
    this._history = { ...miles, ...cons, ...price };
    this._stats = st || {};
    this._sig = null;
    this._render();
  }

  _ctx() {
    return {
      hass: this._hass,
      lang: this._lang(),
      t: (k, vars) => this._t(k, vars),
      settings: {
        ...this._settings,
        ...(this._draft?.low_range != null ? { low_range: this._draft.low_range } : {}),
        ...(this._draft?.location_admins_only != null ? { location_admins_only: this._draft.location_admins_only } : {}),
        ...(this._draft?.trips_admins_only != null ? { trips_admins_only: this._draft.trips_admins_only } : {}),
        ...(this._draft?.phone_header ? { phone_header: this._draft.phone_header } : {}),
      },
      hideTrips: this._hideTrips(),
      vehicles: this._vehicles(),
      history: this._history,
      night: !!this._hass?.themes?.darkMode,
      now: Date.now(),
      uid: this._uid,
      pressed: this._pressed,
      saveState: this._saveState,
      stats: this._stats || {},
      period: this._period || 0,
      base: this._base || "ha",
      cveh: this._cveh,
      metric: this._metric,
      fuel: this._fuel,
      mapFuel: this._mapFuel || "all",
      fuelBase: this._fuelBase || "ha",
      stationsMap: this._stationsMap || {},
    };
  }

  connectedCallback() {
    this._subscribe();
    if (!this._fold && this.shadowRoot?.querySelector?.(".banner")) {
      this._attachFold();
      this._render();
    }
  }

  disconnectedCallback() {
    this._unsub?.then((unsub) => unsub()).catch(() => {});
    this._unsub = null;
    clearTimeout(this._holdTimer);
    this._map?.remove();
    this._map = null;
    this._stationsMap?.remove();
    this._stationsMap = null;
    this._fold?.detach();
    this._fold = null;
  }

  /**
   * The top bar folds on scroll into one sticky bar with the tabs as icon pills, as on the other ha-* panels (see
   * vpPanelFold). Attached again when the page is rewritten (another tab), folded straight away if it was.
   */
  _attachFold(folded = false) {
    this._fold?.detach();
    this._fold = vpPanelFold(this, {
      top: ".banner",
      tabs: ".tabs",
      tab: ".tab",
      key: (b) => b.dataset.tab,
      icons: {
        overview: "mdi:view-dashboard-outline",
        map: "mdi:map", charging: "mdi:ev-station", garage: "mdi:garage",
        trips: "mdi:map-marker-path",
        consumption: "mdi:chart-line",
        fuel: "mdi:gas-station",
        maintenance: "mdi:wrench-outline",
        lease: "mdi:file-document-outline",
        settings: "mdi:cog",
      },
      name: ".banner .htitle",
      sub: ".banner .hsub",
      icon: ".banner .hicon",
      status: ".banner .pill",
      accent: "var(--vp-accent)",
      // The car icon is outlined (stroke): no fill in the folded bar
      css: '.pf-ic svg[fill="none"] { fill:none; }',
      folded,
      menu: () => ({ hass: this._hass, narrow: this._narrow, show: true }),
    });
  }

  /** The tabs shown: Lease only when a car has a contract, Trips unless they are for administrators only… */
  _tabs(ctx) {
    const lease = ctx.vehicles.some((v) => vpLeaseInfo(this._hass, v, ctx.now));
    const visible = { lease, trips: !ctx.hideTrips, map: ctx.vehicles.some(v=>v.ent?.location), garage: ctx.vehicles.some(vpHasGarage), charging: ctx.vehicles.some(vpIsEV) };
    return VP_TABS.filter(k=>visible[k]!==false);
  }

  _render() {
    if (!this.shadowRoot || !this._hass || !this._settings) return;
    // A dialog with fields stays as it is while it is open, so that what is typed in it is kept
    if (this._dialog?.fields && this._sig && this.shadowRoot.querySelector?.(".dialog")) return;
    const ctx = this._ctx();
    const tabs = this._tabs(ctx);
    const tab = tabs.includes(this._tab()) ? this._tab() : "overview";
    // The Settings tab is drawn again only when its tab, draft or vehicles change (not on every state), so that a
    // field being typed in keeps its focus.
    let body;
    if (tab === "settings" && this._settingsHtml && this._lastTab === "settings" && !this._settingsDirty) body = this._settingsHtml;
    else body = this._body(ctx, tab);
    if (tab === "settings") {
      this._settingsHtml = body;
      this._settingsDirty = false;
    }
    const html = this._frame(ctx, tabs, tab, body);
    if (html !== this._sig) {
      this._sig = html;
      const banner = this.shadowRoot.querySelector?.(".banner");
      const inPlace = Boolean(banner) && this._lastTab === tab;
      this._lastTab = tab;
      if (inPlace) {
        const page = document.createElement("template");
        page.innerHTML = html;
        vpMorph(this.shadowRoot, page.content);
        if (!this._fold) this._attachFold();
      } else {
        const folded = Boolean(this.hasAttribute?.("pf-folded"));
        this.shadowRoot.innerHTML = html;
        const nav=this.shadowRoot.querySelector?.(".tabs");
        const active=nav?.querySelector(".active");
        if(active && nav.scrollWidth>nav.clientWidth)nav.scrollLeft=active.offsetLeft-nav.offsetLeft-(nav.clientWidth-active.offsetWidth)/2;
        this._attachFold(folded);
      }
      this._menu();
      const dialog = this.shadowRoot.querySelector?.(".dialog");
      if (dialog && !dialog.contains(this.shadowRoot.activeElement)) dialog.querySelector("[data-autofocus]")?.focus();
    }
    if (this._map || this.shadowRoot.querySelector?.(".vp-map:not(.stations)")) (this._map ||= new VpCarMap(this)).show(ctx);
    if (this._stationsMap || this.shadowRoot.querySelector?.(".vp-map.stations")) (this._stationsMap ||= new VpStationsMap(this)).show(ctx);
  }

  _body(ctx, tab) {
    if (!ctx.vehicles.length && tab !== "settings") return `<div class="c"><div class="note">${vpEsc(this._t("no_vehicle"))}</div></div>`;
    return VP_VIEWS[tab](ctx);
  }

  _frame(ctx, tabs, tab, body) {
    const nav = tabs.map((k) => `<button class="tab ${k === tab ? "active" : ""}" data-tab="${k}" role="tab" aria-selected="${k === tab}">${vpEsc(this._t(`tab_${k}`))}</button>`).join("");
    this._phone?.();
    return `<style>${VP_STYLE}${VP_HEADER_STYLE}${VP_EXTRA_STYLE}${VP_PHONE_CSS}</style>
      ${vpHeader(ctx, tab)}
      <nav class="tabs" role="tablist">${nav}</nav>
      <main>${body}</main>${this._dialogHtml()}`;
  }

  /** The dialog asked before an action: a question, or a small form (refuel, service). */
  _dialogHtml() {
    const d = this._dialog;
    if (!d) return "";
    const fields = (d.fields || [])
      .map(
        (f, i) =>
          `<label class="f">${vpEsc(this._t(f.label))}<input type="number" min="0" step="any" inputmode="decimal" name="${vpEsc(f.name)}" value="${vpEsc(f.value ?? "")}" ${i === 0 ? "data-autofocus" : ""}></label>`,
      )
      .join("");
    return `<div class="scrim" data-act="cancel"></div><div class="dialog" role="dialog" aria-modal="true" aria-label="${vpEsc(d.title || d.text)}">
      ${d.title ? `<b>${vpEsc(d.title)}</b>` : ""}${d.text ? `<div class="s">${vpEsc(d.text)}</div>` : ""}
      ${fields ? `<div class="form">${fields}</div>` : ""}${d.error ? `<div class="s err">${vpEsc(this._t(d.error))}</div>` : ""}
      <div class="acts end"><button class="btn" data-act="cancel">${vpEsc(this._t("cancel"))}</button><button class="btn ${d.danger ? "err" : "accent"}" data-act="ok" ${fields ? "" : "data-autofocus"}>${vpEsc(this._t(d.ok || "confirm"))}</button></div></div>`;
  }

  _onClick(ev) {
    const path = ev.composedPath();
    const el = path.find((n) => n?.dataset && (n.dataset.period || n.dataset.base || n.dataset.tab || n.dataset.act || n.dataset.save !== undefined || n.dataset.cveh || n.dataset.metric || n.dataset.fuel || n.dataset.mfuel || n.dataset.stop !== undefined));
    if (!el || el.dataset.stop !== undefined) return;
    if (el.dataset.period) return this._set("_period",Number(el.dataset.period));
    if (el.dataset.base) return this._set("_base",el.dataset.base);
    if (el.dataset.tab) return this._go(el.dataset.tab);
    if (el.dataset.save !== undefined) return this._save();
    if (el.dataset.cveh) return this._set("_cveh", el.dataset.cveh);
    if (el.dataset.metric) return this._set("_metric", el.dataset.metric);
    if (el.dataset.mfuel) return this._set("_mapFuel", el.dataset.mfuel);
    if (el.dataset.fuel) {
      this._set("_fuel", el.dataset.fuel);
      this._historyAt = 0;
      return this._fetchHistory();
    }
    return this._act(el);
  }

  _set(key, value) {
    this[key] = value;
    this._sig = null;
    this._render();
  }

  _vehicle(id) {
    return this._vehicles().find((v) => v.id === id);
  }

  /** An action of a button: asked first in the panel, then run. */
  _act(el) {
    const { act, id, v: vid, label, o } = el.dataset;
    const t = (k, vars) => this._t(k, vars);
    const v = vid ? this._vehicle(vid) : null;
    const call = (domain, service, data) => () => this._hass.callService(domain, service, data);
    if (act === "gesture" && v) {
      if (this._held) { this._held=false; return; }
      return vpRunExtra(this,v,v.cfg.tap);
    }
    if (act === "more" && id) {
      this._map?.exitFullscreen();
      return this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
    }
    if (act === "extra" && v) return vpRunExtra(this,v,id,o);
    if (["csv", "archive", "rebuild", "charge", "refuel"].includes(act)) {
      const current = vpCard(this._hass, v);
      if (!current || (act !== "csv" && !current.entry_id)) return;
    }
    if (act === "csv" && v) {
      const file=new Blob(["\ufeff",vpCSV(this._ctx(),vpCard(this._hass,v))],{type:"text/csv;charset=utf-8"});
      const a=document.createElement("a");
      a.href=URL.createObjectURL(file);
      a.download=v.name+".csv";
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),1000);
      return;
    }
    if (act === "archive" && v && this._hass.user?.is_admin) {
      const card=vpCard(this._hass,v);
      const path=`exports/vehicle-${Date.now()}.csv`;
      return this._open({text:`${t("s_archive")} · ${v.name} → /config/${path} ?`,run:call("vehicle_consumption","export",{config_entry_id:card.entry_id,path})});
    }
    if (act === "rebuild" && v && this._hass.user?.is_admin) {
      const card=vpCard(this._hass,v);
      return this._open({text:t("s_history")+" · "+v.name+" ?",run:call("vehicle_consumption","import_history",{config_entry_id:card.entry_id,days:365})});
    }
    if (act === "cancel") return this._close();
    if (act === "ok") return this._confirm();
    if (act === "press") return this._open({ text: t("ask_press", { name: label, car: v?.name || "" }), run: () => this._press(id) });
    if (act === "lock") return this._open({ text: t("ask_lock", { car: v?.name || "" }), ok: "lock", run: call("lock", "lock", { entity_id: id }) });
    if (act === "unlock") return this._open({ text: t("ask_unlock", { car: v?.name || "" }), ok: "unlock", danger: true, run: call("lock", "unlock", { entity_id: id }) });
    if (act === "done") return this._open({ text: t("ask_done", { name: label }), ok: "done", run: call("maintenance", "done", { item: id }) });
    if (act === "toggle") return this._open({ text: t("ask_toggle", { name: label }), run: call("switch", "toggle", { entity_id: id }) });
    if (act === "select") return this._open({text:vpName(this._hass,id)+" → "+o+" ?",run:call("select","select_option",{entity_id:id,option:o})});
    if (act === "number") {
      const s = this._hass.states[id];
      if (vpNum(s) == null) return;
      const step = Number(s?.attributes?.step) || 1;
      const next = Math.min(Number(s?.attributes?.max ?? Infinity), Math.max(Number(s?.attributes?.min ?? -Infinity), vpNum(s) + Number(o) * step));
      return this._open({text:vpName(this._hass,id)+" → "+next+" ?",run:call("number","set_value",{entity_id:id,value:next})});
    }
    if (["charge","refuel"].includes(act) && v) {
      const card = vpCard(this._hass, v);
      const charge = act === "charge";
      const mileage = vpKm(this._hass.states[v.ent.mileage]);
      return this._open({
        title: t(charge ? "log_charge" : "log_refuel"),
        text: v.name,
        ok: "save",
        fields: [
          { name: "amount", label: charge ? "f_energy" : "f_liters" },
          { name: "cost", label: "f_cost" },
          { name: "price", label: "f_price", value: charge ? card?.electricity_price : card?.fuel_price },
          { name: "odometer", label: "f_odometer", value: mileage != null ? Math.round(mileage) : "" },
        ],
        run: (f) => {
          if (!(f.amount > 0)) throw new Error("need_amount");
          const data = { config_entry_id: card.entry_id, [charge ? "energy" : "liters"]: f.amount };
          for (const k of ["cost", "price", "odometer"]) if (f[k] != null) data[k] = f[k];
          return this._hass.callService("vehicle_consumption", charge ? "add_charge" : "add_refuel", data);
        },
      });
    }
    if (act === "log" && v) {
      const card = vpCard(this._hass, v);
      const service = vpService(this._hass, v);
      const mileage = vpKm(this._hass.states[v.ent.mileage]);
      return this._open({
        title: t("log_service"),
        text: v.name,
        ok: "save",
        fields: [
          { name: "odometer", label: "f_odometer", value: mileage != null ? Math.round(mileage) : "" },
          { name: "interval", label: "f_interval", value: service?.interval ?? "" },
        ],
        run: (f) => {
          if (!card?.entry_id) throw new Error("save_failed");
          const data = { config_entry_id: card.entry_id };
          if (f.odometer != null) data.odometer = f.odometer;
          if (f.interval != null) data.interval = f.interval;
          return this._hass.callService("vehicle_consumption", "log_service", data);
        },
      });
    }
  }

  _open(dialog) {
    this._dialog = dialog;
    this._sig = null;
    this._render();
  }

  _close() {
    this._dialog = null;
    this._sig = null;
    this._render();
  }

  /** The dialog's fields as numbers (empty ones left out), then its action; an error keeps it open. */
  async _confirm() {
    const d = this._dialog;
    if (!d || d.busy) return;
    const values = {};
    for (const f of d.fields || []) {
      const input = this.shadowRoot.querySelector?.(`.dialog input[name="${f.name}"]`);
      const raw = input ? input.value : f.value;
      f.value = raw;
      const n = raw === "" || raw == null ? null : Number(String(raw).replace(",", "."));
      if (n != null && Number.isFinite(n)) values[f.name] = n;
    }
    d.busy = true;
    try {
      await d.run(values);
      this._dialog = null;
    } catch (err) {
      d.error = err?.message === "need_amount" ? "need_amount" : "action_failed";
      d.busy = false;
    }
    this._sig = null;
    this._render();
  }

  _go(tab) {
    const base = this._panel?.url_path || "vehicles";
    const path = `/${base}${tab === "overview" ? "" : `/${tab}`}`;
    history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    this._route = { path: tab === "overview" ? "" : `/${tab}` };
    this._settingsDirty = true;
    this._render();
  }

  async _press(id) {
    await this._hass.callService("button", "press", { entity_id: id });
    this._pressed = id;
    clearTimeout(this._pressTimer);
    this._pressTimer = setTimeout(() => {
      this._pressed = null;
      this._sig = null;
      this._render();
    }, 2500);
  }

  _onInput(ev) {
    const el = ev.composedPath()[0];
    if (!el?.dataset || el.closest?.(".dialog")) return;
    if (el.dataset.fbase !== undefined) {
      if (ev.type === "change") this._set("_fuelBase", el.value);
      return;
    }
    this._draft ||= { vehicles: {} };
    if (el.dataset.g === "low_range") this._draft.low_range = el.value === "" ? null : Number(el.value);
    else if (el.dataset.g === "location_admins_only") this._draft.location_admins_only = el.checked === true;
    else if (el.dataset.g === "trips_admins_only") this._draft.trips_admins_only = el.checked === true;
    else if (el.dataset.g === "phone_header") this._draft.phone_header = el.value;
    else if (el.dataset.v && el.dataset.k) {
      const v = (this._draft.vehicles[el.dataset.v] ||= {});
      v[el.dataset.k] = el.type === "checkbox" ? (el.checked ? "1" : "") : el.value;
    }
    this._saveState = null;
  }

  /** The draft merged into the settings and sent; the panel follows the saved settings. */
  async _save() {
    const vehicles = (this._settings.vehicles || []).map((cfg) => {
      const merged = { ...cfg, ...(this._draft?.vehicles?.[cfg.device_id] || {}) };
      for (const k of Object.keys(merged)) if (merged[k] === "") delete merged[k];
      return merged;
    });
    const msg = { type: "vehicle_panel/update_settings", vehicles };
    if (this._draft?.low_range != null && Number.isFinite(this._draft.low_range)) msg.low_range = Math.round(this._draft.low_range);
    if (typeof this._draft?.location_admins_only === "boolean") msg.location_admins_only = this._draft.location_admins_only;
    if (typeof this._draft?.trips_admins_only === "boolean") msg.trips_admins_only = this._draft.trips_admins_only;
    if (this._draft?.phone_header) msg.phone_header = this._draft.phone_header;
    try {
      const res = await this._hass.callWS(msg);
      if (!res?.ok) throw new Error(res?.error || "failed");
      this._settings = res.settings;
      this._draft = null;
      this._saveState = "saved";
    } catch {
      this._saveState = "save_failed";
    }
    this._settingsDirty = true;
    // Drawn afresh, so that the fields show what was saved rather than what was typed
    this._lastTab = this._sig = null;
    this._historyAt = 0;
    this._fetchHistory();
    this._render();
  }
}

const VEHICLE_PANEL_LOADED = VEHICLE_PANEL_VERSION;
// Home Assistant paints the custom panel's wrapper (ha-panel-custom) with the page color, as an inline style: make it
// transparent, and drop the panel's own page tint while the theme paints a page background behind every page
// (ha-panel-background), so that background shows behind the panel.
{
  const followThemeBackground = (el) =>
    el.toggleAttribute("theme-background", getComputedStyle(el).getPropertyValue("--ha-panel-background").trim() !== "");
  const connected = VehiclePanel.prototype.connectedCallback;
  VehiclePanel.prototype.connectedCallback = function (...args) {
    const wrapper = this.parentElement;
    if (wrapper?.localName === "ha-panel-custom") wrapper.style.backgroundColor = "transparent";
    followThemeBackground(this);
    return connected?.apply(this, args);
  };
  const hass = Object.getOwnPropertyDescriptor(VehiclePanel.prototype, "hass");
  Object.defineProperty(VehiclePanel.prototype, "hass", {
    ...hass,
    set(value) {
      hass.set.call(this, value);
      if (value?.themes !== this._themesSeen) {
        this._themesSeen = value?.themes;
        followThemeBackground(this);
      }
    },
  });
}
vpPhoneWatch(VehiclePanel, (panel) => panel._settings?.phone_header);
if (!customElements.get("vehicle-panel")) customElements.define("vehicle-panel", VehiclePanel);
