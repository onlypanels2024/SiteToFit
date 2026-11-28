import{C as D,D as w,c as C,l as O,t as d,u as b,x as v,y as S}from"./chunk-PP5WZ56C.js";import"./chunk-FSRPMVAS.js";var P="type.googleapis.com/google.protobuf.Int64Value",U="type.googleapis.com/google.protobuf.UInt64Value";function T(e,t){let n={};for(let i in e)e.hasOwnProperty(i)&&(n[i]=t(e[i]));return n}function f(e){if(e==null)return null;if(e instanceof Number&&(e=e.valueOf()),typeof e=="number"&&isFinite(e)||e===!0||e===!1||Object.prototype.toString.call(e)==="[object String]")return e;if(e instanceof Date)return e.toISOString();if(Array.isArray(e))return e.map(t=>f(t));if(typeof e=="function"||typeof e=="object")return T(e,t=>f(t));throw new Error("Data cannot be encoded in JSON: "+e)}function p(e){if(e==null)return e;if(e["@type"])switch(e["@type"]){case P:case U:{let t=Number(e.value);if(isNaN(t))throw new Error("Data cannot be decoded from JSON: "+e);return t}default:throw new Error("Data cannot be decoded from JSON: "+e)}return Array.isArray(e)?e.map(t=>p(t)):typeof e=="function"||typeof e=="object"?T(e,t=>p(t)):e}var g="functions",y={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},c=class extends O{constructor(e,t,n){super(`${g}/${e}`,t||""),this.details=n}};function L(e){if(e>=200&&e<300)return"ok";switch(e){case 0:return"internal";case 400:return"invalid-argument";case 401:return"unauthenticated";case 403:return"permission-denied";case 404:return"not-found";case 409:return"aborted";case 429:return"resource-exhausted";case 499:return"cancelled";case 500:return"internal";case 501:return"unimplemented";case 503:return"unavailable";case 504:return"deadline-exceeded"}return"unknown"}function R(e,t){let n=L(e),i=n,r;try{let s=t&&t.error;if(s){let a=s.status;if(typeof a=="string"){if(!y[a])return new c("internal","internal");n=y[a],i=a}let o=s.message;typeof o=="string"&&(i=o),r=s.details,r!==void 0&&(r=p(r))}}catch{}return n==="ok"?null:new c(n,i,r)}var x=class{constructor(e,t,n){this.auth=null,this.messaging=null,this.appCheck=null,this.auth=e.getImmediate({optional:!0}),this.messaging=t.getImmediate({optional:!0}),this.auth||e.get().then(i=>this.auth=i,()=>{}),this.messaging||t.get().then(i=>this.messaging=i,()=>{}),this.appCheck||n.get().then(i=>this.appCheck=i,()=>{})}async getAuthToken(){if(this.auth)try{return(await this.auth.getToken())?.accessToken}catch{return}}async getMessagingToken(){if(!(!this.messaging||!("Notification"in self)||Notification.permission!=="granted"))try{return await this.messaging.getToken()}catch{return}}async getAppCheckToken(e){if(this.appCheck){let t=e?await this.appCheck.getLimitedUseToken():await this.appCheck.getToken();return t.error?null:t.token}return null}async getContext(e){let t=await this.getAuthToken(),n=await this.getMessagingToken(),i=await this.getAppCheckToken(e);return{authToken:t,messagingToken:n,appCheckToken:i}}},m="us-central1";function j(e){let t=null;return{promise:new Promise((n,i)=>{t=setTimeout(()=>{i(new c("deadline-exceeded","deadline-exceeded"))},e)}),cancel:()=>{t&&clearTimeout(t)}}}var _=class{constructor(e,t,n,i,r=m,s){this.app=e,this.fetchImpl=s,this.emulatorOrigin=null,this.contextProvider=new x(t,n,i),this.cancelAllRequests=new Promise(a=>{this.deleteService=()=>Promise.resolve(a())});try{let a=new URL(r);this.customDomain=a.origin,this.region=m}catch{this.customDomain=null,this.region=r}}_delete(){return this.deleteService()}_url(e){let t=this.app.options.projectId;return this.emulatorOrigin!==null?`${this.emulatorOrigin}/${t}/${this.region}/${e}`:this.customDomain!==null?`${this.customDomain}/${e}`:`https://${this.region}-${t}.cloudfunctions.net/${e}`}};function $(e,t,n){e.emulatorOrigin=`http://${t}:${n}`}function F(e,t,n){return i=>B(e,t,i,n||{})}function M(e,t,n){return i=>E(e,t,i,n||{})}async function J(e,t,n,i){n["Content-Type"]="application/json";let r;try{r=await i(e,{method:"POST",body:JSON.stringify(t),headers:n})}catch{return{status:0,json:null}}let s=null;try{s=await r.json()}catch{}return{status:r.status,json:s}}function B(e,t,n,i){let r=e._url(t);return E(e,r,n,i)}async function E(e,t,n,i){n=f(n);let r={data:n},s={},a=await e.contextProvider.getContext(i.limitedUseAppCheckTokens);a.authToken&&(s.Authorization="Bearer "+a.authToken),a.messagingToken&&(s["Firebase-Instance-ID-Token"]=a.messagingToken),a.appCheckToken!==null&&(s["X-Firebase-AppCheck"]=a.appCheckToken);let o=i.timeout||7e4,l=j(o),u=await Promise.race([J(t,r,s,e.fetchImpl),l.promise,e.cancelAllRequests]);if(l.cancel(),!u)throw new c("cancelled","Firebase Functions instance was deleted.");let k=R(u.status,u.json);if(k)throw k;if(!u.json)throw new c("internal","Response is not valid JSON object.");let h=u.json.data;if(typeof h>"u"&&(h=u.json.result),typeof h>"u")throw new c("internal","Response is missing data field.");return{data:p(h)}}var N="@firebase/functions",A="0.11.5",V="auth-internal",X="app-check-internal",G="messaging-internal";function H(e,t){let n=(i,{instanceIdentifier:r})=>{let s=i.getProvider("app").getImmediate(),a=i.getProvider(V),o=i.getProvider(G),l=i.getProvider(X);return new _(s,a,o,l,r,e)};v(new b(g,n,"PUBLIC").setMultipleInstances(!0)),w(N,A,t),w(N,A,"esm2017")}function q(e=D(),t=m){let n=S(d(e),g).getImmediate({identifier:t}),i=C("functions");return i&&I(n,...i),n}function I(e,t,n){$(d(e),t,n)}function K(e,t,n){return F(d(e),t,n)}function W(e,t,n){return M(d(e),t,n)}H(fetch.bind(self));/*! Bundled license information:

@firebase/functions/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/export{I as connectFunctionsEmulator,q as getFunctions,K as httpsCallable,W as httpsCallableFromURL};
