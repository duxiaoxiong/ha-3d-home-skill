/*!
The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

BSD 3-Clause License

Copyright (c) 2017 Google LLC. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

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
var zx=Object.defineProperty;var Hx=(un,rn,ti)=>rn in un?zx(un,rn,{enumerable:!0,configurable:!0,writable:!0,value:ti}):un[rn]=ti;var gt=(un,rn,ti)=>Hx(un,typeof rn!="symbol"?rn+"":rn,ti);(function(){"use strict";const un=globalThis,rn=un.ShadowRoot&&(un.ShadyCSS===void 0||un.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ti=Symbol(),qo=new WeakMap;let yh=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==ti)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(rn&&t===void 0){const n=e!==void 0&&e.length===1;n&&(t=qo.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&qo.set(e,t))}return t}toString(){return this.cssText}};const ha=i=>new yh(typeof i=="string"?i:i+"",void 0,ti),Mh=(i,t)=>{if(rn)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const e of t){const n=document.createElement("style"),s=un.litNonce;s!==void 0&&n.setAttribute("nonce",s),n.textContent=e.cssText,i.appendChild(n)}},Yo=rn?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(const n of t.cssRules)e+=n.cssText;return ha(e)})(i):i;const{is:wh,defineProperty:Sh,getOwnPropertyDescriptor:Eh,getOwnPropertyNames:Th,getOwnPropertySymbols:Ah,getPrototypeOf:Rh}=Object,Un=globalThis,jo=Un.trustedTypes,Ch=jo?jo.emptyScript:"",Ph=Un.reactiveElementPolyfillSupport,xs=(i,t)=>i,ua={toAttribute(i,t){switch(t){case Boolean:i=i?Ch:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},Zo=(i,t)=>!wh(i,t),Ko={attribute:!0,type:String,converter:ua,reflect:!1,useDefault:!1,hasChanged:Zo};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),Un.litPropertyMetadata??(Un.litPropertyMetadata=new WeakMap);let Ei=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Ko){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const n=Symbol(),s=this.getPropertyDescriptor(t,n,e);s!==void 0&&Sh(this.prototype,t,s)}}static getPropertyDescriptor(t,e,n){const{get:s,set:r}=Eh(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:s,set(a){const o=s?.call(this);r?.call(this,a),this.requestUpdate(t,o,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ko}static _$Ei(){if(this.hasOwnProperty(xs("elementProperties")))return;const t=Rh(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(xs("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(xs("properties"))){const e=this.properties,n=[...Th(e),...Ah(e)];for(const s of n)this.createProperty(s,e[s])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[n,s]of e)this.elementProperties.set(n,s)}this._$Eh=new Map;for(const[e,n]of this.elementProperties){const s=this._$Eu(e,n);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const n=new Set(t.flat(1/0).reverse());for(const s of n)e.unshift(Yo(s))}else t!==void 0&&e.push(Yo(t));return e}static _$Eu(t,e){const n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Mh(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){const n=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,n);if(s!==void 0&&n.reflect===!0){const r=(n.converter?.toAttribute!==void 0?n.converter:ua).toAttribute(e,n.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){const n=this.constructor,s=n._$Eh.get(t);if(s!==void 0&&this._$Em!==s){const r=n.getPropertyOptions(s),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:ua;this._$Em=s;const o=a.fromAttribute(e,r.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,n,s=!1,r){if(t!==void 0){const a=this.constructor;if(s===!1&&(r=this[t]),n??(n=a.getPropertyOptions(t)),!((n.hasChanged??Zo)(r,e)||n.useDefault&&n.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:s,wrapped:r},a){n&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,a??e??this[t]),r!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}const n=this.constructor.elementProperties;if(n.size>0)for(const[s,r]of n){const{wrapped:a}=r,o=this[s];a!==!0||this._$AL.has(s)||o===void 0||this.C(s,void 0,r,o)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};Ei.elementStyles=[],Ei.shadowRootOptions={mode:"open"},Ei[xs("elementProperties")]=new Map,Ei[xs("finalized")]=new Map,Ph?.({ReactiveElement:Ei}),(Un.reactiveElementVersions??(Un.reactiveElementVersions=[])).push("2.1.2");const bs=globalThis,Jo=i=>i,ar=bs.trustedTypes,Qo=ar?ar.createPolicy("lit-html",{createHTML:i=>i}):void 0,tl="$lit$",Dn=`lit$${Math.random().toFixed(9).slice(2)}$`,el="?"+Dn,Lh=`<${el}>`,ei=document,_s=()=>ei.createComment(""),ys=i=>i===null||typeof i!="object"&&typeof i!="function",fa=Array.isArray,kh=i=>fa(i)||typeof i?.[Symbol.iterator]=="function",pa=`[ 	
\f\r]`,Ms=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,nl=/-->/g,il=/>/g,ni=RegExp(`>|${pa}(?:([^\\s"'>=/]+)(${pa}*=${pa}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),sl=/'/g,rl=/"/g,al=/^(?:script|style|textarea|title)$/i,ol=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),I=ol(1),qt=ol(2),an=Symbol.for("lit-noChange"),Z=Symbol.for("lit-nothing"),ll=new WeakMap,ii=ei.createTreeWalker(ei,129);function cl(i,t){if(!fa(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qo!==void 0?Qo.createHTML(t):t}const Ih=(i,t)=>{const e=i.length-1,n=[];let s,r=t===2?"<svg>":t===3?"<math>":"",a=Ms;for(let o=0;o<e;o++){const l=i[o];let d,c,h=-1,u=0;for(;u<l.length&&(a.lastIndex=u,c=a.exec(l),c!==null);)u=a.lastIndex,a===Ms?c[1]==="!--"?a=nl:c[1]!==void 0?a=il:c[2]!==void 0?(al.test(c[2])&&(s=RegExp("</"+c[2],"g")),a=ni):c[3]!==void 0&&(a=ni):a===ni?c[0]===">"?(a=s??Ms,h=-1):c[1]===void 0?h=-2:(h=a.lastIndex-c[2].length,d=c[1],a=c[3]===void 0?ni:c[3]==='"'?rl:sl):a===rl||a===sl?a=ni:a===nl||a===il?a=Ms:(a=ni,s=void 0);const f=a===ni&&i[o+1].startsWith("/>")?" ":"";r+=a===Ms?l+Lh:h>=0?(n.push(d),l.slice(0,h)+tl+l.slice(h)+Dn+f):l+Dn+(h===-2?o:f)}return[cl(i,r+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]};class ws{constructor({strings:t,_$litType$:e},n){let s;this.parts=[];let r=0,a=0;const o=t.length-1,l=this.parts,[d,c]=Ih(t,e);if(this.el=ws.createElement(d,n),ii.currentNode=this.el.content,e===2||e===3){const h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(s=ii.nextNode())!==null&&l.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(const h of s.getAttributeNames())if(h.endsWith(tl)){const u=c[a++],f=s.getAttribute(h).split(Dn),g=/([.?@])?(.*)/.exec(u);l.push({type:1,index:r,name:g[2],strings:f,ctor:g[1]==="."?Dh:g[1]==="?"?Nh:g[1]==="@"?$h:or}),s.removeAttribute(h)}else h.startsWith(Dn)&&(l.push({type:6,index:r}),s.removeAttribute(h));if(al.test(s.tagName)){const h=s.textContent.split(Dn),u=h.length-1;if(u>0){s.textContent=ar?ar.emptyScript:"";for(let f=0;f<u;f++)s.append(h[f],_s()),ii.nextNode(),l.push({type:2,index:++r});s.append(h[u],_s())}}}else if(s.nodeType===8)if(s.data===el)l.push({type:2,index:r});else{let h=-1;for(;(h=s.data.indexOf(Dn,h+1))!==-1;)l.push({type:7,index:r}),h+=Dn.length-1}r++}}static createElement(t,e){const n=ei.createElement("template");return n.innerHTML=t,n}}function Ti(i,t,e=i,n){if(t===an)return t;let s=n!==void 0?e._$Co?.[n]:e._$Cl;const r=ys(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(i),s._$AT(i,e,n)),n!==void 0?(e._$Co??(e._$Co=[]))[n]=s:e._$Cl=s),s!==void 0&&(t=Ti(i,s._$AS(i,t.values),s,n)),t}class Uh{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:n}=this._$AD,s=(t?.creationScope??ei).importNode(e,!0);ii.currentNode=s;let r=ii.nextNode(),a=0,o=0,l=n[0];for(;l!==void 0;){if(a===l.index){let d;l.type===2?d=new Ai(r,r.nextSibling,this,t):l.type===1?d=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(d=new Oh(r,this,t)),this._$AV.push(d),l=n[++o]}a!==l?.index&&(r=ii.nextNode(),a++)}return ii.currentNode=ei,s}p(t){let e=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}}class Ai{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,s){this.type=2,this._$AH=Z,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Ti(this,t,e),ys(t)?t===Z||t==null||t===""?(this._$AH!==Z&&this._$AR(),this._$AH=Z):t!==this._$AH&&t!==an&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):kh(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Z&&ys(this._$AH)?this._$AA.nextSibling.data=t:this.T(ei.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:n}=t,s=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=ws.createElement(cl(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===s)this._$AH.p(e);else{const r=new Uh(s,this),a=r.u(this.options);r.p(e),this.T(a),this._$AH=r}}_$AC(t){let e=ll.get(t.strings);return e===void 0&&ll.set(t.strings,e=new ws(t)),e}k(t){fa(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let n,s=0;for(const r of t)s===e.length?e.push(n=new Ai(this.O(_s()),this.O(_s()),this,this.options)):n=e[s],n._$AI(r),s++;s<e.length&&(this._$AR(n&&n._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const n=Jo(t).nextSibling;Jo(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}class or{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,s,r){this.type=1,this._$AH=Z,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Z}_$AI(t,e=this,n,s){const r=this.strings;let a=!1;if(r===void 0)t=Ti(this,t,e,0),a=!ys(t)||t!==this._$AH&&t!==an,a&&(this._$AH=t);else{const o=t;let l,d;for(t=r[0],l=0;l<r.length-1;l++)d=Ti(this,o[n+l],e,l),d===an&&(d=this._$AH[l]),a||(a=!ys(d)||d!==this._$AH[l]),d===Z?t=Z:t!==Z&&(t+=(d??"")+r[l+1]),this._$AH[l]=d}a&&!s&&this.j(t)}j(t){t===Z?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class Dh extends or{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Z?void 0:t}}class Nh extends or{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Z)}}class $h extends or{constructor(t,e,n,s,r){super(t,e,n,s,r),this.type=5}_$AI(t,e=this){if((t=Ti(this,t,e,0)??Z)===an)return;const n=this._$AH,s=t===Z&&n!==Z||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,r=t!==Z&&(n===Z||s);s&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}let Oh=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){Ti(this,t)}};const Fh={I:Ai},Bh=bs.litHtmlPolyfillSupport;Bh?.(ws,Ai),(bs.litHtmlVersions??(bs.litHtmlVersions=[])).push("3.3.3");const zh=(i,t,e)=>{const n=e?.renderBefore??t;let s=n._$litPart$;if(s===void 0){const r=e?.renderBefore??null;n._$litPart$=s=new Ai(t.insertBefore(_s(),r),r,void 0,e??{})}return s._$AI(i),s};const Ss=globalThis;let Es=class extends Ei{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;const t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=zh(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return an}};Es._$litElement$=!0,Es.finalized=!0,Ss.litElementHydrateSupport?.({LitElement:Es});const Hh=Ss.litElementPolyfillSupport;Hh?.({LitElement:Es}),(Ss.litElementVersions??(Ss.litElementVersions=[])).push("4.2.2");const si={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},ma=i=>(...t)=>({_$litDirective$:i,values:t});let ga=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const{I:Vh}=Fh,dl=i=>i,Gh=i=>i.strings===void 0,hl=()=>document.createComment(""),Ts=(i,t,e)=>{const n=i._$AA.parentNode,s=t===void 0?i._$AB:t._$AA;if(e===void 0){const r=n.insertBefore(hl(),s),a=n.insertBefore(hl(),s);e=new Vh(r,a,i,i.options)}else{const r=e._$AB.nextSibling,a=e._$AM,o=a!==i;if(o){let l;e._$AQ?.(i),e._$AM=i,e._$AP!==void 0&&(l=i._$AU)!==a._$AU&&e._$AP(l)}if(r!==s||o){let l=e._$AA;for(;l!==r;){const d=dl(l).nextSibling;dl(n).insertBefore(l,s),l=d}}}return e},ri=(i,t,e=i)=>(i._$AI(t,e),i),Wh={},va=(i,t=Wh)=>i._$AH=t,Xh=i=>i._$AH,xa=i=>{i._$AR(),i._$AA.remove()};const ul=(i,t,e)=>{const n=new Map;for(let s=t;s<=e;s++)n.set(i[s],s);return n},fl=ma(class extends ga{constructor(i){if(super(i),i.type!==si.CHILD)throw Error("repeat() can only be used in text expressions")}dt(i,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);const s=[],r=[];let a=0;for(const o of i)s[a]=n?n(o,a):a,r[a]=e(o,a),a++;return{values:r,keys:s}}render(i,t,e){return this.dt(i,t,e).values}update(i,[t,e,n]){const s=Xh(i),{values:r,keys:a}=this.dt(t,e,n);if(!Array.isArray(s))return this.ut=a,r;const o=this.ut??(this.ut=[]),l=[];let d,c,h=0,u=s.length-1,f=0,g=r.length-1;for(;h<=u&&f<=g;)if(s[h]===null)h++;else if(s[u]===null)u--;else if(o[h]===a[f])l[f]=ri(s[h],r[f]),h++,f++;else if(o[u]===a[g])l[g]=ri(s[u],r[g]),u--,g--;else if(o[h]===a[g])l[g]=ri(s[h],r[g]),Ts(i,l[g+1],s[h]),h++,g--;else if(o[u]===a[f])l[f]=ri(s[u],r[f]),Ts(i,s[h],s[u]),u--,f++;else if(d===void 0&&(d=ul(a,f,g),c=ul(o,h,u)),d.has(o[h]))if(d.has(o[u])){const v=c.get(a[f]),m=v!==void 0?s[v]:null;if(m===null){const p=Ts(i,s[h]);ri(p,r[f]),l[f]=p}else l[f]=ri(m,r[f]),Ts(i,s[h],m),s[v]=null;f++}else xa(s[u]),u--;else xa(s[h]),h++;for(;f<=g;){const v=Ts(i,l[g+1]);ri(v,r[f]),l[f++]=v}for(;h<=u;){const v=s[h++];v!==null&&xa(v)}return this.ut=a,va(i,l),an}});const pl=ma(class extends ga{constructor(){super(...arguments),this.key=Z}render(i,t){return this.key=i,t}update(i,[t,e]){return t!==this.key&&(va(i),this.key=t),e}});const lr=ma(class extends ga{constructor(i){if(super(i),i.type!==si.PROPERTY&&i.type!==si.ATTRIBUTE&&i.type!==si.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Gh(i))throw Error("`live` bindings can only contain a single expression")}render(i){return i}update(i,[t]){if(t===an||t===Z)return t;const e=i.element,n=i.name;if(i.type===si.PROPERTY){if(t===e[n])return an}else if(i.type===si.BOOLEAN_ATTRIBUTE){if(!!t===e.hasAttribute(n))return an}else if(i.type===si.ATTRIBUTE&&e.getAttribute(n)===t+"")return an;return va(i),t}}),qh=':host{display:block;font:14px/1.45 -apple-system,BlinkMacSystemFont,PingFang SC,Microsoft YaHei,sans-serif}*{box-sizing:border-box}main{--ink:#203b36;--muted:#4d6861;--green:#176854;--soft:#21765919;--tone:#15614b;--glass:linear-gradient(135deg,rgba(255,255,255,.78),rgba(252,254,249,.54));--rim:#ffffffce;--line:#344c4520;--field:#ffffff78;--item:#ffffff4d;--shadow:0 8px 32px #23322a10,0 2px 6px #33413709,inset 0 1px 1px #ffffff63;--ease:cubic-bezier(.16,.85,.25,1);--pad:clamp(14px,2vw,28px);position:relative;height:calc(100dvh - 106px);min-height:470px;isolation:isolate;color:var(--ink);overflow:hidden;container-type:inline-size;border-radius:23px;background:radial-gradient(ellipse at 80% 8%,#f9e9d9,transparent 53%),radial-gradient(ellipse at 12% 100%,#c3dbd3,transparent 55%),linear-gradient(140deg,#f5f4ea,#d9e4df 80%,#cddad7);transition:color .36s}main.immersive{position:fixed;inset:0;z-index:7;border-radius:0;width:100%;height:100%;min-height:0}main:before{content:"";position:absolute;inset:0;opacity:0;pointer-events:none;z-index:-1;transition:opacity .48s ease;background:radial-gradient(ellipse at 84% 5%,#3c414d,transparent 56%),radial-gradient(ellipse at 4% 100%,#1f494c,transparent 62%),linear-gradient(152deg,#111e2a,#20283d 70%,#111b24)}main.night{--ink:#f5f8f4;--muted:#c2d1d6;--green:#b3efd9;--soft:#91e7da25;--tone:#d7ffec;--field-ink:#163b36;--glass:linear-gradient(135deg,rgba(56,76,90,.8),rgba(35,44,65,.7));--rim:#ffffff29;--line:#d1f8ff22;--field:#ffffff16;--item:#ffffff0e;--shadow:0 14px 36px #060a171e,inset 0 1px 1px #ffffff0e }main.night:before{opacity:1}button,select{font:inherit;color:inherit;border:none;cursor:pointer;white-space:nowrap;touch-action:manipulation}button{background:none;transition:background .17s,color .17s,transform .16s}button:active:not(:disabled){scale:.97}button:disabled,input:disabled{opacity:.43;cursor:default}button:focus-visible,select:focus-visible,input:focus-visible,[tabindex="0"]:focus-visible{outline:3px solid #41a588;outline-offset:2px}button,select,input{-webkit-tap-highlight-color:transparent}figure,h1,h2,p{margin:0}h1,h2{font-size:21px;font-weight:600;letter-spacing:.03em}small,.footer{font-size:12px;color:var(--muted)}svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}header,nav,.row,.bar,.roomRow,.device,.detail,.modes{display:flex;align-items:center}header{position:absolute;inset:var(--pad) var(--pad) auto;justify-content:space-between;gap:6px;pointer-events:none}header>.identity{pointer-events:auto;z-index:9}.identity{min-width:0;display:grid;justify-items:start;align-content:center;text-align:left;padding:0 4px;min-height:44px}.location-title{display:flex;align-items:center;gap:6px;font-size:18px;font-weight:600;letter-spacing:.02em;line-height:1.25}.location-title svg{width:16px;height:16px;stroke-width:2}.identity small{max-width:min(42cqw,320px);overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums;margin-top:2px}nav{gap:2px;flex:none}nav>button,.more-trigger{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;padding:0}nav>button svg,.more-trigger svg{width:22px;height:22px}.more-trigger .glyph{stroke-width:3.5}.more-trigger[aria-expanded=true]{background:var(--field)}.options-wrap{position:relative}.options-dismiss{position:absolute;inset:0;z-index:10}header>nav{pointer-events:auto;z-index:11}#view-options{position:absolute;top:calc(100% + 6px);right:0;width:min(246px,calc(100cqw - 24px));max-height:calc(100dvh - 80px);overflow:auto;overscroll-behavior:contain;background:rgb(var(--fog) / .88);border:1px solid var(--rim);border-radius:16px;-webkit-backdrop-filter:blur(26px) saturate(125%);backdrop-filter:blur(26px) saturate(125%);box-shadow:0 10px 36px #0b302424,0 1px 4px #0b302412;padding:6px;animation:appear .15s ease-out}#view-options :is(label,button){width:100%;display:flex;align-items:center;gap:11px;padding:6px 10px;min-height:44px;text-align:left;font-size:14px;border-radius:8px}#view-options .glyph{color:var(--muted)}#view-options .mi-switch{margin-left:auto}#view-options [aria-checked=true] .mi-switch{background:#207960}#view-options [aria-checked=true] .mi-switch:after{transform:translate(16px)}#view-options .theme-picker{font-size:13px;margin-left:auto;max-width:102px;color:var(--tone);padding:5px 2px;background:none;text-align:right}#view-options .reset-view{border-top:1px solid var(--line);border-radius:0;margin-top:3px}.rooms-heading{margin-right:auto;display:flex;align-items:baseline;gap:8px;font-size:17px}.rooms-heading small{font-weight:450}.close,.power,.collapse-btn,.sheet-toggle{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--field);flex:none}.collapse-btn,.sheet-toggle{font-size:18px;font-weight:600;color:var(--tone)}.bar{gap:3px;padding:3px}.bar button{padding:8px 12px;min-height:40px;font-weight:500;color:var(--muted)}.body,figure,.stage,canvas{position:absolute;inset:0;width:100%;height:100%;min-width:0}.stage{overflow:hidden}canvas{touch-action:none;cursor:grab}canvas:active{cursor:grabbing}.pin-leaders{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}.pin-leaders line{stroke:var(--tone);stroke-opacity:.42;stroke-width:1.4;stroke-dasharray:3 3}.pin-leaders circle{fill:var(--tone);fill-opacity:.65}.bar{position:absolute;bottom:var(--pad);left:50%;transform:translate(-50%);z-index:6}.bar button{padding:9px clamp(13px,2cqw,26px);color:var(--muted)}.bar .on{color:var(--tone);font-weight:700}@keyframes appear{0%{opacity:0}to{opacity:1}}main{--panel-width:clamp(342px,32cqw,432px);--panel-ramp:clamp(100px,12cqw,170px)}.mode-wide.rich-detail{--panel-width:clamp(356px,34cqw,444px)}.mode-landscape-compact{--panel-width:min(304px,46cqw)}aside{position:absolute;inset:0 0 0 auto;width:var(--panel-width);display:flex;flex-direction:column;padding:calc(var(--pad) + 66px) var(--pad) calc(var(--pad) + 58px) 20px;z-index:5;transform:translate(38px);visibility:hidden;transition:transform .3s var(--ease),visibility 0s .3s,height .24s var(--ease)}.expanded aside{transform:none;visibility:visible;transition-delay:0s}aside>:not(.frost),aside .frost:before,aside .frost i,aside .frost:after{opacity:0;transition:opacity .2s}.expanded aside>:not(.frost),.expanded aside .frost:before,.expanded aside .frost i,.expanded aside .frost:after{opacity:1}.row{gap:7px;margin-bottom:6px;flex:none}.room-picker{margin-right:auto;min-width:0;max-width:65%;font-size:19px;font-weight:600;letter-spacing:.02em;padding:6px 3px;background:none;color:var(--ink)}.close{font-size:21px}select{background:var(--field);padding:8px 10px;border-radius:14px}option{background:#fff;color:#243c39}.list{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;min-height:0;flex:1;padding:1px}.caption{font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.08em;padding:12px 5px 5px}.caption-btn{width:100%;display:flex;align-items:center;justify-content:space-between;padding:10px 8px 6px;margin-top:4px;font-size:12.5px;font-weight:600;color:var(--ink);border-radius:12px}.caption-btn:hover{background:var(--field)}.caption-btn small{font-weight:500}.layer-tools,.filter-banner,.lamp-tip{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 0;font-size:12px;margin-bottom:4px}.lamp-tip{color:var(--muted)}.lamp-tip button{padding:6px 3px;font-size:12px;font-weight:600;color:var(--tone)}.empty-note{padding:24px 12px;text-align:center;color:var(--muted);font-size:13px}.roomRow,.device-wrap,.ac{border-bottom:1px solid var(--line);margin:0}.device-wrap{padding:7px 2px}.device{gap:6px;min-height:44px}.detail,.roomRow{flex:1;min-width:0;text-align:left;gap:9px;white-space:normal;padding:5px 0}.detail{min-height:44px}.roomRow{width:100%;padding:10px 1px;min-height:44px}.roomRow b,.detail b{font-weight:550;flex:auto;font-size:14px}.detail small,.roomRow small{max-width:56%;overflow-wrap:anywhere}.device-alert{margin:2px 0 4px;padding:4px 8px;border-radius:10px;font-size:11.5px;font-weight:550;line-height:1.3}.device-alert.notice{background:#f2a63422;color:#9a5d08;border:1px solid #e59d2c4d}.device-alert.urgent{background:#e1544720;color:#b83227;border:1px solid #e1544755}.night .device-alert.notice{background:#f7b95524;color:#ffd58c}.night .device-alert.urgent{background:#ff6b5d2b;color:#ffb4ad}em{font:19px system-ui;color:var(--muted)}.detail span:first-child{display:grid;place-items:center;flex:none;width:33px;height:33px;border-radius:12px;background:var(--field);color:var(--green)}.lit .detail span:first-child{color:#89551f;background:#ffe8bd}input[type=range]{display:block;width:100%;height:32px;appearance:none;margin:0;padding:0;background:transparent;touch-action:pan-y}input[type=range]::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--fill) var(--p),var(--line) var(--p));height:9px;border-radius:12px}input[type=range]::-webkit-slider-thumb{appearance:none;height:22px;width:22px;border-radius:50%;background:#fff;border:2px solid var(--fill);margin-top:-6.5px;box-shadow:0 2px 6px #0002}.ac{background:linear-gradient(125deg,var(--field),var(--soft));padding:6px 12px 13px;color:var(--tone)}.unit{position:relative;text-align:left;padding:8px 2px 0;display:block;width:100%;border-radius:12px}.unit strong{display:block;font-size:38px;font-weight:480;line-height:1.18}.go{position:absolute;right:3px;top:32%;background:var(--field);font-size:13px;border-radius:24px;padding:8px 13px}.modes{flex-wrap:wrap;gap:6px;margin-top:12px}.modes button{font-size:12px;border:1px solid var(--rim);border-radius:12px;padding:9px 10px;background:var(--item)}.footer{margin-top:8px;padding:7px 11px;border-radius:12px;font-size:12px;font-weight:500;flex:none;background:var(--field);color:var(--ink);border:1px solid var(--line)}.footer.ok{background:#27886920;color:var(--tone);border-color:#27886944}.footer.warn{background:#f2a63424;color:#8e5607;border-color:#e59d2c55}.footer.err{background:#e1544720;color:#b83227;border-color:#e1544755}.night .footer.warn{color:#ffd58c}.night .footer.err{color:#ffb4ad}@media(hover:hover){button:not(:disabled):hover{filter:brightness(.95)}}.home-tray{position:absolute;inset:auto 0 0;z-index:4;display:flex;flex-direction:column;gap:6px;padding:12px 16px 62px;max-height:42%}.home-tray.compact{max-height:29%;padding:15px 24px 76px}.tray-head{font-size:12px;font-weight:550;color:var(--muted);padding:5px 6px 1px}.live-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));overflow-y:auto;max-height:128px;overscroll-behavior:contain}.home-tray.compact .live-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.live-card{display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:7px 8px;min-height:64px;text-align:left;min-width:0;white-space:normal}.live-card b{font-size:12.5px;font-weight:600;width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.live-card small{font-size:11px;width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.live-badge{font-size:10px;font-weight:600;line-height:1.2;color:var(--green)}.live-card.notice .live-badge{color:#955608}.live-card.urgent .live-badge{color:#b83227}.night .live-card.notice .live-badge{color:#ffd58c}.night .live-card.urgent .live-badge{color:#ffb4ad}.sheet-handle{touch-action:none;cursor:ns-resize;display:grid;place-items:center;padding:5px 0 9px;margin:-4px 0 2px;flex:none}.sheet-handle span{width:40px;height:4.5px;border-radius:4px;background:var(--muted);opacity:.45}.mode-mobile{--pad:10px}.mode-mobile header{inset:10px 10px auto}.mode-mobile .identity small{font-size:11px;max-width:min(47cqw,180px)}.mode-mobile .location-title{font-size:15px;gap:4px}.mode-mobile .close,.mode-mobile .sheet-toggle{width:36px;height:36px}.mode-mobile .bar{padding:3px;gap:1px}.mode-mobile .bar button{font-size:12px;min-height:36px;padding:6px 9px}.mode-mobile .bar{bottom:10px;width:calc(100% - 20px);max-width:440px}.mode-mobile .bar button{flex:1;padding-inline:4px}.mode-mobile .room-picker{font-size:16px;padding:5px 8px}.mode-mobile .quick{gap:6px}.mode-mobile .quick .device-wrap{padding:6px 8px}.mode-tablet-portrait{--pad:16px}.mode-landscape-compact{--pad:8px}.mode-landscape-compact header{inset:6px 8px auto}.mode-landscape-compact .identity{min-height:36px}.mode-landscape-compact .location-title{font-size:14px}.mode-landscape-compact .identity small{font-size:10px;margin-top:0;max-width:180px}.mode-landscape-compact nav>button,.mode-landscape-compact .more-trigger,.mode-landscape-compact .close{width:38px;height:36px}.mode-landscape-compact .bar{bottom:6px;padding:2px;gap:1px;max-width:calc(100% - 16px)}.mode-landscape-compact .bar button{font-size:12px;min-height:32px;padding:4px 12px}.mode-landscape-compact.expanded:not(.ls-map) .bar{left:calc((100% - var(--panel-width))/2);max-width:calc(100% - var(--panel-width) - 16px)}.mode-landscape-compact aside{padding:52px 12px 9px}.mode-landscape-compact.ls-map aside{transform:translate(60px);visibility:hidden}.mode-landscape-compact .row{margin-bottom:4px;gap:5px}.mode-landscape-compact .room-picker{font-size:14.5px;padding:4px 7px}.mode-landscape-compact .tabs{margin:4px 0 6px}.mode-landscape-compact .tabs button{min-height:30px;font-size:12px}.mode-landscape-compact .quick{gap:5px}.mode-landscape-compact .quick .device-wrap{padding:5px 7px}.mode-landscape-compact .quick .device{min-height:36px}.mode-landscape-compact .quick input{height:24px;margin-top:0}.mode-landscape-compact .mi-hero{padding:9px 11px}.mode-landscape-compact .mi-hero strong{font-size:24px}@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important}}.return{margin-right:auto;border-radius:14px;background:var(--field);font-size:14px;font-weight:550;padding:7px 12px}.equipment{animation:appear .2s ease-out;min-width:0;display:flex;flex-direction:column;gap:9px;padding:4px 1px 6px}.mi-title h3{font-size:17.5px;font-weight:600;margin:0;line-height:1.25;outline:none}.mi-title p{color:var(--muted);font-size:12px;margin:2px 0 0;font-variant-numeric:tabular-nums}.mi-hero{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0 14px;border-bottom:1px solid var(--line)}.mi-hero-meta{min-width:0;display:flex;flex-direction:column;gap:2px}.mi-badge{font-size:11px;font-weight:600;color:var(--green);letter-spacing:.03em}.mi-hero strong{font-size:30px;font-weight:500;line-height:1.15;font-variant-numeric:tabular-nums}.mi-hero strong span{font-size:16px;font-weight:450;margin-left:2px;opacity:.8}.mi-power{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--field);border:1px solid var(--rim);color:var(--ink);flex:none}.mi-power.sm{width:38px;height:38px}.mi-power svg{width:21px;height:21px;stroke-width:2}.mi-power.sm svg{width:20px;height:20px}.mi-hero-cta{display:inline-flex;align-items:center;gap:6px;padding:10px 14px;min-height:44px;border-radius:22px;background:var(--field);border:1px solid var(--rim);color:var(--tone);font-size:13px;font-weight:600;flex:none}.mi-hero-cta svg{width:20px;height:20px}.mi-step{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--field);border:1px solid var(--rim);font-size:19px;line-height:1;flex:none}.mi-step.sm{width:34px;height:34px;font-size:18px}.mi-slider-card,.mi-curtain-card,.mi-cam-card,.mi-airer-card{padding:8px 0 12px;border-bottom:1px solid var(--line)}.mi-slider-card.dragging,.mi-curtain-card.dragging,.mi-airer-card.dragging{border-color:var(--green)}.mi-slider-head,.mi-curtain-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;margin-bottom:6px;font-variant-numeric:tabular-nums}.mi-slider-head span,.mi-curtain-head span{color:var(--muted)}.mi-slider-head strong,.mi-curtain-head strong{font-weight:600;color:var(--ink)}.mi-drag-from{font-style:normal;font-weight:450;font-size:11.5px;color:var(--muted)}.mi-slider-row{display:flex;align-items:center;gap:8px}.mi-range{height:34px;flex:1;min-width:0}.mi-range::-webkit-slider-runnable-track{height:12px;border-radius:12px}.mi-range.grad::-webkit-slider-runnable-track{background:var(--track)}.mi-range::-webkit-slider-thumb{height:24px;width:24px;margin-top:-6px}.mi-ticks{display:flex;justify-content:space-between;gap:4px;margin-top:4px}.mi-tick{flex:1;padding:4px 2px;min-height:28px;border-radius:10px;font-size:11px;font-weight:500;color:var(--muted);text-align:center;font-variant-numeric:tabular-nums}.mi-tick.on{background:var(--soft);color:var(--tone);font-weight:600}.mi-sec-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mi-mini-pill{padding:5px 10px;min-height:30px;border-radius:12px;background:var(--field);border:1px solid var(--rim);font-size:11.5px;font-weight:550;color:var(--ink)}.mi-window{position:relative;height:82px;border-radius:14px;overflow:hidden;background:linear-gradient(180deg,#cfe5f5,#f2ead7);border:1px solid var(--line)}.mi-window.interactive{touch-action:none;cursor:ew-resize;user-select:none;-webkit-user-select:none}.mi-window.disabled{opacity:.5;cursor:default}.night .mi-window{background:linear-gradient(180deg,#1a2c44,#2e3b56)}.mi-drape{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(90deg,#9b8572 0 7px,#86715f 7px 12px);transition:width .24s var(--ease);box-shadow:0 0 8px #0002}.mi-window.dragging .mi-drape{transition:none}.mi-window.sheer .mi-drape{background:repeating-linear-gradient(90deg,#ffffffcf 0 6px,#ebe7ddd9 6px 11px)}.mi-drape.left{left:0;border-right:1.5px solid #ffffff99}.mi-drape.right{right:0;border-left:1.5px solid #ffffff99}.mi-drape-handle{position:absolute;top:0;bottom:0;width:44px;display:grid;place-items:center;pointer-events:none}.mi-drape-handle.right-edge{right:-22px}.mi-drape-handle.left-edge{left:-22px}.mi-drape-handle i{display:block;width:6px;height:32px;border-radius:4px;background:#ffffffeb;box-shadow:0 2px 6px #0005;border:1px solid #17685466}.mi-aisle-mark{position:absolute;inset:0 0 0 80%;border-left:1.5px dashed #17685499;display:grid;place-items:center;pointer-events:none}.mi-aisle-mark span{font-size:10px;font-weight:600;color:#176854;background:#fffc;padding:2px 5px;border-radius:6px;white-space:nowrap}.night .mi-aisle-mark{border-color:#b3efd980}.night .mi-aisle-mark span{color:#d7ffec;background:#10222acc}.mi-drag-hint{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:7px;font-size:11px;color:var(--muted)}.mi-airer-stage{position:relative;height:124px;border-radius:14px;overflow:hidden;background:linear-gradient(180deg,var(--field),transparent);border:1px solid var(--line)}.mi-airer-host{position:absolute;top:8px;left:50%;transform:translate(-50%);width:56%;height:11px;border-radius:6px;background:#eceae4;border:1px solid #c9c5bc;transition:box-shadow .25s,background .25s}.mi-airer-host.lit{background:#fff9e2;box-shadow:0 8px 22px #ffcb57aa,0 2px 6px #fff3be}.mi-airer-scale{position:absolute;top:20px;bottom:14px;right:8px;display:flex;flex-direction:column;justify-content:space-between;font-size:9.5px;color:var(--muted);opacity:.75;pointer-events:none;font-variant-numeric:tabular-nums}.mi-airer-wires{position:absolute;top:18px;left:50%;transform:translate(-50%);width:38%;border-left:1.5px dashed var(--muted);border-right:1.5px dashed var(--muted);opacity:.65;transition:height .25s var(--ease);pointer-events:none}.mi-airer-handle{position:absolute;left:8%;right:14%;height:44px;margin-top:-22px;display:flex;align-items:center;justify-content:center;touch-action:none;cursor:ns-resize;user-select:none;-webkit-user-select:none;transition:top .25s var(--ease)}.mi-airer-handle.disabled{opacity:.5;cursor:default}.mi-airer-stage.dragging .mi-airer-wires,.mi-airer-stage.dragging .mi-airer-handle{transition:none}.mi-airer-poles{width:100%;height:9px;border-radius:5px;border-top:2.8px solid var(--ink);border-bottom:2.8px solid var(--muted);background:var(--field);box-shadow:0 2px 6px #0002}.mi-pole-grip{position:absolute;background:var(--tone);color:var(--field-ink,#fff);width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;box-shadow:0 2px 8px #0003}.mi-pause-btn{border-color:var(--green)!important;color:var(--tone)!important;font-weight:600}.mi-sec{font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.08em;padding:3px 3px 0}.mi-grid2,.mi-grid3,.mi-grid4{display:grid;gap:7px}.mi-grid2{grid-template-columns:repeat(2,minmax(0,1fr))}.mi-grid3{grid-template-columns:repeat(3,minmax(0,1fr))}.mi-grid4{grid-template-columns:repeat(4,minmax(0,1fr))}.mi-pill,.mi-tile{border-radius:14px;background:var(--item);border:1px solid var(--rim);padding:8px 6px;min-height:40px;font-size:12.5px;font-weight:500;color:var(--ink);display:flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mi-pill.sm{min-height:36px;padding:6px 11px}.mi-tile{flex-direction:column;min-height:52px;padding:7px 6px;gap:2px}.mi-tile small{font-size:10.5px}.mi-tile-ic{display:inline-flex;align-items:center;justify-content:center;font-size:16px;line-height:1;opacity:.92}.mi-tile.on small{color:inherit;opacity:.82}.mi-tv-top{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0 14px;border-bottom:1px solid var(--line)}.mi-tv-state{display:flex;flex-direction:column;gap:1px;min-width:0}.mi-tv-state strong{font-size:20px;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.mi-tv-top-btns{display:flex;align-items:center;gap:7px;flex:none}.mi-tv-remote{display:grid;grid-template-columns:1fr 88px;gap:8px;align-items:center}.mi-tv-volcol{display:flex;flex-direction:column;gap:7px;height:100%;justify-content:space-between}.mi-tv-volcol .mi-pill{flex:1;min-height:42px}.mi-dpad{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,42px);gap:5px;width:100%;max-width:196px;margin:0 auto;padding:7px;border-radius:28px;background:var(--item);border:1px solid var(--rim)}.mi-dp{border-radius:13px;background:var(--field);color:var(--ink);font-size:13px;font-weight:600;display:grid;place-items:center}.mi-dp.up{grid-area:1/2}.mi-dp.left{grid-area:2/1}.mi-dp.right{grid-area:2/3}.mi-dp.down{grid-area:3/2}.mi-dp.ok{grid-area:2/2;width:42px;justify-self:center;font-size:13px}.mi-vac-sticky{position:sticky;top:0;z-index:4;display:flex;align-items:center;gap:6px;padding:7px 8px;border-radius:16px;background:var(--glass);backdrop-filter:blur(16px);border:1px solid var(--green);box-shadow:0 6px 18px #14534122}.mi-vac-sticky .mi-primary-btn{flex:1;padding:9px 10px}.mi-hint-line{font-size:11.5px;color:var(--muted);text-align:center;padding:2px 4px}.mi-cam-card{display:flex;flex-direction:column;gap:9px;padding:10px}.mi-cam-img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;background:#0e151d;display:block}.mi-cam-empty{width:100%;aspect-ratio:16/9;border-radius:12px;background:var(--field);display:grid;place-items:center;color:var(--muted);font-size:13px}.mi-native-link{margin-top:4px;padding:9px 12px;border-radius:14px;background:transparent;border:1px dashed var(--line);color:var(--muted);font-size:12px;text-align:center}.mi-warn-bar{padding:9px 12px;border-radius:14px;background:#e1544720;border:1px solid #e1544766;color:#b83227;font-size:12.5px;font-weight:550;line-height:1.35}.mi-notice-bar{padding:9px 12px;border-radius:14px;background:#f2a63424;border:1px solid #e59d2c66;color:#8e5607;font-size:12.5px;font-weight:550;line-height:1.35}.night .mi-warn-bar{background:#ff6b5d2b;color:#ffb4ad;border-color:#ff7b6f66}.night .mi-notice-bar{background:#f7b95528;color:#ffd58c;border-color:#f7b95555}.mi-fridge-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.mi-fridge-zone{padding:12px 11px;border-radius:18px;border:1px solid var(--rim);display:flex;flex-direction:column;gap:3px;background:linear-gradient(150deg,#d8eef766,var(--item))}.mi-fridge-zone.freeze{background:linear-gradient(150deg,#b4d4f755,var(--item))}.night .mi-fridge-zone{background:linear-gradient(150deg,#3b6b7d48,var(--item))}.night .mi-fridge-zone.freeze{background:linear-gradient(150deg,#2e528558,var(--item))}.mi-fridge-zone.warn{border-color:#e1544799}.mi-fridge-zone strong{font-size:28px;font-weight:520;line-height:1.15;font-variant-numeric:tabular-nums}.mi-fridge-zone strong span{font-size:14px;opacity:.78;margin-left:1px}.mi-stages{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.mi-stage{padding:9px 6px;border-radius:14px;background:var(--item);border:1px solid var(--rim);text-align:center;display:flex;flex-direction:column;gap:2px}.mi-stage b{font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}.mi-stage span{font-size:11px;color:var(--muted)}.mi-stage.on{background:linear-gradient(135deg,#3ea18229,var(--field));border-color:var(--green)}.mi-stage.on span{color:var(--green);font-weight:600}.mi-meta-row,.mi-dosing{display:flex;flex-wrap:wrap;gap:6px;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}.mi-meta-row span{padding:4px 9px;border-radius:10px;background:var(--item);border:1px solid var(--line)}.mi-submeta{display:flex;flex-wrap:wrap;gap:4px 6px;font-size:11px;line-height:1.35;color:var(--muted);opacity:.86;font-variant-numeric:tabular-nums}.mi-submeta span{padding:2px 7px;border-radius:8px;background:color-mix(in srgb,var(--item) 72%,transparent);border:1px solid var(--hair)}.mi-hero-thumb{width:44px;height:46px;flex:none;display:grid;place-items:center}.mi-hero-thumb svg{width:42px;height:44px;display:block}@keyframes miDrumSpin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.mi-drum-spin{transform-origin:22px 26px;animation:miDrumSpin 2.6s linear infinite}@media(prefers-reduced-motion:reduce){.mi-drum-spin{animation:none}}.mi-prog-card{display:flex;flex-direction:column;gap:10px;padding:6px 0}.mi-prog-head{display:flex;align-items:center;justify-content:space-between;gap:8px}.mi-prog-head span{font-size:12px;font-weight:600;color:var(--ink)}.mi-prog-more{padding:4px 10px;border-radius:6px;background:var(--field);border:1px solid var(--line);font-size:11.5px;color:var(--tone);display:inline-flex;align-items:center;gap:4px}.mi-prog-strip{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}.mi-prog-strip.cols4{grid-template-columns:repeat(4,minmax(0,1fr))}.mi-pbtn{display:flex;flex-direction:column;align-items:center;gap:4px;padding:7px 3px 6px;border-radius:14px;background:transparent;border:1px solid transparent;color:var(--ink);transition:background .16s ease,border-color .16s ease,transform .12s ease}.mi-pbtn:active{transform:scale(.96)}.mi-pico{width:32px;height:32px;border-radius:11px;display:grid;place-items:center;background:color-mix(in srgb,var(--pc,#2c7a6b) 13%,var(--field));color:var(--pc,#2c7a6b)}.mi-pico svg{width:22px;height:22px;display:block;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.mi-pbtn b{font-size:11.5px;font-weight:560;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.mi-pbtn.on b{color:var(--tone);font-weight:650}.mi-pbtn small{font-size:10px;color:var(--muted);line-height:1.1;font-variant-numeric:tabular-nums}.mi-prog-drawer{display:flex;flex-direction:column;gap:8px;padding-top:6px;border-top:1px solid var(--hair)}.mi-prog-group-lbl{font-size:10.5px;font-weight:600;color:var(--muted);letter-spacing:.02em;padding:0 2px}.mi-prog-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mi-pitem{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:13px;background:var(--field);border:1px solid var(--line);color:var(--ink);text-align:left;transition:border-color .15s ease,background .15s ease}.mi-pitem .mi-pico{width:30px;height:30px;border-radius:10px;flex:none}.mi-pitem-txt{min-width:0;display:flex;flex-direction:column;gap:1px}.mi-pitem-txt b{font-size:12.5px;font-weight:580;line-height:1.2}.mi-pitem.on .mi-pitem-txt b{color:var(--tone)}.mi-pitem-txt small{font-size:10.5px;color:var(--muted);line-height:1.15;font-variant-numeric:tabular-nums}.mi-seg-wrap{display:flex;flex-direction:column;gap:5px}.mi-seg-lbl{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--muted);padding:0 2px}.mi-seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:3px;padding:3px;border-radius:14px;background:color-mix(in srgb,var(--ink) 6%,var(--item));border:1px solid var(--rim)}.mi-seg button{padding:7px 4px;border-radius:11px;background:transparent;color:var(--muted);font-size:12px;font-weight:540;border:none;transition:background .16s ease,color .16s ease,box-shadow .16s ease}.mi-tog-list{display:flex;flex-direction:column;border-radius:16px;background:var(--item);border:1px solid var(--rim);overflow:hidden}.mi-tog-row{display:flex;align-items:center;gap:10px;padding:9px 11px;background:transparent;border:none;border-bottom:1px solid var(--hair);color:var(--ink);text-align:left;width:100%}.mi-tog-row:last-child{border-bottom:none}.mi-tog-ico{width:28px;height:28px;border-radius:9px;flex:none;display:grid;place-items:center;background:color-mix(in srgb,var(--tone) 12%,var(--field));color:var(--tone)}.mi-tog-ico svg{width:20px;height:20px;display:block;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.mi-tog-txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.mi-tog-txt b{font-size:12.5px;font-weight:560;line-height:1.2}.mi-tog-txt small{font-size:10.5px;color:var(--muted);line-height:1.2}.mi-switch{width:38px;height:22px;border-radius:12px;background:color-mix(in srgb,var(--muted) 28%,transparent);position:relative;flex:none;transition:background .18s ease}.mi-switch:after{content:"";position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 4px #00000028;transition:transform .18s cubic-bezier(.22,1,.36,1)}.mi-tog-row.on .mi-switch{background:var(--tone)}.night .mi-tog-row.on .mi-switch{background:#2c9e7d}.mi-tog-row.on .mi-switch:after{transform:translate(16px)}.mi-chip{flex:1;min-width:0;text-align:center;padding:7px 8px;border-radius:12px;font-size:12px;font-weight:550;background:var(--item);border:1px solid var(--rim)}.mi-chip.ok{color:var(--green)}.mi-chip.warn{background:#e154471c;border-color:#e1544766;color:#b83227}.night .mi-chip.warn{color:#ffb4ad}.mi-map-card{padding:8px 0 12px;border-bottom:1px solid var(--line)}.mi-mini-btn{padding:3px 9px;border-radius:10px;background:var(--field);font-size:11.5px;color:var(--tone);border:1px solid var(--line)}.mi-map-img{width:100%;height:148px;object-fit:contain;border-radius:12px;background:#e8eff2;display:block;cursor:zoom-in;transition:height .25s var(--ease)}.night .mi-map-img{background:#1b2634}.mi-map-card.zoomed .mi-map-img{height:270px;cursor:zoom-out}.mi-map-empty{width:100%;height:96px;border-radius:12px;background:var(--field);display:grid;place-items:center;color:var(--muted);font-size:12px;text-align:center;padding:8px}.mi-room-chips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.mi-primary-btn{width:100%;padding:10px 12px;border-radius:14px;background:var(--tone);color:var(--field-ink,#fff);font-size:13px;font-weight:600;border:none;white-space:normal;line-height:1.3}.mi-subsec{font-size:11px;color:var(--muted);padding:2px 3px 0}.mi-consumables{display:flex;flex-direction:column;gap:8px;padding:10px 0}.mi-cons-row{display:grid;grid-template-columns:56px 1fr 44px;align-items:center;gap:8px;font-size:12px}.mi-cons-row small{text-align:right;font-variant-numeric:tabular-nums}.mi-cons-row small.warn{color:#c93d30;font-weight:600}.night .mi-cons-row small.warn{color:#ff9e94}.mi-cons-bar{height:7px;border-radius:6px;background:var(--line);overflow:hidden}.mi-cons-bar i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#4ea98a,#287d63)}.mi-cons-bar i.low{background:#e6a23c}.mi-cons-bar i.warn{background:#dc4c3e;width:100%!important;opacity:.55}.room-vacuum-cta{margin-top:9px;width:100%;display:flex;align-items:center;gap:8px;padding:10px 13px;border-radius:16px;background:var(--item);border:1px solid var(--rim);color:var(--ink);font-size:13px;font-weight:550;white-space:normal;text-align:left}.room-vacuum-cta span{flex:1}.edit-help{display:block;margin:2px 3px 6px}.edit-row{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}.edit-num{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--tone);color:var(--field-ink,#fff);font-size:12px;font-weight:600;flex:none}.edit-meta{flex:1;min-width:0;display:flex;flex-direction:column}.edit-meta b{font-size:13.5px;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.edit-ops{display:flex;gap:4px;flex:none}.edit-ops button{width:32px;height:32px;border-radius:10px;background:var(--field);border:1px solid var(--line);font-size:14px;font-weight:600;display:grid;place-items:center}.edit-ops button.rm{color:#c93d30}.edit-add{padding:6px 11px;min-height:34px;border-radius:12px;background:var(--field);border:1px solid var(--rim);font-size:12px;font-weight:600;color:var(--tone);flex:none}.edit-add.replace{background:var(--soft);border-color:var(--green)}.tabs{display:flex;gap:16px;margin:6px 0 10px;flex:none;border-bottom:1px solid var(--line)}.tabs button{position:relative;font-size:13px;min-height:38px;padding:0 3px;color:var(--muted)}.tabs button.on{color:var(--tone);font-weight:650}.quick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:18px}.quick .device-wrap{position:relative;min-width:0;padding:10px 0;display:flex;flex-direction:column;justify-content:space-between}.quick .device{gap:2px;flex:1}.quick .detail{display:grid;grid-template-columns:minmax(0,1fr);gap:1px;padding:0;align-self:stretch;align-content:center}.quick .detail span:first-child{display:none}.quick .detail b,.quick .detail small{max-width:100%;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.quick .detail em{position:absolute;right:0;top:50%;transform:translateY(-50%)}.quick .device:has(em) .detail{padding-right:19px}.quick .power{width:42px;height:42px;margin-right:-4px}.quick .power svg{width:18px}.quick input{margin:4px 0 0}@media(max-height:640px){.quick .device-wrap{padding:5px 9px}.quick{gap:6px}.quick input{margin-top:0;height:26px}.tabs{margin:5px 0}.mi-hero{padding:10px 12px}.mi-hero strong{font-size:26px}}.scene-dock{position:absolute;bottom:calc(var(--pad) + 52px);left:50%;transform:translate(-50%);z-index:4;display:flex;align-items:center;gap:8px;max-width:calc(100% - 2 * var(--pad));overflow-x:auto;scrollbar-width:none}.scene-dock::-webkit-scrollbar{display:none}.mode-landscape-compact .scene-dock{bottom:45px;padding:0;gap:4px}.scene-strip{display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px;flex:none}.scene-strip::-webkit-scrollbar{display:none}.sc-pill{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:7px 12px;min-height:40px;font-size:13px;font-weight:550;color:var(--ink);flex:none}.sc-pill svg{width:20px;height:20px;stroke-width:2}.sc-pill.sc-away{color:#8e4f06}.night .sc-pill.sc-away{color:#ffd48f}.sc-pill.sc-home{color:var(--tone)}.sc-pill.sc-sleep{color:#3c5188}.night .sc-pill.sc-sleep{color:#b7ceff}.sc-pill.sc-movie{color:#73428f}.night .sc-pill.sc-movie{color:#dfb8ff}.sc-pill.sc-off{color:#a83328}.night .sc-pill.sc-off{color:#ffb4ad}.mode-mobile .sc-pill{padding:5px 2px;min-height:38px;font-size:12px;gap:3px;flex:1}.mode-landscape-compact .sc-pill{padding:5px 10px;min-height:30px;font-size:11.5px}.stage-toast{position:absolute;top:calc(var(--pad) + 64px);left:50%;transform:translate(-50%);z-index:8;padding:9px 16px;border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(22px) saturate(150%);backdrop-filter:blur(22px) saturate(150%);border:1px solid var(--rim);box-shadow:var(--shadow);font-size:13px;font-weight:560;color:var(--ink);max-width:min(90vw,460px);text-align:center;pointer-events:none;animation:appear .2s var(--ease)}.stage-toast.ok{border-color:#27886966;color:var(--tone)}.stage-toast.warn{border-color:#e59d2c77;color:#8e5607}.stage-toast.err{border-color:#e1544777;color:#b83227}.night .stage-toast.warn{color:#ffd58c}.night .stage-toast.err{color:#ffb4ad}.scene-card{display:flex;flex-direction:column;gap:10px;padding:8px 0 14px;border-bottom:1px solid var(--line)}.scene-card-head{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:600;color:var(--ink);padding:0 2px}.scene-card-head small{font-weight:500;font-variant-numeric:tabular-nums}.scene-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.sc-tile{display:grid;grid-template-columns:22px auto;align-items:center;gap:2px 6px;padding:8px 4px;text-align:left;color:var(--ink)}.sc-tile svg{width:21px;height:21px;grid-row:span 2}.sc-tile b{font-size:13px;font-weight:600;line-height:1.2}.sc-tile small{font-size:10.5px;color:var(--muted);line-height:1.15}.sc-tile.sc-away svg{color:#c97312}.night .sc-tile.sc-away svg{color:#ffd48f}.sc-tile.sc-home svg{color:var(--green)}.sc-tile.sc-sleep svg{color:#4d68b0}.night .sc-tile.sc-sleep svg{color:#b7ceff}.sc-tile.sc-movie svg{color:#864da6}.night .sc-tile.sc-movie svg{color:#dfb8ff}.scene-quick-off{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.batch-mini{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:7px 8px;min-height:36px;border-radius:12px;background:var(--field);border:1px solid var(--line);font-size:11.5px;font-weight:580;color:var(--muted)}.batch-mini svg{width:18px;height:18px;flex:none}.batch-hero{width:100%;display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:18px;background:var(--item);border:1px solid var(--rim);color:var(--ink);text-align:left;margin-bottom:8px;white-space:normal;transition:background .16s ease,border-color .16s ease}.bh-ico{width:36px;height:36px;border-radius:12px;flex:none;display:grid;place-items:center;background:var(--field);color:var(--muted)}.batch-hero.active .bh-ico{background:linear-gradient(135deg,#e99c38,#cf7a1f);color:#fff;box-shadow:0 4px 10px #d6842533}.batch-hero.cool.active .bh-ico{background:linear-gradient(135deg,#3ea182,#1e6c58);color:#fff;box-shadow:0 4px 10px #1c6b5733}.bh-ico svg{width:21px;height:21px}.bh-txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.bh-txt b{font-size:13.5px;font-weight:620;line-height:1.2}.bh-txt small{font-size:11px;color:var(--muted);line-height:1.25}.bh-badge{padding:4px 9px;border-radius:6px;background:var(--tone);color:var(--field-ink,#fff);font-size:11.5px;font-weight:620;flex:none;font-variant-numeric:tabular-nums}.mi-mini-pill.warn-pill{background:#f2a63420;border-color:#e59d2c55;color:#8e5607}.night .mi-mini-pill.warn-pill{color:#ffd58c}.env-note{font-size:11px;color:var(--muted);padding:0 4px 7px}.batch-curtain-card{display:flex;flex-direction:column;gap:10px;padding:8px 0 14px;border-bottom:1px solid var(--line)}.bc-head{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:600;color:var(--ink);padding:0 2px}.bc-head small{font-weight:500;font-variant-numeric:tabular-nums}.sec-patrol{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}.sp-chip{padding:5px 10px;border-radius:12px;font-size:11.5px;font-weight:580;background:var(--item);border:1px solid var(--rim)}.sp-chip.ok{color:var(--green)}.sp-chip.notice{background:#f2a63420;border-color:#e59d2c55;color:#8e5607}.sp-chip.warn{background:#e1544720;border-color:#e1544766;color:#b83227}.night .sp-chip.notice{color:#ffd58c}.night .sp-chip.warn{color:#ffb4ad}.caption-row{display:flex;align-items:center;gap:6px;margin-top:4px}.caption-row .caption-btn{flex:1;margin-top:0;min-width:0}.room-lite-off{padding:5px 10px;min-height:30px;border-radius:12px;background:linear-gradient(135deg,#ffdb9530,var(--field));border:1px solid #e59d2c4d;color:#8e4f06;font-size:11.5px;font-weight:600;flex:none}.night .room-lite-off{color:#ffd48f}.room-power-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 0 8px;border-bottom:1px solid var(--line)}.rpb-meta{display:flex;align-items:center;gap:7px;min-width:0;font-size:12px;color:var(--muted)}.rpb-meta span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rpb-meta b{color:var(--ink);font-weight:600}.rpb-dot{width:7px;height:7px;border-radius:50%;background:#f0a332;box-shadow:0 0 0 3px #f0a33233;flex:none}.rpb-btn{display:inline-flex;align-items:center;gap:4px;padding:6px 11px;min-height:32px;border-radius:12px;background:var(--tone);color:var(--field-ink,#fff);font-size:12px;font-weight:600;flex:none;box-shadow:0 3px 8px #14534124}.rpb-btn svg{width:17px;height:17px;stroke-width:2.1}.away-backdrop{position:absolute;inset:0;z-index:12;display:flex;justify-content:flex-end;background:#10252029}.away-sheet{width:min(100%,420px);height:100%;overflow:auto;display:flex;flex-direction:column;gap:16px;padding:clamp(18px,3cqw,36px) 22px;animation:arrive .28s var(--ease)}.away-head{display:flex;align-items:center;justify-content:space-between;gap:10px}.away-title-wrap{display:flex;align-items:center;gap:10px;min-width:0}.away-ico{width:40px;height:40px;border-radius:14px;flex:none;display:grid;place-items:center;background:linear-gradient(135deg,#f3a246,#d67b1f);color:#fff;box-shadow:0 5px 14px #d67b1f38}.away-ico svg{width:20px;height:20px;stroke-width:2}.away-title-wrap h3{margin:0;font-size:16.5px;font-weight:640;line-height:1.25}.away-title-wrap small{display:block;font-size:11.5px;color:var(--muted)}.away-alerts{display:flex;flex-direction:column;gap:6px}.away-block{display:flex;flex-direction:column;gap:9px;padding:16px 0;border-block:1px solid var(--line)}.away-sec{font-size:11.5px;font-weight:620;color:var(--muted)}.away-chips{display:flex;flex-wrap:wrap;gap:6px}.away-chip{font-size:13px;font-weight:550;padding-right:10px;border-right:1px solid var(--line)}.away-detail{font-size:11.5px;color:var(--muted);line-height:1.45}.away-clean{font-size:13px;color:var(--green);font-weight:560}.away-keep{display:flex;flex-direction:column;gap:6px}.away-keep-tag{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:620;color:var(--green)}.away-keep-tag svg{width:18px;height:18px}.away-keep small{font-size:11.5px;color:var(--ink);opacity:.88}.away-note{font-size:11px;color:var(--muted);line-height:1.45;padding:0 2px}.away-actions{display:grid;grid-template-columns:90px 1fr;gap:10px;margin-top:auto;padding-top:15px}main{--fog:246 250 247;--glass-tint:237 246 243;--density:.39;--glass-filter:saturate(125%) brightness(1.06);--field:rgb(255 255 255 / .36);--item:rgb(33 82 68 / .06);--line:#29473d29;--muted:#3a554f }main.night{--fog:25 39 52;--glass-tint:18 31 44;--density:.46;--glass-filter:saturate(122%) brightness(.8);--field:#ffffff14;--item:#ffffff0e;--line:#d1f8ff2b;--muted:#d6e3e9 }.frost{position:absolute;pointer-events:none;z-index:-1;--dir:to right;--ramp:var(--panel-ramp);--radius:26px;--reach:calc(var(--ramp) * 1.23);--strip:0 auto 0 0;--sw:var(--reach);--sh:auto;--tint:linear-gradient(var(--dir),transparent calc(var(--ramp)*.52), rgb(var(--glass-tint) / calc(var(--density)*.12)) calc(var(--ramp)*.72), rgb(var(--glass-tint) / calc(var(--density)*.77)) var(--ramp), rgb(var(--glass-tint) / var(--density)) calc(var(--ramp) + 64px))}.frost:before,.frost i,.frost:after{content:"";position:absolute;inset:0;pointer-events:none;-webkit-mask-image:var(--feather);mask-image:var(--feather);-webkit-backdrop-filter:var(--filter);backdrop-filter:var(--filter)}.frost:before,.frost i{inset:var(--strip);width:var(--sw);height:var(--sh)}.frost:before{--filter:blur(2.25px);--feather:linear-gradient(var(--dir),transparent,#0001 7%,#0006 19%,#000e 32%,#000 42%,#000 60%,transparent 88%) }.frost i{--filter:blur(8px);--feather:linear-gradient(var(--dir),transparent 18%,#0002 30%,#0009 45%,#000 61%,#000 82%,transparent) }.frost:after{--filter:blur(var(--radius)) var(--glass-filter);--feather:linear-gradient(var(--dir),transparent calc(var(--ramp)*.4), #0001 calc(var(--ramp)*.52),#0006 calc(var(--ramp)*.67), #000d calc(var(--ramp)*.83),#000 var(--ramp));background:var(--tint)}figure>.frost,.home-tray .frost,.bottom-sheet aside .frost{--dir:to bottom;--strip:0 0 auto;--sw:auto;--sh:var(--reach) }header .frost{inset:calc(-1 * var(--pad)) calc(-1 * var(--pad)) auto;height:calc(var(--pad) + 94px);--density:.24;--corner:#000 32%,#000e 58%,#0006 78%,transparent 100%;z-index:2}header .frost:before,header .frost:after{--filter:blur(12px) var(--glass-filter);background:rgb(var(--glass-tint) / var(--density));height:100%;transition:opacity .24s var(--ease)}header .frost:before{inset:0 auto auto 0;width:min(54%,330px);--feather:radial-gradient(ellipse 100% 100% at 0 0,var(--corner)) }header .frost:after{inset:0 0 auto auto;width:min(51%,260px);--feather:radial-gradient(ellipse 100% 100% at 100% 0,var(--corner)) }.mode-mobile header .frost{height:90px}.mode-landscape-compact header .frost{height:74px}figure>.frost{--radius:16px;--ramp:72px;--density:.25}figure>.frost{inset:auto 0 0;height:calc(var(--pad) + 143px);z-index:2}.expanded figure>.frost,.mode-landscape-compact figure>.frost{height:calc(var(--pad) + 96px)}.mobile-home figure>.frost,.bottom-sheet.expanded figure>.frost{display:none}.home-tray .frost,.bottom-sheet aside .frost{--ramp:clamp(60px,19cqw,96px);inset:calc(-1 * var(--ramp)) 0 0;--radius:22px }aside .frost{inset:0 0 0 calc(-1 * var(--ramp))}.away-backdrop>.frost{inset:0 0 0 auto;width:calc(min(100%,420px) + var(--ramp))}.expanded:not(.bottom-sheet,.ls-map) header .frost:after{opacity:0}.expanded:not(.bottom-sheet,.ls-map) figure>.frost{--join:linear-gradient(to left,transparent var(--panel-width), #0004 calc(var(--panel-width) + var(--panel-ramp)*.35), #000d calc(var(--panel-width) + var(--panel-ramp)*.72), #000 calc(var(--panel-width) + var(--panel-ramp))) }.expanded:not(.bottom-sheet,.ls-map) figure>.frost:before,.expanded:not(.bottom-sheet,.ls-map) figure>.frost:after{-webkit-mask-image:var(--feather),var(--join);mask-image:var(--feather),var(--join);-webkit-mask-composite:source-in;mask-composite:intersect}header .frost i,figure>.frost i{display:none}figure>.frost:before{--filter:blur(4px);--feather:linear-gradient(var(--dir),transparent,#0003 18%,#000b 38%,#000 58%,transparent) }@supports not (((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))) and ((mask-image:linear-gradient(black,transparent)) or (-webkit-mask-image:linear-gradient(black,transparent)))){main .frost{--density:.94}.frost:before,.frost i{display:none}.frost:after{--filter:none}}@media(prefers-reduced-transparency:reduce){main .frost{--density:.98}.frost:before,.frost i{display:none}.frost:after{--filter:none}}.home-tray .live-grid{min-height:0;flex:0 1 auto}.scene-strip{justify-content:space-between;gap:3px;border-bottom:1px solid var(--line)}main :is(.close,.collapse-btn,.sheet-toggle,.return){background:transparent;color:var(--ink);border-radius:7px}.bar button,.sc-pill{border-radius:7px}.bar button{position:relative}.bar .on:after,.tabs .on:after{content:"";position:absolute;bottom:0;left:50%;transform:translate(-50%);width:22px;height:2px;background:currentColor}.bar .on:after{bottom:1px}.pin-leaders line{stroke-dasharray:none}.pin-leaders circle{r:2}.mode-tablet-portrait .bar{bottom:14px}.mode-landscape-compact.expanded .bar button{flex:1;padding-inline:6px}@container (max-width:355px){.scene-strip .sc-pill{flex-direction:column;gap:1px;font-size:11px}}@container (max-width:540px){.mode-landscape-compact .bar button{padding-inline:3px}}aside,.away-sheet{isolation:isolate}.bottom-sheet aside{inset:auto 0 0;width:100%;padding:4px 16px 62px;transform:translateY(36px)}.bottom-sheet.expanded aside{transform:none}.bottom-sheet.snap-peek :is(.list,.tabs){display:none}.bottom-sheet.snap-peek aside{height:132px}.bottom-sheet.snap-half aside{height:calc(44% + 44px)}.bottom-sheet.snap-full aside{height:calc(100% - 72px)}.sheet-handle{padding:9px;margin:0}.away-sheet{position:relative}.away-sheet>*{flex-shrink:0}@keyframes arrive{0%{opacity:0;transform:translate(36px)}}.row{gap:3px;margin:0;min-height:42px}.row .return{padding-inline:2px;color:var(--tone)}.room-picker{padding-left:0}.list{padding:1px 3px 8px;scroll-padding-block:8px}.list .edit-row:last-child{border-bottom-color:transparent}.quick .power,.device-wrap .power,.mi-power{background:var(--field);border:1px solid var(--line)}.detail span:first-child,.lit .detail span:first-child{background:none;border-radius:0}.lit .detail span:first-child{color:#bf781a}.night .lit .detail span:first-child{color:#ffcf85}.caption,.caption-btn{padding:14px 1px 6px;color:var(--tone);letter-spacing:.04em}:is(.edit-ops button,.edit-add,.edit-num,.rpb-btn,.room-lite-off,.sp-chip,.mi-mini-pill,.mi-mini-btn,.bh-badge,.stage-toast,.footer,.away-ico){border-radius:7px;box-shadow:none}.edit-num{background:none;color:var(--tone);font-size:14px}main .ac{border:0;border-radius:0;border-bottom:1px solid var(--line);background:none;padding:12px 0;margin:0}.batch-hero .bh-ico,.batch-hero.active .bh-ico,.batch-hero.cool.active .bh-ico{color:var(--tone);background:none;box-shadow:none;width:25px}:is(.quick,.device-wrap) input[type=range]::-webkit-slider-runnable-track{height:6px}:is(.quick,.device-wrap) input[type=range]::-webkit-slider-thumb{margin-top:-8px}.equipment{gap:12px;padding-block:8px 16px}.mi-hero.mi-warm .mi-badge{color:#93580d}.night .mi-hero.mi-warm .mi-badge{color:#ffd891}.mi-hero.mi-alert .mi-badge{color:#c63529}.night .mi-hero.mi-alert .mi-badge{color:#ffadab}.mi-title{display:flex;align-items:baseline;justify-content:space-between;gap:12px}.mi-title p{text-align:right;overflow-wrap:anywhere}.mi-running{justify-content:flex-start;gap:16px}.mi-submeta span,.mi-meta-row span{padding:1px 7px 1px 0;border:none;border-right:1px solid var(--line);border-radius:0;background:none}.mi-submeta span:last-child,.mi-meta-row span:last-child{border:0}.mi-dosing .mi-chip.ok{border:0;background:none}.mi-curtain-card+.mi-slider-card .mi-tick{min-height:36px}.mi-grid2 button,.mi-grid3 button,.mi-grid4 button,.mi-room-chips button{white-space:normal;overflow-wrap:anywhere}.bottom-sheet.snap-full.expanded .stage{pointer-events:none}.mi-sec{padding:7px 0 0;letter-spacing:.04em}.mi-tog-list,.mi-meta-row,.mi-dosing,.mi-prog-drawer{background:none;border:none;border-radius:0;padding-inline:0}:is(.mi-pill,.mi-tile,.mi-step,.mi-hero-cta,.mi-stage,.mi-chip,.mi-primary-btn,.mi-tick,.mi-pbtn,.mi-pitem,.mi-seg,.mi-seg button,.mi-native-link,.mi-warn-bar,.mi-notice-bar){border-radius:7px;box-shadow:none}.mi-grid2>*:focus-visible,.mi-grid3>*:focus-visible,.mi-grid4>*:focus-visible,.mi-room-chips>*:focus-visible{outline-offset:-3px}main .mi-fridge-zone:not(.warn){background:transparent;box-shadow:none;border:0;border-radius:0;padding-inline:4px}.mi-fridge-grid .mi-fridge-zone+.mi-fridge-zone:not(.warn){border-left:1px solid var(--line)}.mi-stages .mi-stage{background:none;border:0;border-top:2px solid var(--line);border-radius:0}.mi-stages .mi-stage.on{border-top-color:var(--green);color:var(--green)}.mi-dpad{border-radius:16px;background:var(--soft);border:none}.mi-dp:not(.ok){background:none;border-radius:6px}.mi-vac-sticky{border:0;border-bottom:1px solid var(--line);border-radius:0;box-shadow:none}@media(hover:hover){:is(nav button,.sc-pill,.tabs button):hover:not(:disabled){background:var(--soft)}}.glyph{display:block;flex:none;pointer-events:none;stroke-width:1.85}.return,.go,.caption-btn small{display:inline-flex;align-items:center;justify-content:center;gap:5px}.mi-dp .glyph{width:23px;height:23px}.mi-tile .glyph,.mi-tile-ic .glyph{width:22px;height:22px}.mi-tile-ic{display:grid;place-items:center}.bath-functions{grid-template-columns:repeat(6,minmax(0,1fr))}.bath-functions button{grid-column:span 2}.bath-functions button:nth-last-child(-n+2){grid-column:span 3}em>.glyph,.go .glyph,.caption-btn .glyph,.mi-prog-more .glyph{width:17px;height:17px}.mode-mobile .sc-pill svg,.mode-landscape-compact .sc-pill svg{width:18px;height:18px}main{--tile-sheen:#ffffff59;--tile-base:#f9fffd33;--tile-rim:#ffffff80;--tile-shade:#23554a0e;--tile-active:#26987549;--tile-edge:#17755d72;--tile-warm:#f3ab363b;--tile-amber:#804805;--tile-red:#a82b24;--tile-filter:blur(9px) saturate(134%);--tile-alert:#e75a482e }main.night{--tile-sheen:#ebffff19;--tile-base:#15233336;--tile-rim:#ecffff27;--tile-shade:#c4e5ff0a;--tile-active:#4bcda648;--tile-edge:#8af5d87d;--tile-warm:#faa42c35;--tile-amber:#ffdb96;--tile-red:#ffbdb5 }main :is(.device-wrap,.roomRow,.live-card,.sc-tile,.sc-pill,.unit,.modes button,.batch-hero,.batch-mini,.room-vacuum-cta,.rpb-btn,.mi-pill,.mi-tile,.mi-hero-cta,.mi-primary-btn,.mi-mini-pill,.mi-step,.mi-tick,.mi-pbtn,.mi-pitem,.mi-seg button,.mi-tog-row,.mi-dpad,.mi-dp.ok,.mi-native-link,.mi-power,.device-wrap .power,.edit-add,.mi-prog-more,.mi-mini-btn){background:linear-gradient(145deg,var(--tile-sheen),transparent 75%),linear-gradient(var(--tile-base),var(--tile-base)),var(--wash,var(--tile-shade));border:1px solid var(--edge,var(--line));border-radius:8px;color:var(--label,var(--ink));box-shadow:inset 0 1px 0 var(--tile-rim);-webkit-backdrop-filter:var(--tile-filter);backdrop-filter:var(--tile-filter)}main .sc-pill.sc-away{--label:var(--tile-amber)}main .sc-pill.sc-off{--label:var(--tile-red)}main .sc-pill.sc-home{--label:var(--tone)}main :is(.mi-power,.device-wrap .power,.mi-dp.ok){border-radius:50%}main :is(button.on,button.enabled,button.active,button.armed,button[aria-pressed=true],.mi-primary-btn,.mi-dp.ok,.rpb-btn,.device-wrap.lit,.device-wrap.selected,.edit-add.replace){--wash:var(--tile-active);--edge:var(--tile-edge);--label:var(--tone) }main :is(.mi-warm-chip.on,.mi-warm .mi-power.on,.device-wrap.lit:has(.power),.lit .power,.batch-hero.active:not(.cool),.has-notice,.live-card.notice,.warn-pill,.away-go){--wash:var(--tile-warm);--edge:#d991287a;--label:var(--tile-amber) }main :is(.has-urgent,.live-card.urgent,.mi-power.warn,.mi-pill.warn){--wash:var(--tile-alert);--edge:#f05c508c;--label:var(--tile-red) }main :is(.mi-pbtn,.mi-pitem) .mi-pico,.mi-tog-ico{background:none;box-shadow:none;color:var(--tone)}.device-wrap.lit:not(:has(.power)) .detail span:first-child{color:var(--tone)}main .mi-seg{background:none;border:0;padding:0;gap:5px}.mi-seg button.on{font-weight:650}.mi-grid2,.mi-grid3,.mi-grid4,.mi-room-chips,.mi-tog-list,.quick{gap:6px}.mi-tog-list{overflow:visible}.live-grid{gap:4px;max-height:132px}.list :is(.roomRow,.device-wrap,.unit){padding-inline:9px;margin-bottom:5px}.quick .device-wrap{padding:8px 9px;margin:0}.quick .detail em{right:5px}.row .focus-toggle{display:inline-flex;align-items:center;gap:5px;background:none;font-size:13px;color:var(--tone);padding:6px;min-height:40px}.row .focus-toggle .glyph{width:17px;height:17px}@container (max-width:355px){.row .focus-toggle{padding-inline:2px}.row .focus-toggle .glyph{display:none}}.stage.in-flight :is(.pin,.pin-leaders){visibility:hidden}@media(prefers-reduced-transparency:reduce){main,main.night{--tile-filter:none;--tile-base:transparent;--tile-sheen:transparent;--tile-alert:color-mix(in srgb,#e75a48 20%,rgb(var(--fog)));--tile-shade:rgb(var(--fog));--tile-active:color-mix(in srgb,var(--tone) 19%,rgb(var(--fog)));--tile-warm:color-mix(in srgb,#f3ab36 24%,rgb(var(--fog)))}}',Yh='main{--pin-bg:linear-gradient(155deg,rgba(255,255,255,.58),rgba(243,249,246,.4));--pin-bg-hover:linear-gradient(155deg,rgba(255,255,255,.72),rgba(245,250,247,.54));--pin-rim:rgba(255,255,255,.7);--pin-ink:#1c3732;--pin-shadow:0 2px 10px rgba(20,44,38,.09),0 .5px 1.5px rgba(20,44,38,.07),inset 0 1px 0 rgba(255,255,255,.74);--pin-text-shadow:0 .5px 0 rgba(255,255,255,.35);--pin-warm-bg:linear-gradient(145deg,rgba(255,247,216,.74),rgba(255,225,154,.54));--pin-warm-bg-hover:linear-gradient(145deg,rgba(255,249,224,.84),rgba(255,229,166,.66));--pin-warm-rim:rgba(238,182,74,.62);--pin-warm-ink:#6d3f0a;--pin-warm-shadow:0 2px 12px rgba(214,146,34,.18),0 1px 2px rgba(122,74,12,.08),inset 0 1px 0 rgba(255,253,242,.8);--pin-warm-orb-shadow:0 0 14px rgba(246,184,66,.34),0 2px 8px rgba(176,114,18,.14),inset 0 1px 0 rgba(255,254,246,.86);--pin-alert-bg:linear-gradient(145deg,rgba(255,235,232,.84),rgba(249,198,192,.68));--pin-alert-bg-hover:linear-gradient(145deg,rgba(255,240,238,.92),rgba(250,206,200,.78));--pin-alert-rim:rgba(218,72,60,.78);--pin-alert-ink:#9d2118;--pin-alert-shadow:0 0 0 2px rgba(225,84,71,.16),0 3px 12px rgba(196,54,43,.24),inset 0 1px 0 rgba(255,247,246,.78)}main.night{--pin-bg:linear-gradient(155deg,rgba(36,52,68,.56),rgba(20,31,44,.44));--pin-bg-hover:linear-gradient(155deg,rgba(48,68,88,.68),rgba(28,42,58,.56));--pin-rim:rgba(216,238,248,.2);--pin-ink:#eef6f5;--pin-shadow:0 4px 14px rgba(4,9,18,.34),inset 0 1px 0 rgba(255,255,255,.13);--pin-text-shadow:0 1px 2px rgba(5,10,18,.38);--pin-warm-bg:linear-gradient(145deg,rgba(255,228,158,.92),rgba(255,191,77,.78));--pin-warm-bg-hover:linear-gradient(145deg,#ffebbf,#ffcb72);--pin-warm-rim:rgba(255,224,151,.64);--pin-warm-ink:#4a2c08;--pin-warm-shadow:0 3px 14px rgba(0,0,0,.32),0 0 12px rgba(247,182,68,.22),inset 0 1px 0 rgba(255,234,182,.24);--pin-warm-orb-shadow:0 0 16px rgba(248,190,78,.36),0 3px 10px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,238,190,.28);--pin-alert-bg:linear-gradient(145deg,rgba(170,48,42,.58),rgba(120,28,26,.48));--pin-alert-bg-hover:linear-gradient(145deg,rgba(190,56,48,.68),rgba(138,34,30,.58));--pin-alert-rim:rgba(255,130,120,.7);--pin-alert-ink:#ffe0dc;--pin-alert-shadow:0 0 0 2px rgba(255,112,100,.22),0 4px 14px rgba(180,36,30,.36),inset 0 1px 0 rgba(255,212,206,.24)}.dev-ic{width:18px;height:18px;flex:none;display:block;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.dev-ic .dev-ic-fill{fill:none}.lit .dev-ic .dev-ic-fill,.attention .dev-ic .dev-ic-fill,.alert-notice .dev-ic .dev-ic-fill,.alert .dev-ic .dev-ic-fill,.alert-urgent .dev-ic .dev-ic-fill{fill:currentColor;fill-opacity:.17}.detail span:first-child .dev-ic,.room-vacuum-cta .dev-ic{width:21px;height:21px}.pin{position:absolute;z-index:6;display:inline-flex;align-items:center;justify-content:center;gap:5px;transform:translate(-50%,-50%);min-height:32px;padding:5px 12px;border-radius:999px;border:1px solid var(--pin-rim);background:var(--pin-bg);color:var(--pin-ink);-webkit-backdrop-filter:blur(14px) saturate(140%);backdrop-filter:blur(14px) saturate(140%);box-shadow:var(--pin-shadow);text-shadow:var(--pin-text-shadow);font-size:clamp(12px,1.02cqw,14px);font-weight:560;line-height:1.2;letter-spacing:.015em;font-variant-numeric:tabular-nums;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;animation:appear .18s var(--ease);transition:background .18s var(--ease),border-color .18s var(--ease),box-shadow .18s var(--ease),color .18s var(--ease)}.pin:not([style]){visibility:hidden}.pin small{font-size:.86em;font-weight:500;color:inherit;opacity:.82;line-height:1.15}.pin.marker{min-width:40px;min-height:39px;padding:5px 11px 5px 9px;gap:5px;border-radius:999px;font-size:clamp(11.5px,.96cqw,13px);font-weight:540;line-height:1.15;letter-spacing:.01em}.pin.marker .dev-ic{width:21px;height:21px;stroke-width:1.85;opacity:.92}.pin.marker.icon-only{width:44px;height:44px;min-width:44px;min-height:44px;padding:0;gap:0;border-radius:50%}.pin.marker.icon-only .dev-ic{width:24px;height:24px;stroke-width:1.8;opacity:.94}.pin.lit,.pin.attention,.pin.alert-notice,.pin.marker.lit,.pin.marker.attention,.pin.marker.alert-notice{background:var(--pin-warm-bg);border-color:var(--pin-warm-rim);color:var(--pin-warm-ink);box-shadow:var(--pin-warm-shadow)}.pin.marker.icon-only.lit,.pin.marker.icon-only.attention,.pin.marker.icon-only.alert-notice{box-shadow:var(--pin-warm-orb-shadow)}.pin.alert:not(.marker){background:var(--pin-warm-bg);color:var(--pin-warm-ink);border:1px solid var(--pin-alert-rim)}.pin.alert:not(.marker) small{font-weight:650;opacity:1}.pin.alert,.pin.alert-urgent,.pin.marker.alert,.pin.marker.alert-urgent{z-index:7;background:var(--pin-alert-bg);border-color:var(--pin-alert-rim);color:var(--pin-alert-ink);box-shadow:var(--pin-alert-shadow)}.pin.selected,.pin.marker.selected{z-index:8;border-color:var(--green);outline:2px solid color-mix(in srgb,var(--green) 88%,transparent);outline-offset:2px;box-shadow:0 0 0 4px color-mix(in srgb,var(--green) 18%,transparent),var(--pin-shadow)}.pin.lit.selected,.pin.attention.selected,.pin.alert-notice.selected{box-shadow:0 0 0 4px color-mix(in srgb,var(--green) 20%,transparent),var(--pin-warm-shadow)}.pin.alert.selected,.pin.alert-urgent.selected{box-shadow:0 0 0 4px color-mix(in srgb,var(--green) 22%,transparent),var(--pin-alert-shadow)}button.pin:active:not(:disabled),.pin.marker:active:not(:disabled){scale:1;filter:none;opacity:.88}@media(hover:hover){.pin:hover:not(:disabled){filter:none}.pin:is(.mode-wide *,.mode-tablet-portrait *,.marker):hover:not(:disabled){background:var(--pin-bg-hover)}.pin:hover:not(:disabled):not(.selected){z-index:7}.pin:is(.mode-wide *,.mode-tablet-portrait *,.marker):is(.lit,.attention,.alert-notice):hover:not(:disabled){background:var(--pin-warm-bg-hover)}.pin.marker.alert:hover:not(:disabled),.pin.alert-urgent:hover:not(:disabled){background:var(--pin-alert-bg-hover)}}.pin:focus-visible{outline:2px solid var(--green);outline-offset:2px}.pin-leaders line{stroke-width:1.15;stroke-opacity:.34;stroke-dasharray:none}.pin-leaders circle{r:2.1;fill-opacity:.55}:is(.mode-mobile,.mode-landscape-compact) .pin:not(.marker){--label-halo:255 255 252;--label-ink:#192f2d;min-width:35px;min-height:32px;padding:2px 4px;gap:3px;border:0;box-shadow:none;border-radius:0;letter-spacing:.045em;-webkit-backdrop-filter:none;backdrop-filter:none;font-size:11px;font-weight:450;line-height:1.28;color:var(--label-ink);text-shadow:0 0 1px rgb(var(--label-halo)),0 0 3px rgb(var(--label-halo));background:none}:is(.mode-mobile,.mode-landscape-compact) .pin:not(.marker):before{content:"";position:absolute;inset:2px -4px;z-index:-1;pointer-events:none;background:radial-gradient(ellipse closest-side,rgb(var(--label-halo) / .8),rgb(var(--label-halo) / .5) 50%,transparent 100%)}.night:is(.mode-mobile,.mode-landscape-compact) .pin:not(.marker){--label-halo:11 27 39;--label-ink:#f5fcff }:is(.mode-mobile,.mode-landscape-compact) .pin:not(.marker):is(.lit,.attention){--label-halo:255 224 147;--label-ink:#573208 }.night:is(.mode-mobile,.mode-landscape-compact) .pin:not(.marker):is(.lit,.attention){--label-halo:39 30 14;--label-ink:#ffde8a }:is(.mode-mobile,.mode-landscape-compact) .pin:not(.marker):is(.lit,.attention):after{content:"";position:absolute;width:13px;height:2px;bottom:5px;background:#ffb424;box-shadow:0 0 3px #ffad2455;pointer-events:none}:is(.mode-mobile,.mode-landscape-compact) .pin:not(.marker).alert:after{background:#f3543b}:is(.mode-mobile,.mode-landscape-compact) .pin:not(.marker).alert{--label-halo:255 237 220;--label-ink:#862419 }.mode-mobile .pin small{font-size:10px}.mode-mobile.mobile-home .pin:not(.alert):not(.alert-urgent) small{display:none}.mode-mobile .pin.marker{min-width:34px;min-height:35px;padding:4px 9px 4px 7px;gap:4px;font-size:11px}.mode-mobile .pin.marker .dev-ic{width:18px;height:18px}.mode-mobile .pin.marker.icon-only{width:40px;height:40px;min-width:40px;min-height:40px;padding:0;gap:0;border-radius:50%}.mode-mobile .pin.marker.icon-only .dev-ic{width:22px;height:22px}@container (max-width:355px){.mode-mobile .pin:not(.marker){min-width:32px;min-height:30px;padding-inline:2px;font-size:10.5px}.mode-mobile .pin.marker{min-width:32px;min-height:32px;padding:3px 7.5px 3px 6px;gap:3px;font-size:10px}.mode-mobile .pin.marker .dev-ic{width:18px;height:18px}.mode-mobile .pin.marker.icon-only{width:36px;height:36px;min-width:36px;min-height:36px;padding:0;gap:0;border-radius:50%}}.mode-landscape-compact .pin:not(.marker){min-height:30px;font-size:10.5px}.mode-landscape-compact .pin:not(.alert):not(.alert-urgent) small{display:none}.mode-landscape-compact .pin.marker{min-width:32px;min-height:32px;padding:3.5px 8px 3.5px 6.5px;gap:3.5px;font-size:10.5px}.mode-landscape-compact .pin.marker .dev-ic{width:18px;height:18px}.mode-landscape-compact .pin.marker.icon-only{width:36px;height:36px;min-width:36px;min-height:36px;padding:0;gap:0;border-radius:50%}.mode-landscape-compact .pin.marker.icon-only .dev-ic{width:22px;height:22px}@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){main{--pin-bg:rgba(247,251,248,.92);--pin-warm-bg:rgba(255,241,200,.94);--pin-alert-bg:rgba(255,226,222,.95) }main.night{--pin-bg:rgba(28,42,56,.92);--pin-warm-bg:#ffd582;--pin-alert-bg:rgba(146,38,34,.94) }}@media(prefers-reduced-transparency:reduce){main{--pin-bg:rgba(247,251,248,.95);--pin-warm-bg:rgba(255,241,200,.96);--pin-alert-bg:rgba(255,226,222,.96) }main.night{--pin-bg:rgba(28,42,56,.95);--pin-warm-bg:#ffd582;--pin-alert-bg:rgba(146,38,34,.95) }.pin{-webkit-backdrop-filter:none;backdrop-filter:none}}',jh={vacuum:qt`
  <circle cx="12" cy="12" r="8.2"/>
  <path d="M7.2 7.5a6.8 6.8 0 0 1 9.6 0"/>
  <circle cx="12" cy="12" r="2.3" class="dev-ic-fill"/>
  <path d="M10.5 16.8h3"/>
 `,washer:qt`
  <rect x="4.5" y="3.5" width="15" height="17" rx="2.4"/>
  <path d="M4.5 7.5h15M7.8 5.5h2.4M15.8 5.5h.01"/>
  <circle cx="12" cy="14" r="4.1" class="dev-ic-fill"/>
  <path d="M9.4 14.3c.8-.9 1.8-.9 2.6 0s1.8.9 2.6 0"/>
 `,fridge:qt`
  <rect x="5.5" y="3" width="13" height="18" rx="2.4" class="dev-ic-fill"/>
  <path d="M5.5 10.5h13M8.8 6.2v2.2M8.8 13v3.5"/>
 `,dishwasher:qt`
  <rect x="4.5" y="3.5" width="15" height="17" rx="2.4"/>
  <path d="M4.5 7.5h15M7.8 5.5h3M15.8 5.5h.01M7.5 17.2h9"/>
  <circle cx="10.2" cy="13.4" r="2.2" class="dev-ic-fill"/>
  <path d="M14.3 11.4h2.5v2.6a1.25 1.25 0 0 1-2.5 0v-2.6z"/>
 `,airer:qt`
  <path d="M10.2 6.8a1.9 1.9 0 1 1 3.3 1.3c-.6.6-1.5 1-1.5 2.1"/>
  <path d="M12 10.2L4.2 15.6a1.4 1.4 0 0 0 .8 2.5h14a1.4 1.4 0 0 0 .8-2.5L12 10.2z" class="dev-ic-fill"/>
 `,bath_heater:qt`
  <rect x="4" y="4.5" width="16" height="6.5" rx="2.2" class="dev-ic-fill"/>
  <path d="M7.5 7.75h9M7.5 14c-.8 1.2-.8 2.2 0 3.3s.8 2.1 0 3.2M12 14c-.8 1.2-.8 2.2 0 3.3s.8 2.1 0 3.2M16.5 14c-.8 1.2-.8 2.2 0 3.3s.8 2.1 0 3.2"/>
 `,tv:qt`
  <rect x="3" y="5" width="18" height="11.5" rx="2.2" class="dev-ic-fill"/>
  <path d="M12 16.5v3M8 19.5h8"/>
 `,spot:qt`
  <path d="M4.5 5.5h15"/>
  <path d="M7.5 5.5l1.1 4.2a1.6 1.6 0 0 0 1.55 1.2h3.7a1.6 1.6 0 0 0 1.55-1.2l1.1-4.2" class="dev-ic-fill"/>
  <path d="M12 14.2v4.8M8.2 13.8l-1.7 4.2M15.8 13.8l1.7 4.2"/>
 `,lamp:qt`
  <path d="M9.4 16c-.2-1.1-.7-2-1.36-2.84a5.6 5.6 0 1 1 7.92 0c-.66.84-1.16 1.74-1.36 2.84z" class="dev-ic-fill"/>
  <path d="M9.6 18.6h4.8M10.6 21h2.8"/>
 `,curtain:qt`
  <path d="M3 4.5h18"/>
  <path d="M5 4.5h5.2c-.3 5.2-1.2 10.6-3.2 15.5H5V4.5z" class="dev-ic-fill"/>
  <path d="M19 4.5h-5.2c.3 5.2 1.2 10.6 3.2 15.5H19V4.5z" class="dev-ic-fill"/>
 `,sheer:qt`
  <path d="M3 4.5h18M5 4.5v15.5M19 4.5v15.5M8.2 4.5c-.2 5.4-.8 10.5-1.8 15.5M15.8 4.5c.2 5.4.8 10.5 1.8 15.5"/>
  <path d="M10.8 8v10M13.2 8v10" stroke-dasharray="1.8 2.4" opacity=".68"/>
 `,climate:qt`
  <rect x="3" y="4.5" width="18" height="8.5" rx="2.3" class="dev-ic-fill"/>
  <path d="M6.5 10h11M16.2 7.2h.01M8.5 16c-.6 1.2-.6 2.3 0 3.5M12 16v3.5M15.5 16c.6 1.2.6 2.3 0 3.5"/>
 `,camera:qt`
  <circle cx="12" cy="9.8" r="6" class="dev-ic-fill"/>
  <circle cx="12" cy="9.8" r="2.2"/>
  <path d="M12 15.8v3.7M8 19.5h8"/>
 `,water_heater:qt`
  <path d="M5.5 9.5h10.5v5.8a4.2 4.2 0 0 1-4.2 4.2H9.7a4.2 4.2 0 0 1-4.2-4.2V9.5z" class="dev-ic-fill"/>
  <path d="M16 11h1.6a2.1 2.1 0 0 1 0 4.2H16M9 6.5c0-1 .7-1.4.7-2.4M12.5 6.5c0-1 .7-1.4.7-2.4"/>
 `,water_alert:qt`
  <path d="M12 3.5C9 7.5 6.8 10.6 6.8 13.7a5.2 5.2 0 0 0 10.4 0c0-3.1-2.2-6.2-5.2-10.2z" class="dev-ic-fill"/>
  <path d="M12 10.6v3.2M12 16.2h.01"/>
 `,air_fresh:qt`
  <path d="M3.5 8.5h11a2.2 2.2 0 1 0-2-3.1M3.5 12.5h14.5a2.2 2.2 0 1 1-2 3.1M3.5 16.5h8.2a2 2 0 1 1-1.8 2.8"/>
 `,fan:qt`
  <circle cx="12" cy="12" r="2" class="dev-ic-fill"/>
  <path d="M12 10V5.6a2.4 2.4 0 0 1 4.4-1.2M14 12h4.4a2.4 2.4 0 0 1 1.2 4.4M12 14v4.4a2.4 2.4 0 0 1-4.4 1.2M10 12H5.6a2.4 2.4 0 0 1-1.2-4.4"/>
 `,humidifier:qt`
  <rect x="6.5" y="10.5" width="11" height="9.5" rx="2.5" class="dev-ic-fill"/>
  <path d="M9.5 15.2h5M9.2 7.5c0-1 .6-1.5.6-2.5M12 7.5V4M14.8 7.5c0-1 .6-1.5.6-2.5"/>
 `,speaker:qt`
  <rect x="6" y="3.5" width="12" height="17" rx="2.5"/>
  <circle cx="12" cy="7.5" r=".8" fill="currentColor" stroke="none"/>
  <circle cx="12" cy="14.5" r="3" class="dev-ic-fill"/>
 `,plug:qt`
  <rect x="4.5" y="4.5" width="15" height="15" rx="3" class="dev-ic-fill"/>
  <path d="M9.5 9.2v2.4M14.5 9.2v2.4M12 14v1.8"/>
 `,switch:qt`
  <rect x="5" y="3.5" width="14" height="17" rx="2.5"/>
  <rect x="9.5" y="7.5" width="5" height="9" rx="1.2" class="dev-ic-fill"/>
  <path d="M9.5 12h5"/>
 `,thermometer:qt`
  <path d="M14 14.3V5.5a2 2 0 0 0-4 0v8.8a3.4 3.4 0 1 0 4 0z" class="dev-ic-fill"/>
  <path d="M12 11.5v5.3"/>
 `,humidity:qt`
  <path d="M12 3.5C9 7.5 6.8 10.6 6.8 13.7a5.2 5.2 0 0 0 10.4 0c0-3.1-2.2-6.2-5.2-10.2z" class="dev-ic-fill"/>
  <path d="M9.8 15.8l4.4-4.4M10.2 12h.01M13.8 15.4h.01"/>
 `,presence:qt`
  <circle cx="12" cy="7.6" r="2.4" class="dev-ic-fill"/>
  <path d="M7.5 19.2a4.5 4.5 0 0 1 9 0M5 11.2a7.5 7.5 0 0 1 2.2-5.2M19 11.2a7.5 7.5 0 0 0-2.2-5.2"/>
 `,illuminance:qt`
  <circle cx="12" cy="12" r="3.6" class="dev-ic-fill"/>
  <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18"/>
 `,battery:qt`
  <rect x="3.8" y="7.5" width="14.6" height="9" rx="2" class="dev-ic-fill"/>
  <path d="M20.4 10.4v3.2M8 10.8v2.4M11.6 10.8v2.4"/>
 `,network:qt`
  <path d="M4.2 9.8a11 11 0 0 1 15.6 0M7.4 13.2a6.6 6.6 0 0 1 9.2 0M10.6 16.6a2.4 2.4 0 0 1 2.8 0"/>
  <circle cx="12" cy="19.2" r=".9" fill="currentColor" stroke="none"/>
 `,pet_feeder:qt`
  <path d="M5 13h14l1.2 5.2a1.4 1.4 0 0 1-1.36 1.8H5.16a1.4 1.4 0 0 1-1.36-1.8L5 13z" class="dev-ic-fill"/>
  <path d="M7.8 13a4.2 4.2 0 0 1 8.4 0"/>
  <circle cx="10.2" cy="7.2" r=".9" fill="currentColor" stroke="none"/>
  <circle cx="13.8" cy="7.2" r=".9" fill="currentColor" stroke="none"/>
 `,gauge:qt`
  <path d="M4.6 16.8a8.4 8.4 0 1 1 14.8 0M12 15.2l3.4-4.4"/>
  <circle cx="12" cy="15.2" r="1.4" class="dev-ic-fill"/>
 `};function Zh(i){if(i.appliance)return i.appliance;if(i.name==="电视")return"tv";if(i.lamp)return i.spot!=null||i.name.includes("射灯")?"spot":"lamp";if(i.track)return i.sheer?"sheer":"curtain";switch(i.kind){case"climate":return"climate";case"camera":return"camera";case"water_heater":return"water_heater";case"binary_sensor":return"water_alert";case"fan":return i.name.includes("新风")||i.id.includes("air_fresh")?"air_fresh":"fan";case"humidifier":return"humidifier";case"media_player":return"speaker";case"cover":return"airer";case"vacuum":return"vacuum";case"switch":return i.name.includes("插座")?"plug":"switch";case"light":return"lamp";default:return i.name==="温度"?"thermometer":i.name==="湿度"?"humidity":i.name==="人体存在"?"presence":i.name==="照度"?"illuminance":i.name==="电量"?"battery":i.name.includes("联网")?"network":i.name.includes("饭碗")||i.id.includes("pet_feeder")?"pet_feeder":"gauge"}}function Kh(i){return I`<svg class="dev-ic" viewBox="0 0 24 24" aria-hidden="true">${jh[i]}</svg>`}function cr(i){return Kh(Zh(i))}const ba="160",Jh=0,ml=1,Qh=2,gl=1,vl=2,yn=3,Nn=0,Ve=1,We=2,$n=0,Ri=1,_a=2,xl=3,bl=4,tu=5,ai=100,eu=101,nu=102,_l=103,yl=104,iu=200,su=201,ru=202,au=203,ya=204,Ma=205,ou=206,lu=207,cu=208,du=209,hu=210,uu=211,fu=212,pu=213,mu=214,gu=0,vu=1,xu=2,dr=3,bu=4,_u=5,yu=6,Mu=7,Ml=0,wu=1,Su=2,On=0,Eu=1,Tu=2,Au=3,Ru=4,Cu=5,Pu=6,wl=300,Ci=301,Pi=302,wa=303,Sa=304,hr=306,Ea=1e3,on=1001,Ta=1002,Ae=1003,Sl=1004,Aa=1005,Re=1006,Lu=1007,Li=1008,Fn=1009,ku=1010,Iu=1011,Ra=1012,El=1013,Bn=1014,zn=1015,As=1016,Tl=1017,Al=1018,oi=1020,Uu=1021,ln=1023,Du=1024,Nu=1025,li=1026,ki=1027,$u=1028,Rl=1029,Ou=1030,Cl=1031,Pl=1033,Ca=33776,Pa=33777,La=33778,ka=33779,Ll=35840,kl=35841,Il=35842,Ul=35843,Dl=36196,Nl=37492,$l=37496,Ol=37808,Fl=37809,Bl=37810,zl=37811,Hl=37812,Vl=37813,Gl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,jl=37819,Zl=37820,Kl=37821,Ia=36492,Jl=36494,Ql=36495,Fu=36283,tc=36284,ec=36285,nc=36286,ic=3e3,ci=3001,Bu=3200,zu=3201,sc=0,Hu=1,Je="",be="srgb",Mn="srgb-linear",Ua="display-p3",ur="display-p3-linear",fr="linear",ce="srgb",pr="rec709",mr="p3",Ii=7680,rc=519,Vu=512,Gu=513,Wu=514,ac=515,Xu=516,qu=517,Yu=518,ju=519,Da=35044,oc="300 es",Na=1035,wn=2e3,gr=2001;class Ui{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lc=1234567;const Rs=Math.PI/180,Cs=180/Math.PI;function fn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function $a(i,t){return(i%t+t)%t}function Zu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ku(i,t,e){return i!==t?(e-i)/(t-i):0}function Ps(i,t,e){return(1-e)*i+e*t}function Ju(i,t,e,n){return Ps(i,t,1-Math.exp(-e*n))}function Qu(i,t=1){return t-Math.abs($a(i,t*2)-t)}function tf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ef(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function nf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sf(i,t){return i+Math.random()*(t-i)}function rf(i){return i*(.5-Math.random())}function af(i){i!==void 0&&(lc=i);let t=lc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function of(i){return i*Rs}function lf(i){return i*Cs}function Oa(i){return(i&i-1)===0&&i!==0}function cf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function df(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),d=r((t+n)/2),c=a((t+n)/2),h=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*c,l*h,l*u,o*d);break;case"YZY":i.set(l*u,o*c,l*h,o*d);break;case"ZXZ":i.set(l*h,l*u,o*c,o*d);break;case"XZX":i.set(o*c,l*g,l*f,o*d);break;case"YXY":i.set(l*f,o*c,l*g,o*d);break;case"ZYZ":i.set(l*g,l*f,o*c,o*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xe={DEG2RAD:Rs,RAD2DEG:Cs,generateUUID:fn,clamp:Ce,euclideanModulo:$a,mapLinear:Zu,inverseLerp:Ku,lerp:Ps,damp:Ju,pingpong:Qu,smoothstep:tf,smootherstep:ef,randInt:nf,randFloat:sf,randFloatSpread:rf,seededRandom:af,degToRad:of,radToDeg:lf,isPowerOfTwo:Oa,ceilPowerOfTwo:cf,floorPowerOfTwo:vr,setQuaternionFromProperEuler:df,normalize:se,denormalize:pn};class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,r,a,o,l,d){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,d)}set(t,e,n,s,r,a,o,l,d){const c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],d=n[1],c=n[4],h=n[7],u=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],x=s[4],b=s[7],S=s[2],A=s[5],w=s[8];return r[0]=a*v+o*_+l*S,r[3]=a*m+o*x+l*A,r[6]=a*p+o*b+l*w,r[1]=d*v+c*_+h*S,r[4]=d*m+c*x+h*A,r[7]=d*p+c*b+h*w,r[2]=u*v+f*_+g*S,r[5]=u*m+f*x+g*A,r[8]=u*p+f*b+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],d=t[7],c=t[8];return e*a*c-e*o*d-n*r*c+n*o*l+s*r*d-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],d=t[7],c=t[8],h=c*a-o*d,u=o*l-c*r,f=d*r-a*l,g=e*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*d-c*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(c*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-d*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),d=Math.sin(r);return this.set(n*l,n*d,-n*(l*a+d*o)+a+t,-s*d,s*l,-s*(-d*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fa=new jt;function cc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){const i=xr("canvas");return i.style.display="block",i}const dc={};function Ls(i){i in dc||(dc[i]=!0,console.warn(i))}const hc=new jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),uc=new jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),br={[Mn]:{transfer:fr,primaries:pr,toReference:i=>i,fromReference:i=>i},[be]:{transfer:ce,primaries:pr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ur]:{transfer:fr,primaries:mr,toReference:i=>i.applyMatrix3(uc),fromReference:i=>i.applyMatrix3(hc)},[Ua]:{transfer:ce,primaries:mr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(uc),fromReference:i=>i.applyMatrix3(hc).convertLinearToSRGB()}},uf=new Set([Mn,ur]),re={enabled:!0,_workingColorSpace:Mn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!uf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=br[t].toReference,s=br[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return br[i].primaries},getTransfer:function(i){return i===Je?fr:br[i].transfer}};function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ba(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ni;class fc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ni===void 0&&(Ni=xr("canvas")),Ni.width=t.width,Ni.height=t.height;const n=Ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ff=0;class pc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=fn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(za(s[a].image)):r.push(za(s[a]))}else r=za(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pf=0;class Oe extends Ui{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=on,s=on,r=Re,a=Li,o=ln,l=Fn,d=Oe.DEFAULT_ANISOTROPY,c=Je){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=fn(),this.name="",this.source=new pc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Ls("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===ci?be:Je),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ea:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ea:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ls("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===be?ci:ic}set encoding(t){Ls("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ci?be:Je}}Oe.DEFAULT_IMAGE=null,Oe.DEFAULT_MAPPING=wl,Oe.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,d=l[0],c=l[4],h=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(d+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(d+1)/2,b=(f+1)/2,S=(p+1)/2,A=(c+u)/4,w=(h+v)/4,O=(g+m)/4;return x>b&&x>S?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=w/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=O/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=w/r,s=O/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-v)/_,this.z=(u-c)/_,this.w=Math.acos((d+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mf extends Ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&(Ls("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ci?be:Je),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Oe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new pc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends mf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mc extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gf extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ks{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],d=n[s+1],c=n[s+2],h=n[s+3];const u=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=d,t[e+2]=c,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==u||d!==f||c!==g){let m=1-o;const p=l*u+d*f+c*g+h*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const S=Math.sqrt(x),A=Math.atan2(S,p*_);m=Math.sin(m*A)/S,o=Math.sin(o*A)/S}const b=o*_;if(l=l*m+u*b,d=d*m+f*b,c=c*m+g*b,h=h*m+v*b,m===1-o){const S=1/Math.sqrt(l*l+d*d+c*c+h*h);l*=S,d*=S,c*=S,h*=S}}t[e]=l,t[e+1]=d,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],d=n[s+2],c=n[s+3],h=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+c*h+l*f-d*u,t[e+1]=l*g+c*u+d*h-o*f,t[e+2]=d*g+c*f+o*u-l*h,t[e+3]=c*g-o*h-l*u-d*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,d=o(n/2),c=o(s/2),h=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*c*h+d*f*g,this._y=d*f*h-u*c*g,this._z=d*c*g+u*f*h,this._w=d*c*h-u*f*g;break;case"YXZ":this._x=u*c*h+d*f*g,this._y=d*f*h-u*c*g,this._z=d*c*g-u*f*h,this._w=d*c*h+u*f*g;break;case"ZXY":this._x=u*c*h-d*f*g,this._y=d*f*h+u*c*g,this._z=d*c*g+u*f*h,this._w=d*c*h-u*f*g;break;case"ZYX":this._x=u*c*h-d*f*g,this._y=d*f*h+u*c*g,this._z=d*c*g-u*f*h,this._w=d*c*h+u*f*g;break;case"YZX":this._x=u*c*h+d*f*g,this._y=d*f*h+u*c*g,this._z=d*c*g-u*f*h,this._w=d*c*h-u*f*g;break;case"XZY":this._x=u*c*h-d*f*g,this._y=d*f*h-u*c*g,this._z=d*c*g+u*f*h,this._w=d*c*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],d=e[2],c=e[6],h=e[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-d)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+d)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-d)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+d)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,d=e._z,c=e._w;return this._x=n*c+a*o+s*d-r*l,this._y=s*c+a*l+r*o-n*d,this._z=r*c+a*d+n*l-s*o,this._w=a*c-n*o-s*l-r*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const d=Math.sqrt(l),c=Math.atan2(d,o),h=Math.sin((1-e)*c)/d,u=Math.sin(e*c)/d;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,d=2*(a*s-o*n),c=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*d+a*h-o*c,this.y=n+l*c+o*d-r*h,this.z=s+l*h+r*c-a*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ha=new B,gc=new ks;class Is{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),yr.subVectors(this.max,Us),$i.subVectors(t.a,Us),Oi.subVectors(t.b,Us),Fi.subVectors(t.c,Us),Hn.subVectors(Oi,$i),Vn.subVectors(Fi,Oi),hi.subVectors($i,Fi);let e=[0,-Hn.z,Hn.y,0,-Vn.z,Vn.y,0,-hi.z,hi.y,Hn.z,0,-Hn.x,Vn.z,0,-Vn.x,hi.z,0,-hi.x,-Hn.y,Hn.x,0,-Vn.y,Vn.x,0,-hi.y,hi.x,0];return!Va(e,$i,Oi,Fi,yr)||(e=[1,0,0,0,1,0,0,0,1],!Va(e,$i,Oi,Fi,yr))?!1:(Mr.crossVectors(Hn,Vn),e=[Mr.x,Mr.y,Mr.z],Va(e,$i,Oi,Fi,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Sn=[new B,new B,new B,new B,new B,new B,new B,new B],cn=new B,_r=new Is,$i=new B,Oi=new B,Fi=new B,Hn=new B,Vn=new B,hi=new B,Us=new B,yr=new B,Mr=new B,ui=new B;function Va(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);const o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=t.dot(ui),d=e.dot(ui),c=n.dot(ui);if(Math.max(-Math.max(l,d,c),Math.min(l,d,c))>o)return!1}return!0}const vf=new Is,Ds=new B,Ga=new B;class wr{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):vf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);const e=Ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(Ga)),this.expandByPoint(Ds.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new B,Wa=new B,Sr=new B,Gn=new B,Xa=new B,Er=new B,qa=new B;class Ya{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wa.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(Wa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Sr),o=Gn.dot(this.direction),l=-Gn.dot(Sr),d=Gn.lengthSq(),c=Math.abs(1-a*a);let h,u,f,g;if(c>0)if(h=a*l-o,u=a*o-l,g=r*c,h>=0)if(u>=-g)if(u<=g){const v=1/c;h*=v,u*=v,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+d}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+d;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+d;else u<=-g?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+d):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+d):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+d);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Wa).addScaledVector(Sr,u),f}intersectSphere(t,e){En.subVectors(t.center,this.origin);const n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const d=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return d>=0?(n=(t.min.x-u.x)*d,s=(t.max.x-u.x)*d):(n=(t.max.x-u.x)*d,s=(t.min.x-u.x)*d),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){Xa.subVectors(e,t),Er.subVectors(n,t),qa.crossVectors(Xa,Er);let a=this.direction.dot(qa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gn.subVectors(this.origin,t);const l=o*this.direction.dot(Er.crossVectors(Gn,Er));if(l<0)return null;const d=o*this.direction.dot(Xa.cross(Gn));if(d<0||l+d>a)return null;const c=-o*Gn.dot(qa);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,s,r,a,o,l,d,c,h,u,f,g,v,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,d,c,h,u,f,g,v,m)}set(t,e,n,s,r,a,o,l,d,c,h,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=d,p[6]=c,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),d=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=a*c,f=a*h,g=o*c,v=o*h;e[0]=l*c,e[4]=-l*h,e[8]=d,e[1]=f+g*d,e[5]=u-v*d,e[9]=-o*l,e[2]=v-u*d,e[6]=g+f*d,e[10]=a*l}else if(t.order==="YXZ"){const u=l*c,f=l*h,g=d*c,v=d*h;e[0]=u+v*o,e[4]=g*o-f,e[8]=a*d,e[1]=a*h,e[5]=a*c,e[9]=-o,e[2]=f*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*c,f=l*h,g=d*c,v=d*h;e[0]=u-v*o,e[4]=-a*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*c,e[9]=v-u*o,e[2]=-a*d,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*c,f=a*h,g=o*c,v=o*h;e[0]=l*c,e[4]=g*d-f,e[8]=u*d+v,e[1]=l*h,e[5]=v*d+u,e[9]=f*d-g,e[2]=-d,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*d,g=o*l,v=o*d;e[0]=l*c,e[4]=v-u*h,e[8]=g*h+f,e[1]=h,e[5]=a*c,e[9]=-o*c,e[2]=-d*c,e[6]=f*h+g,e[10]=u-v*h}else if(t.order==="XZY"){const u=a*l,f=a*d,g=o*l,v=o*d;e[0]=l*c,e[4]=-h,e[8]=d*c,e[1]=u*h+v,e[5]=a*c,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*c,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xf,t,bf)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Wn.crossVectors(n,qe),Wn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Wn.crossVectors(n,qe)),Wn.normalize(),Tr.crossVectors(qe,Wn),s[0]=Wn.x,s[4]=Tr.x,s[8]=qe.x,s[1]=Wn.y,s[5]=Tr.y,s[9]=qe.y,s[2]=Wn.z,s[6]=Tr.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],d=n[12],c=n[1],h=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],x=n[7],b=n[11],S=n[15],A=s[0],w=s[4],O=s[8],E=s[12],M=s[1],L=s[5],k=s[9],U=s[13],P=s[2],R=s[6],F=s[10],H=s[14],Y=s[3],G=s[7],ot=s[11],nt=s[15];return r[0]=a*A+o*M+l*P+d*Y,r[4]=a*w+o*L+l*R+d*G,r[8]=a*O+o*k+l*F+d*ot,r[12]=a*E+o*U+l*H+d*nt,r[1]=c*A+h*M+u*P+f*Y,r[5]=c*w+h*L+u*R+f*G,r[9]=c*O+h*k+u*F+f*ot,r[13]=c*E+h*U+u*H+f*nt,r[2]=g*A+v*M+m*P+p*Y,r[6]=g*w+v*L+m*R+p*G,r[10]=g*O+v*k+m*F+p*ot,r[14]=g*E+v*U+m*H+p*nt,r[3]=_*A+x*M+b*P+S*Y,r[7]=_*w+x*L+b*R+S*G,r[11]=_*O+x*k+b*F+S*ot,r[15]=_*E+x*U+b*H+S*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],d=t[13],c=t[2],h=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*d*h-r*o*u+n*d*u+s*o*f-n*l*f)+v*(+e*l*f-e*d*u+r*a*u-s*a*f+s*d*c-r*l*c)+m*(+e*d*h-e*o*f-r*a*h+n*a*f+r*o*c-n*d*c)+p*(-s*o*c-e*l*h+e*o*u+s*a*h-n*a*u+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],d=t[7],c=t[8],h=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=h*m*d-v*u*d+v*l*f-o*m*f-h*l*p+o*u*p,x=g*u*d-c*m*d-g*l*f+a*m*f+c*l*p-a*u*p,b=c*v*d-g*h*d+g*o*f-a*v*f-c*o*p+a*h*p,S=g*h*l-c*v*l-g*o*u+a*v*u+c*o*m-a*h*m,A=e*_+n*x+s*b+r*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=_*w,t[1]=(v*u*r-h*m*r-v*s*f+n*m*f+h*s*p-n*u*p)*w,t[2]=(o*m*r-v*l*r+v*s*d-n*m*d-o*s*p+n*l*p)*w,t[3]=(h*l*r-o*u*r-h*s*d+n*u*d+o*s*f-n*l*f)*w,t[4]=x*w,t[5]=(c*m*r-g*u*r+g*s*f-e*m*f-c*s*p+e*u*p)*w,t[6]=(g*l*r-a*m*r-g*s*d+e*m*d+a*s*p-e*l*p)*w,t[7]=(a*u*r-c*l*r+c*s*d-e*u*d-a*s*f+e*l*f)*w,t[8]=b*w,t[9]=(g*h*r-c*v*r-g*n*f+e*v*f+c*n*p-e*h*p)*w,t[10]=(a*v*r-g*o*r+g*n*d-e*v*d-a*n*p+e*o*p)*w,t[11]=(c*o*r-a*h*r-c*n*d+e*h*d+a*n*f-e*o*f)*w,t[12]=S*w,t[13]=(c*v*s-g*h*s+g*n*u-e*v*u-c*n*m+e*h*m)*w,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*w,t[15]=(a*h*s-c*o*s+c*n*l-e*h*l-a*n*u+e*o*u)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,d=r*a,c=r*o;return this.set(d*a+n,d*o-s*l,d*l+s*o,0,d*o+s*l,c*o+n,c*l-s*a,0,d*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,d=r+r,c=a+a,h=o+o,u=r*d,f=r*c,g=r*h,v=a*c,m=a*h,p=o*h,_=l*d,x=l*c,b=l*h,S=n.x,A=n.y,w=n.z;return s[0]=(1-(v+p))*S,s[1]=(f+b)*S,s[2]=(g-x)*S,s[3]=0,s[4]=(f-b)*A,s[5]=(1-(u+p))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+x)*w,s[9]=(m-_)*w,s[10]=(1-(u+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Bi.set(s[0],s[1],s[2]).length();const a=Bi.set(s[4],s[5],s[6]).length(),o=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);const d=1/r,c=1/a,h=1/o;return dn.elements[0]*=d,dn.elements[1]*=d,dn.elements[2]*=d,dn.elements[4]*=c,dn.elements[5]*=c,dn.elements[6]*=c,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,e.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=wn){const l=this.elements,d=2*r/(e-t),c=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(o===wn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===gr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn){const l=this.elements,d=1/(e-t),c=1/(n-s),h=1/(a-r),u=(e+t)*d,f=(n+s)*c;let g,v;if(o===wn)g=(a+r)*h,v=-2*h;else if(o===gr)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*d,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bi=new B,dn=new fe,xf=new B(0,0,0),bf=new B(1,1,1),Wn=new B,Tr=new B,qe=new B,vc=new fe,xc=new ks;class Ar{constructor(t=0,e=0,n=0,s=Ar.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],d=s[5],c=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,d),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,d),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ar.DEFAULT_ORDER="XYZ";class ja{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _f=0;const bc=new B,zi=new ks,Tn=new fe,Rr=new B,Ns=new B,yf=new B,Mf=new ks,_c=new B(1,0,0),yc=new B(0,1,0),Mc=new B(0,0,1),wf={type:"added"},Sf={type:"removed"};class _e extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new B,e=new Ar,n=new ks,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new jt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(Mc,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(Mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Ns,Rr,this.up):Tn.lookAt(Rr,Ns,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Tn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(wf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sf)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,yf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Mf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let d=0,c=l.length;d<c;d++){const h=l[d];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,d=this.material.length;l<d;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),d=a(t.textures),c=a(t.images),h=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),d.length>0&&(n.textures=d),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const d in o){const c=o[d];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new B(0,1,0),_e.DEFAULT_MATRIX_AUTO_UPDATE=!0,_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new B,An=new B,Za=new B,Rn=new B,Hi=new B,Vi=new B,wc=new B,Ka=new B,Ja=new B,Qa=new B;let Cr=!1;class Qe{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),An.subVectors(n,e),Za.subVectors(t,e);const a=hn.dot(hn),o=hn.dot(An),l=hn.dot(Za),d=An.dot(An),c=An.dot(Za),h=a*d-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(d*l-o*c)*u,g=(a*c-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getUV(t,e,n,s,r,a,o,l){return Cr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cr=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(a,Rn.y),l.addScaledVector(o,Rn.z),l)}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),An.subVectors(t,e),hn.cross(An).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),hn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Cr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cr=!0),Qe.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return Qe.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Hi.subVectors(s,n),Vi.subVectors(r,n),Ka.subVectors(t,n);const l=Hi.dot(Ka),d=Vi.dot(Ka);if(l<=0&&d<=0)return e.copy(n);Ja.subVectors(t,s);const c=Hi.dot(Ja),h=Vi.dot(Ja);if(c>=0&&h<=c)return e.copy(s);const u=l*h-c*d;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(Hi,a);Qa.subVectors(t,r);const f=Hi.dot(Qa),g=Vi.dot(Qa);if(g>=0&&f<=g)return e.copy(r);const v=f*d-l*g;if(v<=0&&d>=0&&g<=0)return o=d/(d-g),e.copy(n).addScaledVector(Vi,o);const m=c*g-f*h;if(m<=0&&h-c>=0&&f-g>=0)return wc.subVectors(r,s),o=(h-c)/(h-c+(f-g)),e.copy(s).addScaledVector(wc,o);const p=1/(m+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(Hi,a).addScaledVector(Vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Sc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function to(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=$a(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=to(a,r,t+1/3),this.g=to(a,r,t),this.b=to(a,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=Sc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Ba(t.r),this.g=Ba(t.g),this.b=Ba(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return re.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Ce(Ie.r*255,0,255))*65536+Math.round(Ce(Ie.g*255,0,255))*256+Math.round(Ce(Ie.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,s=Ie.g,r=Ie.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,d;const c=(o+a)/2;if(o===a)l=0,d=0;else{const h=a-o;switch(d=c<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=d,t.l=c,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=be){re.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,s=Ie.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Pr);const n=Ps(Xn.h,Pr.h,e),s=Ps(Xn.s,Pr.s,e),r=Ps(Xn.l,Pr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Vt;Vt.NAMES=Sc;let Ef=0;class qn extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=fn(),this.name="",this.type="Material",this.blending=Ri,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=Ma,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Cn extends qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new B,Lr=new vt;class Pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Da,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Da&&(t.usage=this.usage),t}}class Ec extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tc extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Tf=0;const tn=new fe,eo=new _e,Gi=new B,Ye=new Is,$s=new Is,Ee=new B;class me extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=fn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cc(t)?Tc:Ec)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return eo.lookAt(t),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ee(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Ye.min,$s.min),Ye.expandByPoint(Ee),Ee.addVectors(Ye.max,$s.max),Ye.expandByPoint(Ee)):(Ye.expandByPoint($s.min),Ye.expandByPoint($s.max))}Ye.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let d=0,c=o.count;d<c;d++)Ee.fromBufferAttribute(o,d),l&&(Gi.fromBufferAttribute(t,d),Ee.add(Gi)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,d=[],c=[];for(let M=0;M<o;M++)d[M]=new B,c[M]=new B;const h=new B,u=new B,f=new B,g=new vt,v=new vt,m=new vt,p=new B,_=new B;function x(M,L,k){h.fromArray(s,M*3),u.fromArray(s,L*3),f.fromArray(s,k*3),g.fromArray(a,M*2),v.fromArray(a,L*2),m.fromArray(a,k*2),u.sub(h),f.sub(h),v.sub(g),m.sub(g);const U=1/(v.x*m.y-m.x*v.y);isFinite(U)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-v.y).multiplyScalar(U),_.copy(f).multiplyScalar(v.x).addScaledVector(u,-m.x).multiplyScalar(U),d[M].add(p),d[L].add(p),d[k].add(p),c[M].add(_),c[L].add(_),c[k].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let M=0,L=b.length;M<L;++M){const k=b[M],U=k.start,P=k.count;for(let R=U,F=U+P;R<F;R+=3)x(n[R+0],n[R+1],n[R+2])}const S=new B,A=new B,w=new B,O=new B;function E(M){w.fromArray(r,M*3),O.copy(w);const L=d[M];S.copy(L),S.sub(w.multiplyScalar(w.dot(L))).normalize(),A.crossVectors(O,L);const U=A.dot(c[M])<0?-1:1;l[M*4]=S.x,l[M*4+1]=S.y,l[M*4+2]=S.z,l[M*4+3]=U}for(let M=0,L=b.length;M<L;++M){const k=b[M],U=k.start,P=k.count;for(let R=U,F=U+P;R<F;R+=3)E(n[R+0]),E(n[R+1]),E(n[R+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,d=new B,c=new B,h=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),d.fromBufferAttribute(n,m),o.add(c),l.add(c),d.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,d.x,d.y,d.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){const d=o.array,c=o.itemSize,h=o.normalized,u=new d.constructor(l.length*c);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let p=0;p<c;p++)u[g++]=d[f++]}return new Pe(u,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],d=t(l,n);e.setAttribute(o,d)}const r=this.morphAttributes;for(const o in r){const l=[],d=r[o];for(let c=0,h=d.length;c<h;c++){const u=d[c],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const d=a[o];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(t[d]=l[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const d=n[l];t.data.attributes[l]=d.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],c=[];for(let h=0,u=d.length;h<u;h++){const f=d[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const d in s){const c=s[d];this.setAttribute(d,c.clone(e))}const r=t.morphAttributes;for(const d in r){const c=[],h=r[d];for(let u=0,f=h.length;u<f;u++)c.push(h[u].clone(e));this.morphAttributes[d]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let d=0,c=a.length;d<c;d++){const h=a[d];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ac=new fe,fi=new Ya,kr=new wr,Rc=new B,Wi=new B,Xi=new B,qi=new B,no=new B,Ir=new B,Ur=new vt,Dr=new vt,Nr=new vt,Cc=new B,Pc=new B,Lc=new B,$r=new B,Or=new B;class Jt extends _e{constructor(t=new me,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ir.set(0,0,0);for(let l=0,d=r.length;l<d;l++){const c=o[l],h=r[l];c!==0&&(no.fromBufferAttribute(h,t),a?Ir.addScaledVector(no,c):Ir.addScaledVector(no.sub(e),c))}e.add(Ir)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(kr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(kr,Rc)===null||fi.origin.distanceToSquared(Rc)>(t.far-t.near)**2))&&(Ac.copy(r).invert(),fi.copy(t.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,d=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,S=x;b<S;b+=3){const A=o.getX(b),w=o.getX(b+1),O=o.getX(b+2);s=Fr(this,p,t,n,d,c,h,A,w,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),x=o.getX(m+1),b=o.getX(m+2);s=Fr(this,a,t,n,d,c,h,_,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,S=x;b<S;b+=3){const A=b,w=b+1,O=b+2;s=Fr(this,p,t,n,d,c,h,A,w,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,x=m+1,b=m+2;s=Fr(this,a,t,n,d,c,h,_,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Af(i,t,e,n,s,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Nn,o),l===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(Or);return d<e.near||d>e.far?null:{distance:d,point:Or.clone(),object:i}}function Fr(i,t,e,n,s,r,a,o,l,d){i.getVertexPosition(o,Wi),i.getVertexPosition(l,Xi),i.getVertexPosition(d,qi);const c=Af(i,t,e,n,Wi,Xi,qi,$r);if(c){s&&(Ur.fromBufferAttribute(s,o),Dr.fromBufferAttribute(s,l),Nr.fromBufferAttribute(s,d),c.uv=Qe.getInterpolation($r,Wi,Xi,qi,Ur,Dr,Nr,new vt)),r&&(Ur.fromBufferAttribute(r,o),Dr.fromBufferAttribute(r,l),Nr.fromBufferAttribute(r,d),c.uv1=Qe.getInterpolation($r,Wi,Xi,qi,Ur,Dr,Nr,new vt),c.uv2=c.uv1),a&&(Cc.fromBufferAttribute(a,o),Pc.fromBufferAttribute(a,l),Lc.fromBufferAttribute(a,d),c.normal=Qe.getInterpolation($r,Wi,Xi,qi,Cc,Pc,Lc,new B),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const h={a:o,b:l,c:d,normal:new B,materialIndex:0};Qe.getNormal(Wi,Xi,qi,h.normal),c.face=h}return c}class oe extends me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],d=[],c=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2));function g(v,m,p,_,x,b,S,A,w,O,E){const M=b/w,L=S/O,k=b/2,U=S/2,P=A/2,R=w+1,F=O+1;let H=0,Y=0;const G=new B;for(let ot=0;ot<F;ot++){const nt=ot*L-U;for(let lt=0;lt<R;lt++){const V=lt*M-k;G[v]=V*_,G[m]=nt*x,G[p]=P,d.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[p]=A>0?1:-1,c.push(G.x,G.y,G.z),h.push(lt/w),h.push(1-ot/O),H+=1}}for(let ot=0;ot<O;ot++)for(let nt=0;nt<w;nt++){const lt=u+nt+R*ot,V=u+nt+R*(ot+1),tt=u+(nt+1)+R*(ot+1),ct=u+(nt+1)+R*ot;l.push(lt,V,ct),l.push(V,tt,ct),Y+=6}o.addGroup(f,Y,E),f+=Y,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Yi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fe(i){const t={};for(let e=0;e<i.length;e++){const n=Yi(i[e]);for(const s in n)t[s]=n[s]}return t}function Rf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kc(i){return i.getRenderTarget()===null?i.outputColorSpace:re.workingColorSpace}const Cf={clone:Yi,merge:Fe};var Pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pf,this.fragmentShader=Lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=Rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ic extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class je extends Ic{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,d=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/d,s*=a.width/l,n*=a.height/d}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ji=-90,Zi=1;class kf extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(ji,Zi,t,e);s.layers=this.layers,this.add(s);const r=new je(ji,Zi,t,e);r.layers=this.layers,this.add(r);const a=new je(ji,Zi,t,e);a.layers=this.layers,this.add(a);const o=new je(ji,Zi,t,e);o.layers=this.layers,this.add(o);const l=new je(ji,Zi,t,e);l.layers=this.layers,this.add(l);const d=new je(ji,Zi,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const d of e)this.remove(d);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,d,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,d),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Uc extends Oe{constructor(t,e,n,s,r,a,o,l,d,c){t=t!==void 0?t:[],e=e!==void 0?e:Ci,super(t,e,n,s,r,a,o,l,d,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class If extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Ls("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ci?be:Je),this.texture=new Uc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Re}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oe(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:$n});r.uniforms.tEquirect.value=e;const a=new Jt(s,r),o=e.minFilter;return e.minFilter===Li&&(e.minFilter=Re),new kf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const io=new B,Uf=new B,Df=new jt;class mi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=io.subVectors(n,e).cross(Uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(io),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Df.getNormalMatrix(t),s=this.coplanarPoint(io).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new wr,Br=new B;class so{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],d=s[4],c=s[5],h=s[6],u=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],x=s[14],b=s[15];if(n[0].setComponents(l-r,u-d,m-f,b-p).normalize(),n[1].setComponents(l+r,u+d,m+f,b+p).normalize(),n[2].setComponents(l+a,u+c,m+g,b+_).normalize(),n[3].setComponents(l-a,u-c,m-g,b-_).normalize(),n[4].setComponents(l-o,u-h,m-v,b-x).normalize(),e===wn)n[5].setComponents(l+o,u+h,m+v,b+x).normalize();else if(e===gr)n[5].setComponents(o,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Br.x=s.normal.x>0?t.max.x:t.min.x,Br.y=s.normal.y>0?t.max.y:t.min.y,Br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Dc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nf(i,t){const e=t.isWebGL2,n=new WeakMap;function s(d,c){const h=d.array,u=d.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,u),d.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(h instanceof Uint16Array)if(d.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:d.version,size:f}}function r(d,c,h){const u=c.array,f=c._updateRange,g=c.updateRanges;if(i.bindBuffer(h,d),f.count===-1&&g.length===0&&i.bufferSubData(h,0,u),g.length!==0){for(let v=0,m=g.length;v<m;v++){const p=g[v];e?i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}c.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(h,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):i.bufferSubData(h,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),c.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function o(d){d.isInterleavedBufferAttribute&&(d=d.data);const c=n.get(d);c&&(i.deleteBuffer(c.buffer),n.delete(d))}function l(d,c){if(d.isGLBufferAttribute){const u=n.get(d);(!u||u.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}d.isInterleavedBufferAttribute&&(d=d.data);const h=n.get(d);if(h===void 0)n.set(d,s(d,c));else if(h.version<d.version){if(h.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,d,c),h.version=d.version}}return{get:a,remove:o,update:l}}class mn extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),d=o+1,c=l+1,h=t/o,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<c;p++){const _=p*u-a;for(let x=0;x<d;x++){const b=x*h-r;g.push(b,-_,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const x=_+d*p,b=_+d*(p+1),S=_+1+d*(p+1),A=_+1+d*p;f.push(x,b,A),f.push(b,S,A)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}var $f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ap=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lp=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,mp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Pp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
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
#endif`,Np=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,$p=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Vp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xt={alphahash_fragment:$f,alphahash_pars_fragment:Of,alphamap_fragment:Ff,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:Hf,aomap_fragment:Vf,aomap_pars_fragment:Gf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:jf,iridescence_fragment:Zf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:Qf,clipping_planes_pars_vertex:tp,clipping_planes_vertex:ep,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:sp,color_vertex:rp,common:ap,cube_uv_reflection_fragment:op,defaultnormal_vertex:lp,displacementmap_pars_vertex:cp,displacementmap_vertex:dp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:fp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:vp,envmap_pars_vertex:xp,envmap_physical_pars_fragment:Pp,envmap_vertex:bp,fog_vertex:_p,fog_pars_vertex:yp,fog_fragment:Mp,fog_pars_fragment:wp,gradientmap_pars_fragment:Sp,lightmap_fragment:Ep,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:Lp,lights_toon_pars_fragment:kp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Up,lights_physical_fragment:Dp,lights_physical_pars_fragment:Np,lights_fragment_begin:$p,lights_fragment_maps:Op,lights_fragment_end:Fp,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Vp,map_fragment:Gp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:qp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:jp,morphcolor_vertex:Zp,morphnormal_vertex:Kp,morphtarget_pars_vertex:Jp,morphtarget_vertex:Qp,normal_fragment_begin:tm,normal_fragment_maps:em,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:dm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:bm,shadowmap_vertex:_m,shadowmask_pars_fragment:ym,skinbase_vertex:Mm,skinning_pars_vertex:wm,skinning_vertex:Sm,skinnormal_vertex:Em,specularmap_fragment:Tm,specularmap_pars_fragment:Am,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Lm,uv_pars_fragment:km,uv_pars_vertex:Im,uv_vertex:Um,worldpos_vertex:Dm,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},yt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},gn={basic:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Fe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Fe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Fe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Fe([yt.points,yt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Fe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Fe([yt.common,yt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Fe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Fe([yt.sprite,yt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Fe([yt.common,yt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Fe([yt.lights,yt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};gn.physical={uniforms:Fe([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const zr={r:0,b:0,g:0};function Nm(i,t,e,n,s,r,a){const o=new Vt(0);let l=r===!0?0:1,d,c,h=null,u=0,f=null;function g(m,p){let _=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?v(o,l):x&&x.isColor&&(v(x,1),_=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===hr)?(c===void 0&&(c=new Jt(new oe(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Yi(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=re.getTransfer(x.colorSpace)!==ce,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(d===void 0&&(d=new Jt(new mn(2,2),new pi({name:"BackgroundMaterial",uniforms:Yi(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=x,d.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,d.material.toneMapped=re.getTransfer(x.colorSpace)!==ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),d.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),d.layers.enableAll(),m.unshift(d,d.geometry,d.material,0,0,null))}function v(m,p){m.getRGB(zr,kc(i)),n.buffers.color.setClear(zr.r,zr.g,zr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,v(o,l)},render:g}}function $m(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null);let d=l,c=!1;function h(P,R,F,H,Y){let G=!1;if(a){const ot=v(H,F,R);d!==ot&&(d=ot,f(d.object)),G=p(P,H,F,Y),G&&_(P,H,F,Y)}else{const ot=R.wireframe===!0;(d.geometry!==H.id||d.program!==F.id||d.wireframe!==ot)&&(d.geometry=H.id,d.program=F.id,d.wireframe=ot,G=!0)}Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(G||c)&&(c=!1,O(P,R,F,H),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function v(P,R,F){const H=F.wireframe===!0;let Y=o[P.id];Y===void 0&&(Y={},o[P.id]=Y);let G=Y[R.id];G===void 0&&(G={},Y[R.id]=G);let ot=G[H];return ot===void 0&&(ot=m(u()),G[H]=ot),ot}function m(P){const R=[],F=[],H=[];for(let Y=0;Y<s;Y++)R[Y]=0,F[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:H,object:P,attributes:{},index:null}}function p(P,R,F,H){const Y=d.attributes,G=R.attributes;let ot=0;const nt=F.getAttributes();for(const lt in nt)if(nt[lt].location>=0){const tt=Y[lt];let ct=G[lt];if(ct===void 0&&(lt==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),lt==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor)),tt===void 0||tt.attribute!==ct||ct&&tt.data!==ct.data)return!0;ot++}return d.attributesNum!==ot||d.index!==H}function _(P,R,F,H){const Y={},G=R.attributes;let ot=0;const nt=F.getAttributes();for(const lt in nt)if(nt[lt].location>=0){let tt=G[lt];tt===void 0&&(lt==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),lt==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));const ct={};ct.attribute=tt,tt&&tt.data&&(ct.data=tt.data),Y[lt]=ct,ot++}d.attributes=Y,d.attributesNum=ot,d.index=H}function x(){const P=d.newAttributes;for(let R=0,F=P.length;R<F;R++)P[R]=0}function b(P){S(P,0)}function S(P,R){const F=d.newAttributes,H=d.enabledAttributes,Y=d.attributeDivisors;F[P]=1,H[P]===0&&(i.enableVertexAttribArray(P),H[P]=1),Y[P]!==R&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,R),Y[P]=R)}function A(){const P=d.newAttributes,R=d.enabledAttributes;for(let F=0,H=R.length;F<H;F++)R[F]!==P[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function w(P,R,F,H,Y,G,ot){ot===!0?i.vertexAttribIPointer(P,R,F,Y,G):i.vertexAttribPointer(P,R,F,H,Y,G)}function O(P,R,F,H){if(n.isWebGL2===!1&&(P.isInstancedMesh||H.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();const Y=H.attributes,G=F.getAttributes(),ot=R.defaultAttributeValues;for(const nt in G){const lt=G[nt];if(lt.location>=0){let V=Y[nt];if(V===void 0&&(nt==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),nt==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){const tt=V.normalized,ct=V.itemSize,_t=e.get(V);if(_t===void 0)continue;const q=_t.buffer,ut=_t.type,Et=_t.bytesPerElement,mt=n.isWebGL2===!0&&(ut===i.INT||ut===i.UNSIGNED_INT||V.gpuType===El);if(V.isInterleavedBufferAttribute){const Lt=V.data,$=Lt.stride,st=V.offset;if(Lt.isInstancedInterleavedBuffer){for(let D=0;D<lt.locationSize;D++)S(lt.location+D,Lt.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let D=0;D<lt.locationSize;D++)b(lt.location+D);i.bindBuffer(i.ARRAY_BUFFER,q);for(let D=0;D<lt.locationSize;D++)w(lt.location+D,ct/lt.locationSize,ut,tt,$*Et,(st+ct/lt.locationSize*D)*Et,mt)}else{if(V.isInstancedBufferAttribute){for(let Lt=0;Lt<lt.locationSize;Lt++)S(lt.location+Lt,V.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Lt=0;Lt<lt.locationSize;Lt++)b(lt.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Lt=0;Lt<lt.locationSize;Lt++)w(lt.location+Lt,ct/lt.locationSize,ut,tt,ct*Et,ct/lt.locationSize*Lt*Et,mt)}}else if(ot!==void 0){const tt=ot[nt];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(lt.location,tt);break;case 3:i.vertexAttrib3fv(lt.location,tt);break;case 4:i.vertexAttrib4fv(lt.location,tt);break;default:i.vertexAttrib1fv(lt.location,tt)}}}}A()}function E(){k();for(const P in o){const R=o[P];for(const F in R){const H=R[F];for(const Y in H)g(H[Y].object),delete H[Y];delete R[F]}delete o[P]}}function M(P){if(o[P.id]===void 0)return;const R=o[P.id];for(const F in R){const H=R[F];for(const Y in H)g(H[Y].object),delete H[Y];delete R[F]}delete o[P.id]}function L(P){for(const R in o){const F=o[R];if(F[P.id]===void 0)continue;const H=F[P.id];for(const Y in H)g(H[Y].object),delete H[Y];delete F[P.id]}}function k(){U(),c=!0,d!==l&&(d=l,f(d.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:k,resetDefaultState:U,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:b,disableUnusedAttributes:A}}function Om(i,t,e,n){const s=n.isWebGL2;let r;function a(c){r=c}function o(c,h){i.drawArrays(r,c,h),e.update(h,r,1)}function l(c,h,u){if(u===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,c,h,u),e.update(h,r,u)}function d(c,h,u){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(c[g],h[g]);else{f.multiDrawArraysWEBGL(r,c,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=d}function Fm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const d=a||t.has("WEBGL_draw_buffers"),c=e.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,b=a||t.has("OES_texture_float"),S=x&&b,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:d,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:S,maxSamples:A}}function Bm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new mi,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?c(null):d();else{const _=r?0:n,x=_*4;let b=p.clippingState||null;l.value=b,b=c(g,u,x,f);for(let S=0;S!==x;++S)b[S]=e[S];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function d(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(h,u,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=f;x!==v;++x,b+=4)a.copy(h[x]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function zm(i){let t=new WeakMap;function e(a,o){return o===wa?a.mapping=Ci:o===Sa&&(a.mapping=Pi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===wa||o===Sa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const d=new If(l.height/2);return d.fromEquirectangularTexture(i,a),t.set(a,d),a.addEventListener("dispose",s),e(d.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ro extends Ic{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,a=r+d*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ki=4,Nc=[.125,.215,.35,.446,.526,.582],vi=20,ao=new ro,$c=new Vt;let oo=null,lo=0,co=0;const xi=(1+Math.sqrt(5))/2,Ji=1/xi,Oc=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,xi,Ji),new B(0,xi,-Ji),new B(Ji,0,xi),new B(-Ji,0,xi),new B(xi,Ji,0),new B(-xi,Ji,0)];class Fc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oo,lo,co),t.scissorTest=!1,Hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ci||t.mapping===Pi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Re,minFilter:Re,generateMipmaps:!1,type:As,format:ln,colorSpace:Mn,depthBuffer:!1},s=Bc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(r)),this._blurMaterial=Vm(r,t,e)}return s}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,ao)}_sceneToCubeUV(t,e,n,s){const o=new je(90,1,e,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor($c),c.toneMapping=On,c.autoClear=!1;const f=new Cn({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new Jt(new oe,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy($c),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(d[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,d[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,d[p]));const x=this._cubeSize;Hr(s,_*x,p>2?x:0,x,x),c.setRenderTarget(s),v&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=u,c.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ci||t.mapping===Pi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Hr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ao)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Oc[(s-1)%Oc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new Jt(this._lodPlanes[s],d),u=d.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vi-1),v=r/g,m=isFinite(r)?1+Math.floor(c*v):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const p=[];let _=0;for(let w=0;w<vi;++w){const O=w/v,E=Math.exp(-O*O/2);p.push(E),w===0?_+=E:w<m&&(_+=2*E)}for(let w=0;w<p.length;w++)p[w]=p[w]/_;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const b=this._sizeLods[s],S=3*b*(s>x-Ki?s-x+Ki:0),A=4*(this._cubeSize-b);Hr(e,S,A,3*b,2*b),l.setRenderTarget(e),l.render(h,ao)}}function Hm(i){const t=[],e=[],n=[];let s=i;const r=i-Ki+1+Nc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ki?l=Nc[a-i+Ki-1]:a===0&&(l=0),n.push(l);const d=1/(o-2),c=-d,h=1+d,u=[c,c,h,c,h,h,c,c,h,h,c,h],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),x=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let A=0;A<f;A++){const w=A%3*2/3-1,O=A>2?0:-1,E=[w,O,0,w+2/3,O,0,w+2/3,O+1,0,w,O,0,w+2/3,O+1,0,w,O+1,0];_.set(E,v*g*A),x.set(u,m*g*A);const M=[A,A,A,A,A,A];b.set(M,p*g*A)}const S=new me;S.setAttribute("position",new Pe(_,v)),S.setAttribute("uv",new Pe(x,m)),S.setAttribute("faceIndex",new Pe(b,p)),t.push(S),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bc(i,t,e){const n=new di(i,t,e);return n.texture.mapping=hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vm(i,t,e){const n=new Float32Array(vi),s=new B(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ho(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function zc(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ho(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Hc(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function ho(){return`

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
	`}function Gm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,d=l===wa||l===Sa,c=l===Ci||l===Pi;if(d||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=t.get(o);return e===null&&(e=new Fc(i)),h=d?e.fromEquirectangular(o,h):e.fromCubemap(o,h),t.set(o,h),h.texture}else{if(t.has(o))return t.get(o).texture;{const h=o.image;if(d&&h&&h.height>0||c&&h&&s(h)){e===null&&(e=new Fc(i));const u=d?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let l=0;const d=6;for(let c=0;c<d;c++)o[c]!==void 0&&l++;return l===d}function r(o){const l=o.target;l.removeEventListener("dispose",r);const d=t.get(l);d!==void 0&&(t.delete(l),d.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Wm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xm(i,t,e,n){const s={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function d(h){const u=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let x=0,b=_.length;x<b;x+=3){const S=_[x+0],A=_[x+1],w=_[x+2];u.push(S,A,A,w,w,S)}}else if(g!==void 0){const _=g.array;v=g.version;for(let x=0,b=_.length/3-1;x<b;x+=3){const S=x+0,A=x+1,w=x+2;u.push(S,A,A,w,w,S)}}else return;const m=new(cc(u)?Tc:Ec)(u,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function c(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&d(h)}else d(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:c}}function qm(i,t,e,n){const s=n.isWebGL2;let r;function a(f){r=f}let o,l;function d(f){o=f.type,l=f.bytesPerElement}function c(f,g){i.drawElements(r,g,o,f*l),e.update(g,r,1)}function h(f,g,v){if(v===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,f*l,v),e.update(g,r,v)}function u(f,g,v){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<v;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,f,0,v);let p=0;for(let _=0;_<v;_++)p+=g[_];e.update(p,r,1)}}this.setMode=a,this.setIndex=d,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function Ym(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jm(i,t){return i[0]-t[0]}function Zm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Km(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,a=new Se,o=[];for(let d=0;d<8;d++)o[d]=[d,0];function l(d,c,h){const u=d.morphTargetInfluences;if(t.isWebGL2===!0){const f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=f!==void 0?f.length:0;let v=r.get(c);if(v===void 0||v.count!==g){let P=function(){k.dispose(),r.delete(c),c.removeEventListener("dispose",P)};v!==void 0&&v.texture.dispose();const _=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,S=c.morphAttributes.position||[],A=c.morphAttributes.normal||[],w=c.morphAttributes.color||[];let O=0;_===!0&&(O=1),x===!0&&(O=2),b===!0&&(O=3);let E=c.attributes.position.count*O,M=1;E>t.maxTextureSize&&(M=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const L=new Float32Array(E*M*4*g),k=new mc(L,E,M,g);k.type=zn,k.needsUpdate=!0;const U=O*4;for(let R=0;R<g;R++){const F=S[R],H=A[R],Y=w[R],G=E*M*4*R;for(let ot=0;ot<F.count;ot++){const nt=ot*U;_===!0&&(a.fromBufferAttribute(F,ot),L[G+nt+0]=a.x,L[G+nt+1]=a.y,L[G+nt+2]=a.z,L[G+nt+3]=0),x===!0&&(a.fromBufferAttribute(H,ot),L[G+nt+4]=a.x,L[G+nt+5]=a.y,L[G+nt+6]=a.z,L[G+nt+7]=0),b===!0&&(a.fromBufferAttribute(Y,ot),L[G+nt+8]=a.x,L[G+nt+9]=a.y,L[G+nt+10]=a.z,L[G+nt+11]=Y.itemSize===4?a.w:1)}}v={count:g,texture:k,size:new vt(E,M)},r.set(c,v),c.addEventListener("dispose",P)}let m=0;for(let _=0;_<u.length;_++)m+=u[_];const p=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",u),h.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{const f=u===void 0?0:u.length;let g=n[c.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[c.id]=g}for(let x=0;x<f;x++){const b=g[x];b[0]=x,b[1]=u[x]}g.sort(Zm);for(let x=0;x<8;x++)x<f&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(jm);const v=c.morphAttributes.position,m=c.morphAttributes.normal;let p=0;for(let x=0;x<8;x++){const b=o[x],S=b[0],A=b[1];S!==Number.MAX_SAFE_INTEGER&&A?(v&&c.getAttribute("morphTarget"+x)!==v[S]&&c.setAttribute("morphTarget"+x,v[S]),m&&c.getAttribute("morphNormal"+x)!==m[S]&&c.setAttribute("morphNormal"+x,m[S]),s[x]=A,p+=A):(v&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),m&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),s[x]=0)}const _=c.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Jm(i,t,e,n){let s=new WeakMap;function r(l){const d=n.render.frame,c=l.geometry,h=t.get(l,c);if(s.get(h)!==d&&(t.update(h),s.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==d&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,d))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==d&&(u.update(),s.set(u,d))}return h}function a(){s=new WeakMap}function o(l){const d=l.target;d.removeEventListener("dispose",o),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:a}}class Vc extends Oe{constructor(t,e,n,s,r,a,o,l,d,c){if(c=c!==void 0?c:li,c!==li&&c!==ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===li&&(n=Bn),n===void 0&&c===ki&&(n=oi),super(null,s,r,a,o,l,c,n,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ae,this.minFilter=l!==void 0?l:Ae,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Gc=new Oe,Wc=new Vc(1,1);Wc.compareFunction=ac;const Xc=new mc,qc=new gf,Yc=new Uc,jc=[],Zc=[],Kc=new Float32Array(16),Jc=new Float32Array(9),Qc=new Float32Array(4);function Qi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=jc[s];if(r===void 0&&(r=new Float32Array(s),jc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vr(i,t){let e=Zc[t];e===void 0&&(e=new Int32Array(t),Zc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;Qc.set(n),i.uniformMatrix2fv(this.addr,!1,Qc),Me(e,n)}}function sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;Jc.set(n),i.uniformMatrix3fv(this.addr,!1,Jc),Me(e,n)}}function rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;Kc.set(n),i.uniformMatrix4fv(this.addr,!1,Kc),Me(e,n)}}function ag(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function dg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?Wc:Gc;e.setTexture2D(t||r,s)}function mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qc,s)}function gg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yc,s)}function vg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xc,s)}function xg(i){switch(i){case 5126:return Qm;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return dg;case 36294:return hg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return vg}}function bg(i,t){i.uniform1fv(this.addr,t)}function _g(i,t){const e=Qi(t,this.size,2);i.uniform2fv(this.addr,e)}function yg(i,t){const e=Qi(t,this.size,3);i.uniform3fv(this.addr,e)}function Mg(i,t){const e=Qi(t,this.size,4);i.uniform4fv(this.addr,e)}function wg(i,t){const e=Qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sg(i,t){const e=Qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Eg(i,t){const e=Qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tg(i,t){i.uniform1iv(this.addr,t)}function Ag(i,t){i.uniform2iv(this.addr,t)}function Rg(i,t){i.uniform3iv(this.addr,t)}function Cg(i,t){i.uniform4iv(this.addr,t)}function Pg(i,t){i.uniform1uiv(this.addr,t)}function Lg(i,t){i.uniform2uiv(this.addr,t)}function kg(i,t){i.uniform3uiv(this.addr,t)}function Ig(i,t){i.uniform4uiv(this.addr,t)}function Ug(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Gc,r[a])}function Dg(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qc,r[a])}function Ng(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Yc,r[a])}function $g(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xc,r[a])}function Og(i){switch(i){case 5126:return bg;case 35664:return _g;case 35665:return yg;case 35666:return Mg;case 35674:return wg;case 35675:return Sg;case 35676:return Eg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Lg;case 36295:return kg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return $g}}class Fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xg(e.type)}}class Bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Og(e.type)}}class zg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const uo=/(\w+)(\])?(\[|\.)?/g;function td(i,t){i.seq.push(t),i.map[t.id]=t}function Hg(i,t,e){const n=i.name,s=n.length;for(uo.lastIndex=0;;){const r=uo.exec(n),a=uo.lastIndex;let o=r[1];const l=r[2]==="]",d=r[3];if(l&&(o=o|0),d===void 0||d==="["&&a+2===s){td(e,d===void 0?new Fg(o,i,t):new Bg(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new zg(o),td(e,h)),e=h}}}class Gr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function ed(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vg=37297;let Gg=0;function Wg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Xg(i){const t=re.getPrimaries(re.workingColorSpace),e=re.getPrimaries(i);let n;switch(t===e?n="":t===mr&&e===pr?n="LinearDisplayP3ToLinearSRGB":t===pr&&e===mr&&(n="LinearSRGBToLinearDisplayP3"),i){case Mn:case ur:return[n,"LinearTransferOETF"];case be:case Ua:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function nd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wg(i.getShaderSource(t),a)}else return s}function qg(i,t){const e=Xg(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Yg(i,t){let e;switch(t){case Eu:e="Linear";break;case Tu:e="Reinhard";break;case Au:e="OptimizedCineon";break;case Ru:e="ACESFilmic";break;case Pu:e="AgX";break;case Cu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function jg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ts).join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ts).join(`
`)}function Kg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ts(i){return i!==""}function id(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fo(i){return i.replace(Qg,e0)}const t0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function e0(i,t){let e=Xt[t];if(e===void 0){const n=t0.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fo(e)}const n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(i){return i.replace(n0,i0)}function i0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ad(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function s0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yn&&(t="SHADOWMAP_TYPE_VSM"),t}function r0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ci:case Pi:t="ENVMAP_TYPE_CUBE";break;case hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function a0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Pi&&(t="ENVMAP_MODE_REFRACTION"),t}function o0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ml:t="ENVMAP_BLENDING_MULTIPLY";break;case wu:t="ENVMAP_BLENDING_MIX";break;case Su:t="ENVMAP_BLENDING_ADD";break}return t}function l0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function c0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=s0(e),d=r0(e),c=a0(e),h=o0(e),u=l0(e),f=e.isWebGL2?"":jg(e),g=Zg(e),v=Kg(r),m=s.createProgram();let p,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ts).join(`
`),p.length>0&&(p+=`
`),_=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ts).join(`
`),_.length>0&&(_+=`
`)):(p=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),_=[f,ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Xt.tonemapping_pars_fragment:"",e.toneMapping!==On?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ts).join(`
`)),a=fo(a),a=id(a,e),a=sd(a,e),o=fo(o),o=id(o,e),o=sd(o,e),a=rd(a),o=rd(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const b=x+p+a,S=x+_+o,A=ed(s,s.VERTEX_SHADER,b),w=ed(s,s.FRAGMENT_SHADER,S);s.attachShader(m,A),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function O(k){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(m).trim(),P=s.getShaderInfoLog(A).trim(),R=s.getShaderInfoLog(w).trim();let F=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,w);else{const Y=nd(s,A,"vertex"),G=nd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+U+`
`+Y+`
`+G)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(P===""||R==="")&&(H=!1);H&&(k.diagnostics={runnable:F,programLog:U,vertexShader:{log:P,prefix:p},fragmentShader:{log:R,prefix:_}})}s.deleteShader(A),s.deleteShader(w),E=new Gr(s,m),M=Jg(s,m)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let M;this.getAttributes=function(){return M===void 0&&O(this),M};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,Vg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=w,this}let d0=0;class h0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new u0(t),e.set(t,n)),n}}class u0{constructor(t){this.id=d0++,this.code=t,this.usedTimes=0}}function f0(i,t,e,n,s,r,a){const o=new ja,l=new h0,d=[],c=s.isWebGL2,h=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return E===0?"uv":`uv${E}`}function m(E,M,L,k,U){const P=k.fog,R=U.geometry,F=E.isMeshStandardMaterial?k.environment:null,H=(E.isMeshStandardMaterial?e:t).get(E.envMap||F),Y=H&&H.mapping===hr?H.image.height:null,G=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ot=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,nt=ot!==void 0?ot.length:0;let lt=0;R.morphAttributes.position!==void 0&&(lt=1),R.morphAttributes.normal!==void 0&&(lt=2),R.morphAttributes.color!==void 0&&(lt=3);let V,tt,ct,_t;if(G){const we=gn[G];V=we.vertexShader,tt=we.fragmentShader}else V=E.vertexShader,tt=E.fragmentShader,l.update(E),ct=l.getVertexShaderID(E),_t=l.getFragmentShaderID(E);const q=i.getRenderTarget(),ut=U.isInstancedMesh===!0,Et=U.isBatchedMesh===!0,mt=!!E.map,Lt=!!E.matcap,$=!!H,st=!!E.aoMap,D=!!E.lightMap,J=!!E.bumpMap,X=!!E.normalMap,pt=!!E.displacementMap,j=!!E.emissiveMap,T=!!E.metalnessMap,y=!!E.roughnessMap,N=E.anisotropy>0,rt=E.clearcoat>0,at=E.iridescence>0,Q=E.sheen>0,wt=E.transmission>0,dt=N&&!!E.anisotropyMap,xt=rt&&!!E.clearcoatMap,At=rt&&!!E.clearcoatNormalMap,Ct=rt&&!!E.clearcoatRoughnessMap,ht=at&&!!E.iridescenceMap,zt=at&&!!E.iridescenceThicknessMap,Ot=Q&&!!E.sheenColorMap,Dt=Q&&!!E.sheenRoughnessMap,kt=!!E.specularMap,Rt=!!E.specularColorMap,Bt=!!E.specularIntensityMap,Qt=wt&&!!E.transmissionMap,de=wt&&!!E.thicknessMap,Gt=!!E.gradientMap,bt=!!E.alphaMap,z=E.alphaTest>0,St=!!E.alphaHash,Mt=!!E.extensions,It=!!R.attributes.uv1,Ut=!!R.attributes.uv2,ie=!!R.attributes.uv3;let te=On;return E.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(te=i.toneMapping),{isWebGL2:c,shaderID:G,shaderType:E.type,shaderName:E.name,vertexShader:V,fragmentShader:tt,defines:E.defines,customVertexShaderID:ct,customFragmentShaderID:_t,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Et,instancing:ut,instancingColor:ut&&U.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Mn,map:mt,matcap:Lt,envMap:$,envMapMode:$&&H.mapping,envMapCubeUVHeight:Y,aoMap:st,lightMap:D,bumpMap:J,normalMap:X,displacementMap:u&&pt,emissiveMap:j,normalMapObjectSpace:X&&E.normalMapType===Hu,normalMapTangentSpace:X&&E.normalMapType===sc,metalnessMap:T,roughnessMap:y,anisotropy:N,anisotropyMap:dt,clearcoat:rt,clearcoatMap:xt,clearcoatNormalMap:At,clearcoatRoughnessMap:Ct,iridescence:at,iridescenceMap:ht,iridescenceThicknessMap:zt,sheen:Q,sheenColorMap:Ot,sheenRoughnessMap:Dt,specularMap:kt,specularColorMap:Rt,specularIntensityMap:Bt,transmission:wt,transmissionMap:Qt,thicknessMap:de,gradientMap:Gt,opaque:E.transparent===!1&&E.blending===Ri,alphaMap:bt,alphaTest:z,alphaHash:St,combine:E.combine,mapUv:mt&&v(E.map.channel),aoMapUv:st&&v(E.aoMap.channel),lightMapUv:D&&v(E.lightMap.channel),bumpMapUv:J&&v(E.bumpMap.channel),normalMapUv:X&&v(E.normalMap.channel),displacementMapUv:pt&&v(E.displacementMap.channel),emissiveMapUv:j&&v(E.emissiveMap.channel),metalnessMapUv:T&&v(E.metalnessMap.channel),roughnessMapUv:y&&v(E.roughnessMap.channel),anisotropyMapUv:dt&&v(E.anisotropyMap.channel),clearcoatMapUv:xt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:At&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(E.sheenRoughnessMap.channel),specularMapUv:kt&&v(E.specularMap.channel),specularColorMapUv:Rt&&v(E.specularColorMap.channel),specularIntensityMapUv:Bt&&v(E.specularIntensityMap.channel),transmissionMapUv:Qt&&v(E.transmissionMap.channel),thicknessMapUv:de&&v(E.thicknessMap.channel),alphaMapUv:bt&&v(E.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(X||N),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,vertexUv1s:It,vertexUv2s:Ut,vertexUv3s:ie,pointsUvs:U.isPoints===!0&&!!R.attributes.uv&&(mt||bt),fog:!!P,useFog:E.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:U.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,useLegacyLights:i._useLegacyLights,decodeVideoTexture:mt&&E.map.isVideoTexture===!0&&re.getTransfer(E.map.colorSpace)===ce,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===We,flipSided:E.side===Ve,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:Mt&&E.extensions.derivatives===!0,extensionFragDepth:Mt&&E.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function p(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)M.push(L),M.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(_(M,E),x(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function _(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function x(E,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function b(E){const M=g[E.type];let L;if(M){const k=gn[M];L=Cf.clone(k.uniforms)}else L=E.uniforms;return L}function S(E,M){let L;for(let k=0,U=d.length;k<U;k++){const P=d[k];if(P.cacheKey===M){L=P,++L.usedTimes;break}}return L===void 0&&(L=new c0(i,M,E,r),d.push(L)),L}function A(E){if(--E.usedTimes===0){const M=d.indexOf(E);d[M]=d[d.length-1],d.pop(),E.destroy()}}function w(E){l.remove(E)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:S,releaseProgram:A,releaseShaderCache:w,programs:d,dispose:O}}function p0(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function m0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function od(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ld(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,u,f,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function o(h,u,f,g,v,m){const p=a(h,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,u,f,g,v,m){const p=a(h,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function d(h,u){e.length>1&&e.sort(h||m0),n.length>1&&n.sort(u||od),s.length>1&&s.sort(u||od)}function c(){for(let h=t,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:d}}function g0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new ld,i.set(n,[a])):s>=r.length?(a=new ld,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function v0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Vt};break;case"SpotLight":e={position:new B,direction:new B,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function x0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let b0=0;function _0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y0(i,t){const e=new v0,n=x0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new B);const r=new B,a=new fe,o=new fe;function l(c,h){let u=0,f=0,g=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let v=0,m=0,p=0,_=0,x=0,b=0,S=0,A=0,w=0,O=0,E=0;c.sort(_0);const M=h===!0?Math.PI:1;for(let k=0,U=c.length;k<U;k++){const P=c[k],R=P.color,F=P.intensity,H=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=R.r*F*M,f+=R.g*F*M,g+=R.b*F*M;else if(P.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(P.sh.coefficients[G],F);E++}else if(P.isDirectionalLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity*M),P.castShadow){const ot=P.shadow,nt=n.get(P);nt.shadowBias=ot.bias,nt.shadowNormalBias=ot.normalBias,nt.shadowRadius=ot.radius,nt.shadowMapSize=ot.mapSize,s.directionalShadow[v]=nt,s.directionalShadowMap[v]=Y,s.directionalShadowMatrix[v]=P.shadow.matrix,b++}s.directional[v]=G,v++}else if(P.isSpotLight){const G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(R).multiplyScalar(F*M),G.distance=H,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,s.spot[p]=G;const ot=P.shadow;if(P.map&&(s.spotLightMap[w]=P.map,w++,ot.updateMatrices(P),P.castShadow&&O++),s.spotLightMatrix[p]=ot.matrix,P.castShadow){const nt=n.get(P);nt.shadowBias=ot.bias,nt.shadowNormalBias=ot.normalBias,nt.shadowRadius=ot.radius,nt.shadowMapSize=ot.mapSize,s.spotShadow[p]=nt,s.spotShadowMap[p]=Y,A++}p++}else if(P.isRectAreaLight){const G=e.get(P);G.color.copy(R).multiplyScalar(F),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),s.rectArea[_]=G,_++}else if(P.isPointLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity*M),G.distance=P.distance,G.decay=P.decay,P.castShadow){const ot=P.shadow,nt=n.get(P);nt.shadowBias=ot.bias,nt.shadowNormalBias=ot.normalBias,nt.shadowRadius=ot.radius,nt.shadowMapSize=ot.mapSize,nt.shadowCameraNear=ot.camera.near,nt.shadowCameraFar=ot.camera.far,s.pointShadow[m]=nt,s.pointShadowMap[m]=Y,s.pointShadowMatrix[m]=P.shadow.matrix,S++}s.point[m]=G,m++}else if(P.isHemisphereLight){const G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(F*M),G.groundColor.copy(P.groundColor).multiplyScalar(F*M),s.hemi[x]=G,x++}}_>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=yt.LTC_FLOAT_1,s.rectAreaLTC2=yt.LTC_FLOAT_2):(s.rectAreaLTC1=yt.LTC_HALF_1,s.rectAreaLTC2=yt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=yt.LTC_FLOAT_1,s.rectAreaLTC2=yt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=yt.LTC_HALF_1,s.rectAreaLTC2=yt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;const L=s.hash;(L.directionalLength!==v||L.pointLength!==m||L.spotLength!==p||L.rectAreaLength!==_||L.hemiLength!==x||L.numDirectionalShadows!==b||L.numPointShadows!==S||L.numSpotShadows!==A||L.numSpotMaps!==w||L.numLightProbes!==E)&&(s.directional.length=v,s.spot.length=p,s.rectArea.length=_,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=A+w-O,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=E,L.directionalLength=v,L.pointLength=m,L.spotLength=p,L.rectAreaLength=_,L.hemiLength=x,L.numDirectionalShadows=b,L.numPointShadows=S,L.numSpotShadows=A,L.numSpotMaps=w,L.numLightProbes=E,s.version=b0++)}function d(c,h){let u=0,f=0,g=0,v=0,m=0;const p=h.matrixWorldInverse;for(let _=0,x=c.length;_<x;_++){const b=c[_];if(b.isDirectionalLight){const S=s.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),u++}else if(b.isSpotLight){const S=s.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),g++}else if(b.isRectAreaLight){const S=s.rectArea[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),o.identity(),a.copy(b.matrixWorld),a.premultiply(p),o.extractRotation(a),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){const S=s.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){const S=s.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:l,setupView:d,state:s}}function cd(i,t){const e=new y0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(h){n.push(h)}function o(h){s.push(h)}function l(h){e.setup(n,h)}function d(h){e.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:d,pushLight:a,pushShadow:o}}function M0(i,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new cd(i,t),e.set(r,[l])):a>=o.length?(l=new cd(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}class w0 extends qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class S0 extends qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const E0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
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
}`;function A0(i,t,e){let n=new so;const s=new vt,r=new vt,a=new Se,o=new w0({depthPacking:zu}),l=new S0,d={},c=e.maxTextureSize,h={[Nn]:Ve,[Ve]:Nn,[We]:We},u=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:E0,fragmentShader:T0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new me;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Jt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let p=this.type;this.render=function(A,w,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending($n),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const U=p!==yn&&this.type===yn,P=p===yn&&this.type!==yn;for(let R=0,F=A.length;R<F;R++){const H=A[R],Y=H.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const G=Y.getFrameExtents();if(s.multiply(G),r.copy(Y.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/G.x),s.x=r.x*G.x,Y.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/G.y),s.y=r.y*G.y,Y.mapSize.y=r.y)),Y.map===null||U===!0||P===!0){const nt=this.type!==yn?{minFilter:Ae,magFilter:Ae}:{};Y.map!==null&&Y.map.dispose(),Y.map=new di(s.x,s.y,nt),Y.map.texture.name=H.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const ot=Y.getViewportCount();for(let nt=0;nt<ot;nt++){const lt=Y.getViewport(nt);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),k.viewport(a),Y.updateMatrices(H,nt),n=Y.getFrustum(),b(w,O,Y.camera,H,this.type)}Y.isPointLightShadow!==!0&&this.type===yn&&_(Y,O),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,L)};function _(A,w){const O=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new di(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(w,null,O,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(w,null,O,f,v,null)}function x(A,w,O,E){let M=null;const L=O.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)M=L;else if(M=O.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const k=M.uuid,U=w.uuid;let P=d[k];P===void 0&&(P={},d[k]=P);let R=P[U];R===void 0&&(R=M.clone(),P[U]=R,w.addEventListener("dispose",S)),M=R}if(M.visible=w.visible,M.wireframe=w.wireframe,E===yn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:h[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,O.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=i.properties.get(M);k.light=O}return M}function b(A,w,O,E,M){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===yn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,A.matrixWorld);const U=t.update(A),P=A.material;if(Array.isArray(P)){const R=U.groups;for(let F=0,H=R.length;F<H;F++){const Y=R[F],G=P[Y.materialIndex];if(G&&G.visible){const ot=x(A,G,E,M);A.onBeforeShadow(i,A,w,O,U,ot,Y),i.renderBufferDirect(O,null,U,ot,A,Y),A.onAfterShadow(i,A,w,O,U,ot,Y)}}}else if(P.visible){const R=x(A,P,E,M);A.onBeforeShadow(i,A,w,O,U,R,null),i.renderBufferDirect(O,null,U,R,A,null),A.onAfterShadow(i,A,w,O,U,R,null)}}const k=A.children;for(let U=0,P=k.length;U<P;U++)b(k[U],w,O,E,M)}function S(A){A.target.removeEventListener("dispose",S);for(const O in d){const E=d[O],M=A.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}function R0(i,t,e){const n=e.isWebGL2;function s(){let z=!1;const St=new Se;let Mt=null;const It=new Se(0,0,0,0);return{setMask:function(Ut){Mt!==Ut&&!z&&(i.colorMask(Ut,Ut,Ut,Ut),Mt=Ut)},setLocked:function(Ut){z=Ut},setClear:function(Ut,ie,te,le,we){we===!0&&(Ut*=le,ie*=le,te*=le),St.set(Ut,ie,te,le),It.equals(St)===!1&&(i.clearColor(Ut,ie,te,le),It.copy(St))},reset:function(){z=!1,Mt=null,It.set(-1,0,0,0)}}}function r(){let z=!1,St=null,Mt=null,It=null;return{setTest:function(Ut){Ut?Et(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(Ut){St!==Ut&&!z&&(i.depthMask(Ut),St=Ut)},setFunc:function(Ut){if(Mt!==Ut){switch(Ut){case gu:i.depthFunc(i.NEVER);break;case vu:i.depthFunc(i.ALWAYS);break;case xu:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case bu:i.depthFunc(i.EQUAL);break;case _u:i.depthFunc(i.GEQUAL);break;case yu:i.depthFunc(i.GREATER);break;case Mu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Ut}},setLocked:function(Ut){z=Ut},setClear:function(Ut){It!==Ut&&(i.clearDepth(Ut),It=Ut)},reset:function(){z=!1,St=null,Mt=null,It=null}}}function a(){let z=!1,St=null,Mt=null,It=null,Ut=null,ie=null,te=null,le=null,we=null;return{setTest:function(ne){z||(ne?Et(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(ne){St!==ne&&!z&&(i.stencilMask(ne),St=ne)},setFunc:function(ne,ae,Le){(Mt!==ne||It!==ae||Ut!==Le)&&(i.stencilFunc(ne,ae,Le),Mt=ne,It=ae,Ut=Le)},setOp:function(ne,ae,Le){(ie!==ne||te!==ae||le!==Le)&&(i.stencilOp(ne,ae,Le),ie=ne,te=ae,le=Le)},setLocked:function(ne){z=ne},setClear:function(ne){we!==ne&&(i.clearStencil(ne),we=ne)},reset:function(){z=!1,St=null,Mt=null,It=null,Ut=null,ie=null,te=null,le=null,we=null}}}const o=new s,l=new r,d=new a,c=new WeakMap,h=new WeakMap;let u={},f={},g=new WeakMap,v=[],m=null,p=!1,_=null,x=null,b=null,S=null,A=null,w=null,O=null,E=new Vt(0,0,0),M=0,L=!1,k=null,U=null,P=null,R=null,F=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,G=0;const ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(ot)[1]),Y=G>=1):ot.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),Y=G>=2);let nt=null,lt={};const V=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),ct=new Se().fromArray(V),_t=new Se().fromArray(tt);function q(z,St,Mt,It){const Ut=new Uint8Array(4),ie=i.createTexture();i.bindTexture(z,ie),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<Mt;te++)n&&(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)?i.texImage3D(St,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(St+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return ie}const ut={};ut[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ut[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),d.setClear(0),Et(i.DEPTH_TEST),l.setFunc(dr),j(!1),T(ml),Et(i.CULL_FACE),X($n);function Et(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function mt(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Lt(z,St){return f[z]!==St?(i.bindFramebuffer(z,St),f[z]=St,n&&(z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=St),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=St)),!0):!1}function $(z,St){let Mt=v,It=!1;if(z)if(Mt=g.get(St),Mt===void 0&&(Mt=[],g.set(St,Mt)),z.isWebGLMultipleRenderTargets){const Ut=z.texture;if(Mt.length!==Ut.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,te=Ut.length;ie<te;ie++)Mt[ie]=i.COLOR_ATTACHMENT0+ie;Mt.length=Ut.length,It=!0}}else Mt[0]!==i.COLOR_ATTACHMENT0&&(Mt[0]=i.COLOR_ATTACHMENT0,It=!0);else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,It=!0);It&&(e.isWebGL2?i.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function st(z){return m!==z?(i.useProgram(z),m=z,!0):!1}const D={[ai]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};if(n)D[_l]=i.MIN,D[yl]=i.MAX;else{const z=t.get("EXT_blend_minmax");z!==null&&(D[_l]=z.MIN_EXT,D[yl]=z.MAX_EXT)}const J={[iu]:i.ZERO,[su]:i.ONE,[ru]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[hu]:i.SRC_ALPHA_SATURATE,[cu]:i.DST_COLOR,[ou]:i.DST_ALPHA,[au]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[du]:i.ONE_MINUS_DST_COLOR,[lu]:i.ONE_MINUS_DST_ALPHA,[uu]:i.CONSTANT_COLOR,[fu]:i.ONE_MINUS_CONSTANT_COLOR,[pu]:i.CONSTANT_ALPHA,[mu]:i.ONE_MINUS_CONSTANT_ALPHA};function X(z,St,Mt,It,Ut,ie,te,le,we,ne){if(z===$n){p===!0&&(mt(i.BLEND),p=!1);return}if(p===!1&&(Et(i.BLEND),p=!0),z!==tu){if(z!==_||ne!==L){if((x!==ai||A!==ai)&&(i.blendEquation(i.FUNC_ADD),x=ai,A=ai),ne)switch(z){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _a:i.blendFunc(i.ONE,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _a:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,S=null,w=null,O=null,E.set(0,0,0),M=0,_=z,L=ne}return}Ut=Ut||St,ie=ie||Mt,te=te||It,(St!==x||Ut!==A)&&(i.blendEquationSeparate(D[St],D[Ut]),x=St,A=Ut),(Mt!==b||It!==S||ie!==w||te!==O)&&(i.blendFuncSeparate(J[Mt],J[It],J[ie],J[te]),b=Mt,S=It,w=ie,O=te),(le.equals(E)===!1||we!==M)&&(i.blendColor(le.r,le.g,le.b,we),E.copy(le),M=we),_=z,L=!1}function pt(z,St){z.side===We?mt(i.CULL_FACE):Et(i.CULL_FACE);let Mt=z.side===Ve;St&&(Mt=!Mt),j(Mt),z.blending===Ri&&z.transparent===!1?X($n):X(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),o.setMask(z.colorWrite);const It=z.stencilWrite;d.setTest(It),It&&(d.setMask(z.stencilWriteMask),d.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),d.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),N(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(z){k!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),k=z)}function T(z){z!==Jh?(Et(i.CULL_FACE),z!==U&&(z===ml?i.cullFace(i.BACK):z===Qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),U=z}function y(z){z!==P&&(Y&&i.lineWidth(z),P=z)}function N(z,St,Mt){z?(Et(i.POLYGON_OFFSET_FILL),(R!==St||F!==Mt)&&(i.polygonOffset(St,Mt),R=St,F=Mt)):mt(i.POLYGON_OFFSET_FILL)}function rt(z){z?Et(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function at(z){z===void 0&&(z=i.TEXTURE0+H-1),nt!==z&&(i.activeTexture(z),nt=z)}function Q(z,St,Mt){Mt===void 0&&(nt===null?Mt=i.TEXTURE0+H-1:Mt=nt);let It=lt[Mt];It===void 0&&(It={type:void 0,texture:void 0},lt[Mt]=It),(It.type!==z||It.texture!==St)&&(nt!==Mt&&(i.activeTexture(Mt),nt=Mt),i.bindTexture(z,St||ut[z]),It.type=z,It.texture=St)}function wt(){const z=lt[nt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function dt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ot(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(z){ct.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ct.copy(z))}function Qt(z){_t.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),_t.copy(z))}function de(z,St){let Mt=h.get(St);Mt===void 0&&(Mt=new WeakMap,h.set(St,Mt));let It=Mt.get(z);It===void 0&&(It=i.getUniformBlockIndex(St,z.name),Mt.set(z,It))}function Gt(z,St){const It=h.get(St).get(z);c.get(St)!==It&&(i.uniformBlockBinding(St,It,z.__bindingPointIndex),c.set(St,It))}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},nt=null,lt={},f={},g=new WeakMap,v=[],m=null,p=!1,_=null,x=null,b=null,S=null,A=null,w=null,O=null,E=new Vt(0,0,0),M=0,L=!1,k=null,U=null,P=null,R=null,F=null,ct.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),d.reset()}return{buffers:{color:o,depth:l,stencil:d},enable:Et,disable:mt,bindFramebuffer:Lt,drawBuffers:$,useProgram:st,setBlending:X,setMaterial:pt,setFlipSided:j,setCullFace:T,setLineWidth:y,setPolygonOffset:N,setScissorTest:rt,activeTexture:at,bindTexture:Q,unbindTexture:wt,compressedTexImage2D:dt,compressedTexImage3D:xt,texImage2D:kt,texImage3D:Rt,updateUBOMapping:de,uniformBlockBinding:Gt,texStorage2D:Ot,texStorage3D:Dt,texSubImage2D:At,texSubImage3D:Ct,compressedTexSubImage2D:ht,compressedTexSubImage3D:zt,scissor:Bt,viewport:Qt,reset:bt}}function C0(i,t,e,n,s,r,a){const o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return f?new OffscreenCanvas(T,y):xr("canvas")}function v(T,y,N,rt){let at=1;if((T.width>rt||T.height>rt)&&(at=rt/Math.max(T.width,T.height)),at<1||y===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){const Q=y?vr:Math.floor,wt=Q(at*T.width),dt=Q(at*T.height);h===void 0&&(h=g(wt,dt));const xt=N?g(wt,dt):h;return xt.width=wt,xt.height=dt,xt.getContext("2d").drawImage(T,0,0,wt,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+wt+"x"+dt+")."),xt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return Oa(T.width)&&Oa(T.height)}function p(T){return o?!1:T.wrapS!==on||T.wrapT!==on||T.minFilter!==Ae&&T.minFilter!==Re}function _(T,y){return T.generateMipmaps&&y&&T.minFilter!==Ae&&T.minFilter!==Re}function x(T){i.generateMipmap(T)}function b(T,y,N,rt,at=!1){if(o===!1)return y;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=y;if(y===i.RED&&(N===i.FLOAT&&(Q=i.R32F),N===i.HALF_FLOAT&&(Q=i.R16F),N===i.UNSIGNED_BYTE&&(Q=i.R8)),y===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Q=i.R8UI),N===i.UNSIGNED_SHORT&&(Q=i.R16UI),N===i.UNSIGNED_INT&&(Q=i.R32UI),N===i.BYTE&&(Q=i.R8I),N===i.SHORT&&(Q=i.R16I),N===i.INT&&(Q=i.R32I)),y===i.RG&&(N===i.FLOAT&&(Q=i.RG32F),N===i.HALF_FLOAT&&(Q=i.RG16F),N===i.UNSIGNED_BYTE&&(Q=i.RG8)),y===i.RGBA){const wt=at?fr:re.getTransfer(rt);N===i.FLOAT&&(Q=i.RGBA32F),N===i.HALF_FLOAT&&(Q=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Q=wt===ce?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function S(T,y,N){return _(T,N)===!0||T.isFramebufferTexture&&T.minFilter!==Ae&&T.minFilter!==Re?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function A(T){return T===Ae||T===Sl||T===Aa?i.NEAREST:i.LINEAR}function w(T){const y=T.target;y.removeEventListener("dispose",w),E(y),y.isVideoTexture&&c.delete(y)}function O(T){const y=T.target;y.removeEventListener("dispose",O),L(y)}function E(T){const y=n.get(T);if(y.__webglInit===void 0)return;const N=T.source,rt=u.get(N);if(rt){const at=rt[y.__cacheKey];at.usedTimes--,at.usedTimes===0&&M(T),Object.keys(rt).length===0&&u.delete(N)}n.remove(T)}function M(T){const y=n.get(T);i.deleteTexture(y.__webglTexture);const N=T.source,rt=u.get(N);delete rt[y.__cacheKey],a.memory.textures--}function L(T){const y=T.texture,N=n.get(T),rt=n.get(y);if(rt.__webglTexture!==void 0&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(N.__webglFramebuffer[at]))for(let Q=0;Q<N.__webglFramebuffer[at].length;Q++)i.deleteFramebuffer(N.__webglFramebuffer[at][Q]);else i.deleteFramebuffer(N.__webglFramebuffer[at]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[at])}else{if(Array.isArray(N.__webglFramebuffer))for(let at=0;at<N.__webglFramebuffer.length;at++)i.deleteFramebuffer(N.__webglFramebuffer[at]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let at=0;at<N.__webglColorRenderbuffer.length;at++)N.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[at]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let at=0,Q=y.length;at<Q;at++){const wt=n.get(y[at]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(y[at])}n.remove(y),n.remove(T)}let k=0;function U(){k=0}function P(){const T=k;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function R(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function F(T,y){const N=n.get(T);if(T.isVideoTexture&&pt(T),T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){const rt=T.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(N,T,y);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+y)}function H(T,y){const N=n.get(T);if(T.version>0&&N.__version!==T.version){ct(N,T,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+y)}function Y(T,y){const N=n.get(T);if(T.version>0&&N.__version!==T.version){ct(N,T,y);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+y)}function G(T,y){const N=n.get(T);if(T.version>0&&N.__version!==T.version){_t(N,T,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+y)}const ot={[Ea]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[Ta]:i.MIRRORED_REPEAT},nt={[Ae]:i.NEAREST,[Sl]:i.NEAREST_MIPMAP_NEAREST,[Aa]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[Lu]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},lt={[Vu]:i.NEVER,[ju]:i.ALWAYS,[Gu]:i.LESS,[ac]:i.LEQUAL,[Wu]:i.EQUAL,[Yu]:i.GEQUAL,[Xu]:i.GREATER,[qu]:i.NOTEQUAL};function V(T,y,N){if(N?(i.texParameteri(T,i.TEXTURE_WRAP_S,ot[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ot[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ot[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,nt[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,nt[y.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==on||y.wrapT!==on)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,A(y.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,A(y.minFilter)),y.minFilter!==Ae&&y.minFilter!==Re&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,lt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const rt=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===Ae||y.minFilter!==Aa&&y.minFilter!==Li||y.type===zn&&t.has("OES_texture_float_linear")===!1||o===!1&&y.type===As&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(T,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function tt(T,y){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",w));const rt=y.source;let at=u.get(rt);at===void 0&&(at={},u.set(rt,at));const Q=R(y);if(Q!==T.__cacheKey){at[Q]===void 0&&(at[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),at[Q].usedTimes++;const wt=at[T.__cacheKey];wt!==void 0&&(at[T.__cacheKey].usedTimes--,wt.usedTimes===0&&M(y)),T.__cacheKey=Q,T.__webglTexture=at[Q].texture}return N}function ct(T,y,N){let rt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(rt=i.TEXTURE_3D);const at=tt(T,y),Q=y.source;e.bindTexture(rt,T.__webglTexture,i.TEXTURE0+N);const wt=n.get(Q);if(Q.version!==wt.__version||at===!0){e.activeTexture(i.TEXTURE0+N);const dt=re.getPrimaries(re.workingColorSpace),xt=y.colorSpace===Je?null:re.getPrimaries(y.colorSpace),At=y.colorSpace===Je||dt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Ct=p(y)&&m(y.image)===!1;let ht=v(y.image,Ct,!1,s.maxTextureSize);ht=j(y,ht);const zt=m(ht)||o,Ot=r.convert(y.format,y.colorSpace);let Dt=r.convert(y.type),kt=b(y.internalFormat,Ot,Dt,y.colorSpace,y.isVideoTexture);V(rt,y,zt);let Rt;const Bt=y.mipmaps,Qt=o&&y.isVideoTexture!==!0&&kt!==Dl,de=wt.__version===void 0||at===!0,Gt=S(y,ht,zt);if(y.isDepthTexture)kt=i.DEPTH_COMPONENT,o?y.type===zn?kt=i.DEPTH_COMPONENT32F:y.type===Bn?kt=i.DEPTH_COMPONENT24:y.type===oi?kt=i.DEPTH24_STENCIL8:kt=i.DEPTH_COMPONENT16:y.type===zn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===li&&kt===i.DEPTH_COMPONENT&&y.type!==Ra&&y.type!==Bn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Bn,Dt=r.convert(y.type)),y.format===ki&&kt===i.DEPTH_COMPONENT&&(kt=i.DEPTH_STENCIL,y.type!==oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=oi,Dt=r.convert(y.type))),de&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,kt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,kt,ht.width,ht.height,0,Ot,Dt,null));else if(y.isDataTexture)if(Bt.length>0&&zt){Qt&&de&&e.texStorage2D(i.TEXTURE_2D,Gt,kt,Bt[0].width,Bt[0].height);for(let bt=0,z=Bt.length;bt<z;bt++)Rt=Bt[bt],Qt?e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Rt.width,Rt.height,Ot,Dt,Rt.data):e.texImage2D(i.TEXTURE_2D,bt,kt,Rt.width,Rt.height,0,Ot,Dt,Rt.data);y.generateMipmaps=!1}else Qt?(de&&e.texStorage2D(i.TEXTURE_2D,Gt,kt,ht.width,ht.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,Ot,Dt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,kt,ht.width,ht.height,0,Ot,Dt,ht.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Qt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,kt,Bt[0].width,Bt[0].height,ht.depth);for(let bt=0,z=Bt.length;bt<z;bt++)Rt=Bt[bt],y.format!==ln?Ot!==null?Qt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,Rt.width,Rt.height,ht.depth,Ot,Rt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,kt,Rt.width,Rt.height,ht.depth,0,Rt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,Rt.width,Rt.height,ht.depth,Ot,Dt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,kt,Rt.width,Rt.height,ht.depth,0,Ot,Dt,Rt.data)}else{Qt&&de&&e.texStorage2D(i.TEXTURE_2D,Gt,kt,Bt[0].width,Bt[0].height);for(let bt=0,z=Bt.length;bt<z;bt++)Rt=Bt[bt],y.format!==ln?Ot!==null?Qt?e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,Rt.width,Rt.height,Ot,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,kt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Rt.width,Rt.height,Ot,Dt,Rt.data):e.texImage2D(i.TEXTURE_2D,bt,kt,Rt.width,Rt.height,0,Ot,Dt,Rt.data)}else if(y.isDataArrayTexture)Qt?(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,kt,ht.width,ht.height,ht.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ot,Dt,ht.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,ht.width,ht.height,ht.depth,0,Ot,Dt,ht.data);else if(y.isData3DTexture)Qt?(de&&e.texStorage3D(i.TEXTURE_3D,Gt,kt,ht.width,ht.height,ht.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ot,Dt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,kt,ht.width,ht.height,ht.depth,0,Ot,Dt,ht.data);else if(y.isFramebufferTexture){if(de)if(Qt)e.texStorage2D(i.TEXTURE_2D,Gt,kt,ht.width,ht.height);else{let bt=ht.width,z=ht.height;for(let St=0;St<Gt;St++)e.texImage2D(i.TEXTURE_2D,St,kt,bt,z,0,Ot,Dt,null),bt>>=1,z>>=1}}else if(Bt.length>0&&zt){Qt&&de&&e.texStorage2D(i.TEXTURE_2D,Gt,kt,Bt[0].width,Bt[0].height);for(let bt=0,z=Bt.length;bt<z;bt++)Rt=Bt[bt],Qt?e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Ot,Dt,Rt):e.texImage2D(i.TEXTURE_2D,bt,kt,Ot,Dt,Rt);y.generateMipmaps=!1}else Qt?(de&&e.texStorage2D(i.TEXTURE_2D,Gt,kt,ht.width,ht.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,Dt,ht)):e.texImage2D(i.TEXTURE_2D,0,kt,Ot,Dt,ht);_(y,zt)&&x(rt),wt.__version=Q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function _t(T,y,N){if(y.image.length!==6)return;const rt=tt(T,y),at=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+N);const Q=n.get(at);if(at.version!==Q.__version||rt===!0){e.activeTexture(i.TEXTURE0+N);const wt=re.getPrimaries(re.workingColorSpace),dt=y.colorSpace===Je?null:re.getPrimaries(y.colorSpace),xt=y.colorSpace===Je||wt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const At=y.isCompressedTexture||y.image[0].isCompressedTexture,Ct=y.image[0]&&y.image[0].isDataTexture,ht=[];for(let bt=0;bt<6;bt++)!At&&!Ct?ht[bt]=v(y.image[bt],!1,!0,s.maxCubemapSize):ht[bt]=Ct?y.image[bt].image:y.image[bt],ht[bt]=j(y,ht[bt]);const zt=ht[0],Ot=m(zt)||o,Dt=r.convert(y.format,y.colorSpace),kt=r.convert(y.type),Rt=b(y.internalFormat,Dt,kt,y.colorSpace),Bt=o&&y.isVideoTexture!==!0,Qt=Q.__version===void 0||rt===!0;let de=S(y,zt,Ot);V(i.TEXTURE_CUBE_MAP,y,Ot);let Gt;if(At){Bt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Rt,zt.width,zt.height);for(let bt=0;bt<6;bt++){Gt=ht[bt].mipmaps;for(let z=0;z<Gt.length;z++){const St=Gt[z];y.format!==ln?Dt!==null?Bt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,z,0,0,St.width,St.height,Dt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,z,Rt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,z,0,0,St.width,St.height,Dt,kt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,z,Rt,St.width,St.height,0,Dt,kt,St.data)}}}else{Gt=y.mipmaps,Bt&&Qt&&(Gt.length>0&&de++,e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Rt,ht[0].width,ht[0].height));for(let bt=0;bt<6;bt++)if(Ct){Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ht[bt].width,ht[bt].height,Dt,kt,ht[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Rt,ht[bt].width,ht[bt].height,0,Dt,kt,ht[bt].data);for(let z=0;z<Gt.length;z++){const Mt=Gt[z].image[bt].image;Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,z+1,0,0,Mt.width,Mt.height,Dt,kt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,z+1,Rt,Mt.width,Mt.height,0,Dt,kt,Mt.data)}}else{Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Dt,kt,ht[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Rt,Dt,kt,ht[bt]);for(let z=0;z<Gt.length;z++){const St=Gt[z];Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,z+1,0,0,Dt,kt,St.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,z+1,Rt,Dt,kt,St.image[bt])}}}_(y,Ot)&&x(i.TEXTURE_CUBE_MAP),Q.__version=at.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function q(T,y,N,rt,at,Q){const wt=r.convert(N.format,N.colorSpace),dt=r.convert(N.type),xt=b(N.internalFormat,wt,dt,N.colorSpace);if(!n.get(y).__hasExternalTextures){const Ct=Math.max(1,y.width>>Q),ht=Math.max(1,y.height>>Q);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Q,xt,Ct,ht,y.depth,0,wt,dt,null):e.texImage2D(at,Q,xt,Ct,ht,0,wt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),X(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,at,n.get(N).__webglTexture,0,J(y)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,at,n.get(N).__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(T,y,N){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer&&!y.stencilBuffer){let rt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(N||X(y)){const at=y.depthTexture;at&&at.isDepthTexture&&(at.type===zn?rt=i.DEPTH_COMPONENT32F:at.type===Bn&&(rt=i.DEPTH_COMPONENT24));const Q=J(y);X(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,rt,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,rt,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,rt,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(y.depthBuffer&&y.stencilBuffer){const rt=J(y);N&&X(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,y.width,y.height):X(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{const rt=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let at=0;at<rt.length;at++){const Q=rt[at],wt=r.convert(Q.format,Q.colorSpace),dt=r.convert(Q.type),xt=b(Q.internalFormat,wt,dt,Q.colorSpace),At=J(y);N&&X(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,xt,y.width,y.height):X(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,xt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,xt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),F(y.depthTexture,0);const rt=n.get(y.depthTexture).__webglTexture,at=J(y);if(y.depthTexture.format===li)X(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(y.depthTexture.format===ki)X(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function mt(T){const y=n.get(T),N=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Et(y.__webglFramebuffer,T)}else if(N){y.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[rt]),y.__webglDepthbuffer[rt]=i.createRenderbuffer(),ut(y.__webglDepthbuffer[rt],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),ut(y.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(T,y,N){const rt=n.get(T);y!==void 0&&q(rt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&mt(T)}function $(T){const y=T.texture,N=n.get(T),rt=n.get(y);T.addEventListener("dispose",O),T.isWebGLMultipleRenderTargets!==!0&&(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=y.version,a.memory.textures++);const at=T.isWebGLCubeRenderTarget===!0,Q=T.isWebGLMultipleRenderTargets===!0,wt=m(T)||o;if(at){N.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(o&&y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[dt]=[];for(let xt=0;xt<y.mipmaps.length;xt++)N.__webglFramebuffer[dt][xt]=i.createFramebuffer()}else N.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(o&&y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let dt=0;dt<y.mipmaps.length;dt++)N.__webglFramebuffer[dt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Q)if(s.drawBuffers){const dt=T.texture;for(let xt=0,At=dt.length;xt<At;xt++){const Ct=n.get(dt[xt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&X(T)===!1){const dt=Q?y:[y];N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let xt=0;xt<dt.length;xt++){const At=dt[xt];N.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[xt]);const Ct=r.convert(At.format,At.colorSpace),ht=r.convert(At.type),zt=b(At.internalFormat,Ct,ht,At.colorSpace,T.isXRRenderTarget===!0),Ot=J(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,zt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,N.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(N.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),V(i.TEXTURE_CUBE_MAP,y,wt);for(let dt=0;dt<6;dt++)if(o&&y.mipmaps&&y.mipmaps.length>0)for(let xt=0;xt<y.mipmaps.length;xt++)q(N.__webglFramebuffer[dt][xt],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else q(N.__webglFramebuffer[dt],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);_(y,wt)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){const dt=T.texture;for(let xt=0,At=dt.length;xt<At;xt++){const Ct=dt[xt],ht=n.get(Ct);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),V(i.TEXTURE_2D,Ct,wt),q(N.__webglFramebuffer,T,Ct,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),_(Ct,wt)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?dt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(dt,rt.__webglTexture),V(dt,y,wt),o&&y.mipmaps&&y.mipmaps.length>0)for(let xt=0;xt<y.mipmaps.length;xt++)q(N.__webglFramebuffer[xt],T,y,i.COLOR_ATTACHMENT0,dt,xt);else q(N.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,dt,0);_(y,wt)&&x(dt),e.unbindTexture()}T.depthBuffer&&mt(T)}function st(T){const y=m(T)||o,N=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let rt=0,at=N.length;rt<at;rt++){const Q=N[rt];if(_(Q,y)){const wt=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,dt=n.get(Q).__webglTexture;e.bindTexture(wt,dt),x(wt),e.unbindTexture()}}}function D(T){if(o&&T.samples>0&&X(T)===!1){const y=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],N=T.width,rt=T.height;let at=i.COLOR_BUFFER_BIT;const Q=[],wt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(T),xt=T.isWebGLMultipleRenderTargets===!0;if(xt)for(let At=0;At<y.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let At=0;At<y.length;At++){Q.push(i.COLOR_ATTACHMENT0+At),T.depthBuffer&&Q.push(wt);const Ct=dt.__ignoreDepthValues!==void 0?dt.__ignoreDepthValues:!1;if(Ct===!1&&(T.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),xt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[At]),Ct===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[wt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[wt])),xt){const ht=n.get(y[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,N,rt,0,0,N,rt,at,i.NEAREST),d&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let At=0;At<y.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,dt.__webglColorRenderbuffer[At]);const Ct=n.get(y[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}}function J(T){return Math.min(s.maxSamples,T.samples)}function X(T){const y=n.get(T);return o&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function pt(T){const y=a.render.frame;c.get(T)!==y&&(c.set(T,y),T.update())}function j(T,y){const N=T.colorSpace,rt=T.format,at=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Na||N!==Mn&&N!==Je&&(re.getTransfer(N)===ce?o===!1?t.has("EXT_sRGB")===!0&&rt===ln?(T.format=Na,T.minFilter=Re,T.generateMipmaps=!1):y=fc.sRGBToLinear(y):(rt!==ln||at!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),y}this.allocateTextureUnit=P,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=H,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=Lt,this.setupRenderTarget=$,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=X}function P0(i,t,e){const n=e.isWebGL2;function s(r,a=Je){let o;const l=re.getTransfer(a);if(r===Fn)return i.UNSIGNED_BYTE;if(r===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ku)return i.BYTE;if(r===Iu)return i.SHORT;if(r===Ra)return i.UNSIGNED_SHORT;if(r===El)return i.INT;if(r===Bn)return i.UNSIGNED_INT;if(r===zn)return i.FLOAT;if(r===As)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Uu)return i.ALPHA;if(r===ln)return i.RGBA;if(r===Du)return i.LUMINANCE;if(r===Nu)return i.LUMINANCE_ALPHA;if(r===li)return i.DEPTH_COMPONENT;if(r===ki)return i.DEPTH_STENCIL;if(r===Na)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===$u)return i.RED;if(r===Rl)return i.RED_INTEGER;if(r===Ou)return i.RG;if(r===Cl)return i.RG_INTEGER;if(r===Pl)return i.RGBA_INTEGER;if(r===Ca||r===Pa||r===La||r===ka)if(l===ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ca)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===La)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ka)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ca)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Pa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===La)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ka)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ll||r===kl||r===Il||r===Ul)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ll)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===kl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Il)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ul)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Dl)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Nl||r===$l)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Nl)return l===ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===$l)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ol||r===Fl||r===Bl||r===zl||r===Hl||r===Vl||r===Gl||r===Wl||r===Xl||r===ql||r===Yl||r===jl||r===Zl||r===Kl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ol)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Bl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===zl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Hl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Gl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Wl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Xl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ql)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Yl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===jl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Zl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Kl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ia||r===Jl||r===Ql)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Ia)return l===ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ql)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Fu||r===tc||r===ec||r===nc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ia)return o.COMPRESSED_RED_RGTC1_EXT;if(r===tc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ec)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===oi?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class L0 extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ze extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k0={type:"move"};class po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(d,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],u=c.position.distanceTo(h.position),f=.02,g=.005;d.inputState.pinching&&u>f+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&u<=f-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class I0 extends Ui{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,d=null,c=null,h=null,u=null,f=null,g=null;const v=e.getContextAttributes();let m=null,p=null;const _=[],x=[],b=new vt;let S=null;const A=new je;A.layers.enable(1),A.viewport=new Se;const w=new je;w.layers.enable(2),w.viewport=new Se;const O=[A,w],E=new L0;E.layers.enable(1),E.layers.enable(2);let M=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let tt=_[V];return tt===void 0&&(tt=new po,_[V]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(V){let tt=_[V];return tt===void 0&&(tt=new po,_[V]=tt),tt.getGripSpace()},this.getHand=function(V){let tt=_[V];return tt===void 0&&(tt=new po,_[V]=tt),tt.getHandSpace()};function k(V){const tt=x.indexOf(V.inputSource);if(tt===-1)return;const ct=_[tt];ct!==void 0&&(ct.update(V.inputSource,V.frame,d||a),ct.dispatchEvent({type:V.type,data:V.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",P);for(let V=0;V<_.length;V++){const tt=x[V];tt!==null&&(x[V]=null,_[V].disconnect(tt))}M=null,L=null,t.setRenderTarget(m),f=null,u=null,h=null,s=null,p=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(V){d=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",P),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const tt={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new di(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let tt=null,ct=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=v.stencil?ki:li,ct=v.stencil?oi:Bn);const q={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(q),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),p=new di(u.textureWidth,u.textureHeight,{format:ln,type:Fn,depthTexture:new Vc(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});const ut=t.properties.get(p);ut.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),d=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(V){for(let tt=0;tt<V.removed.length;tt++){const ct=V.removed[tt],_t=x.indexOf(ct);_t>=0&&(x[_t]=null,_[_t].disconnect(ct))}for(let tt=0;tt<V.added.length;tt++){const ct=V.added[tt];let _t=x.indexOf(ct);if(_t===-1){for(let ut=0;ut<_.length;ut++)if(ut>=x.length){x.push(ct),_t=ut;break}else if(x[ut]===null){x[ut]=ct,_t=ut;break}if(_t===-1)break}const q=_[_t];q&&q.connect(ct)}}const R=new B,F=new B;function H(V,tt,ct){R.setFromMatrixPosition(tt.matrixWorld),F.setFromMatrixPosition(ct.matrixWorld);const _t=R.distanceTo(F),q=tt.projectionMatrix.elements,ut=ct.projectionMatrix.elements,Et=q[14]/(q[10]-1),mt=q[14]/(q[10]+1),Lt=(q[9]+1)/q[5],$=(q[9]-1)/q[5],st=(q[8]-1)/q[0],D=(ut[8]+1)/ut[0],J=Et*st,X=Et*D,pt=_t/(-st+D),j=pt*-st;tt.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(j),V.translateZ(pt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();const T=Et+pt,y=mt+pt,N=J-j,rt=X+(_t-j),at=Lt*mt/y*T,Q=$*mt/y*T;V.projectionMatrix.makePerspective(N,rt,at,Q,T,y),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function Y(V,tt){tt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(tt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;E.near=w.near=A.near=V.near,E.far=w.far=A.far=V.far,(M!==E.near||L!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),M=E.near,L=E.far);const tt=V.parent,ct=E.cameras;Y(E,tt);for(let _t=0;_t<ct.length;_t++)Y(ct[_t],tt);ct.length===2?H(E,A,w):E.projectionMatrix.copy(A.projectionMatrix),G(V,E,tt)};function G(V,tt,ct){ct===null?V.matrix.copy(tt.matrixWorld):(V.matrix.copy(ct.matrixWorld),V.matrix.invert(),V.matrix.multiply(tt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(tt.projectionMatrix),V.projectionMatrixInverse.copy(tt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Cs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)};let ot=null;function nt(V,tt){if(c=tt.getViewerPose(d||a),g=tt,c!==null){const ct=c.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let _t=!1;ct.length!==E.cameras.length&&(E.cameras.length=0,_t=!0);for(let q=0;q<ct.length;q++){const ut=ct[q];let Et=null;if(f!==null)Et=f.getViewport(ut);else{const Lt=h.getViewSubImage(u,ut);Et=Lt.viewport,q===0&&(t.setRenderTargetTextures(p,Lt.colorTexture,u.ignoreDepthValues?void 0:Lt.depthStencilTexture),t.setRenderTarget(p))}let mt=O[q];mt===void 0&&(mt=new je,mt.layers.enable(q),mt.viewport=new Se,O[q]=mt),mt.matrix.fromArray(ut.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(ut.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Et.x,Et.y,Et.width,Et.height),q===0&&(E.matrix.copy(mt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),_t===!0&&E.cameras.push(mt)}}for(let ct=0;ct<_.length;ct++){const _t=x[ct],q=_[ct];_t!==null&&q!==void 0&&q.update(_t,tt,d||a)}ot&&ot(V,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const lt=new Dc;lt.setAnimationLoop(nt),this.setAnimationLoop=function(V){ot=V},this.dispose=function(){}}}function U0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,x):p.isSpriteMaterial?d(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D0(i,t,e,n){let s={},r={},a=[];const o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,x){const b=x.program;n.uniformBlockBinding(_,b)}function d(_,x){let b=s[_.id];b===void 0&&(g(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",m));const S=x.program;n.updateUBOMapping(_,S);const A=t.render.frame;r[_.id]!==A&&(u(_),r[_.id]=A)}function c(_){const x=h();_.__bindingPointIndex=x;const b=i.createBuffer(),S=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const x=s[_.id],b=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,w=b.length;A<w;A++){const O=Array.isArray(b[A])?b[A]:[b[A]];for(let E=0,M=O.length;E<M;E++){const L=O[E];if(f(L,A,E,S)===!0){const k=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let P=0;for(let R=0;R<U.length;R++){const F=U[R],H=v(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,k+P,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,P),P+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,x,b,S){const A=_.value,w=x+"_"+b;if(S[w]===void 0)return typeof A=="number"||typeof A=="boolean"?S[w]=A:S[w]=A.clone(),!0;{const O=S[w];if(typeof A=="number"||typeof A=="boolean"){if(O!==A)return S[w]=A,!0}else if(O.equals(A)===!1)return O.copy(A),!0}return!1}function g(_){const x=_.uniforms;let b=0;const S=16;for(let w=0,O=x.length;w<O;w++){const E=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,L=E.length;M<L;M++){const k=E[M],U=Array.isArray(k.value)?k.value:[k.value];for(let P=0,R=U.length;P<R;P++){const F=U[P],H=v(F),Y=b%S;Y!==0&&S-Y<H.boundary&&(b+=S-Y),k.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=H.storage}}}const A=b%S;return A>0&&(b+=S-A),_.__size=b,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){const x=_.target;x.removeEventListener("dispose",m);const b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:d,dispose:p}}class dd{constructor(t={}){const{canvas:e=hf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=a;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,m=null;const p=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this._useLegacyLights=!1,this.toneMapping=On,this.toneMappingExposure=1;const x=this;let b=!1,S=0,A=0,w=null,O=-1,E=null;const M=new Se,L=new Se;let k=null;const U=new Vt(0);let P=0,R=e.width,F=e.height,H=1,Y=null,G=null;const ot=new Se(0,0,R,F),nt=new Se(0,0,R,F);let lt=!1;const V=new so;let tt=!1,ct=!1,_t=null;const q=new fe,ut=new vt,Et=new B,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Lt(){return w===null?H:1}let $=n;function st(C,W){for(let et=0;et<C.length;et++){const it=C[et],K=e.getContext(it,W);if(K!==null)return K}return null}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ba}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",St,!1),$===null){const W=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&W.shift(),$=st(W,C),$===null)throw st(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),$.getShaderPrecisionFormat===void 0&&($.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let D,J,X,pt,j,T,y,N,rt,at,Q,wt,dt,xt,At,Ct,ht,zt,Ot,Dt,kt,Rt,Bt,Qt;function de(){D=new Wm($),J=new Fm($,D,t),D.init(J),Rt=new P0($,D,J),X=new R0($,D,J),pt=new Ym($),j=new p0,T=new C0($,D,X,j,J,Rt,pt),y=new zm(x),N=new Gm(x),rt=new Nf($,J),Bt=new $m($,D,rt,J),at=new Xm($,rt,pt,Bt),Q=new Jm($,at,rt,pt),Ot=new Km($,J,T),Ct=new Bm(j),wt=new f0(x,y,N,D,J,Bt,Ct),dt=new U0(x,j),xt=new g0,At=new M0(D,J),zt=new Nm(x,y,N,X,Q,u,l),ht=new A0(x,Q,J),Qt=new D0($,pt,J,X),Dt=new Om($,D,pt,J),kt=new qm($,D,pt,J),pt.programs=wt.programs,x.capabilities=J,x.extensions=D,x.properties=j,x.renderLists=xt,x.shadowMap=ht,x.state=X,x.info=pt}de();const Gt=new I0(x,$);this.xr=Gt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const C=D.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=D.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(R,F,!1))},this.getSize=function(C){return C.set(R,F)},this.setSize=function(C,W,et=!0){if(Gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=C,F=W,e.width=Math.floor(C*H),e.height=Math.floor(W*H),et===!0&&(e.style.width=C+"px",e.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(R*H,F*H).floor()},this.setDrawingBufferSize=function(C,W,et){R=C,F=W,H=et,e.width=Math.floor(C*et),e.height=Math.floor(W*et),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(M)},this.getViewport=function(C){return C.copy(ot)},this.setViewport=function(C,W,et,it){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,W,et,it),X.viewport(M.copy(ot).multiplyScalar(H).floor())},this.getScissor=function(C){return C.copy(nt)},this.setScissor=function(C,W,et,it){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,W,et,it),X.scissor(L.copy(nt).multiplyScalar(H).floor())},this.getScissorTest=function(){return lt},this.setScissorTest=function(C){X.setScissorTest(lt=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){G=C},this.getClearColor=function(C){return C.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(C=!0,W=!0,et=!0){let it=0;if(C){let K=!1;if(w!==null){const Tt=w.texture.format;K=Tt===Pl||Tt===Cl||Tt===Rl}if(K){const Tt=w.texture.type,Pt=Tt===Fn||Tt===Bn||Tt===Ra||Tt===oi||Tt===Tl||Tt===Al,$t=zt.getClearColor(),Ft=zt.getClearAlpha(),Yt=$t.r,Ht=$t.g,Wt=$t.b;Pt?(f[0]=Yt,f[1]=Ht,f[2]=Wt,f[3]=Ft,$.clearBufferuiv($.COLOR,0,f)):(g[0]=Yt,g[1]=Ht,g[2]=Wt,g[3]=Ft,$.clearBufferiv($.COLOR,0,g))}else it|=$.COLOR_BUFFER_BIT}W&&(it|=$.DEPTH_BUFFER_BIT),et&&(it|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",St,!1),xt.dispose(),At.dispose(),j.dispose(),y.dispose(),N.dispose(),Q.dispose(),Bt.dispose(),Qt.dispose(),wt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",we),Gt.removeEventListener("sessionend",ne),_t&&(_t.dispose(),_t=null),ae.stop()};function bt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const C=pt.autoReset,W=ht.enabled,et=ht.autoUpdate,it=ht.needsUpdate,K=ht.type;de(),pt.autoReset=C,ht.enabled=W,ht.autoUpdate=et,ht.needsUpdate=it,ht.type=K}function St(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Mt(C){const W=C.target;W.removeEventListener("dispose",Mt),It(W)}function It(C){Ut(C),j.remove(C)}function Ut(C){const W=j.get(C).programs;W!==void 0&&(W.forEach(function(et){wt.releaseProgram(et)}),C.isShaderMaterial&&wt.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,et,it,K,Tt){W===null&&(W=mt);const Pt=K.isMesh&&K.matrixWorld.determinant()<0,$t=la(C,W,et,it,K);X.setMaterial(it,Pt);let Ft=et.index,Yt=1;if(it.wireframe===!0){if(Ft=at.getWireframeAttribute(et),Ft===void 0)return;Yt=2}const Ht=et.drawRange,Wt=et.attributes.position;let ve=Ht.start*Yt,Ke=(Ht.start+Ht.count)*Yt;Tt!==null&&(ve=Math.max(ve,Tt.start*Yt),Ke=Math.min(Ke,(Tt.start+Tt.count)*Yt)),Ft!==null?(ve=Math.max(ve,0),Ke=Math.min(Ke,Ft.count)):Wt!=null&&(ve=Math.max(ve,0),Ke=Math.min(Ke,Wt.count));const Te=Ke-ve;if(Te<0||Te===1/0)return;Bt.setup(K,it,$t,et,Ft);let In,ue=Dt;if(Ft!==null&&(In=rt.get(Ft),ue=kt,ue.setIndex(In)),K.isMesh)it.wireframe===!0?(X.setLineWidth(it.wireframeLinewidth*Lt()),ue.setMode($.LINES)):ue.setMode($.TRIANGLES);else if(K.isLine){let Zt=it.linewidth;Zt===void 0&&(Zt=1),X.setLineWidth(Zt*Lt()),K.isLineSegments?ue.setMode($.LINES):K.isLineLoop?ue.setMode($.LINE_LOOP):ue.setMode($.LINE_STRIP)}else K.isPoints?ue.setMode($.POINTS):K.isSprite&&ue.setMode($.TRIANGLES);if(K.isBatchedMesh)ue.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)ue.renderInstances(ve,Te,K.count);else if(et.isInstancedBufferGeometry){const Zt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Vo=Math.min(et.instanceCount,Zt);ue.renderInstances(ve,Te,Vo)}else ue.render(ve,Te)};function ie(C,W,et){C.transparent===!0&&C.side===We&&C.forceSinglePass===!1?(C.side=Ve,C.needsUpdate=!0,Mi(C,W,et),C.side=Nn,C.needsUpdate=!0,Mi(C,W,et),C.side=We):Mi(C,W,et)}this.compile=function(C,W,et=null){et===null&&(et=C),m=At.get(et),m.init(),_.push(m),et.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),C!==et&&C.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights(x._useLegacyLights);const it=new Set;return C.traverse(function(K){const Tt=K.material;if(Tt)if(Array.isArray(Tt))for(let Pt=0;Pt<Tt.length;Pt++){const $t=Tt[Pt];ie($t,et,K),it.add($t)}else ie(Tt,et,K),it.add(Tt)}),_.pop(),m=null,it},this.compileAsync=function(C,W,et=null){const it=this.compile(C,W,et);return new Promise(K=>{function Tt(){if(it.forEach(function(Pt){j.get(Pt).currentProgram.isReady()&&it.delete(Pt)}),it.size===0){K(C);return}setTimeout(Tt,10)}D.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let te=null;function le(C){te&&te(C)}function we(){ae.stop()}function ne(){ae.start()}const ae=new Dc;ae.setAnimationLoop(le),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(C){te=C,Gt.setAnimationLoop(C),C===null?ae.stop():ae.start()},Gt.addEventListener("sessionstart",we),Gt.addEventListener("sessionend",ne),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(W),W=Gt.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,W,w),m=At.get(C,_.length),m.init(),_.push(m),q.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V.setFromProjectionMatrix(q),ct=this.localClippingEnabled,tt=Ct.init(this.clippingPlanes,ct),v=xt.get(C,p.length),v.init(),p.push(v),Le(C,W,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(Y,G),this.info.render.frame++,tt===!0&&Ct.beginShadows();const et=m.state.shadowsArray;if(ht.render(et,C,W),tt===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset(),zt.render(v,C),m.setupLights(x._useLegacyLights),W.isArrayCamera){const it=W.cameras;for(let K=0,Tt=it.length;K<Tt;K++){const Pt=it[K];yi(v,C,Pt,Pt.viewport)}}else yi(v,C,W);w!==null&&(T.updateMultisampleRenderTarget(w),T.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(x,C,W),Bt.resetDefaultState(),O=-1,E=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Le(C,W,et,it){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||V.intersectsSprite(C)){it&&Et.setFromMatrixPosition(C.matrixWorld).applyMatrix4(q);const Pt=Q.update(C),$t=C.material;$t.visible&&v.push(C,Pt,$t,et,Et.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||V.intersectsObject(C))){const Pt=Q.update(C),$t=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Et.copy(C.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Et.copy(Pt.boundingSphere.center)),Et.applyMatrix4(C.matrixWorld).applyMatrix4(q)),Array.isArray($t)){const Ft=Pt.groups;for(let Yt=0,Ht=Ft.length;Yt<Ht;Yt++){const Wt=Ft[Yt],ve=$t[Wt.materialIndex];ve&&ve.visible&&v.push(C,Pt,ve,et,Et.z,Wt)}}else $t.visible&&v.push(C,Pt,$t,et,Et.z,null)}}const Tt=C.children;for(let Pt=0,$t=Tt.length;Pt<$t;Pt++)Le(Tt[Pt],W,et,it)}function yi(C,W,et,it){const K=C.opaque,Tt=C.transmissive,Pt=C.transparent;m.setupLightsView(et),tt===!0&&Ct.setGlobalState(x.clippingPlanes,et),Tt.length>0&&vs(K,Tt,W,et),it&&X.viewport(M.copy(it)),K.length>0&&kn(K,W,et),Tt.length>0&&kn(Tt,W,et),Pt.length>0&&kn(Pt,W,et),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function vs(C,W,et,it){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;const Tt=J.isWebGL2;_t===null&&(_t=new di(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")?As:Fn,minFilter:Li,samples:Tt?4:0})),x.getDrawingBufferSize(ut),Tt?_t.setSize(ut.x,ut.y):_t.setSize(vr(ut.x),vr(ut.y));const Pt=x.getRenderTarget();x.setRenderTarget(_t),x.getClearColor(U),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();const $t=x.toneMapping;x.toneMapping=On,kn(C,et,it),T.updateMultisampleRenderTarget(_t),T.updateRenderTargetMipmap(_t);let Ft=!1;for(let Yt=0,Ht=W.length;Yt<Ht;Yt++){const Wt=W[Yt],ve=Wt.object,Ke=Wt.geometry,Te=Wt.material,In=Wt.group;if(Te.side===We&&ve.layers.test(it.layers)){const ue=Te.side;Te.side=Ve,Te.needsUpdate=!0,nr(ve,et,it,Ke,Te,In),Te.side=ue,Te.needsUpdate=!0,Ft=!0}}Ft===!0&&(T.updateMultisampleRenderTarget(_t),T.updateRenderTargetMipmap(_t)),x.setRenderTarget(Pt),x.setClearColor(U,P),x.toneMapping=$t}function kn(C,W,et){const it=W.isScene===!0?W.overrideMaterial:null;for(let K=0,Tt=C.length;K<Tt;K++){const Pt=C[K],$t=Pt.object,Ft=Pt.geometry,Yt=it===null?Pt.material:it,Ht=Pt.group;$t.layers.test(et.layers)&&nr($t,W,et,Ft,Yt,Ht)}}function nr(C,W,et,it,K,Tt){C.onBeforeRender(x,W,et,it,K,Tt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(x,W,et,it,C,Tt),K.transparent===!0&&K.side===We&&K.forceSinglePass===!1?(K.side=Ve,K.needsUpdate=!0,x.renderBufferDirect(et,W,it,K,C,Tt),K.side=Nn,K.needsUpdate=!0,x.renderBufferDirect(et,W,it,K,C,Tt),K.side=We):x.renderBufferDirect(et,W,it,K,C,Tt),C.onAfterRender(x,W,et,it,K,Tt)}function Mi(C,W,et){W.isScene!==!0&&(W=mt);const it=j.get(C),K=m.state.lights,Tt=m.state.shadowsArray,Pt=K.state.version,$t=wt.getParameters(C,K.state,Tt,W,et),Ft=wt.getProgramCacheKey($t);let Yt=it.programs;it.environment=C.isMeshStandardMaterial?W.environment:null,it.fog=W.fog,it.envMap=(C.isMeshStandardMaterial?N:y).get(C.envMap||it.environment),Yt===void 0&&(C.addEventListener("dispose",Mt),Yt=new Map,it.programs=Yt);let Ht=Yt.get(Ft);if(Ht!==void 0){if(it.currentProgram===Ht&&it.lightsStateVersion===Pt)return sr(C,$t),Ht}else $t.uniforms=wt.getUniforms(C),C.onBuild(et,$t,x),C.onBeforeCompile($t,x),Ht=wt.acquireProgram($t,Ft),Yt.set(Ft,Ht),it.uniforms=$t.uniforms;const Wt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Wt.clippingPlanes=Ct.uniform),sr(C,$t),it.needsLights=da(C),it.lightsStateVersion=Pt,it.needsLights&&(Wt.ambientLightColor.value=K.state.ambient,Wt.lightProbe.value=K.state.probe,Wt.directionalLights.value=K.state.directional,Wt.directionalLightShadows.value=K.state.directionalShadow,Wt.spotLights.value=K.state.spot,Wt.spotLightShadows.value=K.state.spotShadow,Wt.rectAreaLights.value=K.state.rectArea,Wt.ltc_1.value=K.state.rectAreaLTC1,Wt.ltc_2.value=K.state.rectAreaLTC2,Wt.pointLights.value=K.state.point,Wt.pointLightShadows.value=K.state.pointShadow,Wt.hemisphereLights.value=K.state.hemi,Wt.directionalShadowMap.value=K.state.directionalShadowMap,Wt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Wt.spotShadowMap.value=K.state.spotShadowMap,Wt.spotLightMatrix.value=K.state.spotLightMatrix,Wt.spotLightMap.value=K.state.spotLightMap,Wt.pointShadowMap.value=K.state.pointShadowMap,Wt.pointShadowMatrix.value=K.state.pointShadowMatrix),it.currentProgram=Ht,it.uniformsList=null,Ht}function ir(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=Gr.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function sr(C,W){const et=j.get(C);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function la(C,W,et,it,K){W.isScene!==!0&&(W=mt),T.resetTextureUnits();const Tt=W.fog,Pt=it.isMeshStandardMaterial?W.environment:null,$t=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Mn,Ft=(it.isMeshStandardMaterial?N:y).get(it.envMap||Pt),Yt=it.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Ht=!!et.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Wt=!!et.morphAttributes.position,ve=!!et.morphAttributes.normal,Ke=!!et.morphAttributes.color;let Te=On;it.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Te=x.toneMapping);const In=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ue=In!==void 0?In.length:0,Zt=j.get(it),Vo=m.state.lights;if(tt===!0&&(ct===!0||C!==E)){const sn=C===E&&it.id===O;Ct.setState(it,C,sn)}let pe=!1;it.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Vo.state.version||Zt.outputColorSpace!==$t||K.isBatchedMesh&&Zt.batching===!1||!K.isBatchedMesh&&Zt.batching===!0||K.isInstancedMesh&&Zt.instancing===!1||!K.isInstancedMesh&&Zt.instancing===!0||K.isSkinnedMesh&&Zt.skinning===!1||!K.isSkinnedMesh&&Zt.skinning===!0||K.isInstancedMesh&&Zt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Zt.instancingColor===!1&&K.instanceColor!==null||Zt.envMap!==Ft||it.fog===!0&&Zt.fog!==Tt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Ct.numPlanes||Zt.numIntersection!==Ct.numIntersection)||Zt.vertexAlphas!==Yt||Zt.vertexTangents!==Ht||Zt.morphTargets!==Wt||Zt.morphNormals!==ve||Zt.morphColors!==Ke||Zt.toneMapping!==Te||J.isWebGL2===!0&&Zt.morphTargetsCount!==ue)&&(pe=!0):(pe=!0,Zt.__version=it.version);let wi=Zt.currentProgram;pe===!0&&(wi=Mi(it,W,K));let bh=!1,rr=!1,Go=!1;const $e=wi.getUniforms(),Si=Zt.uniforms;if(X.useProgram(wi.program)&&(bh=!0,rr=!0,Go=!0),it.id!==O&&(O=it.id,rr=!0),bh||E!==C){$e.setValue($,"projectionMatrix",C.projectionMatrix),$e.setValue($,"viewMatrix",C.matrixWorldInverse);const sn=$e.map.cameraPosition;sn!==void 0&&sn.setValue($,Et.setFromMatrixPosition(C.matrixWorld)),J.logarithmicDepthBuffer&&$e.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&$e.setValue($,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,rr=!0,Go=!0)}if(K.isSkinnedMesh){$e.setOptional($,K,"bindMatrix"),$e.setOptional($,K,"bindMatrixInverse");const sn=K.skeleton;sn&&(J.floatVertexTextures?(sn.boneTexture===null&&sn.computeBoneTexture(),$e.setValue($,"boneTexture",sn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}K.isBatchedMesh&&($e.setOptional($,K,"batchingTexture"),$e.setValue($,"batchingTexture",K._matricesTexture,T));const Wo=et.morphAttributes;if((Wo.position!==void 0||Wo.normal!==void 0||Wo.color!==void 0&&J.isWebGL2===!0)&&Ot.update(K,et,wi),(rr||Zt.receiveShadow!==K.receiveShadow)&&(Zt.receiveShadow=K.receiveShadow,$e.setValue($,"receiveShadow",K.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Si.envMap.value=Ft,Si.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),rr&&($e.setValue($,"toneMappingExposure",x.toneMappingExposure),Zt.needsLights&&ca(Si,Go),Tt&&it.fog===!0&&dt.refreshFogUniforms(Si,Tt),dt.refreshMaterialUniforms(Si,it,H,F,_t),Gr.upload($,ir(Zt),Si,T)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Gr.upload($,ir(Zt),Si,T),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&$e.setValue($,"center",K.center),$e.setValue($,"modelViewMatrix",K.modelViewMatrix),$e.setValue($,"normalMatrix",K.normalMatrix),$e.setValue($,"modelMatrix",K.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const sn=it.uniformsGroups;for(let Xo=0,Bx=sn.length;Xo<Bx;Xo++)if(J.isWebGL2){const _h=sn[Xo];Qt.update(_h,wi),Qt.bind(_h,wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return wi}function ca(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function da(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,W,et){j.get(C.texture).__webglTexture=W,j.get(C.depthTexture).__webglTexture=et;const it=j.get(C);it.__hasExternalTextures=!0,it.__hasExternalTextures&&(it.__autoAllocateDepthBuffer=et===void 0,it.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,W){const et=j.get(C);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,et=0){w=C,S=W,A=et;let it=!0,K=null,Tt=!1,Pt=!1;if(C){const Ft=j.get(C);Ft.__useDefaultFramebuffer!==void 0?(X.bindFramebuffer($.FRAMEBUFFER,null),it=!1):Ft.__webglFramebuffer===void 0?T.setupRenderTarget(C):Ft.__hasExternalTextures&&T.rebindTextures(C,j.get(C.texture).__webglTexture,j.get(C.depthTexture).__webglTexture);const Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Pt=!0);const Ht=j.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ht[W])?K=Ht[W][et]:K=Ht[W],Tt=!0):J.isWebGL2&&C.samples>0&&T.useMultisampledRTT(C)===!1?K=j.get(C).__webglMultisampledFramebuffer:Array.isArray(Ht)?K=Ht[et]:K=Ht,M.copy(C.viewport),L.copy(C.scissor),k=C.scissorTest}else M.copy(ot).multiplyScalar(H).floor(),L.copy(nt).multiplyScalar(H).floor(),k=lt;if(X.bindFramebuffer($.FRAMEBUFFER,K)&&J.drawBuffers&&it&&X.drawBuffers(C,K),X.viewport(M),X.scissor(L),X.setScissorTest(k),Tt){const Ft=j.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ft.__webglTexture,et)}else if(Pt){const Ft=j.get(C.texture),Yt=W||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ft.__webglTexture,et||0,Yt)}O=-1},this.readRenderTargetPixels=function(C,W,et,it,K,Tt,Pt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&($t=$t[Pt]),$t){X.bindFramebuffer($.FRAMEBUFFER,$t);try{const Ft=C.texture,Yt=Ft.format,Ht=Ft.type;if(Yt!==ln&&Rt.convert(Yt)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Wt=Ht===As&&(D.has("EXT_color_buffer_half_float")||J.isWebGL2&&D.has("EXT_color_buffer_float"));if(Ht!==Fn&&Rt.convert(Ht)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ht===zn&&(J.isWebGL2||D.has("OES_texture_float")||D.has("WEBGL_color_buffer_float")))&&!Wt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-it&&et>=0&&et<=C.height-K&&$.readPixels(W,et,it,K,Rt.convert(Yt),Rt.convert(Ht),Tt)}finally{const Ft=w!==null?j.get(w).__webglFramebuffer:null;X.bindFramebuffer($.FRAMEBUFFER,Ft)}}},this.copyFramebufferToTexture=function(C,W,et=0){const it=Math.pow(2,-et),K=Math.floor(W.image.width*it),Tt=Math.floor(W.image.height*it);T.setTexture2D(W,0),$.copyTexSubImage2D($.TEXTURE_2D,et,0,0,C.x,C.y,K,Tt),X.unbindTexture()},this.copyTextureToTexture=function(C,W,et,it=0){const K=W.image.width,Tt=W.image.height,Pt=Rt.convert(et.format),$t=Rt.convert(et.type);T.setTexture2D(et,0),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,et.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,et.unpackAlignment),W.isDataTexture?$.texSubImage2D($.TEXTURE_2D,it,C.x,C.y,K,Tt,Pt,$t,W.image.data):W.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,it,C.x,C.y,W.mipmaps[0].width,W.mipmaps[0].height,Pt,W.mipmaps[0].data):$.texSubImage2D($.TEXTURE_2D,it,C.x,C.y,Pt,$t,W.image),it===0&&et.generateMipmaps&&$.generateMipmap($.TEXTURE_2D),X.unbindTexture()},this.copyTextureToTexture3D=function(C,W,et,it,K=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Tt=C.max.x-C.min.x+1,Pt=C.max.y-C.min.y+1,$t=C.max.z-C.min.z+1,Ft=Rt.convert(it.format),Yt=Rt.convert(it.type);let Ht;if(it.isData3DTexture)T.setTexture3D(it,0),Ht=$.TEXTURE_3D;else if(it.isDataArrayTexture||it.isCompressedArrayTexture)T.setTexture2DArray(it,0),Ht=$.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,it.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,it.unpackAlignment);const Wt=$.getParameter($.UNPACK_ROW_LENGTH),ve=$.getParameter($.UNPACK_IMAGE_HEIGHT),Ke=$.getParameter($.UNPACK_SKIP_PIXELS),Te=$.getParameter($.UNPACK_SKIP_ROWS),In=$.getParameter($.UNPACK_SKIP_IMAGES),ue=et.isCompressedTexture?et.mipmaps[K]:et.image;$.pixelStorei($.UNPACK_ROW_LENGTH,ue.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,ue.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,C.min.x),$.pixelStorei($.UNPACK_SKIP_ROWS,C.min.y),$.pixelStorei($.UNPACK_SKIP_IMAGES,C.min.z),et.isDataTexture||et.isData3DTexture?$.texSubImage3D(Ht,K,W.x,W.y,W.z,Tt,Pt,$t,Ft,Yt,ue.data):et.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),$.compressedTexSubImage3D(Ht,K,W.x,W.y,W.z,Tt,Pt,$t,Ft,ue.data)):$.texSubImage3D(Ht,K,W.x,W.y,W.z,Tt,Pt,$t,Ft,Yt,ue),$.pixelStorei($.UNPACK_ROW_LENGTH,Wt),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,ve),$.pixelStorei($.UNPACK_SKIP_PIXELS,Ke),$.pixelStorei($.UNPACK_SKIP_ROWS,Te),$.pixelStorei($.UNPACK_SKIP_IMAGES,In),K===0&&it.generateMipmaps&&$.generateMipmap(Ht),X.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?T.setTextureCube(C,0):C.isData3DTexture?T.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?T.setTexture2DArray(C,0):T.setTexture2D(C,0),X.unbindTexture()},this.resetState=function(){S=0,A=0,w=null,X.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Ua?"display-p3":"srgb",e.unpackColorSpace=re.workingColorSpace===ur?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===be?ci:ic}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ci?be:Mn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class N0 extends dd{}N0.prototype.isWebGL1Renderer=!0;class $0 extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class O0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Da,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new B;class Wr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Wr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class hd extends qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let es;const Os=new B,ns=new B,is=new B,ss=new vt,Fs=new vt,ud=new fe,Xr=new B,Bs=new B,qr=new B,fd=new vt,mo=new vt,pd=new vt;class F0 extends _e{constructor(t=new hd){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new O0(e,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new Wr(n,3,0,!1)),es.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=es,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),ud.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Yr(Xr.set(-.5,-.5,0),is,a,ns,s,r),Yr(Bs.set(.5,-.5,0),is,a,ns,s,r),Yr(qr.set(.5,.5,0),is,a,ns,s,r),fd.set(0,0),mo.set(1,0),pd.set(1,1);let o=t.ray.intersectTriangle(Xr,Bs,qr,!1,Os);if(o===null&&(Yr(Bs.set(-.5,.5,0),is,a,ns,s,r),mo.set(0,1),o=t.ray.intersectTriangle(Xr,qr,Bs,!1,Os),o===null))return;const l=t.ray.origin.distanceTo(Os);l<t.near||l>t.far||e.push({distance:l,point:Os.clone(),uv:Qe.getInterpolation(Os,Xr,Bs,qr,fd,mo,pd,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Yr(i,t,e,n,s,r){ss.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fs.x=r*ss.x-s*ss.y,Fs.y=s*ss.x+r*ss.y):Fs.copy(ss),i.copy(t),i.x+=Fs.x,i.y+=Fs.y,i.applyMatrix4(ud)}class B0 extends Oe{constructor(t=null,e=1,n=1,s,r,a,o,l,d=Ae,c=Ae,h,u){super(null,a,o,l,d,c,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class md extends qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gd=new B,vd=new B,xd=new fe,go=new Ya,jr=new wr;class z0 extends _e{constructor(t=new me,e=new md){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)gd.fromBufferAttribute(e,s-1),vd.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=gd.distanceTo(vd);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;xd.copy(s).invert(),go.copy(t.ray).applyMatrix4(xd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,d=new B,c=new B,h=new B,u=new B,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){const p=Math.max(0,a.start),_=Math.min(g.count,a.start+a.count);for(let x=p,b=_-1;x<b;x+=f){const S=g.getX(x),A=g.getX(x+1);if(d.fromBufferAttribute(m,S),c.fromBufferAttribute(m,A),go.distanceSqToSegment(d,c,u,h)>l)continue;u.applyMatrix4(this.matrixWorld);const O=t.ray.origin.distanceTo(u);O<t.near||O>t.far||e.push({distance:O,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let x=p,b=_-1;x<b;x+=f){if(d.fromBufferAttribute(m,x),c.fromBufferAttribute(m,x+1),go.distanceSqToSegment(d,c,u,h)>l)continue;u.applyMatrix4(this.matrixWorld);const A=t.ray.origin.distanceTo(u);A<t.near||A>t.far||e.push({distance:A,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const bd=new B,_d=new B;class H0 extends z0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bd.fromBufferAttribute(e,s),_d.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bd.distanceTo(_d);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rs extends Oe{constructor(t,e,n,s,r,a,o,l,d){super(t,e,n,s,r,a,o,l,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,d;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),d=n[s]-a,d<0)o=s+1;else if(d>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const c=n[s],u=n[s+1]-c,f=(a-c)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new B,s=[],r=[],a=[],o=new B,l=new fe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let d=Number.MAX_VALUE;const c=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=d&&(d=c,n.set(1,0,0)),h<=d&&(d=h,n.set(0,1,0)),u<=d&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vo extends vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new vt,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),d=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=d-this.aY;l=u*c-f*h+this.aX,d=u*h+f*c+this.aY}return n.set(l,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class V0 extends vo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function xo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,d){s(a,o,d*(o-r),d*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,d,c,h){let u=(a-r)/d-(o-r)/(d+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+h)+(l-o)/h;u*=c,f*=c,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Zr=new B,bo=new xo,_o=new xo,yo=new xo;class G0 extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let d,c;this.closed||o>0?d=s[(o-1)%r]:(Zr.subVectors(s[0],s[1]).add(s[0]),d=Zr);const h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(d.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(c),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),bo.initNonuniformCatmullRom(d.x,h.x,u.x,c.x,g,v,m),_o.initNonuniformCatmullRom(d.y,h.y,u.y,c.y,g,v,m),yo.initNonuniformCatmullRom(d.z,h.z,u.z,c.z,g,v,m)}else this.curveType==="catmullrom"&&(bo.initCatmullRom(d.x,h.x,u.x,c.x,this.tension),_o.initCatmullRom(d.y,h.y,u.y,c.y,this.tension),yo.initCatmullRom(d.z,h.z,u.z,c.z,this.tension));return n.set(bo.calc(l),_o.calc(l),yo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yd(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function W0(i,t){const e=1-i;return e*e*t}function X0(i,t){return 2*(1-i)*i*t}function q0(i,t){return i*i*t}function zs(i,t,e,n){return W0(i,t)+X0(i,e)+q0(i,n)}function Y0(i,t){const e=1-i;return e*e*e*t}function j0(i,t){const e=1-i;return 3*e*e*i*t}function Z0(i,t){return 3*(1-i)*i*i*t}function K0(i,t){return i*i*i*t}function Hs(i,t,e,n,s){return Y0(i,t)+j0(i,e)+Z0(i,n)+K0(i,s)}class Md extends vn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hs(t,s.x,r.x,a.x,o.x),Hs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class J0 extends vn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hs(t,s.x,r.x,a.x,o.x),Hs(t,s.y,r.y,a.y,o.y),Hs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wd extends vn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Q0 extends vn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sd extends vn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zs(t,s.x,r.x,a.x),zs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mo extends vn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zs(t,s.x,r.x,a.x),zs(t,s.y,r.y,a.y),zs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ed extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],d=s[a],c=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(yd(o,l.x,d.x,c.x,h.x),yd(o,l.y,d.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new vt().fromArray(s))}return this}}var Kr=Object.freeze({__proto__:null,ArcCurve:V0,CatmullRomCurve3:G0,CubicBezierCurve:Md,CubicBezierCurve3:J0,EllipseCurve:vo,LineCurve:wd,LineCurve3:Q0,QuadraticBezierCurve:Sd,QuadraticBezierCurve3:Mo,SplineCurve:Ed});class tv extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),d=l===0?0:1-a/l;return o.getPointAt(d,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let d=0;d<l.length;d++){const c=l[d];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Kr[s.type]().fromJSON(s))}return this}}class Td extends tv{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new wd(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Sd(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Md(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ed(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const d=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+d,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const d=new vo(t,e,n,s,r,a,o,l);if(this.curves.length>0){const h=d.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(d);const c=d.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class wo extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],d=new B,c=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;d.x=t*Math.cos(f),d.y=t*Math.sin(f),a.push(d.x,d.y,d.z),o.push(0,0,1),c.x=(a[u]/t+1)/2,c.y=(a[u+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ge extends me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const d=this;s=Math.floor(s),r=Math.floor(r);const c=[],h=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function _(){const b=new B,S=new B;let A=0;const w=(e-t)/n;for(let O=0;O<=r;O++){const E=[],M=O/r,L=M*(e-t)+t;for(let k=0;k<=s;k++){const U=k/s,P=U*l+o,R=Math.sin(P),F=Math.cos(P);S.x=L*R,S.y=-M*n+m,S.z=L*F,h.push(S.x,S.y,S.z),b.set(R,w,F).normalize(),u.push(b.x,b.y,b.z),f.push(U,1-M),E.push(g++)}v.push(E)}for(let O=0;O<s;O++)for(let E=0;E<r;E++){const M=v[E][O],L=v[E+1][O],k=v[E+1][O+1],U=v[E][O+1];c.push(M,L,U),c.push(L,k,U),A+=6}d.addGroup(p,A,0),p+=A}function x(b){const S=g,A=new vt,w=new B;let O=0;const E=b===!0?t:e,M=b===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let k=0;k<=s;k++){const P=k/s*l+o,R=Math.cos(P),F=Math.sin(P);w.x=E*F,w.y=m*M,w.z=E*R,h.push(w.x,w.y,w.z),u.push(0,M,0),A.x=R*.5+.5,A.y=F*.5*M+.5,f.push(A.x,A.y),g++}for(let k=0;k<s;k++){const U=S+k,P=L+k;b===!0?c.push(P,P+1,U):c.push(P+1,P,U),O+=3}d.addGroup(p,O,b===!0?1:2),p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ad extends Td{constructor(t){super(t),this.uuid=fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Td().fromJSON(s))}return this}}const ev={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Rd(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,d,c,h,u,f;if(n&&(r=av(i,t,r,e)),i.length>80*e){o=d=i[0],l=c=i[1];for(let g=e;g<s;g+=e)h=i[g],u=i[g+1],h<o&&(o=h),u<l&&(l=u),h>d&&(d=h),u>c&&(c=u);f=Math.max(d-o,c-l),f=f!==0?32767/f:0}return Vs(r,a,e,o,l,f,0),a}};function Rd(i,t,e,n,s){let r,a;if(s===vv(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Ld(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Ld(r,i[r],i[r+1],a);return a&&Jr(a,a.next)&&(Ws(a),a=a.next),a}function bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Jr(e,e.next)||he(e.prev,e,e.next)===0)){if(Ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&hv(i,n,s,r);let o=i,l,d;for(;i.prev!==i.next;){if(l=i.prev,d=i.next,r?iv(i,n,s,r):nv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(d.i/e|0),Ws(i),i=d.next,o=d.next;continue}if(i=d,i===o){a?a===1?(i=sv(bi(i),t,e),Vs(i,t,e,n,s,r,2)):a===2&&rv(i,t,e,n,s,r):Vs(bi(i),t,e,n,s,r,1);break}}}function nv(i){const t=i.prev,e=i,n=i.next;if(he(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,d=n.y,c=s<r?s<a?s:a:r<a?r:a,h=o<l?o<d?o:d:l<d?l:d,u=s>r?s>a?s:a:r>a?r:a,f=o>l?o>d?o:d:l>d?l:d;let g=n.next;for(;g!==t;){if(g.x>=c&&g.x<=u&&g.y>=h&&g.y<=f&&as(s,o,r,l,a,d,g.x,g.y)&&he(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function iv(i,t,e,n){const s=i.prev,r=i,a=i.next;if(he(s,r,a)>=0)return!1;const o=s.x,l=r.x,d=a.x,c=s.y,h=r.y,u=a.y,f=o<l?o<d?o:d:l<d?l:d,g=c<h?c<u?c:u:h<u?h:u,v=o>l?o>d?o:d:l>d?l:d,m=c>h?c>u?c:u:h>u?h:u,p=So(f,g,t,e,n),_=So(v,m,t,e,n);let x=i.prevZ,b=i.nextZ;for(;x&&x.z>=p&&b&&b.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&as(o,c,l,h,d,u,x.x,x.y)&&he(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&as(o,c,l,h,d,u,b.x,b.y)&&he(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&as(o,c,l,h,d,u,x.x,x.y)&&he(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&as(o,c,l,h,d,u,b.x,b.y)&&he(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function sv(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Jr(s,r)&&Cd(s,n,n.next,r)&&Gs(s,r)&&Gs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ws(n),Ws(n.next),n=i=r),n=n.next}while(n!==i);return bi(n)}function rv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pv(a,o)){let l=Pd(a,o);a=bi(a,a.next),l=bi(l,l.next),Vs(a,t,e,n,s,r,0),Vs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function av(i,t,e,n){const s=[];let r,a,o,l,d;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,d=Rd(i,o,l,n,!1),d===d.next&&(d.steiner=!0),s.push(fv(d));for(s.sort(ov),r=0;r<s.length;r++)e=lv(s[r],e);return e}function ov(i,t){return i.x-t.x}function lv(i,t){const e=cv(i,t);if(!e)return t;const n=Pd(e,i);return bi(n,n.next),bi(e,e.next)}function cv(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,d=s.y;let c=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&as(a<d?r:n,a,l,d,a<d?n:r,a,e.x,e.y)&&(h=Math.abs(a-e.y)/(r-e.x),Gs(e,i)&&(h<c||h===c&&(e.x>s.x||e.x===s.x&&dv(s,e)))&&(s=e,c=h)),e=e.next;while(e!==o);return s}function dv(i,t){return he(i.prev,i,t.prev)<0&&he(t.next,i,i.next)<0}function hv(i,t,e,n){let s=i;do s.z===0&&(s.z=So(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,uv(s)}function uv(i){let t,e,n,s,r,a,o,l,d=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<d&&(o++,n=n.nextZ,!!n);t++);for(l=d;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,d*=2}while(a>1);return i}function So(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function as(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function pv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mv(i,t)&&(Gs(i,t)&&Gs(t,i)&&gv(i,t)&&(he(i.prev,i,t.prev)||he(i,t.prev,t))||Jr(i,t)&&he(i.prev,i,i.next)>0&&he(t.prev,t,t.next)>0)}function he(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Jr(i,t){return i.x===t.x&&i.y===t.y}function Cd(i,t,e,n){const s=ta(he(i,t,e)),r=ta(he(i,t,n)),a=ta(he(e,n,i)),o=ta(he(e,n,t));return!!(s!==r&&a!==o||s===0&&Qr(i,e,t)||r===0&&Qr(i,n,t)||a===0&&Qr(e,i,n)||o===0&&Qr(e,t,n))}function Qr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ta(i){return i>0?1:i<0?-1:0}function mv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gs(i,t){return he(i.prev,i,i.next)<0?he(i,t,i.next)>=0&&he(i,i.prev,t)>=0:he(i,t,i.prev)<0||he(i,i.next,t)<0}function gv(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pd(i,t){const e=new Eo(i.i,i.x,i.y),n=new Eo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ld(i,t,e,n){const s=new Eo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Eo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Xs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Xs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];kd(t),Id(n,t);let a=t.length;e.forEach(kd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Id(n,e[l]);const o=ev.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function kd(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Id(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class To extends me{constructor(t=new Ad([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const d=t[o];a(d)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){const l=[],d=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:xv;let x,b=!1,S,A,w,O;p&&(x=p.getSpacedPoints(c),b=!0,u=!1,S=p.computeFrenetFrames(c,!1),A=new B,w=new B,O=new B),u||(m=0,f=0,g=0,v=0);const E=o.extractPoints(d);let M=E.shape;const L=E.holes;if(!Xs.isClockWise(M)){M=M.reverse();for(let $=0,st=L.length;$<st;$++){const D=L[$];Xs.isClockWise(D)&&(L[$]=D.reverse())}}const U=Xs.triangulateShape(M,L),P=M;for(let $=0,st=L.length;$<st;$++){const D=L[$];M=M.concat(D)}function R($,st,D){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(st,D)}const F=M.length,H=U.length;function Y($,st,D){let J,X,pt;const j=$.x-st.x,T=$.y-st.y,y=D.x-$.x,N=D.y-$.y,rt=j*j+T*T,at=j*N-T*y;if(Math.abs(at)>Number.EPSILON){const Q=Math.sqrt(rt),wt=Math.sqrt(y*y+N*N),dt=st.x-T/Q,xt=st.y+j/Q,At=D.x-N/wt,Ct=D.y+y/wt,ht=((At-dt)*N-(Ct-xt)*y)/(j*N-T*y);J=dt+j*ht-$.x,X=xt+T*ht-$.y;const zt=J*J+X*X;if(zt<=2)return new vt(J,X);pt=Math.sqrt(zt/2)}else{let Q=!1;j>Number.EPSILON?y>Number.EPSILON&&(Q=!0):j<-Number.EPSILON?y<-Number.EPSILON&&(Q=!0):Math.sign(T)===Math.sign(N)&&(Q=!0),Q?(J=-T,X=j,pt=Math.sqrt(rt)):(J=j,X=T,pt=Math.sqrt(rt/2))}return new vt(J/pt,X/pt)}const G=[];for(let $=0,st=P.length,D=st-1,J=$+1;$<st;$++,D++,J++)D===st&&(D=0),J===st&&(J=0),G[$]=Y(P[$],P[D],P[J]);const ot=[];let nt,lt=G.concat();for(let $=0,st=L.length;$<st;$++){const D=L[$];nt=[];for(let J=0,X=D.length,pt=X-1,j=J+1;J<X;J++,pt++,j++)pt===X&&(pt=0),j===X&&(j=0),nt[J]=Y(D[J],D[pt],D[j]);ot.push(nt),lt=lt.concat(nt)}for(let $=0;$<m;$++){const st=$/m,D=f*Math.cos(st*Math.PI/2),J=g*Math.sin(st*Math.PI/2)+v;for(let X=0,pt=P.length;X<pt;X++){const j=R(P[X],G[X],J);q(j.x,j.y,-D)}for(let X=0,pt=L.length;X<pt;X++){const j=L[X];nt=ot[X];for(let T=0,y=j.length;T<y;T++){const N=R(j[T],nt[T],J);q(N.x,N.y,-D)}}}const V=g+v;for(let $=0;$<F;$++){const st=u?R(M[$],lt[$],V):M[$];b?(w.copy(S.normals[0]).multiplyScalar(st.x),A.copy(S.binormals[0]).multiplyScalar(st.y),O.copy(x[0]).add(w).add(A),q(O.x,O.y,O.z)):q(st.x,st.y,0)}for(let $=1;$<=c;$++)for(let st=0;st<F;st++){const D=u?R(M[st],lt[st],V):M[st];b?(w.copy(S.normals[$]).multiplyScalar(D.x),A.copy(S.binormals[$]).multiplyScalar(D.y),O.copy(x[$]).add(w).add(A),q(O.x,O.y,O.z)):q(D.x,D.y,h/c*$)}for(let $=m-1;$>=0;$--){const st=$/m,D=f*Math.cos(st*Math.PI/2),J=g*Math.sin(st*Math.PI/2)+v;for(let X=0,pt=P.length;X<pt;X++){const j=R(P[X],G[X],J);q(j.x,j.y,h+D)}for(let X=0,pt=L.length;X<pt;X++){const j=L[X];nt=ot[X];for(let T=0,y=j.length;T<y;T++){const N=R(j[T],nt[T],J);b?q(N.x,N.y+x[c-1].y,x[c-1].x+D):q(N.x,N.y,h+D)}}}tt(),ct();function tt(){const $=s.length/3;if(u){let st=0,D=F*st;for(let J=0;J<H;J++){const X=U[J];ut(X[2]+D,X[1]+D,X[0]+D)}st=c+m*2,D=F*st;for(let J=0;J<H;J++){const X=U[J];ut(X[0]+D,X[1]+D,X[2]+D)}}else{for(let st=0;st<H;st++){const D=U[st];ut(D[2],D[1],D[0])}for(let st=0;st<H;st++){const D=U[st];ut(D[0]+F*c,D[1]+F*c,D[2]+F*c)}}n.addGroup($,s.length/3-$,0)}function ct(){const $=s.length/3;let st=0;_t(P,st),st+=P.length;for(let D=0,J=L.length;D<J;D++){const X=L[D];_t(X,st),st+=X.length}n.addGroup($,s.length/3-$,1)}function _t($,st){let D=$.length;for(;--D>=0;){const J=D;let X=D-1;X<0&&(X=$.length-1);for(let pt=0,j=c+m*2;pt<j;pt++){const T=F*pt,y=F*(pt+1),N=st+J+T,rt=st+X+T,at=st+X+y,Q=st+J+y;Et(N,rt,at,Q)}}}function q($,st,D){l.push($),l.push(st),l.push(D)}function ut($,st,D){mt($),mt(st),mt(D);const J=s.length/3,X=_.generateTopUV(n,s,J-3,J-2,J-1);Lt(X[0]),Lt(X[1]),Lt(X[2])}function Et($,st,D,J){mt($),mt(st),mt(J),mt(st),mt(D),mt(J);const X=s.length/3,pt=_.generateSideWallUV(n,s,X-6,X-3,X-2,X-1);Lt(pt[0]),Lt(pt[1]),Lt(pt[3]),Lt(pt[1]),Lt(pt[2]),Lt(pt[3])}function mt($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Lt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bv(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kr[s.type]().fromJSON(s)),new To(n,t.options)}}const xv={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],d=t[s*3],c=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(d,c)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],d=t[n*3],c=t[n*3+1],h=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-c)<Math.abs(a-d)?[new vt(a,1-l),new vt(d,1-h),new vt(u,1-g),new vt(v,1-p)]:[new vt(o,1-l),new vt(c,1-h),new vt(f,1-g),new vt(m,1-p)]}};function bv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ea extends me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],d=[],c=[];let h=t;const u=(e-t)/s,f=new B,g=new vt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),d.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}h+=u}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,x=_,b=_+n+1,S=_+n+2,A=_+1;o.push(x,b,A),o.push(b,S,A)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class na extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let d=0;const c=[],h=new B,u=new B,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],x=p/n;let b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){const A=S/e;h.x=-t*Math.cos(s+A*r)*Math.sin(a+x*o),h.y=t*Math.cos(a+x*o),h.z=t*Math.sin(s+A*r)*Math.sin(a+x*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(A+b,1-x),_.push(d++)}c.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const x=c[p][_+1],b=c[p][_],S=c[p+1][_],A=c[p+1][_+1];(p!==0||a>0)&&f.push(x,b,A),(p!==n-1||l<Math.PI)&&f.push(b,S,A)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class os extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],d=[],c=new B,h=new B,u=new B;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),u.subVectors(h,c).normalize(),l.push(u.x,u.y,u.z),d.push(g/s),d.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ao extends me{constructor(t=new Mo(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new B,l=new B,d=new vt;let c=new B;const h=[],u=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function v(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),_(),p()}function m(x){c=t.getPointAt(x/e,c);const b=a.normals[x],S=a.binormals[x];for(let A=0;A<=s;A++){const w=A/s*Math.PI*2,O=Math.sin(w),E=-Math.cos(w);l.x=E*b.x+O*S.x,l.y=E*b.y+O*S.y,l.z=E*b.z+O*S.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=e;x++)for(let b=1;b<=s;b++){const S=(s+1)*(x-1)+(b-1),A=(s+1)*x+(b-1),w=(s+1)*x+b,O=(s+1)*(x-1)+b;g.push(S,A,O),g.push(A,w,O)}}function _(){for(let x=0;x<=e;x++)for(let b=0;b<=s;b++)d.x=x/e,d.y=b/s,f.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ao(new Kr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class _v extends qn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Vt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class ze extends qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ud extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class yv extends Ud{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ro=new fe,Dd=new B,Nd=new B;class Mv{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dd),Nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nd),e.updateMatrixWorld(),Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class wv extends Mv{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $d extends Ud{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new wv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Sv{constructor(t,e,n=0,s=1/0){this.ray=new Ya(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Co(t,this,n,e),n.sort(Od),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Co(t[s],this,n,e);return n.sort(Od),n}}function Od(i,t){return i.distance-t.distance}function Co(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)Co(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ba}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ba);function Ev(i,t){return i?.pin?t.views?.[i.id]:void 0}const{lerp:Yn,clamp:qs,smoothstep:ia}=Xe,Fd=(i,t,e)=>Math.exp(Yn(Math.log(i),Math.log(t),e));function Tv(){const i=new je(30,1,1,12e3),t=new B;let e,n=0,s,r=1,a=0,o=0,l=!1;return{get active(){return e},get moving(){return l},get zoom(){return r},rotate(d,c){a=qs(a-d*.004,-.26,.26),o=qs(o+c*.004,-.1,.21)},zoomBy(d){r=qs(r*d,.78,1.35)},update(d,c,h){d!==e&&d&&(!n||h)&&(e=d,r=1,a=o=0);const u=d&&d===e?1:0,f=s==null?0:qs(c-s,0,48);return s=c,n=h?u:qs(n+(u?f/600:-f/460),0,1),n===0&&!u&&(e=void 0),l=n!==u||e!==d,ia(n,0,1)},apply(d,c,h,u,f,g,v,m,p,_,x){if(!e||!n)return d;const{front:b,span:S,clear:A}=e,[w,O,E,M]=x,L=ia(n,0,.73),k=ia(n,0,1),U=ia(n,.37,1),P=e.yaw+a-f,R=f+L*Math.atan2(Math.sin(P),Math.cos(P)),F=Yn(g,e.pitch+o,U),H=Fd(d.isOrthographicCamera?5e3:v,e.distance,k),Y=Math.min(Math.max(80,p-w-O)/S[0],Math.max(80,_-E-M)/S[1])*r,G=Fd(m,Y,k);t.set(Yn(c,b[0],k)-374,Yn(u,b[1],k),Yn(h,b[2],k)-240),i.position.setFromSphericalCoords(H,Math.PI/2-F,R).add(t),i.lookAt(t),i.near=Math.max(1,Yn(24,H-A,U)),i.fov=Xe.radToDeg(2*Math.atan(_/(2*H*G)));const ot=d.view;return i.setViewOffset(p,_,Yn(ot?.offsetX??(O-w)/2,(O-w)/2,k),Yn(ot?.offsetY??(M-E)/2,(M-E)/2,k),p,_),i.updateMatrixWorld(),i}}}const Av={right:"M9 5.5 15.5 12 9 18.5",left:"M15 5.5 8.5 12 15 18.5",up:"M5.5 15 12 8.5 18.5 15",down:"M5.5 9 12 15.5 18.5 9",close:"M5.5 5.5 18.5 18.5M5.5 18.5 18.5 5.5",expand:"M4 10V4h6m4 16h6v-6M4 4l6 6m4 4 6 6","arrow-up":"M12 20V4m-7 7 7-7 7 7","arrow-down":"M12 4v16m-7-7 7 7 7-7",reset:"M4 4v6h6M4.4 9A8 8 0 1 1 5 16",tags:"M19.5 10c0 5-7.5 11.5-7.5 11.5S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",cube:"M12 2 21 7v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10",plan:"M3 3.5h18v17H3zM11 3.5V11H3m8 5v4.5m5-9.5h5",more:"M5 12h.01M12 12h.01M19 12h.01",palette:"M12 3a9 9 0 1 0 0 18c2.5 0 3-1.3 2-3s-.4-3 2-3h1.5C20 15 21 13.5 21 11c0-4.4-4-8-9-8ZM7 12h.5M10 8h.5M15 8h.5M17 11h.5",fullscreen:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",restore:"M3 9h6V3M21 9h-6V3M3 15h6v6m12-6h-6v6",panel:"M3 4h18v16H3zM14 4v16",sun:"M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5",moon:"M20.8 14.2A9 9 0 0 1 9.8 3.1a9.1 9.1 0 1 0 11 11.1Z",cool:"M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M3.5 10.5l4-1-1-4M17.5 18.5l-1-4 4-1M3.5 13.5l4 1-1 4M17.5 5.5l-1 4 4 1",dry:"M12 2S5 10 5 14a7 7 0 1 0 14 0c0-4-7-12-7-12ZM9 14a3 3 0 0 0 3 3",fan:"M14 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0ZM12 10c-5-6 0-9 4-7 3 2 0 5-2.6 7.5M14 12c6-1.5 9 2.5 6 6-2 3-5 0-7-4M10.5 13c-2 7-7 6-8 2-1-4 4-5 8-4",auto:"M3 11a9 9 0 0 1 15-5l2 2m0-5v5h-5M21 13a9 9 0 0 1-15 5l-2-2m0 5v-5h5",wind:"M3 8h10a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2.5-2.5M4 16h10a3 3 0 1 1-3 3",light:"M9 17h6v-1c0-2.5 3.5-3.3 3.5-7.2a6.5 6.5 0 0 0-13 0C5.5 12.7 9 13.5 9 16ZM10 21h4",shower:"M3 21V6a3 3 0 0 1 6 0m-4 5a7 5 0 0 1 14 0H5Zm3 3v1m4-1v1m4-1v1m-8 3v1m4-1v1m4-1v1",curtains:"M2 4h20M4 4v16h5c0-3-1-6-3-7 3-1 4-5 4-9m10 0v16h-5c0-3 1-6 3-7-3-1-4-5-4-9","curtains-closed":"M2 4h20M4 4v16h16V4M8 7v13m4-16v16m4-13v13","home-import-outline":"M2 11l10-8 10 8M5 9v11h14V9M12 10v6m-3-3 3 3 3-3","map-marker-radius":"M18 8.5C18 13 12 18 12 18S6 13 6 8.5a6 6 0 1 1 12 0ZM14 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM6 16c-6 2-3 5 6 5s12-3 6-5",pause:"M8 5v14m8-14v14",play:"M6 3.5 20 12 6 20.5Z","skip-previous":"M19 5 8 12l11 7ZM5 5v14","skip-next":"M5 5l11 7-11 7ZM19 5v14","volume-minus":"M3 9h4l6-5v16l-6-5H3ZM16 12h6","volume-plus":"M3 9h4l6-5v16l-6-5H3ZM16 12h6m-3-3v6","volume-off":"M3 9h4l6-5v16l-6-5H3ZM17 9l5 6m-5 0 5-6"},Nt=i=>I`<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d=${Av[i]}/></svg>`;function Rv(i){const t=i.ceiling??135,e=document.createElement("canvas");e.width=384,e.height=256;const n=e.getContext("2d"),s=new rs(e);s.generateMipmaps=!1,s.minFilter=Re;const r={value:new B},a={value:0};let o;function l(c,h){if(h.getWorldDirection(r.value),o!==c){o=c,n.clearRect(0,0,384,256),n.fillStyle="#fff";for(const[u,[,,f]]of Object.entries(i.rooms))if(!(c&&u!==c))for(const[g,v,m,p]of f)n.fillRect(g*.5,v*.5,(m-g)*.5,(p-v)*.5);s.needsUpdate=!0}}function d(c,h){const u=c.onBeforeCompile;c.customProgramCacheKey=()=>h?"front-glass":"solid-wall",c.onBeforeCompile=(f,g)=>{u(f,g),f.uniforms.visibleFloor={value:s},f.uniforms.sight=r,f.uniforms.keepSolid=a,f.fragmentShader=`uniform sampler2D visibleFloor;
    uniform vec3 sight;
    uniform float keepSolid;
    float roomBehind(vec2 p){
     return texture2D(visibleFloor,vec2(p.x/768.,1.-p.y/512.)).a;
    }
   `+f.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 ray=isOrthographic?sight:normalize(housePoint-vec3(374.,0.,240.)-cameraPosition);
    float slope=length(ray.xz);
    vec2 stepDir=ray.xz/max(slope,.001);
    float depth=min(175.,housePoint.y*slope/max(-ray.y,.12));
    vec2 base=housePoint.xz;
    float covered=max(roomBehind(base+stepDir*min(depth,16.)),roomBehind(base+stepDir*depth));
    vec3 surface=inverseTransformDirection(normal,viewMatrix);
    float crossing=abs(dot(surface.xz,stepDir));
    // Preserve the outline on grazing faces and keep a milky top edge.
    float facing=mix(.35,.97,smoothstep(.06,.55,crossing));
    float fade=facing*covered*smoothstep(2.,11.,depth)*smoothstep(5.,22.,housePoint.y)
     *smoothstep(.04,.19,slope)*(1.-keepSolid);
    ${h?`
    if(fade<.008)discard;
    float rim=smoothstep(${(t-4).toFixed(2)},${(t-1).toFixed(2)},housePoint.y);
    vec3 frost=mix(vec3(.47,.55,.53),vec3(.065,.11,.13),ambientNight);
    outgoingLight=mix(outgoingLight,frost,.6*fade);
    diffuseColor.a=mix(1.,.115+.15*rim,fade);
    `:"if(fade>=.008)discard;"}
    #include <opaque_fragment>`)}}return{apply:d,select:l,solid(c){a.value=c},dispose:()=>s.dispose()}}const Cv={f4f0e8:"f1ede5",fffdf5:"f9f7f1",bcd9da:"b2c0bd",bfd6d8:"b9c5c3",bfd0cb:"c4c8be",758682:"989997","37433e":"484743",b9b3a7:"dfdad0",eeeae2:"eeeae1","81432f":"884b2c",a25d42:"955232",ba7350:"ab6035",b86d4e:"a15a35",a45b3d:"975535",e1907c:"e3c7c1",e6dac7:"d8d3bf",aabcce:"a4b2bd",c49465:"c2a383",ddb782:"c2a37d"},Pv={stone:"e5dac8",plank:"c6a887",bath:"d3c0a5",kitchen:"dbceba",balcony:"dac8ae"},Bd={classic:null,wood:[219,180,130,.115],clay:[246,214,197,.105],brick:[225,218,206,.038]},Po=new Map;function Ys(i,t="classic"){const e=Cv[i]??i;if(!Bd[t])return e;const n=t+e;if(Po.has(n))return Po.get(n);const[s,r,a,o]=Bd[t],l=[s,r,a].map((d,c)=>{const h=parseInt(e.slice(2*c,2*c+2),16);return Math.round(h+(d-h)*o).toString(16).padStart(2,"0")}).join("");return Po.set(n,l),l}function Lo(i,t){const e=i.includes("bath")?"bath":["master","parents","kids","study"].includes(i)?"plank":["balcony","kitchen"].includes(i)?i:"stone";return Ys(Pv[e],t)}const _i={fridge:95/54,washer:42.5/26.2,dishwasher:38.4/23.6,tv:1.38},js=new B;function en(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;js.copy(t),js[n]=0,js.normalize();const d=.5*a/(a+o),c=1-js.angleTo(i)/l;return Math.sign(js[e])===1?c*d:o/(a+o)+d+d*(1-c)}class sa extends oe{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new B,l=new B,d=new B(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,f=c.length/6,g=new B,v=.5/s;for(let m=0,p=0;m<c.length;m+=3,p+=2)switch(o.fromArray(c,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),c[m+0]=d.x*Math.sign(o.x)+l.x*r,c[m+1]=d.y*Math.sign(o.y)+l.y*r,c[m+2]=d.z*Math.sign(o.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=en(g,l,"z","y",r,n),u[p+1]=1-en(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-en(g,l,"z","y",r,n),u[p+1]=1-en(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-en(g,l,"x","z",r,t),u[p+1]=en(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-en(g,l,"x","z",r,t),u[p+1]=1-en(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-en(g,l,"x","y",r,t),u[p+1]=1-en(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=en(g,l,"x","y",r,t),u[p+1]=1-en(g,l,"y","x",r,e);break}}}function ko(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new me;let d=0;for(let c=0;c<i.length;++c){const h=i[c];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(d,f,c),d+=f}}if(e){let c=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+c);c+=i[u].attributes.position.count}l.setIndex(h)}for(const c in r){const h=zd(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in a){const h=a[c][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<h;++u){const f=[];for(let v=0;v<a[c].length;++v)f.push(a[c][v][u]);const g=zd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function zd(i){let t,e,n,s=-1,r=0;for(let d=0;d<i.length;++d){const c=i[d];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.array.length}const a=new t(r);let o=0;for(let d=0;d<i.length;++d)a.set(i[d].array,o),o+=i[d].array.length;const l=new Pe(a,e,n);return s!==void 0&&(l.gpuType=s),l}function Lv(i){return i.filter(t=>!t[10])}function kv(i,t,e){const n=[],s=t==="brick",r=t==="clay",a=t==="wood",o=a?"bcb6aa":r?"b9b7b7":"adb6bc",l=a?"f4f0e4":r?"f8f2eb":"f5f6f4",d=r?"242225":"101314",c=S=>!!e[S];let h,u,f,g,v,m;function p(S,A,w,O,E,M,L=0){h=[S-374,A-240],u=w,f=O,g=E,v=M,m=L}function _(S,A,w,O,E){S.index&&(S=S.toNonIndexed()),S.translate(w,O,E).scale(f,g,v).rotateY(u).translate(h[0],m,h[1]);const M=new Vt("#"+A),L=S.attributes.position,k=new Float32Array(L.count*3);for(let U=0;U<L.count;U++)M.toArray(k,U*3);S.setAttribute("color",new Pe(k,3)),n.push(S)}function x(S,A,w,O,E,M,L,k=.1){const U=Math.min(r?k*2:k,E/2,M/2,L/2);_(s||U<.06?new oe(E,M,L):new sa(E,M,L,1,U),S,A,w,O)}function b(S,A,w,O,E,M){_(new ge(E,E,M,s?12:48).rotateX(Math.PI/2),S,A,w,O)}if(c("42474c")){p(...e["42474c"],1.5,_i.washer,1.25),x("3c3b3a",0,13.12,-12,20,26,24,.26),x("151617",0,24.12,.083,19.94,3.79,.3),b(o,4.95,24.22,.32,1.145,.16),b(d,4.95,24.22,.43,1.064,.14);for(const S of[23.88,24.71])x("424241",8.87,S,.26,1.67,.69,.08),b("a59b86",8.87,S,.32,.166,.09);x(o,-8.08,25.25,.27,1.8,.34,.08);for(const S of[-1,1])x(o,S*6.11,21.83,.21,7.27,.64,.43);x("252324",0,21.83,.19,5,.72,.42),x(o,0,21.83,.43,2.53,.12,.08);for(const[S,A,w]of[[d,8.86,.13],[o,8.47,.32],[d,8.14,.48],["262829",6.66,.64],["171a1b",6.02,.79],["262827",5.37,.95]])b(S,0,12.11,w,A,.28);_(new os(5.1,.092,6,32,1.21).rotateZ(1.15),o,0,12.11,1.13),_(new os(4.61,.16,6,32,1.87).rotateZ(3.94),"53575a",0,12.11,1.1),b("242526",7.55,2.12,.04,1.88,.13),b("3a3937",7.55,2.12,.13,1.76,.1)}if(c("181b1f")){p(...e["181b1f"],_i.dishwasher,_i.dishwasher,_i.dishwasher,1.9);const S=23.6/768,A=598*S,w=578*S;x(d,0,11.8,-w/2,A,23.6,w,.16),x("121415",0,11.12,.095,A-.16,20,.24),x("0c0e10",0,22.36,.135,A-.14,2.44,.31),x("373637",0,21.12,.245,A-.28,.075,.083),x("686360",0,2.22,.244,1.47,.2,.092),x(l,7.94,19.75,.23,1.2,1.96,.056);for(let O=0;O<3;O++)x(["448668","dcb453","b5b7b6"][O],7.94,20.47-O*.39,.27,.95,.3,.04)}if(c("f4f3ef")){p(...e.f4f3ef,1.28,_i.fridge,1.15),x("b0afa9",0,27,-14.6,30.93,53.6,27.4,.28);for(const S of[-1,1])x(l,S*7.79,36.04,-.48,15.36,35.72,2.54,.31),x(l,S*7.79,8.94,-.48,15.36,16.94,2.54,.31),x("999993",S*7.79,17.81,-.31,15.15,.71,1.42);x("507395",12.8,47,.91,2.85,6.61,.23),x("f2f0e2",12.8,47,1.04,2.62,5.69,.09);for(let S=0;S<4;S++)x(["579775","b0bb72","efc05a","dd9464"][S],12.2,49-S*.4,1.1,.68+S*.22,.36,.06)}return c("121518")&&(p(...e[121518],_i.tv,_i.tv,1,7.64),x(d,0,33.47,-1.3,59,33.75,2.6,.2),x(o,0,16.85,.046,2.21,.13,.12)),n.length?ko(n):new me}const Hd={classic:"原版",brick:"LEGO",wood:"日式原木",clay:"粘土手办"},Io=i=>typeof i=="string"&&Object.prototype.hasOwnProperty.call(Hd,i),Iv=["全屋","照明","遮阳","环境","安防"],ft=i=>!!i&&!["unavailable","unknown"].includes(i.state),He=i=>{if(!i||!ft(i))return null;const t=i.attributes.current_position;return typeof t=="number"&&Number.isFinite(t)?Math.max(0,Math.min(1,t/100)):i.state==="closed"?0:null};function ls(i){if(i?.state!=="on")return 0;const t=i.attributes.brightness;return t!=null&&Number.isFinite(t)?Math.max(0,Math.min(1,t/255)):1}function Uv(i){const t=i?.attributes;if(t?.rgb_color?.length===3)return t.rgb_color;const e=t?.color_temp_kelvin??(t?.color_temp?1e6/t.color_temp:3500),n=Math.max(0,Math.min(1,(e-2700)/3800));return[255,Math.round(184+n*66),Math.round(112+n*143)]}function Uo(i,t){switch(t){case"照明":return!!i.lamp;case"遮阳":return!!i.track;case"安防":return i.kind==="camera"||i.kind==="binary_sensor"||i.name==="人体存在";case"环境":return!i.ac&&(["climate","humidifier","fan"].includes(i.kind)||["温度","湿度"].includes(i.name));default:return!0}}function Ge(i){return i.name}const Vd={on:"开",off:"关",unavailable:"暂不可用",unknown:"未知",open:"已打开",closed:"已关闭",opening:"打开中",closing:"关闭中",idle:"待机",paused:"暂停",playing:"播放中",cool:"制冷",heat:"制热",dry:"除湿",auto:"自动","no one":"无人",someone:"有人",docked:"已回充",cleaning:"清扫中",returning:"回充中",error:"异常"},Gd={},Dv={客厅:"living",卧室:"master",餐厅:"dining",书房:"study",厨房:"kitchen",玄关:"entry",浴室:"bath",阳台:"balcony"};function Do(i){return i?Dv[i.trim()]??"":""}function Wd(i,t){if(!i)return"";const e=Do(i);return e&&t[e]?t[e]:i}function jn(i,t){const e=i.aux;if(!e||!t||t[i.id]?.state!=="on")return!1;if(t[e.running]?.state==="on")return!0;const n=t[e.phase]?.state;return!!n&&ft(t[e.phase])&&!["待机/未启动","待机","结束","未启动",""].includes(n)}function Zn(i,t){const e=i.aux;if(!e||!t||!jn(i,t))return 0;const n=Number(t[e.rem_h]?.state),s=Number(t[e.rem_m]?.state);return(Number.isFinite(n)?n*60:0)+(Number.isFinite(s)?s:0)}function Kn(i,t){const e=i.aux;if(!e||!t||t[i.id]?.state!=="on")return!1;if(t[e.running]?.state==="on")return!0;const n=t[e.phase]?.state;return!!n&&ft(t[e.phase])&&!["待机","结束","洗涤完成","未启动",""].includes(n)}function Jn(i,t){const e=i.aux;if(!e||!t||!Kn(i,t))return 0;const n=Number(t[e.rem_h]?.state),s=Number(t[e.rem_m]?.state);return(Number.isFinite(n)?n*60:0)+(Number.isFinite(s)?s:0)}function xn(i,t){const e=i.aux;if(!e||!t)return[];const n=[],s=t[e.heat_level]?.state;return s==="High"?n.push("强暖"):s==="Low"&&n.push("弱暖"),t[e.my]?.state==="on"&&n.push("沐浴"),t[e.cs]?.state==="on"&&n.push("除湿"),t[e.ventilation]?.state==="on"&&n.push("换气"),t[e.blow]?.state==="on"&&n.push("吹风"),n}function Xd(i,t){return xn(i,t).length>0||t?.[i.id]?.state==="on"}function Pn(i,t){if(!t)return null;if(i.kind==="binary_sensor"&&t[i.id]?.state==="on")return{level:"urgent",text:"检测到水浸"};const e=i.aux;if(!e)return null;if(i.appliance==="fridge"&&t[e.door]?.state==="on")return{level:"urgent",text:"冰箱门未关"};if(i.appliance==="washer"){const n=t[e.msg]?.state;if(n&&!["unavailable","unknown","无","正常","0",""].includes(n))return{level:/故障|异常|报错|E\d|漏水|门未关/.test(n)?"urgent":"notice",text:n};if(t[e.softener]?.state==="无")return{level:"notice",text:"柔顺剂不足"};if(t[e.detergent]?.state==="无")return{level:"notice",text:"洗涤剂不足"}}if(i.appliance==="dishwasher"){const n=t[e.door_closed]?.state==="off",s=t[e.msg]?.state;if(n&&t[i.id]?.state==="on")return{level:"urgent",text:"机门未关"};if(s&&!["unavailable","unknown","无","正常","0","餐具已洗完","餐具已消毒","请运行程序",""].includes(s)&&/故障|异常|报错|E\d|漏水|请关闭机门|温度过高|门被打开/.test(s))return{level:"urgent",text:s};const r=t[e.salt_lack]?.state==="on",a=t[e.rinse_lack]?.state==="on";if(r&&a)return{level:"notice",text:"专用盐与漂洗剂不足"};if(r)return{level:"notice",text:"专用盐不足"};if(a)return{level:"notice",text:"漂洗剂不足"};if(s&&/清理|清洗|自清洁/.test(s))return{level:"notice",text:s}}if(i.appliance==="vacuum"){if(t[e.water_short]?.state==="on")return{level:"urgent",text:"基座缺水"};const n=t[e.error]?.state;if(n&&!["none","ok","unavailable","unknown"].includes(n))return{level:"urgent",text:"机器异常"};const s=t[e.dock_error]?.state;if(s&&!["ok","none","unavailable","unknown"].includes(s))return{level:"urgent",text:"基座异常"};if([e.main_brush,e.side_brush,e.filter,e.sensor,e.dock_strainer].some(a=>{const o=Number(t[a]?.state);return Number.isFinite(o)&&o<=0}))return{level:"notice",text:"耗材到期"}}return null}function qd(i,t){return Pn(i,t)?.text??""}function nn(i,t,e){if(!t)return"暂不可用";const n=t[i.id],s=i.aux;if(!s)return Ue(i,n);if(i.appliance==="fridge"){const r=t[s.fridge_temp],a=t[s.freezer_temp];if(t[s.door]?.state==="on")return"门未关!";const o=ft(r)?r.state+"°":"—",l=ft(a)?a.state+"°":"—";return`冷藏 ${o} · 冷冻 ${l}`}if(i.appliance==="washer"){const r=jn(i,t),a=Zn(i,t),o=t[s.phase]?.state;if(r){const d=t[s.mode]?.state==="暂停",c=a>0?a>=60?`${Math.floor(a/60)}时${a%60}分`:`${a}分`:"";return[d?"已暂停":o&&ft(t[s.phase])?o+"中":"运行中",c].filter(Boolean).join(" · ")}const l=qd(i,t);return n?.state==="on"?l?"待机 · "+l:"待机":l||"已关机"}if(i.appliance==="dishwasher"){const r=Kn(i,t),a=Jn(i,t),o=t[s.phase]?.state;if(r){const d=t[s.mode]?.state==="暂停",c=a>0?a>=60?`${Math.floor(a/60)}时${a%60}分`:`${a}分`:"",h=o&&ft(t[s.phase])&&!["待机","未启动",""].includes(o)?o:"",u=h?h.endsWith("中")?h:h+"中":"洗涤中";return[d?"已暂停":u,c].filter(Boolean).join(" · ")}const l=qd(i,t);return n?.state==="on"?l?"待机 · "+l:"待机":l||"已关机"}if(i.appliance==="vacuum"){const r=t[s.cleaning]?.state==="on"||n?.state==="cleaning",a=ft(t[s.battery])?Math.round(Number(t[s.battery].state))+"%":"";if(r){const l=Wd(t[s.room]?.state,e??{}),d=ft(t[s.progress])&&Number(t[s.progress].state)>0?` ${t[s.progress].state}%`:"";return`清扫${l?" · "+l:""}${d}`}return t[s.drying]?.state==="on"?"烘干拖布"+(a?" · "+a:""):[n?.state==="returning"?"回充中":t[s.charging]?.state==="on"||n?.state==="docked"?"充电中":Ue(i,n),a].filter(Boolean).join(" · ")}if(i.appliance==="airer"){const r=He(n),a=r!=null?Math.round(r*100):null,o=n?.attributes["airer.status"],l=o===1?"上升中":o===2?"下降中":a!=null?o===0||a===100?"已升至最高":o===4||a===0?"已降至最低":`高度 ${a}%`:"位置未知";return t[s.light]?.state==="on"?l+" · 灯亮":l}if(i.appliance==="tv"){const r=Number(t[s.power]?.state);if(n?.state==="on"||Number.isFinite(r)&&r>18){const l=typeof n?.attributes.volume_level=="number"?`音量 ${Math.round(n.attributes.volume_level*100)}%`:"",d=Number.isFinite(r)&&r>18?`${Math.round(r)}W`:"";return["已开机",l||d].filter(Boolean).join(" · ")}return Number.isFinite(r)?`待机 · ${r.toFixed(0)}W`:"待机"}if(i.appliance==="bath_heater"){const r=xn(i,t),a=n?.state==="on";return r.length?r.join(" · ")+(a?" · 照明":""):a?"照明已开":"待机"}return Ue(i,n)}function Ue(i,t){if(!t)return"暂不可用";if(t.state==="fan_only")return"送风";const{state:e,attributes:n}=t;return i.kind==="water_heater"&&e!=="unavailable"&&Number(n.current_temperature)>0?n.current_temperature+" °C":ft(t)?i.name==="温度"&&["°F","℉"].includes(n.unit_of_measurement||"")?((Number(e)-32)*5/9).toFixed(1)+"°C":i.kind==="binary_sensor"?e==="on"?"检测到水":"正常":i.track&&He(t)!=null?"开度 "+Math.round(He(t)*100)+"%":i.kind==="light"&&e==="on"&&n.brightness!=null?Math.round(ls(t)*100)+"%":Vd[e]??e+(n.unit_of_measurement||""):Vd[e]}const cs={};function Zs(i,t){if(i.appliance!=="tv"||!t)return!1;const e=t[i.id],n=Number(t[i.aux?.power??""]?.state);return ft(e)&&e?.state!=="off"||Number.isFinite(n)&&n>18}function Ks(i){return i.kind==="fan"&&!i.id.includes("air_fresh")}function Yd(i,t,e){const n=t.filter(v=>v.room===i&&!v.ac),s=n.filter(v=>v.bulb&&e?.[v.id]?.state==="on"),r=cs[i],a=r&&e?.[r]?.state==="on"?[r]:[],o=n.filter(v=>v.kind==="climate"&&ft(e?.[v.id])&&e?.[v.id]?.state!=="off"),l=n.filter(v=>v.appliance==="bath_heater"&&xn(v,e).length>0),d=n.filter(v=>Ks(v)&&e?.[v.id]?.state==="on"),c=n.filter(v=>v.kind==="humidifier"&&e?.[v.id]?.state==="on"),h=n.find(v=>Zs(v,e))??null,u=s.length+a.length,f=[];u&&f.push(`${u}灯`),o.length&&f.push(`${o.length}空调`),l.length&&f.push("浴霸"),d.length&&f.push(`${d.length}风扇`),c.length&&f.push("加湿器"),h&&f.push("电视");const g=u+o.length+l.length+d.length+c.length+(h?1:0);return{lights:s,ambientIds:a,climates:o,bathHeaters:l,fans:d,humidifiers:c,tv:h,count:g,summary:f.join(" · ")}}function Js(i,t){let e=i.filter(c=>c.bulb&&t?.[c.id]?.state==="on").length;for(const c of Object.values(cs))t?.[c]?.state==="on"&&e++;const n=i.filter(c=>c.kind==="climate"&&ft(t?.[c.id])&&t?.[c.id]?.state!=="off").length,s=i.filter(c=>Ks(c)&&t?.[c.id]?.state==="on").length,r=i.filter(c=>c.kind==="humidifier"&&t?.[c.id]?.state==="on").length,a=i.filter(c=>c.appliance==="bath_heater"&&xn(c,t).length>0).length,o=i.filter(c=>c.track),l=o.filter(c=>(He(t?.[c.id])??0)>.05).length,d=i.some(c=>c.kind==="fan"&&c.id.includes("air_fresh")&&t?.[c.id]?.state==="on");return{litLights:e,onClimates:n,onEnvAux:s+r+a,openCurtains:l,totalCurtains:o.length,airFreshOn:d}}function jd(i,t,e){const n=i.filter(_=>_.bulb&&t?.[_.id]?.state==="on"),s=Object.values(cs).filter(_=>t?.[_]?.state==="on"),r=i.filter(_=>_.kind==="climate"&&ft(t?.[_.id])&&t?.[_.id]?.state!=="off"),a=i.filter(_=>_.appliance==="bath_heater"&&xn(_,t).length>0),o=i.filter(_=>Ks(_)&&t?.[_.id]?.state==="on"),l=i.filter(_=>_.kind==="humidifier"&&t?.[_.id]?.state==="on"),d=i.find(_=>Zs(_,t))??null,c=n.length+s.length,h=[];c&&h.push(`${c} 盏照明`),r.length&&h.push(`${r.length} 台空调`),a.length&&h.push(`${a.length} 台浴霸`),o.length&&h.push(`${o.length} 台风扇`),l.length&&h.push("加湿器"),d&&h.push("客厅电视待机");const u=_=>Array.from(new Set(_.map(x=>e[x.room]??x.room))),f=u(n),g=u(r),v=[],m=[];for(const _ of i){_.appliance==="washer"&&jn(_,t)?v.push({name:"滚筒洗衣机",detail:nn(_,t,e)}):_.appliance==="dishwasher"&&Kn(_,t)?v.push({name:"洗碗机",detail:nn(_,t,e)}):_.appliance==="vacuum"&&(t?.[_.aux?.cleaning??""]?.state==="on"||t?.[_.id]?.state==="cleaning")&&v.push({name:"扫地机",detail:nn(_,t,e)});const x=Pn(_,t);x&&x.level==="urgent"&&m.push({level:"urgent",text:`${e[_.room]??""} · ${x.text}`})}const p=c+r.length+a.length+o.length+l.length+(d?1:0);return{lights:n,ambientIds:s,climates:r,bathHeaters:a,fans:o,humidifiers:l,tv:d,total:p,chips:h,lightRooms:f,climateRooms:g,keeping:v,alerts:m}}function De(i){switch(i){case"away":return I`${qt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`}`;case"home":return I`${qt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/></svg>`}`;case"sleep":return I`${qt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/><path d="M16 4l.7 1.8L18.5 6.5l-1.8.7L16 9l-.7-1.8-1.8-.7 1.8-.7z"/></svg>`}`;case"movie":return I`${qt`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="12" rx="2.5"/><path d="M10 9l5 2.5L10 14V9z" fill="currentColor" stroke="none"/><path d="M8 20h8"/></svg>`}`;case"lights_off":return I`${qt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M8.5 14.5A5.5 5.5 0 0 1 7.6 7.4M11 4.6a5.5 5.5 0 0 1 5.8 8.7c-.6.7-1.3 1.5-1.6 2.7H9.5"/><path d="M3 3l18 18"/></svg>`}`;case"climate_off":return I`${qt`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="9" rx="2.5"/><path d="M7 10h10"/><path d="M8 18l8-14" stroke-width="1.9"/></svg>`}`;case"fan_off":return I`${qt`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.2"/><path d="M12 9.8V5.5a2.5 2.5 0 0 1 4.6-1.3"/><path d="M14.2 12h4.3a2.5 2.5 0 0 1 1.3 4.6"/><path d="M12 14.2v4.3a2.5 2.5 0 0 1-4.6 1.3"/><path d="M9.8 12H5.5a2.5 2.5 0 0 1-1.3-4.6"/><path d="M3 3l18 18"/></svg>`}`;case"curtain":return I`${qt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18"/><path d="M5 4v16M19 4v16"/><path d="M5 4c3 3 3 10 0 16M19 4c-3 3-3 10 0 16"/></svg>`}`;case"shield":return I`${qt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>`}`;default:return I`${qt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9"/><path d="M6.5 6.5a8.5 8.5 0 1 0 11 0"/></svg>`}`}}const Zd=(i,t)=>i*.5*(1-.89*Math.max(0,Math.min(1,t))),Kd=(i,t,e)=>{const n=Math.max(0,Math.min(1,e)),r=(i+t)*(1-.89*n);return{main:Math.min(i,r),corner:Math.max(0,Math.min(t,r-i))}};function Nv(i,t){const e=[],n=[];for(const s of i){if(!s.track)continue;const[r,a,o]=s.track,l=t[s.id]??0,d=s.sheer?n:e;if(s.single==="left"){const h=s.corner?s.corner[2]:0,u=Kd(o,h,l),f=r-o/2;if(d.push([f,a,f+u.main,a]),s.corner&&u.corner>.5){const[g,v,m]=s.corner,p=v+m/2;d.push([g,p-u.corner,g,p])}continue}const c=Zd(o,l);d.push([r-o/2,a,r-o/2+c,a],[r+o/2-c,a,r+o/2,a])}return{cloth:e,sheer:n}}function $v(i,t,e,n,s,r){let a=s;for(let o=0;o<r.length;o++){const l=r[o],d=l[0]===l[2],c=d?e:n;if(Math.abs(c)<1e-8)continue;const h=(d?l[0]-i:l[1]-t)/c;if(h<=0||h>=a)continue;const u=d?t+h*n:i+h*e,f=d?1:0;(u-l[f])*(u-l[f+2])<=1e-6&&(a=h)}return a}function No(i,t,e,n){return n.filter(([s,r,a,o])=>Math.max(s,a)>=i-e&&Math.min(s,a)<=i+e&&Math.max(r,o)>=t-e&&Math.min(r,o)<=t+e)}function $o(i,t,e,n){const s=Array.from({length:48},(a,o)=>Math.PI*(o/24-1));for(const a of n)for(const o of[0,2]){const l=a[o]-i,d=a[o+1]-t;if(l*l+d*d>e*e)continue;const c=Math.atan2(d,l);s.push(c-5e-5,c+5e-5)}s.sort((a,o)=>a-o);const r=new Path2D;for(const a of s){const o=Math.cos(a),l=Math.sin(a),d=$v(i,t,o,l,e,n);r.lineTo(i+d*o,t+d*l)}return r.closePath(),r}function Ov(i,t,e){const n=new Map;function s(r,a,o,l){const d=No(r,a,o,l.cloth),c=No(r,a,o,l.sheer),h=[r,a,o].join(","),u=JSON.stringify([d,c]),f=n.get(h);if(f?.key===u)return f.passes;const v=No(r,a,o,t.walls??[]).concat(d),m=[];for(const[p,_,x]of[[0,0,.5],[-4,3,.25],[4,-3,.25]])c.length?(m.push([$o(r+p,a+_,o+6,v),x*.38]),m.push([$o(r+p,a+_,o+6,v.concat(c)),x*.62])):m.push([$o(r+p,a+_,o+6,v),x]);return n.set(h,{key:u,passes:m}),m}return(r,a,o)=>{const l=Nv(e,a);i.fillStyle="#000",i.fillRect(0,0,i.canvas.width,i.canvas.height);for(const{bulb:[d,c,h],rgb:u,level:f,spot:g}of r){if(f<=0)continue;const v=h*(g!=null?1.95:2.35),m=f*(g!=null?.56:1),p=i.createRadialGradient(d,c,0,d,c,v);for(const[x,b]of[[0,.94],[.12,.84],[.29,.52],[.48,.27],[.68,.105],[.88,.025],[1,0]])p.addColorStop(x,"rgba("+u.join(",")+","+b*m+")");const _=g!=null?i.createRadialGradient(d-18,c,0,d-18,c,26):null;_&&(_.addColorStop(0,"rgba("+u.join(",")+","+f*.87+")"),_.addColorStop(.52,"rgba("+u.join(",")+","+f*.39+")"),_.addColorStop(1,"rgba("+u.join(",")+",0)"));for(const[x,b]of s(d,c,v,l))i.save(),i.clip(x),i.globalCompositeOperation="lighter",i.globalAlpha=b,i.fillStyle=p,i.fillRect(d-v,c-v,v*2,v*2),_&&(i.fillStyle=_,i.fillRect(d-44,c-26,52,52)),i.restore()}if(o){i.save(),i.globalCompositeOperation="destination-out",i.fillStyle="rgba(0,0,0,.65)";for(const[d,[,,c]]of Object.entries(t.rooms))if(d!==o)for(const[h,u,f,g]of c)i.fillRect(h,u,f-h,g-u);i.restore()}}}function Fv(i,t){const e=document.createElement("canvas");e.width=768,e.height=512;const n=e.getContext("2d"),s=new rs(e);s.generateMipmaps=!1,s.minFilter=Re;const r={value:1},a={value:new B},o={value:new B},l={value:0},d={value:0},c={value:0};function h(m,p,_){if(l.value=p,d.value=_,!m?.bounds)return;const[x,b,S,A,w,O]=m.bounds;a.value.set(x,b,S),o.value.set(A,w,O),c.value=Math.abs(Math.sin(m.yaw))>.7?1:0}function u(m,p=!1){m.onBeforeCompile=_=>{_.uniforms.houseLight={value:s},_.uniforms.exposureScale=r,Object.assign(_.uniforms,{isAppliance:{value:p},focusCenter:a,focusExtent:o,sideAxis:c,emphasis:l,ambientNight:d}),_.vertexShader=`varying vec3 housePoint;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
housePoint=(modelMatrix*vec4(position,1.)).xyz+vec3(374.,0.,240.);`),_.fragmentShader=`uniform sampler2D houseLight;
    uniform float exposureScale, emphasis, ambientNight, sideAxis;
    uniform bool isAppliance;
    uniform vec3 focusCenter, focusExtent;
    varying vec3 housePoint;
   `+_.fragmentShader.replace("#include <opaque_fragment>",`
    vec4 halo=texture2D(houseLight,vec2(housePoint.x/768.,1.-housePoint.z/512.));
    outgoingLight=(outgoingLight+(diffuseColor.rgb+0.09)*halo.rgb*exposureScale)*mix(.32,1.,halo.a);
    if(emphasis>0.){
     vec3 edge=abs(housePoint-focusCenter)-focusExtent;
     bool selected=isAppliance && max(max(edge.x,edge.y),edge.z)<=0.;
     vec3 quiet=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.213,.715,.072))),.39)*.51
       +mix(vec3(.036,.043,.049),vec3(.008,.014,.022),ambientNight);
     vec3 bright=outgoingLight*1.18+diffuseColor.rgb*(.25+.39*ambientNight)+vec3(.005,.009,.012);
     // Rim follows the appliance face, not the surrounding cabinet or floor.
     float side=mix(edge.x,edge.z,sideAxis);
     float rim=smoothstep(-.59,-.07,max(edge.y,side));
     bright+=vec3(.12,.36,.29)*rim;
     outgoingLight=mix(outgoingLight,selected?bright:quiet,emphasis);
    }
    // Roll off sunlit porcelain and white lacquer without clipping seams.
    float peak=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b);
    if(peak>.67)outgoingLight*=(.67+.33*(1.-exp(-3.03*(peak-.67))))/peak;
    #include <opaque_fragment>`)}}let f;const g=Ov(n,i,t);function v(m,p,_,x){r.value=.34+_*.96;const b=JSON.stringify([p,m,x]);b!==f&&(f=b,g(m,x,p),s.needsUpdate=!0)}return{paint:v,shade:u,highlight:h,dispose:()=>s.dispose()}}function Bv(i,t,e){const n=[],s=[],r=[],a=new B;function o(l,d){const c=new mn(1,e-8,48,1),h=c.attributes.position;for(let f=0;f<h.count;f++)h.setZ(f,Math.sin(h.getX(f)*Math.PI*22)*1.5);c.computeVertexNormals();const u=new Jt(c,new ze({side:We,color:l?16776954:12561044,transparent:!0,opacity:l?.49:.97}));return u.castShadow=!l,r.push({material:u.material,opacity:u.material.opacity,side:d}),l||s.push(u.material),i.add(u),u}for(const l of t.filter(d=>d.track)){const[d,c,h]=l.track;if(l.single==="left"){const u=o(l.sheer,1),f=l.corner?o(l.sheer,0):null;f&&(f.rotation.y=Math.PI/2),n.push(g=>{const v=g[l.id];if(v==null){u.visible=!1,f&&(f.visible=!1);return}const m=l.corner?l.corner[2]:0,p=Kd(h,m,v),_=d-h/2;if(u.scale.x=Math.max(1,p.main),u.position.set(_+p.main/2-374,e/2-3,c-240),u.visible=!0,f&&l.corner){const[x,b,S]=l.corner,A=b+S/2;f.visible=p.corner>.5,f.visible&&(f.scale.x=p.corner,f.position.set(x-374,e/2-3,A-p.corner/2-240))}});continue}for(const u of[-1,1]){const f=o(l.sheer,l.room==="study"?-1:1);n.push(g=>{const v=g[l.id],m=Zd(h,v??0);f.scale.x=m,f.position.set(d-374+u*(h-m)/2,e/2-3,c-240),f.visible=v!=null})}}return{update:l=>n.forEach(d=>d(l)),face(l){l.getWorldDirection(a);for(const{material:d,opacity:c,side:h}of r){const u=h===0?-a.x:-a.z*h;d.opacity=c*(1-.82*Xe.smoothstep(u,.06,.49))}},setColor:l=>s.forEach(d=>d.color.set(l))}}function zv(i,t,e){const n=t.find(a=>a.appliance==="airer"),s=t.find(a=>a.appliance==="tv"),r=[];if(n?.pin){const a=n.pin[0]-374,o=n.pin[1]-240,l=e-6,d=new ze({color:16053231,roughness:.5}),c=new Jt(new oe(62.5,4.9,23),d);c.position.set(a,l,o),c.castShadow=!0,i.add(c);const h=new ze({color:16777215,emissive:16774358,emissiveIntensity:0,roughness:.3}),u=new Jt(new oe(50,.6,12),h);u.position.set(a,l-2.55,o),i.add(u);const f=new Ze,g=new ze({color:14475490,roughness:.35,metalness:.3});for(const p of[-11,11]){const _=new Jt(new oe(92,1.2,1.2),g);_.position.set(0,0,p),_.castShadow=!0,f.add(_)}for(const p of[-36,36]){const _=new Jt(new oe(1.6,1.2,24),g);_.position.set(p,0,0),f.add(_)}f.position.set(a,l-6,o),i.add(f);const v=[],m=new ze({color:10134182,roughness:.4,metalness:.4});for(const p of[-20,20])for(const _ of[-7,7]){const x=new Jt(new ge(.25,.25,1,6),m);i.add(x),v.push({mesh:x,dx:p,dz:_})}r.push((p,_)=>{const x=_?.[n.id],S=54+(x??1)*(l-60);f.position.y=S;const A=Math.max(1,l-S);for(const E of v)E.mesh.scale.y=A,E.mesh.position.set(a+E.dx,S+A/2,o+E.dz);const w=n.aux?.light?p?.[n.aux.light]:void 0,O=w?.state==="on"?typeof w.attributes?.brightness=="number"?w.attributes.brightness/255:1:0;h.emissiveIntensity=O*2.4})}if(s?.mount){const a=document.createElement("canvas");a.width=512,a.height=288;const o=a.getContext("2d"),l=o.createLinearGradient(220,0,270,230);l.addColorStop(0,"#36618b"),l.addColorStop(.65,"#f9d4a7"),l.addColorStop(1,"#6a9eac"),o.fillStyle=l,o.fillRect(0,0,512,288),o.fillStyle="#fff5db",o.beginPath(),o.arc(329,128,23,0,2*Math.PI),o.fill();for(const[v,m]of["#63849a","#355d78","#1e3e58"].entries()){o.fillStyle=m,o.beginPath(),o.moveTo(0,288);for(let p=0;p<=512;p++)o.lineTo(p,156+v*44+22*Math.sin(p*.024+v*1.7)+6*Math.cos(p*.052));o.lineTo(512,288),o.fill()}const d=new rs(a);d.colorSpace=be;const c=new ze({color:1055011,emissive:16777215,emissiveMap:d,roughness:.25}),h=new Jt(new mn(80.04,45.0225),c),[u,f,g]=s.mount;h.rotation.y=g,h.position.set(u+.09*Math.sin(g)-374,53.9,f+.09*Math.cos(g)-240),i.add(h),r.push(v=>{c.emissiveIntensity=Zs(s,v)?.86:0})}return(a,o)=>r.forEach(l=>l(a,o))}const Oo=Xe.clamp,Jd=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function ra(i,t,e,n){const s=new Ad,r=-i/2,a=-t/2;s.moveTo(r+n,a),s.lineTo(r+i-n,a),s.quadraticCurveTo(r+i,a,r+i,a+n),s.lineTo(r+i,a+t-n),s.quadraticCurveTo(r+i,a+t,r+i-n,a+t),s.lineTo(r+n,a+t),s.quadraticCurveTo(r,a+t,r,a+t-n),s.lineTo(r,a+n),s.quadraticCurveTo(r,a,r+n,a);const o=new To(s,{depth:e,bevelEnabled:!1,curveSegments:3});return o.rotateX(-Math.PI/2),o.center(),o}function Hv(i,t,e=new Date().getHours()){const n=t?.attributes??{},s=Number.isFinite(n.elevation)?n.elevation:55*Math.cos((e-12)*Math.PI/12),r=Xe.smoothstep(s,-5,9),a=i==="自动";return{az:a&&Number.isFinite(n.azimuth)?n.azimuth:155,night:a?1-r:i==="日间"?0:1,elevation:a?Oo(s,20,75):48}}function Qd(i,t){const[e,n,s]=i.rooms[t][2][0];return i.vents?.[t]??[(e+s)/2,n+10,0]}function aa(i,t,e,n,s=0){const r=new Ze;return r.position.set(t-374,n,e-240),r.rotation.y=s*Math.PI/2,i.add(r),r}function Kt(i,t,e,n=0,s=0,r=0){const a=new Jt(t,new ze({color:e,roughness:.65}));return a.position.set(n,s,r),i.add(a),a}function Vv(i,t,e){const n=t.ceiling??135,s=e.ducted,[r,a,o]=Qd(t,e.room),l=aa(i,r,a,s?n-3:n-15,o);let d=null;if(s){Kt(l,new sa(184,10.4,14,2,1.1),16052972,0,-3),Kt(l,new oe(170,4.4,.7),4211783,0,-3.7,7);for(const g of[-2.55,-3.69,-4.83])Kt(l,new oe(170,.29,.8),15263714,0,g,7.16);Kt(l,new oe(155,.2,1.35),12171697,0,2.25,5.46)}else{const[g,v,m]=[42,15,11];Kt(l,new sa(g,v,m,2,1.3),16119279),d=Kt(l,new oe(g-4,1.64,1.33),5004130,0,-v*.31,m/2-.39);const p=Kt(l,new ge(1.5,1.5,.5,16),8227470,g*.31,v*.12,m/2+.05);p.rotation.x=Math.PI/2,Kt(l,new oe(g-4.2,1.7,m+.35),9411227,0,-v/2+.85)}const c=new Ze;l.add(c);const h=s?140:27,u=new Cn({transparent:!0,opacity:.6,depthWrite:!1});for(let g=-4;g<=4;g++){const v=g*h/8,m=new Mo(new B(v,0,0),new B(v+.4*g,-1,5),new B(v+g,-4,10)),p=new Jt(new Ao(m,8,.48,4,!1),u);c.add(p)}let f=0;return(g,v)=>{const m=g?.attributes?.hvac_action||g?.state,p={cool:7855359,cooling:7855359,heat:16760442,heating:16760442,fan:12972031,fan_only:12972031,drying:9371610,dry:9371610,auto:11856127}[m];if(c.visible=!!(p&&ft(g)&&g.state!=="off"&&v),d&&(d.rotation.x=c.visible?.4:0),!c.visible)return;u.color.setHex(p);const _={low:.5,medium:.75,high:1}[g.attributes.fan_mode]??.65;function x(b){f+=b*_,c.children.forEach((S,A)=>{const w=(f+A/9)%1;S.position.set(0,-5-24*w*w,9+51*w),S.scale.setScalar(.25+Math.sin(w*Math.PI))})}if(x(0),!Jd())return x}}function Gv(i,t,e,n){const s=t.ceiling??135,r=n.name==="吊扇",a=e.find(v=>v.room===n.room&&v.name==="风扇灯")??e.find(v=>v.name==="风扇灯"),[o,l]=t.rooms[n.room],d=!r&&n.name.includes("落地扇"),[c,h]=r?a?.bulb??[o,l]:d?n.pin??[o,l]:[o,l],u=aa(i,c,h,r?s-13.6:37.8);u.scale.setScalar(r?1.34:1.36);const f=new Ze;let g=null;if(r){Kt(u,new ge(.9,1.05,10,8),15921900,0,5),Kt(u,new ge(3.3,3.9,1.2,12),16250866,0,9.6),Kt(u,new ge(5.6,6.3,3.2,16),16119279),Kt(u,new ge(8.7,8.7,2.6,24),16250865,0,-4.5),g=new Ze,g.position.y=-.35,g.visible=!1,f.add(g);for(let v=0;v<3;v++){const m=new Ze;m.rotation.y=v*2*Math.PI/3,g.add(m);const p=Kt(m,new sa(5.21,.7,13.2,1,.34),16316660,0,0,12.1);p.rotation.x=.09,p.rotation.y=-.22}}else{Kt(u,new ge(5.85,5.96,1.1,24),15921639,0,-27.45),Kt(u,new ge(.49,.63,27,10),14015961,0,-13.5),Kt(u,new os(5.78,.38,6,32),15922670),f.rotation.x=Math.PI/2;const v=5.44;for(let m=0;m<3;m++){const p=m*2*Math.PI/3,_=Kt(f,new na(1,12,6),11718607,Math.sin(p)*v*.55,0,Math.cos(p)*v*.55);_.scale.set(v*.22,.85,v*.48),_.rotation.y=p}Kt(f,new ge(1.6,1.6,3,24),16183270)}return u.add(f),(v,m)=>{const p=ft(v)&&v.state==="on";if(r&&(g.visible=p),!p||!m)return;const _=v.attributes.percentage,x=Number.isFinite(_)?Oo(_/100,0,1):.45;if(!(x<=0||Jd()))return b=>{f.rotation.y-=b*(1+x*9)}}}function Wv(){const i=document.createElement("canvas");i.width=i.height=96;const t=i.getContext("2d"),e=t.createRadialGradient(48,48,1,48,48,48);for(const[n,s]of[[0,1],[.23,.54],[.54,.16],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,96,96),new rs(i)}function Xv(i,t,e,n){const[s,r,a]=t.bulb,o=t.spot!=null?3.4:Oo(a*.065,3,10),l=t.name.includes("显示器挂灯"),d=t.name==="风扇灯",c=t.name==="晾衣机照明",h=t.name.includes("浴霸"),u=t.spot!=null||!c&&["hall","entry","balcony","dining"].includes(t.room),f=l?aa(i,s,r,74.7):aa(i,s,r,d?n-21.6:c?n-8.6:n-4);d&&f.scale.setScalar(1.34),l&&(Kt(f,new oe(1.1,1.1,16.13),2632494),Kt(f,new oe(3.8,1.65,3.1),2369326,-2,0));let g;if(l)g=Kt(f,new oe(.57,.49,15.84),15920866,.45,-.25);else if(d)g=Kt(f,new ge(8.48,8.15,1.14,32),16119278,0,-.25);else if(c)g=Kt(f,new oe(.01,.01,.01),16119278),g.visible=!1;else if(h){g=Kt(f,new oe(16,1.2,7),15987694,0,0),Kt(f,new oe(11.5,.35,4.6),9345177,0,.72,.2);const p=[];for(let x=0;x<4;x++){const b=-1.3+x;p.push(-5.2,.94,b,5.2,.94,b)}const _=new me;_.setAttribute("position",new ee(p,3)),f.add(new H0(_,new md({color:15199465})))}else if(t.room==="living"&&t.spot==null)Kt(f,ra(44,24,1.9,3.4),12888193,0,-.05),g=Kt(f,ra(40,20,2.4,2.7),16771005,0,.18);else if(t.square)Kt(f,ra(23+1.6,23+1.6,1.45,2.88),14211541),g=Kt(f,ra(23,23,1.8,2.6),16184299,0,0);else if(["master","kids","study"].includes(t.room)){const p=t.room==="master"?12.5:11.3;Kt(f,new ge(p+.28,p+.28,1.7,32),14605785),g=Kt(f,new ge(p,p,2.22,32),16578802,0,.21)}else if(["kitchen","bath"].includes(t.room)){const p=t.room==="kitchen"?13:10.2;g=Kt(f,new oe(p,1.2,p),15987692,0,0)}else if(u){const p=t.spot!=null?2.48:2.7,_=Kt(f,new os(p,.62,6,20),16316402,0,.35);_.rotation.x=Math.PI/2,g=Kt(f,new ge(p-.72,p-.72,1.3,20),16773338,0,.05)}else g=Kt(f,new ge(o,o,1.8,24),14539214);const v=f.children.filter(p=>p!==g);for(const p of v)p.material.transparent=!0;if(g.material.transparent=!0,!e)return;const m=new F0(new hd({map:e,transparent:!0,depthWrite:!1,blending:_a}));return m.position.y=d?-.75:c?0:4,f.add(m),({level:p,rgb:_},x,b,S)=>{if(f.visible=l||S>0&&(!x||t.room===x)&&(p>0||!!x),!f.visible)return;for(const w of v)w.material.opacity=l?1:S*(p>0?.93:.58);const A=m.material.color.setRGB(..._.map(w=>w/255),be);g.material.emissive.copy(A),g.material.emissiveIntensity=p*(.95+b*.6),g.material.opacity=(p>0?l?.9:.89:.4)*S,m.visible=p>0,m.material.opacity=p*(.45+.44*b)*S,m.scale.setScalar((c?o*.5:o)*(3.2+3.2*p))}}function qv(i,t,e){const n=Wv(),s=e.filter(c=>c.bulb).map(c=>Xv(i,c,n,t.ceiling??135)),r=new Ze;i.add(r);const a=e.filter(c=>c.kind==="climate"||c.kind==="fan"&&/吊扇|落地扇/.test(c.name)).map(c=>({item:c,room:c.room,sync:c.kind==="climate"?Vv(r,t,c):Gv(r,t,e,c)})),o=[];r.traverse(c=>{c.material&&o.push([c.material,c.material.color.clone()])});let l=[],d=0;return{update(c,h,u,f,g=0){if(d!==g){for(const[v,m]of o)v.color.copy(m).multiplyScalar(1-.52*g);d=g}s.forEach((v,m)=>v(u[m],h,f,1-g)),l=[];for(const{item:v,room:m,sync:p}of a){const _=g<.99&&(!h||h===m||h===v.room),x=p(c?.[v.id],_);x&&(x(0),l.push(x))}},get running(){return l.length>0},step(c){for(const h of l)h(c)},dispose(){n.dispose()}}}const bn=374,_n=240;function th(i){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,2,32,32,32);for(const[s,r]of i)n.addColorStop(s,r);return e.fillStyle=n,e.fillRect(0,0,64,64),new rs(t)}function Yv(i,t){const[e,n]=t.dock??[-2e3,-2e3],s=768,r=512,a=document.createElement("canvas");a.width=s,a.height=r;const o=a.getContext("2d"),l=document.createElement("canvas");l.width=s,l.height=r;const d=l.getContext("2d"),c=new rs(a);c.generateMipmaps=!1,c.minFilter=Re,c.magFilter=Re;const h=new Cn({map:c,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),u=new Jt(new mn(s,r),h);u.rotation.x=-Math.PI/2,u.position.set(s/2-bn,.28,r/2-_n),u.renderOrder=2,u.visible=!1,i.add(u);const f=new Ze,g=new ze({color:16777215,roughness:.28,metalness:.06}),v=new Jt(new ge(6.3,6.5,3.2,28),g);v.position.y=1.9,v.castShadow=!0,f.add(v);const m=new Jt(new ge(6.55,6.55,.85,28),new ze({color:14212569,roughness:.45}));m.position.y=1.1,f.add(m);const p=new Jt(new ge(2.15,2.25,1.15,20),new ze({color:15593965,roughness:.32}));p.position.set(0,3.9,-.8),p.castShadow=!0,f.add(p);const _=new Jt(new oe(3.2,.9,.8),new ze({color:2831673,roughness:.4}));_.position.set(0,1.9,6.2),f.add(_);const x=new Cn({color:4707508,transparent:!0,opacity:.92}),b=new Jt(new ea(2.5,3.25,24),x);b.rotation.x=-Math.PI/2,b.position.set(0,3.56,0),f.add(b);const S=new Cn({color:6088916,transparent:!0,opacity:.26,side:We,depthWrite:!1}),A=new wo(19,20,0,Math.PI*.42),w=new Jt(A,S);w.rotation.x=-Math.PI/2,w.position.set(0,.48,0),w.renderOrder=3,w.visible=!1,f.add(w),f.position.set(e-bn,0,n-_n),i.add(f);const O=[];for(let j=0;j<2;j++){const T=new Cn({color:3790270,transparent:!0,opacity:0,side:We,depthWrite:!1}),y=new Jt(new ea(6.5,8,36),T);y.rotation.x=-Math.PI/2,y.position.set(e-bn,.44,n-_n),y.renderOrder=3,y.visible=!1,i.add(y),O.push({mesh:y,mat:T,phase:j*.5})}const E=th([[0,"rgba(72,232,208,0.62)"],[.5,"rgba(48,200,180,0.24)"],[1,"rgba(48,200,180,0)"]]),M=new Jt(new mn(30,30),new Cn({map:E,transparent:!0,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.set(e-bn,.36,n-_n),M.renderOrder=2,M.visible=!1,i.add(M);const L=th([[0,"rgba(240,255,252,0.95)"],[.35,"rgba(98,242,220,0.68)"],[1,"rgba(72,216,198,0)"]]),k=[];for(let j=0;j<7;j++){const T=new Cn({map:L,transparent:!0,opacity:0,depthWrite:!1}),y=new Jt(new mn(8.5,8.5),T);y.rotation.x=-Math.PI/2,y.position.y=.42,y.renderOrder=3,y.visible=!1,i.add(y),k.push({mesh:y,mat:T,offset:j/7})}let U=e,P=n,R=e,F=n,H=0,Y=0,G=!1,ot=!1,nt=0,lt=0,V="",tt=!1,ct=0,_t=0,q=!1,ut=[],Et=[],mt=0;function Lt(j){ut=[],Et=[],mt=0;for(const T of j)if(!(T.length<2))for(let y=0;y<T.length;y++){const N=T[y];if(y>0){const rt=T[y-1];mt+=Math.hypot(N[0]-rt[0],N[1]-rt[1])}else ut.length&&(mt+=.01);ut.push(N),Et.push(mt)}}function $(j){if(ut.length<2||mt<=0)return null;const T=Math.max(0,Math.min(1,j))*mt;let y=0,N=Et.length-1;for(;y<N-1;){const At=y+N>>1;Et[At]<=T?y=At:N=At}const rt=Et[y],at=Et[N],Q=Math.max(1e-4,at-rt),wt=(T-rt)/Q,dt=ut[y],xt=ut[N];return[dt[0]+(xt[0]-dt[0])*wt,dt[1]+(xt[1]-dt[1])*wt]}function st(j){j.beginPath();for(const[,,T]of Object.values(t.rooms))for(const[y,N,rt,at]of T)j.rect(y,N,rt-y,at-N);j.clip()}function D(j,T){for(const y of T)if(!(y.length<2)){j.beginPath(),j.moveTo(y[0][0],y[0][1]);for(let N=1;N<y.length;N++)j.lineTo(y[N][0],y[N][1]);j.stroke()}}function J(j,T,y){if(o.clearRect(0,0,s,r),!j.length){q=!1,u.visible=!1,c.needsUpdate=!0;return}d.clearRect(0,0,s,r),d.save(),st(d),d.lineCap="round",d.lineJoin="round",d.strokeStyle="rgba(255,255,255,0.45)",d.lineWidth=23,D(d,j),d.strokeStyle="#ffffff",d.lineWidth=17,D(d,j),d.globalCompositeOperation="source-in";const N=d.createLinearGradient(120,40,620,420);N.addColorStop(0,y?"#4be4ce":"#22b69f"),N.addColorStop(.5,y?"#5ad4f5":"#34bda9"),N.addColorStop(1,y?"#7ef2d4":"#57ccb7"),d.fillStyle=N,d.fillRect(0,0,s,r),d.restore(),o.save(),o.globalAlpha=y?T?.42:.34:T?.34:.25,o.drawImage(l,0,0),o.restore(),o.save(),st(o),o.lineCap="round",o.lineJoin="round",o.strokeStyle=y?T?"rgba(130,248,232,0.36)":"rgba(130,248,232,0.20)":T?"rgba(255,255,255,0.44)":"rgba(255,255,255,0.26)",o.lineWidth=T?3.4:2.2,D(o,j),o.strokeStyle=y?T?"rgba(220,255,250,0.84)":"rgba(210,252,245,0.52)":T?"rgba(255,255,255,0.86)":"rgba(255,255,255,0.56)",o.lineWidth=T?1.45:1,D(o,j);const rt=j[j.length-1];if(T&&rt&&rt.length>=2){const at=Math.max(0,rt.length-Math.max(6,Math.round(rt.length*.24)));o.strokeStyle=y?"rgba(128,255,238,0.82)":"rgba(46,210,188,0.68)",o.lineWidth=4.2,o.beginPath(),o.moveTo(rt[at][0],rt[at][1]);for(let Q=at+1;Q<rt.length;Q++)o.lineTo(rt[Q][0],rt[Q][1]);o.stroke(),o.strokeStyle="rgba(245,255,253,0.95)",o.lineWidth=1.8,o.stroke()}o.restore(),q=!0,u.visible=ct>.01,c.needsUpdate=!0}function X(j,T){if(nt=T,!j){G=!1,ot=!1,_t=0,R=e,F=n,M.visible=!1,w.visible=!1,O.forEach(N=>N.mesh.visible=!1),k.forEach(N=>N.mesh.visible=!1),x.color.setHex(4707508);return}if(G=!!j.active,ot=!!j.showTrail,j.robot&&G){const[N,rt]=j.robot,at=N-R,Q=rt-F;at*at+Q*Q>4&&(Y=Math.atan2(at,Q)),R=N,F=rt}else j.docked!==!1&&!G?(R=e,F=n,Y=0):j.robot&&(R=j.robot[0],F=j.robot[1]);!tt&&Math.hypot(R-U,F-P)>80&&(U=R,P=F,H=Y,f.position.set(U-bn,0,P-_n),f.rotation.y=H),tt=Math.hypot(R-U,F-P)>.4;const y=j.path||[];if(_t=ot&&y.length?1:0,y.length&&ot){const N=JSON.stringify([G,Math.round(T*10),y.length,y.at(-1)?.length,y.at(-1)?.at(-1)]);N!==V&&(V=N,Lt(y),J(y,G,T))}else y.length||(q=!1,V="",u.visible=!1);h.opacity=ct,u.visible=q&&ct>.01,x.color.setHex(G?3732188:4962446),M.visible=G,w.visible=G,M.position.set(U-bn,.36,P-_n),G?ot||k.forEach(N=>N.mesh.visible=!1):(O.forEach(N=>N.mesh.visible=!1),k.forEach(N=>N.mesh.visible=!1))}function pt(j){lt+=j;const T=_t-ct;Math.abs(T)>.01?ct=Math.max(0,Math.min(1,ct+Math.sign(T)*Math.min(Math.abs(T),j*4.2))):ct=_t,h.opacity=ct,u.visible=q&&ct>.01;const y=R-U,N=F-P;if(Math.hypot(y,N)>.25){const at=Math.min(1,j*2.8);U+=y*at,P+=N*at;let Q=Y-H;for(;Q>Math.PI;)Q-=Math.PI*2;for(;Q<-Math.PI;)Q+=Math.PI*2;H+=Q*Math.min(1,j*6),f.position.set(U-bn,0,P-_n),f.rotation.y=H,tt=!0}else tt=!1;if(G){M.visible=!0,M.position.set(U-bn,.36,P-_n);const at=1+.12*Math.sin(lt*3.4);M.scale.set(at,at,1),w.visible=!0,w.rotation.z=lt*2.2,S.opacity=nt?.32:.22;for(const Q of O){Q.mesh.visible=!0;const wt=(lt*.55+Q.phase)%1,dt=1+wt*2.6;Q.mesh.scale.set(dt,dt,1),Q.mesh.position.set(U-bn,.44,P-_n),Q.mat.opacity=(1-wt)*(1-wt)*(nt?.72:.54)}if(ot&&mt>10)for(const Q of k){const wt=(lt*.18+Q.offset)%1,dt=$(wt);if(dt){Q.mesh.visible=!0,Q.mesh.position.set(dt[0]-bn,.42,dt[1]-_n);const xt=Math.sin(wt*Math.PI);Q.mat.opacity=xt*(nt?.92:.76);const At=.75+.35*xt;Q.mesh.scale.set(At,At,1)}}else k.forEach(Q=>Q.mesh.visible=!1)}}return{update:X,step:pt,setBricks(j){m.material.color.set(j?1595804:14212569),p.material.color.set(j?16759572:15593965)},get running(){return G||tt||Math.abs(_t-ct)>.01},get pos(){return[U,P]},dispose(){c.dispose(),E.dispose(),L.dispose(),u.geometry.dispose(),h.dispose(),f.traverse(j=>{j.geometry?.dispose(),j.material?.dispose()}),O.forEach(j=>{j.mesh.geometry.dispose(),j.mat.dispose()}),M.geometry.dispose(),M.material.dispose(),k.forEach(j=>{j.mesh.geometry.dispose(),j.mat.dispose()})}}}const Qn=12,jv=new Set(["e1907c","aabcce","e6dac7","d5b9b5","a7b7c8"]),Zv=new Set(["eeeae2","ddb782","ba7350","b86d4e","a45b3d","a25d42","929764","e6d8c5","e2c3a4","593e36","dce4ea","ffebd9","e6a8b7","eed6b9","bb8250","f2f0ea","f0ede5","d4b488","f4f1ea","f5f3ee","eceae3","f4f3ef","e3dccb","b1aca6","b57e50","946044","282828","9d6847"]),eh=i=>Lo(i,"brick");function Fo(i){const t=[],e=[],n=(a,o,l,d,c,h,u,f=0)=>t.push(["b",a,o,l,d,c,h,u,f]),s=(a,o,l,d,c=3.65)=>t.push(["o",a,o,c*2,c*2,2.5,l,d,0]);function r(a,o,l,d,c,h){const u=l>d,f=Math.max(l,d),g=11,v=Math.max(1,Math.round(c/14)),m=c/v,p=(x,b,S,A,w)=>n(a+(u?x:0),o+(u?0:x),u?b:g,u?g:b,A,w,S);for(let x=0;x<v;x++){let b=0;for(;b<f;){let S=Math.min(f-b,x%2&&b===0?24:48);f-b-S<10&&(S=f-b),p(b+S/2-f/2,S-.38,h+m*x,m-.32,x===0&&h===0&&v>2?"b0a493":x%2?"e7e1d7":"f4f0e7"),b+=S}}const _=Math.max(1,Math.floor(f/Qn));for(let x=0;x<_;x++){const b=(x-(_-1)/2)*Qn,S=a+(u?b:0),A=o+(u?0:b),w=h+c-.32;e.some(([O,E,M])=>Math.abs(M-w)<3&&Math.hypot(O-S,E-A)<9)||(e.push([S,A,w]),s(S,A,"f5f1e8",w))}}for(const[a,o,l,d,c,h,u,f=0,g=0]of i){if(u==="fffdf5")continue;if(u==="f4f0e8"){r(o,l,d,c,h,f);continue}const v=Ys(u,"brick");if(a!=="b"){t.push(["c",o,l,d,c,h,v,f,g]),a==="s"&&d>7&&s(o,l,v,f+h,2.25);continue}const m=jv.has(u);if(m)for(let S=0;S<3;S++)for(let A=0;A<4;A++)n(o+((S+.5)/3-.5)*d,l+((A+.5)/4-.5)*c,d/3-.35,c/4-.35,h,v,f);else n(o,l,d,c,h,v,f,g);if(!m&&!Zv.has(u)||Math.min(d,c)<8.5)continue;const p=Math.max(1,Math.floor(d/Qn)),_=Math.max(1,Math.floor(c/Qn));for(let x=0;x<p;x++)for(let b=0;b<_;b++){if((m||Math.max(d,c)>48)&&x&&b&&x<p-1&&b<_-1)continue;const S=(x-(p-1)/2)*Qn,A=(b-(_-1)/2)*Qn,w=o+S*Math.cos(g)+A*Math.sin(g),O=l-S*Math.sin(g)+A*Math.cos(g);i.some(([,E,M,L,k,U,,P=0])=>P<=f+h+2.5&&P+U>f+h&&Math.abs(E-w)<L/2+2.9&&Math.abs(M-O)<k/2+2.9)||s(w,O,v,f+h,Math.min(3.6,d*.33,c*.33))}}return t}function Kv(i,t){const e=[];for(const[n,s,r,a]of t){const o=r-n,l=a-s,d=(n+r)/2,c=(s+a)/2;e.push(["b",d,c,o,l,5,"b5a48e",-7],["b",d,c,o,l,1.2,"947c63",-2]);const h=Math.max(1,Math.round(o/34)),u=Math.max(1,Math.round(l/34));for(let f=0;f<h;f++)for(let g=0;g<u;g++){const v=n+(f+.5)*o/h,m=s+(g+.5)*l/u;e.push(["b",v,m,o/h-.34,l/u-.34,1,eh(i),-1])}}return e}function Jv(i){const t=Object.values(i).flatMap(([,,l])=>l),e=[],n=18,s=[...new Set(t.flatMap(([,l,,d])=>[l-n,d+n]))].sort((l,d)=>l-d);for(let l=1;l<s.length;l++){const d=s[l-1],c=s[l],h=(d+c)/2,u=t.filter(([,g,,v])=>g-n<h&&v+n>h).sort(([g],[v])=>g-v),f=[];for(const[g,,v]of u){const m=f[f.length-1];m&&m[1]>=g-n?m[1]=Math.max(m[1],v+n):f.push([g-n,v+n])}for(const[g,v]of f)e.push(["b",(g+v)/2,h,v-g,c-d,7,"78695a",-16],["b",(g+v)/2,h,v-g,c-d,5,"a38f79",-9])}const r=(l,d,c)=>t.some(([h,u,f,g])=>l>=h-c&&l<=f+c&&d>=u-c&&d<=g+c),a=[];function o(l,d){r(l,d,10)||a.some(([c,h])=>Math.hypot(l-c,d-h)<10)||(a.push([l,d]),e.push(["o",l,d,7.4,7.4,2.5,"c6b6a2",-4]))}for(const[l,d,c,h]of t){for(let u=l-12;u<=c+12;u+=Qn)o(u,d-12),o(u,h+12);for(let u=d;u<=h;u+=Qn)o(l-12,u),o(c+12,u)}return e}function Qv(i,t,e){let n=0,s=0;for(const[g]of i){const v=g==="b"?8:12;n+=4*v,s+=6*v+(v-2)*(g==="o"?1:2)}const r=new Float32Array(n*3),a=new Float32Array(n*3),o=n>=65535?new Uint32Array(s*3):new Uint16Array(s*3);let l=0,d=0;function c(g,v,m){o[d++]=g,o[d++]=v,o[d++]=m}const h=Array.from({length:12},(g,v)=>[Math.cos(v*Math.PI/6),Math.sin(v*Math.PI/6)]),u=new Vt;for(const[g,v,m,p,_,x,b,S,A=0]of i){let P=function(H,Y,G){const ot=l/3,nt=p/2-H,lt=_/2-H,V=k*.72,tt=w?null:[[nt-V,-lt],[nt,-lt+V],[nt,lt-V],[nt-V,lt],[-nt+V,lt],[-nt,lt-V],[-nt,-lt+V],[-nt+V,-lt]];for(let ct=0;ct<E;ct++){const _t=w?nt*h[ct][0]:tt[ct][0],q=w?lt*h[ct][1]:tt[ct][1];if(r[l]=v-t+_t*M+q*L,r[l+1]=S+Y,r[l+2]=m-e-_t*L+q*M,a[l]=u.r*G,a[l+1]=u.g*G,a[l+2]=u.b*G,l+=3,U!==void 0){const ut=(ct+1)%E;c(U+ct,ot+ct,ot+ut),c(U+ct,ot+ut,U+ut)}}return U=ot,ot};u.set("#"+b);const w=g!=="b",O=g==="o",E=w?12:8,M=Math.cos(A),L=Math.sin(A),k=Math.min(O?.5:1.05,p*.14,_*.14,x*.28);let U;const R=P(O?-.45:k,0,O?.38:.65);P(0,k,O?.72:.92),P(0,x-k,1);const F=P(k*.85,x,1.02);for(let H=1;H<E-1;H++)c(F,F+H+1,F+H),O||c(R,R+H,R+H+1)}const f=new me;return f.setAttribute("position",new Pe(r,3)),f.setAttribute("color",new Pe(a,3)),f.setIndex(new Pe(o,1)),f.computeVertexNormals(),f}function tx(i,t){for(const[e,n,s,r,a,,o,,l]of t)i.save(),i.translate(n,s),i.rotate(-l),i.fillStyle="#"+o,i.beginPath(),e==="b"?i.rect(-r/2,-a/2,r,a):i.ellipse(0,0,r/2,a/2,0,0,Math.PI*2),e==="o"&&(i.shadowColor="#13264488",i.shadowOffsetY=1.5),i.fill(),i.strokeStyle=e==="o"?"#ffffff85":"#152b4c50",i.lineWidth=.8,i.stroke(),i.restore()}const nh=new Set(["654532","b38d63","c39868","c69b6a","a57d57","b68557","b88a59","c8a77b","c6a887","d4b488","c2a688","c9ae8c","c7ae90","fffdf5","758682","b9b3a7","eeeae2","c49465","ddb782","9d6847","946044","b57e50","ad754b","d6b490","f4f1ea","c8a982","f5f3ee","e3dccb","eed6b9","bb8250"]),ih=new Set(["e1907c","aabcce","e6dac7","d5b9b5","a7b7c8"]),ex=new Set(["ffebd9","dce4ea","e6a8b7"]),sh={classic:13090218,brick:12893097,wood:13219740,clay:13878196},rh=(i,t)=>Lo(i,t?"clay":"wood");function nx(i,t,e){const n=[],s=rh(i,e);for(const[r,a,o,l]of t){const d=o-r,c=l-a,h=(r+o)/2,u=(a+l)/2;if(n.push(["b",h,u,d,c,11,e?"b3a393":"9b8267",-14,0,!e]),e||!["master","parents","kids","study"].includes(i)){n.push(["b",h,u,d,c,3,s,-3,0,!e]);continue}const f=Math.max(1,Math.round(c/13)),g=c/f;n.push(["b",h,u,d,c,2,"97683c",-3]);for(let v=0;v<f;v++){let m=r;for(;m<o;){let p=Math.min(o-m,m===r?65+v*37%63:114);o-m-p<24&&(p=o-m);const _=[s,"cfb18e","c6a886","c0a381"][(v+Math.round(m/37))%4];n.push(["b",m+p/2,a+(v+.5)*g,p-.34,g-.38,1.1,_,-1.1,0,!0]),m+=p}}}return n}function ix(){const t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){const r=4*(n*256+s),a=n+.9*Math.sin(s*.042+n*.12)+2*Math.sin(s*.012+n*.09),o=Math.abs(Math.sin(.044*s+.067*n+.27*Math.sin(.106*s-.018*n)+.05*Math.cos(.52*n))),l=n<16?255:n<148?239+9*Math.sin(a*1.4)+6*Math.sin(a*3.5+s*.03):250-17*Math.exp(-o*44)+3*Math.sin(.042*s+.096*n);t[r]=t[r+1]=t[r+2]=l,t[r+3]=255}const e=new B0(t,256,256);return e.generateMipmaps=!0,e.minFilter=Li,e.magFilter=Re,e.needsUpdate=!0,e}function sx(i,t,e){const s=Math.min(i,t,e)>=6?5:3,r=new oe(1,1,1,s,s,s),{position:a,normal:o}=r.attributes,l=new B,d=Math.min(8,i*.34,e*.34),c=Math.min(d,t*.42),h=u=>u-Math.sign(u)*.5/s;for(let u=0;u<a.count;u++){const f=a.getX(u),g=a.getY(u),v=a.getZ(u);l.set(h(f),h(g),h(v)).normalize(),a.setXYZ(u,Math.sign(f)*(i/2-d)+l.x*d,Math.sign(g)*(t/2-c)+l.y*c,Math.sign(v)*(e/2-d)+l.z*d),l.y*=d/c,l.normalize(),o.setXYZ(u,l.x,l.y,l.z)}return r}function Bo(i,t){const e=[],n=t?"clay":"wood",s=(d,c,h,u,f,g,v,m=!1)=>e.push(["b",d,c,h,u,f,g,v,0,m]),r=(d,c,h,u,f,g,v)=>e.push(["s",d,c,h,u,f,g,v]),a=(d,c,h,u,f,g,v)=>e.push(["c",d,c,h,u,f,g,v]);function o(d,c,h,u,f){for(let g=0;g<5;g++){const v=g*Math.PI*.4;r(d+u*Math.cos(v),c+u*Math.sin(v),u*1.6,u*1.6,u*.65,f,h)}r(d,c,u*1.7,u*1.7,u,"ffc244",h+.3*u)}function l(d,c,h){const u="fff4dd";r(d,c,13,13,16,u,h),r(d,c,17,16,15,u,h+11);for(const f of[-1,1])r(d+f*4,c-3,5,5,14,u,h+21),r(d+f*4,c-.9,2,3,9,"ffabb4",h+24),r(d+f*3,c+6,2.3,2.3,2.6,"683c45",h+21),r(d+f*5,c+4,6,5,5,u,h);r(d,c+7.5,2,2,2,"f18e83",h+19)}for(const[d,c,h,u,f,g,v,m=0,p=0]of i){const _=Ys(v,n);if(t){if(v==="fffdf5")continue;if(v==="f4f0e8"){s(c,h,u+5,f+5,g+1,_,m);continue}if(ih.has(v)){s(c,h,u,f,g+1,_,m-.5),o(c+u*.25,h-f*.28,m+g+.4,4,"fff2dc"),o(c-u*.27,h+f*.26,m+g+.4,3,"ffedd4");continue}if(ex.has(v)){g>3?r(c,h,u+3,f,11,_,m):s(c,h,u,f,3,_,m+2);continue}if(v==="ba7350"){s(c,h,u,f,g+4,_,m-2),h===i.find(x=>x[6]==="81432f")?.[2]&&l(c+5,h,21);continue}if(v==="efe3cc"&&u>12&&o(c,h,m+29,4.2,"ff91b3"),v==="282828"&&m>10){a(c,h,83,108,.11,"cdc2b3",0);for(let x=0;x<12;x++){const b=x*Math.PI/6;a(c+37*Math.cos(b),h+48*Math.sin(b),23,23,.09,"cdc2b3",0)}a(c,h,68,90,.05,"d9c8b1",.11)}if(v==="b86d4e"||v==="a45b3d"||v==="a25d42"){s(c,h,u+1,f+1,g+3,_,m);continue}}else{if(v==="fffdf5"){s(c,h,u+1.4,f+1.4,2.6,_,m,!0);continue}if(v==="f4f0e8"&&m===0&&g>30){s(c,h,u+1,f+1,4,"b59771",0,!0);const x=u>f;for(const b of[-1,1]){const S=(Math.max(u,f)-5)/2*b;s(c+(x?S:0),h+(x?0:S),x?4:u+1.2,x?f+1.2:4,g,"d3b894",0,!0)}}if(v==="bcd9da"||v==="bfd6d8"){const x=Math.max(2,Math.round(u/13));for(let b=1;b<x;b++)s(c-u/2+u*b/x,h,1.25,f+.9,g,"c6af8c",m);for(let b=1;b<3;b++)s(c,h,u,f+.8,1.2,"c8ae8c",m+g*b/3)}if(v==="b9b3a7"){const x=u>f,b=Math.floor(Math.max(u,f)/6);for(let S=0;S<b;S++){const A=(S-(b-1)/2)*6;s(c+(x?A:0),h+(x?0:A),x?2:u+1,x?f+1:2,g,"d9c7ad",0,!0)}}if(ih.has(v))for(const x of[-1,1])for(const b of[5,8])s(c,h+x*(f/2-b),u,1.2,.35,"f9efdb",m+g);if(v==="ddb782"&&g===15&&(a(c,h,9,9,2,"84562d",g),a(c,h,11,11,9,"ffe7af",g+2),a(c,h,10,10,1,"c58d53",g+11)),v==="282828"&&m>10){s(c,h,88,121,.06,"52644c",0);for(const x of[-1,1]){s(c+x*21,h,40,115,.05,"c3c58f",.06);for(let b=-26;b<=26;b++)s(c+x*21,h+b*2.1,40,.36,.04,"a5ae74",.11)}}}e.push([d,c,h,u,f,g,_,m,p,!t&&nh.has(v)])}return e}const ds=374,hs=240,ah=Lo,rx=i=>new Vt("#"+i);function ax(i,t,e,n="classic"){const s=t.ceiling??135,r=i.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"low-power"});if(!r)return ox(i,t,e,n);const a=new dd({canvas:i,context:r,antialias:!0,alpha:!0});a.shadowMap.enabled=!0,a.shadowMap.type=vl,a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!0;const o=new $0;for(const st of new Set((t.glazing??[]).map(D=>D[5]))){const D=t.glazing.filter(pt=>pt[5]===st),J=D.map(([pt,j,T,y])=>new mn(T,y).translate(pt-ds,1.5+y/2,j-hs)),X=new ze({color:"#"+D[0][4],side:We,transparent:!0,opacity:st,depthWrite:!1});X.forceSinglePass=!0,o.add(new Jt(ko(J),X))}const l=new ro(-1,1,1,-1,1,4e3),d=new je(30,1,24,4e3);let c=d;const h=Fv(t,e),u=Bv(o,e,s),f=zv(o,e,s),g=qv(o,t,e),v=t.dock?Yv(o,t):{update(){},step(){},running:!1,setBricks(){}},m=e.filter(st=>st.track);let p="";const _=new $d(16774106,2.25);_.position.set(-340,720,420),_.castShadow=!0,Object.assign(_.shadow.camera,{left:-480,right:480,top:480,bottom:-480,near:120,far:1800}),_.shadow.mapSize.set(1024,1024),_.shadow.bias=-25e-5,_.shadow.normalBias=.45;const x=new yv(16775930,13290718,1.89);o.add(_,x);const b=new $d(15135743,.39);b.position.set(1,.6,-1),o.add(b);function S([st,D,J,X,pt,j,T,y=0,N=0,rt=!1],at){const Q=R==="classic"&&["ba7350","b86d4e","a45b3d","a25d42","e4cec8","f6eddf","e9ece7","d5b9b5","a7b7c8","f6eedf"].includes(T),dt=(at||Q)&&st==="b"&&Math.min(X,pt,j)>=2?sx(X,j,pt):st==="b"?new oe(X,j,pt):st==="c"?new ge(.5,.5,1,24).scale(X,j,pt):new na(.5,at?12:10,at?8:7).scale(X,j,pt);if(R==="wood"||R==="classic"){const Ct=dt.attributes.uv,ht=T==="e5dac8"||T==="dbceba"||T==="d3c0a5"||T==="dac8ae";if(!ht&&!rt&&!nh.has(T))Ct.array.fill(.02);else for(let zt=0;zt<Ct.count;zt++){const Ot=Ct.getX(zt),Dt=Ct.getY(zt);Ct.setXY(zt,X>=pt?Ot:Dt,ht?.61+.38*(X>=pt?Dt:Ot):.1+.44*(X>=pt?Dt:Ot))}}dt.rotateY(N),dt.translate(D-ds,y+j/2,J-hs);const xt=rx(R==="classic"?Ys(T):T),At=new Float32Array(dt.attributes.position.count*3);for(let Ct=0;Ct<At.length;Ct+=3)xt.toArray(At,Ct);return dt.setAttribute("color",new Pe(At,3)),dt}const A=new Ze,w={};o.add(A);const O=t.objects.slice(0,t.facadeCount??0),E=Lv(t.objects.slice(t.facadeCount??0)),M=Rv(t),L=s*.405;let k,U;const P=new Jt(new me,new ze({vertexColors:!0,roughness:.58}));h.shade(P.material,!0),P.castShadow=P.receiveShadow=!0,A.add(P);let R,F,H;function Y(st,D,J=!1){const X=R==="brick",pt=X?Qv(st,ds,hs):ko(st.map(j=>S(j,J)));return D?(D.geometry.dispose(),D.geometry=pt):(D=new Jt(pt,new ze({vertexColors:!0})),h.shade(D.material),D.castShadow=D.receiveShadow=!0,A.add(D)),D.material.map=R==="wood"||R==="classic"?F:null,D.material.roughness=X?.43:R==="clay"?1:.9,D.material.flatShading=X,D.material.needsUpdate=!0,D}const G=new Jt(new mn(3e3,3e3),new _v({opacity:.13}));G.position.y=-14.2,G.rotation.x=-Math.PI/2,G.receiveShadow=!0,o.add(G);function ot(st){if(R===st)return;R=st;const D=R==="brick",J=R==="clay",X=J||R==="wood";(R==="wood"||R==="classic")&&(F??(F=ix())),u.setColor(sh[R]),v.setBricks(D);const pt=[];for(const[T,[,,y]]of Object.entries(t.rooms)){if(D||X){w[T]=Y(D?Kv(T,y):nx(T,y,J),w[T]);continue}const N=[];for(const[rt,at,Q,wt]of y){N.push(["b",(rt+Q)/2,(at+wt)/2,Q-rt,wt-at,14,t.floorColors?.[T]??ah(T),-14]);const dt=["study","parents","master","kids"].includes(T)?9:31;for(let xt=at+dt;xt<wt;xt+=dt)pt.push(["b",(rt+Q)/2,xt,Q-rt,.35,.06,dt===9?"c8a98c":"d3c7b3"]);if(dt>9)for(let xt=rt+dt;xt<Q;xt+=dt)pt.push(["b",xt,(at+wt)/2,.35,wt-at,.06,"d3c7b3"])}w[T]=Y(N,w[T])}if(P.geometry.dispose(),P.geometry=kv(t.objects,R,t.mounts??{}),O.length){const T=D?Fo(O):X?Bo(O,J):O;if(k=Y(T,k,J),!U){M.apply(k.material,!1);const y=new ze({vertexColors:!0,transparent:!0,depthWrite:!1});h.shade(y),M.apply(y,!0),U=new Jt(k.geometry,y),U.receiveShadow=!0,U.renderOrder=3,A.add(U)}U.geometry=k.geometry,U.material.map=k.material.map,U.material.flatShading=D,U.material.needsUpdate=!0}const j=D?Jv(t.rooms).concat(Fo(E)):X?Bo(E,J):E.concat(pt);j.length&&(H=Y(j,H,J)),G.position.y=D?-16.2:-14.2,a.shadowMap.needsUpdate=!0}ot(n);let nt=1,lt=1,V=-.19,tt=1.085,ct=1,_t=0,q=0,ut=1;const Et=(st,D,J=10)=>{const X=new B(st-ds,J,D-hs).project(c);return[(X.x+1)*nt/2,(1-X.y)*lt/2]},mt=Tv();function Lt(st,D,J=0,X,pt,j,T,y,N,rt,at,Q,wt){if(nt=i.clientWidth,lt=i.clientHeight,!nt||!lt)return;const dt=Math.min(1.6,window.devicePixelRatio||1);(i.width!==Math.floor(nt*dt)||i.height!==Math.floor(lt*dt))&&(a.setPixelRatio(dt),a.setSize(nt,lt,!1));const xt=mt.update(at,Q,wt),At=mt.active?.bounds?xt:0;h.highlight(mt.active,At,J);const[Ct,ht,zt,Ot]=T.length===4?T:[0,T[0],T[1],T[2]],Dt=ht-Ct,kt=Ot-zt;h.paint(X,st,J,pt),u.update(pt),f(y,pt),g.update(y,st,X,J,At),v.update(rt,J);const{az:Rt,elevation:Bt}=N,Qt=[Rt,Bt,...m.map(ae=>pt[ae.id])].join("/");Qt!==p&&(p=Qt,_.position.setFromSphericalCoords(930,Xe.degToRad(90-Bt),Xe.degToRad(180-Rt)),a.shadowMap.needsUpdate=!0);for(const ae of Object.values(w))ae.material.color.setScalar(1);for(const ae of m){const Le=1-(pt[ae.id]??.5);w[ae.room].material.color.multiplyScalar(1-Le*(ae.sheer?.12:.36)*(1-J))}const de=Xe.clamp((42-Bt)/30,0,1);x.color.set(16775930).lerp(new Vt(11979519),J),_.color.set(16774106).lerp(new Vt(16764825),de).lerp(new Vt(10667519),J),x.intensity=1.89-1.35*J,_.intensity=2.25-2.07*J,b.intensity=.39-.24*J;const Gt=Math.abs(Math.sin(V)),bt=Math.abs(Math.cos(V)),{x:z,z:St,width:Mt,depth:It}=j,Ut=Math.max(100,nt-Ct-ht),ie=Math.max(100,lt-zt-Ot),te=.956*Math.min(Ut/(Mt*bt+It*Gt),ie/((It*bt+Mt*Gt)*Math.sin(tt)+(s+18)*Math.cos(tt)))*ct,le=Math.max(Mt,It)*1.86;if(tt>1.568)c=l,ut=te,Object.assign(c,{left:(Dt-nt)/te/2,right:(Dt+nt)/te/2,top:(lt+zt-Ot)/te/2,bottom:(zt-Ot-lt)/te/2});else{c=d;let ae=1/0,Le=-1/0,yi=1/0,vs=-1/0;for(const nr of[-Mt/2,Mt/2])for(const Mi of[-It/2,It/2])for(const ir of[-14-L,s-L]){const sr=nr*Math.sin(V)+Mi*Math.cos(V),la=le/(le-sr*Math.cos(tt)-ir*Math.sin(tt)),ca=(nr*Math.cos(V)-Mi*Math.sin(V))*la,da=(ir*Math.cos(tt)-sr*Math.sin(tt))*la;ae=Math.min(ae,ca),Le=Math.max(Le,ca),yi=Math.min(yi,da),vs=Math.max(vs,da)}const kn=.955*Math.min(Ut/(Le-ae),ie/(vs-yi))*ct;ut=kn,c.fov=Xe.radToDeg(2*Math.atan(lt/(2*le*kn))),c.setViewOffset(nt,lt,(Dt+(ae+Le)*kn)/2,(kt-(yi+vs)*kn)/2,nt,lt)}const we=z+_t,ne=St+q;c.position.set(le*Math.sin(V)*Math.cos(tt),le*Math.sin(tt)+L,le*Math.cos(V)*Math.cos(tt)),c.position.x+=we-ds,c.position.z+=ne-hs,c.lookAt(we-ds,L,ne-hs),c.updateProjectionMatrix(),c.updateMatrixWorld(),c=mt.apply(c,we,ne,L,V,tt,le,ut,nt,lt,[Ct,ht,zt,Ot]),u.face(c),M.select(st,c),M.solid(At),a.render(o,c)}function $(st,D){const J=new Sv;J.setFromCamera({x:2*st/nt-1,y:1-2*D/lt},c);const X=J.intersectObjects(Object.values(w),!1)[0];return Object.keys(w).find(pt=>w[pt]===X?.object)}return{draw:Lt,project:Et,pick:$,setTheme:ot,get focusing(){return mt.moving},get running(){return(g.running||v.running)&&nt>0&&lt>0},get zoom(){return mt.active?mt.zoom:ct},tick(st){g.step(st),v.step(st),a.render(o,c)},rotate:(st,D)=>{if(mt.active)return mt.rotate(st,D);V-=st*.005,tt=Xe.clamp(tt+D*.005,.64,1.569)},zoomBy:st=>{if(mt.active)return mt.zoomBy(st);ct=Xe.clamp(ct*st,.72,2.8)},panBy:(st,D)=>{if(mt.active)return;const J=1/Math.max(.25,ut),X=Math.sin(V),pt=Math.cos(V),j=Math.max(.45,Math.sin(tt));_t=Xe.clamp(_t-(st*pt+D*X/j)*J,-340,340),q=Xe.clamp(q-(-st*X+D*pt/j)*J,-240,240)},resetTransform:()=>{ct=1,_t=0,q=0},top:()=>{V=0,tt=1.569,ct=1,_t=0,q=0},reset:()=>{V=-.19,tt=1.085,ct=1,_t=0,q=0},dispose(){M.dispose(),U&&(A.remove(U),U.material.dispose()),o.traverse(st=>{st.geometry?.dispose(),st.material?.emissiveMap?.dispose(),st.material?.dispose()}),F?.dispose(),g.dispose(),v.dispose(),h.dispose(),_.shadow.dispose(),a.dispose()}}}function ox(i,t,e,n){const s=i.getContext("2d");let r;function a(g){n=g,r=n==="classic"?t.objects.map(v=>v.map((m,p)=>p===6?Ys(m):m)):n==="brick"?Fo(t.objects):Bo(t.objects,n==="clay").sort((v,m)=>(v[7]??0)+v[5]-(m[7]??0)-m[5])}a(n);let o=1,l=0,d=0,c=1,h=0,u=0;return{flat:!0,project:(g,v)=>[l+o*g,d+o*v],setTheme:a,get zoom(){return c},zoomBy:g=>{c=Math.max(.72,Math.min(2.8,c*g))},panBy:(g,v)=>{h=Math.max(-340,Math.min(340,h-g/Math.max(.25,o))),u=Math.max(-240,Math.min(240,u-v/Math.max(.25,o)))},resetTransform:()=>{c=1,h=0,u=0},reset:()=>{c=1,h=0,u=0},draw(g,v,m,p,_,x,b){const[S,A,w,O]=b.length===4?b:[0,b[0],b[1],b[2]],E=i.clientWidth,M=i.clientHeight;i.width=E*2,i.height=M*2,o=.93*Math.min(Math.max(100,E-S-A)/x.width,Math.max(100,M-w-O)/x.depth)*c,l=(E+S-A)/2-(x.x+h)*o,d=(M+w-O)/2-(x.z+u)*o,s.setTransform(2*o,0,0,2*o,2*l,2*d);for(const[L,[,,k]]of Object.entries(t.rooms)){const U=n==="brick"?eh(L):n==="classic"?t.floorColors?.[L]??ah(L):rh(L,n==="clay");s.fillStyle=g===L?"#a3c9ae":v.has(L)?"#ffe0a6":"#"+U;for(const[P,R,F,H]of k)s.fillRect(P,R,F-P,H-R)}if(n==="brick")tx(s,r);else for(const[L,k,U,P,R,F,H]of r)s.fillStyle="#"+H,s.beginPath(),L!=="b"?s.ellipse(k,U,P/2,R/2,0,0,Math.PI*2):n==="clay"&&s.roundRect?s.roundRect(k-P/2,U-R/2,P,R,Math.min(7,P/3,R/3)):s.rect(k-P/2,U-R/2,P,R),s.fill(),s.strokeStyle="#62563b40",s.lineWidth=.65,s.stroke();for(const L of e.filter(k=>k.track&&_[k.id]!=null)){const[k,U,P]=L.track,R=_[L.id];if(s.fillStyle=L.sheer?"#fffdf6":"#"+sh[n].toString(16).padStart(6,"0"),L.single==="left"){const F=L.corner?L.corner[2]:0,H=(P+F)*(1-.89*R),Y=Math.min(P,H),G=Math.max(0,H-P);s.fillRect(k-P/2,U-2,Y,5),L.corner&&G>.5&&s.fillRect(L.corner[0]-2,L.corner[1]+F/2-G,5,G)}else{const F=P*.5*(1-.89*R);s.fillRect(k-P/2,U-2,F,5),s.fillRect(k+P/2-F,U-2,F,5)}}},pick(g,v){return Object.keys(t.rooms).find(m=>t.rooms[m][2].some(([p,_,x,b])=>g>=p*o+l&&g<=x*o+l&&v>=_*o+d&&v<=b*o+d))},dispose(){}}}function lx(i,t,e){const n=(r,a,o)=>a>o?(a+o)/2:Math.max(a,Math.min(o,r));function s(r){r.x=n(r.x,t.left+r.w,t.right-r.w),r.y=n(r.y,t.top+r.h,t.bottom-r.h)}for(const r of i){const a=e.get(r.el);a&&(r.x+=a.dx*.86,r.y+=a.dy*.86),s(r)}for(let r=0;r<14;r++){let a=!1;for(let o=0;o<i.length;o++)for(let l=0;l<o;l++){const d=i[o],c=i[l];let h=d.x-c.x,u=d.y-c.y;const f=d.w+c.w,g=d.h+c.h;if(Math.abs(h)>=f-.25||Math.abs(u)>=g-.25)continue;if(Math.abs(h)+Math.abs(u)<.1){h=d.ox-c.ox||.5,u=d.oy-c.oy||.5;const m=Math.hypot(h,u);h/=m,u/=m}const v=(1/Math.max(Math.abs(h)/f,Math.abs(u)/g)-1)/2;d.x+=h*v,d.y+=u*v,c.x-=h*v,c.y-=u*v,s(d),s(c),a=!0}if(!a)break}for(const{el:r,x:a,y:o,ox:l,oy:d,w:c,h}of i)e.set(r,{dx:a-l,dy:o-d,ox:l,oy:d,w:c,h})}const us=6;function oh(i,t){return t.slice(0,us).map(e=>e.id)}function cx(i,t,e){try{const n=JSON.parse(localStorage.getItem(i)??"null");if(Array.isArray(n)){const s=e.map(a=>a.id),r=Array.from(new Set(n.filter(a=>s.includes(a))));if(r.length)return r.slice(0,us)}}catch{}return oh(t,e)}const zo=Ge,Qs=I`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v10 M6 5a9 9 0 1 0 12 0"/></svg>`,lh={quiet:"安静",balanced:"标准",turbo:"强力",max:"MAX",max_plus:"MAX+",custom:"AI省心",off:"关"},ch={off:"仅扫地",mild:"小水量",moderate:"中水量",intense:"大水量",custom:"AI省心"},dx={standard:"日常",deep:"精细",deep_plus:"深度+",custom:"AI省心"},hx={smart:"智能",light:"轻度",balanced:"均衡",max:"强力"},ux={charging:"充电完成",charging_problem:"充电异常",cleaning:"正在清扫",segment_cleaning:"选区清扫",zoned_cleaning:"划区清扫",returning_home:"正在回充",docking:"回充中",paused:"已暂停",idle:"待机",washing_the_mop:"清洗拖布",emptying_the_bin:"正在集尘",going_to_wash_the_mop:"前往洗拖布"},fx=["living","dining","kitchen","entry","hall","balcony","master","kids","parents","study","master-bath","guest-bath"],px=[{label:"智慧洗",dur:"AUTO",icon:"ai",color:"#2d7fd3",featured:!0,match:["本地智慧洗","智慧洗","智能云洗"]},{label:"速洗",dur:"快洗",icon:"bolt",color:"#259c72",featured:!0,match:["速洗/快速洗","快洗29","快洗39"]},{label:"单烘干",dur:"烘干",icon:"sun",color:"#d97c29",featured:!0,match:["单烘干","定时烘干"]},{label:"单脱水",dur:"脱水",icon:"spin",color:"#5b6ee1",featured:!0,match:["单脱水"]},{label:"智慧洗烘",dur:"洗+烘",icon:"sparkle",color:"#3085c3",match:["智慧洗烘","快洗快烘"]},{label:"混合",dur:"日常",icon:"shirt",color:"#3b8b88",match:["混合"]},{label:"棉麻",dur:"棉织",icon:"leaf",color:"#42945f",match:["棉麻"]},{label:"羽绒",dur:"蓬松",icon:"feather",color:"#6b7999",match:["羽绒"]},{label:"大件洗",dur:"床品",icon:"bed",color:"#8065b8",match:["大物/大件洗","床单/被罩"]},{label:"摇篮柔洗",dur:"柔洗",icon:"wind",color:"#c26797",match:["摇篮柔洗","轻柔/丝绸"]},{label:"空气洗",dur:"去味",icon:"oxygen",color:"#2f9fb0",match:["空气洗","超级空气洗"]},{label:"筒自洁",dur:"高温洁筒",icon:"shield",color:"#4e8474",match:["筒自洁"]}],mx=[{opt:"智能",label:"智能",dur:"92分",icon:"ai",color:"#2d7fd3",group:"local",featured:!0},{opt:"日常",label:"日常",dur:"115分",icon:"plate",color:"#3d7ea6",group:"local",featured:!0},{opt:"强力",label:"强力",dur:"169分",icon:"vortex",color:"#2868c7",group:"local",featured:!0},{opt:"节能",label:"节能",dur:"326分",icon:"leaf",color:"#399964",group:"local"},{opt:"单消毒",label:"单消毒",dur:"20分",icon:"shield",color:"#2c8f83",group:"local"},{opt:"超快",label:"超快",dur:"25分",icon:"bolt",color:"#249b76",group:"cloud",featured:!0},{opt:"鲜氧预存",label:"鲜氧预存",dur:"1天",icon:"oxygen",color:"#1c9ca8",group:"cloud",featured:!0},{opt:"温碟",label:"暖碟",dur:"30分",icon:"warm",color:"#d97b2b",group:"cloud"},{opt:"轻油",label:"轻油",dur:"59分",icon:"cup",color:"#a87446",group:"cloud"},{opt:"夜洗",label:"夜洗",dur:"199分",icon:"moon",color:"#6168bd",group:"cloud"},{opt:"玻璃",label:"玻璃",dur:"87分",icon:"glass",color:"#3b96c4",group:"cloud"},{opt:"微蒸汽",label:"微蒸汽",dur:"144分",icon:"steam",color:"#c27948",group:"cloud"},{opt:"火锅洗",label:"火锅洗",dur:"142分",icon:"flame",color:"#cf5640",group:"cloud"},{opt:"自清洁",label:"自清洁",dur:"50分",icon:"sparkle",color:"#4f8c78",group:"cloud"}],gx=[{opt:"取消分区洗",label:"整机洗"},{opt:"下层洗",label:"下层洗"},{opt:"上层洗",label:"上层洗"}];function tr(i){switch(i){case"ai":return I`<svg viewBox="0 0 24 24"><path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>`;case"plate":return I`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/></svg>`;case"vortex":return I`<svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 0 1 7.6 5.5"/><path d="M19.6 14.5A8 8 0 0 1 6.5 17.8"/><path d="M4.4 9.5A8 8 0 0 1 15 4.6"/><circle cx="12" cy="12" r="2.2"/></svg>`;case"bolt":return I`<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.8 1.6M9.5 3h5"/></svg>`;case"leaf":return I`<svg viewBox="0 0 24 24"><path d="M19 5c-7 0-12 4-12 11 0 1.4.3 2.5.8 3.2C14.5 19 19 14.5 19 5z"/><path d="M7 19c2-3 4.5-5.5 8-7.5"/></svg>`;case"shield":return I`<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3z"/><path d="M9.5 12.2l1.8 1.8 3.6-3.8"/></svg>`;case"oxygen":return I`<svg viewBox="0 0 24 24"><path d="M4 9.5c2-1.8 4-1.8 6 0s4 1.8 6 0 3.2-1.5 4 0"/><path d="M4 14.5c2-1.8 4-1.8 6 0s4 1.8 6 0 3.2-1.5 4 0"/><circle cx="8" cy="5.5" r="1.2"/><circle cx="16.5" cy="18.5" r="1.2"/></svg>`;case"warm":return I`<svg viewBox="0 0 24 24"><path d="M4 17h16M6 17a6 6 0 0 1 12 0"/><path d="M9 9.5c0-1.3 1-2 .5-3.2M12 8.5c0-1.3 1-2 .5-3.2M15 9.5c0-1.3 1-2 .5-3.2"/></svg>`;case"cup":return I`<svg viewBox="0 0 24 24"><path d="M5 10h10v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5z"/><path d="M15 11h2.2a2.3 2.3 0 0 1 0 4.6H15"/><path d="M8 6.5c0-1 .8-1.5.5-2.5M11.5 6.5c0-1 .8-1.5.5-2.5"/></svg>`;case"moon":return I`<svg viewBox="0 0 24 24"><path d="M18.5 14.5A7 7 0 0 1 9.5 5.5a7.2 7.2 0 1 0 9 9z"/></svg>`;case"glass":return I`<svg viewBox="0 0 24 24"><path d="M8 4h8l-1 6.5a3 3 0 0 1-6 0L8 4zM12 13.5V20M9 20h6"/></svg>`;case"steam":return I`<svg viewBox="0 0 24 24"><path d="M7 18h10a3.5 3.5 0 0 0 .5-6.95A5 5 0 0 0 7.7 9.5 3.8 3.8 0 0 0 7 18z"/><path d="M9.5 21v-1.2M12 21v-1.2M14.5 21v-1.2"/></svg>`;case"flame":return I`<svg viewBox="0 0 24 24"><path d="M12.5 3.5c.8 3-2.5 4.8-2.5 7.5a3.5 3.5 0 0 0 7 0c0-2-1-3.5-2-4.8 2.2 1.2 4 3.6 4 6.8a7 7 0 1 1-14 0c0-4 3-7 7.5-9.5z"/></svg>`;case"sun":return I`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/></svg>`;case"spin":return I`<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4.5h-4.5"/><circle cx="12" cy="12" r="2.5"/></svg>`;case"shirt":return I`<svg viewBox="0 0 24 24"><path d="M8 4l4 2.5L16 4l4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3z"/></svg>`;case"feather":return I`<svg viewBox="0 0 24 24"><path d="M19.5 4.5C15 5 9 9.5 6.5 16.5L4.5 19.5M6.5 16.5c4.5 0 9.5-3.5 13-12"/><path d="M9.5 13.5h4.5M12.5 10.5h3.5"/></svg>`;case"bed":return I`<svg viewBox="0 0 24 24"><path d="M4 18v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7M4 15h16M7 9V7a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 17 7v2"/></svg>`;case"wind":return I`<svg viewBox="0 0 24 24"><path d="M4 9h10.5a2.5 2.5 0 1 0-2.4-3.2M4 13.5h13.5a2.5 2.5 0 1 1-2.3 3.4M4 17.5h6.5"/></svg>`;default:return I`<svg viewBox="0 0 24 24"><path d="M12 4l1.5 4.5L18 10l-4.5 1.5L12 16l-1.5-4.5L6 10l4.5-1.5z"/><path d="M6 17l.8 2L9 19.8l-2.2.7L6 22.5l-.8-2L3 19.8l2.2-.8z"/></svg>`}}function dh(i){switch(i){case"auto_open":return I`<svg viewBox="0 0 24 24"><path d="M5 20V5a1 1 0 0 1 1-1h8l4 2v14H5z"/><path d="M14 4v16M9.5 12h1.2"/></svg>`;case"storage":return I`<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3z"/><path d="M12 8.5v4l2.5 1.5"/></svg>`;case"side_light":return I`<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="2"/><path d="M13 8h5M13 12h6M13 16h4"/></svg>`;case"anticrease":return I`<svg viewBox="0 0 24 24"><path d="M4 9c2-2 4-2 6 0s4 2 6 0 3-1.5 4 0"/><path d="M4 15c2-2 4-2 6 0s4 2 6 0 3-1.5 4 0"/></svg>`;default:return I`<svg viewBox="0 0 24 24"><path d="M4 16h16l-1.5-5.5A3.5 3.5 0 0 0 15.1 8H9"/><path d="M4 16v2h16v-2"/></svg>`}}function hh(i,t){return I`<div class="mi-hero-thumb" aria-hidden="true"><svg viewBox="0 0 42 44">
  <rect x="3" y="2" width="36" height="40" rx="6" fill=${t?"#1a2229":"#23272c"} stroke=${i?"#38a88a":"#454d55"} stroke-width="1.4"/>
  <rect x="6" y="5" width="30" height="4.5" rx="2" fill="#0d1115"/>
  <rect x="13" y="6.6" width="16" height="1.3" rx=".7" fill=${i?"#57d6b3":t?"#8cb8d6":"#525b63"}/>
  <line x1="6" y1="12" x2="36" y2="12" stroke="#303841" stroke-width="1"/>
  <rect x="16.5" y="34.5" width="9" height="1.4" rx=".7" fill="#8b96a0" opacity=".85"/>
 </svg></div>`}function uh(i,t){return I`<div class="mi-hero-thumb" aria-hidden="true"><svg viewBox="0 0 44 46">
  <rect x="3" y="2" width="38" height="42" rx="7" fill=${t?"#eef4f3":"#eceee9"} stroke=${i?"#38a88a":"#b8c2be"} stroke-width="1.4"/>
  <rect x="7" y="6" width="30" height="5" rx="2" fill="#232c33"/>
  <circle cx="32" cy="8.5" r="1.3" fill=${i?"#57d6b3":t?"#7bb9e8":"#6e7880"}/>
  <circle cx="22" cy="26" r="11.5" fill="#1e2730" stroke="#76848f" stroke-width="1.6"/>
  <circle cx="22" cy="26" r="8" fill=${i?"#2b6d8c":"#2d3741"}/>
  <g class=${i?"mi-drum-spin":""}>
   <path d="M16 26c2-2.2 4-2.2 6 0s4 2.2 6 0" fill="none" stroke=${i?"#8ae6cf":"#657582"} stroke-width="1.6" stroke-linecap="round"/>
  </g>
 </svg></div>`}function oa(i,t,e,n,s){if(!e||!ft(e))return;const r=e.attributes.options?.length?e.attributes.options:s,a=Math.max(0,Math.min(r.length-1,Math.round(n))),o=r[a];o==null||o===e.state||i.callAux(t,"select","select_option",{entity_id:t,option:o},l=>{l.state=o})}function vx(i,t){const e=i.aux,n=t.stateById(e.fridge_temp),s=t.stateById(e.freezer_temp),r=t.stateById(e.fridge_target),a=t.stateById(e.freezer_target),o=t.stateById(e.door)?.state==="on",l=t.offline||t.pending(i.id),d=r?.attributes.options?.length?r.attributes.options:["1","2","3","4","5","6","7","8","9"],c=a?.attributes.options?.length?a.attributes.options:["-24","-23","-22","-21","-20","-19","-18","-17","-16","-15","-14"],h=r?Math.max(0,d.indexOf(r.state)):0,u=a?Math.max(0,c.indexOf(a.state)):0,f=[0,Math.floor((d.length-1)/2),d.length-1].filter((m,p,_)=>_.indexOf(m)===p).map(m=>({value:m,label:d[m]+"°"})),g=[0,Math.floor((c.length-1)/2),c.length-1].filter((m,p,_)=>_.indexOf(m)===p).map(m=>({value:m,label:c[m]+"°"})),v=[{id:e.smart,name:"智能模式"},{id:e.quick_cool,name:"速冷"},{id:e.quick_freeze,name:"速冻"},{id:e.daypart,name:"分时用电"}];return I`
  ${o?I`<div class="mi-warn-bar">告警：冷藏室门未关闭，请及时检查！</div>`:Z}
  <div class="mi-fridge-grid">
   <div class="mi-fridge-zone cool ${o?"warn":""}">
    <span class="mi-badge">冷藏室 · 实测</span>
    <strong>${ft(n)?n.state:"—"}<span>℃</span></strong>
    <small>目标设定 ${ft(r)?r.state+"℃":"—"}</small>
   </div>
   <div class="mi-fridge-zone freeze">
    <span class="mi-badge">冷冻室 · 实测</span>
    <strong>${ft(s)?s.state:"—"}<span>℃</span></strong>
    <small>目标设定 ${ft(a)?a.state+"℃":"—"}</small>
   </div>
  </div>
  ${Ne({host:t,id:e.fridge_target,key:"ftemp",label:"冷藏目标温度",min:0,max:Math.max(0,d.length-1),step:1,value:h,format:m=>(d[Math.round(m)]??"—")+"℃",fill:"#3d9986",disabled:l||!ft(r)||t.pending(e.fridge_target),ticks:f,stepper:{decLabel:"冷藏降温",incLabel:"冷藏升温",onStep:m=>oa(t,e.fridge_target,r,h+m,d)},onCommit:m=>oa(t,e.fridge_target,r,m,d)})}
  ${Ne({host:t,id:e.freezer_target,key:"ztemp",label:"冷冻目标温度",min:0,max:Math.max(0,c.length-1),step:1,value:u,format:m=>(c[Math.round(m)]??"—")+"℃",fill:"#4b8ec7",disabled:l||!ft(a)||t.pending(e.freezer_target),ticks:g,stepper:{decLabel:"冷冻降温",incLabel:"冷冻升温",onStep:m=>oa(t,e.freezer_target,a,u+m,c)},onCommit:m=>oa(t,e.freezer_target,a,m,c)})}
  <div class="mi-sec">运行模式</div>
  <div class="mi-grid2">${v.map(m=>{const p=t.stateById(m.id),_=p?.state==="on",x=!ft(p)||t.offline||t.pending(m.id);return I`<button class="mi-pill ${_?"on":""}" aria-pressed=${_} ?disabled=${x}
    @click=${()=>t.callAux(m.id,"switch",_?"turn_off":"turn_on",{entity_id:m.id},b=>{b.state=_?"off":"on"})}>${m.name}</button>`})}</div>
 `}function fh(i){if(i<=0)return"";const t=new Date(Date.now()+i*6e4);return`预计 ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")} 结束`}function xx(i,t){const e=i.aux,n=t.allStates(),s=t.stateById(i.id),r=s?.state==="on",a=jn(i,n),o=Zn(i,n),l=t.stateById(e.mode),d=l?.state==="暂停",c=t.stateById(e.program)?.state,h=t.stateById(e.phase)?.state??"",u=t.stateById(e.temp)?.state,f=t.stateById(e.rinse)?.state,g=t.stateById(e.spin)?.state,v=t.stateById(e.weight)?.state,m=t.stateById(e.water)?.state,p=t.stateById(e.elec)?.state,_=t.stateById(e.detergent)?.state,x=t.stateById(e.softener)?.state,b=t.stateById(e.door_lock)?.state==="on",S=t.stateById(e.door_status)?.state==="on",A=t.stateById(e.dry_time)?.state,w=t.stateById(e.total_cycles)?.state,O=Pn(i,n),E=t.offline,M=String(Math.floor(o/60)).padStart(2,"0"),L=String(o%60).padStart(2,"0"),k=/烘/.test(h)?3:/脱/.test(h)?2:/漂/.test(h)?1:0,U=t.stateById(e.dry_level),P=["不加热","弱","中","强"],R=(U?.attributes.options?.length?U.attributes.options:P).filter(D=>D!=="性能"),F=[...P.filter(D=>R.includes(D)),...R.filter(D=>!P.includes(D))],H=t.stateById(e.target_program),Y=H?.attributes.options??[],G=px.map(D=>{const J=D.match.find(X=>Y.includes(X))??D.match[0];return{...D,opt:J,available:!Y.length||Y.includes(J)}}).filter(D=>D.available),ot=H?.state??"",nt=G.find(D=>D.opt===ot)??G.find(D=>D.label===c),lt=G.filter(D=>D.featured),V=nt&&!lt.includes(nt)?[nt,...lt.slice(0,3)]:lt.slice(0,4),tt=t.progOpen(i.id),ct=t.stateById(e.anticrease),_t=ct?.state==="on",q=t.stateById(e.permanent_press),ut=q?.state==="on",Et=i.id+":stop",mt=t.confirmKey===Et,Lt=()=>{if(!mt){t.armConfirm(Et);return}t.callAux(i.id,"switch","turn_off",{entity_id:i.id},D=>{D.state="off",n[e.running]&&(n[e.running].state="off")})},$=D=>{const J=G.find(X=>X.opt===D);t.callAux(e.target_program,"select","select_option",{entity_id:e.target_program,option:D},X=>{X.state=D,n[e.program]&&(n[e.program].state=J?.label??D)}),tt&&t.toggleProgOpen(i.id,!1)},st=[{id:e.anticrease,icon:"anticrease",name:"清新防皱",sub:"洗后间歇抖散通风，防异味褶皱",on:_t,ent:ct},{id:e.permanent_press,icon:"perm_press",name:"免熨烫",sub:"柔和脱水节奏，减少衣物折痕",on:ut,ent:q}].filter(D=>ft(D.ent)||t.demo);return I`
  ${O?I`<div class=${O.level==="urgent"?"mi-warn-bar":"mi-notice-bar"}>${O.level==="urgent"?"故障告警：":"耗材提醒："}${O.text}</div>`:Z}
  ${a?I`
   <div class="mi-hero mi-on mi-cool mi-running">
    ${uh(!d,!0)}
    <div class="mi-hero-meta">
     <span class="mi-badge">${c&&c!=="unavailable"?c:"洗护中"}${d?" · 已暂停":h&&!["待机","待机/未启动","未启动","unavailable","unknown"].includes(h)?" · "+h:""}</span>
     <strong>${o>0?`${M}:${L}`:h||"运行中"}</strong>
     <small>${d?"已暂停，点下方恢复或停止":fh(o)||"运行中"}</small>
    </div>
   </div>
   <div class="mi-stages">
    <div class="mi-stage ${k===0?"on":""}"><b>${u&&u!=="unavailable"?u+"°C":"—"}</b><span>洗涤</span></div>
    <div class="mi-stage ${k===1?"on":""}"><b>${f&&f!=="unavailable"?f+"次":"—"}</b><span>漂洗</span></div>
    <div class="mi-stage ${k>=2?"on":""}"><b>${g&&g!=="unavailable"?g+"转":"—"}</b><span>${k===3?"烘干":"脱水"}</span></div>
   </div>
   <div class="mi-grid2">
    <button class="mi-pill ${d?"":"on"}" ?disabled=${E||!ft(l)||t.pending(e.mode)}
     @click=${()=>t.callAux(e.mode,"select","select_option",{entity_id:e.mode,option:d?"启动":"暂停"},D=>{D.state=d?"启动":"暂停"})}>
     ${d?"继续洗衣":"暂停洗衣"}
    </button>
    <button class="mi-pill ${mt?"on warn":""}" ?disabled=${E||!ft(s)||t.pending(i.id)} @click=${Lt}>
     ${mt?"再点确认停止":"停止并关机"}
    </button>
   </div>
   <div class="mi-submeta">
    ${ft(U)?I`<span>烘干 ${U.state}</span>`:Z}
    ${A&&Number(A)>0?I`<span>定时 ${A}分</span>`:Z}
    ${_t?I`<span>清新防皱开</span>`:Z}
    ${ut?I`<span>免熨烫开</span>`:Z}
    ${v&&Number(v)>0?I`<span>${v}kg</span>`:Z}
    ${m&&Number(m)>0?I`<span>用水 ${m}L</span>`:Z}
    ${p&&Number(p)>0?I`<span>用电 ${p}kWh</span>`:Z}
    ${b?I`<span>筒门已锁</span>`:Z}
   </div>
   <div class="mi-hint-line">运行中已锁定程序与烘干档位，如需更换请先停止任务</div>
  `:I`
   <div class="mi-hero ${r?"mi-on mi-cool":""}">
    ${uh(!1,r)}
    <div class="mi-hero-meta">
     <span class="mi-badge">${r?"待机就绪":"已关机"} · ${S?"筒门已开":"筒门已关"}</span>
     <strong>${nt?.label||(c&&c!=="unavailable"?c:r?"待机":"关")}</strong>
     <small>洗烘一体机${r?" · 可直接启动":" · 点击右侧开机"}</small>
    </div>
    <button class="mi-power ${r?"on":""}" aria-label=${r?"关闭洗衣机":"开启洗衣机"} ?disabled=${E||!ft(s)||t.pending(i.id)}
     @click=${()=>t.callAux(i.id,"switch",r?"turn_off":"turn_on",{entity_id:i.id},D=>{D.state=r?"off":"on"})}>${Qs}</button>
   </div>
   ${r?I`<div class="mi-grid2">
    <button class="mi-primary-btn" ?disabled=${E||!ft(l)||t.pending(e.mode)}
     @click=${()=>t.callAux(e.mode,"select","select_option",{entity_id:e.mode,option:"启动"},D=>{D.state="启动",n[e.running]&&(n[e.running].state="on")})}>
     启动 ${nt?.label||(c&&c!=="unavailable"?c:"洗衣")}
    </button>
    <button class="mi-pill" ?disabled=${E||!ft(s)||t.pending(i.id)}
     @click=${()=>t.callAux(i.id,"switch","turn_off",{entity_id:i.id},D=>{D.state="off"})}>关机</button>
   </div>`:Z}
   ${G.length?I`<div class="mi-prog-card">
    <div class="mi-prog-head">
     <span>洗涤程序</span>
     ${G.length>V.length?I`<button class="mi-prog-more" type="button" aria-expanded=${tt} @click=${()=>t.toggleProgOpen(i.id)}>
      ${tt?"收起":`全部程序 (${G.length})`}${Nt(tt?"up":"down")}
     </button>`:Z}
    </div>
    <div class="mi-prog-strip cols4">${V.map(D=>{const J=ot===D.opt;return I`<button class="mi-pbtn ${J?"on":""}" style=${"--pc:"+D.color} aria-pressed=${J} ?disabled=${E||!ft(H)||t.pending(e.target_program)}
      @click=${()=>$(D.opt)}>
      <span class="mi-pico">${tr(D.icon)}</span><b>${D.label}</b><small>${D.dur}</small>
     </button>`})}</div>
    ${tt?I`<div class="mi-prog-drawer">
     <div class="mi-prog-grid">${G.map(D=>{const J=ot===D.opt;return I`<button class="mi-pitem ${J?"on":""}" style=${"--pc:"+D.color} aria-pressed=${J} ?disabled=${E||!ft(H)||t.pending(e.target_program)}
       @click=${()=>$(D.opt)}>
       <span class="mi-pico">${tr(D.icon)}</span>
       <div class="mi-pitem-txt"><b>${D.label}</b><small>${D.dur}</small></div>
      </button>`})}</div>
    </div>`:Z}
   </div>`:Z}
   ${F.length?I`<div class="mi-seg-wrap">
    <div class="mi-seg-lbl"><span>烘干强度</span><small>启动前设定</small></div>
    <div class="mi-seg">${F.map(D=>I`<button class=${U?.state===D?"on":""} aria-pressed=${U?.state===D} ?disabled=${E||!ft(U)||t.pending(e.dry_level)}
     @click=${()=>t.callAux(e.dry_level,"select","select_option",{entity_id:e.dry_level,option:D},J=>{J.state=D})}>${D}</button>`)}</div>
   </div>`:Z}
   ${st.length?I`<div class="mi-tog-list">${st.map(D=>I`
    <button class="mi-tog-row ${D.on?"on":""}" role="switch" aria-checked=${D.on} ?disabled=${E||!ft(D.ent)||t.pending(D.id)}
     @click=${()=>t.callAux(D.id,"switch",D.on?"turn_off":"turn_on",{entity_id:D.id},J=>{J.state=D.on?"off":"on"})}>
     <span class="mi-tog-ico">${dh(D.icon)}</span>
     <div class="mi-tog-txt"><b>${D.name}</b><small>${D.sub}</small></div>
     <span class="mi-switch" aria-hidden="true"></span>
    </button>
   `)}</div>`:Z}
   <div class="mi-submeta">
    ${u&&u!=="unavailable"?I`<span>水温 ${u}°C</span>`:Z}
    ${f&&f!=="unavailable"?I`<span>漂洗 ${f}次</span>`:Z}
    ${g&&g!=="unavailable"?I`<span>脱水 ${g}转</span>`:Z}
    ${A&&Number(A)>0?I`<span>烘干 ${A}分</span>`:Z}
    ${w&&Number(w)>0?I`<span>累计 ${w}次</span>`:Z}
   </div>
  `}
  ${_&&x&&(_!=="未知"||x!=="未知")?I`<div class="mi-dosing">
   <span class="mi-chip ${_==="无"?"warn":"ok"}">洗衣液 · ${_==="有"?"充足":_==="无"?"不足":_}</span>
   <span class="mi-chip ${x==="无"?"warn":"ok"}">柔顺剂 · ${x==="有"?"充足":x==="无"?"不足":x}</span>
  </div>`:Z}
 `}function bx(i,t){const e=i.aux,n=t.allStates(),s=t.stateById(i.id),r=s?.state==="on",a=Kn(i,n),o=Jn(i,n),l=t.stateById(e.mode),d=l?.state==="暂停",c=t.stateById(e.prog_sel),h=t.stateById(e.program)?.state??c?.state,u=c?.state??h??"",f=t.stateById(e.phase)?.state??"",g=t.stateById(e.temp)?.state,v=t.stateById(e.uv)?.state==="on",m=t.stateById(e.hot_dry)?.state,p=t.stateById(e.door_closed)?.state!=="off",_=t.stateById(e.salt_lack)?.state==="on",x=t.stateById(e.rinse_lack)?.state==="on",b=t.stateById(e.detergent)?.state,S=t.stateById(e.water)?.state,A=t.stateById(e.elec)?.state,w=t.stateById(e.total_water)?.state,O=t.stateById(e.total_elec)?.state,E=t.stateById(e.pump_rpm)?.state,M=t.stateById(e.buzzer_muted)?.state==="on",L=t.stateById(e.store_days)?.state,k=Pn(i,n),U=t.offline,P=String(Math.floor(o/60)).padStart(2,"0"),R=String(o%60).padStart(2,"0"),F=c?.attributes.options??[],H=mx.filter(y=>!F.length||F.includes(y.opt)),Y=H.find(y=>y.opt===u),G=H.filter(y=>y.featured),ot=Y&&!G.includes(Y)?[Y,...G.slice(0,4)]:G.slice(0,5),nt=H.filter(y=>y.group==="local"),lt=H.filter(y=>y.group==="cloud"),V=t.progOpen(i.id),tt=t.stateById(e.partition_sel),ct=tt?.attributes.options??[],_t=tt?.state==="下层洗"?"下层洗":tt?.state==="上层洗"?"上层洗":"整机洗",q=t.stateById(e.auto_open),ut=q?.state==="on",Et=t.stateById(e.storage),mt=Et?.state==="on",Lt=t.stateById(e.side_light),$=Lt?.state==="on",st=/干燥|消毒|智存|杀菌|新风|鲜氧/.test(f)?2:/漂洗|除泡沫/.test(f)?1:0,D=i.id+":stop",J=t.confirmKey===D,X=()=>{if(!J){t.armConfirm(D);return}t.callAux(i.id,"switch","turn_off",{entity_id:i.id},y=>{y.state="off",n[e.running]&&(n[e.running].state="off")})},pt=y=>{t.callAux(e.prog_sel,"select","select_option",{entity_id:e.prog_sel,option:y},N=>{N.state=y,n[e.program]&&(n[e.program].state=y)}),V&&t.toggleProgOpen(i.id,!1)},j=L&&Number(L)>0?`洗后自动换气抑菌 · 设定 ${L} 天`:"洗后自动换气抑菌（默认 1 天）",T=[{id:e.auto_open,icon:"auto_open",name:"自动开门速干",sub:"干燥阶段自动弹门排湿",on:ut,ent:q},{id:e.storage,icon:"storage",name:"智存保管",sub:j,on:mt,ent:Et},{id:e.side_light,icon:"side_light",name:"门侧氛围灯",sub:"开关门与运行侧灯提示",on:$,ent:Lt}];return I`
  ${k?I`<div class=${k.level==="urgent"?"mi-warn-bar":"mi-notice-bar"}>${k.level==="urgent"?"提示告警：":"耗材提醒："}${k.text}</div>`:Z}
  ${a?I`
   <div class="mi-hero mi-on mi-cool mi-running">
    ${hh(!d,!0)}
    <div class="mi-hero-meta">
     <span class="mi-badge">${Y?.label||(h&&h!=="unavailable"?h:"洗碗中")}${d?" · 已暂停":f&&!["待机","未启动","unavailable","unknown"].includes(f)?" · "+f:" · 洗涤中"}</span>
     <strong>${o>0?`${P}:${R}`:f||"运行中"}</strong>
     <small>${d?"已暂停，可开门添碗或点击继续":fh(o)||"洗碗机 运行中"}</small>
    </div>
   </div>
   <div class="mi-stages">
    <div class="mi-stage ${st===0?"on":""}"><b>${g&&g!=="unavailable"?g+"°C":"—"}</b><span>洗涤中</span></div>
    <div class="mi-stage ${st===1?"on":""}"><b>${v?"UV开":"漂洗"}</b><span>漂洗中</span></div>
    <div class="mi-stage ${st===2?"on":""}"><b>${m&&m!=="unavailable"&&m!=="关"?m:"干燥"}</b><span>干燥中</span></div>
   </div>
   <div class="mi-grid2">
    <button class="mi-pill ${d?"":"on"}" ?disabled=${U||!ft(l)||t.pending(e.mode)}
     @click=${()=>t.callAux(e.mode,"select","select_option",{entity_id:e.mode,option:d?"启动":"暂停"},y=>{y.state=d?"启动":"暂停"})}>
     ${d?"继续洗碗":"暂停洗碗"}
    </button>
    <button class="mi-pill ${J?"on warn":""}" ?disabled=${U||!ft(s)||t.pending(i.id)} @click=${X}>
     ${J?"再点确认停止":"停止并关机"}
    </button>
   </div>
   <div class="mi-submeta">
    <span>${_t}</span>
    <span>自动开门 ${ut?"开":"关"}</span>
    <span>智存 ${mt?L&&Number(L)>0?L+"天":"开":"关"}</span>
    <span>蜂鸣音 ${M?"静音":"开"}</span>
    ${E&&Number(E)>0?I`<span>水泵 ${Math.round(Number(E))}转</span>`:Z}
    ${S&&Number(S)>0?I`<span>用水 ${S}L</span>`:Z}
    ${A&&Number(A)>0?I`<span>用电 ${A}kWh</span>`:Z}
   </div>
   <div class="mi-dosing">
    <span class="mi-chip ${_?"warn":"ok"}">专用盐 · ${_?"不足":"充足"}</span>
    <span class="mi-chip ${x?"warn":"ok"}">漂洗剂 · ${x?"不足":"充足"}</span>
    ${b&&!["unknown","unavailable"].includes(b)?I`<span class="mi-chip ${b==="无"?"warn":"ok"}">洗涤剂 · ${b==="有"?"充足":b==="无"?"不足":b}</span>`:Z}
   </div>
   <div class="mi-hint-line">洗涤进行中已锁定程序与功能选项，避免与主板状态冲突</div>
  `:I`
   <div class="mi-hero ${r?"mi-on mi-cool":""}">
    ${hh(!1,r)}
    <div class="mi-hero-meta">
     <span class="mi-badge">${r?"待机就绪":"已关机"} · ${p?"已关门":"机门未关"}</span>
     <strong>${Y?.label||(h&&h!=="unavailable"?h:r?"待机":"关")}</strong>
     <small>洗碗机 · ${Y?`预计 ${Y.dur}`:"旗舰洗碗机"}</small>
    </div>
    <button class="mi-power ${r?"on":""}" aria-label=${r?"关闭洗碗机":"开启洗碗机"} ?disabled=${U||!ft(s)||t.pending(i.id)}
     @click=${()=>t.callAux(i.id,"switch",r?"turn_off":"turn_on",{entity_id:i.id},y=>{y.state=r?"off":"on"})}>${Qs}</button>
   </div>
   ${r?I`<div class="mi-grid2">
    <button class="mi-primary-btn" ?disabled=${U||!p||!ft(l)||t.pending(e.mode)}
     @click=${()=>t.callAux(e.mode,"select","select_option",{entity_id:e.mode,option:"启动"},y=>{y.state="启动",n[e.running]&&(n[e.running].state="on")})}>
     ${p?`启动 ${Y?.label||(h&&h!=="unavailable"?h:"洗涤")}`:"请先关闭机门"}
    </button>
    <button class="mi-pill" ?disabled=${U||!ft(s)||t.pending(i.id)}
     @click=${()=>t.callAux(i.id,"switch","turn_off",{entity_id:i.id},y=>{y.state="off"})}>关机</button>
   </div>`:Z}
   ${H.length?I`<div class="mi-prog-card">
    <div class="mi-prog-head">
     <span>程序</span>
     <button class="mi-prog-more" type="button" aria-expanded=${V} @click=${()=>t.toggleProgOpen(i.id)}>
      ${V?"收起":`全部程序 (${H.length})`}${Nt(V?"up":"down")}
     </button>
    </div>
    <div class="mi-prog-strip">${ot.map(y=>{const N=u===y.opt;return I`<button class="mi-pbtn ${N?"on":""}" style=${"--pc:"+y.color} aria-pressed=${N} ?disabled=${U||!ft(c)||t.pending(e.prog_sel)}
      @click=${()=>pt(y.opt)}>
      <span class="mi-pico">${tr(y.icon)}</span><b>${y.label}</b><small>${y.dur}</small>
     </button>`})}</div>
    ${V?I`<div class="mi-prog-drawer">
     <div class="mi-prog-group-lbl">本机程序</div>
     <div class="mi-prog-grid">${nt.map(y=>{const N=u===y.opt;return I`<button class="mi-pitem ${N?"on":""}" style=${"--pc:"+y.color} aria-pressed=${N} ?disabled=${U||!ft(c)||t.pending(e.prog_sel)}
       @click=${()=>pt(y.opt)}>
       <span class="mi-pico">${tr(y.icon)}</span>
       <div class="mi-pitem-txt"><b>${y.label}</b><small>${y.dur}</small></div>
      </button>`})}</div>
     <div class="mi-prog-group-lbl">存管暖碟 & 云智洗</div>
     <div class="mi-prog-grid">${lt.map(y=>{const N=u===y.opt;return I`<button class="mi-pitem ${N?"on":""}" style=${"--pc:"+y.color} aria-pressed=${N} ?disabled=${U||!ft(c)||t.pending(e.prog_sel)}
       @click=${()=>pt(y.opt)}>
       <span class="mi-pico">${tr(y.icon)}</span>
       <div class="mi-pitem-txt"><b>${y.label}</b><small>${y.dur}</small></div>
      </button>`})}</div>
    </div>`:Z}
   </div>`:Z}
   ${tt&&(!ct.length||ct.length>1)?I`<div class="mi-seg-wrap">
    <div class="mi-seg-lbl"><span>分区洗</span><small>${_t}</small></div>
    <div class="mi-seg">${gx.filter(y=>!ct.length||ct.includes(y.opt)).map(y=>I`<button class=${tt.state===y.opt?"on":""} aria-pressed=${tt.state===y.opt} ?disabled=${U||!ft(tt)||t.pending(e.partition_sel)}
     @click=${()=>t.callAux(e.partition_sel,"select","select_option",{entity_id:e.partition_sel,option:y.opt},N=>{N.state=y.opt})}>${y.label}</button>`)}</div>
   </div>`:Z}
   <div class="mi-tog-list">${T.map(y=>I`
    <button class="mi-tog-row ${y.on?"on":""}" role="switch" aria-checked=${y.on} ?disabled=${U||!ft(y.ent)||t.pending(y.id)}
     @click=${()=>t.callAux(y.id,"switch",y.on?"turn_off":"turn_on",{entity_id:y.id},N=>{N.state=y.on?"off":"on"})}>
     <span class="mi-tog-ico">${dh(y.icon)}</span>
     <div class="mi-tog-txt"><b>${y.name}</b><small>${y.sub}</small></div>
     <span class="mi-switch" aria-hidden="true"></span>
    </button>
   `)}</div>
   <div class="mi-submeta">
    ${g&&g!=="unavailable"?I`<span>水温 ${g}°C</span>`:Z}
    <span>UV ${v?"开":"关"}</span>
    <span>热风 ${m&&m!=="unavailable"?m:"关"}</span>
    ${S&&Number(S)>0?I`<span>上次 ${S}L</span>`:Z}
    ${A&&Number(A)>0?I`<span>${A}kWh</span>`:Z}
    ${w&&Number(w)>Number(S||0)?I`<span>累计 ${w}L</span>`:Z}
    ${O&&Number(O)>Number(A||0)?I`<span>${O}kWh</span>`:Z}
   </div>
   <div class="mi-dosing">
    <span class="mi-chip ${_?"warn":"ok"}">专用盐 · ${_?"不足":"充足"}</span>
    <span class="mi-chip ${x?"warn":"ok"}">漂洗剂 · ${x?"不足":"充足"}</span>
    ${b&&!["unknown","unavailable"].includes(b)?I`<span class="mi-chip ${b==="无"?"warn":"ok"}">洗涤剂 · ${b==="有"?"充足":b==="无"?"不足":b}</span>`:Z}
   </div>
  `}
 `}function _x(i,t){const e=i.aux,n=t.allStates(),s=t.stateById(i.id),r=t.stateById(e.status)?.state??s?.state??"",a=t.stateById(e.cleaning)?.state==="on"||s?.state==="cleaning",o=t.stateById(e.drying)?.state==="on",l=t.stateById(e.battery)?.state,d=Wd(t.stateById(e.room)?.state,t.roomNames()),c=t.stateById(e.area)?.state,h=t.stateById(e.time)?.state,u=t.stateById(e.progress)?.state,f=t.stateById(e.water_short)?.state==="on",g=t.stateById(e.error)?.state,v=t.stateById(e.dock_error)?.state,m=f?"基座缺水，请及时加水":g&&!["none","ok","unavailable","unknown"].includes(g)?"机器异常："+g:v&&!["ok","none","unavailable","unknown"].includes(v)?"基座异常："+v:"",p=t.offline||!ft(s),x=t.stateById(e.map)?.attributes.entity_picture,b=x?x+(x.includes("?")?"&":"?")+"_t="+t.cameraBust:"",S=t.roborockSegments(),A=t.selectedRooms(),w=t.activeCleanRooms(),O=(s?.attributes.fan_speed_list??["quiet","balanced","turbo","max","custom"]).filter(q=>q!=="off"&&q!=="max_plus"),E=["quiet","balanced","turbo","max"].filter(q=>O.includes(q)),M=O.includes("custom"),L=s?.attributes.fan_speed??"balanced",k=L==="custom",U=Math.max(0,E.indexOf(L)),P=t.stateById(e.mop_intensity),R=P?.attributes.options??[],F=["off","mild","moderate","intense"].filter(q=>R.includes(q)),H=R.includes("custom"),Y=P?.state??"moderate",G=Y==="custom",ot=Math.max(0,F.indexOf(Y)),nt=t.stateById(e.mop_mode),lt=t.stateById(e.empty_mode),V=[{name:"主刷",id:e.main_brush,max:300},{name:"边刷",id:e.side_brush,max:200},{name:"滤网",id:e.filter,max:150},{name:"传感器",id:e.sensor,max:30},{name:"基座滤网",id:e.dock_strainer,max:150}],tt=()=>{a?t.callAux(i.id,"vacuum","pause",{entity_id:i.id},q=>{q.state="paused",n[e.cleaning]&&(n[e.cleaning].state="off"),n[e.status]&&(n[e.status].state="paused")}):(t.setActiveCleanRooms([]),t.callAux(i.id,"vacuum","start",{entity_id:i.id},q=>{q.state="cleaning",n[e.cleaning]&&(n[e.cleaning].state="on"),n[e.charging]&&(n[e.charging].state="off"),n[e.status]&&(n[e.status].state="cleaning")}))},ct=q=>{const ut=q.map(Et=>S[Et]).filter(Et=>typeof Et=="number");ut.length&&(t.setActiveCleanRooms([...q]),t.callAux(i.id,"vacuum","send_command",{entity_id:i.id,command:"app_segment_clean",params:ut},Et=>{Et.state="cleaning",n[e.cleaning]&&(n[e.cleaning].state="on"),n[e.charging]&&(n[e.charging].state="off"),n[e.status]&&(n[e.status].state="segment_cleaning"),n[e.room]&&(n[e.room].state=t.roomName(q[0])),t.clearSelectedRooms()}))},_t=a&&w.length?`当前任务：清扫 ${w.map(q=>t.roomName(q)).join("、")}`:a?`当前任务：全屋清扫${d?" · "+d:""}`:"";return I`
  ${m?I`<div class="mi-warn-bar">${m}</div>`:Z}
  <div class="mi-hero ${a?"mi-on mi-cool":""}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${o?"拖把烘干中":ux[r]??(a?"正在清扫":"已回充")}${d?" · "+d:""}</span>
    <strong>${l&&l!=="unavailable"?Math.round(Number(l))+"%":"—"}</strong>
    <small>${_t||`${c&&c!=="unavailable"?Math.round(Number(c))+"m²":""}${h&&h!=="unavailable"?" · "+Math.round(Number(h))+"分钟":""}`}</small>
    ${a&&u&&Number(u)>0?I`<small>进度 ${u}%${c&&c!=="unavailable"?" · "+Math.round(Number(c))+"m²":""}</small>`:Z}
   </div>
   <button class="mi-hero-cta ${a?"on":""}" aria-label=${a?"暂停清扫":"全屋清扫"} ?disabled=${p||t.pending(i.id)}
    @click=${tt}>
    ${a?I`<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg><span>暂停</span>`:I`<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span>全屋清扫</span>`}
   </button>
  </div>

  ${A.length?I`<div class="mi-vac-sticky">
   <button class="mi-primary-btn" ?disabled=${p} @click=${()=>ct(A)}>
    清扫 ${A.map(q=>t.roomName(q)).join("、")} (${A.length})
   </button>
   <button class="mi-mini-pill" type="button" @click=${()=>t.clearSelectedRooms()}>清空</button>
  </div>`:Z}

  <div class="mi-grid2 mi-actions">
   <button class="mi-tile" ?disabled=${p}
    @click=${()=>{t.setActiveCleanRooms([]),t.callAux(i.id,"vacuum","return_to_base",{entity_id:i.id},q=>{q.state="returning",n[e.cleaning]&&(n[e.cleaning].state="off"),n[e.status]&&(n[e.status].state="returning_home")})}}>${Nt("home-import-outline")}<span>回充</span></button>
   <button class="mi-tile" ?disabled=${p}
    @click=${()=>t.callAux(i.id,"vacuum","locate",{entity_id:i.id},void 0,{fireAndForget:!0})}>
    ${Nt("map-marker-radius")}<span>找机器</span></button>
  </div>

  <div class="mi-map-card ${t.mapZoom?"zoomed":""}">
   <div class="mi-slider-head"><span>清扫区域 · 实时地图</span><button class="mi-mini-btn" @click=${()=>t.toggleMapZoom()}>${t.mapZoom?"收起":"放大"}</button></div>
   ${b&&!t.demo?I`<img class="mi-map-img" src=${b} alt="石头实时地图" @click=${()=>t.toggleMapZoom()}>`:I`<div class="mi-map-empty">${t.demo?"模拟轨迹显示在户型上":"未取得地图图像"}</div>`}
  </div>
  <div class="mi-grid2">
   <button class="mi-pill ${t.showVacTrail?"on":""}" aria-pressed=${t.showVacTrail} @click=${()=>t.toggleVacTrail()}>
    ${t.showVacTrail?"全屋常显轨迹 · 开":"全屋常显轨迹 · 关"}</button>
   <button class="mi-pill" ?disabled=${t.offline||t.demo||!i.mapTransform} @click=${()=>t.refreshVacPath()}>刷新实时位置</button>
  </div>

  <div class="mi-sec">一键场景（沿用 AI 省心策略）</div>
  <div class="mi-grid2">
   <button class="mi-tile" ?disabled=${p} @click=${()=>ct(["dining","kitchen"])}>
    <span>饭后清洁</span><small>餐厅 + 厨房</small></button>
   <button class="mi-tile" ?disabled=${p} @click=${()=>ct(["living","dining","kitchen","entry","hall"])}>
    <span>公区快扫</span><small>客餐厨 + 玄关过道</small></button>
  </div>

  <div class="mi-sec">按房间选区清扫</div>
  <div class="mi-room-chips">${fx.filter(q=>S[q]!=null).map(q=>{const ut=A.includes(q);return I`<button class="mi-pill ${ut?"on":""}" aria-pressed=${ut} ?disabled=${p} @click=${()=>t.toggleSelectRoom(q)}>${t.roomName(q)}</button>`})}</div>
  ${A.length?Z:I`<div class="mi-hint-line">点选上方房间后，顶部将固定显示「清扫所选房间」按钮</div>`}

  ${E.length?I`
   <div class="mi-sec-row">
    <div class="mi-sec">吸力档位</div>
    ${M?I`<button class="mi-mini-pill ${k?"on":""}" aria-pressed=${k} ?disabled=${p}
     @click=${()=>t.callAux(i.id,"vacuum","set_fan_speed",{entity_id:i.id,fan_speed:"custom"},q=>{q.attributes.fan_speed="custom"})}>AI省心</button>`:Z}
   </div>
   ${Ne({host:t,id:i.id,key:"vfan",label:k?"当前 AI省心（拖动切手动档）":"吸力强度",min:0,max:E.length-1,step:1,value:U,format:q=>k&&t.dragVal(i.id,"vfan")===void 0?"AI省心":lh[E[Math.round(q)]]??E[Math.round(q)],fill:"#3d9986",disabled:p,ticks:E.map((q,ut)=>({value:ut,label:lh[q]??q})),onCommit:q=>{const ut=E[Math.round(q)];ut&&t.callAux(i.id,"vacuum","set_fan_speed",{entity_id:i.id,fan_speed:ut},Et=>{Et.attributes.fan_speed=ut})}})}
  `:Z}

  ${F.length&&P?I`
   <div class="mi-sec-row">
    <div class="mi-sec">拖地水量</div>
    ${H?I`<button class="mi-mini-pill ${G?"on":""}" aria-pressed=${G} ?disabled=${p||t.pending(e.mop_intensity)}
     @click=${()=>t.callAux(e.mop_intensity,"select","select_option",{entity_id:e.mop_intensity,option:"custom"},q=>{q.state="custom"})}>AI省心</button>`:Z}
   </div>
   ${Ne({host:t,id:e.mop_intensity,key:"vmop",label:G?"当前 AI省心（拖动切手动档）":"出水量",min:0,max:F.length-1,step:1,value:ot,format:q=>G&&t.dragVal(e.mop_intensity,"vmop")===void 0?"AI省心":ch[F[Math.round(q)]]??F[Math.round(q)],fill:"#4b8ec7",disabled:p||t.pending(e.mop_intensity),ticks:F.map((q,ut)=>({value:ut,label:(ch[q]??q).replace("水量","")})),onCommit:q=>{const ut=F[Math.round(q)];ut&&t.callAux(e.mop_intensity,"select","select_option",{entity_id:e.mop_intensity,option:ut},Et=>{Et.state=ut})}})}
  `:Z}

  ${nt?.attributes.options?.length?I`<div class="mi-subsec">路线偏好</div>
   <div class="mi-grid4">${nt.attributes.options.map(q=>I`<button class="mi-pill ${nt.state===q?"on":""}" aria-pressed=${nt.state===q} ?disabled=${p||t.pending(e.mop_mode)}
    @click=${()=>t.callAux(e.mop_mode,"select","select_option",{entity_id:e.mop_mode,option:q},ut=>{ut.state=q})}>${dx[q]??q}</button>`)}</div>`:Z}
  ${lt?.attributes.options?.length?I`<div class="mi-subsec">基座集尘</div>
   <div class="mi-grid4">${lt.attributes.options.filter(q=>q!=="unknown").map(q=>I`<button class="mi-pill ${lt.state===q?"on":""}" aria-pressed=${lt.state===q} ?disabled=${p||t.pending(e.empty_mode)}
    @click=${()=>t.callAux(e.empty_mode,"select","select_option",{entity_id:e.empty_mode,option:q},ut=>{ut.state=q})}>${hx[q]??q}</button>`)}</div>`:Z}

  <div class="mi-sec">耗材余量</div>
  <div class="mi-consumables">${V.map(q=>{const ut=Number(t.stateById(q.id)?.state);if(!Number.isFinite(ut))return Z;const Et=Math.max(0,Math.min(100,Math.round(ut/q.max*100))),mt=ut<=0,Lt=ut>0&&ut<=12;return I`<div class="mi-cons-row">
    <span>${q.name}</span>
    <div class="mi-cons-bar"><i class=${mt?"warn":Lt?"low":""} style=${"width:"+Et+"%"}></i></div>
    <small class=${mt?"warn":""}>${mt?"已到期":Math.round(ut)+"h"}</small>
   </div>`})}</div>
 `}const fs=new Map;function yx(i,t){const e=i.aux,n=t.stateById(i.id),s=!ft(n)||t.offline||t.pending(i.id),r=He(n),a=r!=null,o=a?Math.round(r*100):50,l=t.dragVal(i.id,"airer"),d=l??o,c=l!==void 0,h=n?.attributes["airer.status"],u=!a&&!c?"高度未知":h===1?"正在上升":h===2?"正在下降":h===0||d===100?"上限位 · 已升至最高":h===4||d===0?"下限位 · 已降至最低":"悬停中",f=Math.round((1-d/100)*70),g=t.stateById(e.light),v=g?.state==="on",m=!ft(g)||t.offline||t.pending(e.light),p=Math.round(ls(g)*100),_=t.stateById(e.alarm),x=_?.state==="on",b=!ft(_)||t.offline||t.pending(e.alarm),S=k=>t.callAux(i.id,"cover","set_cover_position",{entity_id:i.id,position:k},U=>{U.attributes.current_position=k,U.state=k>=98?"closed":"open",U.attributes["airer.status"]=k>=98?0:k<=2?4:3}),A=(k,U)=>{const P=Math.max(0,Math.min(1,1-(k-U-26)/70));return Math.round(P*100)},w=k=>{if(s||!k.isPrimary)return;k.stopPropagation();const U=k.currentTarget,P=U.closest(".mi-airer-stage");if(!P)return;U.setPointerCapture(k.pointerId);const R=P.getBoundingClientRect().top,F=A(k.clientY,R);fs.set(i.id,{pointerId:k.pointerId,stageTop:R,curPct:F,dirty:!0}),t.setDrag(i.id,"airer",F,{preview3d:F/100,entityIds:[i.id]})},O=k=>{const U=fs.get(i.id);if(!U||U.pointerId!==k.pointerId)return;const P=A(k.clientY,U.stageTop);U.curPct=P,U.dirty=!0,t.setDrag(i.id,"airer",P,{preview3d:P/100,entityIds:[i.id]})},E=k=>{const U=fs.get(i.id);if(!U||U.pointerId!==k.pointerId)return;fs.delete(i.id);const P=U.curPct;t.setDrag(i.id,"airer",void 0),U.dirty&&S(P)},M=k=>{const U=fs.get(i.id);!U||U.pointerId!==k.pointerId||(fs.delete(i.id),t.setDrag(i.id,"airer",void 0))},L=k=>{if(s)return;const U=k.key==="ArrowUp"||k.key==="ArrowRight"?5:k.key==="ArrowDown"||k.key==="ArrowLeft"?-5:0;U&&(k.preventDefault(),S(Math.max(0,Math.min(100,d+U))))};return I`
  <div class="mi-airer-card ${c?"dragging":""}">
   <div class="mi-curtain-head">
    <span>${u}</span>
    <strong>${c?I`<em class="mi-drag-from">当前 ${a?o+"%":"—"} · </em>目标 ${d}%`:a?`高度 ${d}%`:"高度未知"}</strong>
   </div>
   <div class="mi-airer-stage ${c?"dragging":""}">
    <div class="mi-airer-host ${v?"lit":""}" aria-hidden="true"></div>
    <div class="mi-airer-scale" aria-hidden="true"><span>100%</span><span>50%</span><span>0%</span></div>
    <div class="mi-airer-wires" style=${"height:"+(12+f)+"px"} aria-hidden="true"></div>
    <div class="mi-airer-handle ${s?"disabled":""}" style=${"top:"+(26+f)+"px"}
     role="slider" tabindex=${s?-1:0} aria-orientation="vertical"
     aria-label="上下拖动晾衣杆调节高度" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${d}
     @pointerdown=${w}
     @pointermove=${O}
     @pointerup=${E}
     @pointercancel=${M}
     @keydown=${L}>
     <div class="mi-airer-poles"></div>
     <span class="mi-pole-grip" aria-hidden="true">↕</span>
    </div>
   </div>
   <div class="mi-drag-hint"><span>抓住横杆上下拖动（上 100% · 下 0%），空白处可滚动列表</span></div>
  </div>
  <div class="mi-grid3 mi-actions">
   <button class="mi-tile ${h===1||a&&d===100?"on":""}" ?disabled=${s}
    @click=${()=>t.callAux(i.id,"cover","open_cover",{entity_id:i.id},k=>{k.attributes.current_position=100,k.state="closed",k.attributes["airer.status"]=0})}>${Nt("arrow-up")}<span>上升</span></button>
   <button class="mi-tile mi-pause-btn" ?disabled=${s}
    @click=${()=>t.callAux(i.id,"cover","stop_cover",{entity_id:i.id},k=>{k.attributes["airer.status"]=3},{fireAndForget:!0})}>
    ${Nt("pause")}<span>暂停</span></button>
   <button class="mi-tile ${h===2||a&&d===0?"on":""}" ?disabled=${s}
    @click=${()=>t.callAux(i.id,"cover","close_cover",{entity_id:i.id},k=>{k.attributes.current_position=0,k.state="open",k.attributes["airer.status"]=4})}>${Nt("arrow-down")}<span>下降</span></button>
  </div>
  ${Ne({host:t,id:i.id,key:"airer",label:"精细高度（100% 最高）",min:0,max:100,step:1,value:o,unit:"%",fill:"#3d9986",disabled:s,preview3d:k=>({preview3d:k/100,entityIds:[i.id]}),ticks:[{value:0,label:"最低"},{value:50,label:"晾晒位"},{value:100,label:"最高"}],onCommit:k=>S(k)})}
  <div class="mi-sec">晾衣机照明</div>
  <div class="mi-hero ${v?"mi-on mi-warm":""}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${v?"照明已开":"照明已关"}</span>
    <strong>${v?(t.dragVal(e.light,"lbri")??Math.max(1,p))+"%":"关"}</strong>
    <small>阳台晾衣机内置 LED</small>
   </div>
   <button class="mi-power ${v?"on":""}" aria-label="晾衣机照明开关" ?disabled=${m}
    @click=${()=>t.callAux(e.light,"light",v?"turn_off":"turn_on",{entity_id:e.light},k=>{k.state=v?"off":"on",!v&&!k.attributes.brightness&&(k.attributes.brightness=204)})}>${Qs}</button>
  </div>
  ${Ne({host:t,id:e.light,key:"lbri",label:"照明亮度",min:1,max:100,step:1,value:v?Math.max(1,p):1,unit:"%",fill:"#e7ad48",disabled:m,ticks:[{value:20,label:"20%"},{value:60,label:"60%"},{value:100,label:"100%"}],onCommit:k=>t.callAux(e.light,"light","turn_on",{entity_id:e.light,brightness_pct:k},U=>{U.state="on",U.attributes.brightness=Math.round(k*2.55)})})}
  <div class="mi-sec">附加设置</div>
  <div class="mi-grid2">
   <button class="mi-pill ${x?"on":""}" aria-pressed=${x} ?disabled=${b}
    @click=${()=>t.callAux(e.alarm,"switch",x?"turn_off":"turn_on",{entity_id:e.alarm},k=>{k.state=x?"off":"on"})}>
    ${x?"提示音 · 开":"提示音 · 关"}</button>
  </div>
 `}const ph=[],Mx=new Set;function wx(i,t){const e=i.aux,n=t.stateById(i.id),s=t.stateById(e.remote),r=t.stateById(e.power),a=r&&ft(r)?Number(r.state):NaN,o=n?.state==="on",l=o||Number.isFinite(a)&&a>18,d=t.offline,c=d||!o,h=typeof n?.attributes.volume_level=="number"?Math.round(n.attributes.volume_level*100):10,u=t.dragVal(i.id,"tvvol"),f=u??h,g=n?.attributes.source_list??[],v=[...ph.filter(_=>g.includes(_)),...g.filter(_=>!ph.includes(_)&&!Mx.has(_))].slice(0,12),m=()=>{l?o?t.callAux(i.id,"media_player","turn_off",{entity_id:i.id},_=>{_.state="off",r&&(r.state="1.0")}):t.callAux(e.ir,"media_player","toggle",{entity_id:e.ir},()=>{r&&(r.state="1.0")}):t.callAux(e.ir,"media_player","select_source",{entity_id:e.ir,source:"Turn On"},()=>{n&&(n.state="on"),r&&(r.state="180.0")})},p=_=>{o&&s?t.callAux(e.remote,"remote","send_command",{entity_id:e.remote,command:_},void 0,{fireAndForget:!0}):(_==="volume_up"||_==="volume_down")&&t.callAux(e.ir,"media_player",_,{entity_id:e.ir},void 0,{fireAndForget:!0})};return I`
  <div class="mi-tv-top ${l?"mi-on mi-cool":""}">
   <div class="mi-tv-state">
    <span class="mi-badge">${o?"在线 · 局域网遥控":l?"已开机":"待机中"}</span>
    <strong>${l?o?`音量 ${f}%`:"已开机":"待机"}</strong>
   </div>
   <div class="mi-tv-top-btns">
    ${o?I`<button class="mi-pill sm" aria-label="静音" ?disabled=${c} @click=${()=>p("mute")}>静音</button>`:Z}
    <button class="mi-power sm ${l?"on":""}" aria-label=${l?"关闭电视":"打开电视"} ?disabled=${d}
     @click=${m}>${Qs}</button>
   </div>
  </div>

  ${o?I`
   <div class="mi-tv-remote">
    <div class="mi-dpad">
     <button class="mi-dp up" aria-label="上" ?disabled=${c} @click=${()=>p("up")}>${Nt("up")}</button>
     <button class="mi-dp left" aria-label="左" ?disabled=${c} @click=${()=>p("left")}>${Nt("left")}</button>
     <button class="mi-dp ok" aria-label="确定" ?disabled=${c} @click=${()=>p("ok")}>OK</button>
     <button class="mi-dp right" aria-label="右" ?disabled=${c} @click=${()=>p("right")}>${Nt("right")}</button>
     <button class="mi-dp down" aria-label="下" ?disabled=${c} @click=${()=>p("down")}>${Nt("down")}</button>
    </div>
    <div class="mi-tv-volcol">
     <button class="mi-pill" aria-label="音量加" ?disabled=${c} @click=${()=>p("volume_up")}>音量 +</button>
     <button class="mi-pill" aria-label="返回" ?disabled=${c} @click=${()=>p("back")}>返回</button>
     <button class="mi-pill" aria-label="音量减" ?disabled=${c} @click=${()=>p("volume_down")}>音量 −</button>
    </div>
   </div>
   <div class="mi-grid3">
    <button class="mi-pill" ?disabled=${c} @click=${()=>p("home")}>主页</button>
    <button class="mi-pill" ?disabled=${c} @click=${()=>p("menu")}>菜单</button>
    <button class="mi-pill" ?disabled=${c} @click=${()=>p("source")}>信号源</button>
   </div>
   ${Ne({host:t,id:i.id,key:"tvvol",label:"精准音量",min:0,max:100,step:1,value:h,unit:"%",fill:"#3d9986",disabled:c,onCommit:_=>t.callAux(i.id,"media_player","volume_set",{entity_id:i.id,volume_level:_/100},x=>{x.attributes.volume_level=_/100})})}
   ${v.length?I`<div class="mi-sec">一键打开应用</div>
    <div class="mi-grid2">${v.map(_=>I`<button class="mi-pill" ?disabled=${c}
     @click=${()=>t.callAux(i.id,"media_player","select_source",{entity_id:i.id,source:_})}>${_}</button>`)}</div>`:Z}
   <div class="mi-meta-row">
    <span>智能电视</span>
    ${Number.isFinite(a)?I`<span>插座功率 ${a.toFixed(0)}W</span>`:Z}
   </div>
  `:I`
   <div class="mi-sec">开机方式</div>
   <div class="mi-grid2">
    <button class="mi-tile" ?disabled=${d} @click=${m}>
     <span>红外开机</span><small>唤醒客厅电视</small></button>
    <button class="mi-tile" ?disabled=${d} @click=${()=>t.callAux(e.ir,"media_player","select_source",{entity_id:e.ir,source:"Input Source Switch"},void 0,{fireAndForget:!0})}>
     <span>红外信号源</span><small>切换 HDMI 输入</small></button>
   </div>
   <div class="mi-meta-row">
    <span>智能电视</span>
    ${Number.isFinite(a)?I`<span>待机功率 ${a.toFixed(1)}W</span>`:Z}
   </div>
  `}
 `}function Sx(i,t){const e=i.aux,n=t.allStates(),s=t.state(i),r=t.stateById(e.blow),a=t.stateById(e.ventilation),o=t.stateById(e.my),l=t.stateById(e.cs),d=t.stateById(e.heat_level),c=s?.state==="on",h=r?.state==="on",u=a?.state==="on",f=o?.state==="on",g=l?.state==="on",v=d?.state??"Off",m=xn(i,n),p=m.length>0,_=v==="Low"||v==="High"||f,x=p||c,b=t.offline,S=()=>t.callAux(i.id,"light",c?"turn_off":"turn_on",{entity_id:i.id},U=>{U.state=c?"off":"on"}),A=(U,P,R=!1)=>t.callAux(U,"switch",P?"turn_off":"turn_on",{entity_id:U},F=>{F.state=P?"off":"on",!P&&R&&d&&(d.state="Off")}),w=U=>t.callAux(e.heat_level,"select","select_option",{entity_id:e.heat_level,option:U},P=>{P.state=U,U!=="Off"&&(r&&(r.state="off"),a&&(a.state="off"))}),O=()=>{p&&t.callAux(e.stop,"button","press",{entity_id:e.stop},()=>{r&&(r.state="off"),a&&(a.state="off"),o&&(o.state="off"),l&&(l.state="off"),d&&(d.state="Off")},{fireAndForget:!0}),c&&S()},E=p?m.join(" · "):c?"照明已开":"待机",M=p?c?"照明同步开启中 · 点右侧一键待机":"运行中 · 点右侧一键待机":c?"浴霸照明开启中":"点击下方功能或热风档位开启",L=[{label:"照明",icon:"light",on:c,warm:!1,disabled:b||!ft(s)||t.pending(i.id),click:S},{label:"吹风",icon:"wind",on:h,warm:!1,disabled:b||!ft(r)||t.pending(e.blow),click:()=>A(e.blow,h,!0)},{label:"换气",icon:"fan",on:u,warm:!1,disabled:b||!ft(a)||t.pending(e.ventilation),click:()=>A(e.ventilation,u,!0)},{label:"沐浴",icon:"shower",on:f,warm:!0,disabled:b||!ft(o)||t.pending(e.my),click:()=>A(e.my,f)},{label:"除湿",icon:"dry",on:g,warm:!1,disabled:b||!ft(l)||t.pending(e.cs),click:()=>A(e.cs,g)}],k=[["关闭","Off"],["弱暖","Low"],["强暖","High"]];return I`
  <div class="mi-hero ${x?_?"mi-on mi-warm":"mi-on mi-cool":""}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${p?"运行中":c?"仅照明":"待机中"}</span>
    <strong>${E}</strong>
    <small>${M}</small>
   </div>
   <button class="mi-power ${x?"on":""}" aria-label=${x?"一键待机关闭全部":"开启照明"} ?disabled=${b}
    @click=${x?O:S}>${Qs}</button>
  </div>

  <div class="mi-sec">功能控制</div>
  <div class="mi-grid3 bath-functions">${L.map(U=>I`
   <button class="mi-tile ${U.on?U.warm?"on mi-warm-chip":"on":""}" aria-pressed=${U.on} ?disabled=${U.disabled} @click=${U.click}>
    <span class="mi-tile-ic">${Nt(U.icon)}</span>
    <span>${U.label}</span>
    <small>${U.on?"已开启":"已关闭"}</small>
   </button>`)}</div>

  <div class="mi-sec">取暖温度（热风）</div>
  <div class="mi-grid3">${k.map(([U,P])=>{const R=v===P;return I`<button class="mi-pill ${R?P==="Off"?"on":"on mi-warm-chip":""}" aria-pressed=${R}
    ?disabled=${b||!ft(d)||t.pending(e.heat_level)}
    @click=${()=>w(P)}>${U}</button>`})}</div>

  <div class="mi-meta-row">
   <span>风暖浴霸</span>
   <span>${p?"点顶部电源键一键停止全部风暖/换气":"照明、吹风、换气、沐浴、除湿与热风"}</span>
  </div>
 `}const ps=I`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v10 M6 5a9 9 0 1 0 12 0"/></svg>`,mh={off:"关闭",cool:"制冷",heat:"制热",dry:"除湿",fan_only:"送风",auto:"自动",heat_cool:"恒温"},Ex={cool:"cool",heat:"sun",dry:"dry",fan_only:"fan",auto:"auto",heat_cool:"auto"},gh={auto:"自动",low:"低风",medium:"中风",mid:"中风",high:"高风",quiet:"静音",silent:"静音",strong:"强力",turbo:"强力","straight wind":"直吹风","natural wind":"自然风",in:"内循环",out:"外循环",sleep:"睡眠",constant:"恒湿",humidity:"恒湿"},vh={reading:"阅读",night:"夜灯","night light":"夜灯",warmth:"温馨",tv:"影院",computer:"电脑",hospitality:"会客",lighting:"明亮",day:"日光",sleep:"睡眠",leisure:"休闲","eye protection":"护眼",auto:"自动",office:"办公",entertainment:"娱乐",baby:"母婴",winter:"暖冬",summer:"清凉",absorbed:"专注",wakeup:"唤醒",dusk:"黄昏",breath:"呼吸"};function ms(i){const t=i.toLowerCase();if(gh[t])return gh[t];const e=/level\s*(\d+)/i.exec(i);return e?e[1]+"档":i}function Tx(i){const t=i.toLowerCase();return vh[t]?vh[t]:/^\d+$/.test(i)?i==="0"?"默认":"氛围 "+i:i}function Ax(i){return i.kind==="switch"&&(i.name.includes("插座")||i.name.includes("无线模式"))}const Ln=new Map;function Ne(i){const{host:t,id:e,key:n,label:s,min:r,max:a,step:o,value:l,unit:d="",format:c,fill:h,gradient:u,disabled:f,ticks:g,preview3d:v,stepper:m,onCommit:p}=i,_=e+":"+n,x=t.dragVal(e,n),b=x??l,S=R=>c?c(R):(Number.isInteger(o)?Math.round(R):Math.round(R*10)/10)+d,A=a>r?Math.max(0,Math.min(100,(b-r)/(a-r)*100)):0,w=u?`--p:${A}%;--fill:${h};--track:${u}`:`--p:${A}%;--fill:${h}`,O=x!==void 0&&Math.abs(x-l)>1e-6,E=R=>{const F=Ln.get(_);F?.committed||(F&&(F.committed=!0),Ln.delete(_),t.setDrag(e,n,void 0),p(R))},M=R=>{f||Ln.set(_,{pointerId:R.pointerId,dirty:!1,committed:!1,val:b})},L=R=>{const F=R.target,H=Number(F.value);F.style.setProperty("--p",(a>r?Math.max(0,Math.min(100,(H-r)/(a-r)*100)):0)+"%");const Y=Ln.get(_);Y?(Y.dirty=!0,Y.val=H,Y.committed=!1):Ln.set(_,{pointerId:null,dirty:!0,committed:!1,val:H}),t.setDrag(e,n,H,v?.(H))},k=R=>{const F=Ln.get(_);F&&("pointerId"in R&&F.pointerId!=null&&R.pointerId!==F.pointerId||(F.dirty&&!F.committed?E(F.val):F.dirty||window.setTimeout(()=>{const H=Ln.get(_);H===F&&!H.dirty&&(Ln.delete(_),t.setDrag(e,n,void 0))},60)))},U=()=>{Ln.delete(_),t.setDrag(e,n,void 0)},P=R=>{const F=Number(R.target.value);E(F)};return I`<div class="mi-slider-card ${O?"dragging":""}">
  <div class="mi-slider-head">
   <span>${s}</span>
   <strong>${O?I`<em class="mi-drag-from">当前 ${S(l)} · </em>目标 ${S(b)}`:S(b)}</strong>
  </div>
  <div class="mi-slider-row">
   ${m?I`<button class="mi-step sm" aria-label=${m.decLabel} ?disabled=${f||m.decDisabled||b<=r}
    @click=${()=>m.onStep(-o)}>−</button>`:Z}
   <input class="mi-range ${u?"grad":""}" type="range" aria-label=${s}
    min=${r} max=${a} step=${o} ?disabled=${f}
    .value=${lr(String(b))} style=${lr(w)}
    @pointerdown=${M}
    @input=${L}
    @pointerup=${k}
    @touchend=${k}
    @pointercancel=${U}
    @change=${P}>
   ${m?I`<button class="mi-step sm" aria-label=${m.incLabel} ?disabled=${f||m.incDisabled||b>=a}
    @click=${()=>m.onStep(o)}>+</button>`:Z}
  </div>
  ${g?.length?I`<div class="mi-ticks">${g.map(R=>I`<button class="mi-tick ${Math.abs(b-R.value)<=o/2?"on":""}"
   type="button" ?disabled=${f} @click=${()=>p(R.value)}>${R.label}</button>`)}</div>`:Z}
 </div>`}const gs=new Map;function Rx(i,t,e){const n=t.attributes,s=t.state==="on",r=!ft(t)||e.offline||e.pending(i.id),a=n.supported_color_modes??[],o=i.kind==="light"&&(e.demo||a.some(v=>!["onoff","unknown"].includes(v))||n.brightness!=null),l=i.kind==="light"&&(a.includes("color_temp")||n.color_temp_kelvin!=null||n.min_color_temp_kelvin!=null),d=n.min_color_temp_kelvin??2700,c=n.max_color_temp_kelvin??6500,h=Math.max(d,Math.min(c,n.color_temp_kelvin??(n.color_temp?Math.round(1e6/n.color_temp):Math.round((d+c)/2)))),u=Math.round(ls(t)*100),f=l?[{name:"明亮",k:Math.min(c,5600),b:100},{name:"温馨",k:Math.max(d,Math.min(c,3500)),b:72},{name:"影院",k:Math.max(d,3e3),b:35},{name:"夜灯",k:d,b:10}]:[],g=(n.effect_list??[]).filter(v=>v&&v.toLowerCase()!=="none"&&!/^My Mode-/i.test(v)).slice(0,8);return I`
  <div class="mi-hero ${s?"mi-on mi-warm":""}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${s?"已开启":"已关闭"}</span>
    <strong>${s?o?u+"%":"开启":"关"}</strong>
    <small>${s&&l?h+"K":e.roomName(i.room)}</small>
   </div>
   <button class="mi-power ${s?"on":""}" aria-label=${Ge(i)+(s?"关闭":"开启")} ?disabled=${r}
    @click=${()=>e.invoke(i,i.kind,s?"turn_off":"turn_on",{entity_id:i.id},v=>{v.state=s?"off":"on",!s&&o&&!v.attributes.brightness&&(v.attributes.brightness=204)})}>${ps}</button>
  </div>
  ${o?Ne({host:e,id:i.id,key:"bri",label:"亮度",min:1,max:100,step:1,value:s?Math.max(1,u):0,unit:"%",fill:"#e7ad48",disabled:r,ticks:[{value:10,label:"10%"},{value:40,label:"40%"},{value:70,label:"70%"},{value:100,label:"100%"}],onCommit:v=>e.invoke(i,"light","turn_on",{entity_id:i.id,brightness_pct:v},m=>{m.state="on",m.attributes.brightness=Math.round(v*2.55)})}):Z}
  ${l?Ne({host:e,id:i.id,key:"ct",label:"色温",min:d,max:c,step:50,value:h,unit:"K",fill:"#f0a854",gradient:"linear-gradient(to right,#ffb463,#fff3dc 52%,#bcdbff)",disabled:r,ticks:[{value:d,label:"暖光"},{value:Math.round((d+c)/2),label:"自然"},{value:c,label:"冷白"}],onCommit:v=>e.invoke(i,"light","turn_on",{entity_id:i.id,color_temp_kelvin:v},m=>{m.state="on",m.attributes.color_temp_kelvin=v})}):Z}
  ${f.length?I`<div class="mi-sec">快捷光效</div>
   <div class="mi-grid4">${f.map(v=>I`<button class="mi-pill ${s&&Math.abs(u-v.b)<=6&&Math.abs(h-v.k)<=260?"on":""}" ?disabled=${r}
    @click=${()=>e.invoke(i,"light","turn_on",{entity_id:i.id,brightness_pct:v.b,color_temp_kelvin:v.k},m=>{m.state="on",m.attributes.brightness=Math.round(v.b*2.55),m.attributes.color_temp_kelvin=v.k})}>${v.name}</button>`)}</div>`:Z}
  ${g.length&&!l?I`<div class="mi-sec">场景模式</div>
   <div class="mi-grid3">${g.map(v=>I`<button class="mi-pill ${s&&n.effect===v?"on":""}" ?disabled=${r}
    @click=${()=>e.invoke(i,"light","turn_on",{entity_id:i.id,effect:v},m=>{m.state="on",m.attributes.effect=v})}>${Tx(v)}</button>`)}</div>`:Z}
 `}function Cx(i,t,e,n){const s=t.attributes,r=ft(t)&&t.state!=="off",a=!ft(t)||e.offline||e.pending(i.id),o=s.min_temp??16,l=s.max_temp??30,d=s.target_temp_step??1,c=typeof s.temperature=="number"?s.temperature:26,u=e.dragVal(i.id,"temp")??c,f=typeof s.current_temperature=="number"?s.current_temperature+"°C":"—",g=typeof s.current_humidity=="number"?" · "+s.current_humidity+"%":"",v=e.itemsInRoom(i.room).filter(R=>R.group==="环境"&&["温度","湿度"].includes(R.name)),m=v.find(R=>R.name==="温度"),p=v.find(R=>R.name==="湿度"),_=m&&ft(e.state(m))?Ue(m,e.state(m)):"",x=p&&ft(e.state(p))?Ue(p,e.state(p)):"",b=(s.hvac_modes??["cool","heat","dry","fan_only"]).filter(R=>R!=="off"),S=s.fan_modes??[],A=n.length?[]:s.swing_modes??[],w=b.includes("cool")?"cool":b[0]??"auto",O=R=>{const F=Math.max(o,Math.min(l,Math.round(R*10)/10));e.invoke(i,"climate","set_temperature",{entity_id:i.id,temperature:F},H=>{H.state==="off"&&(H.state=w),H.attributes.temperature=F})},E=[o,20,24,26,l].filter((R,F,H)=>R>=o&&R<=l&&H.indexOf(R)===F).map(R=>({value:R,label:R+"°"})),M=S.filter(R=>/^level\s*\d+$/i.test(R)),L=S.some(R=>R.toLowerCase()==="auto"),k=M.length>=4,U=s.fan_mode?M.indexOf(s.fan_mode):-1,P=s.fan_mode?.toLowerCase()==="auto";return I`
  <div class="mi-hero mi-ac-hero ${r?t.state==="heat"?"mi-on mi-warm":"mi-on mi-cool":""}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${mh[t.state]??t.state} · 设定温度</span>
    <strong>${u}<span>℃</span></strong>
    <small>空调回风 ${f}${g}</small>
    ${_?I`<small>房间传感器 ${_}${x?" · "+x:""}</small>`:Z}
   </div>
   <button class="mi-power ${r?"on":""}" aria-label=${r?"关闭空调":"开启空调"} ?disabled=${a}
    @click=${()=>e.invoke(i,"climate","set_hvac_mode",{entity_id:i.id,hvac_mode:r?"off":w},R=>{R.state=r?"off":w})}>${ps}</button>
  </div>
  ${Ne({host:e,id:i.id,key:"temp",label:"目标温度",min:o,max:l,step:d,value:c,unit:"℃",fill:t.state==="heat"?"#e69347":"#3d9986",disabled:a,ticks:E,stepper:{decLabel:"降温",incLabel:"升温",onStep:R=>O(c+R)},onCommit:R=>O(R)})}
  ${b.length?I`<div class="mi-sec">运行模式</div>
   <div class="mi-grid4">${b.map(R=>I`<button class="mi-tile ${t.state===R?"on":""}" aria-pressed=${t.state===R} ?disabled=${a}
    @click=${()=>e.invoke(i,"climate","set_hvac_mode",{entity_id:i.id,hvac_mode:R},F=>{F.state=R})}>
    ${Nt(Ex[R]??"auto")}
    <span>${mh[R]??R}</span></button>`)}</div>`:Z}
  ${S.length?k?I`
   <div class="mi-sec-row">
    <div class="mi-sec">风速档位</div>
    ${L?I`<button class="mi-mini-pill ${r&&P?"on":""}" aria-pressed=${r&&P} ?disabled=${a}
     @click=${()=>e.invoke(i,"climate","set_fan_mode",{entity_id:i.id,fan_mode:"auto"},R=>{R.attributes.fan_mode="auto"})}>自动风速</button>`:Z}
   </div>
   ${Ne({host:e,id:i.id,key:"fanlvl",label:P?"当前自动（拖动切换手动档）":"手动风档",min:0,max:M.length-1,step:1,value:U>=0?U:0,format:R=>P&&e.dragVal(i.id,"fanlvl")===void 0?"自动":ms(M[Math.round(R)]??M[0]),fill:"#3d9986",disabled:a,ticks:M.map((R,F)=>({value:F,label:ms(R).replace("档","")})),onCommit:R=>{const F=M[Math.round(R)];F&&e.invoke(i,"climate","set_fan_mode",{entity_id:i.id,fan_mode:F},H=>{H.attributes.fan_mode=F})}})}
  `:I`<div class="mi-sec">风速</div>
   <div class="mi-grid4">${S.map(R=>I`<button class="mi-pill ${r&&s.fan_mode===R?"on":""}" aria-pressed=${r&&s.fan_mode===R} ?disabled=${a}
    @click=${()=>e.invoke(i,"climate","set_fan_mode",{entity_id:i.id,fan_mode:R},F=>{F.attributes.fan_mode=R})}>${ms(R)}</button>`)}</div>`:Z}
  ${A.length?I`<div class="mi-sec">扫风</div>
   <div class="mi-grid3">${A.map(R=>I`<button class="mi-pill ${r&&s.swing_mode===R?"on":""}" ?disabled=${a}
    @click=${()=>e.invoke(i,"climate","set_swing_mode",{entity_id:i.id,swing_mode:R},F=>{F.attributes.swing_mode=R})}>${R==="off"?"关闭":R==="on"?"开启":R}</button>`)}</div>`:Z}
  ${n.length?I`<div class="mi-sec">功能开关</div>
   <div class="mi-grid3">${n.map(R=>{const F=e.state(R),H=F?.state==="on",Y=!ft(F)||e.offline||e.pending(R.id);return I`<button class="mi-pill ${H?"on":""}" aria-pressed=${H} ?disabled=${Y}
     @click=${()=>e.invoke(R,R.kind,H?"turn_off":"turn_on",{entity_id:R.id},G=>{G.state=H?"off":"on"})}>${R.name}</button>`})}</div>`:Z}
 `}function Px(i,t,e){const n=!ft(t)||e.offline||e.pending(i.id),s=He(t),r=s!=null,a=r?Math.round(s*100):0,o=e.dragVal(i.id,"pos"),l=o??a,d=o!==void 0;if(!i.track)return I`
   <div class="mi-hero ${t.state==="open"?"mi-on":""}">
    <div class="mi-hero-meta">
     <span class="mi-badge">${Ue(i,t)}</span>
     <strong>${r?l+"%":"位置未知"}</strong>
     <small>晾衣机升降控制</small>
    </div>
   </div>
   <div class="mi-grid3 mi-actions">
    <button class="mi-tile" ?disabled=${n} @click=${()=>e.invoke(i,"cover","open_cover",{entity_id:i.id},M=>{M.state="open",M.attributes.current_position=100})}>
     ${Nt("arrow-up")}<span>上升</span></button>
    <button class="mi-tile" ?disabled=${n} @click=${()=>e.invoke(i,"cover","stop_cover",{entity_id:i.id})}>
     ${Nt("pause")}<span>暂停</span></button>
    <button class="mi-tile" ?disabled=${n} @click=${()=>e.invoke(i,"cover","close_cover",{entity_id:i.id},M=>{M.state="closed",M.attributes.current_position=0})}>
     ${Nt("arrow-down")}<span>下降</span></button>
   </div>
  `;const h=i.single==="left",u=h?Math.max(8,100*(1-l/100)):Math.max(6,50*(1-l/100)),f=e.itemsInRoom(i.room).filter(M=>M.track),g=f.length>1,v=g&&e.curtainLinked(i.room),m=v?f.map(M=>M.id):[i.id],p=(M,L)=>e.callAux(M.id,"cover","set_cover_position",{entity_id:M.id,position:L},k=>{k.attributes.current_position=L,k.state=L>0?"open":"closed"}),_=M=>{if(v)for(const L of f)p(L,M);else p(i,M)},x=!r&&!d?"位置未知":l===0?"全关 · 全遮光":l===100?h?"全开 · 收至最左":"全开":h&&Math.abs(l-20)<=4?"留过道":"当前开度",b=(M,L)=>{if(L.width<=0)return l;if(h){const U=Math.max(0,Math.min(1,(M-L.left)/L.width));return Math.round((1-U)*100)}const k=Math.abs(M-(L.left+L.width/2))/(L.width/2);return Math.round(Math.max(0,Math.min(1,k))*100)},S=M=>{if(n||!M.isPrimary)return;const L=M.currentTarget;L.setPointerCapture(M.pointerId);const k=L.getBoundingClientRect(),U=b(M.clientX,k);gs.set(i.id,{pointerId:M.pointerId,rect:k,startPct:l,curPct:U,dirty:!0}),e.setDrag(i.id,"pos",U,{preview3d:U/100,entityIds:m})},A=M=>{const L=gs.get(i.id);if(!L||L.pointerId!==M.pointerId)return;const k=b(M.clientX,L.rect);L.curPct=k,L.dirty=!0,e.setDrag(i.id,"pos",k,{preview3d:k/100,entityIds:m})},w=M=>{const L=gs.get(i.id);if(!L||L.pointerId!==M.pointerId)return;gs.delete(i.id);const k=L.curPct;e.setDrag(i.id,"pos",void 0),L.dirty&&_(k)},O=M=>{const L=gs.get(i.id);!L||L.pointerId!==M.pointerId||(gs.delete(i.id),e.setDrag(i.id,"pos",void 0))},E=M=>{if(n)return;const L=M.key==="ArrowLeft"||M.key==="ArrowDown"?-5:M.key==="ArrowRight"||M.key==="ArrowUp"?5:0;if(!L)return;M.preventDefault();const k=h?-L:L;_(Math.max(0,Math.min(100,l+k)))};return I`
  <div class="mi-curtain-card ${d?"dragging":""}">
   <div class="mi-curtain-head">
    <span>${x}</span>
    <strong>${d?I`<em class="mi-drag-from">当前 ${r?a+"%":"—"} · </em>目标 ${l}%`:r?`开度 ${l}%`:"未知"}</strong>
   </div>
   <div class="mi-window interactive ${i.sheer?"sheer":""} ${h?"single":""} ${d?"dragging":""} ${n?"disabled":""}"
    role="slider" tabindex=${n?-1:0} aria-label=${Ge(i)+"拖动调节开度"}
    aria-valuemin="0" aria-valuemax="100" aria-valuenow=${l}
    aria-valuetext=${`开度 ${l}%`}
    @pointerdown=${S}
    @pointermove=${A}
    @pointerup=${w}
    @pointercancel=${O}
    @keydown=${E}>
    ${h?I`
     <div class="mi-drape left" style=${"width:"+u+"%"}>
      <span class="mi-drape-handle right-edge" aria-hidden="true"><i></i></span>
     </div>
     <div class="mi-aisle-mark"><span>留过道 20%</span></div>
    `:I`
     <div class="mi-drape left" style=${"width:"+u+"%"}>
      <span class="mi-drape-handle right-edge" aria-hidden="true"><i></i></span>
     </div>
     <div class="mi-drape right" style=${"width:"+u+"%"}>
      <span class="mi-drape-handle left-edge" aria-hidden="true"><i></i></span>
     </div>
    `}
   </div>
   <div class="mi-drag-hint">
    <span>${h?"← 左拖打开 · 右拖拉合 →":"← 向外拖开 · 向中拖合 →"}</span>
    ${g?I`<button class="mi-mini-pill ${v?"on":""}" type="button" aria-pressed=${v}
     @click=${()=>e.toggleCurtainLinked(i.room)}>${v?"布纱联动 · 开":"独立控制"}</button>`:Z}
   </div>
  </div>
  ${Ne({host:e,id:i.id,key:"pos",label:"精细开度（100% 全开）",min:0,max:100,step:1,value:a,unit:"%",fill:"#59967f",disabled:n,preview3d:M=>({preview3d:M/100,entityIds:m}),ticks:h?[{value:20,label:"留过道 20%"},{value:50,label:"半开 50%"}]:[{value:35,label:"35%"},{value:65,label:"65%"}],onCommit:M=>_(M)})}
  <div class="mi-grid3 mi-actions">
   <button class="mi-tile ${r&&l===100?"on":""}" ?disabled=${n}
    @click=${()=>{v?_(100):e.invoke(i,"cover","open_cover",{entity_id:i.id},M=>{M.attributes.current_position=100,M.state="open"})}}>
    ${Nt("curtains")}<span>全开</span></button>
   <button class="mi-tile" ?disabled=${n}
    @click=${()=>{if(v)for(const M of f)e.callAux(M.id,"cover","stop_cover",{entity_id:M.id});else e.invoke(i,"cover","stop_cover",{entity_id:i.id})}}>
    ${Nt("pause")}<span>暂停</span></button>
   <button class="mi-tile ${r&&l===0?"on":""}" ?disabled=${n}
    @click=${()=>{v?_(0):e.invoke(i,"cover","close_cover",{entity_id:i.id},M=>{M.attributes.current_position=0,M.state="closed"})}}>
    ${Nt("curtains-closed")}<span>全关</span></button>
  </div>
 `}function Lx(i,t,e){const n=t.attributes,s=t.state==="on",r=!ft(t)||e.offline||e.pending(i.id),a=n.percentage_step??1,o=typeof n.percentage=="number"?n.percentage:0,l=n.preset_modes??[];return I`
  <div class="mi-hero ${s?"mi-on mi-cool":""}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${s?"运行中":"已关闭"}</span>
    <strong>${s?o?o+"%":"开启":"关"}</strong>
    <small>${n.preset_mode?ms(n.preset_mode):e.roomName(i.room)}</small>
   </div>
   <button class="mi-power ${s?"on":""}" aria-label=${Ge(i)+(s?"关闭":"开启")} ?disabled=${r}
    @click=${()=>e.invoke(i,"fan",s?"turn_off":"turn_on",{entity_id:i.id},d=>{d.state=s?"off":"on",!s&&!d.attributes.percentage&&(d.attributes.percentage=Math.max(25,a))})}>${ps}</button>
  </div>
  ${Ne({host:e,id:i.id,key:"fan",label:"风速",min:0,max:100,step:a,value:s?o:0,unit:"%",fill:"#3d9986",disabled:r,ticks:[{value:0,label:"关"},{value:25,label:"25%"},{value:50,label:"50%"},{value:75,label:"75%"},{value:100,label:"100%"}],onCommit:d=>e.invoke(i,"fan","set_percentage",{entity_id:i.id,percentage:d},c=>{c.attributes.percentage=d,c.state=d>0?"on":"off"})})}
  ${l.length?I`<div class="mi-sec">模式</div>
   <div class="mi-grid3">${l.map(d=>I`<button class="mi-pill ${s&&n.preset_mode===d?"on":""}" aria-pressed=${s&&n.preset_mode===d} ?disabled=${r}
    @click=${()=>e.invoke(i,"fan","set_preset_mode",{entity_id:i.id,preset_mode:d},c=>{c.state="on",c.attributes.preset_mode=d})}>${ms(d)}</button>`)}</div>`:Z}
  ${typeof n.oscillating=="boolean"?I`<div class="mi-sec">摇头</div>
   <div class="mi-grid2"><button class="mi-pill ${n.oscillating?"on":""}" aria-pressed=${n.oscillating} ?disabled=${r}
    @click=${()=>e.invoke(i,"fan","oscillate",{entity_id:i.id,oscillating:!n.oscillating},d=>{d.attributes.oscillating=!n.oscillating})}>${n.oscillating?"摇头已开":"开启摇头"}</button></div>`:Z}
 `}function kx(i,t,e){const n=t.attributes,s=t.state==="on",r=!ft(t)||e.offline||e.pending(i.id),a=n.min_humidity??30,o=n.max_humidity??80,l=typeof n.humidity=="number"?n.humidity:55,d=typeof n.current_humidity=="number"?n.current_humidity+"%":"—",c=(n.available_modes??[]).filter(h=>h.toLowerCase()!=="off");return I`
  <div class="mi-hero ${s?"mi-on mi-cool":""}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${s?"加湿中":"已关闭"}</span>
    <strong>${l}%</strong>
    <small>当前湿度 ${d}</small>
   </div>
   <button class="mi-power ${s?"on":""}" aria-label=${s?"关闭加湿器":"开启加湿器"} ?disabled=${r}
    @click=${()=>e.invoke(i,"humidifier",s?"turn_off":"turn_on",{entity_id:i.id},h=>{h.state=s?"off":"on"})}>${ps}</button>
  </div>
  ${Ne({host:e,id:i.id,key:"hum",label:"目标湿度",min:a,max:o,step:1,value:l,unit:"%",fill:"#4b8ec7",disabled:r,ticks:[{value:a,label:a+"%"},{value:Math.round((a+o)/2),label:Math.round((a+o)/2)+"%"},{value:o,label:o+"%"}],onCommit:h=>e.invoke(i,"humidifier","set_humidity",{entity_id:i.id,humidity:h},u=>{u.attributes.humidity=h})})}
  ${c.length?I`<div class="mi-sec">加湿模式</div>
   <div class="mi-grid3">${c.map(h=>I`<button class="mi-pill ${s&&n.mode===h?"on":""}" aria-pressed=${s&&n.mode===h} ?disabled=${r}
    @click=${()=>e.invoke(i,"humidifier","set_mode",{entity_id:i.id,mode:h},u=>{u.state="on",u.attributes.mode=h})}>${ms(h)}</button>`)}</div>`:Z}
 `}function Ix(i,t,e,n){const s=t.state==="on",r=!ft(t)||e.offline||e.pending(i.id),a=Ax(i)&&s,o=e.confirmKey===i.id,l=()=>{if(a&&!o){e.armConfirm(i.id);return}e.invoke(i,"switch",s?"turn_off":"turn_on",{entity_id:i.id},d=>{d.state=s?"off":"on"})};return I`
  <div class="mi-hero ${s?"mi-on":""}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${s?"已开启":"已关闭"}</span>
    <strong>${s?"开":"关"}</strong>
    <small>${a?o?"再次点击右侧电源键确认断电":"防误触保护 · 断电需确认两次":i.group}</small>
   </div>
   <button class="mi-power ${s?"on":""} ${o?"warn":""}" aria-label=${Ge(i)+(s?"关闭":"开启")} ?disabled=${r}
    @click=${l}>${ps}</button>
  </div>
  ${n.length>1?I`<div class="mi-sec">${i.group} · 面板按键</div>
   <div class="mi-grid3">${n.map(d=>{const c=e.state(d),h=c?.state==="on",u=!ft(c)||e.offline||e.pending(d.id);return I`<button class="mi-tile ${h?"on":""}" aria-pressed=${h} ?disabled=${u}
     @click=${()=>e.invoke(d,d.kind,h?"turn_off":"turn_on",{entity_id:d.id},f=>{f.state=h?"off":"on"})}>
     <span>${d.name}</span><small>${h?"已开":"已关"}</small></button>`})}</div>`:Z}
 `}function Ux(i,t,e){const n=t.attributes,s=typeof n.current_temperature=="number"&&n.current_temperature>0?n.current_temperature+"℃":"—",r=typeof n.temperature=="number"&&n.temperature>0?n.temperature:void 0,a=r!=null?r+"℃":"—",o=!ft(t)||e.offline||e.pending(i.id),l=n.operation_list??[],d=!!((n.supported_features??0)&1)&&typeof n.min_temp=="number"&&typeof n.max_temp=="number",c=h=>({0:"常温",1:"泡奶",2:"泡茶",3:"沸水"})[h]??h;return I`
  <div class="mi-hero mi-on mi-cool">
   <div class="mi-hero-meta">
    <span class="mi-badge">实时水温</span>
    <strong>${s}</strong>
    <small>设定出水温度 ${a}</small>
   </div>
  </div>
  ${d&&r!=null?Ne({host:e,id:i.id,key:"wtemp",label:"自定义出水温度",min:n.min_temp,max:n.max_temp,step:1,value:r,unit:"℃",fill:"#3d9986",disabled:o,ticks:[{value:n.min_temp,label:n.min_temp+"°"},{value:Math.round((n.min_temp+n.max_temp)/2),label:Math.round((n.min_temp+n.max_temp)/2)+"°"},{value:n.max_temp,label:n.max_temp+"°"}],onCommit:h=>e.invoke(i,"water_heater","set_temperature",{entity_id:i.id,temperature:h},u=>{u.attributes.temperature=h})}):Z}
  ${l.length?I`<div class="mi-sec">出水模式</div>
   <div class="mi-grid4">${l.map(h=>I`<button class="mi-pill ${n.operation_mode===h?"on":""}" aria-pressed=${n.operation_mode===h} ?disabled=${o}
    @click=${()=>e.invoke(i,"water_heater","set_operation_mode",{entity_id:i.id,operation_mode:h},u=>{u.attributes.operation_mode=h})}>${c(h)}</button>`)}</div>`:Z}
 `}function Dx(i,t,e){const n=t.attributes,s=i.name.includes("电视"),r=i.aux?.power?e.stateById(i.aux.power):void 0,a=r&&ft(r)?Number(r.state):NaN,o=Number.isFinite(a)&&a>18,l=!s&&!ft(t)||e.offline||e.pending(i.id),d=t.state==="playing",c=typeof n.volume_level=="number"?Math.round(n.volume_level*100):50,h=!!n.is_volume_muted;return s?I`
   <div class="mi-hero ${o?"mi-on mi-cool":""}">
    <div class="mi-hero-meta">
     <span class="mi-badge">${Number.isFinite(a)?o?"电视运行中":"电视待机中":"红外控制"}</span>
     <strong>${Number.isFinite(a)?o?"已开机":"待机":"电视"}</strong>
     <small>${Number.isFinite(a)?`插座功率 ${a.toFixed(1)}W · 红外发射`:"通过已配对音箱红外控制"}</small>
    </div>
    <button class="mi-power ${o?"on":""}" aria-label="红外开关电视" ?disabled=${l}
     @click=${()=>e.invoke(i,"media_player","toggle",{entity_id:i.id},u=>{r&&(r.state=o?"1.0":"85.0"),u.state=o?"off":"on"})}>${ps}</button>
   </div>
   <div class="mi-sec">红外遥控</div>
   <div class="mi-grid3 mi-actions">
    <button class="mi-tile" ?disabled=${l} @click=${()=>e.callAux(i.id,"media_player","volume_down",{entity_id:i.id},void 0,{fireAndForget:!0})}>
     ${Nt("volume-minus")}<span>音量 −</span></button>
    <button class="mi-tile" ?disabled=${l} @click=${()=>e.callAux(i.id,"media_player","volume_mute",{entity_id:i.id,is_volume_muted:!h},void 0,{fireAndForget:!0})}>
     ${Nt("volume-off")}<span>静音</span></button>
    <button class="mi-tile" ?disabled=${l} @click=${()=>e.callAux(i.id,"media_player","volume_up",{entity_id:i.id},void 0,{fireAndForget:!0})}>
     ${Nt("volume-plus")}<span>音量 +</span></button>
   </div>
  `:I`
  <div class="mi-hero ${d?"mi-on":""}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${Ue(i,t)}</span>
    <strong>音量 ${c}%</strong>
    <small>${n.media_title??(h?"已静音":e.roomName(i.room))}</small>
   </div>
  </div>
  <div class="mi-grid3 mi-actions">
   <button class="mi-tile" ?disabled=${l} @click=${()=>e.callAux(i.id,"media_player","media_previous_track",{entity_id:i.id},void 0,{fireAndForget:!0})}>
    ${Nt("skip-previous")}<span>上一曲</span></button>
   <button class="mi-tile ${d?"on":""}" ?disabled=${l} @click=${()=>e.invoke(i,"media_player","media_play_pause",{entity_id:i.id},u=>{u.state=d?"paused":"playing"})}>
    ${Nt(d?"pause":"play")}<span>${d?"暂停":"播放"}</span></button>
   <button class="mi-tile" ?disabled=${l} @click=${()=>e.callAux(i.id,"media_player","media_next_track",{entity_id:i.id},void 0,{fireAndForget:!0})}>
    ${Nt("skip-next")}<span>下一曲</span></button>
  </div>
  ${typeof n.volume_level=="number"?Ne({host:e,id:i.id,key:"vol",label:"音量",min:0,max:100,step:2,value:c,unit:"%",fill:"#3d9986",disabled:l,ticks:[{value:0,label:"0%"},{value:30,label:"30%"},{value:60,label:"60%"},{value:100,label:"100%"}],onCommit:u=>e.invoke(i,"media_player","volume_set",{entity_id:i.id,volume_level:u/100},f=>{f.attributes.volume_level=u/100})}):Z}
  ${typeof n.is_volume_muted=="boolean"?I`<div class="mi-grid2">
   <button class="mi-pill ${h?"on":""}" aria-pressed=${h} ?disabled=${l}
    @click=${()=>e.invoke(i,"media_player","volume_mute",{entity_id:i.id,is_volume_muted:!h},u=>{u.attributes.is_volume_muted=!h})}>
    ${h?"取消静音":"静音"}</button></div>`:Z}
 `}function Nx(i,t,e){const n=t.attributes.entity_picture,s=n?n+(n.includes("?")?"&":"?")+"_t="+e.cameraBust:"";return I`
  <div class="mi-cam-card">
   ${s&&!e.demo?I`<img class="mi-cam-img" src=${s} alt=${Ge(i)} loading="lazy">`:I`<div class="mi-cam-empty">${ft(t)?"摄像机预览":"设备离线"}</div>`}
   <div class="mi-grid2 mi-cam-bar">
    <button class="mi-pill" ?disabled=${!ft(t)||e.demo} @click=${()=>e.bumpCamera()}>刷新画面</button>
    <button class="mi-pill on" ?disabled=${e.demo} @click=${()=>e.nativeMoreInfo(i.id)}>实况画面 ↗</button>
   </div>
  </div>
 `}function $x(i,t,e){const n=i.kind==="binary_sensor"&&t.state==="on";return I`
  <div class="mi-hero ${n?"mi-alert":ft(t)?"mi-on":""}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${i.group}</span>
    <strong>${Ue(i,t)}</strong>
    <small>${e.roomName(i.room)} · 实时状态</small>
   </div>
  </div>
 `}function Ox(i,t){const e=t.state(i),n=t.itemsInRoom(i.room),s=i.kind==="climate"?n.filter(u=>u.ac):[],r=i.appliance==="bath_heater",a=r?n.filter(u=>u.group===i.group):[],l=/^[一二三四左中右]键$/.test(i.name)?n.filter(u=>u.group===i.group&&/^[一二三四左中右]键$/.test(u.name)):[],d=n.filter(u=>u!==i&&(i.ac&&u.kind==="climate"||i.room==="dining"&&(i.name==="吊扇"&&u.name==="风扇灯"||i.name==="风扇灯"&&u.name==="吊扇")||i.aux?.light===u.id||u.aux?.light===i.id));let c;i.appliance==="vacuum"&&i.aux?c=_x(i,t):i.appliance==="washer"&&i.aux?c=xx(i,t):i.appliance==="fridge"&&i.aux?c=vx(i,t):i.appliance==="dishwasher"&&i.aux?c=bx(i,t):i.appliance==="airer"&&i.aux?c=yx(i,t):i.appliance==="tv"&&i.aux?c=wx(i,t):i.appliance==="bath_heater"&&i.aux?c=Sx(i,t):!e||!ft(e)?c=I`<div class="mi-hero"><div class="mi-hero-meta"><span class="mi-badge">${Ue(i,e)}</span><strong>暂不可用</strong><small>设备离线或尚未上报状态</small></div></div>`:i.lamp?c=Rx(i,e,t):i.kind==="climate"?c=Cx(i,e,t,s):i.kind==="cover"?c=Px(i,e,t):i.kind==="fan"?c=Lx(i,e,t):i.kind==="humidifier"?c=kx(i,e,t):i.kind==="switch"?c=Ix(i,e,t,r?a:l):i.kind==="water_heater"?c=Ux(i,e,t):i.kind==="media_player"?c=Dx(i,e,t):i.kind==="camera"?c=Nx(i,e,t):c=$x(i,e,t);const h=Ge(i);return I`<section class="equipment mi-panel">
  <div class="mi-title"><h3 tabindex="-1">${h}</h3><p>${t.roomName(i.room)}${h!==i.name?` · ${i.name}`:""}</p></div>
  ${c}
  ${r&&i.lamp&&a.length>1?I`<div class="mi-sec">浴霸联动</div>
   <div class="mi-grid3">${a.map(u=>{const f=t.state(u),g=f?.state==="on",v=!ft(f)||t.offline||t.pending(u.id);return I`<button class="mi-tile ${g?"on":""}" ?disabled=${v}
     @click=${()=>t.invoke(u,u.kind,g?"turn_off":"turn_on",{entity_id:u.id},m=>{m.state=g?"off":"on"})}>
     <span>${u.name}</span><small>${g?"已开":"已关"}</small></button>`})}</div>`:Z}
  ${d.length?I`<div class="mi-sec">关联设备</div>${d.map(u=>t.renderDevice(u))}`:Z}
  ${!t.demo&&i.kind!=="camera"?I`<button class="mi-native-link" @click=${()=>t.nativeMoreInfo(i.id)}>更多参数（HA 原生） ↗</button>`:Z}
 </section>`}const Ho={x:374,z:240,width:750,depth:480},er=I`<div class="frost" aria-hidden="true"><i></i></div>`;function Fx(i,t){const e=i.rooms[t][2],[n,s,r,a]=[0,1,2,3].map(o=>(o<2?Math.min:Math.max)(...e.map(l=>l[o])));return{x:(n+r)/2,z:(s+a)/2,width:Math.max(195,(r-n)*1.18),depth:Math.max(159,(a-s)*1.16)}}class xh extends Es{constructor(){super(...arguments);gt(this,"theme","classic");gt(this,"cfg");gt(this,"ha");gt(this,"model");gt(this,"room","");gt(this,"layer","全屋");gt(this,"sunMode","自动");gt(this,"dark",0);gt(this,"full",!0);gt(this,"drawer",!1);gt(this,"sidebarCollapsed",!1);gt(this,"sheetSnap","half");gt(this,"landscapeMode","split");gt(this,"mainW",1024);gt(this,"mainH",768);gt(this,"flatView",!1);gt(this,"tags",!0);gt(this,"optionsOpen",!1);gt(this,"feedback",null);gt(this,"feedbackTimer",0);gt(this,"detail");gt(this,"snapBeforeDetail","half");gt(this,"showCloseup",!1);gt(this,"tab","quick");gt(this,"pins",[]);gt(this,"draft",[]);gt(this,"beforeEdit","quick");gt(this,"onlyLitLights",!1);gt(this,"onlyActiveEnv",!1);gt(this,"awayConfirm",!1);gt(this,"batchBusy",!1);gt(this,"collapsedGroups",new Set);gt(this,"linkedCurtains",new Set);gt(this,"lampHintDismissed",!1);gt(this,"focusReturnId","");gt(this,"scrollBeforeDetail",0);gt(this,"dragValues",new Map);gt(this,"preview3dValues",new Map);gt(this,"rowSliderDrags",new Map);gt(this,"confirmKey","");gt(this,"confirmTimer",0);gt(this,"cameraBust",Date.now());gt(this,"roborockSegs",{...Gd});gt(this,"roborockFetched",!1);gt(this,"vacTrail",null);gt(this,"showVacTrail",!1);gt(this,"vacWasRunning",!1);gt(this,"vacTimer",0);gt(this,"vacBusy",!1);gt(this,"cleanSelection",[]);gt(this,"activeCleanRoomsList",[]);gt(this,"mapZoom",!1);gt(this,"progDrawers",new Set);gt(this,"held");gt(this,"stagePointers",new Map);gt(this,"multiTouchLock",!1);gt(this,"pinchPrev");gt(this,"lastTap");gt(this,"sheetDrag");gt(this,"pinOffsets",new WeakMap);gt(this,"pinBounds","");gt(this,"pinLayoutKey","");gt(this,"roomTap",!1);gt(this,"stamp",0);gt(this,"lastLamp","");gt(this,"lost",!1);gt(this,"life");gt(this,"observer");gt(this,"visible");gt(this,"inView",!0);gt(this,"redraw",!1);gt(this,"lastFrame",0);gt(this,"raf",0);gt(this,"motion");gt(this,"view",{...Ho});gt(this,"drag");gt(this,"curtainValues",{});gt(this,"targetValues",{});gt(this,"lampValues",[]);gt(this,"lampFade");gt(this,"lit",new Set);gt(this,"pending",new Map)}get solar(){return Hv(this.sunMode,this.ha?.states["sun.sun"])}get night(){return this.solar.night>=.5}get closeup(){return this.detail&&!this.model?.flat?Ev(this.detail,this.cfg.plan):void 0}get inspecting(){return this.showCloseup&&!!this.closeup}get pinKey(){return"atlas.pins.v1."+(this.ha?.user?.id??"preview")+"."+this.room}get roomItems(){return this.cfg.items.filter(e=>e.room===this.room&&!e.ac)}get layoutMode(){return this.mainH>0&&this.mainH<500&&this.mainW>this.mainH?"landscape-compact":this.mainW>0&&this.mainW<600&&this.mainH>=this.mainW?"mobile":this.mainW>=600&&this.mainW<900&&this.mainH>this.mainW?"tablet-portrait":"wide"}get isBottomSheet(){return this.layoutMode==="mobile"||this.layoutMode==="tablet-portrait"&&this.mainW<720}get isMobileHome(){return(this.isBottomSheet||this.layoutMode==="tablet-portrait")&&!this.drawer&&!this.room&&this.layer==="全屋"}get offline(){return!this.ha||this.ha.connected===!1}state(e){return this.ha?.states[e.id]}notify(e,n,s=0){clearTimeout(this.feedbackTimer),this.feedback=n?{kind:e,text:n}:null,n&&s>0&&(this.feedbackTimer=window.setTimeout(()=>{this.feedback?.text===n&&(this.feedback=null,this.requestUpdate())},s)),this.requestUpdate()}setConfig(e){if(!e?.plan?.rooms||!Array.isArray(e.items))throw new Error("缺少房间数据");const n=this.cfg&&this.cfg!==e;if((!this.cfg||this.cfg.styleMode!==e.styleMode||this.cfg.demo!==e.demo)&&(this.theme=Io(e.styleMode)?e.styleMode:"classic",!e.demo))try{const s=localStorage.getItem("atlas.style.v1");Io(s)&&(this.theme=s)}catch{}this.cfg=e,this.vacTrail=null,this.roborockFetched=!1,this.roborockSegs=e.demo?Object.fromEntries(Object.keys(e.names).map((s,r)=>[s,r+1])):{},this.view={...e.plan.view??Ho};try{this.lampHintDismissed=localStorage.getItem("atlas.lampHint.v1")==="1"}catch{}n&&(this.dispose(),this.room=""),this.requestUpdate()}changeTheme(e){const n=e.currentTarget.value;if(!(!Io(n)||n===this.theme)){if(this.model?.setTheme(n),this.theme=n,!this.cfg.demo)try{localStorage.setItem("atlas.style.v1",n)}catch{}this.requestUpdate()}}set hass(e){const n=this.ha;this.ha=e;for(const[a,o]of this.pending){const l=e.states[a];(e.connected===!1||!ft(l)||o.matches(l))&&(clearTimeout(o.timer),this.pending.delete(a),ft(l)&&e.connected!==!1&&o.matches(l)&&this.notify("ok",o.label+" 已更新",2e3))}this.cfg&&!this.roborockFetched&&!this.cfg.demo&&e.connected!==!1&&e.callWS&&(this.roborockFetched=!0,this.syncRoborockMaps(e),this.fetchVacPath(!1));const s=this.vacRunning();s!==this.vacWasRunning&&(this.vacWasRunning=s,s&&(this.vacTrail=null),s||(this.activeCleanRoomsList=[]),!this.cfg?.demo&&e.connected!==!1&&e.callWS&&this.fetchVacPath(!0));const r=this.cfg?.items.some(a=>e.states[a.id]!==n?.states[a.id]||a.aux&&Object.values(a.aux).some(o=>e.states[o]!==n?.states[o]))||Object.values(cs).some(a=>e.states[a]!==n?.states[a]);(!n||e.connected!==n.connected||e.states["sun.sun"]!==n.states["sun.sun"]||r)&&this.requestUpdate()}vacRunning(){const e=this.cfg?.items.find(r=>r.appliance==="vacuum");if(!e||!this.ha?.states)return!1;const n=this.ha.states[e.id];return(e.aux?this.ha.states[e.aux.cleaning]:void 0)?.state==="on"||n?.state==="cleaning"||n?.state==="returning"}async fetchVacPath(e){const n=this.cfg;if(!n||n.demo||this.vacBusy||this.offline||!this.ha?.callWS)return;const s=n.items.find(r=>r.appliance==="vacuum");if(!(!s?.mapTransform||s.id.startsWith("sample."))&&!(!e&&this.vacTrail?.robot)){this.vacBusy=!0;try{const a=(await this.ha.callWS({type:"call_service",domain:"roborock",service:"get_vacuum_current_position",target:{entity_id:s.id},return_response:!0})).response?.[s.id];if(!a||n!==this.cfg)return;const[o,l,d,c,h,u]=s.mapTransform,f=[o*a.x+l*a.y+d,c*a.x+h*a.y+u];if(!f.every(Number.isFinite)||!Object.values(n.plan.rooms).some(m=>m[2].some(([p,_,x,b])=>f[0]>=p&&f[0]<=x&&f[1]>=_&&f[1]<=b)))return;const g=this.vacTrail?.path[0]?.slice(-499)??[],v=g[g.length-1];(!v||Math.hypot(v[0]-f[0],v[1]-f[1])>1)&&g.push(f),this.vacTrail={robot:f,path:[g]},this.schedule()}catch{e&&this.detail===s&&this.notify("warn","无法获取位置，请检查地图与服务",2400)}finally{this.vacBusy=!1}}}vacDrawInfo(){const e=this.vacRunning(),n=this.detail?.appliance==="vacuum",s=e||n||this.showVacTrail;if(this.cfg?.demo){const r=this.cfg.plan.route??[];return{active:e,showTrail:s,docked:!e,robot:e?r[r.length-1]:this.cfg.plan.dock,path:[r]}}return{active:e,showTrail:s,docked:!e,robot:this.vacTrail?.robot,path:this.vacTrail?.path??[]}}async syncRoborockMaps(e){const n=this.cfg?.items.find(s=>s.appliance==="vacuum");if(!(!n?.mapTransform||!e.callWS))try{const r=(await e.callWS({type:"call_service",domain:"roborock",service:"get_maps",target:{entity_id:n.id},return_response:!0}))?.response?.[n.id]?.maps?.[0]?.rooms;if(!r)return;const a={...Gd};for(const[o,l]of Object.entries(r)){const d=Do(l),c=Number(o);d&&Number.isFinite(c)&&(a[d]=c)}this.roborockSegs=a,this.requestUpdate()}catch{}}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.dispose()}dispose(){this.optionsOpen=!1,this.cancelHold(),clearTimeout(this.confirmTimer),this.confirmKey="",clearTimeout(this.feedbackTimer),this.feedback=null,clearInterval(this.vacTimer),this.vacTimer=0,this.dragValues.clear(),this.preview3dValues.clear(),this.rowSliderDrags.clear(),this.stagePointers.clear(),this.multiTouchLock=!1,this.pinchPrev=void 0;for(const e of this.pending.values())clearTimeout(e.timer);this.pending.clear(),cancelAnimationFrame(this.raf),this.raf=0,this.life?.abort(),this.observer?.disconnect(),this.visible?.disconnect(),this.lastFrame=0,this.model?.dispose(),this.model=void 0,this.motion=void 0}attachScene(){const e=this.renderRoot.querySelector("main"),n=this.renderRoot.querySelector(".stage"),s=this.renderRoot.querySelector("canvas");this.mainW=e.clientWidth||window.innerWidth,this.mainH=e.clientHeight||window.innerHeight,this.model=ax(s,this.cfg.plan,this.cfg.items,this.theme),this.life=new AbortController;const r={signal:this.life.signal},a=()=>this.requestUpdate();this.visible=new IntersectionObserver(([d])=>{this.inView=d.isIntersecting,this.inView&&a()}),this.visible.observe(s),matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",a,r);const o=window.setInterval(()=>{!document.hidden&&!ft(this.ha?.states["sun.sun"])&&a()},6e4);this.life.signal.addEventListener("abort",()=>clearInterval(o)),this.vacTimer=window.setInterval(()=>{!document.hidden&&this.inView&&this.vacRunning()&&this.fetchVacPath(!0)},6e3),this.life.signal.addEventListener("abort",()=>{clearInterval(this.vacTimer),this.vacTimer=0}),n.addEventListener("pointerdown",d=>{if(this.roomTap=!1,this.stagePointers.set(d.pointerId,{x:d.clientX,y:d.clientY}),this.stagePointers.size>=2){this.multiTouchLock=!0,this.cancelHold(),this.drag=void 0;const c=Array.from(this.stagePointers.values());this.pinchPrev={dist:Math.max(10,Math.hypot(c[1].x-c[0].x,c[1].y-c[0].y)),midX:(c[0].x+c[1].x)/2,midY:(c[0].y+c[1].y)/2}}},{capture:!0,signal:this.life.signal}),n.addEventListener("pointermove",d=>{if(this.stagePointers.has(d.pointerId)&&(this.stagePointers.set(d.pointerId,{x:d.clientX,y:d.clientY}),this.stagePointers.size>=2)){this.multiTouchLock=!0,this.cancelHold();const c=Array.from(this.stagePointers.values()),h=Math.max(10,Math.hypot(c[1].x-c[0].x,c[1].y-c[0].y)),u=(c[0].x+c[1].x)/2,f=(c[0].y+c[1].y)/2;if(this.pinchPrev){const g=h/this.pinchPrev.dist;Math.abs(g-1)>.002&&this.model?.zoomBy?.(g);const v=u-this.pinchPrev.midX,m=f-this.pinchPrev.midY;Math.abs(v)+Math.abs(m)>.5&&this.model?.panBy?.(v,m),this.schedule()}this.pinchPrev={dist:h,midX:u,midY:f}}},{capture:!0,signal:this.life.signal});const l=d=>{this.stagePointers.delete(d.pointerId),this.stagePointers.size<2&&(this.pinchPrev=void 0),this.stagePointers.size===0&&this.multiTouchLock&&queueMicrotask(()=>{this.stagePointers.size===0&&(this.multiTouchLock=!1)})};n.addEventListener("pointerup",l,{capture:!0,signal:this.life.signal}),n.addEventListener("pointercancel",l,{capture:!0,signal:this.life.signal}),s.addEventListener("wheel",d=>{if(!this.model?.zoomBy)return;d.preventDefault();const c=Math.exp(-d.deltaY*.0014);this.model.zoomBy(c),this.schedule()},{passive:!1,signal:this.life.signal}),window.addEventListener("keydown",d=>{if(!(d.key!=="Escape"||document.querySelector("ha-more-info-dialog"))){if(this.optionsOpen){this.closeOptions();return}this.full&&(this.awayConfirm?(this.awayConfirm=!1,this.requestUpdate()):this.tab==="edit"?this.switchTab(this.beforeEdit):this.detail?this.leaveDetail():this.drawer?this.choose("","全屋"):(this.full=!1,this.requestUpdate()))}},r),document.addEventListener("visibilitychange",a,r);for(const d of["pageshow","focus","online"])window.addEventListener(d,a,r);s.addEventListener("webglcontextlost",d=>{d.preventDefault(),this.lost=!0,a()},r),s.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.dispose(),a()},r),this.observer=new ResizeObserver(()=>{const d=e.clientWidth,c=e.clientHeight;d&&c&&(Math.abs(d-this.mainW)>1||Math.abs(c-this.mainH)>1)&&(d>c!=this.mainW>this.mainH&&(this.drag=void 0,this.sheetDrag=void 0,this.roomTap=!1,this.cancelHold()),this.mainW=d,this.mainH=c,this.layoutMode!=="wide"&&(this.sidebarCollapsed=!1),this.layoutMode!=="landscape-compact"&&(this.landscapeMode="split"),this.requestUpdate()),this.schedule()}),this.observer.observe(e),this.observer.observe(this.renderRoot.querySelector("aside")),this.model.flat&&this.requestUpdate()}updated(){if(!this.cfg||!this.isConnected)return;this.model||this.attachScene();const e=this.lampValues;this.lit.clear(),this.lampValues=[];for(const n of this.cfg.items){const s=this.state(n);if(n.track||n.appliance==="airer"){const a=this.preview3dValues.get(n.id),o=a!==void 0?a:He(s);this.targetValues[n.id]=o,a!==void 0?this.curtainValues[n.id]=a:(this.curtainValues[n.id]==null||o==null)&&(this.curtainValues[n.id]=o)}if(!n.bulb)continue;const r=ls(s);r&&this.lit.add(n.room),this.lampValues.push({room:n.room,bulb:n.bulb,level:r,rgb:Uv(s),spot:n.spot})}e.length===this.lampValues.length&&e.some((n,s)=>n.level!==this.lampValues[s].level||n.rgb.join()!==this.lampValues[s].rgb.join())&&(this.lampFade={start:performance.now(),from:e}),this.schedule()}schedule(e=!0){this.redraw||(this.redraw=e),!this.raf&&this.model&&this.inView&&!document.hidden&&!this.lost&&(this.raf=requestAnimationFrame(n=>this.draw(n)))}visibleInsets(){const e=this.renderRoot.querySelector(".stage");if(!e)return[0,0,76,80];const n=e.getBoundingClientRect();if(n.width<=0||n.height<=0)return[0,0,76,80];let s=8,r=8,a=64,o=64;const l=this.renderRoot.querySelector("header");if(l){const g=l.getBoundingClientRect();a=Math.max(a,g.bottom-n.top+8)}const d=this.renderRoot.querySelector(".bar");if(d&&d.offsetHeight>0){const g=d.getBoundingClientRect();o=Math.max(o,n.bottom-g.top+8)}const c=this.renderRoot.querySelector(".home-tray");if(c&&c.offsetHeight>0){const g=c.getBoundingClientRect();o=Math.max(o,n.bottom-g.top+8)}const h=this.renderRoot.querySelector(".scene-dock");if(h&&h.offsetHeight>0){const g=h.getBoundingClientRect();o=Math.max(o,n.bottom-g.top+8)}const u=this.renderRoot.querySelector("aside"),f=this.drawer&&!this.sidebarCollapsed&&!(this.layoutMode==="landscape-compact"&&this.landscapeMode==="map");if(u&&f)if(this.isBottomSheet){const g=e.clientHeight*.44+44;o=Math.max(o,Math.min(g,e.clientHeight-u.offsetTop)+8)}else r=Math.max(r,e.clientWidth-u.offsetLeft+8);return[s,r,a,o]}draw(e){this.raf=0;const n=this.model;if(!n||this.lost||!this.inView||document.hidden)return;if(!this.redraw){if(this.reduced||!n.running)return;const c=e-this.lastFrame;c>=32&&(n.tick?.(Math.min(.08,c/1e3)),this.lastFrame=e),this.schedule(!1);return}this.redraw=!1;let s=!1;if(this.motion){const{start:c,from:h,to:u}=this.motion,f=1-(1-Math.min(1,Math.max(0,e-c)/360))**3;for(const g of Object.keys(u))this.view[g]=h[g]+(u[g]-h[g])*f;f<1?s=!0:this.motion=void 0}for(const[c,h]of Object.entries(this.targetValues)){const u=this.curtainValues[c];u==null||h==null||u===h||(this.preview3dValues.has(c)||Math.abs(u-h)<.005||this.reduced?this.curtainValues[c]=h:(this.curtainValues[c]=u+.22*(h-u),s=!0))}const r=this.solar,a=r.night-this.dark;Math.abs(a)<.005||this.reduced?this.dark=r.night:(this.dark+=a*.17,s=!0);let o=this.lampValues;if(this.lampFade){const{start:c,from:h}=this.lampFade,u=Math.max(0,(e-c)/260);if(u>=1||this.reduced||h.length!==o.length)this.lampFade=void 0;else{const f=u*u*(3-2*u);o=o.map((g,v)=>({...g,level:h[v].level*(1-f)+g.level*f,rgb:g.rgb.map((m,p)=>Math.round(h[v].rgb[p]*(1-f)+m*f))})),s=!0}}const l=this.visibleInsets();n.draw(this.room,this.lit,this.dark,o,this.curtainValues,this.view,l,this.offline?void 0:this.ha?.states,r,this.vacDrawInfo(),this.showCloseup?this.closeup:void 0,e,this.reduced),this.renderRoot.querySelector(".stage").classList.toggle("in-flight",!!n.focusing),n.focusing||this.placePins(n,l),s||n.focusing?this.schedule():n.running&&!this.reduced&&this.schedule(!1)}placePins(e,n){const s=this.renderRoot.querySelector(".stage"),r=s.clientWidth,a=s.clientHeight,[o,l,d,c]=n,h=Math.max(4,o),u=Math.max(h+40,r-l),f=Math.max(4,d),g=Math.max(f+40,a-c),v=Array.from(this.renderRoot.querySelectorAll("[data-xyz]"),b=>{const[S,A]=e.project(...b.dataset.xyz.split(",").map(Number));return{el:b,ox:S,oy:A,x:S,y:A,w:b.offsetWidth/2+2,h:b.offsetHeight/2+2}}),m=[],p=[this.room,this.layer,this.layoutMode,this.sheetSnap,this.drawer,this.tags,this.flatView].join("/");p!==this.pinLayoutKey&&(this.pinOffsets=new WeakMap,this.pinLayoutKey=p);const _=[h,u,f,g,v.length].join("/");if(_===this.pinBounds&&v.every(b=>{const S=this.pinOffsets.get(b.el);return S&&S.ox===b.ox&&S.oy===b.oy&&S.w===b.w&&S.h===b.h}))return;this.pinBounds=_,lx(v,{left:h,right:u,top:f,bottom:g},this.pinOffsets);for(const b of v)b.el.style.left=b.x+"px",b.el.style.top=b.y+"px",Math.hypot(b.x-b.ox,b.y-b.oy)>22&&b.ox>=h-12&&b.ox<=u+12&&b.oy>=f-12&&b.oy<=g+12&&m.push({x1:b.ox,y1:b.oy,x2:b.x,y2:b.y});const x=this.renderRoot.querySelector(".pin-leaders");x&&(x.innerHTML=m.map(b=>`<line x1="${b.x1.toFixed(1)}" y1="${b.y1.toFixed(1)}" x2="${b.x2.toFixed(1)}" y2="${b.y2.toFixed(1)}"/><circle cx="${b.x1.toFixed(1)}" cy="${b.y1.toFixed(1)}" r="2.6"/>`).join(""))}get reduced(){return matchMedia("(prefers-reduced-motion: reduce)").matches}choose(e="",n,s=!1){this.cancelHold(),this.detail=void 0,this.focusReturnId="",this.feedback=null,n!==void 0&&(this.layer=n),this.room=e,this.drawer=!!e||this.layer!=="全屋"||s,this.sidebarCollapsed=!1,this.layoutMode==="landscape-compact"&&(this.landscapeMode="split"),this.sheetSnap=s&&this.isBottomSheet?"full":"half",this.tab="quick",this.pins=e?cx(this.pinKey,e,this.roomItems):[],this.model?.resetTransform?.();const r=e?Fx(this.cfg.plan,e):{...this.cfg.plan.view??Ho};this.reduced||this.model?.flat?(this.view={...r},this.motion=void 0):this.motion={start:performance.now(),from:{...this.view},to:r},this.requestUpdate();const a=this.renderRoot.querySelector(".list");a&&(a.scrollTop=0)}down(e){!e.isPrimary||this.multiTouchLock||this.stagePointers.size>=2||(e.currentTarget.setPointerCapture(e.pointerId),this.drag={x:e.clientX,y:e.clientY,distance:0,pointer:e.pointerId})}move(e){if(this.multiTouchLock||this.stagePointers.size>=2){this.drag=void 0;return}const n=this.drag;if(!n||n.pointer!==e.pointerId)return;const s=e.clientX-n.x,r=e.clientY-n.y;n.distance+=Math.abs(s)+Math.abs(r),n.x=e.clientX,n.y=e.clientY,n.distance>7&&this.model?.rotate&&(this.model.rotate(s,r),this.schedule(),this.flatView&&!this.inspecting&&!this.model?.focusing&&(this.flatView=!1,this.requestUpdate()))}up(e){if(this.drag?.pointer!==e.pointerId)return;const n=this.drag.distance;if(this.drag=void 0,this.multiTouchLock||n>7||this.inspecting||this.model?.focusing)return;const s=this.model?.pick(e.offsetX,e.offsetY);if(s)this.lastTap=void 0;else{const r=performance.now();if(this.lastTap&&r-this.lastTap.time<320&&Math.hypot(e.clientX-this.lastTap.x,e.clientY-this.lastTap.y)<28){this.lastTap=void 0,this.flatView=!1,this.model?.reset?.(),this.schedule(),this.requestUpdate();return}this.lastTap={time:r,x:e.clientX,y:e.clientY}}this.drawer&&s!==this.room&&(!s||this.room)?this.choose("",this.layer):s&&!this.room&&this.choose(s)}open(e,n){n&&this.room!==n&&this.choose(n,"全屋"),this.detail||(this.snapBeforeDetail=this.sheetSnap,this.scrollBeforeDetail=this.renderRoot.querySelector(".list")?.scrollTop||0,this.focusReturnId=e.id),clearTimeout(this.confirmTimer),this.confirmKey="",this.dragValues.clear(),this.preview3dValues.clear(),this.mapZoom=!1,this.cleanSelection=[],(e.kind==="camera"||e.appliance==="vacuum")&&(this.cameraBust=Date.now()),e.appliance==="vacuum"&&!this.vacTrail?.path?.length&&this.fetchVacPath(!1),this.feedback=null,this.detail=e,this.drawer=!0,this.sidebarCollapsed=!1,this.showCloseup=!!this.closeup,this.isBottomSheet&&(this.inspecting?this.sheetSnap="half":(e.appliance||e.track||e.kind==="climate")&&(this.sheetSnap="full")),this.requestUpdate(),this.updateComplete.then(()=>{this.renderRoot.querySelector(".list")?.scrollTo(0,0),this.renderRoot.querySelector(".mi-title h3")?.focus({preventScroll:!0})})}leaveDetail(){const e=this.focusReturnId;clearTimeout(this.confirmTimer),this.confirmKey="",this.dragValues.clear(),this.preview3dValues.clear(),this.mapZoom=!1,this.cleanSelection=[],this.detail=void 0,this.feedback=null,this.sheetSnap=this.snapBeforeDetail,this.requestUpdate(),this.updateComplete.then(()=>{this.renderRoot.querySelector(".list")?.scrollTo(0,this.scrollBeforeDetail),e&&this.renderRoot.querySelector(`[data-item-id="${CSS.escape(e)}"]`)?.focus({preventScroll:!0})})}cancelHold(){this.held&&clearTimeout(this.held.timer),this.held=void 0}pressLamp(e,n){if(!n.lamp||!e.isPrimary||e.button!==0||this.multiTouchLock||this.stagePointers.size>=2)return;this.cancelHold(),e.currentTarget.setPointerCapture(e.pointerId);const s=window.setTimeout(()=>{!this.held||this.held.cancelled||this.multiTouchLock||(this.held.cancelled=!0,this.open(n))},480);this.held={pointer:e.pointerId,x:e.clientX,y:e.clientY,timer:s,cancelled:!1,item:n}}moveLamp(e){if(this.multiTouchLock||this.stagePointers.size>=2){this.cancelHold();return}const n=this.held;n&&n.pointer===e.pointerId&&Math.hypot(n.x-e.clientX,n.y-e.clientY)>9&&this.cancelHold()}releaseLamp(e){this.moveLamp(e);const n=this.held;!n||n.pointer!==e.pointerId||(this.cancelHold(),!(n.cancelled||this.multiTouchLock||document.hidden)&&(n.item.id===this.lastLamp&&performance.now()-this.stamp<500||(this.lastLamp=n.item.id,this.stamp=performance.now(),this.control(n.item))))}onSheetDown(e){if(!this.isBottomSheet||!e.isPrimary)return;const n=this.renderRoot.querySelector("aside");n&&(e.currentTarget.setPointerCapture(e.pointerId),this.sheetDrag={pointerId:e.pointerId,startY:e.clientY,startH:n.getBoundingClientRect().height,moved:!1})}onSheetMove(e){const n=this.sheetDrag;!n||n.pointerId!==e.pointerId||Math.abs(e.clientY-n.startY)>6&&(n.moved=!0)}onSheetUp(e){const n=this.sheetDrag;if(!n||n.pointerId!==e.pointerId)return;this.sheetDrag=void 0;const s=e.clientY-n.startY;if(!n.moved){this.cycleSheetSnap();return}const r=["peek","half","full"],a=r.indexOf(this.sheetSnap);s<-36&&a<2?this.sheetSnap=r[a+1]:s>36&&a>0&&(this.sheetSnap=r[a-1]),this.requestUpdate()}cycleSheetSnap(){this.sheetSnap=this.sheetSnap==="half"?"full":this.sheetSnap==="full"?"peek":"half",this.requestUpdate()}async control(e,n){const s=this.state(e);if(!s||this.offline||!ft(s)||this.pending.has(e.id)||this.tab==="edit")return;const r=n!=null?n>0:s.state!=="on",a=c=>e.track?He(c)!==null&&Math.abs(He(c)*100-n)<=1:c.state!==(r?"on":"off")?!1:!r||n==null||c.attributes.brightness==null||Math.abs(ls(c)*100-n)<=2;if(n!=null&&a(s)&&(!e.lamp||s.attributes.brightness!=null))return;const o=Ge(e);if(this.cfg.demo){if(e.track&&n!=null)s.attributes.current_position=n,s.state=n?"open":"closed";else{const c=this.roomLights(e);for(const h of[s,...c])h.state=r?"on":"off",n&&(h.attributes.brightness=Math.round(n*2.55));for(const h of this.cfg.items.filter(u=>u.lamp&&u.room===e.room&&!u.bulb)){const u=this.roomLights(h),f=this.state(h);f&&u.length&&(f.state=u.some(g=>g.state==="on")?"on":"off")}}this.notify("ok",o+(n!=null?` 已设为 ${n}%`:r?" 已开启":" 已关闭"),1800);return}if(!this.ha?.callService||!(e.track||e.lamp))return;const l=(c,h)=>{this.pending.get(e.id)===d&&(clearTimeout(d.timer),this.pending.delete(e.id),this.notify(c,o+h))},d={label:o,matches:a,timer:window.setTimeout(()=>l("warn"," 回报超时，请核对设备状态"),e.track?25e3:8e3)};this.pending.set(e.id,d),this.notify("info",o+" 执行中…");try{const c={entity_id:e.id};e.track&&n!=null?await this.ha.callService("cover","set_cover_position",{...c,position:n}):e.lamp&&(n&&e.kind==="light"&&(c.brightness_pct=n),await this.ha.callService(e.kind,r?"turn_on":"turn_off",c))}catch{l("err"," 操作失败，请检查设备")}}roomLights(e){return e.bulb||!e.lamp?[]:e.room==="living"?this.cfg.items.filter(n=>n.room==="living"&&n.bulb&&(e.name==="客厅灯组"||n.spot!=null)).map(n=>this.state(n)).filter(Boolean):e.room==="hall"?this.cfg.items.filter(n=>n.room==="hall"&&n.bulb).map(n=>this.state(n)).filter(Boolean):[]}syncDemoLampGroups(){for(const e of this.cfg.items.filter(n=>n.lamp&&!n.bulb)){const n=this.roomLights(e),s=this.state(e);s&&n.length&&(s.state=n.some(r=>r.state==="on")?"on":"off")}}missingScript(e){return!this.cfg.demo&&!this.cfg.scripts?.[e]}async callScene(e,n){const s=this.cfg.scripts?.[e];if(!s||!/^script\.[a-z0-9_]+$/.test(s)||!this.ha?.callService)throw Error("未配置场景");await this.ha.callService("script",s.slice(7),n)}async runHomeScene(e){if(this.offline||this.batchBusy)return;if(e==="away"&&!this.awayConfirm){this.awayConfirm=!0,this.requestUpdate();return}this.awayConfirm=!1;const n={away:"一键离家",home:"回家模式",sleep:"晚安睡眠",movie:"客厅观影"};if(this.cfg.demo){const s=this.ha?.states;if(!s)return;if(e==="away"){const r=jd(this.cfg.items,s,this.cfg.names);for(const a of r.lights)s[a.id]&&(s[a.id].state="off");for(const a of r.climates)s[a.id]&&(s[a.id].state="off");for(const a of r.bathHeaters)if(a.aux){s[a.aux.heat_level]&&(s[a.aux.heat_level].state="Off");for(const o of["my","cs","ventilation","blow"])s[a.aux[o]]&&(s[a.aux[o]].state="off")}for(const a of r.fans)s[a.id]&&(s[a.id].state="off");for(const a of r.humidifiers)s[a.id]&&(s[a.id].state="off");r.tv&&s[r.tv.id]&&(s[r.tv.id].state="off",r.tv.aux?.power&&s[r.tv.aux.power]&&(s[r.tv.aux.power].state="1.2")),this.syncDemoLampGroups(),this.notify("ok",r.total?`已执行离家（关闭 ${r.chips.join(" · ")}）`:"已执行离家检查，全屋无耗电开启项",2800)}else if(e==="home")if(this.night){for(const r of this.cfg.items)(r.room==="entry"||r.room==="living")&&r.bulb&&ft(s[r.id])&&(s[r.id].state="on",r.spot!=null&&(s[r.id].attributes.brightness=166,s[r.id].attributes.color_temp_kelvin=3800));this.syncDemoLampGroups(),this.notify("ok","已执行回家模式（夜归点亮玄关与客厅）",2400)}else{const r=this.cfg.items.find(a=>a.room==="living"&&a.track&&!a.sheer);r&&s[r.id]&&(s[r.id].attributes.current_position??100)<18&&(s[r.id].attributes.current_position=20,s[r.id].state="open"),this.notify("ok","已执行回家模式（日间模式）",2200)}else if(e==="sleep"){for(const r of this.cfg.items){if(r.bulb&&ft(s[r.id])&&(s[r.id].state="off"),r.track&&ft(s[r.id])&&(s[r.id].attributes.current_position=0,s[r.id].state="closed"),r.kind==="climate"&&(r.room==="living"||r.room==="study")&&s[r.id]&&(s[r.id].state="off"),Ks(r)&&s[r.id]&&(s[r.id].state="off"),r.appliance==="bath_heater"&&r.aux){s[r.aux.heat_level]&&(s[r.aux.heat_level].state="Off");for(const a of["my","cs","ventilation","blow"])s[r.aux[a]]&&(s[r.aux[a]].state="off")}Zs(r,s)&&s[r.id]&&(s[r.id].state="off",r.aux?.power&&s[r.aux.power]&&(s[r.aux.power].state="1.2"))}this.syncDemoLampGroups(),this.notify("ok","已执行晚安睡眠（全屋关灯合帘，保留卧室空调）",2600)}else if(e==="movie"){for(const r of this.cfg.items)r.bulb&&(r.room==="living"&&r.spot==null||r.room==="dining"||r.room==="hall")&&s[r.id]&&(s[r.id].state="off"),r.room==="living"&&r.spot!=null&&ft(s[r.id])&&(s[r.id].state="on",s[r.id].attributes.brightness=64,s[r.id].attributes.color_temp_kelvin=3e3),r.room==="living"&&r.track&&s[r.id]&&(s[r.id].attributes.current_position=0,s[r.id].state="closed");this.syncDemoLampGroups(),this.notify("ok","已切换客厅观影（射灯 25% 暖光 · 客厅窗帘闭合）",2400)}this.requestUpdate();return}if(this.ha?.callService){this.batchBusy=!0,this.notify("info",n[e]+" 执行中…");try{await this.callScene("home_scene_"+e,{}),this.notify("ok",n[e]+" 已执行",2400)}catch{this.notify("err",n[e]+" 执行失败，请检查 HA 连接")}finally{this.batchBusy=!1,this.requestUpdate()}}}async runAllLightsOff(){const e=Js(this.cfg.items,this.ha?.states);if(!(this.offline||this.batchBusy||e.litLights===0)){if(this.cfg.demo){const n=this.ha?.states;if(n){for(const s of this.cfg.items)s.bulb&&ft(n[s.id])&&(n[s.id].state="off");this.syncDemoLampGroups()}this.notify("ok",`已关闭全屋 ${e.litLights} 盏灯`,2200),this.requestUpdate();return}if(this.ha?.callService){this.batchBusy=!0,this.notify("info",`正在关闭全屋 ${e.litLights} 盏灯…`);try{await this.callScene("home_all_lights_off",{}),this.notify("ok",`已关闭全屋 ${e.litLights} 盏灯`,2200)}catch{this.notify("err","全屋关灯执行失败，请检查设备")}finally{this.batchBusy=!1,this.requestUpdate()}}}}async runAllClimateOff(){const e=Js(this.cfg.items,this.ha?.states);if(!(this.offline||this.batchBusy||e.onClimates===0)){if(this.cfg.demo){const n=this.ha?.states;if(n)for(const s of this.cfg.items)s.kind==="climate"&&n[s.id]&&(n[s.id].state="off");this.notify("ok",`已关闭全屋 ${e.onClimates} 台空调`,2200),this.requestUpdate();return}if(this.ha?.callService){this.batchBusy=!0,this.notify("info",`正在关闭 ${e.onClimates} 台空调…`);try{await this.callScene("home_all_climate_off",{}),this.notify("ok",`已关闭全屋 ${e.onClimates} 台空调`,2200)}catch{this.notify("err","全屋关空调执行失败，请检查设备")}finally{this.batchBusy=!1,this.requestUpdate()}}}}async runAllEnvAuxOff(){const e=Js(this.cfg.items,this.ha?.states);if(!(this.offline||this.batchBusy||e.onEnvAux===0)){if(this.cfg.demo){const n=this.ha?.states;if(n){for(const s of this.cfg.items)if(Ks(s)&&n[s.id]&&(n[s.id].state="off"),s.kind==="humidifier"&&n[s.id]&&(n[s.id].state="off"),s.appliance==="bath_heater"&&s.aux){n[s.aux.heat_level]&&(n[s.aux.heat_level].state="Off");for(const r of["my","cs","ventilation","blow"])n[s.aux[r]]&&(n[s.aux[r]].state="off")}}this.notify("ok","已关闭风扇、加湿器与浴霸（保留新风）",2200),this.requestUpdate();return}if(this.ha?.callService){this.batchBusy=!0,this.notify("info","正在关闭风扇、加湿器与浴霸…");try{await this.callScene("home_all_env_aux_off",{}),this.notify("ok","已关闭风扇、加湿器与浴霸（保留新风）",2200)}catch{this.notify("err","批量关闭失败，请检查设备")}finally{this.batchBusy=!1,this.requestUpdate()}}}}async runCurtainsPreset(e){if(this.offline||this.batchBusy)return;const n=e==="open"?"全部打开":e==="close"?"全部关闭":"柔光/过道模式";if(this.cfg.demo){const s=this.ha?.states;if(s)for(const r of this.cfg.items){if(!r.track||!s[r.id])continue;let a=e==="open"?100:0;e==="daylight"&&(r.room==="living"?a=r.sheer?100:20:r.room==="master"?a=r.sheer?0:100:a=50),s[r.id].attributes.current_position=a,s[r.id].state=a>0?"open":"closed"}this.notify("ok",`全屋窗帘已切换：${n}`,2200),this.requestUpdate();return}if(this.ha?.callService){this.batchBusy=!0,this.notify("info",`全屋窗帘正在切换：${n}…`);try{await this.callScene("home_curtains_preset",{mode:e}),this.notify("ok",`全屋窗帘已切换：${n}`,2200)}catch{this.notify("err","全屋窗帘批控失败，请检查电机")}finally{this.batchBusy=!1,this.requestUpdate()}}}async runRoomOff(e,n="all"){if(!e||this.offline||this.batchBusy)return;const s=Yd(e,this.cfg.items,this.ha?.states),r=this.cfg.names[e]??e,a=n==="all"||n==="lights",o=n==="all"||n==="env",l=n==="all",d=a?s.lights:[],c=a?s.ambientIds:[],h=o?s.climates:[],u=o?s.bathHeaters:[],f=o?s.fans:[],g=o?s.humidifiers:[],v=l?s.tv:null,m=[];if(d.length+c.length&&m.push(`${d.length+c.length}灯`),h.length&&m.push(`${h.length}空调`),u.length&&m.push("浴霸"),f.length&&m.push(`${f.length}风扇`),g.length&&m.push("加湿器"),v&&m.push("电视"),!!m.length){if(this.cfg.demo){const p=this.ha?.states;if(p){for(const _ of d)p[_.id]&&(p[_.id].state="off");for(const _ of h)p[_.id]&&(p[_.id].state="off");for(const _ of u)if(_.aux){p[_.aux.heat_level]&&(p[_.aux.heat_level].state="Off");for(const x of["my","cs","ventilation","blow"])p[_.aux[x]]&&(p[_.aux[x]].state="off")}for(const _ of f)p[_.id]&&(p[_.id].state="off");for(const _ of g)p[_.id]&&(p[_.id].state="off");v&&p[v.id]&&(p[v.id].state="off",v.aux?.power&&p[v.aux.power]&&(p[v.aux.power].state="1.2")),this.syncDemoLampGroups()}this.notify("ok",`${r}已关闭：${m.join(" · ")}`,2200),this.requestUpdate();return}if(this.ha?.callService){this.batchBusy=!0,this.notify("info",`正在关闭${r}（${m.join(" · ")}）…`);try{const p=[],_=[...d.filter(b=>b.kind==="light").map(b=>b.id),...c],x=d.filter(b=>b.kind==="switch").map(b=>b.id);_.length&&p.push(this.ha.callService("light","turn_off",{entity_id:_})),x.length&&p.push(this.ha.callService("switch","turn_off",{entity_id:x})),h.length&&p.push(this.ha.callService("climate","turn_off",{entity_id:h.map(b=>b.id)}));for(const b of u)b.aux?.stop&&p.push(this.ha.callService("button","press",{entity_id:b.aux.stop}));f.length&&p.push(this.ha.callService("fan","turn_off",{entity_id:f.map(b=>b.id)})),g.length&&p.push(this.ha.callService("humidifier","turn_off",{entity_id:g.map(b=>b.id)})),v&&p.push(this.ha.callService("media_player","turn_off",{entity_id:v.id}).catch(()=>{})),await Promise.allSettled(p),this.notify("ok",`${r}已关闭：${m.join(" · ")}`,2200)}catch{this.notify("err",`${r}批量关闭失败，请核对设备`)}finally{this.batchBusy=!1,this.requestUpdate()}}}}device(e,n=!1){const s=this.state(e),r=s?.attributes,a=ft(s)&&!this.offline&&!this.pending.has(e.id),o=this.cfg.demo||!!r?.supported_color_modes?.some(M=>!["onoff","unknown"].includes(M)),l=e.track&&((r?.supported_features??0)&4||this.cfg.demo)&&He(s)!=null||e.kind==="light"&&e.lamp&&o,d=Math.round((e.track?He(s)??0:ls(s))*100),c=this.dragValues.get(e.id+":row"),h=c??d,u=c!==void 0&&c!==d,f=this.ha?.states,g=e.appliance==="washer"?jn(e,f):e.appliance==="dishwasher"?Kn(e,f):e.appliance==="vacuum"?f?.[e.aux?.cleaning??""]?.state==="on"||s?.state==="cleaning":e.appliance==="tv"?Zs(e,f):e.appliance==="bath_heater"?Xd(e,f):e.kind==="climate"?ft(s)&&s?.state!=="off":e.track?d>0:s?.state==="on"||s?.state==="playing",v=Pn(e,this.ha?.states),m=e.name==="电视"&&e.aux?.power?Number(this.ha?.states[e.aux.power]?.state):NaN,p=e.appliance?nn(e,this.ha?.states,this.cfg.names):Number.isFinite(m)?m>18?`开机 · ${Math.round(m)}W`:"待机":Ue(e,s)+(n&&e.kind==="climate"&&ft(s)&&s?.state!=="off"&&r?.temperature!=null?" · "+r.temperature+"°":""),_=this.pending.has(e.id)?"执行中…":u?`当前 ${d}% · 目标 ${h}%`:p,x=n?zo(e):Ge(e),b=e.id+":row",S=M=>{const L=this.rowSliderDrags.get(b);L?.committed||(L&&(L.committed=!0),this.rowSliderDrags.delete(b),this.dragValues.delete(b),this.preview3dValues.delete(e.id),this.control(e,M),this.requestUpdate())},A=M=>{a&&this.rowSliderDrags.set(b,{pointerId:M.pointerId,dirty:!1,committed:!1,val:h})},w=M=>{const L=M.target,k=Number(L.value);L.style.setProperty("--p",k+"%");const U=this.rowSliderDrags.get(b);U?(U.dirty=!0,U.val=k,U.committed=!1):this.rowSliderDrags.set(b,{pointerId:null,dirty:!0,committed:!1,val:k}),this.dragValues.set(b,k),e.track&&this.preview3dValues.set(e.id,k/100),this.requestUpdate()},O=M=>{const L=this.rowSliderDrags.get(b);L&&("pointerId"in M&&L.pointerId!=null&&M.pointerId!==L.pointerId||(L.dirty&&!L.committed?S(L.val):L.dirty||window.setTimeout(()=>{const k=this.rowSliderDrags.get(b);k===L&&!k.dirty&&(this.rowSliderDrags.delete(b),this.dragValues.delete(b),this.preview3dValues.delete(e.id),this.requestUpdate())},60)))},E=()=>{this.rowSliderDrags.delete(b),this.dragValues.delete(b),this.preview3dValues.delete(e.id),this.requestUpdate()};return I`<div class="device-wrap ${g?"lit":""} ${v?`has-${v.level}`:""} ${this.detail===e?"selected":""}">
    <div class="device">
     <button class="detail" data-item-id=${e.id} title=${Ge(e)} @click=${()=>this.open(e)}>
      <span>${cr(e)}</span><b>${x}</b><small>${_}</small>
      ${e.lamp?Z:I`<em>${Nt("right")}</em>`}
     </button>
     ${e.lamp?I`<button class="power" aria-label=${x+(g?" 关灯":" 开灯")} aria-pressed=${g} ?disabled=${!a}
      @click=${()=>this.control(e)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v10 M6 5a9 9 0 1 0 12 0"/></svg></button>`:Z}
    </div>
    ${v?I`<div class="device-alert ${v.level}">${v.level==="urgent"?"⚠ ":"提醒："}${v.text}</div>`:Z}
    ${l?I`<input type="range" aria-label=${x+(e.track?" 开度":" 亮度")} min="0" max="100" step="1"
      data-id=${e.id} ?disabled=${!a} .value=${lr(String(h))} style=${lr("--p:"+h+"%;--fill:"+(e.track?"#59967f":"#e7ad48"))}
      @pointerdown=${A}
      @input=${w}
      @pointerup=${O}
      @touchend=${O}
      @pointercancel=${E}
      @change=${M=>S(Number(M.target.value))}>`:Z}
   </div>`}climate(e,n){const s=this.state(e),r=s?.attributes,a=o=>ft(s)&&typeof o=="number"?o+"°":"—";return I`<div class="ac">
   <button class="unit ${ft(s)&&s?.state!=="off"?"active":""}" data-item-id=${e.id} @click=${()=>this.open(e)}>
    <span class="row">空调　·　${Ue(e,s)}</span><strong>${a(r?.temperature)}</strong>
    <small>设定温度　 /　 空调回风 ${a(r?.current_temperature)}</small><span class="go">调节${Nt("right")}</span>
   </button>
   ${n.length?I`<div class="modes">${n.map(o=>I`<button data-item-id=${o.id} class=${this.state(o)?.state==="on"?"enabled":""}
    ?disabled=${!ft(this.state(o))||this.offline} @click=${()=>this.open(o)}>${o.name}</button>`)}</div>`:Z}
  </div>`}roomState(e){const n=this.cfg.items.filter(o=>o.room===e),s=n.filter(o=>["温度","湿度"].includes(o.name)&&ft(this.state(o))).slice(0,2).map(o=>Ue(o,this.state(o))),r=n.filter(o=>o.bulb&&this.state(o)?.state==="on").length;r&&s.push(r+" 处亮灯");for(const o of n.filter(l=>l.appliance)){if(o.appliance==="washer"&&Zn(o,this.ha?.states)>0)s.push("洗衣 "+Zn(o,this.ha?.states)+"分");else if(o.appliance==="dishwasher"&&Jn(o,this.ha?.states)>0)s.push("洗碗 "+Jn(o,this.ha?.states)+"分");else if(o.appliance==="fridge")s.push(nn(o,this.ha?.states,this.cfg.names));else if(o.appliance==="bath_heater"){const d=xn(o,this.ha?.states);d.length&&s.push("浴霸 "+d[0])}const l=Pn(o,this.ha?.states);l&&s.push(l.text)}const a=this.cfg.items.find(o=>o.appliance==="vacuum");return a&&this.vacuumActiveRoom(a)===e&&s.push("扫地机清扫中"),s.join(" · ")||`${n.filter(o=>!o.ac).length} 项设备`}vacuumActiveRoom(e){return!e.aux||!this.ha?.states?"":this.ha.states[e.aux.cleaning]?.state==="on"||this.ha.states[e.id]?.state==="cleaning"?Do(this.ha.states[e.aux.room]?.state):""}async callAux(e,n,s,r,a,o){const l=this.ha?.states[e];if(this.offline||!o?.fireAndForget&&this.pending.has(e))return;if(clearTimeout(this.confirmTimer),this.confirmKey="",this.cfg.demo){l&&a?.(l),this.notify("ok",o?.fireAndForget?"按键已发送":"设置已更新",1600);return}if(!this.ha?.callService)return;if(o?.fireAndForget){this.notify("info","指令已发送",1200);try{await this.ha.callService(n,s,r)}catch{this.notify("err","指令发送失败，请检查设备")}return}const d=l?.state,c=JSON.stringify(l?.attributes),h={label:"设备",matches:u=>u.state!==d||JSON.stringify(u.attributes)!==c,timer:window.setTimeout(()=>{this.pending.get(e)===h&&(this.pending.delete(e),this.notify("warn","设备回报超时，请核对状态"))},5e3)};this.pending.set(e,h),this.notify("info","指令执行中…");try{await this.ha.callService(n,s,r)}catch{this.pending.get(e)===h&&(clearTimeout(h.timer),this.pending.delete(e)),this.notify("err","指令发送失败，请检查设备")}}roomVacuumCta(){const e=this.cfg.items.find(c=>c.appliance==="vacuum"),n=this.room?this.roborockSegs[this.room]:void 0;if(!e||n==null||this.tab==="edit")return Z;const s=this.state(e);if(this.ha?.states[e.aux?.cleaning??""]?.state==="on"||s?.state==="cleaning")return I`<button class="room-vacuum-cta active" @click=${()=>this.open(e)}>
    ${cr(e)}
    <span>${nn(e,this.ha?.states,this.cfg.names)} · 查看</span><em>${Nt("right")}</em></button>`;const a="vac:"+this.room,o=this.confirmKey===a,l=this.offline||!ft(s)||this.pending.has(e.id);return I`<button class="room-vacuum-cta ${o?"armed":""}" ?disabled=${l} @click=${()=>{if(!o){clearTimeout(this.confirmTimer),this.confirmKey=a,this.confirmTimer=window.setTimeout(()=>{this.confirmKey="",this.requestUpdate()},3500),this.requestUpdate();return}this.activeCleanRoomsList=[this.room],this.callAux(e.id,"vacuum","send_command",{entity_id:e.id,command:"app_segment_clean",params:[n]},c=>{c.state="cleaning",e.aux&&this.ha?.states[e.aux.cleaning]&&(this.ha.states[e.aux.cleaning].state="on"),e.aux&&this.ha?.states[e.aux.charging]&&(this.ha.states[e.aux.charging].state="off"),e.aux&&this.ha?.states[e.aux.status]&&(this.ha.states[e.aux.status].state="segment_cleaning"),e.aux&&this.ha?.states[e.aux.room]&&(this.ha.states[e.aux.room].state=this.cfg.names[this.room])})}}>
   ${cr(e)}
   <span>${o?`再次点击确认派扫地机扫${this.cfg.names[this.room]}`:`派扫地机清扫${this.cfg.names[this.room]}`}</span>
  </button>`}async invoke(e,n,s,r,a){const o=this.state(e);if(!o||this.offline||!ft(o)||this.pending.has(e.id))return;clearTimeout(this.confirmTimer),this.confirmKey="";const l=Ge(e);if(this.cfg.demo){if(a?.(o),e.lamp){const u=o.state==="on";for(const f of this.roomLights(e))f.state=u?"on":"off",o.attributes.brightness!=null&&(f.attributes.brightness=o.attributes.brightness),o.attributes.color_temp_kelvin!=null&&(f.attributes.color_temp_kelvin=o.attributes.color_temp_kelvin);for(const f of this.cfg.items.filter(g=>g.lamp&&g.room===e.room&&!g.bulb)){const g=this.roomLights(f),v=this.state(f);v&&g.length&&(v.state=g.some(m=>m.state==="on")?"on":"off")}}this.notify("ok",l+" 已更新",1600);return}if(!this.ha?.callService)return;const d=o.state,c=JSON.stringify(o.attributes),h={label:l,matches:u=>u.state!==d||JSON.stringify(u.attributes)!==c,timer:window.setTimeout(()=>{this.pending.get(e.id)===h&&(this.pending.delete(e.id),this.notify("warn",l+" 回报超时，请核对状态"))},e.track?18e3:5e3)};this.pending.set(e.id,h),this.notify("info",l+" 执行中…");try{await this.ha.callService(n,s,r)}catch{this.pending.get(e.id)===h&&(clearTimeout(h.timer),this.pending.delete(e.id)),this.notify("err",l+" 操作失败，请检查设备")}}nativeMoreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}detailHost(){return{demo:!!this.cfg.demo,offline:this.offline,roomName:e=>this.cfg.names[e]??e,roomNames:()=>this.cfg.names,state:e=>this.state(e),stateById:e=>this.ha?.states[e],allStates:()=>this.ha?.states??{},itemsInRoom:e=>this.cfg.items.filter(n=>n.room===e),pending:e=>this.pending.has(e),invoke:(e,n,s,r,a)=>{this.invoke(e,n,s,r,a)},callAux:(e,n,s,r,a,o)=>{this.callAux(e,n,s,r,a,o)},openItem:e=>this.open(e),nativeMoreInfo:e=>this.nativeMoreInfo(e),renderDevice:e=>this.device(e),dragVal:(e,n)=>this.dragValues.get(e+":"+n),setDrag:(e,n,s,r)=>{const a=e+":"+n;if(s==null){this.dragValues.delete(a),r?.entityIds?r.entityIds.forEach(o=>this.preview3dValues.delete(o)):this.preview3dValues.delete(e);for(const o of this.preview3dValues.keys()){const l=this.cfg.items.find(d=>d.id===o);l&&(l.id===e||this.detail&&l.room===this.detail.room&&l.track)&&this.preview3dValues.delete(o)}}else if(this.dragValues.set(a,s),r?.preview3d!=null){const o=r.entityIds??[e];for(const l of o)this.preview3dValues.set(l,r.preview3d)}this.requestUpdate()},curtainLinked:e=>this.linkedCurtains.has(e),toggleCurtainLinked:e=>{this.linkedCurtains.has(e)?this.linkedCurtains.delete(e):this.linkedCurtains.add(e),this.requestUpdate()},confirmKey:this.confirmKey,armConfirm:e=>{clearTimeout(this.confirmTimer),this.confirmKey=e,this.confirmTimer=window.setTimeout(()=>{this.confirmKey="",this.requestUpdate()},3500),this.requestUpdate()},cameraBust:this.cameraBust,bumpCamera:()=>{this.cameraBust=Date.now(),this.requestUpdate()},roborockSegments:()=>this.roborockSegs,selectedRooms:()=>this.cleanSelection,activeCleanRooms:()=>this.activeCleanRoomsList,setActiveCleanRooms:e=>{this.activeCleanRoomsList=e,this.requestUpdate()},toggleSelectRoom:e=>{this.cleanSelection=this.cleanSelection.includes(e)?this.cleanSelection.filter(n=>n!==e):[...this.cleanSelection,e],this.requestUpdate()},clearSelectedRooms:()=>{this.cleanSelection=[],this.requestUpdate()},mapZoom:this.mapZoom,toggleMapZoom:()=>{this.mapZoom=!this.mapZoom,this.requestUpdate()},showVacTrail:this.showVacTrail,toggleVacTrail:()=>{this.showVacTrail=!this.showVacTrail,this.schedule(),this.requestUpdate()},refreshVacPath:()=>{this.fetchVacPath(!0)},progOpen:e=>this.progDrawers.has(e),toggleProgOpen:(e,n)=>{n??!this.progDrawers.has(e)?this.progDrawers.add(e):this.progDrawers.delete(e),this.requestUpdate()}}}details(e){return pl(e.id,Ox(e,this.detailHost()))}switchTab(e){e==="edit"&&this.tab!=="edit"&&(this.beforeEdit=this.tab,this.draft=[...this.pins],this.isBottomSheet&&(this.sheetSnap="full")),this.tab=e,this.feedback=null,this.requestUpdate(),this.renderRoot.querySelector(".list")?.scrollTo(0,0)}savePins(){try{localStorage.setItem(this.pinKey,JSON.stringify(this.draft))}catch{this.notify("err","无法保存，请允许本地存储");return}this.pins=[...this.draft],this.switchTab("quick"),this.notify("ok","常用设备已保存",1800)}moveDraft(e,n){const s=e+n;if(s<0||s>=this.draft.length)return;const r=[...this.draft];[r[e],r[s]]=[r[s],r[e]],this.draft=r,this.requestUpdate()}replaceDraftLast(e){if(this.draft.includes(e))return;const n=[...this.draft];n.length>=us?n[n.length-1]=e:n.push(e),this.draft=n,this.requestUpdate()}tabs(){return this.tab==="edit"?I`<div class="tabs">
   <button @click=${()=>this.switchTab(this.beforeEdit)}>取消</button>
   <button @click=${()=>{this.draft=oh(this.room,this.roomItems),this.requestUpdate()}}>恢复默认</button>
   <button class="on" ?disabled=${!this.draft.length} @click=${this.savePins}>完成 ${this.draft.length}/${us}</button>
  </div>`:I`<div class="tabs" role="tablist">
   <button role="tab" aria-selected=${this.tab==="quick"} class=${this.tab==="quick"?"on":""} @click=${()=>this.switchTab("quick")}>常用</button>
   <button role="tab" aria-selected=${this.tab==="all"} class=${this.tab==="all"?"on":""} @click=${()=>this.switchTab("all")}>全部 · ${this.roomItems.length}</button>
   <button @click=${()=>this.switchTab("edit")}>编辑常用</button>
  </div>`}liveCards(){const e=[],n=this.ha?.states;if(!n)return e;const s=new Set;for(const a of this.cfg.items){const o=Pn(a,n);if(!o)continue;s.add(a.id);const l=a.appliance==="washer"&&jn(a,n),d=l?Zn(a,n):0,c=a.appliance==="dishwasher"&&Kn(a,n),h=c?Jn(a,n):0,u=l?d:c?h:0;e.push({key:"al:"+a.id,kind:o.level,title:`${this.cfg.names[a.room]} · ${zo(a)}`,sub:l||c?`${nn(a,n,this.cfg.names)} · ${o.text}`:o.text,badge:o.level==="urgent"?"告警":u>0?`剩 ${u}分 · 提醒`:"提醒",action:()=>this.open(a,a.room)})}for(const a of this.cfg.items){if(s.has(a.id))continue;const o=this.state(a);if(a.appliance==="washer"&&jn(a,n)){const l=Zn(a,n);e.push({key:"run:"+a.id,kind:"active",title:"滚筒洗衣机",sub:`${nn(a,n,this.cfg.names)}`,badge:l>0?`剩 ${l}分`:"运行中",action:()=>this.open(a,a.room)})}else if(a.appliance==="dishwasher"&&Kn(a,n)){const l=Jn(a,n);e.push({key:"run:"+a.id,kind:"active",title:"洗碗机",sub:`${nn(a,n,this.cfg.names)}`,badge:l>0?`剩 ${l}分`:"洗涤中",action:()=>this.open(a,a.room)})}else if(a.appliance==="vacuum"&&this.vacRunning())e.push({key:"run:"+a.id,kind:"active",title:"扫地机",sub:nn(a,n,this.cfg.names),badge:"清扫中",action:()=>this.open(a,a.room)});else if(a.kind==="climate"&&ft(o)&&o?.state!=="off")e.push({key:"run:"+a.id,kind:"active",title:`${this.cfg.names[a.room]}空调`,sub:`${Ue(a,o)} · 设定 ${o?.attributes.temperature??"—"}°C`,badge:"运行中",action:()=>this.open(a,a.room)});else if(a.appliance==="tv"&&(o?.state==="on"||Number(n[a.aux?.power??""]?.state)>18))e.push({key:"run:"+a.id,kind:"active",title:"客厅电视",sub:nn(a,n,this.cfg.names),badge:"已开机",action:()=>this.open(a,a.room)});else if(a.appliance==="bath_heater"&&xn(a,n).length>0){const l=xn(a,n);e.push({key:"run:"+a.id,kind:"active",title:a.name,sub:nn(a,n,this.cfg.names),badge:l[0]+"中",action:()=>this.open(a,a.room)})}}const r=this.cfg.items.filter(a=>a.bulb&&this.state(a)?.state==="on").length;return e.push({key:"summary:lights",kind:"info",title:`全屋照明 · ${r} 处亮灯`,sub:r>0?"点击查看并快速关闭":"当前全部关闭",badge:"照明",action:()=>{this.onlyLitLights=r>0,this.choose("","照明")}}),e}renderScenePills(e=!1){const n=Js(this.cfg.items,this.ha?.states),s=this.offline||this.batchBusy;return I`
   <button class="sc-pill sc-away" ?disabled=${s||this.missingScript("home_scene_away")} @click=${()=>this.runHomeScene("away")}>
    ${De("away")}<span>${e?"离家":"一键离家"}</span>
   </button>
   <button class="sc-pill sc-home" ?disabled=${s||this.missingScript("home_scene_home")} @click=${()=>this.runHomeScene("home")}>
    ${De("home")}<span>回家</span>
   </button>
   <button class="sc-pill sc-sleep" ?disabled=${s||this.missingScript("home_scene_sleep")} @click=${()=>this.runHomeScene("sleep")}>
    ${De("sleep")}<span>晚安</span>
   </button>
   <button class="sc-pill sc-movie" ?disabled=${s||this.missingScript("home_scene_movie")} @click=${()=>this.runHomeScene("movie")}>
    ${De("movie")}<span>观影</span>
   </button>
   ${n.litLights>0?I`<button class="sc-pill sc-off" ?disabled=${s||this.missingScript("home_all_lights_off")} @click=${()=>this.runAllLightsOff()}>
    ${De("lights_off")}<span>关灯 ${n.litLights}</span>
   </button>`:Z}
  `}renderSceneDock(){return this.isMobileHome||this.drawer||this.room||this.layer!=="全屋"?Z:I`<div class="scene-dock" role="toolbar" aria-label="全屋快捷场景">${this.renderScenePills(!1)}</div>`}renderAwayModal(){if(!this.awayConfirm)return Z;const e=jd(this.cfg.items,this.ha?.states,this.cfg.names),n=this.offline||this.batchBusy;return I`<div class="away-backdrop" role="dialog" aria-modal="true" aria-labelledby="away-title"
    @click=${s=>{s.target===s.currentTarget&&(this.awayConfirm=!1,this.requestUpdate())}}>
   ${er}
   <div class="away-sheet">
    <div class="away-head">
     <div class="away-title-wrap">
      <span class="away-ico">${De("away")}</span>
      <div><h3 id="away-title">离家前确认</h3><small>仅关闭下列开启中的设备</small></div>
     </div>
     <button class="close" aria-label="关闭预检" @click=${()=>{this.awayConfirm=!1,this.requestUpdate()}}>${Nt("close")}</button>
    </div>
    ${e.alerts.length?I`<div class="away-alerts">${e.alerts.map(s=>I`
     <div class="mi-warn-bar">⚠ 出门前请检查：${s.text}</div>
    `)}</div>`:Z}
    <div class="away-block">
     <span class="away-sec">${e.total?`即将关闭（${e.total} 项）`:"当前状态"}</span>
     ${e.total?I`<div class="away-chips">${e.chips.map(s=>I`<span class="away-chip">${s}</span>`)}</div>
      ${e.lightRooms.length||e.climateRooms.length?I`<p class="away-detail">
       ${e.lightRooms.length?`亮灯房间：${e.lightRooms.join("、")}`:""}
       ${e.lightRooms.length&&e.climateRooms.length?" · ":""}
       ${e.climateRooms.length?`运行空调：${e.climateRooms.join("、")}`:""}
      </p>`:Z}`:I`<p class="away-clean">全屋灯光、空调、浴霸、风扇及电视均已关闭</p>`}
    </div>
    ${e.keeping.length?I`<div class="away-keep">
     <span class="away-keep-tag">${De("shield")} 自动保护 · 保持运行</span>
     ${e.keeping.map(s=>I`<small>${s.name}（${s.detail}）</small>`)}
    </div>`:Z}
    <p class="away-note">窗帘、冰箱、网络设备和离线设备不参与离家关闭。</p>
    <div class="away-actions">
     <button class="mi-pill" @click=${()=>{this.awayConfirm=!1,this.requestUpdate()}}>取消</button>
     <button class="mi-primary-btn away-go" ?disabled=${n||this.missingScript("home_scene_away")} @click=${()=>this.runHomeScene("away")}>
      ${e.total?`确认离家（关 ${e.total} 项）`:"确认执行离家检查"}
     </button>
    </div>
   </div>
  </div>`}renderHomeTray(){if(!this.isMobileHome)return Z;const e=this.liveCards(),n=this.layoutMode==="tablet-portrait";return I`<section class="home-tray ${n?"compact":""}" aria-label="家中动态与快捷场景">
   ${er}
   <div class="scene-strip">${this.renderScenePills(!0)}</div>
   <div class="tray-head">正在运行与提醒</div>
   <div class="live-grid">${e.slice(0,n?4:6).map(s=>I`<button class="live-card ${s.kind}" @click=${s.action}>
    <span class="live-badge">${s.badge}</span><b>${s.title}</b><small>${s.sub}</small>
   </button>`)}</div>
  </section>`}renderRoomPowerBar(e="all"){if(!this.room||this.detail||this.tab==="edit")return Z;const n=Yd(this.room,this.cfg.items,this.ha?.states);let s="",r=0;if(e==="lights")r=n.lights.length+n.ambientIds.length,s=r?`${r} 盏照明开启`:"";else if(e==="env"){const l=[];n.climates.length&&l.push(`${n.climates.length}空调`),n.bathHeaters.length&&l.push("浴霸"),n.fans.length&&l.push(`${n.fans.length}风扇`),n.humidifiers.length&&l.push("加湿器"),r=n.climates.length+n.bathHeaters.length+n.fans.length+n.humidifiers.length,s=l.join(" · ")}else r=n.count,s=n.summary;if(!r)return Z;const a=this.offline||this.batchBusy,o=e==="lights"?"关本房灯":e==="env"?"关本房环境":"一键关闭";return I`<div class="room-power-bar">
   <div class="rpb-meta"><i class="rpb-dot" aria-hidden="true"></i><span>开启中：<b>${s}</b></span></div>
   <button class="rpb-btn" ?disabled=${a} @click=${()=>this.runRoomOff(this.room,e)}>
    ${De("power")}<span>${o}</span>
   </button>
  </div>`}panel(){if(this.detail)return this.details(this.detail);if(this.room&&this.layer!=="全屋"){const b=this.cfg.items.filter(A=>A.room===this.room&&Uo(A,this.layer)&&!A.ac),S=this.layer==="照明"?"lights":this.layer==="环境"?"env":null;return I`${S?this.renderRoomPowerBar(S):Z}
   <div class="filter-banner">
    <span>当前筛选：<b>${this.layer}</b>（${b.length} 项）</span>
    <button class="mi-mini-pill" @click=${()=>{this.layer="全屋",this.requestUpdate()}}>查看全部设备</button>
   </div>
   ${b.length?fl(b,A=>A.id,A=>this.device(A)):I`<div class="empty-note">${this.cfg.names[this.room]}暂无「${this.layer}」类设备</div>`}`}if(this.room&&this.tab==="quick"){const b=this.roomItems,S=b.some(A=>A.lamp);return I`
    ${this.renderRoomPowerBar("all")}
    ${S&&!this.lampHintDismissed?I`<div class="lamp-tip">
     <span>轻点灯标开关，长按调光</span>
     <button type="button" @click=${()=>{this.lampHintDismissed=!0;try{localStorage.setItem("atlas.lampHint.v1","1")}catch{}this.requestUpdate()}}>知道了</button>
    </div>`:Z}
    <div class="quick">${this.pins.map(A=>{const w=b.find(O=>O.id===A);return w?pl(A,this.device(w,!0)):Z})}</div>${this.roomVacuumCta()}`}if(this.room&&this.tab==="edit"){const b=this.draft.map(w=>this.roomItems.find(O=>O.id===w)).filter(w=>!!w),S=this.roomItems.filter(w=>!this.draft.includes(w.id)),A=this.draft.length>=us;return I`<small class="edit-help">可上移、下移排序或直接替换末项，仅保存在本机。</small>
    <div class="caption">已选常用（${b.length}/${us}）</div>
    ${b.map((w,O)=>I`<div class="edit-row chosen">
     <span class="edit-num">${O+1}</span>
     <div class="edit-meta"><b>${Ge(w)}</b><small>${w.group}</small></div>
     <div class="edit-ops">
      <button aria-label="上移" ?disabled=${O===0} @click=${()=>this.moveDraft(O,-1)}>${Nt("arrow-up")}</button>
      <button aria-label="下移" ?disabled=${O===b.length-1} @click=${()=>this.moveDraft(O,1)}>${Nt("arrow-down")}</button>
      <button class="rm" aria-label="移除" @click=${()=>{this.draft=this.draft.filter(E=>E!==w.id),this.requestUpdate()}}>${Nt("close")}</button>
     </div>
    </div>`)}
    ${S.length?I`<div class="caption">其余设备（${S.length}）</div>
     ${S.map(w=>I`<div class="edit-row">
      <div class="edit-meta"><b>${Ge(w)}</b><small>${w.group}</small></div>
      <button class="edit-add ${A?"replace":""}" @click=${()=>A?this.replaceDraftLast(w.id):(this.draft=[...this.draft,w.id],this.requestUpdate())}>
       ${A?"替换末项":"+ 添加"}
      </button>
     </div>`)}`:Z}`}const e=!this.room&&this.layer==="全屋",n=Js(this.cfg.items,this.ha?.states),s=this.offline||this.batchBusy;if(e)return I`
   <div class="roomList">${Object.entries(this.cfg.names).map(([b,S])=>I`
    <button class="roomRow" @click=${()=>this.choose(b)}><b>${S}</b><small>${this.roomState(b)}</small><em>${Nt("right")}</em></button>`)}</div>
   <div class="scene-card">
    <div class="scene-card-head"><span>全屋场景</span><small>${n.litLights} 灯 · ${n.onClimates} 空调</small></div>
    <div class="scene-grid">
     <button class="sc-tile sc-away" ?disabled=${s||this.missingScript("home_scene_away")} @click=${()=>this.runHomeScene("away")}>${De("away")}<b>一键离家</b><small>预检后全关</small></button>
     <button class="sc-tile sc-home" ?disabled=${s||this.missingScript("home_scene_home")} @click=${()=>this.runHomeScene("home")}>${De("home")}<b>回家模式</b><small>${this.night?"夜归迎宾灯":"日间采光"}</small></button>
     <button class="sc-tile sc-sleep" ?disabled=${s||this.missingScript("home_scene_sleep")} @click=${()=>this.runHomeScene("sleep")}>${De("sleep")}<b>晚安睡眠</b><small>留卧室空调</small></button>
     <button class="sc-tile sc-movie" ?disabled=${s||this.missingScript("home_scene_movie")} @click=${()=>this.runHomeScene("movie")}>${De("movie")}<b>客厅观影</b><small>暖光+合帘</small></button>
    </div>
    <div class="scene-quick-off">
     <button class="batch-mini ${n.litLights?"active":""}" ?disabled=${s||!n.litLights||this.missingScript("home_all_lights_off")} @click=${()=>this.runAllLightsOff()}>
      ${De("lights_off")}<span>${n.litLights?`全屋关灯 (${n.litLights})`:"全屋灯已关"}</span>
     </button>
     <button class="batch-mini ${n.onClimates?"active":""}" ?disabled=${s||!n.onClimates||this.missingScript("home_all_climate_off")} @click=${()=>this.runAllClimateOff()}>
      ${De("climate_off")}<span>${n.onClimates?`全屋关空调 (${n.onClimates})`:"空调已全关"}</span>
     </button>
    </div>
   </div>`;let r=this.cfg.items.filter(b=>(!this.room||b.room===this.room)&&Uo(b,this.layer));const a=b=>{const S=this.state(b);return b.kind==="climate"?ft(S)&&S?.state!=="off":b.kind==="fan"||b.kind==="humidifier"?S?.state==="on":!1},o=!this.room&&this.layer==="环境"?r.filter(a).length:0;if(!this.room&&this.layer==="照明"&&this.onlyLitLights&&(r=r.filter(b=>this.state(b)?.state==="on")),!this.room&&this.layer==="环境"&&this.onlyActiveEnv&&(r=r.filter(a)),!this.room&&this.layer==="安防"){const b=S=>{const A=this.state(S);return S.kind==="binary_sensor"&&A?.state==="on"?0:S.name==="人体存在"&&A?.state==="someone"?1:S.kind==="camera"?2:S.kind==="binary_sensor"?3:4};r=[...r].sort((S,A)=>b(S)-b(A))}const l=this.room?r.find(b=>b.kind==="climate"):void 0,d=new Map;for(const b of r){if(b.ac||l===b)continue;const S=this.room?b.track?"窗帘":b.group:this.cfg.names[b.room];d.has(S)||d.set(S,[]),d.get(S).push(b)}const c=n.litLights,h=!this.room&&this.layer==="照明",u=h&&d.size>0&&[...d.keys()].every(b=>this.collapsedGroups.has(b)),f=new Map(Object.entries(this.cfg.names).map(([b,S])=>[S,b])),g=this.cfg.items.find(b=>b.appliance==="fridge"),v=this.cfg.items.find(b=>b.appliance==="dishwasher"),m=this.cfg.items.find(b=>b.kind==="binary_sensor"),p=m&&this.state(m)?.state==="on",_=g&&this.ha?.states[g.aux?.door??""]?.state==="on",x=v&&this.ha?.states[v.aux?.door_closed??""]?.state==="off";return I`
   ${this.room&&this.tab==="all"?this.renderRoomPowerBar("all"):Z}
   ${!this.room&&this.layer==="照明"?I`
    <button class="batch-hero ${c?"active":""}" ?disabled=${s||!c||this.missingScript("home_all_lights_off")} @click=${()=>this.runAllLightsOff()}>
     <span class="bh-ico">${De("lights_off")}</span>
     <div class="bh-txt"><b>${c?"一键关闭全屋灯光":"全屋灯光已关闭"}</b><small>${c?`当前 ${c} 盏开启，点击立即差分关闭`:"含 22 路主照明与 4 路卧室氛围灯"}</small></div>
     ${c?I`<span class="bh-badge">${c} 亮</span>`:Z}
    </button>
    <div class="layer-tools">
     <button class="mi-mini-pill ${this.onlyLitLights?"on":""}" aria-pressed=${this.onlyLitLights}
      @click=${()=>{this.onlyLitLights=!this.onlyLitLights,this.requestUpdate()}}>只看亮灯 (${c})</button>
     <button class="mi-mini-pill" @click=${()=>{if(u)this.collapsedGroups.clear();else for(const b of d.keys())this.collapsedGroups.add(b);this.requestUpdate()}}>${u?"展开各房":"折叠各房"}</button>
    </div>`:Z}
   ${!this.room&&this.layer==="环境"?I`
    <button class="batch-hero cool ${n.onClimates?"active":""}" ?disabled=${s||!n.onClimates||this.missingScript("home_all_climate_off")} @click=${()=>this.runAllClimateOff()}>
     <span class="bh-ico">${De("climate_off")}</span>
     <div class="bh-txt"><b>${n.onClimates?"一键关闭全屋空调":"全屋空调已关闭"}</b><small>${n.onClimates?`当前 ${n.onClimates} 台运行中，点击立即关闭`:"全屋 5 台空调均已待机"}</small></div>
     ${n.onClimates?I`<span class="bh-badge">${n.onClimates} 台</span>`:Z}
    </button>
    <div class="layer-tools">
     <button class="mi-mini-pill ${this.onlyActiveEnv?"on":""}" aria-pressed=${this.onlyActiveEnv}
      @click=${()=>{this.onlyActiveEnv=!this.onlyActiveEnv,this.requestUpdate()}}>只看运行中 (${o})</button>
     <button class="mi-mini-pill ${n.onEnvAux?"warn-pill":""}" ?disabled=${s||!n.onEnvAux||this.missingScript("home_all_env_aux_off")}
      @click=${()=>this.runAllEnvAuxOff()}>${n.onEnvAux?`关风扇/加湿/浴霸 (${n.onEnvAux})`:"风扇浴霸已关"}</button>
    </div>
    ${n.airFreshOn?I`<div class="env-note">客厅新风机运行中，批量关闭默认保持开启</div>`:Z}`:Z}
   ${!this.room&&this.layer==="遮阳"?I`
    <div class="batch-curtain-card">
     <div class="bc-head"><span>全屋窗帘批控</span><small>${n.openCurtains} / ${n.totalCurtains} 幅开启</small></div>
     <div class="mi-seg">
      <button ?disabled=${s||this.missingScript("home_curtains_preset")} @click=${()=>this.runCurtainsPreset("open")}>全开 100%</button>
      <button ?disabled=${s||this.missingScript("home_curtains_preset")} @click=${()=>this.runCurtainsPreset("daylight")}>柔光 / 过道</button>
      <button ?disabled=${s||this.missingScript("home_curtains_preset")} @click=${()=>this.runCurtainsPreset("close")}>全关 0%</button>
     </div>
    </div>`:Z}
   ${!this.room&&this.layer==="安防"?I`
    <div class="sec-patrol">
     <span class="sp-chip ${p?"warn":"ok"}">${p?"⚠ 厨房水浸":"✓ 水浸正常"}</span>
     <span class="sp-chip ${_?"warn":"ok"}">${_?"⚠ 冰箱门未关":"✓ 冰箱门已关"}</span>
     <span class="sp-chip ${x?"notice":"ok"}">${x?"洗碗机门开启":"✓ 洗碗机门已关"}</span>
    </div>`:Z}
   ${l?this.climate(l,r.filter(b=>b.ac)):Z}
   ${d.size?[...d].map(([b,S])=>{const A=h&&this.collapsedGroups.has(b),w=f.get(b),O=S.filter(M=>M.bulb&&this.state(M)?.state==="on").length+(w&&cs[w]&&this.ha?.states[cs[w]]?.state==="on"?1:0),E=S.filter(M=>this.state(M)?.state==="on").length;return I`${h?I`<div class="caption-row">
      <button class="caption-btn" aria-expanded=${!A}
       @click=${()=>{A?this.collapsedGroups.delete(b):this.collapsedGroups.add(b),this.requestUpdate()}}>
       <span>${b}</span><small>${E?`${E} 亮 / `:""}${S.length} 项${Nt(A?"right":"down")}</small>
      </button>
      ${O>0&&w?I`<button class="room-lite-off" ?disabled=${s}
       @click=${M=>{M.stopPropagation(),this.runRoomOff(w,"lights")}}>关本房</button>`:Z}
     </div>`:I`<div class="caption">${b}</div>`}
     ${A?Z:fl(S,M=>M.id,M=>this.device(M))}`}):I`<div class="empty-note">${this.onlyLitLights?"当前没有开启的灯具":this.onlyActiveEnv?"当前没有运行中的空调或环境设备":"暂无匹配设备"}</div>`}
   ${this.room?this.roomVacuumCta():Z}`}roomSignal(e){const n=this.cfg.items.filter(d=>d.room===e),s=n.some(d=>d.bulb&&this.state(d)?.state==="on"),r=n.map(d=>Pn(d,this.ha?.states)).filter(d=>d!=null),a=r.find(d=>d.level==="urgent"),o=a??r[0];return{classes:[s?"lit":"",o?"attention":"",a?"alert":""].filter(Boolean).join(" "),urgent:a,alert:o,description:(s?"，有灯开启":"")+(o?"，"+o.text:"")}}markers(){if(this.inspecting||!this.tags||this.tab==="edit"||this.drawer&&this.isBottomSheet&&this.sheetSnap==="full")return Z;if(!this.room)return Object.entries(this.cfg.names).map(([a,o])=>{const l=this.cfg.items.filter(w=>w.room===a&&Uo(w,this.layer));if(!l.length)return Z;const{classes:d,urgent:c,alert:h,description:u}=this.roomSignal(a),f=this.cfg.items.find(w=>w.appliance==="vacuum"),g=f&&this.vacuumActiveRoom(f)===a,v=l.find(w=>w.appliance==="washer"),m=v?Zn(v,this.ha?.states):0,p=l.find(w=>w.appliance==="dishwasher"),_=p?Jn(p,this.ha?.states):0,x=l.some(w=>w.name==="人体存在"&&this.state(w)?.state==="someone"),b=l.some(w=>w.kind==="camera");let S="";c?S=c.text.length>7?"设备告警":c.text:this.layer==="遮阳"?S=l.map(w=>He(this.state(w))==null?"—":Math.round(He(this.state(w))*100)+"%").join(" / "):this.layer==="环境"?S=l.filter(w=>w.name==="温度").slice(0,1).map(w=>Ue(w,this.state(w))).join(""):this.layer==="安防"?x?S="有人":b&&(S="监控中"):g?S="清扫中":m>0?S=`洗衣 ${m}分`:_>0?S=`洗碗 ${_}分`:h&&this.layer==="全屋"&&(S=h.text.length<=5?h.text:/盐|耗材|漂洗剂/.test(h.text)?"耗材提醒":"设备提醒");const A=o+u+(S&&!c&&S!==h?.text&&!S.endsWith("提醒")?"，"+S:"");return I`<button class="pin ${d}" aria-label=${A} title=${A}
     data-xyz=${this.cfg.plan.rooms[a].slice(0,2).join(",")}
     @pointerdown=${this.down} @pointermove=${this.move}
     @pointercancel=${()=>{this.drag=void 0,this.roomTap=!1}}
     @pointerup=${w=>{this.roomTap=!this.multiTouchLock&&this.drag?.pointer===w.pointerId&&this.drag.distance<=7,this.drag=void 0}}
     @click=${w=>{(!w.detail||this.roomTap)&&this.choose(a)}}>
     ${o}${S?I`<small>${S}</small>`:Z}</button>`});const e=this.cfg.items.filter(a=>(a.mapRoom??a.room)===this.room),n=this.cfg.items.find(a=>a.appliance==="vacuum"),s=n&&this.vacuumActiveRoom(n)===this.room&&n.room!==this.room?[n]:[];let r=[...e.filter(a=>a.track||a.bulb||a.appliance||a.pin||a.kind==="climate"||a.kind==="camera"||a.kind==="binary_sensor"),...s];if(this.mainW<=340){const a=e.find(o=>o.name==="射灯灯组");a&&r.filter(o=>o.spot!=null).length>=2&&(r=r.filter(o=>o.spot==null),r.push({...a,bulb:e.find(o=>o.spot!=null)?.bulb}))}return r.map(a=>{const[o,l]=this.cfg.plan.rooms[this.room],d=a.appliance==="vacuum"&&this.vacRunning(),c=d?this.vacTrail?.robot:void 0,[h,u,f]=c?[c[0],c[1],18]:d?[o,l,18]:a.pin??a.track??a.bulb??(a.kind==="climate"?Qd(this.cfg.plan,a.room):[o+(a.kind==="camera"?-36:32),l-46,0]),g=e.filter(w=>w.track).length===2,v=a.track&&g?(a.sheer?1:-1)*f*.24:0,m=a.appliance==="tv"&&a.aux?.power?Number(this.ha?.states[a.aux.power]?.state):NaN,p=a.appliance==="tv"&&(this.state(a)?.state==="on"||Number.isFinite(m)&&m>18),_=a.appliance==="washer"?jn(a,this.ha?.states):a.appliance==="dishwasher"?Kn(a,this.ha?.states):a.appliance==="vacuum"?this.ha?.states[a.aux?.cleaning??""]?.state==="on"||this.state(a)?.state==="cleaning":a.appliance==="airer"?this.ha?.states[a.aux?.light??""]?.state==="on":a.appliance==="tv"?p:a.appliance==="bath_heater"?Xd(a,this.ha?.states):this.state(a)?.state==="on",x=Pn(a,this.ha?.states),b=!!a.lamp&&a.appliance!=="bath_heater";let S="";if(a.track)S=(g?a.sheer?"纱帘":"布帘":"窗帘")+" "+Ue(a,this.state(a)).replace("开度 ","");else if(a.kind==="climate")S="空调";else if(a.kind==="water_heater")S="管线机 "+Ue(a,this.state(a)).replace(" °C","°");else if(a.appliance==="tv")S=p?"电视 开":"电视";else if(a.appliance==="bath_heater"){const w=xn(a,this.ha?.states);S=w.length?`浴霸 ${w[0]}`:this.state(a)?.state==="on"?"浴霸 照明":"浴霸"}else if(a.appliance==="airer"){const w=He(this.state(a));S=w!=null?`晾衣机 ${Math.round(w*100)}%`:"晾衣机"}else if(a.appliance==="fridge"){const w=this.ha?.states[a.aux?.fridge_temp??""]?.state,O=this.ha?.states[a.aux?.freezer_temp??""]?.state;S=this.ha?.states[a.aux?.door??""]?.state==="on"?"冰箱 门未关!":`冰箱 ${w??"—"}°/${O??"—"}°`}else if(a.appliance==="washer"){const w=Zn(a,this.ha?.states);S=w>0?`洗衣 ${w}分`:"洗衣机"}else if(a.appliance==="dishwasher"){const w=Jn(a,this.ha?.states);S=w>0?`洗碗 ${w}分`:"洗碗机"}else if(a.appliance==="vacuum"){const w=this.ha?.states[a.aux?.battery??""]?.state;S=_?"扫地机 清扫中":`扫地机 ${w&&w!=="unavailable"?Math.round(Number(w))+"%":""}`.trim()}else a.kind==="camera"&&(S=zo(a));const A=Ge(a);return I`<button class="pin marker ${S?"":"icon-only"} ${_?"lit":""} ${x?`attention alert-${x.level}`:""} ${this.detail===a?"selected":""}"
     title=${x?A+" · "+x.text:A}
     aria-label=${A+(_?"，已开启":"")+(x?"，"+x.text:"")+(b?"，轻点开关，长按详情":"，点击查看详情")}
     aria-pressed=${b?_:this.detail===a}
     @pointerdown=${w=>b&&this.pressLamp(w,a)}
     @pointermove=${this.moveLamp} @pointerup=${this.releaseLamp}
     @lostpointercapture=${this.cancelHold} @pointercancel=${this.cancelHold}
     @contextmenu=${w=>w.preventDefault()}
     data-xyz=${[h+v,u,a.pin?a.pin[2]:a.track?65:a.kind==="climate"?118:a.bulb?a.name.includes("挂灯")?75:(this.cfg.plan.ceiling??135)-6:38].join(",")}
     @click=${w=>{this.multiTouchLock||(!b||w.detail===0)&&this.open(a)}}>${cr(a)}${S}</button>`})}closeOptions(e=!0){this.optionsOpen=!1,this.requestUpdate(),e&&this.renderRoot.querySelector(".more-trigger")?.focus({preventScroll:!0})}viewOptions(){const e=this.sunMode==="自动";return I`<div class="options-wrap" @focusout=${n=>{this.optionsOpen&&n.relatedTarget instanceof Node&&!n.currentTarget.contains(n.relatedTarget)&&this.closeOptions(!1)}}>
   <button class="more-trigger" aria-label="更多视图设置" title="更多视图设置"
    aria-expanded=${this.optionsOpen} aria-controls="view-options"
    @click=${()=>{this.optionsOpen=!this.optionsOpen,this.requestUpdate()}}>${Nt("more")}</button>
   ${this.optionsOpen?I`<section id="view-options" aria-label="视图设置">
    <label>${Nt("palette")}模型主题
     <select class="theme-picker" aria-label="模型主题" @change=${this.changeTheme}>
      ${Object.entries(Hd).map(([n,s])=>I`<option value=${n} .selected=${n===this.theme}>${s}</option>`)}
     </select>
    </label>
    <button role="switch" aria-checked=${this.tags} @click=${()=>{this.tags=!this.tags,this.requestUpdate()}}>
     ${Nt("tags")}显示标记<span class="mi-switch" aria-hidden="true"></span>
    </button>
    <button role="switch" aria-checked=${e} @click=${()=>{this.sunMode=e?this.night?"夜景":"日间":"自动",this.requestUpdate()}}>${Nt("auto")}自动日照<span class="mi-switch" aria-hidden="true"></span></button>
    <button class="reset-view" @click=${()=>{this.closeOptions(),this.flatView=!1,this.model?.reset?.(),this.choose("","全屋")}}>${Nt("reset")}复位到全屋</button>
    <button @click=${()=>{this.full=!this.full,this.closeOptions()}}>
     ${Nt(this.full?"restore":"fullscreen")}${this.full?"退出全屏":"全屏"}
    </button>
   </section>`:Z}
  </div>`}render(){if(!this.cfg)return Z;const e=this.layoutMode,n=this.room?this.cfg.names[this.room]:this.layer,s=this.cfg.items.filter(p=>p.bulb&&this.state(p)?.state==="on").length,r=this.cfg.items.filter(p=>p.track&&(He(this.state(p))??0)>0).length,a=e==="mobile"&&this.mainW<460,o=this.offline?"连接中断 · 上次状态":this.room?this.roomState(this.room):a?`${s}灯亮 · ${r}帘开`:`${s} 处亮灯 · ${r} 幅窗帘打开`,l=!!this.detail&&(!!this.detail.appliance||!!this.detail.track||this.detail.kind==="climate"),d=[this.night?"night":"",this.full?"immersive":"",this.drawer&&!this.sidebarCollapsed?"expanded":"",`mode-${e}`,this.isBottomSheet?"bottom-sheet":"",this.isBottomSheet?`snap-${this.sheetSnap}`:"",this.isMobileHome?"mobile-home":"",e==="landscape-compact"?`ls-${this.landscapeMode}`:"",l?"rich-detail":""].filter(Boolean).join(" "),c=this.drawer&&!this.room&&this.layer==="全屋",h=this.room&&this.layer!=="全屋"?this.layer:"全屋",u=this.drawer?"返回"+h:"打开房间列表",f=this.flatView?"切换到立体":"切换到俯视",g=this.night?"切换到日间":"切换到夜景",v=this.sidebarCollapsed||this.landscapeMode==="map",m=v?"显示面板":this.inspecting?"仅看设备":"仅看地图";return I`<main class=${d}>
   ${this.optionsOpen?I`<div class="options-dismiss" aria-hidden="true" @click=${()=>this.closeOptions()}></div>`:Z}
   <header ?inert=${this.awayConfirm}>${er}
    <button class="identity" aria-label=${u} aria-describedby="home-status" title=${u}
      @click=${()=>this.choose("",h,!this.drawer)}>
     <span class="location-title">
      ${this.drawer?Nt("left"):Z}${this.drawer&&h!=="全屋"?h:"全屋空间"}${this.drawer?Z:Nt("down")}
     </span>
     <small id="home-status">${this.cfg.demo?a?"模拟·":"模拟预览 · ":""}${o}</small>
    </button>
    <nav aria-label="视图工具">
     ${this.drawer&&(e==="landscape-compact"||this.sidebarCollapsed)?I`
      <button aria-label=${m} title=${m} @click=${()=>{this.sidebarCollapsed=!1,this.landscapeMode=v?"split":"map",this.requestUpdate()}}>${Nt("panel")}</button>`:Z}
     ${this.model?.flat||this.inspecting?Z:I`
      <button title=${f} aria-label=${f} @click=${()=>{this.flatView=!this.flatView,this.flatView?this.model?.top?.():this.model?.reset?.(),this.requestUpdate()}}>${Nt(this.flatView?"plan":"cube")}</button>`}
     <button aria-label=${g} title=${this.sunMode+" · "+g}
       @click=${()=>{this.sunMode=this.night?"日间":"夜景",this.requestUpdate()}}>
      ${Nt(this.night?"moon":"sun")}
     </button>
     ${this.viewOptions()}
    </nav>
   </header>
   <div class="body" ?inert=${this.optionsOpen}>
    <figure ?inert=${this.awayConfirm}>
     <div class="stage"><canvas @pointerdown=${this.down} @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${()=>this.drag=void 0}></canvas>
      <svg class="pin-leaders" aria-hidden="true"></svg>
      ${this.markers()}
     </div>
     ${er}
     ${this.renderHomeTray()}
     ${this.renderSceneDock()}
     <div class="bar" role="tablist" aria-label="功能分类">${Iv.map(p=>I`<button role="tab" aria-selected=${p===this.layer}
      class=${p===this.layer?"on":""} @click=${()=>this.choose("",p)}>${p}</button>`)}</div>
    </figure>
    ${this.feedback&&(!this.drawer||this.sidebarCollapsed)?I`<div class="stage-toast ${this.feedback.kind}" role="status">${this.feedback.text}</div>`:Z}
    ${this.renderAwayModal()}
    <aside ?inert=${this.awayConfirm||!this.drawer||this.sidebarCollapsed||e==="landscape-compact"&&this.landscapeMode==="map"}>
     ${er}
     ${this.isBottomSheet?I`<div class="sheet-handle" role="button" tabindex="0"
       aria-label=${`面板高度：${this.sheetSnap==="peek"?"收起":this.sheetSnap==="half"?"半展开":"完全展开"}，点击或上下拖动切换`}
       @pointerdown=${this.onSheetDown} @pointermove=${this.onSheetMove} @pointerup=${this.onSheetUp}
       @keydown=${p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),this.cycleSheetSnap())}}>
       <span></span>
      </div>`:Z}
     <div class="row">
      ${this.detail?I`<button class="return" @click=${this.leaveDetail}>${Nt("left")}返回${n}</button>`:c?I`<h2 class="rooms-heading">全部房间<small>${Object.keys(this.cfg.names).length}</small></h2>`:I`<select class="room-picker" aria-label="切换房间" @change=${p=>{const _=p.target.value;this.choose(_,this.layer)}}>
        <option value="" .selected=${!this.room}>${this.layer==="全屋"?"全屋房间":`全屋 · ${this.layer}`}</option>
        ${Object.entries(this.cfg.names).map(([p,_])=>I`<option .selected=${p===this.room} value=${p}>${_}${this.layer!=="全屋"?" · "+this.layer:""}</option>`)}
       </select>`}
      ${this.closeup?I`<button class="focus-toggle" @click=${()=>{this.showCloseup=!this.showCloseup,this.isBottomSheet&&this.sheetSnap==="full"&&(this.sheetSnap="half"),this.requestUpdate()}}>${Nt(this.inspecting?"plan":"cube")}${this.inspecting?"查看户型":"原位特写"}</button>`:Z}
      ${this.isBottomSheet?I`<button class="sheet-toggle" aria-label=${this.sheetSnap==="full"?"收起面板":"展开面板"} title=${this.sheetSnap==="full"?"半展开/收起":"完全展开"}
       @click=${this.cycleSheetSnap}>${Nt(this.sheetSnap==="full"?"down":this.sheetSnap==="peek"?"up":"expand")}</button>`:Z}
      ${e==="wide"?I`<button class="collapse-btn" aria-label="收起侧栏" title=${this.inspecting?"收起侧栏看设备":"收起侧栏看完整户型"}
       @click=${()=>{this.sidebarCollapsed=!0,this.requestUpdate()}}>${Nt("right")}</button>`:Z}
      <button class="close" aria-label="关闭面板返回全屋" title="关闭面板返回全屋" @click=${()=>this.choose("","全屋")}>${Nt("close")}</button>
     </div>
     ${this.room&&!this.detail&&this.layer==="全屋"?this.tabs():Z}
     <div class="list">${this.panel()}</div>
     ${this.feedback?I`<div class="footer ${this.feedback.kind}" role="status">${this.feedback.text}</div>`:Z}
    </aside>
   </div></main>`}}gt(xh,"styles",[ha(qh),ha(Yh)]),customElements.get("room-atlas-card")||customElements.define("room-atlas-card",xh)})();
