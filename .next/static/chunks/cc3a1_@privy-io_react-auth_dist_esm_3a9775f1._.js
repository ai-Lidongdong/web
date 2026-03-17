(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/paths-B891YjWw.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "$",
    ()=>R,
    "A",
    ()=>v,
    "B",
    ()=>da,
    "C",
    ()=>va,
    "D",
    ()=>Aa,
    "E",
    ()=>Ta,
    "F",
    ()=>o,
    "G",
    ()=>t,
    "H",
    ()=>ua,
    "I",
    ()=>la,
    "J",
    ()=>ca,
    "K",
    ()=>x,
    "L",
    ()=>K,
    "M",
    ()=>I,
    "N",
    ()=>w,
    "O",
    ()=>Q,
    "P",
    ()=>_,
    "Q",
    ()=>k,
    "R",
    ()=>pa,
    "S",
    ()=>Oa,
    "T",
    ()=>Da,
    "U",
    ()=>Na,
    "V",
    ()=>Ia,
    "W",
    ()=>A,
    "X",
    ()=>T,
    "Y",
    ()=>D,
    "Z",
    ()=>N,
    "_",
    ()=>L,
    "a",
    ()=>b,
    "a0",
    ()=>J,
    "a1",
    ()=>S,
    "a2",
    ()=>Ea,
    "a3",
    ()=>y,
    "a4",
    ()=>O,
    "a5",
    ()=>X,
    "a6",
    ()=>H,
    "a7",
    ()=>m,
    "a8",
    ()=>La,
    "a9",
    ()=>Ra,
    "aa",
    ()=>e,
    "ab",
    ()=>c,
    "ac",
    ()=>E,
    "ad",
    ()=>na,
    "ae",
    ()=>oa,
    "af",
    ()=>aa,
    "ag",
    ()=>Z,
    "ah",
    ()=>z,
    "ai",
    ()=>u,
    "aj",
    ()=>l,
    "ak",
    ()=>g,
    "al",
    ()=>P,
    "b",
    ()=>W,
    "c",
    ()=>f,
    "d",
    ()=>U,
    "e",
    ()=>h,
    "f",
    ()=>n,
    "g",
    ()=>C,
    "h",
    ()=>p,
    "i",
    ()=>j,
    "j",
    ()=>$,
    "k",
    ()=>ra,
    "l",
    ()=>ia,
    "m",
    ()=>_a,
    "n",
    ()=>ta,
    "o",
    ()=>q,
    "p",
    ()=>M,
    "q",
    ()=>ea,
    "r",
    ()=>sa,
    "s",
    ()=>Y,
    "t",
    ()=>V,
    "u",
    ()=>F,
    "v",
    ()=>B,
    "w",
    ()=>G,
    "x",
    ()=>r,
    "y",
    ()=>i,
    "z",
    ()=>d
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ofetch$2f$dist$2f$shared$2f$ofetch$2e$03887fc3$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__FetchError$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ofetch/dist/shared/ofetch.03887fc3.mjs [app-client] (ecmascript) <export F as FetchError>");
;
var s;
class e extends Error {
    toString() {
        return "".concat(this.type).concat(this.privyErrorCode ? "-".concat(this.privyErrorCode) : "", ": ").concat(this.message).concat(this.cause ? " [cause: ".concat(this.cause, "]") : "");
    }
    constructor(a, s, e){
        super(a), s instanceof Error && (this.cause = s), this.privyErrorCode = e;
    }
}
class t extends e {
    constructor(a, s, e, t, _, i){
        super(e, t, _), this.type = a, this.status = s, this.data = i;
    }
}
class _ extends e {
    constructor(a, s, e){
        super(a, s, e), this.type = "client_error";
    }
}
class i extends _ {
    constructor(){
        super("Request timed out", void 0, "client_request_timeout");
    }
}
class r extends e {
    constructor(a, s, e){
        super(a, s, e), this.type = "connector_error";
    }
}
const n = (s)=>{
    if (s instanceof e) return s;
    if (!(s instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ofetch$2f$dist$2f$shared$2f$ofetch$2e$03887fc3$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__FetchError$3e$__["FetchError"])) return o(s);
    if (!s.response) return new t("api_error", null, s.message, s);
    let { type: _, message: i, error: r, code: n } = s.data;
    return new t(_ || "ApiError", s.response.status, i || r, s, n, s.data);
}, o = (a)=>a instanceof e ? a : a instanceof Error ? new _(a.message, a) : new _("Internal error: ".concat(a));
var p = ((s = {}).OAUTH_ACCOUNT_SUSPENDED = "oauth_account_suspended", s.MISSING_OR_INVALID_PRIVY_APP_ID = "missing_or_invalid_privy_app_id", s.MISSING_OR_INVALID_PRIVY_ACCOUNT_ID = "missing_or_invalid_privy_account_id", s.MISSING_OR_INVALID_TOKEN = "missing_or_invalid_token", s.INVALID_DATA = "invalid_data", s.INVALID_CAPTCHA = "invalid_captcha", s.LINKED_TO_ANOTHER_USER = "linked_to_another_user", s.CANNOT_LINK_MORE_OF_TYPE = "cannot_link_more_of_type", s.FAILED_TO_LINK_ACCOUNT = "failed_to_link_account", s.FAILED_TO_UPDATE_ACCOUNT = "failed_to_update_account", s.USER_EXITED_UPDATE_FLOW = "exited_update_flow", s.ALLOWLIST_REJECTED = "allowlist_rejected", s.OAUTH_USER_DENIED = "oauth_user_denied", s.OAUTH_UNEXPECTED = "oauth_unexpected", s.UNKNOWN_AUTH_ERROR = "unknown_auth_error", s.USER_EXITED_AUTH_FLOW = "exited_auth_flow", s.USER_EXITED_LINK_FLOW = "exited_link_flow", s.USER_EXITED_SET_PASSWORD_FLOW = "user_exited_set_password_flow", s.MUST_BE_AUTHENTICATED = "must_be_authenticated", s.UNKNOWN_CONNECT_WALLET_ERROR = "unknown_connect_wallet_error", s.GENERIC_CONNECT_WALLET_ERROR = "generic_connect_wallet_error", s.CLIENT_REQUEST_TIMEOUT = "client_request_timeout", s.INVALID_CREDENTIALS = "invalid_credentials", s.MISSING_MFA_CREDENTIALS = "missing_or_invalid_mfa", s.UNKNOWN_MFA_ERROR = "unknown_mfa_error", s.EMBEDDED_WALLET_ALREADY_EXISTS = "embedded_wallet_already_exists", s.EMBEDDED_WALLET_NOT_FOUND = "embedded_wallet_not_found", s.EMBEDDED_WALLET_CREATE_ERROR = "embedded_wallet_create_error", s.UNKNOWN_EMBEDDED_WALLET_ERROR = "unknown_embedded_wallet_error", s.EMBEDDED_WALLET_PASSWORD_UNCONFIRMED = "embedded_wallet_password_unconfirmed", s.EMBEDDED_WALLET_PASSWORD_ALREADY_EXISTS = "embedded_wallet_password_already_exists", s.EMBEDDED_WALLET_RECOVERY_ALREADY_EXISTS = "embedded_wallet_recovery_already_exists", s.TRANSACTION_FAILURE = "transaction_failure", s.UNSUPPORTED_CHAIN_ID = "unsupported_chain_id", s.NOT_SUPPORTED = "not_supported", s.CAPTCHA_TIMEOUT = "captcha_timeout", s.INVALID_MESSAGE = "invalid_message", s.UNABLE_TO_SIGN = "unable_to_sign", s.CAPTCHA_FAILURE = "captcha_failure", s.CAPTCHA_DISABLED = "captcha_disabled", s.SESSION_STORAGE_UNAVAILABLE = "session_storage_unavailable", s.TOO_MANY_REQUESTS = "too_many_requests", s.USER_LIMIT_REACHED = "max_accounts_reached", s.DISALLOWED_LOGIN_METHOD = "disallowed_login_method", s.DISALLOWED_PLUS_EMAIL = "disallowed_plus_email", s.PASSKEY_NOT_ALLOWED = "passkey_not_allowed", s.USER_DOES_NOT_EXIST = "user_does_not_exist", s.INSUFFICIENT_BALANCE = "insufficient_balance", s.ACCOUNT_TRANSFER_REQUIRED = "account_transfer_required", s.BUFFER_NOT_DEFINED = "buffer_not_defined", s.UNSUPPORTED_WALLET_TYPE = "unsupported_wallet_type", s);
class E extends _ {
    constructor(){
        super("Method called before `ready`. Ensure you wait until `ready` is true before calling.");
    }
}
class u extends _ {
    constructor(a = "Embedded wallet error", s){
        super(a, s, "unknown_embedded_wallet_error");
    }
}
class l extends _ {
    constructor(a = "User must be authenticated"){
        super(a, void 0, "must_be_authenticated");
    }
}
class c extends _ {
    constructor(a){
        super("This application is in development mode and must be upgraded to production to log in new users.", a, "max_accounts_reached");
    }
}
const d = "/api/v1/sessions", v = "/api/v1/sessions/logout", A = "/api/v1/siwe/init", T = "/api/v1/siwe/authenticate", D = "/api/v1/siwe/link", N = "/api/v1/siwe/link_smart_wallet", I = "/api/v1/siwe/unlink", O = "/api/v1/siwe/transfer", L = "/api/v1/siws/init", R = "/api/v1/siws/authenticate", m = "/api/v1/siws/link", w = "/api/v1/siws/unlink", S = "/api/v1/siws/transfer", h = "/api/v1/farcaster/init", f = "/api/v1/farcaster/authenticate", U = "/api/v1/farcaster/link", C = "/api/v1/farcaster/status", k = "/api/v1/farcaster/unlink", y = "/api/v1/farcaster/transfer", g = "api/v2/farcaster/init", P = "api/v2/farcaster/authenticate", W = "/api/v1/passwordless/init", M = "/api/v1/passwordless/authenticate", b = "/api/v1/passwordless/link", x = "/api/v1/passwordless/unlink", F = "/api/v1/passwordless/update", H = "/api/v1/passwordless/transfer", B = "/api/v1/passwordless_sms/init", V = "/api/v1/passwordless_sms/link", K = "/api/v1/passwordless_sms/unlink", Y = "/api/v1/passwordless_sms/authenticate", G = "/api/v1/passwordless_sms/update", X = "/api/v1/passwordless_sms/transfer", $ = "/api/v1/oauth/init", q = "/api/v1/oauth/authenticate", j = "/api/v1/oauth/link", Q = "/api/v1/oauth/unlink", J = "/api/v1/oauth/transfer", z = "/api/v1/recovery/oauth/init", Z = "/api/v1/recovery/oauth/init_icloud", aa = "/api/v1/recovery/oauth/authenticate", sa = "/api/v1/passkeys/link/init", ea = "/api/v1/passkeys/authenticate/init", ta = "/api/v1/passkeys/register/init", _a = "/api/v1/passkeys/link", ia = "/api/v1/passkeys/authenticate", ra = "/api/v1/passkeys/register", na = "/api/v1/telegram/authenticate", oa = "/api/v1/telegram/link", pa = "/api/v1/telegram/unlink", Ea = "/api/v1/telegram/transfer", ua = "/api/v1/mfa/passwordless_sms/init", la = "/api/v1/mfa/passkeys/init", ca = "/api/v1/users/me/accept_terms", da = "/api/v1/analytics_events", va = "/api/v1/custom_jwt_account/authenticate", Aa = "/api/v1/custom_jwt_account/link", Ta = "/api/v1/guest/authenticate", Da = "/api/v1/plugins/moonpay_on_ramp/sign", Na = "/api/v1/funding/coinbase_on_ramp/init", Ia = "/api/v1/funding/coinbase_on_ramp/status", Oa = "/api/v1/wallets/revoke", La = "/api/v1/users/me", Ra = "/api/v1/scan/transaction";
;
}),
"[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/internal-context-LlMdpfkb.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "I",
    ()=>n,
    "a",
    ()=>a,
    "n",
    ()=>i,
    "u",
    ()=>s
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
const i = ()=>{
    throw Error("You need to wrap your application with the <PrivyProvider> initialized with your app id.");
}, a = (t)=>()=>{
        throw Error(t.trim());
    }, n = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    setAuthenticated: i,
    setUser: i,
    setIsNewUser: i,
    isNewUserThisSession: !1,
    walletConnectionStatus: null,
    setWalletConnectionStatus: i,
    connectors: [],
    rpcConfig: {
        rpcUrls: {}
    },
    showFiatPrices: !0,
    chains: [],
    clientAnalyticsId: null,
    pendingTransaction: null,
    client: null,
    privy: null,
    appId: "notAdded",
    onCustomAuthAuthenticated: i,
    hideWalletUIs: {
        current: !1
    },
    nativeTokenSymbolForChainId: i,
    initializeWalletProxy: i,
    getAuthMeta: i,
    getAuthFlow: i,
    closePrivyModal: i,
    openPrivyModal: i,
    connectWallet: i,
    initLoginWithWallet: i,
    loginWithWallet: i,
    initLoginWithFarcaster: i,
    loginWithFarcaster: i,
    loginWithCode: i,
    initLoginWithEmail: i,
    initLoginWithSms: i,
    initUpdateEmail: i,
    initUpdatePhone: i,
    resendEmailCode: i,
    resendSmsCode: i,
    initLoginWithHeadlessOAuth: i,
    loginWithHeadlessOAuth: i,
    crossAppAuthFlow: i,
    initLoginWithOAuth: i,
    loginWithOAuth: i,
    passkeyAuthState: {
        status: "initial"
    },
    setPasskeyAuthState: i,
    initSignupWithPasskey: i,
    signupWithPasskey: i,
    initLoginWithPasskey: i,
    loginWithPasskey: i,
    initLinkWithPasskey: i,
    linkWithPasskey: i,
    refreshSessionAndUser: i,
    walletProxy: null,
    createAnalyticsEvent: i,
    acceptTerms: i,
    getUsdTokenPrice: i,
    getUsdPriceForSol: i,
    getSplTokenMetadata: i,
    recoverEmbeddedWallet: i,
    updateWallets: i,
    fundWallet: i,
    openModal: i,
    setReadyToTrue: i,
    requestFarcasterSignerStatus: i,
    initLoginWithTelegram: i,
    loginWithTelegram: i,
    generateSiweMessage: i,
    generateSiweMessageForSmartWallet: i,
    loginWithSiwe: i,
    linkWithSiwe: i,
    linkSmartWallet: i,
    delegateWallet: i,
    revokeDelegatedWallets: i,
    connectCoinbaseSmartWallet: i,
    connectBaseAccount: i,
    initiateAccountTransfer: i,
    emailOtpState: {
        status: "initial"
    },
    setEmailOtpState: i,
    smsOtpState: {
        status: "initial"
    },
    setSmsOtpState: i,
    siweState: {
        status: "initial"
    },
    setSiweState: i,
    oAuthState: {
        status: "initial"
    },
    setOAuthState: i,
    telegramAuthState: {
        status: "initial"
    },
    setTelegramAuthState: i,
    isHeadlessOAuthLoading: !1,
    isHeadlessSigning: i,
    inProgressAuthFlowRef: {
        current: null
    },
    inProgressLoginOrLinkMethodRef: {
        current: null
    },
    baseAccountSdk: void 0,
    setBaseAccountSdk: i
}), s = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(n);
;
}),
"[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/privy-context-C7K3ZBW-.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "P",
    ()=>A,
    "a",
    ()=>h,
    "b",
    ()=>n,
    "c",
    ()=>b,
    "d",
    ()=>d,
    "e",
    ()=>c,
    "f",
    ()=>_,
    "g",
    ()=>k,
    "h",
    ()=>y,
    "i",
    ()=>r,
    "j",
    ()=>o,
    "k",
    ()=>p,
    "l",
    ()=>m,
    "m",
    ()=>u,
    "u",
    ()=>v
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$address$2f$getAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/viem/_esm/utils/address/getAddress.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/internal-context-LlMdpfkb.mjs [app-client] (ecmascript)");
;
;
;
function r(e) {
    return "string" == typeof e && /^custom:[a-zA-Z0-9_-]+$/i.test(e);
}
function s(e) {
    return e ? new Date(1e3 * e) : null;
}
function l(e, t) {
    return e.slice().sort((e, t)=>{
        var _e_firstVerifiedAt, _t_firstVerifiedAt;
        var _e_firstVerifiedAt_getTime, _t_firstVerifiedAt_getTime;
        return ((_e_firstVerifiedAt_getTime = (_e_firstVerifiedAt = e.firstVerifiedAt) === null || _e_firstVerifiedAt === void 0 ? void 0 : _e_firstVerifiedAt.getTime()) !== null && _e_firstVerifiedAt_getTime !== void 0 ? _e_firstVerifiedAt_getTime : 0) - ((_t_firstVerifiedAt_getTime = (_t_firstVerifiedAt = t.firstVerifiedAt) === null || _t_firstVerifiedAt === void 0 ? void 0 : _t_firstVerifiedAt.getTime()) !== null && _t_firstVerifiedAt_getTime !== void 0 ? _t_firstVerifiedAt_getTime : 0);
    }).find((e)=>e.type === t);
}
const n = (e)=>{
    var _d_find;
    return e ? (_d_find = d(e).find((e)=>0 === e.walletIndex)) !== null && _d_find !== void 0 ? _d_find : null : null;
}, d = (e)=>e ? u(e, "ethereum") : [], u = (e, t)=>e.linkedAccounts.filter((e)=>"wallet" === e.type && "privy" === e.walletClientType && !e.imported && e.chainType === t), p = (e)=>e ? u(e, "solana") : [], m = (e)=>{
    var _p_find;
    return e ? (_p_find = p(e).find((e)=>0 === e.walletIndex)) !== null && _p_find !== void 0 ? _p_find : null : null;
}, c = (e)=>{
    var _e_linkedAccounts;
    return ((_e_linkedAccounts = e === null || e === void 0 ? void 0 : e.linkedAccounts) !== null && _e_linkedAccounts !== void 0 ? _e_linkedAccounts : []).filter((e)=>"wallet" === e.type && "privy" === e.walletClientType && e.imported && "ethereum" === e.chainType);
}, o = (e)=>{
    var _e_linkedAccounts;
    return ((_e_linkedAccounts = e === null || e === void 0 ? void 0 : e.linkedAccounts) !== null && _e_linkedAccounts !== void 0 ? _e_linkedAccounts : []).filter((e)=>"wallet" === e.type && e.imported && "privy" === e.walletClientType && "solana" === e.chainType);
};
let f = (t, i)=>t === i || !(!t.startsWith("0x") || !i.startsWith("0x")) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$address$2f$getAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAddress"])(t) === (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$address$2f$getAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAddress"])(i);
const _ = (e, t)=>(e === null || e === void 0 ? void 0 : e.linkedAccounts.find((e)=>"wallet" === e.type && "privy" === e.walletClientType && f(e.address, t))) || null, y = (e, t)=>e.find((e)=>f(e.address, t)) || null, h = (e)=>{
    var _n;
    return (_n = n(e)) !== null && _n !== void 0 ? _n : m(e);
};
function b(e) {
    if (!e) return null;
    let t = function(e) {
        let t = [];
        for (let i of e){
            let e = i.type;
            switch(i.type){
                case "wallet":
                    let a = {
                        id: i.id,
                        address: i.address,
                        type: i.type,
                        imported: i.imported,
                        delegated: i.delegated,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at),
                        chainType: i.chain_type,
                        walletClientType: i.wallet_client_type,
                        connectorType: i.connector_type,
                        recoveryMethod: i.recovery_method,
                        walletIndex: i.wallet_index,
                        publicKey: i.public_key
                    };
                    t.push(a);
                    break;
                case "smart_wallet":
                    let l = {
                        address: i.address,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at),
                        smartWalletType: i.smart_wallet_type,
                        smartWalletVersion: i.smart_wallet_version
                    };
                    t.push(l);
                    break;
                case "cross_app":
                    let n = {
                        type: i.type,
                        subject: i.subject,
                        embeddedWallets: i.embedded_wallets,
                        smartWallets: i.smart_wallets,
                        providerApp: {
                            id: i.provider_app_id
                        },
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(n);
                    break;
                case "email":
                    let d = {
                        address: i.address,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(d);
                    break;
                case "phone":
                    let u = {
                        number: i.phoneNumber,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(u);
                    break;
                case "google_oauth":
                    let p = {
                        subject: i.subject,
                        email: i.email,
                        name: i.name,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(p);
                    break;
                case "spotify_oauth":
                    let m = {
                        subject: i.subject,
                        email: i.email,
                        name: i.name,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(m);
                    break;
                case "instagram_oauth":
                    let c = {
                        subject: i.subject,
                        username: i.username,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(c);
                    break;
                case "twitter_oauth":
                    let o = {
                        subject: i.subject,
                        username: i.username,
                        name: i.name,
                        type: i.type,
                        profilePictureUrl: i.profile_picture_url,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(o);
                    break;
                case "discord_oauth":
                    let f = {
                        subject: i.subject,
                        username: i.username,
                        email: i.email,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(f);
                    break;
                case "github_oauth":
                    let _ = {
                        subject: i.subject,
                        username: i.username,
                        name: i.name,
                        email: i.email,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(_);
                    break;
                case "tiktok_oauth":
                    let y = {
                        subject: i.subject,
                        username: i.username,
                        name: i.name,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(y);
                    break;
                case "line_oauth":
                    let h = {
                        subject: i.subject,
                        name: i.name,
                        email: i.email,
                        profilePictureUrl: i.profile_picture_url,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(h);
                    break;
                case "twitch_oauth":
                    let b = {
                        subject: i.subject,
                        username: i.username,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(b);
                    break;
                case "linkedin_oauth":
                    let k = {
                        subject: i.subject,
                        name: i.name,
                        email: i.email,
                        vanityName: i.vanity_name,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(k);
                    break;
                case "apple_oauth":
                    let A = {
                        subject: i.subject,
                        email: i.email,
                        type: i.type,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(A);
                    break;
                case "custom_auth":
                    t.push({
                        type: i.type,
                        customUserId: i.custom_user_id,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    });
                    break;
                case "farcaster":
                    let v = {
                        type: i.type,
                        fid: i.fid,
                        ownerAddress: i.owner_address,
                        displayName: i.display_name,
                        username: i.username,
                        bio: i.bio,
                        pfp: i.profile_picture_url,
                        url: i.homepage_url,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at),
                        signerPublicKey: i.signer_public_key
                    };
                    t.push(v);
                    break;
                case "passkey":
                    let g = {
                        type: i.type,
                        enrolledInMfa: i.enrolled_in_mfa,
                        credentialId: i.credential_id,
                        publicKey: i.public_key,
                        authenticatorName: i.authenticator_name,
                        createdWithDevice: i.created_with_device,
                        createdWithOs: i.created_with_os,
                        createdWithBrowser: i.created_with_browser,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(g);
                    break;
                case "telegram":
                    let w = {
                        type: i.type,
                        telegramUserId: i.telegram_user_id,
                        firstName: i.first_name,
                        lastName: i.last_name,
                        username: i.username,
                        photoUrl: i.photo_url,
                        firstVerifiedAt: s(i.first_verified_at),
                        latestVerifiedAt: s(i.latest_verified_at)
                    };
                    t.push(w);
                    break;
                default:
                    if (r(i.type)) {
                        let e = {
                            type: i.type,
                            subject: i.subject,
                            name: i.name,
                            username: i.username,
                            email: i.email,
                            profilePictureUrl: i.profile_picture_url,
                            firstVerifiedAt: s(i.first_verified_at),
                            latestVerifiedAt: s(i.latest_verified_at)
                        };
                        t.push(e);
                        break;
                    }
                    console.warn("Unrecognized account type: ".concat(e, ". Please consider upgrading the Privy SDK."));
            }
        }
        return t;
    }(e.linked_accounts), i = l(t, "wallet"), a = l(t, "smart_wallet"), n = l(t, "email"), d = l(t, "phone"), u = l(t, "google_oauth"), p = l(t, "twitter_oauth"), m = l(t, "discord_oauth"), c = l(t, "github_oauth"), o = l(t, "spotify_oauth"), f = l(t, "instagram_oauth"), _ = l(t, "tiktok_oauth"), y = l(t, "line_oauth"), h = l(t, "twitch_oauth"), b = l(t, "linkedin_oauth"), k = l(t, "apple_oauth"), A = l(t, "farcaster"), v = l(t, "telegram"), g = e.mfa_methods.map((param)=>{
        let { type: e, verified_at: t } = param;
        return {
            type: e,
            verifiedAt: s(t)
        };
    });
    var _e_has_accepted_terms;
    return {
        id: e.id,
        createdAt: s(e.created_at),
        linkedAccounts: t,
        email: n && {
            address: n === null || n === void 0 ? void 0 : n.address
        },
        phone: d && {
            number: d === null || d === void 0 ? void 0 : d.number
        },
        wallet: i && {
            id: i.id,
            address: i.address,
            chainType: i.chainType,
            walletClientType: i.walletClientType,
            connectorType: i.connectorType,
            recoveryMethod: i.recoveryMethod,
            imported: i.imported,
            delegated: i.delegated,
            walletIndex: i.walletIndex,
            publicKey: i.publicKey
        },
        smartWallet: a && {
            address: a.address,
            smartWalletType: a.smartWalletType,
            smartWalletVersion: a.smartWalletVersion
        },
        google: u && {
            subject: u.subject,
            email: u.email,
            name: u.name
        },
        twitter: p && {
            subject: p.subject,
            username: p.username,
            name: p.name,
            profilePictureUrl: p.profilePictureUrl
        },
        discord: m && {
            subject: m.subject,
            username: m.username,
            email: m.email
        },
        github: c && {
            subject: c.subject,
            username: c.username,
            name: c.name,
            email: c.email
        },
        spotify: o && {
            subject: o.subject,
            email: o.email,
            name: o.name
        },
        instagram: f && {
            subject: f.subject,
            username: f.username
        },
        tiktok: _ && {
            subject: _.subject,
            username: _.username,
            name: _.name
        },
        line: y && {
            subject: y.subject,
            name: y.name,
            email: y.email,
            profilePictureUrl: y.profilePictureUrl
        },
        twitch: h && {
            subject: h.subject,
            username: h.username
        },
        linkedin: b && {
            subject: b.subject,
            name: b.name,
            email: b.email,
            vanityName: b.vanityName
        },
        apple: k && {
            subject: k.subject,
            email: k.email
        },
        farcaster: A && {
            fid: A.fid,
            ownerAddress: A.ownerAddress,
            displayName: A.displayName,
            username: A.username,
            bio: A.bio,
            pfp: A.pfp,
            url: A.url,
            signerPublicKey: A.signerPublicKey
        },
        telegram: v && {
            telegramUserId: v.telegramUserId,
            firstName: v.firstName,
            lastName: v.lastName,
            username: v.username,
            photoUrl: v.photoUrl
        },
        delegatedWallets: [],
        mfaMethods: g.map((e)=>e.type),
        hasAcceptedTerms: (_e_has_accepted_terms = e.has_accepted_terms) !== null && _e_has_accepted_terms !== void 0 ? _e_has_accepted_terms : !1,
        isGuest: e.is_guest,
        customMetadata: e.custom_metadata
    };
}
const k = (e)=>!!e.id && "privy-v2" === e.recoveryMethod, A = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    ready: !1,
    authenticated: !1,
    user: null,
    walletConnectors: null,
    connectWallet: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    login: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    connectOrCreateWallet: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkEmail: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkPhone: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkFarcaster: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkWallet: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    startCrossAppAuthFlow: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkGoogle: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkTwitter: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkTwitch: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkDiscord: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkGithub: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkSpotify: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkInstagram: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkTelegram: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkTiktok: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkLine: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkLinkedIn: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkApple: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    linkPasskey: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    updateEmail: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    updatePhone: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    logout: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    getAccessToken: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkEmail: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkPhone: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkWallet: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkGoogle: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkTwitter: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkTwitch: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkDiscord: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkGithub: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkSpotify: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkInstagram: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkTiktok: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkLine: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkLinkedIn: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkApple: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkCrossAppAccount: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkFarcaster: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkTelegram: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unlinkPasskey: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    signMessage: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    signTypedData: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    enrollInMfa: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    initEnrollmentWithSms: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    initEnrollmentWithTotp: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    initEnrollmentWithPasskey: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    promptMfa: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    init: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    submitEnrollmentWithSms: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    submitEnrollmentWithTotp: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    submitEnrollmentWithPasskey: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    unenroll: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    submit: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    cancel: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    sendTransaction: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    signTransaction: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    exportWallet: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    setWalletPassword: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    setWalletRecovery: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    requestFarcasterSignerFromWarpcast: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    getFarcasterSignerPublicKey: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    signFarcasterMessage: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    signMessageWithCrossAppWallet: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    signTypedDataWithCrossAppWallet: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    sendTransactionWithCrossAppWallet: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    signTransactionWithCrossAppWallet: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    isModalOpen: !1,
    mfaMethods: []
}), v = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(A);
;
}),
"[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/useActiveWallet-YrSgEFNG.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "C",
    ()=>W,
    "a",
    ()=>y,
    "b",
    ()=>h,
    "c",
    ()=>x,
    "d",
    ()=>b,
    "e",
    ()=>C,
    "u",
    ()=>v
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/SignRequestScreen-Dnn_x6kV.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/privy-context-C7K3ZBW-.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/styled-components/dist/styled-components.browser.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/internal-context-LlMdpfkb.mjs [app-client] (ecmascript)");
;
;
;
;
;
const v = (n)=>{
    let [r, l] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("auto");
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let e = new ResizeObserver((e)=>{
            var _e_;
            var _e__contentRect_height;
            l((_e__contentRect_height = (_e_ = e[0]) === null || _e_ === void 0 ? void 0 : _e_.contentRect.height) !== null && _e__contentRect_height !== void 0 ? _e__contentRect_height : "auto");
        });
        return n.current && e.observe(n.current), ()=>{
            n.current && e.unobserve(n.current);
        };
    }, [
        n.current
    ]), r;
};
function y(e) {
    let { logout: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("logout", e), {
        logout: t
    };
}
const W = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "Column",
    componentId: "sc-cfc52180-0"
})([
    "display:flex;flex-direction:column;"
]);
function h(e) {
    let { login: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("login", e), {
        login: t
    };
}
function x(e) {
    let { connectWallet: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("connectWallet", e), {
        connectWallet: t
    };
}
const b = (e)=>{
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("fundWallet", e);
    let { fundWallet: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        fundWallet: (param)=>{
            let { address: e, options: n } = param;
            return t(e, n);
        }
    };
}, C = ()=>{
    let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { wallets: n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["af"])(), { connectors: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), p = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>a.filter(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["z"]).flatMap((e)=>e.wallets), [
        a
    ]), w = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cv"])((e)=>e.wallet);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!e.id) return;
        let t = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cw"])(e.id));
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cv"].setState({
            wallet: t
        });
    }, [
        e.id
    ]);
    let v = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!w) return;
        let [, e] = w.split(":");
        return n.find((t)=>t.address === e) || p.find((t)=>t.address === e);
    }, [
        w,
        n,
        p
    ]), y = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>v ? "ethereum" === v.type ? v.chainId : "solana" : void 0, [
        v
    ]);
    return {
        connect: async (t)=>{
            (t === null || t === void 0 ? void 0 : t.reset) && (__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cw"])(e.id)), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cv"].setState({
                wallet: void 0
            }));
            let { wallet: r } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cx"])();
            if (!r) return {};
            let [, l] = r.split(":"), a = n.find((e)=>e.address === l);
            if (a) return {
                wallet: a,
                network: a.chainId
            };
            let s = p.find((e)=>e.address === l);
            return s ? {
                wallet: s,
                network: "solana"
            } : {};
        },
        setActiveWallet: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])((t)=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cr"])({
                address: t.address,
                client: t.walletClientType,
                appId: e.id
            });
        }, [
            e.id
        ]),
        wallet: v,
        network: y
    };
};
;
}),
"[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/usePrivy-CYAVrCyA.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "a",
    ()=>N,
    "b",
    ()=>K,
    "c",
    ()=>z,
    "d",
    ()=>j,
    "e",
    ()=>_,
    "f",
    ()=>P,
    "g",
    ()=>I,
    "i",
    ()=>M,
    "p",
    ()=>F,
    "u",
    ()=>q
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/paths-B891YjWw.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$mainnet$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/mainnet.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$sepolia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/sepolia.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$optimism$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/optimism.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$optimismSepolia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/optimismSepolia.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$polygon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/polygon.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$polygonAmoy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/polygonAmoy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$base$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/base.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$baseSepolia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/baseSepolia.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$avalanche$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/avalanche.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$avalancheFuji$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/avalancheFuji.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$arbitrum$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/arbitrum.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$arbitrumSepolia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/definitions/arbitrumSepolia.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/privy-context-C7K3ZBW-.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/SignRequestScreen-Dnn_x6kV.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/internal-context-LlMdpfkb.mjs [app-client] (ecmascript)");
;
;
;
;
;
;
function M(e) {
    return [
        "ethereum",
        "solana"
    ].includes(e.chainType);
}
function _(e) {
    let n = e.replace("eip155:", "");
    if (n) return parseInt(n);
    throw Error("Chain ID not compatible with CAIP-2 format.");
}
const P = (e)=>e.filter((e)=>"wallets" === e.method || ("exchange" === e.method ? "coinbase" === e.provider : "card" === e.method || "payment-request" === e.method ? "coinbase" === e.provider || "moonpay" === e.provider : (e.method, !1))), R = {
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$mainnet$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mainnet"].id]: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$sepolia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sepolia"].id]: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$optimism$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["optimism"].id]: "0x0b2c639c533813f4aa9d7837caf62653d097ff85",
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$optimismSepolia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["optimismSepolia"].id]: "0x5fd84259d66Cd46123540766Be93DFE6D43130D7",
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$polygon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["polygon"].id]: "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$polygonAmoy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["polygonAmoy"].id]: "0x41e94eb019c0762f9bfcf9fb1e58725bfb0e7582",
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$base$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["base"].id]: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$baseSepolia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseSepolia"].id]: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$avalanche$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["avalanche"].id]: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$avalancheFuji$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["avalancheFuji"].id]: "0x5425890298aed601595a70ab815c96711a31bc65",
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$arbitrum$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arbitrum"].id]: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
    [__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$definitions$2f$arbitrumSepolia$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arbitrumSepolia"].id]: "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d"
}, F = (param)=>{
    let { address: n, appConfig: r, fundWalletConfig: t, methodScreen: a, chainIdOverride: i, comingFromSendTransactionScreen: o = !1 } = param;
    var _t_card;
    let l, s;
    if (!r.fundingConfig) throw Error("Wallet funding is not enabled");
    let d = P(r.fundingConfig.options);
    if (d.length < 1) throw Error("Wallet funding is not enabled");
    l = i || ((t === null || t === void 0 ? void 0 : t.chain) ? t.chain.id : _(r.fundingConfig.defaultRecommendedCurrency.chain));
    let c = r.chains.find((e)=>e.id === l);
    if (!c) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Funding chain ".concat(l, " is not in PrivyProvider chains list"));
    var _t_amount;
    let u = (_t_amount = t === null || t === void 0 ? void 0 : t.amount) !== null && _t_amount !== void 0 ? _t_amount : r.fundingConfig.defaultRecommendedAmount, f = !1;
    function p() {
        if (!l) return;
        let e = R[l];
        d.find((e)=>"wallets" === e.method) && !e && console.warn("Attempting to fund with USDC on chain where USDC address is not known. Funding via external wallet will be disabled."), s = e, f = !0;
    }
    var E;
    t && "asset" in t ? "USDC" === t.asset ? p() : "string" != typeof t.asset && "erc20" in t.asset && (E = s = t.asset.erc20, f = E === R[c.id]) : "USDC" === r.fundingConfig.defaultRecommendedCurrency.asset && p();
    let h = t === null || t === void 0 ? void 0 : t.defaultFundingMethod;
    var _r_fundingConfig_crossChainBridgingEnabled;
    return {
        chainType: "ethereum",
        address: n,
        amount: u,
        chain: c,
        erc20Address: s,
        erc20ContractInfo: f ? {
            symbol: "USDC",
            decimals: 6
        } : void 0,
        isUSDC: f,
        methodScreen: a,
        supportedOptions: d,
        comingFromSendTransactionScreen: o,
        defaultFundingMethod: h,
        usingDefaultFundingMethod: !!h,
        preferredCardProvider: t === null || t === void 0 ? void 0 : (_t_card = t.card) === null || _t_card === void 0 ? void 0 : _t_card.preferredProvider,
        crossChainBridgingEnabled: (_r_fundingConfig_crossChainBridgingEnabled = r.fundingConfig.crossChainBridgingEnabled) !== null && _r_fundingConfig_crossChainBridgingEnabled !== void 0 ? _r_fundingConfig_crossChainBridgingEnabled : !1,
        solanaChain: "solana:mainnet",
        uiConfig: t && "uiConfig" in t ? t.uiConfig : void 0,
        externalSolanaFundingScreen: null
    };
};
function I(param) {
    let { address: e, fundWalletConfig: n, appConfig: r, comingFromSendTransactionScreen: t, externalSolanaFundingScreen: a, methodScreen: i } = param;
    var _n_card;
    if (!r.fundingConfig) throw Error("Wallet funding is not enabled");
    let o = P(r.fundingConfig.options);
    if (o.length < 1) throw Error("Wallet funding is not enabled");
    if ("USDC" === (n === null || n === void 0 ? void 0 : n.asset) && "solana:testnet" === (n === null || n === void 0 ? void 0 : n.chain)) throw Error("USDC funding is not supported on the Solana testnet");
    var _n_amount;
    let l = (_n_amount = n === null || n === void 0 ? void 0 : n.amount) !== null && _n_amount !== void 0 ? _n_amount : r.fundingConfig.defaultRecommendedAmount, s = n === null || n === void 0 ? void 0 : n.defaultFundingMethod;
    var _r_fundingConfig_crossChainBridgingEnabled;
    return {
        chainType: "solana",
        address: e,
        supportedOptions: o,
        amount: l,
        isUSDC: "USDC" === (n === null || n === void 0 ? void 0 : n.asset),
        methodScreen: i,
        comingFromSendTransactionScreen: t,
        chain: (n === null || n === void 0 ? void 0 : n.chain) || "solana:mainnet",
        crossChainBridgingEnabled: (_r_fundingConfig_crossChainBridgingEnabled = r.fundingConfig.crossChainBridgingEnabled) !== null && _r_fundingConfig_crossChainBridgingEnabled !== void 0 ? _r_fundingConfig_crossChainBridgingEnabled : !1,
        defaultFundingMethod: s,
        preferredCardProvider: n === null || n === void 0 ? void 0 : (_n_card = n.card) === null || _n_card === void 0 ? void 0 : _n_card.preferredProvider,
        usingDefaultFundingMethod: !!s,
        uiConfig: n === null || n === void 0 ? void 0 : n.uiConfig,
        externalSolanaFundingScreen: a
    };
}
const B = (e)=>e.reduce((e, n)=>!e || e.walletIndex < n.walletIndex ? n : e, null), O = async (param)=>{
    let { appConfig: e, getAccessToken: r, initializeWalletProxy: t, user: a, privy: i, emitPrivyEvent: o, recoverEmbeddedWallet: l, setModalData: s, openModal: d, setUser: c, options: u, timeoutDuration: f, refreshSessionAndUser: p, chainType: E } = param;
    var _e_customAuth, _B;
    let [h, m] = await Promise.all([
        t(f),
        r()
    ]);
    if (!m || !a) throw o("createWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED), Error("User must be authenticated before creating a Privy wallet");
    if (!h && ((_e_customAuth = e.customAuth) === null || _e_customAuth === void 0 ? void 0 : _e_customAuth.enabled)) throw o("createWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to connect to wallet proxy");
    if (u && "walletIndex" in u && "number" == typeof u.walletIndex) {
        if ("user-controlled-server-wallets-only" === e.embeddedWallets.mode) throw o("createWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].INVALID_DATA), Error("Invalid input, use `createAdditional` instead of `walletIndex` to create additional wallets.");
        return k({
            accessToken: m,
            appConfig: e,
            privy: i,
            emitPrivyEvent: o,
            openModal: d,
            proxy: h,
            refreshSessionAndUser: p,
            recoverEmbeddedWallet: l,
            setModalData: s,
            user: a,
            walletIndex: u.walletIndex,
            chainType: E,
            setUser: c
        });
    }
    let g = u && "createAdditional" in u && u.createAdditional, y = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d1"])(a, {
        chainType: E
    });
    if (y[0] && !g) throw o("createWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].EMBEDDED_WALLET_ALREADY_EXISTS), Error("User already has an embedded wallet.");
    var _B_walletIndex;
    return k({
        accessToken: m,
        appConfig: e,
        privy: i,
        emitPrivyEvent: o,
        openModal: d,
        proxy: h,
        recoverEmbeddedWallet: l,
        setModalData: s,
        user: a,
        walletIndex: ((_B_walletIndex = (_B = B(y)) === null || _B === void 0 ? void 0 : _B.walletIndex) !== null && _B_walletIndex !== void 0 ? _B_walletIndex : -1) + 1,
        chainType: E,
        refreshSessionAndUser: p,
        setUser: c
    });
};
let k = async (param)=>{
    let { accessToken: e, appConfig: r, privy: t, emitPrivyEvent: a, proxy: i, refreshSessionAndUser: o, recoverEmbeddedWallet: l, user: s, walletIndex: d, setModalData: c, openModal: u, chainType: f, setUser: p } = param;
    if (d < 0) throw a("createWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].EMBEDDED_WALLET_CREATE_ERROR), Error("A negative walletIndex (".concat(d, ") is invalid."));
    let E = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(s);
    if (d > 0 && !E) throw a("createWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].EMBEDDED_WALLET_NOT_FOUND), Error("Must have an existing embedded wallet to create an additional wallet.");
    if (r.embeddedWallets.requireUserOwnedRecoveryOnCreate && "user-controlled-server-wallets-only" === r.embeddedWallets.mode) throw a("createWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].EMBEDDED_WALLET_CREATE_ERROR), Error("User owned recovery not yet supported for this app.");
    if (!E && r.embeddedWallets.requireUserOwnedRecoveryOnCreate) return await L({
        emitPrivyEvent: a,
        setModalData: c,
        openModal: u,
        chainType: f
    });
    let h = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d1"])(s, {
        chainType: f,
        walletIndex: d
    })[0];
    if (h) return {
        user: s,
        account: h
    };
    if (0 === d && !i) return L({
        emitPrivyEvent: a,
        setModalData: c,
        openModal: u,
        chainType: f
    });
    if (!i) throw a("createWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to connect to wallet proxy");
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d2"])({
        appConfig: r,
        walletIndex: d,
        chainType: f,
        user: s,
        accessToken: e,
        proxy: i,
        refreshSessionAndUser: o,
        privy: t,
        recoverEmbeddedWallet: l,
        setUser: p
    });
}, L = async (param)=>{
    let { emitPrivyEvent: e, setModalData: r, openModal: t, chainType: a } = param;
    return new Promise((i, o)=>{
        r({
            createWallet: {
                onSuccess: (param)=>{
                    let { user: n, account: r } = param;
                    e("createWallet", "onSuccess", {
                        wallet: r
                    }), i({
                        user: n,
                        account: r
                    });
                },
                onFailure: (r)=>{
                    e("createWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_EMBEDDED_WALLET_ERROR), o(r);
                },
                callAuthOnSuccessOnClose: !1,
                shouldCreateEth: "ethereum" === a,
                shouldCreateSol: "solana" === a
            }
        }), t(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aS"]);
    });
};
const N = ()=>{
    let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aA"])(), { setModalData: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), { initializeWalletProxy: a, recoverEmbeddedWallet: i, setUser: o, openModal: l, refreshSessionAndUser: s, privy: d, client: c } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        create: async (param)=>{
            let { chainType: u, options: f, latestUser: p } = param;
            let E = p;
            if (E || (E = await s()), !E) throw r("createWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED), Error("User must be authenticated before creating a Privy wallet");
            return await O({
                appConfig: e,
                privy: d,
                getAccessToken: ()=>c.getAccessToken(),
                refreshSessionAndUser: s,
                initializeWalletProxy: a,
                user: E,
                emitPrivyEvent: r,
                recoverEmbeddedWallet: i,
                setModalData: t,
                openModal: l,
                setUser: o,
                options: f,
                timeoutDuration: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c2"],
                chainType: u
            });
        }
    };
};
function K(e) {
    let { create: n } = N();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("createWallet", e), {
        createWallet: async (e)=>{
            e && "target" in e && e && (e = void 0);
            let { account: r } = await n({
                chainType: "ethereum",
                options: e
            });
            return r;
        }
    };
}
const j = async (param, param1)=>{
    let { emitPrivyEvent: r, getAccessToken: t, initializeWalletProxy: a, refreshSessionAndUser: i, user: o, appConfig: l } = param, { privateKey: s, chainType: d, additionalSigners: c } = param1;
    if (!o) throw r("linkAccount", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED, {
        linkMethod: "siwe"
    }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated before linking an account.");
    let u = "user-controlled-server-wallets-only" === l.embeddedWallets.mode ? "tee" : "on-device";
    if (c && "on-device" === u) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Specifying additionalSigners is only supported for TEE execution and this app uses On-device execution. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide");
    let [f, p] = await Promise.all([
        t(),
        a(15e3)
    ]);
    if (!p || !f) throw r("linkAccount", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED, {
        linkMethod: "siwe"
    }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated before linking an account.");
    let { address: E } = await p.importWallet({
        privateKey: s,
        accessToken: f,
        chainType: d,
        mode: u,
        additionalSigners: c
    }), h = await i(), m = "solana" === d ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["j"])(h) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"])(h), w = m === null || m === void 0 ? void 0 : m.find((e)=>e.address === E);
    if (!w) throw r("createWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to import wallet");
    return r("createWallet", "onSuccess", {
        wallet: w
    }), w;
}, z = ()=>{
    let { user: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { client: n, refreshSessionAndUser: r, initializeWalletProxy: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aA"])(), i = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])();
    return {
        importWallet: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])((param)=>{
            let { privateKey: o, additionalSigners: l } = param;
            return j({
                getAccessToken: ()=>n.getAccessToken(),
                user: e,
                initializeWalletProxy: t,
                refreshSessionAndUser: r,
                emitPrivyEvent: a,
                appConfig: i
            }, {
                privateKey: o,
                chainType: "ethereum",
                additionalSigners: l
            });
        }, [
            e,
            n,
            r,
            t,
            a,
            i
        ])
    };
}, q = ()=>{
    let { importWallet: e } = z(), { createWallet: n } = K();
    return {
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]),
        importWallet: e,
        createWallet: n
    };
};
;
}),
"[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/frame-Dh-xhHMG.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "F",
    ()=>e
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/paths-B891YjWw.mjs [app-client] (ecmascript)");
;
class e {
    async init() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        let { nonce: i, expires_at: a } = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ak"], {});
        return {
            nonce: i,
            expiresAt: a
        };
    }
    async authenticate() {
        if (!this.message || !this.signature || !this.fid) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no message, signature, or fid");
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        try {
            let s = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["al"], {
                message: this.message,
                signature: this.signature,
                fid: this.fid
            });
            if (!s) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("No response from authentication");
            return s;
        } catch (t) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(t);
        }
    }
    async link() {
        throw Error("Not implemented");
    }
    setAuthData(param) {
        let { message: t, signature: s, fid: i } = param;
        this.message = t, this.signature = s, this.fid = i;
    }
    constructor(){
        this.meta = {};
    }
}
;
}),
"[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/use-sign-with-user-signer-DwqsbciW.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "u",
    ()=>r
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/internal-context-LlMdpfkb.mjs [app-client] (ecmascript)");
;
;
const r = ()=>{
    let { walletProxy: r, client: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            signWithUserSigner: async (param)=>{
                let { message: e } = param;
                if (!r) throw Error("Wallet proxy not initialized");
                let t = await i.getAccessToken();
                if (!t) throw Error("User must be authenticated");
                let { signature: s } = await r.signWithUserSigner({
                    accessToken: t,
                    message: e
                });
                return {
                    signature: s
                };
            }
        }), [
        r,
        i
    ]);
};
;
}),
]);

//# sourceMappingURL=cc3a1_%40privy-io_react-auth_dist_esm_3a9775f1._.js.map