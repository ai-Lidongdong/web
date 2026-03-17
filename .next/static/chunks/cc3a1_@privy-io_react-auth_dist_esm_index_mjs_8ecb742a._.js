(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/index.mjs [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Captcha",
    ()=>Jo,
    "ConnectorManager",
    ()=>Wo,
    "LoginModal",
    ()=>Ks,
    "PrivyClient",
    ()=>Yo,
    "PrivyProvider",
    ()=>Jc,
    "getAccessToken",
    ()=>Hc,
    "toViemAccount",
    ()=>Hd,
    "useAuthMfa",
    ()=>Cd,
    "useAuthMfaEnrollment",
    ()=>Ad,
    "useAuthorizationSignature",
    ()=>qd,
    "useBaseAccountSdk",
    ()=>vd,
    "useConnectBaseAccount",
    ()=>fd,
    "useConnectCoinbaseSmartWallet",
    ()=>gd,
    "useConnectOrCreateWallet",
    ()=>ld,
    "useCrossAppAccounts",
    ()=>bd,
    "useCustomAuth",
    ()=>Od,
    "useDelegatedActions",
    ()=>Ld,
    "useFarcasterSigner",
    ()=>Fd,
    "useGetAccessTokenForProvider",
    ()=>td,
    "useGuestAccounts",
    ()=>_d,
    "useHeadlessDelegatedActions",
    ()=>jd,
    "useIdentityToken",
    ()=>Bo,
    "useLinkAccount",
    ()=>md,
    "useLinkJwtAccount",
    ()=>Rd,
    "useLinkWithPasskey",
    ()=>od,
    "useLinkWithSiwe",
    ()=>cd,
    "useLinkWithSiws",
    ()=>hd,
    "useLoginWithEmail",
    ()=>nd,
    "useLoginWithFarcasterV2",
    ()=>ed,
    "useLoginWithOAuth",
    ()=>rd,
    "useLoginWithPasskey",
    ()=>id,
    "useLoginWithSiwe",
    ()=>dd,
    "useLoginWithSiws",
    ()=>ud,
    "useLoginWithSms",
    ()=>sd,
    "useLoginWithTelegram",
    ()=>Bd,
    "useMfa",
    ()=>Ns,
    "useMfaEnrollment",
    ()=>oc,
    "useMigrateWallets",
    ()=>Rl,
    "useModalStatus",
    ()=>Pd,
    "useOAuthTokens",
    ()=>xd,
    "useRecoverEmbeddedWallet",
    ()=>Qc,
    "useRegisterMfaListener",
    ()=>Xo,
    "useSendTransaction",
    ()=>Td,
    "useSessionSigners",
    ()=>Dd,
    "useSetWalletRecovery",
    ()=>Ed,
    "useSign7702Authorization",
    ()=>Sd,
    "useSignMessage",
    ()=>Id,
    "useSignTransaction",
    ()=>pd,
    "useSignTypedData",
    ()=>Ud,
    "useSignupWithPasskey",
    ()=>ad,
    "useSubscribeToJwtAuthWithFlag",
    ()=>Md,
    "useSyncJwtBasedAuthState",
    ()=>Rc,
    "useToken",
    ()=>Wd,
    "useUpdateAccount",
    ()=>wd,
    "useUpdateEmail",
    ()=>yd,
    "useUser",
    ()=>zd
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$mipd$2f$dist$2f$esm$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/mipd/dist/esm/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$device$2d$detect$2f$dist$2f$lib$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/react-device-detect/dist/lib.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$address$2f$isAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/viem/_esm/utils/address/isAddress.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$encoding$2f$toHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/viem/_esm/utils/encoding/toHex.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$address$2f$getAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/viem/_esm/utils/address/getAddress.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$data$2f$isHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/viem/_esm/utils/data/isHex.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$authorization$2f$hashAuthorization$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/viem/_esm/utils/authorization/hashAuthorization.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$client$2f$Privy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/js-sdk-core/dist/esm/client/Privy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$default$2d$supported$2d$chains$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/chains/dist/esm/ethereum/default-supported-chains.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$rpc$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/js-sdk-core/dist/esm/wallet-api/rpc.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$utils$2f$phoneNumberUtils$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/js-sdk-core/dist/esm/utils/phoneNumberUtils.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$get$2d$wallet$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/js-sdk-core/dist/esm/wallet-api/get-wallet.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$update$2d$wallet$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/js-sdk-core/dist/esm/wallet-api/update-wallet.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$generate$2d$authorization$2d$signature$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/js-sdk-core/dist/esm/wallet-api/generate-authorization-signature.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$Error$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/js-sdk-core/dist/esm/Error.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/paths-B891YjWw.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/SignRequestScreen-Dnn_x6kV.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/uuid/dist/esm-browser/v4.js [app-client] (ecmascript) <export default as v4>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$jose$2f$dist$2f$browser$2f$util$2f$decode_jwt$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/jose/dist/browser/util/decode_jwt.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$jose$2f$dist$2f$browser$2f$util$2f$base64url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__base64url$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/jose/dist/browser/util/base64url.js [app-client] (ecmascript) <export * as base64url>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/privy-context-C7K3ZBW-.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$eventemitter3$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/eventemitter3/index.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$coinbase$2f$wallet$2d$sdk$2f$dist$2f$createCoinbaseWalletSDK$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@coinbase/wallet-sdk/dist/createCoinbaseWalletSDK.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$ethereum$2f$dist$2f$esm$2f$to$2d$viem$2d$transaction$2d$serializable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/ethereum/dist/esm/to-viem-transaction-serializable.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ofetch$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/ofetch/dist/index.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/js-cookie/dist/js.cookie.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$marsidev$2f$react$2d$turnstile$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@marsidev/react-turnstile/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/styled-components/dist/styled-components.browser.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/internal-context-LlMdpfkb.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$useActiveWallet$2d$YrSgEFNG$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/useActiveWallet-YrSgEFNG.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$DevicePhoneMobileIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/DevicePhoneMobileIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$FingerPrintIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/FingerPrintIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$PhoneIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/PhoneIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ShieldCheckIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/ShieldCheckIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$CalendarIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/CalendarIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ExclamationTriangleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/ExclamationTriangleIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$constants$2f$address$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/viem/_esm/constants/address.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$clients$2f$createWalletClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/viem/_esm/clients/createWalletClient.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$clients$2f$transports$2f$http$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/viem/_esm/clients/transports/http.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$signature$2f$parseSignature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/viem/_esm/utils/signature/parseSignature.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$transition$2f$transition$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@headlessui/react/dist/components/transition/transition.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@headlessui/react/dist/components/dialog/dialog.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$urls$2f$dist$2f$esm$2f$construct$2d$url$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/urls/dist/esm/construct-url.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/usePrivy-CYAVrCyA.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$fingerprint$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FingerprintIcon$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/node_modules/lucide-react/dist/esm/icons/fingerprint.js [app-client] (ecmascript) <export default as FingerprintIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cloud$2d$upload$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CloudUpload$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/node_modules/lucide-react/dist/esm/icons/cloud-upload.js [app-client] (ecmascript) <export default as CloudUpload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ban$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Ban$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/node_modules/lucide-react/dist/esm/icons/ban.js [app-client] (ecmascript) <export default as Ban>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/node_modules/lucide-react/dist/esm/icons/external-link.js [app-client] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/node_modules/lucide-react/dist/esm/icons/mail.js [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$EnvelopeIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/EnvelopeIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$QuestionMarkCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/QuestionMarkCircleIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$solid$2f$esm$2f$CheckBadgeIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/solid/esm/CheckBadgeIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$solid$2f$esm$2f$IdentificationIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/solid/esm/IdentificationIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ChevronRightIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/ChevronRightIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$MinusCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/MinusCircleIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ArrowRightEndOnRectangleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/ArrowRightEndOnRectangleIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ClockIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/ClockIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$CheckCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/CheckCircleIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$solid$2f$esm$2f$ShieldCheckIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/solid/esm/ShieldCheckIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$GlobeAltIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@heroicons/react/24/outline/esm/GlobeAltIcon.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$frame$2d$Dh$2d$xhHMG$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/frame-Dh-xhHMG.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$public$2d$api$2f$dist$2f$esm$2f$routes$2f$mfa$2d$auth$2d$totp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/public-api/dist/esm/routes/mfa-auth-totp.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$public$2d$api$2f$dist$2f$esm$2f$routes$2f$mfa$2d$auth$2d$passkey$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/public-api/dist/esm/routes/mfa-auth-passkey.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$use$2d$sign$2d$with$2d$user$2d$signer$2d$DwqsbciW$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/@privy-io/react-auth/dist/esm/use-sign-with-user-signer-DwqsbciW.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$accounts$2f$toAccount$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/viem/_esm/accounts/toAccount.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$tinycolor2$2f$esm$2f$tinycolor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/tinycolor2/esm/tinycolor.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$fast$2d$password$2d$entropy$2f$es5$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/fast-password-entropy/es5/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$secure$2d$password$2d$utilities$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/secure-password-utilities/esm/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$secure$2d$password$2d$utilities$2f$esm$2f$wordlists$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/secure-password-utilities/esm/wordlists.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$qrcode$2f$lib$2f$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/web3/web3_simple_demo/web/node_modules/qrcode/lib/browser.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function Zi(e) {
    return e ? {
        "privy-ui": "t"
    } : void 0;
}
class Ji {
    async authenticate() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!this.meta.email || !this.meta.emailCode) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Email and email code must be set prior to calling authenticate.");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"], {
                email: this.meta.email,
                code: this.meta.emailCode,
                mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async link() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!this.meta.email || !this.meta.emailCode) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Email and email code must be set prior to calling authenticate.");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"], {
                email: this.meta.email,
                code: this.meta.emailCode
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async sendCodeEmail(param) {
        let { email: e, captchaToken: t, withPrivyUi: r } = param;
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (e && (this.meta.email = e), t && (this.meta.captchaToken = t), !this.meta.email) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Email must be set when initialzing authentication.");
        let n = Zi(r);
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"], {
                email: this.meta.email,
                token: this.meta.captchaToken
            }, {
                headers: {
                    ...n
                }
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    constructor({ email: e, captchaToken: t, disableSignup: r }){
        this.meta = {
            email: e,
            captchaToken: t,
            disableSignup: r !== null && r !== void 0 ? r : !1
        };
    }
}
class Xi extends Ji {
    async link() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!this.meta.email || !this.meta.emailCode || !this.meta.oldAddress) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Email, email code, and an old email address must be set prior to calling update.");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"], {
                oldAddress: this.meta.oldAddress,
                newAddress: this.meta.email,
                code: this.meta.emailCode
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    constructor(e, t, r){
        super({
            email: t,
            captchaToken: r
        }), this.meta = {
            email: t,
            captchaToken: r,
            oldAddress: e,
            disableSignup: !1
        };
    }
}
class Qi {
    get meta() {
        return this._meta;
    }
    async authenticate() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!this.meta.channelToken) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow must be initialized first");
        try {
            let e = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"], {
                channel_token: this.meta.channelToken,
                message: this.message,
                signature: this.signature,
                fid: this.fid,
                mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
            });
            if (!e) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("No response from authentication");
            return e;
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async link() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"], {
                channel_token: this.meta.channelToken,
                message: this.message,
                signature: this.signature,
                fid: this.fid
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async _startChannelOnce() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        let e = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"], {
            token: this.captchaToken
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$device$2d$detect$2f$dist$2f$lib$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMobile"] && !__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$device$2d$detect$2f$dist$2f$lib$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isIOS"] && e.connect_uri && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["o"])(e.connect_uri, "_blank"), this._meta = {
            ...this._meta,
            connectUri: e.connect_uri,
            channelToken: e.channel_token
        };
    }
    async initializeFarcasterConnect() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        await this.startChannelOnce.execute();
    }
    async _pollForReady() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!this.meta.channelToken) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow must be initialized first");
        let e = await this.api.get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"], {
            headers: {
                "farcaster-channel-token": this.meta.channelToken
            }
        });
        return "completed" === e.state && (this.message = e.message, this.signature = e.signature, this.fid = e.fid, !0);
    }
    constructor(e, t = !1){
        this._meta = {
            disableSignup: !1
        }, this.captchaToken = e, this.startChannelOnce = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["R"](this._startChannelOnce.bind(this)), this.pollForReady = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["R"](this._pollForReady.bind(this)), this._meta.disableSignup = t;
    }
}
function eo() {
    return "undefined" != typeof window && "chrome-extension:" === window.location.protocol && "chrome" in window;
}
function to() {
    var _e_runtime;
    if (!eo()) return;
    let e = window.chrome;
    return e === null || e === void 0 ? void 0 : (_e_runtime = e.runtime) === null || _e_runtime === void 0 ? void 0 : _e_runtime.id;
}
function ro() {
    var _e_identity;
    if (!eo()) return !1;
    let e = window.chrome;
    return "function" == typeof (e === null || e === void 0 ? void 0 : (_e_identity = e.identity) === null || _e_identity === void 0 ? void 0 : _e_identity.launchWebAuthFlow);
}
async function no(e) {
    return new Promise((t, r)=>{
        ro() ? window.chrome.identity.launchWebAuthFlow({
            url: e,
            interactive: !0
        }, async (e)=>{
            try {
                let r = function() {
                    var _e_runtime_lastError, _e_runtime;
                    if (!eo()) return;
                    let e = window.chrome;
                    return e === null || e === void 0 ? void 0 : (_e_runtime = e.runtime) === null || _e_runtime === void 0 ? void 0 : (_e_runtime_lastError = _e_runtime.lastError) === null || _e_runtime_lastError === void 0 ? void 0 : _e_runtime_lastError.message;
                }();
                if (r || !e) {
                    let e = "WebAuthFlow failed: ".concat(r || "Response URI missing");
                    throw Error(e);
                }
                let n = new URL(e), a = to();
                if (!a) throw Error("Invalid extension context");
                if ("chrome-extension:" === n.protocol) {
                    if (n.hostname !== a) throw Error("Invalid responseUri origin");
                } else {
                    if ("https:" !== n.protocol) throw Error("Invalid responseUri protocol");
                    {
                        let e = n.hostname.split(".");
                        if (3 !== e.length || "chromiumapp" !== e[1] || "org" !== e[2] || e[0] !== a) throw Error("Invalid responseUri origin");
                    }
                }
                let i = n.searchParams.get("privy_oauth_state"), o = n.searchParams.get("privy_oauth_code");
                if (!i || !o) throw Error("Invalid responseUri - missing required parameters");
                t({
                    privyOAuthState: i,
                    privyOAuthCode: o
                });
            } catch (e) {
                r(e);
            }
        }) : r(Error("Chrome identity API not available"));
    });
}
class ao {
    addCaptchaToken(e) {
        this.meta.captchaToken = e;
    }
    isActive() {
        return !!(this.meta.authorizationCode && this.meta.stateCode && this.meta.provider);
    }
    async authenticate() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!this.meta.authorizationCode || !this.meta.stateCode) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("[OAuth AuthFlow] Authorization and state codes code must be set prior to calling authenticate.");
        if ("undefined" === this.meta.authorizationCode) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User denied confirmation during OAuth flow");
        let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])();
        try {
            let t = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["o"], {
                authorization_code: this.meta.authorizationCode,
                state_code: this.meta.stateCode,
                code_verifier: e,
                mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["C"]), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"]), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["O"]), t;
        } catch (e) {
            let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
            if (t.privyErrorCode) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"](t.message || "Invalid code during OAuth flow.", void 0, t.privyErrorCode);
            if ("User denied confirmation during OAuth flow" === t.message) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Invalid code during oauth flow.", void 0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].OAUTH_USER_DENIED);
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Invalid code during OAuth flow.", void 0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR);
        }
    }
    async link() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!this.meta.authorizationCode || !this.meta.stateCode) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("[OAuth AuthFlow] Authorization and state codes code must be set prior to calling link.");
        if ("undefined" === this.meta.authorizationCode) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User denied confirmation during OAuth flow");
        let e = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["C"]);
        if (!e) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Authentication error.");
        try {
            let t = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"], {
                authorization_code: this.meta.authorizationCode,
                state_code: this.meta.stateCode,
                code_verifier: e
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["C"]), t;
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async getAuthorizationUrl() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!this.meta.provider) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Provider must be set when initializing OAuth authentication.");
        let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])();
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["C"], e);
        let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])();
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["S"], t);
        let r = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"])(e);
        this.meta.withPrivyUi || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"], !0), this.meta.disableSignup ? __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["O"], !0) : __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["O"]);
        let n = Zi(this.meta.withPrivyUi), a = window.location.href, i = function() {
            let e = to();
            if (e) return "https://".concat(e, ".chromiumapp.org");
        }();
        i && (a = i);
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["j"], {
                provider: this.meta.provider,
                redirect_to: this.meta.customOAuthRedirectUrl || a,
                token: this.meta.captchaToken,
                code_challenge: r,
                state_code: t
            }, {
                headers: {
                    ...n
                }
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    constructor(e){
        this.meta = e;
    }
}
const io = (param)=>{
    let { style: e } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$GlobeAltIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        style: {
            color: "var(--privy-color-error)",
            ...e
        }
    });
};
let oo = {
    google: {
        name: "Google",
        component: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["G"]
    },
    discord: {
        name: "Discord",
        component: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["D"]
    },
    github: {
        name: "Github",
        component: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"]
    },
    linkedin: {
        name: "LinkedIn",
        component: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["L"]
    },
    twitter: {
        name: "Twitter",
        component: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"]
    },
    spotify: {
        name: "Spotify",
        component: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"]
    },
    instagram: {
        name: "Instagram",
        component: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["I"]
    },
    tiktok: {
        name: "Tiktok",
        component: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"]
    },
    line: {
        name: "LINE",
        component: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"]
    },
    twitch: {
        name: "Twitch",
        component: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"]
    },
    apple: {
        name: "Apple",
        component: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["A"]
    }
}, so = (param)=>{
    let { iconUrl: e, ...t } = param;
    return __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("svg", {
        width: "33",
        height: "32",
        viewBox: "0 0 33 32",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...t
    }, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("foreignObject", {
        x: "2",
        y: "2",
        width: "29",
        height: "28"
    }, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement("img", {
        src: e,
        width: "29",
        height: "28",
        style: {
            display: "block",
            objectFit: "contain",
            borderRadius: "4px"
        },
        alt: "Provider icon"
    })));
};
const lo = (e, t)=>{
    if (e in oo) return oo[e];
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(e) && t) {
        let r = t.find((t)=>t.provider === e);
        if (r) return {
            name: r.provider_display_name,
            component: (e)=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(so, {
                    ...e,
                    iconUrl: r.provider_icon_url
                })
        };
    }
    return {
        name: "Unknown",
        component: io
    };
};
function co() {
    let e = new URLSearchParams(window.location.search), t = e.get("privy_oauth_code"), r = e.get("privy_oauth_state"), n = e.get("privy_oauth_provider");
    if (!t || !r || !n) return {
        inProgress: !1
    };
    let a = !1;
    try {
        a = !!window.opener.location.origin;
    } catch (e) {}
    return {
        inProgress: !0,
        authorizationCode: t,
        stateCode: r,
        provider: n,
        withPrivyUi: !__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"]),
        popupFlow: null !== window.opener && a,
        disableSignup: !!__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["O"])
    };
}
class uo {
    async initRegisterFlow(e) {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        this.authenticateForRegistration = !0, this.meta.initRegisterResponse = await this.initRegisterOnce.execute(e);
    }
    async initAuthenticationFlow(e) {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        this.authenticateForRegistration = !1, this.meta.initAuthenticateResponse = await this.initAuthenticateOnce.execute(e);
    }
    async initLinkFlow() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        this.meta.initLinkResponse = await this.initLinkOnce.execute();
    }
    async register() {
        let e = await __turbopack_context__.A("[project]/web3/web3_simple_demo/web/node_modules/@simplewebauthn/browser/dist/bundle/index.js [app-client] (ecmascript, async loader)");
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!e.browserSupportsWebAuthn()) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("WebAuthn is not supported in this browser");
        this.meta.initRegisterResponse || (this.meta.initRegisterResponse = await this.initRegisterOnce.execute());
        try {
            var _this_meta_setPasskeyAuthState, _this_meta;
            let t = this.meta.initRegisterResponse.options, r = await e.startRegistration(this._transformInitLinkOptionsToCamelCase(t));
            return (_this_meta_setPasskeyAuthState = (_this_meta = this.meta).setPasskeyAuthState) === null || _this_meta_setPasskeyAuthState === void 0 ? void 0 : _this_meta_setPasskeyAuthState.call(_this_meta, {
                status: "submitting-response"
            }), await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["k"], {
                relying_party: this.meta.initRegisterResponse.relying_party,
                authenticator_response: this._transformRegistrationResponseToSnakeCase(r)
            });
        } catch (e) {
            if ("NotAllowedError" === e.name) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Passkey request timed out or rejected by user.", void 0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].PASSKEY_NOT_ALLOWED);
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async authenticate() {
        var _this_meta_allowedCredentialsIds;
        if (this.authenticateForRegistration) return this.register();
        let e = await __turbopack_context__.A("[project]/web3/web3_simple_demo/web/node_modules/@simplewebauthn/browser/dist/bundle/index.js [app-client] (ecmascript, async loader)");
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!e.browserSupportsWebAuthn()) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("WebAuthn is not supported in this browser");
        this.meta.initAuthenticateResponse || (this.meta.initAuthenticateResponse = await this.initAuthenticateOnce.execute());
        var _this_meta_allowedCredentialsIds_map;
        let t = (_this_meta_allowedCredentialsIds_map = (_this_meta_allowedCredentialsIds = this.meta.allowedCredentialsIds) === null || _this_meta_allowedCredentialsIds === void 0 ? void 0 : _this_meta_allowedCredentialsIds.map((e)=>({
                type: "public-key",
                id: e
            }))) !== null && _this_meta_allowedCredentialsIds_map !== void 0 ? _this_meta_allowedCredentialsIds_map : this.meta.initAuthenticateResponse.options.allow_credentials;
        try {
            var _this_meta_setPasskeyAuthState, _this_meta;
            let r = await e.startAuthentication(this._transformInitAuthenticateOptionsToCamelCase({
                ...this.meta.initAuthenticateResponse.options,
                allow_credentials: t
            }));
            return (_this_meta_setPasskeyAuthState = (_this_meta = this.meta).setPasskeyAuthState) === null || _this_meta_setPasskeyAuthState === void 0 ? void 0 : _this_meta_setPasskeyAuthState.call(_this_meta, {
                status: "submitting-response"
            }), await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["l"], {
                relying_party: this.meta.initAuthenticateResponse.relying_party,
                challenge: this.meta.initAuthenticateResponse.options.challenge,
                authenticator_response: this._transformAuthenticationResponseToSnakeCase(r)
            });
        } catch (e) {
            if ("NotAllowedError" === e.name) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Passkey request timed out or rejected by user.", void 0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].PASSKEY_NOT_ALLOWED);
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async link() {
        let e = await __turbopack_context__.A("[project]/web3/web3_simple_demo/web/node_modules/@simplewebauthn/browser/dist/bundle/index.js [app-client] (ecmascript, async loader)");
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!e.browserSupportsWebAuthn()) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("WebAuthn is not supported in this browser");
        this.meta.initLinkResponse || (this.meta.initLinkResponse = await this.initLinkOnce.execute());
        try {
            var _this_meta_setPasskeyAuthState, _this_meta;
            let t = this.meta.initLinkResponse.options, r = await e.startRegistration(this._transformInitLinkOptionsToCamelCase(t));
            return (_this_meta_setPasskeyAuthState = (_this_meta = this.meta).setPasskeyAuthState) === null || _this_meta_setPasskeyAuthState === void 0 ? void 0 : _this_meta_setPasskeyAuthState.call(_this_meta, {
                status: "submitting-response"
            }), await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["m"], {
                relying_party: this.meta.initLinkResponse.relying_party,
                authenticator_response: this._transformRegistrationResponseToSnakeCase(r)
            });
        } catch (e) {
            if ("NotAllowedError" === e.name) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Passkey request timed out or rejected by user.", void 0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].PASSKEY_NOT_ALLOWED);
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async _initRegisterOnce(e) {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        let t = Zi(e);
        return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"], {
            token: this.meta.captchaToken
        }, {
            headers: {
                ...t
            }
        });
    }
    async _initAuthenticateOnce(e) {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        let t = Zi(e);
        return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["q"], {
            token: this.meta.captchaToken
        }, {
            headers: {
                ...t
            }
        });
    }
    async _initLinkOnce() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"], {});
    }
    _transformInitLinkOptionsToCamelCase(e) {
        var _e_exclude_credentials, _e_authenticator_selection, _e_authenticator_selection1, _e_authenticator_selection2, _e_authenticator_selection3, _e_extensions, _e_extensions_cred_props, _e_extensions1, _e_extensions2;
        return {
            rp: e.rp,
            user: {
                id: e.user.id,
                name: e.user.name,
                displayName: e.user.display_name
            },
            challenge: e.challenge,
            pubKeyCredParams: e.pub_key_cred_params.map((e)=>({
                    type: e.type,
                    alg: e.alg
                })),
            timeout: e.timeout,
            excludeCredentials: (_e_exclude_credentials = e.exclude_credentials) === null || _e_exclude_credentials === void 0 ? void 0 : _e_exclude_credentials.map((e)=>({
                    id: e.id,
                    type: e.type,
                    transports: e.transports
                })),
            authenticatorSelection: {
                authenticatorAttachment: (_e_authenticator_selection = e.authenticator_selection) === null || _e_authenticator_selection === void 0 ? void 0 : _e_authenticator_selection.authenticator_attachment,
                requireResidentKey: (_e_authenticator_selection1 = e.authenticator_selection) === null || _e_authenticator_selection1 === void 0 ? void 0 : _e_authenticator_selection1.require_resident_key,
                residentKey: (_e_authenticator_selection2 = e.authenticator_selection) === null || _e_authenticator_selection2 === void 0 ? void 0 : _e_authenticator_selection2.resident_key,
                userVerification: (_e_authenticator_selection3 = e.authenticator_selection) === null || _e_authenticator_selection3 === void 0 ? void 0 : _e_authenticator_selection3.user_verification
            },
            attestation: e.attestation,
            extensions: {
                appid: (_e_extensions = e.extensions) === null || _e_extensions === void 0 ? void 0 : _e_extensions.app_id,
                credProps: (_e_extensions1 = e.extensions) === null || _e_extensions1 === void 0 ? void 0 : (_e_extensions_cred_props = _e_extensions1.cred_props) === null || _e_extensions_cred_props === void 0 ? void 0 : _e_extensions_cred_props.rk,
                hmacCreateSecret: (_e_extensions2 = e.extensions) === null || _e_extensions2 === void 0 ? void 0 : _e_extensions2.hmac_create_secret
            }
        };
    }
    _transformRegistrationResponseToSnakeCase(e) {
        return {
            id: e.id,
            raw_id: e.rawId,
            response: {
                client_data_json: e.response.clientDataJSON,
                attestation_object: e.response.attestationObject,
                authenticator_data: e.response.authenticatorData
            },
            authenticator_attachment: e.authenticatorAttachment,
            client_extension_results: {
                app_id: e.clientExtensionResults.appid,
                cred_props: e.clientExtensionResults.credProps,
                hmac_create_secret: e.clientExtensionResults.hmacCreateSecret
            },
            type: e.type
        };
    }
    _transformInitAuthenticateOptionsToCamelCase(e) {
        var _e_allow_credentials, _e_extensions, _e_extensions1, _e_extensions2;
        return {
            rpId: e.rp_id,
            challenge: e.challenge,
            allowCredentials: ((_e_allow_credentials = e.allow_credentials) === null || _e_allow_credentials === void 0 ? void 0 : _e_allow_credentials.map((e)=>({
                    id: e.id,
                    type: e.type,
                    transports: e.transports
                }))) || [],
            timeout: e.timeout,
            extensions: {
                appid: (_e_extensions = e.extensions) === null || _e_extensions === void 0 ? void 0 : _e_extensions.app_id,
                credProps: (_e_extensions1 = e.extensions) === null || _e_extensions1 === void 0 ? void 0 : _e_extensions1.cred_props,
                hmacCreateSecret: (_e_extensions2 = e.extensions) === null || _e_extensions2 === void 0 ? void 0 : _e_extensions2.hmac_create_secret
            },
            userVerification: e.user_verification
        };
    }
    _transformAuthenticationResponseToSnakeCase(e) {
        return {
            id: e.id,
            raw_id: e.rawId,
            response: {
                client_data_json: e.response.clientDataJSON,
                authenticator_data: e.response.authenticatorData,
                signature: e.response.signature,
                user_handle: e.response.userHandle
            },
            authenticator_attachment: e.authenticatorAttachment,
            client_extension_results: {
                app_id: e.clientExtensionResults.appid,
                cred_props: e.clientExtensionResults.credProps,
                hmac_create_secret: e.clientExtensionResults.hmacCreateSecret
            },
            type: e.type
        };
    }
    constructor({ captchaToken: e, setPasskeyAuthState: t }){
        this.authenticateForRegistration = !1, this.initRegisterOnce = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["R"](this._initRegisterOnce.bind(this)), this.initAuthenticateOnce = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["R"](this._initAuthenticateOnce.bind(this)), this.initLinkOnce = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["R"](this._initLinkOnce.bind(this)), this.meta = {
            captchaToken: e,
            setPasskeyAuthState: t
        };
    }
}
class ho {
    async authenticate() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!this.meta.phoneNumber || !this.meta.smsCode) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("phone number and sms code must be set prior to calling authenticate.");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"], {
                phoneNumber: this.meta.phoneNumber,
                code: this.meta.smsCode,
                mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async link() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!this.meta.phoneNumber || !this.meta.smsCode) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("phone number and sms code must be set prior to calling authenticate.");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"], {
                phoneNumber: this.meta.phoneNumber,
                code: this.meta.smsCode
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async sendSmsCode(param) {
        let { phoneNumber: e, captchaToken: t, withPrivyUi: r } = param;
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (e && (this.meta.phoneNumber = e), t && (this.meta.captchaToken = t), !this.meta.phoneNumber) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("phone nNumber must be set when initialzing authentication.");
        let n = Zi(r);
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["v"], {
                phoneNumber: this.meta.phoneNumber,
                token: this.meta.captchaToken
            }, {
                headers: {
                    ...n
                }
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    constructor({ phoneNumber: e, captchaToken: t, disableSignup: r }){
        this.meta = {
            phoneNumber: e,
            captchaToken: t,
            disableSignup: r !== null && r !== void 0 ? r : !1
        };
    }
}
class po extends ho {
    async link() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        if (!this.meta.phoneNumber || !this.meta.smsCode || !this.meta.oldPhoneNumber) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Phone number, sms code, and an old phone number must be set prior to calling update.");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["w"], {
                old_phone_number: this.meta.oldPhoneNumber,
                new_phone_number: this.meta.phoneNumber,
                code: this.meta.smsCode
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    constructor(e, t, r){
        super({
            phoneNumber: t,
            captchaToken: r
        }), this.meta = {
            phoneNumber: t,
            captchaToken: r,
            oldPhoneNumber: e,
            disableSignup: !1
        };
    }
}
class mo {
    static parse(e) {
        try {
            return new mo(e);
        } catch (e) {
            return null;
        }
    }
    static throwIfNotWellFormedJwt(e) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$jose$2f$dist$2f$browser$2f$util$2f$decode_jwt$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["decodeJwt"](e), e;
    }
    get subject() {
        return this._decoded.sub;
    }
    get expiration() {
        return this._decoded.exp;
    }
    get issuer() {
        return this._decoded.iss;
    }
    get audience() {
        return this._decoded.aud;
    }
    isExpired() {
        let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0;
        return Date.now() >= 1e3 * (this.expiration - e);
    }
    constructor(e){
        this.value = e, this._decoded = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$jose$2f$dist$2f$browser$2f$util$2f$decode_jwt$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["decodeJwt"](e);
    }
}
class wo extends mo {
    static parse(e) {
        try {
            return new wo(e);
        } catch (e) {
            return null;
        }
    }
    get appId() {
        return this._decoded.aid ? this._decoded.aid : this.audience;
    }
}
let yo, go;
class fo extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["E"] {
    async initialize() {
        await this.importPromise, await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
    }
    async connect(e) {
        return e.showPrompt && await this.promptConnection(), await this.isConnected() ? this.getConnectedWallet() : null;
    }
    disconnect() {
        this.proxyProvider.walletProvider.disconnect(), this.onDisconnect();
    }
    get walletBranding() {
        return {
            name: this.displayName,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["B"],
            id: "com.coinbase.wallet"
        };
    }
    async promptConnection() {
        try {
            await this.importPromise;
            let e = await this.proxyProvider.request({
                method: "eth_requestAccounts"
            });
            if (!e || 0 === e.length || !e[0]) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"]("Unable to retrieve accounts");
            this.connected = !0, await this.syncAccounts([
                e[0]
            ]);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["k"])(e);
        }
    }
    constructor(e, t, r, n, a){
        super("base_account", e, t, r), this.connectorType = "base_account", this.walletClientType = "base_account", this.displayName = "Base", this.setBaseAccountSdk = a, this.proxyProvider = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"](void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.baseAccountConfig = {
            ...n,
            appChainIds: [
                t.id
            ].concat(e.map((e)=>e.id))
        }, yo ? (this.proxyProvider.setWalletProvider(yo.getProvider()), this.setBaseAccountSdk(yo), console.log("Base Account SDK Initialized")) : this.importPromise = __turbopack_context__.A("[project]/web3/web3_simple_demo/web/node_modules/@base-org/account/dist/index.js [app-client] (ecmascript, async loader)").then((param)=>{
            let { createBaseAccountSDK: e } = param;
            yo = e(this.baseAccountConfig), this.proxyProvider.setWalletProvider(yo.getProvider()), this.setBaseAccountSdk(yo), console.log("Base Account SDK Initialized");
        }).catch(console.error);
    }
}
let vo = [
    1,
    11155111,
    137,
    10,
    8453,
    84532,
    42161,
    7777777,
    43114,
    56
];
class Co extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["E"] {
    async initialize() {
        await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
    }
    async connect(e) {
        return e.showPrompt && await this.promptConnection(), await this.isConnected() ? this.getConnectedWallet() : null;
    }
    disconnect() {
        this.proxyProvider.walletProvider.disconnect(), this.onDisconnect();
    }
    get walletBranding() {
        return {
            name: this.displayName,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["l"],
            id: "com.coinbase.wallet"
        };
    }
    async promptConnection() {
        try {
            let e = await this.proxyProvider.request({
                method: "eth_requestAccounts"
            });
            if (!e || 0 === e.length || !e[0]) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"]("Unable to retrieve accounts");
            this.connected = !0, await this.syncAccounts([
                e[0]
            ]);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["k"])(e);
        }
    }
    updateConnectionPreference(e) {
        this.coinbaseWalletConfig = {
            ...this.coinbaseWalletConfig,
            preference: {
                ...this.coinbaseWalletConfig.preference,
                options: e
            }
        }, this.walletClientType = "smartWalletOnly" === e ? "coinbase_smart_wallet" : "coinbase_wallet", go = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$coinbase$2f$wallet$2d$sdk$2f$dist$2f$createCoinbaseWalletSDK$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCoinbaseWalletSDK"])({
            ...this.coinbaseWalletConfig
        }), this.proxyProvider.setWalletProvider(go.getProvider());
    }
    constructor(e, t, r, n){
        var _this_coinbaseWalletConfig_preference;
        if (super("coinbase_wallet", e, t, r), this.connectorType = "coinbase_wallet", this.displayName = "Coinbase Wallet", this.proxyProvider = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"](void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.coinbaseWalletConfig = {
            ...n,
            appChainIds: [
                t.id
            ].concat(e.map((e)=>e.id))
        }, this.walletClientType = "smartWalletOnly" === ((_this_coinbaseWalletConfig_preference = this.coinbaseWalletConfig.preference) === null || _this_coinbaseWalletConfig_preference === void 0 ? void 0 : _this_coinbaseWalletConfig_preference.options) ? "coinbase_smart_wallet" : "coinbase_wallet", "coinbase_smart_wallet" === this.walletClientType && (this.displayName = "Coinbase Smart Wallet"), !go) {
            var _this_coinbaseWalletConfig_preference1;
            var _this_coinbaseWalletConfig_appChainIds;
            let e = "eoaOnly" !== ((_this_coinbaseWalletConfig_preference1 = this.coinbaseWalletConfig.preference) === null || _this_coinbaseWalletConfig_preference1 === void 0 ? void 0 : _this_coinbaseWalletConfig_preference1.options) ? ((_this_coinbaseWalletConfig_appChainIds = this.coinbaseWalletConfig.appChainIds) !== null && _this_coinbaseWalletConfig_appChainIds !== void 0 ? _this_coinbaseWalletConfig_appChainIds : []).filter((e)=>!vo.includes(e)) : [];
            e.length > 0 && !e.every((e)=>__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$chains$2f$dist$2f$esm$2f$ethereum$2f$default$2d$supported$2d$chains$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_SUPPORTED_CHAIN_IDS"].has(e)) && console.info("The configured chains are not supported by Coinbase Smart Wallet: ".concat(e.join(", "))), go = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$coinbase$2f$wallet$2d$sdk$2f$dist$2f$createCoinbaseWalletSDK$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCoinbaseWalletSDK"])(this.coinbaseWalletConfig);
        }
        this.proxyProvider.setWalletProvider(go.getProvider());
    }
}
class ko extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["E"] {
    async initialize() {
        await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
    }
    async connect(e) {
        return await this.isConnected() ? (await this.proxyProvider.request({
            method: "wallet_switchEthereumChain",
            params: [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])((e === null || e === void 0 ? void 0 : e.chainId) || "0x1")
            ]
        }), this.getConnectedWallet()) : null;
    }
    get walletBranding() {
        return {
            name: "Privy Wallet",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["m"],
            id: "io.privy.wallet"
        };
    }
    disconnect() {
        this.connected = !1;
    }
    async promptConnection() {}
    constructor({ provider: e, chains: t, defaultChain: r, rpcConfig: n, imported: a, walletIndex: i }){
        super("privy", t, r, n), this.connectorType = "embedded", this.proxyProvider = e, this.walletIndex = i, a && (this.connectorType = "embedded_imported"), this.subscribeListeners();
    }
}
const Ao = [
    "eth_sign",
    "eth_populateTransactionRequest",
    "eth_signTransaction",
    "personal_sign",
    "eth_signTypedData_v4",
    "csw_signUserOperation",
    "secp256k1_sign"
];
class bo extends Error {
    constructor(e, t, r){
        super(e), this.code = t, this.data = r;
    }
}
class To extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$eventemitter3$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"] {
    async handleSendTransaction(e) {
        if (!e.params || !Array.isArray(e.params)) throw new bo("Invalid params for ".concat(e.method), 4200);
        let t = e.params[0];
        if (!await Vc() || !this.address) throw new bo("Disconnected", 4900);
        let { hash: r } = await Yc(t, {
            address: this.address
        });
        return r;
    }
    async handleSignTransaction(e) {
        if (!e.params || !Array.isArray(e.params)) throw new bo("Invalid params for ".concat(e.method), 4200);
        let t = e.params[0];
        if (!await Vc() || !this.address) throw new bo("Disconnected", 4900);
        let { signature: r } = await Gc(t, {
            address: this.address
        });
        return r;
    }
    handleSwitchEthereumChain(e) {
        let t;
        if (!e.params || !Array.isArray(e.params)) throw new bo("Invalid params for ".concat(e.method), 4200);
        if ("string" == typeof e.params[0]) t = e.params[0];
        else {
            if (!("chainId" in e.params[0]) || "string" != typeof e.params[0].chainId) throw new bo("Invalid params for ".concat(e.method), 4200);
            t = e.params[0].chainId;
        }
        this.chainId = Number(t), this.publicClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"])(this.chainId, this.chains, this.rpcConfig, {
            appId: this.appId
        }), this.emit("chainChanged", t);
    }
    async handlePersonalSign(e) {
        if (!e.params || !Array.isArray(e.params)) throw Error("Invalid params for personal_sign");
        let t = e.params[0], r = e.params[1], { signature: n } = await $c({
            message: t
        }, {
            address: r
        });
        return n;
    }
    async handleSignedTypedData(e) {
        if (!e.params || !Array.isArray(e.params)) throw Error("Invalid params for eth_signTypedData_v4");
        let t = e.params[0], r = "string" == typeof e.params[1] ? JSON.parse(e.params[1]) : e.params[1], { signature: n } = await Kc((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"])(r), {
            address: t
        });
        return n;
    }
    async handleEstimateGas(e) {
        if (!e.params || !Array.isArray(e.params)) throw Error("Invalid params for eth_estimateGas");
        delete e.params[0].gasPrice, delete e.params[0].maxFeePerGas, delete e.params[0].maxPriorityFeePerGas;
        let t = {
            ...e.params[0],
            chainId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(this.chainId)
        };
        var _t_from;
        return await this.publicClient.estimateGas({
            account: (_t_from = t.from) !== null && _t_from !== void 0 ? _t_from : this.address,
            ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$ethereum$2f$dist$2f$esm$2f$to$2d$viem$2d$transaction$2d$serializable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toViemTransactionSerializable"])(t)
        });
    }
    async request(e) {
        switch(console.debug("Embedded1193Provider.request() called with args", e), e.method){
            case "eth_accounts":
            case "eth_requestAccounts":
                return this.address ? [
                    this.address
                ] : [];
            case "eth_chainId":
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(this.chainId);
            case "eth_estimateGas":
                return this.handleEstimateGas(e);
            case "eth_sendTransaction":
                return this.handleSendTransaction(e);
            case "eth_signTransaction":
                return this.handleSignTransaction(e);
            case "wallet_switchEthereumChain":
                return this.handleSwitchEthereumChain(e);
            case "personal_sign":
                return this.handlePersonalSign(e);
            case "eth_signTypedData_v4":
                return this.handleSignedTypedData(e);
        }
        if (!((e)=>Ao.includes(e))(e.method)) return this.publicClient.request({
            method: e.method,
            params: e.params
        });
        {
            let t = await Vc();
            if (await Zc({
                address: this.address
            }), !t || !this.address) throw new bo("Disconnected", 4900);
            try {
                let r = {
                    method: e.method,
                    params: e.params
                }, n = this.walletAccount;
                return n && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(n) ? this.handleWalletApiRequest(r, n, t) : (await this.walletProxy.rpc({
                    accessToken: t,
                    entropyId: this.entropyId,
                    entropyIdVerifier: this.entropyIdVerifier,
                    chainType: "ethereum",
                    hdWalletIndex: this.walletIndex,
                    request: r
                })).response.data;
            } catch (e) {
                throw console.error(e), new bo("Disconnected", 4900);
            }
        }
    }
    async handleWalletApiRequest(e, t, r) {
        let n = this.privyClient;
        if (!n) throw new bo("Disconnected", 4900);
        if ("secp256k1_sign" === e.method) {
            let a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$rpc$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rpc"])(n, async (param)=>{
                let { message: e } = param;
                return this.walletProxy.signWithUserSigner({
                    accessToken: r,
                    message: e
                });
            }, {
                chain_type: "ethereum",
                method: "secp256k1_sign",
                wallet_id: t.id,
                params: {
                    hash: e.params[0]
                }
            });
            if ("secp256k1_sign" !== a.method) throw new bo("Invalid params for ".concat(e.method), 4200);
            return a.data.signature;
        }
        throw new bo("Method not supported: ".concat(e.method), 4200);
    }
    constructor({ walletProxy: e, address: t, entropyId: r, entropyIdVerifier: n, rpcConfig: a, chains: i, appId: o, chainId: s = 1, walletIndex: l, privyClient: c, walletAccount: d }){
        super(), this.walletProxy = e, this.address = t, this.entropyId = r, this.entropyIdVerifier = n, this.chainId = s, this.rpcConfig = a, this.chains = i, this.publicClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"])(s, this.chains, a, {
            appId: o
        }), this.rpcTimeoutDuration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["q"])(a, "privy"), this.appId = o, this.walletIndex = l, this.privyClient = c, this.walletAccount = d;
    }
}
function _o(e, t) {
    if (!Object.prototype.hasOwnProperty.call(e, t)) throw TypeError("attempted to use private field on non-instance");
    return e;
}
var Eo = 0;
class Io extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["E"] {
    async initialize() {
        await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
    }
    async connect(e) {
        return e.showPrompt && await this.promptConnection(), await this.isConnected() ? this.getConnectedWallet() : null;
    }
    get walletBranding() {
        return {
            name: this.providerDetail.info.name,
            icon: this.providerDetail.info.icon,
            id: this.providerDetail.info.rdns
        };
    }
    disconnect() {
        console.warn("Programmatic disconnect with ".concat(this.providerDetail.info.name, " is not yet supported."));
    }
    async promptConnection() {
        try {
            let e = await this.proxyProvider.request({
                method: "eth_requestAccounts"
            });
            if (!e || 0 === e.length || !e[0]) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"]("Unable to retrieve accounts");
            await this.syncAccounts([
                e[0]
            ]);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["k"])(e);
        }
    }
    constructor(e, t, r, n, a){
        super(a || "unknown", e, t, r), this.connectorType = "injected", this.proxyProvider = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"](void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.providerDetail = n;
        let i = n.provider;
        this.proxyProvider.setWalletProvider(i);
    }
}
var So = "__private_" + Eo++ + "__walletBranding";
class Uo extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["E"] {
    async initialize() {
        await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
    }
    async connect(e) {
        return e.showPrompt && await this.promptConnection(), await this.isConnected() ? this.getConnectedWallet() : null;
    }
    get walletBranding() {
        var _o_So;
        return (_o_So = _o(this, So)[So]) !== null && _o_So !== void 0 ? _o_So : {
            name: "Browser Extension",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"],
            id: "extension"
        };
    }
    disconnect() {
        console.warn("Programmatic disconnect with browser wallets is not yet supported.");
    }
    async promptConnection() {
        try {
            let e = await this.proxyProvider.request({
                method: "eth_requestAccounts"
            });
            if (!e || 0 === e.length || !e[0]) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"]("Unable to retrieve accounts");
            await this.syncAccounts([
                e[0]
            ]);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["k"])(e);
        }
    }
    constructor(e, t, r, n, a){
        super(a !== null && a !== void 0 ? a : "unknown", e, t, r), Object.defineProperty(this, So, {
            writable: !0,
            value: void 0
        }), this.connectorType = "injected", this.proxyProvider = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"](void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.proxyProvider.setWalletProvider(n), "metamask" === a ? _o(this, So)[So] = {
            name: "MetaMask",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["M"],
            id: "io.metamask"
        } : "phantom" === a && (_o(this, So)[So] = {
            name: "Phantom",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"],
            id: "phantom"
        });
    }
}
class Po extends Io {
    disconnect() {
        console.warn("MetaMask does not support programmatic disconnect.");
    }
    async promptConnection() {
        try {
            __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$device$2d$detect$2f$dist$2f$lib$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMobile"] || await this.proxyProvider.request({
                method: "wallet_requestPermissions",
                params: [
                    {
                        eth_accounts: {}
                    }
                ]
            });
            let e = await this.proxyProvider.request({
                method: "eth_requestAccounts"
            });
            if (!e || 0 === e.length || !e[0]) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"]("Unable to retrieve accounts");
            await this.syncAccounts([
                e[0]
            ]);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["k"])(e);
        }
    }
}
class Wo extends __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$eventemitter3$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"] {
    get wallets() {
        let e = new Set;
        return this.walletConnectors.flatMap((e)=>e.wallets).sort((e, t)=>e.connectedAt && t.connectedAt ? t.connectedAt - e.connectedAt : 0).filter((t)=>{
            let r = "".concat(t.address).concat(t.walletClientType).concat(t.connectorType).concat(t.meta.id);
            return !e.has(r) && (e.add(r), !0);
        });
    }
    async initialize(e) {
        var _this_externalWalletConfig_solana_connectors, _this_externalWalletConfig_solana_connectors__setOnConnectorsUpdated, _this_externalWalletConfig_solana_connectors1;
        if (this.initialized && !e || (e && this.removeAllConnectors(), this.externalWalletConfig.disableAllExternalWallets)) return;
        let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["v"])({
            store: this.store,
            walletList: this.walletList,
            externalWalletConfig: this.externalWalletConfig,
            walletChainType: this.walletChainType
        }).then((e)=>{
            e.forEach((param)=>{
                let { type: e, eip6963InjectedProvider: t, legacyInjectedProvider: r } = param;
                this.createEthereumWalletConnector({
                    connectorType: "injected",
                    walletClientType: e,
                    providers: {
                        eip6963InjectedProvider: t,
                        legacyInjectedProvider: r
                    }
                });
            });
        });
        for (let e of (this.walletList.includes("coinbase_wallet") && this.createEthereumWalletConnector({
            connectorType: "coinbase_wallet",
            walletClientType: "coinbase_wallet"
        }), this.walletList.includes("base_account") && this.createEthereumWalletConnector({
            connectorType: "base_account",
            walletClientType: "base_account"
        }), Object.values(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["w"])))!e.isInstalled && this.walletList.includes(e.client) && ([
            "ethereum-only",
            "ethereum-and-solana"
        ].includes(this.walletChainType) && e.chainTypes.includes("ethereum") && this.createEthereumWalletConnector({
            connectorType: "null",
            walletClientType: e.client,
            walletConfig: e
        }), [
            "ethereum-and-solana",
            "solana-only"
        ].includes(this.walletChainType) && e.chainTypes.includes("solana") && this.addSolanaWalletConnector(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"]({
            id: e.client,
            name: e.name
        })));
        this.externalWalletConfig.walletConnect.enabled && this.createEthereumWalletConnector({
            connectorType: "wallet_connect_v2",
            walletClientType: "unknown"
        }), (_this_externalWalletConfig_solana_connectors = this.externalWalletConfig.solana.connectors) === null || _this_externalWalletConfig_solana_connectors === void 0 ? void 0 : _this_externalWalletConfig_solana_connectors.get().forEach(this.addSolanaWalletConnector), (_this_externalWalletConfig_solana_connectors1 = this.externalWalletConfig.solana.connectors) === null || _this_externalWalletConfig_solana_connectors1 === void 0 ? void 0 : (_this_externalWalletConfig_solana_connectors__setOnConnectorsUpdated = _this_externalWalletConfig_solana_connectors1._setOnConnectorsUpdated) === null || _this_externalWalletConfig_solana_connectors__setOnConnectorsUpdated === void 0 ? void 0 : _this_externalWalletConfig_solana_connectors__setOnConnectorsUpdated.call(_this_externalWalletConfig_solana_connectors1, (e)=>{
            e === null || e === void 0 ? void 0 : e.forEach(this.addSolanaWalletConnector);
        }), await t, this.initialized = !0;
    }
    findWalletConnector(e, t, r) {
        var _this_walletConnectors_filter_find, _this_walletConnectors_filter_find1;
        return "wallet_connect_v2" === e ? (_this_walletConnectors_filter_find = this.walletConnectors.filter(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"]).find((t)=>t.connectorType === e && (!r || t.wallets.some((e)=>e.address === r)))) !== null && _this_walletConnectors_filter_find !== void 0 ? _this_walletConnectors_filter_find : null : (_this_walletConnectors_filter_find1 = this.walletConnectors.filter(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"]).find((n)=>n.connectorType === e && n.walletClientType === t && (!r || n.wallets.some((e)=>e.address === r)))) !== null && _this_walletConnectors_filter_find1 !== void 0 ? _this_walletConnectors_filter_find1 : null;
    }
    findSolanaWalletConnector(e) {
        var _this_walletConnectors_filter_find;
        return (_this_walletConnectors_filter_find = this.walletConnectors.filter(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["z"]).find((t)=>"unknown" === t.walletClientType ? t.walletBranding.id === e : t.walletClientType === e)) !== null && _this_walletConnectors_filter_find !== void 0 ? _this_walletConnectors_filter_find : null;
    }
    findEmbeddedWalletConnectors() {
        return this.walletConnectors.filter((e)=>"embedded" === e.connectorType);
    }
    findImportedWalletConnectors() {
        return this.walletConnectors.filter((e)=>"embedded_imported" === e.connectorType);
    }
    onInitialized(e) {
        e.wallets.forEach((e)=>{
            let t = this.storedConnections.find((t)=>t.address === e.address && t.connectorType === e.connectorType && ("solana" === e.type && "unknown" === t.walletClientType && "unknown" === e.walletClientType ? e.meta.id === t.id : t.walletClientType === e.walletClientType));
            t && (e.connectedAt = t.connectedAt);
        }), this.emit("walletsUpdated"), this.emit("connectorInitialized");
    }
    onWalletsUpdated(e) {
        e.initialized && this.emit("walletsUpdated");
    }
    addEmbeddedWalletConnectors(param) {
        let { walletProxy: e, user: t, embeddedWallets: r, defaultChain: n, appId: a, privyClient: i } = param;
        let { entropyId: o, entropyIdVerifier: s } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(t);
        for (let t of r){
            let r = this.findEmbeddedWalletConnectors().find((e)=>e.walletIndex === t.walletIndex);
            if (r && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(r)) r.proxyProvider.walletProxy = e;
            else {
                let r = new ko({
                    provider: new To({
                        walletProxy: e,
                        address: t.address,
                        entropyId: o,
                        entropyIdVerifier: s,
                        rpcConfig: this.rpcConfig,
                        chains: this.chains,
                        appId: a,
                        chainId: n.id,
                        walletIndex: t.walletIndex,
                        privyClient: i,
                        walletAccount: t
                    }),
                    chains: this.chains,
                    defaultChain: n,
                    rpcConfig: this.rpcConfig,
                    imported: !1,
                    walletIndex: t.walletIndex
                });
                this.addWalletConnector(r);
            }
        }
    }
    addImportedWalletConnector(e, t, r, n) {
        let a = this.findWalletConnector("embedded_imported", "privy", t);
        if (a && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(a)) a.proxyProvider.walletProxy = e;
        else {
            let a = new ko({
                provider: new To({
                    walletProxy: e,
                    address: t,
                    entropyId: t,
                    entropyIdVerifier: "ethereum-address-verifier",
                    walletIndex: 0,
                    rpcConfig: this.rpcConfig,
                    chains: this.chains,
                    appId: n,
                    chainId: r.id
                }),
                chains: this.chains,
                walletIndex: 0,
                defaultChain: r,
                rpcConfig: this.rpcConfig,
                imported: !0
            });
            this.addWalletConnector(a);
        }
    }
    removeEmbeddedWalletConnectors() {
        this.walletConnectors = this.walletConnectors.filter((e)=>"embedded" !== e.connectorType), this.storedConnections = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["J"])(), this.emit("walletsUpdated");
    }
    removeImportedWalletConnectors() {
        let e = this.findImportedWalletConnectors();
        e.length && (e.forEach((e)=>{
            let t = this.walletConnectors.indexOf(e);
            this.walletConnectors.splice(t, 1);
        }), this.storedConnections = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["J"])(), this.emit("walletsUpdated"));
    }
    async createEthereumWalletConnector(param) {
        let { connectorType: e, walletClientType: t, providers: r, walletConfig: n } = param;
        let a = this.findWalletConnector(e, t);
        if (a && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(a)) return a instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"] && a.resetConnection(t), a;
        let i = (()=>"injected" !== e ? "coinbase_wallet" === e ? new Co(this.chains, this.defaultChain, this.rpcConfig, this.externalWalletConfig.coinbaseWallet.config) : "base_account" === e ? new fo(this.chains, this.defaultChain, this.rpcConfig, this.externalWalletConfig.baseAccount.config, this.setBaseAccountSdk) : "null" !== e ? new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"]({
                walletConnectCloudProjectId: this.walletConnectCloudProjectId,
                rpcConfig: this.rpcConfig,
                chains: this.chains,
                defaultChain: this.defaultChain,
                shouldEnforceDefaultChainOnConnect: this.shouldEnforceDefaultChainOnConnect,
                privyAppId: this.privyAppId,
                privyAppName: this.privyAppName,
                walletClientType: t
            }) : n ? new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["K"]({
                id: n.client,
                name: n.name,
                defaultChain: this.defaultChain,
                walletClientType: n.client
            }) : null : "metamask" === t && (r === null || r === void 0 ? void 0 : r.eip6963InjectedProvider) ? new Po(this.chains, this.defaultChain, this.rpcConfig, r === null || r === void 0 ? void 0 : r.eip6963InjectedProvider, "metamask") : "metamask" === t && (r === null || r === void 0 ? void 0 : r.legacyInjectedProvider) ? new Uo(this.chains, this.defaultChain, this.rpcConfig, r === null || r === void 0 ? void 0 : r.legacyInjectedProvider, "metamask") : "phantom" === t && (r === null || r === void 0 ? void 0 : r.legacyInjectedProvider) ? new Uo(this.chains, this.defaultChain, this.rpcConfig, r === null || r === void 0 ? void 0 : r.legacyInjectedProvider, "phantom") : (r === null || r === void 0 ? void 0 : r.legacyInjectedProvider) && "unknown_browser_extension" === t ? new Uo(this.chains, this.defaultChain, this.rpcConfig, r === null || r === void 0 ? void 0 : r.legacyInjectedProvider) : (r === null || r === void 0 ? void 0 : r.eip6963InjectedProvider) ? new Io(this.chains, this.defaultChain, this.rpcConfig, r === null || r === void 0 ? void 0 : r.eip6963InjectedProvider, t) : void 0)();
        return i && this.addWalletConnector(i), i || null;
    }
    addWalletConnector(e) {
        this.walletConnectors.push(e), e.on("initialized", ()=>this.onInitialized(e)), e.on("walletsUpdated", ()=>this.onWalletsUpdated(e)), e.initialize().catch((e)=>{
            console.debug("Failed to initialize connector", e);
        });
    }
    setWalletList(e) {
        this.walletList = e, this.initialized && this.initialize(!0).catch(console.error);
    }
    removeAllConnectors() {
        for (let e of this.walletConnectors)e.removeAllListeners();
        this.walletConnectors = [];
    }
    constructor(e, t, r, n, a, i, o, s, l, c, d, u){
        super(), this.addSolanaWalletConnector = async (e)=>{
            let t = this.findSolanaWalletConnector(e.walletClientType);
            if (!t || "null" === t.connectorType) {
                if ("null" === (t === null || t === void 0 ? void 0 : t.connectorType)) {
                    let e = this.walletConnectors.indexOf(t);
                    this.walletConnectors.splice(e, 1);
                }
                this.addWalletConnector(e);
            }
        }, this.privyAppId = e, this.walletConnectCloudProjectId = t, this.rpcConfig = r, this.chains = n, this.defaultChain = a, this.walletConnectors = [], this.initialized = !1, this.store = i, this.walletList = o, this.shouldEnforceDefaultChainOnConnect = s, this.externalWalletConfig = l, this.privyAppName = c, this.walletChainType = u || "ethereum-only", this.setBaseAccountSdk = d, this.storedConnections = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["J"])();
    }
}
let xo = [
    __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["z"],
    __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["A"],
    __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["B"]
];
class No {
    async get(e, t) {
        try {
            return await this.baseFetch(e, t);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async post(e, t, r) {
        try {
            return await this.baseFetch(e, {
                method: "POST",
                ...t ? {
                    body: t
                } : {},
                ...r
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async delete(e, t) {
        try {
            return await this.baseFetch(e, {
                method: "DELETE",
                ...t
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    constructor({ appId: e, appClientId: t, client: r, defaults: n }){
        this.appId = e, this.appClientId = t, this.clientAnalyticsId = r.clientAnalyticsId, this.sdkVersion = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["V"], this.client = r, this.defaults = n, this.fallbackApiUrl = r.fallbackApiUrl, this.baseFetch = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$ofetch$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ofetch"].create({
            baseURL: this.defaults.baseURL,
            timeout: this.defaults.timeout,
            retry: 3,
            retryDelay: 500,
            retryStatusCodes: [
                408,
                409,
                425,
                500,
                502,
                503,
                504
            ],
            credentials: "include",
            onRequest: async (param)=>{
                let { request: e, options: t } = param;
                let r = new Headers(t.headers);
                r.set("privy-app-id", this.appId), this.appClientId && r.set("privy-client-id", this.appClientId), r.set("privy-ca-id", this.clientAnalyticsId || ""), r.set("privy-client", "react-auth:".concat(this.sdkVersion));
                let n = xo.includes(e.toString());
                if (!r.has("authorization")) {
                    let e = await this.client.getAccessToken({
                        disableAutoRefresh: n
                    });
                    null !== e && r.set("authorization", "Bearer ".concat(e));
                }
                t.headers = r, t.retryDelay && "number" == typeof t.retryDelay && (t.retryDelay = 3 * t.retryDelay);
            },
            onRequestError: (param)=>{
                let { error: e } = param;
                if (e instanceof DOMException && "AbortError" === e.name) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"];
            }
        });
    }
}
let Ro = /paymaster\.biconomy\.io\/api/i, Oo = {
    mode: "SPONSORED",
    calculateGasLimits: !0,
    expiryDuration: 300,
    sponsorshipInfo: {
        webhookData: {},
        smartAccountInfo: {
            name: "BICONOMY",
            version: "2.0.0"
        }
    }
};
const Mo = (e, t)=>e && Ro.test(e) ? Oo : t && t.policy_id ? {
        policyId: t.policy_id
    } : void 0, Fo = (e)=>{
    var _e_allow_credentials, _e_extensions, _e_extensions1, _e_extensions2;
    return {
        rpId: e.rp_id,
        challenge: e.challenge,
        allowCredentials: ((_e_allow_credentials = e.allow_credentials) === null || _e_allow_credentials === void 0 ? void 0 : _e_allow_credentials.map((e)=>({
                id: e.id,
                type: e.type,
                transports: e.transports
            }))) || [],
        timeout: e.timeout,
        extensions: {
            appid: (_e_extensions = e.extensions) === null || _e_extensions === void 0 ? void 0 : _e_extensions.app_id,
            credProps: (_e_extensions1 = e.extensions) === null || _e_extensions1 === void 0 ? void 0 : _e_extensions1.cred_props,
            hmacCreateSecret: (_e_extensions2 = e.extensions) === null || _e_extensions2 === void 0 ? void 0 : _e_extensions2.hmac_create_secret
        },
        userVerification: e.user_verification
    };
};
class Lo {
    async authenticate() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["C"], {
                token: this.meta.token
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async link() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["D"], {
                token: this.meta.token
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    constructor(e){
        this.meta = {
            token: e
        };
    }
}
class Do {
    getOrCreateGuestCredential(e) {
        let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["U"])(e);
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["N"])()) {
            if (__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(t)) return __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(t);
            {
                let e = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$jose$2f$dist$2f$browser$2f$util$2f$base64url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__base64url$3e$__["base64url"].encode((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Q"])(32));
                return __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put(t, e), e;
            }
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$jose$2f$dist$2f$browser$2f$util$2f$base64url$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__base64url$3e$__["base64url"].encode((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Q"])(32));
    }
    async authenticate() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["E"], {
                guest_credential: this.meta.guestCredential
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async link() {
        throw Error("Linking is not supported for the guest flow");
    }
    constructor(e){
        this.meta = {
            guestCredential: this.getOrCreateGuestCredential(e)
        };
    }
}
function qo() {
    return !(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$device$2d$detect$2f$dist$2f$lib$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSafari"] && window.location.origin.startsWith("http://localhost"));
}
const zo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])(()=>({
        identityToken: null
    }));
function Bo() {
    let { identityToken: e } = zo();
    return {
        identityToken: e
    };
}
var jo, Ho = ((jo = {}).PRIVY = "privy_access_token", jo.CUSTOMER = "customer_access_token", jo);
class Vo {
    get token() {
        return this.privyAccessToken || this.customerAccessToken;
    }
    getToken(e) {
        return "privy_access_token" === e ? this.privyAccessToken : this.customerAccessToken;
    }
    get customerAccessToken() {
        return this._getToken(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Y"]);
    }
    get privyAccessToken() {
        return this._getToken(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Z"]);
    }
    _getToken(e) {
        try {
            let t = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(e);
            return "string" == typeof t ? mo.throwIfNotWellFormedJwt(t) : null;
        } catch (e) {
            return console.error(e), this.destroyLocalState(), null;
        }
    }
    get refreshToken() {
        try {
            let e = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"]);
            return "string" == typeof e ? e : null;
        } catch (e) {
            return console.error(e), this.destroyLocalState(), null;
        }
    }
    getProviderAccessToken(e) {
        try {
            let t = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"])(e));
            if ("string" != typeof t) return null;
            {
                let r = new mo(t);
                return r.isExpired() ? (__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"])(e)), null) : r.value;
            }
        } catch (e) {
            return console.error(e), null;
        }
    }
    get mightHaveServerCookies() {
        try {
            let e = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a0"]);
            return void 0 !== e && e.length > 0;
        } catch (e) {
            console.error(e);
        }
        return !1;
    }
    hasRefreshCredentials() {
        let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "privy_access_token";
        let t = "string" == typeof this.getToken(e), r = "string" == typeof this.refreshToken && this.refreshToken !== __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a1"];
        return this.mightHaveServerCookies || t && r;
    }
    hasActiveAccessToken(e) {
        let t = mo.parse(this.getToken(e));
        return null !== t && !t.isExpired(30);
    }
    authenticate(e) {
        return this.authenticateOnce.execute(e);
    }
    link(e) {
        return this.linkOnce.execute(e);
    }
    refresh() {
        return this.refreshOnce.execute();
    }
    destroy() {
        return this.destroyOnce.execute();
    }
    storeProviderAccessToken(e, t) {
        "string" == typeof t ? __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"])(e), t) : __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"])(e));
    }
    updateIdentityToken(e) {
        "string" == typeof e ? this.storeIdentityToken(e) : this.clearIdentityToken();
    }
    async _authenticate(e) {
        try {
            let t = await e.authenticate(), { user: r, is_new_user: n, oauth_tokens: a } = t;
            this.handleTokenResponse(t);
            let i = a ? {
                provider: a.provider,
                accessToken: a.access_token,
                accessTokenExpiresInSeconds: a.access_token_expires_in_seconds,
                refreshToken: a.refresh_token,
                refreshTokenExpiresInSeconds: a.refresh_token_expires_in_seconds,
                scopes: a.scopes
            } : void 0;
            return this._trackAuthenticateEvents(e, n), {
                user: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(r),
                isNewUser: n,
                oAuthTokens: i
            };
        } catch (e) {
            throw console.warn("Error authenticating session"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    _trackAuthenticateEvents(e, t) {
        let r = function(e) {
            return e instanceof Ji ? "email" : e instanceof ho ? "sms" : e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["X"] ? "siwe" : e instanceof Do ? "guest" : e instanceof Lo ? "custom_auth" : e instanceof ao ? e.meta.provider : null;
        }(e);
        r && this.client && this.client.createAnalyticsEvent({
            eventName: "sdk_authenticate",
            payload: {
                method: r,
                isNewUser: t
            }
        }), "siwe" === r && this.client && this.client.createAnalyticsEvent({
            eventName: "sdk_authenticate_siwe",
            payload: {
                connectorType: e.meta.connectorType,
                walletClientType: e.meta.walletClientType
            }
        });
    }
    async _link(e) {
        try {
            let t = await e.link(), r = t.oauth_tokens, n = r ? {
                provider: r.provider,
                accessToken: r.access_token,
                accessTokenExpiresInSeconds: r.access_token_expires_in_seconds,
                refreshToken: r.refresh_token,
                refreshTokenExpiresInSeconds: r.refresh_token_expires_in_seconds,
                scopes: r.scopes
            } : void 0;
            return {
                user: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(t),
                oAuthTokens: n
            };
        } catch (e) {
            throw console.warn("Error linking account"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async _refresh() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Session has no API instance");
        if (!this.client) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Session has no PrivyClient instance");
        await this.client.getAccessToken({
            disableAutoRefresh: !0
        });
        let e = this.token, t = this.refreshToken;
        if (this.client.useServerCookies && !this.mightHaveServerCookies && this.token && window.location.origin === this.client.apiUrl) return this.destroyLocalState(), null;
        try {
            let r;
            if (!(e && t || this.mightHaveServerCookies)) return null;
            {
                let n = {};
                e && (n.authorization = "Bearer ".concat(e)), r = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["z"], t ? {
                    refresh_token: t
                } : {}, {
                    headers: n
                });
            }
            return this.handleTokenResponse(r), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(r.user);
        } catch (e) {
            if (e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["G"] && e.privyErrorCode === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MISSING_OR_INVALID_TOKEN) return console.warn("Unable to refresh tokens - token is missing or no longer valid"), this.destroyLocalState(), null;
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    handleTokenResponse(e) {
        e.session_update_action && "set" !== e.session_update_action ? "clear" === e.session_update_action ? this.destroyLocalState() : "ignore" === e.session_update_action && (e.token && (this.storeCustomerAccessToken(e.token), this.storePrivyAccessToken(e.privy_access_token)), e.identity_token && this.storeIdentityToken(e.identity_token)) : this._storeAllTokens(e);
    }
    _storeAllTokens(e) {
        this.storeRefreshToken(e.refresh_token), this.storeCustomerAccessToken(e.token), this.storePrivyAccessToken(e.privy_access_token), e.identity_token && this.storeIdentityToken(e.identity_token);
    }
    async _destroy() {
        try {
            var _this_api;
            await ((_this_api = this.api) === null || _this_api === void 0 ? void 0 : _this_api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["A"], {
                refresh_token: this.refreshToken
            }));
        } catch (e) {
            console.warn("Error destroying session");
        }
        this.destroyLocalState();
    }
    destroyLocalState() {
        this.storeRefreshToken(null), this.storeCustomerAccessToken(null), this.storePrivyAccessToken(null), this.clearIdentityToken();
    }
    storeCustomerAccessToken(e) {
        var _this_client_onDeleteCustomerAccessToken, _this_client;
        if ("string" == typeof e) {
            var _this_client1, _this_client_onStoreCustomerAccessToken, _this_client2;
            let t = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Y"]);
            if (__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Y"], e), !((_this_client1 = this.client) === null || _this_client1 === void 0 ? void 0 : _this_client1.useServerCookies)) {
                var _mo_parse;
                let t = (_mo_parse = mo.parse(e)) === null || _mo_parse === void 0 ? void 0 : _mo_parse.expiration;
                __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].set(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a2"], e, {
                    sameSite: "Strict",
                    secure: qo(),
                    expires: t ? new Date(1e3 * t) : void 0
                });
            }
            t !== e && ((_this_client2 = this.client) === null || _this_client2 === void 0 ? void 0 : (_this_client_onStoreCustomerAccessToken = _this_client2.onStoreCustomerAccessToken) === null || _this_client_onStoreCustomerAccessToken === void 0 ? void 0 : _this_client_onStoreCustomerAccessToken.call(_this_client2, e));
        } else __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Y"]), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a2"]), (_this_client = this.client) === null || _this_client === void 0 ? void 0 : (_this_client_onDeleteCustomerAccessToken = _this_client.onDeleteCustomerAccessToken) === null || _this_client_onDeleteCustomerAccessToken === void 0 ? void 0 : _this_client_onDeleteCustomerAccessToken.call(_this_client);
    }
    storeRefreshToken(e) {
        var _this_client;
        "string" == typeof e ? (__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"], e), ((_this_client = this.client) === null || _this_client === void 0 ? void 0 : _this_client.useServerCookies) || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].set(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a0"], "t", {
            sameSite: "Strict",
            secure: qo(),
            expires: 30
        })) : (__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"]), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a3"]), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a0"]));
    }
    storePrivyAccessToken(e) {
        "string" == typeof e ? __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Z"], e) : __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Z"]);
    }
    storeIdentityToken(e) {
        var _this_client, _mo_parse;
        if (zo.setState({
            identityToken: e
        }), (_this_client = this.client) === null || _this_client === void 0 ? void 0 : _this_client.useServerCookies) return;
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a4"], e);
        let t = (_mo_parse = mo.parse(e)) === null || _mo_parse === void 0 ? void 0 : _mo_parse.expiration;
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].set(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a5"], e, {
            sameSite: "Strict",
            secure: qo(),
            expires: t ? new Date(1e3 * t) : void 0
        });
    }
    clearIdentityToken() {
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a4"]), zo.setState({
            identityToken: null
        }), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a5"]);
    }
    constructor(){
        this.authenticateOnce = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["R"](async (e)=>this._authenticate(e)), this.linkOnce = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["R"](async (e)=>this._link(e)), this.refreshOnce = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["R"](this._refresh.bind(this)), this.destroyOnce = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["R"](this._destroy.bind(this));
    }
}
let $o;
var Ko = 0, Go = "__private_" + Ko++ + "__getOrGenerateClientAnalyticsId";
class Yo {
    getAppId() {
        return this.appId;
    }
    initializeConnectorManager(param) {
        let { walletConnectCloudProjectId: e, rpcConfig: t, chains: r, defaultChain: n, store: a, walletList: i, shouldEnforceDefaultChainOnConnect: o, externalWalletConfig: s, appName: l, walletChainType: c, setBaseAccountSdk: d } = param;
        this.connectors || (this.connectors = new Wo(this.appId, e, t, r, n, a, i, o, s, l, d, c));
    }
    generateApi() {
        let e = new No({
            appId: this.appId,
            appClientId: this.appClientId,
            client: this,
            defaults: {
                baseURL: this.apiUrl,
                timeout: this.timeout
            }
        });
        return this.session.api = e, e;
    }
    updateApiUrl(e) {
        this.apiUrl = e || this.fallbackApiUrl, this.api = this.generateApi(), e && (this.useServerCookies = !0);
    }
    authenticate() {
        if (!this.authFlow) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("No auth flow in progress.");
        return this.session.authenticate(this.authFlow);
    }
    async link() {
        if (!this.authFlow) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("No auth flow in progress.");
        let { oAuthTokens: e } = await this.session.link(this.authFlow);
        return {
            user: await this.getAuthenticatedUser(),
            oAuthTokens: e
        };
    }
    storeProviderAccessToken(e, t) {
        this.session.storeProviderAccessToken(e, t);
    }
    getProviderAccessToken(e) {
        return this.session.getProviderAccessToken(e);
    }
    async logout() {
        await this.session.destroy(), this.authFlow = void 0;
    }
    clearProviderAcccessTokens(e) {
        e.linkedAccounts.filter((e)=>"cross_app" === e.type).forEach((e)=>{
            this.storeProviderAccessToken(e.providerApp.id, null);
        });
    }
    startAuthFlow(e) {
        return e.api = this.api, this.authFlow = e, this.authFlow;
    }
    async initMfaSmsVerification() {
        try {
            await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"], {
                action: "verify"
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async initMfaPasskeyVerification() {
        try {
            let e = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["I"], {});
            return Fo(e.options);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async getCrossAppProviderDetails(e) {
        try {
            return this._cachedProviderAppDetails[e] || (this._cachedProviderAppDetails[e] = await this.api.get("/api/v1/apps/".concat(e, "/cross-app/details"))), this._cachedProviderAppDetails[e];
        } catch (e) {
            console.error("Error fetching cross app provider details", e);
        }
    }
    async acceptTerms() {
        try {
            let e = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["J"], {});
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(e);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async unlinkEmail(e) {
        try {
            let t = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["K"], {
                address: e
            });
            var _ref;
            return (_ref = await this.getAuthenticatedUser()) !== null && _ref !== void 0 ? _ref : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(t);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async unlinkPhone(e) {
        try {
            let t = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["L"], {
                phoneNumber: e
            });
            var _ref;
            return (_ref = await this.getAuthenticatedUser()) !== null && _ref !== void 0 ? _ref : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(t);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async unlinkEthereumWallet(e) {
        try {
            let t = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["M"], {
                address: e
            });
            var _ref;
            return (_ref = await this.getAuthenticatedUser()) !== null && _ref !== void 0 ? _ref : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(t);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async unlinkSolanaWallet(e) {
        try {
            let t = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["N"], {
                address: e
            });
            var _ref;
            return (_ref = await this.getAuthenticatedUser()) !== null && _ref !== void 0 ? _ref : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(t);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async unlinkOAuth(e, t) {
        try {
            let r = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["O"], {
                provider: e,
                subject: t
            });
            var _ref;
            return (_ref = await this.getAuthenticatedUser()) !== null && _ref !== void 0 ? _ref : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(r);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async unlinkFarcaster(e) {
        try {
            let t = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Q"], {
                fid: e
            });
            var _ref;
            return (_ref = await this.getAuthenticatedUser()) !== null && _ref !== void 0 ? _ref : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(t);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async unlinkTelegram(e) {
        try {
            let t = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["R"], {
                telegram_user_id: e
            });
            var _ref;
            return (_ref = await this.getAuthenticatedUser()) !== null && _ref !== void 0 ? _ref : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(t);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async revokeDelegatedWallet() {
        try {
            await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["S"], {});
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async createAnalyticsEvent(param) {
        let { eventName: e, payload: t, timestamp: r, options: n } = param;
        if ("undefined" != typeof window) try {
            var _n_keepAlive;
            this.clientAnalyticsId || console.warn("No client analytics id set, refusing to send analytics event"), await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["B"], {
                event_name: e,
                client_id: this.clientAnalyticsId,
                payload: {
                    ...t || {},
                    clientTimestamp: r ? r.toISOString() : (new Date).toISOString()
                }
            }, {
                retry: -1,
                keepalive: (_n_keepAlive = n === null || n === void 0 ? void 0 : n.keepAlive) !== null && _n_keepAlive !== void 0 ? _n_keepAlive : !1
            });
        } catch (e) {
            console.log("Unable to submit event. This is not an issue.");
        }
    }
    async signMoonpayOnRampUrl(e) {
        try {
            return this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], e);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async initCoinbaseOnRamp(e) {
        try {
            return this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["U"], e);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async getCoinbaseOnRampStatus(param) {
        let { partnerUserId: e } = param;
        try {
            return this.api.get("".concat(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["V"], "?partnerUserId=").concat(e));
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async getAuthenticatedUser() {
        return this.session.hasRefreshCredentials() ? this.session.refresh() : null;
    }
    async getAccessToken(e) {
        return await this.getPrivyAccessToken(e) || await this.getCustomerAccessToken(e);
    }
    async getCustomerAccessToken(e) {
        return await this._getToken(Ho.CUSTOMER, e);
    }
    async getPrivyAccessToken(e) {
        return await this._getToken(Ho.PRIVY, e);
    }
    async _getToken(e, t) {
        var _wo_parse;
        return this.session.getToken(e) ? this.session.hasActiveAccessToken(e) ? this.session.hasRefreshCredentials(e) ? ((_wo_parse = wo.parse(this.session.getToken(e))) === null || _wo_parse === void 0 ? void 0 : _wo_parse.appId) !== this.appId ? (await this.logout(), null) : this.session.getToken(e) : (this.session.destroyLocalState(), null) : !(t === null || t === void 0 ? void 0 : t.disableAutoRefresh) && this.session.hasRefreshCredentials(e) ? (await this.session.refresh(), this.session.getToken(e)) : null : null;
    }
    async getSmartWalletsConfig() {
        try {
            let e = {}, t = this.session.token;
            t && (e.authorization = "Bearer ".concat(t));
            let r = await this.api.get("/api/v1/apps/".concat(this.appId, "/smart_wallets"), {
                baseURL: this.fallbackApiUrl,
                headers: e
            });
            return r.enabled ? {
                enabled: r.enabled,
                smartWalletVersion: r.smart_wallet_version,
                smartWalletType: r.smart_wallet_type,
                configuredNetworks: r.configured_networks.map((e)=>({
                        chainId: e.chain_id,
                        bundlerUrl: e.bundler_url,
                        paymasterUrl: e.paymaster_url,
                        paymasterContext: Mo(e.paymaster_url, e.paymaster_context)
                    }))
            } : {
                enabled: r.enabled
            };
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async getUsdTokenPrice(e) {
        try {
            return (await this.api.get("/api/v1/token_price?chainId=".concat(e.id, "&tokenSymbol=").concat(e.nativeCurrency.symbol))).usd;
        } catch (t) {
            return void console.error("Unable to fetch token price for chain with id ".concat(e.id));
        }
    }
    async getUsdPriceForSol() {
        try {
            return (await this.api.get("/api/v1/token_price?chainId=0&tokenSymbol=SOL")).usd;
        } catch (e) {
            return void console.error("Unable to fetch token price for SOL");
        }
    }
    async getSplTokenMetadata(param) {
        let { mintAddress: e, cluster: t } = param;
        try {
            return await this.api.get("/api/v1/spl_token_info?mint_address=".concat(e, "&cluster=").concat(t));
        } catch (r) {
            return void console.error("Unable to fetch token metadata for ".concat(t, ":").concat(e));
        }
    }
    async requestFarcasterSignerStatus(e) {
        try {
            return await this.api.post("/api/v1/farcaster/signer/status", {
                ed25519_public_key: e
            });
        } catch (e) {
            throw console.error("Unable to fetch Farcaster signer status"), e;
        }
    }
    async generateSiweNonce(param) {
        let { address: e, captchaToken: t } = param;
        try {
            return (await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"], {
                address: e,
                token: t
            })).nonce;
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async authenticateWithSiweInternal(param) {
        let { message: e, signature: t, chainId: r, walletClientType: n, connectorType: a, mode: i } = param;
        return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["X"], {
            message: e,
            signature: t,
            chainId: r,
            walletClientType: n,
            connectorType: a,
            mode: i
        });
    }
    async linkWithSiweInternal(param) {
        let { message: e, signature: t, chainId: r, walletClientType: n, connectorType: a } = param;
        return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Y"], {
            message: e,
            signature: t,
            chainId: r,
            walletClientType: n,
            connectorType: a
        });
    }
    async linkSmartWallet(param) {
        let { message: e, signature: t, smartWalletType: r, smartWalletVersion: n } = param;
        try {
            let a = await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Z"], {
                message: e,
                signature: t,
                smart_wallet_type: r,
                smart_wallet_version: n
            });
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(a);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async linkWithSiwe(param) {
        let { message: e, signature: t, chainId: r, walletClientType: n, connectorType: a } = param;
        try {
            let i = await this.linkWithSiweInternal({
                message: e,
                signature: t,
                chainId: r,
                walletClientType: n,
                connectorType: a
            });
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(i);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async generateSiwsNonce(param) {
        let { address: e, captchaToken: t } = param;
        try {
            return (await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"], {
                address: e,
                token: t
            })).nonce;
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async authenticateWithSiwsInternal(param) {
        let { message: e, signature: t, walletClientType: r, connectorType: n, mode: a, messageType: i = "plain" } = param;
        return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"], {
            message: e,
            signature: t,
            walletClientType: r,
            connectorType: n,
            mode: a,
            message_type: i
        });
    }
    async authenticateWithSiws(param) {
        let { message: e, signature: t, walletClientType: r, connectorType: n, mode: a, messageType: i = "plain" } = param;
        let o = await this.authenticateWithSiwsInternal({
            message: e,
            signature: t,
            walletClientType: r,
            connectorType: n,
            mode: a,
            messageType: i
        });
        this.session.handleTokenResponse(o);
        let s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(o.user);
        if (!s) throw Error("Authentication failed - no user returned");
        return {
            user: s,
            isNewUser: o.is_new_user || !1
        };
    }
    async sendAccountTransferRequest(param) {
        let { nonce: e, account: t, accountType: r, externalWalletMetadata: n, telegramAuthResult: a, telegramWebAppData: i, farcasterEmbeddedAddress: o, oAuthUserInfo: s } = param;
        try {
            let l, c;
            switch(r){
                case "email":
                    l = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a6"], c = {
                        nonce: e,
                        email: t
                    };
                    break;
                case "sms":
                    l = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a5"], c = {
                        nonce: e,
                        phoneNumber: t
                    };
                    break;
                case "siwe":
                    if (l = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a4"], !n) throw Error("Wallet parameters must be defined");
                    c = {
                        nonce: e,
                        address: t,
                        ...n
                    };
                    break;
                case "farcaster":
                    l = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a3"], c = {
                        nonce: e,
                        farcaster_id: t,
                        farcaster_embedded_address: o
                    };
                    break;
                case "telegram":
                    l = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a2"], c = {
                        nonce: e,
                        telegram_auth_result: a,
                        telegram_web_app_data: i
                    };
                    break;
                case "siws":
                    l = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a1"], c = {
                        nonce: e,
                        address: t,
                        ...n
                    };
                    break;
                case "custom":
                case "guest":
                case "passkey":
                    throw Error("Invalid transfer account type");
                default:
                    l = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a0"], c = {
                        nonce: e,
                        userInfo: s
                    };
            }
            let d = await this.api.post(l, c);
            var _ref;
            return (_ref = await this.getAuthenticatedUser()) !== null && _ref !== void 0 ? _ref : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(d);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async linkWithSiwsInternal(param) {
        let { message: e, signature: t, walletClientType: r, connectorType: n, messageType: a = "plain" } = param;
        return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a7"], {
            message: e,
            signature: t,
            walletClientType: r,
            connectorType: n,
            message_type: a
        });
    }
    async linkWithSiws(param) {
        let { message: e, signature: t, walletClientType: r, connectorType: n, messageType: a = "plain" } = param;
        try {
            let i = await this.linkWithSiwsInternal({
                message: e,
                signature: t,
                walletClientType: r,
                connectorType: n,
                messageType: a
            });
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(i);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async updateUserAndIdToken() {
        try {
            let e = await this.api.get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a8"]);
            return this.session.updateIdentityToken(e.identity_token), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(e.user);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    async scanTransaction(e) {
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"], e);
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
        }
    }
    constructor({ apiUrl: e = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a6"], appId: t, appClientId: r, timeout: n = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a7"] }){
        Object.defineProperty(this, Go, {
            value: Zo
        }), this._cachedProviderAppDetails = {}, this.apiUrl = e, this.fallbackApiUrl = this.apiUrl, this.useServerCookies = e !== __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a6"] && e.startsWith("https://privy."), this.timeout = n, this.appId = t, this.appClientId = r, this.clientAnalyticsId = (function(e, t) {
            if (!Object.prototype.hasOwnProperty.call(e, t)) throw TypeError("attempted to use private field on non-instance");
            return e;
        })(this, Go)[Go](), $o || ($o = new Vo), this.session = $o, this.api = this.generateApi(), this.session.client = this;
    }
}
function Zo() {
    if ("undefined" == typeof window) return null;
    try {
        let e = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a8"]);
        if ("string" == typeof e && e.length > 0) return e;
    } catch (e) {}
    let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])();
    try {
        return __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a8"], e), e;
    } catch (t) {
        return e;
    }
}
const Jo = (param)=>{
    let { delayedExecution: e, ...r } = param;
    let { enabled: n, siteKey: a, appId: i, setError: l, setToken: c, setExecuting: d, ref: u } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), [, h] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>(a === null || a === void 0 ? void 0 : a.split("t:")) || [], [
        a
    ]);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        var _u_current;
        return (_u_current = u.current) === null || _u_current === void 0 ? void 0 : _u_current.remove;
    }, []), !n) return null;
    if (!h) throw Error("Unsupported captcha site key"); /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
        className: "hidden h-0 w-0",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$marsidev$2f$react$2d$turnstile$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Turnstile"], {
            ...r,
            ref: u,
            siteKey: h,
            options: {
                action: i,
                size: "invisible",
                ...e ? {
                    appearance: "execute",
                    execution: "execute"
                } : {
                    appearance: "always",
                    execution: "render"
                }
            },
            onUnsupported: ()=>{
                var _r_onUnsupported;
                (_r_onUnsupported = r.onUnsupported) === null || _r_onUnsupported === void 0 ? void 0 : _r_onUnsupported.call(r), console.warn("Browser does not support Turnstile.");
            },
            onError: ()=>{
                var _r_onError;
                (_r_onError = r.onError) === null || _r_onError === void 0 ? void 0 : _r_onError.call(r), l("Captcha failed"), d(!1);
            },
            onSuccess: (e)=>{
                var _r_onSuccess;
                (_r_onSuccess = r.onSuccess) === null || _r_onSuccess === void 0 ? void 0 : _r_onSuccess.call(r, e), c(e), d(!1);
            },
            onExpire: ()=>{
                var _r_onExpire;
                (_r_onExpire = r.onExpire) === null || _r_onExpire === void 0 ? void 0 : _r_onExpire.call(r);
                try {
                    var _u_current;
                    (_u_current = u.current) === null || _u_current === void 0 ? void 0 : _u_current.reset(), l(void 0), c(void 0);
                } catch (e) {
                    l("expired_and_failed_reset");
                }
            }
        })
    });
};
function Xo(e) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("configureMfa", e);
}
const Qo = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "AppLogoContainer",
    componentId: "sc-ba98f772-0"
})([
    "display:flex;flex-direction:column;align-items:center;padding:0px 0px 30px;@media (max-width:440px){padding:10px 10px 20px;}"
]), es = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "Title",
    componentId: "sc-ba98f772-1"
})([
    "font-size:18px;line-height:30px;text-align:center;font-weight:600;margin-bottom:10px;"
]), ts = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "SubTitle",
    componentId: "sc-ba98f772-2"
})([
    "font-size:0.875rem;text-align:center;"
]), rs = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "Container",
    componentId: "sc-ba98f772-3"
})([
    "display:flex;flex-direction:column;align-items:center;gap:10px;flex-grow:1;padding:20px 0;@media (max-width:440px){padding:10px 10px 20px;}"
]), ns = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "List",
    componentId: "sc-ba98f772-4"
})([
    "display:flex;flex-direction:column;align-items:stretch;gap:0.75rem;padding:1rem 0rem 0rem;flex-grow:1;width:100%;"
]), as = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "ListItemIcon",
    componentId: "sc-ba98f772-5"
})([
    "width:25px;display:flex;align-items:center;justify-content:flex-start;> svg{z-index:2;height:25px !important;width:25px !important;color:var(--privy-color-accent);}"
]), is = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "ListItem",
    componentId: "sc-ba98f772-6"
})([
    "display:flex;align-items:center;gap:10px;font-size:0.875rem;line-height:1rem;text-align:left;"
]), os = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "BottomSection",
    componentId: "sc-ba98f772-7"
})([
    "display:flex;flex-direction:column;gap:10px;padding-top:20px;"
]), ss = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "MethodList",
    componentId: "sc-ba98f772-8"
})([
    "display:flex;flex-direction:column;align-items:stretch;gap:1rem;padding:1rem 0rem 0rem;flex-grow:1;width:100%;"
]), ls = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "MethodListItem",
    componentId: "sc-ba98f772-9"
})([
    "display:flex;gap:5px;width:100%;position:relative;"
]), cs = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].button.withConfig({
    displayName: "RemoveMethodButton",
    componentId: "sc-ba98f772-10"
})([
    "&&{background-color:transparent;color:var(--privy-color-foreground-3);padding:0 0.75rem;display:flex;align-items:center;height:100%;> svg{z-index:2;height:20px !important;width:20px !important;}}&&:hover{color:var(--privy-color-error);}"
]), ds = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "MethodText",
    componentId: "sc-ba98f772-11"
})([
    "display:flex;align-items:center;gap:0.5rem;> svg{z-index:2;height:20px !important;width:20px !important;}"
]), us = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "ExtraText",
    componentId: "sc-ba98f772-12"
})([
    "display:flex;align-items:center;gap:6px;font-weight:400 !important;color:",
    ";> svg{z-index:2;height:18px !important;width:18px !important;display:flex !important;align-items:flex-end;}"
], (e)=>e.$isAccent ? "var(--privy-color-accent)" : "var(--privy-color-foreground-3)"), hs = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "SmsInsecureText",
    componentId: "sc-ba98f772-13"
})([
    "width:100%;display:flex;justify-content:space-between;"
]), ps = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].p.withConfig({
    displayName: "TermsText",
    componentId: "sc-ba98f772-14"
})([
    "text-align:left;width:100%;color:var(--privy-color-foreground-3) !important;"
]), ms = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].button.withConfig({
    displayName: "PrimaryTextButton",
    componentId: "sc-ba98f772-15"
})([
    "display:flex;flex-direction:row;align-items:center;justify-content:center;user-select:none;&{width:100%;cursor:pointer;border-radius:var(--privy-border-radius-md);font-size:0.875rem;line-height:1rem;font-style:normal;font-weight:500;line-height:22px;letter-spacing:-0.016px;}&&{color:",
    ";background-color:transparent;padding:0.5rem 0px;}&:hover{text-decoration:underline;}"
], (e)=>"dark" === e.theme ? "var(--privy-color-foreground-2)" : "var(--privy-color-accent)"), ws = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "IconWrapper",
    componentId: "sc-ba98f772-16"
})([
    "display:flex;align-items:center;justify-content:center;color:var(--privy-color-accent);width:100%;> svg{z-index:2;width:3rem;height:3rem;}"
]), ys = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "ErrorMessage",
    componentId: "sc-ba98f772-17"
})([
    "color:var(--privy-color-error);"
]), gs = (param)=>{
    let { handleClose: e, user: n, onSelect: a } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], {
        title: "Verify your identity",
        subtitle: "Choose a verification method",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ShieldCheckIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        iconVariant: "subtle",
        onClose: e,
        showClose: !0,
        watermark: !0,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ss, {
                children: [
                    n.mfaMethods.includes("totp") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"], {
                        onClick: ()=>a("totp"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ad"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$DevicePhoneMobileIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                            }),
                            "Authenticator app"
                        ]
                    }, "totp"),
                    n.mfaMethods.includes("sms") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"], {
                        onClick: ()=>a("sms"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ad"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$PhoneIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                            }),
                            "SMS"
                        ]
                    }, "sms"),
                    n.mfaMethods.includes("passkey") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"], {
                        onClick: ()=>a("passkey"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ad"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$FingerPrintIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                            }),
                            "Passkey"
                        ]
                    }, "passkey")
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
        ]
    });
}, fs = (param)=>{
    let { pendingTransaction: e } = param;
    let { wallets: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["af"])(), { walletProxy: n, rpcConfig: a, chains: i, appId: c, nativeTokenSymbolForChainId: d } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), [u, h] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), [p, m] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(e), { tokenPrice: w } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ag"])(p.chainId), y = d(e.chainId) || "ETH", g = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>r.find((e)=>"privy" === e.walletClientType), [
        r
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (async function() {
            if (!n || !g) return p;
            let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"])(p.chainId, i, a, {
                appId: c
            }), t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ah"])(p, e, g.address);
            var _t_gas;
            return h((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$encoding$2f$toHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHex"])(BigInt((_t_gas = t.gas) !== null && _t_gas !== void 0 ? _t_gas : 0))), t;
        })().then(m).catch(console.error);
    }, [
        n
    ]), g ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(vs, {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ai"], {
            from: g.address,
            to: p.to,
            txn: p,
            gas: u !== null && u !== void 0 ? u : void 0,
            tokenPrice: w,
            tokenSymbol: y
        })
    }) : null;
};
let vs = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "TransactionInfoWrapper",
    componentId: "sc-8d9a2f57-0"
})([
    "width:100%;padding:1rem 0;"
]);
const Cs = (param)=>{
    let { style: e, ...r } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("svg", {
        x: 0,
        y: 0,
        width: "65",
        height: "64",
        viewBox: "0 0 65 64",
        style: {
            height: "64px",
            width: "65px",
            ...e
        },
        fill: "currentColor",
        xmlns: "http://www.w3.org/2000/svg",
        ...r,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M3.71369 17.5625V10.375C3.71369 6.44625 6.85845 3.25 10.7238 3.25H17.7953C18.6783 3.25 19.3941 2.52244 19.3941 1.625C19.3941 0.727562 18.6783 0 17.7953 0H10.7238C5.09529 0 0.516113 4.65419 0.516113 10.375V17.5625C0.516113 18.4599 1.23194 19.1875 2.1149 19.1875C2.99787 19.1875 3.71369 18.4599 3.71369 17.5625ZM17.7953 60.7501C18.6783 60.7501 19.3941 61.4777 19.3941 62.3751C19.3941 63.2726 18.6783 64.0001 17.7953 64.0001H10.7238C5.09529 64.0001 0.516113 59.3459 0.516113 53.6251V46.4376C0.516113 45.5402 1.23194 44.8126 2.1149 44.8126C2.99787 44.8126 3.71369 45.5402 3.71369 46.4376V53.6251C3.71369 57.5538 6.85845 60.7501 10.7238 60.7501H17.7953ZM63.4839 46.4376V53.6251C63.4839 59.3459 58.9048 64.0001 53.2763 64.0001H46.2047C45.3217 64.0001 44.6059 63.2726 44.6059 62.3751C44.6059 61.4777 45.3217 60.7501 46.2047 60.7501H53.2763C57.1416 60.7501 60.2864 57.5538 60.2864 53.6251V46.4376C60.2864 45.5402 61.0022 44.8126 61.8851 44.8126C62.7681 44.8126 63.4839 45.5402 63.4839 46.4376ZM63.4839 10.375V17.5625C63.4839 18.4599 62.7681 19.1875 61.8851 19.1875C61.0022 19.1875 60.2864 18.4599 60.2864 17.5625V10.375C60.2864 6.44625 57.1416 3.25 53.2763 3.25H46.2047C45.3217 3.25 44.6059 2.52244 44.6059 1.625C44.6059 0.727562 45.3217 0 46.2047 0H53.2763C58.9048 0 63.4839 4.65419 63.4839 10.375ZM43.0331 47.3022C43.7067 46.6698 43.7483 45.6022 43.1262 44.9176C42.5039 44.233 41.4536 44.1906 40.78 44.823C38.3832 47.0732 35.265 48.3125 31.9997 48.3125C28.7344 48.3125 25.6162 47.0732 23.2194 44.823C22.5457 44.1906 21.4955 44.233 20.8732 44.9176C20.251 45.6022 20.2927 46.6698 20.9663 47.3022C23.9784 50.1301 27.8968 51.6875 31.9997 51.6875C36.1026 51.6875 40.021 50.1301 43.0331 47.3022ZM35.3207 24.1249V36.1249C35.3207 38.5029 33.4173 40.4374 31.0777 40.4374H29.7249C28.8079 40.4374 28.0646 39.6819 28.0646 38.7499C28.0646 37.8179 28.8079 37.0624 29.7249 37.0624H31.0777C31.5863 37.0624 32.0001 36.6419 32.0001 36.1249V24.1249C32.0001 23.1929 32.7434 22.4374 33.6604 22.4374C34.5774 22.4374 35.3207 23.1929 35.3207 24.1249ZM46.7581 28.8437V24.0312C46.7581 23.151 46.056 22.4374 45.19 22.4374C44.324 22.4374 43.622 23.151 43.622 24.0312V28.8437C43.622 29.7239 44.324 30.4374 45.19 30.4374C46.056 30.4374 46.7581 29.7239 46.7581 28.8437ZM17.6109 28.8437C17.6109 29.7239 18.313 30.4374 19.1789 30.4374C20.0449 30.4374 20.747 29.7239 20.747 28.8437V24.0312C20.747 23.151 20.0449 22.4374 19.1789 22.4374C18.313 22.4374 17.6109 23.151 17.6109 24.0312V28.8437Z"
        })
    });
}, ks = (param)=>{
    let { hasBlockingError: e, error: a, onClose: i, onBack: o, handleSubmit: s, account: l, submitSuccess: c } = param;
    var _l_firstVerifiedAt;
    let { pendingTransaction: d } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(); /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                onClose: i
            }, "header"),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ak"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["al"], {
                            success: c,
                            fail: !!a
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(a ? __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ExclamationTriangleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] : Cs, {
                            style: {
                                width: "38px",
                                height: "38px"
                            }
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                style: {
                    marginTop: "1rem"
                },
                children: "Verifying with passkey"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ns, {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(is, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(as, {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ShieldCheckIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                            }),
                            "Approve this action using your touch, face, PIN, or hardware key."
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(is, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(as, {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$CalendarIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                            }),
                            "You last added a passkey on",
                            " ",
                            l === null || l === void 0 ? void 0 : (_l_firstVerifiedAt = l.firstVerifiedAt) === null || _l_firstVerifiedAt === void 0 ? void 0 : _l_firstVerifiedAt.toLocaleDateString(void 0, {
                                month: "short",
                                day: "numeric",
                                year: "numeric"
                            }),
                            "."
                        ]
                    })
                ]
            }),
            d && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(rs, {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(fs, {
                    pendingTransaction: d
                })
            }),
            a && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ys, {
                        style: {
                            marginTop: "1.25rem"
                        },
                        children: a.message
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                        disabled: e,
                        onClick: s,
                        style: {
                            margin: "1.25rem auto 0"
                        },
                        children: "Try again"
                    })
                ]
            }),
            o && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ms, {
                style: {
                    marginTop: "1rem"
                },
                onClick: o,
                children: "Choose another method"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
        ]
    });
};
let As = Array(6).fill("");
var bs, Ts = ((bs = Ts || {})[bs.RESET_AFTER_DELAY = 0] = "RESET_AFTER_DELAY", bs[bs.CLEAR_ON_NEXT_VALID_INPUT = 1] = "CLEAR_ON_NEXT_VALID_INPUT", bs);
function _s(e) {
    return /^[0-9]{1}$/.test(e);
}
function Es(e) {
    return 6 === e.length && e.every(_s);
}
const Is = (param)=>{
    let { onChange: e, disabled: a, errorReasonOverride: i, success: o } = param;
    let [s, c] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(As), [d, u] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), [h, p] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), m = async (t)=>{
        var _t_currentTarget_name;
        t.preventDefault();
        let r = t.currentTarget.value.replace(/\s+/g, "");
        if ("" === r) return;
        let n = s.reduce((e, t)=>e + Number(_s(t)), 0), a = r.split(""), i = !a.every(_s), o = a.length + n > 6;
        if (i) return u("Passcode can only be numbers"), void p(1);
        if (o) return u("Passcode must be exactly 6 numbers"), void p(1);
        u(null), p(null);
        let l = Number((_t_currentTarget_name = t.currentTarget.name) === null || _t_currentTarget_name === void 0 ? void 0 : _t_currentTarget_name.charAt(4)), d = [
            ...r || [
                ""
            ]
        ].slice(0, 6 - l), h = [
            ...s.slice(0, l),
            ...d,
            ...s.slice(l + d.length)
        ];
        c(h);
        let m = Math.min(Math.max(l + d.length, 0), 5), w = document.querySelector("input[name=pin-".concat(m, "]"));
        if (w === null || w === void 0 ? void 0 : w.focus(), Es(h)) try {
            await e(h.join(""));
            let t = document.querySelector("input[name=pin-".concat(m, "]"));
            t === null || t === void 0 ? void 0 : t.blur();
        } catch (t) {
            p(1), u(t.message);
        }
        else try {
            await e(null);
        } catch (t) {
            p(1), u(t.message);
        }
    }, w = o ? "success" : !(!i && !d) ? "fail" : ""; /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(Ss, {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
                    children: s.map((r, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("input", {
                            name: "pin-".concat(n),
                            type: "text",
                            value: s[n],
                            onChange: m,
                            onKeyUp: (t)=>{
                                "Backspace" === t.key && ((t)=>{
                                    1 === h && (u(null), p(null));
                                    let r = [
                                        ...s.slice(0, t),
                                        "",
                                        ...s.slice(t + 1)
                                    ];
                                    if (c(r), t > 0) {
                                        let e = document.querySelector("input[name=pin-".concat(t - 1, "]"));
                                        e === null || e === void 0 ? void 0 : e.focus();
                                    }
                                    Es(r) ? e(r.join("")) : e(null);
                                })(n);
                            },
                            inputMode: "numeric",
                            autoFocus: 0 === n,
                            pattern: "[0-9]",
                            className: w,
                            autoComplete: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$device$2d$detect$2f$dist$2f$lib$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMobile"] ? "one-time-code" : "off",
                            disabled: a
                        }, n))
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Us, {
                        $fail: !!i || !!d,
                        children: i || d
                    })
                })
            ]
        })
    });
};
let Ss = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "PinInputContainer",
    componentId: "sc-7a171f6-0"
})([
    "display:flex;flex-direction:column;width:100%;gap:8px;@media (max-width:440px){margin-top:8px;margin-bottom:8px;}> div:nth-child(1){display:flex;justify-content:center;gap:0.5rem;width:100%;border-radius:var(--privy-border-radius-md);> input{border:1px solid var(--privy-color-foreground-4);background:var(--privy-color-background);border-radius:var(--privy-border-radius-md);padding:8px 10px;height:58px;width:46px;text-align:center;font-size:18px;}> input:disabled{background:var(--privy-color-background-2);}> input:focus{border:1px solid var(--privy-color-accent);}> input:invalid{border:1px solid var(--privy-color-error);}> input.success{border:1px solid var(--privy-color-success);}> input.fail{border:1px solid var(--privy-color-error);animation:shake 180ms;animation-iteration-count:2;}}@keyframes shake{0%{transform:translate(1px,0px);}33%{transform:translate(-1px,0px);}67%{transform:translate(-1px,0px);}100%{transform:translate(1px,0px);}}"
]), Us = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "InputHelp",
    componentId: "sc-7a171f6-1"
})([
    "line-height:20px;font-size:13px;display:flex;justify-content:flex-start;width:100%;color:",
    ";"
], (e)=>e.$fail ? "var(--privy-color-error)" : "var(--privy-color-foreground-3)");
const Ps = (param)=>{
    let { selectedMethod: e, submitSuccess: a, hasBlockingError: i, onClose: o, onBack: s, handleSubmitCode: l } = param;
    let c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { pendingTransaction: d } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    switch(e){
        case "sms":
            /*#__PURE__*/ return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                        onClose: o
                    }, "header"),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                        style: {
                            marginBottom: "1.5rem"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$PhoneIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                        children: "Enter verification code"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(rs, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Is, {
                                success: a,
                                disabled: i,
                                onChange: l
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ts, {
                                children: [
                                    "To continue, please enter the 6-digit code sent to your ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("strong", {
                                        children: "mobile device"
                                    })
                                ]
                            }),
                            d && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(fs, {
                                pendingTransaction: d
                            })
                        ]
                    }),
                    s && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ms, {
                        theme: c === null || c === void 0 ? void 0 : c.appearance.palette.colorScheme,
                        onClick: s,
                        children: "Choose another method"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ao"], {
                        onClick: o,
                        children: "Cancel"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
                ]
            });
        case "totp":
            /*#__PURE__*/ return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                        onClose: o
                    }, "header"),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                        style: {
                            marginBottom: "1.5rem"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$DevicePhoneMobileIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                        children: "Enter verification code"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(rs, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Is, {
                                success: a,
                                disabled: i,
                                onChange: l
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ts, {
                                children: [
                                    "To continue, please enter the 6-digit code generated from your",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("strong", {
                                        children: "authenticator app"
                                    })
                                ]
                            }),
                            d && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(fs, {
                                pendingTransaction: d
                            })
                        ]
                    }),
                    s && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ms, {
                        theme: c === null || c === void 0 ? void 0 : c.appearance.palette.colorScheme,
                        onClick: s,
                        children: "Choose another method"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ao"], {
                        onClick: o,
                        children: "Cancel"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
                ]
            });
        default:
            return null;
    }
}, Ws = (e)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ap"])(e) ? {
        isBlocking: !0,
        error: Error("You have exceeded the maximum number of attempts. Please close this window and try again in 10 seconds.")
    } : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aq"])(e) ? {
        isBlocking: !1,
        error: Error("The code you entered is not valid")
    } : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ar"])(e) ? {
        isBlocking: !0,
        error: Error("You have exceeded the time limit for code entry. Please try again in 30 seconds.")
    } : (console.error(e), {
        isBlocking: !1,
        error: Error("Something went wrong.")
    }), xs = {
    component: ()=>{
        let { user: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { data: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), [n, a] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(e === null || e === void 0 ? void 0 : e.mfaMethods[0]), [i, o] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [c, d] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(), [h, p] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            a(e === null || e === void 0 ? void 0 : e.mfaMethods[0]);
        }, [
            e === null || e === void 0 ? void 0 : e.mfaMethods
        ]), !(r === null || r === void 0 ? void 0 : r.mfaVerify)) throw Error("Missing modal data for MFA verification screen.");
        let { onFailure: m, onSuccess: w, generateOptions: y, verifyTotpCode: g, verifyPasskey: f, verifySmsCode: v, sendSmsCode: C } = r.mfaVerify, k = async (e)=>{
            if ("passkey" !== e) try {
                a(e), "sms" === e && (a(e), await C()), "totp" === e && a(e);
            } catch (e) {
                console.error(e);
            }
            else try {
                a(e);
                let t = await y();
                if (!t) throw Error("something went wrong");
                d(t), await f(t), o(!0), p(void 0), w();
            } catch (e) {
                p(Ws(e));
            }
        }, A = async (e)=>{
            p(void 0);
            try {
                if (!e || !n) return;
                if ("passkey" === n) {
                    if (!c) throw Error("Missing passkey challenge");
                    await f(c);
                } else "sms" === n ? await v(e) : "totp" === n && await g(e);
                p(void 0), o(!0), w();
            } catch (e) {
                throw Ws(e).error;
            }
        }, b = ()=>{
            var _h_error;
            h || !i ? m((_h_error = h === null || h === void 0 ? void 0 : h.error) !== null && _h_error !== void 0 ? _h_error : Error("Canceled MFA verification.")) : w();
        }, T = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(!1);
        var _h_isBlocking, _h_isBlocking1;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            !T.current && n && (T.current = !0, k(n).finally(()=>{
                T.current = !1;
            }));
        }, [
            open
        ]), e ? "passkey" === n ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ks, {
            account: e.linkedAccounts.filter((e)=>"passkey" === e.type && e.enrolledInMfa).sort((e, t)=>t.firstVerifiedAt.valueOf() - e.firstVerifiedAt.valueOf())[0],
            submitSuccess: i,
            hasBlockingError: (_h_isBlocking = h === null || h === void 0 ? void 0 : h.isBlocking) !== null && _h_isBlocking !== void 0 ? _h_isBlocking : !1,
            error: h === null || h === void 0 ? void 0 : h.error,
            onClose: b,
            onBack: ()=>{
                a(void 0), p(void 0);
            },
            handleSubmit: ()=>A(c).catch(p)
        }) : "sms" === n || "totp" === n ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Ps, {
            selectedMethod: n,
            submitSuccess: i,
            hasBlockingError: (_h_isBlocking1 = h === null || h === void 0 ? void 0 : h.isBlocking) !== null && _h_isBlocking1 !== void 0 ? _h_isBlocking1 : !1,
            handleSubmitCode: A,
            onClose: b,
            onBack: e.mfaMethods.length > 1 ? ()=>a(void 0) : void 0
        }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(gs, {
            user: e,
            onSelect: k,
            handleClose: b
        }) : null;
    }
};
function Ns() {
    let { promptMfa: e, init: t, submit: r, cancel: n, mfaMethods: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return {
        promptMfa: e,
        init: t,
        submit: r,
        cancel: n,
        mfaMethods: a
    };
}
const Rs = (param)=>{
    let { onClose: e } = param;
    var _r_mfaMethods_;
    let { user: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), [n, a] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])((_r_mfaMethods_ = r === null || r === void 0 ? void 0 : r.mfaMethods[0]) !== null && _r_mfaMethods_ !== void 0 ? _r_mfaMethods_ : null), { init: i, cancel: o, submit: c } = Ns(), [d, h] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [p, m] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), [w, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        var _r_mfaMethods_;
        a((_r_mfaMethods_ = r === null || r === void 0 ? void 0 : r.mfaMethods[0]) !== null && _r_mfaMethods_ !== void 0 ? _r_mfaMethods_ : null);
    }, [
        r === null || r === void 0 ? void 0 : r.mfaMethods
    ]);
    let g = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(!1);
    async function f(t) {
        y(void 0);
        try {
            if (!t || !n) return;
            await c(n, t), h(!0), y(void 0), e();
        } catch (t) {
            throw Ws(t).error;
        }
    }
    async function v(t) {
        if ("passkey" !== t) try {
            a(t), await i(t);
        } catch (t) {
            console.error(t);
        }
        else try {
            a(t);
            let r = await i(t);
            if (!r) throw Error("something went wrong");
            m(r), await c(t, r), h(!0), y(void 0), e();
        } catch (t) {
            y(Ws(t));
        }
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        !g.current && n && (g.current = !0, v(n).finally(()=>{
            g.current = !1;
        }));
    }, []);
    let C = ()=>{
        a(null), y(void 0), o(), e();
    };
    var _w_isBlocking, _w_isBlocking1;
    return r ? "passkey" === n ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ks, {
        account: r.linkedAccounts.filter((e)=>"passkey" === e.type && e.enrolledInMfa).sort((e, t)=>t.firstVerifiedAt.valueOf() - e.firstVerifiedAt.valueOf())[0],
        submitSuccess: d,
        hasBlockingError: (_w_isBlocking = w === null || w === void 0 ? void 0 : w.isBlocking) !== null && _w_isBlocking !== void 0 ? _w_isBlocking : !1,
        error: w === null || w === void 0 ? void 0 : w.error,
        onClose: C,
        onBack: ()=>{
            a(null), y(void 0);
        },
        handleSubmit: ()=>f(p).catch(y)
    }) : n ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Ps, {
        submitSuccess: d,
        hasBlockingError: (_w_isBlocking1 = w === null || w === void 0 ? void 0 : w.isBlocking) !== null && _w_isBlocking1 !== void 0 ? _w_isBlocking1 : !1,
        handleSubmitCode: f,
        selectedMethod: n,
        onClose: C,
        onBack: r.mfaMethods.length > 1 ? ()=>a(null) : void 0
    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(gs, {
        user: r,
        onSelect: v,
        handleClose: C
    }) : null;
}, Os = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])(()=>({
        inProgressMfaFlow: void 0
    }));
const Ms = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createGlobalStyle"])([
    ":root{",
    "};"
], (e)=>Fs(e.palette));
const Fs = (e)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["css"])([
        "",
        ""
    ], Object.entries(function(e) {
        return {
            "--privy-color-background": e.background,
            "--privy-color-background-2": e.background2,
            "--privy-color-background-3": e.background3,
            "--privy-color-foreground": e.foreground,
            "--privy-color-foreground-2": e.foreground2,
            "--privy-color-foreground-3": e.foreground3,
            "--privy-color-foreground-4": e.foreground4,
            "--privy-color-foreground-accent": e.foregroundAccent,
            "--privy-color-accent": e.accent,
            "--privy-color-accent-light": e.accentLight,
            "--privy-color-accent-hover": e.accentHover,
            "--privy-color-accent-dark": e.accentDark,
            "--privy-color-accent-darkest": e.accentDarkest,
            "--privy-color-success": e.success,
            "--privy-color-success-dark": e.successDark,
            "--privy-color-success-light": e.successLight,
            "--privy-color-success-bg": e.successBg,
            "--privy-color-error": e.error,
            "--privy-color-error-light": e.errorLight,
            "--privy-color-error-bg": e.errorBg,
            "--privy-color-error-bg-hover": e.errorBgHover,
            "--privy-color-warn": e.warn,
            "--privy-color-warn-light": e.warnLight,
            "--privy-color-warn-bg": e.warnBg,
            "--privy-color-warning-dark": e.warningDark,
            "--privy-color-error-dark": e.errorDark,
            "--privy-color-info-bg": e.infoBg,
            "--privy-color-info-bg-hover": e.infoBgHover,
            "--privy-color-border-default": e.borderDefault,
            "--privy-color-border-hover": e.borderHover,
            "--privy-color-border-focus": e.borderFocus,
            "--privy-color-border-error": e.borderError,
            "--privy-color-border-success": e.borderSuccess,
            "--privy-color-border-warning": e.borderWarning,
            "--privy-color-border-info": e.borderInfo,
            "--privy-color-border-interactive": e.borderInteractive,
            "--privy-color-border-interactive-hover": e.borderInteractiveHover,
            "--privy-color-background-hover": e.backgroundHover,
            "--privy-color-background-clicked": e.backgroundClicked,
            "--privy-color-background-disabled": e.backgroundDisabled,
            "--privy-color-background-interactive": e.backgroundInteractive,
            "--privy-color-background-interactive-hover": e.backgroundInteractiveHover,
            "--privy-color-background-interactive-clicked": e.backgroundInteractiveClicked,
            "--privy-color-background-interactive-disabled": e.backgroundInteractiveDisabled,
            "--privy-color-foreground-hover": e.foregroundHover,
            "--privy-color-foreground-clicked": e.foregroundClicked,
            "--privy-color-foreground-disabled": e.foregroundDisabled,
            "--privy-color-foreground-interactive": e.foregroundInteractive,
            "--privy-color-foreground-interactive-hover": e.foregroundInteractiveHover,
            "--privy-link-navigation-color": e.linkNavigationColor,
            "--privy-link-navigation-decoration": e.linkNavigationDecoration,
            "--privy-accent-has-good-contrast": e.accentHasGoodContrast,
            "--privy-color-icon-default": e.iconDefault,
            "--privy-color-icon-muted": e.iconMuted,
            "--privy-color-icon-subtle": e.iconSubtle,
            "--privy-color-icon-inverse": e.iconInverse,
            "--privy-color-icon-success": e.iconSuccess,
            "--privy-color-icon-warning": e.iconWarning,
            "--privy-color-icon-error": e.iconError,
            "--privy-color-icon-interactive": e.iconInteractive,
            "--privy-color-icon-default-hover": e.iconDefaultHover,
            "--privy-color-icon-muted-hover": e.iconMutedHover,
            "--privy-color-icon-subtle-hover": e.iconSubtleHover,
            "--privy-color-icon-default-clicked": e.iconDefaultClicked,
            "--privy-color-icon-muted-clicked": e.iconMutedClicked,
            "--privy-color-icon-subtle-clicked": e.iconSubtleClicked,
            "--privy-color-icon-default-disabled": e.iconDefaultDisabled,
            "--privy-color-icon-muted-disabled": e.iconMutedDisabled,
            "--privy-color-icon-subtle-disabled": e.iconSubtleDisabled,
            "--privy-color-icon-error-hover": e.iconErrorHover,
            "--privy-color-icon-interactive-hover": e.iconInteractiveHover,
            "--privy-color-icon-error-clicked": e.iconErrorClicked,
            "--privy-color-icon-interactive-clicked": e.iconInteractiveClicked,
            "--privy-color-icon-muted-disabled-alt": e.iconMutedDisabledAlt,
            "--privy-color-icon-subtle-disabled-alt": e.iconSubtleDisabledAlt,
            "--privy-border-radius-xs": "6px",
            "--privy-border-radius-sm": "8px",
            "--privy-border-radius-md": "12px",
            "--privy-border-radius-mdlg": "16px",
            "--privy-border-radius-lg": "24px",
            "--privy-border-radius-full": "9999px",
            "--privy-height-modal-full": "620px",
            "--privy-height-modal-compact": "480px"
        };
    }(e)).map((param)=>{
        let [e, t] = param;
        return "".concat(e, ": ").concat(t, ";");
    }).join("\n")), Ls = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "StylesWrapper",
    componentId: "sc-188229e4-0"
})([
    "",
    " color:var(--privy-color-foreground-2);h3{font-size:16px;line-height:24px;font-weight:500;color:var(--privy-color-foreground-2);}h4{font-size:14px;line-height:20px;font-weight:500;color:var(--privy-color-foreground);}p{font-size:13px;line-height:20px;color:var(--privy-color-foreground-2);}button:focus,input:focus,optgroup:focus,select:focus,textarea:focus{outline:none;border-color:var(--privy-color-accent-light);box-shadow:0 0 0 3px var(--privy-color-border-focus);}.mobile-only{@media (min-width:441px){display:none;}}@keyframes fadein{0%{opacity:0;}100%{opacity:1;}}"
], "\n  *,\n  ::before,\n  ::after {\n    box-sizing: border-box;\n    border-width: 0;\n    border-style: solid;\n  }\n\n  line-height: 1.15;\n  -webkit-text-size-adjust: 100%;\n  -moz-tab-size: 4;\n  tab-size: 4;\n  font-feature-settings: normal;\n\n  margin: 0;\n  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif,\n    'Apple Color Emoji', 'Segoe UI Emoji';\n\n  hr {\n    height: 0;\n    color: inherit;\n    border-top-width: 1px;\n  }\n\n  abbr:where([title]) {\n    text-decoration: underline dotted;\n  }\n\n  h1,\n  h2,\n  h3,\n  h4,\n  h5,\n  h6 {\n    font-size: inherit;\n    font-weight: inherit;\n    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif,\n    'Apple Color Emoji', 'Segoe UI Emoji';\n    display: inline;\n  }\n\n  a {\n    color: inherit;\n    text-decoration: inherit;\n  }\n\n  b,\n  strong {\n    font-weight: bolder;\n  }\n\n  code,\n  kbd,\n  samp,\n  pre {\n    font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace;\n    font-size: 1em;\n  }\n\n  small {\n    font-size: 80%;\n  }\n\n  sub,\n  sup {\n    font-size: 75%;\n    line-height: 0;\n    position: relative;\n    vertical-align: baseline;\n  }\n\n  sub {\n    bottom: -0.25em;\n  }\n\n  sup {\n    top: -0.5em;\n  }\n\n  table {\n    text-indent: 0;\n    border-color: inherit;\n    border-collapse: collapse;\n  }\n\n  button,\n  input,\n  optgroup,\n  select,\n  textarea {\n    font-family: inherit;\n    font-size: 100%;\n    font-weight: inherit;\n    line-height: inherit;\n    color: inherit;\n    margin: 0;\n    padding: 0;\n  }\n\n  button,\n  select {\n    text-transform: none;\n  }\n\n  button,\n  [type='button'],\n  [type='reset'],\n  [type='submit'] {\n    -webkit-appearance: button;\n    background-color: transparent;\n    background-image: none;\n  }\n\n  ::-moz-focus-inner {\n    border-style: none;\n    padding: 0;\n  }\n\n  :-moz-focusring {\n    outline: 1px dotted ButtonText;\n  }\n\n  :-moz-ui-invalid {\n    box-shadow: none;\n  }\n\n  legend {\n    padding: 0;\n  }\n\n  progress {\n    vertical-align: baseline;\n  }\n\n  ::-webkit-inner-spin-button,\n  ::-webkit-outer-spin-button {\n    height: auto;\n  }\n\n  [type='search'] {\n    -webkit-appearance: textfield;\n    outline-offset: -2px;\n  }\n\n  ::-webkit-search-decoration {\n    -webkit-appearance: none;\n  }\n\n  ::-webkit-file-upload-button {\n    -webkit-appearance: button;\n    font: inherit;\n  }\n\n  summary {\n    display: list-item;\n  }\n\n  blockquote,\n  dl,\n  dd,\n  h1,\n  h2,\n  h3,\n  h4,\n  h5,\n  h6,\n  hr,\n  figure,\n  p,\n  pre {\n    margin: 0;\n  }\n\n  fieldset {\n    margin: 0;\n    padding: 0;\n  }\n\n  legend {\n    padding: 0;\n  }\n\n  ol,\n  ul,\n  menu {\n    list-style: none;\n    margin: 0;\n    padding: 0;\n  }\n\n  textarea {\n    resize: vertical;\n  }\n\n  input::placeholder,\n  textarea::placeholder {\n    opacity: 1;\n    color: #9ca3af;\n  }\n\n  button,\n  [role='button'] {\n    cursor: pointer;\n  }\n\n  :disabled {\n    cursor: default;\n  }\n\n  img,\n  svg,\n  video,\n  canvas,\n  audio,\n  iframe,\n  embed,\n  object {\n    display: block;\n  }\n\n  img,\n  video {\n    max-width: 100%;\n    height: auto;\n  }\n\n  [hidden] {\n    display: none;\n  }\n"), Ds = (param)=>{
    let { children: e, open: n, onClick: a, ...o } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$transition$2f$transition$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Transition"], {
        show: n,
        as: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dialog"], {
            onClose: a,
            ...o,
            as: zs,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$transition$2f$transition$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TransitionChild"], {
                    as: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment,
                    enterFrom: "entering",
                    leaveTo: "leaving",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(qs, {
                        id: "privy-dialog-backdrop",
                        "aria-hidden": "true"
                    })
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Bs, {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$transition$2f$transition$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TransitionChild"], {
                        as: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment,
                        enterFrom: "entering",
                        leaveTo: "leaving",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogPanel"], {
                            as: js,
                            children: e
                        })
                    })
                })
            ]
        })
    });
};
let qs = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "Backdrop",
    componentId: "sc-3cfde0b5-0"
})([
    "position:fixed;inset:0;transition:backdrop-filter 100ms ease;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);&.entering,&.leaving{backdrop-filter:unset;-webkit-backdrop-filter:unset;}"
]), zs = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "DialogWrapper",
    componentId: "sc-3cfde0b5-1"
})([
    "position:relative;z-index:999999;"
]), Bs = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "DialogContainer",
    componentId: "sc-3cfde0b5-2"
})([
    "position:fixed;inset:0;display:flex;align-items:center;justify-content:center;width:100vw;min-height:100vh;"
]);
const js = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "Panel",
    componentId: "sc-3cfde0b5-3"
})([
    "padding:0;background:transparent;border:none;width:100%;pointer-events:auto;outline:none;display:block;@media (max-width:440px){opacity:1;transform:translate3d(0,0,0);transition:transform 200ms ease-in;position:fixed;bottom:0;&.entering,&.leaving{opacity:0;transform:translate3d(0,100%,0);transition:transform 150ms ease-in 0ms,opacity 0ms ease 150ms;}}@media (min-width:441px){opacity:1;transition:opacity 100ms ease-in;&.entering,&.leaving{opacity:0;transition-delay:5ms;}margin:auto;width:360px;box-shadow:0px 8px 36px rgba(55,65,81,0.15);border-radius:var(--privy-border-radius-lg);}"
]), Hs = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "CenterItem",
    componentId: "sc-3cfde0b5-4"
})([
    "display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;"
]);
let Vs = ()=>{
    let { ready: e, isModalOpen: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { headless: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { currentScreen: o } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), { status: l, execute: c, reset: d, enabled: u } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), h = Os((e)=>e.inProgressMfaFlow), p = ()=>Os.setState({
            inProgressMfaFlow: void 0
        }), m = a && o && o.isCaptchaRequired && !i && "ready" === l;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        m && c();
    }, [
        m
    ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        !a && u && d();
    }, [
        a,
        u
    ]), o && !e && o.isShownBeforeReady ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {}),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["at"], {}),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Hs, {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["au"], {})
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["av"], {}),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
        ]
    }) : o || "txn" !== h ? o ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aw"], {
                $if: !!h,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(o.component, {})
            }),
            "txn" === h && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Rs, {
                onClose: p
            }),
            "auth" === h && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(xs.component, {})
        ]
    }) : null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Rs, {
        onClose: p
    });
}, $s = ()=>{
    let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null); /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Ys, {
        style: {
            height: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$useActiveWallet$2d$YrSgEFNG$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(e)
        },
        id: "privy-modal-content",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
            ref: e,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Vs, {})
        })
    });
};
const Ks = (param)=>{
    let { open: e } = param;
    let r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { gracefulClosePrivyModal: n } = (()=>{
        let { closePrivyModal: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { onUserCloseViaDialogOrKeybindRef: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])();
        return {
            gracefulClosePrivyModal: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
                if (!(t === null || t === void 0 ? void 0 : t.current)) return e({
                    shouldCallAuthOnSuccess: !1
                });
                t.current();
            }, [
                e
            ])
        };
    })(), a = Os((e)=>e.inProgressMfaFlow);
    return Xo({
        onMfaRequired: ()=>{
            r.mfa.noPromptOnMfaRequired || Os.setState({
                inProgressMfaFlow: "txn"
            });
        }
    }), r.render.standalone ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Ls, {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Gs, {
            id: "privy-modal-content",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Vs, {})
        })
    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Ds, {
        open: !(!e && !a),
        id: "privy-dialog",
        "aria-label": "log in or sign up",
        "aria-labelledby": "privy-dialog-title",
        onClick: ()=>n(),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Ls, {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])($s, {})
        })
    });
};
let Gs = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "ContentWrapper",
    componentId: "sc-b220e1ee-0"
})([
    "display:flex;flex-direction:column;text-align:center;font-size:14px;line-height:20px;width:100%;background:var(--privy-color-background);padding:0 16px;"
]), Ys = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"])(Gs).withConfig({
    displayName: "BaseModal",
    componentId: "sc-b220e1ee-1"
})([
    "transition:height 150ms ease-out;overflow-x:hidden;overflow-y:auto;scrollbar-width:none;max-height:calc(100svh - 32px);border-radius:var(--privy-border-radius-lg) var(--privy-border-radius-lg) 0 0;box-shadow:0px 0px 36px rgba(55,65,81,0.15);@media (min-width:441px){box-shadow:0px 8px 36px rgba(55,65,81,0.15);border-radius:var(--privy-border-radius-lg);}"
]);
function Zs(e) {
    let r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        var _n_current, _r_current;
        (_n_current = n.current) === null || _n_current === void 0 ? void 0 : _n_current.remove(), n.current = function(param) {
            let { botUsername: e, scriptHost: t } = param;
            let r = document.createElement("script"), { origin: n } = new URL(t);
            return r.async = !0, r.src = "".concat(n, "/js/telegram-login.js"), r.setAttribute("data-telegram-login", e), r.setAttribute("data-request-access", "write"), r.setAttribute("data-lang", "en"), r;
        }(e), (_r_current = r.current) === null || _r_current === void 0 ? void 0 : _r_current.after(n.current);
    }, [
        e
    ]), /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("div", {
        ref: r,
        hidden: !0
    });
}
const Js = ()=>{
    let { ready: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["af"])(), { client: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        var _t_connectors;
        let r = ()=>{
            if (!t.connectors || !e) return;
            let r = t.connectors.wallets.map((e)=>({
                    address: e.address,
                    connectorType: e.connectorType,
                    walletClientType: e.walletClientType,
                    connectedAt: e.connectedAt,
                    id: e.meta.id
                }));
            __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].put(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ax"], r);
        };
        return (_t_connectors = t.connectors) === null || _t_connectors === void 0 ? void 0 : _t_connectors.on("walletsUpdated", r), ()=>{
            var _t_connectors;
            (_t_connectors = t.connectors) === null || _t_connectors === void 0 ? void 0 : _t_connectors.off("walletsUpdated", r);
        };
    }, [
        e,
        t.connectors
    ]), null;
};
async function Xs(e, t, r, n, a) {
    let i = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : !1;
    let o = i, s = async (s)=>{
        if (o && t && t.length > 0) {
            var _n_current;
            s === (i ? 0 : 1) ? a("configureMfa", "onMfaRequired", {
                mfaMethods: t
            }) : (_n_current = n.current) === null || _n_current === void 0 ? void 0 : _n_current.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"]("missing_or_invalid_mfa", "MFA verification failed, retry."));
            let o = await new Promise((e, t)=>{
                r.current = {
                    resolve: e,
                    reject: t
                }, setTimeout(()=>{
                    var _n_current;
                    let e = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"]("mfa_timeout", "Timed out waiting for MFA code");
                    (_n_current = n.current) === null || _n_current === void 0 ? void 0 : _n_current.reject(e), t(e);
                }, 3e5);
            });
            return await e(o);
        }
        return await e();
    }, l = null;
    for(let e = 0; e < 4; e++)try {
        var _n_current;
        l = await s(e), (_n_current = n.current) === null || _n_current === void 0 ? void 0 : _n_current.resolve(void 0);
        break;
    } catch (e) {
        var _n_current1;
        if ("missing_or_invalid_mfa" !== e.type) throw (_n_current1 = n.current) === null || _n_current1 === void 0 ? void 0 : _n_current1.resolve(void 0), e;
        o = !0;
    }
    if (null === l) {
        var _n_current2;
        let e = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"]("mfa_verification_max_attempts_reached", "Max MFA verification attempts reached");
        throw (_n_current2 = n.current) === null || _n_current2 === void 0 ? void 0 : _n_current2.reject(e), e;
    }
    return l;
}
var Qs;
let el = (Qs = 0, ()=>"id-" + Qs++);
function tl(e) {
    return void 0 !== e.error;
}
let rl = new class {
    enqueue(e, t) {
        this.callbacks[e] = t;
    }
    dequeue(e, t) {
        let r = this.callbacks[t];
        if (!r) throw Error("cannot dequeue ".concat(e, " event: no event found for id ").concat(t));
        switch(delete this.callbacks[t], e){
            case "privy:iframe:ready":
            case "privy:user-signer:sign":
            case "privy:wallets:add":
            case "privy:wallets:import":
            case "privy:wallets:set-recovery":
            case "privy:wallets:connect":
            case "privy:wallets:recover":
            case "privy:wallets:rpc":
            case "privy:wallet:create":
            case "privy:mfa:verify":
            case "privy:mfa:init-enrollment":
            case "privy:mfa:submit-enrollment":
            case "privy:mfa:unenroll":
            case "privy:mfa:clear":
            case "privy:auth:unlink-passkey":
            case "privy:farcaster:init-signer":
            case "privy:farcaster:sign":
            case "privy:solana-wallet:create":
            case "privy:delegated-actions:consent":
                return r;
            default:
                throw Error("invalid wallet event type ".concat(e));
        }
    }
    constructor(){
        this.callbacks = {};
    }
}, nl = new Map, al = (e, t)=>"bigint" == typeof t ? t.toString() : t;
function il(e, t, r, n) {
    let a = r.contentWindow;
    if (!a) throw Error("iframe not initialized");
    let i = ((e, t)=>"".concat(e).concat(JSON.stringify(t, al)))(e, t);
    if ("privy:wallet:create" === e) {
        let e = nl.get(i);
        if (e) return e;
    }
    let o = new Promise((r, i)=>{
        let o = el();
        rl.enqueue(o, {
            resolve: r,
            reject: i
        }), a.postMessage({
            id: o,
            event: e,
            data: t
        }, n);
    }).finally(()=>{
        nl.delete(i);
    });
    return nl.set(i, o), o;
}
function ol(e) {
    let r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["az"])(), n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(e.mfaMethods), i = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aA"])(), [o, c] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        a.current = e.mfaMethods;
    }, [
        e.mfaMethods
    ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!o) return;
        let t = n.current;
        if (!t) return;
        function r(t) {
            var r;
            t && t.origin === e.origin && "string" == typeof (r = t.data).event && /^privy:.+/.test(r.event) && function(e) {
                switch(e.event){
                    case "privy:iframe:ready":
                        let t = rl.dequeue(e.event, e.id);
                        return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                    case "privy:user-signer:sign":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:wallets:add":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:wallets:set-recovery":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:wallets:connect":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:wallets:recover":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:wallets:rpc":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:wallet:create":
                        let r = rl.dequeue(e.event, e.id);
                        return tl(e) ? r.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : r.resolve(e.data);
                    case "privy:wallets:import":
                        let n = rl.dequeue(e.event, e.id);
                        return tl(e) ? n.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : n.resolve(e.data);
                    case "privy:mfa:verify":
                        let a = rl.dequeue(e.event, e.id);
                        return tl(e) ? a.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : a.resolve(e.data);
                    case "privy:mfa:init-enrollment":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:mfa:submit-enrollment":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:mfa:unenroll":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:mfa:clear":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:auth:unlink-passkey":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:solana-wallet:create":
                        let i = rl.dequeue(e.event, e.id);
                        return tl(e) ? i.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : i.resolve(e.data);
                    case "privy:farcaster:init-signer":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:farcaster:sign":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    case "privy:delegated-actions:consent":
                        {
                            let t = rl.dequeue(e.event, e.id);
                            return tl(e) ? t.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ay"](e.error.type, e.error.message)) : t.resolve(e.data);
                        }
                    default:
                        console.warn("Unsupported wallet proxy method:", e);
                }
            }(t.data);
        }
        let s = {
            signWithUserSigner: (r)=>Xs((n)=>il("privy:user-signer:sign", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i),
            addWallet: (r)=>Xs((n)=>il("privy:wallets:add", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i),
            setRecovery: (r)=>Xs((n)=>il("privy:wallets:set-recovery", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i),
            connect: (r)=>Xs((n)=>il("privy:wallets:connect", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i),
            recover: (r)=>Xs((n)=>il("privy:wallets:recover", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i, !r.recoveryAccessToken && !r.recoveryPassword && !r.recoverySecretOverride),
            rpc: (r)=>Xs((n)=>il("privy:wallets:rpc", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i),
            create: (r)=>il("privy:wallet:create", r, t, e.origin),
            importWallet: (r)=>il("privy:wallets:import", r, t, e.origin),
            createSolana: (r)=>Xs((n)=>il("privy:solana-wallet:create", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i),
            createDelegatedAction: (r)=>il("privy:delegated-actions:consent", r, t, e.origin),
            verifyMfa: (r)=>Xs((n)=>il("privy:mfa:verify", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i, !0),
            initEnrollMfa: (r)=>Xs((n)=>il("privy:mfa:init-enrollment", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i),
            submitEnrollMfa: (r)=>Xs((n)=>il("privy:mfa:submit-enrollment", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i),
            unenrollMfa: (r)=>Xs((n)=>il("privy:mfa:unenroll", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i),
            clearMfa: (r)=>il("privy:mfa:clear", r, t, e.origin),
            unlinkPasskeyAccount: (r)=>Xs((n)=>il("privy:auth:unlink-passkey", {
                        ...r,
                        ...n
                    }, t, e.origin), a.current, e.mfaPromise, e.mfaSubmitPromise, i),
            initFarcasterSigner: (r)=>il("privy:farcaster:init-signer", r, t, e.origin),
            signFarcasterMessage: (r)=>il("privy:farcaster:sign", r, t, e.origin)
        };
        window.addEventListener("message", r);
        let l = new AbortController;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aB"])(()=>il("privy:iframe:ready", {}, t, e.origin), {
            abortSignal: l.signal
        }).then(()=>e.onLoad(s), function() {
            for(var _len = arguments.length, t = new Array(_len), _key = 0; _key < _len; _key++){
                t[_key] = arguments[_key];
            }
            console.warn("Privy iframe failed to load: ", ...t), e.onLoadFailed();
        }), ()=>{
            window.removeEventListener("message", r), l.abort();
        };
    }, [
        o
    ]), r ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("iframe", {
        ref: n,
        width: "0",
        height: "0",
        style: {
            display: "none",
            height: "0px",
            width: "0px"
        },
        onLoad: ()=>c(!0),
        src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$urls$2f$dist$2f$esm$2f$construct$2d$url$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["constructURL"])({
            origin: e.origin,
            path: "/apps/".concat(e.appId, "/embedded-wallets"),
            query: {
                caid: e.clientAnalyticsId,
                client_id: e.appClientId
            }
        })
    }) : null;
}
const sl = (param)=>{
    let { address: e, user: t } = param;
    let r = t.linkedAccounts.find((t)=>"wallet" === t.type && "privy" === t.walletClientType && t.address === e);
    if (!r) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Address to delegate is not associated with current user.");
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(r)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("useDelegatedActions is not supported for ".concat(r.chainType, " wallets. Use the useSessionSigners hook to provision server side access on behalf of your users."));
    var _r_walletIndex;
    return {
        address: r.address,
        chainType: r.chainType,
        walletIndex: (_r_walletIndex = r.walletIndex) !== null && _r_walletIndex !== void 0 ? _r_walletIndex : 0
    };
}, ll = (param)=>{
    let { address: e, user: t } = param;
    let r = t.linkedAccounts.find((t)=>"wallet" === t.type && "privy" === t.walletClientType && t.address === e);
    if (!r) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Address to delegate is not associated with current user.");
    let n = r.imported ? r : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(t);
    if (!n) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Unable to determine root address for delegated address.");
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(n)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("useDelegatedActions is not supported for ".concat(n.chainType, " wallets. Use the useSessionSigners hook to provision server side access on behalf of your users."));
    return {
        address: n.address,
        chainType: n.chainType,
        imported: n.imported
    };
}, cl = (e)=>e.linkedAccounts.filter((e)=>"wallet" === e.type && "privy" === e.walletClientType && e.delegated);
const dl = ()=>{
    let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (async (e)=>{
            let t = new URL("v3/wallets", "https://explorer-api.walletconnect.com");
            t.searchParams.append("projectId", e);
            let r = await fetch(t);
            return r.ok ? Object.values((await r.json()).listings).sort((param, param1)=>{
                let { slug: e } = param, { slug: t } = param1;
                return "rainbow" === e && "metamask" === t ? 1 : "metamask" === e || "rainbow" === e ? -1 : 1;
            }) : (console.debug("Failed to fetch WalletConnect listings: ".concat(await r.text().catch(()=>"No response."))), []);
        })(e.walletConnectCloudProjectId).then((e)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aC"])({
                listings: e
            })).catch(console.error);
    }, [
        e.walletConnectCloudProjectId
    ]);
}, ul = "popup-privy-oauth", hl = "PRIVY_OAUTH_USE_BROADCAST_CHANNEL";
class pl {
    async authenticate() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["o"], {
                authorization_code: this.meta.authorizationCode,
                state_code: this.meta.stateCode,
                code_verifier: this.meta.codeVerifier,
                provider: this.meta.provider
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    async link() {
        if (!this.api) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Auth flow has no API instance");
        try {
            return await this.api.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"], {
                authorization_code: this.meta.authorizationCode,
                state_code: this.meta.stateCode,
                code_verifier: this.meta.codeVerifier,
                provider: this.meta.provider
            });
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
        }
    }
    constructor({ authorizationCode: e, stateCode: t, codeVerifier: r, provider: n }){
        this.meta = {
            authorizationCode: e,
            stateCode: t,
            codeVerifier: r,
            provider: n
        };
    }
}
async function ml(param) {
    let { api: e, requesterAppId: t, providerAppId: r } = param;
    let n = (await e.get("/api/v1/apps/".concat(t, "/cross-app/connections"))).connections.find((e)=>e.provider_app_id === r);
    if (!n) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Invalid connected app");
    return {
        name: n.provider_app_name,
        logoUrl: n.provider_app_icon_url || void 0,
        apiUrl: n.provider_app_custom_api_url,
        readOnly: n.read_only,
        customAuthAuthorizeUrl: n.provider_app_custom_auth_authorize_url,
        customAuthTransactUrl: n.provider_app_custom_auth_transact_url
    };
}
const wl = async (param)=>{
    let { user: e, address: t, client: r, request: n, requesterAppId: a, reconnect: i } = param;
    r.createAnalyticsEvent({
        eventName: "cross_app_request_started",
        payload: {
            address: t,
            method: n.method
        }
    });
    let o = e === null || e === void 0 ? void 0 : e.linkedAccounts.find((e)=>"cross_app" === e.type && (e.embeddedWallets.some((e)=>e.address === t) || e.smartWallets.some((e)=>e.address === t)));
    if (!e || !o) throw r.createAnalyticsEvent({
        eventName: "cross_app_request_error",
        payload: {
            error: "Cannot request a signature with this wallet address",
            address: t
        }
    }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Cannot request a signature with this wallet address");
    let s = r.getProviderAccessToken(o.providerApp.id), l = await ml({
        api: r.api,
        requesterAppId: a,
        providerAppId: o.providerApp.id
    });
    if (!s) {
        if (l.readOnly) throw console.error("cannot transact against a read-only provider app"), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Cannot transact against a read-only provider app");
        await i({
            appId: o.providerApp.id,
            action: "link"
        }) && (s = r.getProviderAccessToken(o.providerApp.id));
    }
    if (!s) throw r.createAnalyticsEvent({
        eventName: "cross_app_request_error",
        payload: {
            error: "Transactions require a valid token",
            address: t
        }
    }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Transactions require a valid token");
    let c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aD"])();
    if (!c) throw r.createAnalyticsEvent({
        eventName: "cross_app_request_error",
        payload: {
            error: "Missing token",
            address: t
        }
    }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Failed to initialize signature request");
    let d = new URL(l.customAuthTransactUrl || "".concat(l.apiUrl, "/oauth/transact"));
    return d.searchParams.set("token", s || ""), d.searchParams.set("request", yl(n)), c.location = d.href, new Promise((e, a)=>{
        let i = setTimeout(()=>{
            d(), a(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Request timeout")), r.createAnalyticsEvent({
                eventName: "cross_app_request_error",
                payload: {
                    error: "Request timeout",
                    address: t
                }
            });
        }, 12e4), s = setInterval(()=>{
            c.closed && (d(), a(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User rejected request")), r.createAnalyticsEvent({
                eventName: "cross_app_request_error",
                payload: {
                    error: "User rejected request",
                    address: t
                }
            }));
        }, 300), l = (i)=>{
            var _i_data_token, _i_data_token1, _i_data_token2;
            i.data && ("set" === ((_i_data_token = i.data.token) === null || _i_data_token === void 0 ? void 0 : _i_data_token.action) && void 0 !== ((_i_data_token1 = i.data.token) === null || _i_data_token1 === void 0 ? void 0 : _i_data_token1.value) ? r.storeProviderAccessToken(o.providerApp.id, i.data.token.value) : "clear" === ((_i_data_token2 = i.data.token) === null || _i_data_token2 === void 0 ? void 0 : _i_data_token2.action) && r.storeProviderAccessToken(o.providerApp.id, null), "PRIVY_CROSS_APP_ACTION_RESPONSE" === i.data.type && i.data.result && (d(), e(i.data.result), r.createAnalyticsEvent({
                eventName: "cross_app_request_success",
                payload: {
                    address: t,
                    method: n.method
                }
            })), "PRIVY_CROSS_APP_ACTION_ERROR" === i.data.type && i.data.error && (d(), a(i.data.error), r.createAnalyticsEvent({
                eventName: "cross_app_request_error",
                payload: {
                    error: i.data.error,
                    address: t
                }
            })));
        };
        window.addEventListener("message", l);
        let d = ()=>{
            c.close(), clearInterval(s), clearTimeout(i), window.removeEventListener("message", l);
        };
    });
};
let yl = (e)=>JSON.stringify({
        content: {
            request: {
                request: gl(e, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$encoding$2f$toHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHex"])
            }
        },
        timestamp: Date.now(),
        callbackUrl: window.origin
    });
const gl = (e, t)=>"bigint" == typeof e ? t(e) : Array.isArray(e) ? e.map((e)=>gl(e, t)) : e && "object" == typeof e ? Object.fromEntries(Object.entries(e).map((param)=>{
        let [e, r] = param;
        return [
            e,
            gl(r, t)
        ];
    })) : e, fl = (param)=>{
    let { passkeys: e, isLoading: r, errorReason: n, success: a, expanded: i, onLinkPasskey: o, onUnlinkPasskey: s, onExpand: l, onBack: c, onClose: d } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], a ? {
        title: "Passkeys updated",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"],
        iconVariant: "success",
        primaryCta: {
            label: "Done",
            onClick: d
        },
        onClose: d,
        watermark: !0
    } : i ? {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$fingerprint$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FingerprintIcon$3e$__["FingerprintIcon"],
        title: "Your passkeys",
        onBack: c,
        onClose: d,
        watermark: !0,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Cl, {
            passkeys: e,
            expanded: i,
            onUnlink: s,
            onExpand: l
        })
    } : {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$fingerprint$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FingerprintIcon$3e$__["FingerprintIcon"],
        title: "Set up passkey verification",
        subtitle: "Verify with passkey",
        primaryCta: {
            label: "Add new passkey",
            onClick: o,
            loading: r
        },
        onClose: d,
        watermark: !0,
        helpText: n || void 0,
        children: 0 === e.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(kl, {}) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(vl, {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Cl, {
                passkeys: e,
                expanded: i,
                onUnlink: s,
                onExpand: l
            })
        })
    });
};
let vl = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "ContentContainer",
    componentId: "sc-d4c46a0c-0"
})([
    "margin-bottom:12px;"
]), Cl = (param)=>{
    let { passkeys: e, expanded: n, onUnlink: a, onExpand: i } = param;
    let [o, s] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]), c = n ? e.length : 2, d = (e)=>e.authenticatorName ? e.createdWithBrowser ? "".concat(e.authenticatorName, " on ").concat(e.createdWithBrowser) : e.authenticatorName : e.createdWithBrowser ? e.createdWithOs ? "".concat(e.createdWithBrowser, " on ").concat(e.createdWithOs) : "".concat(e.createdWithBrowser) : "Unknown device"; /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Il, {
                children: "Your passkeys"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(El, {
                children: [
                    e.slice(0, c).map((e)=>{
                        var _this;
                        var _e_latestVerifiedAt, _toLocaleString;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(Pl, {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Sl, {
                                            children: d(e)
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(Ul, {
                                            children: [
                                                "Last used:",
                                                " ",
                                                (_toLocaleString = (_this = (_e_latestVerifiedAt = e.latestVerifiedAt) !== null && _e_latestVerifiedAt !== void 0 ? _e_latestVerifiedAt : e.firstVerifiedAt) === null || _this === void 0 ? void 0 : _this.toLocaleString()) !== null && _toLocaleString !== void 0 ? _toLocaleString : "N/A"
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(xl, {
                                    disabled: o.includes(e.credentialId),
                                    onClick: ()=>(async (e)=>{
                                            s((t)=>t.concat([
                                                    e
                                                ])), await a(e), s((t)=>t.filter((t)=>t !== e));
                                        })(e.credentialId),
                                    children: o.includes(e.credentialId) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aE"], {}) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                        size: 16
                                    })
                                })
                            ]
                        }, e.credentialId);
                    }),
                    e.length > 2 && !n && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(_l, {
                        onClick: i,
                        children: "View all"
                    })
                ]
            })
        ]
    });
}, kl = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aF"], {
        style: {
            color: "var(--privy-color-foreground)"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aG"], {
                children: "Verify with Touch ID, Face ID, PIN, or hardware key"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aG"], {
                children: "Takes seconds to set up and use"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aG"], {
                children: "Use your passkey to verify transactions and login to your account"
            })
        ]
    });
const Al = {
    component: ()=>{
        let { user: e, unlinkPasskey: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { linkWithPasskey: n, closePrivyModal: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), i = e === null || e === void 0 ? void 0 : e.linkedAccounts.filter((e)=>"passkey" === e.type), [o, c] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [d, u] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(""), [h, p] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [m, w] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            0 === i.length && w(!1);
        }, [
            i.length
        ]), /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(fl, {
            passkeys: i,
            isLoading: o,
            errorReason: d,
            success: h,
            expanded: m,
            onLinkPasskey: ()=>{
                c(!0), n().then(()=>p(!0)).catch((e)=>{
                    if (e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"]) {
                        if (e.privyErrorCode === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CANNOT_LINK_MORE_OF_TYPE) return void u("Cannot link more passkeys to account.");
                        if (e.privyErrorCode === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].PASSKEY_NOT_ALLOWED) return void u("Passkey request timed out or rejected by user.");
                    }
                    u("Unknown error occurred.");
                }).finally(()=>{
                    c(!1);
                });
            },
            onUnlinkPasskey: async (e)=>(c(!0), await r(e).then(()=>p(!0)).catch((e)=>{
                    e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"] && e.privyErrorCode === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MISSING_MFA_CREDENTIALS ? u("Cannot unlink a passkey enrolled in MFA") : u("Unknown error occurred.");
                }).finally(()=>{
                    c(!1);
                })),
            onExpand: ()=>w(!0),
            onBack: ()=>w(!1),
            onClose: ()=>a()
        });
    }
}, bl = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "DoubleIconWrapper",
    componentId: "sc-d4c46a0c-1"
})([
    "display:flex;align-items:center;justify-content:center;width:180px;height:90px;border-radius:50%;svg + svg{margin-left:12px;}> svg{z-index:2;color:var(--privy-color-accent) !important;stroke:var(--privy-color-accent) !important;fill:var(--privy-color-accent) !important;}"
]);
let Tl = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["css"])([
    "&&{width:100%;font-size:0.875rem;line-height:1rem;@media (min-width:440px){font-size:14px;}display:flex;gap:12px;justify-content:center;padding:6px 8px;background-color:var(--privy-color-background);transition:background-color 200ms ease;color:var(--privy-color-accent) !important;:focus{outline:none;box-shadow:none;}}"
]);
const _l = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].button.withConfig({
    displayName: "LinkButton",
    componentId: "sc-d4c46a0c-2"
})([
    "",
    ""
], Tl);
let El = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "List",
    componentId: "sc-d4c46a0c-3"
})([
    "display:flex;flex-direction:column;align-items:stretch;gap:0.8rem;padding:0.5rem 0rem 0rem;flex-grow:1;width:100%;"
]), Il = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "PasskeyListTitle",
    componentId: "sc-d4c46a0c-4"
})([
    "line-height:20px;height:20px;font-size:1em;font-weight:450;display:flex;justify-content:flex-beginning;width:100%;"
]), Sl = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "PasskeyItemTitle",
    componentId: "sc-d4c46a0c-5"
})([
    "font-size:1em;line-height:1.3em;font-weight:500;color:var(--privy-color-foreground-2);padding:0.2em 0;"
]), Ul = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "PasskeyItemSubtitle",
    componentId: "sc-d4c46a0c-6"
})([
    "font-size:0.875rem;line-height:1rem;color:#64668b;padding:0.2em 0;"
]), Pl = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "PasskeyListItem",
    componentId: "sc-d4c46a0c-7"
})([
    "display:flex;align-items:center;justify-content:space-between;padding:1em;gap:10px;font-size:0.875rem;line-height:1rem;text-align:left;border-radius:8px;border:1px solid #e2e3f0 !important;width:100%;height:5em;"
]), Wl = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["css"])([
    ":focus,:hover,:active{outline:none;}display:flex;width:2em;height:2em;justify-content:center;align-items:center;svg{color:var(--privy-color-error);}svg:hover{color:var(--privy-color-foreground-3);}"
]), xl = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].button.withConfig({
    displayName: "PasskeyItemUnlinkButton",
    componentId: "sc-d4c46a0c-8"
})([
    "",
    ""
], Wl);
const Nl = new Map([
    [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aH"],
        null
    ],
    [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aI"],
        "external"
    ],
    [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aJ"],
        "external"
    ],
    [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aK"],
        "external"
    ],
    [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aL"],
        "external"
    ],
    [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aM"],
        "manual"
    ],
    [
        __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aN"],
        "moonpay"
    ]
]), Rl = ()=>{
    let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { user: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { client: r, refreshSessionAndUser: n, walletProxy: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        migrate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
            if ("legacy-embedded-wallets-only" === e.embeddedWallets.mode) return {
                success: !0
            };
            if (!t) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated before migrating wallets", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED);
            let i = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(t);
            if (!i || (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(i) || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(i)) return {
                success: !0
            };
            if (!a) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Cannot connect to wallet proxy");
            let o = await r.getAccessToken();
            if (!o) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated before migrating wallets", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED);
            let s = i.imported ? [
                i
            ] : t.linkedAccounts.filter((e)=>"wallet" === e.type && "privy" === e.walletClientType && !e.imported).filter(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"]), { entropyId: l, entropyIdVerifier: c } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(t, i);
            try {
                await a.connect({
                    accessToken: o,
                    entropyId: l,
                    entropyIdVerifier: c
                });
            } catch (e) {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aO"])(e) || "privy" !== i.recoveryMethod) throw e;
                await a.recover({
                    accessToken: o,
                    entropyId: l,
                    entropyIdVerifier: c
                });
            }
            return await a.createDelegatedAction({
                accessToken: o,
                rootWallet: {
                    address: i.address,
                    chainType: i.chainType,
                    imported: i.imported
                },
                delegatedWallets: s
            }), await n(), {
                success: !0
            };
        }, [
            e.embeddedWallets.mode,
            t,
            a,
            r,
            n
        ])
    };
}, Ol = (param)=>{
    let { disabled: e } = param;
    let { migrate: t } = Rl(), { user: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { walletProxy: n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        !e && r && n && t().catch((e)=>{
            console.debug("Unable to migrate wallets: ", e);
        });
    }, [
        r,
        n,
        e,
        t
    ]), null;
}, Ml = (e)=>({
        id: e.id,
        raw_id: e.rawId,
        response: {
            client_data_json: e.response.clientDataJSON,
            authenticator_data: e.response.authenticatorData,
            signature: e.response.signature,
            user_handle: e.response.userHandle
        },
        authenticator_attachment: e.authenticatorAttachment,
        client_extension_results: {
            app_id: e.clientExtensionResults.appid,
            cred_props: e.clientExtensionResults.credProps,
            hmac_create_secret: e.clientExtensionResults.hmacCreateSecret
        },
        type: e.type
    }), Fl = (param)=>{
    let { providerApp: e, success: r, error: n, onClose: a } = param;
    let { title: i, subtitle: s } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>r ? {
            title: "Successfully connected with ".concat(e.name),
            subtitle: "You're good to go!"
        } : n ? {
            title: "Authentication failed",
            subtitle: n.message
        } : {
            title: "Connecting to ".concat(e.name),
            subtitle: "Please check the pop-up from ".concat(e.name, " to continue")
        }, [
        r,
        n,
        e.name
    ]); /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], {
        title: i,
        subtitle: s,
        icon: e.logoUrl,
        iconVariant: "loading",
        iconLoadingStatus: {
            success: r,
            fail: !!n
        },
        onBack: a,
        watermark: !0
    });
}, Ll = {
    component: ()=>{
        let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { data: r, navigate: n, setModalData: a, onUserCloseViaDialogOrKeybindRef: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), { crossAppAuthFlow: o, updateWallets: c, closePrivyModal: d, createAnalyticsEvent: u } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { logout: h } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$useActiveWallet$2d$YrSgEFNG$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(), [p, m] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({}), w = r === null || r === void 0 ? void 0 : r.crossAppAuth, y = {
            id: w.appId,
            name: w.name,
            logoUrl: w.logoUrl
        }, g = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("There was an issue connecting your ".concat(y.name, " account. Please try again.")), f = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["R"](async (e)=>{
            if (w.popup) try {
                let t = await o({
                    appId: e,
                    popup: w.popup,
                    action: w.action
                });
                m({
                    data: t
                });
            } catch (e) {
                if (e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]) m({
                    error: e
                });
                else if (e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["G"]) {
                    var _e_data_data, _e_data, _e_data_data1, _e_data1, _e_data_data2, _e_data2, _e_data_data_account, _e_data_data3, _e_data3, _e_data_data_otherUser, _e_data_data4, _e_data4, _e_data_data_otherUser1, _e_data_data5, _e_data5;
                    if (e.privyErrorCode === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].ACCOUNT_TRANSFER_REQUIRED && ((_e_data = e.data) === null || _e_data === void 0 ? void 0 : (_e_data_data = _e_data.data) === null || _e_data_data === void 0 ? void 0 : _e_data_data.nonce)) return a({
                        accountTransfer: {
                            nonce: (_e_data1 = e.data) === null || _e_data1 === void 0 ? void 0 : (_e_data_data1 = _e_data1.data) === null || _e_data_data1 === void 0 ? void 0 : _e_data_data1.nonce,
                            account: (_e_data2 = e.data) === null || _e_data2 === void 0 ? void 0 : (_e_data_data2 = _e_data2.data) === null || _e_data_data2 === void 0 ? void 0 : _e_data_data2.subject,
                            displayName: (_e_data3 = e.data) === null || _e_data3 === void 0 ? void 0 : (_e_data_data3 = _e_data3.data) === null || _e_data_data3 === void 0 ? void 0 : (_e_data_data_account = _e_data_data3.account) === null || _e_data_data_account === void 0 ? void 0 : _e_data_data_account.displayName,
                            linkMethod: "privy:".concat(y.id),
                            embeddedWalletAddress: (_e_data4 = e.data) === null || _e_data4 === void 0 ? void 0 : (_e_data_data4 = _e_data4.data) === null || _e_data_data4 === void 0 ? void 0 : (_e_data_data_otherUser = _e_data_data4.otherUser) === null || _e_data_data_otherUser === void 0 ? void 0 : _e_data_data_otherUser.embeddedWalletAddress,
                            oAuthUserInfo: (_e_data5 = e.data) === null || _e_data5 === void 0 ? void 0 : (_e_data_data5 = _e_data5.data) === null || _e_data_data5 === void 0 ? void 0 : (_e_data_data_otherUser1 = _e_data_data5.otherUser) === null || _e_data_data_otherUser1 === void 0 ? void 0 : _e_data_data_otherUser1.oAuthUserInfo
                        }
                    }), void n(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aT"]);
                    w.popup && w.popup.close(), m({
                        error: g
                    });
                } else m({
                    error: g
                });
            }
            else m({
                error: g
            });
        }), v = ()=>{
            var _p_error;
            p.data && (c(), w.onSuccess(p.data), d({
                shouldCallAuthOnSuccess: !0,
                isSuccess: !0
            })), w.onError((_p_error = p.error) !== null && _p_error !== void 0 ? _p_error : new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User canceled flow")), d({
                shouldCallAuthOnSuccess: !1,
                isSuccess: !1
            });
        };
        return i.current = v, (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            y.id.length && f.execute(y.id);
        }, [
            y.id
        ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            if (!p.data) return;
            let t = p.data;
            if (e.legal.requireUsersAcceptTerms && !t.hasAcceptedTerms) {
                let e = setTimeout(()=>{
                    n(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aP"]);
                }, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aQ"]);
                return ()=>clearTimeout(e);
            }
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aR"])(t, e.embeddedWallets)) {
                let e = setTimeout(()=>{
                    a({
                        createWallet: {
                            onSuccess: ()=>{},
                            onFailure: (e)=>{
                                console.error(e), u({
                                    eventName: "embedded_wallet_creation_failure_logout",
                                    payload: {
                                        error: e,
                                        provider: "privy:".concat(y.id),
                                        screen: "CrossAppAuthScreen"
                                    }
                                }), h();
                            },
                            callAuthOnSuccessOnClose: !0
                        }
                    }), n(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aS"]);
                }, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aQ"]);
                return ()=>clearTimeout(e);
            }
            let r = setTimeout(v, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aQ"]);
            return ()=>clearTimeout(r);
        }, [
            p.data
        ]), /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Fl, {
            providerApp: y,
            success: !!p.data,
            error: p.error,
            onClose: v
        });
    }
}, Dl = (param)=>{
    let { appName: e, address: r, success: n, error: a, onAccept: i, onDecline: o, onClose: s } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], n || a ? {
        title: a ? "Something went wrong" : "Success!",
        subtitle: a ? "Please try again." : "You've successfully granted delegated action permissions to ".concat(e, "."),
        icon: a ? __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"] : __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"],
        iconVariant: a ? "error" : "success",
        onBack: s,
        watermark: !0
    } : {
        title: "Enable offline access",
        subtitle: "By confirming, ".concat(e, " will be able to use your wallet for you even when you're not around. You can revoke this later."),
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cloud$2d$upload$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CloudUpload$3e$__["CloudUpload"],
        primaryCta: {
            label: "Accept",
            onClick: i
        },
        secondaryCta: {
            label: "Not now",
            onClick: o
        },
        onBack: s,
        watermark: !0,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aV"], {
            address: r,
            title: "Wallet"
        })
    });
}, ql = {
    component: ()=>{
        let { data: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { closePrivyModal: n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), [a, i] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [o, c] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(), { address: d, onDelegate: u, onSuccess: h, onError: p } = e.delegatedActions.consent, m = async ()=>{
            a ? h() : p(o !== null && o !== void 0 ? o : new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User declined delegating actions.")), n({
                shouldCallAuthOnSuccess: !1
            });
        };
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            if (!a && !o) return;
            let e = setTimeout(m, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aU"]);
            return ()=>clearTimeout(e);
        }, [
            a,
            o
        ]), /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Dl, {
            appName: r.name,
            address: d,
            success: a,
            error: o,
            onAccept: async ()=>{
                try {
                    await u(), i(!0);
                } catch (e) {
                    c(e);
                }
            },
            onDecline: ()=>{
                m();
            },
            onClose: m
        });
    }
}, zl = (param)=>{
    let { appName: e, success: r, error: n, onRevoke: a, onDeny: i, onClose: o } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], r || n ? {
        title: n ? "Something went wrong" : "Success!",
        subtitle: n ? "Please try again." : "You've successfully revoked permissions.",
        icon: n ? __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"] : __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"],
        iconVariant: n ? "error" : "success",
        onBack: o,
        watermark: !0
    } : {
        title: "Revoke offline access to wallet",
        subtitle: "By confirming, ".concat(e, " will no longer be able to use this wallet on your behalf when you are not online."),
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ban$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Ban$3e$__["Ban"],
        primaryCta: {
            label: "Confirm",
            onClick: a
        },
        secondaryCta: {
            label: "Deny",
            onClick: i
        },
        onBack: o,
        watermark: !0
    });
}, Bl = {
    component: ()=>{
        let { data: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { closePrivyModal: n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), [a, i] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [o, c] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(), { onRevoke: d, onSuccess: u, onError: h } = e.delegatedActions.revoke, p = async ()=>{
            a ? u() : h(o !== null && o !== void 0 ? o : new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User declined revoking access to their delegated wallet.")), n({
                shouldCallAuthOnSuccess: !1
            });
        };
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            if (!a && !o) return;
            let e = setTimeout(p, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aU"]);
            return ()=>clearTimeout(e);
        }, [
            a,
            o
        ]), /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(zl, {
            appName: r.name,
            success: a,
            error: o,
            onRevoke: async ()=>{
                try {
                    await d(), i(!0);
                } catch (e) {
                    c(e);
                }
            },
            onDeny: ()=>{
                p();
            },
            onClose: p
        });
    }
};
let jl = "#8a63d2";
const Hl = (param)=>{
    let { appName: e, loading: n, success: a, errorMessage: i, connectUri: o, onBack: s, onClose: l, onOpenFarcaster: c } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$device$2d$detect$2f$dist$2f$lib$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMobile"] || n ? __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$device$2d$detect$2f$dist$2f$lib$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isIOS"] ? {
        title: i ? i.message : "Add a signer to Farcaster",
        subtitle: i ? i.detail : "This will allow ".concat(e, " to add casts, likes, follows, and more on your behalf."),
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aW"],
        iconVariant: "loading",
        iconLoadingStatus: {
            success: a,
            fail: !!i
        },
        primaryCta: o && c ? {
            label: "Open Farcaster app",
            onClick: c
        } : void 0,
        onBack: s,
        onClose: l,
        watermark: !0
    } : {
        title: i ? i.message : "Requesting signer from Farcaster",
        subtitle: i ? i.detail : "This should only take a moment",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aW"],
        iconVariant: "loading",
        iconLoadingStatus: {
            success: a,
            fail: !!i
        },
        onBack: s,
        onClose: l,
        watermark: !0,
        children: o && __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$device$2d$detect$2f$dist$2f$lib$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMobile"] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Vl, {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aX"], {
                text: "Take me to Farcaster",
                url: o,
                color: jl
            })
        })
    } : {
        title: "Add a signer to Farcaster",
        subtitle: "This will allow ".concat(e, " to add casts, likes, follows, and more on your behalf."),
        onBack: s,
        onClose: l,
        watermark: !0,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])($l, {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Kl, {
                    children: o ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aY"], {
                        url: o,
                        size: 275,
                        squareLogoElement: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aW"]
                    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Zl, {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["au"], {})
                    })
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(Gl, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Yl, {
                            children: "Or copy this link and paste it into a phone browser to open the Farcaster app."
                        }),
                        o && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aZ"], {
                            text: o,
                            itemName: "link",
                            color: jl
                        })
                    ]
                })
            ]
        })
    });
};
let Vl = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "MobileLinkContainer",
    componentId: "sc-75c99bb6-0"
})([
    "margin-top:24px;"
]), $l = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "ContentContainer",
    componentId: "sc-75c99bb6-1"
})([
    "display:flex;flex-direction:column;align-items:center;gap:24px;"
]), Kl = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "QrContainer",
    componentId: "sc-75c99bb6-2"
})([
    "padding:24px;position:relative;display:flex;align-items:center;justify-content:center;min-height:275px;"
]), Gl = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "InstructionsContainer",
    componentId: "sc-75c99bb6-3"
})([
    "display:flex;flex-direction:column;align-items:center;gap:16px;"
]), Yl = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "InstructionText",
    componentId: "sc-75c99bb6-4"
})([
    "font-size:0.875rem;text-align:center;color:var(--privy-color-foreground-2);"
]), Zl = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "LoaderWrapper",
    componentId: "sc-75c99bb6-5"
})([
    "position:relative;width:82px;height:82px;"
]);
const Jl = {
    component: ()=>{
        let { lastScreen: e, navigateBack: r, data: n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { requestFarcasterSignerStatus: i, closePrivyModal: o } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), [c, d] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(void 0), [h, p] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [m, w] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), y = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]), g = n === null || n === void 0 ? void 0 : n.farcasterSigner;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            let e = Date.now(), t = setInterval(async ()=>{
                if (!(g === null || g === void 0 ? void 0 : g.public_key)) return clearInterval(t), void d({
                    retryable: !0,
                    message: "Connect failed",
                    detail: "Something went wrong. Please try again."
                });
                "approved" === g.status && (clearInterval(t), p(!1), w(!0), y.current.push(setTimeout(()=>o({
                        shouldCallAuthOnSuccess: !1,
                        isSuccess: !0
                    }), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aQ"])));
                let r = await i(g === null || g === void 0 ? void 0 : g.public_key), n = Date.now() - e;
                "approved" === r.status ? (clearInterval(t), p(!1), w(!0), y.current.push(setTimeout(()=>o({
                        shouldCallAuthOnSuccess: !1,
                        isSuccess: !0
                    }), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aQ"]))) : n > 3e5 ? (clearInterval(t), d({
                    retryable: !0,
                    message: "Connect failed",
                    detail: "The request timed out. Try again."
                })) : "revoked" === r.status && (clearInterval(t), d({
                    retryable: !0,
                    message: "Request rejected",
                    detail: "The request was rejected. Please try again."
                }));
            }, 2e3);
            return ()=>{
                clearInterval(t), y.current.forEach((e)=>clearTimeout(e));
            };
        }, []);
        let f = "pending_approval" === (g === null || g === void 0 ? void 0 : g.status) ? g.signer_approval_url : void 0; /*#__PURE__*/ 
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Hl, {
            appName: a.name,
            loading: h,
            success: m,
            errorMessage: c,
            connectUri: f,
            onBack: e ? r : void 0,
            onClose: o,
            onOpenFarcaster: ()=>{
                f && (window.location.href = f);
            }
        });
    }
}, Xl = (param)=>{
    let { onClose: e } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], {
        title: "Could not log in with provider",
        subtitle: "It looks like you're using an in-app browser. To log in, please try again using an external browser.",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"],
        primaryCta: {
            label: "Close",
            onClick: e
        },
        watermark: !0
    });
}, Ql = {
    component: ()=>{
        let { closePrivyModal: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(); /*#__PURE__*/ 
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Xl, {
            onClose: ()=>e()
        });
    }
}, ec = (param)=>{
    let { title: e = "Connect your email", subtitle: r = "Add your email to your account" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], {
        title: e,
        subtitle: r,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$EnvelopeIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        watermark: !0,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a_"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a$"], {
                stacked: !0
            })
        })
    });
}, tc = {
    component: ()=>{
        let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(); /*#__PURE__*/ 
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ec, {
            subtitle: "Add your email to your ".concat(e === null || e === void 0 ? void 0 : e.name, " account")
        });
    }
}, rc = (param)=>{
    let { title: e = "Connect your phone", subtitle: r = "Add your number to your account", onSubmit: n, isSubmitting: a = !1 } = param;
    let [i, o] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), s = async ()=>{
        (i === null || i === void 0 ? void 0 : i.qualifiedPhoneNumber) && await n(i);
    }; /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], {
        title: e,
        subtitle: r,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$PhoneIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        primaryCta: {
            label: a ? "Submitting" : "Submit",
            onClick: s,
            disabled: !(i === null || i === void 0 ? void 0 : i.isValid) || a
        },
        watermark: !0,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b0"], {
            onChange: (e)=>{
                o(e);
            },
            onSubmit: s,
            noIncludeSubmitButton: !0,
            hideRecent: !0
        })
    });
}, nc = {
    component: ()=>{
        let { currentScreen: e, data: r, navigate: n, setModalData: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), i = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { initLoginWithSms: o } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), [s, c] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1); /*#__PURE__*/ 
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(rc, {
            subtitle: "Add your number to your ".concat(i === null || i === void 0 ? void 0 : i.name, " account"),
            onSubmit: async (t)=>{
                c(!0);
                try {
                    await o({
                        phoneNumber: t.qualifiedPhoneNumber,
                        withPrivyUi: !0
                    }), n(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b1"]);
                } catch (t) {
                    var _r_errorModalData;
                    a({
                        errorModalData: {
                            error: t,
                            previousScreen: (r === null || r === void 0 ? void 0 : (_r_errorModalData = r.errorModalData) === null || _r_errorModalData === void 0 ? void 0 : _r_errorModalData.previousScreen) || e || nc
                        }
                    }), n(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b2"]);
                } finally{
                    c(!1);
                }
            },
            isSubmitting: s
        });
    }
}, ac = (param)=>{
    let { title: e = "Could not connect with wallet", subtitle: r = "Please check that Phantom multichain is enabled and try again.", primaryCtaText: n = "Try again", secondaryCtaText: a = "Cancel", onTryAgain: i, onCancel: o } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], {
        title: e,
        subtitle: r,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"],
        iconVariant: "error",
        primaryCta: {
            label: n,
            onClick: i
        },
        secondaryCta: {
            label: a,
            onClick: o
        },
        watermark: !0
    });
}, ic = {
    component: ()=>{
        let { closePrivyModal: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { navigate: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(); /*#__PURE__*/ 
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ac, {
            onTryAgain: ()=>{
                r(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b3"]);
            },
            onCancel: async ()=>{
                await e();
            }
        });
    }
};
function oc() {
    let { initEnrollmentWithSms: e, initEnrollmentWithTotp: t, initEnrollmentWithPasskey: r, submitEnrollmentWithSms: n, submitEnrollmentWithTotp: a, submitEnrollmentWithPasskey: i, unenroll: o, enrollInMfa: s } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return {
        initEnrollmentWithSms: e,
        initEnrollmentWithTotp: t,
        initEnrollmentWithPasskey: r,
        submitEnrollmentWithSms: n,
        submitEnrollmentWithTotp: a,
        submitEnrollmentWithPasskey: i,
        unenrollWithSms: ()=>o("sms"),
        unenrollWithTotp: ()=>o("totp"),
        unenrollWithPasskey: (e)=>o("passkey", e),
        showMfaEnrollmentModal: ()=>s(!0),
        closeMfaEnrollmentModal: ()=>s(!1)
    };
}
const sc = (e)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(lc, {
        xmlns: "http://www.w3.org/2000/svg",
        fill: "none",
        width: "88",
        height: "89",
        viewBox: "0 0 88 89",
        ...e,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("rect", {
                y: "0.666016",
                width: "88",
                height: "88",
                rx: "44"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M45.2463 20.9106C44.5473 20.2486 43.4527 20.2486 42.7537 20.9106C37.8798 25.5263 31.3034 28.3546 24.0625 28.3546C23.9473 28.3546 23.8323 28.3539 23.7174 28.3525C22.9263 28.3427 22.2202 28.8471 21.9731 29.5987C20.9761 32.6311 20.4375 35.8693 20.4375 39.2297C20.4375 53.5896 30.259 65.651 43.5482 69.0714C43.8446 69.1477 44.1554 69.1477 44.4518 69.0714C57.741 65.651 67.5625 53.5896 67.5625 39.2297C67.5625 35.8693 67.0239 32.6311 66.0269 29.5987C65.7798 28.8471 65.0737 28.3427 64.2826 28.3525C64.1677 28.3539 64.0527 28.3546 63.9375 28.3546C56.6966 28.3546 50.1202 25.5263 45.2463 20.9106ZM52.7249 40.2829C53.3067 39.4683 53.1181 38.3363 52.3035 37.7545C51.4889 37.1726 50.3569 37.3613 49.7751 38.1759L41.9562 49.1223L38.0316 45.1977C37.3238 44.4899 36.1762 44.4899 35.4684 45.1977C34.7605 45.9056 34.7605 47.0532 35.4684 47.761L40.9059 53.1985C41.2826 53.5752 41.806 53.7671 42.337 53.7232C42.868 53.6792 43.3527 53.4039 43.6624 52.9704L52.7249 40.2829Z"
            })
        ]
    });
let lc = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].svg.withConfig({
    displayName: "StyledSvg",
    componentId: "sc-59fa943f-0"
})([
    "height:90px;width:90px;> rect{",
    "}> path{fill:white;}"
], (e)=>"success" === e.color ? "fill: var(--privy-color-success);" : "fill: var(--privy-color-accent);");
const cc = (param)=>{
    let { showIntro: e, userMfaMethods: a, appMfaMethods: i, userHasAuthSms: o, isTotpLoading: s, isPasskeyLoading: l, error: c, onClose: d, onBackToIntro: u, handleSelectMethod: h, setRemovingMfaMethod: p } = param;
    let m = a.reduce((e, t)=>({
            ...e,
            [t]: !0
        }), {}), w = i.reduce((e, t)=>({
            ...e,
            [t]: !0
        }), {}); /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                backFn: e ? u : void 0,
                onClose: d
            }, "header"),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                style: {
                    marginBottom: "1.5rem"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ShieldCheckIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                children: "Choose a verification method"
            }),
            a.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ts, {
                children: "To add or delete verification methods, verification is required."
            }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ts, {
                children: "How would you like to verify your identity?"
            }),
            c && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ys, {
                style: {
                    marginTop: "1.25rem"
                },
                children: c.message
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ss, {
                children: [
                    (w.passkey || m.passkey) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ls, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"], {
                                style: {
                                    justifyContent: "center"
                                },
                                onClick: ()=>h("passkey"),
                                disabled: m.passkey || l,
                                children: l ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["au"], {
                                    style: {
                                        height: 24,
                                        width: 24,
                                        borderWidth: 2
                                    },
                                    color: "var(--privy-color-foreground-3)"
                                }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(hs, {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ds, {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$FingerPrintIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}),
                                                "Passkey"
                                            ]
                                        }),
                                        m.passkey ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(dc, {
                                            color: "green",
                                            children: "Enabled"
                                        }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(us, {
                                            $isAccent: !0,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ChevronRightIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                                        })
                                    ]
                                })
                            }),
                            m.passkey && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(cs, {
                                style: {
                                    position: "absolute",
                                    right: 0
                                },
                                onClick: ()=>p("passkey"),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$MinusCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                            })
                        ]
                    }, "passkey"),
                    (w.totp || m.totp) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ls, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"], {
                                style: {
                                    justifyContent: "center"
                                },
                                disabled: m.totp || s,
                                onClick: ()=>h("totp"),
                                children: s ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["au"], {
                                    style: {
                                        height: 24,
                                        width: 24,
                                        borderWidth: 2
                                    },
                                    color: "var(--privy-color-foreground-3)"
                                }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(hs, {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ds, {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$DevicePhoneMobileIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}),
                                                "Authenticator app"
                                            ]
                                        }),
                                        m.totp && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(dc, {
                                            color: "green",
                                            children: "Enabled"
                                        })
                                    ]
                                })
                            }),
                            m.totp && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(cs, {
                                style: {
                                    position: "absolute",
                                    right: 0
                                },
                                onClick: ()=>p("totp"),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$MinusCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                            })
                        ]
                    }, "totp"),
                    (w.sms || m.sms) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ls, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"], {
                                disabled: m.sms || o,
                                onClick: ()=>h("sms"),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(hs, {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ds, {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$PhoneIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}),
                                                "SMS"
                                            ]
                                        }),
                                        m.sms && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(dc, {
                                            color: "green",
                                            children: "Enabled"
                                        }),
                                        o && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(us, {
                                            children: "Disabled"
                                        })
                                    ]
                                })
                            }),
                            m.sms && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(cs, {
                                style: {
                                    position: "absolute",
                                    right: 0
                                },
                                onClick: ()=>p("sms"),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$MinusCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                            })
                        ]
                    }, "sms")
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(uc, {
                children: "You can always change your selection later"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
        ]
    });
};
let dc = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b4"]).withConfig({
    displayName: "StyledChip",
    componentId: "sc-24f8b314-0"
})([
    "margin-right:1.5rem;"
]), uc = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"])(ps).withConfig({
    displayName: "StyledTerms",
    componentId: "sc-24f8b314-1"
})([
    "&&{margin-top:1rem;}text-align:center;"
]);
const hc = (param)=>{
    let { style: e, ...n } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])("svg", {
        x: 0,
        y: 0,
        width: "65",
        height: "64",
        viewBox: "0 0 65 64",
        style: {
            height: "64px",
            width: "65px",
            ...e
        },
        xmlns: "http://www.w3.org/2000/svg",
        ...n,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])("g", {
                clipPath: "url(#clip0_113_33841)",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M39.1193 0.943398C34.636 -0.174912 29.9185 -0.334713 25.328 0.656273C24.9732 0.732859 24.7477 1.08253 24.8243 1.43729C24.9009 1.79205 25.2506 2.01756 25.6053 1.94097C30.0015 0.991934 34.53 1.14842 38.8375 2.22802C49.1385 4.80983 57.7129 12.5548 60.9786 22.6718C62.2416 26.5843 62.7781 30.7505 62.8855 35.1167C62.8945 35.4795 63.1958 35.7664 63.5586 35.7575C63.9215 35.7485 64.2083 35.4472 64.1994 35.0843C64.0905 30.6582 63.5477 26.3849 62.2536 22.3432C58.8621 11.7515 49.9005 3.63265 39.1193 0.943398Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M21.9931 2.93163C22.343 2.83511 22.5484 2.47325 22.4518 2.12339C22.3553 1.77352 21.9935 1.56815 21.6436 1.66466C16.8429 2.98903 10.0898 7.56519 5.91628 13.6786C5.91465 13.681 5.91304 13.6834 5.91145 13.6858C2.24684 19.2083 -0.0503572 26.1484 0.591012 32.8828C0.591623 32.8892 0.592328 32.8956 0.593127 32.902C0.746837 34.1317 1.00488 35.3591 1.26323 36.5879C1.80735 39.1761 2.35282 41.7706 1.92765 44.4064C1.86986 44.7647 2.11347 45.102 2.47177 45.1598C2.83007 45.2176 3.16738 44.974 3.22518 44.6157C3.66961 41.8605 3.11776 39.173 2.56581 36.4851C2.31054 35.2419 2.05525 33.9987 1.89847 32.7486C1.29525 26.3851 3.46802 19.7466 7.00418 14.416C11.0189 8.5373 17.5201 4.16562 21.9931 2.93163Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M30.6166 4.39985C38.8671 3.89603 47.1159 7.26314 52.6556 13.7139C52.8921 13.9893 52.8605 14.4042 52.5852 14.6406C52.3099 14.8771 51.895 14.8455 51.6585 14.5702C46.3904 8.43576 38.541 5.23144 30.6927 5.71195C30.6899 5.71212 30.6871 5.71227 30.6843 5.71241C20.7592 6.19265 11.4643 12.9257 8.04547 22.3603C7.92183 22.7016 7.54498 22.8779 7.20375 22.7543C6.86253 22.6306 6.68616 22.2538 6.80981 21.9126C10.4114 11.9735 20.1717 4.90702 30.6166 4.39985Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M54.6576 16.5848C54.4553 16.2836 54.047 16.2033 53.7457 16.4057C53.4444 16.608 53.3642 17.0163 53.5665 17.3176C56.6376 21.8904 57.9074 26.8665 58.4094 32.7717C58.4401 33.1333 58.7582 33.4016 59.1199 33.3708C59.4815 33.3401 59.7497 33.022 59.719 32.6604C59.206 26.6261 57.8965 21.4076 54.6576 16.5848Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M59.2796 35.4504C59.6419 35.4277 59.9539 35.703 59.9765 36.0653C60.2242 40.0279 60.2265 44.5112 59.7881 47.8243C59.7405 48.1841 59.4102 48.4372 59.0504 48.3896C58.6906 48.342 58.4376 48.0117 58.4852 47.6519C58.9077 44.4586 58.91 40.0704 58.6648 36.1473C58.6421 35.785 58.9174 35.473 59.2796 35.4504Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M7.05311 25.5432C7.13829 25.1904 6.92135 24.8354 6.56855 24.7502C6.21576 24.665 5.86071 24.882 5.77553 25.2348C5.2932 27.2325 5.0428 29.2847 5.03288 31.3388C5.02266 33.4559 5.41742 35.5225 5.81234 37.5899C6.1354 39.2811 6.45855 40.9728 6.5602 42.6932C6.69373 44.9531 6.21839 47.2163 5.39698 49.3703C5.26766 49.7094 5.43774 50.0891 5.77685 50.2184C6.11596 50.3477 6.4957 50.1777 6.62502 49.8386C7.49325 47.5617 8.01954 45.1092 7.87221 42.6157C7.77126 40.9071 7.44813 39.2252 7.12512 37.5439C6.73099 35.4925 6.33704 33.442 6.34716 31.3451C6.35659 29.3933 6.59455 27.4425 7.05311 25.5432Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M24.2964 10.94C24.4317 11.2768 24.2683 11.6595 23.9315 11.7947C17.1187 14.5307 12.0027 20.7047 10.959 27.9852C10.523 31.0269 10.9941 34.0398 11.465 37.052C11.7303 38.7483 11.9954 40.4443 12.0985 42.1451C12.3221 45.833 11.902 49.8839 9.50192 53.5696C9.30387 53.8737 8.89677 53.9597 8.59264 53.7617C8.28851 53.5636 8.20251 53.1565 8.40056 52.8524C10.5873 49.4944 11.0012 45.7644 10.7867 42.2246C10.6821 40.499 10.4185 38.7833 10.1552 37.0686C9.68265 33.9923 9.21067 30.9195 9.65804 27.7987C10.7724 20.025 16.221 13.4748 23.4417 10.5751C23.7785 10.4399 24.1612 10.6032 24.2964 10.94Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M47.3662 14.6814C41.9915 9.64741 34.2017 7.89046 27.122 9.4433C26.7675 9.52105 26.5432 9.87147 26.6209 10.226C26.6987 10.5805 27.0491 10.8048 27.4036 10.7271C34.1075 9.25665 41.4426 10.934 46.4677 15.6406C50.7033 19.6077 53.1628 25.38 53.8066 31.6779C53.8435 32.0389 54.1661 32.3017 54.5272 32.2648C54.8883 32.2279 55.151 31.9053 55.1141 31.5442C54.4456 25.0047 51.8822 18.9111 47.3662 14.6814Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M54.9766 34.6738C55.3376 34.6368 55.6604 34.8994 55.6975 35.2604C56.3216 41.337 56.0526 47.9003 55.1104 54.2496C55.0571 54.6086 54.7229 54.8565 54.3639 54.8032C54.0049 54.7499 53.7571 54.4157 53.8103 54.0567C54.7394 47.7957 55.001 41.3439 54.39 35.3947C54.353 35.0336 54.6156 34.7109 54.9766 34.6738Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M32.0659 13.3553C21.9959 13.3553 13.814 21.3892 13.814 31.3219C13.814 32.3829 13.9081 33.4225 14.0876 34.4334C14.1511 34.7907 14.4922 35.029 14.8495 34.9655C15.2069 34.9021 15.4451 34.561 15.3817 34.2036C15.2155 33.2677 15.1283 32.305 15.1283 31.3219C15.1283 22.1352 22.7014 14.6696 32.0659 14.6696C36.2978 14.6696 40.1642 16.1949 43.1319 18.7152C43.4086 18.9501 43.8233 18.9163 44.0582 18.6396C44.2931 18.363 44.2593 17.9483 43.9827 17.7134C40.7847 14.9975 36.6188 13.3553 32.0659 13.3553Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M45.455 20.1635C45.717 19.9123 46.133 19.921 46.3842 20.183C49.2843 23.2072 50.2126 27.9605 50.8269 31.9494C51.5188 36.4426 51.6244 40.826 51.6244 42.8585C51.6244 43.2214 51.3302 43.5156 50.9673 43.5156C50.6044 43.5156 50.3101 43.2214 50.3101 42.8585C50.3101 40.8589 50.2055 36.5497 49.5279 32.1494C48.9577 28.4462 48.1356 23.9082 45.4356 21.0927C45.1844 20.8307 45.1931 20.4147 45.455 20.1635Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M51.4576 46.6219C51.4864 46.2601 51.2165 45.9435 50.8547 45.9146C50.493 45.8858 50.1763 46.1557 50.1474 46.5175C49.8247 50.5654 49.403 54.6088 48.5474 58.3439C48.4663 58.6977 48.6874 59.0502 49.0412 59.1312C49.3949 59.2123 49.7474 58.9912 49.8285 58.6374C50.7067 54.8039 51.134 50.6806 51.4576 46.6219Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M15.1454 36.852C15.5015 36.7819 15.847 37.0137 15.9171 37.3698C17.3066 44.4257 16.3467 50.8355 12.6672 56.4502C12.4682 56.7537 12.0609 56.8385 11.7573 56.6396C11.4538 56.4407 11.369 56.0333 11.5679 55.7298C15.0299 50.4469 15.9617 44.3985 14.6276 37.6238C14.5575 37.2677 14.7893 36.9221 15.1454 36.852Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M32.0659 17.631C25.5291 17.631 19.1165 22.691 18.462 29.0504C18.1754 31.8345 18.578 34.5769 18.9807 37.3204C19.3323 39.7159 19.684 42.1124 19.5772 44.5381C19.3328 50.0898 17.7039 54.6726 14.905 58.4471C14.6888 58.7386 14.7499 59.1502 15.0414 59.3663C15.333 59.5825 15.7445 59.5214 15.9607 59.2299C18.9293 55.2266 20.6354 50.386 20.8903 44.5959C20.9966 42.1811 20.6438 39.7923 20.2912 37.4051C19.888 34.6752 19.4851 31.9473 19.7694 29.1849C20.3444 23.5983 26.0946 18.9453 32.0659 18.9453C34.851 18.9453 42.057 20.4534 44.3492 27.9205C45.7856 32.5998 46.1774 38.9326 45.8295 45.0849C45.4816 51.2364 44.3994 57.12 42.9442 60.8928C42.8136 61.2314 42.9822 61.6118 43.3208 61.7424C43.6594 61.873 44.0398 61.7044 44.1704 61.3658C45.6929 57.4186 46.7895 51.386 47.1417 45.1591C47.4938 38.9329 47.1068 32.4249 45.6056 27.5348C43.0612 19.2461 35.0851 17.631 32.0659 17.631Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M21.9529 56.4512C22.2569 56.6494 22.3426 57.0566 22.1444 57.3606C21.7369 57.9854 21.3784 58.6391 21.0199 59.2928C20.6614 59.9465 20.3028 60.6004 19.8953 61.2253C19.697 61.5293 19.2898 61.615 18.9858 61.4167C18.6819 61.2184 18.5962 60.8113 18.7944 60.5073C19.2019 59.8825 19.5604 59.2288 19.9189 58.5751C20.2774 57.9213 20.636 57.2675 21.0435 56.6426C21.2418 56.3386 21.649 56.2529 21.9529 56.4512Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M27.5799 24.4525C27.8816 24.2508 27.9625 23.8426 27.7608 23.541C27.559 23.2393 27.1509 23.1583 26.8492 23.3601C24.247 25.1006 22.6505 27.494 22.6505 31.0002C22.6505 33.088 23.0203 34.7946 23.3997 36.5449C23.9674 39.1641 24.3524 41.7777 24.2832 44.468C24.1992 47.7349 23.56 50.7201 22.3313 53.564C22.1873 53.8971 22.3407 54.2839 22.6739 54.4278C23.0071 54.5718 23.3938 54.4184 23.5378 54.0852C24.8369 51.0784 25.509 47.9266 25.5971 44.5018C25.6689 41.7062 25.2732 38.9892 24.6845 36.267C24.3042 34.509 23.9648 32.9394 23.9648 31.0002C23.9648 27.9961 25.2863 25.9866 27.5799 24.4525Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M30.1447 22.1436C32.8717 21.5877 35.8061 22.2746 37.966 24.0228C41.8241 27.1455 42.3372 32.8403 42.753 37.4549L42.7742 37.69C43.3115 43.6385 42.6964 49.4163 41.4575 55.2186C41.3817 55.5736 41.0326 55.7999 40.6776 55.7241C40.3227 55.6483 40.0964 55.2991 40.1722 54.9442C41.3926 49.2288 41.9873 43.5885 41.4652 37.8082C41.4479 37.6169 41.4307 37.4228 41.4133 37.2264L41.4131 37.2235C41.0438 33.0534 40.5812 27.8304 37.1392 25.0444C35.2926 23.5498 32.7599 22.9518 30.4073 23.4314C30.0517 23.5039 29.7046 23.2744 29.6321 22.9188C29.5596 22.5632 29.7891 22.2161 30.1447 22.1436Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M40.5287 58.4885C40.6183 58.1368 40.4057 57.7791 40.054 57.6896C39.7023 57.6 39.3446 57.8126 39.2551 58.1643C38.8578 59.7247 38.2456 61.1333 37.4695 62.4301C37.2831 62.7415 37.3844 63.145 37.6958 63.3314C38.0072 63.5178 38.4108 63.4165 38.5972 63.1051C39.4336 61.7075 40.0977 60.1816 40.5287 58.4885Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M37.3152 48.9521C37.6756 48.9948 37.9332 49.3215 37.8906 49.682C37.2699 54.9267 35.8688 59.6042 33.6205 63.6613C33.4446 63.9787 33.0446 64.0934 32.7272 63.9175C32.4097 63.7416 32.295 63.3417 32.4709 63.0242C34.6226 59.1416 35.9811 54.6339 36.5854 49.5275C36.6281 49.1671 36.9548 48.9095 37.3152 48.9521Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M37.1798 30.6556C36.7242 28.2212 34.6349 26.3591 32.0985 26.3591C28.6638 26.3591 26.254 29.8212 27.1032 33.0422C28.54 38.7279 28.7759 44.2077 27.8032 49.4855L27.8025 49.4893C26.9584 54.228 25.3374 58.4908 23.1263 62.1031C22.9368 62.4127 23.0342 62.8172 23.3437 63.0067C23.6533 63.1962 24.0578 63.0988 24.2473 62.7893C26.5488 59.0292 28.2249 54.6109 29.0961 49.7218C30.106 44.2403 29.8558 38.5684 28.3765 32.7168L28.3748 32.7099C27.7378 30.3005 29.5133 27.6734 32.0985 27.6734C33.9641 27.6734 35.5393 29.0459 35.8871 30.8929C36.8436 36.4411 37.3418 41.5862 36.9871 46.016C36.9581 46.3778 37.2279 46.6945 37.5897 46.7235C37.9515 46.7525 38.2682 46.4827 38.2972 46.1209C38.6649 41.5294 38.1459 36.2576 37.1815 30.6648C37.1809 30.6617 37.1804 30.6586 37.1798 30.6556Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M30.1376 59.1171C30.4604 59.283 30.5876 59.6792 30.4217 60.002L28.6804 63.3906C28.5145 63.7134 28.1184 63.8406 27.7956 63.6747C27.4728 63.5088 27.3456 63.1127 27.5114 62.7899L29.2527 59.4013C29.4186 59.0785 29.8147 58.9513 30.1376 59.1171Z"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("path", {
                        d: "M32.5872 31.2892C32.5042 30.9359 32.1505 30.7168 31.7972 30.7998C31.4439 30.8828 31.2247 31.2365 31.3077 31.5898C33.5238 41.0232 33.2194 49.3066 30.5201 56.363C30.3905 56.702 30.5602 57.0819 30.8991 57.2115C31.2381 57.3412 31.618 57.1715 31.7477 56.8326C34.5622 49.475 34.8483 40.9141 32.5872 31.2892Z"
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("defs", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("clipPath", {
                    id: "clip0_113_33841",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("rect", {
                        width: "64",
                        height: "64",
                        fill: "white",
                        transform: "translate(0.483887)"
                    })
                })
            })
        ]
    });
}, pc = (param)=>{
    let { onClose: e, onReset: r, submitEnrollmentWithPasskey: n } = param;
    let { user: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { initLinkWithPasskey: i, linkWithPasskey: s } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), [d, u] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [h, p] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [m, w] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), y = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        var _a_linkedAccounts_filter;
        return (_a_linkedAccounts_filter = a === null || a === void 0 ? void 0 : a.linkedAccounts.filter((e)=>"passkey" === e.type)) !== null && _a_linkedAccounts_filter !== void 0 ? _a_linkedAccounts_filter : [];
    }, [
        a
    ]), g = async (e)=>{
        u(!0);
        try {
            await n(e);
        } catch (e) {
            w(e);
        } finally{
            u(!1);
        }
    }, f = async ()=>{
        p(!0), w(null);
        try {
            await i();
            var _e_linkedAccounts_filter_map;
            let e = await s(), t = (_e_linkedAccounts_filter_map = e === null || e === void 0 ? void 0 : e.linkedAccounts.filter((e)=>"passkey" === e.type).map((e)=>e.credentialId)) !== null && _e_linkedAccounts_filter_map !== void 0 ? _e_linkedAccounts_filter_map : [];
            await g(t);
        } catch (e) {
            w(e);
        } finally{
            p(!1);
        }
    };
    return 0 === y.length || h ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(mc, {
        onReset: r,
        onClose: e,
        onClick: f,
        isCreating: h
    }) : m ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b5"], {
        allowlistConfig: c.allowlistConfig,
        error: m,
        onBack: ()=>w(null),
        onRetry: ()=>w(null)
    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(wc, {
        passkeys: y,
        isSubmitting: d,
        isCreating: h,
        onReset: r,
        onClose: e,
        onSubmitEnrollment: ()=>g(y.map((e)=>e.credentialId)),
        onAddPasskey: f
    });
};
let mc = (param)=>{
    let { onReset: e, onClose: a, onClick: i, isCreating: o } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                backFn: e,
                onClose: a
            }, "header"),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Qo, {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(bl, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Cs, {}),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(hc, {})
                    ]
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                children: "Set up passkey verification"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ns, {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(is, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(as, {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ShieldCheckIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                            }),
                            "Verify with Touch ID, Face ID, PIN, or hardware key"
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(is, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(as, {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ClockIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                            }),
                            "Takes seconds to set up and use"
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(is, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(as, {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ArrowRightEndOnRectangleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                            }),
                            "Use your passkey to verify transactions and login to your account"
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                style: {
                    marginTop: "2.25rem"
                },
                onClick: i,
                loading: o,
                children: "Add a new passkey"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
        ]
    });
}, wc = (param)=>{
    let { onReset: e, onClose: a, onAddPasskey: i, onSubmitEnrollment: o, passkeys: s, isSubmitting: c, isCreating: d } = param;
    let [u, h] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), p = u ? s.length : s.length > 3 ? 2 : 3; /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                backFn: u ? ()=>h(!1) : e,
                onClose: a
            }, "header"),
            !u && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Qo, {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(bl, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Cs, {}),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(hc, {})
                    ]
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                children: "Enable your passkeys for verification"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ns, {
                children: [
                    s.slice(0, p).map((e)=>{
                        var _e_latestVerifiedAt;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(yc, {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(gc, {
                                    children: vc(e)
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(fc, {
                                    children: [
                                        "Last used: ",
                                        (_e_latestVerifiedAt = e.latestVerifiedAt) === null || _e_latestVerifiedAt === void 0 ? void 0 : _e_latestVerifiedAt.toLocaleString()
                                    ]
                                })
                            ]
                        }, e.credentialId);
                    }),
                    !u && s.length > 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Cc, {
                        onClick: ()=>h(!0),
                        children: "View All"
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                style: {
                    marginTop: "1.5rem"
                },
                onClick: o,
                loading: c,
                children: "Enable passkeys"
            }),
            s.length < 5 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Cc, {
                style: {
                    marginTop: "0.5rem"
                },
                onClick: i,
                disabled: d,
                children: d ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["au"], {
                    style: {
                        height: "1rem",
                        width: "1rem",
                        borderWidth: 2
                    }
                }) : "Add new passkey"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
        ]
    });
}, yc = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "PasskeyItem",
    componentId: "sc-23451ce2-0"
})([
    "&&{padding:0.75rem 1rem;text-align:left;border-radius:0.5rem;border:1px solid var(--privy-color-foreground-4);width:100%;}"
]), gc = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "PasskeyItemTitle",
    componentId: "sc-23451ce2-1"
})([
    "font-size:0.875rem;line-height:1.375rem;font-weight:500;color:var(--privy-color-foreground-1);"
]), fc = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].div.withConfig({
    displayName: "PasskeyItemSubtitle",
    componentId: "sc-23451ce2-2"
})([
    "font-size:0.75rem;font-weight:400;line-height:1.125rem;color:var(--privy-color-foreground-2);"
]), vc = (e)=>e.authenticatorName ? e.createdWithBrowser ? "".concat(e.authenticatorName, " on ").concat(e.createdWithBrowser) : e.authenticatorName : e.createdWithBrowser ? e.createdWithOs ? "".concat(e.createdWithBrowser, " on ").concat(e.createdWithOs) : "".concat(e.createdWithBrowser) : "Unknown device";
const Cc = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$styled$2d$components$2f$dist$2f$styled$2d$components$2e$browser$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styled"].button.withConfig({
    displayName: "StyledLink",
    componentId: "sc-23451ce2-3"
})([
    "&&{width:100%;font-size:0.875rem;line-height:1rem;@media (min-width:440px){font-size:14px;}display:flex;gap:12px;justify-content:center;padding:0.75rem 1rem;background-color:var(--privy-color-background);transition:background-color 200ms ease;color:var(--privy-color-accent);:focus{outline:none;box-shadow:none;}}"
]), kc = (param)=>{
    let { appName: e, onComplete: a, onReset: i, onClose: o } = param;
    let [s, c] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(""), [d, u] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [h, p] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), [m, w] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("enroll"), { initEnrollmentWithSms: y, submitEnrollmentWithSms: g } = oc(), { data: f } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), v = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])();
    function C() {
        var _f_mfaEnrollmentFlow;
        f === null || f === void 0 ? void 0 : (_f_mfaEnrollmentFlow = f.mfaEnrollmentFlow) === null || _f_mfaEnrollmentFlow === void 0 ? void 0 : _f_mfaEnrollmentFlow.onSuccess(), a();
    }
    return h ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b5"], {
        allowlistConfig: v.allowlistConfig,
        error: h,
        onBack: ()=>p(null),
        onRetry: ()=>p(null)
    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], "enroll" === m ? {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                backFn: i,
                onClose: o
            }, "header"),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                style: {
                    marginBottom: "1.5rem"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$PhoneIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                children: "Set up SMS verification"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ts, {
                children: [
                    "We'll text a verification code to this mobile device whenever you use your ",
                    e,
                    " ",
                    "wallet."
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(rs, {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b0"], {
                        onSubmit: async function(param) {
                            let { qualifiedPhoneNumber: e } = param;
                            try {
                                await y({
                                    phoneNumber: e
                                }), c(e), w("verify");
                            } catch (e) {
                                p(e);
                            }
                        },
                        hideRecent: !0
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ps, {
                        children: [
                            "By providing your mobile number, you agree to receive text messages from ",
                            v === null || v === void 0 ? void 0 : v.name,
                            ". Some carrier charges may apply"
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
        ]
    } : d ? {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                onClose: C
            }, "header"),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                style: {
                    marginBottom: "1.5rem"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$CheckCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                children: "SMS verification added"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ts, {
                children: [
                    "From now on, you'll enter the verification code sent to your mobile device whenever you use your ",
                    e,
                    " wallet."
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(os, {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                    onClick: C,
                    children: "Done"
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
        ]
    } : {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                backFn: function() {
                    "verify" === m ? w("enroll") : i();
                },
                onClose: o
            }, "header"),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                style: {
                    marginBottom: "1.5rem"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$PhoneIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                children: "Enter enrollment code"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(rs, {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Is, {
                        onChange: async function(e) {
                            try {
                                if (!e) return;
                                await g({
                                    phoneNumber: s,
                                    mfaCode: e
                                }), u(!0);
                            } catch (e) {
                                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b6"])(e)) throw Error("You have exceeded the maximum number of attempts. Please close this window and try again in 10 seconds.");
                                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aq"])(e)) throw Error("The code you entered is not valid");
                                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ar"])(e)) throw Error("You have exceeded the time limit for code entry. Please try again in 30 seconds.");
                                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b7"])(e) ? Error("Verification canceled") : Error("Unknown error");
                            }
                        }
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ts, {
                        children: [
                            "To continue, enter the 6-digit code sent to ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("strong", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$utils$2f$phoneNumberUtils$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["lastFourDigits"])(s)
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
        ]
    });
}, Ac = (param)=>{
    let { size: e, authUrl: r } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aY"], {
        url: r,
        squareLogoElement: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$solid$2f$esm$2f$ShieldCheckIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        size: e,
        fgColor: "#1F1F1F"
    });
}, bc = (param)=>{
    let { onClose: e, onReset: a, totpInfo: i, submitEnrollmentWithTotp: o, error: s } = param;
    let [c, d] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("enroll"); /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], "enroll" === c ? {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                backFn: a,
                onClose: e
            }, "header"),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b8"], {
                children: "Scan QR code"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b9"], {
                children: "Open your authenticator app and scan this code to continue"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ba"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Ac, {
                    authUrl: i.authUrl,
                    size: 240
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bb"], {
                style: {
                    textAlign: "left"
                },
                children: "Setup key"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bc"], {
                style: {
                    marginTop: "0.25rem"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$useActiveWallet$2d$YrSgEFNG$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["C"], {
                        children: "•".repeat(16)
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aZ"], {
                        itemName: " ",
                        text: i.secret
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                style: {
                    marginTop: "1rem"
                },
                onClick: function() {
                    d("verify");
                },
                children: "Continue"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
        ]
    } : {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                backFn: function() {
                    "verify" === c ? d("enroll") : a();
                },
                onClose: e
            }, "header"),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                style: {
                    marginBottom: "1.5rem"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$DevicePhoneMobileIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b8"], {
                children: "Enter enrollment code"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b9"], {
                children: "To continue, enter the 6-digit code generated from your authenticator app"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(rs, {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Is, {
                    onChange: async function(e) {
                        try {
                            if (!e) return;
                            await o({
                                mfaCode: e
                            });
                        } catch (e) {
                            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b6"])(e)) throw Error("You have exceeded the maximum number of attempts. Please close this window and try again in 10 seconds.");
                            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aq"])(e)) throw Error("The code you entered is not valid");
                            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ar"])(e)) throw Error("You have exceeded the time limit for code entry. Please try again in 30 seconds.");
                            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b7"])(e) ? Error("Verification canceled") : Error("Unknown error");
                        }
                    },
                    errorReasonOverride: s === null || s === void 0 ? void 0 : s.message
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
        ]
    });
}, Tc = {
    component: ()=>{
        let { user: e, enrollInMfa: a, ready: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), [o, c] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), { unenrollWithSms: d, unenrollWithTotp: u, unenrollWithPasskey: h, submitEnrollmentWithTotp: p, initEnrollmentWithPasskey: m, submitEnrollmentWithPasskey: w, initEnrollmentWithTotp: y } = oc(), { data: g, onUserCloseViaDialogOrKeybindRef: f } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), v = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { closePrivyModal: C } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { promptMfa: k } = Ns(), [A, b] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [T, _] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), [E, I] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), S = ()=>{
            C({
                shouldCallAuthOnSuccess: !0
            }), a(!1), setTimeout(()=>{
                c(null), _(null);
            }, 500);
        }, [U, P] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [W, x] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
        f.current = S;
        var _e_linkedAccounts_filter_map;
        let N = e === null || e === void 0 ? void 0 : e.mfaMethods.includes("sms"), R = !!(e === null || e === void 0 ? void 0 : e.phone), O = e === null || e === void 0 ? void 0 : e.mfaMethods.includes("totp"), M = e === null || e === void 0 ? void 0 : e.mfaMethods.includes("passkey"), F = N || O || M, L = (_e_linkedAccounts_filter_map = e === null || e === void 0 ? void 0 : e.linkedAccounts.filter((e)=>"passkey" === e.type).map((e)=>e.credentialId)) !== null && _e_linkedAccounts_filter_map !== void 0 ? _e_linkedAccounts_filter_map : [];
        function D() {
            c(null), _(null);
        }
        async function q() {
            let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : L;
            P(!0);
            try {
                var _g_mfaEnrollmentFlow, _g_mfaEnrollmentFlow1;
                return await m(), await w({
                    credentialIds: e
                }, {
                    removeForLogin: g === null || g === void 0 ? void 0 : (_g_mfaEnrollmentFlow = g.mfaEnrollmentFlow) === null || _g_mfaEnrollmentFlow === void 0 ? void 0 : _g_mfaEnrollmentFlow.shouldUnlinkOnUnenrollMfa
                }), g === null || g === void 0 ? void 0 : (_g_mfaEnrollmentFlow1 = g.mfaEnrollmentFlow) === null || _g_mfaEnrollmentFlow1 === void 0 ? void 0 : _g_mfaEnrollmentFlow1.onSuccess(), S();
            } catch (e) {
                x(e);
            } finally{
                P(!1);
            }
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            F && b(!0);
        }, [
            F
        ]), !i || !e || !v /*#__PURE__*/ ) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                    onClose: S
                }, "header"),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Qo, {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(sc, {})
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(rs, {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["au"], {})
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
            ]
        });
        if ("sms" === o) /*#__PURE__*/ return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                    backFn: D,
                    onClose: S
                }, "header"),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                    style: {
                        marginBottom: "1.5rem"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$QuestionMarkCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                    children: "Remove SMS verification?"
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ts, {
                    children: [
                        "MFA adds an extra layer of security to your ",
                        v === null || v === void 0 ? void 0 : v.name,
                        " account. Make sure you have other methods to secure your account."
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(os, {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                        $warn: !0,
                        onClick: async function() {
                            c(null);
                            try {
                                await d();
                            } catch (e) {
                                c(null);
                            }
                        },
                        children: "Remove"
                    })
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
            ]
        });
        if ("totp" === o) /*#__PURE__*/ return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                    backFn: D,
                    onClose: S
                }, "header"),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                    style: {
                        marginBottom: "1.5rem"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$QuestionMarkCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                    children: "Remove authenticator app verification?"
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ts, {
                    children: [
                        "MFA adds an extra layer of security to your ",
                        v === null || v === void 0 ? void 0 : v.name,
                        " account. Make sure you have other methods to secure your account."
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(os, {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                        $warn: !0,
                        onClick: async function() {
                            c(null);
                            try {
                                await u();
                            } catch (e) {
                                c(null);
                            }
                        },
                        children: "Remove"
                    })
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
            ]
        });
        if ("passkey" === o) {
            var _g_mfaEnrollmentFlow;
            var _g_mfaEnrollmentFlow_shouldUnlinkOnUnenrollMfa;
            let e = (_g_mfaEnrollmentFlow_shouldUnlinkOnUnenrollMfa = g === null || g === void 0 ? void 0 : (_g_mfaEnrollmentFlow = g.mfaEnrollmentFlow) === null || _g_mfaEnrollmentFlow === void 0 ? void 0 : _g_mfaEnrollmentFlow.shouldUnlinkOnUnenrollMfa) !== null && _g_mfaEnrollmentFlow_shouldUnlinkOnUnenrollMfa !== void 0 ? _g_mfaEnrollmentFlow_shouldUnlinkOnUnenrollMfa : !0; /*#__PURE__*/ 
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                        backFn: D,
                        onClose: S
                    }, "header"),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                        style: {
                            marginBottom: "1.5rem"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$QuestionMarkCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                        children: "Are you sure you want to remove this passkey?"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ts, {
                        children: e ? "Removing your passkey will remove as both a verification method and a login method." : "Removing your passkey will remove as a verification method."
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(os, {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                            $warn: !0,
                            onClick: async function() {
                                c(null);
                                try {
                                    var _g_mfaEnrollmentFlow;
                                    await h({
                                        removeForLogin: g === null || g === void 0 ? void 0 : (_g_mfaEnrollmentFlow = g.mfaEnrollmentFlow) === null || _g_mfaEnrollmentFlow === void 0 ? void 0 : _g_mfaEnrollmentFlow.shouldUnlinkOnUnenrollMfa
                                    });
                                } catch (e) {
                                    c(null);
                                }
                            },
                            children: "Remove"
                        })
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
                ]
            });
        }
        if (0 === g.mfaEnrollmentFlow.mfaMethods.length && !F) /*#__PURE__*/ return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                    onClose: S
                }, "header"),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                    style: {
                        marginBottom: "1.5rem"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ShieldCheckIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                    children: "Add more security"
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ts, {
                    children: [
                        v === null || v === void 0 ? void 0 : v.name,
                        " does not have any verification methods enabled."
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(os, {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                        onClick: S,
                        children: "Close"
                    })
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
            ]
        });
        let z = !F && !A;
        return z ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                    onClose: S
                }, "header"),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                    style: {
                        marginBottom: "1.5rem"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ShieldCheckIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                    children: "Transaction Protection"
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ts, {
                    children: "Set up transaction protection to add an extra layer of security to your account"
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ns, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(is, {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(as, {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$solid$2f$esm$2f$CheckBadgeIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                                }),
                                "Enable 2-Step verification for your ",
                                v === null || v === void 0 ? void 0 : v.name,
                                " wallet."
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(is, {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(as, {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$solid$2f$esm$2f$IdentificationIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                                }),
                                "You'll be prompted to authenticate to complete transactions."
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(os, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                            onClick: ()=>b(!0),
                            children: "Continue"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ao"], {
                            onClick: S,
                            children: "Not now"
                        })
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
            ]
        }) : "sms" === T ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(kc, {
            appName: (v === null || v === void 0 ? void 0 : v.name) || "Privy",
            onComplete: S,
            onReset: D,
            onClose: S
        }) : "totp" === T && E ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(bc, {
            onClose: S,
            onReset: D,
            submitEnrollmentWithTotp: (param)=>{
                let { mfaCode: e } = param;
                return async function(e) {
                    try {
                        var _g_mfaEnrollmentFlow;
                        return x(void 0), await p({
                            mfaCode: e
                        }), g === null || g === void 0 ? void 0 : (_g_mfaEnrollmentFlow = g.mfaEnrollmentFlow) === null || _g_mfaEnrollmentFlow === void 0 ? void 0 : _g_mfaEnrollmentFlow.onSuccess(), S();
                    } catch (e) {
                        x(e);
                    } finally{
                        c(null);
                    }
                }(e);
            },
            totpInfo: {
                ...E,
                appName: (v === null || v === void 0 ? void 0 : v.name) || "Privy"
            }
        }) : "passkey" === T ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(pc, {
            onReset: D,
            onClose: S,
            submitEnrollmentWithPasskey: q
        }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(cc, {
            showIntro: z,
            userMfaMethods: e.mfaMethods,
            appMfaMethods: v.mfa.methods,
            userHasAuthSms: R,
            onBackToIntro: function() {
                b(!1);
            },
            handleSelectMethod: async function(e) {
                try {
                    await k();
                } catch (e) {
                    return void x(e);
                }
                return "totp" === e ? (_(e), I(null), void y().then((e)=>{
                    I(e);
                }).catch(()=>{
                    I(null), D();
                })) : "passkey" === e && 1 === L.length ? await q() : void _(e);
            },
            isTotpLoading: "totp" === T && !E,
            isPasskeyLoading: U,
            error: W,
            onClose: S,
            setRemovingMfaMethod: async (e)=>{
                try {
                    await k();
                } catch (e) {
                    return void x(e);
                }
                c(e);
            }
        });
    }
}, _c = (param)=>{
    let { providerName: e, ProviderLogo: r, success: n, errorMessage: a, onRetry: i } = param;
    let o = n ? "Successfully connected with ".concat(e) : a ? a.message : "Verifying connection to ".concat(e); /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], {
        title: o,
        subtitle: n ? "You're good to go!" : a ? a.detail : "Just a few moments more",
        icon: r,
        iconVariant: "loading",
        iconLoadingStatus: {
            success: n,
            fail: !!a
        },
        secondaryCta: (a === null || a === void 0 ? void 0 : a.retryable) && i ? {
            label: "Retry",
            onClick: i
        } : void 0,
        watermark: !0
    });
}, Ec = {
    component: ()=>{
        var _u;
        let { authenticated: e, logout: r, ready: n, user: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { setModalData: i, navigate: o, resetNavigation: c } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { getAuthMeta: u, initLoginWithOAuth: h, loginWithOAuth: p, updateWallets: m, setReadyToTrue: w, closePrivyModal: y, createAnalyticsEvent: g } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), [f, v] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [C, k] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(void 0), A = ((_u = u()) === null || _u === void 0 ? void 0 : _u.provider) || "google", { name: b, component: T } = lo(A, d.customOAuthProviders);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            p(A).then(()=>{
                v(!0), w(!0);
            }).catch((e)=>{
                var _e_data_data, _e_data, _e_data_data1, _e_data1, _e_data_data2, _e_data2, _e_data_data_account, _e_data_data3, _e_data3, _u, _e_data_data_otherUser, _e_data_data4, _e_data4, _e_data_data_otherUser1, _e_data_data5, _e_data5;
                if (w(!1), (e === null || e === void 0 ? void 0 : e.privyErrorCode) === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].ALLOWLIST_REJECTED) return k(void 0), c(), void o(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bd"]);
                if ((e === null || e === void 0 ? void 0 : e.privyErrorCode) === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].USER_LIMIT_REACHED) return console.error(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"](e).toString()), k(void 0), c(), void o(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["be"]);
                if ((e === null || e === void 0 ? void 0 : e.privyErrorCode) === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].USER_DOES_NOT_EXIST) return k(void 0), c(), void o(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bf"]);
                if ((e === null || e === void 0 ? void 0 : e.privyErrorCode) === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].ACCOUNT_TRANSFER_REQUIRED && ((_e_data = e.data) === null || _e_data === void 0 ? void 0 : (_e_data_data = _e_data.data) === null || _e_data_data === void 0 ? void 0 : _e_data_data.nonce)) return k(void 0), c(), i({
                    accountTransfer: {
                        nonce: (_e_data1 = e.data) === null || _e_data1 === void 0 ? void 0 : (_e_data_data1 = _e_data1.data) === null || _e_data_data1 === void 0 ? void 0 : _e_data_data1.nonce,
                        account: (_e_data2 = e.data) === null || _e_data2 === void 0 ? void 0 : (_e_data_data2 = _e_data2.data) === null || _e_data_data2 === void 0 ? void 0 : _e_data_data2.subject,
                        displayName: (_e_data3 = e.data) === null || _e_data3 === void 0 ? void 0 : (_e_data_data3 = _e_data3.data) === null || _e_data_data3 === void 0 ? void 0 : (_e_data_data_account = _e_data_data3.account) === null || _e_data_data_account === void 0 ? void 0 : _e_data_data_account.displayName,
                        linkMethod: (_u = u()) === null || _u === void 0 ? void 0 : _u.provider,
                        embeddedWalletAddress: (_e_data4 = e.data) === null || _e_data4 === void 0 ? void 0 : (_e_data_data4 = _e_data4.data) === null || _e_data_data4 === void 0 ? void 0 : (_e_data_data_otherUser = _e_data_data4.otherUser) === null || _e_data_data_otherUser === void 0 ? void 0 : _e_data_data_otherUser.embeddedWalletAddress,
                        oAuthUserInfo: (_e_data5 = e.data) === null || _e_data5 === void 0 ? void 0 : (_e_data_data5 = _e_data5.data) === null || _e_data_data5 === void 0 ? void 0 : (_e_data_data_otherUser1 = _e_data_data5.otherUser) === null || _e_data_data_otherUser1 === void 0 ? void 0 : _e_data_data_otherUser1.oAuthUserInfo
                    }
                }), void o(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aT"]);
                let { retryable: t, detail: r } = function(e, t, r) {
                    let n = {
                        detail: "",
                        retryable: !1
                    }, a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["j"])(t);
                    if ((e === null || e === void 0 ? void 0 : e.privyErrorCode) === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].LINKED_TO_ANOTHER_USER && (n.detail = "This account has already been linked to another user."), (e === null || e === void 0 ? void 0 : e.privyErrorCode) === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].INVALID_CREDENTIALS && (n.retryable = !0, n.detail = "Something went wrong. Try again."), e.privyErrorCode === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].OAUTH_USER_DENIED && (n.detail = "Retry and check ".concat(a, " to finish connecting your account."), n.retryable = !0), (e === null || e === void 0 ? void 0 : e.privyErrorCode) === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].TOO_MANY_REQUESTS && (n.detail = "Too many requests. Please wait before trying again."), (e === null || e === void 0 ? void 0 : e.privyErrorCode) === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].TOO_MANY_REQUESTS && e.message.includes("provider rate limit")) {
                        let e = lo(t, r).name;
                        n.detail = "Request limit reached for ".concat(e, ". Please wait a moment and try again.");
                    }
                    if ((e === null || e === void 0 ? void 0 : e.privyErrorCode) === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].OAUTH_ACCOUNT_SUSPENDED) {
                        let e = lo(t, r).name;
                        n.detail = "Your ".concat(e, " account is suspended. Please try another login method.");
                    }
                    return (e === null || e === void 0 ? void 0 : e.privyErrorCode) === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CANNOT_LINK_MORE_OF_TYPE && (n.detail = "You cannot authorize more than one account for this user."), (e === null || e === void 0 ? void 0 : e.privyErrorCode) === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].OAUTH_UNEXPECTED && t.startsWith("privy:") && (n.detail = "Something went wrong. Please try again."), n;
                }(e, A, d.customOAuthProviders);
                k({
                    retryable: t,
                    detail: r,
                    message: "Authentication failed"
                });
            }).finally(()=>{
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bg"])();
            });
        }, [
            b,
            A
        ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            if (n && e && f && a) {
                if ((d === null || d === void 0 ? void 0 : d.legal.requireUsersAcceptTerms) && !a.hasAcceptedTerms) {
                    let e = setTimeout(()=>{
                        o(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aP"]);
                    }, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aQ"]);
                    return ()=>clearTimeout(e);
                }
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aR"])(a, d.embeddedWallets)) {
                    let e = setTimeout(()=>{
                        i({
                            createWallet: {
                                onSuccess: ()=>{},
                                onFailure: (e)=>{
                                    console.error(e), g({
                                        eventName: "embedded_wallet_creation_failure_logout",
                                        payload: {
                                            error: e,
                                            provider: A,
                                            screen: "OAuthStatusScreen"
                                        }
                                    }), r();
                                },
                                callAuthOnSuccessOnClose: !0
                            }
                        }), o(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aS"]);
                    }, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aQ"]);
                    return ()=>clearTimeout(e);
                }
                {
                    let e = setTimeout(()=>y({
                            shouldCallAuthOnSuccess: !0,
                            isSuccess: !0
                        }), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aQ"]);
                    return m(), ()=>clearTimeout(e);
                }
            }
        }, [
            n,
            e,
            f,
            a
        ]), /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(_c, {
            providerName: b,
            ProviderLogo: T,
            success: f,
            errorMessage: C,
            onRetry: (C === null || C === void 0 ? void 0 : C.retryable) ? ()=>{
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bg"])(), h(A), k(void 0);
            } : void 0
        });
    }
}, Ic = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])((e, a)=>{
    let [i, o] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(""), [s, c] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(""), [d, u] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), { authenticated: h, user: p } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { initUpdateEmail: m } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { navigate: w, setModalData: y, currentScreen: g } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), { enabled: f, token: v } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), C = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), k = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bh"])(i) && (C.disablePlusEmails && i.includes("+") ? (s || c("Please enter a valid email address without a '+'."), !1) : (s && c(""), !0)), A = d || !k, b = ()=>{
        !f || v || h ? (async (e)=>{
            if (!(p === null || p === void 0 ? void 0 : p.email)) throw Error("User is required to have an email address to update it.");
            u(!0);
            try {
                await m({
                    oldAddress: p.email.address,
                    newAddress: i,
                    captchaToken: e
                }), w(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b1"]);
            } catch (e) {
                y({
                    errorModalData: {
                        error: e,
                        previousScreen: g || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b3"]
                    }
                });
            }
            u(!1);
        })(v) : (y({
            captchaModalData: {
                callback: (e)=>{
                    if (!(p === null || p === void 0 ? void 0 : p.email)) throw Error("User is required to have an email address to update it.");
                    return m({
                        oldAddress: p.email.address,
                        newAddress: i,
                        captchaToken: e
                    });
                },
                userIntentRequired: !1,
                onSuccessNavigateTo: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b1"],
                onErrorNavigateTo: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b2"]
            }
        }), w(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bm"]));
    }; /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(Sc, {
                children: [
                    s && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bi"], {
                        style: {
                            marginTop: "0.25rem",
                            textAlign: "left"
                        },
                        children: s
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(Uc, {
                        $error: !!s,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ad"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {})
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])("input", {
                                ref: a,
                                id: "email-input",
                                type: "email",
                                placeholder: "your@email.com",
                                onChange: (e)=>o(e.target.value),
                                onKeyUp: (e)=>{
                                    "Enter" === e.key && b();
                                },
                                value: i,
                                autoComplete: "email"
                            }),
                            e.stacked ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bj"], {
                                isSubmitting: d,
                                onClick: b,
                                disabled: A,
                                children: "Submit"
                            })
                        ]
                    })
                ]
            }),
            e.stacked ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                loadingText: null,
                loading: d,
                disabled: A,
                onClick: b,
                style: {
                    width: "100%"
                },
                children: "Submit"
            }) : null
        ]
    });
});
let Sc = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bk"], Uc = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bl"];
const Pc = (param)=>{
    let { title: e = "Update your email", subtitle: r = "Add the email address you'd like to use going forward. We'll send you a confirmation code" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], {
        title: e,
        subtitle: r,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$EnvelopeIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        watermark: !0,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a_"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Ic, {
                stacked: !0
            })
        })
    });
}, Wc = {
    component: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Pc, {})
}, xc = (param)=>{
    let { title: e = "Update your phone number", subtitle: r = "Add the phone number you'd like to use going forward. We'll send you a confirmation code", onSubmit: n, isSubmitting: a = !1 } = param;
    let [i, o] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null); /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ab"], {
        title: e,
        subtitle: r,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$PhoneIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        primaryCta: {
            label: a ? "Submitting" : "Update",
            onClick: async ()=>{
                (i === null || i === void 0 ? void 0 : i.qualifiedPhoneNumber) && await n(i);
            },
            disabled: !(i === null || i === void 0 ? void 0 : i.isValid) || a
        },
        watermark: !0,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b0"], {
            onChange: (e)=>{
                o(e);
            },
            onSubmit: async ()=>{},
            noIncludeSubmitButton: !0,
            hideRecent: !0
        })
    });
}, Nc = {
    component: ()=>{
        let { currentScreen: e, data: r, navigate: n, setModalData: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), { user: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { initUpdatePhone: o } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), [s, c] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1); /*#__PURE__*/ 
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(xc, {
            onSubmit: async (t)=>{
                c(!0);
                try {
                    var _i_phone, _i_phone1;
                    if (!(i === null || i === void 0 ? void 0 : (_i_phone = i.phone) === null || _i_phone === void 0 ? void 0 : _i_phone.number)) throw Error("User is required to have an phone number to update it.");
                    await o(i === null || i === void 0 ? void 0 : (_i_phone1 = i.phone) === null || _i_phone1 === void 0 ? void 0 : _i_phone1.number, t.qualifiedPhoneNumber), n(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b1"]);
                } catch (t) {
                    var _r_errorModalData;
                    a({
                        errorModalData: {
                            error: t,
                            previousScreen: (r === null || r === void 0 ? void 0 : (_r_errorModalData = r.errorModalData) === null || _r_errorModalData === void 0 ? void 0 : _r_errorModalData.previousScreen) || e || nc
                        }
                    }), n(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b2"]);
                } finally{
                    c(!1);
                }
            },
            isSubmitting: s
        });
    }
};
function Rc(param) {
    let { subscribe: e, getExternalJwt: t, enabled: r = !0, onAuthenticated: n, onUnauthenticated: a, onError: i } = param;
    let { client: o, onCustomAuthAuthenticated: c } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { logout: d, authenticated: h, ready: p } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    if (!o) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("`useSyncJwtBasedAuthState` must be used within a `PrivyProvider`");
    let [m, w] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        status: "initial"
    }), y = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(), g = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(!1), f = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(t);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        f.current = t;
    }, [
        t
    ]);
    let v = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(n);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        v.current = n;
    }, [
        n
    ]);
    let C = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(a);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        C.current = a;
    }, [
        a
    ]);
    let k = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(i);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        k.current = i;
    }, [
        i
    ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!r || !p) return;
        let t = async ()=>{
            if (!g.current) {
                g.current = !0;
                try {
                    var _C_current, _v_current;
                    w({
                        status: "loading"
                    });
                    let e = await f.current();
                    if (void 0 !== y.current && y.current === e) return void w({
                        status: "done"
                    });
                    if (!e) return h && (await d(), (_C_current = C.current) === null || _C_current === void 0 ? void 0 : _C_current.call(C)), y.current = e, void w({
                        status: "done"
                    });
                    o.startAuthFlow(new Lo(e));
                    let { user: t, isNewUser: r = !1 } = await o.authenticate();
                    if (!t) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Failed to sync with custom auth provider");
                    (_v_current = v.current) === null || _v_current === void 0 ? void 0 : _v_current.call(v, {
                        user: t,
                        isNewUser: r
                    }), c(t, r), y.current = e, w({
                        status: "done"
                    });
                } catch (e) {
                    var _C_current1, _k_current;
                    if (console.warn(e), await d().catch(()=>{}), (_C_current1 = C.current) === null || _C_current1 === void 0 ? void 0 : _C_current1.call(C), e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["G"] && e.privyErrorCode === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].LINKED_TO_ANOTHER_USER) return w({
                        status: "initial"
                    }), void setTimeout(()=>{
                        t();
                    }, 0);
                    (_k_current = k.current) === null || _k_current === void 0 ? void 0 : _k_current.call(k, e), w({
                        status: "error",
                        error: e
                    });
                } finally{
                    g.current = !1;
                }
            }
        };
        return t(), e(t);
    }, [
        e,
        o,
        c,
        h,
        d,
        r,
        p
    ]), r ? {
        state: m
    } : {
        state: {
            status: "not-enabled"
        }
    };
}
let Oc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])(()=>({
        jwtAuthFlowState: {
            status: "not-enabled"
        }
    }));
function Mc(param) {
    let { customAuth: e } = param;
    let { jwtAuthFlowState: t } = function(param) {
        let { customAuth: e } = param;
        var _e_getCustomAccessToken;
        let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aA"])(), r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(), n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])((e)=>(r.current = e, ()=>{
                r.current = void 0;
            }), []), a = (_e_getCustomAccessToken = e === null || e === void 0 ? void 0 : e.getCustomAccessToken) !== null && _e_getCustomAccessToken !== void 0 ? _e_getCustomAccessToken : ()=>Promise.resolve(void 0), { state: i } = Rc({
            enabled: !0 === (e === null || e === void 0 ? void 0 : e.enabled),
            subscribe: n,
            getExternalJwt: a,
            onAuthenticated: (param)=>{
                let { user: e, isNewUser: r } = param;
                t("login", "onComplete", {
                    user: e,
                    isNewUser: r,
                    wasAlreadyAuthenticated: !1,
                    loginMethod: "custom",
                    loginAccount: null
                }), t("customAuth", "onAuthenticated", {
                    user: e
                });
            },
            onUnauthenticated: ()=>{
                t("customAuth", "onUnauthenticated");
            },
            onError: (e)=>{
                t("login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR);
            }
        });
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
            (async ()=>{
                var _r_current;
                e && !e.isLoading && ((_r_current = r.current) === null || _r_current === void 0 ? void 0 : _r_current.call(r));
            })();
        }, [
            e === null || e === void 0 ? void 0 : e.enabled,
            e === null || e === void 0 ? void 0 : e.getCustomAccessToken,
            e === null || e === void 0 ? void 0 : e.isLoading
        ]), {
            jwtAuthFlowState: i
        };
    }({
        customAuth: e
    });
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        Oc.setState({
            jwtAuthFlowState: t
        });
    }, [
        t
    ]), null;
}
const Fc = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(!1);
let Lc, Dc, qc, zc, Bc, jc;
function Hc() {
    return Lc ? Lc.getCustomerAccessToken() : Promise.resolve(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Y"]) || null);
}
async function Vc() {
    return Lc ? Lc.getAccessToken() : Promise.resolve(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Z"]) || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Y"]) || null);
}
const $c = (e, t)=>Dc(e, t), Kc = (e, t)=>qc(e, t), Gc = (e, t)=>zc(e, t), Yc = (e, t)=>Bc(e, t), Zc = (e)=>jc(e), Jc = (param)=>{
    let { config: e, ...r } = param;
    var n;
    if ((()=>{
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(Fc)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Multiple PrivyProvider instances found", "Found multiple instances of PrivyProvider, ensure there is only one mounted in your application tree.");
    })(), "undefined" != typeof window && 0 > [
        "localhost",
        "127.0.0.1"
    ].indexOf(window.location.hostname) && "https:" !== window.location.protocol && "chrome-extension:" !== window.location.protocol) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Embedded wallet is only available over HTTPS");
    if ("string" != typeof (n = r.appId) || 25 !== n.length) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Cannot initialize the Privy provider with an invalid Privy app ID");
    Lc || (Lc = new Yo({
        appId: r.appId,
        appClientId: r.clientId,
        apiUrl: r.apiUrl
    }));
    let a = Object.assign({}, e), i = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$client$2f$Privy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
            appId: r.appId,
            clientId: r.clientId,
            storage: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"],
            baseUrl: r.apiUrl,
            sdkVersion: "react-auth:3.3.0"
        }), []); /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bn"], {
        client: i,
        legacyClient: Lc,
        appClientId: r.clientId,
        clientConfig: a,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bo"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Xc, {
                ...r,
                client: Lc,
                privy: i
            })
        })
    });
};
let Xc = (e)=>{
    var _n_connectors;
    let n = e.client, i = e.privy, c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bp"])();
    dl();
    let [d, h] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), m = Os((e)=>e.inProgressMfaFlow), [w, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [g, f] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [v, b] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), [E, I] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]), [S, P] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(void 0), [W, x] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [N, R] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), [M, L] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [D, q] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        status: "disconnected",
        connectedWallet: null,
        connectError: null,
        connector: null,
        connectRetry: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"]
    }), [z, B] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        status: "initial"
    }), [j, H] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        status: "initial"
    }), [V, K] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        status: "initial"
    }), [Y, Z] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        status: "initial"
    }), [J, X] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        status: "initial"
    }), [Q, ee] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        status: "initial"
    }), [te, re] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), ne = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), ae = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["az"])(), [oe, se] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({}), [le, ce] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), de = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), [ue, he] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [pe, me] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), we = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), ye = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), ge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bq"]), [fe, ve] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1);
    n.onStoreCustomerAccessToken = (e)=>{
        e && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "accessToken", "onAccessTokenGranted", {
            accessToken: e
        });
    }, n.onDeleteCustomerAccessToken = ()=>{
        b(null), f(!1), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "accessToken", "onAccessTokenRemoved");
    };
    let Ce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), ke = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), Ae = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(!1), be = (param)=>{
        let { showWalletUIs: e } = param;
        return Ae.current ? Ae.current : void 0 !== e ? !e : !ne.embeddedWallets.showWalletUIs;
    }, Te = (e)=>{
        R(e), setTimeout(()=>{
            h(!0);
        }, 15);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        var _n_connectors, _n_connectors1, _n_connectors2;
        if (!v) return void ((_n_connectors = n.connectors) === null || _n_connectors === void 0 ? void 0 : _n_connectors.removeEmbeddedWalletConnectors());
        let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"])(v), r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"])(v), a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"])(v);
        t && r.length || ((_n_connectors1 = n.connectors) === null || _n_connectors1 === void 0 ? void 0 : _n_connectors1.removeEmbeddedWalletConnectors()), a.length || ((_n_connectors2 = n.connectors) === null || _n_connectors2 === void 0 ? void 0 : _n_connectors2.removeImportedWalletConnectors()), n.connectors ? te ? (t && n.connectors.addEmbeddedWalletConnectors({
            walletProxy: te,
            user: v,
            embeddedWallets: r,
            defaultChain: ne.defaultChain,
            appId: e.appId,
            privyClient: i
        }), a.forEach((t)=>{
            var _n_connectors;
            return (_n_connectors = n.connectors) === null || _n_connectors === void 0 ? void 0 : _n_connectors.addImportedWalletConnector(te, t.address, ne.defaultChain, e.appId);
        })) : console.debug("Failed to add embedded wallet connector: Wallet proxy not initialized") : console.debug("Failed to add embedded wallet connector: Client connectors not initialized");
    }, [
        te,
        v
    ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        var _de_current;
        te && ((_de_current = de.current) === null || _de_current === void 0 ? void 0 : _de_current.call(de, te));
    }, [
        te
    ]);
    let _e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])((e, t)=>{
        b(e), x(t), f(!0), me(!0);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        pe && te && v && (async ()=>{
            let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bs"])(v, ne.embeddedWallets.ethereum.createOnLogin), t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bt"])(v, ne.embeddedWallets.solana.createOnLogin), r = await Vc();
            if (r) {
                var _Ua;
                if (e && t) {
                    let e = await te.create({
                        accessToken: r
                    });
                    return await te.createSolana({
                        accessToken: r,
                        ethereumAddress: e === null || e === void 0 ? void 0 : e.address
                    }), void me(!1);
                }
                if (t) return await te.createSolana({
                    accessToken: r,
                    ethereumAddress: (_Ua = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"])(v)) === null || _Ua === void 0 ? void 0 : _Ua.address
                }), await je.refreshSessionAndUser(), void me(!1);
                if (e) return await te.create({
                    accessToken: r
                }), void me(!1);
            }
        })().catch(console.error);
    }, [
        pe && te && v
    ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (ne.externalWallets.solana.connectors) return ne.externalWallets.solana.connectors.onMount(), ()=>{
            var _ne_externalWallets_solana_connectors;
            return (_ne_externalWallets_solana_connectors = ne.externalWallets.solana.connectors) === null || _ne_externalWallets_solana_connectors === void 0 ? void 0 : _ne_externalWallets_solana_connectors.onUnmount();
        };
    }, [
        ne.externalWallets.solana.connectors
    ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        !w && ae && async function() {
            var _n_connectors, _n_connectors1, _ne_customAuth;
            let e, t = Ee(), r = Ie(), i = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$mipd$2f$dist$2f$esm$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createStore"])();
            var _ne_name;
            n.initializeConnectorManager({
                walletConnectCloudProjectId: ne.walletConnectCloudProjectId,
                rpcConfig: ne.rpcConfig,
                chains: ne.chains,
                defaultChain: ne.defaultChain,
                store: i,
                walletList: ne.appearance.walletList,
                shouldEnforceDefaultChainOnConnect: ne.shouldEnforceDefaultChainOnConnect,
                externalWalletConfig: ne.externalWallets,
                appName: (_ne_name = ne.name) !== null && _ne_name !== void 0 ? _ne_name : "Privy",
                walletChainType: ne.appearance.walletChainType,
                setBaseAccountSdk: P
            }), (_n_connectors = n.connectors) === null || _n_connectors === void 0 ? void 0 : _n_connectors.on("connectorInitialized", ()=>{
                e && clearTimeout(e);
                let t = n.connectors.walletConnectors.length, r = n.connectors.walletConnectors.reduce((e, t)=>e + (t.initialized ? 1 : 0), 0);
                r === t ? ve(!0) : e = setTimeout(()=>{
                    console.debug({
                        message: "Unable to initialize all expected connectors before timeout",
                        initialized: r,
                        expected: t
                    }), ve(!0);
                }, 1500);
            }), (_n_connectors1 = n.connectors) === null || _n_connectors1 === void 0 ? void 0 : _n_connectors1.initialize().then(()=>{
                xe();
            });
            let o = await n.getAuthenticatedUser(), s = !!o;
            ne.legal.requireUsersAcceptTerms && o && !o.hasAcceptedTerms ? (await n.logout(), je.setReadyToTrue(!0), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "logout", "onSuccess")) : (((_ne_customAuth = ne.customAuth) === null || _ne_customAuth === void 0 ? void 0 : _ne_customAuth.enabled) || (f(!!o), o && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onComplete", {
                user: o,
                isNewUser: !1,
                wasAlreadyAuthenticated: !0,
                loginMethod: null,
                loginAccount: null
            }), b(o)), t ? ke.current = s ? "link" : "login" : r && !s ? (ke.current = "login", se({
                telegramAuthModalData: {
                    seamlessAuth: !0
                }
            }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bL"])) : je.setReadyToTrue(!!o));
        }();
    }, [
        n,
        le,
        w,
        ae
    ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (w) {
            if (!v || !v.linkedAccounts.find((e)=>"wallet" === e.type && "privy" === e.walletClientType)) return void he(!!te);
            if ([
                ...E
            ].some((e)=>"privy" === e.walletClientType)) return void he(!0);
            he(!!te);
        }
    }, [
        w,
        v,
        E,
        te
    ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        var _n_connectors;
        (_n_connectors = n.connectors) === null || _n_connectors === void 0 ? void 0 : _n_connectors.setWalletList(ne.appearance.walletList);
    }, [
        ne.appearance.walletList.join()
    ]);
    let Ee = ()=>{
        let e = co();
        return e.inProgress && e.popupFlow ? window.opener.location.origin !== window.location.origin ? void window.opener.postMessage({
            type: "PRIVY_OAUTH_ERROR",
            error: "Origins between parent and child windows do not match."
        }) : "error" === e.authorizationCode ? void window.opener.postMessage({
            type: "PRIVY_OAUTH_ERROR",
            error: "Something went wrong. Try again."
        }) : void window.opener.postMessage({
            type: "PRIVY_OAUTH_RESPONSE",
            stateCode: e.stateCode,
            authorizationCode: e.authorizationCode
        }) : (e.inProgress && function(e) {
            return e.startsWith("privy:");
        }(e.provider) && !e.popupFlow && (new BroadcastChannel(ul).postMessage({
            type: "PRIVY_OAUTH_RESPONSE",
            stateCode: e.stateCode,
            authorizationCode: e.authorizationCode
        }), window.close()), !!e.inProgress && !!e.withPrivyUi && (n.startAuthFlow(new ao({
            ...e,
            customOAuthRedirectUrl: ne.customOAuthRedirectUrl
        })), Te(Ec), !0));
    }, Ie = ()=>{
        var _ne_loginConfig_telegramAuthConfiguration;
        let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bM"])();
        if (!e || !ne.loginMethods.telegram || !((_ne_loginConfig_telegramAuthConfiguration = ne.loginConfig.telegramAuthConfiguration) === null || _ne_loginConfig_telegramAuthConfiguration === void 0 ? void 0 : _ne_loginConfig_telegramAuthConfiguration.seamlessAuthEnabled)) return;
        let t = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bu"];
        return n.startAuthFlow(t), "login-url" === e.flowType && (t.meta.telegramWebAppData = void 0, t.meta.telegramAuthResult = e.authData), "web-app" === e.flowType && (t.meta.telegramAuthResult = void 0, t.meta.telegramWebAppData = e.authData), !0;
    }, Se = async (e, t, r, a)=>{
        var _n_connectors;
        if ("solana_adapter" !== e) Ue(await ((_n_connectors = n.connectors) === null || _n_connectors === void 0 ? void 0 : _n_connectors.createEthereumWalletConnector({
            connectorType: e,
            walletClientType: t
        })) || null, t, r, a);
        else {
            var _n_connectors1;
            let e = (_n_connectors1 = n.connectors) === null || _n_connectors1 === void 0 ? void 0 : _n_connectors1.findSolanaWalletConnector(t);
            if (!e) return;
            Ue(e, t, r, a);
        }
    };
    async function Ue(e, t, r, n) {
        if (!e) return q({
            status: "disconnected",
            connectedWallet: null,
            connectError: new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"]("Unable to connect to wallet."),
            connector: null,
            connectRetry: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"]
        }), n === null || n === void 0 ? void 0 : n(null, r);
        q({
            status: "disconnected",
            connectedWallet: null,
            connectError: null,
            connector: e,
            connectRetry: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"]
        }), e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["W"] && t && await e.resetConnection(t), q({
            connector: e,
            status: "connecting",
            connectedWallet: null,
            connectError: null,
            connectRetry: ()=>Ue(e, t, r, n)
        });
        try {
            let t = await e.connect({
                showPrompt: !0
            });
            if ((!t || (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bB"])(t)) && ne.shouldEnforceDefaultChainOnConnect && !ne.chains.find((e)=>e.id === Number(t === null || t === void 0 ? void 0 : t.chainId.replace("eip155:", ""))) && ("wallet_connect_v2" !== (t === null || t === void 0 ? void 0 : t.connectorType) || "metamask" !== (t === null || t === void 0 ? void 0 : t.walletClientType))) {
                q((t)=>({
                        ...t,
                        connector: e,
                        status: "switching_to_supported_chain",
                        connectedWallet: null,
                        connectError: null,
                        connectRetry: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"]
                    }));
                try {
                    await (t === null || t === void 0 ? void 0 : t.switchChain(ne.defaultChain.id)), t && (t.chainId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bN"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$encoding$2f$toHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHex"])(ne.defaultChain.id)));
                } catch (e) {
                    console.warn("Unable to switch to default chain: ".concat(ne.defaultChain.id));
                }
            }
            return q((e)=>({
                    ...e,
                    status: "connected",
                    connectedWallet: t,
                    connectError: null,
                    connectRetry: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"]
                })), t && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "connectWallet", "onSuccess", {
                wallet: t
            }), n === null || n === void 0 ? void 0 : n(t, r);
        } catch (e) {
            return e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"] ? (console.warn(e.cause ? e.cause : e.message), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "connectWallet", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].GENERIC_CONNECT_WALLET_ERROR)) : (console.warn(e), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "connectWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_CONNECT_WALLET_ERROR)), q((t)=>({
                    ...t,
                    status: "disconnected",
                    connectedWallet: null,
                    connectError: e
                })), n === null || n === void 0 ? void 0 : n(null, r);
        }
    }
    let Pe = async (e, t, r)=>{
        if (null === e || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bB"])(e)) return;
        let a = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["X"](n, e, t, r);
        n.startAuthFlow(a);
    }, We = async function(e, t, r) {
        let a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "plain";
        let i = c(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bO"]);
        if ("transaction" === a && !i) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("useSolanaLedger plugin hook must be mounted");
        if (null === e || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bP"])(e)) return;
        let o = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bC"](e, n, t, r, a, i);
        n.startAuthFlow(o);
    }, xe = ()=>{
        let e = new URLSearchParams(window.location.search), t = e.get("privy_connector"), r = e.get("privy_wallet_client"), a = "true" === e.get("privy_connect_only");
        if (!t || !r) return;
        let i = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bQ"])({
            connectorType: t,
            walletClientType: r
        });
        if (!i || !i.isInstalled) return Te(ic);
        if (!n.connectors) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Connector not initialized");
        Te(a ? __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bR"] : __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bS"]);
        let o = new URL(window.location.href);
        o.searchParams.delete("privy_connector"), o.searchParams.delete("privy_wallet_client"), o.searchParams.delete("privy_connect_only"), window.history.pushState({}, "", o), Se(t, r, void 0, a ? void 0 : "solana_adapter" === t ? We : Pe);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        w && g && null === v && n.getAuthenticatedUser().then(b);
    }, [
        w,
        g,
        v,
        n
    ]);
    let Ne = (e)=>{
        if (!g) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED, {
            linkMethod: e
        }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated before linking an account.");
    }, Re = (e)=>{
        if (!g || !v) return !1;
        if ("privy" === e.walletClientType) return !0;
        for (let t of v.linkedAccounts)if ("wallet" === t.type && t.address === e.address && "privy" !== t.walletClientType) return !0;
        return !1;
    }, Oe = ()=>{
        I((e)=>{
            var _n_connectors;
            let t = ((_n_connectors = n.connectors) === null || _n_connectors === void 0 ? void 0 : _n_connectors.wallets.filter(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bB"]).map((e)=>({
                    ...e,
                    linked: Re(e),
                    loginOrLink: async ()=>{
                        if (!await e.isConnected()) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Wallet is not connected");
                        if ("embedded" === e.connectorType && "privy" === e.walletClientType) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Cannot link or login with embedded wallet");
                        (async (e)=>{
                            let t;
                            if (!n.connectors) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Connector not initialized");
                            t = "ethereum" === e.type ? n.connectors.findWalletConnector(e.connectorType, e.walletClientType) || null : n.connectors.findSolanaWalletConnector(e.walletClientType) || null, q((r)=>({
                                    ...r,
                                    connector: t,
                                    status: "connected",
                                    connectedWallet: e,
                                    connectError: null,
                                    connectRetry: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"]
                                })), ne.captchaEnabled && !g ? (se({
                                captchaModalData: {
                                    callback: (t)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bB"])(e) ? Pe(e, t) : We(e, t),
                                    userIntentRequired: !1,
                                    onSuccessNavigateTo: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bS"],
                                    onErrorNavigateTo: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b2"]
                                }
                            }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bm"])) : ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bB"])(e) ? await Pe(e) : await We(e), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bS"]));
                        })(e);
                    },
                    fund: async (t)=>{
                        await je.fundWallet(e.address, t);
                    },
                    unlink: async ()=>{
                        if (!g) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User is not authenticated.");
                        if ("embedded" === e.connectorType && "privy" === e.walletClientType) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Cannot unlink an embedded wallet");
                        b(await n.unlinkEthereumWallet(e.address));
                    }
                }))) || [];
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bT"])(e, t) ? e : t;
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        Oe();
    }, [
        v === null || v === void 0 ? void 0 : v.linkedAccounts,
        g,
        w
    ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (w) {
            if (!n.connectors) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Connector not initialized");
            Oe(), n.connectors.on("walletsUpdated", Oe);
        }
    }, [
        w
    ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        var _ne_loginMethodsAndOrder, _ne_loginMethodsAndOrder1;
        var _ne_loginMethodsAndOrder_primary, _ne_loginMethodsAndOrder_overflow;
        [
            ...(_ne_loginMethodsAndOrder_primary = (_ne_loginMethodsAndOrder = ne.loginMethodsAndOrder) === null || _ne_loginMethodsAndOrder === void 0 ? void 0 : _ne_loginMethodsAndOrder.primary) !== null && _ne_loginMethodsAndOrder_primary !== void 0 ? _ne_loginMethodsAndOrder_primary : [],
            ...(_ne_loginMethodsAndOrder_overflow = (_ne_loginMethodsAndOrder1 = ne.loginMethodsAndOrder) === null || _ne_loginMethodsAndOrder1 === void 0 ? void 0 : _ne_loginMethodsAndOrder1.overflow) !== null && _ne_loginMethodsAndOrder_overflow !== void 0 ? _ne_loginMethodsAndOrder_overflow : []
        ].filter((e)=>e.startsWith("privy:")).forEach((e)=>n.getCrossAppProviderDetails(e.replace("privy:", "")));
    }, [
        !!n
    ]);
    let Me = (param)=>{
        let { transaction: t, sponsor: r, uiOptions: a, fundWalletConfig: o, address: s, signOnly: l } = param;
        return new Promise(async (c, d)=>{
            let { requesterAppId: u } = a || {}, h = l ? "signTransaction" : "sendTransaction", p = s ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(v, s) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"])(v);
            if (!p && s) {
                let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"])(E, s);
                if (e) {
                    if (r) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Cannot sponsor transactions for externally connected wallet.");
                    try {
                        let r = await e.getEthereumProvider(), n = {
                            ...t,
                            from: s,
                            chainId: t.chainId || Number(e.chainId.replace("eip155:", "")),
                            value: void 0 !== t.value ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$encoding$2f$toHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHex"])(t.value) : void 0
                        }, a = await r.request({
                            method: "sendTransaction" === h ? "eth_sendTransaction" : "eth_signTransaction",
                            params: [
                                n
                            ]
                        });
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, h, "onSuccess", {
                            hash: a
                        }), void c({
                            hash: a
                        });
                    } catch (e) {
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, h, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].TRANSACTION_FAILURE), void d(e !== null && e !== void 0 ? e : new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bw"]("Unable to " + h + e));
                    }
                }
            }
            if (!p) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, h, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].EMBEDDED_WALLET_NOT_FOUND), void d(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("No embedded or connected wallet found for address."));
            if (!g || !v) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, h, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED), void d(Error("User must be authenticated before signing with a Privy wallet"));
            var _p_walletIndex;
            let m = p.address, w = (_p_walletIndex = p.walletIndex) !== null && _p_walletIndex !== void 0 ? _p_walletIndex : 0, { entropyId: y, entropyIdVerifier: f } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(v, p), C = He.wallets.find((e)=>"privy" === e.walletClientType && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$address$2f$getAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAddress"])(e.address) === (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$address$2f$getAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAddress"])(m));
            if (!C) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, h, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].EMBEDDED_WALLET_NOT_FOUND), void d(Error("Must have a Privy wallet before signing"));
            let k = await C.getEthereumProvider(), b = await k.request({
                method: "eth_chainId"
            }), I = t.chainId ? Number(t.chainId) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"])(b);
            ((e)=>{
                if (!ne.chains.map((e)=>e.id).includes(e)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"]("Chain ID ".concat(e, " is not supported. It must be added to the config.supportedChains property of the PrivyProvider."), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNSUPPORTED_CHAIN_ID);
            })(I);
            var _t_from;
            let S = {
                ...t,
                from: (_t_from = t.from) !== null && _t_from !== void 0 ? _t_from : m,
                chainId: I
            }, P = await Vc();
            if (!P || !te) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, h, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].EMBEDDED_WALLET_NOT_FOUND), void d(Error("Must have valid access token and Privy wallet to send transaction"));
            let W = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"])(S.chainId, ne.chains, ne.rpcConfig, {
                appId: e.appId
            }), x = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(p), N = async (param)=>{
                let { transactionRequest: e } = param;
                try {
                    let t;
                    if (!await je.recoverEmbeddedWallet({
                        address: m
                    })) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, h, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_CONNECT_WALLET_ERROR), d(Error("Unable to connect to wallet")), Error("Unable to connect to wallet");
                    if (r) {
                        let t = await (async (param)=>{
                            let { transactionRequest: e } = param;
                            if (!x) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Sponsoring is only supported for wallets on the TEE stack");
                            if (l) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Cannot sponsor a sign transaction request");
                            let t = (e)=>null == e ? void 0 : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$encoding$2f$toHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHex"])(e), r = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$rpc$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rpc"])(i, async (param)=>{
                                let { message: e } = param;
                                return await te.signWithUserSigner({
                                    accessToken: P,
                                    requesterAppId: u,
                                    message: e
                                });
                            }, {
                                chain_type: "ethereum",
                                method: "eth_sendTransaction",
                                caip2: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bN"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$encoding$2f$toHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHex"])(e.chainId)),
                                sponsor: !0,
                                params: {
                                    transaction: {
                                        from: e.from,
                                        to: e.to,
                                        chain_id: t(e.chainId),
                                        data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$data$2f$isHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isHex"])(e.data) ? e.data ? e.data : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$encoding$2f$toHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHex"])(Uint8Array.from(e.data)) : void 0,
                                        value: t(e.value)
                                    }
                                },
                                wallet_id: p.id
                            });
                            if (r.data && "hash" in r.data) return r.data.hash;
                            throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bw"]("Unable to sign transaction");
                        })({
                            transactionRequest: e
                        });
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "sendTransaction", "onSuccess", {
                            hash: t
                        }), t;
                    }
                    if (x) {
                        var _e_gasLimit, _e_gasPrice;
                        let r = (e)=>null == e ? void 0 : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$encoding$2f$toHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHex"])(e), n = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$rpc$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rpc"])(i, async (param)=>{
                            let { message: e } = param;
                            return await te.signWithUserSigner({
                                accessToken: P,
                                requesterAppId: u,
                                message: e
                            });
                        }, {
                            chain_type: "ethereum",
                            method: "eth_signTransaction",
                            params: {
                                transaction: {
                                    from: e.from,
                                    to: e.to,
                                    nonce: r(e.nonce),
                                    chain_id: r(e.chainId),
                                    data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$data$2f$isHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isHex"])(e.data) ? e.data ? e.data : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$encoding$2f$toHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHex"])(Uint8Array.from(e.data)) : void 0,
                                    value: r(e.value),
                                    type: e.type,
                                    gas_limit: r((_e_gasLimit = e.gasLimit) !== null && _e_gasLimit !== void 0 ? _e_gasLimit : e.gas),
                                    gas_price: r((_e_gasPrice = e.gasPrice) !== null && _e_gasPrice !== void 0 ? _e_gasPrice : e.gas),
                                    max_fee_per_gas: r(e.maxFeePerGas),
                                    max_priority_fee_per_gas: r(e.maxPriorityFeePerGas)
                                }
                            },
                            wallet_id: p.id
                        });
                        if (!n.data || !("signed_transaction" in n.data)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bw"]("Unable to sign transaction");
                        t = n.data.signed_transaction;
                    } else t = await async function(param) {
                        let { accessToken: e, entropyId: t, entropyIdVerifier: r, transactingWalletIndex: n, walletProxy: a, transactionRequest: i, requesterAppId: o } = param;
                        return (await a.rpc({
                            entropyId: t,
                            entropyIdVerifier: r,
                            hdWalletIndex: n !== null && n !== void 0 ? n : 0,
                            chainType: "ethereum",
                            accessToken: e,
                            requesterAppId: o,
                            request: {
                                method: "eth_signTransaction",
                                params: [
                                    i
                                ]
                            }
                        })).response.data;
                    }({
                        accessToken: P,
                        entropyId: y,
                        entropyIdVerifier: f,
                        transactingWalletIndex: w,
                        walletProxy: te,
                        transactionRequest: e,
                        requesterAppId: u
                    });
                    if (l) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signTransaction", "onSuccess", {
                        signature: t
                    }), t;
                    {
                        let e = await W.sendRawTransaction({
                            serializedTransaction: t
                        });
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "sendTransaction", "onSuccess", {
                            hash: e
                        }), e;
                    }
                } catch (e) {
                    throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, h, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].TRANSACTION_FAILURE), e;
                }
            };
            if (be({
                showWalletUIs: a === null || a === void 0 ? void 0 : a.showWalletUIs
            })) {
                let e = l || r ? S : await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ah"])(S, W, S.from);
                try {
                    let t = await N({
                        transactionRequest: e
                    });
                    l ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signTransaction", "onSuccess", {
                        signature: t
                    }) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "sendTransaction", "onSuccess", {
                        hash: t
                    }), c({
                        hash: t
                    });
                } catch (e) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, h, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].TRANSACTION_FAILURE), d(e);
                }
            } else {
                let e = {
                    connectingWalletAddress: m,
                    recoveryMethod: p.recoveryMethod,
                    entropyId: y,
                    entropyIdVerifier: f,
                    onCompleteNavigateTo: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bU"],
                    isUnifiedWallet: x,
                    onFailure: (e)=>{
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, h, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_CONNECT_WALLET_ERROR), d(e);
                    }
                }, t = ((e)=>!!e.fundingConfig && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e.fundingConfig.options).length >= 1)(ne) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"])({
                    address: m,
                    appConfig: ne,
                    fundWalletConfig: o,
                    methodScreen: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aH"],
                    chainIdOverride: S.chainId,
                    comingFromSendTransactionScreen: !0
                }) : void 0;
                se({
                    connectWallet: e,
                    sendTransaction: {
                        transactionRequest: S,
                        transactingWalletIndex: w,
                        transactingWalletAddress: m,
                        entropyId: y,
                        entropyIdVerifier: f,
                        signOnly: l,
                        scanTransaction: async ()=>{
                            var _e_value, _e_gas, _e_gasPrice, _e_nonce;
                            let e = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ah"])(S, W, S.from);
                            return await n.scanTransaction({
                                metadata: {
                                    domain: ne.embeddedWallets.transactionScanning.domain
                                },
                                chain_id: e.chainId.toString(),
                                request: {
                                    method: "eth_sendTransaction",
                                    params: [
                                        {
                                            from: e.from,
                                            to: e.to,
                                            value: (_e_value = e.value) === null || _e_value === void 0 ? void 0 : _e_value.toString(),
                                            gas: (_e_gas = e.gas) === null || _e_gas === void 0 ? void 0 : _e_gas.toString(),
                                            gasPrice: (_e_gasPrice = e.gasPrice) === null || _e_gasPrice === void 0 ? void 0 : _e_gasPrice.toString(),
                                            nonce: (_e_nonce = e.nonce) === null || _e_nonce === void 0 ? void 0 : _e_nonce.toString(),
                                            data: e.data
                                        }
                                    ]
                                }
                            });
                        },
                        getIsSponsored: async ()=>!!r,
                        onConfirm: (param)=>{
                            let { transactionRequest: e } = param;
                            return N({
                                transactionRequest: e
                            });
                        },
                        onSuccess: (e)=>{
                            l ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signTransaction", "onSuccess", {
                                signature: e.hash
                            }) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "sendTransaction", "onSuccess", {
                                hash: e.hash
                            }), c(e);
                        },
                        onFailure: (e)=>{
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, h, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].TRANSACTION_FAILURE), d(e);
                        },
                        uiOptions: a || {},
                        fundWalletConfig: o,
                        requesterAppId: u
                    },
                    funding: t
                }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bV"]);
            }
        });
    };
    function Fe() {
        return new Promise(async (e, t)=>{
            let r = await Vc();
            if (!r || !te) throw Error("Must have valid access token to enroll in MFA");
            try {
                await te.verifyMfa({
                    accessToken: r
                }), e();
            } catch (e) {
                t(e);
            }
        });
    }
    let Le = (e)=>e === null || e === void 0 ? void 0 : e.linkedAccounts.filter((e)=>null !== e.latestVerifiedAt && !("wallet" === e.type && "privy" === e.walletClientType)).sort((e, t)=>t.latestVerifiedAt.getTime() - e.latestVerifiedAt.getTime())[0], De = (e)=>{
        var _v_linkedAccounts_filter_length;
        let t = (_v_linkedAccounts_filter_length = v === null || v === void 0 ? void 0 : v.linkedAccounts.filter((t)=>t.type === e).length) !== null && _v_linkedAccounts_filter_length !== void 0 ? _v_linkedAccounts_filter_length : 0, { displayName: r, loginMethod: n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bW"])(e);
        if ("passkey" === e && t >= 5 || "passkey" !== e && t >= 1) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CANNOT_LINK_MORE_OF_TYPE, {
            linkMethod: n
        }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User already has an account of type ".concat(r, " linked."));
    };
    async function qe(param) {
        let { showAutomaticRecovery: e = !1, legacySetWalletPasswordFlow: t = !1 } = param;
        R(null);
        let r = t ? "setWalletPassword" : "setWalletRecovery";
        if (!g || !v) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, r, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED), Error("User must be authenticated before adding recovery method to Privy wallet");
        let n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(v);
        if (!n || !te) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, r, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].EMBEDDED_WALLET_NOT_FOUND), Error("Must have a Privy wallet to add a recovery method");
        let a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(n);
        if (a) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, r, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNSUPPORTED_WALLET_TYPE), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User owned wallet recovery is only supported for on-device execution and this app uses TEE execution. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide");
        try {
            await Fe();
        } catch (e) {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, r, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MISSING_MFA_CREDENTIALS), e;
        }
        return new Promise((i, o)=>{
            let s = "user-passcode" === n.recoveryMethod, l = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bX"])({
                walletAction: "update",
                availableRecoveryMethods: ne.embeddedWallets.userOwnedRecoveryOptions,
                legacySetWalletPasswordFlow: t,
                isResettingPassword: s,
                showAutomaticRecovery: e
            }), { entropyId: c, entropyIdVerifier: d } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(v), u = {
                recoveryMethod: n.recoveryMethod,
                connectingWalletAddress: n.address,
                onCompleteNavigateTo: l,
                shouldForceMFA: !1,
                entropyId: c,
                isUnifiedWallet: a,
                entropyIdVerifier: d,
                onFailure: (e)=>{
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, r, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_CONNECT_WALLET_ERROR), o(e);
                }
            };
            se({
                setWalletPassword: {
                    onSuccess: (e)=>{
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, r, "onSuccess", {
                            method: "user-passcode",
                            wallet: e
                        }), i(e);
                    },
                    onFailure: (e)=>{
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, r, "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].USER_EXITED_SET_PASSWORD_FLOW), o(e);
                    },
                    callAuthOnSuccessOnClose: !1
                },
                recoverWallet: {
                    entropyId: c,
                    entropyIdVerifier: d,
                    onFailure: o
                },
                connectWallet: u,
                recoverySelection: {
                    isInAccountCreateFlow: !1,
                    isResettingPassword: s,
                    shouldCreateEth: !1,
                    shouldCreateSol: !1
                }
            }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bV"]);
        });
    }
    async function ze(param) {
        let { appId: e, action: t } = param;
        let r = await Vc();
        if ("link" === t && !r) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED, {
            linkMethod: "privy:".concat(e)
        }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated before linking an account.");
        if ("login" === t && r) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Attempted to log in, but user is already logged in. Use a `link` helper instead.");
        Ce.current = "privy:".concat(e), ke.current = t;
        let a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aD"])();
        return n.createAnalyticsEvent({
            eventName: "cross_app_auth_started",
            payload: {
                providerAppId: e
            }
        }), new Promise(async (r, i)=>{
            let { name: o, logoUrl: s } = await ml({
                api: n.api,
                providerAppId: e,
                requesterAppId: ne.id
            });
            se({
                crossAppAuth: {
                    appId: e,
                    name: o,
                    logoUrl: s,
                    action: t,
                    popup: a,
                    onSuccess: r,
                    onError: i
                }
            }), Te(Ll);
        });
    }
    let Be = {
        ready: w,
        authenticated: g,
        user: v,
        walletConnectors: n.connectors || null,
        connectWallet: (e)=>{
            e && "target" in e && e && (e = void 0), se({
                externalConnectWallet: {
                    walletList: (e === null || e === void 0 ? void 0 : e.walletList) && (e === null || e === void 0 ? void 0 : e.walletList.length) > 0 ? e.walletList : void 0,
                    walletChainType: e === null || e === void 0 ? void 0 : e.walletChainType,
                    description: e === null || e === void 0 ? void 0 : e.description
                }
            }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bY"]);
        },
        linkWallet: (e)=>{
            e && "target" in e && e && (e = void 0), Ne("siwe"), Ce.current = "siwe", ke.current = "link", se({
                ...oe,
                externalConnectWallet: {
                    ...oe.externalConnectWallet,
                    walletList: e === null || e === void 0 ? void 0 : e.walletList,
                    walletChainType: e === null || e === void 0 ? void 0 : e.walletChainType,
                    description: (e === null || e === void 0 ? void 0 : e.description) || "Link a wallet to your ".concat(ne === null || ne === void 0 ? void 0 : ne.name, " account")
                }
            }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bZ"]);
        },
        startCrossAppAuthFlow: ze,
        linkEmail: ()=>{
            Ne("email"), De("email"), Ce.current = "email", ke.current = "link", Te(tc);
        },
        linkPhone: ()=>{
            Ne("sms"), De("phone"), Ce.current = "sms", ke.current = "link", Te(nc);
        },
        linkGoogle: async ()=>{
            Ne("google"), De("google_oauth"), ke.current = "link", await je.initLoginWithOAuth("google");
        },
        linkTwitter: async ()=>{
            Ne("twitter"), De("twitter_oauth"), ke.current = "link", await je.initLoginWithOAuth("twitter");
        },
        linkTwitch: async ()=>{
            Ne("twitch"), De("twitch_oauth"), ke.current = "link", await je.initLoginWithOAuth("twitch");
        },
        linkDiscord: async ()=>{
            Ne("discord"), De("discord_oauth"), ke.current = "link", await je.initLoginWithOAuth("discord");
        },
        linkGithub: async ()=>{
            Ne("github"), De("github_oauth"), ke.current = "link", await je.initLoginWithOAuth("github");
        },
        linkSpotify: async ()=>{
            Ne("spotify"), De("spotify_oauth"), ke.current = "link", await je.initLoginWithOAuth("spotify");
        },
        linkInstagram: async ()=>{
            Ne("instagram"), De("instagram_oauth"), ke.current = "link", await je.initLoginWithOAuth("instagram");
        },
        linkTiktok: async ()=>{
            Ne("tiktok"), De("tiktok_oauth"), ke.current = "link", await je.initLoginWithOAuth("tiktok");
        },
        linkLine: async ()=>{
            Ne("line"), De("line_oauth"), ke.current = "link", await je.initLoginWithOAuth("line");
        },
        linkLinkedIn: async ()=>{
            Ne("linkedin"), De("linkedin_oauth"), ke.current = "link", await je.initLoginWithOAuth("linkedin");
        },
        linkApple: async ()=>{
            Ne("apple"), De("apple_oauth"), ke.current = "link", await je.initLoginWithOAuth("apple");
        },
        linkPasskey: async ()=>{
            Ne("passkey"), De("passkey"), await je.initLinkWithPasskey(), Te(Al);
        },
        linkTelegram: async (e)=>{
            if (Ne("telegram"), De("telegram"), ke.current = "link", Ce.current = "telegram", e === null || e === void 0 ? void 0 : e.launchParams) if (e.launchParams.initDataRaw) {
                let t = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bu"];
                n.startAuthFlow(t), t.meta.telegramAuthResult = void 0, t.meta.telegramWebAppData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bv"])(e.launchParams.initDataRaw), se({
                    telegramAuthModalData: {
                        seamlessAuth: !0
                    }
                }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bL"]);
            } else (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].INVALID_DATA, {
                linkMethod: "telegram"
            });
            else await je.initLoginWithTelegram();
            Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bL"]);
        },
        linkFarcaster: async ()=>{
            Ne("farcaster"), De("farcaster"), await je.initLoginWithFarcaster(), ke.current = "link", Ce.current = "farcaster", Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b_"]);
        },
        updateEmail: ()=>{
            if (Ne("email"), !(v === null || v === void 0 ? void 0 : v.email)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User does not have an email linked to their account.");
            ke.current = "update", Ce.current = "email", Te(Wc);
        },
        updatePhone: ()=>{
            if (Ne("sms"), !(v === null || v === void 0 ? void 0 : v.phone)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User does not have a phone number linked to their account.");
            ke.current = "update", Ce.current = "sms", Te(Nc);
        },
        login: async (e)=>{
            e && "target" in e && e && (e = void 0);
            let t = "Attempted to log in, but user is already logged in. Use a `link` helper instead.";
            if (!w) {
                let e = await new Promise((e)=>{
                    ce((t)=>e.bind(t));
                });
                if (ce(null), e) return void console.warn(t);
            }
            !v || v.isGuest ? (ke.current = "login", se({
                login: e
            }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b3"])) : console.warn(t);
        },
        connectOrCreateWallet: async ()=>{
            w || (await new Promise((e)=>{
                ce(()=>e);
            }), ce(null)), g ? console.warn("User must be unauthenticated to `connectOrCreateWallet`") : (ke.current = "connect-or-create", Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b$"]));
        },
        logout: async ()=>{
            if (ke.current = null, Ce.current = null, v && n.clearProviderAcccessTokens(v), R(null), await n.logout(), v && te) try {
                await te.clearMfa({
                    userId: v.id
                });
            } catch (e) {}
            b(null), f(!1), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "logout", "onSuccess"), h(!1), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a8"]), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["U"])(ne.id));
        },
        getAccessToken: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(()=>n.getCustomerAccessToken(), [
            n
        ]),
        unlinkWallet: async (e)=>{
            let t;
            return b(t = e.startsWith("0x") ? await n.unlinkEthereumWallet(e) : await n.unlinkSolanaWallet(e)), t;
        },
        unlinkEmail: async (e)=>{
            let t = await n.unlinkEmail(e);
            return b(t), t;
        },
        unlinkPhone: async (e)=>{
            let t = await n.unlinkPhone(e);
            return b(t), t;
        },
        unlinkGoogle: async (e)=>{
            let t = await n.unlinkOAuth("google", e);
            return b(t), t;
        },
        unlinkTwitter: async (e)=>{
            let t = await n.unlinkOAuth("twitter", e);
            return b(t), t;
        },
        unlinkTwitch: async (e)=>{
            let t = await n.unlinkOAuth("twitch", e);
            return b(t), t;
        },
        unlinkDiscord: async (e)=>{
            let t = await n.unlinkOAuth("discord", e);
            return b(t), t;
        },
        unlinkGithub: async (e)=>{
            let t = await n.unlinkOAuth("github", e);
            return b(t), t;
        },
        unlinkSpotify: async (e)=>{
            let t = await n.unlinkOAuth("spotify", e);
            return b(t), t;
        },
        unlinkInstagram: async (e)=>{
            let t = await n.unlinkOAuth("instagram", e);
            return b(t), t;
        },
        unlinkTiktok: async (e)=>{
            let t = await n.unlinkOAuth("tiktok", e);
            return b(t), t;
        },
        unlinkLine: async (e)=>{
            let t = await n.unlinkOAuth("line", e);
            return b(t), t;
        },
        unlinkLinkedIn: async (e)=>{
            let t = await n.unlinkOAuth("linkedin", e);
            return b(t), t;
        },
        unlinkApple: async (e)=>{
            let t = await n.unlinkOAuth("apple", e);
            return b(t), t;
        },
        unlinkFarcaster: async (e)=>{
            let t = await n.unlinkFarcaster(e);
            return b(t), t;
        },
        unlinkTelegram: async (e)=>{
            let t = await n.unlinkTelegram(e);
            return b(t), t;
        },
        unlinkPasskey: async (e)=>{
            let t = await Vc();
            if (!t) throw Error("Must have valid access token to enroll in MFA");
            if (!te) throw Error("Wallet proxy not initialized.");
            let r = ne.passkeys.shouldUnenrollMfaOnUnlink;
            await te.unlinkPasskeyAccount({
                credentialId: e,
                accessToken: t,
                removeAsMfa: r
            });
            let a = await n.getAuthenticatedUser();
            return b(a), a;
        },
        unlinkCrossAppAccount: async (param)=>{
            let { subject: e } = param;
            var _v_linkedAccounts_find;
            let t = v === null || v === void 0 ? void 0 : (_v_linkedAccounts_find = v.linkedAccounts.find((t)=>"cross_app" === t.type && t.subject === e)) === null || _v_linkedAccounts_find === void 0 ? void 0 : _v_linkedAccounts_find.providerApp;
            if (!t) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Invalid subject");
            n.storeProviderAccessToken(t.id, null);
            let r = await n.unlinkOAuth("privy:".concat(t.id), e);
            return b(r), r;
        },
        setWalletRecovery: async (e)=>{
            var _e_showAutomaticRecovery;
            return qe({
                legacySetWalletPasswordFlow: !1,
                showAutomaticRecovery: (_e_showAutomaticRecovery = e === null || e === void 0 ? void 0 : e.showAutomaticRecovery) !== null && _e_showAutomaticRecovery !== void 0 ? _e_showAutomaticRecovery : !1
            });
        },
        setWalletPassword: async ()=>qe({
                legacySetWalletPasswordFlow: !0,
                showAutomaticRecovery: !1
            }),
        signMessage: (e, t)=>new Promise(async (r, a)=>{
                var _t_uiOptions;
                let { requesterAppId: o } = (t === null || t === void 0 ? void 0 : t.uiOptions) || {}, s = e.message, l = (t === null || t === void 0 ? void 0 : t.address) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(v, t.address) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"])(v);
                if (!l && void 0 !== (t === null || t === void 0 ? void 0 : t.address)) {
                    let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"])(E, t.address);
                    if (e) try {
                        let t = await e.getEthereumProvider(), n = await t.request({
                            method: "personal_sign",
                            params: [
                                s,
                                e.address
                            ]
                        });
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signMessage", "onSuccess", {
                            signature: n
                        }), void r({
                            signature: n
                        });
                    } catch (e) {
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signMessage", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNABLE_TO_SIGN), void a(e !== null && e !== void 0 ? e : new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bw"]("Unable to sign message"));
                    }
                }
                if (!l) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("No embedded or connected wallet found for address.");
                if (!g || !v) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signMessage", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED), void a(Error("User must be authenticated before signing with a Privy wallet"));
                var _l_walletIndex;
                let c = l.address, d = (_l_walletIndex = l.walletIndex) !== null && _l_walletIndex !== void 0 ? _l_walletIndex : 0, { entropyId: u, entropyIdVerifier: h } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(v, l), p = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(l);
                if ("string" != typeof s || s.length < 1) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signMessage", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].INVALID_MESSAGE), void a(Error("Message must be a non-empty string"));
                let m = async ()=>{
                    let t;
                    if (!g) throw Error("User must be authenticated before signing with a Privy wallet");
                    let r = await Vc();
                    if (!te || !r || !await je.recoverEmbeddedWallet({
                        address: c
                    })) throw Error("Unable to connect to wallet");
                    if (n.createAnalyticsEvent({
                        eventName: "embedded_wallet_sign_message_started",
                        payload: {
                            walletAddress: c,
                            requesterAppId: o
                        }
                    }), p) {
                        let n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$data$2f$isHex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isHex"])(e.message, {
                            strict: !0
                        }), a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$rpc$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rpc"])(i, async (param)=>{
                            let { message: e } = param;
                            return await te.signWithUserSigner({
                                accessToken: r,
                                requesterAppId: o,
                                message: e
                            });
                        }, {
                            chain_type: "ethereum",
                            method: "personal_sign",
                            params: n ? {
                                message: s.slice(2),
                                encoding: "hex"
                            } : {
                                message: s,
                                encoding: "utf-8"
                            },
                            wallet_id: l.id
                        });
                        if (!a.data || !("signature" in a.data)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bw"]("Unable to sign message");
                        t = a.data.signature;
                    } else {
                        let { response: e } = await te.rpc({
                            accessToken: r,
                            entropyId: u,
                            entropyIdVerifier: h,
                            chainType: "ethereum",
                            hdWalletIndex: d,
                            requesterAppId: o,
                            request: {
                                method: "personal_sign",
                                params: [
                                    s,
                                    c
                                ]
                            }
                        });
                        t = e.data;
                    }
                    return n.createAnalyticsEvent({
                        eventName: "embedded_wallet_sign_message_completed",
                        payload: {
                            walletAddress: c,
                            requesterAppId: o
                        }
                    }), t;
                };
                if (be({
                    showWalletUIs: t === null || t === void 0 ? void 0 : (_t_uiOptions = t.uiOptions) === null || _t_uiOptions === void 0 ? void 0 : _t_uiOptions.showWalletUIs
                })) try {
                    let e = await m();
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signMessage", "onSuccess", {
                        signature: e
                    }), r({
                        signature: e
                    });
                } catch (e) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signMessage", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNABLE_TO_SIGN), a(e !== null && e !== void 0 ? e : new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bw"]("Unable to sign message"));
                }
                else se({
                    signMessage: {
                        method: "personal_sign",
                        data: s,
                        confirmAndSign: m,
                        onSuccess: (e)=>{
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signMessage", "onSuccess", {
                                signature: e
                            }), r({
                                signature: e
                            });
                        },
                        onFailure: (e)=>{
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signMessage", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNABLE_TO_SIGN), a(e);
                        },
                        uiOptions: (t === null || t === void 0 ? void 0 : t.uiOptions) || {}
                    },
                    connectWallet: {
                        recoveryMethod: l.recoveryMethod,
                        connectingWalletAddress: c,
                        entropyId: u,
                        entropyIdVerifier: h,
                        onCompleteNavigateTo: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bx"],
                        isUnifiedWallet: p,
                        onFailure: (e)=>{
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signMessage", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_CONNECT_WALLET_ERROR), a(e);
                        }
                    }
                }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bV"]);
            }),
        signTypedData: (e, t)=>new Promise(async (r, a)=>{
                var _t_uiOptions;
                let { requesterAppId: o } = (t === null || t === void 0 ? void 0 : t.uiOptions) || {}, s = (t === null || t === void 0 ? void 0 : t.address) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(v, t.address) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"])(v);
                if (!s && (t === null || t === void 0 ? void 0 : t.address)) {
                    let n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"])(E, t.address);
                    if (n) try {
                        let t = await n.getEthereumProvider(), a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"])(e), i = await t.request({
                            method: "eth_signTypedData_v4",
                            params: [
                                n.address,
                                a
                            ]
                        });
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signTypedData", "onSuccess", {
                            signature: i
                        }), void r({
                            signature: i
                        });
                    } catch (e) {
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signTypedData", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNABLE_TO_SIGN), void a(e !== null && e !== void 0 ? e : new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bw"]("Unable to sign typed data " + e));
                    }
                }
                if (!s) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("No embedded or connected wallet found for address.");
                if (!g || !v) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signTypedData", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED), void a(Error("User must be authenticated before signing with a Privy wallet"));
                var _s_walletIndex;
                let l = s.address, c = (_s_walletIndex = s.walletIndex) !== null && _s_walletIndex !== void 0 ? _s_walletIndex : 0, { entropyId: d, entropyIdVerifier: u } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(v, s), h = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(s), p = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"])(e), m = async ()=>{
                    let e;
                    if (!g) throw Error("User must be authenticated before signing with a Privy wallet");
                    let t = await Vc();
                    if (!te || !t || !await je.recoverEmbeddedWallet({
                        address: l
                    })) throw Error("Unable to connect to wallet");
                    if (n.createAnalyticsEvent({
                        eventName: "embedded_wallet_sign_typed_data_started",
                        payload: {
                            walletAddress: l,
                            requesterAppId: o
                        }
                    }), h) {
                        let { domain: r, types: n, primaryType: a, message: l } = p, c = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$rpc$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rpc"])(i, async (param)=>{
                            let { message: e } = param;
                            return await te.signWithUserSigner({
                                accessToken: t,
                                requesterAppId: o,
                                message: e
                            });
                        }, {
                            chain_type: "ethereum",
                            method: "eth_signTypedData_v4",
                            params: {
                                typed_data: {
                                    domain: r,
                                    types: n,
                                    primary_type: a,
                                    message: l
                                }
                            },
                            wallet_id: s.id
                        });
                        if (!c.data || !("signature" in c.data)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bw"]("Unable to sign message");
                        e = c.data.signature;
                    } else {
                        let { response: r } = await te.rpc({
                            accessToken: t,
                            entropyId: d,
                            entropyIdVerifier: u,
                            chainType: "ethereum",
                            hdWalletIndex: c,
                            requesterAppId: o,
                            request: {
                                method: "eth_signTypedData_v4",
                                params: [
                                    l,
                                    p
                                ]
                            }
                        });
                        e = r.data;
                    }
                    return n.createAnalyticsEvent({
                        eventName: "embedded_wallet_sign_typed_data_completed",
                        payload: {
                            walletAddress: l,
                            requesterAppId: o
                        }
                    }), e;
                };
                if (be({
                    showWalletUIs: t === null || t === void 0 ? void 0 : (_t_uiOptions = t.uiOptions) === null || _t_uiOptions === void 0 ? void 0 : _t_uiOptions.showWalletUIs
                })) try {
                    let e = await m();
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signTypedData", "onSuccess", {
                        signature: e
                    }), r({
                        signature: e
                    });
                } catch (e) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signTypedData", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNABLE_TO_SIGN), a(e !== null && e !== void 0 ? e : new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bw"]("Unable to sign message"));
                }
                else se({
                    signMessage: {
                        method: "eth_signTypedData_v4",
                        data: p,
                        confirmAndSign: m,
                        onSuccess: (e)=>{
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signTypedData", "onSuccess", {
                                signature: e
                            }), r({
                                signature: e
                            });
                        },
                        onFailure: (e)=>{
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signTypedData", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNABLE_TO_SIGN), a(e);
                        },
                        uiOptions: (t === null || t === void 0 ? void 0 : t.uiOptions) || {}
                    },
                    connectWallet: {
                        recoveryMethod: s.recoveryMethod,
                        connectingWalletAddress: s.address,
                        entropyId: d,
                        isUnifiedWallet: h,
                        entropyIdVerifier: u,
                        onCompleteNavigateTo: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bx"],
                        onFailure: (e)=>{
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "signMessage", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_CONNECT_WALLET_ERROR), a(e);
                        }
                    }
                }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bV"]);
            }),
        sendTransaction: async (e, t)=>await Me({
                transaction: e,
                sponsor: t === null || t === void 0 ? void 0 : t.sponsor,
                uiOptions: t === null || t === void 0 ? void 0 : t.uiOptions,
                fundWalletConfig: t === null || t === void 0 ? void 0 : t.fundWalletConfig,
                address: t === null || t === void 0 ? void 0 : t.address,
                signOnly: !1
            }),
        signTransaction: async (e, t)=>({
                signature: (await Me({
                    transaction: e,
                    uiOptions: t === null || t === void 0 ? void 0 : t.uiOptions,
                    address: t === null || t === void 0 ? void 0 : t.address,
                    signOnly: !0
                })).hash
            }),
        exportWallet: (t)=>new Promise(async (r, a)=>{
                if (!g || !v) return void a(Error("User must be authenticated before exporting their Privy wallet"));
                t && "target" in t && t && (t = void 0);
                let i = (t === null || t === void 0 ? void 0 : t.address) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(v, t.address) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"])(v);
                if (!i) return void a(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must have an embedded wallet."));
                let o = i.address, { entropyId: s, entropyIdVerifier: l } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(v, i), c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(i);
                if (!o) return void a(Error("User does not have an HD Ethereum wallet. To export an imported wallet, pass the `address` of the wallet to `exportWallet`."));
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$address$2f$isAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAddress"])(o)) return void a(Error("Must provide a valid Ethereum address."));
                let d = {
                    recoveryMethod: i.recoveryMethod,
                    connectingWalletAddress: i.address,
                    isUnifiedWallet: c,
                    entropyId: s,
                    entropyIdVerifier: l,
                    onCompleteNavigateTo: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["by"],
                    onFailure: a,
                    shouldForceMFA: !0
                };
                se(oe), await Vc() && te ? te ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(i) ? (se({
                    keyExport: {
                        appId: e.appId,
                        appClientId: e.clientId,
                        origin: n.apiUrl,
                        address: i.address,
                        entropyId: s,
                        entropyIdVerifier: l,
                        hdWalletIndex: i.walletIndex,
                        chainType: i.chainType,
                        walletId: i.id,
                        isUnifiedWallet: c,
                        imported: i.imported,
                        onSuccess: r,
                        onFailure: a
                    },
                    connectWallet: d
                }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bV"])) : a(Error("Export is not supported for ".concat(i.chainType, " wallets"))) : a(Error("Must have a Privy wallet before exporting")) : a(Error("Must have valid access token to enroll in MFA"));
            }),
        promptMfa: Fe,
        async init (e) {
            switch(e){
                case "sms":
                    return void await n.initMfaSmsVerification();
                case "passkey":
                    return await n.initMfaPasskeyVerification();
                case "totp":
                    return;
                default:
                    throw Error("Unsupported MFA method: ".concat(e));
            }
        },
        async submit (e, t) {
            switch(e){
                case "totp":
                case "sms":
                    var _we_current;
                    if ("string" != typeof t) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Invalid MFA code");
                    (_we_current = we.current) === null || _we_current === void 0 ? void 0 : _we_current.resolve({
                        mfaMethod: e,
                        mfaCode: t,
                        relyingParty: window.origin
                    }), await new Promise((e, t)=>{
                        ye.current = {
                            resolve: e,
                            reject: t
                        };
                    });
                    break;
                case "passkey":
                    var _we_current1;
                    if ("string" == typeof t) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Invalid authenticator response");
                    let r = await __turbopack_context__.A("[project]/web3/web3_simple_demo/web/node_modules/@simplewebauthn/browser/dist/bundle/index.js [app-client] (ecmascript, async loader)"), n = Ml(await r.startAuthentication(t));
                    (_we_current1 = we.current) === null || _we_current1 === void 0 ? void 0 : _we_current1.resolve({
                        mfaMethod: e,
                        mfaCode: n,
                        relyingParty: window.origin
                    }), await new Promise((e, t)=>{
                        ye.current = {
                            resolve: e,
                            reject: t
                        };
                    });
                    break;
                default:
                    var _we_current2;
                    throw (_we_current2 = we.current) === null || _we_current2 === void 0 ? void 0 : _we_current2.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Unsupported MFA method")), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Unsupported MFA method: ".concat(e));
            }
        },
        cancel () {
            var _we_current;
            (_we_current = we.current) === null || _we_current === void 0 ? void 0 : _we_current.reject(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("MFA canceled"));
        },
        async initEnrollmentWithSms (e) {
            let t = await Vc();
            if (!t || !te) throw Error("Must have valid access token to enroll in MFA");
            await te.initEnrollMfa({
                method: "sms",
                accessToken: t,
                phoneNumber: e.phoneNumber
            });
        },
        enrollInMfa: (e)=>new Promise((t, r)=>{
                if (!e) return je.closePrivyModal(), void t();
                ne.mfa.noPromptOnMfaRequired && console.warn("[Privy Warning] Triggering the 'showMfaEnrollmentModal' function when 'noPromptOnMfaRequired' is set to true is unexpected. If this is intentional, ensure that you are building custom UIs for MFA verification."), se({
                    mfaEnrollmentFlow: {
                        mfaMethods: ne.mfa.methods,
                        shouldUnlinkOnUnenrollMfa: ne.passkeys.shouldUnlinkOnUnenrollMfa,
                        onSuccess: t,
                        onFailure: r
                    }
                }), Te(Tc);
            }),
        async initEnrollmentWithTotp () {
            let e = await Vc();
            if (!e || !te) throw Error("Must have valid access token to enroll in MFA");
            let t = await te.initEnrollMfa({
                method: "totp",
                accessToken: e
            });
            return {
                secret: t.secret,
                authUrl: t.authUrl
            };
        },
        async submitEnrollmentWithSms (e) {
            let t = await Vc();
            if (!t || !te) throw Error("Must have valid access token to enroll in MFA");
            await te.submitEnrollMfa({
                method: "sms",
                accessToken: t,
                phoneNumber: e.phoneNumber,
                code: e.mfaCode
            }), b(await n.getAuthenticatedUser());
        },
        async submitEnrollmentWithTotp (e) {
            let t = await Vc();
            if (!t || !te) throw Error("Must have valid access token to enroll in MFA");
            await te.submitEnrollMfa({
                method: "totp",
                accessToken: t,
                code: e.mfaCode
            }), b(await n.getAuthenticatedUser());
        },
        async initEnrollmentWithPasskey () {},
        async submitEnrollmentWithPasskey (param) {
            let { credentialIds: e } = param, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            let r = await Vc();
            if (!r || !te) throw Error("Must have valid access token to enroll in MFA");
            await te.submitEnrollMfa({
                method: "passkey",
                accessToken: r,
                credentialIds: e,
                removeForLogin: t.removeForLogin
            }), b(await n.getAuthenticatedUser());
        },
        async unenroll (e) {
            let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            let r = await Vc();
            if (!r || !te) throw Error("Must have valid access token to remove MFA");
            "passkey" === e ? await te.submitEnrollMfa({
                method: "passkey",
                accessToken: r,
                credentialIds: [],
                removeForLogin: t.removeForLogin
            }) : await te.unenrollMfa({
                method: e,
                accessToken: r
            }), b(await n.getAuthenticatedUser());
        },
        requestFarcasterSignerFromWarpcast: async ()=>{
            var _v_farcaster;
            let e = await Vc(), t = v === null || v === void 0 ? void 0 : v.linkedAccounts.find((e)=>"wallet" === e.type && "privy" === e.walletClientType);
            if (!e) throw Error("Must have valid access token to connect with Farcaster");
            if (!te || !t) throw Error("Must have an embedded wallet to use Farcaster signers");
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(t)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Farcaster signers are only supported for on-device execution and this app uses TEE execution. Learn more at https://docs.privy.io/recipes/tee-wallet-migration-guide");
            if (!(v === null || v === void 0 ? void 0 : (_v_farcaster = v.farcaster) === null || _v_farcaster === void 0 ? void 0 : _v_farcaster.fid)) throw Error("Must have Farcaster account to use Farcaster signers");
            if (!await je.recoverEmbeddedWallet({
                address: t.address
            })) throw Error("Unable to connect to wallet");
            let r = await te.initFarcasterSigner({
                address: t.address,
                hdWalletIndex: null,
                accessToken: e,
                mfaCode: null,
                mfaMethod: null,
                relyingParty: window.origin
            });
            "approved" === r.status && b(await n.getAuthenticatedUser() || v || null), se({
                farcasterSigner: r
            }), Te(Jl);
        },
        getFarcasterSignerPublicKey: async ()=>{
            var _v_farcaster, _v_farcaster1;
            let e, t = await Vc(), r = v === null || v === void 0 ? void 0 : v.linkedAccounts.find((e)=>"wallet" === e.type && "privy" === e.walletClientType);
            if (!t) throw Error("Must have valid access token to connect with Farcaster");
            if (!te || !r) throw Error("Must have an embedded wallet to use Farcaster signers");
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(r)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Farcaster signers are only supported for on-device execution and this app uses TEE execution. Learn more at https://docs.privy.io/recipes/tee-wallet-migration-guide");
            if (!(v === null || v === void 0 ? void 0 : (_v_farcaster = v.farcaster) === null || _v_farcaster === void 0 ? void 0 : _v_farcaster.fid)) throw Error("Must have Farcaster account to use Farcaster signers");
            if (!await je.recoverEmbeddedWallet({
                address: r.address
            })) throw Error("Unable to connect to wallet");
            if (!((_v_farcaster1 = v.farcaster) === null || _v_farcaster1 === void 0 ? void 0 : _v_farcaster1.signerPublicKey)) throw Error("Must have a Farcaster signer public key to sign");
            return e = v.farcaster.signerPublicKey.slice(2), Uint8Array.from(e.match(/.{1,2}/g).map((e)=>parseInt(e, 16)));
        },
        signFarcasterMessage: async (e)=>{
            var _v_farcaster, _v_farcaster1;
            let t = await Vc(), r = v === null || v === void 0 ? void 0 : v.linkedAccounts.find((e)=>"wallet" === e.type && "privy" === e.walletClientType);
            if (!t) throw Error("Must have valid access token to connect with Farcaster");
            if (!te || !r) throw Error("Must have an embedded wallet to use Farcaster signers");
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(r)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Farcaster signers are only supported for on-device execution and this app uses TEE execution. Learn more at https://docs.privy.io/recipes/tee-wallet-migration-guide");
            if (!(v === null || v === void 0 ? void 0 : (_v_farcaster = v.farcaster) === null || _v_farcaster === void 0 ? void 0 : _v_farcaster.fid)) throw Error("Must have Farcaster account to use Farcaster signers");
            if (!await je.recoverEmbeddedWallet({
                address: r.address
            })) throw Error("Unable to connect to wallet");
            if (!((_v_farcaster1 = v.farcaster) === null || _v_farcaster1 === void 0 ? void 0 : _v_farcaster1.signerPublicKey)) throw Error("Must have a Farcaster signer public key to sign");
            let n = await __turbopack_context__.A("[project]/web3/web3_simple_demo/web/node_modules/@simplewebauthn/browser/dist/bundle/index.js [app-client] (ecmascript, async loader)"), a = await te.signFarcasterMessage({
                address: r.address,
                hdWalletIndex: null,
                accessToken: t,
                mfaCode: null,
                mfaMethod: null,
                payload: {
                    hash: n.bufferToBase64URLString(e)
                },
                fid: BigInt(v.farcaster.fid),
                relyingParty: window.origin
            });
            return new Uint8Array(n.base64URLStringToBuffer(a.signature));
        },
        signMessageWithCrossAppWallet (e, param) {
            let { address: t, chainId: r } = param;
            let a = v === null || v === void 0 ? void 0 : v.linkedAccounts.some((e)=>"cross_app" === e.type && e.smartWallets.some((e)=>e.address === t));
            return wl({
                user: v,
                client: n,
                address: t,
                requesterAppId: ne.id,
                request: {
                    method: a ? "privy_signSmartWalletMessage" : "personal_sign",
                    params: [
                        e,
                        t
                    ],
                    chainId: r
                },
                reconnect: ze
            });
        },
        signTypedDataWithCrossAppWallet (e, param) {
            let { address: t, chainId: r } = param;
            let a = v === null || v === void 0 ? void 0 : v.linkedAccounts.some((e)=>"cross_app" === e.type && e.smartWallets.some((e)=>e.address === t)), i = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"])(e);
            return wl({
                user: v,
                client: n,
                address: t,
                requesterAppId: ne.id,
                request: {
                    method: a ? "privy_signSmartWalletTypedData" : "eth_signTypedData_v4",
                    params: [
                        t,
                        i
                    ],
                    chainId: r
                },
                reconnect: ze
            });
        },
        sendTransactionWithCrossAppWallet (e, param) {
            let { address: t } = param;
            let r = v === null || v === void 0 ? void 0 : v.linkedAccounts.some((e)=>"cross_app" === e.type && e.smartWallets.some((e)=>e.address === t));
            return wl({
                user: v,
                client: n,
                address: t,
                requesterAppId: ne.id,
                request: {
                    method: r ? "privy_sendSmartWalletTx" : "eth_sendTransaction",
                    params: [
                        e
                    ],
                    chainId: e.chainId
                },
                reconnect: ze
            });
        },
        signTransactionWithCrossAppWallet (e, param) {
            let { address: t } = param;
            let r = v === null || v === void 0 ? void 0 : v.linkedAccounts.some((e)=>"cross_app" === e.type && e.smartWallets.some((e)=>e.address === t));
            return wl({
                user: v,
                client: n,
                address: t,
                requesterAppId: ne.id,
                request: {
                    method: r ? "privy_signSmartWalletTx" : "eth_signTransaction",
                    params: [
                        e
                    ],
                    chainId: e.chainId
                },
                reconnect: ze
            });
        },
        isModalOpen: d || !!m,
        mfaMethods: ne.mfa.methods
    };
    Dc = Be.signMessage, qc = Be.signTypedData, Bc = async (e, t)=>await Me({
            transaction: e,
            ...t,
            signOnly: !1
        }), zc = async (e, t)=>({
            signature: (await Me({
                transaction: e,
                ...t,
                signOnly: !0
            })).hash
        });
    var _n_connectors_walletConnectors;
    let je = {
        privy: i,
        setAuthenticated: f,
        setUser: b,
        setIsNewUser: x,
        isNewUserThisSession: W,
        pendingTransaction: null,
        walletConnectionStatus: D,
        setWalletConnectionStatus: q,
        connectors: (_n_connectors_walletConnectors = (_n_connectors = n.connectors) === null || _n_connectors === void 0 ? void 0 : _n_connectors.walletConnectors) !== null && _n_connectors_walletConnectors !== void 0 ? _n_connectors_walletConnectors : [],
        rpcConfig: ne.rpcConfig,
        chains: ne.chains,
        appId: e.appId,
        showFiatPrices: "native-token" !== ne.embeddedWallets.priceDisplay.primary,
        clientAnalyticsId: n.clientAnalyticsId,
        onCustomAuthAuthenticated: _e,
        hideWalletUIs: Ae,
        isHeadlessSigning: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(be, [
            ne.embeddedWallets.showWalletUIs
        ]),
        emailOtpState: j,
        setEmailOtpState: H,
        smsOtpState: V,
        setSmsOtpState: K,
        oAuthState: J,
        setOAuthState: X,
        telegramAuthState: Q,
        setTelegramAuthState: ee,
        siweState: Y,
        setSiweState: Z,
        isHeadlessOAuthLoading: M,
        baseAccountSdk: S,
        setBaseAccountSdk: P,
        nativeTokenSymbolForChainId: (e)=>{
            var _ne_chains_find;
            return (_ne_chains_find = ne.chains.find((t)=>t.id === Number(e))) === null || _ne_chains_find === void 0 ? void 0 : _ne_chains_find.nativeCurrency.symbol;
        },
        initializeWalletProxy: async (e)=>{
            if (te) return te;
            let t = new Promise((e)=>{
                de.current = e;
            }), r = new Promise((t)=>setTimeout(()=>t(null), e)), n = await Promise.race([
                t,
                r
            ]);
            return de.current = null, n;
        },
        getAuthFlow: ()=>n.authFlow,
        getAuthMeta: ()=>{
            var _n_authFlow;
            return (_n_authFlow = n.authFlow) === null || _n_authFlow === void 0 ? void 0 : _n_authFlow.meta;
        },
        client: n,
        closePrivyModal: async function() {
            let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
                shouldCallAuthOnSuccess: !0,
                isSuccess: !1
            };
            let r, a = w && g && v;
            a && Ce.current && (r = Le(v)), "login" === ke.current ? t.shouldCallAuthOnSuccess && a && Ce.current ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onComplete", {
                user: v,
                isNewUser: W,
                wasAlreadyAuthenticated: !1,
                loginMethod: Ce.current,
                loginAccount: r !== null && r !== void 0 ? r : null
            }) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].USER_EXITED_AUTH_FLOW) : "link" === ke.current && r ? t.isSuccess && a && Ce.current ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onSuccess", {
                user: v,
                linkMethod: Ce.current,
                linkedAccount: r
            }) : Ce.current && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].USER_EXITED_LINK_FLOW, {
                linkMethod: Ce.current
            }) : "update" === ke.current && r ? t.isSuccess && a && Ce.current ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "update", "onSuccess", {
                user: v,
                updateMethod: Ce.current,
                updatedAccount: r
            }) : Ce.current && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "update", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].USER_EXITED_UPDATE_FLOW, {
                linkMethod: Ce.current
            }) : "connect-or-create" === ke.current && (E[0] ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "connectOrCreateWallet", "onSuccess", {
                wallet: E[0]
            }) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "connectOrCreateWallet", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].USER_EXITED_AUTH_FLOW));
            let i = N && Nl.has(N), o = N === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b2"] && oe.errorModalData && Nl.has(oe.errorModalData.previousScreen);
            if ((i || o) && oe.funding) {
                var _Nl_get;
                let t, r = (_Nl_get = Nl.get(N)) !== null && _Nl_get !== void 0 ? _Nl_get : null;
                if ("solana" === oe.funding.chainType) {
                    let e = ne.solanaRpcs[oe.funding.chain];
                    if (!e) return void console.warn("Unable to load solana rpc, skipping balance");
                    if (c(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bz"])) try {
                        t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bA"])({
                            rpc: e.rpc,
                            address: oe.funding.address
                        });
                    } catch (e) {
                        console.error("Unable to pull wallet balance");
                    }
                    else console.warn("Unable to load solana plugin, skipping balance");
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "fundSolanaWallet", "onUserExited", {
                        address: oe.funding.address,
                        fundingMethod: r,
                        chain: oe.funding.chain,
                        balance: t
                    });
                } else {
                    let n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"])(oe.funding.chain.id, ne.chains, ne.rpcConfig, {
                        appId: e.appId
                    });
                    try {
                        t = await n.getBalance({
                            address: oe.funding.address
                        });
                    } catch (e) {
                        console.error("Unable to pull wallet balance");
                    }
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "fundWallet", "onUserExited", {
                        address: oe.funding.address,
                        chain: oe.funding.chain,
                        fundingMethod: r,
                        balance: t
                    });
                }
            }
            se((e)=>({
                    ...e,
                    externalConnectWallet: {}
                })), ke.current = null, Ce.current = null, x(!1), h(!1), setTimeout(()=>{
                n.authFlow = void 0;
            }, 200);
        },
        openPrivyModal: Te,
        connectWallet: Ue,
        initLoginWithWallet: async (e, t, r, n)=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bB"])(e) ? (Ce.current = "siwe", Pe(e, t, r)) : (Ce.current = "siws", We(e, t, r, n));
        },
        loginWithWallet: async ()=>{
            let e, t, r;
            if (!w) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"];
            if (n.authFlow instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["X"] ? e = "siwe" : n.authFlow instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bC"] && (e = "siws"), !e) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must initialize SIWE/SIWS flow first.");
            if (null !== await n.getAccessToken()) try {
                ({ user: t } = await n.link()), Ce.current = e;
            } catch (t) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", t.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                    linkMethod: e
                }), t;
            }
            else try {
                ({ user: t, isNewUser: r } = await n.authenticate()), Ce.current = e;
            } catch (e) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].GENERIC_CONNECT_WALLET_ERROR), e;
            }
            b(t || v || null), x(r || !1), f(!0);
        },
        delegateWallet: async (param)=>{
            let { address: e, chainType: t, showDelegationUIs: r } = param;
            return new Promise(async (n, a)=>{
                let i = await Vc();
                if (!g || !v || !i) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated and have an embedded wallet to delegate actions.");
                if ("solana" !== t && "ethereum" !== t) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Only Solana and Ethereum embedded wallets are supported for delegation and revocation.");
                var _je_walletProxy;
                let o = (_je_walletProxy = je.walletProxy) !== null && _je_walletProxy !== void 0 ? _je_walletProxy : await je.initializeWalletProxy(15e3);
                if (!o) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Wallet proxy not initialized.");
                if (((param)=>{
                    let { address: e, user: t } = param;
                    return !!cl(t).find((t)=>t.address === e);
                })({
                    address: e,
                    user: v
                })) return n();
                let s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(v, e);
                if (!s) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Address to delegate is not associated with current user.");
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(s)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("useDelegatedActions is only supported for on-device execution and this app uses TEE execution. Use the useSessionSigners hook to provision server side access on behalf of your users. Learn more at https://docs.privy.io/recipes/tee-wallet-migration-guide");
                let l = sl({
                    address: e,
                    user: v
                }), c = ll({
                    address: e,
                    user: v
                }), d = async ()=>{
                    await o.createDelegatedAction({
                        accessToken: i,
                        rootWallet: c,
                        delegatedWallets: [
                            l
                        ]
                    }), await je.refreshSessionAndUser();
                };
                if (await je.recoverEmbeddedWallet({
                    address: e
                }), r) se({
                    delegatedActions: {
                        consent: {
                            address: e,
                            onDelegate: d,
                            onSuccess: async ()=>{
                                n();
                            },
                            onError: async (e)=>{
                                a(e);
                            }
                        }
                    }
                }), Te(ql);
                else try {
                    await d(), n();
                } catch (e) {
                    a(e);
                }
            });
        },
        revokeDelegatedWallets: async (param)=>{
            let { showDelegationUIs: e } = param;
            return new Promise(async (t, r)=>{
                if (!g || !v) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated and have an embedded wallet to revoke a delegated wallet.");
                let a = cl(v);
                if (0 === a.length) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User has no delegated wallets to revoke.");
                if (a.some(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("useDelegatedActions is only supported for on-device execution and this app uses TEE execution. Use the useSessionSigners hook to provision server side access on behalf of your users. Learn more at https://docs.privy.io/recipes/tee-wallet-migration-guide");
                let i = async ()=>{
                    await n.revokeDelegatedWallet(), await je.refreshSessionAndUser();
                };
                if (e) se({
                    delegatedActions: {
                        revoke: {
                            onRevoke: i,
                            onSuccess: async ()=>{
                                t();
                            },
                            onError: async (e)=>{
                                r(e);
                            }
                        }
                    }
                }), Te(Bl);
                else try {
                    await i(), t();
                } catch (e) {
                    r(e);
                }
            });
        },
        initLoginWithFarcaster: async (e, t)=>{
            let r = new Qi(e, t);
            n.startAuthFlow(r);
            try {
                Ce.current = "farcaster", await r.initializeFarcasterConnect();
            } catch (e) {
                throw "login" === ke.current ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR) : "link" === ke.current && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR, {
                    linkMethod: "farcaster"
                }), e;
            }
        },
        loginWithFarcaster: async ()=>{
            let e, t;
            if (!w) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"];
            if (!(n.authFlow instanceof Qi)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must initialize Farcaster flow first.");
            if (null !== await n.getAccessToken()) try {
                ({ user: e } = await n.link()), Ce.current = "farcaster";
            } catch (e) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                    linkMethod: "farcaster"
                }), e;
            }
            else try {
                ({ user: e, isNewUser: t } = await n.authenticate()), Ce.current = "farcaster";
            } catch (e) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), e;
            }
            b(e || null), x(t || !1), f(!0);
        },
        async crossAppAuthFlow (param) {
            let { appId: e, popup: t, action: r } = param;
            let a = "privy:".concat(e);
            Ce.current = a;
            let { url: i, stateCode: o, codeVerifier: s } = await async function(param) {
                let { api: e, appId: t } = param;
                let r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(), n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(), a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"])(r);
                try {
                    let { url: i } = await e.post(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["j"], {
                        provider: "privy:".concat(t),
                        redirect_to: window.location.href,
                        code_challenge: a,
                        state_code: n
                    });
                    return {
                        url: i,
                        stateCode: n,
                        codeVerifier: r
                    };
                } catch (e) {
                    throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
                }
            }({
                api: n.api,
                appId: e
            });
            if (!i) throw n.createAnalyticsEvent({
                eventName: "cross_app_auth_error",
                payload: {
                    error: "Unable to open cross-app auth popup",
                    appId: e
                }
            }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("No authorization URL returned for cross-app auth.");
            try {
                let l = await async function(param) {
                    let { url: e, popup: t } = param;
                    return t.location = e, new Promise((e, r)=>{
                        let n, a = setTimeout(()=>{
                            r(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Authorization request timed out after 2 minutes.")), i();
                        }, 12e4);
                        function i() {
                            t === null || t === void 0 ? void 0 : t.close(), window.removeEventListener("message", s);
                        }
                        let o = setInterval(()=>{
                            (t === null || t === void 0 ? void 0 : t.closed) && !n && (i(), clearInterval(o), clearTimeout(a), r(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User rejected request")));
                        }, 300);
                        function s(t) {
                            t.data && ("PRIVY_OAUTH_RESPONSE" === t.data.type && t.data.stateCode && t.data.authorizationCode && (clearTimeout(a), e(t.data), i()), "PRIVY_OAUTH_ERROR" === t.data.type && (clearTimeout(a), r(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"](t.data.error)), i()), t.data.type === hl && ((n = new BroadcastChannel(ul)).onmessage = s));
                        }
                        window.addEventListener("message", s);
                    });
                }({
                    url: i,
                    popup: t,
                    provider: a
                }), c = l.stateCode, d = l.authorizationCode;
                if (c !== o) throw n.createAnalyticsEvent({
                    eventName: "possible_phishing_attempt",
                    payload: {
                        provider: a,
                        storedStateCode: o !== null && o !== void 0 ? o : "",
                        returnedStateCode: c !== null && c !== void 0 ? c : ""
                    }
                }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Unexpected auth flow. This may be a phishing attempt.", void 0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].OAUTH_UNEXPECTED);
                let u = await async function(param) {
                    let { appId: e, stateCode: t, codeVerifier: r, authorizationCode: n, action: a, client: i } = param;
                    if (!n || !t) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("[Cross-App AuthFlow] Authorization and state codes code must be set prior to calling authenicate.");
                    if ("undefined" === n) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User denied confirmation during cross-app auth flow");
                    try {
                        var _s_oAuthTokens;
                        let o = new pl({
                            authorizationCode: n,
                            stateCode: t,
                            codeVerifier: r,
                            provider: "privy:".concat(e)
                        });
                        i.startAuthFlow(o);
                        let s = "link" === a ? await i.link() : await i.authenticate(), l = (_s_oAuthTokens = s.oAuthTokens) === null || _s_oAuthTokens === void 0 ? void 0 : _s_oAuthTokens.accessToken;
                        return console.debug(), l;
                    } catch (e) {
                        let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e);
                        if (t.privyErrorCode === __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].ACCOUNT_TRANSFER_REQUIRED) throw t;
                        if (t.privyErrorCode) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"](t.message || "Invalid code during cross-app auth flow.", void 0, t.privyErrorCode);
                        if ("User denied confirmation during cross-app auth flow" === t.message) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Invalid code during cross-app auth flow.", void 0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].OAUTH_USER_DENIED);
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Invalid code during cross-app auth flow.", void 0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR);
                    }
                }({
                    appId: e,
                    codeVerifier: s,
                    stateCode: c,
                    authorizationCode: d,
                    action: r,
                    client: n
                });
                u && n.storeProviderAccessToken(e, u);
                let h = await je.refreshSessionAndUser();
                if (!h) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Unable to update user");
                return n.createAnalyticsEvent({
                    eventName: "cross_app_auth_completed",
                    payload: {
                        providerAppId: e
                    }
                }), h;
            } catch (e) {
                throw n.createAnalyticsEvent({
                    eventName: "cross_app_auth_error",
                    payload: {
                        error: e.toString(),
                        provider: a
                    }
                }), e;
            }
        },
        async initLoginWithOAuth (e, t, r) {
            if (Ce.current = e, !(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["N"])()) return void Te(Ql);
            if ("google" === e && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bD"])(window.navigator.userAgent)) return void Te(Ql);
            "twitter" === e && window.opener && window.opener.postMessage({
                type: hl
            }, "*"), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["H"]), __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["O"]);
            let a = new ao({
                provider: e,
                disableSignup: !!r,
                withPrivyUi: !0,
                customOAuthRedirectUrl: ne.customOAuthRedirectUrl
            });
            t && a.addCaptchaToken(t), n.startAuthFlow(a);
            let i = await n.authFlow.getAuthorizationUrl();
            if (i && i.url) if ("twitter" === e && __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$react$2d$device$2d$detect$2f$dist$2f$lib$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAndroid"] && (i.url = i.url.replace("x.com", "twitter.com")), "chrome-extension:" === window.location.protocol && ro()) try {
                let { privyOAuthCode: e, privyOAuthState: t } = await no(i.url);
                Te(Ec), a.meta.stateCode = t, a.meta.authorizationCode = e;
            } catch (e) {
                throw console.error("OAuth in chrome extension flow failed:", e), e;
            }
            else window.location.assign(i.url);
        },
        async initLoginWithTelegram (e, t) {
            if (!w) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"];
            Ce.current = "telegram";
            let r = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bu"](e, t);
            n.startAuthFlow(r), ee({
                status: "loading"
            }), r.meta.telegramWebAppData = void 0, r.meta.telegramAuthResult = await new Promise((e, t)=>ne.loginConfig.telegramAuthConfiguration ? window.Telegram ? void window.Telegram.Login.auth({
                    bot_id: ne.loginConfig.telegramAuthConfiguration.botId,
                    request_access: !0
                }, (r)=>r ? e(r) : ("link" === ke.current ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                        linkMethod: "telegram"
                    }) : "login" === ke.current ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].INVALID_CREDENTIALS) : "update" === ke.current && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_UPDATE_ACCOUNT), t(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Telegram auth failed or was canceled by the client")))) : t(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Telegram was not initialized")) : t(new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Telegram Auth configuration is not loaded")));
        },
        async loginWithTelegram (e) {
            var _n_authFlow_meta;
            let t, r;
            if (!(n.authFlow instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bu"])) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must initialize Telegram flow before calling loginWithTelegram");
            (_n_authFlow_meta = n.authFlow.meta).captchaToken || (_n_authFlow_meta.captchaToken = e === null || e === void 0 ? void 0 : e.captchaToken);
            let a = await Vc(), i = (e === null || e === void 0 ? void 0 : e.intent) || ke.current;
            if ("login" === i) try {
                let e = await n.authenticate();
                t = e.user, r = e.isNewUser, Ce.current = "telegram";
            } catch (e) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), e;
            }
            else {
                if ("link" !== i) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Unknown auth intent");
                try {
                    t = (await n.link()).user, Ce.current = "telegram";
                } catch (e) {
                    throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                        linkMethod: "telegram"
                    }), e;
                }
            }
            b(t), x(r || !1), f(!0), ee({
                status: "done"
            });
            let o = (t === null || t === void 0 ? void 0 : t.linkedAccounts.find((param)=>{
                let { type: e } = param;
                return "telegram" === e;
            })) || null;
            return {
                user: t,
                isNewUser: r || !1,
                wasAlreadyAuthenticated: !!a,
                loginAccount: o
            };
        },
        async loginWithOAuth (e) {
            let t, r, a;
            if (!(n.authFlow instanceof ao)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must initialize OAuth flow before calling loginWithOAuth");
            let i = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["S"]), o = n.authFlow.meta.stateCode;
            if (i !== o) throw n.createAnalyticsEvent({
                eventName: "possible_phishing_attempt",
                payload: {
                    provider: e,
                    storedStateCode: i !== null && i !== void 0 ? i : "",
                    returnedStateCode: o !== null && o !== void 0 ? o : ""
                }
            }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Unexpected auth flow. This may be a phishing attempt.", void 0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].OAUTH_UNEXPECTED);
            if (null !== await n.getAccessToken()) try {
                let r = await n.link();
                t = r.user, a = r.oAuthTokens, Ce.current = e;
            } catch (t) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", t.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                    linkMethod: e
                }), t;
            }
            else try {
                let i = await n.authenticate();
                t = i.user, r = i.isNewUser, a = i.oAuthTokens, Ce.current = e;
            } catch (t) {
                throw "login" === ke.current ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", t.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR) : "link" === ke.current && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", t.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                    linkMethod: e
                }), t;
            }
            return b(t), x(r || !1), f(!0), a && t && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "oAuthAuthorization", "onOAuthTokenGrant", {
                oAuthTokens: a,
                user: t
            }), a;
        },
        passkeyAuthState: z,
        setPasskeyAuthState: B,
        async initSignupWithPasskey (param) {
            let { captchaToken: e, withPrivyUi: t } = param;
            let r = new uo({
                captchaToken: e,
                setPasskeyAuthState: B
            });
            n.startAuthFlow(r), ke.current = "login";
            try {
                Ce.current = "passkey", B({
                    status: "generating-challenge"
                }), await r.initRegisterFlow(t), B({
                    status: "awaiting-passkey"
                });
            } catch (e) {
                throw B({
                    status: "error",
                    error: e
                }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), e;
            }
        },
        async signupWithPasskey () {
            let e, t;
            if (!w) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"];
            if (!(n.authFlow instanceof uo)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must initialize Passkey flow first.");
            if ("passkey" !== Ce.current) {
                let e = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must init login with Passkey flow first.");
                throw B({
                    status: "error",
                    error: e
                }), e;
            }
            let r = await Vc();
            try {
                Ce.current = "passkey", B({
                    status: "awaiting-passkey"
                }), { user: e, isNewUser: t } = await n.authenticate();
            } catch (e) {
                throw B({
                    status: "error",
                    error: e
                }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), e;
            }
            b(e), x(t || !1), f(!0), B({
                status: "done"
            });
            let a = (e === null || e === void 0 ? void 0 : e.linkedAccounts.find((param)=>{
                let { type: e } = param;
                return "passkey" === e;
            })) || null;
            return {
                user: e,
                isNewUser: t || !1,
                wasAlreadyAuthenticated: !!r,
                loginAccount: a
            };
        },
        async initLoginWithPasskey (param) {
            let { captchaToken: e, withPrivyUi: t } = param;
            let r = new uo({
                captchaToken: e,
                setPasskeyAuthState: B
            });
            n.startAuthFlow(r), ke.current = "login";
            try {
                Ce.current = "passkey", B({
                    status: "generating-challenge"
                }), await r.initAuthenticationFlow(t), B({
                    status: "awaiting-passkey"
                });
            } catch (e) {
                throw B({
                    status: "error",
                    error: e
                }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), e;
            }
        },
        async loginWithPasskey (e) {
            let t, r;
            if (!w) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"];
            if (!(n.authFlow instanceof uo)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must initialize Passkey flow first.");
            if ((e === null || e === void 0 ? void 0 : e.credentialIds) && (n.authFlow.meta.allowedCredentialsIds = e.credentialIds), "passkey" !== Ce.current) {
                let e = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must init login with Passkey flow first.");
                throw B({
                    status: "error",
                    error: e
                }), e;
            }
            let a = await Vc();
            try {
                Ce.current = "passkey", B({
                    status: "awaiting-passkey"
                }), { user: t, isNewUser: r } = await n.authenticate();
            } catch (e) {
                throw B({
                    status: "error",
                    error: e
                }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), e;
            }
            b(t), x(r || !1), f(!0), B({
                status: "done"
            });
            let i = (t === null || t === void 0 ? void 0 : t.linkedAccounts.find((param)=>{
                let { type: e } = param;
                return "passkey" === e;
            })) || null;
            return {
                user: t,
                isNewUser: r || !1,
                wasAlreadyAuthenticated: !!a,
                loginAccount: i
            };
        },
        async initLinkWithPasskey (e) {
            let t = new uo({
                captchaToken: e
            });
            n.startAuthFlow(t), ke.current = "link", Ce.current = "passkey", B({
                status: "generating-challenge"
            });
            try {
                await t.initLinkFlow(), B({
                    status: "awaiting-passkey"
                });
            } catch (e) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR, {
                    linkMethod: "passkey"
                }), B({
                    status: "error",
                    error: e
                }), e;
            }
        },
        async linkWithPasskey () {
            let e;
            if (!w) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"];
            if (!(n.authFlow instanceof uo)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must initialize Passkey flow first.");
            if ("passkey" !== Ce.current) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must init login with Passkey flow first.");
            try {
                Ce.current = "passkey", { user: e } = await n.link();
            } catch (e) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                    linkMethod: "passkey"
                }), e;
            }
            return b(e || v || null), B({
                status: "done"
            }), e;
        },
        async initLoginWithHeadlessOAuth (e, t, r) {
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["N"])()) throw Error("It looks like you're using an in-app browser.  To log in, please try again using an external browser.");
            if ("google" === e && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bD"])(window.navigator.userAgent)) throw Error("It looks like you're using an in-app browser.  To log in, please try again using an external browser.");
            let a = new ao({
                provider: e,
                withPrivyUi: !1,
                disableSignup: r !== null && r !== void 0 ? r : !1,
                customOAuthRedirectUrl: ne.customOAuthRedirectUrl
            });
            t && a.addCaptchaToken(t), X({
                status: "loading"
            });
            let i = await n.startAuthFlow(a).getAuthorizationUrl();
            if (i === null || i === void 0 ? void 0 : i.url) if ("chrome-extension:" === window.location.protocol && ro()) try {
                let { privyOAuthCode: e, privyOAuthState: t } = await no(i.url);
                a.meta.stateCode = t, a.meta.authorizationCode = e, await this.loginWithHeadlessOAuth(a.meta);
            } catch (e) {
                throw X({
                    status: "error",
                    error: e
                }), e;
            }
            else window.location.assign(i.url);
        },
        async loginWithHeadlessOAuth (e) {
            let t, r, a;
            L(!0), X({
                status: "loading"
            }), n.startAuthFlow(new ao({
                ...e,
                customOAuthRedirectUrl: ne.customOAuthRedirectUrl
            }));
            let i = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["S"]), o = e.stateCode;
            if (i !== o) throw n.createAnalyticsEvent({
                eventName: "possible_phishing_attempt",
                payload: {
                    provider: e.provider,
                    storedStateCode: i !== null && i !== void 0 ? i : "",
                    returnedStateCode: o !== null && o !== void 0 ? o : ""
                }
            }), L(!1), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Unexpected auth flow. This may be a phishing attempt.", void 0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].OAUTH_UNEXPECTED);
            if (null !== await n.getAccessToken()) try {
                ({ user: t, oAuthTokens: a } = await n.link()), Ce.current = e.provider;
                let r = Le(t);
                t && r && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onSuccess", {
                    user: t,
                    linkMethod: Ce.current,
                    linkedAccount: r
                });
            } catch (t) {
                throw L(!1), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", t.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                    linkMethod: e.provider
                }), t;
            }
            else try {
                ({ user: t, isNewUser: r, oAuthTokens: a } = await n.authenticate()), Ce.current = e.provider;
                let i = Le(t);
                t && i && void 0 !== r && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onComplete", {
                    user: t,
                    isNewUser: r,
                    wasAlreadyAuthenticated: !1,
                    loginMethod: Ce.current,
                    loginAccount: i
                });
            } catch (e) {
                throw L(!1), X({
                    status: "error",
                    error: e
                }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), e;
            }
            return b(t), x(r || !1), f(!0), L(!1), X({
                status: "done"
            }), a && t && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "oAuthAuthorization", "onOAuthTokenGrant", {
                oAuthTokens: a,
                user: t
            }), t !== null && t !== void 0 ? t : void 0;
        },
        initLoginWithEmail: async (param)=>{
            let { email: e, captchaToken: t, disableSignup: r, withPrivyUi: a } = param;
            let i = new Ji({
                email: e,
                captchaToken: t,
                disableSignup: r
            });
            n.startAuthFlow(i);
            try {
                Ce.current = "email", H({
                    status: "sending-code"
                }), await i.sendCodeEmail({
                    withPrivyUi: a
                }), H({
                    status: "awaiting-code-input"
                });
            } catch (e) {
                throw H({
                    status: "error",
                    error: e
                }), "login" === ke.current ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR) : "link" === ke.current && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                    linkMethod: "email"
                }), e;
            }
        },
        initUpdateEmail: async (param)=>{
            let { oldAddress: e, newAddress: t, captchaToken: r } = param;
            let a = new Xi(e, t, r);
            n.startAuthFlow(a);
            try {
                await a.sendCodeEmail({
                    withPrivyUi: !0
                });
            } catch (e) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "update", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR, {
                    linkMethod: Ce.current
                });
            }
        },
        initUpdatePhone: async (e, t, r)=>{
            let a = new po(e, t, r);
            n.startAuthFlow(a);
            try {
                await a.sendSmsCode({
                    withPrivyUi: !0
                });
            } catch (e) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "update", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR, {
                    linkMethod: Ce.current
                });
            }
        },
        initLoginWithSms: async (param)=>{
            let { phoneNumber: e, captchaToken: t, disableSignup: r, withPrivyUi: a } = param;
            K({
                status: "sending-code"
            });
            let i = new ho({
                phoneNumber: e,
                captchaToken: t,
                disableSignup: r
            });
            n.startAuthFlow(i);
            try {
                Ce.current = "sms", await i.sendSmsCode({
                    withPrivyUi: a
                }), K({
                    status: "awaiting-code-input"
                });
            } catch (e) {
                throw K({
                    status: "error",
                    error: e
                }), "login" === ke.current ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR) : "link" === ke.current && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                    linkMethod: "sms"
                }), e;
            }
        },
        resendEmailCode: async ()=>{
            var _n_authFlow;
            await ((_n_authFlow = n.authFlow) === null || _n_authFlow === void 0 ? void 0 : _n_authFlow.sendCodeEmail({
                withPrivyUi: !0
            }));
        },
        resendSmsCode: async ()=>{
            var _n_authFlow;
            await ((_n_authFlow = n.authFlow) === null || _n_authFlow === void 0 ? void 0 : _n_authFlow.sendSmsCode({
                withPrivyUi: !0
            }));
        },
        loginWithCode: async (e)=>{
            let t, r;
            function a(e) {
                n.authFlow instanceof Ji ? H(e) : n.authFlow instanceof ho && K(e);
            }
            if (a({
                status: "submitting-code"
            }), !w) {
                let e = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ac"];
                throw a({
                    status: "error",
                    error: e
                }), e;
            }
            if (n.authFlow instanceof Ji) n.authFlow.meta.emailCode = e.trim();
            else {
                if (!(n.authFlow instanceof ho)) {
                    let e = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must initialize a passwordless code flow first");
                    throw a({
                        status: "error",
                        error: e
                    }), e;
                }
                n.authFlow.meta.smsCode = e.trim();
            }
            let i = await Vc();
            if ("link" === ke.current) try {
                ({ user: t } = await n.link());
            } catch (e) {
                throw a({
                    status: "error",
                    error: e
                }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                    linkMethod: Ce.current
                }), e;
            }
            else if ("update" === ke.current) try {
                ({ user: t } = await n.link());
            } catch (e) {
                throw a({
                    status: "error",
                    error: e
                }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "update", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_UPDATE_ACCOUNT, {
                    linkMethod: Ce.current
                }), e;
            }
            else try {
                ({ user: t, isNewUser: r } = await n.authenticate());
            } catch (e) {
                throw a({
                    status: "error",
                    error: e
                }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), e;
            }
            let o = t || v;
            b(o || null), x(r || !1), f(!0), a({
                status: "done"
            });
            let s = null;
            return n.authFlow instanceof Ji ? s = (o === null || o === void 0 ? void 0 : o.linkedAccounts.find((param)=>{
                let { type: e } = param;
                return "email" === e;
            })) || null : n.authFlow instanceof ho && (s = (o === null || o === void 0 ? void 0 : o.linkedAccounts.find((param)=>{
                let { type: e } = param;
                return "phone" === e;
            })) || null), {
                user: o,
                isNewUser: r || !1,
                wasAlreadyAuthenticated: !!i,
                linkedAccount: s
            };
        },
        generateSiweMessage: async (param)=>{
            let { address: e, chainId: t, captchaToken: r } = param;
            ke.current = g ? "link" : "login", Ce.current = "siwe", Z({
                status: "generating-message"
            });
            let a = await n.generateSiweNonce({
                address: e,
                captchaToken: r
            });
            return Z({
                status: "awaiting-signature"
            }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bE"])({
                address: e,
                chainId: t.replace("eip155:", ""),
                nonce: a
            });
        },
        generateSiweMessageForSmartWallet: async (param)=>{
            let { address: e, chainId: t } = param;
            let r = await n.generateSiweNonce({
                address: e
            });
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bE"])({
                address: e,
                chainId: t.replace("eip155:", ""),
                nonce: r
            });
        },
        linkSmartWallet: async (param)=>{
            let { message: e, signature: t, smartWalletType: r, smartWalletVersion: a } = param;
            let i;
            var _ref;
            i = await n.linkSmartWallet({
                message: e,
                signature: t,
                smartWalletType: r,
                smartWalletVersion: a
            }), b((i = (_ref = await je.refreshSessionAndUser()) !== null && _ref !== void 0 ? _ref : i) || v || null);
        },
        loginWithSiwe: async (param)=>{
            let { message: e, signature: t, captchaToken: r, disableSignup: a } = param;
            let i, o = null;
            try {
                if (v) throw Error("User already authenticated");
                let s = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["X"](n, void 0, r, a, {
                    message: e,
                    signature: t
                });
                n.startAuthFlow(s), Ce.current = "siwe", ke.current = "login", Z({
                    status: "submitting-signature"
                });
                let l = await n.authenticate();
                if ({ user: o, isNewUser: i } = l, !o) throw Error("Authentication failed - no user returned");
            } catch (e) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), Z({
                    status: "error",
                    error: e
                }), e;
            }
            return b(o), x(i || !1), f(!0), Z({
                status: "done"
            }), ke.current = null, Ce.current = null, {
                user: o,
                isNewUser: i || !1
            };
        },
        linkWithSiwe: async (param)=>{
            let { message: e, signature: t, chainId: r, walletClientType: a, connectorType: i } = param;
            let o;
            Ne("siwe");
            let s = null;
            try {
                var _ref;
                Z({
                    status: "submitting-signature"
                }), o = await n.linkWithSiwe({
                    message: e,
                    signature: t,
                    chainId: r,
                    walletClientType: a,
                    connectorType: i
                }), o = (_ref = await je.refreshSessionAndUser()) !== null && _ref !== void 0 ? _ref : o, Z({
                    status: "done"
                }), (s = Le(o) || null) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onSuccess", {
                    user: o,
                    linkMethod: "siwe",
                    linkedAccount: s
                });
            } catch (e) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["br"])(ge, "linkAccount", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].FAILED_TO_LINK_ACCOUNT, {
                    linkMethod: "siwe"
                }), ke.current = null, Ce.current = null, Z({
                    status: "error",
                    error: e
                }), e;
            }
            let l = o || v;
            return b(l || null), ke.current = null, Ce.current = null, {
                user: l,
                linkedAccount: s
            };
        },
        refreshSessionAndUser: async ()=>{
            let e = await n.getAuthenticatedUser();
            return f(!!e), b(e), e;
        },
        walletProxy: te,
        createAnalyticsEvent: (param)=>{
            let { eventName: e, payload: t, timestamp: r } = param;
            return n.createAnalyticsEvent({
                eventName: e,
                payload: t,
                timestamp: r
            });
        },
        acceptTerms: async ()=>{
            let e = await n.acceptTerms();
            return b(e), e;
        },
        getUsdTokenPrice: (e)=>n.getUsdTokenPrice(e),
        getUsdPriceForSol: ()=>n.getUsdPriceForSol(),
        getSplTokenMetadata: (e)=>n.getSplTokenMetadata(e),
        recoverEmbeddedWallet: async (e)=>new Promise(async (t, r)=>{
                if (!v) return void t(!0);
                let a = (e === null || e === void 0 ? void 0 : e.address) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(v, e.address) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(v) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"])(v).at(0) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["j"])(v).at(0);
                if (!a || (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(a)) return void t(!0);
                let i = await Vc();
                if (!i || !te || !a) return void r(Error("Must have valid access token and Privy wallet to recover wallet"));
                let { entropyId: o, entropyIdVerifier: s } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(v, a);
                try {
                    await te.connect({
                        accessToken: i,
                        entropyId: o,
                        entropyIdVerifier: s
                    }), t(!0);
                } catch (e) {
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aO"])(e) && "privy" === a.recoveryMethod) {
                        let e;
                        n.createAnalyticsEvent({
                            eventName: "embedded_wallet_pinless_recovery_started",
                            payload: {
                                walletAddress: a.address
                            }
                        });
                        try {
                            e = await te.recover({
                                entropyId: o,
                                entropyIdVerifier: s,
                                accessToken: i
                            });
                        } catch (e) {
                            return void r(e);
                        }
                        e.entropyId || r(Error("Unable to recover wallet")), n.createAnalyticsEvent({
                            eventName: "embedded_wallet_recovery_completed",
                            payload: {
                                walletAddress: a.address
                            }
                        }), t(!0);
                    } else (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aO"])(e) && "privy" !== a.recoveryMethod && "privy-v2" !== a.recoveryMethod ? (se({
                        recoverWallet: {
                            entropyId: o,
                            entropyIdVerifier: s,
                            onFailure: r,
                            onSuccess: ()=>t(!0)
                        },
                        recoveryOAuthStatus: {
                            provider: a.recoveryMethod,
                            action: "recover",
                            shouldCreateEth: !1,
                            shouldCreateSol: !1
                        }
                    }), Te((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bF"])(a.recoveryMethod))) : r(e);
                }
            }),
        setReadyToTrue: (e)=>{
            y(!0), le === null || le === void 0 ? void 0 : le(e);
        },
        updateWallets: ()=>Oe(),
        fundWallet: async (e, t)=>{
            se({
                funding: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"])({
                    address: e,
                    appConfig: ne,
                    fundWalletConfig: t,
                    methodScreen: __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aH"]
                })
            }), Te(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aH"]);
        },
        openModal: Te,
        requestFarcasterSignerStatus: async (e)=>{
            var _v_farcaster;
            let t = await Vc(), r = v === null || v === void 0 ? void 0 : v.linkedAccounts.find((e)=>"wallet" === e.type && "privy" === e.walletClientType);
            if (!t) throw Error("Must have valid access token to connect with Farcaster");
            if (!te || !r) throw Error("Must have an embedded wallet to use Farcaster signers");
            if (!(v === null || v === void 0 ? void 0 : (_v_farcaster = v.farcaster) === null || _v_farcaster === void 0 ? void 0 : _v_farcaster.fid)) throw Error("Must have Farcaster account to use Farcaster signers");
            let a = await n.requestFarcasterSignerStatus(e);
            return "approved" === a.status && b(await n.getAuthenticatedUser() || v || null), a;
        },
        connectCoinbaseSmartWallet: async ()=>{
            var _n_connectors, _n_connectors1;
            ne.externalWallets.coinbaseWallet.config.preference = {
                ...ne.externalWallets.coinbaseWallet.config.preference,
                options: "smartWalletOnly"
            };
            let e = ((_n_connectors = n.connectors) === null || _n_connectors === void 0 ? void 0 : _n_connectors.findWalletConnector("coinbase_wallet", "coinbase_smart_wallet")) || ((_n_connectors1 = n.connectors) === null || _n_connectors1 === void 0 ? void 0 : _n_connectors1.findWalletConnector("coinbase_wallet", "coinbase_wallet"));
            if (e) return e.updateConnectionPreference("smartWalletOnly"), Ue(e);
            await Se("coinbase_wallet", "coinbase_smart_wallet");
        },
        connectBaseAccount: async ()=>{
            var _n_connectors;
            let e = (_n_connectors = n.connectors) === null || _n_connectors === void 0 ? void 0 : _n_connectors.findWalletConnector("base_account", "base_account");
            if (e) return Ue(e);
            await Se("base_account", "base_account");
        },
        initiateAccountTransfer: async (param)=>{
            let { nonce: e, account: t, accountType: r, externalWalletMetadata: a, telegramAuthResult: i, telegramWebAppData: o, farcasterEmbeddedAddress: s, oAuthUserInfo: l } = param;
            let c = await n.sendAccountTransferRequest({
                nonce: e,
                account: t,
                accountType: r,
                externalWalletMetadata: a,
                telegramAuthResult: i,
                telegramWebAppData: o,
                farcasterEmbeddedAddress: s,
                oAuthUserInfo: l
            });
            return b(c), c;
        },
        inProgressAuthFlowRef: ke,
        inProgressLoginOrLinkMethodRef: Ce
    };
    jc = je.recoverEmbeddedWallet, je.recoverEmbeddedWallet;
    let He = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            wallets: E,
            ready: ue && fe
        }), [
        E,
        ue,
        fe
    ]), $e = n.authFlow instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bu"], Ge = !ne.headless && ne.captchaEnabled && !g && (w || $e); /*#__PURE__*/ 
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Fc.Provider, {
        value: !0,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"].Provider, {
            value: Be,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bG"].Provider, {
                value: ge,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bH"].Provider, {
                    value: He,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bI"], {
                        ...ne,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["I"].Provider, {
                            value: je,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bJ"], {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bK"], {
                                        data: oe,
                                        setModalData: se,
                                        setInitialScreen: R,
                                        initialScreen: N,
                                        authenticated: g,
                                        open: d,
                                        children: [
                                            e.children,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Mc, {
                                                customAuth: ne.customAuth
                                            }),
                                            Ge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Jo, {
                                                delayedExecution: !1
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Js, {}),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Ol, {
                                                disabled: ne.embeddedWallets.disableAutomaticMigration
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Ms, {
                                                palette: ne.appearance.palette || {}
                                            }),
                                            !ne.render.standalone && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Ks, {
                                                open: d
                                            })
                                        ]
                                    })
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ol, {
                                    appId: e.appId,
                                    appClientId: e.clientId,
                                    clientAnalyticsId: n.clientAnalyticsId,
                                    origin: n.apiUrl,
                                    mfaMethods: v === null || v === void 0 ? void 0 : v.mfaMethods,
                                    mfaPromise: we,
                                    mfaSubmitPromise: ye,
                                    onLoad: re,
                                    onLoadFailed: ()=>null
                                }),
                                ne.loginConfig.telegramAuthConfiguration && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aw"], {
                                    $if: !0,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Zs, {
                                        scriptHost: e.apiUrl || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a6"],
                                        botUsername: ne.loginConfig.telegramAuthConfiguration.botName
                                    })
                                })
                            ]
                        })
                    })
                })
            })
        })
    });
};
const Qc = ()=>{
    let { user: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { walletProxy: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        recover: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (r)=>{
            if (!t) throw Error("Wallet proxy is not ready");
            let n = await Vc();
            if (!e || !n) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be logged in before attempting to modify the recovery method.");
            let { entropyId: a, entropyIdVerifier: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])(e);
            try {
                await t.recover({
                    entropyId: a,
                    entropyIdVerifier: i,
                    accessToken: n,
                    ...r
                });
            } catch (e) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Unable to recover wallets");
            }
        }, [
            t,
            e
        ])
    };
}, ed = ()=>{
    let { client: e, setAuthenticated: t, setUser: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            init: async ()=>{
                if (!e) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must initialize Privy client first.");
                let t = new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$frame$2d$Dh$2d$xhHMG$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"];
                return e.startAuthFlow(t), await t.init();
            },
            login: async (param)=>{
                let { fid: n, message: a, signature: i } = param;
                if (!e) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must initialize Privy client first.");
                if (!(e.authFlow instanceof __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$frame$2d$Dh$2d$xhHMG$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["F"])) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must initialize Farcaster Mini App flow first.");
                e.authFlow.setAuthData({
                    message: a,
                    signature: i,
                    fid: n
                });
                let { user: o } = await e.authenticate();
                if (!o) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Failed to login with Farcaster V2");
                return r(o), t(!0), {
                    user: o
                };
            }
        }), [
        e,
        r,
        t
    ]);
}, td = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            getAccessTokenForProvider: (param)=>{
                let { appId: e } = param;
                try {
                    let t = __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].get((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"])(e));
                    if ("string" != typeof t) return {
                        token: null
                    };
                    {
                        let r = new mo(t);
                        return r.isExpired() ? (__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"].del((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"])(e)), {
                            token: null
                        }) : {
                            token: r.value
                        };
                    }
                } catch (e) {
                    return console.error(e), {
                        token: null
                    };
                }
            }
        }), []), rd = (e)=>{
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("login", e);
    let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["az"])(), { ready: n, user: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { initLoginWithHeadlessOAuth: i, loginWithHeadlessOAuth: o, oAuthState: l, setOAuthState: c, isHeadlessOAuthLoading: d } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), u = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (e)=>{
        try {
            if (t.enabled && "success" !== t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
            return await i(e.provider, t.token, e.disableSignup);
        } catch (e) {
            throw c({
                status: "error",
                error: e
            }), e;
        }
    }, [
        i,
        t
    ]), h = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        let e = co();
        try {
            if (!e.inProgress) throw Error("Cannot login with OAuth because no OAuth flow is in progress");
            let t = e.provider;
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(t)) {
                if (a && a.linkedAccounts.some((e)=>e.type === t)) return console.warn("User is already logged in with this OAuth provider"), a;
            } else if (a && t in a && a[t]) return console.warn("User is already logged in with this OAuth provider"), a;
            if (e.popupFlow) return;
        } catch (e) {
            throw c({
                status: "error",
                error: e
            }), e;
        }
        try {
            return await o(e);
        } catch (e) {
            throw c({
                status: "error",
                error: e
            }), e;
        } finally{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bg"])();
        }
    }, [
        o
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let e = co();
        n && r && e.inProgress && !e.withPrivyUi && !e.popupFlow && h().catch(()=>{});
    }, [
        n,
        r
    ]), {
        initOAuth: u,
        loading: d,
        state: l
    };
}, nd = (e)=>{
    let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), { emailOtpState: r, setEmailOtpState: n, initLoginWithEmail: a, loginWithCode: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        sendCode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { email: r, disableSignup: i } = param;
            try {
                let e;
                if (!r) throw Error("Email required to send OTP code");
                if (t.enabled && "error" === t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
                return t.enabled && "success" !== t.status && (t.execute(), e = await t.waitForResult()), await a({
                    email: r,
                    captchaToken: e,
                    disableSignup: i,
                    withPrivyUi: !1
                });
            } catch (r) {
                var _e_onError;
                throw n({
                    status: "error",
                    error: r
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, r.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), r;
            }
        }, [
            a
        ]),
        loginWithCode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { code: r } = param;
            try {
                var _e_onComplete;
                if (t.enabled && "error" === t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
                let { user: n, isNewUser: a, wasAlreadyAuthenticated: o, linkedAccount: s } = await i(r);
                e === null || e === void 0 ? void 0 : (_e_onComplete = e.onComplete) === null || _e_onComplete === void 0 ? void 0 : _e_onComplete.call(e, {
                    user: n,
                    isNewUser: a,
                    wasAlreadyAuthenticated: o,
                    loginMethod: "email",
                    loginAccount: s
                });
            } catch (r) {
                var _e_onError;
                throw n({
                    status: "error",
                    error: r
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, r.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), r;
            }
        }, [
            i,
            t.status
        ]),
        state: r
    };
}, ad = (e)=>{
    let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), { initSignupWithPasskey: r, signupWithPasskey: n, passkeyAuthState: a, setPasskeyAuthState: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        signupWithPasskey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
            try {
                var _e_onComplete;
                let a;
                if (t.enabled && "error" === t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
                t.enabled && "success" !== t.status && (t.execute(), a = await t.waitForResult()), await r({
                    captchaToken: a,
                    withPrivyUi: !1
                });
                let { user: i, isNewUser: o, wasAlreadyAuthenticated: s, loginAccount: l } = await n();
                e === null || e === void 0 ? void 0 : (_e_onComplete = e.onComplete) === null || _e_onComplete === void 0 ? void 0 : _e_onComplete.call(e, {
                    user: i,
                    isNewUser: o,
                    wasAlreadyAuthenticated: s,
                    loginMethod: "passkey",
                    loginAccount: l
                });
            } catch (t) {
                var _e_onError;
                throw i({
                    status: "error",
                    error: t
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, t.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), t;
            }
        }, [
            n,
            t.status
        ]),
        state: a
    };
}, id = (e)=>{
    let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), { initLoginWithPasskey: r, loginWithPasskey: n, passkeyAuthState: a, setPasskeyAuthState: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        loginWithPasskey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (a)=>{
            try {
                var _e_onComplete;
                let i;
                if (t.enabled && "error" === t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
                t.enabled && "success" !== t.status && (t.execute(), i = await t.waitForResult()), await r({
                    captchaToken: i,
                    withPrivyUi: !1
                });
                let { user: o, isNewUser: s, wasAlreadyAuthenticated: l, loginAccount: c } = await n(a);
                e === null || e === void 0 ? void 0 : (_e_onComplete = e.onComplete) === null || _e_onComplete === void 0 ? void 0 : _e_onComplete.call(e, {
                    user: o,
                    isNewUser: s,
                    wasAlreadyAuthenticated: l,
                    loginMethod: "passkey",
                    loginAccount: c
                });
            } catch (a) {
                var _e_onError;
                throw i({
                    status: "error",
                    error: a
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, a.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), a;
            }
        }, [
            n,
            t.status
        ]),
        state: a
    };
}, od = (e)=>{
    let { initLinkWithPasskey: t, linkWithPasskey: r, passkeyAuthState: n, setPasskeyAuthState: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        linkWithPasskey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
            try {
                var _e_onSuccess;
                await t();
                let n = await r();
                if (!n) throw Error("Error, user not found");
                let a = n.linkedAccounts.filter((e)=>"passkey" === e.type).sort((e, t)=>t.latestVerifiedAt.getTime() - e.latestVerifiedAt.getTime())[0];
                e === null || e === void 0 ? void 0 : (_e_onSuccess = e.onSuccess) === null || _e_onSuccess === void 0 ? void 0 : _e_onSuccess.call(e, {
                    user: n,
                    linkMethod: "passkey",
                    linkedAccount: a
                });
            } catch (t) {
                var _e_onError;
                throw a({
                    status: "error",
                    error: t
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, t.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR, {
                    linkMethod: "passkey"
                }), t;
            }
        }, [
            r
        ]),
        state: n
    };
}, sd = (e)=>{
    let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), { smsOtpState: r, setSmsOtpState: n, initLoginWithSms: a, loginWithCode: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        sendCode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { phoneNumber: r, disableSignup: i } = param;
            try {
                let e;
                if (!r) throw Error("SMS required to send OTP code");
                if (t.enabled && "error" === t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
                return t.enabled && "success" !== t.status && (t.execute(), e = await t.waitForResult()), await a({
                    phoneNumber: r,
                    captchaToken: e,
                    disableSignup: i,
                    withPrivyUi: !1
                });
            } catch (r) {
                var _e_onError;
                throw n({
                    status: "error",
                    error: r
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, r.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), r;
            }
        }, [
            a
        ]),
        loginWithCode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { code: r } = param;
            try {
                var _e_onComplete;
                if (t.enabled && "error" === t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
                let { user: n, isNewUser: a, wasAlreadyAuthenticated: o, linkedAccount: s } = await i(r);
                e === null || e === void 0 ? void 0 : (_e_onComplete = e.onComplete) === null || _e_onComplete === void 0 ? void 0 : _e_onComplete.call(e, {
                    user: n,
                    isNewUser: a,
                    wasAlreadyAuthenticated: o,
                    loginMethod: "sms",
                    loginAccount: s
                });
            } catch (r) {
                var _e_onError;
                throw n({
                    status: "error",
                    error: r
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, r.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), r;
            }
        }, [
            i,
            t.status
        ]),
        state: r
    };
}, ld = (e)=>{
    let { connectOrCreateWallet: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("connectOrCreateWallet", e), {
        connectOrCreateWallet: t
    };
}, cd = (e)=>{
    let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), { siweState: r, setSiweState: n, linkWithSiwe: a, generateSiweMessage: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        generateSiweMessage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { address: t, chainId: r } = param;
            try {
                if (!t || !r) throw Error("wallet address and chainId required to generate nonce");
                return await i({
                    address: t,
                    chainId: r
                }).then((e)=>e);
            } catch (t) {
                var _e_onError;
                throw n({
                    status: "error",
                    error: t
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, t.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR, {
                    linkMethod: "siwe"
                }), t;
            }
        }, [
            i
        ]),
        linkWithSiwe: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { signature: r, message: i, chainId: o, walletClientType: s, connectorType: l } = param;
            try {
                var _e_onSuccess;
                if (t.enabled && "success" !== t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
                let { user: n, linkedAccount: c } = await a({
                    message: i,
                    signature: r,
                    chainId: o,
                    walletClientType: s,
                    connectorType: l
                });
                c && (e === null || e === void 0 ? void 0 : (_e_onSuccess = e.onSuccess) === null || _e_onSuccess === void 0 ? void 0 : _e_onSuccess.call(e, {
                    user: n,
                    linkMethod: "siwe",
                    linkedAccount: c
                }));
            } catch (r) {
                var _e_onError;
                throw n({
                    status: "error",
                    error: r
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, r.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR, {
                    linkMethod: "siwe"
                }), r;
            }
        }, [
            a,
            t.status
        ]),
        state: r
    };
}, dd = (e)=>{
    let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), { siweState: r, setSiweState: n, client: a, generateSiweMessage: i, loginWithSiwe: o } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        generateSiweNonce: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (r)=>{
            try {
                let e;
                if (t.enabled && "error" === t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
                t.enabled && "success" !== t.status && (t.execute(), e = await t.waitForResult()), n({
                    status: "generating-message"
                });
                let i = await a.generateSiweNonce({
                    address: r === null || r === void 0 ? void 0 : r.address,
                    captchaToken: e
                });
                return n({
                    status: "awaiting-signature"
                }), i;
            } catch (r) {
                var _e_onError;
                throw n({
                    status: "error",
                    error: r
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, r.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), r;
            }
        }, [
            a,
            t
        ]),
        generateSiweMessage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { address: r, chainId: a } = param;
            try {
                let e;
                if (t.enabled && "error" === t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
                return t.enabled && "success" !== t.status && (t.execute(), e = await t.waitForResult()), await i({
                    address: r,
                    chainId: a,
                    captchaToken: e
                });
            } catch (r) {
                var _e_onError;
                throw n({
                    status: "error",
                    error: r
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, r.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), r;
            }
        }, [
            i,
            t
        ]),
        loginWithSiwe: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { message: r, signature: a, disableSignup: i } = param;
            try {
                var _e_onComplete;
                let n;
                if (t.enabled && "error" === t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
                t.enabled && "success" !== t.status && (t.execute(), n = await t.waitForResult());
                let { user: s, isNewUser: l } = await o({
                    message: r,
                    signature: a,
                    captchaToken: n,
                    disableSignup: i
                });
                return e === null || e === void 0 ? void 0 : (_e_onComplete = e.onComplete) === null || _e_onComplete === void 0 ? void 0 : _e_onComplete.call(e, {
                    user: s,
                    isNewUser: l,
                    wasAlreadyAuthenticated: !1,
                    loginMethod: "siwe",
                    loginAccount: null
                }), s;
            } catch (r) {
                var _e_onError;
                throw n({
                    status: "error",
                    error: r
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, r.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), r;
            }
        }, [
            o,
            t.status
        ]),
        state: r
    };
}, ud = ()=>{
    let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), { client: t, setAuthenticated: r, setUser: n, setIsNewUser: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { authenticated: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        generateSiwsMessage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { address: r } = param;
            let n;
            if (e.enabled && "error" === e.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](e.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
            e.enabled && "success" !== e.status && (e.execute(), n = await e.waitForResult());
            let a = await t.generateSiwsNonce({
                address: r,
                captchaToken: n
            });
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c1"])({
                address: r,
                nonce: a
            });
        }, [
            e,
            t
        ]),
        loginWithSiws: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { message: o, signature: s, disableSignup: l } = param;
            if (i) throw Error("User already authenticated");
            if (e.enabled && "error" === e.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](e.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
            e.enabled && "success" !== e.status && (e.execute(), await e.waitForResult());
            let { user: c, isNewUser: d } = await t.authenticateWithSiws({
                message: o,
                signature: s,
                mode: l ? "no-signup" : "login-or-sign-up",
                messageType: "plain"
            });
            if (!c) throw Error("Authentication failed - no user returned");
            return n(c), a(d || !1), r(!0), c;
        }, [
            i,
            e,
            t,
            r,
            n,
            a
        ])
    };
}, hd = ()=>{
    let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), { client: t, setUser: r, refreshSessionAndUser: n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { authenticated: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        generateSiwsMessage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { address: r } = param;
            let n;
            if (e.enabled && "error" === e.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](e.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
            e.enabled && "success" !== e.status && (e.execute(), n = await e.waitForResult());
            let a = await t.generateSiwsNonce({
                address: r,
                captchaToken: n
            });
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c1"])({
                address: r,
                nonce: a
            });
        }, [
            e,
            t
        ]),
        linkWithSiws: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { signature: i, message: o, walletClientType: s, connectorType: l } = param;
            if (!a) throw Error("User must be authenticated before linking");
            if (e.enabled && "error" === e.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](e.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
            var _ref;
            let c = await t.linkWithSiws({
                message: o,
                signature: i,
                walletClientType: s,
                connectorType: l,
                messageType: "plain"
            }), d = ((e)=>{
                if (!e) return;
                let t = e.linkedAccounts;
                return t && 0 !== t.length ? t[t.length - 1] : void 0;
            })(c = (_ref = await n()) !== null && _ref !== void 0 ? _ref : c) || null;
            return r(c || null), {
                user: c,
                linkedAccount: d
            };
        }, [
            a,
            e,
            t,
            n,
            r
        ])
    };
};
function pd() {
    let { signTransaction: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return {
        signTransaction: e
    };
}
function md(e) {
    let { linkEmail: t, linkPhone: r, linkWallet: n, linkGoogle: a, linkApple: i, linkTwitter: o, linkTwitch: s, linkDiscord: l, linkGithub: c, linkLinkedIn: d, linkTiktok: u, linkLine: p, linkSpotify: m, linkInstagram: w, linkTelegram: y, linkFarcaster: g, linkPasskey: f } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("linkAccount", e), {
        linkEmail: t,
        linkPhone: r,
        linkWallet: n,
        linkGoogle: a,
        linkApple: i,
        linkTwitter: o,
        linkTwitch: s,
        linkDiscord: l,
        linkGithub: c,
        linkLinkedIn: d,
        linkTiktok: u,
        linkLine: p,
        linkSpotify: m,
        linkInstagram: w,
        linkFarcaster: g,
        linkTelegram: y,
        linkPasskey: f
    };
}
function wd(e) {
    let { updateEmail: t, updatePhone: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("update", e), {
        updateEmail: t,
        updatePhone: r
    };
}
const yd = (e)=>{
    let { user: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { loginWithCode: r, emailOtpState: n, setEmailOtpState: a, client: i, inProgressAuthFlowRef: o, inProgressLoginOrLinkMethodRef: s } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        state: n,
        sendCode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { newEmailAddress: r } = param;
            try {
                if (!(t === null || t === void 0 ? void 0 : t.email)) throw Error("User is required to have an email address to update it.");
                let e = new Xi(t.email.address, r);
                i.startAuthFlow(e), await e.sendCodeEmail({
                    withPrivyUi: !1
                });
            } catch (r) {
                var _e_onError;
                a({
                    status: "error",
                    error: r
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, r.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR, {
                    linkMethod: "email"
                });
            }
        }, [
            t === null || t === void 0 ? void 0 : t.email
        ]),
        verifyCode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (param)=>{
            let { code: n } = param;
            try {
                var _e_onSuccess;
                if (!(t === null || t === void 0 ? void 0 : t.email)) throw Error("User is required to have an email address to update it.");
                o.current = "update", s.current = "email";
                let { user: a, linkedAccount: i } = await r(n);
                return e === null || e === void 0 ? void 0 : (_e_onSuccess = e.onSuccess) === null || _e_onSuccess === void 0 ? void 0 : _e_onSuccess.call(e, {
                    user: a,
                    updateMethod: "email",
                    updatedAccount: i
                }), {
                    user: a
                };
            } catch (n) {
                var _e_onError;
                a({
                    status: "error",
                    error: n
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, n.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR, {
                    linkMethod: "email"
                });
            }
        }, [
            t === null || t === void 0 ? void 0 : t.email
        ])
    };
}, gd = ()=>{
    let { connectCoinbaseSmartWallet: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        connectCoinbaseSmartWallet: e
    };
}, fd = ()=>{
    let { connectBaseAccount: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        connectBaseAccount: e
    };
}, vd = ()=>{
    let { baseAccountSdk: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        baseAccountSdk: e
    };
}, Cd = ()=>{
    let { setModalData: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), { openModal: t, privy: r, closePrivyModal: n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { user: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            verify: async function() {
                let { standalone: i = !0 } = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
                    standalone: !0
                };
                return new Promise((o, s)=>a ? 0 === a.mfaMethods.length ? o() : (e((e)=>({
                            ...e,
                            mfaVerify: {
                                onSuccess: async ()=>{
                                    i ? await n({
                                        shouldCallAuthOnSuccess: !1,
                                        isSuccess: !0
                                    }) : Os.setState({
                                        inProgressMfaFlow: void 0
                                    }), o();
                                },
                                onFailure: async (e)=>{
                                    i ? await n({
                                        shouldCallAuthOnSuccess: !1,
                                        isSuccess: !1
                                    }) : Os.setState({
                                        inProgressMfaFlow: void 0
                                    }), s(e);
                                },
                                sendSmsCode: async ()=>{
                                    throw Error("Not enabled");
                                },
                                verifySmsCode: async ()=>{
                                    throw Error("Not enabled");
                                },
                                verifyTotpCode: async (e)=>{
                                    await r.fetchPrivyRoute(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$public$2d$api$2f$dist$2f$esm$2f$routes$2f$mfa$2d$auth$2d$totp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MfaAuthTotpVerify"], {
                                        body: {
                                            code: e
                                        }
                                    });
                                },
                                generateOptions: async ()=>Fo((await r.fetchPrivyRoute(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$public$2d$api$2f$dist$2f$esm$2f$routes$2f$mfa$2d$auth$2d$passkey$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MfaAuthPasskeyInit"], {
                                        body: {}
                                    })).options),
                                verifyPasskey: async (e)=>{
                                    let t = await __turbopack_context__.A("[project]/web3/web3_simple_demo/web/node_modules/@simplewebauthn/browser/dist/bundle/index.js [app-client] (ecmascript, async loader)"), n = await t.startAuthentication(e);
                                    await r.fetchPrivyRoute(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$public$2d$api$2f$dist$2f$esm$2f$routes$2f$mfa$2d$auth$2d$passkey$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MfaAuthPasskeyVerify"], {
                                        body: {
                                            authenticator_response: Ml(n)
                                        }
                                    });
                                }
                            }
                        })), void (i ? t(xs) : Os.setState({
                        inProgressMfaFlow: "auth"
                    }))) : s(Error("Must be logged in to verify MFA")));
            }
        }), [
        r,
        e,
        t,
        n
    ]);
}, kd = {
    component: ()=>{
        let { user: e, ready: a } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { data: i, onUserCloseViaDialogOrKeybindRef: o } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), [c, d] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), [u, h] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), [p, m] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), [w, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [g, f] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!1), [v, C] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(), k = async ()=>{
            v ? A(v) : e ? await b({
                user: e
            }) : A(Error("Must be logged in to manage MFA")), setTimeout(()=>{
                d(null), h(null);
            }, 500);
        };
        if (o.current = k, !(i === null || i === void 0 ? void 0 : i.mfaEnroll)) throw Error("Missing modal data for MFA enrollment screen.");
        var _e_linkedAccounts_filter_map;
        let { onFailure: A, onSuccess: b, mfaMethods: T, verify: _, generateTotpSecret: E, enrollTotp: I, unenrollTotp: S, enrollPasskey: U } = i.mfaEnroll, P = e === null || e === void 0 ? void 0 : e.mfaMethods.includes("sms"), W = e === null || e === void 0 ? void 0 : e.mfaMethods.includes("totp"), x = e === null || e === void 0 ? void 0 : e.mfaMethods.includes("passkey"), N = !!(e === null || e === void 0 ? void 0 : e.phone), R = (_e_linkedAccounts_filter_map = e === null || e === void 0 ? void 0 : e.linkedAccounts.filter((e)=>"passkey" === e.type).map((e)=>e.credentialId)) !== null && _e_linkedAccounts_filter_map !== void 0 ? _e_linkedAccounts_filter_map : [];
        function O() {
            d(null), h(null), C(void 0);
        }
        async function M() {
            let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : R;
            try {
                C(void 0), f(!0);
                let t = await U(e);
                return await b({
                    user: t
                });
            } catch (e) {
                C(e);
            } finally{
                f(!1), y(!1);
            }
        }
        if (!a || !e || !s) /*#__PURE__*/ return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                    onClose: k
                }, "header"),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Qo, {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(sc, {})
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(rs, {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["au"], {})
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
            ]
        });
        if ("sms" === c) return null;
        if ("totp" === c) /*#__PURE__*/ return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                    backFn: O,
                    onClose: k
                }, "header"),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                    style: {
                        marginBottom: "1.5rem"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$QuestionMarkCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                    children: "Remove authenticator app verification?"
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ts, {
                    children: [
                        "MFA adds an extra layer of security to your ",
                        s === null || s === void 0 ? void 0 : s.name,
                        " account. Make sure you have other methods to secure your account."
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(os, {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                        $warn: !0,
                        onClick: async function() {
                            try {
                                C(void 0), f(!0);
                                let e = await S();
                                return await b({
                                    user: e
                                });
                            } catch (e) {
                                C(e);
                            } finally{
                                f(!1), d(null);
                            }
                        },
                        loading: g,
                        children: "Remove"
                    })
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
            ]
        });
        if ("passkey" === c) {
            var _i_mfaEnroll_shouldUnlinkOnUnenrollMfa;
            let e = (_i_mfaEnroll_shouldUnlinkOnUnenrollMfa = i.mfaEnroll.shouldUnlinkOnUnenrollMfa) !== null && _i_mfaEnroll_shouldUnlinkOnUnenrollMfa !== void 0 ? _i_mfaEnroll_shouldUnlinkOnUnenrollMfa : !0; /*#__PURE__*/ 
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                        backFn: O,
                        onClose: k
                    }, "header"),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                        style: {
                            marginBottom: "1.5rem"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$QuestionMarkCircleIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                        children: "Are you sure you want to remove this passkey?"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ts, {
                        children: e ? "Removing your passkey will remove as both a verification method and a login method." : "Removing your passkey will remove as a verification method."
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(os, {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                            $warn: !0,
                            onClick: async function() {
                                try {
                                    C(void 0), f(!0);
                                    let e = await U([]);
                                    return await b({
                                        user: e
                                    });
                                } catch (e) {
                                    C(e);
                                } finally{
                                    f(!1), d(null);
                                }
                            },
                            loading: g,
                            children: "Remove"
                        })
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
                ]
            });
        }
        return 0 !== T.length || P || W || x ? "sms" === u ? null : "totp" === u && p ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(bc, {
            onClose: k,
            onReset: O,
            submitEnrollmentWithTotp: (e)=>(async function(e) {
                    try {
                        C(void 0), f(!0);
                        let t = await I(e);
                        return await b({
                            user: t
                        });
                    } catch (e) {
                        C(e);
                    } finally{
                        f(!1), d(null);
                    }
                })(e.mfaCode),
            error: v,
            totpInfo: {
                ...p,
                appName: (s === null || s === void 0 ? void 0 : s.name) || "Privy"
            }
        }) : "passkey" === u ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(pc, {
            onReset: O,
            onClose: k,
            submitEnrollmentWithPasskey: M
        }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(cc, {
            showIntro: !1,
            userMfaMethods: e.mfaMethods,
            appMfaMethods: s.mfa.methods,
            userHasAuthSms: N,
            onBackToIntro: ()=>{},
            handleSelectMethod: async function(e) {
                C(void 0);
                try {
                    await _();
                } catch (e) {
                    return void C(e);
                }
                return "totp" === e ? (h(e), m(null), void E().then((param)=>{
                    let { totpSecret: e, totpAuthUrl: t } = param;
                    m({
                        authUrl: t,
                        secret: e
                    });
                }).catch(()=>{
                    m(null), O();
                })) : "passkey" === e && 1 === R.length ? await M() : void h(e);
            },
            isTotpLoading: "totp" === u && !p,
            isPasskeyLoading: w,
            error: v,
            onClose: k,
            setRemovingMfaMethod: async function(e) {
                C(void 0);
                try {
                    await _();
                } catch (e) {
                    return void C(e);
                }
                d(e);
            }
        }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aj"], {
                    onClose: k
                }, "header"),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(ws, {
                    style: {
                        marginBottom: "1.5rem"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$outline$2f$esm$2f$ShieldCheckIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {})
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(es, {
                    children: "Add more security"
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxs"])(ts, {
                    children: [
                        s === null || s === void 0 ? void 0 : s.name,
                        " does not have any verification methods enabled."
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(os, {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["am"], {
                        onClick: k,
                        children: "Close"
                    })
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ae"], {})
            ]
        });
    }
}, Ad = ()=>{
    let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), { setModalData: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["as"])(), { verify: r } = Cd(), { openModal: n, privy: a, closePrivyModal: i, refreshSessionAndUser: s, setUser: l } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            enroll: async ()=>new Promise((o, c)=>{
                    t({
                        mfaEnroll: {
                            onSuccess: async (e)=>{
                                await i({
                                    shouldCallAuthOnSuccess: !1,
                                    isSuccess: !0
                                }), o(e);
                            },
                            onFailure: async (e)=>{
                                await i({
                                    shouldCallAuthOnSuccess: !1,
                                    isSuccess: !1
                                }), c(e);
                            },
                            verify: ()=>r({
                                    standalone: !1
                                }),
                            shouldUnlinkOnUnenrollMfa: !0,
                            mfaMethods: e.mfa.methods,
                            sendSmsCode: async ()=>{
                                throw Error("Not enabled");
                            },
                            enrollSms: async ()=>{
                                throw Error("Not enabled");
                            },
                            unenrollSms: async ()=>{
                                throw Error("Not enabled");
                            },
                            generateTotpSecret: async ()=>await a.fetchPrivyRoute(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$public$2d$api$2f$dist$2f$esm$2f$routes$2f$mfa$2d$auth$2d$totp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MfaAuthTotpInit"], {
                                    body: {}
                                }),
                            enrollTotp: async (e)=>{
                                await a.fetchPrivyRoute(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$public$2d$api$2f$dist$2f$esm$2f$routes$2f$mfa$2d$auth$2d$totp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MfaAuthTotpEnroll"], {
                                    body: {
                                        code: e
                                    }
                                });
                                let t = await s();
                                return l(t), t;
                            },
                            unenrollTotp: async ()=>{
                                await a.fetchPrivyRoute(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$public$2d$api$2f$dist$2f$esm$2f$routes$2f$mfa$2d$auth$2d$totp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MfaAuthTotpUnenroll"], {
                                    body: {}
                                });
                                let e = await s();
                                return l(e), e;
                            },
                            enrollPasskey: async (e)=>{
                                await a.fetchPrivyRoute(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$public$2d$api$2f$dist$2f$esm$2f$routes$2f$mfa$2d$auth$2d$passkey$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MfaAuthPasskeyEnrollment"], {
                                    body: {
                                        credential_ids: e,
                                        remove_for_login: !0
                                    }
                                });
                                let t = await s();
                                return l(t), t;
                            }
                        }
                    }), n(kd);
                })
        }), [
        a,
        t,
        n,
        i
    ]);
}, bd = ()=>{
    let { startCrossAppAuthFlow: e, unlinkCrossAppAccount: t, signMessageWithCrossAppWallet: r, signTypedDataWithCrossAppWallet: n, sendTransactionWithCrossAppWallet: a, signTransactionWithCrossAppWallet: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        loginWithCrossAppAccount: (param)=>{
            let { appId: t } = param;
            return e({
                appId: t,
                action: "login"
            });
        },
        linkCrossAppAccount: (param)=>{
            let { appId: t } = param;
            return e({
                appId: t,
                action: "link"
            });
        },
        unlinkCrossAppAccount: t,
        signMessage: r,
        signTypedData: n,
        sendTransaction: a,
        signTransaction: i
    };
};
function Td(e) {
    let { sendTransaction: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("sendTransaction", e), {
        sendTransaction: t
    };
}
function _d() {
    let e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["an"])(), t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aA"])(), { client: r, setUser: n, setAuthenticated: a, setIsNewUser: i, initializeWalletProxy: o } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { create: s } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$usePrivy$2d$CYAVrCyA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])();
    return {
        createGuestAccount: async ()=>{
            if (!e.id || !r) throw Error("SDK not yet ready");
            r.startAuthFlow(new Do(e.id));
            try {
                var _l_isNewUser;
                let l = await r.authenticate(), c = l.user, d = (_l_isNewUser = l.isNewUser) !== null && _l_isNewUser !== void 0 ? _l_isNewUser : !1;
                if (!c) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Unable to authenticate guest account");
                let u = await r.getAccessToken(), h = await o(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c2"]);
                if (u && h) try {
                    let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bs"])(c, e.embeddedWallets.ethereum.createOnLogin), r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bt"])(c, e.embeddedWallets.solana.createOnLogin);
                    t && r ? (c = (await s({
                        chainType: "ethereum",
                        latestUser: c
                    })).user, c = (await s({
                        chainType: "solana",
                        latestUser: c
                    })).user) : r ? c = (await s({
                        chainType: "solana",
                        latestUser: c
                    })).user : t ? c = (await s({
                        chainType: "ethereum",
                        latestUser: c
                    })).user : n(c);
                } catch (e) {
                    n(c), console.warn("Unable to create embedded wallet for guest account");
                }
                return i(d), a(!0), t("login", "onComplete", {
                    user: c,
                    isNewUser: d,
                    wasAlreadyAuthenticated: !1,
                    loginMethod: "guest",
                    loginAccount: null
                }), c;
            } catch (e) {
                throw t("login", "onError", e.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), e;
            }
        }
    };
}
function Ed(e) {
    let { setWalletRecovery: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("setWalletRecovery", e), {
        setWalletRecovery: t
    };
}
function Id(e) {
    let { signMessage: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("signMessage", e), {
        signMessage: t
    };
}
const Sd = ()=>{
    let { ready: e, wallets: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["af"])(), { user: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { rpcConfig: n, chains: a, appId: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        signAuthorization: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (o, s)=>{
            var _Ua;
            let l;
            if (!r) throw Error("User must be authenticated before signing with a Privy wallet");
            if (!e) throw Error("Wallets are not ready");
            var _s_address, _ref;
            let c = (_ref = (_s_address = s === null || s === void 0 ? void 0 : s.address) !== null && _s_address !== void 0 ? _s_address : (_Ua = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"])(r)) === null || _Ua === void 0 ? void 0 : _Ua.address) !== null && _ref !== void 0 ? _ref : __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$constants$2f$address$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zeroAddress"], d = t.find((e)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$address$2f$getAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAddress"])(e.address) === (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$address$2f$getAddress$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAddress"])(c));
            if (!d) throw Error("Signing wallet not found.");
            var _o_chainId;
            let u = (_o_chainId = o.chainId) !== null && _o_chainId !== void 0 ? _o_chainId : Number(d.chainId.split(":")[1]);
            var _o_nonce;
            if (0 === u) l = {
                chainId: 0,
                address: o.contractAddress,
                nonce: (_o_nonce = o.nonce) !== null && _o_nonce !== void 0 ? _o_nonce : 0
            };
            else {
                let e = a.find((e)=>e.id === u);
                if (!e) throw Error("Error, chain not configured in PrivyProvider config");
                let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$clients$2f$createWalletClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createWalletClient"])({
                    account: c,
                    chain: e,
                    transport: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$clients$2f$transports$2f$http$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["http"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c3"])(e, n, i))
                });
                l = await t.prepareAuthorization({
                    ...o
                });
            }
            let h = await d.getEthereumProvider(), p = await h.request({
                method: "secp256k1_sign",
                params: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$authorization$2f$hashAuthorization$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hashAuthorization"])(l)
                ]
            });
            return {
                ...l,
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$utils$2f$signature$2f$parseSignature$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseSignature"])(p)
            };
        }, [
            e,
            t,
            r,
            a
        ])
    };
};
function Ud(e) {
    let { signTypedData: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("signTypedData", e), {
        signTypedData: t
    };
}
const Pd = ()=>{
    let { isModalOpen: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return {
        isOpen: e
    };
};
function Wd(e) {
    let { getAccessToken: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("accessToken", e), {
        getAccessToken: t
    };
}
function xd(e) {
    let { authenticated: t, user: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { initLoginWithOAuth: n } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aA"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("oAuthAuthorization", e), {
        reauthorize: (e)=>Nd(t, r, n, a, e.provider)
    };
}
let Nd = async (e, t, r, n, a)=>{
    if (!e) throw n("linkAccount", "onError", __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].MUST_BE_AUTHENTICATED, {
        linkMethod: a
    }), new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated before linking an account.");
    if (!(t === null || t === void 0 ? void 0 : t.linkedAccounts.some((e)=>e.type.includes(a)))) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("OAuth account of type ".concat(a, " not linked to the account."));
    await r(a);
};
function Rd(e) {
    let { client: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), [r, n] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        status: "initial"
    });
    return {
        linkWithCustomJwt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (r)=>{
            try {
                var _e_onSuccess;
                n({
                    status: "initial"
                }), t.startAuthFlow(new Lo(r)), n({
                    status: "loading"
                });
                let { user: a } = await t.link();
                if (!a) throw Error("Error, user not found");
                let i = a.linkedAccounts.filter((e)=>"custom_auth" === e.type).sort((e, t)=>t.latestVerifiedAt.getTime() - e.latestVerifiedAt.getTime()).at(0);
                return n({
                    status: "done"
                }), e === null || e === void 0 ? void 0 : (_e_onSuccess = e.onSuccess) === null || _e_onSuccess === void 0 ? void 0 : _e_onSuccess.call(e, {
                    user: a,
                    linkMethod: "custom",
                    linkedAccount: i
                }), {
                    user: a
                };
            } catch (r) {
                var _e_onError;
                throw n({
                    status: "error",
                    error: r
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, r.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR, {
                    linkMethod: "custom"
                }), r;
            }
        }, [
            t.startAuthFlow,
            t.link
        ]),
        state: r
    };
}
const Od = (e)=>{
    let t = Oc((e)=>e.jwtAuthFlowState);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aa"])("customAuth", e), {
        status: t
    };
};
function Md(param) {
    let { isAuthenticated: e, isLoading: t, ...r } = param;
    let n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        var _n_current;
        t || ((_n_current = n.current) === null || _n_current === void 0 ? void 0 : _n_current.call(n));
    }, [
        e,
        t
    ]);
    let a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])((e)=>(n.current = e, ()=>{
            n.current = void 0;
        }), []);
    return Rc({
        ...r,
        subscribe: a
    });
}
function Fd() {
    let { getFarcasterSignerPublicKey: e, signFarcasterMessage: t, requestFarcasterSignerFromWarpcast: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        getFarcasterSignerPublicKey: e,
        signFarcasterMessage: t,
        requestFarcasterSignerFromWarpcast: r
    };
}
const Ld = ()=>{
    let { revokeDelegatedWallets: e, delegateWallet: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        delegateWallet: async (param)=>{
            let { address: e, chainType: r } = param;
            return await t({
                address: e,
                chainType: r,
                showDelegationUIs: !0
            });
        },
        revokeWallets: async ()=>await e({
                showDelegationUIs: !0
            })
    };
}, Dd = ()=>{
    let { addSessionSignersInternal: e, removeSessionSignersInternal: t } = (()=>{
        let { user: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), { signWithUserSigner: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$use$2d$sign$2d$with$2d$user$2d$signer$2d$DwqsbciW$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(), n = async (param)=>{
            let { wallet: n, additional_signers: a } = param;
            let i = await t.client.getAccessToken();
            if (!e || !i) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated and have an embedded wallet to delegate actions.");
            if (!n.id) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Wallet to add signers to must have ID on server");
            if (!t.walletProxy) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Wallet proxy not initialized.");
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$update$2d$wallet$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateWallet"])(t.privy, {
                wallet_id: n.id
            }, r, {
                additional_signers: a
            });
        };
        return {
            addSessionSignersInternal: async (param)=>{
                let { address: r, signers: a } = param;
                let i = await t.client.getAccessToken();
                if (!e || !i) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated and have an embedded wallet to add a session signer.");
                var _t_walletProxy;
                let o = (_t_walletProxy = t.walletProxy) !== null && _t_walletProxy !== void 0 ? _t_walletProxy : await t.initializeWalletProxy(15e3);
                if (!o) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Wallet proxy not initialized.");
                let s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e, r);
                if (!s) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Address to add signers too is not associated with current user.");
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(s)) {
                    if (0 === a.length) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Must specify at least one signer to add.");
                    let e = [
                        ...(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$get$2d$wallet$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getWallet"])(t.privy, {
                            wallet_id: s.id
                        })).additional_signers,
                        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c4"])(a)
                    ];
                    await n({
                        wallet: s,
                        additional_signers: e
                    });
                } else {
                    if (s.delegated) return {
                        user: e
                    };
                    if (a.length > 0) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Specifying signers in addSessionSigners is only supported for TEE execution and this app uses On-device execution. Pass an empty array for signers instead. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide");
                    let n = sl({
                        address: r,
                        user: e
                    }), l = ll({
                        address: r,
                        user: e
                    });
                    await t.recoverEmbeddedWallet({
                        address: r
                    }), await o.createDelegatedAction({
                        accessToken: i,
                        rootWallet: l,
                        delegatedWallets: [
                            n
                        ]
                    });
                }
                let l = await t.refreshSessionAndUser();
                if (!l) throw Error("Could not refresh user");
                return {
                    user: l
                };
            },
            removeSessionSignersInternal: async (param)=>{
                let { address: r } = param;
                let a = await t.client.getAccessToken();
                if (!e || !a) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("User must be authenticated and have an embedded wallet to delegate actions.");
                var _t_walletProxy;
                if (!((_t_walletProxy = t.walletProxy) !== null && _t_walletProxy !== void 0 ? _t_walletProxy : await t.initializeWalletProxy(15e3))) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Wallet proxy not initialized.");
                let i = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(e, r);
                if (!i) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]("Address to remove signers from is not associated with current user.");
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(i) ? await n({
                    wallet: i,
                    additional_signers: []
                }) : await t.client.revokeDelegatedWallet();
                let o = await t.refreshSessionAndUser();
                if (!o) throw Error("Could not refresh user");
                return {
                    user: o
                };
            }
        };
    })();
    return {
        addSessionSigners: async (param)=>{
            let { address: t, signers: r } = param;
            return e({
                address: t,
                signers: r
            });
        },
        removeSessionSigners: async (param)=>{
            let { address: e } = param;
            return t({
                address: e
            });
        }
    };
}, qd = ()=>{
    let { signWithUserSigner: e } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$use$2d$sign$2d$with$2d$user$2d$signer$2d$DwqsbciW$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            async generateAuthorizationSignature (t) {
                let { signature: r } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$wallet$2d$api$2f$generate$2d$authorization$2d$signature$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateAuthorizationSignature"])(e, t);
                return {
                    signature: r
                };
            }
        }), [
        e
    ]);
}, zd = ()=>{
    let { setUser: e, client: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["I"]), { user: r } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$privy$2d$context$2d$C7K3ZBW$2d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["P"]);
    return {
        user: r,
        refreshUser: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
            let r = await (t === null || t === void 0 ? void 0 : t.updateUserAndIdToken());
            return e(r !== null && r !== void 0 ? r : null), r;
        }, [
            t,
            e
        ])
    };
}, Bd = (e)=>{
    let t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a9"])(), { initLoginWithTelegram: r, loginWithTelegram: n, telegramAuthState: a, setTelegramAuthState: i } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        login: (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])(async (a)=>{
            try {
                var _e_onComplete;
                if (t.enabled && "success" !== t.status) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$SignRequestScreen$2d$Dnn_x6kV$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c0"](t.error, null, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].CAPTCHA_FAILURE);
                await r(t.token, a === null || a === void 0 ? void 0 : a.disableSignup);
                let { user: i, isNewUser: o, loginAccount: s, wasAlreadyAuthenticated: l } = await n({
                    intent: "login"
                });
                e === null || e === void 0 ? void 0 : (_e_onComplete = e.onComplete) === null || _e_onComplete === void 0 ? void 0 : _e_onComplete.call(e, {
                    user: i,
                    isNewUser: o,
                    wasAlreadyAuthenticated: l,
                    loginMethod: "telegram",
                    loginAccount: s
                });
            } catch (a) {
                var _e_onError;
                throw i({
                    status: "error",
                    error: a
                }), e === null || e === void 0 ? void 0 : (_e_onError = e.onError) === null || _e_onError === void 0 ? void 0 : _e_onError.call(e, a.privyErrorCode || __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$paths$2d$B891YjWw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"].UNKNOWN_AUTH_ERROR), a;
            }
        }, [
            r,
            n,
            t
        ]),
        state: a
    };
}, jd = ()=>{
    let { revokeDelegatedWallets: e, delegateWallet: t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$react$2d$auth$2f$dist$2f$esm$2f$internal$2d$context$2d$LlMdpfkb$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])();
    return {
        delegateWallet: async (param)=>{
            let { address: e, chainType: r } = param;
            return await t({
                address: e,
                chainType: r,
                showDelegationUIs: !1
            });
        },
        revokeWallets: async ()=>await e({
                showDelegationUIs: !1
            })
    };
}, Hd = async (param)=>{
    let { wallet: e } = param;
    let t = await e.getEthereumProvider();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f$viem$2f$_esm$2f$accounts$2f$toAccount$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toAccount"])({
        address: e.address,
        sign: async (param)=>{
            let { hash: r } = param;
            if ("privy" !== e.walletClientType) throw new __TURBOPACK__imported__module__$5b$project$5d2f$web3$2f$web3_simple_demo$2f$web$2f$node_modules$2f40$privy$2d$io$2f$js$2d$sdk$2d$core$2f$dist$2f$esm$2f$Error$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PrivyClientError"]({
                error: "Unprefixed signing is not supported by external wallets.",
                code: "unsupported_wallet_type"
            });
            return await t.request({
                method: "secp256k1_sign",
                params: [
                    r
                ]
            });
        },
        signMessage: async (param)=>{
            let { message: r } = param;
            return await t.request({
                method: "personal_sign",
                params: [
                    r,
                    e.address
                ]
            });
        },
        signTypedData: async (r)=>await t.request({
                method: "eth_signTypedData_v4",
                params: [
                    e.address,
                    r
                ]
            }),
        signTransaction: async (e)=>await t.request({
                method: "eth_signTransaction",
                params: [
                    e
                ]
            })
    });
};
;
}),
]);

//# sourceMappingURL=cc3a1_%40privy-io_react-auth_dist_esm_index_mjs_8ecb742a._.js.map