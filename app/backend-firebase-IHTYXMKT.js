import{A as bt,B as ol,C as ws,D as St,a as pf,b as gf,c as ll,d as ul,e as hl,f as Ie,g as mf,h as yf,i as vf,j as wf,k as _f,l as Sr,m as _s,n as If,o as Ef,p as kr,q as Cr,r as Ar,s as Tf,t as G,u as Di,v as Fe,w as cl,x as Oi,y as Pi,z as Ve}from"./chunk-PP5WZ56C.js";import"./chunk-FSRPMVAS.js";var bf="firebase",Sf="10.12.2";St(bf,Sf,"app");function Is(e,t){var r={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&t.indexOf(i)<0&&(r[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var n=0,i=Object.getOwnPropertySymbols(e);n<i.length;n++)t.indexOf(i[n])<0&&Object.prototype.propertyIsEnumerable.call(e,i[n])&&(r[i[n]]=e[i[n]]);return r}function dl(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var kf=dl,fl=new _s("auth","Firebase",dl()),Li=new cl("@firebase/auth");function Cf(e,...t){Li.logLevel<=Fe.WARN&&Li.warn(`Auth (${bt}): ${e}`,...t)}function xi(e,...t){Li.logLevel<=Fe.ERROR&&Li.error(`Auth (${bt}): ${e}`,...t)}function Pe(e,...t){throw Es(e,...t)}function je(e,...t){return Es(e,...t)}function pl(e,t,r){let i=Object.assign(Object.assign({},kf()),{[t]:r});return new _s("auth","Firebase",i).create(t,{appName:e.name})}function Je(e){return pl(e,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Es(e,...t){if(typeof e!="string"){let r=t[0],i=[...t.slice(1)];return i[0]&&(i[0].appName=e.name),e._errorFactory.create(r,...i)}return fl.create(e,...t)}function x(e,t,...r){if(!e)throw Es(t,...r)}function qe(e){let t="INTERNAL ASSERTION FAILED: "+e;throw xi(t),new Error(t)}function Ye(e,t){e||qe(t)}function Ts(){var e;return typeof self<"u"&&((e=self.location)===null||e===void 0?void 0:e.href)||""}function Af(){return gl()==="http:"||gl()==="https:"}function gl(){var e;return typeof self<"u"&&((e=self.location)===null||e===void 0?void 0:e.protocol)||null}function Rf(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Af()||yf()||"connection"in navigator)?navigator.onLine:!0}function Nf(){if(typeof navigator>"u")return null;let e=navigator;return e.languages&&e.languages[0]||e.language||null}var Rr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Ye(t>e,"Short delay should be less than long delay!"),this.isMobile=mf()||vf()}get(){return Rf()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function bs(e,t){Ye(e.emulator,"Emulator should always be set here");let{url:r}=e.emulator;return t?`${r}${t.startsWith("/")?t.slice(1):t}`:r}var ml=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;qe("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;qe("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;qe("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}},Df={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"},Of=new Rr(3e4,6e4);function ne(e,t){return e.tenantId&&!t.tenantId?Object.assign(Object.assign({},t),{tenantId:e.tenantId}):t}async function ce(e,t,r,i,n={}){return yl(e,n,async()=>{let a={},o={};i&&(t==="GET"?o=i:a={body:JSON.stringify(i)});let u=kr(Object.assign({key:e.config.apiKey},o)).slice(1),c=await e._getAdditionalHeaders();return c["Content-Type"]="application/json",e.languageCode&&(c["X-Firebase-Locale"]=e.languageCode),ml.fetch()(vl(e,e.config.apiHost,r,u),Object.assign({method:t,headers:c,referrerPolicy:"no-referrer"},a))})}async function yl(e,t,r){e._canInitEmulator=!1;let i=Object.assign(Object.assign({},Df),t);try{let n=new Lf(e),a=await Promise.race([r(),n.promise]);n.clearNetworkTimeout();let o=await a.json();if("needConfirmation"in o)throw Nr(e,"account-exists-with-different-credential",o);if(a.ok&&!("errorMessage"in o))return o;{let u=a.ok?o.errorMessage:o.error.message,[c,d]=u.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Nr(e,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw Nr(e,"email-already-in-use",o);if(c==="USER_DISABLED")throw Nr(e,"user-disabled",o);let p=i[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw pl(e,p,d);Pe(e,p)}}catch(n){if(n instanceof Sr)throw n;Pe(e,"network-request-failed",{message:String(n)})}}async function dt(e,t,r,i,n={}){let a=await ce(e,t,r,i,n);return"mfaPendingCredential"in a&&Pe(e,"multi-factor-auth-required",{_serverResponse:a}),a}function vl(e,t,r,i){let n=`${t}${r}?${i}`;return e.config.emulator?bs(e.config,n):`${e.config.apiScheme}://${n}`}function Pf(e){switch(e){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Lf=class{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(je(this.auth,"network-request-failed")),Of.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}};function Nr(e,t,r){let i={appName:e.name};r.email&&(i.email=r.email),r.phoneNumber&&(i.phoneNumber=r.phoneNumber);let n=je(e,t,i);return n.customData._tokenResponse=r,n}function wl(e){return e!==void 0&&e.enterprise!==void 0}var xf=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Pf(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}};async function Mf(e,t){return ce(e,"GET","/v2/recaptchaConfig",ne(e,t))}async function Uf(e,t){return ce(e,"POST","/v1/accounts:delete",t)}async function _l(e,t){return ce(e,"POST","/v1/accounts:lookup",t)}function Dr(e){if(e)try{let t=new Date(Number(e));if(!isNaN(t.getTime()))return t.toUTCString()}catch{}}async function Ff(e,t=!1){let r=G(e),i=await r.getIdToken(t),n=ks(i);x(n&&n.exp&&n.auth_time&&n.iat,r.auth,"internal-error");let a=typeof n.firebase=="object"?n.firebase:void 0,o=a?.sign_in_provider;return{claims:n,token:i,authTime:Dr(Ss(n.auth_time)),issuedAtTime:Dr(Ss(n.iat)),expirationTime:Dr(Ss(n.exp)),signInProvider:o||null,signInSecondFactor:a?.sign_in_second_factor||null}}function Ss(e){return Number(e)*1e3}function ks(e){let[t,r,i]=e.split(".");if(t===void 0||r===void 0||i===void 0)return xi("JWT malformed, contained fewer than 3 sections"),null;try{let n=pf(r);return n?JSON.parse(n):(xi("Failed to decode base64 JWT payload"),null)}catch(n){return xi("Caught error parsing JWT payload as JSON",n?.toString()),null}}function Il(e){let t=ks(e);return x(t,"internal-error"),x(typeof t.exp<"u","internal-error"),x(typeof t.iat<"u","internal-error"),Number(t.exp)-Number(t.iat)}async function Or(e,t,r=!1){if(r)return t;try{return await t}catch(i){throw i instanceof Sr&&Vf(i)&&e.auth.currentUser===e&&await e.auth.signOut(),i}}function Vf({code:e}){return e==="auth/user-disabled"||e==="auth/user-token-expired"}var jf=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let r=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}},Cs=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Dr(this.lastLoginAt),this.creationTime=Dr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function Mi(e){var t;let r=e.auth,i=await e.getIdToken(),n=await Or(e,_l(r,{idToken:i}));x(n?.users.length,r,"internal-error");let a=n.users[0];e._notifyReloadListener(a);let o=!((t=a.providerUserInfo)===null||t===void 0)&&t.length?El(a.providerUserInfo):[],u=Bf(e.providerData,o),c=e.isAnonymous,d=!(e.email&&a.passwordHash)&&!u?.length,p=c?d:!1,I={uid:a.localId,displayName:a.displayName||null,photoURL:a.photoUrl||null,email:a.email||null,emailVerified:a.emailVerified||!1,phoneNumber:a.phoneNumber||null,tenantId:a.tenantId||null,providerData:u,metadata:new Cs(a.createdAt,a.lastLoginAt),isAnonymous:p};Object.assign(e,I)}async function qf(e){let t=G(e);await Mi(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function Bf(e,t){return[...e.filter(r=>!t.some(i=>i.providerId===r.providerId)),...t]}function El(e){return e.map(t=>{var{providerId:r}=t,i=Is(t,["providerId"]);return{providerId:r,uid:i.rawId||"",displayName:i.displayName||null,email:i.email||null,phoneNumber:i.phoneNumber||null,photoURL:i.photoUrl||null}})}async function zf(e,t){let r=await yl(e,{},async()=>{let i=kr({grant_type:"refresh_token",refresh_token:t}).slice(1),{tokenApiHost:n,apiKey:a}=e.config,o=vl(e,n,"/v1/token",`key=${a}`),u=await e._getAdditionalHeaders();return u["Content-Type"]="application/x-www-form-urlencoded",ml.fetch()(o,{method:"POST",headers:u,body:i})});return{accessToken:r.access_token,expiresIn:r.expires_in,refreshToken:r.refresh_token}}async function $f(e,t){return ce(e,"POST","/v2/accounts:revokeToken",ne(e,t))}var As=class Ba{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(t){x(t.idToken,"internal-error"),x(typeof t.idToken<"u","internal-error"),x(typeof t.refreshToken<"u","internal-error");let r="expiresIn"in t&&typeof t.expiresIn<"u"?Number(t.expiresIn):Il(t.idToken);this.updateTokensAndExpiration(t.idToken,t.refreshToken,r)}updateFromIdToken(t){x(t.length!==0,"internal-error");let r=Il(t);this.updateTokensAndExpiration(t,null,r)}async getToken(t,r=!1){return!r&&this.accessToken&&!this.isExpired?this.accessToken:(x(this.refreshToken,t,"user-token-expired"),this.refreshToken?(await this.refresh(t,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(t,r){let{accessToken:i,refreshToken:n,expiresIn:a}=await zf(t,r);this.updateTokensAndExpiration(i,n,Number(a))}updateTokensAndExpiration(t,r,i){this.refreshToken=r||null,this.accessToken=t||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(t,r){let{refreshToken:i,accessToken:n,expirationTime:a}=r,o=new Ba;return i&&(x(typeof i=="string","internal-error",{appName:t}),o.refreshToken=i),n&&(x(typeof n=="string","internal-error",{appName:t}),o.accessToken=n),a&&(x(typeof a=="number","internal-error",{appName:t}),o.expirationTime=a),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(t){this.accessToken=t.accessToken,this.refreshToken=t.refreshToken,this.expirationTime=t.expirationTime}_clone(){return Object.assign(new Ba,this.toJSON())}_performRefresh(){return qe("not implemented")}};function ft(e,t){x(typeof e=="string"||typeof e>"u","internal-error",{appName:t})}var Ui=class hi{constructor(t){var{uid:r,auth:i,stsTokenManager:n}=t,a=Is(t,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new jf(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=r,this.auth=i,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=a.displayName||null,this.email=a.email||null,this.emailVerified=a.emailVerified||!1,this.phoneNumber=a.phoneNumber||null,this.photoURL=a.photoURL||null,this.isAnonymous=a.isAnonymous||!1,this.tenantId=a.tenantId||null,this.providerData=a.providerData?[...a.providerData]:[],this.metadata=new Cs(a.createdAt||void 0,a.lastLoginAt||void 0)}async getIdToken(t){let r=await Or(this,this.stsTokenManager.getToken(this.auth,t));return x(r,this.auth,"internal-error"),this.accessToken!==r&&(this.accessToken=r,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),r}getIdTokenResult(t){return Ff(this,t)}reload(){return qf(this)}_assign(t){this!==t&&(x(this.uid===t.uid,this.auth,"internal-error"),this.displayName=t.displayName,this.photoURL=t.photoURL,this.email=t.email,this.emailVerified=t.emailVerified,this.phoneNumber=t.phoneNumber,this.isAnonymous=t.isAnonymous,this.tenantId=t.tenantId,this.providerData=t.providerData.map(r=>Object.assign({},r)),this.metadata._copy(t.metadata),this.stsTokenManager._assign(t.stsTokenManager))}_clone(t){let r=new hi(Object.assign(Object.assign({},this),{auth:t,stsTokenManager:this.stsTokenManager._clone()}));return r.metadata._copy(this.metadata),r}_onReload(t){x(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=t,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(t){this.reloadListener?this.reloadListener(t):this.reloadUserInfo=t}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(t,r=!1){let i=!1;t.idToken&&t.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(t),i=!0),r&&await Mi(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ve(this.auth.app))return Promise.reject(Je(this.auth));let t=await this.getIdToken();return await Or(this,Uf(this.auth,{idToken:t})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(t=>Object.assign({},t)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(t,r){var i,n,a,o,u,c,d,p;let I=(i=r.displayName)!==null&&i!==void 0?i:void 0,b=(n=r.email)!==null&&n!==void 0?n:void 0,D=(a=r.phoneNumber)!==null&&a!==void 0?a:void 0,A=(o=r.photoURL)!==null&&o!==void 0?o:void 0,N=(u=r.tenantId)!==null&&u!==void 0?u:void 0,P=(c=r._redirectEventId)!==null&&c!==void 0?c:void 0,B=(d=r.createdAt)!==null&&d!==void 0?d:void 0,j=(p=r.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:F,emailVerified:W,isAnonymous:ie,providerData:X,stsTokenManager:w}=r;x(F&&w,t,"internal-error");let g=As.fromJSON(this.name,w);x(typeof F=="string",t,"internal-error"),ft(I,t.name),ft(b,t.name),x(typeof W=="boolean",t,"internal-error"),x(typeof ie=="boolean",t,"internal-error"),ft(D,t.name),ft(A,t.name),ft(N,t.name),ft(P,t.name),ft(B,t.name),ft(j,t.name);let y=new hi({uid:F,auth:t,email:b,emailVerified:W,displayName:I,isAnonymous:ie,photoURL:A,phoneNumber:D,tenantId:N,stsTokenManager:g,createdAt:B,lastLoginAt:j});return X&&Array.isArray(X)&&(y.providerData=X.map(v=>Object.assign({},v))),P&&(y._redirectEventId=P),y}static async _fromIdTokenResponse(t,r,i=!1){let n=new As;n.updateFromServerResponse(r);let a=new hi({uid:r.localId,auth:t,stsTokenManager:n,isAnonymous:i});return await Mi(a),a}static async _fromGetAccountInfoResponse(t,r,i){let n=r.users[0];x(n.localId!==void 0,"internal-error");let a=n.providerUserInfo!==void 0?El(n.providerUserInfo):[],o=!(n.email&&n.passwordHash)&&!a?.length,u=new As;u.updateFromIdToken(i);let c=new hi({uid:n.localId,auth:t,stsTokenManager:u,isAnonymous:o}),d={uid:n.localId,displayName:n.displayName||null,photoURL:n.photoUrl||null,email:n.email||null,emailVerified:n.emailVerified||!1,phoneNumber:n.phoneNumber||null,tenantId:n.tenantId||null,providerData:a,metadata:new Cs(n.createdAt,n.lastLoginAt),isAnonymous:!(n.email&&n.passwordHash)&&!a?.length};return Object.assign(c,d),c}},Tl=new Map;function Ze(e){Ye(e instanceof Function,"Expected a class definition");let t=Tl.get(e);return t?(Ye(t instanceof e,"Instance stored in cache mismatched with class"),t):(t=new e,Tl.set(e,t),t)}var bl=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};bl.type="NONE";var Rs=bl;function Fi(e,t,r){return`firebase:${e}:${t}:${r}`}var Sl=class Fn{constructor(t,r,i){this.persistence=t,this.auth=r,this.userKey=i;let{config:n,name:a}=this.auth;this.fullUserKey=Fi(this.userKey,n.apiKey,a),this.fullPersistenceKey=Fi("persistence",n.apiKey,a),this.boundEventHandler=r._onStorageEvent.bind(r),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(t){return this.persistence._set(this.fullUserKey,t.toJSON())}async getCurrentUser(){let t=await this.persistence._get(this.fullUserKey);return t?Ui._fromJSON(this.auth,t):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(t){if(this.persistence===t)return;let r=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=t,r)return this.setCurrentUser(r)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(t,r,i="authUser"){if(!r.length)return new Fn(Ze(Rs),t,i);let n=(await Promise.all(r.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d),a=n[0]||Ze(Rs),o=Fi(i,t.config.apiKey,t.name),u=null;for(let d of r)try{let p=await d._get(o);if(p){let I=Ui._fromJSON(t,p);d!==a&&(u=I),a=d;break}}catch{}let c=n.filter(d=>d._shouldAllowMigration);return!a._shouldAllowMigration||!c.length?new Fn(a,t,i):(a=c[0],u&&await a._set(o,u.toJSON()),await Promise.all(r.map(async d=>{if(d!==a)try{await d._remove(o)}catch{}})),new Fn(a,t,i))}};function kl(e){let t=e.toLowerCase();if(t.includes("opera/")||t.includes("opr/")||t.includes("opios/"))return"Opera";if(Rl(t))return"IEMobile";if(t.includes("msie")||t.includes("trident/"))return"IE";if(t.includes("edge/"))return"Edge";if(Cl(t))return"Firefox";if(t.includes("silk/"))return"Silk";if(Dl(t))return"Blackberry";if(Ol(t))return"Webos";if(Ns(t))return"Safari";if((t.includes("chrome/")||Al(t))&&!t.includes("edge/"))return"Chrome";if(Nl(t))return"Android";{let r=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=e.match(r);if(i?.length===2)return i[1]}return"Other"}function Cl(e=Ie()){return/firefox\//i.test(e)}function Ns(e=Ie()){let t=e.toLowerCase();return t.includes("safari/")&&!t.includes("chrome/")&&!t.includes("crios/")&&!t.includes("android")}function Al(e=Ie()){return/crios\//i.test(e)}function Rl(e=Ie()){return/iemobile/i.test(e)}function Nl(e=Ie()){return/android/i.test(e)}function Dl(e=Ie()){return/blackberry/i.test(e)}function Ol(e=Ie()){return/webos/i.test(e)}function Vi(e=Ie()){return/iphone|ipad|ipod/i.test(e)||/macintosh/i.test(e)&&/mobile/i.test(e)}function Kf(e=Ie()){var t;return Vi(e)&&!!(!((t=window.navigator)===null||t===void 0)&&t.standalone)}function Gf(){return wf()&&document.documentMode===10}function Pl(e=Ie()){return Vi(e)||Nl(e)||Ol(e)||Dl(e)||/windows phone/i.test(e)||Rl(e)}function Hf(){try{return!!(window&&window!==window.top)}catch{return!1}}function Ll(e,t=[]){let r;switch(e){case"Browser":r=kl(Ie());break;case"Worker":r=`${kl(Ie())}-${e}`;break;default:r=e}let i=t.length?t.join(","):"FirebaseCore-web";return`${r}/JsCore/${bt}/${i}`}var Wf=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=n=>new Promise((a,o)=>{try{let u=e(n);a(u)}catch(u){o(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};async function Qf(e,t={}){return ce(e,"GET","/v2/passwordPolicy",ne(e,t))}var Xf=6,Jf=class{constructor(e){var t,r,i,n;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:Xf,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(n=e.forceUpgradeOnSignin)!==null&&n!==void 0?n:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,n,a,o;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(r=u.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(n=u.containsUppercaseLetter)!==null&&n!==void 0?n:!0),u.isValid&&(u.isValid=(a=u.containsNumericCharacter)!==null&&a!==void 0?a:!0),u.isValid&&(u.isValid=(o=u.containsNonAlphanumericCharacter)!==null&&o!==void 0?o:!0),u}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,n){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=n))}},Yf=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new xl(this),this.idTokenSubscription=new xl(this),this.beforeStateQueue=new Wf(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=fl,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Ze(t)),this._initializationPromise=this.queue(async()=>{var r,i;if(!this._deleted&&(this.persistenceManager=await Sl.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await _l(this,{idToken:e}),r=await Ui._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ve(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),i=r,n=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,o=i?._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===o)&&u?.user&&(i=u.user,n=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(n)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return x(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Mi(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Nf()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ve(this.app))return Promise.reject(Je(this));let t=e?G(e):null;return t&&x(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&x(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ve(this.app)?Promise.reject(Je(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ve(this.app)?Promise.reject(Je(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Ze(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Qf(this),t=new Jf(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new _s("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await $f(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Ze(e)||this._popupRedirectResolver;x(t,this,"argument-error"),this.redirectPersistenceManager=await Sl.create(this,[Ze(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let n=typeof t=="function"?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(x(o,this,"internal-error"),o.then(()=>{a||n(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return x(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Ll(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&Cf(`Error while retrieving App Check token: ${t.error}`),t?.token}};function et(e){return G(e)}var xl=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Tf(t=>this.observer=t)}get next(){return x(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}},ji={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Zf(e){ji=e}function Ml(e){return ji.loadJS(e)}function ep(){return ji.recaptchaEnterpriseScript}function tp(){return ji.gapiScript}function Ul(e){return`__${e}${Math.floor(Math.random()*1e6)}`}var rp="recaptcha-enterprise",ip="NO_RECAPTCHA",np=class{constructor(e){this.type=rp,this.auth=et(e)}async verify(e="verify",t=!1){async function r(n){if(!t){if(n.tenantId==null&&n._agentRecaptchaConfig!=null)return n._agentRecaptchaConfig.siteKey;if(n.tenantId!=null&&n._tenantRecaptchaConfigs[n.tenantId]!==void 0)return n._tenantRecaptchaConfigs[n.tenantId].siteKey}return new Promise(async(a,o)=>{Mf(n,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let c=new xf(u);return n.tenantId==null?n._agentRecaptchaConfig=c:n._tenantRecaptchaConfigs[n.tenantId]=c,a(c.siteKey)}}).catch(u=>{o(u)})})}function i(n,a,o){let u=window.grecaptcha;wl(u)?u.enterprise.ready(()=>{u.enterprise.execute(n,{action:e}).then(c=>{a(c)}).catch(()=>{a(ip)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((n,a)=>{r(this.auth).then(o=>{if(!t&&wl(window.grecaptcha))i(o,n,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=ep();u.length!==0&&(u+=o),Ml(u).then(()=>{i(o,n,a)}).catch(c=>{a(c)})}}).catch(o=>{a(o)})})}};async function Fl(e,t,r,i=!1){let n=new np(e),a;try{a=await n.verify(r)}catch{a=await n.verify(r,!0)}let o=Object.assign({},t);return i?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function qi(e,t,r,i){var n;if(!((n=e._getRecaptchaConfig())===null||n===void 0)&&n.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let a=await Fl(e,t,r,r==="getOobCode");return i(e,a)}else return i(e,t).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${r} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await Fl(e,t,r,r==="getOobCode");return i(e,o)}else return Promise.reject(a)})}function sp(e,t){let r=Pi(e,"auth");if(r.isInitialized()){let i=r.getImmediate(),n=r.getOptions();if(Ef(n,t??{}))return i;Pe(i,"already-initialized")}return r.initialize({options:t})}function ap(e,t){let r=t?.persistence||[],i=(Array.isArray(r)?r:[r]).map(Ze);t?.errorMap&&e._updateErrorMap(t.errorMap),e._initializeWithPersistence(i,t?.popupRedirectResolver)}function op(e,t,r){let i=et(e);x(i._canInitEmulator,i,"emulator-config-failed"),x(/^https?:\/\//.test(t),i,"invalid-emulator-scheme");let n=!!r?.disableWarnings,a=Vl(t),{host:o,port:u}=lp(t),c=u===null?"":`:${u}`;i.config.emulator={url:`${a}//${o}${c}/`},i.settings.appVerificationDisabledForTesting=!0,i.emulatorConfig=Object.freeze({host:o,port:u,protocol:a.replace(":",""),options:Object.freeze({disableWarnings:n})}),n||up()}function Vl(e){let t=e.indexOf(":");return t<0?"":e.substr(0,t+1)}function lp(e){let t=Vl(e),r=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!r)return{host:"",port:null};let i=r[2].split("@").pop()||"",n=/^(\[[^\]]+\])(:|$)/.exec(i);if(n){let a=n[1];return{host:a,port:jl(i.substr(a.length+1))}}else{let[a,o]=i.split(":");return{host:a,port:jl(o)}}}function jl(e){if(!e)return null;let t=Number(e);return isNaN(t)?null:t}function up(){function e(){let t=document.createElement("p"),r=t.style;t.innerText="Running in emulator mode. Do not use with production credentials.",r.position="fixed",r.width="100%",r.backgroundColor="#ffffff",r.border=".1em solid #000000",r.color="#b50000",r.bottom="0px",r.left="0px",r.margin="0px",r.zIndex="10000",r.textAlign="center",t.classList.add("firebase-emulator-warning"),document.body.appendChild(t)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",e):e())}var Bi=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return qe("not implemented")}_getIdTokenResponse(e){return qe("not implemented")}_linkToIdToken(e,t){return qe("not implemented")}_getReauthenticationResolver(e){return qe("not implemented")}};async function hp(e,t){return ce(e,"POST","/v1/accounts:signUp",t)}async function cp(e,t){return dt(e,"POST","/v1/accounts:signInWithPassword",ne(e,t))}async function dp(e,t){return ce(e,"POST","/v1/accounts:sendOobCode",ne(e,t))}async function fp(e,t){return dp(e,t)}async function pp(e,t){return dt(e,"POST","/v1/accounts:signInWithEmailLink",ne(e,t))}async function gp(e,t){return dt(e,"POST","/v1/accounts:signInWithEmailLink",ne(e,t))}var ql=class za extends Bi{constructor(t,r,i,n=null){super("password",i),this._email=t,this._password=r,this._tenantId=n}static _fromEmailAndPassword(t,r){return new za(t,r,"password")}static _fromEmailAndCode(t,r,i=null){return new za(t,r,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(t){let r=typeof t=="string"?JSON.parse(t):t;if(r?.email&&r?.password){if(r.signInMethod==="password")return this._fromEmailAndPassword(r.email,r.password);if(r.signInMethod==="emailLink")return this._fromEmailAndCode(r.email,r.password,r.tenantId)}return null}async _getIdTokenResponse(t){switch(this.signInMethod){case"password":let r={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qi(t,r,"signInWithPassword",cp);case"emailLink":return pp(t,{email:this._email,oobCode:this._password});default:Pe(t,"internal-error")}}async _linkToIdToken(t,r){switch(this.signInMethod){case"password":let i={idToken:r,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qi(t,i,"signUpPassword",hp);case"emailLink":return gp(t,{idToken:r,email:this._email,oobCode:this._password});default:Pe(t,"internal-error")}}_getReauthenticationResolver(t){return this._getIdTokenResponse(t)}};async function Ft(e,t){return dt(e,"POST","/v1/accounts:signInWithIdp",ne(e,t))}var mp="http://localhost",zi=class $a extends Bi{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(t){let r=new $a(t.providerId,t.signInMethod);return t.idToken||t.accessToken?(t.idToken&&(r.idToken=t.idToken),t.accessToken&&(r.accessToken=t.accessToken),t.nonce&&!t.pendingToken&&(r.nonce=t.nonce),t.pendingToken&&(r.pendingToken=t.pendingToken)):t.oauthToken&&t.oauthTokenSecret?(r.accessToken=t.oauthToken,r.secret=t.oauthTokenSecret):Pe("argument-error"),r}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(t){let r=typeof t=="string"?JSON.parse(t):t,{providerId:i,signInMethod:n}=r,a=Is(r,["providerId","signInMethod"]);if(!i||!n)return null;let o=new $a(i,n);return o.idToken=a.idToken||void 0,o.accessToken=a.accessToken||void 0,o.secret=a.secret,o.nonce=a.nonce,o.pendingToken=a.pendingToken||null,o}_getIdTokenResponse(t){let r=this.buildRequest();return Ft(t,r)}_linkToIdToken(t,r){let i=this.buildRequest();return i.idToken=r,Ft(t,i)}_getReauthenticationResolver(t){let r=this.buildRequest();return r.autoCreate=!1,Ft(t,r)}buildRequest(){let t={requestUri:mp,returnSecureToken:!0};if(this.pendingToken)t.pendingToken=this.pendingToken;else{let r={};this.idToken&&(r.id_token=this.idToken),this.accessToken&&(r.access_token=this.accessToken),this.secret&&(r.oauth_token_secret=this.secret),r.providerId=this.providerId,this.nonce&&!this.pendingToken&&(r.nonce=this.nonce),t.postBody=kr(r)}return t}};async function yp(e,t){return ce(e,"POST","/v1/accounts:sendVerificationCode",ne(e,t))}async function vp(e,t){return dt(e,"POST","/v1/accounts:signInWithPhoneNumber",ne(e,t))}async function wp(e,t){let r=await dt(e,"POST","/v1/accounts:signInWithPhoneNumber",ne(e,t));if(r.temporaryProof)throw Nr(e,"account-exists-with-different-credential",r);return r}var _p={USER_NOT_FOUND:"user-not-found"};async function Ip(e,t){let r=Object.assign(Object.assign({},t),{operation:"REAUTH"});return dt(e,"POST","/v1/accounts:signInWithPhoneNumber",ne(e,r),_p)}var Bl=class Vn extends Bi{constructor(t){super("phone","phone"),this.params=t}static _fromVerification(t,r){return new Vn({verificationId:t,verificationCode:r})}static _fromTokenResponse(t,r){return new Vn({phoneNumber:t,temporaryProof:r})}_getIdTokenResponse(t){return vp(t,this._makeVerificationRequest())}_linkToIdToken(t,r){return wp(t,Object.assign({idToken:r},this._makeVerificationRequest()))}_getReauthenticationResolver(t){return Ip(t,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:t,phoneNumber:r,verificationId:i,verificationCode:n}=this.params;return t&&r?{temporaryProof:t,phoneNumber:r}:{sessionInfo:i,code:n}}toJSON(){let t={providerId:this.providerId};return this.params.phoneNumber&&(t.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(t.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(t.verificationCode=this.params.verificationCode),this.params.verificationId&&(t.verificationId=this.params.verificationId),t}static fromJSON(t){typeof t=="string"&&(t=JSON.parse(t));let{verificationId:r,verificationCode:i,phoneNumber:n,temporaryProof:a}=t;return!i&&!r&&!n&&!a?null:new Vn({verificationId:r,verificationCode:i,phoneNumber:n,temporaryProof:a})}};function Ep(e){switch(e){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Tp(e){let t=Cr(Ar(e)).link,r=t?Cr(Ar(t)).deep_link_id:null,i=Cr(Ar(e)).deep_link_id;return(i?Cr(Ar(i)).link:null)||i||r||t||e}var bp=class hd{constructor(t){var r,i,n,a,o,u;let c=Cr(Ar(t)),d=(r=c.apiKey)!==null&&r!==void 0?r:null,p=(i=c.oobCode)!==null&&i!==void 0?i:null,I=Ep((n=c.mode)!==null&&n!==void 0?n:null);x(d&&p&&I,"argument-error"),this.apiKey=d,this.operation=I,this.code=p,this.continueUrl=(a=c.continueUrl)!==null&&a!==void 0?a:null,this.languageCode=(o=c.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(u=c.tenantId)!==null&&u!==void 0?u:null}static parseLink(t){let r=Tp(t);try{return new hd(r)}catch{return null}}},$i=class cd{constructor(){this.providerId=cd.PROVIDER_ID}static credential(t,r){return ql._fromEmailAndPassword(t,r)}static credentialWithLink(t,r){let i=bp.parseLink(r);return x(i,"argument-error"),ql._fromEmailAndCode(t,i.code,i.tenantId)}};$i.PROVIDER_ID="password",$i.EMAIL_PASSWORD_SIGN_IN_METHOD="password",$i.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var zl=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}},Pr=class extends zl{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}},$l=class er extends Pr{constructor(){super("facebook.com")}static credential(t){return zi._fromParams({providerId:er.PROVIDER_ID,signInMethod:er.FACEBOOK_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return er.credentialFromTaggedObject(t)}static credentialFromError(t){return er.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return er.credential(t.oauthAccessToken)}catch{return null}}};$l.FACEBOOK_SIGN_IN_METHOD="facebook.com",$l.PROVIDER_ID="facebook.com";var Kl=class tr extends Pr{constructor(){super("google.com"),this.addScope("profile")}static credential(t,r){return zi._fromParams({providerId:tr.PROVIDER_ID,signInMethod:tr.GOOGLE_SIGN_IN_METHOD,idToken:t,accessToken:r})}static credentialFromResult(t){return tr.credentialFromTaggedObject(t)}static credentialFromError(t){return tr.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;let{oauthIdToken:r,oauthAccessToken:i}=t;if(!r&&!i)return null;try{return tr.credential(r,i)}catch{return null}}};Kl.GOOGLE_SIGN_IN_METHOD="google.com",Kl.PROVIDER_ID="google.com";var Gl=class rr extends Pr{constructor(){super("github.com")}static credential(t){return zi._fromParams({providerId:rr.PROVIDER_ID,signInMethod:rr.GITHUB_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return rr.credentialFromTaggedObject(t)}static credentialFromError(t){return rr.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return rr.credential(t.oauthAccessToken)}catch{return null}}};Gl.GITHUB_SIGN_IN_METHOD="github.com",Gl.PROVIDER_ID="github.com";var Hl=class ir extends Pr{constructor(){super("twitter.com")}static credential(t,r){return zi._fromParams({providerId:ir.PROVIDER_ID,signInMethod:ir.TWITTER_SIGN_IN_METHOD,oauthToken:t,oauthTokenSecret:r})}static credentialFromResult(t){return ir.credentialFromTaggedObject(t)}static credentialFromError(t){return ir.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;let{oauthAccessToken:r,oauthTokenSecret:i}=t;if(!r||!i)return null;try{return ir.credential(r,i)}catch{return null}}};Hl.TWITTER_SIGN_IN_METHOD="twitter.com",Hl.PROVIDER_ID="twitter.com";async function Sp(e,t){return dt(e,"POST","/v1/accounts:signUp",ne(e,t))}var Ki=class Ka{constructor(t){this.user=t.user,this.providerId=t.providerId,this._tokenResponse=t._tokenResponse,this.operationType=t.operationType}static async _fromIdTokenResponse(t,r,i,n=!1){let a=await Ui._fromIdTokenResponse(t,i,n),o=Wl(i);return new Ka({user:a,providerId:o,_tokenResponse:i,operationType:r})}static async _forOperation(t,r,i){await t._updateTokensIfNecessary(i,!0);let n=Wl(i);return new Ka({user:t,providerId:n,_tokenResponse:i,operationType:r})}};function Wl(e){return e.providerId?e.providerId:"phoneNumber"in e?"phone":null}var kp=class Ga extends Sr{constructor(t,r,i,n){var a;super(r.code,r.message),this.operationType=i,this.user=n,Object.setPrototypeOf(this,Ga.prototype),this.customData={appName:t.name,tenantId:(a=t.tenantId)!==null&&a!==void 0?a:void 0,_serverResponse:r.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(t,r,i,n){return new Ga(t,r,i,n)}};function Ql(e,t,r,i){return(t==="reauthenticate"?r._getReauthenticationResolver(e):r._getIdTokenResponse(e)).catch(n=>{throw n.code==="auth/multi-factor-auth-required"?kp._fromErrorAndOperation(e,n,t,i):n})}async function Cp(e,t,r=!1){let i=await Or(e,t._linkToIdToken(e.auth,await e.getIdToken()),r);return Ki._forOperation(e,"link",i)}async function Ap(e,t,r=!1){let{auth:i}=e;if(Ve(i.app))return Promise.reject(Je(i));let n="reauthenticate";try{let a=await Or(e,Ql(i,n,t,e),r);x(a.idToken,i,"internal-error");let o=ks(a.idToken);x(o,i,"internal-error");let{sub:u}=o;return x(e.uid===u,i,"user-mismatch"),Ki._forOperation(e,n,a)}catch(a){throw a?.code==="auth/user-not-found"&&Pe(i,"user-mismatch"),a}}async function Xl(e,t,r=!1){if(Ve(e.app))return Promise.reject(Je(e));let i="signIn",n=await Ql(e,i,t),a=await Ki._fromIdTokenResponse(e,i,n);return r||await e._updateCurrentUser(a.user),a}async function Rp(e,t){return Xl(et(e),t)}function Np(e,t,r){var i;x(((i=r.url)===null||i===void 0?void 0:i.length)>0,e,"invalid-continue-uri"),x(typeof r.dynamicLinkDomain>"u"||r.dynamicLinkDomain.length>0,e,"invalid-dynamic-link-domain"),t.continueUrl=r.url,t.dynamicLinkDomain=r.dynamicLinkDomain,t.canHandleCodeInApp=r.handleCodeInApp,r.iOS&&(x(r.iOS.bundleId.length>0,e,"missing-ios-bundle-id"),t.iOSBundleId=r.iOS.bundleId),r.android&&(x(r.android.packageName.length>0,e,"missing-android-pkg-name"),t.androidInstallApp=r.android.installApp,t.androidMinimumVersionCode=r.android.minimumVersion,t.androidPackageName=r.android.packageName)}async function Jl(e){let t=et(e);t._getPasswordPolicyInternal()&&await t._updatePasswordPolicy()}async function Dp(e,t,r){let i=et(e),n={requestType:"PASSWORD_RESET",email:t,clientType:"CLIENT_TYPE_WEB"};r&&Np(i,n,r),await qi(i,n,"getOobCode",fp)}async function Op(e,t,r){if(Ve(e.app))return Promise.reject(Je(e));let i=et(e),n=await qi(i,{returnSecureToken:!0,email:t,password:r,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Sp).catch(o=>{throw o.code==="auth/password-does-not-meet-requirements"&&Jl(e),o}),a=await Ki._fromIdTokenResponse(i,"signIn",n);return await i._updateCurrentUser(a.user),a}function Pp(e,t,r){return Ve(e.app)?Promise.reject(Je(e)):Rp(G(e),$i.credential(t,r)).catch(async i=>{throw i.code==="auth/password-does-not-meet-requirements"&&Jl(e),i})}function Yl(e,t){return G(e).setPersistence(t)}function Lp(e,t,r,i){return G(e).onIdTokenChanged(t,r,i)}function xp(e,t,r){return G(e).beforeAuthStateChanged(t,r)}function Mp(e,t,r,i){return G(e).onAuthStateChanged(t,r,i)}function Zl(e){return G(e).signOut()}function Up(e,t){return ce(e,"POST","/v2/accounts/mfaEnrollment:start",ne(e,t))}function Fp(e,t){return ce(e,"POST","/v2/accounts/mfaEnrollment:finalize",ne(e,t))}function Vp(e,t){return ce(e,"POST","/v2/accounts/mfaEnrollment:start",ne(e,t))}function jp(e,t){return ce(e,"POST","/v2/accounts/mfaEnrollment:finalize",ne(e,t))}var Gi="__sak",eu=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Gi,"1"),this.storage.removeItem(Gi),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};function qp(){let e=Ie();return Ns(e)||Vi(e)}var Bp=1e3,zp=10,tu=class extends eu{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.safariLocalStorageNotSynced=qp()&&Hf(),this.fallbackToPolling=Pl(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,u)=>{this.notifyListeners(a,u)});return}let r=e.key;if(t?this.detachListener():this.stopPolling(),this.safariLocalStorageNotSynced){let a=this.storage.getItem(r);if(e.newValue!==a)e.newValue!==null?this.storage.setItem(r,e.newValue):this.storage.removeItem(r);else if(this.localCache[r]===e.newValue&&!t)return}let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},n=this.storage.getItem(r);Gf()&&n!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,zp):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},Bp)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};tu.type="LOCAL";var ru=tu,iu=class extends eu{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};iu.type="SESSION";var nu=iu;function $p(e){return Promise.all(e.map(async t=>{try{return{fulfilled:!0,value:await t}}catch(r){return{fulfilled:!1,reason:r}}}))}var su=class dd{constructor(t){this.eventTarget=t,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(t){let r=this.receivers.find(n=>n.isListeningto(t));if(r)return r;let i=new dd(t);return this.receivers.push(i),i}isListeningto(t){return this.eventTarget===t}async handleEvent(t){let r=t,{eventId:i,eventType:n,data:a}=r.data,o=this.handlersMap[n];if(!o?.size)return;r.ports[0].postMessage({status:"ack",eventId:i,eventType:n});let u=Array.from(o).map(async d=>d(r.origin,a)),c=await $p(u);r.ports[0].postMessage({status:"done",eventId:i,eventType:n,response:c})}_subscribe(t,r){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[t]||(this.handlersMap[t]=new Set),this.handlersMap[t].add(r)}_unsubscribe(t,r){this.handlersMap[t]&&r&&this.handlersMap[t].delete(r),(!r||this.handlersMap[t].size===0)&&delete this.handlersMap[t],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};su.receivers=[];function Ds(e="",t=10){let r="";for(let i=0;i<t;i++)r+=Math.floor(Math.random()*10);return e+r}var Kp=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let n,a;return new Promise((o,u)=>{let c=Ds("",20);i.port1.start();let d=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(p){let I=p;if(I.data.eventId===c)switch(I.data.status){case"ack":clearTimeout(d),n=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(n),o(I.data.response);break;default:clearTimeout(d),clearTimeout(n),u(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:c,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function Be(){return window}function Gp(e){Be().location.href=e}function au(){return typeof Be().WorkerGlobalScope<"u"&&typeof Be().importScripts=="function"}async function Hp(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Wp(){var e;return((e=navigator?.serviceWorker)===null||e===void 0?void 0:e.controller)||null}function Qp(){return au()?self:null}var ou="firebaseLocalStorageDb",Xp=1,Hi="firebaseLocalStorage",lu="fbase_key",Lr=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Wi(e,t){return e.transaction([Hi],t?"readwrite":"readonly").objectStore(Hi)}function Jp(){let e=indexedDB.deleteDatabase(ou);return new Lr(e).toPromise()}function Os(){let e=indexedDB.open(ou,Xp);return new Promise((t,r)=>{e.addEventListener("error",()=>{r(e.error)}),e.addEventListener("upgradeneeded",()=>{let i=e.result;try{i.createObjectStore(Hi,{keyPath:lu})}catch(n){r(n)}}),e.addEventListener("success",async()=>{let i=e.result;i.objectStoreNames.contains(Hi)?t(i):(i.close(),await Jp(),t(await Os()))})})}async function uu(e,t,r){let i=Wi(e,!0).put({[lu]:t,value:r});return new Lr(i).toPromise()}async function Yp(e,t){let r=Wi(e,!1).get(t),i=await new Lr(r).toPromise();return i===void 0?null:i.value}function hu(e,t){let r=Wi(e,!0).delete(t);return new Lr(r).toPromise()}var Zp=800,eg=3,cu=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Os(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>eg)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return au()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=su._getInstance(Qp()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Hp(),!this.activeServiceWorker)return;this.sender=new Kp(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Wp()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Os();return await uu(e,Gi,"1"),await hu(e,Gi),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>uu(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>Yp(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>hu(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let n=Wi(i,!1).getAll();return new Lr(n).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:n}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(n)&&(this.notifyListeners(i,n),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Zp)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};cu.type="LOCAL";var tg=cu;function rg(e,t){return ce(e,"POST","/v2/accounts/mfaSignIn:start",ne(e,t))}function ig(e,t){return ce(e,"POST","/v2/accounts/mfaSignIn:finalize",ne(e,t))}function ng(e,t){return ce(e,"POST","/v2/accounts/mfaSignIn:finalize",ne(e,t))}var X_=Ul("rcb"),J_=new Rr(3e4,6e4),sg="recaptcha";async function ag(e,t,r){var i;let n=await r.verify();try{x(typeof n=="string",e,"argument-error"),x(r.type===sg,e,"argument-error");let a;if(typeof t=="string"?a={phoneNumber:t}:a=t,"session"in a){let o=a.session;if("phoneNumber"in a)return x(o.type==="enroll",e,"internal-error"),(await Up(e,{idToken:o.credential,phoneEnrollmentInfo:{phoneNumber:a.phoneNumber,recaptchaToken:n}})).phoneSessionInfo.sessionInfo;{x(o.type==="signin",e,"internal-error");let u=((i=a.multiFactorHint)===null||i===void 0?void 0:i.uid)||a.multiFactorUid;return x(u,e,"missing-multi-factor-info"),(await rg(e,{mfaPendingCredential:o.credential,mfaEnrollmentId:u,phoneSignInInfo:{recaptchaToken:n}})).phoneResponseInfo.sessionInfo}}else{let{sessionInfo:o}=await yp(e,{phoneNumber:a.phoneNumber,recaptchaToken:n});return o}}finally{r._reset()}}var du=class jn{constructor(t){this.providerId=jn.PROVIDER_ID,this.auth=et(t)}verifyPhoneNumber(t,r){return ag(this.auth,t,G(r))}static credential(t,r){return Bl._fromVerification(t,r)}static credentialFromResult(t){let r=t;return jn.credentialFromTaggedObject(r)}static credentialFromError(t){return jn.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;let{phoneNumber:r,temporaryProof:i}=t;return r&&i?Bl._fromTokenResponse(r,i):null}};du.PROVIDER_ID="phone",du.PHONE_SIGN_IN_METHOD="phone";function og(e,t){return t?Ze(t):(x(e._popupRedirectResolver,e,"argument-error"),e._popupRedirectResolver)}var Ps=class extends Bi{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Ft(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Ft(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Ft(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function lg(e){return Xl(e.auth,new Ps(e),e.bypassAuthState)}function ug(e){let{auth:t,user:r}=e;return x(r,t,"internal-error"),Ap(r,new Ps(e),e.bypassAuthState)}async function hg(e){let{auth:t,user:r}=e;return x(r,t,"internal-error"),Cp(r,new Ps(e),e.bypassAuthState)}var fu=class{constructor(e,t,r,i,n=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=n,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:n,error:a,type:o}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:n||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(o)(u))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return lg;case"linkViaPopup":case"linkViaRedirect":return hg;case"reauthViaPopup":case"reauthViaRedirect":return ug;default:Pe(this.auth,"internal-error")}}resolve(e){Ye(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ye(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}},cg=new Rr(2e3,1e4),dg=class ci extends fu{constructor(t,r,i,n,a){super(t,r,n,a),this.provider=i,this.authWindow=null,this.pollId=null,ci.currentPopupAction&&ci.currentPopupAction.cancel(),ci.currentPopupAction=this}async executeNotNull(){let t=await this.execute();return x(t,this.auth,"internal-error"),t}async onExecution(){Ye(this.filter.length===1,"Popup operations only handle one event");let t=Ds();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],t),this.authWindow.associatedEvent=t,this.resolver._originValidation(this.auth).catch(r=>{this.reject(r)}),this.resolver._isIframeWebStorageSupported(this.auth,r=>{r||this.reject(je(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var t;return((t=this.authWindow)===null||t===void 0?void 0:t.associatedEvent)||null}cancel(){this.reject(je(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,ci.currentPopupAction=null}pollUserCancellation(){let t=()=>{var r,i;if(!((i=(r=this.authWindow)===null||r===void 0?void 0:r.window)===null||i===void 0)&&i.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(je(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(t,cg.get())};t()}};dg.currentPopupAction=null;var fg="pendingRedirect",Qi=new Map,pg=class extends fu{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=Qi.get(this.auth._key());if(!e){try{let t=await gg(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(t)}catch(t){e=()=>Promise.reject(t)}Qi.set(this.auth._key(),e)}return this.bypassAuthState||Qi.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function gg(e,t){let r=vg(t),i=yg(e);if(!await i._isAvailable())return!1;let n=await i._get(r)==="true";return await i._remove(r),n}function mg(e,t){Qi.set(e._key(),t)}function yg(e){return Ze(e._redirectPersistence)}function vg(e){return Fi(fg,e.config.apiKey,e.name)}async function wg(e,t,r=!1){if(Ve(e.app))return Promise.reject(Je(e));let i=et(e),n=og(i,t),a=await new pg(i,n,r).execute();return a&&!r&&(delete a.user._redirectEventId,await i._persistUserIfCurrent(a.user),await i._setRedirectUser(null,t)),a}var _g=10*60*1e3,Ig=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Eg(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!gu(e)){let i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(je(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=_g&&this.cachedEventUids.clear(),this.cachedEventUids.has(pu(e))}saveEventToCache(e){this.cachedEventUids.add(pu(e)),this.lastProcessedEventTime=Date.now()}};function pu(e){return[e.type,e.eventId,e.sessionId,e.tenantId].filter(t=>t).join("-")}function gu({type:e,error:t}){return e==="unknown"&&t?.code==="auth/no-auth-event"}function Eg(e){switch(e.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return gu(e);default:return!1}}async function Tg(e,t={}){return ce(e,"GET","/v1/projects",t)}var bg=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Sg=/^https?/;async function kg(e){if(e.config.emulator)return;let{authorizedDomains:t}=await Tg(e);for(let r of t)try{if(Cg(r))return}catch{}Pe(e,"unauthorized-domain")}function Cg(e){let t=Ts(),{protocol:r,hostname:i}=new URL(t);if(e.startsWith("chrome-extension://")){let a=new URL(e);return a.hostname===""&&i===""?r==="chrome-extension:"&&e.replace("chrome-extension://","")===t.replace("chrome-extension://",""):r==="chrome-extension:"&&a.hostname===i}if(!Sg.test(r))return!1;if(bg.test(e))return i===e;let n=e.replace(/\./g,"\\.");return new RegExp("^(.+\\."+n+"|"+n+")$","i").test(i)}var Ag=new Rr(3e4,6e4);function mu(){let e=Be().___jsl;if(e?.H){for(let t of Object.keys(e.H))if(e.H[t].r=e.H[t].r||[],e.H[t].L=e.H[t].L||[],e.H[t].r=[...e.H[t].L],e.CP)for(let r=0;r<e.CP.length;r++)e.CP[r]=null}}function Rg(e){return new Promise((t,r)=>{var i,n,a;function o(){mu(),gapi.load("gapi.iframes",{callback:()=>{t(gapi.iframes.getContext())},ontimeout:()=>{mu(),r(je(e,"network-request-failed"))},timeout:Ag.get()})}if(!((n=(i=Be().gapi)===null||i===void 0?void 0:i.iframes)===null||n===void 0)&&n.Iframe)t(gapi.iframes.getContext());else if(!((a=Be().gapi)===null||a===void 0)&&a.load)o();else{let u=Ul("iframefcb");return Be()[u]=()=>{gapi.load?o():r(je(e,"network-request-failed"))},Ml(`${tp()}?onload=${u}`).catch(c=>r(c))}}).catch(t=>{throw Xi=null,t})}var Xi=null;function Ng(e){return Xi=Xi||Rg(e),Xi}var Dg=new Rr(5e3,15e3),Og="__/auth/iframe",Pg="emulator/auth/iframe",Lg={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},xg=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Mg(e){let t=e.config;x(t.authDomain,e,"auth-domain-config-required");let r=t.emulator?bs(t,Pg):`https://${e.config.authDomain}/${Og}`,i={apiKey:t.apiKey,appName:e.name,v:bt},n=xg.get(e.config.apiHost);n&&(i.eid=n);let a=e._getFrameworks();return a.length&&(i.fw=a.join(",")),`${r}?${kr(i).slice(1)}`}async function Ug(e){let t=await Ng(e),r=Be().gapi;return x(r,e,"internal-error"),t.open({where:document.body,url:Mg(e),messageHandlersFilter:r.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Lg,dontclear:!0},i=>new Promise(async(n,a)=>{await i.restyle({setHideOnLeave:!1});let o=je(e,"network-request-failed"),u=Be().setTimeout(()=>{a(o)},Dg.get());function c(){Be().clearTimeout(u),n(i)}i.ping(c).then(c,()=>{a(o)})}))}var Fg={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Vg=500,jg=600,qg="_blank",Bg="http://localhost",yu=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function zg(e,t,r,i=Vg,n=jg){let a=Math.max((window.screen.availHeight-n)/2,0).toString(),o=Math.max((window.screen.availWidth-i)/2,0).toString(),u="",c=Object.assign(Object.assign({},Fg),{width:i.toString(),height:n.toString(),top:a,left:o}),d=Ie().toLowerCase();r&&(u=Al(d)?qg:r),Cl(d)&&(t=t||Bg,c.scrollbars="yes");let p=Object.entries(c).reduce((b,[D,A])=>`${b}${D}=${A},`,"");if(Kf(d)&&u!=="_self")return $g(t||"",u),new yu(null);let I=window.open(t||"",u,p);x(I,e,"popup-blocked");try{I.focus()}catch{}return new yu(I)}function $g(e,t){let r=document.createElement("a");r.href=e,r.target=t;let i=document.createEvent("MouseEvent");i.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),r.dispatchEvent(i)}var Kg="__/auth/handler",Gg="emulator/auth/handler",Hg=encodeURIComponent("fac");async function vu(e,t,r,i,n,a){x(e.config.authDomain,e,"auth-domain-config-required"),x(e.config.apiKey,e,"invalid-api-key");let o={apiKey:e.config.apiKey,appName:e.name,authType:r,redirectUrl:i,v:bt,eventId:n};if(t instanceof zl){t.setDefaultLanguage(e.languageCode),o.providerId=t.providerId||"",If(t.getCustomParameters())||(o.customParameters=JSON.stringify(t.getCustomParameters()));for(let[p,I]of Object.entries(a||{}))o[p]=I}if(t instanceof Pr){let p=t.getScopes().filter(I=>I!=="");p.length>0&&(o.scopes=p.join(","))}e.tenantId&&(o.tid=e.tenantId);let u=o;for(let p of Object.keys(u))u[p]===void 0&&delete u[p];let c=await e._getAppCheckToken(),d=c?`#${Hg}=${encodeURIComponent(c)}`:"";return`${Wg(e)}?${kr(u).slice(1)}${d}`}function Wg({config:e}){return e.emulator?bs(e,Gg):`https://${e.authDomain}/${Kg}`}var Ls="webStorageSupport",Qg=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=nu,this._completeRedirectFn=wg,this._overrideRedirectResult=mg}async _openPopup(e,t,r,i){var n;Ye((n=this.eventManagers[e._key()])===null||n===void 0?void 0:n.manager,"_initialize() not called before _openPopup()");let a=await vu(e,t,r,Ts(),i);return zg(e,a,Ds())}async _openRedirect(e,t,r,i){await this._originValidation(e);let n=await vu(e,t,r,Ts(),i);return Gp(n),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:i,promise:n}=this.eventManagers[t];return i?Promise.resolve(i):(Ye(n,"If manager is not set, promise should be"),n)}let r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){let t=await Ug(e),r=new Ig(e);return t.register("authEvent",i=>(x(i?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Ls,{type:Ls},r=>{var i;let n=(i=r?.[0])===null||i===void 0?void 0:i[Ls];n!==void 0&&t(!!n),Pe(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=kg(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Pl()||Ns()||Vi()}},Xg=Qg,wu=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return qe("unexpected MultiFactorSessionType")}}},Jg=class fd extends wu{constructor(t){super("phone"),this.credential=t}static _fromCredential(t){return new fd(t)}_finalizeEnroll(t,r,i){return Fp(t,{idToken:r,displayName:i,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(t,r){return ig(t,{mfaPendingCredential:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Yg=class{constructor(){}static assertion(e){return Jg._fromCredential(e)}};Yg.FACTOR_ID="phone";var Zg=class{static assertionForEnrollment(e,t){return _u._fromSecret(e,t)}static assertionForSignIn(e,t){return _u._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;x(typeof((t=r.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await Vp(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return em._fromStartTotpMfaEnrollmentResponse(i,r.user.auth)}};Zg.FACTOR_ID="totp";var _u=class Ha extends wu{constructor(t,r,i){super("totp"),this.otp=t,this.enrollmentId=r,this.secret=i}static _fromSecret(t,r){return new Ha(r,void 0,t)}static _fromEnrollmentId(t,r){return new Ha(r,t)}async _finalizeEnroll(t,r,i){return x(typeof this.secret<"u",t,"argument-error"),jp(t,{idToken:r,displayName:i,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(t,r){x(this.enrollmentId!==void 0&&this.otp!==void 0,t,"argument-error");let i={verificationCode:this.otp};return ng(t,{mfaPendingCredential:r,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:i})}},em=class pd{constructor(t,r,i,n,a,o,u){this.sessionInfo=o,this.auth=u,this.secretKey=t,this.hashingAlgorithm=r,this.codeLength=i,this.codeIntervalSeconds=n,this.enrollmentCompletionDeadline=a}static _fromStartTotpMfaEnrollmentResponse(t,r){return new pd(t.totpSessionInfo.sharedSecretKey,t.totpSessionInfo.hashingAlgorithm,t.totpSessionInfo.verificationCodeLength,t.totpSessionInfo.periodSec,new Date(t.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),t.totpSessionInfo.sessionInfo,r)}_makeTotpVerificationInfo(t){return{sessionInfo:this.sessionInfo,verificationCode:t}}generateQrCodeUrl(t,r){var i;let n=!1;return(Ji(t)||Ji(r))&&(n=!0),n&&(Ji(t)&&(t=((i=this.auth.currentUser)===null||i===void 0?void 0:i.email)||"unknownuser"),Ji(r)&&(r=this.auth.name)),`otpauth://totp/${r}:${t}?secret=${this.secretKey}&issuer=${r}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Ji(e){return typeof e>"u"||e?.length===0}var Iu="@firebase/auth",Eu="1.7.4",tm=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){x(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function rm(e){switch(e){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function im(e){Oi(new Di("auth",(t,{options:r})=>{let i=t.getProvider("app").getImmediate(),n=t.getProvider("heartbeat"),a=t.getProvider("app-check-internal"),{apiKey:o,authDomain:u}=i.options;x(o&&!o.includes(":"),"invalid-api-key",{appName:i.name});let c={apiKey:o,authDomain:u,clientPlatform:e,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Ll(e)},d=new Yf(i,n,a,c);return ap(d,r),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((t,r,i)=>{t.getProvider("auth-internal").initialize()})),Oi(new Di("auth-internal",t=>{let r=et(t.getProvider("auth").getImmediate());return(i=>new tm(i))(r)},"PRIVATE").setInstantiationMode("EXPLICIT")),St(Iu,Eu,rm(e)),St(Iu,Eu,"esm2017")}var nm=5*60,sm=ul("authIdTokenMaxAge")||nm,Tu=null,am=e=>async t=>{let r=t&&await t.getIdTokenResult(),i=r&&(new Date().getTime()-Date.parse(r.issuedAtTime))/1e3;if(i&&i>sm)return;let n=r?.token;Tu!==n&&(Tu=n,await fetch(e,{method:n?"POST":"DELETE",headers:n?{Authorization:`Bearer ${n}`}:{}}))};function bu(e=ws()){let t=Pi(e,"auth");if(t.isInitialized())return t.getImmediate();let r=sp(e,{popupRedirectResolver:Xg,persistence:[tg,ru,nu]}),i=ul("authTokenSyncURL");if(i&&typeof isSecureContext=="boolean"&&isSecureContext){let a=new URL(i,location.origin);if(location.origin===a.origin){let o=am(a.toString());xp(r,o,()=>o(r.currentUser)),Lp(r,u=>o(u))}}let n=gf("auth");return n&&op(r,`http://${n}`),r}function om(){var e,t;return(t=(e=document.getElementsByTagName("head"))===null||e===void 0?void 0:e[0])!==null&&t!==void 0?t:document}Zf({loadJS(e){return new Promise((t,r)=>{let i=document.createElement("script");i.setAttribute("src",e),i.onload=t,i.onerror=n=>{let a=je("internal-error");a.customData=n,r(a)},i.type="text/javascript",i.charset="UTF-8",om().appendChild(i)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="}),im("Browser");var Su=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},ku={},kt,Cu;(function(){var e;function t(w,g){function y(){}y.prototype=g.prototype,w.D=g.prototype,w.prototype=new y,w.prototype.constructor=w,w.C=function(v,_,T){for(var m=Array(arguments.length-2),We=2;We<arguments.length;We++)m[We-2]=arguments[We];return g.prototype[_].apply(v,m)}}function r(){this.blockSize=-1}function i(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}t(i,r),i.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function n(w,g,y){y||(y=0);var v=Array(16);if(typeof g=="string")for(var _=0;16>_;++_)v[_]=g.charCodeAt(y++)|g.charCodeAt(y++)<<8|g.charCodeAt(y++)<<16|g.charCodeAt(y++)<<24;else for(_=0;16>_;++_)v[_]=g[y++]|g[y++]<<8|g[y++]<<16|g[y++]<<24;g=w.g[0],y=w.g[1],_=w.g[2];var T=w.g[3],m=g+(T^y&(_^T))+v[0]+3614090360&4294967295;g=y+(m<<7&4294967295|m>>>25),m=T+(_^g&(y^_))+v[1]+3905402710&4294967295,T=g+(m<<12&4294967295|m>>>20),m=_+(y^T&(g^y))+v[2]+606105819&4294967295,_=T+(m<<17&4294967295|m>>>15),m=y+(g^_&(T^g))+v[3]+3250441966&4294967295,y=_+(m<<22&4294967295|m>>>10),m=g+(T^y&(_^T))+v[4]+4118548399&4294967295,g=y+(m<<7&4294967295|m>>>25),m=T+(_^g&(y^_))+v[5]+1200080426&4294967295,T=g+(m<<12&4294967295|m>>>20),m=_+(y^T&(g^y))+v[6]+2821735955&4294967295,_=T+(m<<17&4294967295|m>>>15),m=y+(g^_&(T^g))+v[7]+4249261313&4294967295,y=_+(m<<22&4294967295|m>>>10),m=g+(T^y&(_^T))+v[8]+1770035416&4294967295,g=y+(m<<7&4294967295|m>>>25),m=T+(_^g&(y^_))+v[9]+2336552879&4294967295,T=g+(m<<12&4294967295|m>>>20),m=_+(y^T&(g^y))+v[10]+4294925233&4294967295,_=T+(m<<17&4294967295|m>>>15),m=y+(g^_&(T^g))+v[11]+2304563134&4294967295,y=_+(m<<22&4294967295|m>>>10),m=g+(T^y&(_^T))+v[12]+1804603682&4294967295,g=y+(m<<7&4294967295|m>>>25),m=T+(_^g&(y^_))+v[13]+4254626195&4294967295,T=g+(m<<12&4294967295|m>>>20),m=_+(y^T&(g^y))+v[14]+2792965006&4294967295,_=T+(m<<17&4294967295|m>>>15),m=y+(g^_&(T^g))+v[15]+1236535329&4294967295,y=_+(m<<22&4294967295|m>>>10),m=g+(_^T&(y^_))+v[1]+4129170786&4294967295,g=y+(m<<5&4294967295|m>>>27),m=T+(y^_&(g^y))+v[6]+3225465664&4294967295,T=g+(m<<9&4294967295|m>>>23),m=_+(g^y&(T^g))+v[11]+643717713&4294967295,_=T+(m<<14&4294967295|m>>>18),m=y+(T^g&(_^T))+v[0]+3921069994&4294967295,y=_+(m<<20&4294967295|m>>>12),m=g+(_^T&(y^_))+v[5]+3593408605&4294967295,g=y+(m<<5&4294967295|m>>>27),m=T+(y^_&(g^y))+v[10]+38016083&4294967295,T=g+(m<<9&4294967295|m>>>23),m=_+(g^y&(T^g))+v[15]+3634488961&4294967295,_=T+(m<<14&4294967295|m>>>18),m=y+(T^g&(_^T))+v[4]+3889429448&4294967295,y=_+(m<<20&4294967295|m>>>12),m=g+(_^T&(y^_))+v[9]+568446438&4294967295,g=y+(m<<5&4294967295|m>>>27),m=T+(y^_&(g^y))+v[14]+3275163606&4294967295,T=g+(m<<9&4294967295|m>>>23),m=_+(g^y&(T^g))+v[3]+4107603335&4294967295,_=T+(m<<14&4294967295|m>>>18),m=y+(T^g&(_^T))+v[8]+1163531501&4294967295,y=_+(m<<20&4294967295|m>>>12),m=g+(_^T&(y^_))+v[13]+2850285829&4294967295,g=y+(m<<5&4294967295|m>>>27),m=T+(y^_&(g^y))+v[2]+4243563512&4294967295,T=g+(m<<9&4294967295|m>>>23),m=_+(g^y&(T^g))+v[7]+1735328473&4294967295,_=T+(m<<14&4294967295|m>>>18),m=y+(T^g&(_^T))+v[12]+2368359562&4294967295,y=_+(m<<20&4294967295|m>>>12),m=g+(y^_^T)+v[5]+4294588738&4294967295,g=y+(m<<4&4294967295|m>>>28),m=T+(g^y^_)+v[8]+2272392833&4294967295,T=g+(m<<11&4294967295|m>>>21),m=_+(T^g^y)+v[11]+1839030562&4294967295,_=T+(m<<16&4294967295|m>>>16),m=y+(_^T^g)+v[14]+4259657740&4294967295,y=_+(m<<23&4294967295|m>>>9),m=g+(y^_^T)+v[1]+2763975236&4294967295,g=y+(m<<4&4294967295|m>>>28),m=T+(g^y^_)+v[4]+1272893353&4294967295,T=g+(m<<11&4294967295|m>>>21),m=_+(T^g^y)+v[7]+4139469664&4294967295,_=T+(m<<16&4294967295|m>>>16),m=y+(_^T^g)+v[10]+3200236656&4294967295,y=_+(m<<23&4294967295|m>>>9),m=g+(y^_^T)+v[13]+681279174&4294967295,g=y+(m<<4&4294967295|m>>>28),m=T+(g^y^_)+v[0]+3936430074&4294967295,T=g+(m<<11&4294967295|m>>>21),m=_+(T^g^y)+v[3]+3572445317&4294967295,_=T+(m<<16&4294967295|m>>>16),m=y+(_^T^g)+v[6]+76029189&4294967295,y=_+(m<<23&4294967295|m>>>9),m=g+(y^_^T)+v[9]+3654602809&4294967295,g=y+(m<<4&4294967295|m>>>28),m=T+(g^y^_)+v[12]+3873151461&4294967295,T=g+(m<<11&4294967295|m>>>21),m=_+(T^g^y)+v[15]+530742520&4294967295,_=T+(m<<16&4294967295|m>>>16),m=y+(_^T^g)+v[2]+3299628645&4294967295,y=_+(m<<23&4294967295|m>>>9),m=g+(_^(y|~T))+v[0]+4096336452&4294967295,g=y+(m<<6&4294967295|m>>>26),m=T+(y^(g|~_))+v[7]+1126891415&4294967295,T=g+(m<<10&4294967295|m>>>22),m=_+(g^(T|~y))+v[14]+2878612391&4294967295,_=T+(m<<15&4294967295|m>>>17),m=y+(T^(_|~g))+v[5]+4237533241&4294967295,y=_+(m<<21&4294967295|m>>>11),m=g+(_^(y|~T))+v[12]+1700485571&4294967295,g=y+(m<<6&4294967295|m>>>26),m=T+(y^(g|~_))+v[3]+2399980690&4294967295,T=g+(m<<10&4294967295|m>>>22),m=_+(g^(T|~y))+v[10]+4293915773&4294967295,_=T+(m<<15&4294967295|m>>>17),m=y+(T^(_|~g))+v[1]+2240044497&4294967295,y=_+(m<<21&4294967295|m>>>11),m=g+(_^(y|~T))+v[8]+1873313359&4294967295,g=y+(m<<6&4294967295|m>>>26),m=T+(y^(g|~_))+v[15]+4264355552&4294967295,T=g+(m<<10&4294967295|m>>>22),m=_+(g^(T|~y))+v[6]+2734768916&4294967295,_=T+(m<<15&4294967295|m>>>17),m=y+(T^(_|~g))+v[13]+1309151649&4294967295,y=_+(m<<21&4294967295|m>>>11),m=g+(_^(y|~T))+v[4]+4149444226&4294967295,g=y+(m<<6&4294967295|m>>>26),m=T+(y^(g|~_))+v[11]+3174756917&4294967295,T=g+(m<<10&4294967295|m>>>22),m=_+(g^(T|~y))+v[2]+718787259&4294967295,_=T+(m<<15&4294967295|m>>>17),m=y+(T^(_|~g))+v[9]+3951481745&4294967295,w.g[0]=w.g[0]+g&4294967295,w.g[1]=w.g[1]+(_+(m<<21&4294967295|m>>>11))&4294967295,w.g[2]=w.g[2]+_&4294967295,w.g[3]=w.g[3]+T&4294967295}i.prototype.u=function(w,g){g===void 0&&(g=w.length);for(var y=g-this.blockSize,v=this.B,_=this.h,T=0;T<g;){if(_==0)for(;T<=y;)n(this,w,T),T+=this.blockSize;if(typeof w=="string"){for(;T<g;)if(v[_++]=w.charCodeAt(T++),_==this.blockSize){n(this,v),_=0;break}}else for(;T<g;)if(v[_++]=w[T++],_==this.blockSize){n(this,v),_=0;break}}this.h=_,this.o+=g},i.prototype.v=function(){var w=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);w[0]=128;for(var g=1;g<w.length-8;++g)w[g]=0;var y=8*this.o;for(g=w.length-8;g<w.length;++g)w[g]=y&255,y/=256;for(this.u(w),w=Array(16),g=y=0;4>g;++g)for(var v=0;32>v;v+=8)w[y++]=this.g[g]>>>v&255;return w};function a(w,g){var y=u;return Object.prototype.hasOwnProperty.call(y,w)?y[w]:y[w]=g(w)}function o(w,g){this.h=g;for(var y=[],v=!0,_=w.length-1;0<=_;_--){var T=w[_]|0;v&&T==g||(y[_]=T,v=!1)}this.g=y}var u={};function c(w){return-128<=w&&128>w?a(w,function(g){return new o([g|0],0>g?-1:0)}):new o([w|0],0>w?-1:0)}function d(w){if(isNaN(w)||!isFinite(w))return I;if(0>w)return P(d(-w));for(var g=[],y=1,v=0;w>=y;v++)g[v]=w/y|0,y*=4294967296;return new o(g,0)}function p(w,g){if(w.length==0)throw Error("number format error: empty string");if(g=g||10,2>g||36<g)throw Error("radix out of range: "+g);if(w.charAt(0)=="-")return P(p(w.substring(1),g));if(0<=w.indexOf("-"))throw Error('number format error: interior "-" character');for(var y=d(Math.pow(g,8)),v=I,_=0;_<w.length;_+=8){var T=Math.min(8,w.length-_),m=parseInt(w.substring(_,_+T),g);8>T?(T=d(Math.pow(g,T)),v=v.j(T).add(d(m))):(v=v.j(y),v=v.add(d(m)))}return v}var I=c(0),b=c(1),D=c(16777216);e=o.prototype,e.m=function(){if(N(this))return-P(this).m();for(var w=0,g=1,y=0;y<this.g.length;y++){var v=this.i(y);w+=(0<=v?v:4294967296+v)*g,g*=4294967296}return w},e.toString=function(w){if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(A(this))return"0";if(N(this))return"-"+P(this).toString(w);for(var g=d(Math.pow(w,6)),y=this,v="";;){var _=W(y,g).g;y=B(y,_.j(g));var T=((0<y.g.length?y.g[0]:y.h)>>>0).toString(w);if(y=_,A(y))return T+v;for(;6>T.length;)T="0"+T;v=T+v}},e.i=function(w){return 0>w?0:w<this.g.length?this.g[w]:this.h};function A(w){if(w.h!=0)return!1;for(var g=0;g<w.g.length;g++)if(w.g[g]!=0)return!1;return!0}function N(w){return w.h==-1}e.l=function(w){return w=B(this,w),N(w)?-1:A(w)?0:1};function P(w){for(var g=w.g.length,y=[],v=0;v<g;v++)y[v]=~w.g[v];return new o(y,~w.h).add(b)}e.abs=function(){return N(this)?P(this):this},e.add=function(w){for(var g=Math.max(this.g.length,w.g.length),y=[],v=0,_=0;_<=g;_++){var T=v+(this.i(_)&65535)+(w.i(_)&65535),m=(T>>>16)+(this.i(_)>>>16)+(w.i(_)>>>16);v=m>>>16,T&=65535,m&=65535,y[_]=m<<16|T}return new o(y,y[y.length-1]&-2147483648?-1:0)};function B(w,g){return w.add(P(g))}e.j=function(w){if(A(this)||A(w))return I;if(N(this))return N(w)?P(this).j(P(w)):P(P(this).j(w));if(N(w))return P(this.j(P(w)));if(0>this.l(D)&&0>w.l(D))return d(this.m()*w.m());for(var g=this.g.length+w.g.length,y=[],v=0;v<2*g;v++)y[v]=0;for(v=0;v<this.g.length;v++)for(var _=0;_<w.g.length;_++){var T=this.i(v)>>>16,m=this.i(v)&65535,We=w.i(_)>>>16,ar=w.i(_)&65535;y[2*v+2*_]+=m*ar,j(y,2*v+2*_),y[2*v+2*_+1]+=T*ar,j(y,2*v+2*_+1),y[2*v+2*_+1]+=m*We,j(y,2*v+2*_+1),y[2*v+2*_+2]+=T*We,j(y,2*v+2*_+2)}for(v=0;v<g;v++)y[v]=y[2*v+1]<<16|y[2*v];for(v=g;v<2*g;v++)y[v]=0;return new o(y,0)};function j(w,g){for(;(w[g]&65535)!=w[g];)w[g+1]+=w[g]>>>16,w[g]&=65535,g++}function F(w,g){this.g=w,this.h=g}function W(w,g){if(A(g))throw Error("division by zero");if(A(w))return new F(I,I);if(N(w))return g=W(P(w),g),new F(P(g.g),P(g.h));if(N(g))return g=W(w,P(g)),new F(P(g.g),g.h);if(30<w.g.length){if(N(w)||N(g))throw Error("slowDivide_ only works with positive integers.");for(var y=b,v=g;0>=v.l(w);)y=ie(y),v=ie(v);var _=X(y,1),T=X(v,1);for(v=X(v,2),y=X(y,2);!A(v);){var m=T.add(v);0>=m.l(w)&&(_=_.add(y),T=m),v=X(v,1),y=X(y,1)}return g=B(w,_.j(g)),new F(_,g)}for(_=I;0<=w.l(g);){for(y=Math.max(1,Math.floor(w.m()/g.m())),v=Math.ceil(Math.log(y)/Math.LN2),v=48>=v?1:Math.pow(2,v-48),T=d(y),m=T.j(g);N(m)||0<m.l(w);)y-=v,T=d(y),m=T.j(g);A(T)&&(T=b),_=_.add(T),w=B(w,m)}return new F(_,w)}e.A=function(w){return W(this,w).h},e.and=function(w){for(var g=Math.max(this.g.length,w.g.length),y=[],v=0;v<g;v++)y[v]=this.i(v)&w.i(v);return new o(y,this.h&w.h)},e.or=function(w){for(var g=Math.max(this.g.length,w.g.length),y=[],v=0;v<g;v++)y[v]=this.i(v)|w.i(v);return new o(y,this.h|w.h)},e.xor=function(w){for(var g=Math.max(this.g.length,w.g.length),y=[],v=0;v<g;v++)y[v]=this.i(v)^w.i(v);return new o(y,this.h^w.h)};function ie(w){for(var g=w.g.length+1,y=[],v=0;v<g;v++)y[v]=w.i(v)<<1|w.i(v-1)>>>31;return new o(y,w.h)}function X(w,g){var y=g>>5;g%=32;for(var v=w.g.length-y,_=[],T=0;T<v;T++)_[T]=0<g?w.i(T+y)>>>g|w.i(T+y+1)<<32-g:w.i(T+y);return new o(_,w.h)}i.prototype.digest=i.prototype.v,i.prototype.reset=i.prototype.s,i.prototype.update=i.prototype.u,Cu=ku.Md5=i,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=p,kt=ku.Integer=o}).apply(typeof Su<"u"?Su:typeof self<"u"?self:typeof window<"u"?window:{});var Yi=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},tt={},Au,Ru,xr,Nu,Zi,xs,Du,Ou,Pu;(function(){var e,t=typeof Object.defineProperties=="function"?Object.defineProperty:function(s,l,h){return s==Array.prototype||s==Object.prototype||(s[l]=h.value),s};function r(s){s=[typeof globalThis=="object"&&globalThis,s,typeof window=="object"&&window,typeof self=="object"&&self,typeof Yi=="object"&&Yi];for(var l=0;l<s.length;++l){var h=s[l];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var i=r(this);function n(s,l){if(l)e:{var h=i;s=s.split(".");for(var f=0;f<s.length-1;f++){var E=s[f];if(!(E in h))break e;h=h[E]}s=s[s.length-1],f=h[s],l=l(f),l!=f&&l!=null&&t(h,s,{configurable:!0,writable:!0,value:l})}}function a(s,l){s instanceof String&&(s+="");var h=0,f=!1,E={next:function(){if(!f&&h<s.length){var S=h++;return{value:l(S,s[S]),done:!1}}return f=!0,{done:!0,value:void 0}}};return E[Symbol.iterator]=function(){return E},E}n("Array.prototype.values",function(s){return s||function(){return a(this,function(l,h){return h})}});var o=o||{},u=this||self;function c(s){var l=typeof s;return l=l!="object"?l:s?Array.isArray(s)?"array":l:"null",l=="array"||l=="object"&&typeof s.length=="number"}function d(s){var l=typeof s;return l=="object"&&s!=null||l=="function"}function p(s,l,h){return s.call.apply(s.bind,arguments)}function I(s,l,h){if(!s)throw Error();if(2<arguments.length){var f=Array.prototype.slice.call(arguments,2);return function(){var E=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(E,f),s.apply(l,E)}}return function(){return s.apply(l,arguments)}}function b(s,l,h){return b=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:I,b.apply(null,arguments)}function D(s,l){var h=Array.prototype.slice.call(arguments,1);return function(){var f=h.slice();return f.push.apply(f,arguments),s.apply(this,f)}}function A(s,l){function h(){}h.prototype=l.prototype,s.aa=l.prototype,s.prototype=new h,s.prototype.constructor=s,s.Qb=function(f,E,S){for(var R=Array(arguments.length-2),Y=2;Y<arguments.length;Y++)R[Y-2]=arguments[Y];return l.prototype[E].apply(f,R)}}function N(s){let l=s.length;if(0<l){let h=Array(l);for(let f=0;f<l;f++)h[f]=s[f];return h}return[]}function P(s,l){for(let h=1;h<arguments.length;h++){let f=arguments[h];if(c(f)){let E=s.length||0,S=f.length||0;s.length=E+S;for(let R=0;R<S;R++)s[E+R]=f[R]}else s.push(f)}}class B{constructor(l,h){this.i=l,this.j=h,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function j(s){return/^[\s\xa0]*$/.test(s)}function F(){var s=u.navigator;return s&&(s=s.userAgent)?s:""}function W(s){return W[" "](s),s}W[" "]=function(){};var ie=F().indexOf("Gecko")!=-1&&!(F().toLowerCase().indexOf("webkit")!=-1&&F().indexOf("Edge")==-1)&&!(F().indexOf("Trident")!=-1||F().indexOf("MSIE")!=-1)&&F().indexOf("Edge")==-1;function X(s,l,h){for(let f in s)l.call(h,s[f],f,s)}function w(s,l){for(let h in s)l.call(void 0,s[h],h,s)}function g(s){let l={};for(let h in s)l[h]=s[h];return l}let y="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function v(s,l){let h,f;for(let E=1;E<arguments.length;E++){f=arguments[E];for(h in f)s[h]=f[h];for(let S=0;S<y.length;S++)h=y[S],Object.prototype.hasOwnProperty.call(f,h)&&(s[h]=f[h])}}function _(s){var l=1;s=s.split(":");let h=[];for(;0<l&&s.length;)h.push(s.shift()),l--;return s.length&&h.push(s.join(":")),h}function T(s){u.setTimeout(()=>{throw s},0)}function m(){var s=Wn;let l=null;return s.g&&(l=s.g,s.g=s.g.next,s.g||(s.h=null),l.next=null),l}class We{constructor(){this.h=this.g=null}add(l,h){let f=ar.get();f.set(l,h),this.h?this.h.next=f:this.g=f,this.h=f}}var ar=new B(()=>new Pd,s=>s.reset());class Pd{constructor(){this.next=this.g=this.h=null}set(l,h){this.h=l,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let or,lr=!1,Wn=new We,so=()=>{let s=u.Promise.resolve(void 0);or=()=>{s.then(Ld)}};var Ld=()=>{for(var s;s=m();){try{s.h.call(s.g)}catch(h){T(h)}var l=ar;l.j(s),100>l.h&&(l.h++,s.next=l.g,l.g=s)}lr=!1};function lt(){this.s=this.s,this.C=this.C}lt.prototype.s=!1,lt.prototype.ma=function(){this.s||(this.s=!0,this.N())},lt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function de(s,l){this.type=s,this.g=this.target=l,this.defaultPrevented=!1}de.prototype.h=function(){this.defaultPrevented=!0};var xd=function(){if(!u.addEventListener||!Object.defineProperty)return!1;var s=!1,l=Object.defineProperty({},"passive",{get:function(){s=!0}});try{let h=()=>{};u.addEventListener("test",h,l),u.removeEventListener("test",h,l)}catch{}return s}();function ur(s,l){if(de.call(this,s?s.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,s){var h=this.type=s.type,f=s.changedTouches&&s.changedTouches.length?s.changedTouches[0]:null;if(this.target=s.target||s.srcElement,this.g=l,l=s.relatedTarget){if(ie){e:{try{W(l.nodeName);var E=!0;break e}catch{}E=!1}E||(l=null)}}else h=="mouseover"?l=s.fromElement:h=="mouseout"&&(l=s.toElement);this.relatedTarget=l,f?(this.clientX=f.clientX!==void 0?f.clientX:f.pageX,this.clientY=f.clientY!==void 0?f.clientY:f.pageY,this.screenX=f.screenX||0,this.screenY=f.screenY||0):(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0),this.button=s.button,this.key=s.key||"",this.ctrlKey=s.ctrlKey,this.altKey=s.altKey,this.shiftKey=s.shiftKey,this.metaKey=s.metaKey,this.pointerId=s.pointerId||0,this.pointerType=typeof s.pointerType=="string"?s.pointerType:Md[s.pointerType]||"",this.state=s.state,this.i=s,s.defaultPrevented&&ur.aa.h.call(this)}}A(ur,de);var Md={2:"touch",3:"pen",4:"mouse"};ur.prototype.h=function(){ur.aa.h.call(this);var s=this.i;s.preventDefault?s.preventDefault():s.returnValue=!1};var hr="closure_listenable_"+(1e6*Math.random()|0),Ud=0;function Fd(s,l,h,f,E){this.listener=s,this.proxy=null,this.src=l,this.type=h,this.capture=!!f,this.ha=E,this.key=++Ud,this.da=this.fa=!1}function pi(s){s.da=!0,s.listener=null,s.proxy=null,s.src=null,s.ha=null}function gi(s){this.src=s,this.g={},this.h=0}gi.prototype.add=function(s,l,h,f,E){var S=s.toString();s=this.g[S],s||(s=this.g[S]=[],this.h++);var R=Xn(s,l,f,E);return-1<R?(l=s[R],h||(l.fa=!1)):(l=new Fd(l,this.src,S,!!f,E),l.fa=h,s.push(l)),l};function Qn(s,l){var h=l.type;if(h in s.g){var f=s.g[h],E=Array.prototype.indexOf.call(f,l,void 0),S;(S=0<=E)&&Array.prototype.splice.call(f,E,1),S&&(pi(l),s.g[h].length==0&&(delete s.g[h],s.h--))}}function Xn(s,l,h,f){for(var E=0;E<s.length;++E){var S=s[E];if(!S.da&&S.listener==l&&S.capture==!!h&&S.ha==f)return E}return-1}var Jn="closure_lm_"+(1e6*Math.random()|0),Yn={};function ao(s,l,h,f,E){if(f&&f.once)return lo(s,l,h,f,E);if(Array.isArray(l)){for(var S=0;S<l.length;S++)ao(s,l[S],h,f,E);return null}return h=rs(h),s&&s[hr]?s.K(l,h,d(f)?!!f.capture:!!f,E):oo(s,l,h,!1,f,E)}function oo(s,l,h,f,E,S){if(!l)throw Error("Invalid event type");var R=d(E)?!!E.capture:!!E,Y=es(s);if(Y||(s[Jn]=Y=new gi(s)),h=Y.add(l,h,f,R,S),h.proxy)return h;if(f=Vd(),h.proxy=f,f.src=s,f.listener=h,s.addEventListener)xd||(E=R),E===void 0&&(E=!1),s.addEventListener(l.toString(),f,E);else if(s.attachEvent)s.attachEvent(ho(l.toString()),f);else if(s.addListener&&s.removeListener)s.addListener(f);else throw Error("addEventListener and attachEvent are unavailable.");return h}function Vd(){function s(h){return l.call(s.src,s.listener,h)}let l=jd;return s}function lo(s,l,h,f,E){if(Array.isArray(l)){for(var S=0;S<l.length;S++)lo(s,l[S],h,f,E);return null}return h=rs(h),s&&s[hr]?s.L(l,h,d(f)?!!f.capture:!!f,E):oo(s,l,h,!0,f,E)}function uo(s,l,h,f,E){if(Array.isArray(l))for(var S=0;S<l.length;S++)uo(s,l[S],h,f,E);else f=d(f)?!!f.capture:!!f,h=rs(h),s&&s[hr]?(s=s.i,l=String(l).toString(),l in s.g&&(S=s.g[l],h=Xn(S,h,f,E),-1<h&&(pi(S[h]),Array.prototype.splice.call(S,h,1),S.length==0&&(delete s.g[l],s.h--)))):s&&(s=es(s))&&(l=s.g[l.toString()],s=-1,l&&(s=Xn(l,h,f,E)),(h=-1<s?l[s]:null)&&Zn(h))}function Zn(s){if(typeof s!="number"&&s&&!s.da){var l=s.src;if(l&&l[hr])Qn(l.i,s);else{var h=s.type,f=s.proxy;l.removeEventListener?l.removeEventListener(h,f,s.capture):l.detachEvent?l.detachEvent(ho(h),f):l.addListener&&l.removeListener&&l.removeListener(f),(h=es(l))?(Qn(h,s),h.h==0&&(h.src=null,l[Jn]=null)):pi(s)}}}function ho(s){return s in Yn?Yn[s]:Yn[s]="on"+s}function jd(s,l){if(s.da)s=!0;else{l=new ur(l,this);var h=s.listener,f=s.ha||s.src;s.fa&&Zn(s),s=h.call(f,l)}return s}function es(s){return s=s[Jn],s instanceof gi?s:null}var ts="__closure_events_fn_"+(1e9*Math.random()>>>0);function rs(s){return typeof s=="function"?s:(s[ts]||(s[ts]=function(l){return s.handleEvent(l)}),s[ts])}function fe(){lt.call(this),this.i=new gi(this),this.M=this,this.F=null}A(fe,lt),fe.prototype[hr]=!0,fe.prototype.removeEventListener=function(s,l,h,f){uo(this,s,l,h,f)};function we(s,l){var h,f=s.F;if(f)for(h=[];f;f=f.F)h.push(f);if(s=s.M,f=l.type||l,typeof l=="string")l=new de(l,s);else if(l instanceof de)l.target=l.target||s;else{var E=l;l=new de(f,s),v(l,E)}if(E=!0,h)for(var S=h.length-1;0<=S;S--){var R=l.g=h[S];E=mi(R,f,!0,l)&&E}if(R=l.g=s,E=mi(R,f,!0,l)&&E,E=mi(R,f,!1,l)&&E,h)for(S=0;S<h.length;S++)R=l.g=h[S],E=mi(R,f,!1,l)&&E}fe.prototype.N=function(){if(fe.aa.N.call(this),this.i){var s=this.i,l;for(l in s.g){for(var h=s.g[l],f=0;f<h.length;f++)pi(h[f]);delete s.g[l],s.h--}}this.F=null},fe.prototype.K=function(s,l,h,f){return this.i.add(String(s),l,!1,h,f)},fe.prototype.L=function(s,l,h,f){return this.i.add(String(s),l,!0,h,f)};function mi(s,l,h,f){if(l=s.i.g[String(l)],!l)return!0;l=l.concat();for(var E=!0,S=0;S<l.length;++S){var R=l[S];if(R&&!R.da&&R.capture==h){var Y=R.listener,he=R.ha||R.src;R.fa&&Qn(s.i,R),E=Y.call(he,f)!==!1&&E}}return E&&!f.defaultPrevented}function co(s,l,h){if(typeof s=="function")h&&(s=b(s,h));else if(s&&typeof s.handleEvent=="function")s=b(s.handleEvent,s);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:u.setTimeout(s,l||0)}function fo(s){s.g=co(()=>{s.g=null,s.i&&(s.i=!1,fo(s))},s.l);let l=s.h;s.h=null,s.m.apply(null,l)}class qd extends lt{constructor(l,h){super(),this.m=l,this.l=h,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:fo(this)}N(){super.N(),this.g&&(u.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function cr(s){lt.call(this),this.h=s,this.g={}}A(cr,lt);var po=[];function go(s){X(s.g,function(l,h){this.g.hasOwnProperty(h)&&Zn(l)},s),s.g={}}cr.prototype.N=function(){cr.aa.N.call(this),go(this)},cr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var is=u.JSON.stringify,Bd=u.JSON.parse,zd=class{stringify(s){return u.JSON.stringify(s,void 0)}parse(s){return u.JSON.parse(s,void 0)}};function ns(){}ns.prototype.h=null;function mo(s){return s.h||(s.h=s.i())}function yo(){}var dr={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ss(){de.call(this,"d")}A(ss,de);function as(){de.call(this,"c")}A(as,de);var _t={},vo=null;function yi(){return vo=vo||new fe}_t.La="serverreachability";function wo(s){de.call(this,_t.La,s)}A(wo,de);function fr(s){let l=yi();we(l,new wo(l))}_t.STAT_EVENT="statevent";function _o(s,l){de.call(this,_t.STAT_EVENT,s),this.stat=l}A(_o,de);function _e(s){let l=yi();we(l,new _o(l,s))}_t.Ma="timingevent";function Io(s,l){de.call(this,_t.Ma,s),this.size=l}A(Io,de);function pr(s,l){if(typeof s!="function")throw Error("Fn must not be null and must be a function");return u.setTimeout(function(){s()},l)}function gr(){this.g=!0}gr.prototype.xa=function(){this.g=!1};function $d(s,l,h,f,E,S){s.info(function(){if(s.g)if(S)for(var R="",Y=S.split("&"),he=0;he<Y.length;he++){var Q=Y[he].split("=");if(1<Q.length){var pe=Q[0];Q=Q[1];var Se=pe.split("_");R=2<=Se.length&&Se[1]=="type"?R+(pe+"="+Q+"&"):R+(pe+"=redacted&")}}else R=null;else R=S;return"XMLHTTP REQ ("+f+") [attempt "+E+"]: "+l+`
`+h+`
`+R})}function Kd(s,l,h,f,E,S,R){s.info(function(){return"XMLHTTP RESP ("+f+") [ attempt "+E+"]: "+l+`
`+h+`
`+S+" "+R})}function Lt(s,l,h,f){s.info(function(){return"XMLHTTP TEXT ("+l+"): "+Hd(s,h)+(f?" "+f:"")})}function Gd(s,l){s.info(function(){return"TIMEOUT: "+l})}gr.prototype.info=function(){};function Hd(s,l){if(!s.g)return l;if(!l)return null;try{var h=JSON.parse(l);if(h){for(s=0;s<h.length;s++)if(Array.isArray(h[s])){var f=h[s];if(!(2>f.length)){var E=f[1];if(Array.isArray(E)&&!(1>E.length)){var S=E[0];if(S!="noop"&&S!="stop"&&S!="close")for(var R=1;R<E.length;R++)E[R]=""}}}}return is(h)}catch{return l}}var vi={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Eo={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},os;function wi(){}A(wi,ns),wi.prototype.g=function(){return new XMLHttpRequest},wi.prototype.i=function(){return{}},os=new wi;function ut(s,l,h,f){this.j=s,this.i=l,this.l=h,this.R=f||1,this.U=new cr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new To}function To(){this.i=null,this.g="",this.h=!1}var bo={},ls={};function us(s,l,h){s.L=1,s.v=Ti(Qe(l)),s.m=h,s.P=!0,So(s,null)}function So(s,l){s.F=Date.now(),_i(s),s.A=Qe(s.v);var h=s.A,f=s.R;Array.isArray(f)||(f=[String(f)]),Vo(h.i,"t",f),s.C=0,h=s.j.J,s.h=new To,s.g=il(s.j,h?l:null,!s.m),0<s.O&&(s.M=new qd(b(s.Y,s,s.g),s.O)),l=s.U,h=s.g,f=s.ca;var E="readystatechange";Array.isArray(E)||(E&&(po[0]=E.toString()),E=po);for(var S=0;S<E.length;S++){var R=ao(h,E[S],f||l.handleEvent,!1,l.h||l);if(!R)break;l.g[R.key]=R}l=s.H?g(s.H):{},s.m?(s.u||(s.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",s.g.ea(s.A,s.u,s.m,l)):(s.u="GET",s.g.ea(s.A,s.u,null,l)),fr(),$d(s.i,s.u,s.A,s.l,s.R,s.m)}ut.prototype.ca=function(s){s=s.target;let l=this.M;l&&Xe(s)==3?l.j():this.Y(s)},ut.prototype.Y=function(s){try{if(s==this.g)e:{let Se=Xe(this.g);var l=this.g.Ba();let Ut=this.g.Z();if(!(3>Se)&&(Se!=3||this.g&&(this.h.h||this.g.oa()||Go(this.g)))){this.J||Se!=4||l==7||(l==8||0>=Ut?fr(3):fr(2)),hs(this);var h=this.g.Z();this.X=h;t:if(ko(this)){var f=Go(this.g);s="";var E=f.length,S=Xe(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){It(this),mr(this);var R="";break t}this.h.i=new u.TextDecoder}for(l=0;l<E;l++)this.h.h=!0,s+=this.h.i.decode(f[l],{stream:!(S&&l==E-1)});f.length=0,this.h.g+=s,this.C=0,R=this.h.g}else R=this.g.oa();if(this.o=h==200,Kd(this.i,this.u,this.A,this.l,this.R,Se,h),this.o){if(this.T&&!this.K){t:{if(this.g){var Y,he=this.g;if((Y=he.g?he.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!j(Y)){var Q=Y;break t}}Q=null}if(h=Q)Lt(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,cs(this,h);else{this.o=!1,this.s=3,_e(12),It(this),mr(this);break e}}if(this.P){h=!0;let Oe;for(;!this.J&&this.C<R.length;)if(Oe=Wd(this,R),Oe==ls){Se==4&&(this.s=4,_e(14),h=!1),Lt(this.i,this.l,null,"[Incomplete Response]");break}else if(Oe==bo){this.s=4,_e(15),Lt(this.i,this.l,R,"[Invalid Chunk]"),h=!1;break}else Lt(this.i,this.l,Oe,null),cs(this,Oe);if(ko(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Se!=4||R.length!=0||this.h.h||(this.s=1,_e(16),h=!1),this.o=this.o&&h,!h)Lt(this.i,this.l,R,"[Invalid Chunked Response]"),It(this),mr(this);else if(0<R.length&&!this.W){this.W=!0;var pe=this.j;pe.g==this&&pe.ba&&!pe.M&&(pe.j.info("Great, no buffering proxy detected. Bytes received: "+R.length),ys(pe),pe.M=!0,_e(11))}}else Lt(this.i,this.l,R,null),cs(this,R);Se==4&&It(this),this.o&&!this.J&&(Se==4?Zo(this.j,this):(this.o=!1,_i(this)))}else df(this.g),h==400&&0<R.indexOf("Unknown SID")?(this.s=3,_e(12)):(this.s=0,_e(13)),It(this),mr(this)}}}catch{}finally{}};function ko(s){return s.g?s.u=="GET"&&s.L!=2&&s.j.Ca:!1}function Wd(s,l){var h=s.C,f=l.indexOf(`
`,h);return f==-1?ls:(h=Number(l.substring(h,f)),isNaN(h)?bo:(f+=1,f+h>l.length?ls:(l=l.slice(f,f+h),s.C=f+h,l)))}ut.prototype.cancel=function(){this.J=!0,It(this)};function _i(s){s.S=Date.now()+s.I,Co(s,s.I)}function Co(s,l){if(s.B!=null)throw Error("WatchDog timer not null");s.B=pr(b(s.ba,s),l)}function hs(s){s.B&&(u.clearTimeout(s.B),s.B=null)}ut.prototype.ba=function(){this.B=null;let s=Date.now();0<=s-this.S?(Gd(this.i,this.A),this.L!=2&&(fr(),_e(17)),It(this),this.s=2,mr(this)):Co(this,this.S-s)};function mr(s){s.j.G==0||s.J||Zo(s.j,s)}function It(s){hs(s);var l=s.M;l&&typeof l.ma=="function"&&l.ma(),s.M=null,go(s.U),s.g&&(l=s.g,s.g=null,l.abort(),l.ma())}function cs(s,l){try{var h=s.j;if(h.G!=0&&(h.g==s||ds(h.h,s))){if(!s.K&&ds(h.h,s)&&h.G==3){try{var f=h.Da.g.parse(l)}catch{f=null}if(Array.isArray(f)&&f.length==3){var E=f;if(E[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<s.F)Ai(h),ki(h);else break e;ms(h),_e(18)}}else h.za=E[1],0<h.za-h.T&&37500>E[2]&&h.F&&h.v==0&&!h.C&&(h.C=pr(b(h.Za,h),6e3));if(1>=No(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else Tt(h,11)}else if((s.K||h.g==s)&&Ai(h),!j(l))for(E=h.Da.g.parse(l),l=0;l<E.length;l++){let Q=E[l];if(h.T=Q[0],Q=Q[1],h.G==2)if(Q[0]=="c"){h.K=Q[1],h.ia=Q[2];let pe=Q[3];pe!=null&&(h.la=pe,h.j.info("VER="+h.la));let Se=Q[4];Se!=null&&(h.Aa=Se,h.j.info("SVER="+h.Aa));let Ut=Q[5];Ut!=null&&typeof Ut=="number"&&0<Ut&&(f=1.5*Ut,h.L=f,h.j.info("backChannelRequestTimeoutMs_="+f)),f=h;let Oe=s.g;if(Oe){let Ni=Oe.g?Oe.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Ni){var S=f.h;S.g||Ni.indexOf("spdy")==-1&&Ni.indexOf("quic")==-1&&Ni.indexOf("h2")==-1||(S.j=S.l,S.g=new Set,S.h&&(fs(S,S.h),S.h=null))}if(f.D){let vs=Oe.g?Oe.g.getResponseHeader("X-HTTP-Session-Id"):null;vs&&(f.ya=vs,J(f.I,f.D,vs))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-s.F,h.j.info("Handshake RTT: "+h.R+"ms")),f=h;var R=s;if(f.qa=rl(f,f.J?f.ia:null,f.W),R.K){Do(f.h,R);var Y=R,he=f.L;he&&(Y.I=he),Y.B&&(hs(Y),_i(Y)),f.g=R}else Jo(f);0<h.i.length&&Ci(h)}else Q[0]!="stop"&&Q[0]!="close"||Tt(h,7);else h.G==3&&(Q[0]=="stop"||Q[0]=="close"?Q[0]=="stop"?Tt(h,7):gs(h):Q[0]!="noop"&&h.l&&h.l.ta(Q),h.v=0)}}fr(4)}catch{}}var Qd=class{constructor(s,l){this.g=s,this.map=l}};function Ao(s){this.l=s||10,u.PerformanceNavigationTiming?(s=u.performance.getEntriesByType("navigation"),s=0<s.length&&(s[0].nextHopProtocol=="hq"||s[0].nextHopProtocol=="h2")):s=!!(u.chrome&&u.chrome.loadTimes&&u.chrome.loadTimes()&&u.chrome.loadTimes().wasFetchedViaSpdy),this.j=s?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Ro(s){return s.h?!0:s.g?s.g.size>=s.j:!1}function No(s){return s.h?1:s.g?s.g.size:0}function ds(s,l){return s.h?s.h==l:s.g?s.g.has(l):!1}function fs(s,l){s.g?s.g.add(l):s.h=l}function Do(s,l){s.h&&s.h==l?s.h=null:s.g&&s.g.has(l)&&s.g.delete(l)}Ao.prototype.cancel=function(){if(this.i=Oo(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let s of this.g.values())s.cancel();this.g.clear()}};function Oo(s){if(s.h!=null)return s.i.concat(s.h.D);if(s.g!=null&&s.g.size!==0){let l=s.i;for(let h of s.g.values())l=l.concat(h.D);return l}return N(s.i)}function Xd(s){if(s.V&&typeof s.V=="function")return s.V();if(typeof Map<"u"&&s instanceof Map||typeof Set<"u"&&s instanceof Set)return Array.from(s.values());if(typeof s=="string")return s.split("");if(c(s)){for(var l=[],h=s.length,f=0;f<h;f++)l.push(s[f]);return l}l=[],h=0;for(f in s)l[h++]=s[f];return l}function Jd(s){if(s.na&&typeof s.na=="function")return s.na();if(!s.V||typeof s.V!="function"){if(typeof Map<"u"&&s instanceof Map)return Array.from(s.keys());if(!(typeof Set<"u"&&s instanceof Set)){if(c(s)||typeof s=="string"){var l=[];s=s.length;for(var h=0;h<s;h++)l.push(h);return l}l=[],h=0;for(let f in s)l[h++]=f;return l}}}function Po(s,l){if(s.forEach&&typeof s.forEach=="function")s.forEach(l,void 0);else if(c(s)||typeof s=="string")Array.prototype.forEach.call(s,l,void 0);else for(var h=Jd(s),f=Xd(s),E=f.length,S=0;S<E;S++)l.call(void 0,f[S],h&&h[S],s)}var Lo=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Yd(s,l){if(s){s=s.split("&");for(var h=0;h<s.length;h++){var f=s[h].indexOf("="),E=null;if(0<=f){var S=s[h].substring(0,f);E=s[h].substring(f+1)}else S=s[h];l(S,E?decodeURIComponent(E.replace(/\+/g," ")):"")}}}function Et(s){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,s instanceof Et){this.h=s.h,Ii(this,s.j),this.o=s.o,this.g=s.g,Ei(this,s.s),this.l=s.l;var l=s.i,h=new wr;h.i=l.i,l.g&&(h.g=new Map(l.g),h.h=l.h),xo(this,h),this.m=s.m}else s&&(l=String(s).match(Lo))?(this.h=!1,Ii(this,l[1]||"",!0),this.o=yr(l[2]||""),this.g=yr(l[3]||"",!0),Ei(this,l[4]),this.l=yr(l[5]||"",!0),xo(this,l[6]||"",!0),this.m=yr(l[7]||"")):(this.h=!1,this.i=new wr(null,this.h))}Et.prototype.toString=function(){var s=[],l=this.j;l&&s.push(vr(l,Mo,!0),":");var h=this.g;return(h||l=="file")&&(s.push("//"),(l=this.o)&&s.push(vr(l,Mo,!0),"@"),s.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&s.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&s.push("/"),s.push(vr(h,h.charAt(0)=="/"?tf:ef,!0))),(h=this.i.toString())&&s.push("?",h),(h=this.m)&&s.push("#",vr(h,nf)),s.join("")};function Qe(s){return new Et(s)}function Ii(s,l,h){s.j=h?yr(l,!0):l,s.j&&(s.j=s.j.replace(/:$/,""))}function Ei(s,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);s.s=l}else s.s=null}function xo(s,l,h){l instanceof wr?(s.i=l,sf(s.i,s.h)):(h||(l=vr(l,rf)),s.i=new wr(l,s.h))}function J(s,l,h){s.i.set(l,h)}function Ti(s){return J(s,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),s}function yr(s,l){return s?l?decodeURI(s.replace(/%25/g,"%2525")):decodeURIComponent(s):""}function vr(s,l,h){return typeof s=="string"?(s=encodeURI(s).replace(l,Zd),h&&(s=s.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),s):null}function Zd(s){return s=s.charCodeAt(0),"%"+(s>>4&15).toString(16)+(s&15).toString(16)}var Mo=/[#\/\?@]/g,ef=/[#\?:]/g,tf=/[#\?]/g,rf=/[#\?@]/g,nf=/#/g;function wr(s,l){this.h=this.g=null,this.i=s||null,this.j=!!l}function ht(s){s.g||(s.g=new Map,s.h=0,s.i&&Yd(s.i,function(l,h){s.add(decodeURIComponent(l.replace(/\+/g," ")),h)}))}e=wr.prototype,e.add=function(s,l){ht(this),this.i=null,s=xt(this,s);var h=this.g.get(s);return h||this.g.set(s,h=[]),h.push(l),this.h+=1,this};function Uo(s,l){ht(s),l=xt(s,l),s.g.has(l)&&(s.i=null,s.h-=s.g.get(l).length,s.g.delete(l))}function Fo(s,l){return ht(s),l=xt(s,l),s.g.has(l)}e.forEach=function(s,l){ht(this),this.g.forEach(function(h,f){h.forEach(function(E){s.call(l,E,f,this)},this)},this)},e.na=function(){ht(this);let s=Array.from(this.g.values()),l=Array.from(this.g.keys()),h=[];for(let f=0;f<l.length;f++){let E=s[f];for(let S=0;S<E.length;S++)h.push(l[f])}return h},e.V=function(s){ht(this);let l=[];if(typeof s=="string")Fo(this,s)&&(l=l.concat(this.g.get(xt(this,s))));else{s=Array.from(this.g.values());for(let h=0;h<s.length;h++)l=l.concat(s[h])}return l},e.set=function(s,l){return ht(this),this.i=null,s=xt(this,s),Fo(this,s)&&(this.h-=this.g.get(s).length),this.g.set(s,[l]),this.h+=1,this},e.get=function(s,l){return s?(s=this.V(s),0<s.length?String(s[0]):l):l};function Vo(s,l,h){Uo(s,l),0<h.length&&(s.i=null,s.g.set(xt(s,l),N(h)),s.h+=h.length)}e.toString=function(){if(this.i)return this.i;if(!this.g)return"";let s=[],l=Array.from(this.g.keys());for(var h=0;h<l.length;h++){var f=l[h];let S=encodeURIComponent(String(f)),R=this.V(f);for(f=0;f<R.length;f++){var E=S;R[f]!==""&&(E+="="+encodeURIComponent(String(R[f]))),s.push(E)}}return this.i=s.join("&")};function xt(s,l){return l=String(l),s.j&&(l=l.toLowerCase()),l}function sf(s,l){l&&!s.j&&(ht(s),s.i=null,s.g.forEach(function(h,f){var E=f.toLowerCase();f!=E&&(Uo(this,f),Vo(this,E,h))},s)),s.j=l}function af(s,l){let h=new gr;if(u.Image){let f=new Image;f.onload=D(ct,h,"TestLoadImage: loaded",!0,l,f),f.onerror=D(ct,h,"TestLoadImage: error",!1,l,f),f.onabort=D(ct,h,"TestLoadImage: abort",!1,l,f),f.ontimeout=D(ct,h,"TestLoadImage: timeout",!1,l,f),u.setTimeout(function(){f.ontimeout&&f.ontimeout()},1e4),f.src=s}else l(!1)}function of(s,l){let h=new gr,f=new AbortController,E=setTimeout(()=>{f.abort(),ct(h,"TestPingServer: timeout",!1,l)},1e4);fetch(s,{signal:f.signal}).then(S=>{clearTimeout(E),S.ok?ct(h,"TestPingServer: ok",!0,l):ct(h,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(E),ct(h,"TestPingServer: error",!1,l)})}function ct(s,l,h,f,E){try{E&&(E.onload=null,E.onerror=null,E.onabort=null,E.ontimeout=null),f(h)}catch{}}function lf(){this.g=new zd}function uf(s,l,h){let f=h||"";try{Po(s,function(E,S){let R=E;d(E)&&(R=is(E)),l.push(f+S+"="+encodeURIComponent(R))})}catch(E){throw l.push(f+"type="+encodeURIComponent("_badmap")),E}}function _r(s){this.l=s.Ub||null,this.j=s.eb||!1}A(_r,ns),_r.prototype.g=function(){return new bi(this.l,this.j)},_r.prototype.i=function(s){return function(){return s}}({});function bi(s,l){fe.call(this),this.D=s,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}A(bi,fe),e=bi.prototype,e.open=function(s,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=s,this.A=l,this.readyState=1,Er(this)},e.send=function(s){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};s&&(l.body=s),(this.D||u).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},e.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Ir(this)),this.readyState=0},e.Sa=function(s){if(this.g&&(this.l=s,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=s.headers,this.readyState=2,Er(this)),this.g&&(this.readyState=3,Er(this),this.g)))if(this.responseType==="arraybuffer")s.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof u.ReadableStream<"u"&&"body"in s){if(this.j=s.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;jo(this)}else s.text().then(this.Ra.bind(this),this.ga.bind(this))};function jo(s){s.j.read().then(s.Pa.bind(s)).catch(s.ga.bind(s))}e.Pa=function(s){if(this.g){if(this.o&&s.value)this.response.push(s.value);else if(!this.o){var l=s.value?s.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!s.done}))&&(this.response=this.responseText+=l)}s.done?Ir(this):Er(this),this.readyState==3&&jo(this)}},e.Ra=function(s){this.g&&(this.response=this.responseText=s,Ir(this))},e.Qa=function(s){this.g&&(this.response=s,Ir(this))},e.ga=function(){this.g&&Ir(this)};function Ir(s){s.readyState=4,s.l=null,s.j=null,s.v=null,Er(s)}e.setRequestHeader=function(s,l){this.u.append(s,l)},e.getResponseHeader=function(s){return this.h&&this.h.get(s.toLowerCase())||""},e.getAllResponseHeaders=function(){if(!this.h)return"";let s=[],l=this.h.entries();for(var h=l.next();!h.done;)h=h.value,s.push(h[0]+": "+h[1]),h=l.next();return s.join(`\r
`)};function Er(s){s.onreadystatechange&&s.onreadystatechange.call(s)}Object.defineProperty(bi.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(s){this.m=s?"include":"same-origin"}});function qo(s){let l="";return X(s,function(h,f){l+=f,l+=":",l+=h,l+=`\r
`}),l}function ps(s,l,h){e:{for(f in h){var f=!1;break e}f=!0}f||(h=qo(h),typeof s=="string"?h!=null&&encodeURIComponent(String(h)):J(s,l,h))}function ee(s){fe.call(this),this.headers=new Map,this.o=s||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}A(ee,fe);var hf=/^https?$/i,cf=["POST","PUT"];e=ee.prototype,e.Ha=function(s){this.J=s},e.ea=function(s,l,h,f){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+s);l=l?l.toUpperCase():"GET",this.D=s,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():os.g(),this.v=this.o?mo(this.o):mo(os),this.g.onreadystatechange=b(this.Ea,this);try{this.B=!0,this.g.open(l,String(s),!0),this.B=!1}catch(S){Bo(this,S);return}if(s=h||"",h=new Map(this.headers),f)if(Object.getPrototypeOf(f)===Object.prototype)for(var E in f)h.set(E,f[E]);else if(typeof f.keys=="function"&&typeof f.get=="function")for(let S of f.keys())h.set(S,f.get(S));else throw Error("Unknown input type for opt_headers: "+String(f));f=Array.from(h.keys()).find(S=>S.toLowerCase()=="content-type"),E=u.FormData&&s instanceof u.FormData,!(0<=Array.prototype.indexOf.call(cf,l,void 0))||f||E||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[S,R]of h)this.g.setRequestHeader(S,R);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Ko(this),this.u=!0,this.g.send(s),this.u=!1}catch(S){Bo(this,S)}};function Bo(s,l){s.h=!1,s.g&&(s.j=!0,s.g.abort(),s.j=!1),s.l=l,s.m=5,zo(s),Si(s)}function zo(s){s.A||(s.A=!0,we(s,"complete"),we(s,"error"))}e.abort=function(s){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=s||7,we(this,"complete"),we(this,"abort"),Si(this))},e.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Si(this,!0)),ee.aa.N.call(this)},e.Ea=function(){this.s||(this.B||this.u||this.j?$o(this):this.bb())},e.bb=function(){$o(this)};function $o(s){if(s.h&&typeof o<"u"&&(!s.v[1]||Xe(s)!=4||s.Z()!=2)){if(s.u&&Xe(s)==4)co(s.Ea,0,s);else if(we(s,"readystatechange"),Xe(s)==4){s.h=!1;try{let R=s.Z();e:switch(R){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var h;if(!(h=l)){var f;if(f=R===0){var E=String(s.D).match(Lo)[1]||null;!E&&u.self&&u.self.location&&(E=u.self.location.protocol.slice(0,-1)),f=!hf.test(E?E.toLowerCase():"")}h=f}if(h)we(s,"complete"),we(s,"success");else{s.m=6;try{var S=2<Xe(s)?s.g.statusText:""}catch{S=""}s.l=S+" ["+s.Z()+"]",zo(s)}}finally{Si(s)}}}}function Si(s,l){if(s.g){Ko(s);let h=s.g,f=s.v[0]?()=>{}:null;s.g=null,s.v=null,l||we(s,"ready");try{h.onreadystatechange=f}catch{}}}function Ko(s){s.I&&(u.clearTimeout(s.I),s.I=null)}e.isActive=function(){return!!this.g};function Xe(s){return s.g?s.g.readyState:0}e.Z=function(){try{return 2<Xe(this)?this.g.status:-1}catch{return-1}},e.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},e.Oa=function(s){if(this.g){var l=this.g.responseText;return s&&l.indexOf(s)==0&&(l=l.substring(s.length)),Bd(l)}};function Go(s){try{if(!s.g)return null;if("response"in s.g)return s.g.response;switch(s.H){case"":case"text":return s.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in s.g)return s.g.mozResponseArrayBuffer}return null}catch{return null}}function df(s){let l={};s=(s.g&&2<=Xe(s)&&s.g.getAllResponseHeaders()||"").split(`\r
`);for(let f=0;f<s.length;f++){if(j(s[f]))continue;var h=_(s[f]);let E=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let S=l[E]||[];l[E]=S,S.push(h)}w(l,function(f){return f.join(", ")})}e.Ba=function(){return this.m},e.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Tr(s,l,h){return h&&h.internalChannelParams&&h.internalChannelParams[s]||l}function Ho(s){this.Aa=0,this.i=[],this.j=new gr,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Tr("failFast",!1,s),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Tr("baseRetryDelayMs",5e3,s),this.cb=Tr("retryDelaySeedMs",1e4,s),this.Wa=Tr("forwardChannelMaxRetries",2,s),this.wa=Tr("forwardChannelRequestTimeoutMs",2e4,s),this.pa=s&&s.xmlHttpFactory||void 0,this.Xa=s&&s.Tb||void 0,this.Ca=s&&s.useFetchStreams||!1,this.L=void 0,this.J=s&&s.supportsCrossDomainXhr||!1,this.K="",this.h=new Ao(s&&s.concurrentRequestLimit),this.Da=new lf,this.P=s&&s.fastHandshake||!1,this.O=s&&s.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=s&&s.Rb||!1,s&&s.xa&&this.j.xa(),s&&s.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&s&&s.detectBufferingProxy||!1,this.ja=void 0,s&&s.longPollingTimeout&&0<s.longPollingTimeout&&(this.ja=s.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}e=Ho.prototype,e.la=8,e.G=1,e.connect=function(s,l,h,f){_e(0),this.W=s,this.H=l||{},h&&f!==void 0&&(this.H.OSID=h,this.H.OAID=f),this.F=this.X,this.I=rl(this,null,this.W),Ci(this)};function gs(s){if(Wo(s),s.G==3){var l=s.U++,h=Qe(s.I);if(J(h,"SID",s.K),J(h,"RID",l),J(h,"TYPE","terminate"),br(s,h),l=new ut(s,s.j,l),l.L=2,l.v=Ti(Qe(h)),h=!1,u.navigator&&u.navigator.sendBeacon)try{h=u.navigator.sendBeacon(l.v.toString(),"")}catch{}!h&&u.Image&&(new Image().src=l.v,h=!0),h||(l.g=il(l.j,null),l.g.ea(l.v)),l.F=Date.now(),_i(l)}tl(s)}function ki(s){s.g&&(ys(s),s.g.cancel(),s.g=null)}function Wo(s){ki(s),s.u&&(u.clearTimeout(s.u),s.u=null),Ai(s),s.h.cancel(),s.s&&(typeof s.s=="number"&&u.clearTimeout(s.s),s.s=null)}function Ci(s){if(!Ro(s.h)&&!s.s){s.s=!0;var l=s.Ga;or||so(),lr||(or(),lr=!0),Wn.add(l,s),s.B=0}}function ff(s,l){return No(s.h)>=s.h.j-(s.s?1:0)?!1:s.s?(s.i=l.D.concat(s.i),!0):s.G==1||s.G==2||s.B>=(s.Va?0:s.Wa)?!1:(s.s=pr(b(s.Ga,s,l),el(s,s.B)),s.B++,!0)}e.Ga=function(s){if(this.s)if(this.s=null,this.G==1){if(!s){this.U=Math.floor(1e5*Math.random()),s=this.U++;let E=new ut(this,this.j,s),S=this.o;if(this.S&&(S?(S=g(S),v(S,this.S)):S=this.S),this.m!==null||this.O||(E.H=S,S=null),this.P)e:{for(var l=0,h=0;h<this.i.length;h++){t:{var f=this.i[h];if("__data__"in f.map&&(f=f.map.__data__,typeof f=="string")){f=f.length;break t}f=void 0}if(f===void 0)break;if(l+=f,4096<l){l=h;break e}if(l===4096||h===this.i.length-1){l=h+1;break e}}l=1e3}else l=1e3;l=Xo(this,E,l),h=Qe(this.I),J(h,"RID",s),J(h,"CVER",22),this.D&&J(h,"X-HTTP-Session-Id",this.D),br(this,h),S&&(this.O?l="headers="+encodeURIComponent(String(qo(S)))+"&"+l:this.m&&ps(h,this.m,S)),fs(this.h,E),this.Ua&&J(h,"TYPE","init"),this.P?(J(h,"$req",l),J(h,"SID","null"),E.T=!0,us(E,h,null)):us(E,h,l),this.G=2}}else this.G==3&&(s?Qo(this,s):this.i.length==0||Ro(this.h)||Qo(this))};function Qo(s,l){var h;l?h=l.l:h=s.U++;let f=Qe(s.I);J(f,"SID",s.K),J(f,"RID",h),J(f,"AID",s.T),br(s,f),s.m&&s.o&&ps(f,s.m,s.o),h=new ut(s,s.j,h,s.B+1),s.m===null&&(h.H=s.o),l&&(s.i=l.D.concat(s.i)),l=Xo(s,h,1e3),h.I=Math.round(.5*s.wa)+Math.round(.5*s.wa*Math.random()),fs(s.h,h),us(h,f,l)}function br(s,l){s.H&&X(s.H,function(h,f){J(l,f,h)}),s.l&&Po({},function(h,f){J(l,f,h)})}function Xo(s,l,h){h=Math.min(s.i.length,h);var f=s.l?b(s.l.Na,s.l,s):null;e:{var E=s.i;let S=-1;for(;;){let R=["count="+h];S==-1?0<h?(S=E[0].g,R.push("ofs="+S)):S=0:R.push("ofs="+S);let Y=!0;for(let he=0;he<h;he++){let Q=E[he].g,pe=E[he].map;if(Q-=S,0>Q)S=Math.max(0,E[he].g-100),Y=!1;else try{uf(pe,R,"req"+Q+"_")}catch{f&&f(pe)}}if(Y){f=R.join("&");break e}}}return s=s.i.splice(0,h),l.D=s,f}function Jo(s){if(!s.g&&!s.u){s.Y=1;var l=s.Fa;or||so(),lr||(or(),lr=!0),Wn.add(l,s),s.v=0}}function ms(s){return s.g||s.u||3<=s.v?!1:(s.Y++,s.u=pr(b(s.Fa,s),el(s,s.v)),s.v++,!0)}e.Fa=function(){if(this.u=null,Yo(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var s=2*this.R;this.j.info("BP detection timer enabled: "+s),this.A=pr(b(this.ab,this),s)}},e.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,_e(10),ki(this),Yo(this))};function ys(s){s.A!=null&&(u.clearTimeout(s.A),s.A=null)}function Yo(s){s.g=new ut(s,s.j,"rpc",s.Y),s.m===null&&(s.g.H=s.o),s.g.O=0;var l=Qe(s.qa);J(l,"RID","rpc"),J(l,"SID",s.K),J(l,"AID",s.T),J(l,"CI",s.F?"0":"1"),!s.F&&s.ja&&J(l,"TO",s.ja),J(l,"TYPE","xmlhttp"),br(s,l),s.m&&s.o&&ps(l,s.m,s.o),s.L&&(s.g.I=s.L);var h=s.g;s=s.ia,h.L=1,h.v=Ti(Qe(l)),h.m=null,h.P=!0,So(h,s)}e.Za=function(){this.C!=null&&(this.C=null,ki(this),ms(this),_e(19))};function Ai(s){s.C!=null&&(u.clearTimeout(s.C),s.C=null)}function Zo(s,l){var h=null;if(s.g==l){Ai(s),ys(s),s.g=null;var f=2}else if(ds(s.h,l))h=l.D,Do(s.h,l),f=1;else return;if(s.G!=0){if(l.o)if(f==1){h=l.m?l.m.length:0,l=Date.now()-l.F;var E=s.B;f=yi(),we(f,new Io(f,h)),Ci(s)}else Jo(s);else if(E=l.s,E==3||E==0&&0<l.X||!(f==1&&ff(s,l)||f==2&&ms(s)))switch(h&&0<h.length&&(l=s.h,l.i=l.i.concat(h)),E){case 1:Tt(s,5);break;case 4:Tt(s,10);break;case 3:Tt(s,6);break;default:Tt(s,2)}}}function el(s,l){let h=s.Ta+Math.floor(Math.random()*s.cb);return s.isActive()||(h*=2),h*l}function Tt(s,l){if(s.j.info("Error code "+l),l==2){var h=b(s.fb,s),f=s.Xa;let E=!f;f=new Et(f||"//www.google.com/images/cleardot.gif"),u.location&&u.location.protocol=="http"||Ii(f,"https"),Ti(f),E?af(f.toString(),h):of(f.toString(),h)}else _e(2);s.G=0,s.l&&s.l.sa(l),tl(s),Wo(s)}e.fb=function(s){s?(this.j.info("Successfully pinged google.com"),_e(2)):(this.j.info("Failed to ping google.com"),_e(1))};function tl(s){if(s.G=0,s.ka=[],s.l){let l=Oo(s.h);(l.length!=0||s.i.length!=0)&&(P(s.ka,l),P(s.ka,s.i),s.h.i.length=0,N(s.i),s.i.length=0),s.l.ra()}}function rl(s,l,h){var f=h instanceof Et?Qe(h):new Et(h);if(f.g!="")l&&(f.g=l+"."+f.g),Ei(f,f.s);else{var E=u.location;f=E.protocol,l=l?l+"."+E.hostname:E.hostname,E=+E.port;var S=new Et(null);f&&Ii(S,f),l&&(S.g=l),E&&Ei(S,E),h&&(S.l=h),f=S}return h=s.D,l=s.ya,h&&l&&J(f,h,l),J(f,"VER",s.la),br(s,f),f}function il(s,l,h){if(l&&!s.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=s.Ca&&!s.pa?new ee(new _r({eb:h})):new ee(s.pa),l.Ha(s.J),l}e.isActive=function(){return!!this.l&&this.l.isActive(this)};function nl(){}e=nl.prototype,e.ua=function(){},e.ta=function(){},e.sa=function(){},e.ra=function(){},e.isActive=function(){return!0},e.Na=function(){};function Ri(){}Ri.prototype.g=function(s,l){return new Ae(s,l)};function Ae(s,l){fe.call(this),this.g=new Ho(l),this.l=s,this.h=l&&l.messageUrlParams||null,s=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(s?s["X-Client-Protocol"]="webchannel":s={"X-Client-Protocol":"webchannel"}),this.g.o=s,s=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(s?s["X-WebChannel-Content-Type"]=l.messageContentType:s={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(s?s["X-WebChannel-Client-Profile"]=l.va:s={"X-WebChannel-Client-Profile":l.va}),this.g.S=s,(s=l&&l.Sb)&&!j(s)&&(this.g.m=s),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!j(l)&&(this.g.D=l,s=this.h,s!==null&&l in s&&(s=this.h,l in s&&delete s[l])),this.j=new Mt(this)}A(Ae,fe),Ae.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Ae.prototype.close=function(){gs(this.g)},Ae.prototype.o=function(s){var l=this.g;if(typeof s=="string"){var h={};h.__data__=s,s=h}else this.u&&(h={},h.__data__=is(s),s=h);l.i.push(new Qd(l.Ya++,s)),l.G==3&&Ci(l)},Ae.prototype.N=function(){this.g.l=null,delete this.j,gs(this.g),delete this.g,Ae.aa.N.call(this)};function sl(s){ss.call(this),s.__headers__&&(this.headers=s.__headers__,this.statusCode=s.__status__,delete s.__headers__,delete s.__status__);var l=s.__sm__;if(l){e:{for(let h in l){s=h;break e}s=void 0}(this.i=s)&&(s=this.i,l=l!==null&&s in l?l[s]:void 0),this.data=l}else this.data=s}A(sl,ss);function al(){as.call(this),this.status=1}A(al,as);function Mt(s){this.g=s}A(Mt,nl),Mt.prototype.ua=function(){we(this.g,"a")},Mt.prototype.ta=function(s){we(this.g,new sl(s))},Mt.prototype.sa=function(s){we(this.g,new al)},Mt.prototype.ra=function(){we(this.g,"b")},Ri.prototype.createWebChannel=Ri.prototype.g,Ae.prototype.send=Ae.prototype.o,Ae.prototype.open=Ae.prototype.m,Ae.prototype.close=Ae.prototype.close,Pu=tt.createWebChannelTransport=function(){return new Ri},Ou=tt.getStatEventTarget=function(){return yi()},Du=tt.Event=_t,xs=tt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},vi.NO_ERROR=0,vi.TIMEOUT=8,vi.HTTP_ERROR=6,Zi=tt.ErrorCode=vi,Eo.COMPLETE="complete",Nu=tt.EventType=Eo,yo.EventType=dr,dr.OPEN="a",dr.CLOSE="b",dr.ERROR="c",dr.MESSAGE="d",fe.prototype.listen=fe.prototype.K,xr=tt.WebChannel=yo,Ru=tt.FetchXmlHttpFactory=_r,ee.prototype.listenOnce=ee.prototype.L,ee.prototype.getLastError=ee.prototype.Ka,ee.prototype.getLastErrorCode=ee.prototype.Ba,ee.prototype.getStatus=ee.prototype.Z,ee.prototype.getResponseJson=ee.prototype.Oa,ee.prototype.getResponseText=ee.prototype.oa,ee.prototype.send=ee.prototype.ea,ee.prototype.setWithCredentials=ee.prototype.Ha,Au=tt.XhrIo=ee}).apply(typeof Yi<"u"?Yi:typeof self<"u"?self:typeof window<"u"?window:{});var Lu="@firebase/firestore",ge=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};ge.UNAUTHENTICATED=new ge(null),ge.GOOGLE_CREDENTIALS=new ge("google-credentials-uid"),ge.FIRST_PARTY=new ge("first-party-uid"),ge.MOCK_USER=new ge("mock-user");var Vt="10.12.1",Ct=new cl("@firebase/firestore");function Mr(){return Ct.logLevel}function L(e,...t){if(Ct.logLevel<=Fe.DEBUG){let r=t.map(Ms);Ct.debug(`Firestore (${Vt}): ${e}`,...r)}}function rt(e,...t){if(Ct.logLevel<=Fe.ERROR){let r=t.map(Ms);Ct.error(`Firestore (${Vt}): ${e}`,...r)}}function jt(e,...t){if(Ct.logLevel<=Fe.WARN){let r=t.map(Ms);Ct.warn(`Firestore (${Vt}): ${e}`,...r)}}function Ms(e){if(typeof e=="string")return e;try{return function(t){return JSON.stringify(t)}(e)}catch{return e}}function U(e="Unexpected state"){let t=`FIRESTORE (${Vt}) INTERNAL ASSERTION FAILED: `+e;throw rt(t),new Error(t)}function H(e,t){e||U()}function V(e,t){return e}var k={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},O=class extends Sr{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}},ze=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}},xu=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},lm=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(ge.UNAUTHENTICATED))}shutdown(){}},um=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},hm=class{constructor(e){this.t=e,this.currentUser=ge.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),n=new ze;this.o=()=>{this.i++,this.currentUser=this.u(),n.resolve(),n=new ze,e.enqueueRetryable(()=>i(this.currentUser))};let a=()=>{let u=n;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},o=u=>{L("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.auth.addAuthTokenListener(this.o),a()};this.t.onInit(u=>o(u)),setTimeout(()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?o(u):(L("FirebaseAuthCredentialsProvider","Auth not yet detected"),n.resolve(),n=new ze)}},0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(L("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(H(typeof r.accessToken=="string"),new xu(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.auth.removeAuthTokenListener(this.o)}u(){let e=this.auth&&this.auth.getUid();return H(e===null||typeof e=="string"),new ge(e)}},cm=class{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=ge.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);let e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}},dm=class{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new cm(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable(()=>t(ge.FIRST_PARTY))}shutdown(){}invalidateToken(){}},fm=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},pm=class{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){let r=n=>{n.error!=null&&L("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${n.error.message}`);let a=n.token!==this.R;return this.R=n.token,L("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(n.token):Promise.resolve()};this.o=n=>{e.enqueueRetryable(()=>r(n))};let i=n=>{L("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=n,this.appCheck.addTokenListener(this.o)};this.A.onInit(n=>i(n)),setTimeout(()=>{if(!this.appCheck){let n=this.A.getImmediate({optional:!0});n?i(n):L("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(H(typeof t.token=="string"),this.R=t.token,new fm(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.appCheck.removeTokenListener(this.o)}};function gm(e){let t=typeof self<"u"&&(self.crypto||self.msCrypto),r=new Uint8Array(e);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(r);else for(let i=0;i<e;i++)r[i]=Math.floor(256*Math.random());return r}var Mu=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length,r="";for(;r.length<20;){let i=gm(40);for(let n=0;n<i.length;++n)r.length<20&&i[n]<t&&(r+=e.charAt(i[n]%e.length))}return r}};function K(e,t){return e<t?-1:e>t?1:0}function qt(e,t,r){return e.length===t.length&&e.every((i,n)=>r(i,t[n]))}var Ee=class qn{constructor(t,r){if(this.seconds=t,this.nanoseconds=r,r<0)throw new O(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+r);if(r>=1e9)throw new O(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+r);if(t<-62135596800)throw new O(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new O(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}static now(){return qn.fromMillis(Date.now())}static fromDate(t){return qn.fromMillis(t.getTime())}static fromMillis(t){let r=Math.floor(t/1e3),i=Math.floor(1e6*(t-1e3*r));return new qn(r,i)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(t){return this.seconds===t.seconds?K(this.nanoseconds,t.nanoseconds):K(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){let t=this.seconds- -62135596800;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}},q=class Bn{constructor(t){this.timestamp=t}static fromTimestamp(t){return new Bn(t)}static min(){return new Bn(new Ee(0,0))}static max(){return new Bn(new Ee(253402300799,999999999))}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}},Uu=class Wa{constructor(t,r,i){r===void 0?r=0:r>t.length&&U(),i===void 0?i=t.length-r:i>t.length-r&&U(),this.segments=t,this.offset=r,this.len=i}get length(){return this.len}isEqual(t){return Wa.comparator(this,t)===0}child(t){let r=this.segments.slice(this.offset,this.limit());return t instanceof Wa?t.forEach(i=>{r.push(i)}):r.push(t),this.construct(r)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let r=0;r<this.length;r++)if(this.get(r)!==t.get(r))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let r=0;r<this.length;r++)if(this.get(r)!==t.get(r))return!1;return!0}forEach(t){for(let r=this.offset,i=this.limit();r<i;r++)t(this.segments[r])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,r){let i=Math.min(t.length,r.length);for(let n=0;n<i;n++){let a=t.get(n),o=r.get(n);if(a<o)return-1;if(a>o)return 1}return t.length<r.length?-1:t.length>r.length?1:0}},Z=class zn extends Uu{construct(t,r,i){return new zn(t,r,i)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){let r=[];for(let i of t){if(i.indexOf("//")>=0)throw new O(k.INVALID_ARGUMENT,`Invalid segment (${i}). Paths must not contain // in them.`);r.push(...i.split("/").filter(n=>n.length>0))}return new zn(r)}static emptyPath(){return new zn([])}},mm=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Le=class nr extends Uu{construct(t,r,i){return new nr(t,r,i)}static isValidIdentifier(t){return mm.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),nr.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new nr(["__name__"])}static fromServerFormat(t){let r=[],i="",n=0,a=()=>{if(i.length===0)throw new O(k.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);r.push(i),i=""},o=!1;for(;n<t.length;){let u=t[n];if(u==="\\"){if(n+1===t.length)throw new O(k.INVALID_ARGUMENT,"Path has trailing escape character: "+t);let c=t[n+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new O(k.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);i+=c,n+=2}else u==="`"?(o=!o,n++):u!=="."||o?(i+=u,n++):(a(),n++)}if(a(),o)throw new O(k.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new nr(r)}static emptyPath(){return new nr([])}},M=class di{constructor(t){this.path=t}static fromPath(t){return new di(Z.fromString(t))}static fromName(t){return new di(Z.fromString(t).popFirst(5))}static empty(){return new di(Z.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&Z.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,r){return Z.comparator(t.path,r.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new di(new Z(t.slice()))}},ym=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};ym.UNKNOWN_ID=-1;function vm(e,t){let r=e.toTimestamp().seconds,i=e.toTimestamp().nanoseconds+1,n=q.fromTimestamp(i===1e9?new Ee(r+1,0):new Ee(r,i));return new Ur(n,M.empty(),t)}function wm(e){return new Ur(e.readTime,e.key,-1)}var Ur=class Qa{constructor(t,r,i){this.readTime=t,this.documentKey=r,this.largestBatchId=i}static min(){return new Qa(q.min(),M.empty(),-1)}static max(){return new Qa(q.max(),M.empty(),-1)}};function _m(e,t){let r=e.readTime.compareTo(t.readTime);return r!==0?r:(r=M.comparator(e.documentKey,t.documentKey),r!==0?r:K(e.largestBatchId,t.largestBatchId))}var Im="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Em=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function Fr(e){if(e.code!==k.FAILED_PRECONDITION||e.message!==Im)throw e;L("LocalStore","Unexpectedly lost primary lease")}var C=class Ce{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t(r=>{this.isDone=!0,this.result=r,this.nextCallback&&this.nextCallback(r)},r=>{this.isDone=!0,this.error=r,this.catchCallback&&this.catchCallback(r)})}catch(t){return this.next(void 0,t)}next(t,r){return this.callbackAttached&&U(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(r,this.error):this.wrapSuccess(t,this.result):new Ce((i,n)=>{this.nextCallback=a=>{this.wrapSuccess(t,a).next(i,n)},this.catchCallback=a=>{this.wrapFailure(r,a).next(i,n)}})}toPromise(){return new Promise((t,r)=>{this.next(t,r)})}wrapUserFunction(t){try{let r=t();return r instanceof Ce?r:Ce.resolve(r)}catch(r){return Ce.reject(r)}}wrapSuccess(t,r){return t?this.wrapUserFunction(()=>t(r)):Ce.resolve(r)}wrapFailure(t,r){return t?this.wrapUserFunction(()=>t(r)):Ce.reject(r)}static resolve(t){return new Ce((r,i)=>{r(t)})}static reject(t){return new Ce((r,i)=>{i(t)})}static waitFor(t){return new Ce((r,i)=>{let n=0,a=0,o=!1;t.forEach(u=>{++n,u.next(()=>{++a,o&&a===n&&r()},c=>i(c))}),o=!0,a===n&&r()})}static or(t){let r=Ce.resolve(!1);for(let i of t)r=r.next(n=>n?Ce.resolve(n):i());return r}static forEach(t,r){let i=[];return t.forEach((n,a)=>{i.push(r.call(this,n,a))}),this.waitFor(i)}static mapArray(t,r){return new Ce((i,n)=>{let a=t.length,o=new Array(a),u=0;for(let c=0;c<a;c++){let d=c;r(t[d]).next(p=>{o[d]=p,++u,u===a&&i(o)},p=>n(p))}})}static doWhile(t,r){return new Ce((i,n)=>{let a=()=>{t()===!0?r().next(()=>{a()},n):i()};a()})}};function Tm(e){let t=e.match(/Android ([\d.]+)/i),r=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(r)}function Vr(e){return e.name==="IndexedDbTransactionError"}var Us=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.se&&this.se(e),e}};Us.oe=-1;function jr(e){return e==null}function qr(e){return e===0&&1/e==-1/0}function bm(e){return typeof e=="number"&&Number.isInteger(e)&&!qr(e)&&e<=Number.MAX_SAFE_INTEGER&&e>=Number.MIN_SAFE_INTEGER}var Sm=["mutationQueues","mutations","documentMutations","remoteDocuments","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries"],Y_=[...Sm,"documentOverlays"],km=["mutationQueues","mutations","documentMutations","remoteDocumentsV14","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries","documentOverlays"],Cm=km,Z_=[...Cm,"indexConfiguration","indexState","indexEntries"];function Fu(e){let t=0;for(let r in e)Object.prototype.hasOwnProperty.call(e,r)&&t++;return t}function At(e,t){for(let r in e)Object.prototype.hasOwnProperty.call(e,r)&&t(r,e[r])}function Vu(e){for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}var se=class Xa{constructor(t,r){this.comparator=t,this.root=r||pt.EMPTY}insert(t,r){return new Xa(this.comparator,this.root.insert(t,r,this.comparator).copy(null,null,pt.BLACK,null,null))}remove(t){return new Xa(this.comparator,this.root.remove(t,this.comparator).copy(null,null,pt.BLACK,null,null))}get(t){let r=this.root;for(;!r.isEmpty();){let i=this.comparator(t,r.key);if(i===0)return r.value;i<0?r=r.left:i>0&&(r=r.right)}return null}indexOf(t){let r=0,i=this.root;for(;!i.isEmpty();){let n=this.comparator(t,i.key);if(n===0)return r+i.left.size;n<0?i=i.left:(r+=i.left.size+1,i=i.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((r,i)=>(t(r,i),!1))}toString(){let t=[];return this.inorderTraversal((r,i)=>(t.push(`${r}:${i}`),!1)),`{${t.join(", ")}}`}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new en(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new en(this.root,t,this.comparator,!1)}getReverseIterator(){return new en(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new en(this.root,t,this.comparator,!0)}},en=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let n=1;for(;!e.isEmpty();)if(n=t?r(e.key,t):1,t&&i&&(n*=-1),n<0)e=this.isReverse?e.left:e.right;else{if(n===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},pt=class ot{constructor(t,r,i,n,a){this.key=t,this.value=r,this.color=i??ot.RED,this.left=n??ot.EMPTY,this.right=a??ot.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,r,i,n,a){return new ot(t??this.key,r??this.value,i??this.color,n??this.left,a??this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,r,i){let n=this,a=i(t,n.key);return n=a<0?n.copy(null,null,null,n.left.insert(t,r,i),null):a===0?n.copy(null,r,null,null,null):n.copy(null,null,null,null,n.right.insert(t,r,i)),n.fixUp()}removeMin(){if(this.left.isEmpty())return ot.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,r){let i,n=this;if(r(t,n.key)<0)n.left.isEmpty()||n.left.isRed()||n.left.left.isRed()||(n=n.moveRedLeft()),n=n.copy(null,null,null,n.left.remove(t,r),null);else{if(n.left.isRed()&&(n=n.rotateRight()),n.right.isEmpty()||n.right.isRed()||n.right.left.isRed()||(n=n.moveRedRight()),r(t,n.key)===0){if(n.right.isEmpty())return ot.EMPTY;i=n.right.min(),n=n.copy(i.key,i.value,null,null,n.right.removeMin())}n=n.copy(null,null,null,null,n.right.remove(t,r))}return n.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){let t=this.copy(null,null,ot.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){let t=this.copy(null,null,ot.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){let t=this.left.copy(null,null,!this.left.color,null,null),r=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,r)}checkMaxDepth(){let t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw U();let t=this.left.check();if(t!==this.right.check())throw U();return t+(this.isRed()?0:1)}};pt.EMPTY=null,pt.RED=!0,pt.BLACK=!1,pt.EMPTY=new class{constructor(){this.size=0}get key(){throw U()}get value(){throw U()}get color(){throw U()}get left(){throw U()}get right(){throw U()}copy(e,t,r,i,n){return this}insert(e,t,r){return new pt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var ke=class Ja{constructor(t){this.comparator=t,this.data=new se(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((r,i)=>(t(r),!1))}forEachInRange(t,r){let i=this.data.getIteratorFrom(t[0]);for(;i.hasNext();){let n=i.getNext();if(this.comparator(n.key,t[1])>=0)return;r(n.key)}}forEachWhile(t,r){let i;for(i=r!==void 0?this.data.getIteratorFrom(r):this.data.getIterator();i.hasNext();)if(!t(i.getNext().key))return}firstAfterOrEqual(t){let r=this.data.getIteratorFrom(t);return r.hasNext()?r.getNext().key:null}getIterator(){return new ju(this.data.getIterator())}getIteratorFrom(t){return new ju(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let r=this;return r.size<t.size&&(r=t,t=this),t.forEach(i=>{r=r.add(i)}),r}isEqual(t){if(!(t instanceof Ja)||this.size!==t.size)return!1;let r=this.data.getIterator(),i=t.data.getIterator();for(;r.hasNext();){let n=r.getNext().key,a=i.getNext().key;if(this.comparator(n,a)!==0)return!1}return!0}toArray(){let t=[];return this.forEach(r=>{t.push(r)}),t}toString(){let t=[];return this.forEach(r=>t.push(r)),"SortedSet("+t.toString()+")"}copy(t){let r=new Ja(this.comparator);return r.data=t,r}},ju=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}},$e=class Ya{constructor(t){this.fields=t,t.sort(Le.comparator)}static empty(){return new Ya([])}unionWith(t){let r=new ke(Le.comparator);for(let i of this.fields)r=r.add(i);for(let i of t)r=r.add(i);return new Ya(r.toArray())}covers(t){for(let r of this.fields)if(r.isPrefixOf(t))return!0;return!1}isEqual(t){return qt(this.fields,t.fields,(r,i)=>r.isEqual(i))}},qu=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}},Re=class Za{constructor(t){this.binaryString=t}static fromBase64String(t){let r=function(i){try{return atob(i)}catch(n){throw typeof DOMException<"u"&&n instanceof DOMException?new qu("Invalid base64 string: "+n):n}}(t);return new Za(r)}static fromUint8Array(t){let r=function(i){let n="";for(let a=0;a<i.length;++a)n+=String.fromCharCode(i[a]);return n}(t);return new Za(r)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return K(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}};Re.EMPTY_BYTE_STRING=new Re("");var Am=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function it(e){if(H(!!e),typeof e=="string"){let t=0,r=Am.exec(e);if(H(!!r),r[1]){let n=r[1];n=(n+"000000000").substr(0,9),t=Number(n)}let i=new Date(e);return{seconds:Math.floor(i.getTime()/1e3),nanos:t}}return{seconds:te(e.seconds),nanos:te(e.nanos)}}function te(e){return typeof e=="number"?e:typeof e=="string"?Number(e):0}function gt(e){return typeof e=="string"?Re.fromBase64String(e):Re.fromUint8Array(e)}function Fs(e){var t,r;return((r=(((t=e?.mapValue)===null||t===void 0?void 0:t.fields)||{}).__type__)===null||r===void 0?void 0:r.stringValue)==="server_timestamp"}function Vs(e){let t=e.mapValue.fields.__previous_value__;return Fs(t)?Vs(t):t}function Br(e){let t=it(e.mapValue.fields.__local_write_time__.timestampValue);return new Ee(t.seconds,t.nanos)}var Rm=class{constructor(e,t,r,i,n,a,o,u,c){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=n,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=u,this.useFetchStreams=c}},Bu=class eo{constructor(t,r){this.projectId=t,this.database=r||"(default)"}static empty(){return new eo("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(t){return t instanceof eo&&t.projectId===this.projectId&&t.database===this.database}},tn={mapValue:{fields:{__type__:{stringValue:"__max__"}}}};function Rt(e){return"nullValue"in e?0:"booleanValue"in e?1:"integerValue"in e||"doubleValue"in e?2:"timestampValue"in e?3:"stringValue"in e?5:"bytesValue"in e?6:"referenceValue"in e?7:"geoPointValue"in e?8:"arrayValue"in e?9:"mapValue"in e?Fs(e)?4:Hu(e)?9007199254740991:10:U()}function Ke(e,t){if(e===t)return!0;let r=Rt(e);if(r!==Rt(t))return!1;switch(r){case 0:case 9007199254740991:return!0;case 1:return e.booleanValue===t.booleanValue;case 4:return Br(e).isEqual(Br(t));case 3:return function(i,n){if(typeof i.timestampValue=="string"&&typeof n.timestampValue=="string"&&i.timestampValue.length===n.timestampValue.length)return i.timestampValue===n.timestampValue;let a=it(i.timestampValue),o=it(n.timestampValue);return a.seconds===o.seconds&&a.nanos===o.nanos}(e,t);case 5:return e.stringValue===t.stringValue;case 6:return function(i,n){return gt(i.bytesValue).isEqual(gt(n.bytesValue))}(e,t);case 7:return e.referenceValue===t.referenceValue;case 8:return function(i,n){return te(i.geoPointValue.latitude)===te(n.geoPointValue.latitude)&&te(i.geoPointValue.longitude)===te(n.geoPointValue.longitude)}(e,t);case 2:return function(i,n){if("integerValue"in i&&"integerValue"in n)return te(i.integerValue)===te(n.integerValue);if("doubleValue"in i&&"doubleValue"in n){let a=te(i.doubleValue),o=te(n.doubleValue);return a===o?qr(a)===qr(o):isNaN(a)&&isNaN(o)}return!1}(e,t);case 9:return qt(e.arrayValue.values||[],t.arrayValue.values||[],Ke);case 10:return function(i,n){let a=i.mapValue.fields||{},o=n.mapValue.fields||{};if(Fu(a)!==Fu(o))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(o[u]===void 0||!Ke(a[u],o[u])))return!1;return!0}(e,t);default:return U()}}function zr(e,t){return(e.values||[]).find(r=>Ke(r,t))!==void 0}function Bt(e,t){if(e===t)return 0;let r=Rt(e),i=Rt(t);if(r!==i)return K(r,i);switch(r){case 0:case 9007199254740991:return 0;case 1:return K(e.booleanValue,t.booleanValue);case 2:return function(n,a){let o=te(n.integerValue||n.doubleValue),u=te(a.integerValue||a.doubleValue);return o<u?-1:o>u?1:o===u?0:isNaN(o)?isNaN(u)?0:-1:1}(e,t);case 3:return zu(e.timestampValue,t.timestampValue);case 4:return zu(Br(e),Br(t));case 5:return K(e.stringValue,t.stringValue);case 6:return function(n,a){let o=gt(n),u=gt(a);return o.compareTo(u)}(e.bytesValue,t.bytesValue);case 7:return function(n,a){let o=n.split("/"),u=a.split("/");for(let c=0;c<o.length&&c<u.length;c++){let d=K(o[c],u[c]);if(d!==0)return d}return K(o.length,u.length)}(e.referenceValue,t.referenceValue);case 8:return function(n,a){let o=K(te(n.latitude),te(a.latitude));return o!==0?o:K(te(n.longitude),te(a.longitude))}(e.geoPointValue,t.geoPointValue);case 9:return function(n,a){let o=n.values||[],u=a.values||[];for(let c=0;c<o.length&&c<u.length;++c){let d=Bt(o[c],u[c]);if(d)return d}return K(o.length,u.length)}(e.arrayValue,t.arrayValue);case 10:return function(n,a){if(n===tn.mapValue&&a===tn.mapValue)return 0;if(n===tn.mapValue)return 1;if(a===tn.mapValue)return-1;let o=n.fields||{},u=Object.keys(o),c=a.fields||{},d=Object.keys(c);u.sort(),d.sort();for(let p=0;p<u.length&&p<d.length;++p){let I=K(u[p],d[p]);if(I!==0)return I;let b=Bt(o[u[p]],c[d[p]]);if(b!==0)return b}return K(u.length,d.length)}(e.mapValue,t.mapValue);default:throw U()}}function zu(e,t){if(typeof e=="string"&&typeof t=="string"&&e.length===t.length)return K(e,t);let r=it(e),i=it(t),n=K(r.seconds,i.seconds);return n!==0?n:K(r.nanos,i.nanos)}function zt(e){return js(e)}function js(e){return"nullValue"in e?"null":"booleanValue"in e?""+e.booleanValue:"integerValue"in e?""+e.integerValue:"doubleValue"in e?""+e.doubleValue:"timestampValue"in e?function(t){let r=it(t);return`time(${r.seconds},${r.nanos})`}(e.timestampValue):"stringValue"in e?e.stringValue:"bytesValue"in e?function(t){return gt(t).toBase64()}(e.bytesValue):"referenceValue"in e?function(t){return M.fromName(t).toString()}(e.referenceValue):"geoPointValue"in e?function(t){return`geo(${t.latitude},${t.longitude})`}(e.geoPointValue):"arrayValue"in e?function(t){let r="[",i=!0;for(let n of t.values||[])i?i=!1:r+=",",r+=js(n);return r+"]"}(e.arrayValue):"mapValue"in e?function(t){let r=Object.keys(t.fields||{}).sort(),i="{",n=!0;for(let a of r)n?n=!1:i+=",",i+=`${a}:${js(t.fields[a])}`;return i+"}"}(e.mapValue):U()}function $u(e,t){return{referenceValue:`projects/${e.projectId}/databases/${e.database}/documents/${t.path.canonicalString()}`}}function qs(e){return!!e&&"integerValue"in e}function Bs(e){return!!e&&"arrayValue"in e}function Ku(e){return!!e&&"nullValue"in e}function Gu(e){return!!e&&"doubleValue"in e&&isNaN(Number(e.doubleValue))}function rn(e){return!!e&&"mapValue"in e}function $r(e){if(e.geoPointValue)return{geoPointValue:Object.assign({},e.geoPointValue)};if(e.timestampValue&&typeof e.timestampValue=="object")return{timestampValue:Object.assign({},e.timestampValue)};if(e.mapValue){let t={mapValue:{fields:{}}};return At(e.mapValue.fields,(r,i)=>t.mapValue.fields[r]=$r(i)),t}if(e.arrayValue){let t={arrayValue:{values:[]}};for(let r=0;r<(e.arrayValue.values||[]).length;++r)t.arrayValue.values[r]=$r(e.arrayValue.values[r]);return t}return Object.assign({},e)}function Hu(e){return(((e.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}var De=class to{constructor(t){this.value=t}static empty(){return new to({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let r=this.value;for(let i=0;i<t.length-1;++i)if(r=(r.mapValue.fields||{})[t.get(i)],!rn(r))return null;return r=(r.mapValue.fields||{})[t.lastSegment()],r||null}}set(t,r){this.getFieldsMap(t.popLast())[t.lastSegment()]=$r(r)}setAll(t){let r=Le.emptyPath(),i={},n=[];t.forEach((o,u)=>{if(!r.isImmediateParentOf(u)){let c=this.getFieldsMap(r);this.applyChanges(c,i,n),i={},n=[],r=u.popLast()}o?i[u.lastSegment()]=$r(o):n.push(u.lastSegment())});let a=this.getFieldsMap(r);this.applyChanges(a,i,n)}delete(t){let r=this.field(t.popLast());rn(r)&&r.mapValue.fields&&delete r.mapValue.fields[t.lastSegment()]}isEqual(t){return Ke(this.value,t.value)}getFieldsMap(t){let r=this.value;r.mapValue.fields||(r.mapValue={fields:{}});for(let i=0;i<t.length;++i){let n=r.mapValue.fields[t.get(i)];rn(n)&&n.mapValue.fields||(n={mapValue:{fields:{}}},r.mapValue.fields[t.get(i)]=n),r=n}return r.mapValue.fields}applyChanges(t,r,i){At(r,(n,a)=>t[n]=a);for(let n of i)delete t[n]}clone(){return new to($r(this.value))}};function Wu(e){let t=[];return At(e.fields,(r,i)=>{let n=new Le([r]);if(rn(i)){let a=Wu(i.mapValue).fields;if(a.length===0)t.push(n);else for(let o of a)t.push(n.child(o))}else t.push(n)}),new $e(t)}var xe=class Pt{constructor(t,r,i,n,a,o,u){this.key=t,this.documentType=r,this.version=i,this.readTime=n,this.createTime=a,this.data=o,this.documentState=u}static newInvalidDocument(t){return new Pt(t,0,q.min(),q.min(),q.min(),De.empty(),0)}static newFoundDocument(t,r,i,n){return new Pt(t,1,r,q.min(),i,n,0)}static newNoDocument(t,r){return new Pt(t,2,r,q.min(),q.min(),De.empty(),0)}static newUnknownDocument(t,r){return new Pt(t,3,r,q.min(),q.min(),De.empty(),2)}convertToFoundDocument(t,r){return!this.createTime.isEqual(q.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=r,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=De.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=De.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=q.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof Pt&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new Pt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}},nn=class{constructor(e,t){this.position=e,this.inclusive=t}};function Qu(e,t,r){let i=0;for(let n=0;n<e.position.length;n++){let a=t[n],o=e.position[n];if(a.field.isKeyField()?i=M.comparator(M.fromName(o.referenceValue),r.key):i=Bt(o,r.data.field(a.field)),a.dir==="desc"&&(i*=-1),i!==0)break}return i}function Xu(e,t){if(e===null)return t===null;if(t===null||e.inclusive!==t.inclusive||e.position.length!==t.position.length)return!1;for(let r=0;r<e.position.length;r++)if(!Ke(e.position[r],t.position[r]))return!1;return!0}var sn=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function Nm(e,t){return e.dir===t.dir&&e.field.isEqual(t.field)}var Ju=class{},le=class gd extends Ju{constructor(t,r,i){super(),this.field=t,this.op=r,this.value=i}static create(t,r,i){return t.isKeyField()?r==="in"||r==="not-in"?this.createKeyFieldInFilter(t,r,i):new Om(t,r,i):r==="array-contains"?new xm(t,i):r==="in"?new Mm(t,i):r==="not-in"?new Um(t,i):r==="array-contains-any"?new Fm(t,i):new gd(t,r,i)}static createKeyFieldInFilter(t,r,i){return r==="in"?new Pm(t,i):new Lm(t,i)}matches(t){let r=t.data.field(this.field);return this.op==="!="?r!==null&&this.matchesComparison(Bt(r,this.value)):r!==null&&Rt(this.value)===Rt(r)&&this.matchesComparison(Bt(r,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return U()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},nt=class md extends Ju{constructor(t,r){super(),this.filters=t,this.op=r,this.ae=null}static create(t,r){return new md(t,r)}matches(t){return Yu(this)?this.filters.find(r=>!r.matches(t))===void 0:this.filters.find(r=>r.matches(t))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((t,r)=>t.concat(r.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}};function Yu(e){return e.op==="and"}function Zu(e){return Dm(e)&&Yu(e)}function Dm(e){for(let t of e.filters)if(t instanceof nt)return!1;return!0}function zs(e){if(e instanceof le)return e.field.canonicalString()+e.op.toString()+zt(e.value);if(Zu(e))return e.filters.map(t=>zs(t)).join(",");{let t=e.filters.map(r=>zs(r)).join(",");return`${e.op}(${t})`}}function eh(e,t){return e instanceof le?function(r,i){return i instanceof le&&r.op===i.op&&r.field.isEqual(i.field)&&Ke(r.value,i.value)}(e,t):e instanceof nt?function(r,i){return i instanceof nt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((n,a,o)=>n&&eh(a,i.filters[o]),!0):!1}(e,t):void U()}function th(e){return e instanceof le?function(t){return`${t.field.canonicalString()} ${t.op} ${zt(t.value)}`}(e):e instanceof nt?function(t){return t.op.toString()+" {"+t.getFilters().map(th).join(" ,")+"}"}(e):"Filter"}var Om=class extends le{constructor(e,t,r){super(e,t,r),this.key=M.fromName(r.referenceValue)}matches(e){let t=M.comparator(e.key,this.key);return this.matchesComparison(t)}},Pm=class extends le{constructor(e,t){super(e,"in",t),this.keys=rh("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Lm=class extends le{constructor(e,t){super(e,"not-in",t),this.keys=rh("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function rh(e,t){var r;return(((r=t.arrayValue)===null||r===void 0?void 0:r.values)||[]).map(i=>M.fromName(i.referenceValue))}var xm=class extends le{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Bs(t)&&zr(t.arrayValue,this.value)}},Mm=class extends le{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&zr(this.value.arrayValue,t)}},Um=class extends le{constructor(e,t){super(e,"not-in",t)}matches(e){if(zr(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&!zr(this.value.arrayValue,t)}},Fm=class extends le{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Bs(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>zr(this.value.arrayValue,r))}},Vm=class{constructor(e,t=null,r=[],i=[],n=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=n,this.startAt=a,this.endAt=o,this.ue=null}};function ih(e,t=null,r=[],i=[],n=null,a=null,o=null){return new Vm(e,t,r,i,n,a,o)}function $s(e){let t=V(e);if(t.ue===null){let r=t.path.canonicalString();t.collectionGroup!==null&&(r+="|cg:"+t.collectionGroup),r+="|f:",r+=t.filters.map(i=>zs(i)).join(","),r+="|ob:",r+=t.orderBy.map(i=>function(n){return n.field.canonicalString()+n.dir}(i)).join(","),jr(t.limit)||(r+="|l:",r+=t.limit),t.startAt&&(r+="|lb:",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(i=>zt(i)).join(",")),t.endAt&&(r+="|ub:",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(i=>zt(i)).join(",")),t.ue=r}return t.ue}function Ks(e,t){if(e.limit!==t.limit||e.orderBy.length!==t.orderBy.length)return!1;for(let r=0;r<e.orderBy.length;r++)if(!Nm(e.orderBy[r],t.orderBy[r]))return!1;if(e.filters.length!==t.filters.length)return!1;for(let r=0;r<e.filters.length;r++)if(!eh(e.filters[r],t.filters[r]))return!1;return e.collectionGroup===t.collectionGroup&&!!e.path.isEqual(t.path)&&!!Xu(e.startAt,t.startAt)&&Xu(e.endAt,t.endAt)}function Gs(e){return M.isDocumentKey(e.path)&&e.collectionGroup===null&&e.filters.length===0}var Kr=class{constructor(e,t=null,r=[],i=[],n=null,a="F",o=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=n,this.limitType=a,this.startAt=o,this.endAt=u,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}};function jm(e,t,r,i,n,a,o,u){return new Kr(e,t,r,i,n,a,o,u)}function an(e){return new Kr(e)}function nh(e){return e.filters.length===0&&e.limit===null&&e.startAt==null&&e.endAt==null&&(e.explicitOrderBy.length===0||e.explicitOrderBy.length===1&&e.explicitOrderBy[0].field.isKeyField())}function sh(e){return e.collectionGroup!==null}function Gr(e){let t=V(e);if(t.ce===null){t.ce=[];let r=new Set;for(let n of t.explicitOrderBy)t.ce.push(n),r.add(n.field.canonicalString());let i=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(n){let a=new ke(Le.comparator);return n.filters.forEach(o=>{o.getFlattenedFilters().forEach(u=>{u.isInequality()&&(a=a.add(u.field))})}),a})(t).forEach(n=>{r.has(n.canonicalString())||n.isKeyField()||t.ce.push(new sn(n,i))}),r.has(Le.keyField().canonicalString())||t.ce.push(new sn(Le.keyField(),i))}return t.ce}function Ge(e){let t=V(e);return t.le||(t.le=qm(t,Gr(e))),t.le}function qm(e,t){if(e.limitType==="F")return ih(e.path,e.collectionGroup,t,e.filters,e.limit,e.startAt,e.endAt);{t=t.map(n=>{let a=n.dir==="desc"?"asc":"desc";return new sn(n.field,a)});let r=e.endAt?new nn(e.endAt.position,e.endAt.inclusive):null,i=e.startAt?new nn(e.startAt.position,e.startAt.inclusive):null;return ih(e.path,e.collectionGroup,t,e.filters,e.limit,r,i)}}function Hs(e,t){let r=e.filters.concat([t]);return new Kr(e.path,e.collectionGroup,e.explicitOrderBy.slice(),r,e.limit,e.limitType,e.startAt,e.endAt)}function Ws(e,t,r){return new Kr(e.path,e.collectionGroup,e.explicitOrderBy.slice(),e.filters.slice(),t,r,e.startAt,e.endAt)}function on(e,t){return Ks(Ge(e),Ge(t))&&e.limitType===t.limitType}function ah(e){return`${$s(Ge(e))}|lt:${e.limitType}`}function $t(e){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(i=>th(i)).join(", ")}]`),jr(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(i=>function(n){return`${n.field.canonicalString()} (${n.dir})`}(i)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(i=>zt(i)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(i=>zt(i)).join(",")),`Target(${r})`}(Ge(e))}; limitType=${e.limitType})`}function ln(e,t){return t.isFoundDocument()&&function(r,i){let n=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(n):M.isDocumentKey(r.path)?r.path.isEqual(n):r.path.isImmediateParentOf(n)}(e,t)&&function(r,i){for(let n of Gr(r))if(!n.field.isKeyField()&&i.data.field(n.field)===null)return!1;return!0}(e,t)&&function(r,i){for(let n of r.filters)if(!n.matches(i))return!1;return!0}(e,t)&&function(r,i){return!(r.startAt&&!function(n,a,o){let u=Qu(n,a,o);return n.inclusive?u<=0:u<0}(r.startAt,Gr(r),i)||r.endAt&&!function(n,a,o){let u=Qu(n,a,o);return n.inclusive?u>=0:u>0}(r.endAt,Gr(r),i))}(e,t)}function Bm(e){return e.collectionGroup||(e.path.length%2==1?e.path.lastSegment():e.path.get(e.path.length-2))}function oh(e){return(t,r)=>{let i=!1;for(let n of Gr(e)){let a=zm(n,t,r);if(a!==0)return a;i=i||n.field.isKeyField()}return 0}}function zm(e,t,r){let i=e.field.isKeyField()?M.comparator(t.key,r.key):function(n,a,o){let u=a.data.field(n),c=o.data.field(n);return u!==null&&c!==null?Bt(u,c):U()}(e.field,t,r);switch(e.dir){case"asc":return i;case"desc":return-1*i;default:return U()}}var Kt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,n]of r)if(this.equalsFn(i,e))return n}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let n=0;n<i.length;n++)if(this.equalsFn(i[n][0],e))return void(i[n]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){At(this.inner,(t,r)=>{for(let[i,n]of r)e(i,n)})}isEmpty(){return Vu(this.inner)}size(){return this.innerSize}},$m=new se(M.comparator);function st(){return $m}var lh=new se(M.comparator);function Hr(...e){let t=lh;for(let r of e)t=t.insert(r.key,r);return t}function uh(e){let t=lh;return e.forEach((r,i)=>t=t.insert(r,i.overlayedDocument)),t}function Nt(){return Wr()}function hh(){return Wr()}function Wr(){return new Kt(e=>e.toString(),(e,t)=>e.isEqual(t))}var Km=new se(M.comparator),Gm=new ke(M.comparator);function z(...e){let t=Gm;for(let r of e)t=t.add(r);return t}var Hm=new ke(K);function Wm(){return Hm}function ch(e,t){if(e.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:qr(t)?"-0":t}}function dh(e){return{integerValue:""+e}}function Qm(e,t){return bm(t)?dh(t):ch(e,t)}var un=class{constructor(){this._=void 0}};function Xm(e,t,r){return e instanceof hn?function(i,n){let a={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return n&&Fs(n)&&(n=Vs(n)),n&&(a.fields.__previous_value__=n),{mapValue:a}}(r,t):e instanceof Qr?ph(e,t):e instanceof Xr?gh(e,t):function(i,n){let a=fh(i,n),o=mh(a)+mh(i.Pe);return qs(a)&&qs(i.Pe)?dh(o):ch(i.serializer,o)}(e,t)}function Jm(e,t,r){return e instanceof Qr?ph(e,t):e instanceof Xr?gh(e,t):r}function fh(e,t){return e instanceof cn?function(r){return qs(r)||function(i){return!!i&&"doubleValue"in i}(r)}(t)?t:{integerValue:0}:null}var hn=class extends un{},Qr=class extends un{constructor(e){super(),this.elements=e}};function ph(e,t){let r=yh(t);for(let i of e.elements)r.some(n=>Ke(n,i))||r.push(i);return{arrayValue:{values:r}}}var Xr=class extends un{constructor(e){super(),this.elements=e}};function gh(e,t){let r=yh(t);for(let i of e.elements)r=r.filter(n=>!Ke(n,i));return{arrayValue:{values:r}}}var cn=class extends un{constructor(e,t){super(),this.serializer=e,this.Pe=t}};function mh(e){return te(e.integerValue||e.doubleValue)}function yh(e){return Bs(e)&&e.arrayValue.values?e.arrayValue.values.slice():[]}function Ym(e,t){return e.field.isEqual(t.field)&&function(r,i){return r instanceof Qr&&i instanceof Qr||r instanceof Xr&&i instanceof Xr?qt(r.elements,i.elements,Ke):r instanceof cn&&i instanceof cn?Ke(r.Pe,i.Pe):r instanceof hn&&i instanceof hn}(e.transform,t.transform)}var Zm=class{constructor(e,t){this.version=e,this.transformResults=t}},me=class $n{constructor(t,r){this.updateTime=t,this.exists=r}static none(){return new $n}static exists(t){return new $n(void 0,t)}static updateTime(t){return new $n(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}};function dn(e,t){return e.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(e.updateTime):e.exists===void 0||e.exists===t.isFoundDocument()}var fn=class{};function vh(e,t){if(!e.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return e.isNoDocument()?new Zr(e.key,me.none()):new Yr(e.key,e.data,me.none());{let r=e.data,i=De.empty(),n=new ke(Le.comparator);for(let a of t.fields)if(!n.has(a)){let o=r.field(a);o===null&&a.length>1&&(a=a.popLast(),o=r.field(a)),o===null?i.delete(a):i.set(a,o),n=n.add(a)}return new mt(e.key,i,new $e(n.toArray()),me.none())}}function ey(e,t,r){e instanceof Yr?function(i,n,a){let o=i.value.clone(),u=Ih(i.fieldTransforms,n,a.transformResults);o.setAll(u),n.convertToFoundDocument(a.version,o).setHasCommittedMutations()}(e,t,r):e instanceof mt?function(i,n,a){if(!dn(i.precondition,n))return void n.convertToUnknownDocument(a.version);let o=Ih(i.fieldTransforms,n,a.transformResults),u=n.data;u.setAll(_h(i)),u.setAll(o),n.convertToFoundDocument(a.version,u).setHasCommittedMutations()}(e,t,r):function(i,n,a){n.convertToNoDocument(a.version).setHasCommittedMutations()}(0,t,r)}function Jr(e,t,r,i){return e instanceof Yr?function(n,a,o,u){if(!dn(n.precondition,a))return o;let c=n.value.clone(),d=Eh(n.fieldTransforms,u,a);return c.setAll(d),a.convertToFoundDocument(a.version,c).setHasLocalMutations(),null}(e,t,r,i):e instanceof mt?function(n,a,o,u){if(!dn(n.precondition,a))return o;let c=Eh(n.fieldTransforms,u,a),d=a.data;return d.setAll(_h(n)),d.setAll(c),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),o===null?null:o.unionWith(n.fieldMask.fields).unionWith(n.fieldTransforms.map(p=>p.field))}(e,t,r,i):function(n,a,o){return dn(n.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o}(e,t,r)}function ty(e,t){let r=null;for(let i of e.fieldTransforms){let n=t.data.field(i.field),a=fh(i.transform,n||null);a!=null&&(r===null&&(r=De.empty()),r.set(i.field,a))}return r||null}function wh(e,t){return e.type===t.type&&!!e.key.isEqual(t.key)&&!!e.precondition.isEqual(t.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&qt(r,i,(n,a)=>Ym(n,a))}(e.fieldTransforms,t.fieldTransforms)&&(e.type===0?e.value.isEqual(t.value):e.type!==1||e.data.isEqual(t.data)&&e.fieldMask.isEqual(t.fieldMask))}var Yr=class extends fn{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},mt=class extends fn{constructor(e,t,r,i,n=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=n,this.type=1}getFieldMask(){return this.fieldMask}};function _h(e){let t=new Map;return e.fieldMask.fields.forEach(r=>{if(!r.isEmpty()){let i=e.data.field(r);t.set(r,i)}}),t}function Ih(e,t,r){let i=new Map;H(e.length===r.length);for(let n=0;n<r.length;n++){let a=e[n],o=a.transform,u=t.data.field(a.field);i.set(a.field,Jm(o,u,r[n]))}return i}function Eh(e,t,r){let i=new Map;for(let n of e){let a=n.transform,o=r.data.field(n.field);i.set(n.field,Xm(a,o,t))}return i}var Zr=class extends fn{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Th=class extends fn{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}},ry=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let n=this.mutations[i];n.key.isEqual(e.key)&&ey(n,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=Jr(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=Jr(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=hh();return this.mutations.forEach(i=>{let n=e.get(i.key),a=n.overlayedDocument,o=this.applyToLocalView(a,n.mutatedFields);o=t.has(i.key)?null:o;let u=vh(a,o);u!==null&&r.set(i.key,u),a.isValidDocument()||a.convertToNoDocument(q.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),z())}isEqual(e){return this.batchId===e.batchId&&qt(this.mutations,e.mutations,(t,r)=>wh(t,r))&&qt(this.baseMutations,e.baseMutations,(t,r)=>wh(t,r))}},iy=class yd{constructor(t,r,i,n){this.batch=t,this.commitVersion=r,this.mutationResults=i,this.docVersions=n}static from(t,r,i){H(t.mutations.length===i.length);let n=function(){return Km}(),a=t.mutations;for(let o=0;o<a.length;o++)n=n.insert(a[o].key,i[o].version);return new yd(t,r,i,n)}},ny=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}},sy=class{constructor(e,t){this.count=e,this.unchangedNames=t}},ae,$;function bh(e){switch(e){default:return U();case k.CANCELLED:case k.UNKNOWN:case k.DEADLINE_EXCEEDED:case k.RESOURCE_EXHAUSTED:case k.INTERNAL:case k.UNAVAILABLE:case k.UNAUTHENTICATED:return!1;case k.INVALID_ARGUMENT:case k.NOT_FOUND:case k.ALREADY_EXISTS:case k.PERMISSION_DENIED:case k.FAILED_PRECONDITION:case k.ABORTED:case k.OUT_OF_RANGE:case k.UNIMPLEMENTED:case k.DATA_LOSS:return!0}}function Sh(e){if(e===void 0)return rt("GRPC error has no .code"),k.UNKNOWN;switch(e){case ae.OK:return k.OK;case ae.CANCELLED:return k.CANCELLED;case ae.UNKNOWN:return k.UNKNOWN;case ae.DEADLINE_EXCEEDED:return k.DEADLINE_EXCEEDED;case ae.RESOURCE_EXHAUSTED:return k.RESOURCE_EXHAUSTED;case ae.INTERNAL:return k.INTERNAL;case ae.UNAVAILABLE:return k.UNAVAILABLE;case ae.UNAUTHENTICATED:return k.UNAUTHENTICATED;case ae.INVALID_ARGUMENT:return k.INVALID_ARGUMENT;case ae.NOT_FOUND:return k.NOT_FOUND;case ae.ALREADY_EXISTS:return k.ALREADY_EXISTS;case ae.PERMISSION_DENIED:return k.PERMISSION_DENIED;case ae.FAILED_PRECONDITION:return k.FAILED_PRECONDITION;case ae.ABORTED:return k.ABORTED;case ae.OUT_OF_RANGE:return k.OUT_OF_RANGE;case ae.UNIMPLEMENTED:return k.UNIMPLEMENTED;case ae.DATA_LOSS:return k.DATA_LOSS;default:return U()}}($=ae||(ae={}))[$.OK=0]="OK",$[$.CANCELLED=1]="CANCELLED",$[$.UNKNOWN=2]="UNKNOWN",$[$.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",$[$.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",$[$.NOT_FOUND=5]="NOT_FOUND",$[$.ALREADY_EXISTS=6]="ALREADY_EXISTS",$[$.PERMISSION_DENIED=7]="PERMISSION_DENIED",$[$.UNAUTHENTICATED=16]="UNAUTHENTICATED",$[$.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",$[$.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",$[$.ABORTED=10]="ABORTED",$[$.OUT_OF_RANGE=11]="OUT_OF_RANGE",$[$.UNIMPLEMENTED=12]="UNIMPLEMENTED",$[$.INTERNAL=13]="INTERNAL",$[$.UNAVAILABLE=14]="UNAVAILABLE",$[$.DATA_LOSS=15]="DATA_LOSS";var ay=null;function oy(){return new TextEncoder}var ly=new kt([4294967295,4294967295],0);function kh(e){let t=oy().encode(e),r=new Cu;return r.update(t),new Uint8Array(r.digest())}function Ch(e){let t=new DataView(e.buffer),r=t.getUint32(0,!0),i=t.getUint32(4,!0),n=t.getUint32(8,!0),a=t.getUint32(12,!0);return[new kt([r,i],0),new kt([n,a],0)]}var uy=class vd{constructor(t,r,i){if(this.bitmap=t,this.padding=r,this.hashCount=i,r<0||r>=8)throw new ei(`Invalid padding: ${r}`);if(i<0)throw new ei(`Invalid hash count: ${i}`);if(t.length>0&&this.hashCount===0)throw new ei(`Invalid hash count: ${i}`);if(t.length===0&&r!==0)throw new ei(`Invalid padding when bitmap length is 0: ${r}`);this.Ie=8*t.length-r,this.Te=kt.fromNumber(this.Ie)}Ee(t,r,i){let n=t.add(r.multiply(kt.fromNumber(i)));return n.compare(ly)===1&&(n=new kt([n.getBits(0),n.getBits(1)],0)),n.modulo(this.Te).toNumber()}de(t){return(this.bitmap[Math.floor(t/8)]&1<<t%8)!=0}mightContain(t){if(this.Ie===0)return!1;let r=kh(t),[i,n]=Ch(r);for(let a=0;a<this.hashCount;a++){let o=this.Ee(i,n,a);if(!this.de(o))return!1}return!0}static create(t,r,i){let n=t%8==0?0:8-t%8,a=new Uint8Array(Math.ceil(t/8)),o=new vd(a,n,r);return i.forEach(u=>o.insert(u)),o}insert(t){if(this.Ie===0)return;let r=kh(t),[i,n]=Ch(r);for(let a=0;a<this.hashCount;a++){let o=this.Ee(i,n,a);this.Ae(o)}}Ae(t){let r=Math.floor(t/8),i=t%8;this.bitmap[r]|=1<<i}},ei=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}},Ah=class wd{constructor(t,r,i,n,a){this.snapshotVersion=t,this.targetChanges=r,this.targetMismatches=i,this.documentUpdates=n,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(t,r,i){let n=new Map;return n.set(t,Qs.createSynthesizedTargetChangeForCurrentChange(t,r,i)),new wd(q.min(),n,new se(K),st(),z())}},Qs=class _d{constructor(t,r,i,n,a){this.resumeToken=t,this.current=r,this.addedDocuments=i,this.modifiedDocuments=n,this.removedDocuments=a}static createSynthesizedTargetChangeForCurrentChange(t,r,i){return new _d(i,r,z(),z(),z())}},pn=class{constructor(e,t,r,i){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=i}},Rh=class{constructor(e,t){this.targetId=e,this.me=t}},Nh=class{constructor(e,t,r=Re.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},Dh=class{constructor(){this.fe=0,this.ge=Ph(),this.pe=Re.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}Ce(){let e=z(),t=z(),r=z();return this.ge.forEach((i,n)=>{switch(n){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:U()}}),new Qs(this.pe,this.ye,e,t,r)}ve(){this.we=!1,this.ge=Ph()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,H(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}},hy=class{constructor(e){this.Le=e,this.Be=new Map,this.ke=st(),this.qe=Oh(),this.Qe=new se(K)}Ke(e){for(let t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(let t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,t=>{let r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.ve(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:U()}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach((r,i)=>{this.ze(i)&&t(i)})}He(e){let t=e.targetId,r=e.me.count,i=this.Je(t);if(i){let n=i.target;if(Gs(n))if(r===0){let a=new M(n.path);this.Ue(t,a,xe.newNoDocument(a,q.min()))}else H(r===1);else{let a=this.Ye(t);if(a!==r){let o=this.Ze(e),u=o?this.Xe(o,e,a):1;if(u!==0){this.je(t);let c=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,c)}ay?.et(function(c,d,p,I,b){var D,A,N,P,B,j;let F={localCacheCount:c,existenceFilterCount:d.count,databaseId:p.database,projectId:p.projectId},W=d.unchangedNames;return W&&(F.bloomFilter={applied:b===0,hashCount:(D=W?.hashCount)!==null&&D!==void 0?D:0,bitmapLength:(P=(N=(A=W?.bits)===null||A===void 0?void 0:A.bitmap)===null||N===void 0?void 0:N.length)!==null&&P!==void 0?P:0,padding:(j=(B=W?.bits)===null||B===void 0?void 0:B.padding)!==null&&j!==void 0?j:0,mightContain:ie=>{var X;return(X=I?.mightContain(ie))!==null&&X!==void 0&&X}}),F}(a,e.me,this.Le.tt(),o,u))}}}}Ze(e){let t=e.me.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:n=0}=t,a,o;try{a=gt(r).toUint8Array()}catch(u){if(u instanceof qu)return jt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{o=new uy(a,i,n)}catch(u){return jt(u instanceof ei?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return o.Ie===0?null:o}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){let r=this.Le.getRemoteKeysForTarget(t),i=0;return r.forEach(n=>{let a=this.Le.tt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${n.path.canonicalString()}`;e.mightContain(o)||(this.Ue(t,n,null),i++)}),i}rt(e){let t=new Map;this.Be.forEach((n,a)=>{let o=this.Je(a);if(o){if(n.current&&Gs(o.target)){let u=new M(o.target.path);this.ke.get(u)!==null||this.it(a,u)||this.Ue(a,u,xe.newNoDocument(u,e))}n.be&&(t.set(a,n.Ce()),n.ve())}});let r=z();this.qe.forEach((n,a)=>{let o=!0;a.forEachWhile(u=>{let c=this.Je(u);return!c||c.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)}),o&&(r=r.add(n))}),this.ke.forEach((n,a)=>a.setReadTime(e));let i=new Ah(e,t,this.Qe,this.ke,r);return this.ke=st(),this.qe=Oh(),this.Qe=new se(K),i}$e(e,t){if(!this.ze(e))return;let r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;let i=this.Ge(e);this.it(e,t)?i.Fe(t,1):i.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){let t=this.Ge(e).Ce();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new Dh,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new ke(K),this.qe=this.qe.insert(e,t)),t}ze(e){let t=this.Je(e)!==null;return t||L("WatchChangeAggregator","Detected inactive target",e),t}Je(e){let t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new Dh),this.Le.getRemoteKeysForTarget(e).forEach(t=>{this.Ue(e,t,null)})}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}};function Oh(){return new se(M.comparator)}function Ph(){return new se(M.comparator)}var cy={asc:"ASCENDING",desc:"DESCENDING"},dy={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},fy={and:"AND",or:"OR"},py=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Xs(e,t){return e.useProto3Json||jr(t)?t:{value:t}}function gn(e,t){return e.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function Lh(e,t){return e.useProto3Json?t.toBase64():t.toUint8Array()}function gy(e,t){return gn(e,t.toTimestamp())}function Ne(e){return H(!!e),q.fromTimestamp(function(t){let r=it(t);return new Ee(r.seconds,r.nanos)}(e))}function Js(e,t){return Ys(e,t).canonicalString()}function Ys(e,t){let r=function(i){return new Z(["projects",i.projectId,"databases",i.database])}(e).child("documents");return t===void 0?r:r.child(t)}function xh(e){let t=Z.fromString(e);return H(Bh(t)),t}function mn(e,t){return Js(e.databaseId,t.path)}function ti(e,t){let r=xh(t);if(r.get(1)!==e.databaseId.projectId)throw new O(k.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+r.get(1)+" vs "+e.databaseId.projectId);if(r.get(3)!==e.databaseId.database)throw new O(k.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+r.get(3)+" vs "+e.databaseId.database);return new M(Uh(r))}function Mh(e,t){return Js(e.databaseId,t)}function my(e){let t=xh(e);return t.length===4?Z.emptyPath():Uh(t)}function Zs(e){return new Z(["projects",e.databaseId.projectId,"databases",e.databaseId.database]).canonicalString()}function Uh(e){return H(e.length>4&&e.get(4)==="documents"),e.popFirst(5)}function Fh(e,t,r){return{name:mn(e,t),fields:r.value.mapValue.fields}}function yy(e,t){return"found"in t?function(r,i){H(!!i.found),i.found.name,i.found.updateTime;let n=ti(r,i.found.name),a=Ne(i.found.updateTime),o=i.found.createTime?Ne(i.found.createTime):q.min(),u=new De({mapValue:{fields:i.found.fields}});return xe.newFoundDocument(n,a,o,u)}(e,t):"missing"in t?function(r,i){H(!!i.missing),H(!!i.readTime);let n=ti(r,i.missing),a=Ne(i.readTime);return xe.newNoDocument(n,a)}(e,t):U()}function vy(e,t){let r;if("targetChange"in t){t.targetChange;let i=function(c){return c==="NO_CHANGE"?0:c==="ADD"?1:c==="REMOVE"?2:c==="CURRENT"?3:c==="RESET"?4:U()}(t.targetChange.targetChangeType||"NO_CHANGE"),n=t.targetChange.targetIds||[],a=function(c,d){return c.useProto3Json?(H(d===void 0||typeof d=="string"),Re.fromBase64String(d||"")):(H(d===void 0||d instanceof Buffer||d instanceof Uint8Array),Re.fromUint8Array(d||new Uint8Array))}(e,t.targetChange.resumeToken),o=t.targetChange.cause,u=o&&function(c){let d=c.code===void 0?k.UNKNOWN:Sh(c.code);return new O(d,c.message||"")}(o);r=new Nh(i,n,a,u||null)}else if("documentChange"in t){t.documentChange;let i=t.documentChange;i.document,i.document.name,i.document.updateTime;let n=ti(e,i.document.name),a=Ne(i.document.updateTime),o=i.document.createTime?Ne(i.document.createTime):q.min(),u=new De({mapValue:{fields:i.document.fields}}),c=xe.newFoundDocument(n,a,o,u),d=i.targetIds||[],p=i.removedTargetIds||[];r=new pn(d,p,c.key,c)}else if("documentDelete"in t){t.documentDelete;let i=t.documentDelete;i.document;let n=ti(e,i.document),a=i.readTime?Ne(i.readTime):q.min(),o=xe.newNoDocument(n,a),u=i.removedTargetIds||[];r=new pn([],u,o.key,o)}else if("documentRemove"in t){t.documentRemove;let i=t.documentRemove;i.document;let n=ti(e,i.document),a=i.removedTargetIds||[];r=new pn([],a,n,null)}else{if(!("filter"in t))return U();{t.filter;let i=t.filter;i.targetId;let{count:n=0,unchangedNames:a}=i,o=new sy(n,a),u=i.targetId;r=new Rh(u,o)}}return r}function Vh(e,t){let r;if(t instanceof Yr)r={update:Fh(e,t.key,t.value)};else if(t instanceof Zr)r={delete:mn(e,t.key)};else if(t instanceof mt)r={update:Fh(e,t.key,t.data),updateMask:Cy(t.fieldMask)};else{if(!(t instanceof Th))return U();r={verify:mn(e,t.key)}}return t.fieldTransforms.length>0&&(r.updateTransforms=t.fieldTransforms.map(i=>function(n,a){let o=a.transform;if(o instanceof hn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof Qr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Xr)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof cn)return{fieldPath:a.field.canonicalString(),increment:o.Pe};throw U()}(0,i))),t.precondition.isNone||(r.currentDocument=function(i,n){return n.updateTime!==void 0?{updateTime:gy(i,n.updateTime)}:n.exists!==void 0?{exists:n.exists}:U()}(e,t.precondition)),r}function wy(e,t){return e&&e.length>0?(H(t!==void 0),e.map(r=>function(i,n){let a=i.updateTime?Ne(i.updateTime):Ne(n);return a.isEqual(q.min())&&(a=Ne(n)),new Zm(a,i.transformResults||[])}(r,t))):[]}function _y(e,t){return{documents:[Mh(e,t.path)]}}function Iy(e,t){let r={structuredQuery:{}},i=t.path,n;t.collectionGroup!==null?(n=i,r.structuredQuery.from=[{collectionId:t.collectionGroup,allDescendants:!0}]):(n=i.popLast(),r.structuredQuery.from=[{collectionId:i.lastSegment()}]),r.parent=Mh(e,n);let a=function(c){if(c.length!==0)return qh(nt.create(c,"and"))}(t.filters);a&&(r.structuredQuery.where=a);let o=function(c){if(c.length!==0)return c.map(d=>function(p){return{field:Gt(p.field),direction:by(p.dir)}}(d))}(t.orderBy);o&&(r.structuredQuery.orderBy=o);let u=Xs(e,t.limit);return u!==null&&(r.structuredQuery.limit=u),t.startAt&&(r.structuredQuery.startAt=function(c){return{before:c.inclusive,values:c.position}}(t.startAt)),t.endAt&&(r.structuredQuery.endAt=function(c){return{before:!c.inclusive,values:c.position}}(t.endAt)),{_t:r,parent:n}}function Ey(e){let t=my(e.parent),r=e.structuredQuery,i=r.from?r.from.length:0,n=null;if(i>0){H(i===1);let p=r.from[0];p.allDescendants?n=p.collectionId:t=t.child(p.collectionId)}let a=[];r.where&&(a=function(p){let I=jh(p);return I instanceof nt&&Zu(I)?I.getFilters():[I]}(r.where));let o=[];r.orderBy&&(o=function(p){return p.map(I=>function(b){return new sn(Ht(b.field),function(D){switch(D){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(b.direction))}(I))}(r.orderBy));let u=null;r.limit&&(u=function(p){let I;return I=typeof p=="object"?p.value:p,jr(I)?null:I}(r.limit));let c=null;r.startAt&&(c=function(p){let I=!!p.before,b=p.values||[];return new nn(b,I)}(r.startAt));let d=null;return r.endAt&&(d=function(p){let I=!p.before,b=p.values||[];return new nn(b,I)}(r.endAt)),jm(t,n,o,a,u,"F",c,d)}function Ty(e,t){let r=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return U()}}(t.purpose);return r==null?null:{"goog-listen-tags":r}}function jh(e){return e.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=Ht(t.unaryFilter.field);return le.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=Ht(t.unaryFilter.field);return le.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let n=Ht(t.unaryFilter.field);return le.create(n,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Ht(t.unaryFilter.field);return le.create(a,"!=",{nullValue:"NULL_VALUE"});default:return U()}}(e):e.fieldFilter!==void 0?function(t){return le.create(Ht(t.fieldFilter.field),function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return U()}}(t.fieldFilter.op),t.fieldFilter.value)}(e):e.compositeFilter!==void 0?function(t){return nt.create(t.compositeFilter.filters.map(r=>jh(r)),function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return U()}}(t.compositeFilter.op))}(e):U()}function by(e){return cy[e]}function Sy(e){return dy[e]}function ky(e){return fy[e]}function Gt(e){return{fieldPath:e.canonicalString()}}function Ht(e){return Le.fromServerFormat(e.fieldPath)}function qh(e){return e instanceof le?function(t){if(t.op==="=="){if(Gu(t.value))return{unaryFilter:{field:Gt(t.field),op:"IS_NAN"}};if(Ku(t.value))return{unaryFilter:{field:Gt(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Gu(t.value))return{unaryFilter:{field:Gt(t.field),op:"IS_NOT_NAN"}};if(Ku(t.value))return{unaryFilter:{field:Gt(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Gt(t.field),op:Sy(t.op),value:t.value}}}(e):e instanceof nt?function(t){let r=t.getFilters().map(i=>qh(i));return r.length===1?r[0]:{compositeFilter:{op:ky(t.op),filters:r}}}(e):U()}function Cy(e){let t=[];return e.fields.forEach(r=>t.push(r.canonicalString())),{fieldPaths:t}}function Bh(e){return e.length>=4&&e.get(0)==="projects"&&e.get(2)==="databases"}var ea=class fi{constructor(t,r,i,n,a=q.min(),o=q.min(),u=Re.EMPTY_BYTE_STRING,c=null){this.target=t,this.targetId=r,this.purpose=i,this.sequenceNumber=n,this.snapshotVersion=a,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=u,this.expectedCount=c}withSequenceNumber(t){return new fi(this.target,this.targetId,this.purpose,t,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(t,r){return new fi(this.target,this.targetId,this.purpose,this.sequenceNumber,r,this.lastLimboFreeSnapshotVersion,t,null)}withExpectedCount(t){return new fi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,t)}withLastLimboFreeSnapshotVersion(t){return new fi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,t,this.resumeToken,this.expectedCount)}},Ay=class{constructor(e){this.ct=e}};function Ry(e){let t=Ey({parent:e.parent,structuredQuery:e.structuredQuery});return e.limitType==="LAST"?Ws(t,t.limit,"L"):t}var zh=class{constructor(){}Pt(e,t){this.It(e,t),t.Tt()}It(e,t){if("nullValue"in e)this.Et(t,5);else if("booleanValue"in e)this.Et(t,10),t.dt(e.booleanValue?1:0);else if("integerValue"in e)this.Et(t,15),t.dt(te(e.integerValue));else if("doubleValue"in e){let r=te(e.doubleValue);isNaN(r)?this.Et(t,13):(this.Et(t,15),qr(r)?t.dt(0):t.dt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Et(t,20),typeof r=="string"&&(r=it(r)),t.At(`${r.seconds||""}`),t.dt(r.nanos||0)}else if("stringValue"in e)this.Rt(e.stringValue,t),this.Vt(t);else if("bytesValue"in e)this.Et(t,30),t.ft(gt(e.bytesValue)),this.Vt(t);else if("referenceValue"in e)this.gt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Et(t,45),t.dt(r.latitude||0),t.dt(r.longitude||0)}else"mapValue"in e?Hu(e)?this.Et(t,Number.MAX_SAFE_INTEGER):(this.yt(e.mapValue,t),this.Vt(t)):"arrayValue"in e?(this.wt(e.arrayValue,t),this.Vt(t)):U()}Rt(e,t){this.Et(t,25),this.St(e,t)}St(e,t){t.At(e)}yt(e,t){let r=e.fields||{};this.Et(t,55);for(let i of Object.keys(r))this.Rt(i,t),this.It(r[i],t)}wt(e,t){let r=e.values||[];this.Et(t,50);for(let i of r)this.It(i,t)}gt(e,t){this.Et(t,37),M.fromName(e).path.forEach(r=>{this.Et(t,60),this.St(r,t)})}Et(e,t){e.dt(t)}Vt(e){e.dt(2)}};zh.bt=new zh;var Ny=class{constructor(){this._n=new Dy}addToCollectionParentIndex(e,t){return this._n.add(t),C.resolve()}getCollectionParents(e,t){return C.resolve(this._n.getEntries(t))}addFieldIndex(e,t){return C.resolve()}deleteFieldIndex(e,t){return C.resolve()}deleteAllFieldIndexes(e){return C.resolve()}createTargetIndexes(e,t){return C.resolve()}getDocumentsMatchingTarget(e,t){return C.resolve(null)}getIndexType(e,t){return C.resolve(0)}getFieldIndexes(e,t){return C.resolve([])}getNextCollectionGroupToUpdate(e){return C.resolve(null)}getMinOffset(e,t){return C.resolve(Ur.min())}getMinOffsetFromCollectionGroup(e,t){return C.resolve(Ur.min())}updateCollectionGroup(e,t,r){return C.resolve()}updateIndexEntries(e,t){return C.resolve()}},Dy=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new ke(Z.comparator),n=!i.has(r);return this.index[t]=i.add(r),n}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new ke(Z.comparator)).toArray()}},e0=new Uint8Array(0),yt=class Kn{constructor(t,r,i){this.cacheSizeCollectionThreshold=t,this.percentileToCollect=r,this.maximumSequenceNumbersToCollect=i}static withCacheSize(t){return new Kn(t,Kn.DEFAULT_COLLECTION_PERCENTILE,Kn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}};yt.DEFAULT_COLLECTION_PERCENTILE=10,yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,yt.DEFAULT=new yt(41943040,yt.DEFAULT_COLLECTION_PERCENTILE,yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),yt.DISABLED=new yt(-1,0,0);var ta=class ro{constructor(t){this.On=t}next(){return this.On+=2,this.On}static Nn(){return new ro(0)}static Ln(){return new ro(-1)}},Oy=class{constructor(){this.changes=new Kt(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,xe.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?C.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}},Py=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}},Ly=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(r!==null&&Jr(r.mutation,i,$e.empty(),Ee.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,z()).next(()=>r))}getLocalViewOfDocuments(e,t,r=z()){let i=Nt();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,r).next(n=>{let a=Hr();return n.forEach((o,u)=>{a=a.insert(o,u.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let r=Nt();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,z()))}populateOverlays(e,t,r){let i=[];return r.forEach(n=>{t.has(n)||i.push(n)}),this.documentOverlayCache.getOverlays(e,i).next(n=>{n.forEach((a,o)=>{t.set(a,o)})})}computeViews(e,t,r,i){let n=st(),a=Wr(),o=function(){return Wr()}();return t.forEach((u,c)=>{let d=r.get(c.key);i.has(c.key)&&(d===void 0||d.mutation instanceof mt)?n=n.insert(c.key,c):d!==void 0?(a.set(c.key,d.mutation.getFieldMask()),Jr(d.mutation,c,d.mutation.getFieldMask(),Ee.now())):a.set(c.key,$e.empty())}),this.recalculateAndSaveOverlays(e,n).next(u=>(u.forEach((c,d)=>a.set(c,d)),t.forEach((c,d)=>{var p;return o.set(c,new Py(d,(p=a.get(c))!==null&&p!==void 0?p:null))}),o))}recalculateAndSaveOverlays(e,t){let r=Wr(),i=new se((a,o)=>a-o),n=z();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let o of a)o.keys().forEach(u=>{let c=t.get(u);if(c===null)return;let d=r.get(u)||$e.empty();d=o.applyToLocalView(c,d),r.set(u,d);let p=(i.get(o.batchId)||z()).add(u);i=i.insert(o.batchId,p)})}).next(()=>{let a=[],o=i.getReverseIterator();for(;o.hasNext();){let u=o.getNext(),c=u.key,d=u.value,p=hh();d.forEach(I=>{if(!n.has(I)){let b=vh(t.get(I),r.get(I));b!==null&&p.set(I,b),n=n.add(I)}}),a.push(this.documentOverlayCache.saveOverlays(e,c,p))}return C.waitFor(a)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,i){return function(n){return M.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):sh(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next(n=>{let a=i-n.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-n.size):C.resolve(Nt()),o=-1,u=n;return a.next(c=>C.forEach(c,(d,p)=>(o<p.largestBatchId&&(o=p.largestBatchId),n.get(d)?C.resolve():this.remoteDocumentCache.getEntry(e,d).next(I=>{u=u.insert(d,I)}))).next(()=>this.populateOverlays(e,c,n)).next(()=>this.computeViews(e,u,c,z())).next(d=>({batchId:o,changes:uh(d)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new M(t)).next(r=>{let i=Hr();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let n=t.collectionGroup,a=Hr();return this.indexManager.getCollectionParents(e,n).next(o=>C.forEach(o,u=>{let c=function(d,p){return new Kr(p,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)}(t,u.child(n));return this.getDocumentsMatchingCollectionQuery(e,c,r,i).next(d=>{d.forEach((p,I)=>{a=a.insert(p,I)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,r,i){let n;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(a=>(n=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,n,i))).next(a=>{n.forEach((u,c)=>{let d=c.getKey();a.get(d)===null&&(a=a.insert(d,xe.newInvalidDocument(d)))});let o=Hr();return a.forEach((u,c)=>{let d=n.get(u);d!==void 0&&Jr(d.mutation,c,$e.empty(),Ee.now()),ln(t,c)&&(o=o.insert(u,c))}),o})}},xy=class{constructor(e){this.serializer=e,this.cr=new Map,this.lr=new Map}getBundleMetadata(e,t){return C.resolve(this.cr.get(t))}saveBundleMetadata(e,t){return this.cr.set(t.id,function(r){return{id:r.id,version:r.version,createTime:Ne(r.createTime)}}(t)),C.resolve()}getNamedQuery(e,t){return C.resolve(this.lr.get(t))}saveNamedQuery(e,t){return this.lr.set(t.name,function(r){return{name:r.name,query:Ry(r.bundledQuery),readTime:Ne(r.readTime)}}(t)),C.resolve()}},My=class{constructor(){this.overlays=new se(M.comparator),this.hr=new Map}getOverlay(e,t){return C.resolve(this.overlays.get(t))}getOverlays(e,t){let r=Nt();return C.forEach(t,i=>this.getOverlay(e,i).next(n=>{n!==null&&r.set(i,n)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((i,n)=>{this.ht(e,t,n)}),C.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.hr.get(r);return i!==void 0&&(i.forEach(n=>this.overlays=this.overlays.remove(n)),this.hr.delete(r)),C.resolve()}getOverlaysForCollection(e,t,r){let i=Nt(),n=t.length+1,a=new M(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){let u=o.getNext().value,c=u.getKey();if(!t.isPrefixOf(c.path))break;c.path.length===n&&u.largestBatchId>r&&i.set(u.getKey(),u)}return C.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let n=new se((c,d)=>c-d),a=this.overlays.getIterator();for(;a.hasNext();){let c=a.getNext().value;if(c.getKey().getCollectionGroup()===t&&c.largestBatchId>r){let d=n.get(c.largestBatchId);d===null&&(d=Nt(),n=n.insert(c.largestBatchId,d)),d.set(c.getKey(),c)}}let o=Nt(),u=n.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((c,d)=>o.set(c,d)),!(o.size()>=i)););return C.resolve(o)}ht(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.hr.get(i.largestBatchId).delete(r.key);this.hr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new ny(t,r));let n=this.hr.get(t);n===void 0&&(n=z(),this.hr.set(t,n)),this.hr.set(t,n.add(r.key))}},ra=class{constructor(){this.Pr=new ke(ue.Ir),this.Tr=new ke(ue.Er)}isEmpty(){return this.Pr.isEmpty()}addReference(e,t){let r=new ue(e,t);this.Pr=this.Pr.add(r),this.Tr=this.Tr.add(r)}dr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Ar(new ue(e,t))}Rr(e,t){e.forEach(r=>this.removeReference(r,t))}Vr(e){let t=new M(new Z([])),r=new ue(t,e),i=new ue(t,e+1),n=[];return this.Tr.forEachInRange([r,i],a=>{this.Ar(a),n.push(a.key)}),n}mr(){this.Pr.forEach(e=>this.Ar(e))}Ar(e){this.Pr=this.Pr.delete(e),this.Tr=this.Tr.delete(e)}gr(e){let t=new M(new Z([])),r=new ue(t,e),i=new ue(t,e+1),n=z();return this.Tr.forEachInRange([r,i],a=>{n=n.add(a.key)}),n}containsKey(e){let t=new ue(e,0),r=this.Pr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},ue=class{constructor(e,t){this.key=e,this.pr=t}static Ir(e,t){return M.comparator(e.key,t.key)||K(e.pr,t.pr)}static Er(e,t){return K(e.pr,t.pr)||M.comparator(e.key,t.key)}},Uy=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.yr=1,this.wr=new ke(ue.Ir)}checkEmpty(e){return C.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let n=this.yr;this.yr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new ry(n,t,r,i);this.mutationQueue.push(a);for(let o of i)this.wr=this.wr.add(new ue(o.key,n)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return C.resolve(a)}lookupMutationBatch(e,t){return C.resolve(this.Sr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.br(r),n=i<0?0:i;return C.resolve(this.mutationQueue.length>n?this.mutationQueue[n]:null)}getHighestUnacknowledgedBatchId(){return C.resolve(this.mutationQueue.length===0?-1:this.yr-1)}getAllMutationBatches(e){return C.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new ue(t,0),i=new ue(t,Number.POSITIVE_INFINITY),n=[];return this.wr.forEachInRange([r,i],a=>{let o=this.Sr(a.pr);n.push(o)}),C.resolve(n)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new ke(K);return t.forEach(i=>{let n=new ue(i,0),a=new ue(i,Number.POSITIVE_INFINITY);this.wr.forEachInRange([n,a],o=>{r=r.add(o.pr)})}),C.resolve(this.Dr(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,n=r;M.isDocumentKey(n)||(n=n.child(""));let a=new ue(new M(n),0),o=new ke(K);return this.wr.forEachWhile(u=>{let c=u.key.path;return!!r.isPrefixOf(c)&&(c.length===i&&(o=o.add(u.pr)),!0)},a),C.resolve(this.Dr(o))}Dr(e){let t=[];return e.forEach(r=>{let i=this.Sr(r);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){H(this.Cr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.wr;return C.forEach(t.mutations,i=>{let n=new ue(i.key,t.batchId);return r=r.delete(n),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.wr=r})}Mn(e){}containsKey(e,t){let r=new ue(t,0),i=this.wr.firstAfterOrEqual(r);return C.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,C.resolve()}Cr(e,t){return this.br(e)}br(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Sr(e){let t=this.br(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}},Fy=class{constructor(e){this.vr=e,this.docs=function(){return new se(M.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),n=i?i.size:0,a=this.vr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-n,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return C.resolve(r?r.document.mutableCopy():xe.newInvalidDocument(t))}getEntries(e,t){let r=st();return t.forEach(i=>{let n=this.docs.get(i);r=r.insert(i,n?n.document.mutableCopy():xe.newInvalidDocument(i))}),C.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let n=st(),a=t.path,o=new M(a.child("")),u=this.docs.getIteratorFrom(o);for(;u.hasNext();){let{key:c,value:{document:d}}=u.getNext();if(!a.isPrefixOf(c.path))break;c.path.length>a.length+1||_m(wm(d),r)<=0||(i.has(d.key)||ln(t,d))&&(n=n.insert(d.key,d.mutableCopy()))}return C.resolve(n)}getAllFromCollectionGroup(e,t,r,i){U()}Fr(e,t){return C.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new Vy(this)}getSize(e){return C.resolve(this.size)}},Vy=class extends Oy{constructor(e){super(),this.ar=e}applyChanges(e){let t=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?t.push(this.ar.addEntry(e,i)):this.ar.removeEntry(r)}),C.waitFor(t)}getFromCache(e,t){return this.ar.getEntry(e,t)}getAllFromCache(e,t){return this.ar.getEntries(e,t)}},jy=class{constructor(e){this.persistence=e,this.Mr=new Kt(t=>$s(t),Ks),this.lastRemoteSnapshotVersion=q.min(),this.highestTargetId=0,this.Or=0,this.Nr=new ra,this.targetCount=0,this.Lr=ta.Nn()}forEachTarget(e,t){return this.Mr.forEach((r,i)=>t(i)),C.resolve()}getLastRemoteSnapshotVersion(e){return C.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return C.resolve(this.Or)}allocateTargetId(e){return this.highestTargetId=this.Lr.next(),C.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Or&&(this.Or=t),C.resolve()}qn(e){this.Mr.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Lr=new ta(t),this.highestTargetId=t),e.sequenceNumber>this.Or&&(this.Or=e.sequenceNumber)}addTargetData(e,t){return this.qn(t),this.targetCount+=1,C.resolve()}updateTargetData(e,t){return this.qn(t),C.resolve()}removeTargetData(e,t){return this.Mr.delete(t.target),this.Nr.Vr(t.targetId),this.targetCount-=1,C.resolve()}removeTargets(e,t,r){let i=0,n=[];return this.Mr.forEach((a,o)=>{o.sequenceNumber<=t&&r.get(o.targetId)===null&&(this.Mr.delete(a),n.push(this.removeMatchingKeysForTargetId(e,o.targetId)),i++)}),C.waitFor(n).next(()=>i)}getTargetCount(e){return C.resolve(this.targetCount)}getTargetData(e,t){let r=this.Mr.get(t)||null;return C.resolve(r)}addMatchingKeys(e,t,r){return this.Nr.dr(t,r),C.resolve()}removeMatchingKeys(e,t,r){this.Nr.Rr(t,r);let i=this.persistence.referenceDelegate,n=[];return i&&t.forEach(a=>{n.push(i.markPotentiallyOrphaned(e,a))}),C.waitFor(n)}removeMatchingKeysForTargetId(e,t){return this.Nr.Vr(t),C.resolve()}getMatchingKeysForTargetId(e,t){let r=this.Nr.gr(t);return C.resolve(r)}containsKey(e,t){return C.resolve(this.Nr.containsKey(t))}},qy=class{constructor(e,t){this.Br={},this.overlays={},this.kr=new Us(0),this.qr=!1,this.qr=!0,this.referenceDelegate=e(this),this.Qr=new jy(this),this.indexManager=new Ny,this.remoteDocumentCache=function(r){return new Fy(r)}(r=>this.referenceDelegate.Kr(r)),this.serializer=new Ay(t),this.$r=new xy(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.qr=!1,Promise.resolve()}get started(){return this.qr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new My,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.Br[e.toKey()];return r||(r=new Uy(t,this.referenceDelegate),this.Br[e.toKey()]=r),r}getTargetCache(){return this.Qr}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.$r}runTransaction(e,t,r){L("MemoryPersistence","Starting transaction:",e);let i=new By(this.kr.next());return this.referenceDelegate.Ur(),r(i).next(n=>this.referenceDelegate.Wr(i).next(()=>n)).toPromise().then(n=>(i.raiseOnCommittedEvent(),n))}Gr(e,t){return C.or(Object.values(this.Br).map(r=>()=>r.containsKey(e,t)))}},By=class extends Em{constructor(e){super(),this.currentSequenceNumber=e}},zy=class Id{constructor(t){this.persistence=t,this.zr=new ra,this.jr=null}static Hr(t){return new Id(t)}get Jr(){if(this.jr)return this.jr;throw U()}addReference(t,r,i){return this.zr.addReference(i,r),this.Jr.delete(i.toString()),C.resolve()}removeReference(t,r,i){return this.zr.removeReference(i,r),this.Jr.add(i.toString()),C.resolve()}markPotentiallyOrphaned(t,r){return this.Jr.add(r.toString()),C.resolve()}removeTarget(t,r){this.zr.Vr(r.targetId).forEach(n=>this.Jr.add(n.toString()));let i=this.persistence.getTargetCache();return i.getMatchingKeysForTargetId(t,r.targetId).next(n=>{n.forEach(a=>this.Jr.add(a.toString()))}).next(()=>i.removeTargetData(t,r))}Ur(){this.jr=new Set}Wr(t){let r=this.persistence.getRemoteDocumentCache().newChangeBuffer();return C.forEach(this.Jr,i=>{let n=M.fromPath(i);return this.Yr(t,n).next(a=>{a||r.removeEntry(n,q.min())})}).next(()=>(this.jr=null,r.apply(t)))}updateLimboDocument(t,r){return this.Yr(t,r).next(i=>{i?this.Jr.delete(r.toString()):this.Jr.add(r.toString())})}Kr(t){return 0}Yr(t,r){return C.or([()=>C.resolve(this.zr.containsKey(r)),()=>this.persistence.getTargetCache().containsKey(t,r),()=>this.persistence.Gr(t,r)])}},$y=class Ed{constructor(t,r,i,n){this.targetId=t,this.fromCache=r,this.qi=i,this.Qi=n}static Ki(t,r){let i=z(),n=z();for(let a of r.docChanges)switch(a.type){case 0:i=i.add(a.doc.key);break;case 1:n=n.add(a.doc.key)}return new Ed(t,r.fromCache,i,n)}},Ky=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}},Gy=class{constructor(){this.$i=!1,this.Ui=!1,this.Wi=100,this.Gi=function(){return _f()?8:Tm(Ie())>0?6:4}()}initialize(e,t){this.zi=e,this.indexManager=t,this.$i=!0}getDocumentsMatchingQuery(e,t,r,i){let n={result:null};return this.ji(e,t).next(a=>{n.result=a}).next(()=>{if(!n.result)return this.Hi(e,t,i,r).next(a=>{n.result=a})}).next(()=>{if(n.result)return;let a=new Ky;return this.Ji(e,t,a).next(o=>{if(n.result=o,this.Ui)return this.Yi(e,t,a,o.size)})}).next(()=>n.result)}Yi(e,t,r,i){return r.documentReadCount<this.Wi?(Mr()<=Fe.DEBUG&&L("QueryEngine","SDK will not create cache indexes for query:",$t(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wi,"documents"),C.resolve()):(Mr()<=Fe.DEBUG&&L("QueryEngine","Query:",$t(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.Gi*i?(Mr()<=Fe.DEBUG&&L("QueryEngine","The SDK decides to create cache indexes for query:",$t(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Ge(t))):C.resolve())}ji(e,t){if(nh(t))return C.resolve(null);let r=Ge(t);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=Ws(t,null,"F"),r=Ge(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(n=>{let a=z(...n);return this.zi.getDocuments(e,a).next(o=>this.indexManager.getMinOffset(e,r).next(u=>{let c=this.Zi(t,o);return this.Xi(t,c,a,u.readTime)?this.ji(e,Ws(t,null,"F")):this.es(e,c,t,u)}))})))}Hi(e,t,r,i){return nh(t)||i.isEqual(q.min())?C.resolve(null):this.zi.getDocuments(e,r).next(n=>{let a=this.Zi(t,n);return this.Xi(t,a,r,i)?C.resolve(null):(Mr()<=Fe.DEBUG&&L("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),$t(t)),this.es(e,a,t,vm(i,-1)).next(o=>o))})}Zi(e,t){let r=new ke(oh(e));return t.forEach((i,n)=>{ln(e,n)&&(r=r.add(n))}),r}Xi(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let n=e.limitType==="F"?t.last():t.first();return!!n&&(n.hasPendingWrites||n.version.compareTo(i)>0)}Ji(e,t,r){return Mr()<=Fe.DEBUG&&L("QueryEngine","Using full collection scan to execute query:",$t(t)),this.zi.getDocumentsMatchingQuery(e,t,Ur.min(),r)}es(e,t,r,i){return this.zi.getDocumentsMatchingQuery(e,r,i).next(n=>(t.forEach(a=>{n=n.insert(a.key,a)}),n))}},Hy=class{constructor(e,t,r,i){this.persistence=e,this.ts=t,this.serializer=i,this.ns=new se(K),this.rs=new Kt(n=>$s(n),Ks),this.ss=new Map,this.os=e.getRemoteDocumentCache(),this.Qr=e.getTargetCache(),this.$r=e.getBundleCache(),this._s(r)}_s(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Ly(this.os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.os.setIndexManager(this.indexManager),this.ts.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.ns))}};function Wy(e,t,r,i){return new Hy(e,t,r,i)}async function $h(e,t){let r=V(e);return await r.persistence.runTransaction("Handle user change","readonly",i=>{let n;return r.mutationQueue.getAllMutationBatches(i).next(a=>(n=a,r._s(t),r.mutationQueue.getAllMutationBatches(i))).next(a=>{let o=[],u=[],c=z();for(let d of n){o.push(d.batchId);for(let p of d.mutations)c=c.add(p.key)}for(let d of a){u.push(d.batchId);for(let p of d.mutations)c=c.add(p.key)}return r.localDocuments.getDocuments(i,c).next(d=>({us:d,removedBatchIds:o,addedBatchIds:u}))})})}function Qy(e,t){let r=V(e);return r.persistence.runTransaction("Acknowledge batch","readwrite-primary",i=>{let n=t.batch.keys(),a=r.os.newChangeBuffer({trackRemovals:!0});return function(o,u,c,d){let p=c.batch,I=p.keys(),b=C.resolve();return I.forEach(D=>{b=b.next(()=>d.getEntry(u,D)).next(A=>{let N=c.docVersions.get(D);H(N!==null),A.version.compareTo(N)<0&&(p.applyToRemoteDocument(A,c),A.isValidDocument()&&(A.setReadTime(c.commitVersion),d.addEntry(A)))})}),b.next(()=>o.mutationQueue.removeMutationBatch(u,p))}(r,i,t,a).next(()=>a.apply(i)).next(()=>r.mutationQueue.performConsistencyCheck(i)).next(()=>r.documentOverlayCache.removeOverlaysForBatchId(i,n,t.batch.batchId)).next(()=>r.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(i,function(o){let u=z();for(let c=0;c<o.mutationResults.length;++c)o.mutationResults[c].transformResults.length>0&&(u=u.add(o.batch.mutations[c].key));return u}(t))).next(()=>r.localDocuments.getDocuments(i,n))})}function Kh(e){let t=V(e);return t.persistence.runTransaction("Get last remote snapshot version","readonly",r=>t.Qr.getLastRemoteSnapshotVersion(r))}function Xy(e,t){let r=V(e),i=t.snapshotVersion,n=r.ns;return r.persistence.runTransaction("Apply remote event","readwrite-primary",a=>{let o=r.os.newChangeBuffer({trackRemovals:!0});n=r.ns;let u=[];t.targetChanges.forEach((p,I)=>{let b=n.get(I);if(!b)return;u.push(r.Qr.removeMatchingKeys(a,p.removedDocuments,I).next(()=>r.Qr.addMatchingKeys(a,p.addedDocuments,I)));let D=b.withSequenceNumber(a.currentSequenceNumber);t.targetMismatches.get(I)!==null?D=D.withResumeToken(Re.EMPTY_BYTE_STRING,q.min()).withLastLimboFreeSnapshotVersion(q.min()):p.resumeToken.approximateByteSize()>0&&(D=D.withResumeToken(p.resumeToken,i)),n=n.insert(I,D),function(A,N,P){return A.resumeToken.approximateByteSize()===0||N.snapshotVersion.toMicroseconds()-A.snapshotVersion.toMicroseconds()>=3e8?!0:P.addedDocuments.size+P.modifiedDocuments.size+P.removedDocuments.size>0}(b,D,p)&&u.push(r.Qr.updateTargetData(a,D))});let c=st(),d=z();if(t.documentUpdates.forEach(p=>{t.resolvedLimboDocuments.has(p)&&u.push(r.persistence.referenceDelegate.updateLimboDocument(a,p))}),u.push(Jy(a,o,t.documentUpdates).next(p=>{c=p.cs,d=p.ls})),!i.isEqual(q.min())){let p=r.Qr.getLastRemoteSnapshotVersion(a).next(I=>r.Qr.setTargetsMetadata(a,a.currentSequenceNumber,i));u.push(p)}return C.waitFor(u).next(()=>o.apply(a)).next(()=>r.localDocuments.getLocalViewOfDocuments(a,c,d)).next(()=>c)}).then(a=>(r.ns=n,a))}function Jy(e,t,r){let i=z(),n=z();return r.forEach(a=>i=i.add(a)),t.getEntries(e,i).next(a=>{let o=st();return r.forEach((u,c)=>{let d=a.get(u);c.isFoundDocument()!==d.isFoundDocument()&&(n=n.add(u)),c.isNoDocument()&&c.version.isEqual(q.min())?(t.removeEntry(u,c.readTime),o=o.insert(u,c)):!d.isValidDocument()||c.version.compareTo(d.version)>0||c.version.compareTo(d.version)===0&&d.hasPendingWrites?(t.addEntry(c),o=o.insert(u,c)):L("LocalStore","Ignoring outdated watch update for ",u,". Current version:",d.version," Watch version:",c.version)}),{cs:o,ls:n}})}function Yy(e,t){let r=V(e);return r.persistence.runTransaction("Get next mutation batch","readonly",i=>(t===void 0&&(t=-1),r.mutationQueue.getNextMutationBatchAfterBatchId(i,t)))}function Zy(e,t){let r=V(e);return r.persistence.runTransaction("Allocate target","readwrite",i=>{let n;return r.Qr.getTargetData(i,t).next(a=>a?(n=a,C.resolve(n)):r.Qr.allocateTargetId(i).next(o=>(n=new ea(t,o,"TargetPurposeListen",i.currentSequenceNumber),r.Qr.addTargetData(i,n).next(()=>n))))}).then(i=>{let n=r.ns.get(i.targetId);return(n===null||i.snapshotVersion.compareTo(n.snapshotVersion)>0)&&(r.ns=r.ns.insert(i.targetId,i),r.rs.set(t,i.targetId)),i})}async function ia(e,t,r){let i=V(e),n=i.ns.get(t),a=r?"readwrite":"readwrite-primary";try{r||await i.persistence.runTransaction("Release target",a,o=>i.persistence.referenceDelegate.removeTarget(o,n))}catch(o){if(!Vr(o))throw o;L("LocalStore",`Failed to update sequence numbers for target ${t}: ${o}`)}i.ns=i.ns.remove(t),i.rs.delete(n.target)}function Gh(e,t,r){let i=V(e),n=q.min(),a=z();return i.persistence.runTransaction("Execute query","readwrite",o=>function(u,c,d){let p=V(u),I=p.rs.get(d);return I!==void 0?C.resolve(p.ns.get(I)):p.Qr.getTargetData(c,d)}(i,o,Ge(t)).next(u=>{if(u)return n=u.lastLimboFreeSnapshotVersion,i.Qr.getMatchingKeysForTargetId(o,u.targetId).next(c=>{a=c})}).next(()=>i.ts.getDocumentsMatchingQuery(o,t,r?n:q.min(),r?a:z())).next(u=>(ev(i,Bm(t),u),{documents:u,hs:a})))}function ev(e,t,r){let i=e.ss.get(t)||q.min();r.forEach((n,a)=>{a.readTime.compareTo(i)>0&&(i=a.readTime)}),e.ss.set(t,i)}var Hh=class{constructor(){this.activeTargetIds=Wm()}As(e){this.activeTargetIds=this.activeTargetIds.add(e)}Rs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}ds(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},tv=class{constructor(){this.no=new Hh,this.ro={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e){return this.no.As(e),this.ro[e]||"not-current"}updateQueryState(e,t,r){this.ro[e]=t}removeLocalQueryTarget(e){this.no.Rs(e)}isLocalQueryTarget(e){return this.no.activeTargetIds.has(e)}clearQueryState(e){delete this.ro[e]}getAllActiveQueryTargets(){return this.no.activeTargetIds}isActiveQueryTarget(e){return this.no.activeTargetIds.has(e)}start(){return this.no=new Hh,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}},rv=class{io(e){}shutdown(){}},Wh=class{constructor(){this.so=()=>this.oo(),this._o=()=>this.ao(),this.uo=[],this.co()}io(e){this.uo.push(e)}shutdown(){window.removeEventListener("online",this.so),window.removeEventListener("offline",this._o)}co(){window.addEventListener("online",this.so),window.addEventListener("offline",this._o)}oo(){L("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(let e of this.uo)e(0)}ao(){L("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(let e of this.uo)e(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}},yn=null;function na(){return yn===null?yn=function(){return 268435456+Math.round(2147483648*Math.random())}():yn++,"0x"+yn.toString(16)}var iv={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},nv=class{constructor(e){this.lo=e.lo,this.ho=e.ho}Po(e){this.Io=e}To(e){this.Eo=e}Ao(e){this.Ro=e}onMessage(e){this.Vo=e}close(){this.ho()}send(e){this.lo(e)}mo(){this.Io()}fo(){this.Eo()}po(e){this.Ro(e)}yo(e){this.Vo(e)}},ye="WebChannelConnection",sv=class extends class{constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.wo=t+"://"+e.host,this.So=`projects/${r}/databases/${i}`,this.bo=this.databaseId.database==="(default)"?`project_id=${r}`:`project_id=${r}&database_id=${i}`}get Do(){return!1}Co(e,t,r,i,n){let a=na(),o=this.vo(e,t.toUriEncodedString());L("RestConnection",`Sending RPC '${e}' ${a}:`,o,r);let u={"google-cloud-resource-prefix":this.So,"x-goog-request-params":this.bo};return this.Fo(u,i,n),this.Mo(e,o,u,r).then(c=>(L("RestConnection",`Received RPC '${e}' ${a}: `,c),c),c=>{throw jt("RestConnection",`RPC '${e}' ${a} failed with error: `,c,"url: ",o,"request:",r),c})}xo(e,t,r,i,n,a){return this.Co(e,t,r,i,n)}Fo(e,t,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Vt}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((i,n)=>e[n]=i),r&&r.headers.forEach((i,n)=>e[n]=i)}vo(e,t){let r=iv[e];return`${this.wo}/v1/${t}:${r}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Mo(e,t,r,i){let n=na();return new Promise((a,o)=>{let u=new Au;u.setWithCredentials(!0),u.listenOnce(Nu.COMPLETE,()=>{try{switch(u.getLastErrorCode()){case Zi.NO_ERROR:let d=u.getResponseJson();L(ye,`XHR for RPC '${e}' ${n} received:`,JSON.stringify(d)),a(d);break;case Zi.TIMEOUT:L(ye,`RPC '${e}' ${n} timed out`),o(new O(k.DEADLINE_EXCEEDED,"Request time out"));break;case Zi.HTTP_ERROR:let p=u.getStatus();if(L(ye,`RPC '${e}' ${n} failed with status:`,p,"response text:",u.getResponseText()),p>0){let I=u.getResponseJson();Array.isArray(I)&&(I=I[0]);let b=I?.error;if(b&&b.status&&b.message){let D=function(A){let N=A.toLowerCase().replace(/_/g,"-");return Object.values(k).indexOf(N)>=0?N:k.UNKNOWN}(b.status);o(new O(D,b.message))}else o(new O(k.UNKNOWN,"Server responded with status "+u.getStatus()))}else o(new O(k.UNAVAILABLE,"Connection failed."));break;default:U()}}finally{L(ye,`RPC '${e}' ${n} completed.`)}});let c=JSON.stringify(i);L(ye,`RPC '${e}' ${n} sending request:`,i),u.send(t,"POST",c,r,15)})}Oo(e,t,r){let i=na(),n=[this.wo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Pu(),o=Ou(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(u.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(u.xmlHttpFactory=new Ru({})),this.Fo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let d=n.join("");L(ye,`Creating RPC '${e}' stream ${i}: ${d}`,u);let p=a.createWebChannel(d,u),I=!1,b=!1,D=new nv({lo:N=>{b?L(ye,`Not sending because RPC '${e}' stream ${i} is closed:`,N):(I||(L(ye,`Opening RPC '${e}' stream ${i} transport.`),p.open(),I=!0),L(ye,`RPC '${e}' stream ${i} sending:`,N),p.send(N))},ho:()=>p.close()}),A=(N,P,B)=>{N.listen(P,j=>{try{B(j)}catch(F){setTimeout(()=>{throw F},0)}})};return A(p,xr.EventType.OPEN,()=>{b||(L(ye,`RPC '${e}' stream ${i} transport opened.`),D.mo())}),A(p,xr.EventType.CLOSE,()=>{b||(b=!0,L(ye,`RPC '${e}' stream ${i} transport closed`),D.po())}),A(p,xr.EventType.ERROR,N=>{b||(b=!0,jt(ye,`RPC '${e}' stream ${i} transport errored:`,N),D.po(new O(k.UNAVAILABLE,"The operation could not be completed")))}),A(p,xr.EventType.MESSAGE,N=>{var P;if(!b){let B=N.data[0];H(!!B);let j=B,F=j.error||((P=j[0])===null||P===void 0?void 0:P.error);if(F){L(ye,`RPC '${e}' stream ${i} received error:`,F);let W=F.status,ie=function(w){let g=ae[w];if(g!==void 0)return Sh(g)}(W),X=F.message;ie===void 0&&(ie=k.INTERNAL,X="Unknown error status: "+W+" with message "+F.message),b=!0,D.po(new O(ie,X)),p.close()}else L(ye,`RPC '${e}' stream ${i} received:`,B),D.yo(B)}}),A(o,Du.STAT_EVENT,N=>{N.stat===xs.PROXY?L(ye,`RPC '${e}' stream ${i} detected buffering proxy`):N.stat===xs.NOPROXY&&L(ye,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{D.fo()},0),D}};function sa(){return typeof document<"u"?document:null}function vn(e){return new py(e,!0)}var aa=class{constructor(e,t,r=1e3,i=1.5,n=6e4){this.oi=e,this.timerId=t,this.No=r,this.Lo=i,this.Bo=n,this.ko=0,this.qo=null,this.Qo=Date.now(),this.reset()}reset(){this.ko=0}Ko(){this.ko=this.Bo}$o(e){this.cancel();let t=Math.floor(this.ko+this.Uo()),r=Math.max(0,Date.now()-this.Qo),i=Math.max(0,t-r);i>0&&L("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.qo=this.oi.enqueueAfterDelay(this.timerId,i,()=>(this.Qo=Date.now(),e())),this.ko*=this.Lo,this.ko<this.No&&(this.ko=this.No),this.ko>this.Bo&&(this.ko=this.Bo)}Wo(){this.qo!==null&&(this.qo.skipDelay(),this.qo=null)}cancel(){this.qo!==null&&(this.qo.cancel(),this.qo=null)}Uo(){return(Math.random()-.5)*this.ko}},Qh=class{constructor(e,t,r,i,n,a,o,u){this.oi=e,this.Go=r,this.zo=i,this.connection=n,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=u,this.state=0,this.jo=0,this.Ho=null,this.Jo=null,this.stream=null,this.Yo=new aa(e,t)}Zo(){return this.state===1||this.state===5||this.Xo()}Xo(){return this.state===2||this.state===3}start(){this.state!==4?this.auth():this.e_()}async stop(){this.Zo()&&await this.close(0)}t_(){this.state=0,this.Yo.reset()}n_(){this.Xo()&&this.Ho===null&&(this.Ho=this.oi.enqueueAfterDelay(this.Go,6e4,()=>this.r_()))}i_(e){this.s_(),this.stream.send(e)}async r_(){if(this.Xo())return this.close(0)}s_(){this.Ho&&(this.Ho.cancel(),this.Ho=null)}o_(){this.Jo&&(this.Jo.cancel(),this.Jo=null)}async close(e,t){this.s_(),this.o_(),this.Yo.cancel(),this.jo++,e!==4?this.Yo.reset():t&&t.code===k.RESOURCE_EXHAUSTED?(rt(t.toString()),rt("Using maximum backoff delay to prevent overloading the backend."),this.Yo.Ko()):t&&t.code===k.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.__(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Ao(t)}__(){}auth(){this.state=1;let e=this.a_(this.jo),t=this.jo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.jo===t&&this.u_(r,i)},r=>{e(()=>{let i=new O(k.UNKNOWN,"Fetching auth token failed: "+r.message);return this.c_(i)})})}u_(e,t){let r=this.a_(this.jo);this.stream=this.l_(e,t),this.stream.Po(()=>{r(()=>this.listener.Po())}),this.stream.To(()=>{r(()=>(this.state=2,this.Jo=this.oi.enqueueAfterDelay(this.zo,1e4,()=>(this.Xo()&&(this.state=3),Promise.resolve())),this.listener.To()))}),this.stream.Ao(i=>{r(()=>this.c_(i))}),this.stream.onMessage(i=>{r(()=>this.onMessage(i))})}e_(){this.state=5,this.Yo.$o(async()=>{this.state=0,this.start()})}c_(e){return L("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}a_(e){return t=>{this.oi.enqueueAndForget(()=>this.jo===e?t():(L("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},av=class extends Qh{constructor(e,t,r,i,n,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=n}l_(e,t){return this.connection.Oo("Listen",e,t)}onMessage(e){this.Yo.reset();let t=vy(this.serializer,e),r=function(i){if(!("targetChange"in i))return q.min();let n=i.targetChange;return n.targetIds&&n.targetIds.length?q.min():n.readTime?Ne(n.readTime):q.min()}(e);return this.listener.h_(t,r)}P_(e){let t={};t.database=Zs(this.serializer),t.addTarget=function(i,n){let a,o=n.target;if(a=Gs(o)?{documents:_y(i,o)}:{query:Iy(i,o)._t},a.targetId=n.targetId,n.resumeToken.approximateByteSize()>0){a.resumeToken=Lh(i,n.resumeToken);let u=Xs(i,n.expectedCount);u!==null&&(a.expectedCount=u)}else if(n.snapshotVersion.compareTo(q.min())>0){a.readTime=gn(i,n.snapshotVersion.toTimestamp());let u=Xs(i,n.expectedCount);u!==null&&(a.expectedCount=u)}return a}(this.serializer,e);let r=Ty(this.serializer,e);r&&(t.labels=r),this.i_(t)}I_(e){let t={};t.database=Zs(this.serializer),t.removeTarget=e,this.i_(t)}},ov=class extends Qh{constructor(e,t,r,i,n,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=n,this.T_=!1}get E_(){return this.T_}start(){this.T_=!1,this.lastStreamToken=void 0,super.start()}__(){this.T_&&this.d_([])}l_(e,t){return this.connection.Oo("Write",e,t)}onMessage(e){if(H(!!e.streamToken),this.lastStreamToken=e.streamToken,this.T_){this.Yo.reset();let t=wy(e.writeResults,e.commitTime),r=Ne(e.commitTime);return this.listener.A_(r,t)}return H(!e.writeResults||e.writeResults.length===0),this.T_=!0,this.listener.R_()}V_(){let e={};e.database=Zs(this.serializer),this.i_(e)}d_(e){let t={streamToken:this.lastStreamToken,writes:e.map(r=>Vh(this.serializer,r))};this.i_(t)}},lv=class extends class{}{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.m_=!1}f_(){if(this.m_)throw new O(k.FAILED_PRECONDITION,"The client has already been terminated.")}Co(e,t,r,i){return this.f_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([n,a])=>this.connection.Co(e,Ys(t,r),i,n,a)).catch(n=>{throw n.name==="FirebaseError"?(n.code===k.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),n):new O(k.UNKNOWN,n.toString())})}xo(e,t,r,i,n){return this.f_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,o])=>this.connection.xo(e,Ys(t,r),i,a,o,n)).catch(a=>{throw a.name==="FirebaseError"?(a.code===k.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new O(k.UNKNOWN,a.toString())})}terminate(){this.m_=!0,this.connection.terminate()}},uv=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.g_=0,this.p_=null,this.y_=!0}w_(){this.g_===0&&(this.S_("Unknown"),this.p_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.p_=null,this.b_("Backend didn't respond within 10 seconds."),this.S_("Offline"),Promise.resolve())))}D_(e){this.state==="Online"?this.S_("Unknown"):(this.g_++,this.g_>=1&&(this.C_(),this.b_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.S_("Offline")))}set(e){this.C_(),this.g_=0,e==="Online"&&(this.y_=!1),this.S_(e)}S_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}b_(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.y_?(rt(t),this.y_=!1):L("OnlineStateTracker",t)}C_(){this.p_!==null&&(this.p_.cancel(),this.p_=null)}},hv=class{constructor(e,t,r,i,n){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.v_=[],this.F_=new Map,this.M_=new Set,this.x_=[],this.O_=n,this.O_.io(a=>{r.enqueueAndForget(async()=>{Dt(this)&&(L("RemoteStore","Restarting streams for network reachability change."),await async function(o){let u=V(o);u.M_.add(4),await ri(u),u.N_.set("Unknown"),u.M_.delete(4),await wn(u)}(this))})}),this.N_=new uv(r,i)}};async function wn(e){if(Dt(e))for(let t of e.x_)await t(!0)}async function ri(e){for(let t of e.x_)await t(!1)}function Xh(e,t){let r=V(e);r.F_.has(t.targetId)||(r.F_.set(t.targetId,t),ha(r)?ua(r):Wt(r).Xo()&&la(r,t))}function oa(e,t){let r=V(e),i=Wt(r);r.F_.delete(t),i.Xo()&&Jh(r,t),r.F_.size===0&&(i.Xo()?i.n_():Dt(r)&&r.N_.set("Unknown"))}function la(e,t){if(e.L_.xe(t.targetId),t.resumeToken.approximateByteSize()>0||t.snapshotVersion.compareTo(q.min())>0){let r=e.remoteSyncer.getRemoteKeysForTarget(t.targetId).size;t=t.withExpectedCount(r)}Wt(e).P_(t)}function Jh(e,t){e.L_.xe(t),Wt(e).I_(t)}function ua(e){e.L_=new hy({getRemoteKeysForTarget:t=>e.remoteSyncer.getRemoteKeysForTarget(t),ot:t=>e.F_.get(t)||null,tt:()=>e.datastore.serializer.databaseId}),Wt(e).start(),e.N_.w_()}function ha(e){return Dt(e)&&!Wt(e).Zo()&&e.F_.size>0}function Dt(e){return V(e).M_.size===0}function Yh(e){e.L_=void 0}async function cv(e){e.N_.set("Online")}async function dv(e){e.F_.forEach((t,r)=>{la(e,t)})}async function fv(e,t){Yh(e),ha(e)?(e.N_.D_(t),ua(e)):e.N_.set("Unknown")}async function pv(e,t,r){if(e.N_.set("Online"),t instanceof Nh&&t.state===2&&t.cause)try{await async function(i,n){let a=n.cause;for(let o of n.targetIds)i.F_.has(o)&&(await i.remoteSyncer.rejectListen(o,a),i.F_.delete(o),i.L_.removeTarget(o))}(e,t)}catch(i){L("RemoteStore","Failed to remove targets %s: %s ",t.targetIds.join(","),i),await _n(e,i)}else if(t instanceof pn?e.L_.Ke(t):t instanceof Rh?e.L_.He(t):e.L_.We(t),!r.isEqual(q.min()))try{let i=await Kh(e.localStore);r.compareTo(i)>=0&&await function(n,a){let o=n.L_.rt(a);return o.targetChanges.forEach((u,c)=>{if(u.resumeToken.approximateByteSize()>0){let d=n.F_.get(c);d&&n.F_.set(c,d.withResumeToken(u.resumeToken,a))}}),o.targetMismatches.forEach((u,c)=>{let d=n.F_.get(u);if(!d)return;n.F_.set(u,d.withResumeToken(Re.EMPTY_BYTE_STRING,d.snapshotVersion)),Jh(n,u);let p=new ea(d.target,u,c,d.sequenceNumber);la(n,p)}),n.remoteSyncer.applyRemoteEvent(o)}(e,r)}catch(i){L("RemoteStore","Failed to raise snapshot:",i),await _n(e,i)}}async function _n(e,t,r){if(!Vr(t))throw t;e.M_.add(1),await ri(e),e.N_.set("Offline"),r||(r=()=>Kh(e.localStore)),e.asyncQueue.enqueueRetryable(async()=>{L("RemoteStore","Retrying IndexedDB access"),await r(),e.M_.delete(1),await wn(e)})}function Zh(e,t){return t().catch(r=>_n(e,r,t))}async function In(e){let t=V(e),r=vt(t),i=t.v_.length>0?t.v_[t.v_.length-1].batchId:-1;for(;gv(t);)try{let n=await Yy(t.localStore,i);if(n===null){t.v_.length===0&&r.n_();break}i=n.batchId,mv(t,n)}catch(n){await _n(t,n)}ec(t)&&tc(t)}function gv(e){return Dt(e)&&e.v_.length<10}function mv(e,t){e.v_.push(t);let r=vt(e);r.Xo()&&r.E_&&r.d_(t.mutations)}function ec(e){return Dt(e)&&!vt(e).Zo()&&e.v_.length>0}function tc(e){vt(e).start()}async function yv(e){vt(e).V_()}async function vv(e){let t=vt(e);for(let r of e.v_)t.d_(r.mutations)}async function wv(e,t,r){let i=e.v_.shift(),n=iy.from(i,t,r);await Zh(e,()=>e.remoteSyncer.applySuccessfulWrite(n)),await In(e)}async function _v(e,t){t&&vt(e).E_&&await async function(r,i){if(function(n){return bh(n)&&n!==k.ABORTED}(i.code)){let n=r.v_.shift();vt(r).t_(),await Zh(r,()=>r.remoteSyncer.rejectFailedWrite(n.batchId,i)),await In(r)}}(e,t),ec(e)&&tc(e)}async function rc(e,t){let r=V(e);r.asyncQueue.verifyOperationInProgress(),L("RemoteStore","RemoteStore received new credentials");let i=Dt(r);r.M_.add(3),await ri(r),i&&r.N_.set("Unknown"),await r.remoteSyncer.handleCredentialChange(t),r.M_.delete(3),await wn(r)}async function Iv(e,t){let r=V(e);t?(r.M_.delete(2),await wn(r)):t||(r.M_.add(2),await ri(r),r.N_.set("Unknown"))}function Wt(e){return e.B_||(e.B_=function(t,r,i){let n=V(t);return n.f_(),new av(r,n.connection,n.authCredentials,n.appCheckCredentials,n.serializer,i)}(e.datastore,e.asyncQueue,{Po:cv.bind(null,e),To:dv.bind(null,e),Ao:fv.bind(null,e),h_:pv.bind(null,e)}),e.x_.push(async t=>{t?(e.B_.t_(),ha(e)?ua(e):e.N_.set("Unknown")):(await e.B_.stop(),Yh(e))})),e.B_}function vt(e){return e.k_||(e.k_=function(t,r,i){let n=V(t);return n.f_(),new ov(r,n.connection,n.authCredentials,n.appCheckCredentials,n.serializer,i)}(e.datastore,e.asyncQueue,{Po:()=>Promise.resolve(),To:yv.bind(null,e),Ao:_v.bind(null,e),R_:vv.bind(null,e),A_:wv.bind(null,e)}),e.x_.push(async t=>{t?(e.k_.t_(),await In(e)):(await e.k_.stop(),e.v_.length>0&&(L("RemoteStore",`Stopping write stream with ${e.v_.length} pending writes`),e.v_=[]))})),e.k_}var Ev=class Td{constructor(t,r,i,n,a){this.asyncQueue=t,this.timerId=r,this.targetTimeMs=i,this.op=n,this.removalCallback=a,this.deferred=new ze,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(t,r,i,n,a){let o=Date.now()+i,u=new Td(t,r,o,n,a);return u.start(i),u}start(t){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new O(k.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(t=>this.deferred.resolve(t))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function ca(e,t){if(rt("AsyncQueue",`${t}: ${e}`),Vr(e))return new O(k.UNAVAILABLE,`${t}: ${e}`);throw e}var ic=class Gn{constructor(t){this.comparator=t?(r,i)=>t(r,i)||M.comparator(r.key,i.key):(r,i)=>M.comparator(r.key,i.key),this.keyedMap=Hr(),this.sortedSet=new se(this.comparator)}static emptySet(t){return new Gn(t.comparator)}has(t){return this.keyedMap.get(t)!=null}get(t){return this.keyedMap.get(t)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(t){let r=this.keyedMap.get(t);return r?this.sortedSet.indexOf(r):-1}get size(){return this.sortedSet.size}forEach(t){this.sortedSet.inorderTraversal((r,i)=>(t(r),!1))}add(t){let r=this.delete(t.key);return r.copy(r.keyedMap.insert(t.key,t),r.sortedSet.insert(t,null))}delete(t){let r=this.get(t);return r?this.copy(this.keyedMap.remove(t),this.sortedSet.remove(r)):this}isEqual(t){if(!(t instanceof Gn)||this.size!==t.size)return!1;let r=this.sortedSet.getIterator(),i=t.sortedSet.getIterator();for(;r.hasNext();){let n=r.getNext().key,a=i.getNext().key;if(!n.isEqual(a))return!1}return!0}toString(){let t=[];return this.forEach(r=>{t.push(r.toString())}),t.length===0?"DocumentSet ()":`DocumentSet (
  `+t.join(`  
`)+`
)`}copy(t,r){let i=new Gn;return i.comparator=this.comparator,i.keyedMap=t,i.sortedSet=r,i}},nc=class{constructor(){this.q_=new se(M.comparator)}track(e){let t=e.doc.key,r=this.q_.get(t);r?e.type!==0&&r.type===3?this.q_=this.q_.insert(t,e):e.type===3&&r.type!==1?this.q_=this.q_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.q_=this.q_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.q_=this.q_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.q_=this.q_.remove(t):e.type===1&&r.type===2?this.q_=this.q_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.q_=this.q_.insert(t,{type:2,doc:e.doc}):U():this.q_=this.q_.insert(t,e)}Q_(){let e=[];return this.q_.inorderTraversal((t,r)=>{e.push(r)}),e}},En=class bd{constructor(t,r,i,n,a,o,u,c,d){this.query=t,this.docs=r,this.oldDocs=i,this.docChanges=n,this.mutatedKeys=a,this.fromCache=o,this.syncStateChanged=u,this.excludesMetadataChanges=c,this.hasCachedResults=d}static fromInitialDocuments(t,r,i,n,a){let o=[];return r.forEach(u=>{o.push({type:0,doc:u})}),new bd(t,r,ic.emptySet(r),o,i,n,!0,!1,a)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(t){if(!(this.fromCache===t.fromCache&&this.hasCachedResults===t.hasCachedResults&&this.syncStateChanged===t.syncStateChanged&&this.mutatedKeys.isEqual(t.mutatedKeys)&&on(this.query,t.query)&&this.docs.isEqual(t.docs)&&this.oldDocs.isEqual(t.oldDocs)))return!1;let r=this.docChanges,i=t.docChanges;if(r.length!==i.length)return!1;for(let n=0;n<r.length;n++)if(r[n].type!==i[n].type||!r[n].doc.isEqual(i[n].doc))return!1;return!0}},Tv=class{constructor(){this.K_=void 0,this.U_=[]}W_(){return this.U_.some(e=>e.G_())}},bv=class{constructor(){this.queries=new Kt(e=>ah(e),on),this.onlineState="Unknown",this.z_=new Set}};async function da(e,t){let r=V(e),i=3,n=t.query,a=r.queries.get(n);a?!a.W_()&&t.G_()&&(i=2):(a=new Tv,i=t.G_()?0:1);try{switch(i){case 0:a.K_=await r.onListen(n,!0);break;case 1:a.K_=await r.onListen(n,!1);break;case 2:await r.onFirstRemoteStoreListen(n)}}catch(o){let u=ca(o,`Initialization of query '${$t(t.query)}' failed`);return void t.onError(u)}r.queries.set(n,a),a.U_.push(t),t.j_(r.onlineState),a.K_&&t.H_(a.K_)&&pa(r)}async function fa(e,t){let r=V(e),i=t.query,n=3,a=r.queries.get(i);if(a){let o=a.U_.indexOf(t);o>=0&&(a.U_.splice(o,1),a.U_.length===0?n=t.G_()?0:1:!a.W_()&&t.G_()&&(n=2))}switch(n){case 0:return r.queries.delete(i),r.onUnlisten(i,!0);case 1:return r.queries.delete(i),r.onUnlisten(i,!1);case 2:return r.onLastRemoteStoreUnlisten(i);default:return}}function Sv(e,t){let r=V(e),i=!1;for(let n of t){let a=n.query,o=r.queries.get(a);if(o){for(let u of o.U_)u.H_(n)&&(i=!0);o.K_=n}}i&&pa(r)}function kv(e,t,r){let i=V(e),n=i.queries.get(t);if(n)for(let a of n.U_)a.onError(r);i.queries.delete(t)}function pa(e){e.z_.forEach(t=>{t.next()})}var ga,sc;(sc=ga||(ga={})).J_="default",sc.Cache="cache";var ma=class{constructor(e,t,r){this.query=e,this.Y_=t,this.Z_=!1,this.X_=null,this.onlineState="Unknown",this.options=r||{}}H_(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new En(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Z_?this.ea(e)&&(this.Y_.next(e),t=!0):this.ta(e,this.onlineState)&&(this.na(e),t=!0),this.X_=e,t}onError(e){this.Y_.error(e)}j_(e){this.onlineState=e;let t=!1;return this.X_&&!this.Z_&&this.ta(this.X_,e)&&(this.na(this.X_),t=!0),t}ta(e,t){if(!e.fromCache||!this.G_())return!0;let r=t!=="Offline";return(!this.options.ra||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ea(e){if(e.docChanges.length>0)return!0;let t=this.X_&&this.X_.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}na(e){e=En.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Z_=!0,this.Y_.next(e)}G_(){return this.options.source!==ga.Cache}},ac=class{constructor(e){this.key=e}},oc=class{constructor(e){this.key=e}},Cv=class{constructor(e,t){this.query=e,this.la=t,this.ha=null,this.hasCachedResults=!1,this.current=!1,this.Pa=z(),this.mutatedKeys=z(),this.Ia=oh(e),this.Ta=new ic(this.Ia)}get Ea(){return this.la}da(e,t){let r=t?t.Aa:new nc,i=t?t.Ta:this.Ta,n=t?t.mutatedKeys:this.mutatedKeys,a=i,o=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,c=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((d,p)=>{let I=i.get(d),b=ln(this.query,p)?p:null,D=!!I&&this.mutatedKeys.has(I.key),A=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations),N=!1;I&&b?I.data.isEqual(b.data)?D!==A&&(r.track({type:3,doc:b}),N=!0):this.Ra(I,b)||(r.track({type:2,doc:b}),N=!0,(u&&this.Ia(b,u)>0||c&&this.Ia(b,c)<0)&&(o=!0)):!I&&b?(r.track({type:0,doc:b}),N=!0):I&&!b&&(r.track({type:1,doc:I}),N=!0,(u||c)&&(o=!0)),N&&(b?(a=a.add(b),n=A?n.add(d):n.delete(d)):(a=a.delete(d),n=n.delete(d)))}),this.query.limit!==null)for(;a.size>this.query.limit;){let d=this.query.limitType==="F"?a.last():a.first();a=a.delete(d.key),n=n.delete(d.key),r.track({type:1,doc:d})}return{Ta:a,Aa:r,Xi:o,mutatedKeys:n}}Ra(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let n=this.Ta;this.Ta=e.Ta,this.mutatedKeys=e.mutatedKeys;let a=e.Aa.Q_();a.sort((d,p)=>function(I,b){let D=A=>{switch(A){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return U()}};return D(I)-D(b)}(d.type,p.type)||this.Ia(d.doc,p.doc)),this.Va(r),i=i!=null&&i;let o=t&&!i?this.ma():[],u=this.Pa.size===0&&this.current&&!i?1:0,c=u!==this.ha;return this.ha=u,a.length!==0||c?{snapshot:new En(this.query,e.Ta,n,a,e.mutatedKeys,u===0,c,!1,!!r&&r.resumeToken.approximateByteSize()>0),fa:o}:{fa:o}}j_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ta:this.Ta,Aa:new nc,mutatedKeys:this.mutatedKeys,Xi:!1},!1)):{fa:[]}}ga(e){return!this.la.has(e)&&!!this.Ta.has(e)&&!this.Ta.get(e).hasLocalMutations}Va(e){e&&(e.addedDocuments.forEach(t=>this.la=this.la.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.la=this.la.delete(t)),this.current=e.current)}ma(){if(!this.current)return[];let e=this.Pa;this.Pa=z(),this.Ta.forEach(r=>{this.ga(r.key)&&(this.Pa=this.Pa.add(r.key))});let t=[];return e.forEach(r=>{this.Pa.has(r)||t.push(new oc(r))}),this.Pa.forEach(r=>{e.has(r)||t.push(new ac(r))}),t}pa(e){this.la=e.hs,this.Pa=z();let t=this.da(e.documents);return this.applyChanges(t,!0)}ya(){return En.fromInitialDocuments(this.query,this.Ta,this.mutatedKeys,this.ha===0,this.hasCachedResults)}},Av=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},Rv=class{constructor(e){this.key=e,this.wa=!1}},Nv=class{constructor(e,t,r,i,n,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=n,this.maxConcurrentLimboResolutions=a,this.Sa={},this.ba=new Kt(o=>ah(o),on),this.Da=new Map,this.Ca=new Set,this.va=new se(M.comparator),this.Fa=new Map,this.Ma=new ra,this.xa={},this.Oa=new Map,this.Na=ta.Ln(),this.onlineState="Unknown",this.La=void 0}get isPrimaryClient(){return this.La===!0}};async function Dv(e,t,r=!0){let i=gc(e),n,a=i.ba.get(t);return a?(i.sharedClientState.addLocalQueryTarget(a.targetId),n=a.view.ya()):n=await lc(i,t,r,!0),n}async function Ov(e,t){let r=gc(e);await lc(r,t,!0,!1)}async function lc(e,t,r,i){let n=await Zy(e.localStore,Ge(t)),a=n.targetId,o=r?e.sharedClientState.addLocalQueryTarget(a):"not-current",u;return i&&(u=await Pv(e,t,a,o==="current",n.resumeToken)),e.isPrimaryClient&&r&&Xh(e.remoteStore,n),u}async function Pv(e,t,r,i,n){e.Ba=(I,b,D)=>async function(A,N,P,B){let j=N.view.da(P);j.Xi&&(j=await Gh(A.localStore,N.query,!1).then(({documents:X})=>N.view.da(X,j)));let F=B&&B.targetChanges.get(N.targetId),W=B&&B.targetMismatches.get(N.targetId)!=null,ie=N.view.applyChanges(j,A.isPrimaryClient,F,W);return pc(A,N.targetId,ie.fa),ie.snapshot}(e,I,b,D);let a=await Gh(e.localStore,t,!0),o=new Cv(t,a.hs),u=o.da(a.documents),c=Qs.createSynthesizedTargetChangeForCurrentChange(r,i&&e.onlineState!=="Offline",n),d=o.applyChanges(u,e.isPrimaryClient,c);pc(e,r,d.fa);let p=new Av(t,r,o);return e.ba.set(t,p),e.Da.has(r)?e.Da.get(r).push(t):e.Da.set(r,[t]),d.snapshot}async function Lv(e,t,r){let i=V(e),n=i.ba.get(t),a=i.Da.get(n.targetId);if(a.length>1)return i.Da.set(n.targetId,a.filter(o=>!on(o,t))),void i.ba.delete(t);i.isPrimaryClient?(i.sharedClientState.removeLocalQueryTarget(n.targetId),i.sharedClientState.isActiveQueryTarget(n.targetId)||await ia(i.localStore,n.targetId,!1).then(()=>{i.sharedClientState.clearQueryState(n.targetId),r&&oa(i.remoteStore,n.targetId),ya(i,n.targetId)}).catch(Fr)):(ya(i,n.targetId),await ia(i.localStore,n.targetId,!0))}async function xv(e,t){let r=V(e),i=r.ba.get(t),n=r.Da.get(i.targetId);r.isPrimaryClient&&n.length===1&&(r.sharedClientState.removeLocalQueryTarget(i.targetId),oa(r.remoteStore,i.targetId))}async function Mv(e,t,r){let i=zv(e);try{let n=await function(a,o){let u=V(a),c=Ee.now(),d=o.reduce((b,D)=>b.add(D.key),z()),p,I;return u.persistence.runTransaction("Locally write mutations","readwrite",b=>{let D=st(),A=z();return u.os.getEntries(b,d).next(N=>{D=N,D.forEach((P,B)=>{B.isValidDocument()||(A=A.add(P))})}).next(()=>u.localDocuments.getOverlayedDocuments(b,D)).next(N=>{p=N;let P=[];for(let B of o){let j=ty(B,p.get(B.key).overlayedDocument);j!=null&&P.push(new mt(B.key,j,Wu(j.value.mapValue),me.exists(!0)))}return u.mutationQueue.addMutationBatch(b,c,P,o)}).next(N=>{I=N;let P=N.applyToLocalDocumentSet(p,A);return u.documentOverlayCache.saveOverlays(b,N.batchId,P)})}).then(()=>({batchId:I.batchId,changes:uh(p)}))}(i.localStore,t);i.sharedClientState.addPendingMutation(n.batchId),function(a,o,u){let c=a.xa[a.currentUser.toKey()];c||(c=new se(K)),c=c.insert(o,u),a.xa[a.currentUser.toKey()]=c}(i,n.batchId,r),await ii(i,n.changes),await In(i.remoteStore)}catch(n){let a=ca(n,"Failed to persist write");r.reject(a)}}async function uc(e,t){let r=V(e);try{let i=await Xy(r.localStore,t);t.targetChanges.forEach((n,a)=>{let o=r.Fa.get(a);o&&(H(n.addedDocuments.size+n.modifiedDocuments.size+n.removedDocuments.size<=1),n.addedDocuments.size>0?o.wa=!0:n.modifiedDocuments.size>0?H(o.wa):n.removedDocuments.size>0&&(H(o.wa),o.wa=!1))}),await ii(r,i,t)}catch(i){await Fr(i)}}function hc(e,t,r){let i=V(e);if(i.isPrimaryClient&&r===0||!i.isPrimaryClient&&r===1){let n=[];i.ba.forEach((a,o)=>{let u=o.view.j_(t);u.snapshot&&n.push(u.snapshot)}),function(a,o){let u=V(a);u.onlineState=o;let c=!1;u.queries.forEach((d,p)=>{for(let I of p.U_)I.j_(o)&&(c=!0)}),c&&pa(u)}(i.eventManager,t),n.length&&i.Sa.h_(n),i.onlineState=t,i.isPrimaryClient&&i.sharedClientState.setOnlineState(t)}}async function Uv(e,t,r){let i=V(e);i.sharedClientState.updateQueryState(t,"rejected",r);let n=i.Fa.get(t),a=n&&n.key;if(a){let o=new se(M.comparator);o=o.insert(a,xe.newNoDocument(a,q.min()));let u=z().add(a),c=new Ah(q.min(),new Map,new se(K),o,u);await uc(i,c),i.va=i.va.remove(a),i.Fa.delete(t),va(i)}else await ia(i.localStore,t,!1).then(()=>ya(i,t,r)).catch(Fr)}async function Fv(e,t){let r=V(e),i=t.batch.batchId;try{let n=await Qy(r.localStore,t);dc(r,i,null),cc(r,i),r.sharedClientState.updateMutationState(i,"acknowledged"),await ii(r,n)}catch(n){await Fr(n)}}async function Vv(e,t,r){let i=V(e);try{let n=await function(a,o){let u=V(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",c=>{let d;return u.mutationQueue.lookupMutationBatch(c,o).next(p=>(H(p!==null),d=p.keys(),u.mutationQueue.removeMutationBatch(c,p))).next(()=>u.mutationQueue.performConsistencyCheck(c)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(c,d,o)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(c,d)).next(()=>u.localDocuments.getDocuments(c,d))})}(i.localStore,t);dc(i,t,r),cc(i,t),i.sharedClientState.updateMutationState(t,"rejected",r),await ii(i,n)}catch(n){await Fr(n)}}function cc(e,t){(e.Oa.get(t)||[]).forEach(r=>{r.resolve()}),e.Oa.delete(t)}function dc(e,t,r){let i=V(e),n=i.xa[i.currentUser.toKey()];if(n){let a=n.get(t);a&&(r?a.reject(r):a.resolve(),n=n.remove(t)),i.xa[i.currentUser.toKey()]=n}}function ya(e,t,r=null){e.sharedClientState.removeLocalQueryTarget(t);for(let i of e.Da.get(t))e.ba.delete(i),r&&e.Sa.ka(i,r);e.Da.delete(t),e.isPrimaryClient&&e.Ma.Vr(t).forEach(i=>{e.Ma.containsKey(i)||fc(e,i)})}function fc(e,t){e.Ca.delete(t.path.canonicalString());let r=e.va.get(t);r!==null&&(oa(e.remoteStore,r),e.va=e.va.remove(t),e.Fa.delete(r),va(e))}function pc(e,t,r){for(let i of r)i instanceof ac?(e.Ma.addReference(i.key,t),jv(e,i)):i instanceof oc?(L("SyncEngine","Document no longer in limbo: "+i.key),e.Ma.removeReference(i.key,t),e.Ma.containsKey(i.key)||fc(e,i.key)):U()}function jv(e,t){let r=t.key,i=r.path.canonicalString();e.va.get(r)||e.Ca.has(i)||(L("SyncEngine","New document in limbo: "+r),e.Ca.add(i),va(e))}function va(e){for(;e.Ca.size>0&&e.va.size<e.maxConcurrentLimboResolutions;){let t=e.Ca.values().next().value;e.Ca.delete(t);let r=new M(Z.fromString(t)),i=e.Na.next();e.Fa.set(i,new Rv(r)),e.va=e.va.insert(r,i),Xh(e.remoteStore,new ea(Ge(an(r.path)),i,"TargetPurposeLimboResolution",Us.oe))}}async function ii(e,t,r){let i=V(e),n=[],a=[],o=[];i.ba.isEmpty()||(i.ba.forEach((u,c)=>{o.push(i.Ba(c,t,r).then(d=>{if((d||r)&&i.isPrimaryClient){let p=d&&!d.fromCache;i.sharedClientState.updateQueryState(c.targetId,p?"current":"not-current")}if(d){n.push(d);let p=$y.Ki(c.targetId,d);a.push(p)}}))}),await Promise.all(o),i.Sa.h_(n),await async function(u,c){let d=V(u);try{await d.persistence.runTransaction("notifyLocalViewChanges","readwrite",p=>C.forEach(c,I=>C.forEach(I.qi,b=>d.persistence.referenceDelegate.addReference(p,I.targetId,b)).next(()=>C.forEach(I.Qi,b=>d.persistence.referenceDelegate.removeReference(p,I.targetId,b)))))}catch(p){if(!Vr(p))throw p;L("LocalStore","Failed to update sequence numbers: "+p)}for(let p of c){let I=p.targetId;if(!p.fromCache){let b=d.ns.get(I),D=b.snapshotVersion,A=b.withLastLimboFreeSnapshotVersion(D);d.ns=d.ns.insert(I,A)}}}(i.localStore,a))}async function qv(e,t){let r=V(e);if(!r.currentUser.isEqual(t)){L("SyncEngine","User change. New user:",t.toKey());let i=await $h(r.localStore,t);r.currentUser=t,function(n,a){n.Oa.forEach(o=>{o.forEach(u=>{u.reject(new O(k.CANCELLED,a))})}),n.Oa.clear()}(r,"'waitForPendingWrites' promise is rejected due to a user change."),r.sharedClientState.handleUserChange(t,i.removedBatchIds,i.addedBatchIds),await ii(r,i.us)}}function Bv(e,t){let r=V(e),i=r.Fa.get(t);if(i&&i.wa)return z().add(i.key);{let n=z(),a=r.Da.get(t);if(!a)return n;for(let o of a){let u=r.ba.get(o);n=n.unionWith(u.view.Ea)}return n}}function gc(e){let t=V(e);return t.remoteStore.remoteSyncer.applyRemoteEvent=uc.bind(null,t),t.remoteStore.remoteSyncer.getRemoteKeysForTarget=Bv.bind(null,t),t.remoteStore.remoteSyncer.rejectListen=Uv.bind(null,t),t.Sa.h_=Sv.bind(null,t.eventManager),t.Sa.ka=kv.bind(null,t.eventManager),t}function zv(e){let t=V(e);return t.remoteStore.remoteSyncer.applySuccessfulWrite=Fv.bind(null,t),t.remoteStore.remoteSyncer.rejectFailedWrite=Vv.bind(null,t),t}var mc=class{constructor(){this.synchronizeTabs=!1}async initialize(e){this.serializer=vn(e.databaseInfo.databaseId),this.sharedClientState=this.createSharedClientState(e),this.persistence=this.createPersistence(e),await this.persistence.start(),this.localStore=this.createLocalStore(e),this.gcScheduler=this.createGarbageCollectionScheduler(e,this.localStore),this.indexBackfillerScheduler=this.createIndexBackfillerScheduler(e,this.localStore)}createGarbageCollectionScheduler(e,t){return null}createIndexBackfillerScheduler(e,t){return null}createLocalStore(e){return Wy(this.persistence,new Gy,e.initialUser,this.serializer)}createPersistence(e){return new qy(zy.Hr,this.serializer)}createSharedClientState(e){return new tv}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}},$v=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>hc(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=qv.bind(null,this.syncEngine),await Iv(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new bv}()}createDatastore(e){let t=vn(e.databaseInfo.databaseId),r=function(i){return new sv(i)}(e.databaseInfo);return function(i,n,a,o){return new lv(i,n,a,o)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(t,r,i,n,a){return new hv(t,r,i,n,a)}(this.localStore,this.datastore,e.asyncQueue,t=>hc(this.syncEngine,t,0),function(){return Wh.D()?new Wh:new rv}())}createSyncEngine(e,t){return function(r,i,n,a,o,u,c){let d=new Nv(r,i,n,a,o,u);return c&&(d.La=!0),d}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e;await async function(t){let r=V(t);L("RemoteStore","RemoteStore shutting down."),r.M_.add(5),await ri(r),r.O_.shutdown(),r.N_.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate()}},wa=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.observer.next&&this.Ka(this.observer.next,e)}error(e){this.observer.error?this.Ka(this.observer.error,e):rt("Uncaught Error in snapshot listener:",e.toString())}$a(){this.muted=!0}Ka(e,t){this.muted||setTimeout(()=>{this.muted||e(t)},0)}},Kv=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new O(k.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await async function(r,i){let n=V(r),a={documents:i.map(d=>mn(n.serializer,d))},o=await n.xo("BatchGetDocuments",n.serializer.databaseId,Z.emptyPath(),a,i.length),u=new Map;o.forEach(d=>{let p=yy(n.serializer,d);u.set(p.key.toString(),p)});let c=[];return i.forEach(d=>{let p=u.get(d.toString());H(!!p),c.push(p)}),c}(this.datastore,e);return t.forEach(r=>this.recordVersion(r)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Zr(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,r)=>{let i=M.fromPath(r);this.mutations.push(new Th(i,this.precondition(i)))}),await async function(t,r){let i=V(t),n={writes:r.map(a=>Vh(i.serializer,a))};await i.Co("Commit",i.serializer.databaseId,Z.emptyPath(),n)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw U();t=q.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new O(k.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(q.min())?me.exists(!1):me.updateTime(t):me.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(q.min()))throw new O(k.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return me.updateTime(t)}return me.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}},Gv=class{constructor(e,t,r,i,n){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=n,this.Za=r.maxAttempts,this.Yo=new aa(this.asyncQueue,"transaction_retry")}Xa(){this.Za-=1,this.eu()}eu(){this.Yo.$o(async()=>{let e=new Kv(this.datastore),t=this.tu(e);t&&t.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(i=>{this.nu(i)}))}).catch(r=>{this.nu(r)})})}tu(e){try{let t=this.updateFunction(e);return!jr(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}nu(e){this.Za>0&&this.ru(e)?(this.Za-=1,this.asyncQueue.enqueueAndForget(()=>(this.eu(),Promise.resolve()))):this.deferred.reject(e)}ru(e){if(e.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!bh(t)}return!1}},Hv=class{constructor(e,t,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=ge.UNAUTHENTICATED,this.clientId=Mu.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this.authCredentials.start(r,async n=>{L("FirestoreClient","Received user=",n.uid),await this.authCredentialListener(n),this.user=n}),this.appCheckCredentials.start(r,n=>(L("FirestoreClient","Received new app check token=",n),this.appCheckCredentialListener(n,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}verifyNotTerminated(){if(this.asyncQueue.isShuttingDown)throw new O(k.FAILED_PRECONDITION,"The client has already been terminated.")}terminate(){this.asyncQueue.enterRestrictedMode();let e=new ze;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=ca(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function _a(e,t){e.asyncQueue.verifyOperationInProgress(),L("FirestoreClient","Initializing OfflineComponentProvider");let r=e.configuration;await t.initialize(r);let i=r.initialUser;e.setCredentialChangeListener(async n=>{i.isEqual(n)||(await $h(t.localStore,n),i=n)}),t.persistence.setDatabaseDeletedListener(()=>e.terminate()),e._offlineComponents=t}async function yc(e,t){e.asyncQueue.verifyOperationInProgress();let r=await Qv(e);L("FirestoreClient","Initializing OnlineComponentProvider"),await t.initialize(r,e.configuration),e.setCredentialChangeListener(i=>rc(t.remoteStore,i)),e.setAppCheckTokenChangeListener((i,n)=>rc(t.remoteStore,n)),e._onlineComponents=t}function Wv(e){return e.name==="FirebaseError"?e.code===k.FAILED_PRECONDITION||e.code===k.UNIMPLEMENTED:!(typeof DOMException<"u"&&e instanceof DOMException)||e.code===22||e.code===20||e.code===11}async function Qv(e){if(!e._offlineComponents)if(e._uninitializedComponentsProvider){L("FirestoreClient","Using user provided OfflineComponentProvider");try{await _a(e,e._uninitializedComponentsProvider._offline)}catch(t){let r=t;if(!Wv(r))throw r;jt("Error using user provided cache. Falling back to memory cache: "+r),await _a(e,new mc)}}else L("FirestoreClient","Using default OfflineComponentProvider"),await _a(e,new mc);return e._offlineComponents}async function Ia(e){return e._onlineComponents||(e._uninitializedComponentsProvider?(L("FirestoreClient","Using user provided OnlineComponentProvider"),await yc(e,e._uninitializedComponentsProvider._online)):(L("FirestoreClient","Using default OnlineComponentProvider"),await yc(e,new $v))),e._onlineComponents}function Xv(e){return Ia(e).then(t=>t.syncEngine)}function Jv(e){return Ia(e).then(t=>t.datastore)}async function Tn(e){let t=await Ia(e),r=t.eventManager;return r.onListen=Dv.bind(null,t.syncEngine),r.onUnlisten=Lv.bind(null,t.syncEngine),r.onFirstRemoteStoreListen=Ov.bind(null,t.syncEngine),r.onLastRemoteStoreUnlisten=xv.bind(null,t.syncEngine),r}function Yv(e,t,r={}){let i=new ze;return e.asyncQueue.enqueueAndForget(async()=>function(n,a,o,u,c){let d=new wa({next:I=>{a.enqueueAndForget(()=>fa(n,p));let b=I.docs.has(o);!b&&I.fromCache?c.reject(new O(k.UNAVAILABLE,"Failed to get document because the client is offline.")):b&&I.fromCache&&u&&u.source==="server"?c.reject(new O(k.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):c.resolve(I)},error:I=>c.reject(I)}),p=new ma(an(o.path),d,{includeMetadataChanges:!0,ra:!0});return da(n,p)}(await Tn(e),e.asyncQueue,t,r,i)),i.promise}function Zv(e,t,r={}){let i=new ze;return e.asyncQueue.enqueueAndForget(async()=>function(n,a,o,u,c){let d=new wa({next:I=>{a.enqueueAndForget(()=>fa(n,p)),I.fromCache&&u.source==="server"?c.reject(new O(k.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):c.resolve(I)},error:I=>c.reject(I)}),p=new ma(o,d,{includeMetadataChanges:!0,ra:!0});return da(n,p)}(await Tn(e),e.asyncQueue,t,r,i)),i.promise}function vc(e){let t={};return e.timeoutSeconds!==void 0&&(t.timeoutSeconds=e.timeoutSeconds),t}var wc=new Map;function _c(e,t,r){if(!r)throw new O(k.INVALID_ARGUMENT,`Function ${e}() cannot be called with an empty ${t}.`)}function ew(e,t,r,i){if(t===!0&&i===!0)throw new O(k.INVALID_ARGUMENT,`${e} and ${r} cannot be used together.`)}function Ic(e){if(!M.isDocumentKey(e))throw new O(k.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${e} has ${e.length}.`)}function Ec(e){if(M.isDocumentKey(e))throw new O(k.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${e} has ${e.length}.`)}function bn(e){if(e===void 0)return"undefined";if(e===null)return"null";if(typeof e=="string")return e.length>20&&(e=`${e.substring(0,20)}...`),JSON.stringify(e);if(typeof e=="number"||typeof e=="boolean")return""+e;if(typeof e=="object"){if(e instanceof Array)return"an array";{let t=function(r){return r.constructor?r.constructor.name:null}(e);return t?`a custom ${t} object`:"an object"}}return typeof e=="function"?"a function":U()}function ve(e,t){if("_delegate"in e&&(e=e._delegate),!(e instanceof t)){if(t.name===e.constructor.name)throw new O(k.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let r=bn(e);throw new O(k.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${r}`)}}return e}var Tc=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new O(k.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new O(k.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}ew("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=vc((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new O(k.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new O(k.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new O(k.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(t,r){return t.timeoutSeconds===r.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Sn=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Tc({}),this._settingsFrozen=!1}get app(){if(!this._app)throw new O(k.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!==void 0}_setSettings(e){if(this._settingsFrozen)throw new O(k.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Tc(e),e.credentials!==void 0&&(this._authCredentials=function(t){if(!t)return new lm;switch(t.type){case"firstParty":return new dm(t.sessionIndex||"0",t.iamToken||null,t.authTokenFactory||null);case"provider":return t.client;default:throw new O(k.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask||(this._terminateTask=this._terminate()),this._terminateTask}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(e){let t=wc.get(e);t&&(L("ComponentProvider","Removing Datastore"),wc.delete(e),t.terminate())}(this),Promise.resolve()}};function tw(e,t,r,i={}){var n;let a=(e=ve(e,Sn))._getSettings(),o=`${t}:${r}`;if(a.host!=="firestore.googleapis.com"&&a.host!==o&&jt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),e._setSettings(Object.assign(Object.assign({},a),{host:o,ssl:!1})),i.mockUserToken){let u,c;if(typeof i.mockUserToken=="string")u=i.mockUserToken,c=ge.MOCK_USER;else{u=hl(i.mockUserToken,(n=e._app)===null||n===void 0?void 0:n.options.projectId);let d=i.mockUserToken.sub||i.mockUserToken.user_id;if(!d)throw new O(k.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");c=new ge(d)}e._authCredentials=new um(new xu(u,c))}}var ni=class Sd{constructor(t,r,i){this.converter=r,this._query=i,this.type="query",this.firestore=t}withConverter(t){return new Sd(this.firestore,t,this._query)}},Te=class kd{constructor(t,r,i){this.converter=r,this._key=i,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Qt(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new kd(this.firestore,t,this._key)}},Qt=class Cd extends ni{constructor(t,r,i){super(t,r,an(i)),this._path=i,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let t=this._path.popLast();return t.isEmpty()?null:new Te(this.firestore,null,new M(t))}withConverter(t){return new Cd(this.firestore,t,this._path)}};function kn(e,t,...r){if(e=G(e),_c("collection","path",t),e instanceof Sn){let i=Z.fromString(t,...r);return Ec(i),new Qt(e,null,i)}{if(!(e instanceof Te||e instanceof Qt))throw new O(k.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let i=e._path.child(Z.fromString(t,...r));return Ec(i),new Qt(e.firestore,null,i)}}function Me(e,t,...r){if(e=G(e),arguments.length===1&&(t=Mu.newId()),_c("doc","path",t),e instanceof Sn){let i=Z.fromString(t,...r);return Ic(i),new Te(e,null,new M(i))}{if(!(e instanceof Te||e instanceof Qt))throw new O(k.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let i=e._path.child(Z.fromString(t,...r));return Ic(i),new Te(e.firestore,e instanceof Qt?e.converter:null,new M(i))}}var rw=class{constructor(){this.iu=Promise.resolve(),this.su=[],this.ou=!1,this._u=[],this.au=null,this.uu=!1,this.cu=!1,this.lu=[],this.Yo=new aa(this,"async_queue_retry"),this.hu=()=>{let t=sa();t&&L("AsyncQueue","Visibility state changed to "+t.visibilityState),this.Yo.Wo()};let e=sa();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.hu)}get isShuttingDown(){return this.ou}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.Pu(),this.Iu(e)}enterRestrictedMode(e){if(!this.ou){this.ou=!0,this.cu=e||!1;let t=sa();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.hu)}}enqueue(e){if(this.Pu(),this.ou)return new Promise(()=>{});let t=new ze;return this.Iu(()=>this.ou&&this.cu?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.su.push(e),this.Tu()))}async Tu(){if(this.su.length!==0){try{await this.su[0](),this.su.shift(),this.Yo.reset()}catch(e){if(!Vr(e))throw e;L("AsyncQueue","Operation failed with retryable error: "+e)}this.su.length>0&&this.Yo.$o(()=>this.Tu())}}Iu(e){let t=this.iu.then(()=>(this.uu=!0,e().catch(r=>{this.au=r,this.uu=!1;let i=function(n){let a=n.message||"";return n.stack&&(a=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),a}(r);throw rt("INTERNAL UNHANDLED ERROR: ",i),r}).then(r=>(this.uu=!1,r))));return this.iu=t,t}enqueueAfterDelay(e,t,r){this.Pu(),this.lu.indexOf(e)>-1&&(t=0);let i=Ev.createAndSchedule(this,e,t,r,n=>this.Eu(n));return this._u.push(i),i}Pu(){this.au&&U()}verifyOperationInProgress(){}async du(){let e;do e=this.iu,await e;while(e!==this.iu)}Au(e){for(let t of this._u)if(t.timerId===e)return!0;return!1}Ru(e){return this.du().then(()=>{this._u.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this._u)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.du()})}Vu(e){this.lu.push(e)}Eu(e){let t=this._u.indexOf(e);this._u.splice(t,1)}};function bc(e){return function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let n of r)if(n in i&&typeof i[n]=="function")return!0;return!1}(e,["next","error","complete"])}var Ue=class extends Sn{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=function(){return new rw}(),this._persistenceKey=i?.name||"[DEFAULT]"}_terminate(){return this._firestoreClient||Sc(this),this._firestoreClient.terminate()}};function iw(e,t){let r=typeof e=="object"?e:ws(),i=typeof e=="string"?e:t||"(default)",n=Pi(r,"firestore").getImmediate({identifier:i});if(!n._initialized){let a=ll("firestore");a&&tw(n,...a)}return n}function Xt(e){return e._firestoreClient||Sc(e),e._firestoreClient.verifyNotTerminated(),e._firestoreClient}function Sc(e){var t,r,i;let n=e._freezeSettings(),a=function(o,u,c,d){return new Rm(o,u,c,d.host,d.ssl,d.experimentalForceLongPolling,d.experimentalAutoDetectLongPolling,vc(d.experimentalLongPollingOptions),d.useFetchStreams)}(e._databaseId,((t=e._app)===null||t===void 0?void 0:t.options.appId)||"",e._persistenceKey,n);e._firestoreClient=new Hv(e._authCredentials,e._appCheckCredentials,e._queue,a),!((r=n.localCache)===null||r===void 0)&&r._offlineComponentProvider&&!((i=n.localCache)===null||i===void 0)&&i._onlineComponentProvider&&(e._firestoreClient._uninitializedComponentsProvider={_offlineKind:n.localCache.kind,_offline:n.localCache._offlineComponentProvider,_online:n.localCache._onlineComponentProvider})}var Cn=class io{constructor(t){this._byteString=t}static fromBase64String(t){try{return new io(Re.fromBase64String(t))}catch(r){throw new O(k.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+r)}}static fromUint8Array(t){return new io(Re.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}},Jt=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new O(k.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Le(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}},Ea=class{constructor(e){this._methodName=e}},Ta=class{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new O(k.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new O(k.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return K(this._lat,e._lat)||K(this._long,e._long)}},nw=/^__.*__$/,sw=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new mt(e,this.data,this.fieldMask,t,this.fieldTransforms):new Yr(e,this.data,t,this.fieldTransforms)}},kc=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new mt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Cc(e){switch(e){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw U()}}var aw=class Ad{constructor(t,r,i,n,a,o){this.settings=t,this.databaseId=r,this.serializer=i,this.ignoreUndefinedProperties=n,a===void 0&&this.mu(),this.fieldTransforms=a||[],this.fieldMask=o||[]}get path(){return this.settings.path}get fu(){return this.settings.fu}gu(t){return new Ad(Object.assign(Object.assign({},this.settings),t),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}pu(t){var r;let i=(r=this.path)===null||r===void 0?void 0:r.child(t),n=this.gu({path:i,yu:!1});return n.wu(t),n}Su(t){var r;let i=(r=this.path)===null||r===void 0?void 0:r.child(t),n=this.gu({path:i,yu:!1});return n.mu(),n}bu(t){return this.gu({path:void 0,yu:!0})}Du(t){return Rn(t,this.settings.methodName,this.settings.Cu||!1,this.path,this.settings.vu)}contains(t){return this.fieldMask.find(r=>t.isPrefixOf(r))!==void 0||this.fieldTransforms.find(r=>t.isPrefixOf(r.field))!==void 0}mu(){if(this.path)for(let t=0;t<this.path.length;t++)this.wu(this.path.get(t))}wu(t){if(t.length===0)throw this.Du("Document fields must not be empty");if(Cc(this.fu)&&nw.test(t))throw this.Du('Document fields cannot begin and end with "__"')}},ow=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||vn(e)}Fu(e,t,r,i=!1){return new aw({fu:e,methodName:t,vu:r,path:Le.emptyPath(),yu:!1,Cu:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Yt(e){let t=e._freezeSettings(),r=vn(e._databaseId);return new ow(e._databaseId,!!t.ignoreUndefinedProperties,r)}function An(e,t,r,i,n,a={}){let o=e.Fu(a.merge||a.mergeFields?2:0,t,r,n);ka("Data must be an object, but it was:",o,i);let u=Rc(i,o),c,d;if(a.merge)c=new $e(o.fieldMask),d=o.fieldTransforms;else if(a.mergeFields){let p=[];for(let I of a.mergeFields){let b=Ca(t,I,r);if(!o.contains(b))throw new O(k.INVALID_ARGUMENT,`Field '${b}' is specified in your field mask but missing from your input data.`);Dc(p,b)||p.push(b)}c=new $e(p),d=o.fieldTransforms.filter(I=>c.covers(I.field))}else c=null,d=o.fieldTransforms;return new sw(new De(u),c,d)}var Ac=class Rd extends Ea{_toFieldTransform(t){if(t.fu!==2)throw t.fu===1?t.Du(`${this._methodName}() can only appear at the top level of your update data`):t.Du(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return t.fieldMask.push(t.path),null}isEqual(t){return t instanceof Rd}};function ba(e,t,r,i){let n=e.Fu(1,t,r);ka("Data must be an object, but it was:",n,i);let a=[],o=De.empty();At(i,(c,d)=>{let p=Aa(t,c,r);d=G(d);let I=n.Su(p);if(d instanceof Ac)a.push(p);else{let b=si(d,I);b!=null&&(a.push(p),o.set(p,b))}});let u=new $e(a);return new kc(o,u,n.fieldTransforms)}function Sa(e,t,r,i,n,a){let o=e.Fu(1,t,r),u=[Ca(t,i,r)],c=[n];if(a.length%2!=0)throw new O(k.INVALID_ARGUMENT,`Function ${t}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let b=0;b<a.length;b+=2)u.push(Ca(t,a[b])),c.push(a[b+1]);let d=[],p=De.empty();for(let b=u.length-1;b>=0;--b)if(!Dc(d,u[b])){let D=u[b],A=c[b];A=G(A);let N=o.Su(D);if(A instanceof Ac)d.push(D);else{let P=si(A,N);P!=null&&(d.push(D),p.set(D,P))}}let I=new $e(d);return new kc(p,I,o.fieldTransforms)}function lw(e,t,r,i=!1){return si(r,e.Fu(i?4:3,t))}function si(e,t){if(Nc(e=G(e)))return ka("Unsupported field value:",t,e),Rc(e,t);if(e instanceof Ea)return function(r,i){if(!Cc(i.fu))throw i.Du(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Du(`${r._methodName}() is not currently supported inside arrays`);let n=r._toFieldTransform(i);n&&i.fieldTransforms.push(n)}(e,t),null;if(e===void 0&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),e instanceof Array){if(t.settings.yu&&t.fu!==4)throw t.Du("Nested arrays are not supported");return function(r,i){let n=[],a=0;for(let o of r){let u=si(o,i.bu(a));u==null&&(u={nullValue:"NULL_VALUE"}),n.push(u),a++}return{arrayValue:{values:n}}}(e,t)}return function(r,i){if((r=G(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Qm(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let n=Ee.fromDate(r);return{timestampValue:gn(i.serializer,n)}}if(r instanceof Ee){let n=new Ee(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:gn(i.serializer,n)}}if(r instanceof Ta)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Cn)return{bytesValue:Lh(i.serializer,r._byteString)};if(r instanceof Te){let n=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(n))throw i.Du(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${n.projectId}/${n.database}`);return{referenceValue:Js(r.firestore._databaseId||i.databaseId,r._key.path)}}throw i.Du(`Unsupported field value: ${bn(r)}`)}(e,t)}function Rc(e,t){let r={};return Vu(e)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):At(e,(i,n)=>{let a=si(n,t.pu(i));a!=null&&(r[i]=a)}),{mapValue:{fields:r}}}function Nc(e){return!(typeof e!="object"||e===null||e instanceof Array||e instanceof Date||e instanceof Ee||e instanceof Ta||e instanceof Cn||e instanceof Te||e instanceof Ea)}function ka(e,t,r){if(!Nc(r)||!function(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}(r)){let i=bn(r);throw i==="an object"?t.Du(e+" a custom object"):t.Du(e+" "+i)}}function Ca(e,t,r){if((t=G(t))instanceof Jt)return t._internalPath;if(typeof t=="string")return Aa(e,t);throw Rn("Field path arguments must be of type string or ",e,!1,void 0,r)}var uw=new RegExp("[~\\*/\\[\\]]");function Aa(e,t,r){if(t.search(uw)>=0)throw Rn(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,e,!1,void 0,r);try{return new Jt(...t.split("."))._internalPath}catch{throw Rn(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,e,!1,void 0,r)}}function Rn(e,t,r,i,n){let a=i&&!i.isEmpty(),o=n!==void 0,u=`Function ${t}() called with invalid data`;r&&(u+=" (via `toFirestore()`)"),u+=". ";let c="";return(a||o)&&(c+=" (found",a&&(c+=` in field ${i}`),o&&(c+=` in document ${n}`),c+=")"),new O(k.INVALID_ARGUMENT,u+e+c)}function Dc(e,t){return e.some(r=>r.isEqual(t))}var Nn=class{constructor(e,t,r,i,n){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=n}get id(){return this._key.path.lastSegment()}get ref(){return new Te(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new hw(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Ra("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},hw=class extends Nn{data(){return super.data()}};function Ra(e,t){return typeof t=="string"?Aa(e,t):t instanceof Jt?t._internalPath:t._delegate._internalPath}function Oc(e){if(e.limitType==="L"&&e.explicitOrderBy.length===0)throw new O(k.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Na=class{},cw=class extends Na{};function dw(e,t,...r){let i=[];t instanceof Na&&i.push(t),i=i.concat(r),function(n){let a=n.filter(u=>u instanceof pw).length,o=n.filter(u=>u instanceof Pc).length;if(a>1||a>0&&o>0)throw new O(k.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(i);for(let n of i)e=n._apply(e);return e}var Pc=class Nd extends cw{constructor(t,r,i){super(),this._field=t,this._op=r,this._value=i,this.type="where"}static _create(t,r,i){return new Nd(t,r,i)}_apply(t){let r=this._parse(t);return Mc(t._query,r),new ni(t.firestore,t.converter,Hs(t._query,r))}_parse(t){let r=Yt(t.firestore);return function(i,n,a,o,u,c,d){let p;if(u.isKeyField()){if(c==="array-contains"||c==="array-contains-any")throw new O(k.INVALID_ARGUMENT,`Invalid Query. You can't perform '${c}' queries on documentId().`);if(c==="in"||c==="not-in"){xc(d,c);let I=[];for(let b of d)I.push(Lc(o,i,b));p={arrayValue:{values:I}}}else p=Lc(o,i,d)}else c!=="in"&&c!=="not-in"&&c!=="array-contains-any"||xc(d,c),p=lw(a,n,d,c==="in"||c==="not-in");return le.create(u,c,p)}(t._query,"where",r,t.firestore._databaseId,this._field,this._op,this._value)}};function fw(e,t,r){let i=t,n=Ra("where",e);return Pc._create(n,i,r)}var pw=class Dd extends Na{constructor(t,r){super(),this.type=t,this._queryConstraints=r}static _create(t,r){return new Dd(t,r)}_parse(t){let r=this._queryConstraints.map(i=>i._parse(t)).filter(i=>i.getFilters().length>0);return r.length===1?r[0]:nt.create(r,this._getOperator())}_apply(t){let r=this._parse(t);return r.getFilters().length===0?t:(function(i,n){let a=i,o=n.getFlattenedFilters();for(let u of o)Mc(a,u),a=Hs(a,u)}(t._query,r),new ni(t.firestore,t.converter,Hs(t._query,r)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function Lc(e,t,r){if(typeof(r=G(r))=="string"){if(r==="")throw new O(k.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!sh(t)&&r.indexOf("/")!==-1)throw new O(k.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${r}' contains a '/' character.`);let i=t.path.child(Z.fromString(r));if(!M.isDocumentKey(i))throw new O(k.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${i}' is not because it has an odd number of segments (${i.length}).`);return $u(e,new M(i))}if(r instanceof Te)return $u(e,r._key);throw new O(k.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${bn(r)}.`)}function xc(e,t){if(!Array.isArray(e)||e.length===0)throw new O(k.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${t.toString()}' filters.`)}function Mc(e,t){let r=function(i,n){for(let a of i)for(let o of a.getFlattenedFilters())if(n.indexOf(o.op)>=0)return o.op;return null}(e.filters,function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(t.op));if(r!==null)throw r===t.op?new O(k.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${t.op.toString()}' filter.`):new O(k.INVALID_ARGUMENT,`Invalid query. You cannot use '${t.op.toString()}' filters with '${r.toString()}' filters.`)}var Uc=class{convertValue(e,t="none"){switch(Rt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return te(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(gt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 10:return this.convertObject(e.mapValue,t);default:throw U()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return At(e,(i,n)=>{r[i]=this.convertValue(n,t)}),r}convertGeoPoint(e){return new Ta(te(e.latitude),te(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Vs(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Br(e));default:return null}}convertTimestamp(e){let t=it(e);return new Ee(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Z.fromString(e);H(Bh(r));let i=new Bu(r.get(1),r.get(3)),n=new M(r.popFirst(5));return i.isEqual(t)||rt(`Document ${n} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),n}};function Dn(e,t,r){let i;return i=e?r&&(r.merge||r.mergeFields)?e.toFirestore(t,r):e.toFirestore(t):t,i}var gw=class extends Uc{constructor(e){super(),this.firestore=e}convertBytes(e){return new Cn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Te(this.firestore,null,t)}},Zt=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Da=class extends Nn{constructor(e,t,r,i,n,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=n}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new On(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Ra("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}},On=class extends Da{data(e={}){return super.data(e)}},Fc=class{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Zt(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new On(this._firestore,this._userDataWriter,r.key,r,new Zt(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new O(k.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(r,i){if(r._snapshot.oldDocs.isEmpty()){let n=0;return r._snapshot.docChanges.map(a=>{let o=new On(r._firestore,r._userDataWriter,a.doc.key,a.doc,new Zt(r._snapshot.mutatedKeys.has(a.doc.key),r._snapshot.fromCache),r.query.converter);return a.doc,{type:"added",doc:o,oldIndex:-1,newIndex:n++}})}{let n=r._snapshot.oldDocs;return r._snapshot.docChanges.filter(a=>i||a.type!==3).map(a=>{let o=new On(r._firestore,r._userDataWriter,a.doc.key,a.doc,new Zt(r._snapshot.mutatedKeys.has(a.doc.key),r._snapshot.fromCache),r.query.converter),u=-1,c=-1;return a.type!==0&&(u=n.indexOf(a.doc.key),n=n.delete(a.doc.key)),a.type!==1&&(n=n.add(a.doc),c=n.indexOf(a.doc.key)),{type:mw(a.type),doc:o,oldIndex:u,newIndex:c}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}};function mw(e){switch(e){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return U()}}function yw(e){e=ve(e,Te);let t=ve(e.firestore,Ue);return Yv(Xt(t),e._key).then(r=>jc(t,e,r))}var Pn=class extends Uc{constructor(e){super(),this.firestore=e}convertBytes(e){return new Cn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Te(this.firestore,null,t)}};function vw(e){e=ve(e,ni);let t=ve(e.firestore,Ue),r=Xt(t),i=new Pn(t);return Oc(e._query),Zv(r,e._query).then(n=>new Fc(t,i,e,n))}function ww(e,t,r){e=ve(e,Te);let i=ve(e.firestore,Ue),n=Dn(e.converter,t,r);return ai(i,[An(Yt(i),"setDoc",e._key,n,e.converter!==null,r).toMutation(e._key,me.none())])}function _w(e,t,r,...i){e=ve(e,Te);let n=ve(e.firestore,Ue),a=Yt(n),o;return o=typeof(t=G(t))=="string"||t instanceof Jt?Sa(a,"updateDoc",e._key,t,r,i):ba(a,"updateDoc",e._key,t),ai(n,[o.toMutation(e._key,me.exists(!0))])}function Iw(e){return ai(ve(e.firestore,Ue),[new Zr(e._key,me.none())])}function Ew(e,t){let r=ve(e.firestore,Ue),i=Me(e),n=Dn(e.converter,t);return ai(r,[An(Yt(e.firestore),"addDoc",i._key,n,e.converter!==null,{}).toMutation(i._key,me.exists(!1))]).then(()=>i)}function Vc(e,...t){var r,i,n;e=G(e);let a={includeMetadataChanges:!1,source:"default"},o=0;typeof t[o]!="object"||bc(t[o])||(a=t[o],o++);let u={includeMetadataChanges:a.includeMetadataChanges,source:a.source};if(bc(t[o])){let I=t[o];t[o]=(r=I.next)===null||r===void 0?void 0:r.bind(I),t[o+1]=(i=I.error)===null||i===void 0?void 0:i.bind(I),t[o+2]=(n=I.complete)===null||n===void 0?void 0:n.bind(I)}let c,d,p;if(e instanceof Te)d=ve(e.firestore,Ue),p=an(e._key.path),c={next:I=>{t[o]&&t[o](jc(d,e,I))},error:t[o+1],complete:t[o+2]};else{let I=ve(e,ni);d=ve(I.firestore,Ue),p=I._query;let b=new Pn(d);c={next:D=>{t[o]&&t[o](new Fc(d,b,I,D))},error:t[o+1],complete:t[o+2]},Oc(e._query)}return function(I,b,D,A){let N=new wa(A),P=new ma(b,N,D);return I.asyncQueue.enqueueAndForget(async()=>da(await Tn(I),P)),()=>{N.$a(),I.asyncQueue.enqueueAndForget(async()=>fa(await Tn(I),P))}}(Xt(d),p,u,c)}function ai(e,t){return function(r,i){let n=new ze;return r.asyncQueue.enqueueAndForget(async()=>Mv(await Xv(r),i,n)),n.promise}(Xt(e),t)}function jc(e,t,r){let i=r.docs.get(t._key),n=new Pn(e);return new Da(e,n,t._key,i,new Zt(r.hasPendingWrites,r.fromCache),t.converter)}var Tw={maxAttempts:5},bw=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Yt(e)}set(e,t,r){this._verifyNotCommitted();let i=wt(e,this._firestore),n=Dn(i.converter,t,r),a=An(this._dataReader,"WriteBatch.set",i._key,n,i.converter!==null,r);return this._mutations.push(a.toMutation(i._key,me.none())),this}update(e,t,r,...i){this._verifyNotCommitted();let n=wt(e,this._firestore),a;return a=typeof(t=G(t))=="string"||t instanceof Jt?Sa(this._dataReader,"WriteBatch.update",n._key,t,r,i):ba(this._dataReader,"WriteBatch.update",n._key,t),this._mutations.push(a.toMutation(n._key,me.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=wt(e,this._firestore);return this._mutations=this._mutations.concat(new Zr(t._key,me.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new O(k.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function wt(e,t){if((e=G(e)).firestore!==t)throw new O(k.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return e}var Sw=class extends class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Yt(e)}get(e){let t=wt(e,this._firestore),r=new gw(this._firestore);return this._transaction.lookup([t._key]).then(i=>{if(!i||i.length!==1)return U();let n=i[0];if(n.isFoundDocument())return new Nn(this._firestore,r,n.key,n,t.converter);if(n.isNoDocument())return new Nn(this._firestore,r,t._key,null,t.converter);throw U()})}set(e,t,r){let i=wt(e,this._firestore),n=Dn(i.converter,t,r),a=An(this._dataReader,"Transaction.set",i._key,n,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){let n=wt(e,this._firestore),a;return a=typeof(t=G(t))=="string"||t instanceof Jt?Sa(this._dataReader,"Transaction.update",n._key,t,r,i):ba(this._dataReader,"Transaction.update",n._key,t),this._transaction.update(n._key,a),this}delete(e){let t=wt(e,this._firestore);return this._transaction.delete(t._key),this}}{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=wt(e,this._firestore),r=new Pn(this._firestore);return super.get(e).then(i=>new Da(this._firestore,r,t._key,i._document,new Zt(!1,!1),t.converter))}};function kw(e,t,r){e=ve(e,Ue);let i=Object.assign(Object.assign({},Tw),r);return function(n){if(n.maxAttempts<1)throw new O(k.INVALID_ARGUMENT,"Max attempts must be at least 1")}(i),function(n,a,o){let u=new ze;return n.asyncQueue.enqueueAndForget(async()=>{let c=await Jv(n);new Gv(n.asyncQueue,c,o,a,u).Xa()}),u.promise}(Xt(e),n=>t(new Sw(e,n)),i)}function Cw(e){return Xt(e=ve(e,Ue)),new bw(e,t=>ai(e,t))}(function(e,t=!0){(function(r){Vt=r})(bt),Oi(new Di("firestore",(r,{instanceIdentifier:i,options:n})=>{let a=r.getProvider("app").getImmediate(),o=new Ue(new hm(r.getProvider("auth-internal")),new pm(r.getProvider("app-check-internal")),function(u,c){if(!Object.prototype.hasOwnProperty.apply(u.options,["projectId"]))throw new O(k.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Bu(u.options.projectId,c)}(a,i),a);return n=Object.assign({useFetchStreams:t},n),o._setSettings(n),o},"PUBLIC").setMultipleInstances(!0)),St(Lu,"4.6.3",e),St(Lu,"4.6.3","esm2017")})();var qc="firebasestorage.googleapis.com",Bc="storageBucket",Aw=2*60*1e3,Rw=10*60*1e3,oe=class Od extends Sr{constructor(t,r,i=0){super(Oa(t),`Firebase Storage: ${r} (${Oa(t)})`),this.status_=i,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,Od.prototype)}get status(){return this.status_}set status(t){this.status_=t}_codeEquals(t){return Oa(t)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(t){this.customData.serverResponse=t,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}},re;(function(e){e.UNKNOWN="unknown",e.OBJECT_NOT_FOUND="object-not-found",e.BUCKET_NOT_FOUND="bucket-not-found",e.PROJECT_NOT_FOUND="project-not-found",e.QUOTA_EXCEEDED="quota-exceeded",e.UNAUTHENTICATED="unauthenticated",e.UNAUTHORIZED="unauthorized",e.UNAUTHORIZED_APP="unauthorized-app",e.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",e.INVALID_CHECKSUM="invalid-checksum",e.CANCELED="canceled",e.INVALID_EVENT_NAME="invalid-event-name",e.INVALID_URL="invalid-url",e.INVALID_DEFAULT_BUCKET="invalid-default-bucket",e.NO_DEFAULT_BUCKET="no-default-bucket",e.CANNOT_SLICE_BLOB="cannot-slice-blob",e.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",e.NO_DOWNLOAD_URL="no-download-url",e.INVALID_ARGUMENT="invalid-argument",e.INVALID_ARGUMENT_COUNT="invalid-argument-count",e.APP_DELETED="app-deleted",e.INVALID_ROOT_OPERATION="invalid-root-operation",e.INVALID_FORMAT="invalid-format",e.INTERNAL_ERROR="internal-error",e.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(re||(re={}));function Oa(e){return"storage/"+e}function Pa(){let e="An unknown error occurred, please check the error payload for server response.";return new oe(re.UNKNOWN,e)}function Nw(e){return new oe(re.OBJECT_NOT_FOUND,"Object '"+e+"' does not exist.")}function Dw(e){return new oe(re.QUOTA_EXCEEDED,"Quota for bucket '"+e+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function Ow(){let e="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new oe(re.UNAUTHENTICATED,e)}function Pw(){return new oe(re.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function Lw(e){return new oe(re.UNAUTHORIZED,"User does not have permission to access '"+e+"'.")}function xw(){return new oe(re.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function Mw(){return new oe(re.CANCELED,"User canceled the upload/download.")}function Uw(e){return new oe(re.INVALID_URL,"Invalid URL '"+e+"'.")}function Fw(e){return new oe(re.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+e+"'.")}function Vw(){return new oe(re.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+Bc+"' property when initializing the app?")}function jw(){return new oe(re.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function qw(){return new oe(re.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function Bw(e){return new oe(re.UNSUPPORTED_ENVIRONMENT,`${e} is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.`)}function La(e){return new oe(re.INVALID_ARGUMENT,e)}function zc(){return new oe(re.APP_DELETED,"The Firebase app was deleted.")}function zw(e){return new oe(re.INVALID_ROOT_OPERATION,"The operation '"+e+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function oi(e,t){return new oe(re.INVALID_FORMAT,"String does not match format '"+e+"': "+t)}function li(e){throw new oe(re.INTERNAL_ERROR,"Internal error: "+e)}var at=class Hn{constructor(t,r){this.bucket=t,this.path_=r}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){let t=encodeURIComponent;return"/b/"+t(this.bucket)+"/o/"+t(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(t,r){let i;try{i=Hn.makeFromUrl(t,r)}catch{return new Hn(t,"")}if(i.path==="")return i;throw Fw(t)}static makeFromUrl(t,r){let i=null,n="([A-Za-z0-9.\\-_]+)";function a(F){F.path.charAt(F.path.length-1)==="/"&&(F.path_=F.path_.slice(0,-1))}let o="(/(.*))?$",u=new RegExp("^gs://"+n+o,"i"),c={bucket:1,path:3};function d(F){F.path_=decodeURIComponent(F.path)}let p="v[A-Za-z0-9_]+",I=r.replace(/[.]/g,"\\."),b="(/([^?#]*).*)?$",D=new RegExp(`^https?://${I}/${p}/b/${n}/o${b}`,"i"),A={bucket:1,path:3},N=r===qc?"(?:storage.googleapis.com|storage.cloud.google.com)":r,P="([^?#]*)",B=new RegExp(`^https?://${N}/${n}/${P}`,"i"),j=[{regex:u,indices:c,postModify:a},{regex:D,indices:A,postModify:d},{regex:B,indices:{bucket:1,path:2},postModify:d}];for(let F=0;F<j.length;F++){let W=j[F],ie=W.regex.exec(t);if(ie){let X=ie[W.indices.bucket],w=ie[W.indices.path];w||(w=""),i=new Hn(X,w),W.postModify(i);break}}if(i==null)throw Uw(t);return i}},$w=class{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}};function Kw(e,t,r){let i=1,n=null,a=null,o=!1,u=0;function c(){return u===2}let d=!1;function p(...P){d||(d=!0,t.apply(null,P))}function I(P){n=setTimeout(()=>{n=null,e(D,c())},P)}function b(){a&&clearTimeout(a)}function D(P,...B){if(d){b();return}if(P){b(),p.call(null,P,...B);return}if(c()||o){b(),p.call(null,P,...B);return}i<64&&(i*=2);let j;u===1?(u=2,j=0):j=(i+Math.random())*1e3,I(j)}let A=!1;function N(P){A||(A=!0,b(),!d&&(n!==null?(P||(u=2),clearTimeout(n),I(0)):P||(u=1)))}return I(0),a=setTimeout(()=>{o=!0,N(!0)},r),N}function Gw(e){e(!1)}function Hw(e){return e!==void 0}function Ww(e){return typeof e=="object"&&!Array.isArray(e)}function xa(e){return typeof e=="string"||e instanceof String}function $c(e){return Ma()&&e instanceof Blob}function Ma(){return typeof Blob<"u"}function Kc(e,t,r,i){if(i<t)throw La(`Invalid value for '${e}'. Expected ${t} or greater.`);if(i>r)throw La(`Invalid value for '${e}'. Expected ${r} or less.`)}function ui(e,t,r){let i=t;return r==null&&(i=`https://${t}`),`${r}://${i}/v0${e}`}function Gc(e){let t=encodeURIComponent,r="?";for(let i in e)if(e.hasOwnProperty(i)){let n=t(i)+"="+t(e[i]);r=r+n+"&"}return r=r.slice(0,-1),r}var Ot;(function(e){e[e.NO_ERROR=0]="NO_ERROR",e[e.NETWORK_ERROR=1]="NETWORK_ERROR",e[e.ABORT=2]="ABORT"})(Ot||(Ot={}));function Qw(e,t){let r=e>=500&&e<600,i=[408,429].indexOf(e)!==-1,n=t.indexOf(e)!==-1;return r||i||n}var Xw=class{constructor(e,t,r,i,n,a,o,u,c,d,p,I=!0){this.url_=e,this.method_=t,this.headers_=r,this.body_=i,this.successCodes_=n,this.additionalRetryCodes_=a,this.callback_=o,this.errorCallback_=u,this.timeout_=c,this.progressCallback_=d,this.connectionFactory_=p,this.retry=I,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((b,D)=>{this.resolve_=b,this.reject_=D,this.start_()})}start_(){let e=(r,i)=>{if(i){r(!1,new Ln(!1,null,!0));return}let n=this.connectionFactory_();this.pendingConnection_=n;let a=o=>{let u=o.loaded,c=o.lengthComputable?o.total:-1;this.progressCallback_!==null&&this.progressCallback_(u,c)};this.progressCallback_!==null&&n.addUploadProgressListener(a),n.send(this.url_,this.method_,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&n.removeUploadProgressListener(a),this.pendingConnection_=null;let o=n.getErrorCode()===Ot.NO_ERROR,u=n.getStatus();if(!o||Qw(u,this.additionalRetryCodes_)&&this.retry){let d=n.getErrorCode()===Ot.ABORT;r(!1,new Ln(!1,null,d));return}let c=this.successCodes_.indexOf(u)!==-1;r(!0,new Ln(c,n))})},t=(r,i)=>{let n=this.resolve_,a=this.reject_,o=i.connection;if(i.wasSuccessCode)try{let u=this.callback_(o,o.getResponse());Hw(u)?n(u):n()}catch(u){a(u)}else if(o!==null){let u=Pa();u.serverResponse=o.getErrorText(),this.errorCallback_?a(this.errorCallback_(o,u)):a(u)}else if(i.canceled){let u=this.appDelete_?zc():Mw();a(u)}else{let u=xw();a(u)}};this.canceled_?t(!1,new Ln(!1,null,!0)):this.backoffId_=Kw(e,t,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&Gw(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}},Ln=class{constructor(e,t,r){this.wasSuccessCode=e,this.connection=t,this.canceled=!!r}};function Jw(e,t){t!==null&&t.length>0&&(e.Authorization="Firebase "+t)}function Yw(e,t){e["X-Firebase-Storage-Version"]="webjs/"+(t??"AppManager")}function Zw(e,t){t&&(e["X-Firebase-GMPID"]=t)}function e_(e,t){t!==null&&(e["X-Firebase-AppCheck"]=t)}function t_(e,t,r,i,n,a,o=!0){let u=Gc(e.urlParams),c=e.url+u,d=Object.assign({},e.headers);return Zw(d,t),Jw(d,r),Yw(d,a),e_(d,i),new Xw(c,e.method,d,e.body,e.successCodes,e.additionalRetryCodes,e.handler,e.errorHandler,e.timeout,e.progressCallback,n,o)}function r_(){return typeof BlobBuilder<"u"?BlobBuilder:typeof WebKitBlobBuilder<"u"?WebKitBlobBuilder:void 0}function i_(...e){let t=r_();if(t!==void 0){let r=new t;for(let i=0;i<e.length;i++)r.append(e[i]);return r.getBlob()}else{if(Ma())return new Blob(e);throw new oe(re.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}}function n_(e,t,r){return e.webkitSlice?e.webkitSlice(t,r):e.mozSlice?e.mozSlice(t,r):e.slice?e.slice(t,r):null}function s_(e){if(typeof atob>"u")throw Bw("base-64");return atob(e)}var He={RAW:"raw",BASE64:"base64",BASE64URL:"base64url",DATA_URL:"data_url"},Ua=class{constructor(e,t){this.data=e,this.contentType=t||null}};function a_(e,t){switch(e){case He.RAW:return new Ua(Hc(t));case He.BASE64:case He.BASE64URL:return new Ua(Wc(e,t));case He.DATA_URL:return new Ua(l_(t),u_(t))}throw Pa()}function Hc(e){let t=[];for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);if(i<=127)t.push(i);else if(i<=2047)t.push(192|i>>6,128|i&63);else if((i&64512)===55296)if(!(r<e.length-1&&(e.charCodeAt(r+1)&64512)===56320))t.push(239,191,189);else{let n=i,a=e.charCodeAt(++r);i=65536|(n&1023)<<10|a&1023,t.push(240|i>>18,128|i>>12&63,128|i>>6&63,128|i&63)}else(i&64512)===56320?t.push(239,191,189):t.push(224|i>>12,128|i>>6&63,128|i&63)}return new Uint8Array(t)}function o_(e){let t;try{t=decodeURIComponent(e)}catch{throw oi(He.DATA_URL,"Malformed data URL.")}return Hc(t)}function Wc(e,t){switch(e){case He.BASE64:{let n=t.indexOf("-")!==-1,a=t.indexOf("_")!==-1;if(n||a)throw oi(e,"Invalid character '"+(n?"-":"_")+"' found: is it base64url encoded?");break}case He.BASE64URL:{let n=t.indexOf("+")!==-1,a=t.indexOf("/")!==-1;if(n||a)throw oi(e,"Invalid character '"+(n?"+":"/")+"' found: is it base64 encoded?");t=t.replace(/-/g,"+").replace(/_/g,"/");break}}let r;try{r=s_(t)}catch(n){throw n.message.includes("polyfill")?n:oi(e,"Invalid character found")}let i=new Uint8Array(r.length);for(let n=0;n<r.length;n++)i[n]=r.charCodeAt(n);return i}var Qc=class{constructor(e){this.base64=!1,this.contentType=null;let t=e.match(/^data:([^,]+)?,/);if(t===null)throw oi(He.DATA_URL,"Must be formatted 'data:[<mediatype>][;base64],<data>");let r=t[1]||null;r!=null&&(this.base64=h_(r,";base64"),this.contentType=this.base64?r.substring(0,r.length-7):r),this.rest=e.substring(e.indexOf(",")+1)}};function l_(e){let t=new Qc(e);return t.base64?Wc(He.BASE64,t.rest):o_(t.rest)}function u_(e){return new Qc(e).contentType}function h_(e,t){return e.length>=t.length?e.substring(e.length-t.length)===t:!1}var Xc=class sr{constructor(t,r){let i=0,n="";$c(t)?(this.data_=t,i=t.size,n=t.type):t instanceof ArrayBuffer?(r?this.data_=new Uint8Array(t):(this.data_=new Uint8Array(t.byteLength),this.data_.set(new Uint8Array(t))),i=this.data_.length):t instanceof Uint8Array&&(r?this.data_=t:(this.data_=new Uint8Array(t.length),this.data_.set(t)),i=t.length),this.size_=i,this.type_=n}size(){return this.size_}type(){return this.type_}slice(t,r){if($c(this.data_)){let i=this.data_,n=n_(i,t,r);return n===null?null:new sr(n)}else{let i=new Uint8Array(this.data_.buffer,t,r-t);return new sr(i,!0)}}static getBlob(...t){if(Ma()){let r=t.map(i=>i instanceof sr?i.data_:i);return new sr(i_.apply(null,r))}else{let r=t.map(o=>xa(o)?a_(He.RAW,o).data:o.data_),i=0;r.forEach(o=>{i+=o.byteLength});let n=new Uint8Array(i),a=0;return r.forEach(o=>{for(let u=0;u<o.length;u++)n[a++]=o[u]}),new sr(n,!0)}}uploadData(){return this.data_}};function Jc(e){let t;try{t=JSON.parse(e)}catch{return null}return Ww(t)?t:null}function c_(e){if(e.length===0)return null;let t=e.lastIndexOf("/");return t===-1?"":e.slice(0,t)}function d_(e,t){let r=t.split("/").filter(i=>i.length>0).join("/");return e.length===0?r:e+"/"+r}function Yc(e){let t=e.lastIndexOf("/",e.length-2);return t===-1?e:e.slice(t+1)}function f_(e,t){return t}var be=class{constructor(e,t,r,i){this.server=e,this.local=t||e,this.writable=!!r,this.xform=i||f_}},xn=null;function p_(e){return!xa(e)||e.length<2?e:Yc(e)}function Zc(){if(xn)return xn;let e=[];e.push(new be("bucket")),e.push(new be("generation")),e.push(new be("metageneration")),e.push(new be("name","fullPath",!0));function t(a,o){return p_(o)}let r=new be("name");r.xform=t,e.push(r);function i(a,o){return o!==void 0?Number(o):o}let n=new be("size");return n.xform=i,e.push(n),e.push(new be("timeCreated")),e.push(new be("updated")),e.push(new be("md5Hash",null,!0)),e.push(new be("cacheControl",null,!0)),e.push(new be("contentDisposition",null,!0)),e.push(new be("contentEncoding",null,!0)),e.push(new be("contentLanguage",null,!0)),e.push(new be("contentType",null,!0)),e.push(new be("metadata","customMetadata",!0)),xn=e,xn}function g_(e,t){function r(){let i=e.bucket,n=e.fullPath,a=new at(i,n);return t._makeStorageReference(a)}Object.defineProperty(e,"ref",{get:r})}function m_(e,t,r){let i={};i.type="file";let n=r.length;for(let a=0;a<n;a++){let o=r[a];i[o.local]=o.xform(i,t[o.server])}return g_(i,e),i}function ed(e,t,r){let i=Jc(t);return i===null?null:m_(e,i,r)}function y_(e,t,r,i){let n=Jc(t);if(n===null||!xa(n.downloadTokens))return null;let a=n.downloadTokens;if(a.length===0)return null;let o=encodeURIComponent;return a.split(",").map(u=>{let c=e.bucket,d=e.fullPath,p="/b/"+o(c)+"/o/"+o(d),I=ui(p,r,i),b=Gc({alt:"media",token:u});return I+b})[0]}function v_(e,t){let r={},i=t.length;for(let n=0;n<i;n++){let a=t[n];a.writable&&(r[a.server]=e[a.local])}return JSON.stringify(r)}var Mn=class{constructor(e,t,r,i){this.url=e,this.method=t,this.handler=r,this.timeout=i,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}};function td(e){if(!e)throw Pa()}function w_(e,t){function r(i,n){let a=ed(e,n,t);return td(a!==null),a}return r}function __(e,t){function r(i,n){let a=ed(e,n,t);return td(a!==null),y_(a,n,e.host,e._protocol)}return r}function rd(e){function t(r,i){let n;return r.getStatus()===401?r.getErrorText().includes("Firebase App Check token is invalid")?n=Pw():n=Ow():r.getStatus()===402?n=Dw(e.bucket):r.getStatus()===403?n=Lw(e.path):n=i,n.status=r.getStatus(),n.serverResponse=i.serverResponse,n}return t}function Fa(e){let t=rd(e);function r(i,n){let a=t(i,n);return i.getStatus()===404&&(a=Nw(e.path)),a.serverResponse=n.serverResponse,a}return r}function I_(e,t,r){let i=t.fullServerUrl(),n=ui(i,e.host,e._protocol)+"?alt=media",a="GET",o=e.maxOperationRetryTime,u=new Mn(n,a,(c,d)=>d,o);return u.errorHandler=Fa(t),r!==void 0&&(u.headers.Range=`bytes=0-${r}`,u.successCodes=[200,206]),u}function E_(e,t,r){let i=t.fullServerUrl(),n=ui(i,e.host,e._protocol),a="GET",o=e.maxOperationRetryTime,u=new Mn(n,a,__(e,r),o);return u.errorHandler=Fa(t),u}function T_(e,t){let r=t.fullServerUrl(),i=ui(r,e.host,e._protocol),n="DELETE",a=e.maxOperationRetryTime;function o(c,d){}let u=new Mn(i,n,o,a);return u.successCodes=[200,204],u.errorHandler=Fa(t),u}function b_(e,t){return e&&e.contentType||t&&t.type()||"application/octet-stream"}function S_(e,t,r){let i=Object.assign({},r);return i.fullPath=e.path,i.size=t.size(),i.contentType||(i.contentType=b_(null,t)),i}function k_(e,t,r,i,n){let a=t.bucketOnlyServerUrl(),o={"X-Goog-Upload-Protocol":"multipart"};function u(){let F="";for(let W=0;W<2;W++)F=F+Math.random().toString().slice(2);return F}let c=u();o["Content-Type"]="multipart/related; boundary="+c;let d=S_(t,i,n),p=v_(d,r),I="--"+c+`\r
Content-Type: application/json; charset=utf-8\r
\r
`+p+`\r
--`+c+`\r
Content-Type: `+d.contentType+`\r
\r
`,b=`\r
--`+c+"--",D=Xc.getBlob(I,i,b);if(D===null)throw jw();let A={name:d.fullPath},N=ui(a,e.host,e._protocol),P="POST",B=e.maxUploadRetryTime,j=new Mn(N,P,w_(e,r),B);return j.urlParams=A,j.headers=o,j.body=D.uploadData(),j.errorHandler=rd(t),j}var t0=256*1024,id=null,nd=class{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=Ot.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=Ot.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=Ot.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,t,r,i){if(this.sent_)throw li("cannot .send() more than once");if(this.sent_=!0,this.xhr_.open(t,e,!0),i!==void 0)for(let n in i)i.hasOwnProperty(n)&&this.xhr_.setRequestHeader(n,i[n].toString());return r!==void 0?this.xhr_.send(r):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw li("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw li("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw li("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw li("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",e)}},C_=class extends nd{initXhr(){this.xhr_.responseType="text"}};function Va(){return id?id():new C_}var A_=class extends nd{initXhr(){this.xhr_.responseType="blob"}};function R_(){return new A_}var Un=class no{constructor(t,r){this._service=t,r instanceof at?this._location=r:this._location=at.makeFromUrl(r,t.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(t,r){return new no(t,r)}get root(){let t=new at(this._location.bucket,"");return this._newRef(this._service,t)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return Yc(this._location.path)}get storage(){return this._service}get parent(){let t=c_(this._location.path);if(t===null)return null;let r=new at(this._location.bucket,t);return new no(this._service,r)}_throwIfRoot(t){if(this._location.path==="")throw zw(t)}};function N_(e,t){e._throwIfRoot("getBlob");let r=I_(e.storage,e._location,t);return e.storage.makeRequestWithTokens(r,R_).then(i=>t!==void 0?i.slice(0,t):i)}function D_(e,t,r){e._throwIfRoot("uploadBytes");let i=k_(e.storage,e._location,Zc(),new Xc(t,!0),r);return e.storage.makeRequestWithTokens(i,Va).then(n=>({metadata:n,ref:e}))}function O_(e){e._throwIfRoot("getDownloadURL");let t=E_(e.storage,e._location,Zc());return e.storage.makeRequestWithTokens(t,Va).then(r=>{if(r===null)throw qw();return r})}function P_(e){e._throwIfRoot("deleteObject");let t=T_(e.storage,e._location);return e.storage.makeRequestWithTokens(t,Va)}function L_(e,t){let r=d_(e._location.path,t),i=new at(e._location.bucket,r);return new Un(e.storage,i)}function x_(e){return/^[A-Za-z]+:\/\//.test(e)}function M_(e,t){return new Un(e,t)}function sd(e,t){if(e instanceof ja){let r=e;if(r._bucket==null)throw Vw();let i=new Un(r,r._bucket);return t!=null?sd(i,t):i}else return t!==void 0?L_(e,t):e}function U_(e,t){if(t&&x_(t)){if(e instanceof ja)return M_(e,t);throw La("To use ref(service, url), the first argument must be a Storage instance.")}else return sd(e,t)}function ad(e,t){let r=t?.[Bc];return r==null?null:at.makeFromBucketSpec(r,e)}function F_(e,t,r,i={}){e.host=`${t}:${r}`,e._protocol="http";let{mockUserToken:n}=i;n&&(e._overrideAuthToken=typeof n=="string"?n:hl(n,e.app.options.projectId))}var ja=class{constructor(e,t,r,i,n){this.app=e,this._authProvider=t,this._appCheckProvider=r,this._url=i,this._firebaseVersion=n,this._bucket=null,this._host=qc,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=Aw,this._maxUploadRetryTime=Rw,this._requests=new Set,i!=null?this._bucket=at.makeFromBucketSpec(i,this._host):this._bucket=ad(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=at.makeFromBucketSpec(this._url,e):this._bucket=ad(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){Kc("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){Kc("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;let e=this._authProvider.getImmediate({optional:!0});if(e){let t=await e.getToken();if(t!==null)return t.accessToken}return null}async _getAppCheckToken(){let e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new Un(this,e)}_makeRequest(e,t,r,i,n=!0){if(this._deleted)return new $w(zc());{let a=t_(e,this._appId,r,i,t,this._firebaseVersion,n);return this._requests.add(a),a.getPromise().then(()=>this._requests.delete(a),()=>this._requests.delete(a)),a}}async makeRequestWithTokens(e,t){let[r,i]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,t,r,i).getPromise()}},od="@firebase/storage",ld="0.12.5",ud="storage";function V_(e,t,r){return e=G(e),D_(e,t,r)}function j_(e){return e=G(e),O_(e)}function q_(e){return e=G(e),P_(e)}function qa(e,t){return e=G(e),U_(e,t)}function B_(e=ws(),t){e=G(e);let r=Pi(e,ud).getImmediate({identifier:t}),i=ll("storage");return i&&z_(r,...i),r}function z_(e,t,r,i={}){F_(e,t,r,i)}function $_(e,t){return e=G(e),N_(e,t)}function K_(e,{instanceIdentifier:t}){let r=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),n=e.getProvider("app-check-internal");return new ja(r,i,n,t,bt)}function G_(){Oi(new Di(ud,K_,"PUBLIC").setMultipleInstances(!0)),St(od,ld,""),St(od,ld,"esm2017")}G_();function H_(e){let t=ol(e),r=bu(t);Yl(r,ru).catch(()=>{});let i=iw(t),n=B_(t),a=null,o=c=>({id:c.id,...c.data()}),u=(c,d=[])=>d.length?dw(kn(i,c),...d.map(p=>fw(p[0],p[1],p[2]))):kn(i,c);return{kind:"firebase",onAuth:c=>Mp(r,d=>c(d?{uid:d.uid,email:d.email}:null)),signIn:(c,d)=>Pp(r,c,d),signOut:()=>Zl(r),resetPassword:c=>Dp(r,c),async createLogin(c,d){a||(a=bu(ol(e,"second")),await Yl(a,Rs));let p=(await Op(a,c,d)).user.uid;return await Zl(a),p},get:async c=>{let d=await yw(Me(i,c));return d.exists()?o(d):null},set:(c,d,p=!0)=>ww(Me(i,c),d,{merge:p}),add:async(c,d)=>(await Ew(kn(i,c),d)).id,newId:c=>Me(kn(i,c)).id,update:(c,d)=>_w(Me(i,c),d),del:c=>Iw(Me(i,c)),async batch(c){let d=Cw(i);for(let p of c)p.type==="set"?d.set(Me(i,p.path),p.data,{merge:p.merge!==!1}):p.type==="update"?d.update(Me(i,p.path),p.data):p.type==="delete"&&d.delete(Me(i,p.path));await d.commit()},nextNumber:(c,d)=>kw(i,async p=>{let I=Me(i,c),b=await p.get(I),D=(b.exists()&&b.data()[d]||0)+1;return b.exists()?p.update(I,{[d]:D}):p.set(I,{[d]:D}),D}),list:async(c,d)=>(await vw(u(c,d))).docs.map(o),watch:(c,d,p,I)=>Vc(u(c,d),b=>p(b.docs.map(o)),I||(()=>{})),watchDoc:(c,d,p)=>Vc(Me(i,c),I=>d(I.exists()?o(I):null),p||(()=>{})),async upload(c,d){let p=qa(n,c);return await V_(p,d),{path:c,url:await j_(p)}},removeFile:c=>q_(qa(n,c)).catch(()=>{}),getBlob:c=>$_(qa(n,c)),async call(c,d){let{getFunctions:p,httpsCallable:I}=await import("./index.esm-R6S2XMVZ.js");return(await I(p(t,"europe-west1"),c,{timeout:54e4})(d)).data}}}/*! Bundled license information:

firebase/app/dist/esm/index.esm.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
  (**
   * @license
   * Copyright 2021 Google LLC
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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
   * Copyright 2022 Google LLC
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
   * Copyright 2023 Google LLC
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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
   * Copyright 2020 Google LLC.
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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
   * Copyright 2021 Google LLC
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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

@firebase/auth/dist/esm2017/index-454a0f5f.js:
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
   * Copyright 2020 Google LLC.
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
   * Copyright 2021 Google LLC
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

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/webchannel-wrapper/dist/webchannel-blob/esm/webchannel_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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
   * Copyright 2021 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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
   * Copyright 2023 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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
   * Copyright 2018 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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
   * Copyright 2022 Google LLC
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
   * Copyright 2023 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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
   * Copyright 2023 Google LLC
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
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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
   * Copyright 2023 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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
  (**
   * @license
   * Copyright 2023 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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
   * Copyright 2021 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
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

@firebase/firestore/dist/index.esm2017.js:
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

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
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

@firebase/storage/dist/index.esm2017.js:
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

@firebase/storage/dist/index.esm2017.js:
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

@firebase/storage/dist/index.esm2017.js:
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

@firebase/storage/dist/index.esm2017.js:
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
   * Copyright 2022 Google LLC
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
   * Copyright 2021 Google LLC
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

@firebase/storage/dist/index.esm2017.js:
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

@firebase/storage/dist/index.esm2017.js:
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

@firebase/storage/dist/index.esm2017.js:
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

@firebase/storage/dist/index.esm2017.js:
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

@firebase/storage/dist/index.esm2017.js:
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

@firebase/storage/dist/index.esm2017.js:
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

@firebase/storage/dist/index.esm2017.js:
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

@firebase/storage/dist/index.esm2017.js:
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

@firebase/storage/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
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
*/export{H_ as makeFirebase};
